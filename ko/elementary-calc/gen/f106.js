// ---- f106
if(!CALLS['f106']){CALLS['f106']=1;try{
function _escF106(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function _txtF106(text, x, y, size = 18, color = '#1B3A5B', weight = '700') {
  return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="sans-serif" font-size="${size}" font-weight="${weight}" fill="${color}">${_escF106(text)}</text>`;
}

function _boxF106(x, y, w, h, fill = '#D9F0E9', stroke = '#176E5C', rx = 6, sw = 2) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
}

/** drawNumberLineTenf106(input) : 0~10 수직선 위에서 10이 되는 더하기 또는 10에서 빼기 화살표 호를 그린다.
 *  input: { mode:'add'|'sub', a:3, blankPos:'jump'|'end', blank:'□' }
 *  예시: { mode:'sub', a:4, blankPos:'end', blank:'□' } */
function drawNumberLineTenf106(input) {
  const mode = input.mode || 'add';
  const a = input.a;
  const b = 10 - a;
  const blankPos = input.blankPos || 'jump';
  const blank = input.blank || '□';
  const W = 336, H = 120;
  const x0 = 23, x10 = 313, step = (x10 - x0) / 10, yLine = 82;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  s += `<line x1="${x0 - 8}" y1="${yLine}" x2="${x10 + 8}" y2="${yLine}" stroke="#1B3A5B" stroke-width="2"/>`;
  for (let i = 0; i <= 10; i++) {
    const x = x0 + i * step;
    s += `<line x1="${x}" y1="${yLine - 6}" x2="${x}" y2="${yLine + 6}" stroke="#1B3A5B" stroke-width="1.8"/>`;
    if (mode === 'sub' && blankPos === 'end' && i === b) {
      s += _boxF106(x - 13, yLine + 10, 26, 26, '#FFFFFF', '#E2553A', 4, 2) + _txtF106(blank, x, yLine + 23, 15, '#E2553A');
    } else {
      s += _txtF106(i, x, yLine + 22, 15, '#1B3A5B');
    }
  }

  if (mode === 'add') {
    const xa = x0 + a * step;
    const mid1 = (x0 + xa) / 2, mid2 = (xa + x10) / 2;
    s += `<path d="M${x0},${yLine - 6} Q${mid1},${yLine - 42} ${xa - 2},${yLine - 7}" fill="none" stroke="#176E5C" stroke-width="2" stroke-dasharray="4,3"/>`;
    s += `<polygon points="${xa},${yLine - 5} ${xa - 7},${yLine - 10} ${xa - 2},${yLine - 14}" fill="#176E5C"/>`;
    s += `<path d="M${xa},${yLine - 6} Q${mid2},${yLine - 44} ${x10 - 2},${yLine - 7}" fill="none" stroke="#ED764B" stroke-width="2.2"/>`;
    s += `<polygon points="${x10},${yLine - 5} ${x10 - 7},${yLine - 10} ${x10 - 2},${yLine - 14}" fill="#ED764B"/>`;

    if (blankPos === 'first') {
      s += _boxF106(mid1 - 15, yLine - 58, 30, 28, '#FFFFFF', '#E2553A', 5, 2) + _txtF106(blank, mid1, yLine - 44, 16, '#E2553A');
      s += _boxF106(mid2 - 18, yLine - 56, 36, 24, '#D9F0E9', '#176E5C', 5, 1.5) + _txtF106('+' + b, mid2, yLine - 44, 15, '#1B3A5B');
    } else {
      s += _boxF106(mid1 - 15, yLine - 56, 30, 24, '#D9F0E9', '#176E5C', 5, 1.5) + _txtF106(a, mid1, yLine - 44, 15, '#1B3A5B');
      s += _boxF106(mid2 - 15, yLine - 58, 30, 28, '#FFFFFF', '#E2553A', 5, 2) + _txtF106(blank, mid2, yLine - 44, 16, '#E2553A');
    }
  } else {
    const xb = x0 + b * step;
    const mid = (xb + x10) / 2;
    s += `<path d="M${x10},${yLine - 6} Q${mid},${yLine - 48} ${xb + 2},${yLine - 7}" fill="none" stroke="#ED764B" stroke-width="2.2"/>`;
    s += `<polygon points="${xb},${yLine - 5} ${xb + 7},${yLine - 10} ${xb + 2},${yLine - 14}" fill="#ED764B"/>`;
    if (blankPos === 'jump') {
      s += _boxF106(mid - 16, yLine - 60, 32, 28, '#FFFFFF', '#E2553A', 5, 2) + _txtF106(blank, mid, yLine - 46, 16, '#E2553A');
    } else {
      s += _boxF106(mid - 20, yLine - 58, 40, 26, '#D9F0E9', '#176E5C', 5, 1.6) + _txtF106('−' + a, mid, yLine - 45, 16, '#1B3A5B');
    }
  }

  s += `</svg>`;
  return s;
}

/** drawThreeGroupsOrTenSubf106(input) : 세 묶음 물건 장면 또는 10개 중 몇 개를 뺀 장면을 그린다.
 *  input: { mode:'threeBoxes'|'tenTakeAway', kind:'사과'|'딸기'|'별'|'구슬'|'꽃'|'사탕', counts:[3,2,4], take:4 }
 *  예시: { mode:'threeBoxes', kind:'사과', counts:[3, 4, 2] } */
function drawThreeGroupsOrTenSubf106(input) {
  const mode = input.mode || 'threeBoxes';
  const kind = input.kind || '사과';

  function drawIcon(k, cx, cy, r = 11, crossed = false) {
    let g = '';
    if (k === '사과') {
      g += `<circle cx="${cx}" cy="${cy + 1}" r="${r}" fill="#E2553A" stroke="#1B3A5B" stroke-width="1.4"/>`;
      g += `<path d="M${cx},${cy - r + 2} Q${cx + 3},${cy - r - 5} ${cx + 6},${cy - r - 2}" fill="none" stroke="#176E5C" stroke-width="2"/>`;
    } else if (k === '귤') {
      g += `<ellipse cx="${cx}" cy="${cy + 1}" rx="${r + 1}" ry="${r - 1}" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.4"/>`;
      g += `<circle cx="${cx}" cy="${cy - r + 3}" r="2.2" fill="#176E5C"/>`;
    } else if (k === '구슬') {
      g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.6"/>`;
      g += `<circle cx="${cx - 3}" cy="${cy - 3}" r="${r * 0.3}" fill="#FFFFFF"/>`;
    } else if (k === '사탕') {
      g += `<polygon points="${cx - r - 5},${cy - 5} ${cx - r + 2},${cy} ${cx - r - 5},${cy + 5}" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.2"/>`;
      g += `<polygon points="${cx + r + 5},${cy - 5} ${cx + r - 2},${cy} ${cx + r + 5},${cy + 5}" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.2"/>`;
      g += `<circle cx="${cx}" cy="${cy}" r="${r - 1}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
    } else if (k === '별') {
      const pts = [];
      for (let i = 0; i < 10; i++) {
        const ang = -Math.PI / 2 + (i * Math.PI) / 5;
        const rad = i % 2 === 0 ? r + 1 : r * 0.48;
        pts.push(`${(cx + rad * Math.cos(ang)).toFixed(1)},${(cy + rad * Math.sin(ang)).toFixed(1)}`);
      }
      g += `<polygon points="${pts.join(' ')}" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.3"/>`;
    } else {
      for (let i = 0; i < 5; i++) {
        const a = (i * 2 * Math.PI) / 5;
        g += `<circle cx="${(cx + 6 * Math.cos(a)).toFixed(1)}" cy="${(cy + 6 * Math.sin(a)).toFixed(1)}" r="5" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.1"/>`;
      }
      g += `<circle cx="${cx}" cy="${cy}" r="4.5" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.2"/>`;
    }
    if (crossed) {
      g += `<line x1="${cx - r - 2}" y1="${cy - r - 2}" x2="${cx + r + 2}" y2="${cy + r + 2}" stroke="#E2553A" stroke-width="2.4"/>`;
      g += `<line x1="${cx + r + 2}" y1="${cy - r - 2}" x2="${cx - r - 2}" y2="${cy + r + 2}" stroke="#E2553A" stroke-width="2.4"/>`;
    }
    return g;
  }

  if (mode === 'threeBoxes') {
    const W = 336, H = 128;
    const counts = input.counts || [2, 3, 2];
    let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    const bw = 96, bh = 96, gap = 12, x0 = 12, y0 = 16;
    for (let b = 0; b < 3; b++) {
      const bx = x0 + b * (bw + gap);
      s += _boxF106(bx, y0, bw, bh, '#D9F0E9', '#176E5C', 10, 2);
      const cnt = counts[b];
      for (let i = 0; i < cnt; i++) {
        const cols = cnt <= 4 ? 2 : 3;
        const r = Math.floor(i / cols), c = i % cols;
        const rows = Math.ceil(cnt / cols);
        const rowCnt = r === rows - 1 ? cnt - r * cols : cols;
        const dx = cols === 2 ? 36 : 28;
        const cx = bx + bw / 2 + (c - (rowCnt - 1) / 2) * dx;
        const cy = y0 + bh / 2 + (r - (rows - 1) / 2) * 32;
        s += drawIcon(kind, cx, cy, 10, false);
      }
    }
    s += `</svg>`;
    return s;
  }

  const W = 320, H = 126;
  const take = input.take || 3;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  const x0 = 25, y0 = 18, cw = 54, ch = 45;
  s += _boxF106(x0, y0, cw * 5, ch * 2, '#FFFFFF', '#176E5C', 6, 2.2);
  for (let c = 1; c < 5; c++) {
    s += `<line x1="${x0 + c * cw}" y1="${y0}" x2="${x0 + c * cw}" y2="${y0 + ch * 2}" stroke="#176E5C" stroke-width="1.5"/>`;
  }
  s += `<line x1="${x0}" y1="${y0 + ch}" x2="${x0 + cw * 5}" y2="${y0 + ch}" stroke="#176E5C" stroke-width="1.5"/>`;
  for (let i = 0; i < 10; i++) {
    const r = Math.floor(i / 5), c = i % 5;
    const cx = x0 + c * cw + cw / 2, cy = y0 + r * ch + ch / 2;
    const isTaken = i >= 10 - take;
    s += drawIcon(kind, cx, cy, 11, isTaken);
  }
  s += `</svg>`;
  return s;
}

/** drawTwoExprBoxf106(input) : 세 수의 식 두 개를 위아래 또는 좌우 상자로 보여 준다.
 *  input: { left:'3 + 4 + 2', right:'9 − 2 − 3', layout:'horiz'|'vert' }
 *  예시: { left:'6 + 4 + 3', right:'8 + 2 + 5', layout:'horiz' } */
function drawTwoExprBoxf106(input) {
  const layout = input.layout || 'horiz';
  if (layout === 'vert') {
    const W = 280, H = 122;
    let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    s += _boxF106(30, 12, 220, 42, '#D9F0E9', '#176E5C', 8, 2);
    s += _txtF106(input.left, 140, 33, 20, '#1B3A5B');
    s += _boxF106(30, 68, 220, 42, '#AEDDCF', '#176E5C', 8, 2);
    s += _txtF106(input.right, 140, 89, 20, '#1B3A5B');
    s += `</svg>`;
    return s;
  }
  const W = 336, H = 84;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += _boxF106(12, 16, 148, 52, '#D9F0E9', '#176E5C', 8, 2);
  s += _txtF106(input.left, 86, 42, 19, '#1B3A5B');
  s += _boxF106(176, 16, 148, 52, '#AEDDCF', '#176E5C', 8, 2);
  s += _txtF106(input.right, 250, 42, 19, '#1B3A5B');
  s += `</svg>`;
  return s;
}

/** drawFiveEqCardsf106(input) : 5개의 계산식 카드를 상자 그림으로 보여 준다.
 *  input: { cards:['2 + 3 + 4 = 9', ...], style:'grid'|'list' }
 *  예시: { cards:['7 + 3 = 10', '4 + 6 = 10', '10 − 2 = 8', '10 − 5 = 4', '1 + 9 = 10'] } */
function drawFiveEqCardsf106(input) {
  const cards = input.cards || [];
  const style = input.style || 'grid';
  if (style === 'list') {
    const W = 280, H = 224;
    let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    for (let i = 0; i < cards.length; i++) {
      const y = 10 + i * 42;
      const fill = i % 2 === 0 ? '#D9F0E9' : '#FFFFFF';
      s += _boxF106(24, y, 232, 34, fill, '#176E5C', 6, 1.8);
      s += _txtF106(cards[i], 140, y + 17, 17, '#1B3A5B');
    }
    s += `</svg>`;
    return s;
  }
  const W = 336, H = 166;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  const pos = [
    [12, 12], [174, 12],
    [12, 64], [174, 64],
    [93, 116]
  ];
  for (let i = 0; i < Math.min(5, cards.length); i++) {
    const [x, y] = pos[i];
    const fill = i % 2 === 0 ? '#D9F0E9' : '#AEDDCF';
    s += _boxF106(x, y, 150, 40, fill, '#176E5C', 8, 2);
    s += _txtF106(cards[i], x + 75, y + 20, 17, '#1B3A5B');
  }
  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawNumberLineTenf106,
  drawThreeGroupsOrTenSubf106,
  drawTwoExprBoxf106,
  drawFiveEqCardsf106
};

REGISTER((function (H) {
  const T = [];

  // f10601: 계산 기계 두 번 (level 2)
  T.push({
    id: 'f10601',
    name: '수가 기계 두 개를 차례로 지나가는 세 수의 계산',
    pages: [],
    level: 2,
    gen(R) {
      const toolType = 'doubleArc';
      const calcMode = R.pick(['addAdd9', 'subSub', 'addSub', 'subAdd', 'makeTenAdd']);
      let a, b, c, op1, op2, mid, ans, eqTex, solText;

      if (calcMode === 'addAdd9') {
        a = R.int(1, 5);
        b = R.int(1, 7 - a);
        mid = a + b;
        c = R.int(1, 9 - mid);
        ans = mid + c;
        op1 = `+ ${b}`;
        op2 = `+ ${c}`;
        eqTex = `${a}+${b}+${c}`;
        solText = `$${a}+${b}=${mid}$이고, $${mid}+${c}=${ans}$이다.`;
      } else if (calcMode === 'subSub') {
        a = R.int(5, 9);
        b = R.int(1, a - 3);
        mid = a - b;
        c = R.int(1, mid - 1);
        ans = mid - c;
        op1 = `− ${b}`;
        op2 = `− ${c}`;
        eqTex = `${a}-${b}-${c}`;
        solText = `$${a}-${b}=${mid}$이고, $${mid}-${c}=${ans}$이다.`;
      } else if (calcMode === 'addSub') {
        a = R.int(2, 6);
        b = R.int(1, 9 - a);
        mid = a + b;
        c = R.int(1, mid - 1);
        ans = mid - c;
        op1 = `+ ${b}`;
        op2 = `− ${c}`;
        eqTex = `${a}+${b}-${c}`;
        solText = `$${a}+${b}=${mid}$이고, $${mid}-${c}=${ans}$이다.`;
      } else if (calcMode === 'subAdd') {
        a = R.int(4, 9);
        b = R.int(1, a - 1);
        mid = a - b;
        c = R.int(1, 9 - mid);
        ans = mid + c;
        op1 = `− ${b}`;
        op2 = `+ ${c}`;
        eqTex = `${a}-${b}+${c}`;
        solText = `$${a}-${b}=${mid}$이고, $${mid}+${c}=${ans}$이다.`;
      } else {
        a = R.int(1, 9);
        b = 10 - a;
        mid = 10;
        c = R.int(1, 9);
        ans = 10 + c;
        op1 = `+ ${b}`;
        op2 = `+ ${c}`;
        eqTex = `${a}+${b}+${c}`;
        solText = `$${a}+${b}=10$이고, $10+${c}=${ans}$이다.`;
      }

      let figure, question;
      if (toolType === 'doubleArc') {
        figure = {
          tool: 'drawDivDiagramE90H',
          input: { mode: 'doubleArc', start: a, op1, op2, out: '□' }
        };
        question = R.pick([
          '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
          '수를 차례로 계산하여 □ 안에 알맞은 수를 쓰세요.'
        ]);
      } else if (toolType === 'flowE36') {
        figure = {
          tool: 'drawSubDiagramE36H',
          input: {
            mode: 'flow',
            start: a,
            steps: [
              { op: op1, val: mid },
              { op: op2, val: '□' }
            ]
          }
        };
        question = '차례로 계산하여 □ 안에 알맞은 수를 쓰세요.';
      } else if (toolType === 'flowE21') {
        figure = {
          tool: 'drawDiagramE21H',
          input: {
            mode: 'flowOp',
            start: a,
            steps: [
              { op: op1, val: mid },
              { op: op2, val: '□' }
            ]
          }
        };
        question = '화살표를 따라 차례로 계산할 때 □ 안에 알맞은 수를 쓰세요.';
      } else {
        const x = R.int(1, 4);
        const y = R.int(1, 5 - x);
        const z = R.int(1, 9 - (x + 2 * y));
        const m1 = x + y, m2 = y + z;
        ans = m1 + m2;
        figure = {
          tool: 'drawSplitMergeE05H',
          input: { mode: 'pyramid', top: [x, y, z], mid: [m1, m2], bot: '□' }
        };
        question = '위에서부터 두 수를 더하여 내려갈 때 □ 안에 알맞은 수를 쓰세요.';
        solText = `$${x}+${y}=${m1}$, $${y}+${z}=${m2}$이므로 □ 안에 알맞은 수는 $${m1}+${m2}=${ans}$이다.`;
      }

      return { question, figure, answer: ans, solution: solText };
    }
  });

  // f10602: 수직선 (level 1)
  T.push({
    id: 'f10602',
    name: '0~10 수직선에서 10이 되는 더하기와 10에서 빼기',
    pages: [],
    level: 1,
    gen(R) {
      const mode = R.pick(['addSecond', 'addFirst', 'subEnd', 'subJump']);
      const a = R.int(1, 9);
      const b = 10 - a;
      let figure, question, answer, solution;

      if (mode === 'addSecond') {
        figure = {
          tool: 'drawNumberLineTenf106',
          input: { mode: 'add', a, blankPos: 'second', blank: '□' }
        };
        question = `수직선을 보고 $10$이 되려면 얼마를 더해야 하는지 □ 안에 알맞은 수를 쓰세요.\n$${a}+\\text{□}=10$`;
        answer = b;
        solution = `$${a}$에서 $${b}$만큼 더 뛰면 $10$이 되므로 $${a}+${b}=10$이다. 따라서 □ 안에 알맞은 수는 $${b}$이다.`;
      } else if (mode === 'addFirst') {
        figure = {
          tool: 'drawNumberLineTenf106',
          input: { mode: 'add', a, blankPos: 'first', blank: '□' }
        };
        question = `수직선을 보고 □ 안에 알맞은 수를 쓰세요.\n$\\text{□}+${b}=10$`;
        answer = a;
        solution = `$0$에서 $${a}$만큼 뛰고 다시 $${b}$만큼 더 뛰면 $10$이 되므로 $${a}+${b}=10$이다. 따라서 □ 안에 알맞은 수는 $${a}$이다.`;
      } else if (mode === 'subEnd') {
        figure = {
          tool: 'drawNumberLineTenf106',
          input: { mode: 'sub', a, blankPos: 'end', blank: '□' }
        };
        question = `수직선을 보고 $10$에서 $${a}$만큼 거꾸로 뛰어 세어 □ 안에 알맞은 수를 쓰세요.\n$10-${a}=\\text{□}$`;
        answer = b;
        solution = `$10$에서 $${a}$만큼 왼쪽으로 가면 $${b}$이므로 $10-${a}=${b}$이다.`;
      } else {
        figure = {
          tool: 'drawNumberLineTenf106',
          input: { mode: 'sub', a, blankPos: 'jump', blank: '□' }
        };
        question = `수직선을 보고 $10$에서 얼마를 빼면 $${b}$${H.josa(b, '이가')} 되는지 □ 안에 알맞은 수를 쓰세요.\n$10-\\text{□}=${b}$`;
        answer = a;
        solution = `$10$에서 $${b}$까지 왼쪽으로 $${a}$칸 갔으므로 $10-${a}=${b}$이다. 따라서 □ 안에 알맞은 수는 $${a}$이다.`;
      }

      return { question, figure, answer, solution };
    }
  });

  // f10603: 그림 이야기 (level 2)
  T.push({
    id: 'f10603',
    name: '세 묶음 이야기와 10에서 빼기 장면 이야기',
    pages: [],
    level: 2,
    gen(R) {
      const sceneType = R.pick(['tableHands', 'threeBoxes9', 'threeBoxesMake10', 'tenTakeAway']);
      let figure, question, answer, solution;

      if (sceneType === 'tableHands') {
        const plate = R.int(2, 5);
        const left = R.int(1, 3);
        const right = R.int(1, Math.min(3, 9 - plate - left));
        const rem = plate;
        const total = plate + left + right;
        const subStory = R.pick([true, false]);

        figure = {
          tool: 'drawSceneE02H',
          input: { mode: 'tableHands', plate, left, right, expr: '' }
        };

        if (!subStory) {
          question = `그림을 보고 물음에 답하세요.\n만두가 접시에 $${plate}$개, 왼손에 $${left}$개, 오른손에 $${right}$개 있습니다. 만두는 모두 몇 개인지 구하세요.`;
          answer = total;
          solution = `만두는 모두 $${plate}+${left}+${right}=${total}$(개)이다.`;
        } else {
          question = `그림을 보고 물음에 답하세요.\n만두가 처음에 $${total}$개 있었습니다. 두 사람이 각각 $${left}$개와 $${right}$개를 가져갔다면 접시에 남은 만두는 몇 개인지 구하세요.`;
          answer = rem;
          solution = `$${total}-${left}-${right}=${rem}$이므로 접시에 남은 만두는 $${rem}$개이다.`;
        }
      } else if (sceneType === 'threeBoxes9') {
        const kind = R.pick(['사과', '귤', '구슬', '사탕', '별', '꽃']);
        const unit = kind === '꽃' ? '송이' : '개';
        const a = R.int(1, 4);
        const b = R.int(1, 6 - a);
        const c = R.int(1, 9 - a - b);
        const total = a + b + c;

        figure = {
          tool: 'drawThreeGroupsOrTenSubf106',
          input: { mode: 'threeBoxes', kind, counts: [a, b, c] }
        };
        question = `그림을 보고 물음에 답하세요.\n세 상자에 ${kind}${H.josa(kind, '이가')} 각각 $${a}$${unit}, $${b}$${unit}, $${c}$${unit} 들어 있습니다. ${kind}${H.josa(kind, '은는')} 모두 몇 ${unit}인지 구하세요.`;
        answer = total;
        solution = `$${a}+${b}=${a + b}$이고, $${a + b}+${c}=${total}$이므로 모두 $${total}$${unit}이다.`;
      } else if (sceneType === 'threeBoxesMake10') {
        const kind = R.pick(['사과', '귤', '구슬', '사탕', '별', '꽃']);
        const unit = kind === '꽃' ? '송이' : '개';
        const p1 = R.int(2, 6);
        const p2 = 10 - p1;
        const p3 = R.int(1, 6);
        const counts = R.shuffle([p1, p2, p3]);
        const total = 10 + p3;

        figure = {
          tool: 'drawThreeGroupsOrTenSubf106',
          input: { mode: 'threeBoxes', kind, counts }
        };
        question = `그림을 보고 물음에 답하세요.\n세 상자에 ${kind}${H.josa(kind, '이가')} 각각 $${counts[0]}$${unit}, $${counts[1]}$${unit}, $${counts[2]}$${unit} 있습니다. ${kind}${H.josa(kind, '은는')} 모두 몇 ${unit}인지 구하세요.`;
        answer = total;
        solution = `$${p1}+${p2}=10$이고, $10+${p3}=${total}$이므로 모두 $${total}$${unit}이다.`;
      } else {
        const kind = R.pick(['사과', '귤', '구슬', '사탕', '별']);
        const take = R.int(1, 9);
        const rem = 10 - take;
        const action = (kind === '구슬' || kind === '별') ? '친구에게 주었습니다' : '먹었습니다';

        figure = {
          tool: 'drawThreeGroupsOrTenSubf106',
          input: { mode: 'tenTakeAway', kind, take }
        };
        question = `그림을 보고 물음에 답하세요.\n상자에 ${kind}${H.josa(kind, '이가')} $10$개 있었습니다. 그중에서 $${take}$개를 ${action}. 남은 ${kind}${H.josa(kind, '은는')} 몇 개인지 구하세요.`;
        answer = rem;
        solution = `$10$개에서 $${take}$개를 빼면 $10-${take}=${rem}$이므로 남은 ${kind}${H.josa(kind, '은는')} $${rem}$개이다.`;
      }

      return { question, figure, answer, solution };
    }
  });

  // f10604: 크기 비교 (level 3)
  T.push({
    id: 'f10604',
    name: '세 수의 식 두 개 중 계산 결과가 더 큰 값 구하기',
    pages: [],
    level: 3,
    gen(R) {
      function makeThreeExpr(rangeMode) {
        if (rangeMode === 'over10') {
          const a = R.int(2, 8);
          const b = 10 - a;
          const c = R.int(1, 9);
          const order = R.pick([0, 1, 2]);
          let nums;
          if (order === 0) nums = [a, b, c];
          else if (order === 1) nums = [a, c, b];
          else nums = [c, a, b];
          return {
            str: `${nums[0]} + ${nums[1]} + ${nums[2]}`,
            tex: `${nums[0]}+${nums[1]}+${nums[2]}`,
            val: 10 + c
          };
        }
        const kind = R.pick(['addAdd', 'subSub', 'addSub', 'subAdd']);
        if (kind === 'addAdd') {
          const a = R.int(1, 5);
          const b = R.int(1, 7 - a);
          const c = R.int(1, 9 - a - b);
          return { str: `${a} + ${b} + ${c}`, tex: `${a}+${b}+${c}`, val: a + b + c };
        }
        if (kind === 'subSub') {
          const a = R.int(5, 9);
          const b = R.int(1, a - 3);
          const c = R.int(1, a - b - 1);
          return { str: `${a} − ${b} − ${c}`, tex: `${a}-${b}-${c}`, val: a - b - c };
        }
        if (kind === 'addSub') {
          const a = R.int(2, 6);
          const b = R.int(1, 9 - a);
          const c = R.int(1, a + b - 1);
          return { str: `${a} + ${b} − ${c}`, tex: `${a}+${b}-${c}`, val: a + b - c };
        }
        const a = R.int(4, 9);
        const b = R.int(1, a - 1);
        const c = R.int(1, 9 - (a - b));
        return { str: `${a} − ${b} + ${c}`, tex: `${a}-${b}+${c}`, val: a - b + c };
      }

      const rangeMode = R.pick(['under10', 'over10']);
      let e1 = makeThreeExpr(rangeMode);
      let e2 = makeThreeExpr(rangeMode);
      let guard = 0;
      while (e1.val === e2.val && guard < 30) {
        e2 = makeThreeExpr(rangeMode);
        guard++;
      }
      if (e1.val === e2.val) {
        e1 = { str: '3 + 2 + 4', tex: '3+2+4', val: 9 };
        e2 = { str: '8 − 3 + 2', tex: '8-3+2', val: 7 };
      }

      const layout = R.pick(['horiz', 'vert']);
      const figure = {
        tool: 'drawTwoExprBoxf106',
        input: { left: e1.str, right: e2.str, layout }
      };

      const ans = Math.max(e1.val, e2.val);
      const question = R.pick([
        '두 식을 각각 계산하여 계산 결과가 더 큰 식의 값을 쓰세요.',
        '그림의 두 식 중에서 계산 결과가 더 큰 것의 값을 구하세요.'
      ]);
      const solution = `$${e1.tex}=${e1.val}$, $${e2.tex}=${e2.val}$이므로 더 큰 값은 $${ans}$이다.`;

      return { question, figure, answer: ans, solution };
    }
  });

  // f10605: 틀린 것 찾기 (level 2)
  T.push({
    id: 'f10605',
    name: '세 수의 계산 또는 10의 덧셈·뺄셈 식 5개 중 틀린 것 고르기',
    pages: [],
    level: 2,
    gen(R) {
      function makeItem(isCorrect, idx) {
        const subType = R.pick(['make10', 'sub10', 'three9', 'threeMake10']);
        if (subType === 'make10') {
          const a = R.int(1, 9);
          const b = 10 - a;
          const res = isCorrect ? 10 : R.pick([9, 8, 11]);
          return {
            fig: `${a} + ${b} = ${res}`,
            tex: `$${a}+${b}=${res}$`,
            trueTex: `$${a}+${b}=10$`,
            key: `m10_${a}_${res}`
          };
        }
        if (subType === 'sub10') {
          const a = R.int(1, 9);
          const b = 10 - a;
          let res = b;
          if (!isCorrect) {
            const cand = [b - 1, b + 1, b + 2, b - 2].filter(v => v >= 1 && v <= 9 && v !== b);
            res = R.pick(cand);
          }
          return {
            fig: `10 − ${a} = ${res}`,
            tex: `$10-${a}=${res}$`,
            trueTex: `$10-${a}=${b}$`,
            key: `s10_${a}_${res}`
          };
        }
        if (subType === 'three9') {
          const opKind = idx % 2 === 0 ? 'addSub' : 'subAdd';
          if (opKind === 'addSub') {
            const a = R.int(2, 6);
            const b = R.int(1, 9 - a);
            const c = R.int(1, a + b - 1);
            const trueVal = a + b - c;
            let res = trueVal;
            if (!isCorrect) {
              const cand = [trueVal - 1, trueVal + 1, trueVal + 2, trueVal - 2].filter(v => v >= 1 && v <= 9 && v !== trueVal);
              res = R.pick(cand);
            }
            return {
              fig: `${a} + ${b} − ${c} = ${res}`,
              tex: `$${a}+${b}-${c}=${res}$`,
              trueTex: `$${a}+${b}-${c}=${trueVal}$`,
              key: `t9a_${a}_${b}_${c}_${res}`
            };
          }
          const a = R.int(4, 9);
          const b = R.int(1, a - 1);
          const c = R.int(1, 9 - (a - b));
          const trueVal = a - b + c;
          let res = trueVal;
          if (!isCorrect) {
            const cand = [trueVal - 1, trueVal + 1, trueVal + 2, trueVal - 2].filter(v => v >= 1 && v <= 9 && v !== trueVal);
            res = R.pick(cand);
          }
          return {
            fig: `${a} − ${b} + ${c} = ${res}`,
            tex: `$${a}-${b}+${c}=${res}$`,
            trueTex: `$${a}-${b}+${c}=${trueVal}$`,
            key: `t9b_${a}_${b}_${c}_${res}`
          };
        }
        const a = R.int(2, 8);
        const b = 10 - a;
        const c = R.int(1, 8);
        const trueVal = 10 + c;
        let res = trueVal;
        if (!isCorrect) {
          const cand = [trueVal - 1, trueVal + 1, trueVal - 2].filter(v => v >= 11 && v <= 19 && v !== trueVal);
          res = R.pick(cand);
        }
        return {
          fig: `${a} + ${b} + ${c} = ${res}`,
          tex: `$${a}+${b}+${c}=${res}$`,
          trueTex: `$${a}+${b}+${c}=${trueVal}$`,
          key: `tm10_${a}_${b}_${c}_${res}`
        };
      }

      const used = new Set();
      const wrongItem = makeItem(false, 0);
      used.add(wrongItem.tex);

      const rightItems = [];
      let tries = 0;
      while (rightItems.length < 4 && tries < 60) {
        const it = makeItem(true, rightItems.length + 1);
        if (!used.has(it.tex)) {
          used.add(it.tex);
          rightItems.push(it);
        }
        tries++;
      }

      const allItems = R.shuffle([wrongItem, ...rightItems]);
      const style = R.pick(['grid', 'list']);
      const figure = {
        tool: 'drawFiveEqCardsf106',
        input: { cards: allItems.map(x => x.fig), style }
      };

      const ch = H.choices(
        R,
        wrongItem.tex,
        rightItems.map(x => x.tex)
      );

      const question = R.pick([
        '다음 계산 카드 중에서 계산이 틀린 것을 고르세요.',
        '식 카드 중에서 바르게 계산하지 못한 것을 고르세요.'
      ]);
      const solution = `${wrongItem.tex}${H.josa(wrongItem.tex, '은는')} 틀렸다. 바르게 계산하면 ${wrongItem.trueTex}이다.`;

      return {
        question,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution
      };
    }
  });

  // f10606: 10이 되는 짝 찾기 (level 2)
  T.push({
    id: 'f10606',
    name: '수 카드 중 합이 10이 되는 두 수 고르기',
    pages: [],
    level: 2,
    gen(R) {
      const pairs = [[1, 9], [2, 8], [3, 7], [4, 6]];
      const chosenPair = R.pick(pairs);
      const otherPairs = pairs.filter(p => p[0] !== chosenPair[0]);
      const pickedOthers = R.sample(otherPairs, 2);
      const d1 = R.pick(pickedOthers[0]);
      const d2 = R.pick(pickedOthers[1]);
      const useFive = R.pick([true, false]);
      const rawCards = [chosenPair[0], chosenPair[1], d1, d2];
      if (useFive) rawCards.push(5);

      const cards = R.shuffle(rawCards);
      const allCols = R.shuffle(['초록', '보라', '노랑', '분홍', '파랑', '주황']);
      const toolPick = R.pick(['E10', 'E05']);

      const figure = toolPick === 'E10'
        ? {
            tool: 'drawNumberCardsE10H',
            input: { mode: 'cards', numbers: cards, colors: allCols.slice(0, cards.length) }
          }
        : {
            tool: 'drawMathDiagramE05H',
            input: { mode: 'cards', numbers: cards, colors: allCols.slice(0, cards.length) }
          };

      function fmtPair(x, y) {
        const idxX = cards.indexOf(x);
        const idxY = cards.indexOf(y);
        return idxX < idxY ? `$${x}$, $${y}$` : `$${y}$, $${x}$`;
      }

      const correctStr = fmtPair(chosenPair[0], chosenPair[1]);
      const wrongPairs = [];
      for (let i = 0; i < cards.length; i++) {
        for (let j = i + 1; j < cards.length; j++) {
          if (cards[i] + cards[j] !== 10) {
            wrongPairs.push(`$${cards[i]}$, $${cards[j]}$`);
          }
        }
      }

      const ch = H.choices(R, correctStr, R.shuffle(wrongPairs));
      const question = R.pick([
        '수 카드 중에서 두 수의 합이 $10$이 되는 카드 두 장을 바르게 짝 지은 것을 고르세요.',
        '합이 $10$이 되는 두 수를 수 카드에서 찾아 바르게 짝 지은 것을 고르세요.'
      ]);
      const a = chosenPair[0], b = chosenPair[1];
      const solution = `$${a}+${b}=10$이므로 합이 $10$이 되는 두 수는 ${correctStr}이다.`;

      return {
        question,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution
      };
    }
  });

  // f10607: 수 카드 (level 4)
  T.push({
    id: 'f10607',
    name: '수 카드 4장에서 합이 10이 되는 두 장을 찾고 나머지 계산하기',
    pages: [],
    level: 4,
    gen(R) {
      const pairs = [[1, 9], [2, 8], [3, 7], [4, 6]];
      const askType = R.pick(['remSum', 'maxThree', 'minThree']);
      let p, c, d;

      if (askType === 'remSum') {
        const validCombos = [];
        for (const pr of pairs) {
          const [a, b] = pr;
          for (let x = 1; x <= 8; x++) {
            if (x === a || x === b) continue;
            for (let y = x + 1; y <= 9; y++) {
              if (y === a || y === b) continue;
              if (x + y <= 9 && x + y !== 10 && a + x !== 10 && a + y !== 10 && b + x !== 10 && b + y !== 10) {
                validCombos.push([pr, x, y]);
              }
            }
          }
        }
        const picked = R.pick(validCombos);
        p = picked[0];
        c = picked[1];
        d = picked[2];
      } else {
        p = R.pick(pairs);
        const [a, b] = p;
        const cands = [];
        for (let x = 1; x <= 9; x++) {
          if (x !== a && x !== b) cands.push(x);
        }
        let guard = 0;
        do {
          const picked = R.sample(cands, 2);
          c = picked[0];
          d = picked[1];
          guard++;
        } while (c + d === 10 && guard < 30);
      }

      const cards = R.shuffle([p[0], p[1], c, d]);
      const cols = R.shuffle(['초록', '보라', '노랑', '분홍', '파랑']);
      const figure = {
        tool: 'drawNumberCardsE10H',
        input: { mode: 'cards', numbers: cards, colors: cols.slice(0, 4) }
      };

      let question, answer, solution;
      if (askType === 'remSum') {
        answer = c + d;
        question = '수 카드 $4$장 중에서 합이 $10$이 되는 두 장을 빼고, 남은 두 장에 적힌 수의 합을 구하세요.';
        solution = `합이 $10$이 되는 두 장은 $${p[0]}$${H.josa(p[0], '과와')} $${p[1]}$이다. 남은 두 장은 $${c}$${H.josa(c, '과와')} $${d}$이므로 합은 $${c}+${d}=${answer}$이다.`;
      } else if (askType === 'maxThree') {
        const big = Math.max(c, d);
        answer = 10 + big;
        question = '수 카드 $4$장 중에서 합이 $10$이 되는 두 장과 다른 한 장을 골라 세 수를 더하려고 합니다. 만들 수 있는 가장 큰 합을 구하세요.';
        solution = `합이 $10$이 되는 두 수는 $${p[0]}$${H.josa(p[0], '과와')} $${p[1]}$이고, 남은 수 중 더 큰 수는 $${big}$이므로 가장 큰 합은 $10+${big}=${answer}$이다.`;
      } else {
        const small = Math.min(c, d);
        answer = 10 + small;
        question = '수 카드 $4$장 중에서 합이 $10$이 되는 두 장과 다른 한 장을 골라 세 수를 더하려고 합니다. 만들 수 있는 가장 작은 합을 구하세요.';
        solution = `합이 $10$이 되는 두 수는 $${p[0]}$${H.josa(p[0], '과와')} $${p[1]}$이고, 남은 수 중 더 작은 수는 $${small}$이므로 가장 작은 합은 $10+${small}=${answer}$이다.`;
      }

      return { question, figure, answer, solution };
    }
  });

  // f10608: 가르기·모으기 (level 1)
  T.push({
    id: 'f10608',
    name: '10 가르기·모으기 도식의 빈칸 채우기',
    pages: [],
    level: 1,
    gen(R) {
      const a = R.int(1, 9);
      const b = 10 - a;
      const toolKind = R.pick(['numBondMerge', 'numBondSplit', 'triCircle', 'numSplit', 'circleBond']);
      const blankSide = R.pick(['a', 'b']);
      const ans = blankSide === 'a' ? a : b;
      const known = blankSide === 'a' ? b : a;
      const valA = blankSide === 'a' ? '□' : a;
      const valB = blankSide === 'b' ? '□' : b;

      let figure, question, solution;

      if (toolKind === 'numBondMerge') {
        figure = {
          tool: 'drawSplitMergeE13H',
          input: { mode: 'numBond', dir: 'mergeH', a: valA, b: valB, total: 10 }
        };
        question = '$10$이 되도록 두 수를 모으려고 합니다. □ 안에 알맞은 수를 쓰세요.';
        solution = `$${known}$${H.josa(known, '과와')} $${ans}$${H.josa(ans, '을를')} 모으면 $10$이 되므로 □ 안에 알맞은 수는 $${ans}$이다.`;
      } else if (toolKind === 'numBondSplit') {
        figure = {
          tool: 'drawSplitMergeE13H',
          input: { mode: 'numBond', dir: 'splitV', total: 10, a: valA, b: valB }
        };
        question = '$10$을 두 수로 가르려고 합니다. □ 안에 알맞은 수를 쓰세요.';
        solution = `$10$은 $${known}$${H.josa(known, '과와')} $${ans}$${H.josa(ans, '으로')} 가를 수 있으므로 □ 안에 알맞은 수는 $${ans}$이다.`;
      } else if (toolKind === 'triCircle') {
        figure = {
          tool: 'drawSplitMergeE05H',
          input: { mode: 'triCircle', top: 10, left: valA, right: valB }
        };
        question = '그림을 보고 $10$의 가르기·모으기에서 □ 안에 알맞은 수를 쓰세요.';
        solution = `$10-${known}=${ans}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`;
      } else if (toolKind === 'numSplit') {
        const dir = R.pick(['merge', 'split']);
        figure = {
          tool: 'drawSplitMergeE05H',
          input: { mode: 'numSplit', dir, top: 10, left: valA, right: valB }
        };
        question = dir === 'merge'
          ? '두 수를 모아 $10$을 만들 때 □ 안에 알맞은 수를 쓰세요.'
          : '$10$을 두 수로 가를 때 □ 안에 알맞은 수를 쓰세요.';
        solution = `$${known}+${ans}=10$이므로 □ 안에 알맞은 수는 $${ans}$이다.`;
      } else {
        const eqStr = blankSide === 'a' ? `□ + ${b} = 10` : `${a} + □ = 10`;
        figure = {
          tool: 'drawEquationE07H',
          input: { mode: 'circleBond', top: 10, left: valA, right: valB, eqs: [eqStr] }
        };
        question = '그림을 보고 □ 안에 공통으로 들어갈 알맞은 수를 쓰세요.';
        solution = `$${known}$에 $${ans}$${H.josa(ans, '을를')} 더하면 $10$이 되므로 □ 안에 알맞은 수는 $${ans}$이다.`;
      }

      return { question, figure, answer: ans, solution };
    }
  });

  return {
    unit: 'f106',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('f106',e)}}
