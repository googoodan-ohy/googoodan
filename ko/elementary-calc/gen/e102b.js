// ---- e102b
if(!CALLS['e102b']){CALLS['e102b']=1;try{
function drawItemIconE102b(kind, cx, cy) {
  if (kind === '바나나') {
    return '<path d="M ' + (cx - 7) + ' ' + (cy + 7) + ' Q ' + (cx + 9) + ' ' + (cy + 4) + ' ' + (cx + 5) + ' ' + (cy - 9) + ' Q ' + (cx + 1) + ' ' + (cy + 1) + ' ' + (cx - 7) + ' ' + (cy + 7) + ' Z" fill="#f7dc6f" stroke="#d4ac0d" stroke-width="1.4"/>';
  }
  if (kind === '수박') {
    return '<path d="M ' + (cx - 9) + ' ' + (cy + 6) + ' L ' + cx + ' ' + (cy - 9) + ' L ' + (cx + 9) + ' ' + (cy + 6) + ' Z" fill="#ec7063" stroke="#27ae60" stroke-width="2"/>' +
      '<circle cx="' + (cx - 2) + '" cy="' + (cy + 1) + '" r="1.2" fill="#2c3e50"/><circle cx="' + (cx + 2) + '" cy="' + (cy + 2) + '" r="1.2" fill="#2c3e50"/><circle cx="' + cx + '" cy="' + (cy - 2) + '" r="1.2" fill="#2c3e50"/>';
  }
  if (kind === '별') {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 10 : 4.5;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1));
    }
    return '<polygon points="' + pts.join(' ') + '" fill="#f8c471" stroke="#d68910" stroke-width="1.3"/>';
  }
  if (kind === '당근') {
    return '<path d="M ' + (cx - 4) + ' ' + (cy - 4) + ' L ' + (cx + 4) + ' ' + (cy - 4) + ' L ' + cx + ' ' + (cy + 9) + ' Z" fill="#eb984e" stroke="#ca6f1e" stroke-width="1.3"/>' +
      '<path d="M ' + (cx - 3) + ' ' + (cy - 4) + ' Q ' + cx + ' ' + (cy - 10) + ' ' + (cx + 3) + ' ' + (cy - 4) + '" fill="#52be80" stroke="#27ae60" stroke-width="1.2"/>';
  }
  if (kind === '도토리') {
    return '<ellipse cx="' + cx + '" cy="' + (cy + 2) + '" rx="6" ry="7" fill="#d39e6c" stroke="#875a33" stroke-width="1.3"/>' +
      '<path d="M ' + (cx - 7) + ' ' + (cy - 1) + ' Q ' + cx + ' ' + (cy - 9) + ' ' + (cx + 7) + ' ' + (cy - 1) + ' Z" fill="#875a33"/>';
  }
  if (kind === '책') {
    return '<rect x="' + (cx - 7) + '" y="' + (cy - 8) + '" width="14" height="16" rx="2" fill="#48c9b0" stroke="#148f77" stroke-width="1.4"/>' +
      '<line x1="' + (cx - 4) + '" y1="' + (cy - 8) + '" x2="' + (cx - 4) + '" y2="' + (cy + 8) + '" stroke="#148f77" stroke-width="1.2"/>';
  }
  if (kind === '사과') {
    return '<circle cx="' + cx + '" cy="' + (cy + 1) + '" r="8" fill="#f1948a" stroke="#c0392b" stroke-width="1.3"/>' +
      '<path d="M ' + cx + ' ' + (cy - 7) + ' Q ' + (cx + 4) + ' ' + (cy - 11) + ' ' + (cx + 6) + ' ' + (cy - 7) + '" fill="none" stroke="#27ae60" stroke-width="1.6"/>';
  }
  return '<circle cx="' + cx + '" cy="' + cy + '" r="8" fill="#85c1e9" stroke="#2874a6" stroke-width="1.3"/>';
}

