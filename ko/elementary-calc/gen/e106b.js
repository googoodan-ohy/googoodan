// ---- e106b
if(!CALLS['e106b']){CALLS['e106b']=1;try{
/** drawNumberLineSub10e106b(input) : 0~10 수직선 위에서 10에서 빼는 점선 호 화살표와 아래 뺄셈식을 그린다 (1쪽)
 *  input: { sub:3, blank:'□' } */
function drawNumberLineSub10e106b(input) {
  const sub = Number(input.sub);
  const blank = input.blank || '□';
  const W = 320, H = 135;
  const x0 = 25, dx = 27, yLine = 42;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<line x1="' + (x0 - 10) + '" y1="' + yLine + '" x2="' + (x0 + 10 * dx + 10) + '" y2="' + yLine + '" stroke="#1B3A5B" stroke-width="2"/>';
  for (let i = 0; i <= 10; i++) {
    const x = x0 + i * dx;
    s += '<line x1="' + x + '" y1="' + (yLine - 7) + '" x2="' + x + '" y2="' + (yLine + 7) + '" stroke="#1B3A5B" stroke-width="2"/>';
    s += '<text x="' + x + '" y="' + (yLine + 24) + '" text-anchor="middle" font-size="15" font-family="sans-serif" fill="#1B3A5B">' + i + '</text>';
  }
  const xStart = x0, x10 = x0 + 10 * dx;
  s += '<path d="M ' + xStart + ' ' + (yLine - 2) + ' Q ' + ((xStart + x10) / 2) + ' ' + (yLine - 36) + ' ' + (x10 - 2) + ' ' + (yLine - 4) + '" fill="none" stroke="#176E5C" stroke-width="2" stroke-dasharray="3,3"/>';
  s += '<polygon points="' + x10 + ',' + (yLine - 2) + ' ' + (x10 - 8) + ',' + (yLine - 8) + ' ' + (x10 - 5) + ',' + (yLine - 1) + '" fill="#176E5C"/>';

  const res = 10 - sub;
  const xEnd = x0 + res * dx;
  const arcH = Math.min(26, 10 + sub * 1.5);
  s += '<path d="M ' + x10 + ' ' + (yLine + 2) + ' Q ' + ((x10 + xEnd) / 2) + ' ' + (yLine + arcH) + ' ' + (xEnd + 3) + ' ' + (yLine + 4) + '" fill="none" stroke="#ED764B" stroke-width="2" stroke-dasharray="3,3"/>';
  s += '<polygon points="' + xEnd + ',' + (yLine + 2) + ' ' + (xEnd + 8) + ',' + (yLine + 1) + ' ' + (xEnd + 6) + ',' + (yLine + 8) + '" fill="#ED764B"/>';

  const eqY = 112;
  s += '<text x="148" y="' + eqY + '" text-anchor="end" font-size="20" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">10 − ' + sub + ' =</text>';
  s += '<rect x="156" y="' + (eqY - 22) + '" width="32" height="30" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
  s += '<text x="172" y="' + eqY + '" text-anchor="middle" font-size="18" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">' + blank + '</text>';
  s += '</svg>';
  return s;
}

/** drawMakeTenVisualStepse106b(input) : 위·아래 두 줄의 도형 묶음으로 10을 만들어 세 수를 더하는 그림과 오른쪽 단계 식을 그린다 (3쪽)
 *  input: { a:4, b:6, c:2, shape:'circle'|'tri'|'star', pairMode:'front'|'ends'|'back', b1:'㉠', b2:'㉡' } */
function drawMakeTenVisualStepse106b(input) {
  const a = Number(input.a), b = Number(input.b), c = Number(input.c);
  const shape = input.shape || 'circle';
  const pairMode = input.pairMode || 'front';
  const b1 = input.b1 || '㉠', b2 = input.b2 || '㉡';
  const total = a + b + c;
  const W = 336, H = 140;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  const boxX = 8, boxW = 212, boxH = 44;
  const y1 = 14, y2 = 82;
  const step = 13.2;
  const startX = boxX + (boxW - (total - 1) * step) / 2;

  function drawItem(cx, cy) {
    if (shape === 'circle') {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
    } else if (shape === 'tri') {
      return '<polygon points="' + cx + ',' + (cy - 5.5) + ' ' + (cx - 5.5) + ',' + (cy + 5) + ' ' + (cx + 5.5) + ',' + (cy + 5) + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.3"/>';
    } else {
      const pts = [];
      for (let k = 0; k < 10; k++) {
        const r = k % 2 === 0 ? 6 : 2.6;
        const ang = -Math.PI / 2 + (k * Math.PI) / 5;
        pts.push((cx + r * Math.cos(ang)).toFixed(1) + ',' + (cy + r * Math.sin(ang)).toFixed(1));
      }
      return '<polygon points="' + pts.join(' ') + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.2"/>';
    }
  }

  function groupRect(iStart, count, yCenter) {
    const xL = startX + iStart * step - 7.5;
    const xR = startX + (iStart + count - 1) * step + 7.5;
    return '<rect x="' + xL + '" y="' + (yCenter - 13) + '" width="' + (xR - xL) + '" height="26" rx="5" fill="none" stroke="#176E5C" stroke-width="1.5"/>';
  }

  s += '<rect x="' + boxX + '" y="' + y1 + '" width="' + boxW + '" height="' + boxH + '" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
  const cy1 = y1 + boxH / 2;
  if (pairMode === 'front') {
    s += groupRect(0, a, cy1);
    s += groupRect(a, b, cy1);
  } else if (pairMode === 'ends') {
    s += groupRect(0, a, cy1);
    s += groupRect(a + b, c, cy1);
  } else {
    s += groupRect(a, b, cy1);
    s += groupRect(a + b, c, cy1);
  }
  for (let i = 0; i < total; i++) {
    s += drawItem(startX + i * step, cy1);
  }

  const midX = boxX + boxW / 2;
  s += '<line x1="' + midX + '" y1="62" x2="' + midX + '" y2="74" stroke="#ED764B" stroke-width="2.5"/>';
  s += '<polygon points="' + midX + ',79 ' + (midX - 5) + ',72 ' + (midX + 5) + ',72" fill="#ED764B"/>';

  s += '<rect x="' + boxX + '" y="' + y2 + '" width="' + boxW + '" height="' + boxH + '" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
  const cy2 = y2 + boxH / 2;
  if (pairMode === 'back') {
    s += groupRect(total - 10, 10, cy2);
  } else {
    s += groupRect(0, 10, cy2);
  }
  for (let i = 0; i < total; i++) {
    s += drawItem(startX + i * step, cy2);
  }

  const rx = 230;
  const xA = rx + 12, xP1 = rx + 26, xB = rx + 40, xP2 = rx + 54, xC = rx + 68;
  const yEq1 = 36;
  s += '<text x="' + xA + '" y="' + yEq1 + '" text-anchor="middle" font-size="17" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">' + a + '</text>';
  s += '<text x="' + xP1 + '" y="' + yEq1 + '" text-anchor="middle" font-size="17" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">+</text>';
  s += '<text x="' + xB + '" y="' + yEq1 + '" text-anchor="middle" font-size="17" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">' + b + '</text>';
  s += '<text x="' + xP2 + '" y="' + yEq1 + '" text-anchor="middle" font-size="17" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">+</text>';
  s += '<text x="' + xC + '" y="' + yEq1 + '" text-anchor="middle" font-size="17" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">' + c + '</text>';

  const yVTop = 42, yVBot = 64;
  const yEq2 = 88;
  if (pairMode === 'front') {
    const xm = (xA + xB) / 2;
    s += '<polyline points="' + xA + ',' + yVTop + ' ' + xm + ',' + yVBot + ' ' + xB + ',' + yVTop + '" fill="none" stroke="#ED764B" stroke-width="2"/>';
    s += '<rect x="' + (xm - 12) + '" y="' + (yEq2 - 19) + '" width="24" height="24" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="' + xm + '" y="' + yEq2 + '" text-anchor="middle" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">' + b1 + '</text>';
    s += '<text x="' + (xm + 30) + '" y="' + yEq2 + '" text-anchor="middle" font-size="17" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">+' + c + '=</text>';
    s += '<rect x="' + (xm + 48) + '" y="' + (yEq2 - 19) + '" width="24" height="24" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="' + (xm + 60) + '" y="' + yEq2 + '" text-anchor="middle" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">' + b2 + '</text>';
  } else if (pairMode === 'ends') {
    const xm = xB;
    s += '<polyline points="' + xA + ',' + yVTop + ' ' + xm + ',' + yVBot + ' ' + xC + ',' + yVTop + '" fill="none" stroke="#ED764B" stroke-width="2"/>';
    s += '<rect x="' + (xm - 24) + '" y="' + (yEq2 - 19) + '" width="24" height="24" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="' + (xm - 12) + '" y="' + yEq2 + '" text-anchor="middle" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">' + b1 + '</text>';
    s += '<text x="' + (xm + 18) + '" y="' + yEq2 + '" text-anchor="middle" font-size="17" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">+' + b + '=</text>';
    s += '<rect x="' + (xm + 36) + '" y="' + (yEq2 - 19) + '" width="24" height="24" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="' + (xm + 48) + '" y="' + yEq2 + '" text-anchor="middle" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">' + b2 + '</text>';
  } else {
    const xm = (xB + xC) / 2;
    s += '<polyline points="' + xB + ',' + yVTop + ' ' + xm + ',' + yVBot + ' ' + xC + ',' + yVTop + '" fill="none" stroke="#ED764B" stroke-width="2"/>';
    s += '<text x="' + (xm - 28) + '" y="' + yEq2 + '" text-anchor="middle" font-size="17" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">' + a + '+</text>';
    s += '<rect x="' + (xm - 12) + '" y="' + (yEq2 - 19) + '" width="24" height="24" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="' + xm + '" y="' + yEq2 + '" text-anchor="middle" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">' + b1 + '</text>';
    s += '<text x="' + (xm + 19) + '" y="' + yEq2 + '" text-anchor="middle" font-size="17" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">=</text>';
    s += '<rect x="' + (xm + 26) + '" y="' + (yEq2 - 19) + '" width="24" height="24" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="' + (xm + 38) + '" y="' + yEq2 + '" text-anchor="middle" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B">' + b2 + '</text>';
  }

  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawNumberLineSub10e106b: drawNumberLineSub10e106b,
  drawMakeTenVisualStepse106b: drawMakeTenVisualStepse106b
};

REGISTER((function (H) {
  const T = [];

  // 1쪽: 10에서 빼기 - 수직선과 뺄셈식
  T.push({
    id: 'e106b01',
    name: '10에서 빼기 - 수직선',
    pages: [1],
    level: 1,
    gen(R) {
      const sub = R.int(1, 9);
      const ans = 10 - sub;
      return {
        question: '수직선을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawNumberLineSub10e106b',
          input: { sub: sub, blank: '□' }
        },
        answer: ans,
        solution: '$10-' + sub + '=' + ans + '$이다.'
      };
    }
  });

  // 2쪽 왼쪽 열: 10 - a = □
  T.push({
    id: 'e106b02',
    name: '10에서 빼기 - 차 구하기',
    pages: [2],
    level: 1,
    gen(R) {
      const sub = R.int(1, 9);
      const ans = 10 - sub;
      return {
        question: '□ 안에 알맞은 수를 쓰세요.\n$10-' + sub + '=$ □',
        answer: ans,
        solution: '$10-' + sub + '=' + ans + '$이다.'
      };
    }
  });

  // 2쪽 오른쪽 열: 10 - □ = b
  T.push({
    id: 'e106b03',
    name: '10에서 빼기 - 빼는 수 구하기',
    pages: [2],
    level: 2,
    gen(R) {
      const res = R.int(1, 9);
      const ans = 10 - res;
      return {
        question: '□ 안에 알맞은 수를 쓰세요.\n$10-$ □ $=' + res + '$',
        answer: ans,
        solution: '$10-' + ans + '=' + res + '$이므로 □ 안에 알맞은 수는 $' + ans + '$이다.'
      };
    }
  });

  // 3쪽: 그림을 보고 10을 만들어 세 수 더하기 (빈칸 2개 -> 객관식)
  T.push({
    id: 'e106b04',
    name: '10을 만들어 세 수 더하기 - 그림과 단계 식',
    pages: [3],
    level: 2,
    gen(R) {
      const p1 = R.int(1, 9);
      const p2 = 10 - p1;
      const rem = R.int(1, 9);
      const pairMode = R.pick(['front', 'ends', 'back']);
      const shape = R.pick(['circle', 'tri', 'star']);
      let a, b, c;
      if (pairMode === 'front') {
        a = p1; b = p2; c = rem;
      } else if (pairMode === 'ends') {
        a = p1; b = rem; c = p2;
      } else {
        a = rem; b = p1; c = p2;
      }
      const sum = 10 + rem;
      const correct = '㉠ 10, ㉡ ' + sum;
      const wrongs = [
        '㉠ 10, ㉡ ' + (sum - 1),
        '㉠ 10, ㉡ ' + (sum + 1),
        '㉠ ' + (a + b) + ', ㉡ ' + sum,
        '㉠ 9, ㉡ ' + (sum - 1),
        '㉠ 10, ㉡ ' + rem,
        '㉠ ' + rem + ', ㉡ ' + sum
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMakeTenVisualStepse106b',
          input: { a: a, b: b, c: c, shape: shape, pairMode: pairMode, b1: '㉠', b2: '㉡' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + p1 + '+' + p2 + '=10$이므로 ㉠은 $10$이고, $10+' + rem + '=' + sum + '$이므로 ㉡은 $' + sum + '$이다.'
      };
    }
  });

  // 4쪽, 5쪽: 합이 10이 되는 두 수를 먼저 더해 세 수의 합 구하기
  T.push({
    id: 'e106b05',
    name: '10을 만들어 세 수의 합 구하기',
    pages: [4, 5],
    level: 2,
    gen(R) {
      const p1 = R.int(1, 9);
      const p2 = 10 - p1;
      const rem = R.int(1, 9);
      const mode = R.pick(['front', 'ends', 'back']);
      let a, b, c;
      if (mode === 'front') {
        a = p1; b = p2; c = rem;
      } else if (mode === 'ends') {
        a = p1; b = rem; c = p2;
      } else {
        a = rem; b = p1; c = p2;
      }
      const ans = 10 + rem;
      return {
        question: '합이 $10$이 되는 두 수를 먼저 더하여 세 수의 합을 구하세요.\n$' + a + '+' + b + '+' + c + '=$ □',
        answer: ans,
        solution: '합이 $10$이 되는 $' + p1 + '$과 $' + p2 + '$' + H.josa(p2, '을를') + ' 먼저 더하면 $10$이고, $10+' + rem + '=' + ans + '$이다.'
      };
    }
  });

  // 6쪽: 삼각형 안의 세 수의 합을 빈 곳에 쓰기
  T.push({
    id: 'e106b06',
    name: '삼각형 안의 세 수의 합 구하기',
    pages: [6],
    level: 2,
    gen(R) {
      const p1 = R.int(1, 9);
      const p2 = 10 - p1;
      const rem = R.int(1, 9);
      const pos = R.int(0, 2);
      let top, left, right;
      if (pos === 0) {
        top = p1; left = p2; right = rem;
      } else if (pos === 1) {
        top = p1; left = rem; right = p2;
      } else {
        top = rem; left = p1; right = p2;
      }
      const color = R.pick(['파랑', '초록', '노랑', '분홍', '보라']);
      const ans = 10 + rem;
      return {
        question: '세 수의 합을 구하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDiagramE23H',
          input: { mode: 'triSum', vals: [top, left, right, '□'], color: color }
        },
        answer: ans,
        solution: '$' + p1 + '+' + p2 + '=10$이고, $10+' + rem + '=' + ans + '$이므로 세 수의 합은 $' + ans + '$이다.'
      };
    }
  });

  return {
    unit: 'e106b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e106b',e)}}
