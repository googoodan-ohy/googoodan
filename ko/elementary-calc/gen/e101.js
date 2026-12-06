// ---- e101
if(!CALLS['e101']){CALLS['e101']=1;try{
REGISTER((function (H) {
  // 학습지에 없는 0 은 오답 보기에도 쓰지 않는다
  const _c = H.choices;
  const _z = (x) => /(^|[^0-9])0([^0-9]|$)/.test(String(x));
  H = Object.assign({}, H, { choices: (R, c, w) => _c(R, c, w.filter((x) => !_z(x)).concat([1, 2, 3, -1].map((d) => String(c).replace(/[0-9]+/g, (n) => Math.max(1, Math.min(10, +n + d))))).filter((x) => !_z(x))) });
  const T = [];

  const ITEMS = [
    { kind: '사과', color: '빨강' },
    { kind: '연필', color: '노랑' },
    { kind: '꽃', color: '분홍' },
    { kind: '당근', color: '주황' },
    { kind: '튤립', color: '빨강' },
    { kind: '농구공', color: '주황' },
    { kind: '축구공', color: '파랑' },
    { kind: '아이스크림', color: '분홍' },
    { kind: '구슬', color: '파랑' },
    { kind: '나비', color: '노랑' }
  ];

  // 1. 4쪽: 9까지의 수에서 +1 (수 띠와 화살표)
  T.push({
    id: 'e10101',
    name: '9까지의 수에서 +1 (수 띠와 화살표)',
    pages: [1],
    level: 1,
    gen(R) {
      const start = 1;
      const n = R.int(start, start + 7);
      const ans = n + 1;
      const askRight = R.int(0, 1) === 1;
      const idxT = ans - start;
      const cells = [];
      for (let i = 0; i < 9; i++) {
        const val = start + i;
        cells.push(val === ans ? '□' : String(val));
      }
      const figure = askRight
        ? { tool: 'drawFlowWS', input: { nodes: [String(n), '□'], arrows: [{ label: '+1', dir: 1 }], box: [1] } }
        : { tool: 'drawCellsWS', input: { cells, shape: 'strip', blank: [idxT], arcs: [[idxT - 1, idxT]] } };
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure,
        answer: ans,
        solution: H.m(n, '보다') + ' $1$ 큰 수는 바로 다음 수인 ' + H.m(ans, '이다') + '.'
      };
    }
  });

  // 2. 5쪽: 다음 수와 +1 덧셈식
  T.push({
    id: 'e10102',
    name: '다음 수와 +1 덧셈식',
    pages: [2],
    level: 1,
    gen(R) {
      const n = R.int(1, 8);
      const ans = n + 1;
      const variant = R.int(0, 2);
      const qList = [
        '그림의 화살표를 따라 $' + n + '+1=$ □에서 □ 안에 알맞은 수를 쓰세요.',
        H.m(n, '의') + ' 바로 다음 수를 구해 □ 안에 알맞은 수를 쓰세요.\n$' + n + '+1=$ □',
        '그림을 보고 $' + n + '+1=$ □에서 □ 안에 알맞은 수를 쓰세요.'
      ];
      return {
        question: qList[variant],
        figure: {
          tool: 'drawFlowWS',
          input: { nodes: [String(n), '□'], arrows: [{ label: '다음 수', dir: 1 }], box: [1] }
        },
        answer: ans,
        solution: H.m(n, '의') + ' 다음 수는 $' + ans + '$이므로 $' + n + '+1=' + ans + '$이다.'
      };
    }
  });

  // 3. 6쪽: 9까지의 수에서 -1 (수 띠와 화살표)
  T.push({
    id: 'e10103',
    name: '9까지의 수에서 -1 (수 띠와 화살표)',
    pages: [3],
    level: 1,
    gen(R) {
      const start = 1;
      const n = R.int(start + 1, start + 8);
      const ans = n - 1;
      const askRight = R.int(0, 1) === 1;
      const idxT = ans - start;
      const cells = [];
      for (let i = 0; i < 9; i++) {
        const val = start + i;
        cells.push(val === ans ? '□' : String(val));
      }
      const figure = askRight
        ? { tool: 'drawFlowWS', input: { nodes: ['□', String(n)], arrows: [{ label: '−1', dir: -1 }], box: [0] } }
        : { tool: 'drawCellsWS', input: { cells, shape: 'strip', blank: [idxT], arcs: [[idxT + 1, idxT]] } };
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure,
        answer: ans,
        solution: H.m(n, '보다') + ' $1$ 작은 수는 바로 앞의 수인 ' + H.m(ans, '이다') + '.'
      };
    }
  });

  // 4. 7쪽: 이전 수와 -1 뺄셈식
  T.push({
    id: 'e10104',
    name: '이전 수와 -1 뺄셈식',
    pages: [4],
    level: 1,
    gen(R) {
      const n = R.int(2, 10);
      const ans = n - 1;
      const variant = R.int(0, 2);
      const qList = [
        '그림의 화살표를 따라 $' + n + '-1=$ □에서 □ 안에 알맞은 수를 쓰세요.',
        H.m(n, '의') + ' 바로 앞의 수를 구해 □ 안에 알맞은 수를 쓰세요.\n$' + n + '-1=$ □',
        '그림을 보고 $' + n + '-1=$ □에서 □ 안에 알맞은 수를 쓰세요.'
      ];
      return {
        question: qList[variant],
        figure: {
          tool: 'drawFlowWS',
          input: { nodes: ['□', String(n)], arrows: [{ label: '이전 수', dir: -1 }], box: [0] }
        },
        answer: ans,
        solution: H.m(n, '의') + ' 이전 수는 $' + ans + '$이므로 $' + n + '-1=' + ans + '$이다.'
      };
    }
  });

  // 5. 8쪽: 9까지의 수에서 +1, -1 (이전 수와 다음 수 수 띠)
  T.push({
    id: 'e10105',
    name: '9까지의 수에서 +1, -1 (수 띠와 화살표)',
    pages: [5],
    level: 2,
    gen(R) {
      const n = R.int(2, 9);
      const prev = n - 1, next = n + 1;
      const mode = R.int(0, 2);
      const useFlow = R.int(0, 1) === 1;
      // 한 칸만 묻는 문제(mode 1, 2)는 묻지 않는 쪽에 실제 수를 보여 준다(빈칸이 둘로 보이지 않게)
      const lo = mode === 2 ? String(prev) : '㉠', hi = mode === 1 ? String(next) : '㉡';
      const blanks = mode === 0 ? [0, 2] : (mode === 1 ? [0] : [2]);
      const figure = useFlow
        ? {
            tool: 'drawFlowWS',
            input: {
              nodes: [lo, String(n), hi],
              arrows: [{ label: '−1', dir: -1 }, { label: '+1', dir: 1 }],
              box: blanks
            }
          }
        : {
            tool: 'drawCellsWS',
            input: {
              cells: [lo, String(n), hi],
              shape: 'strip',
              blank: blanks,
              arcs: [[1, 0], [1, 2]],
              captions: [{ at: 0, text: '이전 수' }, { at: 2, text: '다음 수' }]
            }
          };
      if (mode === 0) {
        const correct = '$' + prev + '$, $' + next + '$';
        const wrongs = [
          '$' + next + '$, $' + prev + '$',
          '$' + prev + '$, $' + n + '$',
          '$' + n + '$, $' + next + '$',
          '$' + (prev > 1 ? prev - 1 : prev + 2) + '$, $' + next + '$',
          '$' + prev + '$, $' + (next + 1) + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '그림의 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure,
          choices: ch.choices,
          answer: ch.answer,
          solution: H.m(n, '의') + ' 이전 수 ㉠은 $' + prev + '$, 다음 수 ㉡은 $' + next + '$이다.'
        };
      }
      const askPrev = mode === 1;
      return {
        question: '그림에서 ' + (askPrev ? '㉠' : '㉡') + '에 알맞은 수를 쓰세요.',
        figure,
        answer: askPrev ? prev : next,
        solution: H.m(n, '보다') + ' $1$ ' + (askPrev ? '작은 수는 $' + prev + '$' : '큰 수는 $' + next + '$') + '이다.'
      };
    }
  });

  // 6. 9쪽: 이전 수·다음 수와 +1, -1 식
  T.push({
    id: 'e10106',
    name: '이전 수·다음 수와 +1, -1 식',
    pages: [6],
    level: 2,
    gen(R) {
      const n = R.int(2, 9);
      const prev = n - 1, next = n + 1;
      const mode = R.int(0, 2);
      const figure = {
        tool: 'drawFlowWS',
        input: {
          nodes: ['㉠', String(n), '㉡'],
          arrows: [{ label: '이전 수', dir: -1 }, { label: '다음 수', dir: 1 }],
          box: [0, 2]
        }
      };
      if (mode === 0) {
        const correct = '$' + prev + '$, $' + next + '$';
        const wrongs = [
          '$' + next + '$, $' + prev + '$',
          '$' + prev + '$, $' + n + '$',
          '$' + n + '$, $' + next + '$',
          '$' + (prev > 1 ? prev - 1 : prev + 2) + '$, $' + next + '$',
          '$' + prev + '$, $' + (next + 1) + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$' + n + '+1=$ ㉡,  $' + n + '-1=$ ㉠',
          figure,
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + n + '-1=' + prev + '$이므로 ㉠은 $' + prev + '$, $' + n + '+1=' + next + '$이므로 ㉡은 $' + next + '$이다.'
        };
      }
      const askPrev = mode === 1;
      return {
        question: '그림을 보고 ' + (askPrev ? '㉠' : '㉡') + '에 알맞은 수를 쓰세요.\n$' + n + '+1=$ ㉡,  $' + n + '-1=$ ㉠',
        figure,
        answer: askPrev ? prev : next,
        solution: askPrev ? ('$' + n + '-1=' + prev + '$이다.') : ('$' + n + '+1=' + next + '$이다.')
      };
    }
  });

  // 7. 10쪽: 그림을 보고 많습니다/적습니다, 큽니다/작습니다 고르기
  T.push({
    id: 'e10107',
    name: '두 묶음의 개수와 수의 크기 비교 (말 고르기)',
    pages: [7],
    level: 2,
    gen(R) {
      const pair = R.sample(ITEMS, 2);
      const c1 = R.int(1, 9);
      let c2 = R.int(1, 9);
      while (c2 === c1) c2 = R.int(1, 9);
      const more = c1 > c2;
      const w1 = more ? '많습니다' : '적습니다';
      const w2 = more ? '큽니다' : '작습니다';
      const correct = '㉠ ' + w1 + ', ㉡ ' + w2;
      const wrongs = [
        '㉠ ' + (more ? '적습니다' : '많습니다') + ', ㉡ ' + (more ? '작습니다' : '큽니다'),
        '㉠ ' + w1 + ', ㉡ ' + (more ? '작습니다' : '큽니다'),
        '㉠ ' + (more ? '적습니다' : '많습니다') + ', ㉡ ' + w2,
        '㉠ ' + w2 + ', ㉡ ' + w1
      ];
      const ch = H.choices(R, correct, wrongs);
      const q = '그림을 보고 ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.\n' +
        '• ' + pair[0].kind + H.josa(pair[0].kind, '은는') + ' ' + pair[1].kind + '보다 ( ㉠ ).\n' +
        '• ' + H.m(c1, '은는') + ' $' + c2 + '$보다 ( ㉡ ).';
      return {
        question: q,
        figure: {
          tool: 'drawObjectGroupE01H',
          input: {
            mode: 'twoBoxCompare',
            left: { kind: pair[0].kind, count: c1, color: pair[0].color },
            right: { kind: pair[1].kind, count: c2, color: pair[1].color }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: pair[0].kind + '($' + c1 + '$개)' + H.josa(pair[0].kind, '은는') + ' ' + pair[1].kind + '($' + c2 + '$개)보다 ' + (more ? '많다' : '적다') + '. 따라서 ' + H.m(c1, '은는') + ' $' + c2 + '$보다 ' + w2 + '.'
      };
    }
  });

  // 8. 11쪽: 그림을 보고 '□은 □보다 큽니다/작습니다'에 알맞은 수 찾기
  T.push({
    id: 'e10108',
    name: '그림을 보고 두 수의 크기 비교 문장 완성하기',
    pages: [8],
    level: 2,
    gen(R) {
      const pair = R.sample(ITEMS, 2);
      const c1 = R.int(1, 9);
      let c2 = R.int(1, 9);
      while (c2 === c1) c2 = R.int(1, 9);
      const big = Math.max(c1, c2), small = Math.min(c1, c2);
      const askBigSent = R.int(0, 1) === 0;
      const hi = c1 > c2 ? 0 : 1;
      const A = pair[askBigSent ? hi : 1 - hi].kind, B = pair[askBigSent ? 1 - hi : hi].kind;
      const sent = A + '의 수 ㉠은 ' + B + '의 수 ㉡보다 ' + (askBigSent ? '큽니다.' : '작습니다.');
      const a1 = askBigSent ? big : small;
      const a2 = askBigSent ? small : big;
      const correct = '$' + a1 + '$, $' + a2 + '$';
      const wrongs = [
        '$' + a2 + '$, $' + a1 + '$',
        '$' + a1 + '$, $' + (a2 + 1) + '$',
        '$' + (a1 > 1 ? a1 - 1 : a1 + 2) + '$, $' + a2 + '$',
        '$' + (a2 + 1) + '$, $' + a1 + '$',
        '$' + a1 + '$, $' + (a2 + 2) + '$',
        '$' + (a1 + 1) + '$, $' + a2 + '$',
        '$' + (a1 + 2) + '$, $' + (a2 + 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 다음 문장의 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n「 ' + sent + ' 」',
        figure: {
          tool: 'drawObjectGroupE01H',
          input: {
            mode: 'twoBoxCompare',
            left: { kind: pair[0].kind, count: c1, color: pair[0].color },
            right: { kind: pair[1].kind, count: c2, color: pair[1].color }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: pair[0].kind + H.josa(pair[0].kind, '은는') + ' $' + c1 + '$개, ' + pair[1].kind + H.josa(pair[1].kind, '은는') + ' $' + c2 + '$개이므로 ' + H.m(big, '은는') + ' $' + small + '$보다 크고, ' + H.m(small, '은는') + ' $' + big + '$보다 작다.'
      };
    }
  });

  // 9. 12쪽, 14쪽: 두 수 중 더 큰 수 찾기
  T.push({
    id: 'e10109',
    name: '9까지의 수에서 더 큰 수 찾기',
    pages: [9, 11],
    level: 1,
    gen(R) {
      const a = R.int(1, 9);
      let b = R.int(1, 9);
      while (b === a) b = R.int(1, 9);
      const ans = Math.max(a, b);
      const small = Math.min(a, b);
      return {
        question: '두 수 중에서 더 큰 수를 쓰세요.',
        figure: {
          tool: 'drawCellsWS',
          input: { cells: [String(a), String(b)], shape: 'strip', blank: [] }
        },
        answer: ans,
        solution: H.m(ans, '이가') + ' $' + small + '$보다 더 큰 수이다.'
      };
    }
  });

  // 10. 13쪽, 15쪽: 두 수 중 더 작은 수 찾기
  T.push({
    id: 'e10110',
    name: '9까지의 수에서 더 작은 수 찾기',
    pages: [10, 12],
    level: 1,
    gen(R) {
      const a = R.int(1, 9);
      let b = R.int(1, 9);
      while (b === a) b = R.int(1, 9);
      const ans = Math.min(a, b);
      const big = Math.max(a, b);
      return {
        question: '두 수 중에서 더 작은 수를 쓰세요.',
        figure: {
          tool: 'drawCellsWS',
          input: { cells: [String(a), String(b)], shape: 'strip', blank: [] }
        },
        answer: ans,
        solution: H.m(ans, '이가') + ' $' + big + '$보다 더 작은 수이다.'
      };
    }
  });

  // 11. 16쪽(1~6), 18쪽(1~6): 동그라미 줄에서 두 수 사이의 수 1개 구하기
  T.push({
    id: 'e10111',
    name: '두 수 사이의 수 구하기 (동그라미 빈칸 1개)',
    pages: [13, 15],
    level: 1,
    gen(R) {
      const a = R.int(1, 7);
      const b = a + 2;
      const ans = a + 1;
      const showLabel = R.int(0, 1) === 0;
      const input = {
        cells: [String(a), '□', String(b)],
        shape: 'circle',
        blank: [1]
      };
      if (showLabel) input.captions = [{ at: 1, text: '사이의 수' }];
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawCellsWS', input },
        answer: ans,
        solution: H.m(a, '과와') + ' $' + b + '$ 사이의 수는 ' + H.m(ans, '이다') + '.'
      };
    }
  });

  // 12. 16쪽(7~8), 18쪽(7~10): 동그라미 줄에서 두 수 사이의 수 2개 구하기
  T.push({
    id: 'e10112',
    name: '두 수 사이의 수 구하기 (동그라미 빈칸 2개)',
    pages: [13, 15],
    level: 2,
    gen(R) {
      const a = R.int(1, 6);
      const b = a + 3;
      const n1 = a + 1, n2 = a + 2;
      const showLabel = R.int(0, 1) === 0;
      const input = {
        cells: [String(a), '㉠', '㉡', String(b)],
        shape: 'circle',
        blank: [1, 2]
      };
      if (showLabel) input.captions = [{ at: 1.5, text: '사이의 수' }];
      const correct = '$' + n1 + '$, $' + n2 + '$';
      const wrongs = [
        '$' + n2 + '$, $' + n1 + '$',
        '$' + a + '$, $' + n1 + '$',
        '$' + n2 + '$, $' + b + '$',
        '$' + n1 + '$, $' + b + '$',
        '$' + (a > 1 ? a - 1 : b + 1) + '$, $' + n1 + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림의 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawCellsWS', input },
        choices: ch.choices,
        answer: ch.answer,
        solution: H.m(a, '과와') + ' $' + b + '$ 사이의 수는 $' + n1 + '$, $' + n2 + '$이다.'
      };
    }
  });

  // 13. 18쪽(11~12): 동그라미 줄에서 양끝 빈칸 채우기 (○-a-b-○)
  T.push({
    id: 'e10113',
    name: '연속한 수의 앞뒤 빈칸 채우기 (동그라미 줄)',
    pages: [15],
    level: 2,
    gen(R) {
      const a = R.int(2, 7);
      const b = a + 1;
      const prev = a - 1, next = b + 1;
      const correct = '$' + prev + '$, $' + next + '$';
      const wrongs = [
        '$' + next + '$, $' + prev + '$',
        '$' + prev + '$, $' + b + '$',
        '$' + a + '$, $' + next + '$',
        '$' + (prev > 1 ? prev - 1 : next + 1) + '$, $' + next + '$',
        '$' + prev + '$, $' + (next + 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수를 순서대로 늘어놓았습니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCellsWS',
          input: {
            cells: ['㉠', String(a), String(b), '㉡'],
            shape: 'circle',
            blank: [0, 3]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '$ 바로 앞의 수 ㉠은 $' + prev + '$이고, $' + b + '$ 바로 다음 수 ㉡은 $' + next + '$이다.'
      };
    }
  });

  // 14. 17쪽: 문장에서 두 수 사이의 수 구하기
  T.push({
    id: 'e10114',
    name: '문장으로 주어진 두 수 사이의 수 구하기',
    pages: [14],
    level: 2,
    gen(R) {
      const cnt = R.pick([1, 2, 3]);
      const a = R.int(1, 10 - cnt - 1);
      const b = a + cnt + 1;
      if (cnt === 1) {
        const ans = a + 1;
        return {
          question: '□ 안에 알맞은 수를 쓰세요.\n「 ' + H.m(a, '과와') + ' $' + b + '$ 사이의 수는 □입니다. 」',
          answer: ans,
          solution: H.m(a, '과와') + ' $' + b + '$ 사이의 수는 ' + H.m(ans, '이다') + '.'
        };
      }
      const seq = [];
      for (let x = a + 1; x < b; x++) seq.push(x);
      const fmt = (arr) => arr.map(v => '$' + v + '$').join(', ');
      const correct = fmt(seq);
      const wrongs = [
        fmt(seq.slice().reverse()),
        fmt([a].concat(seq.slice(0, cnt - 1))),
        fmt(seq.slice(1).concat([b])),
        fmt(seq.map(v => v + 1)),
        fmt(seq.map((v, i) => (i === cnt - 1 ? b : v)))
      ];
      const ch = H.choices(R, correct, wrongs);
      const blanks = cnt === 2 ? '㉠, ㉡' : '㉠, ㉡, ㉢';
      return {
        question: '다음 문장의 ' + blanks + '에 알맞은 수를 작은 수부터 차례로 짝 지은 것을 고르세요.\n「 ' + H.m(a, '과와') + ' $' + b + '$ 사이의 수는 ' + blanks + '입니다. 」',
        choices: ch.choices,
        answer: ch.answer,
        solution: H.m(a, '과와') + ' $' + b + '$ 사이의 수는 ' + correct + '이다.'
      };
    }
  });

  // 15. 19쪽: 상자와 화살표 그림에서 두 수 사이의 수 모두 구하기
  T.push({
    id: 'e10115',
    name: '상자 그림에서 두 수 사이의 수 모두 구하기',
    pages: [16],
    level: 2,
    gen(R) {
      const cnt = R.pick([1, 2, 3, 4, 5]);
      const a = R.int(1, 10 - cnt - 1);
      const b = a + cnt + 1;
      const pairLabel = a + H.josa(a, '과와') + ' ' + b;
      if (cnt === 1) {
        const ans = a + 1;
        return {
          question: '두 수 사이의 수를 구해 □ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawFlowWS',
            input: {
              nodes: [pairLabel, '□'],
              arrows: [{ label: '', dir: 1 }],
              box: [0, 1]
            }
          },
          answer: ans,
          solution: H.m(a, '과와') + ' $' + b + '$ 사이의 수는 ' + H.m(ans, '이다') + '.'
        };
      }
      const seq = [];
      for (let x = a + 1; x < b; x++) seq.push(x);
      const fmt = (arr) => arr.map(v => '$' + v + '$').join(', ');
      const correct = fmt(seq);
      const wrongs = [
        fmt([a].concat(seq)),
        fmt(seq.concat([b])),
        fmt(seq.slice(0, cnt - 1)),
        fmt(seq.slice(1)),
        fmt([a].concat(seq.slice(0, cnt - 1)))
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 두 수 사이의 수를 모두 바르게 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFlowWS',
          input: {
            nodes: [pairLabel, '(      )'],
            arrows: [{ label: '', dir: 1 }],
            box: [0]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: H.m(a, '과와') + ' $' + b + '$ 사이의 수는 $' + a + '$보다 크고 $' + b + '$보다 작은 수이므로 ' + correct + '이다.'
      };
    }
  });

  return {
    unit: 'e101',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e101',e)}}