/** drawSubTableArce102b(input) : 위쪽 휜 화살표 연산과 2열 세로 표 (2쪽)
 *  { op:'-4', rows:[[6,'㉠'],[5,'㉡'],[7,'㉢'],[4,'㉣']] } */
function drawSubTableArce102b(input) {
  const op = String(input.op || '-1');
  const rows = input.rows || [];
  const W = 240, rowH = 34, topY = 58, H = topY + rows.length * rowH + 14;
  const x0 = 40, colW = 80;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<path d="M ' + (x0 + 40) + ' ' + (topY - 4) + ' Q ' + (x0 + colW) + ' 8 ' + (x0 + colW + 40) + ' ' + (topY - 6) + '" fill="none" stroke="#e6a817" stroke-width="3.5"/>';
  s += '<polygon points="' + (x0 + colW + 40) + ',' + (topY - 2) + ' ' + (x0 + colW + 31) + ',' + (topY - 12) + ' ' + (x0 + colW + 45) + ',' + (topY - 14) + '" fill="#e6a817"/>';
  s += '<ellipse cx="' + (x0 + colW) + '" cy="25" rx="23" ry="15" fill="#ffffff" stroke="#c8d6a1" stroke-width="1.8"/>';
  s += '<text x="' + (x0 + colW) + '" y="31" font-size="16" font-family="sans-serif" text-anchor="middle" fill="#222">' + op + '</text>';
  for (let i = 0; i < rows.length; i++) {
    const y = topY + i * rowH;
    const leftVal = String(rows[i][0]);
    const rightVal = String(rows[i][1]);
    s += '<rect x="' + x0 + '" y="' + y + '" width="' + colW + '" height="' + rowH + '" fill="#d6e6ea" stroke="#5b9aa9" stroke-width="1.5"/>';
    s += '<rect x="' + (x0 + colW) + '" y="' + y + '" width="' + colW + '" height="' + rowH + '" fill="#ffffff" stroke="#5b9aa9" stroke-width="1.5"/>';
    s += '<text x="' + (x0 + colW / 2) + '" y="' + (y + 23) + '" font-size="17" font-family="sans-serif" text-anchor="middle" fill="#222">' + leftVal + '</text>';
    if (rightVal) {
      s += '<text x="' + (x0 + colW + colW / 2) + '" y="' + (y + 23) + '" font-size="17" font-family="sans-serif" text-anchor="middle" fill="#222">' + rightVal + '</text>';
    }
  }
  s += '</svg>';
  return s;
}

/** drawEqualizeSubBoxe102b(input) : 양쪽 수가 같아지게 만드는 그림 상자 2개와 아래 뺄셈식 (5쪽)
 *  { kind:'바나나'|'수박'|'별'|'당근'|'도토리'|'책'|'사과', left:5, right:2, blank:'□' } */
function drawEqualizeSubBoxe102b(input) {
  const kind = input.kind || '바나나';
  const left = Number(input.left) || 5;
  const right = Number(input.right) || 2;
  const blank = input.blank == null ? '□' : String(input.blank);
  const W = 310, H = 138;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="14" y="12" width="150" height="72" rx="8" fill="#ffffff" stroke="#85c1e9" stroke-width="2"/>';
  s += '<rect x="190" y="12" width="106" height="72" rx="8" fill="#ffffff" stroke="#85c1e9" stroke-width="2"/>';
  s += '<path d="M 169 48 L 182 48" stroke="#f5b041" stroke-width="3.5" stroke-linecap="round"/>';
  s += '<polygon points="185,48 177,42 177,54" fill="#f5b041"/>';

  function placeItems(x, y, w, h, cnt) {
    let out = '';
    if (cnt <= 5) {
      const step = w / (cnt + 1);
      for (let i = 0; i < cnt; i++) out += drawItemIconE102b(kind, x + step * (i + 1), y + h / 2);
    } else {
      const topCnt = Math.ceil(cnt / 2);
      const botCnt = cnt - topCnt;
      const step1 = w / (topCnt + 1);
      const step2 = w / (botCnt + 1);
      for (let i = 0; i < topCnt; i++) out += drawItemIconE102b(kind, x + step1 * (i + 1), y + 22);
      for (let i = 0; i < botCnt; i++) out += drawItemIconE102b(kind, x + step2 * (i + 1), y + 50);
    }
    return out;
  }
  s += placeItems(14, 12, 150, 72, left);
  s += placeItems(190, 12, 106, 72, right);

  s += '<text x="103" y="117" font-size="19" font-family="sans-serif" text-anchor="middle" fill="#222">' + left + '  −</text>';
  s += '<rect x="131" y="94" width="32" height="32" fill="#ffffff" stroke="#888888" stroke-width="1.5"/>';
  if (blank && blank !== '□') {
    s += '<text x="147" y="117" font-size="18" font-family="sans-serif" text-anchor="middle" fill="#222">' + blank + '</text>';
  }
  s += '<text x="193" y="117" font-size="19" font-family="sans-serif" text-anchor="middle" fill="#222">=  ' + right + '</text>';
  s += '</svg>';
  return s;
}

