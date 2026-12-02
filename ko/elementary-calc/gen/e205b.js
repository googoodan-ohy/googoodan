// ---- e205b
if(!CALLS['e205b']){CALLS['e205b']=1;try{
/**
 * drawMulCrossGride205b(input) : 가로·세로 곱셈 격자(2×2 수와 가로·세로 곱 빈칸)를 그린다.
 * 필드:
 *   cells: (number|string)[][] (3×3 배열: [[a,b,r1],[c,d,r2],[c1,c2,'']])
 * 예시: { cells: [[2, 5, 10], [4, 3, '㉠'], ['㉡', '㉢', '']] }
 */
function drawMulCrossGride205b(input) {
  const cells = input.cells || [[2, 5, 10], [4, 3, '㉠'], ['㉡', '㉢', '']];
  const W = 250, H = 225;
  const x0 = 64, y0 = 46, cw = 54, ch = 48;
  const out = [];
  out.push('<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">');

  // 위쪽 가로 화살표와 ×
  const ay = 22, ax1 = x0 + 6, ax2 = x0 + cw * 2 - 4;
  out.push('<line x1="' + ax1 + '" y1="' + ay + '" x2="' + (ax2 - 8) + '" y2="' + ay + '" stroke="#ED764B" stroke-width="3.5" stroke-linecap="round"/>');
  out.push('<polygon points="' + ax2 + ',' + ay + ' ' + (ax2 - 11) + ',' + (ay - 6) + ' ' + (ax2 - 11) + ',' + (ay + 6) + '" fill="#ED764B"/>');
  const tcx = x0 + cw;
  out.push('<circle cx="' + tcx + '" cy="' + ay + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>');
  out.push('<text x="' + tcx + '" y="' + (ay + 5) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">×</text>');

  // 왼쪽 세로 화살표와 ×
  const lx = 30, ly1 = y0 + 6, ly2 = y0 + ch * 2 - 4;
  out.push('<line x1="' + lx + '" y1="' + ly1 + '" x2="' + lx + '" y2="' + (ly2 - 8) + '" stroke="#ED764B" stroke-width="3.5" stroke-linecap="round"/>');
  out.push('<polygon points="' + lx + ',' + ly2 + ' ' + (lx - 6) + ',' + (ly2 - 11) + ' ' + (lx + 6) + ',' + (ly2 - 11) + '" fill="#ED764B"/>');
  const lcy = y0 + ch;
  out.push('<circle cx="' + lx + '" cy="' + lcy + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>');
  out.push('<text x="' + lx + '" y="' + (lcy + 5) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">×</text>');

  // 격자 칸 (2×2 기본 칸 + 오른쪽 2칸 + 아래쪽 2칸)
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (r === 2 && c === 2) continue;
      const x = x0 + c * cw, y = y0 + r * ch;
      const isInner = r < 2 && c < 2;
      const fill = isInner ? '#D9F0E9' : '#FFFFFF';
      out.push('<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.8"/>');
      const v = cells[r] && cells[r][c] !== undefined ? String(cells[r][c]) : '';
      if (v === '□') {
        out.push('<rect x="' + (x + 13) + '" y="' + (y + 10) + '" width="' + (cw - 26) + '" height="' + (ch - 20) + '" rx="4" fill="#FFFFFF" stroke="#E2553A" stroke-width="2"/>');
      } else if (v) {
        const isSym = /^[㉠㉡㉢㉣㉤]$/.test(v);
        const col = isSym ? '#E2553A' : '#1B3A5B';
        out.push('<text x="' + (x + cw / 2) + '" y="' + (y + ch / 2 + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="' + col + '">' + v + '</text>');
      }
    }
  }

  out.push('</svg>');
  return out.join('');
}

const NEW_TOOLS = {
  drawMulCrossGride205b: drawMulCrossGride205b
};

REGISTER((function (H) {
  const T = [];

  // e205b01 : 2, 3, 4, 5의 단 곱셈구구 계산 (p.1, 3, 5)
  T.push({
    id: 'e205b01',
    name: '2, 3, 4, 5의 단 곱셈구구 계산하기',
    pages: [1, 3, 5],
    level: 1,
    gen(R) {
      const a = R.int(2, 5);
      const b = R.int(1, 9);
      const ans = a * b;
      return {
        question: '곱셈을 하여 □ 안에 알맞은 수를 쓰세요.\n$' + a + ' \\times ' + b + ' =$ □',
        answer: ans,
        solution: '$' + a + ' \\times ' + b + ' = ' + ans + '$이다.'
      };
    }
  });

  // e205b02 : 2, 3, 4, 5의 단 가로 곱셈표 빈칸 채우기 (1줄) (p.2 (1)~(4))
  T.push({
    id: 'e205b02',
    name: '2, 3, 4, 5의 단 곱셈표 채우기 (1줄)',
    pages: [2],
    level: 2,
    gen(R) {
      const r = R.int(2, 5);
      const cols = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 5);
      const idx = R.sample([0, 1, 2, 3, 4], 2).sort((x, y) => x - y);
      const cells = {};
      for (let i = 0; i < 5; i++) {
        cells[r + ',' + cols[i]] = String(r * cols[i]);
      }
      const c1 = cols[idx[0]], c2 = cols[idx[1]];
      const a1 = r * c1, a2 = r * c2;
      cells[r + ',' + c1] = '㉠';
      cells[r + ',' + c2] = '㉡';
      const correct = '㉠ $' + a1 + '$, ㉡ $' + a2 + '$';
      const wrongs = [
        '㉠ $' + a2 + '$, ㉡ $' + a1 + '$',
        '㉠ $' + (a1 + r) + '$, ㉡ $' + a2 + '$',
        '㉠ $' + a1 + '$, ㉡ $' + (a2 + r) + '$',
        '㉠ $' + (r + c1) + '$, ㉡ $' + (r + c2) + '$',
        '㉠ $' + (a1 + 2) + '$, ㉡ $' + (a2 + 2) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '곱셈표의 빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulTableDiagramE46H',
          input: {
            mode: 'mulTable',
            rows: [r],
            cols: cols,
            cells: cells
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + r + ' \\times ' + c1 + ' = ' + a1 + '$이므로 ㉠은 $' + a1 + '$이고, $' + r + ' \\times ' + c2 + ' = ' + a2 + '$이므로 ㉡은 $' + a2 + '$이다.'
      };
    }
  });

  // e205b03 : 2, 3, 4, 5의 단 가로 곱셈표 빈칸 채우기 (2줄) (p.2 (5)~(6))
  T.push({
    id: 'e205b03',
    name: '2, 3, 4, 5의 단 곱셈표 채우기 (2줄)',
    pages: [2],
    level: 2,
    gen(R) {
      const rows = R.sample([2, 3, 4, 5], 2).sort((x, y) => x - y);
      const r1 = rows[0], r2 = rows[1];
      const cols = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 5);
      const cells = {};
      for (let i = 0; i < 5; i++) {
        cells[r1 + ',' + cols[i]] = String(r1 * cols[i]);
        cells[r2 + ',' + cols[i]] = String(r2 * cols[i]);
      }
      const pickCols = R.sample(cols, 2);
      const c1 = pickCols[0], c2 = pickCols[1];
      const a1 = r1 * c1, a2 = r2 * c2;
      cells[r1 + ',' + c1] = '㉠';
      cells[r2 + ',' + c2] = '㉡';
      const correct = '㉠ $' + a1 + '$, ㉡ $' + a2 + '$';
      const wrongs = [
        '㉠ $' + a2 + '$, ㉡ $' + a1 + '$',
        '㉠ $' + (r2 * c1) + '$, ㉡ $' + (r1 * c2) + '$',
        '㉠ $' + (a1 + r1) + '$, ㉡ $' + a2 + '$',
        '㉠ $' + a1 + '$, ㉡ $' + (a2 + r2) + '$',
        '㉠ $' + (r1 + c1) + '$, ㉡ $' + (r2 + c2) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '곱셈표의 빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulTableDiagramE46H',
          input: {
            mode: 'mulTable',
            rows: [r1, r2],
            cols: cols,
            cells: cells
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + r1 + ' \\times ' + c1 + ' = ' + a1 + '$이므로 ㉠은 $' + a1 + '$이고, $' + r2 + ' \\times ' + c2 + ' = ' + a2 + '$이므로 ㉡은 $' + a2 + '$이다.'
      };
    }
  });

  // e205b04 : 2, 3, 4, 5의 단 원형 곱셈판 채우기 (p.4)
  T.push({
    id: 'e205b04',
    name: '2, 3, 4, 5의 단 원형 곱셈판 채우기',
    pages: [4],
    level: 2,
    gen(R) {
      const center = R.int(2, 5);
      const inner = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4);
      const outer = inner.map(x => String(center * x));
      const blankIdx = R.sample([0, 1, 2, 3], 2).sort((x, y) => x - y);
      const i1 = blankIdx[0], i2 = blankIdx[1];
      const a1 = center * inner[i1], a2 = center * inner[i2];
      outer[i1] = '㉠';
      outer[i2] = '㉡';
      const correct = '㉠ $' + a1 + '$, ㉡ $' + a2 + '$';
      const wrongs = [
        '㉠ $' + a2 + '$, ㉡ $' + a1 + '$',
        '㉠ $' + (a1 + center) + '$, ㉡ $' + a2 + '$',
        '㉠ $' + a1 + '$, ㉡ $' + (a2 + center) + '$',
        '㉠ $' + (center + inner[i1]) + '$, ㉡ $' + (center + inner[i2]) + '$',
        '㉠ $' + (a1 + 2) + '$, ㉡ $' + (a2 + 2) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulDiagramE48H',
          input: {
            mode: 'wheel',
            center: center,
            inner: inner,
            outer: outer
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + center + ' \\times ' + inner[i1] + ' = ' + a1 + '$이므로 ㉠은 $' + a1 + '$이고, $' + center + ' \\times ' + inner[i2] + ' = ' + a2 + '$이므로 ㉡은 $' + a2 + '$이다.'
      };
    }
  });

  // e205b05 : 가로·세로 곱셈 격자에서 곱 구하기 (p.6 (1)~(6))
  T.push({
    id: 'e205b05',
    name: '가로·세로 곱셈 격자에서 곱 구하기',
    pages: [6],
    level: 2,
    gen(R) {
      const a = R.int(2, 5);
      const c = R.int(2, 5);
      const b = R.int(1, 9);
      let d = R.int(1, 9);
      while (d === b && a === c) d = R.int(1, 9);
      const r1 = a * b, r2 = c * d, c1 = a * c, c2 = b * d;
      const mode = R.int(0, 1);
      let cells, v1, v2, sol;
      if (mode === 0) {
        cells = [[a, b, r1], [c, d, '㉠'], ['㉡', c2, '']];
        v1 = r2;
        v2 = c1;
        sol = '가로로 $' + c + ' \\times ' + d + ' = ' + r2 + '$이므로 ㉠은 $' + r2 + '$이고, 세로로 $' + a + ' \\times ' + c + ' = ' + c1 + '$이므로 ㉡은 $' + c1 + '$이다.';
      } else {
        cells = [[a, b, '㉠'], [c, d, r2], [c1, '㉡', '']];
        v1 = r1;
        v2 = c2;
        sol = '가로로 $' + a + ' \\times ' + b + ' = ' + r1 + '$이므로 ㉠은 $' + r1 + '$이고, 세로로 $' + b + ' \\times ' + d + ' = ' + c2 + '$이므로 ㉡은 $' + c2 + '$이다.';
      }
      const correct = '㉠ $' + v1 + '$, ㉡ $' + v2 + '$';
      const wrongs = [
        '㉠ $' + v2 + '$, ㉡ $' + v1 + '$',
        '㉠ $' + (v1 + 2) + '$, ㉡ $' + v2 + '$',
        '㉠ $' + v1 + '$, ㉡ $' + (v2 + 3) + '$',
        '㉠ $' + (v1 + 1) + '$, ㉡ $' + (v2 + 1) + '$',
        '㉠ $' + Math.max(2, v1 - 2) + '$, ㉡ $' + (v2 + 2) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '화살표 방향으로 곱하여 빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulCrossGride205b',
          input: { cells: cells }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // e205b06 : 가로·세로 곱셈 격자에서 곱하는 수와 곱 구하기 (p.6 (7)~(8))
  T.push({
    id: 'e205b06',
    name: '가로·세로 곱셈 격자 빈칸 추론하기',
    pages: [6],
    level: 3,
    gen(R) {
      const a = R.int(2, 5);
      const b = R.int(2, 5);
      const c = R.int(2, 5);
      const d = R.int(2, 5);
      const r1 = a * b, r2 = c * d, c1 = a * c, c2 = b * d;
      const mode = R.int(0, 1);
      let cells, v1, v2, sol;
      if (mode === 0) {
        // d를 ㉠으로, r1이나 c1 중 하나를 ㉡으로
        cells = [[a, b, '㉡'], [c, '㉠', r2], [c1, c2, '']];
        v1 = d;
        v2 = r1;
        sol = '$' + c + ' \\times$ ㉠ $= ' + r2 + '$이므로 ㉠은 $' + d + '$이고, $' + a + ' \\times ' + b + ' = ' + r1 + '$이므로 ㉡은 $' + r1 + '$이다.';
      } else {
        // b를 ㉠으로, r2를 ㉡으로
        cells = [[a, '㉠', r1], [c, d, '㉡'], [c1, c2, '']];
        v1 = b;
        v2 = r2;
        sol = '$' + a + ' \\times$ ㉠ $= ' + r1 + '$이므로 ㉠은 $' + b + '$이고, $' + c + ' \\times ' + d + ' = ' + r2 + '$이므로 ㉡은 $' + r2 + '$이다.';
      }
      const correct = '㉠ $' + v1 + '$, ㉡ $' + v2 + '$';
      const wrongs = [
        '㉠ $' + v2 + '$, ㉡ $' + v1 + '$',
        '㉠ $' + (v1 + 1) + '$, ㉡ $' + v2 + '$',
        '㉠ $' + v1 + '$, ㉡ $' + (v2 + 2) + '$',
        '㉠ $' + (v1 + 2) + '$, ㉡ $' + (v2 + 3) + '$',
        '㉠ $' + Math.max(1, v1 - 1) + '$, ㉡ $' + (v2 + 4) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '화살표 방향으로 곱하여 빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulCrossGride205b',
          input: { cells: cells }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // e205b07 : 6, 7의 단 그림 보고 곱 구하기 (6×b=□) (p.7 (1),(2),(4),(5), p.9 (1)~(6))
  T.push({
    id: 'e205b07',
    name: '6의 단과 7의 단 그림 보고 곱 구하기',
    pages: [7, 9],
    level: 1,
    gen(R) {
      const dan = R.pick([6, 7]);
      const groups = R.int(2, 8);
      const ans = dan * groups;
      const items = [
        { kind: '밤', color: '주황', container: 'basket' },
        { kind: '사탕', color: '분홍', container: 'bag' },
        { kind: '곶감', color: '주황', container: 'skewer' },
        { kind: '풍선', color: '빨강', container: 'none' },
        { kind: '구슬', color: '파랑', container: 'box' },
        { kind: '사과', color: '빨강', container: 'plate' },
        { kind: '귤', color: '주황', container: 'basket' },
        { kind: '딸기', color: '빨강', container: 'plate' }
      ];
      const it = R.pick(items);
      const cols = groups <= 4 ? groups : Math.ceil(groups / 2);
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.\n$' + dan + ' \\times ' + groups + ' =$ □',
        figure: {
          tool: 'drawMulGroupsE46H',
          input: {
            mode: 'groups',
            kind: it.kind,
            color: it.color,
            container: it.container,
            groups: groups,
            perGroup: dan,
            cols: cols
          }
        },
        answer: ans,
        solution: '$' + dan + '$개씩 $' + groups + '$묶음이므로 $' + dan + ' \\times ' + groups + ' = ' + ans + '$이다.'
      };
    }
  });

  // e205b08 : 6, 7의 단 그림 보고 곱셈식 완성하기 (6×㉠=㉡) (p.7 (3),(6))
  T.push({
    id: 'e205b08',
    name: '6의 단과 7의 단 그림 보고 곱셈식 완성하기',
    pages: [7],
    level: 2,
    gen(R) {
      const dan = R.pick([6, 7]);
      const groups = R.int(2, 8);
      const ans = dan * groups;
      const items = [
        { kind: '풍선', color: '분홍', container: 'none' },
        { kind: '사과', color: '빨강', container: 'plate' },
        { kind: '사탕', color: '보라', container: 'bag' },
        { kind: '밤', color: '주황', container: 'basket' },
        { kind: '구슬', color: '초록', container: 'box' },
        { kind: '딸기', color: '빨강', container: 'plate' }
      ];
      const it = R.pick(items);
      const cols = groups <= 4 ? groups : Math.ceil(groups / 2);
      const correct = '㉠ $' + groups + '$, ㉡ $' + ans + '$';
      const wrongs = [
        '㉠ $' + dan + '$, ㉡ $' + ans + '$',
        '㉠ $' + groups + '$, ㉡ $' + (ans + dan) + '$',
        '㉠ $' + (groups + 1) + '$, ㉡ $' + (ans + dan) + '$',
        '㉠ $' + groups + '$, ㉡ $' + (dan + groups) + '$',
        '㉠ $' + (groups + 1) + '$, ㉡ $' + ans + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$' + dan + ' \\times$ ㉠ $=$ ㉡',
        figure: {
          tool: 'drawMulGroupsE46H',
          input: {
            mode: 'groups',
            kind: it.kind,
            color: it.color,
            container: it.container,
            groups: groups,
            perGroup: dan,
            cols: cols
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + dan + '$개씩 $' + groups + '$묶음이므로 $' + dan + ' \\times ' + groups + ' = ' + ans + '$이다. 따라서 ㉠은 $' + groups + '$, ㉡은 $' + ans + '$이다.'
      };
    }
  });

  // e205b09 : 6, 7의 단 곱셈구구 계산 (p.8, 10, 11)
  T.push({
    id: 'e205b09',
    name: '6의 단과 7의 단 곱셈구구 계산하기',
    pages: [8, 10, 11],
    level: 1,
    gen(R) {
      const a = R.pick([6, 7]);
      const b = R.int(1, 9);
      const ans = a * b;
      return {
        question: '곱셈을 하여 □ 안에 알맞은 수를 쓰세요.\n$' + a + ' \\times ' + b + ' =$ □',
        answer: ans,
        solution: '$' + a + ' \\times ' + b + ' = ' + ans + '$이다.'
      };
    }
  });

  // e205b10 : 6, 7의 단 수직선 보고 곱셈식 완성하기 (p.9 (7)~(8))
  T.push({
    id: 'e205b10',
    name: '6의 단과 7의 단 수직선 보고 곱셈식 완성하기',
    pages: [9],
    level: 2,
    gen(R) {
      const dan = R.pick([6, 7]);
      const count = R.int(2, 6);
      const ans = dan * count;
      const end = ans <= 20 ? 25 : ans <= 30 ? 35 : 45;
      const correct = '㉠ $' + count + '$, ㉡ $' + ans + '$';
      const wrongs = [
        '㉠ $' + dan + '$, ㉡ $' + ans + '$',
        '㉠ $' + count + '$, ㉡ $' + (ans + dan) + '$',
        '㉠ $' + (count + 1) + '$, ㉡ $' + (ans + dan) + '$',
        '㉠ $' + count + '$, ㉡ $' + (dan + count) + '$',
        '㉠ $' + (count + 1) + '$, ㉡ $' + ans + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수직선을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulDiagramE48H',
          input: {
            mode: 'numberLine',
            start: 0,
            end: end,
            step: 1,
            majorStep: 5,
            jumps: { count: count, size: dan },
            eq: dan + ' × ㉠ = ㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '수직선에서 $' + dan + '$씩 $' + count + '$번 뛰어 세었으므로 $' + dan + ' \\times ' + count + ' = ' + ans + '$이다. 따라서 ㉠은 $' + count + '$, ㉡은 $' + ans + '$이다.'
      };
    }
  });

  // e205b11 : 6, 7의 단 화살표 곱셈 계산 (p.12)
  T.push({
    id: 'e205b11',
    name: '6의 단과 7의 단 화살표 곱셈하기',
    pages: [12],
    level: 1,
    gen(R) {
      const a = R.pick([6, 7]);
      const b = R.int(1, 9);
      const ans = a * b;
      return {
        question: '화살표에 따라 계산하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDiagramE48H',
          input: {
            mode: 'flowOp',
            start: a,
            op: '× ' + b,
            end: '□'
          }
        },
        answer: ans,
        solution: '$' + a + ' \\times ' + b + ' = ' + ans + '$이므로 □ 안에 알맞은 수는 $' + ans + '$이다.'
      };
    }
  });

  // e205b12 : 8, 9의 단 그림 보고 곱 구하기 (8×b=□) (p.13 (1),(2),(4),(5))
  T.push({
    id: 'e205b12',
    name: '8의 단과 9의 단 그림 보고 곱 구하기',
    pages: [13],
    level: 1,
    gen(R) {
      const dan = R.pick([8, 9]);
      const groups = R.int(2, 7);
      const ans = dan * groups;
      const items = [
        { kind: '꽃', color: '보라', container: 'none' },
        { kind: '사과', color: '빨강', container: 'basket' },
        { kind: '딸기', color: '빨강', container: 'plate' },
        { kind: '사탕', color: '분홍', container: 'bag' },
        { kind: '귤', color: '주황', container: 'basket' },
        { kind: '구슬', color: '파랑', container: 'box' }
      ];
      const it = R.pick(items);
      const cols = groups <= 4 ? groups : Math.ceil(groups / 2);
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.\n$' + dan + ' \\times ' + groups + ' =$ □',
        figure: {
          tool: 'drawMulGroupsE46H',
          input: {
            mode: 'groups',
            kind: it.kind,
            color: it.color,
            container: it.container,
            groups: groups,
            perGroup: dan,
            cols: cols
          }
        },
        answer: ans,
        solution: '$' + dan + '$개씩 $' + groups + '$묶음이므로 $' + dan + ' \\times ' + groups + ' = ' + ans + '$이다.'
      };
    }
  });

  // e205b13 : 8, 9의 단 그림 보고 곱셈식 완성하기 (8×㉠=㉡) (p.13 (3),(6))
  T.push({
    id: 'e205b13',
    name: '8의 단과 9의 단 그림 보고 곱셈식 완성하기',
    pages: [13],
    level: 2,
    gen(R) {
      const dan = R.pick([8, 9]);
      const groups = R.int(2, 7);
      const ans = dan * groups;
      const items = [
        { kind: '꽃', color: '보라', container: 'none' },
        { kind: '사과', color: '빨강', container: 'basket' },
        { kind: '딸기', color: '빨강', container: 'plate' },
        { kind: '사탕', color: '주황', container: 'bag' },
        { kind: '귤', color: '주황', container: 'basket' },
        { kind: '구슬', color: '초록', container: 'box' }
      ];
      const it = R.pick(items);
      const cols = groups <= 4 ? groups : Math.ceil(groups / 2);
      const correct = '㉠ $' + groups + '$, ㉡ $' + ans + '$';
      const wrongs = [
        '㉠ $' + dan + '$, ㉡ $' + ans + '$',
        '㉠ $' + groups + '$, ㉡ $' + (ans + dan) + '$',
        '㉠ $' + (groups + 1) + '$, ㉡ $' + (ans + dan) + '$',
        '㉠ $' + groups + '$, ㉡ $' + (dan + groups) + '$',
        '㉠ $' + (groups + 1) + '$, ㉡ $' + ans + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$' + dan + ' \\times$ ㉠ $=$ ㉡',
        figure: {
          tool: 'drawMulGroupsE46H',
          input: {
            mode: 'groups',
            kind: it.kind,
            color: it.color,
            container: it.container,
            groups: groups,
            perGroup: dan,
            cols: cols
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + dan + '$개씩 $' + groups + '$묶음이므로 $' + dan + ' \\times ' + groups + ' = ' + ans + '$이다. 따라서 ㉠은 $' + groups + '$, ㉡은 $' + ans + '$이다.'
      };
    }
  });

  // e205b14 : 8, 9의 단 곱셈구구 계산 (p.14)
  T.push({
    id: 'e205b14',
    name: '8의 단과 9의 단 곱셈구구 계산하기',
    pages: [14],
    level: 1,
    gen(R) {
      const a = R.pick([8, 9]);
      const b = R.int(1, 9);
      const ans = a * b;
      return {
        question: '곱셈을 하여 □ 안에 알맞은 수를 쓰세요.\n$' + a + ' \\times ' + b + ' =$ □',
        answer: ans,
        solution: '$' + a + ' \\times ' + b + ' = ' + ans + '$이다.'
      };
    }
  });

  return {
    unit: 'e205b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e205b',e)}}
