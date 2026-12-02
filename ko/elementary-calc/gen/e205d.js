// ---- e205d
if(!CALLS['e205d']){CALLS['e205d']=1;try{
/**
 * drawPairFlowe205d(input) : 위칸 두 수의 곱을 아래칸에 쓰는 표(twoBox) 또는 왼쪽 두 수에 각각 같은 수를 곱해 오른쪽 두 칸에 쓰는 화살표 연산(doubleFlow)을 그린다.
 * - mode: 'twoBox' | 'doubleFlow'
 * - twoBox: { a: number|string, b: number|string, out: number|string }
 *   예시: { mode: 'twoBox', a: 1, b: 8, out: '□' }
 * - doubleFlow: { op: string, pairs: [{ left: number|string, right: number|string }, { left: number|string, right: number|string }] }
 *   예시: { mode: 'doubleFlow', op: '× 2', pairs: [{ left: 5, right: '㉠' }, { left: 7, right: '㉡' }] }
 */
function drawPairFlowe205d(input) {
  const esc = (v) => String(v === undefined || v === null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const cellText = (x, y, val, size = 18) => {
    const s = String(val === undefined || val === null ? '' : val);
    if (s === '□') {
      return '<rect x="' + (x - 13) + '" y="' + (y - 13) + '" width="26" height="26" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
    }
    const isMark = /^[㉠㉡㉢㉣]$/.test(s);
    const col = isMark ? '#E2553A' : '#1B3A5B';
    return '<text x="' + x + '" y="' + y + '" font-family="sans-serif" font-size="' + size + '" font-weight="bold" fill="' + col + '" text-anchor="middle" dominant-baseline="central">' + esc(s) + '</text>';
  };
  if (input && input.mode === 'twoBox') {
    const W = 220, H = 96;
    const x0 = 20, y0 = 12, w = 180, h = 36;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">'
      + '<rect x="' + x0 + '" y="' + y0 + '" width="' + (w / 2) + '" height="' + h + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>'
      + '<rect x="' + (x0 + w / 2) + '" y="' + y0 + '" width="' + (w / 2) + '" height="' + h + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>'
      + '<rect x="' + x0 + '" y="' + (y0 + h) + '" width="' + w + '" height="' + h + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>'
      + cellText(x0 + w / 4, y0 + h / 2, input.a, 18)
      + cellText(x0 + (w * 3) / 4, y0 + h / 2, input.b, 18)
      + cellText(x0 + w / 2, y0 + h + h / 2, input.out, 18)
      + '</svg>';
  }
  const W = 240, H = 136;
  const pairs = (input && input.pairs) || [{ left: 5, right: '㉠' }, { left: 7, right: '㉡' }];
  const p0 = pairs[0] || { left: '', right: '' };
  const p1 = pairs[1] || { left: '', right: '' };
  const lx = 22, rx = 154, bw = 64, bh = 36, yTop = 50, yBot = 86;
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">'
    + '<path d="M ' + (lx + bw / 2) + ' ' + yTop + ' Q 120 2 ' + (rx + bw / 2 - 4) + ' ' + (yTop - 4) + '" fill="none" stroke="#ED764B" stroke-width="2.4" stroke-linecap="round"/>'
    + '<polygon points="' + (rx + bw / 2) + ',' + yTop + ' ' + (rx + bw / 2 - 11) + ',' + (yTop - 5) + ' ' + (rx + bw / 2 - 4) + ',' + (yTop - 12) + '" fill="#ED764B"/>'
    + '<rect x="88" y="10" width="64" height="28" rx="14" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>'
    + cellText(120, 24, (input && input.op) || '× 2', 16)
    + '<rect x="' + lx + '" y="' + yTop + '" width="' + bw + '" height="' + bh + '" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>'
    + '<rect x="' + lx + '" y="' + yBot + '" width="' + bw + '" height="' + bh + '" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>'
    + '<rect x="' + rx + '" y="' + yTop + '" width="' + bw + '" height="' + bh + '" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>'
    + '<rect x="' + rx + '" y="' + yBot + '" width="' + bw + '" height="' + bh + '" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>'
    + cellText(lx + bw / 2, yTop + bh / 2, p0.left, 18)
    + cellText(lx + bw / 2, yBot + bh / 2, p1.left, 18)
    + cellText(rx + bw / 2, yTop + bh / 2, p0.right, 18)
    + cellText(rx + bw / 2, yBot + bh / 2, p1.right, 18)
    + '</svg>';
}

const NEW_TOOLS = {
  drawPairFlowe205d: function (input) { return drawPairFlowe205d(input); }
};

REGISTER((function (H) {
  const T = [];

  // 1. p1: 1의 단 곱셈구구와 0의 곱 가로셈 (1×a, 0×a, a×0)
  T.push({
    id: 'e205d01',
    name: '1의 단 곱셈구구와 0의 곱 계산하기',
    pages: [1],
    level: 1,
    gen(R) {
      const mode = R.int(1, 3);
      let a, b;
      if (mode === 1) {
        a = 1;
        b = R.int(1, 9);
      } else if (mode === 2) {
        a = 0;
        b = R.int(1, 9);
      } else {
        a = R.int(1, 9);
        b = 0;
      }
      const ans = a * b;
      const usePlate = a === 1 && b <= 5 && R.int(0, 1) === 1;
      const kind = R.pick(['사과', '쿠키']);
      const color = R.pick(['빨강', '주황', '노랑', '초록', '분홍']);
      const res = {
        question: (usePlate ? '그림을 보고 ' : '') + '곱셈을 해 보세요.\n$' + a + ' \\times ' + b + ' = $ □',
        answer: ans,
        solution: '$' + a + ' \\times ' + b + ' = ' + ans + '$이다.'
      };
      if (usePlate) {
        res.figure = {
          tool: 'drawMulDiagramE49H',
          input: {
            mode: 'plateMul',
            kind: kind,
            color: color,
            rows: [{ plates: b, perPlate: 1, eq: [1, '×', b, '=', '□'] }]
          }
        };
      }
      return res;
    }
  });

  // 2. p2: 두 수의 곱을 빈칸에 쓰기 (위칸 두 수, 아래칸 빈칸)
  T.push({
    id: 'e205d02',
    name: '1의 단과 0의 곱 - 두 수의 곱을 빈칸에 쓰기',
    pages: [2],
    level: 1,
    gen(R) {
      const mode = R.int(1, 3);
      let a, b;
      if (mode === 1) {
        a = 1;
        b = R.int(1, 9);
      } else if (mode === 2) {
        a = 0;
        b = R.int(1, 9);
      } else {
        a = R.int(1, 9);
        b = 0;
      }
      const ans = a * b;
      return {
        question: '두 수의 곱을 □ 안에 쓰세요.',
        figure: {
          tool: 'drawPairFlowe205d',
          input: { mode: 'twoBox', a: a, b: b, out: '□' }
        },
        answer: ans,
        solution: '두 수 $' + a + '$' + H.josa(a, '과와') + ' $' + b + '$의 곱은 $' + a + ' \\times ' + b + ' = ' + ans + '$이다.'
      };
    }
  });

  // 3. p3, p5: 1의 단과 0의 곱에서 □ 안에 알맞은 수 쓰기
  T.push({
    id: 'e205d03',
    name: '1의 단과 0의 곱에서 □ 안에 알맞은 수 구하기',
    pages: [3, 5],
    level: 2,
    gen(R) {
      const mode = R.int(1, 4);
      const n = R.int(1, 9);
      let qEq, ans, sol;
      if (mode === 1) {
        qEq = '$' + n + ' \\times $ □ $ = 0$';
        ans = 0;
        sol = '어떤 수에 $0$을 곱하면 항상 $0$이므로 $' + n + ' \\times 0 = 0$이다. 따라서 □ 안에 알맞은 수는 $0$이다.';
      } else if (mode === 2) {
        qEq = '□ $ \\times ' + n + ' = 0$';
        ans = 0;
        sol = '$0$과 어떤 수의 곱은 항상 $0$이므로 $0 \\times ' + n + ' = 0$이다. 따라서 □ 안에 알맞은 수는 $0$이다.';
      } else if (mode === 3) {
        qEq = '□ $ \\times ' + n + ' = ' + n + '$';
        ans = 1;
        sol = '$1 \\times ' + n + ' = ' + n + '$이므로 □ 안에 알맞은 수는 $1$이다.';
      } else {
        const b = R.int(0, 9);
        qEq = '$1 \\times $ □ $ = ' + b + '$';
        ans = b;
        sol = '$1 \\times ' + b + ' = ' + b + '$이므로 □ 안에 알맞은 수는 $' + b + '$이다.';
      }
      return {
        question: '□ 안에 알맞은 수를 쓰세요.\n' + qEq,
        answer: ans,
        solution: sol
      };
    }
  });

  // 4. p4: 1의 단과 0의 곱 화살표 연산
  T.push({
    id: 'e205d04',
    name: '1의 단과 0의 곱 - 화살표 곱셈하기',
    pages: [4],
    level: 1,
    gen(R) {
      const mode = R.int(1, 3);
      let a, b;
      if (mode === 1) {
        a = 0;
        b = R.int(1, 9);
      } else if (mode === 2) {
        a = 1;
        b = R.int(1, 9);
      } else {
        a = R.int(1, 9);
        b = 0;
      }
      const ans = a * b;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDiagramE48H',
          input: { mode: 'flowOp', start: a, op: '× ' + b, end: '□' }
        },
        answer: ans,
        solution: '$' + a + ' \\times ' + b + ' = ' + ans + '$이므로 □ 안에 알맞은 수는 $' + ans + '$이다.'
      };
    }
  });

  // 5. p6: 원형 곱셈판 빈칸 채우기 (가운데 0, 1, 2, 3)
  T.push({
    id: 'e205d05',
    name: '원형 곱셈판의 빈칸에 알맞은 수 고르기',
    pages: [6],
    level: 2,
    gen(R) {
      const center = R.pick([0, 1, 2, 3]);
      const pool = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
      const inner = R.sample(pool, 5);
      const outer = inner.map(x => center * x);
      const idxs = R.sample([0, 1, 2, 3, 4], 2).sort((x, y) => x - y);
      const i1 = idxs[0], i2 = idxs[1];
      const a1 = outer[i1], a2 = outer[i2];
      const dispOuter = outer.slice();
      dispOuter[i1] = '㉠';
      dispOuter[i2] = '㉡';

      const correct = '㉠ $' + a1 + '$, ㉡ $' + a2 + '$';
      const wrongs = [];
      const candPairs = [
        [a2, a1],
        [center + inner[i1], center + inner[i2]],
        [inner[i1], inner[i2]],
        [a1 + 1, a2 + 1],
        [a1 + (center || 1), a2],
        [a1, a2 + (center || 1)],
        [inner[i1] * (center + 1), inner[i2] * (center + 1)],
        [a1 + 2, a2 + 1]
      ];
      for (const [x, y] of candPairs) {
        if (x >= 0 && y >= 0) wrongs.push('㉠ $' + x + '$, ㉡ $' + y + '$');
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '원 안의 수와 곱하여 빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulDiagramE48H',
          input: { mode: 'wheel', center: center, inner: inner, outer: dispOuter }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '가운데 수 $' + center + '$에 각각 곱하면 ㉠은 $' + center + ' \\times ' + inner[i1] + ' = ' + a1 + '$, ㉡은 $' + center + ' \\times ' + inner[i2] + ' = ' + a2 + '$이다.'
      };
    }
  });

  // 6. p7, p9, p11: 곱셈구구 종합 가로셈 (0~9단)
  T.push({
    id: 'e205d06',
    name: '곱셈구구 종합 계산하기',
    pages: [7, 9, 11],
    level: 1,
    gen(R) {
      const a = R.int(0, 9);
      const b = a === 0 ? R.int(1, 9) : R.int(0, 9);
      const ans = a * b;
      const canDraw = a >= 2 && a <= 5 && b >= 2 && b <= 5 && R.int(0, 1) === 1;
      const kind = R.pick(['사탕', '딸기', '귤', '사과', '풍선', '구슬']);
      const color = R.pick(['빨강', '주황', '노랑', '초록', '파랑', '분홍']);
      const container = R.pick(['plate', 'box', 'bag']);
      const res = {
        question: (canDraw ? '그림을 보고 ' : '') + '곱셈을 해 보세요.\n$' + a + ' \\times ' + b + ' = $ □',
        answer: ans,
        solution: '$' + a + ' \\times ' + b + ' = ' + ans + '$이다.'
      };
      if (canDraw) {
        res.figure = {
          tool: 'drawMulGroupsE46H',
          input: {
            mode: 'groups',
            kind: kind,
            color: color,
            container: container,
            groups: b,
            perGroup: a,
            cols: b
          }
        };
      }
      return res;
    }
  });

  // 7. p8: 곱셈구구 가로 표 빈칸 채우기
  T.push({
    id: 'e205d07',
    name: '곱셈표의 빈칸에 알맞은 수 고르기',
    pages: [8],
    level: 2,
    gen(R) {
      const r = R.int(0, 9);
      const cols = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4).sort((x, y) => x - y);
      const idxs = R.sample([0, 1, 2, 3], 2).sort((x, y) => x - y);
      const i1 = idxs[0], i2 = idxs[1];
      const rowCells = cols.map((c, idx) => (idx === i1 ? '㉠' : idx === i2 ? '㉡' : r * c));
      const a1 = r * cols[i1], a2 = r * cols[i2];

      const correct = '㉠ $' + a1 + '$, ㉡ $' + a2 + '$';
      const wrongs = [];
      const cand = [
        [a2, a1],
        [r + cols[i1], r + cols[i2]],
        [a1 + (r || 1), a2],
        [a1, a2 + (r || 1)],
        [(r + 1) * cols[i1], (r + 1) * cols[i2]],
        [a1 + 1, a2 + 2],
        [cols[i1], cols[i2]]
      ];
      for (const [x, y] of cand) {
        if (x >= 0 && y >= 0) wrongs.push('㉠ $' + x + '$, ㉡ $' + y + '$');
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '곱셈표의 빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulTableE49H',
          input: {
            mode: 'mulTable',
            rowHeaders: [r],
            colHeaders: cols,
            cells: [rowCells]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠은 $' + r + ' \\times ' + cols[i1] + ' = ' + a1 + '$이고, ㉡은 $' + r + ' \\times ' + cols[i2] + ' = ' + a2 + '$이다.'
      };
    }
  });

  // 8. p10: 곱셈구구 종합 상자 화살표 연산
  T.push({
    id: 'e205d08',
    name: '곱셈구구 상자 계산하기',
    pages: [10],
    level: 1,
    gen(R) {
      const a = R.int(0, 9);
      const b = R.int(1, 9);
      const ans = a * b;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulTableDiagramE46H',
          input: {
            mode: 'flow',
            start: a,
            steps: [{ op: '× ' + b, val: '□' }],
            style: 'machine'
          }
        },
        answer: ans,
        solution: '$' + a + ' \\times ' + b + ' = ' + ans + '$이므로 □ 안에 알맞은 수는 $' + ans + '$이다.'
      };
    }
  });

  // 9. p12: 두 수에 같은 수를 곱하는 화살표 연산
  T.push({
    id: 'e205d09',
    name: '두 수에 같은 수를 곱해 빈칸 채우기',
    pages: [12],
    level: 2,
    gen(R) {
      const m = R.int(0, 9);
      const pair = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 2).sort((x, y) => x - y);
      const x1 = pair[0], x2 = pair[1];
      const a1 = x1 * m, a2 = x2 * m;

      const correct = '㉠ $' + a1 + '$, ㉡ $' + a2 + '$';
      const wrongs = [];
      const cand = [
        [a2, a1],
        [x1 + m, x2 + m],
        [a1 + (m || 1), a2],
        [a1, a2 + (m || 1)],
        [x1 * (m + 1), x2 * (m + 1)],
        [a1 + 2, a2 + 2],
        [x1, x2]
      ];
      for (const [u, v] of cand) {
        if (u >= 0 && v >= 0) wrongs.push('㉠ $' + u + '$, ㉡ $' + v + '$');
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPairFlowe205d',
          input: {
            mode: 'doubleFlow',
            op: '× ' + m,
            pairs: [
              { left: x1, right: '㉠' },
              { left: x2, right: '㉡' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠은 $' + x1 + ' \\times ' + m + ' = ' + a1 + '$이고, ㉡은 $' + x2 + ' \\times ' + m + ' = ' + a2 + '$이다.'
      };
    }
  });

  // 10. p13: 곱셈구구 종합 □ 안에 알맞은 수 쓰기 (a × □ = c, □ × b = c)
  T.push({
    id: 'e205d10',
    name: '곱셈구구에서 □ 안에 알맞은 수 구하기',
    pages: [13],
    level: 2,
    gen(R) {
      const pos = R.int(1, 2);
      const known = R.int(1, 9);
      const ans = R.int(0, 9);
      const prod = known * ans;
      const qEq = pos === 1
        ? '$' + known + ' \\times $ □ $ = ' + prod + '$'
        : '□ $ \\times ' + known + ' = ' + prod + '$';
      const solEq = pos === 1
        ? '$' + known + ' \\times ' + ans + ' = ' + prod + '$'
        : '$' + ans + ' \\times ' + known + ' = ' + prod + '$';
      return {
        question: '□ 안에 알맞은 수를 쓰세요.\n' + qEq,
        answer: ans,
        solution: solEq + '이므로 □ 안에 알맞은 수는 $' + ans + '$이다.'
      };
    }
  });

  // 11. p14: 두 번 연속 곱하는 화살표 연산
  T.push({
    id: 'e205d11',
    name: '화살표를 따라 두 번 곱하기',
    pages: [14],
    level: 2,
    gen(R) {
      const combos = [];
      for (let a = 1; a <= 9; a++) {
        for (let b = 0; b <= 9; b++) {
          const mid = a * b;
          if (mid <= 9) {
            for (let c = 0; c <= 9; c++) {
              if ((b === 1 && c === 1) || (b === 0 && c === 0)) continue;
              combos.push([a, b, c]);
            }
          }
        }
      }
      const [a, b, c] = R.pick(combos);
      const a1 = a * b;
      const a2 = a1 * c;

      const correct = '㉠ $' + a1 + '$, ㉡ $' + a2 + '$';
      const wrongs = [];
      const cand = [
        [a1, a * c],
        [a + b, (a + b) * c],
        [a1, a1 + c],
        [a2, a1],
        [a1 + 1, a2 + c],
        [a1, a2 + (c || 1)],
        [a * (b + 1), a * (b + 1) * c]
      ];
      for (const [u, v] of cand) {
        if (u >= 0 && v >= 0) wrongs.push('㉠ $' + u + '$, ㉡ $' + v + '$');
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '화살표를 따라 계산할 때 빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulTableDiagramE46H',
          input: {
            mode: 'flow',
            start: a,
            steps: [
              { op: '× ' + b, val: '㉠' },
              { op: '× ' + c, val: '㉡' }
            ],
            style: 'oval'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠은 $' + a + ' \\times ' + b + ' = ' + a1 + '$이고, ㉡은 $' + a1 + ' \\times ' + c + ' = ' + a2 + '$이다.'
      };
    }
  });

  return {
    unit: 'e205d',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e205d',e)}}