/** drawArcJumpBoxese102b(input) : 휜 화살표로 연결된 두 상자 (8쪽)
 *  { left:'6'|'', right:'4', op:'-□'|'-4' } */
function drawArcJumpBoxese102b(input) {
  const left = input.left == null ? '' : String(input.left);
  const right = input.right == null ? '' : String(input.right);
  const op = input.op == null ? '-' : String(input.op);
  const W = 230, H = 96;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<path d="M 55 50 Q 115 4 172 48" fill="none" stroke="#9cc4cc" stroke-width="3.5"/>';
  s += '<polygon points="175,50 165,43 175,37" fill="#9cc4cc"/>';
  s += '<ellipse cx="115" cy="23" rx="26" ry="15" fill="#ffffff" stroke="#a9cba4" stroke-width="1.6"/>';
  s += '<text x="115" y="29" font-size="16" font-family="sans-serif" text-anchor="middle" fill="#222">' + op + '</text>';

  const leftFill = left === '' ? '#ffffff' : '#fdebd0';
  const rightFill = right === '' ? '#ffffff' : '#fdebd0';
  s += '<rect x="28" y="50" width="56" height="34" rx="7" fill="' + leftFill + '" stroke="#f0b04a" stroke-width="2"/>';
  s += '<rect x="146" y="50" width="56" height="34" rx="7" fill="' + rightFill + '" stroke="#f0b04a" stroke-width="2"/>';
  if (left !== '') s += '<text x="56" y="73" font-size="18" font-family="sans-serif" text-anchor="middle" fill="#222">' + left + '</text>';
  if (right !== '') s += '<text x="174" y="73" font-size="18" font-family="sans-serif" text-anchor="middle" fill="#222">' + right + '</text>';
  s += '</svg>';
  return s;
}

/** drawColorGridPuzzlee102b(input) : 5×5 격자 안의 □가 있는 뺄셈식 색칠 퍼즐 (10쪽)
 *  { cells: string[25] } */
function drawColorGridPuzzlee102b(input) {
  const cells = input.cells || [];
  const W = 336, H = 266;
  const x0 = 8, y0 = 8, cw = 64, ch = 50;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="' + (x0 - 3) + '" y="' + (y0 - 3) + '" width="' + (cw * 5 + 6) + '" height="' + (ch * 5 + 6) + '" rx="6" fill="#d7bde2" stroke="#a569bd" stroke-width="2"/>';
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      const x = x0 + c * cw, y = y0 + r * ch;
      const expr = String(cells[r * 5 + c] || '');
      s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="#fdfefe" stroke="#c39bd3" stroke-width="1.5"/>';
      s += '<text x="' + (x + cw / 2) + '" y="' + (y + 31) + '" font-size="15" font-family="sans-serif" text-anchor="middle" fill="#222">' + expr + '</text>';
    }
  }
  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawSubTableArce102b: drawSubTableArce102b,
  drawEqualizeSubBoxe102b: drawEqualizeSubBoxe102b,
  drawArcJumpBoxese102b: drawArcJumpBoxese102b,
  drawColorGridPuzzlee102b: drawColorGridPuzzlee102b
};

