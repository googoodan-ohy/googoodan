// ---- e303a
if(!CALLS['e303a']){CALLS['e303a']=1;try{
REGISTER((function (H) {
  const T = [];

  // 1쪽: 수 모형 묶음으로 (몇십)+(몇십)+... = (몇십)×(몇) 계산 원리 알기
  T.push({
    id: 'e303a01',
    name: '수 모형으로 (몇십)×(몇) 알아보기',
    pages: [1],
    level: 1,
    gen(R) {
      const pairs = [
        [1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [1, 7],
        [2, 2], [2, 3], [2, 4], [2, 5],
        [3, 2], [3, 3], [3, 4],
        [4, 2], [4, 3], [4, 4],
        [5, 2], [5, 3],
        [6, 2], [6, 3]
      ];
      const [tens, groups] = R.pick(pairs);
      const step = tens * 10;
      const prod = step * groups;
      const addStr = Array(groups).fill(String(step)).join(' + ');
      const eq = addStr + ' = [㉠] = ' + step + ' × [㉡] = [㉢]';
      const correct = prod + ', ' + groups + ', ' + prod;
      const wrongs = [
        prod + ', ' + tens + ', ' + prod,
        (step + groups) + ', ' + groups + ', ' + (step + groups),
        (tens * groups) + ', ' + groups + ', ' + (tens * groups),
        (prod + 10) + ', ' + groups + ', ' + (prod + 10),
        prod + ', ' + (groups + 1) + ', ' + (step * (groups + 1)),
        (prod - 10 > 0 ? prod - 10 : prod + 20) + ', ' + groups + ', ' + (prod - 10 > 0 ? prod - 10 : prod + 20)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수 모형을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n' + eq.replace(/[\[\]]/g, '').replace(/×/g, '×'),
        figure: {
          tool: 'drawMulModelsE74H',
          input: { mode: 'blocks', groups: groups, tens: tens, ones: 0 }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + step + '$씩 $' + groups + '$묶음이므로 $' + addStr.replace(/ /g, '') + '=' + prod + '$이고, 곱셈식으로 나타내면 $' + step + ' \\times ' + groups + '=' + prod + '$이다.'
      };
    }
  });

  // 2, 3, 5쪽 앞부분 (1)~(10): (몇십)×(몇) 가로셈
  T.push({
    id: 'e303a02',
    name: '(몇십)×(몇) 가로셈',
    pages: [2, 3, 5],
    level: 1,
    gen(R) {
      const tens = R.int(1, 9);
      const a = tens * 10;
      const b = R.int(2, 9);
      const ans = a * b;
      return {
        question: '빈칸에 알맞은 수를 쓰세요.\n$' + a + ' \\times ' + b + ' = $ □',
        figure: {
          tool: 'drawMulDiagramE72H',
          input: { mode: 'prodBox', a: a, b: b, shape: R.pick(['rect', 'circle']), color: R.pick(['초록', '노랑', '파랑', '분홍']), blank: '□' }
        },
        answer: ans,
        solution: '$' + tens + ' \\times ' + b + ' = ' + (tens * b) + '$이므로 $' + a + ' \\times ' + b + ' = ' + ans + '$이다.'
      };
    }
  });

  // 2, 3, 5쪽 뒷부분 (11)~(18): (몇십)×(몇) 세로셈
  T.push({
    id: 'e303a03',
    name: '(몇십)×(몇) 세로셈',
    pages: [2, 3, 5],
    level: 1,
    gen(R) {
      const tens = R.int(1, 9);
      const a = tens * 10;
      const b = R.int(2, 9);
      const ans = a * b;
      return {
        question: '다음 세로셈을 계산하세요.',
        figure: {
          tool: 'drawMulVertE72H',
          input: { mode: 'single', a: [tens, 0], b: b }
        },
        answer: ans,
        solution: '일의 자리에 $0$을 쓰고, $' + tens + ' \\times ' + b + ' = ' + (tens * b) + '$를 앞자리에 쓰면 $' + ans + '$이다.'
      };
    }
  });

  // 4쪽: (몇십)×(몇) 화살표 연산
  T.push({
    id: 'e303a04',
    name: '(몇십)×(몇) 화살표 계산',
    pages: [4],
    level: 1,
    gen(R) {
      const tens = R.int(2, 9);
      const a = tens * 10;
      const b = R.int(2, 9);
      const ans = a * b;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDiagramE48H',
          input: { mode: 'flowOp', start: a, op: '× ' + b, end: '□' }
        },
        answer: ans,
        solution: '$' + a + ' \\times ' + b + ' = ' + ans + '$이다.'
      };
    }
  });

  // 6쪽: (몇십)×(몇) 연산 기계
  T.push({
    id: 'e303a05',
    name: '(몇십)×(몇) 연산 상자',
    pages: [6],
    level: 1,
    gen(R) {
      const tens = R.int(1, 9);
      const a = tens * 10;
      const b = R.int(2, 9);
      const ans = a * b;
      return {
        question: '그림의 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDiagramE74H',
          input: { mode: 'machine', dir: 'v', inp: a, op: '× ' + b }
        },
        answer: ans,
        solution: '$' + a + ' \\times ' + b + ' = ' + ans + '$이므로 □ 안에 알맞은 수는 $' + ans + '$이다.'
      };
    }
  });

  // 7쪽: 올림이 없는 (몇십몇)×(몇) 단계별 세로셈
  T.push({
    id: 'e303a06',
    name: '올림이 없는 (몇십몇)×(몇) 단계별 세로셈',
    pages: [7],
    level: 1,
    gen(R) {
      const pool = [];
      for (let t = 1; t <= 4; t++) {
        for (let o = 1; o <= 4; o++) {
          for (let b = 2; b <= 9; b++) {
            if (t * b < 10 && o * b < 10) pool.push([t, o, b]);
          }
        }
      }
      const [t, o, b] = R.pick(pool);
      const a = t * 10 + o;
      const p1 = o * b;
      const p2 = t * b;
      const ans = a * b;
      const correct = p1 + ', ' + p2 + ', ' + p1;
      const wrongs = [
        p2 + ', ' + p2 + ', ' + p1,
        p1 + ', ' + p1 + ', ' + p2,
        (o + b) + ', ' + (t + b) + ', ' + (o + b),
        p1 + ', ' + (p2 + 1) + ', ' + p1,
        (p1 + 1) + ', ' + p2 + ', ' + (p1 + 1),
        p2 + ', ' + p1 + ', ' + p2
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산 과정을 보고 ㉠, ㉡, ㉢에 알맞은 숫자를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulVertE75H',
          input: {
            mode: 'steps',
            a: [t, o],
            b: b,
            step2: ['㉠'],
            step3: ['㉡', '㉢']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '일의 자리 계산은 $' + o + ' \\times ' + b + ' = ' + p1 + '$이므로 ㉠과 ㉢은 $' + p1 + '$이고, 십의 자리 계산은 $' + t + ' \\times ' + b + ' = ' + p2 + '$이므로 ㉡은 $' + p2 + '$이다. 따라서 계산 결과는 $' + ans + '$이다.'
      };
    }
  });

  // 8, 9, 11쪽: 올림이 없는 (몇십몇)×(몇) 세로셈
  T.push({
    id: 'e303a07',
    name: '올림이 없는 (몇십몇)×(몇) 세로셈',
    pages: [8, 9, 11],
    level: 1,
    gen(R) {
      const pool = [];
      for (let t = 1; t <= 4; t++) {
        for (let o = 1; o <= 4; o++) {
          for (let b = 2; b <= 9; b++) {
            if (t * b < 10 && o * b < 10) pool.push([t, o, b]);
          }
        }
      }
      const [t, o, b] = R.pick(pool);
      const a = t * 10 + o;
      const ans = a * b;
      return {
        question: '다음 세로셈을 계산하세요.',
        figure: {
          tool: 'drawMulVertE72H',
          input: { mode: 'single', a: [t, o], b: b }
        },
        answer: ans,
        solution: '일의 자리는 $' + o + ' \\times ' + b + ' = ' + (o * b) + '$, 십의 자리는 $' + t + ' \\times ' + b + ' = ' + (t * b) + '$이므로 $' + a + ' \\times ' + b + ' = ' + ans + '$이다.'
      };
    }
  });

  // 10쪽: 올림이 없는 (몇십몇)×(몇) 화살표 계산
  T.push({
    id: 'e303a08',
    name: '올림이 없는 (몇십몇)×(몇) 화살표 계산',
    pages: [10],
    level: 1,
    gen(R) {
      const pool = [];
      for (let t = 1; t <= 4; t++) {
        for (let o = 1; o <= 4; o++) {
          for (let b = 2; b <= 9; b++) {
            if (t * b < 10 && o * b < 10) pool.push([t, o, b]);
          }
        }
      }
      const [t, o, b] = R.pick(pool);
      const a = t * 10 + o;
      const ans = a * b;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDiagramE48H',
          input: { mode: 'flowOp', start: a, op: '× ' + b, end: '□' }
        },
        answer: ans,
        solution: '$' + a + ' \\times ' + b + ' = ' + ans + '$이다.'
      };
    }
  });

  // 12쪽: 올림이 없는 (몇십몇)×(몇) 연산 기계
  T.push({
    id: 'e303a09',
    name: '올림이 없는 (몇십몇)×(몇) 연산 상자',
    pages: [12],
    level: 1,
    gen(R) {
      const pool = [];
      for (let t = 1; t <= 4; t++) {
        for (let o = 1; o <= 4; o++) {
          for (let b = 2; b <= 9; b++) {
            if (t * b < 10 && o * b < 10) pool.push([t, o, b]);
          }
        }
      }
      const [t, o, b] = R.pick(pool);
      const a = t * 10 + o;
      const ans = a * b;
      return {
        question: '그림의 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDiagramE74H',
          input: { mode: 'machine', dir: 'v', inp: a, op: '× ' + b }
        },
        answer: ans,
        solution: '$' + a + ' \\times ' + b + ' = ' + ans + '$이므로 □ 안에 알맞은 수는 $' + ans + '$이다.'
      };
    }
  });

  // 13쪽: 십의 자리에서 올림이 있는 (몇십몇)×(몇) 단계별 세로셈
  T.push({
    id: 'e303a10',
    name: '십의 자리에서 올림이 있는 (몇십몇)×(몇) 단계별 세로셈',
    pages: [13],
    level: 2,
    gen(R) {
      const pool = [];
      for (let t = 2; t <= 9; t++) {
        for (let o = 1; o <= 4; o++) {
          for (let b = 2; b <= 9; b++) {
            if (t * b >= 10 && o * b < 10) pool.push([t, o, b]);
          }
        }
      }
      const [t, o, b] = R.pick(pool);
      const a = t * 10 + o;
      const p1 = o * b;
      const p2 = t * b;
      const h = Math.floor(p2 / 10);
      const ten = p2 % 10;
      const ans = a * b;
      const correct = p1 + ', ' + h + ', ' + ten + ', ' + p1;
      const wrongs = [
        p1 + ', ' + ten + ', ' + h + ', ' + p1,
        p1 + ', ' + h + ', ' + (ten + 1) + ', ' + p1,
        (o + b) + ', ' + h + ', ' + ten + ', ' + (o + b),
        p1 + ', ' + (h + 1) + ', ' + ten + ', ' + p1,
        h + ', ' + p1 + ', ' + ten + ', ' + p1,
        p1 + ', ' + h + ', ' + p1 + ', ' + ten
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산 과정을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 숫자를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulVertE75H',
          input: {
            mode: 'steps',
            a: [t, o],
            b: b,
            step2: ['㉠'],
            step3: ['㉡', '㉢', '㉣']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '일의 자리 계산은 $' + o + ' \\times ' + b + ' = ' + p1 + '$이므로 ㉠과 ㉣은 $' + p1 + '$이고, 십의 자리 계산은 $' + t + ' \\times ' + b + ' = ' + p2 + '$이므로 백의 자리 ㉡은 $' + h + '$, 십의 자리 ㉢은 $' + ten + '$이다. 따라서 계산 결과는 $' + ans + '$이다.'
      };
    }
  });

  // 14쪽: 십의 자리에서 올림이 있는 (몇십몇)×(몇) 세로셈
  T.push({
    id: 'e303a11',
    name: '십의 자리에서 올림이 있는 (몇십몇)×(몇) 세로셈',
    pages: [14],
    level: 2,
    gen(R) {
      const pool = [];
      for (let t = 2; t <= 9; t++) {
        for (let o = 1; o <= 4; o++) {
          for (let b = 2; b <= 9; b++) {
            if (t * b >= 10 && o * b < 10) pool.push([t, o, b]);
          }
        }
      }
      const [t, o, b] = R.pick(pool);
      const a = t * 10 + o;
      const ans = a * b;
      return {
        question: '다음 세로셈을 계산하세요.',
        figure: {
          tool: 'drawMulVertE72H',
          input: { mode: 'single', a: [t, o], b: b }
        },
        answer: ans,
        solution: '일의 자리에 $' + o + ' \\times ' + b + ' = ' + (o * b) + '$을 쓰고, $' + t + ' \\times ' + b + ' = ' + (t * b) + '$를 백의 자리와 십의 자리에 쓰면 $' + ans + '$이다.'
      };
    }
  });

  return {
    unit: 'e303a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e303a',e)}}
