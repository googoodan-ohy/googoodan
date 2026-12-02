// ---- e104a
if(!CALLS['e104a']){CALLS['e104a']=1;try{
REGISTER((function (H) {
  const T = [];

  // 1쪽 상단: 받아올림이 없는 (몇십몇) + (몇) 세로셈
  T.push({
    id: 'e104a01',
    name: '받아올림이 없는 (몇십몇) + (몇) - 세로셈',
    pages: [1],
    level: 1,
    gen(R) {
      const t = R.int(1, 9);
      const u1 = R.int(1, 8);
      const u2 = R.int(1, 9 - u1);
      const a = t * 10 + u1;
      const ans = a + u2;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: String(a), bottom: String(u2), op: '+', result: '' }
        },
        answer: ans,
        solution: `낱개의 수끼리 더하면 $${u1}+${u2}=${u1 + u2}$이고, 10개씩 묶음의 수 $${t}$${H.josa(t, '을를')} 그대로 내려 쓰면 $${a}+${u2}=${ans}$${H.josa(ans, '이다')}.`
      };
    }
  });

  // 1쪽 하단: 받아올림이 없는 (몇) + (몇십몇) 세로셈
  T.push({
    id: 'e104a02',
    name: '받아올림이 없는 (몇) + (몇십몇) - 세로셈',
    pages: [1],
    level: 1,
    gen(R) {
      const t = R.int(1, 9);
      const u1 = R.int(1, 8);
      const u2 = R.int(1, 9 - u1);
      const b = t * 10 + u2;
      const ans = u1 + b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: String(u1), bottom: String(b), op: '+', result: '' }
        },
        answer: ans,
        solution: `낱개의 수끼리 더하면 $${u1}+${u2}=${u1 + u2}$이고, 10개씩 묶음의 수 $${t}$${H.josa(t, '을를')} 그대로 내려 쓰면 $${u1}+${b}=${ans}$${H.josa(ans, '이다')}.`
      };
    }
  });

  // 2쪽, 7쪽 왼쪽: 받아올림이 없는 (몇십몇) + (몇) 가로셈
  T.push({
    id: 'e104a03',
    name: '받아올림이 없는 (몇십몇) + (몇) - 가로셈',
    pages: [2, 7],
    level: 1,
    gen(R) {
      const t = R.int(1, 9);
      const u1 = R.int(1, 8);
      const u2 = R.int(1, 9 - u1);
      const a = t * 10 + u1;
      const ans = a + u2;
      return {
        question: `$${a} + ${u2}$${H.josa(u2, '을를')} 계산하세요.`,
        answer: ans,
        solution: `낱개의 수끼리 더하면 $${u1}+${u2}=${u1 + u2}$이므로 $${a}+${u2}=${ans}$${H.josa(ans, '이다')}.`
      };
    }
  });

  // 2쪽, 7쪽 오른쪽: 받아올림이 없는 (몇) + (몇십몇) 가로셈
  T.push({
    id: 'e104a04',
    name: '받아올림이 없는 (몇) + (몇십몇) - 가로셈',
    pages: [2, 7],
    level: 1,
    gen(R) {
      const t = R.int(1, 9);
      const u1 = R.int(1, 8);
      const u2 = R.int(1, 9 - u1);
      const b = t * 10 + u2;
      const ans = u1 + b;
      return {
        question: `$${u1} + ${b}$${H.josa(b, '을를')} 계산하세요.`,
        answer: ans,
        solution: `낱개의 수끼리 더하면 $${u1}+${u2}=${u1 + u2}$이므로 $${u1}+${b}=${ans}$${H.josa(ans, '이다')}.`
      };
    }
  });

  // 3쪽: 받아올림이 없는 (몇십) + (몇십) 세로셈
  T.push({
    id: 'e104a05',
    name: '받아올림이 없는 (몇십) + (몇십) - 세로셈',
    pages: [3],
    level: 1,
    gen(R) {
      const t1 = R.int(1, 8);
      const t2 = R.int(1, 9 - t1);
      const a = t1 * 10;
      const b = t2 * 10;
      const ans = a + b;
      const q = R.pick([
        '다음을 계산하세요.',
        '덧셈을 계산하세요.',
        '세로셈을 계산하세요.'
      ]);
      return {
        question: q,
        figure: {
          tool: 'drawVerticalWS',
          input: { top: String(a), bottom: String(b), op: '+', result: '' }
        },
        answer: ans,
        solution: `낱개의 수인 $0$을 그대로 내려 쓰고, 10개씩 묶음의 수끼리 더하면 $${t1}+${t2}=${t1 + t2}$이므로 $${a}+${b}=${ans}$${H.josa(ans, '이다')}.`
      };
    }
  });

  // 4쪽, 8쪽 왼쪽: 받아올림이 없는 (몇십) + (몇십) 가로셈
  T.push({
    id: 'e104a06',
    name: '받아올림이 없는 (몇십) + (몇십) - 가로셈',
    pages: [4, 8],
    level: 1,
    gen(R) {
      const t1 = R.int(1, 8);
      const t2 = R.int(1, 9 - t1);
      const a = t1 * 10;
      const b = t2 * 10;
      const ans = a + b;
      const q = R.pick([
        `$${a} + ${b}$${H.josa(b, '을를')} 계산하세요.`,
        `다음 덧셈을 계산하세요.\n\n$${a} + ${b}$`
      ]);
      return {
        question: q,
        answer: ans,
        solution: `10개씩 묶음의 수끼리 더하면 $${t1}+${t2}=${t1 + t2}$이므로 $${a}+${b}=${ans}$${H.josa(ans, '이다')}.`
      };
    }
  });

  // 5쪽: 받아올림이 없는 (몇십몇) + (몇십몇) 세로셈
  T.push({
    id: 'e104a07',
    name: '받아올림이 없는 (몇십몇) + (몇십몇) - 세로셈',
    pages: [5],
    level: 2,
    gen(R) {
      const t1 = R.int(1, 8);
      const t2 = R.int(1, 9 - t1);
      const u1 = R.int(1, 8);
      const u2 = R.int(1, 9 - u1);
      const a = t1 * 10 + u1;
      const b = t2 * 10 + u2;
      const ans = a + b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: String(a), bottom: String(b), op: '+', result: '' }
        },
        answer: ans,
        solution: `낱개의 수끼리 더하면 $${u1}+${u2}=${u1 + u2}$이고, 10개씩 묶음의 수끼리 더하면 $${t1}+${t2}=${t1 + t2}$이므로 $${a}+${b}=${ans}$${H.josa(ans, '이다')}.`
      };
    }
  });

  // 6쪽, 8쪽 오른쪽: 받아올림이 없는 (몇십몇) + (몇십몇) 가로셈
  T.push({
    id: 'e104a08',
    name: '받아올림이 없는 (몇십몇) + (몇십몇) - 가로셈',
    pages: [6, 8],
    level: 2,
    gen(R) {
      const t1 = R.int(1, 8);
      const t2 = R.int(1, 9 - t1);
      const u1 = R.int(1, 8);
      const u2 = R.int(1, 9 - u1);
      const a = t1 * 10 + u1;
      const b = t2 * 10 + u2;
      const ans = a + b;
      return {
        question: `$${a} + ${b}$${H.josa(b, '을를')} 계산하세요.`,
        answer: ans,
        solution: `낱개의 수끼리 더하면 $${u1}+${u2}=${u1 + u2}$이고, 10개씩 묶음의 수끼리 더하면 $${t1}+${t2}=${t1 + t2}$이므로 $${a}+${b}=${ans}$${H.josa(ans, '이다')}.`
      };
    }
  });

  // 9쪽: 받아내림이 없는 (몇십몇) - (몇) 세로셈
  T.push({
    id: 'e104a09',
    name: '받아내림이 없는 (몇십몇) - (몇) - 세로셈',
    pages: [9],
    level: 1,
    gen(R) {
      const t = R.int(1, 9);
      const u1 = R.int(2, 9);
      const u2 = R.int(1, u1 - 1);
      const a = t * 10 + u1;
      const ans = a - u2;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: String(a), bottom: String(u2), op: '-', result: '' }
        },
        answer: ans,
        solution: `낱개의 수끼리 빼면 $${u1}-${u2}=${u1 - u2}$이고, 10개씩 묶음의 수 $${t}$${H.josa(t, '을를')} 그대로 내려 쓰면 $${a}-${u2}=${ans}$${H.josa(ans, '이다')}.`
      };
    }
  });

  // 10쪽, 15쪽 왼쪽: 받아내림이 없는 (몇십몇) - (몇) 가로셈
  T.push({
    id: 'e104a10',
    name: '받아내림이 없는 (몇십몇) - (몇) - 가로셈',
    pages: [10, 15],
    level: 1,
    gen(R) {
      const t = R.int(1, 9);
      const u1 = R.int(2, 9);
      const u2 = R.int(1, u1 - 1);
      const a = t * 10 + u1;
      const ans = a - u2;
      return {
        question: `$${a} - ${u2}$${H.josa(u2, '을를')} 계산하세요.`,
        answer: ans,
        solution: `낱개의 수끼리 빼면 $${u1}-${u2}=${u1 - u2}$이므로 $${a}-${u2}=${ans}$${H.josa(ans, '이다')}.`
      };
    }
  });

  // 11쪽: 받아내림이 없는 (몇십몇) - (몇십) 세로셈
  T.push({
    id: 'e104a11',
    name: '받아내림이 없는 (몇십몇) - (몇십) - 세로셈',
    pages: [11],
    level: 1,
    gen(R) {
      const t1 = R.int(2, 9);
      const t2 = R.int(1, t1 - 1);
      const u = R.int(1, 9);
      const a = t1 * 10 + u;
      const b = t2 * 10;
      const ans = a - b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: String(a), bottom: String(b), op: '-', result: '' }
        },
        answer: ans,
        solution: `낱개의 수끼리 빼면 $${u}-0=${u}$이고, 10개씩 묶음의 수끼리 빼면 $${t1}-${t2}=${t1 - t2}$이므로 $${a}-${b}=${ans}$${H.josa(ans, '이다')}.`
      };
    }
  });

  // 12쪽, 15쪽 오른쪽, 16쪽 왼쪽: 받아내림이 없는 (몇십몇) - (몇십) 가로셈
  T.push({
    id: 'e104a12',
    name: '받아내림이 없는 (몇십몇) - (몇십) - 가로셈',
    pages: [12, 15, 16],
    level: 1,
    gen(R) {
      const t1 = R.int(2, 9);
      const t2 = R.int(1, t1 - 1);
      const u = R.int(1, 9);
      const a = t1 * 10 + u;
      const b = t2 * 10;
      const ans = a - b;
      return {
        question: `$${a} - ${b}$${H.josa(b, '을를')} 계산하세요.`,
        answer: ans,
        solution: `10개씩 묶음의 수끼리 빼면 $${t1}-${t2}=${t1 - t2}$이고 낱개의 수는 $${u}$이므로 $${a}-${b}=${ans}$${H.josa(ans, '이다')}.`
      };
    }
  });

  // 13쪽: 받아내림이 없는 (몇십몇) - (몇십몇) 세로셈
  T.push({
    id: 'e104a13',
    name: '받아내림이 없는 (몇십몇) - (몇십몇) - 세로셈',
    pages: [13],
    level: 2,
    gen(R) {
      const t1 = R.int(2, 9);
      const t2 = R.int(1, t1 - 1);
      const u1 = R.int(2, 9);
      const u2 = R.int(1, u1 - 1);
      const a = t1 * 10 + u1;
      const b = t2 * 10 + u2;
      const ans = a - b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: String(a), bottom: String(b), op: '-', result: '' }
        },
        answer: ans,
        solution: `낱개의 수끼리 빼면 $${u1}-${u2}=${u1 - u2}$이고, 10개씩 묶음의 수끼리 빼면 $${t1}-${t2}=${t1 - t2}$이므로 $${a}-${b}=${ans}$${H.josa(ans, '이다')}.`
      };
    }
  });

  // 14쪽, 16쪽 오른쪽: 받아내림이 없는 (몇십몇) - (몇십몇) 가로셈
  T.push({
    id: 'e104a14',
    name: '받아내림이 없는 (몇십몇) - (몇십몇) - 가로셈',
    pages: [14, 16],
    level: 2,
    gen(R) {
      const t1 = R.int(2, 9);
      const t2 = R.int(1, t1 - 1);
      const u1 = R.int(1, 9);
      const u2 = R.int(1, u1);
      const a = t1 * 10 + u1;
      const b = t2 * 10 + u2;
      const ans = a - b;
      return {
        question: `$${a} - ${b}$${H.josa(b, '을를')} 계산하세요.`,
        answer: ans,
        solution: `낱개의 수끼리 빼면 $${u1}-${u2}=${u1 - u2}$이고, 10개씩 묶음의 수끼리 빼면 $${t1}-${t2}=${t1 - t2}$이므로 $${a}-${b}=${ans}$${H.josa(ans, '이다')}.`
      };
    }
  });

  return {
    unit: 'e104a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e104a',e)}}