REGISTER((function (H) {
  const T = [];

  // 1, 3쪽: 차가 9까지인 두 수의 뺄셈 가로셈 (a - b = □)
  T.push({
    id: 'e102b01',
    name: '차가 9까지인 두 수의 뺄셈식 계산하기',
    pages: [1, 3],
    level: 1,
    gen(R) {
      const a = R.int(1, 9);
      const b = R.int(0, a);
      const ans = a - b;
      return {
        question: '다음을 계산해 보세요.\n$$' + a + ' - ' + b + ' = \\text{□}$$',
        answer: ans,
        solution: '$' + a + ' - ' + b + ' = ' + ans + '$이다.'
      };
    }
  });

  // 2쪽: 같은 수를 빼는 세로 표 (빈칸 4개 -> 5지선다)
  T.push({
    id: 'e102b02',
    name: '주어진 수를 빼는 세로 표 완성하기',
    pages: [2],
    level: 2,
    gen(R) {
      const k = R.int(0, 5);
      const pool = [];
      for (let v = Math.max(1, k); v <= 9; v++) pool.push(v);
      const lefts = R.sample(pool, 4);
      const ansArr = lefts.map(v => v - k);
      const correct = ansArr.join(', ');
      const wrongs = [
        ansArr.map((v, i) => (i === 0 ? v + 1 : v)).join(', '),
        ansArr.map((v, i) => (i === 1 ? Math.max(0, v - 1) : v)).join(', '),
        ansArr.map((v, i) => (i === 2 ? v + 1 : v)).join(', '),
        ansArr.map((v, i) => (i === 3 ? v + 1 : v)).join(', '),
        ansArr.map(v => v + 1).join(', '),
        [ansArr[1], ansArr[0], ansArr[2], ansArr[3]].join(', ')
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSubTableArce102b',
          input: {
            op: '-' + k,
            rows: [
              [lefts[0], '㉠'],
              [lefts[1], '㉡'],
              [lefts[2], '㉢'],
              [lefts[3], '㉣']
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '왼쪽 수에서 $' + k + '$씩 빼면 차례로 $' + ansArr.join(', ') + '$이다.'
      };
    }
  });

  // 4쪽: 뺄셈 가로 표 완성하기
  T.push({
    id: 'e102b03',
    name: '뺄셈 가로 표 완성하기',
    pages: [4],
    level: 2,
    gen(R) {
      const k = R.int(0, 4);
      const pool = [];
      for (let v = Math.max(1, k); v <= 9; v++) pool.push(v);
      const tops = R.sample(pool, 5);
      const ansArr = tops.map(v => v - k);
      const showFirst = R.int(0, 1) === 1;
      let question, row2, correct, wrongs, sol;
      if (showFirst) {
        row2 = [String(k), String(ansArr[0]), '㉠', '㉡', '㉢', '㉣'];
        const subAns = ansArr.slice(1);
        correct = subAns.join(', ');
        wrongs = [
          subAns.map((v, i) => (i === 0 ? v + 1 : v)).join(', '),
          subAns.map((v, i) => (i === 1 ? Math.max(0, v - 1) : v)).join(', '),
          subAns.map((v, i) => (i === 2 ? v + 1 : v)).join(', '),
          subAns.map((v, i) => (i === 3 ? v + 1 : v)).join(', '),
          subAns.map(v => v + 1).join(', '),
          [subAns[1], subAns[0], subAns[2], subAns[3]].join(', ')
        ];
        question = '표의 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
        sol = '위쪽 수에서 $' + k + '$씩 빼면 ㉠, ㉡, ㉢, ㉣은 차례로 $' + correct + '$이다.';
      } else {
        row2 = [String(k), '㉠', '㉡', '㉢', '㉣', '㉤'];
        correct = ansArr.join(', ');
        wrongs = [
          ansArr.map((v, i) => (i === 0 ? v + 1 : v)).join(', '),
          ansArr.map((v, i) => (i === 1 ? Math.max(0, v - 1) : v)).join(', '),
          ansArr.map((v, i) => (i === 2 ? v + 1 : v)).join(', '),
          ansArr.map((v, i) => (i === 3 ? v + 1 : v)).join(', '),
          ansArr.map((v, i) => (i === 4 ? v + 1 : v)).join(', '),
          ansArr.map(v => v + 1).join(', ')
        ];
        question = '표의 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
        sol = '위쪽 수에서 $' + k + '$씩 빼면 차례로 $' + correct + '$이다.';
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: question,
        figure: {
          tool: 'drawTableWS',
          input: {
            rows: [
              ['-', String(tops[0]), String(tops[1]), String(tops[2]), String(tops[3]), String(tops[4])],
              row2
            ],
            header: 'both',
            cellWidth: 44
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 5쪽: 양쪽 그림의 수를 비교하여 □가 있는 뺄셈식 완성하기
  T.push({
    id: 'e102b04',
    name: '양쪽 그림의 수를 비교하여 빠진 수 구하기',
    pages: [5],
    level: 1,
    gen(R) {
      const kinds = ['바나나', '수박', '별', '당근', '도토리', '책', '사과'];
      const kind = R.pick(kinds);
      const left = R.int(3, 9);
      const right = R.int(1, left - 1);
      const ans = left - right;
      return {
        question: '양쪽 그림의 수가 같아지도록 할 때, □ 안에 알맞은 수를 구하세요.',
        figure: {
          tool: 'drawEqualizeSubBoxe102b',
          input: {
            kind: kind,
            left: left,
            right: right,
            blank: '□'
          }
        },
        answer: ans,
        solution: '왼쪽 $' + left + '$개에서 $' + ans + '$개를 지우면 오른쪽과 같이 $' + right + '$개가 되므로 $' + left + ' - ' + ans + ' = ' + right + '$이다.'
      };
    }
  });

  // 6, 7, 9쪽 (1~20번): 빼는 수가 □인 뺄셈식 (a - □ = c)
  T.push({
    id: 'e102b05',
    name: '뺄셈식에서 빼는 수 구하기 (a - □ = c)',
    pages: [6, 7, 9],
    level: 2,
    gen(R) {
      const a = R.int(1, 9);
      const c = R.int(0, a);
      const ans = a - c;
      return {
        question: '□ 안에 알맞은 수를 구하세요.\n$$' + a + ' - \\text{□} = ' + c + '$$',
        answer: ans,
        solution: '$' + a + ' - ' + ans + ' = ' + c + '$이므로 □ 안에 알맞은 수는 $' + ans + '$이다.'
      };
    }
  });

  // 7, 9쪽 (21~24번): 빼지는 수가 □인 뺄셈식 (□ - b = c)
  T.push({
    id: 'e102b06',
    name: '뺄셈식에서 처음 수 구하기 (□ - b = c)',
    pages: [7, 9],
    level: 2,
    gen(R) {
      const a = R.int(1, 9);
      const b = R.int(0, a);
      const c = a - b;
      return {
        question: '□ 안에 알맞은 수를 구하세요.\n$$\\text{□} - ' + b + ' = ' + c + '$$',
        answer: a,
        solution: '$' + a + ' - ' + b + ' = ' + c + '$이므로 □ 안에 알맞은 수는 $' + a + '$이다.'
      };
    }
  });

  // 8쪽 (1~10번): 화살표 그림에서 뺀 수 구하기
  T.push({
    id: 'e102b07',
    name: '화살표 그림에서 뺀 수 구하기',
    pages: [8],
    level: 2,
    gen(R) {
      const a = R.int(2, 9);
      const c = R.int(1, a - 1);
      const ans = a - c;
      return {
        question: '□ 안에 알맞은 수를 구하세요.',
        figure: {
          tool: 'drawArcJumpBoxese102b',
          input: {
            left: String(a),
            right: String(c),
            op: '-□'
          }
        },
        answer: ans,
        solution: '$' + a + ' - ' + ans + ' = ' + c + '$이므로 □ 안에 알맞은 수는 $' + ans + '$이다.'
      };
    }
  });

  // 8쪽 (11~12번): 화살표 그림에서 처음 수 구하기
  T.push({
    id: 'e102b08',
    name: '화살표 그림에서 처음 수 구하기',
    pages: [8],
    level: 2,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(1, a - 1);
      const c = a - b;
      return {
        question: '빈 상자에 알맞은 수를 구하세요.',
        figure: {
          tool: 'drawArcJumpBoxese102b',
          input: {
            left: '',
            right: String(c),
            op: '-' + b
          }
        },
        answer: a,
        solution: '$' + a + ' - ' + b + ' = ' + c + '$이므로 빈 상자에 알맞은 수는 $' + a + '$이다.'
      };
    }
  });

  // 10쪽: □ 안의 수가 주어진 값인 칸을 색칠하여 나타나는 숫자 찾기
  T.push({
    id: 'e102b09',
    name: '□ 안의 수가 같은 칸을 찾아 나타나는 숫자 구하기',
    pages: [10],
    level: 3,
    gen(R) {
      const PATTERNS = {
        1: [
          0, 0, 1, 0, 0,
          0, 1, 1, 0, 0,
          0, 0, 1, 0, 0,
          0, 0, 1, 0, 0,
          0, 1, 1, 1, 0
        ],
        2: [
          0, 1, 1, 1, 0,
          0, 0, 0, 1, 0,
          0, 1, 1, 1, 0,
          0, 1, 0, 0, 0,
          0, 1, 1, 1, 0
        ],
        3: [
          0, 1, 1, 1, 0,
          0, 0, 0, 1, 0,
          0, 1, 1, 1, 0,
          0, 0, 0, 1, 0,
          0, 1, 1, 1, 0
        ],
        4: [
          0, 1, 0, 1, 0,
          0, 1, 0, 1, 0,
          0, 1, 1, 1, 0,
          0, 0, 0, 1, 0,
          0, 0, 0, 1, 0
        ],
        7: [
          0, 1, 1, 1, 0,
          0, 1, 0, 1, 0,
          0, 0, 0, 1, 0,
          0, 0, 0, 1, 0,
          0, 0, 0, 1, 0
        ]
      };
      const digits = [1, 2, 3, 4, 7];
      const digit = R.pick(digits);
      const targetVal = R.int(1, 5);
      const mask = PATTERNS[digit];

      const truePool = [];
      for (let a = targetVal; a <= 9; a++) {
        truePool.push(a + '-□=' + (a - targetVal));
      }
      for (let b = 0; b <= targetVal; b++) {
        truePool.push('□-' + b + '=' + (targetVal - b));
      }

      const falsePool = [];
      for (let v = 0; v <= 8; v++) {
        if (v === targetVal) continue;
        for (let a = Math.max(1, v); a <= 9; a++) {
          falsePool.push(a + '-□=' + (a - v));
        }
      }

      const tShuf = R.shuffle(truePool);
      const fShuf = R.shuffle(falsePool);
      let ti = 0, fi = 0;
      const cells = [];
      for (let i = 0; i < 25; i++) {
        if (mask[i] === 1) {
          cells.push(tShuf[ti % tShuf.length]);
          ti++;
        } else {
          cells.push(fShuf[fi % fShuf.length]);
          fi++;
        }
      }

      return {
        question: '□ 안의 수가 ' + H.m(targetVal) + '인 칸을 모두 찾아 색칠할 때 나타나는 숫자를 구하세요.',
        figure: {
          tool: 'drawColorGridPuzzlee102b',
          input: {
            cells: cells
          }
        },
        answer: digit,
        solution: '□ 안의 수가 $' + targetVal + '$인 칸을 모두 색칠하면 숫자 $' + digit + '$' + H.josa(digit, '이가') + ' 나타난다.'
      };
    }
  });

  return {
    unit: 'e102b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e102b',e)}}
