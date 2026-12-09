// ---- e606c
if(!CALLS['e606c']){CALLS['e606c']=1;try{
REGISTER((function (H) {
  const T = [];

  // e606c01: p.1 (38 비례배분 - ③ 78쪽) 비례배분 식 완성하기
  T.push({
    id: 'e606c01',
    name: '비례배분하는 과정의 식 완성하기',
    pages: [1],
    level: 2,
    gen(R) {
      const pairs = [
        [5, 6], [2, 7], [3, 1], [4, 3], [4, 5], [7, 1], [5, 7], [1, 3],
        [3, 5], [2, 5], [3, 7], [5, 3], [2, 3], [7, 2], [4, 7]
      ];
      const [a, b] = R.pick(pairs);
      const s = a + b;
      const mults = [2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 20, 25, 30, 40, 50, 80];
      const validM = mults.filter(m => m * s >= 20 && m * s <= 360);
      const m = R.pick(validM);
      const total = m * s;
      const resA = m * a;
      const resB = m * b;

      const askFirst = R.int(0, 1) === 0;
      let rows;
      if (askFirst) {
        rows = [
          { num: a, denA: '㉠', denB: '㉡', resNum: '㉢', res: '㉣' },
          { num: b, denA: a, denB: b, resNum: b, res: resB }
        ];
      } else {
        rows = [
          { num: a, denA: a, denB: b, resNum: a, res: resA },
          { num: b, denA: '㉠', denB: '㉡', resNum: '㉢', res: '㉣' }
        ];
      }

      const targetNum = askFirst ? a : b;
      const targetRes = askFirst ? resA : resB;
      const correct = `$${a}$, $${b}$, $\\frac{${targetNum}}{${s}}$, $${targetRes}$`;
      const wrongs = [
        `$${a}$, $${b}$, $\\frac{${targetNum}}{${s}}$, $${askFirst ? resB : resA}$`,
        `$${b}$, $${a}$, $\\frac{${askFirst ? b : a}}{${s}}$, $${targetRes}$`,
        `$${a}$, $${b}$, $\\frac{${s}}{${targetNum}}$, $${targetRes}$`,
        `$${a}$, $${b}$, $\\frac{${targetNum}}{${s}}$, $${targetRes + m}$`,
        `$${a}$, $${b}$, $\\frac{${targetNum}}{${a * b}}$, $${targetRes}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${H.m(total, '을를')} $${a} : ${b}$${H.josa(b, '으로')} 비례배분하려고 합니다. ㉠, ㉡, ㉢(분수), ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPropDiagramE228H',
          input: {
            mode: 'divSteps',
            total: total,
            sumDen: s,
            rows: rows
          }
        },
        choices,
        answer,
        solution: `$${total} \\times \\frac{${targetNum}}{${a}+${b}} = ${total} \\times \\frac{${targetNum}}{${s}} = ${targetRes}$이므로 차례로 $${a}$, $${b}$, $\\frac{${targetNum}}{${s}}$, $${targetRes}$이다.`
      };
    }
  });

  // e606c02: p.2 (38 비례배분 - ③ 79쪽) 주어진 비로 비례배분하여 두 수 구하기
  T.push({
    id: 'e606c02',
    name: '수를 주어진 비로 비례배분하기',
    pages: [2],
    level: 2,
    gen(R) {
      const pairs = [
        [1, 5], [3, 8], [4, 1], [9, 4], [2, 7], [3, 4], [1, 2], [7, 3], [11, 9],
        [2, 3], [3, 5], [5, 7], [4, 5], [7, 2], [5, 3]
      ];
      const [a, b] = R.pick(pairs);
      const s = a + b;
      const mults = [3, 4, 5, 6, 8, 10, 12, 14, 15, 20, 21, 25, 30, 40, 50, 60];
      const validM = mults.filter(m => m * s >= 18 && m * s <= 400);
      const m = R.pick(validM);
      const total = m * s;
      const resA = m * a;
      const resB = m * b;

      const correct = `$${resA}$, $${resB}$`;
      const wrongs = [
        `$${resB}$, $${resA}$`,
        `$${resA + m}$, $${resB - m}$`,
        `$${Math.max(1, resA - m)}$, $${resB + m}$`,
        `$${resA + a}$, $${resB + b}$`,
        `$${resA}$, $${resB + m}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `상자 안의 수를 주어진 비로 비례배분할 때 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPropDiagramE228H',
          input: {
            mode: 'splitPair',
            val: total,
            ratio: `${a} : ${b}`,
            pink: R.int(0, 1) === 0,
            blanks: ['㉠', '㉡']
          }
        },
        choices,
        answer,
        solution: `$${total} \\times \\frac{${a}}{${a}+${b}} = ${resA}$, $${total} \\times \\frac{${b}}{${a}+${b}} = ${resB}$이므로 ㉠은 $${resA}$, ㉡은 $${resB}$이다.`
      };
    }
  });

  // e606c03: p.3 (39 비례배분을 이용하여 문제 해결하기 - ① 80쪽 (1)) 전체의 몇 분의 몇인지 구하기
  T.push({
    id: 'e606c03',
    name: '비례배분에서 전체의 몇 분의 몇인지 구하기',
    pages: [3],
    level: 1,
    gen(R) {
      const items = ['사탕', '구슬', '초콜릿', '쿠키', '딸기', '귤'];
      const item = R.pick(items);
      const names = [['민재', '민우'], ['한나', '유나'], ['지호', '서연'], ['은규', '찬우'], ['수아', '도윤']];
      const [n1, n2] = R.pick(names);
      const pairs = [[2, 3], [5, 4], [3, 4], [2, 5], [3, 5], [4, 7], [5, 6], [3, 7]];
      const [a, b] = R.pick(pairs);
      const s = a + b;
      const m = R.int(3, 8);
      const total = s * m;

      const correct = `$${a}$, $\\frac{${a}}{${s}}$, $${b}$, $\\frac{${b}}{${s}}$`;
      const wrongs = [
        `$${b}$, $\\frac{${b}}{${s}}$, $${a}$, $\\frac{${a}}{${s}}$`,
        `$${a}$, $\\frac{${a}}{${b}}$, $${b}$, $\\frac{${b}}{${a}}$`,
        `$${a}$, $\\frac{${s}}{${a}}$, $${b}$, $\\frac{${s}}{${b}}$`,
        `$${a}$, $\\frac{${a}}{${s + 1}}$, $${b}$, $\\frac{${b}}{${s + 1}}$`,
        `$${s}$, $\\frac{${a}}{${s}}$, $${s}$, $\\frac{${b}}{${s}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${item} $${total}$개를 ${n1}${H.josa(n1, '과와')} ${n2}${H.josa(n2, '이가')} $${a} : ${b}$${H.josa(b, '으로')} 나누어 가지려고 합니다. 두 사람이 각각 전체의 몇 분의 몇씩 가지게 되는지 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            align: 'center',
            lines: [
              `(${n1}) = F([㉠], ${a}+${b}) = [㉡]`,
              `(${n2}) = F([㉢], ${a}+${b}) = [㉣]`
            ]
          }
        },
        choices,
        answer,
        solution: `${n1}${H.josa(n1, '은는')} 전체의 $\\frac{${a}}{${a}+${b}} = \\frac{${a}}{${s}}$를, ${n2}${H.josa(n2, '은는')} 전체의 $\\frac{${b}}{${a}+${b}} = \\frac{${b}}{${s}}$를 가지게 된다.`
      };
    }
  });

  // e606c04: p.3 (39 비례배분을 이용하여 문제 해결하기 - ① 80쪽 (2)~(3)) 비례배분 식을 세워 각각의 양 구하기
  T.push({
    id: 'e606c04',
    name: '비례배분 식을 세워 각각의 개수 구하기',
    pages: [3],
    level: 2,
    gen(R) {
      const items = ['사탕', '구슬', '사과', '귤', '밤', '젤리'];
      const item = R.pick(items);
      const names = [['민재', '민우'], ['한나', '유나'], ['지민', '현우'], ['하은', '시우'], ['유진', '태호']];
      const [n1, n2] = R.pick(names);
      const pairs = [[2, 3], [5, 4], [3, 4], [2, 5], [3, 5], [4, 5], [5, 3], [7, 4]];
      const [a, b] = R.pick(pairs);
      const s = a + b;
      const m = R.int(3, 9);
      const total = s * m;
      const resA = a * m;
      const resB = b * m;

      const correct = `$\\frac{${a}}{${s}}$, $${resA}$, $\\frac{${b}}{${s}}$, $${resB}$`;
      const wrongs = [
        `$\\frac{${a}}{${s}}$, $${resB}$, $\\frac{${b}}{${s}}$, $${resA}$`,
        `$\\frac{${b}}{${s}}$, $${resB}$, $\\frac{${a}}{${s}}$, $${resA}$`,
        `$\\frac{${a}}{${b}}$, $${resA}$, $\\frac{${b}}{${a}}$, $${resB}$`,
        `$\\frac{${a}}{${s}}$, $${resA + m}$, $\\frac{${b}}{${s}}$, $${resB - m}$`,
        `$\\frac{${a}}{${s}}$, $${resA}$, $\\frac{${b}}{${s}}$, $${resB + m}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${item} $${total}$개를 ${n1}${H.josa(n1, '과와')} ${n2}${H.josa(n2, '이가')} $${a} : ${b}$${H.josa(b, '으로')} 나누어 가지려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            align: 'center',
            lines: [
              `(${n1}) = ${total} × [㉠] = [㉡](개)`,
              `(${n2}) = ${total} × [㉢] = [㉣](개)`
            ]
          }
        },
        choices,
        answer,
        solution: `(${n1}) $= ${total} \\times \\frac{${a}}{${s}} = ${resA}$(개), (${n2}) $= ${total} \\times \\frac{${b}}{${s}} = ${resB}$(개)이다.`
      };
    }
  });

  // e606c05: p.4 (39 비례배분을 이용하여 문제 해결하기 - ① 81쪽 (1)~(5)) 주어진 비로 나누어 각각 얼마인지 구하기
  T.push({
    id: 'e606c05',
    name: '전체 양을 주어진 비로 나누어 각각의 양 구하기',
    pages: [4],
    level: 2,
    gen(R) {
      const scenarios = [
        {
          kind: '사과', color: '빨강', unit: '개', p1: '은규', p2: '찬우',
          pairs: [[5, 4], [4, 3], [5, 3], [3, 2], [7, 5]], mults: [1, 2],
          makeQ: (tot, a, b) => `사과 $${tot}$개를 은규와 찬우가 $${a} : ${b}$${H.josa(b, '으로')} 나누어 가지려고 합니다. 은규(㉠)와 찬우(㉡)는 사과를 각각 몇 개씩 가지게 되는지 차례로 짝 지은 것을 고르세요.`
        },
        {
          kind: '귤', color: '주황', unit: '개', p1: '수정', p2: '홍근',
          pairs: [[4, 5], [3, 5], [7, 4], [5, 6], [2, 3]], mults: [1, 2],
          makeQ: (tot, a, b) => `귤 $${tot}$개를 수정이와 홍근이가 $${a} : ${b}$${H.josa(b, '으로')} 나누어 먹기로 했습니다. 수정(㉠)과 홍근(㉡)은 귤을 각각 몇 개씩 먹게 되는지 차례로 짝 지은 것을 고르세요.`
        },
        {
          kind: '구슬', color: '파랑', unit: '개', p1: '민수', p2: '지영',
          pairs: [[3, 4], [5, 2], [3, 5], [4, 5], [7, 3]], mults: [1, 2],
          makeQ: (tot, a, b) => `구슬 $${tot}$개를 민수와 지영이가 $${a} : ${b}$${H.josa(b, '으로')} 나누어 가지려고 합니다. 민수(㉠)와 지영(㉡)은 구슬을 각각 몇 개씩 가져야 하는지 차례로 짝 지은 것을 고르세요.`
        },
        {
          kind: null, unit: 'kg', p1: '큰아버지 댁', p2: '작은아버지 댁',
          pairs: [[8, 7], [5, 4], [7, 5], [4, 3], [6, 5]], mults: [2, 3, 4, 5],
          makeQ: (tot, a, b) => `쌀 $${tot}\\text{ kg}$을 큰아버지 댁과 작은아버지 댁에 $${a} : ${b}$${H.josa(b, '으로')} 나누어 드리려고 합니다. 큰아버지 댁(㉠)과 작은아버지 댁(㉡)에 쌀을 각각 몇 $\\text{kg}$씩 드려야 하는지 차례로 짝 지은 것을 고르세요.`
        },
        {
          kind: null, unit: 'mL', p1: '나', p2: '형',
          pairs: [[3, 4], [2, 3], [3, 5], [4, 5], [2, 5]], mults: [40, 50, 60, 70],
          makeQ: (tot, a, b) => `우유 $${tot}\\text{ mL}$를 나와 형이 $${a} : ${b}$${H.josa(b, '으로')} 나누어 마시려고 합니다. 나(㉠)와 형(㉡)은 우유를 각각 몇 $\\text{mL}$씩 마시면 되는지 차례로 짝 지은 것을 고르세요.`
        },
        {
          kind: null, unit: '원', p1: '나', p2: '동생',
          pairs: [[5, 2], [5, 3], [4, 3], [3, 2], [7, 3]], mults: [500, 600, 700, 800, 900],
          makeQ: (tot, a, b) => `$${tot}$원짜리 빵을 사려고 합니다. 필요한 돈을 나와 동생이 $${a} : ${b}$${H.josa(b, '으로')} 나누어 낸다면 나(㉠)와 동생(㉡)은 각각 얼마를 내야 하는지 차례로 짝 지은 것을 고르세요.`
        }
      ];

      const sc = R.pick(scenarios);
      const [a, b] = R.pick(sc.pairs);
      const s = a + b;
      const m = R.pick(sc.mults);
      const total = s * m;
      const resA = a * m;
      const resB = b * m;

      const u = sc.unit === 'kg' || sc.unit === 'mL' ? `\\text{ ${sc.unit}}` : sc.unit;
      const correct = `$${resA}${u}$, $${resB}${u}$`;
      const wrongs = [
        `$${resB}${u}$, $${resA}${u}$`,
        `$${resA + m}${u}$, $${resB - m}${u}$`,
        `$${Math.max(1, resA - m)}${u}$, $${resB + m}${u}$`,
        `$${resA + a}${u}$, $${resB + b}${u}$`,
        `$${resA}${u}$, $${resB + m}${u}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      let figure;
      if (sc.kind && total <= 18) {
        figure = {
          tool: 'drawPropItemsE228H',
          input: {
            mode: 'splitBoxes',
            kind: sc.kind,
            color: sc.color,
            count: total,
            blanks: ['㉠', '㉡']
          }
        };
      } else {
        figure = {
          tool: 'drawPropDiagramE228H',
          input: {
            mode: 'splitPair',
            val: total,
            ratio: `${a} : ${b}`,
            pink: true,
            blanks: ['㉠', '㉡']
          }
        };
      }

      return {
        question: sc.makeQ(total, a, b),
        figure,
        choices,
        answer,
        solution: `(${sc.p1}) $= ${total} \\times \\frac{${a}}{${a}+${b}} = ${resA}$(${sc.unit}), (${sc.p2}) $= ${total} \\times \\frac{${b}}{${a}+${b}} = ${resB}$(${sc.unit})이다.`
      };
    }
  });

  // e606c06: p.4 (39 비례배분을 이용하여 문제 해결하기 - ① 81쪽 (6)) 비례배분하여 한 사람의 몫만 구하기
  T.push({
    id: 'e606c06',
    name: '비례배분하여 한 사람의 몫 구하기',
    pages: [4],
    level: 2,
    gen(R) {
      const scenarios = [
        { p1: '나', p2: '누나', item: '어머니 생신 선물을 사기 위해', unit: '원', mults: [1000, 2000, 3000, 4000, 5000] },
        { p1: '나', p2: '형', item: '할머니께 드릴 꽃바구니를 사기 위해', unit: '원', mults: [1000, 2000, 3000, 4000, 5000] },
        { p1: '민지', p2: '수호', item: '학용품 세트를 사기 위해', unit: '원', mults: [500, 800, 1000, 1500, 2000] },
        { p1: '언니', p2: '동생', item: '퍼즐을 사기 위해', unit: '원', mults: [600, 900, 1000, 1200, 2000] }
      ];
      const sc = R.pick(scenarios);
      const pairs = [[2, 3], [3, 5], [2, 5], [3, 4], [4, 5], [3, 7], [5, 7]];
      const [a, b] = R.pick(pairs);
      const s = a + b;
      const m = R.pick(sc.mults);
      const total = s * m;
      const askSecond = R.int(0, 1) === 0;
      const targetName = askSecond ? sc.p2 : sc.p1;
      const targetRatio = askSecond ? b : a;
      const ans = targetRatio * m;

      return {
        question: `${sc.p1}${H.josa(sc.p1, '과와')} ${sc.p2}${H.josa(sc.p2, '은는')} ${sc.item} $${total}$원을 모으려고 합니다. ${sc.p1}${H.josa(sc.p1, '과와')} ${sc.p2}${H.josa(sc.p2, '이가')} $${a} : ${b}$${H.josa(b, '으로')} 돈을 낸다면 ${targetName}${H.josa(targetName, '은는')} 몇 원을 내야 하나요?`,
        answer: ans,
        solution: `${targetName}${H.josa(targetName, '이가')} 내야 하는 돈은 $${total} \\times \\frac{${targetRatio}}{${a}+${b}} = ${total} \\times \\frac{${targetRatio}}{${s}} = ${ans}$(원)이다.`
      };
    }
  });

  // e606c07: p.5 (40 비례배분을 이용하여 문제 해결하기 - ② 82쪽 (1)~(3)) 학생 수의 비로 비례배분하는 단계형
  T.push({
    id: 'e606c07',
    name: '모둠 학생 수의 비로 비례배분하는 과정 완성하기',
    pages: [5],
    level: 2,
    gen(R) {
      const items = [
        { name: '색종이', unit: '장' },
        { name: '도화지', unit: '장' },
        { name: '스티커', unit: '장' },
        { name: '공책', unit: '권' }
      ];
      const it = R.pick(items);
      const pairs = [[6, 5], [5, 4], [4, 5], [5, 6], [7, 5], [4, 3], [5, 3], [6, 7]];
      const [a, b] = R.pick(pairs);
      const s = a + b;
      const m = R.int(4, 9);
      const total = s * m;
      const resA = a * m;
      const resB = b * m;

      const askGa = R.int(0, 1) === 0;
      const targetGroup = askGa ? '㈎ 모둠' : '㈏ 모둠';
      const targetNum = askGa ? a : b;
      const targetRes = askGa ? resA : resB;

      const lines = [
        `㈎ 모둠 : ㈏ 모둠 = ${a} : [㉠]`
      ];
      if (askGa) {
        lines.push(`㈎ 모둠 = ${total} × F([㉡], ${a}+${b}) = ${total} × [㉢] = [㉣](${it.unit})`);
        lines.push(`㈏ 모둠 = ${total} × F(${b}, ${a}+${b}) = ${total} × F(${b}, ${s}) = ${resB}(${it.unit})`);
      } else {
        lines.push(`㈎ 모둠 = ${total} × F(${a}, ${a}+${b}) = ${total} × F(${a}, ${s}) = ${resA}(${it.unit})`);
        lines.push(`㈏ 모둠 = ${total} × F([㉡], ${a}+${b}) = ${total} × [㉢] = [㉣](${it.unit})`);
      }

      const correct = `$${b}$, $${targetNum}$, $\\frac{${targetNum}}{${s}}$, $${targetRes}$`;
      const wrongs = [
        `$${b}$, $${targetNum}$, $\\frac{${targetNum}}{${s}}$, $${askGa ? resB : resA}$`,
        `$${a}$, $${targetNum}$, $\\frac{${targetNum}}{${s}}$, $${targetRes}$`,
        `$${b}$, $${askGa ? b : a}$, $\\frac{${askGa ? b : a}}{${s}}$, $${targetRes}$`,
        `$${b}$, $${targetNum}$, $\\frac{${s}}{${targetNum}}$, $${targetRes}$`,
        `$${b}$, $${targetNum}$, $\\frac{${targetNum}}{${s}}$, $${targetRes + m}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${it.name} $${total}$${it.unit}을 각 모둠 학생 수에 따라 나누어 주려고 합니다. ㈎ 모둠은 $${a}$명, ㈏ 모둠은 $${b}$명일 때, ㉠, ㉡, ㉢(분수), ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            align: 'left',
            lines: lines
          }
        },
        choices,
        answer,
        solution: `학생 수의 비는 $${a} : ${b}$이므로 ㉠은 $${b}$이다. ${targetGroup}$= ${total} \\times \\frac{${targetNum}}{${a}+${b}} = ${total} \\times \\frac{${targetNum}}{${s}} = ${targetRes}$(${it.unit})이다.`
      };
    }
  });

  // e606c08: p.5 (40 비례배분을 이용하여 문제 해결하기 - ② 82쪽 (4)) 직사각형의 둘레로 가로와 세로의 합 구하기
  T.push({
    id: 'e606c08',
    name: '직사각형의 둘레를 이용하여 가로와 세로의 합 구하기',
    pages: [5],
    level: 1,
    gen(R) {
      const pairs = [[3, 4], [2, 3], [3, 5], [4, 5], [5, 7], [2, 5], [4, 7], [5, 6]];
      const [a, b] = R.pick(pairs);
      const s = a + b;
      const m = R.int(3, 9);
      const halfPeri = s * m;
      const peri = halfPeri * 2;

      return {
        question: `가로와 세로의 비가 $${a} : ${b}$이고, 둘레가 $${peri}\\text{ cm}$인 직사각형이 있습니다. 둘레의 길이를 이용하여 직사각형의 가로와 세로의 합을 구할 때, □ 안에 알맞은 수를 쓰세요.\n$$${peri} \\div 2 = \\text{□}(\\text{cm})$$`,
        figure: {
          tool: 'drawGeoAreaE174H',
          input: {
            w: 320,
            h: 160,
            polys: [{ pts: [[70, 30], [250, 30], [250, 130], [70, 130]], fill: '하늘' }],
            labels: [{ x: 160, y: 80, text: `둘레: ${peri} cm`, fontSize: 16 }]
          }
        },
        answer: halfPeri,
        solution: `(직사각형의 가로와 세로의 합) $= (\\text{둘레}) \\div 2 = ${peri} \\div 2 = ${halfPeri}(\\text{cm})$이다.`
      };
    }
  });

  // e606c09: p.5 (40 비례배분을 이용하여 문제 해결하기 - ② 82쪽 (5)~(6)) 직사각형의 가로와 세로의 합을 비례배분하는 식 완성하기
  T.push({
    id: 'e606c09',
    name: '직사각형의 가로와 세로의 합을 비례배분하여 길이 구하기',
    pages: [5],
    level: 2,
    gen(R) {
      const pairs = [[3, 4], [2, 3], [3, 5], [4, 5], [5, 7], [2, 5], [4, 3], [5, 3], [7, 5]];
      const [a, b] = R.pick(pairs);
      const s = a + b;
      const m = R.int(3, 8);
      const halfPeri = s * m;
      const peri = halfPeri * 2;
      const wLen = a * m;
      const hLen = b * m;

      const askWidth = R.int(0, 1) === 0;
      const targetName = askWidth ? '가로' : '세로';
      const targetNum = askWidth ? a : b;
      const targetRes = askWidth ? wLen : hLen;

      const lines = [];
      if (askWidth) {
        lines.push(`(가로) = [㉠] × F([㉡], ${a}+${b}) = ${halfPeri} × [㉢] = [㉣](cm)`);
        lines.push(`(세로) = ${halfPeri} × F(${b}, ${a}+${b}) = ${halfPeri} × F(${b}, ${s}) = ${hLen}(cm)`);
      } else {
        lines.push(`(가로) = ${halfPeri} × F(${a}, ${a}+${b}) = ${halfPeri} × F(${a}, ${s}) = ${wLen}(cm)`);
        lines.push(`(세로) = [㉠] × F([㉡], ${a}+${b}) = ${halfPeri} × [㉢] = [㉣](cm)`);
      }

      const correct = `$${halfPeri}$, $${targetNum}$, $\\frac{${targetNum}}{${s}}$, $${targetRes}$`;
      const wrongs = [
        `$${peri}$, $${targetNum}$, $\\frac{${targetNum}}{${s}}$, $${targetRes * 2}$`,
        `$${halfPeri}$, $${targetNum}$, $\\frac{${targetNum}}{${s}}$, $${askWidth ? hLen : wLen}$`,
        `$${halfPeri}$, $${askWidth ? b : a}$, $\\frac{${askWidth ? b : a}}{${s}}$, $${targetRes}$`,
        `$${halfPeri}$, $${targetNum}$, $\\frac{${s}}{${targetNum}}$, $${targetRes}$`,
        `$${peri}$, $${targetNum}$, $\\frac{${targetNum}}{${s}}$, $${targetRes}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `가로와 세로의 비가 $${a} : ${b}$이고, 둘레가 $${peri}\\text{ cm}$인 직사각형의 가로와 세로의 합($${halfPeri}\\text{ cm}$)을 주어진 비로 비례배분하려고 합니다. ㉠, ㉡, ㉢(분수), ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: {
            mode: 'eqLines',
            boxed: true,
            align: 'left',
            lines: lines
          }
        },
        choices,
        answer,
        solution: `가로와 세로의 합은 $${peri} \\div 2 = ${halfPeri}(\\text{cm})$이고, (${targetName}) $= ${halfPeri} \\times \\frac{${targetNum}}{${a}+${b}} = ${halfPeri} \\times \\frac{${targetNum}}{${s}} = ${targetRes}(\\text{cm})$이다.`
      };
    }
  });

  // e606c10: p.6 (40 비례배분을 이용하여 문제 해결하기 - ② 83쪽 (1)~(3)) 문장에서 비를 찾아 비례배분하기
  T.push({
    id: 'e606c10',
    name: '인원수·날수·나이의 비에 따라 비례배분하기',
    pages: [6],
    level: 2,
    gen(R) {
      const type = R.int(1, 3);
      if (type === 1) {
        const names = [['은호네 모둠', '준우네 모둠'], ['민지네 모둠', '수호네 모둠'], ['가 모둠', '나 모둠'], ['1모둠', '2모둠']];
        const [g1, g2] = R.pick(names);
        const fruits = ['사과', '배', '귤', '감', '복숭아'];
        const fruit = R.pick(fruits);
        const pairs = [[8, 7], [6, 5], [5, 4], [7, 5], [5, 7], [4, 5], [7, 8]];
        const [a, b] = R.pick(pairs);
        const s = a + b;
        const m = R.int(8, 16);
        const total = s * m;
        const resA = a * m;
        const resB = b * m;

        const correct = `$${resA}$개, $${resB}$개`;
        const wrongs = [
          `$${resB}$개, $${resA}$개`,
          `$${resA + m}$개, $${resB - m}$개`,
          `$${resA - m}$개, $${resB + m}$개`,
          `$${resA + a}$개, $${resB + b}$개`,
          `$${resA}$개, $${resB + m}$개`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);

        return {
          question: `${g1} $${a}$명과 ${g2} $${b}$명은 과수원에서 ${fruit}${H.josa(fruit, '을를')} $${total}$개 땄습니다. 딴 ${fruit}${H.josa(fruit, '을를')} 학생 수의 비로 배분하면 ${g1}과 ${g2}은 각각 몇 개씩 갖게 되는지 차례로 짝 지은 것을 고르세요.`,
          choices,
          answer,
          solution: `학생 수의 비는 $${a} : ${b}$이므로 (${g1}) $= ${total} \\times \\frac{${a}}{${a}+${b}} = ${resA}$(개), (${g2}) $= ${total} \\times \\frac{${b}}{${a}+${b}} = ${resB}$(개)이다.`
        };
      } else if (type === 2) {
        const names = [['갑', '을'], ['삼촌', '고모'], ['김 씨', '박 씨']];
        const [p1, p2] = R.pick(names);
        const pairs = [[2, 3], [3, 4], [3, 5], [4, 5], [2, 5], [5, 3], [4, 3]];
        const [a, b] = R.pick(pairs);
        const s = a + b;
        const m = R.int(4, 10);
        const total = s * m;
        const resA = a * m;
        const resB = b * m;

        const correct = `$${resA}$만 원, $${resB}$만 원`;
        const wrongs = [
          `$${resB}$만 원, $${resA}$만 원`,
          `$${resA + m}$만 원, $${resB - m}$만 원`,
          `$${Math.max(1, resA - m)}$만 원, $${resB + m}$만 원`,
          `$${resA + a}$만 원, $${resB + b}$만 원`,
          `$${resA}$만 원, $${resB + m}$만 원`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);

        return {
          question: `${p1}${H.josa(p1, '은는')} $${a}$일 동안 일하고, ${p2}${H.josa(p2, '은는')} $${b}$일 동안 일하여 두 사람이 번 돈이 모두 $${total}$만 원이었습니다. 두 사람이 번 돈을 일한 날수의 비로 나누어 가지면 ${p1}${H.josa(p1, '과와')} ${p2}${H.josa(p2, '은는')} 각각 얼마씩 갖게 되는지 차례로 짝 지은 것을 고르세요.`,
          choices,
          answer,
          solution: `일한 날수의 비는 $${a} : ${b}$이므로 (${p1}) $= ${total} \\times \\frac{${a}}{${a}+${b}} = ${resA}$(만 원), (${p2}) $= ${total} \\times \\frac{${b}}{${a}+${b}} = ${resB}$(만 원)이다.`
        };
      } else {
        const rels = [['나', '누나'], ['나', '형'], ['동생', '언니'], ['동생', '오빠']];
        const [p1, p2] = R.pick(rels);
        const pairs = [[9, 13], [8, 12], [7, 11], [9, 11], [10, 14], [11, 13], [8, 10]];
        const [a, b] = R.pick(pairs);
        const s = a + b;
        const mults = [1000, 1500, 2000, 2500];
        const m = R.pick(mults);
        const total = s * m;
        const resA = a * m;
        const resB = b * m;

        const correct = `$${resA}$원, $${resB}$원`;
        const wrongs = [
          `$${resB}$원, $${resA}$원`,
          `$${resA + m}$원, $${resB - m}$원`,
          `$${resA - m}$원, $${resB + m}$원`,
          `$${resA + 1000}$원, $${resB - 1000}$원`,
          `$${resA}$원, $${resB + m}$원`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);

        return {
          question: `${p1}${H.josa(p1, '은는')} $${a}$살, ${p2}${H.josa(p2, '은는')} $${b}$살입니다. 아버지께서 주신 용돈 $${total}$원을 두 사람의 나이의 비에 따라 나누어 가지려고 할 때, ${p1}${H.josa(p1, '과와')} ${p2}${H.josa(p2, '은는')} 각각 얼마를 가지게 되는지 차례로 짝 지은 것을 고르세요.`,
          choices,
          answer,
          solution: `두 사람의 나이의 비는 $${a} : ${b}$이므로 (${p1}) $= ${total} \\times \\frac{${a}}{${a}+${b}} = ${resA}$(원), (${p2}) $= ${total} \\times \\frac{${b}}{${a}+${b}} = ${resB}$(원)이다.`
        };
      }
    }
  });

  // e606c11: p.6 (40 비례배분을 이용하여 문제 해결하기 - ② 83쪽 (4)) 표의 학생 수의 비에 따라 비례배분하기
  T.push({
    id: 'e606c11',
    name: '표의 학생 수의 비에 따라 물건 나누어 주기',
    pages: [6],
    level: 3,
    gen(R) {
      const items = [
        { name: '색종이', unit: '묶음' },
        { name: '도화지', unit: '장' },
        { name: '공책', unit: '권' },
        { name: '연필', unit: '자루' }
      ];
      const it = R.pick(items);
      const pairs = [
        [28, 22], [26, 24], [27, 23], [25, 20], [24, 21],
        [22, 18], [21, 19], [24, 16], [27, 18], [26, 14]
      ];
      const [s1, s2] = R.pick(pairs);
      const g = H.gcd(s1, s2);
      const a = s1 / g;
      const b = s2 / g;
      const sum = a + b;
      const mults = [10, 12, 15, 20, 25, 30, 40, 50, 60, 80, 100];
      const validM = mults.filter(m => m * sum >= 200 && m * sum <= 1000);
      const m = R.pick(validM);
      const total = m * sum;
      const resA = m * a;
      const resB = m * b;

      const correct = `$${resA}$${it.unit}, $${resB}$${it.unit}`;
      const wrongs = [
        `$${resB}$${it.unit}, $${resA}$${it.unit}`,
        `$${resA + m}$${it.unit}, $${resB - m}$${it.unit}`,
        `$${resA - m}$${it.unit}, $${resB + m}$${it.unit}`,
        `$${resA + 10}$${it.unit}, $${resB - 10}$${it.unit}`,
        `$${resA}$${it.unit}, $${resB + m}$${it.unit}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      const headerColors = ['노랑', '주황', '파랑', '초록', '분홍'];

      return {
        question: `${it.name} $${total}$${it.unit}을 학생 수의 비에 따라 두 반에 나누어 주려고 합니다. $1$반과 $2$반에 ${it.name}${H.josa(it.name, '을를')} 각각 몇 ${it.unit}씩 나누어 주어야 하는지 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawTableE163H',
          input: {
            layout: 'rowHeader',
            headerColor: R.pick(headerColors),
            rows: [
              ['반', '1', '2'],
              ['학생 수(명)', s1, s2]
            ]
          }
        },
        choices,
        answer,
        solution: `$1$반과 $2$반의 학생 수의 비는 $${s1} : ${s2} = ${a} : ${b}$이므로 ($1$반) $= ${total} \\times \\frac{${a}}{${a}+${b}} = ${resA}$(${it.unit}), ($2$반) $= ${total} \\times \\frac{${b}}{${a}+${b}} = ${resB}$(${it.unit})이다.`
      };
    }
  });

  // e606c12: p.6 (40 비례배분을 이용하여 문제 해결하기 - ② 83쪽 (5)) 끈으로 만든 직사각형의 가로와 세로 각각 구하기
  T.push({
    id: 'e606c12',
    name: '둘레와 가로·세로의 비가 주어진 직사각형의 가로와 세로 구하기',
    pages: [6],
    level: 3,
    gen(R) {
      const pairs = [[9, 5], [7, 5], [5, 3], [7, 4], [8, 5], [5, 4], [7, 3], [6, 5], [9, 7]];
      const [a, b] = R.pick(pairs);
      const s = a + b;
      const m = R.int(3, 7);
      const halfPeri = s * m;
      const peri = halfPeri * 2;
      const wLen = a * m;
      const hLen = b * m;

      const correct = `$${wLen}\\text{ cm}$, $${hLen}\\text{ cm}$`;
      const wrongs = [
        `$${hLen}\\text{ cm}$, $${wLen}\\text{ cm}$`,
        `$${wLen * 2}\\text{ cm}$, $${hLen * 2}\\text{ cm}$`,
        `$${wLen + m}\\text{ cm}$, $${hLen - m}\\text{ cm}$`,
        `$${wLen - m}\\text{ cm}$, $${hLen + m}\\text{ cm}$`,
        `$${hLen * 2}\\text{ cm}$, $${wLen * 2}\\text{ cm}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `길이가 $${peri}\\text{ cm}$인 끈을 겹치지 않게 모두 사용하여 가로와 세로의 비가 $${a} : ${b}$인 직사각형을 만들려고 합니다. 직사각형의 가로(㉠)와 세로(㉡)를 각각 몇 $\\text{cm}$로 해야 하는지 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawGeoAreaE174H',
          input: {
            w: 320,
            h: 180,
            polys: [{ pts: [[65, 25], [245, 25], [245, 130], [65, 130]], fill: '노랑' }],
            dims: [
              { p1: [65, 130], p2: [245, 130], label: '[㉠] cm', bulge: 24 },
              { p1: [245, 25], p2: [245, 130], label: '[㉡] cm', bulge: -28 }
            ]
          }
        },
        choices,
        answer,
        solution: `(가로) $+$ (세로) $= ${peri} \\div 2 = ${halfPeri}(\\text{cm})$이므로 (가로) $= ${halfPeri} \\times \\frac{${a}}{${a}+${b}} = ${wLen}(\\text{cm})$, (세로) $= ${halfPeri} \\times \\frac{${b}}{${a}+${b}} = ${hLen}(\\text{cm})$이다.`
      };
    }
  });

  // e606c13: p.6 (40 비례배분을 이용하여 문제 해결하기 - ② 83쪽 (6)) 둘레와 가로·세로의 비가 주어진 직사각형의 가로와 세로의 차 구하기
  T.push({
    id: 'e606c13',
    name: '둘레와 가로·세로의 비가 주어진 직사각형의 가로와 세로의 차 구하기',
    pages: [6],
    level: 3,
    gen(R) {
      const pairs = [
        [7, 6], [7, 5], [8, 5], [9, 5], [7, 4], [5, 3], [5, 4],
        [8, 7], [9, 7], [6, 5], [7, 3], [9, 4]
      ];
      const [a, b] = R.pick(pairs);
      const s = a + b;
      const m = R.int(3, 8);
      const halfPeri = s * m;
      const peri = halfPeri * 2;
      const wLen = a * m;
      const hLen = b * m;
      const diff = Math.abs(wLen - hLen);

      return {
        question: `둘레가 $${peri}\\text{ cm}$인 직사각형이 있습니다. 이 직사각형의 가로와 세로의 비가 $${a} : ${b}$일 때, 직사각형의 가로와 세로의 차는 몇 $\\text{cm}$인가요?`,
        figure: {
          tool: 'drawGeoAreaE174H',
          input: {
            w: 320,
            h: 160,
            polys: [{ pts: [[70, 30], [250, 30], [250, 130], [70, 130]], fill: '초록' }],
            labels: [{ x: 160, y: 80, text: `가로 : 세로 = ${a} : ${b}`, fontSize: 16 }]
          }
        },
        answer: diff,
        solution: `(가로) $+$ (세로) $= ${peri} \\div 2 = ${halfPeri}(\\text{cm})$이므로 (가로) $= ${halfPeri} \\times \\frac{${a}}{${a}+${b}} = ${wLen}(\\text{cm})$, (세로) $= ${halfPeri} \\times \\frac{${b}}{${a}+${b}} = ${hLen}(\\text{cm})$이다. 따라서 차는 $${wLen} - ${hLen} = ${diff}(\\text{cm})$이다.`
      };
    }
  });

  // 로컬 보정(발문만): 묻는 말끝을 「…구하세요.」 로
  T.forEach(t => { const g = t.gen; t.gen = R => { const r = g(R); r.question = r.question.replace(/인가요\?$/, '인지 구하세요.').replace(/일까요\?$/, '인지 구하세요.').replace(/(있|되|하)나요\?$/, '$1는지 구하세요.').replace(/(할|될|일|릴)까요\?$/, (m, a) => ({ 할: '하는지', 될: '되는지', 일: '인지', 릴: '리는지' })[a] + ' 구하세요.'); return r; }; });
  // 로컬 보정: 아르곤 수리 도구(Fix3)로 바꿔 씀
  T.forEach(t => { if (t.id !== 'e606c01') return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && f.tool === 'drawPropDiagramE228H') f.tool = 'drawPropDiagramE228HFix3'; return r; }; });
  return {
    unit: 'e606c',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e606c',e)}}
