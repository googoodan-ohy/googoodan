// ---- f104
if(!CALLS['f104']){CALLS['f104']=1;try{
function _escF104(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** drawBase10Storyf104(input) : 수 모형(십 모형과 일 모형)으로 덧셈 또는 뺄셈을 나타낸다.
 *  input: { mode:'add'|'sub', a:23, b:14 } */
function drawBase10Storyf104(input) {
  const mode = input.mode || 'add';
  const a = Number(input.a) || 10;
  const b = Number(input.b) || 10;
  const W = 330, H = 136;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  function drawTen(x, y, crossed) {
    let g = `<rect x="${x}" y="${y}" width="12" height="80" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>`;
    for (let i = 1; i < 10; i++) {
      g += `<line x1="${x}" y1="${y + i * 8}" x2="${x + 12}" y2="${y + i * 8}" stroke="#176E5C" stroke-width="1"/>`;
    }
    if (crossed) {
      g += `<line x1="${x - 2}" y1="${y + 6}" x2="${x + 14}" y2="${y + 74}" stroke="#E2553A" stroke-width="2.2"/>`;
      g += `<line x1="${x + 14}" y1="${y + 6}" x2="${x - 2}" y2="${y + 74}" stroke="#E2553A" stroke-width="2.2"/>`;
    }
    return g;
  }

  function drawOne(x, y, crossed) {
    let g = `<rect x="${x}" y="${y}" width="11" height="11" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>`;
    if (crossed) {
      g += `<line x1="${x - 2}" y1="${y - 2}" x2="${x + 13}" y2="${y + 13}" stroke="#E2553A" stroke-width="2"/>`;
      g += `<line x1="${x + 13}" y1="${y - 2}" x2="${x - 2}" y2="${y + 13}" stroke="#E2553A" stroke-width="2"/>`;
    }
    return g;
  }

  function drawGroup(bx, by, bw, bh, num, subNum) {
    const tens = Math.floor(num / 10), ones = num % 10;
    const subT = Math.floor((subNum || 0) / 10), subO = (subNum || 0) % 10;
    let g = `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="10" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>`;
    const tGap = tens > 6 ? 15 : 17;
    const startX = bx + 14;
    for (let i = 0; i < tens; i++) {
      const crossed = subT > 0 && i >= tens - subT;
      g += drawTen(startX + i * tGap, by + 18, crossed);
    }
    const oneX0 = startX + tens * tGap + (tens > 0 ? 8 : 0);
    for (let i = 0; i < ones; i++) {
      const col = Math.floor(i / 5), row = i % 5;
      const crossed = subO > 0 && i >= ones - subO;
      g += drawOne(oneX0 + col * 16, by + 18 + row * 16, crossed);
    }
    return g;
  }

  if (mode === 'add') {
    s += drawGroup(10, 10, 148, 116, a, 0);
    s += drawGroup(172, 10, 148, 116, b, 0);
  } else {
    s += drawGroup(45, 10, 240, 116, a, b);
  }

  s += `</svg>`;
  return s;
}

/** drawTwoExprBoxf104(input) : 두 식을 나란히 상자에 그려 크기를 비교하게 한다.
 *  input: { left:'23 + 14', right:'58 − 21', labels:['가','나'] } */
function drawTwoExprBoxf104(input) {
  const W = 330, H = 96;
  const labels = input.labels || [];
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  const boxes = [
    { x: 14, expr: input.left, lb: labels[0] },
    { x: 176, expr: input.right, lb: labels[1] }
  ];
  for (const b of boxes) {
    s += `<rect x="${b.x}" y="18" width="140" height="62" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="2.2"/>`;
    if (b.lb) {
      s += `<rect x="${b.x + 10}" y="8" width="28" height="22" rx="6" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.6"/>`;
      s += `<text x="${b.x + 24}" y="24" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="700" fill="#1B3A5B">${_escF104(b.lb)}</text>`;
    }
    s += `<text x="${b.x + 70}" y="57" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="700" fill="#1B3A5B">${_escF104(b.expr)}</text>`;
  }
  s += `</svg>`;
  return s;
}

/** drawCalcCards5f104(input) : 5장의 계산 카드(식과 답)를 그린다.
 *  input: { cards:['32 + 5 = 37', '41 + 20 = 61', ...] } */
function drawCalcCards5f104(input) {
  const cards = input.cards || [];
  const W = 336, H = 142;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  const pos = [
    { x: 10, y: 12, w: 152, h: 52 },
    { x: 174, y: 12, w: 152, h: 52 },
    { x: 10, y: 76, w: 100, h: 52 },
    { x: 118, y: 76, w: 100, h: 52 },
    { x: 226, y: 76, w: 100, h: 52 }
  ];
  const pos2 = [
    { x: 12, y: 10, w: 150, h: 38 },
    { x: 174, y: 10, w: 150, h: 38 },
    { x: 12, y: 54, w: 150, h: 38 },
    { x: 174, y: 54, w: 150, h: 38 },
    { x: 93, y: 98, w: 150, h: 38 }
  ];
  for (let i = 0; i < Math.min(5, cards.length); i++) {
    const p = pos2[i];
    const fill = i % 2 === 0 ? '#D9F0E9' : '#AEDDCF';
    s += `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="8" fill="${fill}" stroke="#176E5C" stroke-width="2"/>`;
    s += `<text x="${p.x + p.w / 2}" y="${p.y + 25}" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="700" fill="#1B3A5B">${_escF104(cards[i])}</text>`;
  }
  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawBase10Storyf104,
  drawTwoExprBoxf104,
  drawCalcCards5f104
};

REGISTER((function (H) {
  const T = [];

  // f10401: 계산 기계 두 번
  T.push({
    id: 'f10401',
    name: '계산 기계 두 번 지나가기',
    pages: [],
    level: 2,
    gen(R) {
      const pat = R.pick(['++', '+-', '-+', '--']);
      const op1 = pat[0], op2 = pat[1];
      let t0, u0, t1, u1, t2, u2;

      if (op1 === '+' && op2 === '+') {
        t0 = R.int(1, 5); t1 = R.int(1, 7 - t0); t2 = R.int(0, 9 - t0 - t1);
        u0 = R.int(1, 5); u1 = R.int(0, 7 - u0); u2 = R.int(0, 9 - u0 - u1);
        if (t1 === 0 && u1 === 0) u1 = 1;
        if (t2 === 0 && u2 === 0) u2 = 1;
      } else if (op1 === '+' && op2 === '-') {
        t0 = R.int(1, 6); t1 = R.int(1, 9 - t0); t2 = R.int(0, t0 + t1 - 1);
        u0 = R.int(1, 6); u1 = R.int(0, 9 - u0); u2 = R.int(0, u0 + u1);
        if (t1 === 0 && u1 === 0) u1 = 1;
        if (t2 === 0 && u2 === 0) { if (u0 + u1 > 0) u2 = 1; else t2 = 1; }
      } else if (op1 === '-' && op2 === '+') {
        t0 = R.int(2, 8); t1 = R.int(1, t0 - 1); t2 = R.int(0, 9 - (t0 - t1));
        u0 = R.int(1, 8); u1 = R.int(0, u0); u2 = R.int(0, 9 - (u0 - u1));
        if (t1 === 0 && u1 === 0) u1 = 1;
        if (t2 === 0 && u2 === 0) { if (u0 - u1 < 9) u2 = 1; else t2 = 1; }
      } else {
        t0 = R.int(3, 9); t1 = R.int(1, t0 - 2); t2 = R.int(0, t0 - t1 - 1);
        u0 = R.int(2, 9); u1 = R.int(0, u0 - 1); u2 = R.int(0, u0 - u1);
        if (t1 === 0 && u1 === 0) u1 = 1;
        if (t2 === 0 && u2 === 0) u2 = 1;
      }

      const start = t0 * 10 + u0;
      const step1 = t1 * 10 + u1;
      const step2 = t2 * 10 + u2;
      const mid = op1 === '+' ? start + step1 : start - step1;
      const ans = op2 === '+' ? mid + step2 : mid - step2;

      const s1Text = (op1 === '+' ? '+ ' : '− ') + step1;
      const s2Text = (op2 === '+' ? '+ ' : '− ') + step2;

      const toolKind = 'doubleArc';
      let figure;
      if (toolKind === 'doubleArc') {
        figure = {
          tool: 'drawDivDiagramE90H',
          input: { mode: 'doubleArc', start, op1: s1Text, op2: s2Text, out: '□' }
        };
      } else {
        figure = {
          tool: 'drawDiagramE21H',
          input: {
            mode: 'flowOp',
            start,
            steps: [
              { op: s1Text, val: mid },
              { op: s2Text, val: '□' }
            ]
          }
        };
      }

      const qText = R.pick([
        '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        '계산을 차례로 하여 □ 안에 알맞은 수를 쓰세요.'
      ]);

      return {
        question: qText,
        figure,
        answer: ans,
        solution: `$${start}${op1}${step1}=${mid}$이고, $${mid}${op2}${step2}=${ans}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // f10402: 표 채우기
  T.push({
    id: 'f10402',
    name: '덧셈표와 뺄셈표 채우기',
    pages: [],
    level: 2,
    gen(R) {
      const isAdd = R.int(0, 1) === 0;
      const style = R.pick(['grid2x2', 'rowTable']);
      let figure, ans, sol;

      if (style === 'grid2x2') {
        if (isAdd) {
          const r1t = R.int(1, 4), r2t = R.int(1, 4);
          const c1t = R.int(1, 4), c2t = R.int(1, 4);
          const r1u = R.int(1, 4), r2u = R.int(1, 4);
          const c1u = R.int(0, 4), c2u = R.int(0, 4);
          const r1 = r1t * 10 + r1u;
          let r2 = r2t * 10 + r2u;
          if (r2 === r1) r2 += 10;
          const c1 = c1t * 10 + c1u;
          let c2 = c2t * 10 + c2u;
          if (c2 === c1) c2 += 10;

          const cells = [
            [r1 + c1, r1 + c2],
            [r2 + c1, r2 + c2]
          ];
          const br = R.int(0, 1), bc = R.int(0, 1);
          ans = cells[br][bc];
          const rVal = br === 0 ? r1 : r2;
          const cVal = bc === 0 ? c1 : c2;
          cells[br][bc] = '□';

          figure = {
            tool: 'drawTableWS',
            input: {
              rows: [
                ['+', String(c1), String(c2)],
                [String(r1), String(cells[0][0]), String(cells[0][1])],
                [String(r2), String(cells[1][0]), String(cells[1][1])]
              ],
              header: 'both',
              cellWidth: 58
            }
          };
          sol = `$${rVal}+${cVal}=${ans}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`;
        } else {
          const r1t = R.int(5, 8), r2t = R.int(5, 8);
          const c1t = R.int(1, 4), c2t = R.int(1, 4);
          const r1u = R.int(5, 9), r2u = R.int(5, 9);
          const c1u = R.int(0, 4), c2u = R.int(0, 4);
          const r1 = r1t * 10 + r1u;
          let r2 = r2t * 10 + r2u;
          if (r2 === r1) r2 += 10;
          const c1 = c1t * 10 + c1u;
          let c2 = c2t * 10 + c2u;
          if (c2 === c1) c2 += 1;

          const cells = [
            [r1 - c1, r1 - c2],
            [r2 - c1, r2 - c2]
          ];
          const br = R.int(0, 1), bc = R.int(0, 1);
          ans = cells[br][bc];
          const rVal = br === 0 ? r1 : r2;
          const cVal = bc === 0 ? c1 : c2;
          cells[br][bc] = '□';

          figure = {
            tool: 'drawTableWS',
            input: {
              rows: [
                ['−', String(c1), String(c2)],
                [String(r1), String(cells[0][0]), String(cells[0][1])],
                [String(r2), String(cells[1][0]), String(cells[1][1])]
              ],
              header: 'both',
              cellWidth: 58
            }
          };
          sol = `$${rVal}-${cVal}=${ans}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`;
        }
      } else {
        const a1 = R.int(1, 5) * 10 + R.int(1, 5);
        const b1 = R.int(1, 9 - Math.floor(a1 / 10)) * 10 + R.int(0, 9 - (a1 % 10));
        let a2 = R.int(1, 5) * 10 + R.int(1, 5);
        if (a2 === a1) a2 += 10;
        const b2 = R.int(1, 9 - Math.floor(a2 / 10)) * 10 + R.int(0, 9 - (a2 % 10));
        const which = R.int(0, 1);
        ans = which === 0 ? a1 + b1 : a2 + b2;
        const rows = [
          [a1, b1, which === 0 ? '□' : a1 + b1],
          [a2, b2, which === 1 ? '□' : a2 + b2]
        ];
        figure = {
          tool: 'drawCalcLayoutE35H',
          input: { mode: 'addTable', rows }
        };
        const ua = which === 0 ? a1 : a2, ub = which === 0 ? b1 : b2;
        sol = `$${ua}+${ub}=${ans}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`;
      }

      return {
        question: '표를 보고 □ 안에 알맞은 수를 쓰세요.',
        figure,
        answer: ans,
        solution: sol
      };
    }
  });

  // f10403: 수 피라미드
  T.push({
    id: 'f10403',
    name: '3층 수 피라미드',
    pages: [],
    level: 3,
    gen(R) {
      let t1, t2, t3, u1, u2, u3;
      while (true) {
        t1 = R.int(1, 3);
        t2 = R.int(1, 3);
        t3 = R.int(1, 9 - t1 - 2 * t2);
        u1 = R.int(0, 3);
        u2 = R.int(1, 3);
        u3 = R.int(0, 9 - u1 - 2 * u2);
        if (t1 + 2 * t2 + t3 <= 9 && u1 + 2 * u2 + u3 <= 9) break;
      }
      const b1 = t1 * 10 + u1;
      const b2 = t2 * 10 + u2;
      const b3 = t3 * 10 + u3;
      const m1 = b1 + b2;
      const m2 = b2 + b3;
      const topVal = m1 + m2;

      const pos = R.pick(['top', 'm1', 'm2', 'b1', 'b2', 'b3']);
      let ans, sol;
      const rTop = pos === 'top' ? '□' : topVal;
      const rM1 = pos === 'm1' ? '□' : m1;
      const rM2 = pos === 'm2' ? '□' : m2;
      const rB1 = pos === 'b1' ? '□' : b1;
      const rB2 = pos === 'b2' ? '□' : b2;
      const rB3 = pos === 'b3' ? '□' : b3;

      if (pos === 'top') {
        ans = topVal;
        sol = `$${m1}+${m2}=${topVal}$이므로 □ 안에 알맞은 수는 $${topVal}$이다.`;
      } else if (pos === 'm1') {
        ans = m1;
        sol = `$${b1}+${b2}=${m1}$이므로 □ 안에 알맞은 수는 $${m1}$이다.`;
      } else if (pos === 'm2') {
        ans = m2;
        sol = `$${b2}+${b3}=${m2}$이므로 □ 안에 알맞은 수는 $${m2}$이다.`;
      } else if (pos === 'b1') {
        ans = b1;
        sol = `$\\text{□}+${b2}=${m1}$이므로 □ 안에 알맞은 수는 $${m1}-${b2}=${b1}$이다.`;
      } else if (pos === 'b2') {
        ans = b2;
        sol = `$${b1}+\\text{□}=${m1}$이므로 □ 안에 알맞은 수는 $${m1}-${b1}=${b2}$이다.`;
      } else {
        ans = b3;
        sol = `$${b2}+\\text{□}=${m2}$이므로 □ 안에 알맞은 수는 $${m2}-${b2}=${b3}$이다.`;
      }

      const useBrick = R.int(0, 1) === 0;
      let figure, qText;
      if (useBrick) {
        figure = {
          tool: 'drawCalcDiagramE63H',
          input: {
            mode: 'pyramid',
            rows: [
              [rTop],
              [rM1, rM2],
              [rB1, rB2, rB3]
            ]
          }
        };
        qText = '아래 두 칸의 수를 더하여 위 칸에 쓰는 규칙입니다. □ 안에 알맞은 수를 쓰세요.';
      } else {
        figure = {
          tool: 'drawSplitMergeE05H',
          input: {
            mode: 'pyramid',
            top: [rB1, rB2, rB3],
            mid: [rM1, rM2],
            bot: rTop
          }
        };
        qText = '위 두 칸의 수를 더하여 화살표가 가리키는 아래 칸에 쓰는 규칙입니다. □ 안에 알맞은 수를 쓰세요.';
      }

      return {
        question: qText,
        figure,
        answer: ans,
        solution: sol
      };
    }
  });

  // f10404: 빈칸 거꾸로
  T.push({
    id: 'f10404',
    name: '계산 기계에서 빈칸 거꾸로 구하기',
    pages: [],
    level: 3,
    gen(R) {
      const isAdd = R.int(0, 1) === 0;
      const blankWhere = R.pick(['start', 'op']);
      const t1 = R.int(1, 5), u1 = R.int(1, 5);
      const t2 = R.int(1, 9 - t1), u2 = R.int(0, 9 - u1);
      const p1 = t1 * 10 + u1;
      const p2 = t2 * 10 + u2;
      const tot = p1 + p2;

      let inpVal, opText, outVal, ans, sol;
      if (isAdd) {
        if (blankWhere === 'start') {
          inpVal = '□';
          opText = `+ ${p2}`;
          outVal = tot;
          ans = p1;
          sol = `$\\text{□}+${p2}=${tot}$이므로 □ 안에 알맞은 수는 $${tot}-${p2}=${p1}$이다.`;
        } else {
          inpVal = p1;
          opText = '+ □';
          outVal = tot;
          ans = p2;
          sol = `$${p1}+\\text{□}=${tot}$이므로 □ 안에 알맞은 수는 $${tot}-${p1}=${p2}$이다.`;
        }
      } else {
        if (blankWhere === 'start') {
          inpVal = '□';
          opText = `− ${p2}`;
          outVal = p1;
          ans = tot;
          sol = `$\\text{□}-${p2}=${p1}$이므로 □ 안에 알맞은 수는 $${p1}+${p2}=${tot}$이다.`;
        } else {
          inpVal = tot;
          opText = '− □';
          outVal = p1;
          ans = p2;
          sol = `$${tot}-\\text{□}=${p1}$이므로 □ 안에 알맞은 수는 $${tot}-${p1}=${p2}$이다.`;
        }
      }

      const toolKind = R.pick(['E62', 'E90', 'E48']);
      let figure;
      if (toolKind === 'E62') {
        figure = {
          tool: 'drawSubDiagramE62H',
          input: { mode: 'machine', start: inpVal, opText, blank: String(outVal) }
        };
      } else if (toolKind === 'E90') {
        figure = {
          tool: 'drawDivDiagramE90H',
          input: { mode: 'machine', inp: inpVal, op: opText, out: String(outVal) }
        };
      } else {
        figure = {
          tool: 'drawMulDiagramE48H',
          input: { mode: 'flowOp', start: String(inpVal), op: opText, end: String(outVal) }
        };
      }

      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure,
        answer: ans,
        solution: sol
      };
    }
  });

  // f10405: 그림 이야기 (수 모형)
  T.push({
    id: 'f10405',
    name: '수 모형과 이야기 문제',
    pages: [],
    level: 2,
    gen(R) {
      const isAdd = R.int(0, 1) === 0;
      const t1 = R.int(1, 5), u1 = R.int(1, 5);
      const t2 = R.int(1, 9 - t1), u2 = R.int(1, 9 - u1);
      const p1 = t1 * 10 + u1;
      const p2 = t2 * 10 + u2;
      const tot = p1 + p2;

      const items = [
        { name: '사과', unit: '개', addV: '더 땄습니다', subV: '먹었습니다' },
        { name: '딸기', unit: '개', addV: '더 땄습니다', subV: '먹었습니다' },
        { name: '구슬', unit: '개', addV: '더 받았습니다', subV: '친구에게 주었습니다' },
        { name: '색종이', unit: '장', addV: '더 샀습니다', subV: '사용했습니다' },
        { name: '붙임딱지', unit: '장', addV: '더 모았습니다', subV: '동생에게 주었습니다' },
        { name: '밤', unit: '개', addV: '더 주웠습니다', subV: '구워 먹었습니다' }
      ];
      const it = R.pick(items);
      let question, ans, sol;

      if (isAdd) {
        ans = tot;
        const jName = it.name + H.josa(it.name, '이가');
        const jNameObj = it.name + H.josa(it.name, '을를');
        const jNameTopic = it.name + H.josa(it.name, '은는');
        question = `수 모형을 보고 모두 몇 ${it.unit}인지 구하세요.\n${jName} $${p1}$${it.unit} 있었는데 $${p2}$${it.unit}${H.josa(it.unit, '을를')} ${it.addV}. ${jNameTopic} 모두 몇 ${it.unit}인가요?`;
        sol = `$${p1}+${p2}=${tot}$이므로 ${it.name}${H.josa(it.name, '은는')} 모두 $${tot}$${it.unit}이다.`;
      } else {
        ans = p1;
        const jName = it.name + H.josa(it.name, '이가');
        const jNameTopic = it.name + H.josa(it.name, '은는');
        question = `수 모형을 보고 남은 수를 구하세요.\n${jName} $${tot}$${it.unit} 있었는데 그중에서 $${p2}$${it.unit}${H.josa(it.unit, '을를')} ${it.subV}. 남은 ${jNameTopic} 몇 ${it.unit}인가요?`;
        sol = `$${tot}-${p2}=${p1}$이므로 남은 ${it.name}${H.josa(it.name, '은는')} $${p1}$${it.unit}이다.`;
      }

      const figure = {
        tool: 'drawBase10Storyf104',
        input: {
          mode: isAdd ? 'add' : 'sub',
          a: isAdd ? p1 : tot,
          b: p2
        }
      };

      return {
        question,
        figure,
        answer: ans,
        solution: sol
      };
    }
  });

  // f10406: 크기 비교
  T.push({
    id: 'f10406',
    name: '두 식의 계산 결과 비교하기',
    pages: [],
    level: 2,
    gen(R) {
      function makeExpr() {
        const isAdd = R.int(0, 1) === 0;
        const t1 = R.int(1, 5), u1 = R.int(1, 5);
        const t2 = R.int(1, 9 - t1), u2 = R.int(0, 9 - u1);
        const a = t1 * 10 + u1, b = t2 * 10 + u2, c = a + b;
        if (isAdd) {
          return { disp: `${a} + ${b}`, tex: `${a}+${b}`, val: c };
        }
        return { disp: `${c} − ${b}`, tex: `${c}-${b}`, val: a };
      }

      const e1 = makeExpr();
      let e2 = makeExpr();
      while (e2.val === e1.val) {
        e2 = makeExpr();
      }

      const askLarger = R.int(0, 1) === 0;
      const ans = askLarger ? Math.max(e1.val, e2.val) : Math.min(e1.val, e2.val);
      const cmpTex = e1.val > e2.val ? `${e1.val}>${e2.val}` : `${e1.val}<${e2.val}`;
      const word = askLarger ? '더 큰' : '더 작은';

      const useLabels = R.int(0, 1) === 0;
      const figure = {
        tool: 'drawTwoExprBoxf104',
        input: {
          left: e1.disp,
          right: e2.disp,
          labels: useLabels ? ['가', '나'] : []
        }
      };

      return {
        question: `두 식을 계산하여 계산 결과가 ${word} 식의 값을 쓰세요.`,
        figure,
        answer: ans,
        solution: `$${e1.tex}=${e1.val}$, $${e2.tex}=${e2.val}$이고 $${cmpTex}$이므로 계산 결과가 ${word} 식의 값은 $${ans}$이다.`
      };
    }
  });

  // f10407: 틀린 것 찾기
  T.push({
    id: 'f10407',
    name: '틀리게 계산한 식 찾기',
    pages: [],
    level: 2,
    gen(R) {
      const wrongType = R.pick(['addOnesToTens', 'subOnesFromTens', 'addTenErr', 'subTenErr']);
      let wDisp, wChoice, wSol;

      if (wrongType === 'addOnesToTens') {
        const t = R.int(2, 5), u = R.int(1, 8);
        const b = R.int(1, 9 - t);
        const a = t * 10 + u;
        const wrongAns = (t + b) * 10 + u;
        const rightAns = a + b;
        wDisp = `${a} + ${b} = ${wrongAns}`;
        wChoice = `$${a}+${b}=${wrongAns}$`;
        wSol = `$${a}+${b}$에서 $${b}$는 일의 자리 수이므로 일의 자리 수끼리 더하면 $${a}+${b}=${rightAns}$이다.`;
      } else if (wrongType === 'subOnesFromTens') {
        const t = R.int(3, 8), u = R.int(2, 9);
        const b = R.int(1, Math.min(t - 1, u));
        const a = t * 10 + u;
        const wrongAns = (t - b) * 10 + u;
        const rightAns = a - b;
        wDisp = `${a} − ${b} = ${wrongAns}`;
        wChoice = `$${a}-${b}=${wrongAns}$`;
        wSol = `$${a}-${b}$에서 $${b}$는 일의 자리 수이므로 일의 자리 수끼리 빼면 $${a}-${b}=${rightAns}$이다.`;
      } else if (wrongType === 'addTenErr') {
        const t = R.int(2, 6), u = R.int(1, 5);
        const bTen = R.int(1, Math.min(9 - t, 9 - u));
        const a = t * 10 + u, b = bTen * 10;
        const wrongAns = t * 10 + (u + bTen);
        const rightAns = a + b;
        wDisp = `${a} + ${b} = ${wrongAns}`;
        wChoice = `$${a}+${b}=${wrongAns}$`;
        wSol = `$${a}+${b}$에서 십의 자리 수끼리 더하면 $${a}+${b}=${rightAns}$이다.`;
      } else {
        const t = R.int(4, 9), u = R.int(2, 8);
        const bTen = R.int(1, Math.min(t - 1, u));
        const a = t * 10 + u, b = bTen * 10;
        const wrongAns = t * 10 + (u - bTen);
        const rightAns = a - b;
        wDisp = `${a} − ${b} = ${wrongAns}`;
        wChoice = `$${a}-${b}=${wrongAns}$`;
        wSol = `$${a}-${b}$에서 십의 자리 수끼리 빼면 $${a}-${b}=${rightAns}$이다.`;
      }

      const rightDisps = [];
      const rightChoices = [];
      const used = new Set([wChoice]);

      while (rightChoices.length < 4) {
        const isAdd = R.int(0, 1) === 0;
        const t1 = R.int(1, 5), u1 = R.int(1, 5);
        const t2 = R.int(1, 9 - t1), u2 = R.int(0, 9 - u1);
        const p1 = t1 * 10 + u1, p2 = t2 * 10 + u2, tot = p1 + p2;
        let d, c;
        if (isAdd) {
          d = `${p1} + ${p2} = ${tot}`;
          c = `$${p1}+${p2}=${tot}$`;
        } else {
          d = `${tot} − ${p2} = ${p1}`;
          c = `$${tot}-${p2}=${p1}$`;
        }
        if (!used.has(c)) {
          used.add(c);
          rightDisps.push(d);
          rightChoices.push(c);
        }
      }

      const idx = R.int(0, 4);
      const allDisps = rightDisps.slice();
      const allChoices = rightChoices.slice();
      allDisps.splice(idx, 0, wDisp);
      allChoices.splice(idx, 0, wChoice);

      return {
        question: '계산이 틀린 것을 고르세요.',
        figure: {
          tool: 'drawCalcCards5f104',
          input: { cards: allDisps }
        },
        choices: allChoices,
        answer: idx + 1,
        solution: wSol
      };
    }
  });

  // f10408: 수 카드 4장 중 가장 큰 수와 가장 작은 수의 합 또는 차
  T.push({
    id: 'f10408',
    name: '수 카드에서 가장 큰 수와 가장 작은 수의 합과 차',
    pages: [],
    level: 3,
    gen(R) {
      const isSum = R.int(0, 1) === 0;
      let minN, maxN, mid1, mid2;

      if (isSum) {
        const tMin = R.int(1, 3), uMin = R.int(1, 4);
        const tMax = R.int(tMin + 2, 9 - tMin);
        const uMax = R.int(uMin, 9 - uMin);
        minN = tMin * 10 + uMin;
        maxN = tMax * 10 + uMax;
      } else {
        const tMin = R.int(1, 4), uMin = R.int(0, 4);
        const tMax = R.int(tMin + 2, 9);
        const uMax = R.int(Math.max(1, uMin + 1), 9);
        minN = tMin * 10 + uMin;
        maxN = tMax * 10 + uMax;
      }

      const pool = [];
      for (let n = minN + 1; n < maxN; n++) {
        pool.push(n);
      }
      const mids = R.sample(pool, 2);
      mid1 = mids[0];
      mid2 = mids[1];

      const cards = R.shuffle([minN, maxN, mid1, mid2]);
      const ans = isSum ? maxN + minN : maxN - minN;

      const colorSets = [
        ['초록', '보라', '노랑', '분홍'],
        ['파랑', '노랑', '초록', '주황'],
        ['분홍', '파랑', '보라', '초록']
      ];
      const colors = R.pick(colorSets);
      const toolName = R.pick(['drawNumberCardsE10H', 'drawMathDiagramE05H']);

      const figure = {
        tool: toolName,
        input: { mode: 'cards', numbers: cards, colors }
      };

      const word = isSum ? '합' : '차';
      const opTex = isSum ? '+' : '-';

      return {
        question: `수 카드 $4$장 중에서 가장 큰 수와 가장 작은 수의 ${word}${H.josa(word, '을를')} 구하세요.`,
        figure,
        answer: ans,
        solution: `가장 큰 수는 $${maxN}$이고 가장 작은 수는 $${minN}$이므로 두 수의 ${word}${H.josa(word, '은는')} $${maxN}${opTex}${minN}=${ans}$이다.`
      };
    }
  });

  return {
    unit: 'f104',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('f104',e)}}
