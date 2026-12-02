// ---- e203a
if(!CALLS['e203a']){CALLS['e203a']=1;try{
REGISTER((function (H) {
  const T = [];

  const ITEMS = [
    { kind: '귤', color: '주황' },
    { kind: '꽃', color: '분홍' },
    { kind: '별', color: '노랑' },
    { kind: '구슬', color: '파랑' },
    { kind: '풍선', color: '분홍' }
  ];

  // 1쪽: 묶음 그림과 뛰어 세기 연결 원 + 같은 수를 여러 번 더하는 식
  T.push({
    id: 'e203a01',
    name: '묶음 그림과 뛰어 세기로 같은 수 더하기',
    pages: [1],
    level: 1,
    gen(R) {
      const pairs = [
        [2, 3], [2, 4], [2, 5], [2, 6],
        [3, 3], [3, 4], [3, 5],
        [4, 2], [4, 3], [4, 4],
        [5, 2], [5, 3], [5, 4],
        [6, 2], [6, 3], [6, 4],
        [7, 2], [7, 3],
        [8, 2], [8, 3],
        [9, 2]
      ];
      const [a, k] = R.pick(pairs);
      const item = R.pick(ITEMS);
      const total = a * k;

      const labels = ['㉠', '㉡', '㉢', '㉣', '㉤', '㉥'];
      const chain = [a];
      const ansParts = [];
      for (let i = 2; i <= k; i++) {
        chain.push(labels[i - 2]);
        ansParts.push(a * i);
      }
      const lastLabel = labels[k - 1];
      ansParts.push(total);

      const addExpr = Array(k).fill(a).join(' + ') + ' = ' + lastLabel;
      const usedLabels = labels.slice(0, k).join(', ');
      const correct = ansParts.join(', ');

      const wrongs = [
        ansParts.map((v, idx) => (idx === ansParts.length - 1 ? v + a : v)).join(', '),
        ansParts.map((v) => v + 1).join(', '),
        ansParts.map((v) => Math.max(2, v - 1)).join(', '),
        ansParts.map((v, idx) => a + idx + 1).join(', '),
        ansParts.map((v) => v + a).join(', '),
        ansParts.map((v, idx) => (idx === 0 ? v + 1 : v)).join(', ')
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ' + usedLabels + '에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawGroupCountE41H',
          input: {
            mode: 'bundleAndChain',
            kind: item.kind,
            color: item.color,
            groups: k,
            perGroup: a,
            cols: k,
            groupBorder: true,
            chain: chain,
            footer: addExpr
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '$씩 $' + k + '$번 뛰어 세면 ' + ansParts.slice(0, -1).map(x => '$' + x + '$').join(', ') + '이므로 $' + Array(k).fill(a).join('+') + '=' + total + '$이다.'
      };
    }
  });

  // 2쪽, 4쪽: 같은 수를 여러 번 더하기 (식만 있는 단순 계산)
  T.push({
    id: 'e203a02',
    name: '같은 수를 여러 번 더하기',
    pages: [2, 4],
    level: 1,
    gen(R) {
      const a = R.int(2, 9);
      const k = R.int(3, 6);
      const total = a * k;
      const expr = Array(k).fill(a).join('+');
      return {
        question: '다음을 계산하세요.\n$' + expr + '=$ □',
        answer: total,
        solution: '$' + a + '$을 $' + k + '$번 더하면 $' + expr + '=' + total + '$이다.'
      };
    }
  });

  // 3쪽: 묶음 그림을 보고 같은 수를 여러 번 더한 합 구하기
  T.push({
    id: 'e203a03',
    name: '그림을 보고 같은 수를 여러 번 더하기',
    pages: [3],
    level: 1,
    gen(R) {
      const pairs = [
        [2, 3], [2, 4], [2, 5],
        [3, 3], [3, 4], [3, 5],
        [4, 3], [4, 4], [4, 5],
        [5, 3], [5, 4], [5, 5],
        [6, 3], [6, 4],
        [7, 3], [7, 4],
        [8, 3], [8, 4],
        [9, 2], [9, 3]
      ];
      const [a, k] = R.pick(pairs);
      const item = R.pick(ITEMS);
      const container = R.pick(['box', 'plate', 'tray']);
      const total = a * k;
      const expr = Array(k).fill(a).join(' + ') + ' = [□]';

      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMultGroupsE42H',
          input: {
            mode: 'bundles',
            kind: item.kind,
            color: item.color,
            perGroup: a,
            groups: k,
            container: container,
            footer: [expr]
          }
        },
        answer: total,
        solution: '$' + a + '$씩 $' + k + '$묶음이므로 $' + Array(k).fill(a).join('+') + '=' + total + '$이다.'
      };
    }
  });

  // 5쪽 (1)~(2): 그림을 보고 덧셈식과 곱셈식의 결과 빈칸 채우기
  T.push({
    id: 'e203a04',
    name: '그림을 보고 덧셈식과 곱셈식의 값 구하기',
    pages: [5],
    level: 2,
    gen(R) {
      const pairs = [
        [2, 2], [2, 3], [2, 4], [2, 5],
        [3, 2], [3, 3], [3, 4], [3, 5],
        [4, 2], [4, 3], [4, 4],
        [5, 2], [5, 3], [5, 4],
        [6, 2], [6, 3], [6, 4],
        [7, 2], [7, 3],
        [8, 2], [8, 3],
        [9, 2], [9, 3]
      ];
      const [a, k] = R.pick(pairs);
      const item = R.pick(ITEMS);
      const total = a * k;
      const addLine = Array(k).fill(a).join(' + ') + ' = [㉠]';
      const multLine = a + ' × ' + k + ' = [㉡]';
      const correct = total + ', ' + total;
      const wrongs = [
        (total + a) + ', ' + (total + a),
        (total - a > 0 ? total - a : total + 2) + ', ' + (total - a > 0 ? total - a : total + 2),
        (a + k) + ', ' + (a + k),
        total + ', ' + k,
        (total + 1) + ', ' + (total + 1),
        (total > 2 ? total - 1 : total + 3) + ', ' + (total > 2 ? total - 1 : total + 3)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMultGroupsE42H',
          input: {
            mode: 'bundles',
            kind: item.kind,
            color: item.color,
            perGroup: a,
            groups: k,
            container: 'box',
            footer: [addLine, multLine]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '$을 $' + k + '$번 더하면 $' + total + '$이므로 $' + a + '\\times' + k + '=' + total + '$이다.'
      };
    }
  });

  // 5쪽 (3)~(6): 그림을 보고 덧셈식과 곱셈식(곱하는 수, 곱) 빈칸 채우기
  T.push({
    id: 'e203a05',
    name: '그림을 보고 덧셈식을 곱셈식으로 나타내기',
    pages: [5],
    level: 2,
    gen(R) {
      const pairs = [
        [2, 3], [2, 4], [2, 5],
        [3, 2], [3, 3], [3, 4],
        [4, 2], [4, 3], [4, 4],
        [5, 2], [5, 3], [5, 4],
        [6, 2], [6, 3], [6, 4],
        [7, 2], [7, 3],
        [8, 2], [8, 3],
        [9, 2], [9, 3]
      ];
      const [a, k] = R.pick(pairs);
      const item = R.pick(ITEMS);
      const total = a * k;
      const addLine = Array(k).fill(a).join(' + ') + ' = [㉠]';
      const multLine = a + ' × [㉡] = [㉢]';
      const correct = total + ', ' + k + ', ' + total;
      const wrongs = [
        total + ', ' + a + ', ' + total,
        (total + a) + ', ' + k + ', ' + (total + a),
        total + ', ' + (k + 1) + ', ' + total,
        (a + k) + ', ' + k + ', ' + (a + k),
        total + ', ' + k + ', ' + (total + a),
        (total > a ? total - a : total + 2) + ', ' + k + ', ' + (total > a ? total - a : total + 2)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMultGroupsE42H',
          input: {
            mode: 'bundles',
            kind: item.kind,
            color: item.color,
            perGroup: a,
            groups: k,
            container: 'box',
            footer: [addLine, multLine]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '$을 $' + k + '$번 더하면 $' + total + '$이고, 곱셈식으로 나타내면 $' + a + '\\times' + k + '=' + total + '$이다.'
      };
    }
  });

  // 6쪽, 7쪽, 9쪽: 반복되는 덧셈식을 곱셈식으로 나타내기 (화살표 식)
  T.push({
    id: 'e203a06',
    name: '반복되는 덧셈식을 곱셈식으로 나타내기',
    pages: [6, 7, 9],
    level: 2,
    gen(R) {
      const a = R.int(2, 9);
      const k = R.int(2, 9);
      const total = a * k;
      const correct = total + ', ' + a + ', ' + k + ', ' + total;
      const wrongs = [
        total + ', ' + k + ', ' + a + ', ' + total,
        (total + a) + ', ' + a + ', ' + k + ', ' + (total + a),
        total + ', ' + a + ', ' + (k + 1) + ', ' + total,
        (total > a ? total - a : total + 2) + ', ' + a + ', ' + k + ', ' + (total > a ? total - a : total + 2),
        (a + k) + ', ' + a + ', ' + k + ', ' + (a + k),
        total + ', ' + (a + 1) + ', ' + k + ', ' + total
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMultExprE42H',
          input: { mode: 'box', lines: [Array(k).fill(a).join(' + ') + ' = [' + ['㉠', '㉡', '㉢', '㉣'][0] + ']', '⇨ [' + ['㉠', '㉡', '㉢', '㉣'][1] + '] × [' + ['㉠', '㉡', '㉢', '㉣'][2] + '] = [' + ['㉠', '㉡', '㉢', '㉣'][3] + ']'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '$을 $' + k + '$번 더한 합은 $' + total + '$이므로 곱셈식으로 나타내면 $' + a + '\\times' + k + '=' + total + '$이다.'
      };
    }
  });

  // 8쪽, 10쪽: <보기>와 같이 덧셈을 이용하여 곱셈하기
  T.push({
    id: 'e203a07',
    name: '덧셈을 이용하여 곱셈하기',
    pages: [8, 10],
    level: 2,
    gen(R) {
      const pairs = [
        [2, 4], [2, 5], [2, 6], [2, 7],
        [3, 2], [3, 4], [3, 5], [3, 6],
        [4, 3], [4, 4], [4, 5], [4, 6],
        [5, 2], [5, 3], [5, 4], [5, 5], [5, 6],
        [6, 2], [6, 3], [6, 4], [6, 5],
        [7, 2], [7, 3], [7, 4],
        [8, 2], [8, 3], [8, 4],
        [9, 2], [9, 3], [9, 4], [9, 5]
      ];
      const [a, k] = R.pick(pairs);
      const total = a * k;
      const exPair = a === 2 && k === 3 ? [3, 4] : [2, 3];
      const exA = exPair[0], exK = exPair[1], exTot = exA * exK;
      const exAdd = Array(exK).fill(exA).join('+');

      const addCorrect = Array(k).fill(a).join('+') + '=' + total;
      const correct = '㉠ ' + total + ', ㉡ ' + addCorrect;

      const addSwapped = Array(a).fill(k).join('+') + '=' + total;
      const addPlusOne = Array(k + 1).fill(a).join('+') + '=' + (total + a);
      const addMinusOne = k > 2 ? Array(k - 1).fill(a).join('+') + '=' + (total - a) : Array(k).fill(a + 1).join('+') + '=' + ((a + 1) * k);
      const addWrongSum = Array(k).fill(a).join('+') + '=' + (total + a);
      const addTwoOnly = a + '+' + k + '=' + (a + k);

      const wrongs = [
        '㉠ ' + total + ', ㉡ ' + addSwapped,
        '㉠ ' + (total + a) + ', ㉡ ' + addPlusOne,
        '㉠ ' + (k > 2 ? total - a : (a + 1) * k) + ', ㉡ ' + addMinusOne,
        '㉠ ' + (total + a) + ', ㉡ ' + addWrongSum,
        '㉠ ' + (a + k) + ', ㉡ ' + addTwoOnly
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '<보기>와 같이 덧셈을 이용하여 곱셈을 할 때, ㉠에 알맞은 수와 ㉡에 알맞은 덧셈식을 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMultExprE42H',
          input: {
            mode: 'exampleAndWork',
            ex: [
              exA + ' × ' + exK + ' = ' + exTot,
              '⇨ 덧셈식: ' + exAdd + '=' + exTot
            ],
            work: [
              a + ' × ' + k + ' = [㉠]',
              '⇨ 덧셈식: [㉡]'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '\\times' + k + '$은 $' + a + '$을 $' + k + '$번 더한 것과 같으므로 덧셈식은 $' + addCorrect + '$이고 곱은 $' + total + '$이다.'
      };
    }
  });

  return {
    unit: 'e203a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e203a',e)}}
