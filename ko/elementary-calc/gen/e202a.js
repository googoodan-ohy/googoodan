// ---- e202a
if(!CALLS['e202a']){CALLS['e202a']=1;try{
/** drawBorrowSubBoxese202a(input) : 십의 자리 빗금과 받아내림 위쪽 빈칸 두 개, 아래 결과 빈칸 두 개가 있는 뺄셈 세로셈 (7쪽)
 *  input: { top:'34', bottom:'7', topBlanks:['㉠','㉡'], resBlanks:['㉢','㉣'] } */
function drawBorrowSubBoxese202a(input) {
  const top = String(input.top || '34');
  const bottom = String(input.bottom || '7');
  const tb = input.topBlanks || ['㉠', '㉡'];
  const rb = input.resBlanks || ['㉢', '㉣'];
  const t1 = top[0] || '', t0 = top[1] || '';
  const b0 = bottom[0] || '';
  const W = 200, H = 190;
  const xOp = 42, xT = 88, xO = 136;
  function box(cx, cy, w, h, label) {
    return '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>' +
      (label ? '<text x="' + cx + '" y="' + (cy + 6) + '" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + label + '</text>' : '');
  }
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  svg += box(xT, 28, 34, 30, tb[0]);
  svg += box(xO, 28, 34, 30, tb[1]);
  svg += '<text x="' + xT + '" y="82" font-family="sans-serif" font-size="24" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + t1 + '</text>';
  svg += '<line x1="' + (xT - 11) + '" y1="87" x2="' + (xT + 11) + '" y2="61" stroke="#E2553A" stroke-width="2.4" stroke-linecap="round"/>';
  svg += '<text x="' + xO + '" y="82" font-family="sans-serif" font-size="24" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + t0 + '</text>';
  svg += '<text x="' + xOp + '" y="118" font-family="sans-serif" font-size="24" font-weight="bold" fill="#1B3A5B" text-anchor="middle">\u2212</text>';
  svg += '<text x="' + xO + '" y="118" font-family="sans-serif" font-size="24" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + b0 + '</text>';
  svg += '<line x1="26" y1="132" x2="168" y2="132" stroke="#1B3A5B" stroke-width="2.2"/>';
  svg += box(xT, 158, 38, 36, rb[0]);
  svg += box(xO, 158, 38, 36, rb[1]);
  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawBorrowSubBoxese202a: drawBorrowSubBoxese202a
};

REGISTER((function (H) {
  const T = [];

  function genAdd21(R) {
    const t = R.int(1, 8);
    const o = R.int(2, 9);
    const b = R.int(10 - o, 9);
    const a = t * 10 + o;
    return { a, b, t, o, sum: a + b };
  }

  function genSub21(R) {
    const t = R.int(2, 9);
    const o = R.int(0, 8);
    const b = R.int(o + 1, 9);
    const a = t * 10 + o;
    return { a, b, t, o, diff: a - b };
  }

  function genAdd22(R) {
    const t1 = R.int(1, 7);
    const t2 = R.int(1, 8 - t1);
    const o1 = R.int(2, 9);
    const o2 = R.int(10 - o1, 9);
    const a = t1 * 10 + o1;
    const b = t2 * 10 + o2;
    return { a, b, t1, o1, t2, o2, sum: a + b };
  }

  // 1. 1쪽: 받아올림 표시 칸이 있는 (두 자리 수)+(한 자리 수) 세로셈
  T.push({
    id: 'e202a01',
    name: '받아올림 칸이 있는 (두 자리 수)+(한 자리 수) 세로셈',
    pages: [1],
    level: 1,
    gen(R) {
      const { a, b, t, o, sum } = genAdd21(R);
      const ansTens = Math.floor(sum / 10);
      const ansOnes = sum % 10;
      const correct = '1, ' + ansTens + ', ' + ansOnes;
      const wrongs = [
        '1, ' + t + ', ' + ansOnes,
        '1, ' + ansOnes + ', ' + ansTens,
        '2, ' + (ansTens + 1) + ', ' + ansOnes,
        '1, ' + ansTens + ', ' + ((ansOnes + 1) % 10),
        '1, ' + (ansTens + 1) + ', ' + ansOnes
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: String(a), bottom: String(b), op: '+', result: '㉡㉢', carry: ['㉠', ''] }
        },
        choices,
        answer,
        solution: '일의 자리 계산 $' + o + '+' + b + '=' + (o + b) + '$에서 받아올림한 수는 ㉠$=1$이고, $' + a + '+' + b + '=' + sum + '$이므로 ㉡$=' + ansTens + '$, ㉢$=' + ansOnes + '$이다.'
      };
    }
  });

  // 2. 2, 3, 5쪽 (1)~(12): 받아올림이 있는 (두 자리 수)+(한 자리 수) 세로셈
  T.push({
    id: 'e202a02',
    name: '받아올림이 있는 (두 자리 수)+(한 자리 수) 세로셈',
    pages: [2, 3, 5],
    level: 1,
    gen(R) {
      const { a, b, o, sum } = genAdd21(R);
      return {
        question: '다음을 계산하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: String(a), bottom: String(b), op: '+', result: '□' }
        },
        answer: sum,
        solution: '일의 자리에서 $' + o + '+' + b + '=' + (o + b) + '$이므로 십의 자리로 $1$을 받아올림하여 계산하면 $' + a + '+' + b + '=' + sum + '$이다.'
      };
    }
  });

  // 3. 2, 3, 5쪽 (13), 2쪽 (14): (두 자리 수)+(한 자리 수) 세로셈 빈칸 채우기 (더하는 수와 합의 십의 자리)
  T.push({
    id: 'e202a03',
    name: '(두 자리 수)+(한 자리 수) 세로셈 빈칸 - 더하는 수와 합의 십의 자리',
    pages: [2, 3, 5],
    level: 3,
    gen(R) {
      const { a, b, t, o, sum } = genAdd21(R);
      const ansTens = Math.floor(sum / 10);
      const ansOnes = sum % 10;
      const correct = b + ', ' + ansTens;
      const wrongs = [
        b + ', ' + t,
        (10 - b || 1) + ', ' + ansTens,
        (b === 9 ? 8 : b + 1) + ', ' + ansTens,
        b + ', ' + (ansTens + 1),
        (b === 1 ? 2 : b - 1) + ', ' + t
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: String(a), bottom: '㉠', op: '+', result: '㉡' + ansOnes }
        },
        choices,
        answer,
        solution: '$' + o + '+$㉠$=' + (o + b) + '$이므로 ㉠$=' + b + '$이고, 십의 자리로 $1$을 받아올림하면 ㉡$=' + t + '+1=' + ansTens + '$이다.'
      };
    }
  });

  // 4. 3쪽 (14): (두 자리 수)+(한 자리 수) 세로셈 빈칸 채우기 (더해지는 두 자리 수 구하기)
  T.push({
    id: 'e202a04',
    name: '(두 자리 수)+(한 자리 수) 세로셈 빈칸 - 더해지는 두 자리 수',
    pages: [3],
    level: 3,
    gen(R) {
      const { a, b, t, o, sum } = genAdd21(R);
      const correct = t + ', ' + o;
      const wrongs = [
        (t + 1) + ', ' + o,
        t + ', ' + (10 - b),
        (t + 1) + ', ' + ((o + 1) % 10),
        o + ', ' + t,
        t + ', ' + (o === 9 ? 8 : o + 1)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: '㉠㉡', bottom: String(b), op: '+', result: String(sum) }
        },
        choices,
        answer,
        solution: '㉡$' + '+' + b + '=' + (o + b) + '$에서 ㉡$=' + o + '$이고, 받아올림한 $1$과 ㉠을 더하여 $' + Math.floor(sum / 10) + '$' + H.josa(Math.floor(sum / 10), '이가') + ' 되므로 ㉠$=' + t + '$이다.'
      };
    }
  });

  // 5. 4쪽: 받아올림이 있는 (두 자리 수)+(한 자리 수) 가로셈
  T.push({
    id: 'e202a05',
    name: '받아올림이 있는 (두 자리 수)+(한 자리 수) 가로셈',
    pages: [4],
    level: 1,
    gen(R) {
      const { a, b, sum } = genAdd21(R);
      return {
        question: '다음을 계산하여 □ 안에 알맞은 수를 쓰세요.\n$' + a + '+' + b + '=$ □',
        answer: sum,
        solution: '$' + a + '+' + b + '=' + sum + '$이다.'
      };
    }
  });

  // 6. 5쪽 (14): (두 자리 수)+(한 자리 수) 세로셈 빈칸 채우기 (더해지는 수의 십의 자리와 합의 일의 자리)
  T.push({
    id: 'e202a06',
    name: '(두 자리 수)+(한 자리 수) 세로셈 빈칸 - 십의 자리와 합의 일의 자리',
    pages: [5],
    level: 3,
    gen(R) {
      const { b, t, o, sum } = genAdd21(R);
      const ansTens = Math.floor(sum / 10);
      const ansOnes = sum % 10;
      const correct = t + ', ' + ansOnes;
      const wrongs = [
        ansTens + ', ' + ansOnes,
        t + ', ' + ((ansOnes + 1) % 10),
        ansTens + ', ' + ((ansOnes + 2) % 10),
        (t === 1 ? 2 : t - 1) + ', ' + ansOnes,
        ansOnes + ', ' + t
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: '㉠' + o, bottom: String(b), op: '+', result: ansTens + '㉡' }
        },
        choices,
        answer,
        solution: '일의 자리 계산 $' + o + '+' + b + '=' + (o + b) + '$에서 ㉡$=' + ansOnes + '$이고, 십의 자리로 $1$을 받아올림하므로 ㉠$+1=' + ansTens + '$에서 ㉠$=' + t + '$이다.'
      };
    }
  });

  // 7. 6쪽: 화살표 덧셈 표 (+k)
  T.push({
    id: 'e202a07',
    name: '받아올림이 있는 (두 자리 수)+(한 자리 수) 화살표 표',
    pages: [6],
    level: 2,
    gen(R) {
      const add = R.int(4, 9);
      const tensPool = R.sample([1, 2, 3, 4, 5, 6, 7, 8], 4).sort((x, y) => x - y);
      const nums = tensPool.map(t => t * 10 + R.int(10 - add, 9));
      const sums = nums.map(n => n + add);
      const correct = sums.join(', ');
      const wrongs = [
        nums.map(n => n + add - 10).join(', '),
        [sums[0] + 1, sums[1], sums[2], sums[3]].join(', '),
        [sums[0], sums[1] - 10, sums[2], sums[3]].join(', '),
        [sums[0], sums[1], sums[2] + 1, sums[3]].join(', '),
        [sums[0], sums[1], sums[2], sums[3] - 10].join(', ')
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawAddTableArrowWS102a',
          input: {
            add,
            rows: [
              [String(nums[0]), '㉠'],
              [String(nums[1]), '㉡'],
              [String(nums[2]), '㉢'],
              [String(nums[3]), '㉣']
            ]
          }
        },
        choices,
        answer,
        solution: '$' + nums[0] + '+' + add + '=' + sums[0] + '$, $' + nums[1] + '+' + add + '=' + sums[1] + '$, $' + nums[2] + '+' + add + '=' + sums[2] + '$, $' + nums[3] + '+' + add + '=' + sums[3] + '$이다.'
      };
    }
  });

  // 8. 7쪽: 받아내림 표시 칸이 있는 (두 자리 수)-(한 자리 수) 세로셈
  T.push({
    id: 'e202a08',
    name: '받아내림 칸이 있는 (두 자리 수)-(한 자리 수) 세로셈',
    pages: [7],
    level: 2,
    gen(R) {
      const { a, b, t, o, diff } = genSub21(R);
      const remTens = t - 1;
      const ansTens = Math.floor(diff / 10);
      const ansOnes = diff % 10;
      const correct = remTens + ', 10, ' + ansTens + ', ' + ansOnes;
      const wrongs = [
        t + ', 10, ' + t + ', ' + ansOnes,
        remTens + ', 1, ' + ansTens + ', ' + ansOnes,
        remTens + ', 10, ' + t + ', ' + ansOnes,
        remTens + ', 10, ' + ansTens + ', ' + (10 - b),
        t + ', 10, ' + ansTens + ', ' + ansOnes
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawBorrowSubBoxese202a',
          input: {
            top: String(a),
            bottom: String(b),
            topBlanks: ['㉠', '㉡'],
            resBlanks: ['㉢', '㉣']
          }
        },
        choices,
        answer,
        solution: '십의 자리에서 받아내림하면 ㉠$=' + remTens + '$, ㉡$=10$이고, $' + a + '-' + b + '=' + diff + '$이므로 ㉢$=' + ansTens + '$, ㉣$=' + ansOnes + '$이다.'
      };
    }
  });

  // 9. 8, 9, 11쪽 (1)~(12): 받아내림이 있는 (두 자리 수)-(한 자리 수) 세로셈
  T.push({
    id: 'e202a09',
    name: '받아내림이 있는 (두 자리 수)-(한 자리 수) 세로셈',
    pages: [8, 9, 11],
    level: 1,
    gen(R) {
      const { a, b, o, diff } = genSub21(R);
      return {
        question: '다음을 계산하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: String(a), bottom: String(b), op: '-', result: '□' }
        },
        answer: diff,
        solution: '십의 자리에서 $10$을 받아내림하면 일의 자리는 $' + (10 + o) + '-' + b + '=' + (10 + o - b) + '$이므로 $' + a + '-' + b + '=' + diff + '$이다.'
      };
    }
  });

  // 10. 8쪽 (13),(14), 9쪽 (14): (두 자리 수)-(한 자리 수) 세로셈 빈칸 채우기 (빼는 수와 차의 십의 자리)
  T.push({
    id: 'e202a10',
    name: '(두 자리 수)-(한 자리 수) 세로셈 빈칸 - 빼는 수와 차의 십의 자리',
    pages: [8, 9],
    level: 3,
    gen(R) {
      const { a, b, t, o, diff } = genSub21(R);
      const ansTens = Math.floor(diff / 10);
      const ansOnes = diff % 10;
      const correct = b + ', ' + ansTens;
      const wrongs = [
        b + ', ' + t,
        (b === 9 ? 8 : b + 1) + ', ' + ansTens,
        (10 - ansOnes) + ', ' + t,
        b + ', ' + (ansTens - 1 > 0 ? ansTens - 1 : ansTens + 2),
        (b === 1 ? 2 : b - 1) + ', ' + t
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: String(a), bottom: '㉠', op: '-', result: '㉡' + ansOnes }
        },
        choices,
        answer,
        solution: '십의 자리에서 받아내림하여 $' + (10 + o) + '-$㉠$=' + ansOnes + '$이므로 ㉠$=' + b + '$이고, 남은 십의 자리 수는 ㉡$=' + ansTens + '$이다.'
      };
    }
  });

  // 11. 9쪽 (13): (두 자리 수)-(한 자리 수) 세로셈 빈칸 채우기 (빼지는 수의 십의 자리와 차의 일의 자리)
  T.push({
    id: 'e202a11',
    name: '(두 자리 수)-(한 자리 수) 세로셈 빈칸 - 십의 자리와 차의 일의 자리',
    pages: [9],
    level: 3,
    gen(R) {
      const { b, t, o, diff } = genSub21(R);
      const ansTens = Math.floor(diff / 10);
      const ansOnes = diff % 10;
      const correct = t + ', ' + ansOnes;
      const wrongs = [
        ansTens + ', ' + ansOnes,
        t + ', ' + (b - o),
        ansTens + ', ' + (b - o),
        (t === 9 ? 8 : t + 1) + ', ' + ansOnes,
        ansOnes + ', ' + t
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '세로셈에서 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: '㉠' + o, bottom: String(b), op: '-', result: ansTens + '㉡' }
        },
        choices,
        answer,
        solution: '십의 자리에서 받아내림하여 $' + (10 + o) + '-' + b + '=' + ansOnes + '$이므로 ㉡$=' + ansOnes + '$이고, ㉠$-1=' + ansTens + '$이므로 ㉠$=' + t + '$이다.'
      };
    }
  });

  // 12. 10쪽: 받아내림이 있는 (두 자리 수)-(한 자리 수) 가로셈
  T.push({
    id: 'e202a12',
    name: '받아내림이 있는 (두 자리 수)-(한 자리 수) 가로셈',
    pages: [10],
    level: 1,
    gen(R) {
      const { a, b, diff } = genSub21(R);
      return {
        question: '다음을 계산하여 □ 안에 알맞은 수를 쓰세요.\n$' + a + '-' + b + '=$ □',
        answer: diff,
        solution: '$' + a + '-' + b + '=' + diff + '$이다.'
      };
    }
  });

  // 13. 11쪽 (13),(14): (두 자리 수)-(한 자리 수) 세로셈 빈칸 채우기 (빼지는 수의 자리 구하기)
  T.push({
    id: 'e202a13',
    name: '(두 자리 수)-(한 자리 수) 세로셈 빈칸 - 빼지는 수 구하기',
    pages: [11],
    level: 3,
    gen(R) {
      const { b, t, o, diff } = genSub21(R);
      const ansTens = Math.floor(diff / 10);
      const ansOnes = diff % 10;
      const subType = R.int(0, 1);
      if (subType === 0) {
        const correct = o + ', ' + ansTens;
        const wrongs = [
          o + ', ' + t,
          ((o + 1) % 9) + ', ' + ansTens,
          (b - 1) + ', ' + t,
          ansTens + ', ' + o,
          o + ', ' + (ansTens - 1 > 0 ? ansTens - 1 : ansTens + 2)
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '세로셈에서 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawVerticalWS',
            input: { top: t + '㉠', bottom: String(b), op: '-', result: '㉡' + ansOnes }
          },
          choices,
          answer,
          solution: '십의 자리에서 받아내림하여 $10+$㉠$-' + b + '=' + ansOnes + '$이므로 ㉠$=' + o + '$이고, 남은 십의 자리 수는 ㉡$=' + ansTens + '$이다.'
        };
      } else {
        const correct = t + ', ' + o;
        const wrongs = [
          ansTens + ', ' + o,
          t + ', ' + ((o + 2) % 9),
          ansTens + ', ' + ((o + 1) % 9),
          o + ', ' + t,
          (t === 9 ? 8 : t + 1) + ', ' + o
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '세로셈에서 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawVerticalWS',
            input: { top: '㉠㉡', bottom: String(b), op: '-', result: String(diff) }
          },
          choices,
          answer,
          solution: '$' + diff + '+' + b + '=' + (diff + b) + '$이므로 ㉠$=' + t + '$, ㉡$=' + o + '$이다.'
        };
      }
    }
  });

  // 14. 12쪽: 화살표 뺄셈 표 (-k)
  T.push({
    id: 'e202a14',
    name: '받아내림이 있는 (두 자리 수)-(한 자리 수) 화살표 표',
    pages: [12],
    level: 2,
    gen(R) {
      const sub = R.int(4, 9);
      const tensPool = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 4).sort((x, y) => x - y);
      const nums = tensPool.map(t => t * 10 + R.int(0, sub - 1));
      const diffs = nums.map(n => n - sub);
      const correct = diffs.join(', ');
      const wrongs = [
        nums.map(n => n - sub + 10).join(', '),
        [diffs[0] - 1, diffs[1], diffs[2], diffs[3]].join(', '),
        [diffs[0], diffs[1] + 10, diffs[2], diffs[3]].join(', '),
        [diffs[0], diffs[1], diffs[2] + 1, diffs[3]].join(', '),
        [diffs[0], diffs[1], diffs[2], diffs[3] + 10].join(', ')
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSubTableArce102b',
          input: {
            op: '\u2212' + sub,
            rows: [
              [nums[0], '㉠'],
              [nums[1], '㉡'],
              [nums[2], '㉢'],
              [nums[3], '㉣']
            ]
          }
        },
        choices,
        answer,
        solution: '$' + nums[0] + '-' + sub + '=' + diffs[0] + '$, $' + nums[1] + '-' + sub + '=' + diffs[1] + '$, $' + nums[2] + '-' + sub + '=' + diffs[2] + '$, $' + nums[3] + '-' + sub + '=' + diffs[3] + '$이다.'
      };
    }
  });

  // 15. 13, 14쪽: 일의 자리에서 받아올림이 있는 (두 자리 수)+(두 자리 수) 세로셈
  T.push({
    id: 'e202a15',
    name: '일의 자리에서 받아올림이 있는 (두 자리 수)+(두 자리 수) 세로셈',
    pages: [13, 14],
    level: 2,
    gen(R) {
      const { a, b, t1, o1, t2, o2, sum } = genAdd22(R);
      const subType = R.int(0, 2);
      if (subType === 0) {
        return {
          question: '다음을 계산하여 □ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawVerticalWS',
            input: { top: String(a), bottom: String(b), op: '+', result: '□' }
          },
          answer: sum,
          solution: '일의 자리에서 $' + o1 + '+' + o2 + '=' + (o1 + o2) + '$이므로 십의 자리로 $1$을 받아올림하여 계산하면 $' + a + '+' + b + '=' + sum + '$이다.'
        };
      } else if (subType === 1) {
        const ansTens = Math.floor(sum / 10);
        const ansOnes = sum % 10;
        const correct = '1, ' + ansTens + ', ' + ansOnes;
        const wrongs = [
          '1, ' + (t1 + t2) + ', ' + ansOnes,
          '1, ' + ansOnes + ', ' + ansTens,
          '2, ' + (ansTens + 1) + ', ' + ansOnes,
          '1, ' + ansTens + ', ' + ((ansOnes + 1) % 10),
          '1, ' + (ansTens + 1) + ', ' + ansOnes
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawVerticalWS',
            input: { top: String(a), bottom: String(b), op: '+', result: '㉡㉢', carry: ['㉠', ''] }
          },
          choices,
          answer,
          solution: '일의 자리 계산 $' + o1 + '+' + o2 + '=' + (o1 + o2) + '$에서 받아올림한 수는 ㉠$=1$이고, $' + a + '+' + b + '=' + sum + '$이므로 ㉡$=' + ansTens + '$, ㉢$=' + ansOnes + '$이다.'
        };
      } else {
        const correct = o1 + ', ' + t2;
        const wrongs = [
          o1 + ', ' + (t2 + 1),
          ((o1 + 1) % 10 || 1) + ', ' + t2,
          t2 + ', ' + o1,
          o1 + ', ' + (t2 === 1 ? 2 : t2 - 1),
          (10 - o2) + ', ' + (t2 + 1)
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '세로셈에서 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawVerticalWS',
            input: { top: t1 + '㉠', bottom: '㉡' + o2, op: '+', result: String(sum) }
          },
          choices,
          answer,
          solution: '㉠$' + '+' + o2 + '=' + (o1 + o2) + '$이므로 ㉠$=' + o1 + '$이고, 십의 자리로 $1$을 받아올림하면 $1+' + t1 + '+$㉡$=' + Math.floor(sum / 10) + '$이므로 ㉡$=' + t2 + '$이다.'
        };
      }
    }
  });

  return {
    unit: 'e202a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e202a',e)}}
