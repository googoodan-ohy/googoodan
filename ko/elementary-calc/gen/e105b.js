// ---- e105b
if(!CALLS['e105b']){CALLS['e105b']=1;try{
/** drawCompareBundlesAndRingse105b(input) : 10개씩 묶음(막대/구슬고리/수모형) 두 상자와 아래 비교 문장을 그린다 (5쪽)
 *  input: { kind:'sticks'|'rings'|'cubes', left:54, right:51, line:'54는 51보다 ( 큽니다, 작습니다 ).' } */
function drawCompareBundlesAndRingse105b(input) {
  const kind = input.kind || 'sticks';
  const left = Number(input.left);
  const right = Number(input.right);
  const line = String(input.line || '');
  const W = 340, H = 136;
  const boxW = 148, boxH = 82, boxY = 10, leftX = 14, rightX = 178;

  function drawSticks(x0, y0, num, isRight) {
    const tens = Math.floor(num / 10);
    const ones = num % 10;
    const fill = isRight ? '#e85d75' : '#6ab04c';
    const stroke = isRight ? '#b83b52' : '#4a8530';
    let s = '';
    const totalUnits = tens + (ones > 0 ? 1 : 0);
    const step = Math.min(15, 130 / Math.max(totalUnits, 7));
    const startX = x0 + 10;
    for (let t = 0; t < tens; t++) {
      const bx = startX + t * step;
      const by = y0 + 16;
      for (let k = 0; k < 4; k++) {
        s += '<rect x="' + (bx + k * 2.4).toFixed(1) + '" y="' + by + '" width="2.2" height="48" rx="1" fill="' + fill + '" stroke="' + stroke + '" stroke-width="0.5"/>';
      }
      s += '<rect x="' + (bx - 0.5).toFixed(1) + '" y="' + (by + 20) + '" width="10.5" height="11" fill="#fdebd0" stroke="#d49a3a" stroke-width="0.7"/>';
      s += '<text x="' + (bx + 4.7).toFixed(1) + '" y="' + (by + 28.5) + '" font-size="7.5" font-family="sans-serif" fill="#b83b52" text-anchor="middle">10</text>';
    }
    const oneStartX = startX + tens * step + 2;
    const oneGap = ones > 5 ? 2.1 : 2.6;
    for (let o = 0; o < ones; o++) {
      const ox = oneStartX + o * oneGap;
      s += '<rect x="' + ox.toFixed(1) + '" y="' + (y0 + 16) + '" width="1.8" height="48" rx="0.8" fill="' + fill + '" stroke="' + stroke + '" stroke-width="0.4"/>';
    }
    return s;
  }

  function drawRings(x0, y0, num) {
    const tens = Math.floor(num / 10);
    const ones = num % 10;
    const cols = tens > 6 ? 4 : 3;
    const gapX = cols === 4 ? 32 : 40;
    const startX = x0 + (cols === 4 ? 25 : 32);
    const colors = ['#f6b93b', '#78e08f', '#f8a5c2', '#82ccdd', '#b8e994'];
    let s = '';
    for (let t = 0; t < tens; t++) {
      const r = Math.floor(t / cols);
      const c = t % cols;
      const cx = startX + c * gapX;
      const cy = y0 + 21 + r * 26;
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="10" fill="none" stroke="#888" stroke-width="0.8"/>';
      for (let b = 0; b < 10; b++) {
        const ang = (b / 10) * Math.PI * 2 - Math.PI / 2;
        const bx = cx + Math.cos(ang) * 10;
        const by = cy + Math.sin(ang) * 10;
        const col = colors[b % colors.length];
        s += '<circle cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" r="2.7" fill="' + col + '" stroke="#444" stroke-width="0.6"/>';
      }
    }
    for (let o = 0; o < ones; o++) {
      const bx = x0 + 16 + o * 7.2;
      const by = y0 + 71;
      const col = colors[o % colors.length];
      s += '<circle cx="' + bx.toFixed(1) + '" cy="' + by + '" r="2.6" fill="' + col + '" stroke="#444" stroke-width="0.6"/>';
    }
    return s;
  }

  function drawCubes(x0, y0, num) {
    const tens = Math.floor(num / 10);
    const ones = num % 10;
    let s = '';
    const startX = x0 + 10;
    const step = 12;
    for (let t = 0; t < tens; t++) {
      const bx = startX + t * step;
      for (let k = 0; k < 10; k++) {
        const by = y0 + 14 + k * 5.2;
        s += '<rect x="' + bx + '" y="' + by.toFixed(1) + '" width="8" height="5.2" fill="#74b9ff" stroke="#2980b9" stroke-width="0.6"/>';
      }
    }
    const oneX = startX + tens * step + 3;
    for (let o = 0; o < ones; o++) {
      const col = Math.floor(o / 5);
      const row = o % 5;
      const bx = oneX + col * 10;
      const by = y0 + 60.8 - row * 10.4;
      s += '<rect x="' + bx + '" y="' + by.toFixed(1) + '" width="8" height="5.2" fill="#74b9ff" stroke="#2980b9" stroke-width="0.6"/>';
    }
    return s;
  }

  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="' + leftX + '" y="' + boxY + '" width="' + boxW + '" height="' + boxH + '" rx="8" fill="#ffffff" stroke="#f0b04a" stroke-width="1.8"/>';
  out += '<rect x="' + rightX + '" y="' + boxY + '" width="' + boxW + '" height="' + boxH + '" rx="8" fill="#ffffff" stroke="#f0b04a" stroke-width="1.8"/>';

  if (kind === 'sticks') {
    out += drawSticks(leftX, boxY, left, false);
    out += drawSticks(rightX, boxY, right, true);
  } else if (kind === 'rings') {
    out += drawRings(leftX, boxY, left);
    out += drawRings(rightX, boxY, right);
  } else {
    out += drawCubes(leftX, boxY, left);
    out += drawCubes(rightX, boxY, right);
  }

  out += '<text x="' + (W / 2) + '" y="118" font-size="16" font-family="sans-serif" fill="#222" text-anchor="middle">' + line + '</text>';
  out += '</svg>';
  return out;
}

/** drawPouchAndStripse105b(input) : 왼쪽 주머니 속 기준 수와 오른쪽 3칸 수 띠를 그린다 (9쪽)
 *  input: { target:54, choices:[52,45,59] } */
function drawPouchAndStripse105b(input) {
  const target = String(input.target);
  const choices = input.choices || [];
  const W = 280, H = 76;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  const cx = 48, cy = 44;
  out += '<path d="M 41 14 L 55 14 L 50 22 L 46 22 Z" fill="#82ccdd" stroke="#3c6382" stroke-width="1.2"/>';
  out += '<ellipse cx="48" cy="22" rx="6" ry="2.2" fill="#f6b93b" stroke="#b78115" stroke-width="1"/>';
  out += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="26" ry="21" fill="#dff9fb" stroke="#60a3bc" stroke-width="1.8"/>';
  out += '<text x="' + cx + '" y="' + (cy + 6) + '" font-size="18" font-family="sans-serif" font-weight="bold" fill="#222" text-anchor="middle">' + target + '</text>';

  const sx = 100, sy = 21, cw = 50, ch = 42;
  for (let i = 0; i < choices.length; i++) {
    const x = sx + i * cw;
    out += '<rect x="' + x + '" y="' + sy + '" width="' + cw + '" height="' + ch + '" fill="#e8daef" stroke="#8e44ad" stroke-width="1.5"/>';
    out += '<text x="' + (x + cw / 2) + '" y="' + (sy + 27) + '" font-size="18" font-family="sans-serif" fill="#222" text-anchor="middle">' + choices[i] + '</text>';
  }
  out += '</svg>';
  return out;
}

/** drawStripChoicese105b(input) : 보라색 2칸 또는 3칸 수 띠를 그린다 (7, 11, 12쪽)
 *  input: { nums:[54,70] } */
function drawStripChoicese105b(input) {
  const nums = input.nums || [];
  const n = nums.length;
  const cw = 56, ch = 44;
  const totalW = n * cw;
  const W = Math.max(180, totalW + 40), H = 68;
  const sx = (W - totalW) / 2, sy = 12;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  for (let i = 0; i < n; i++) {
    const x = sx + i * cw;
    out += '<rect x="' + x + '" y="' + sy + '" width="' + cw + '" height="' + ch + '" fill="#e8daef" stroke="#8e44ad" stroke-width="1.5"/>';
    out += '<text x="' + (x + cw / 2) + '" y="' + (sy + 28) + '" font-size="18" font-family="sans-serif" fill="#222" text-anchor="middle">' + nums[i] + '</text>';
  }
  out += '</svg>';
  return out;
}

const NEW_TOOLS = {
  drawCompareBundlesAndRingse105b,
  drawPouchAndStripse105b,
  drawStripChoicese105b
};

REGISTER((function (H) {
  const T = [];

  // 1쪽 (1)~(6), 3쪽 (1)~(6) : 동그라미 수 연결 - 사이의 수 1개
  T.push({
    id: 'e105b01',
    name: '동그라미 수 연결 - 두 수 사이의 수 (1개)',
    pages: [1, 3],
    level: 1,
    gen(R) {
      const a = R.int(50, 97);
      const b = a + 1;
      const c = a + 2;
      return {
        question: '빈 곳에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawCellsWS',
          input: {
            cells: [String(a), '□', String(c)],
            shape: 'circle'
          }
        },
        answer: b,
        solution: '$' + a + '$' + H.josa(a, '과와') + ' $' + c + '$ 사이의 수는 $' + b + '$이다.'
      };
    }
  });

  // 1쪽 (7)~(8), 3쪽 (7)~(10) : 동그라미 수 연결 - 사이의 수 2개
  T.push({
    id: 'e105b02',
    name: '동그라미 수 연결 - 두 수 사이의 수 (2개)',
    pages: [1, 3],
    level: 1,
    gen(R) {
      const a = R.int(50, 96);
      const b1 = a + 1;
      const b2 = a + 2;
      const c = a + 3;
      const correct = b1 + ', ' + b2;
      const wrongs = [
        b2 + ', ' + b1,
        a + ', ' + b1,
        b2 + ', ' + c,
        (a - 1) + ', ' + a,
        b1 + ', ' + c
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCellsWS',
          input: {
            cells: [String(a), '㉠', '㉡', String(c)],
            shape: 'circle'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '$' + H.josa(a, '과와') + ' $' + c + '$ 사이의 수는 $' + b1 + '$, $' + b2 + '$이다.'
      };
    }
  });

  // 2쪽 (1)~(4) : 문장으로 두 수 사이의 수 구하기 (1개)
  T.push({
    id: 'e105b03',
    name: '두 수 사이의 수 구하기 - 문장 (1개)',
    pages: [2],
    level: 1,
    gen(R) {
      const a = R.int(50, 98);
      const b = a + 1;
      const c = a + 2;
      return {
        question: '□ 안에 알맞은 수를 쓰세요.\n' + H.m(a, '과와') + ' $' + c + '$ 사이의 수는 □입니다.',
        answer: b,
        solution: '$' + a + '$' + H.josa(a, '과와') + ' $' + c + '$ 사이의 수는 $' + a + '$보다 크고 $' + c + '$보다 작은 수이므로 $' + b + '$이다.'
      };
    }
  });

  // 2쪽 (5)~(12) : 문장으로 두 수 사이의 수 구하기 (2~5개)
  T.push({
    id: 'e105b04',
    name: '두 수 사이의 수 구하기 - 문장 (여러 개)',
    pages: [2],
    level: 2,
    gen(R) {
      const cnt = R.pick([2, 2, 3, 3, 4, 5]);
      const a = R.int(50, 100 - cnt - 1);
      const c = a + cnt + 1;
      const ansArr = [];
      for (let i = 1; i <= cnt; i++) ansArr.push(a + i);
      const correct = ansArr.join(', ');

      const w1 = [];
      for (let i = 0; i < cnt; i++) w1.push(a + i);
      const w2 = [];
      for (let i = 2; i <= cnt + 1; i++) w2.push(a + i);
      const w3 = ansArr.slice().reverse();
      const w4 = [];
      for (let i = 1; i <= cnt; i++) w4.push(a + i + 1);
      const w5 = [];
      for (let i = 1; i <= cnt; i++) w5.push(a + i - 1);

      const ch = H.choices(R, correct, [
        w1.join(', '),
        w2.join(', '),
        w3.join(', '),
        w4.join(', '),
        w5.join(', '),
        ansArr.slice(1).join(', '),
        ansArr.concat([c]).join(', ')
      ]);
      return {
        question: H.m(a, '과와') + ' $' + c + '$ 사이의 수를 작은 수부터 차례로 모두 바르게 나타낸 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '$' + H.josa(a, '과와') + ' $' + c + '$ 사이의 수는 $' + a + '$' + H.josa(a, '과와') + ' $' + c + '$' + H.josa(c, '이가') + ' 들어가지 않으므로 $' + correct + '$이다.'
      };
    }
  });

  // 3쪽 (11)~(12) : 동그라미 수 연결 - 양끝 빈칸 채우기
  T.push({
    id: 'e105b05',
    name: '동그라미 수 연결 - 앞뒤의 수 찾기',
    pages: [3],
    level: 2,
    gen(R) {
      const n1 = R.int(51, 98);
      const n2 = n1 + 1;
      const ans1 = n1 - 1;
      const ans2 = n2 + 1;
      const correct = ans1 + ', ' + ans2;
      const wrongs = [
        ans2 + ', ' + ans1,
        (ans1 - 1) + ', ' + ans2,
        ans1 + ', ' + (ans2 + 1),
        n1 + ', ' + ans2,
        (ans1 + 1) + ', ' + (ans2 - 1)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCellsWS',
          input: {
            cells: ['㉠', String(n1), String(n2), '㉡'],
            shape: 'circle'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + n1 + '$의 바로 앞의 수는 $' + ans1 + '$이고, $' + n2 + '$의 바로 뒤의 수는 $' + ans2 + '$이다.'
      };
    }
  });

  // 4쪽 (1)~(4) : 상자와 화살표 - 두 수 사이의 수 (1개)
  T.push({
    id: 'e105b06',
    name: '두 수 사이의 수 - 상자와 화살표 (1개)',
    pages: [4],
    level: 1,
    gen(R) {
      const a = R.int(50, 97);
      const b = a + 1;
      const c = a + 2;
      const pairText = a + H.josa(a, '과와') + ' ' + c;
      return {
        question: '다음 두 수 사이의 수를 쓰세요.',
        figure: {
          tool: 'drawBetweenBoxArrowe103b',
          input: {
            pairText: pairText,
            blank: '□'
          }
        },
        answer: b,
        solution: '$' + a + '$' + H.josa(a, '과와') + ' $' + c + '$ 사이의 수는 $' + b + '$이다.'
      };
    }
  });

  // 4쪽 (5)~(12) : 상자와 화살표 - 두 수 사이의 수 (여러 개)
  T.push({
    id: 'e105b07',
    name: '두 수 사이의 수 - 상자와 화살표 (여러 개)',
    pages: [4],
    level: 2,
    gen(R) {
      const cnt = R.pick([2, 2, 3, 3, 4, 5]);
      const a = R.int(50, 100 - cnt - 1);
      const c = a + cnt + 1;
      const pairText = a + H.josa(a, '과와') + ' ' + c;
      const ansArr = [];
      for (let i = 1; i <= cnt; i++) ansArr.push(a + i);
      const correct = ansArr.join(', ');

      const w1 = [];
      for (let i = 0; i < cnt; i++) w1.push(a + i);
      const w2 = [];
      for (let i = 2; i <= cnt + 1; i++) w2.push(a + i);
      const w3 = ansArr.slice().reverse();
      const w4 = [a].concat(ansArr);
      const w5 = ansArr.concat([c]);

      const ch = H.choices(R, correct, [
        w1.join(', '),
        w2.join(', '),
        w3.join(', '),
        w4.join(', '),
        w5.join(', ')
      ]);
      return {
        question: '빈칸에 들어갈 두 수 사이의 수를 작은 수부터 차례로 모두 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawBetweenBoxArrowe103b',
          input: {
            pairText: pairText,
            blank: '   '
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '$' + H.josa(a, '과와') + ' $' + c + '$ 사이의 수는 $' + correct + '$이다.'
      };
    }
  });

  // 5쪽 (1)~(6) : 묶음 그림 보고 수의 크기 비교하기
  T.push({
    id: 'e105b08',
    name: '묶음 그림을 보고 두 수의 크기 비교하기',
    pages: [5],
    level: 1,
    gen(R) {
      const kind = R.pick(['sticks', 'cubes']);
      const sameTens = R.int(0, 1) === 0;
      let left, right;
      if (sameTens) {
        const t = R.int(5, 9);
        const o1 = R.int(0, 9);
        let o2 = R.int(0, 9);
        while (o2 === o1) o2 = R.int(0, 9);
        left = t * 10 + o1;
        right = t * 10 + o2;
      } else {
        const t1 = R.int(5, 9);
        let t2 = R.int(5, 9);
        while (t2 === t1) t2 = R.int(5, 9);
        left = t1 * 10 + R.int(0, 9);
        right = t2 * 10 + R.int(0, 9);
      }
      const isGreater = left > right;
      const line = left + H.josa(left, '은는') + ' ' + right + '보다 ( 큽니다, 작습니다 ).';
      const correct = '$' + left + '$' + H.josa(left, '은는') + ' $' + right + '$보다 ' + (isGreater ? '큽니다.' : '작습니다.');
      const wrong1 = '$' + left + '$' + H.josa(left, '은는') + ' $' + right + '$보다 ' + (isGreater ? '작습니다.' : '큽니다.');
      const wrong2 = '$' + left + '$' + H.josa(left, '과와') + ' $' + right + '$' + H.josa(right, '은는') + ' 같습니다.';
      const wrong3 = '$' + left + '$' + H.josa(left, '은는') + ' $10$개씩 묶음이 $' + (Math.floor(left / 10) + 1) + '$개입니다.';
      const wrong4 = '$' + right + '$' + H.josa(right, '은는') + ' $' + left + '$보다 ' + (isGreater ? '큽니다.' : '작습니다.');

      const ch = H.choices(R, correct, [wrong1, wrong2, wrong3, wrong4]);
      return {
        question: '그림을 보고 바르게 설명한 것을 고르세요.',
        figure: {
          tool: 'drawCompareBundlesAndRingse105b',
          input: {
            kind: kind,
            left: left,
            right: right,
            line: line
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + left + '$' + H.josa(left, '은는') + ' $' + right + '$보다 더 ' + (isGreater ? '큰' : '작은') + ' 수이다.'
      };
    }
  });

  // 6쪽 (1)~(10) : 부등호 써넣고 읽기
  T.push({
    id: 'e105b09',
    name: '두 수의 크기를 비교하여 부등호와 읽는 말 고르기',
    pages: [6],
    level: 2,
    gen(R) {
      let a = R.int(50, 99);
      let b = R.int(50, 99);
      while (a === b) b = R.int(50, 99);
      if (R.int(0, 1) === 0) {
        const t = R.int(5, 9);
        const o1 = R.int(0, 9);
        let o2 = R.int(0, 9);
        while (o2 === o1) o2 = R.int(0, 9);
        a = t * 10 + o1;
        b = t * 10 + o2;
      }
      const isGreater = a > b;
      const sym = isGreater ? '>' : '<';
      const oppSym = isGreater ? '<' : '>';
      const josaA = H.josa(a, '은는');
      const josaB = H.josa(b, '은는');

      const correct = '$' + sym + '$, ' + a + josaA + ' ' + b + '보다 ' + (isGreater ? '큽니다.' : '작습니다.');
      const w1 = '$' + oppSym + '$, ' + a + josaA + ' ' + b + '보다 ' + (isGreater ? '작습니다.' : '큽니다.');
      const w2 = '$' + sym + '$, ' + a + josaA + ' ' + b + '보다 ' + (isGreater ? '작습니다.' : '큽니다.');
      const w3 = '$' + oppSym + '$, ' + a + josaA + ' ' + b + '보다 ' + (isGreater ? '큽니다.' : '작습니다.');
      const w4 = '$' + sym + '$, ' + b + josaB + ' ' + a + '보다 ' + (isGreater ? '큽니다.' : '작습니다.');

      const ch = H.choices(R, correct, [w1, w2, w3, w4]);
      return {
        question: '두 수의 크기를 비교하여 ○ 안에 알맞은 기호와 읽는 말을 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawKidsAndCardsE17H',
          input: {
            mode: 'compareBox',
            exprs: [a + ' ○ ' + b]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '$' + josaA + ' $' + b + '$보다 더 ' + (isGreater ? '크므로 $>$' : '작으므로 $<$') + '를 쓰고, 「' + a + josaA + ' ' + b + '보다 ' + (isGreater ? '큽니다' : '작습니다') + '」라고 읽는다.'
      };
    }
  });

  // 7쪽 (1)~(8) : 두 수 중 더 큰 수 찾기
  T.push({
    id: 'e105b10',
    name: '두 수 중 더 큰 수 찾기',
    pages: [7],
    level: 1,
    gen(R) {
      let a, b;
      if (R.int(0, 1) === 0) {
        const t = R.int(5, 9);
        const o1 = R.int(0, 9);
        let o2 = R.int(0, 9);
        while (o2 === o1) o2 = R.int(0, 9);
        a = t * 10 + o1;
        b = t * 10 + o2;
      } else {
        a = R.int(50, 99);
        b = R.int(50, 99);
        while (a === b) b = R.int(50, 99);
      }
      const ans = Math.max(a, b);
      const min = Math.min(a, b);
      return {
        question: '두 수 중에서 더 큰 수를 쓰세요.',
        figure: {
          tool: 'drawStripChoicese105b',
          input: {
            nums: [a, b]
          }
        },
        answer: ans,
        solution: '$' + ans + '$' + H.josa(ans, '이가') + ' $' + min + '$보다 더 큰 수이다.'
      };
    }
  });

  // 7쪽 (9)~(16) : 두 수 중 더 작은 수 찾기
  T.push({
    id: 'e105b11',
    name: '두 수 중 더 작은 수 찾기',
    pages: [7],
    level: 1,
    gen(R) {
      let a, b;
      if (R.int(0, 1) === 0) {
        const t = R.int(5, 9);
        const o1 = R.int(0, 9);
        let o2 = R.int(0, 9);
        while (o2 === o1) o2 = R.int(0, 9);
        a = t * 10 + o1;
        b = t * 10 + o2;
      } else {
        a = R.int(50, 99);
        b = R.int(50, 99);
        while (a === b) b = R.int(50, 99);
      }
      const ans = Math.min(a, b);
      const max = Math.max(a, b);
      return {
        question: '두 수 중에서 더 작은 수를 쓰세요.',
        figure: {
          tool: 'drawStripChoicese105b',
          input: {
            nums: [a, b]
          }
        },
        answer: ans,
        solution: '$' + ans + '$' + H.josa(ans, '이가') + ' $' + max + '$보다 더 작은 수이다.'
      };
    }
  });

  // 8쪽 (1)~(20) : 두 수의 크기를 비교하여 부등호 넣기 (2개씩 짝지어 5지선다)
  T.push({
    id: 'e105b12',
    name: '두 수의 크기 비교하기 (>, <)',
    pages: [8],
    level: 2,
    gen(R) {
      function makePair() {
        if (R.int(0, 1) === 0) {
          const t = R.int(5, 9);
          const o1 = R.int(0, 9);
          let o2 = R.int(0, 9);
          while (o2 === o1) o2 = R.int(0, 9);
          return [t * 10 + o1, t * 10 + o2];
        }
        const x = R.int(50, 99);
        let y = R.int(50, 99);
        while (y === x) y = R.int(50, 99);
        return [x, y];
      }
      const [a1, b1] = makePair();
      const [a2, b2] = makePair();
      const s1 = a1 > b1 ? '>' : '<';
      const s2 = a2 > b2 ? '>' : '<';
      const correct = '$' + s1 + '$, $' + s2 + '$';
      const allCombos = [
        '$>$, $>$',
        '$>$, $<$',
        '$<$, $>$',
        '$<$, $<$',
        '$=$, $>$',
        '$<$, $=$'
      ];
      const wrongs = allCombos.filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 수의 크기를 비교하여 ㉠, ㉡에 알맞은 기호를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawKidsAndCardsE17H',
          input: {
            mode: 'compareBox',
            exprs: [a1 + ' ㉠ ' + b1, a2 + ' ㉡ ' + b2]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a1 + ' ' + s1 + ' ' + b1 + '$이고, $' + a2 + ' ' + s2 + ' ' + b2 + '$이다.'
      };
    }
  });

  // 9쪽 (1)~(10) : 왼쪽 주머니 수보다 큰 수 찾기
  T.push({
    id: 'e105b13',
    name: '왼쪽 수보다 큰 수 찾기',
    pages: [9],
    level: 2,
    gen(R) {
      const target = R.int(53, 95);
      const bigger = R.int(target + 1, Math.min(99, target + 12));
      const smaller1 = R.int(Math.max(45, target - 15), target - 1);
      let smaller2 = R.int(Math.max(45, target - 15), target - 1);
      while (smaller2 === smaller1) {
        smaller2 = R.int(Math.max(45, target - 15), target - 1);
      }
      const choices = R.shuffle([bigger, smaller1, smaller2]);
      return {
        question: '왼쪽 수보다 큰 수를 찾아 쓰세요.',
        figure: {
          tool: 'drawPouchAndStripse105b',
          input: {
            target: target,
            choices: choices
          }
        },
        answer: bigger,
        solution: '$' + choices.join('$, $') + '$ 중에서 $' + target + '$보다 큰 수는 $' + bigger + '$이다.'
      };
    }
  });

  // 10쪽 (1)~(10) : 큰 수부터 차례로 쓰기
  T.push({
    id: 'e105b14',
    name: '큰 수부터 차례로 나열하기',
    pages: [10],
    level: 2,
    gen(R) {
      const count = R.pick([3, 3, 4]);
      const pool = [];
      const baseTens = R.sample([5, 6, 7, 8, 9], 3);
      pool.push(baseTens[0] * 10 + R.int(0, 9));
      let second = baseTens[0] * 10 + R.int(0, 9);
      while (second === pool[0]) second = baseTens[0] * 10 + R.int(0, 9);
      pool.push(second);
      pool.push(baseTens[1] * 10 + R.int(0, 9));
      if (count === 4) {
        if (R.int(0, 4) === 0) {
          pool.push(100);
        } else {
          pool.push(baseTens[2] * 10 + R.int(0, 9));
        }
      }
      const cards = R.shuffle(pool);
      const sortedDesc = pool.slice().sort((x, y) => y - x);
      const sortedAsc = pool.slice().sort((x, y) => x - y);

      const correct = sortedDesc.join(', ');
      const w1 = sortedAsc.join(', ');
      const w2Arr = sortedDesc.slice();
      const tmp1 = w2Arr[0]; w2Arr[0] = w2Arr[1]; w2Arr[1] = tmp1;
      const w3Arr = sortedDesc.slice();
      const last = w3Arr.length - 1;
      const tmp2 = w3Arr[last]; w3Arr[last] = w3Arr[last - 1]; w3Arr[last - 1] = tmp2;
      const w4Arr = [sortedDesc[1], sortedDesc[2], sortedDesc[0]].concat(sortedDesc.slice(3));
      const w5Arr = [sortedDesc[2], sortedDesc[0], sortedDesc[1]].concat(sortedDesc.slice(3));

      const ch = H.choices(R, correct, [
        w1,
        w2Arr.join(', '),
        w3Arr.join(', '),
        w4Arr.join(', '),
        w5Arr.join(', ')
      ]);
      return {
        question: '큰 수부터 차례로 바르게 나열한 것을 고르세요.',
        figure: {
          tool: 'drawCardLayoutE09H',
          input: {
            mode: 'cardsRow',
            cards: cards,
            tinted: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '큰 수부터 차례로 쓰면 $' + correct + '$이다.'
      };
    }
  });

  // 11쪽 (1)~(16), 12쪽 (1)~(16) : 세 수 중 가장 큰 수 찾기
  T.push({
    id: 'e105b15',
    name: '세 수 중 가장 큰 수 찾기',
    pages: [11, 12],
    level: 1,
    gen(R) {
      const t1 = R.int(5, 9);
      let t2 = R.int(5, 9);
      while (t2 === t1) t2 = R.int(5, 9);
      const o1 = R.int(0, 9);
      let o2 = R.int(0, 9);
      while (o2 === o1) o2 = R.int(0, 9);

      let n1 = t1 * 10 + o1;
      let n2 = t1 * 10 + o2;
      let n3 = R.int(0, 1) === 0 ? (t1 * 10 + ((o1 + o2 + 3) % 10)) : (t2 * 10 + R.int(0, 9));
      if (n3 === n1 || n3 === n2) n3 = t2 * 10 + R.int(0, 9);
      if (R.int(0, 9) === 0) n3 = 100;

      const nums = R.shuffle([n1, n2, n3]);
      const ans = Math.max(n1, n2, n3);
      return {
        question: '세 수 중에서 가장 큰 수를 쓰세요.',
        figure: {
          tool: 'drawStripChoicese105b',
          input: {
            nums: nums
          }
        },
        answer: ans,
        solution: '$' + nums.join('$, $') + '$ 중에서 가장 큰 수는 $' + ans + '$이다.'
      };
    }
  });

  return {
    unit: 'e105b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e105b',e)}}
