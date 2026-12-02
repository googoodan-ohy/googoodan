// ---- e506c
if(!CALLS['e506c']){CALLS['e506c']=1;try{
/**
 * drawCrossMulTablee506c(input)
 * 가로·세로 곱셈 화살표가 있는 ㄱ자(1×1) 또는 2×2 분수 곱셈표를 그린다.
 * 필드:
 *   mode: '1x1' | '2x2'
 *   1x1: { center: '3/4', top: '1/6', left: '1/4', rightAns: '㉠', botAns: '㉡' }
 *   2x2: { cells: [['3/5','2/3'],['5/6','1/4']], rowAns: ['㉠','㉡'], colAns: ['㉢','㉣'] }
 * 분수 문자열 표기: 'a/b' (진분수·가분수), 'w&a/b' (대분수), 일반 글자('㉠', '□', 자연수 등)
 */
function drawCrossMulTablee506c(input) {
  const C_BORDER = '#176E5C', C_FILL = '#D9F0E9', C_DARK = '#AEDDCF', C_ARROW = '#ED764B', C_TEXT = '#1B3A5B';
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function drawToken(str, cx, cy, isBlank) {
    const s = String(str).trim();
    if (!s) return '';
    if (isBlank || /^[□㉠㉡㉢㉣㉤]$/.test(s)) {
      const lbl = s === '□' ? '' : s;
      return '<rect x="' + (cx - 18) + '" y="' + (cy - 18) + '" width="36" height="36" rx="5" fill="#FFFFFF" stroke="' + C_BORDER + '" stroke-width="1.6"/>' +
        (lbl ? '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="17" font-weight="bold" fill="' + C_TEXT + '" font-family="sans-serif">' + esc(lbl) + '</text>' : '');
    }
    const mMix = s.match(/^(\d+)&(\d+)\/(\d+)$/);
    if (mMix) {
      const w = mMix[1], n = mMix[2], d = mMix[3];
      const wx = cx - 12, fx = cx + 7;
      return '<text x="' + wx + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="' + C_TEXT + '" font-family="sans-serif">' + esc(w) + '</text>' +
        '<text x="' + fx + '" y="' + (cy - 6) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="' + C_TEXT + '" font-family="sans-serif">' + esc(n) + '</text>' +
        '<line x1="' + (fx - 13) + '" y1="' + cy + '" x2="' + (fx + 13) + '" y2="' + cy + '" stroke="' + C_TEXT + '" stroke-width="1.6"/>' +
        '<text x="' + fx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="' + C_TEXT + '" font-family="sans-serif">' + esc(d) + '</text>';
    }
    const mFrac = s.match(/^(\d+)\/(\d+)$/);
    if (mFrac) {
      const n = mFrac[1], d = mFrac[2];
      return '<text x="' + cx + '" y="' + (cy - 6) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="' + C_TEXT + '" font-family="sans-serif">' + esc(n) + '</text>' +
        '<line x1="' + (cx - 14) + '" y1="' + cy + '" x2="' + (cx + 14) + '" y2="' + cy + '" stroke="' + C_TEXT + '" stroke-width="1.6"/>' +
        '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="' + C_TEXT + '" font-family="sans-serif">' + esc(d) + '</text>';
    }
    return '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="' + C_TEXT + '" font-family="sans-serif">' + esc(s) + '</text>';
  }
  function drawTopArrow(x1, x2, y) {
    const mx = (x1 + x2) / 2;
    return '<line x1="' + x1 + '" y1="' + y + '" x2="' + (x2 - 8) + '" y2="' + y + '" stroke="' + C_ARROW + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<polygon points="' + x2 + ',' + y + ' ' + (x2 - 11) + ',' + (y - 6) + ' ' + (x2 - 11) + ',' + (y + 6) + '" fill="' + C_ARROW + '"/>' +
      '<circle cx="' + mx + '" cy="' + y + '" r="11" fill="#FFFFFF" stroke="' + C_ARROW + '" stroke-width="2"/>' +
      '<text x="' + mx + '" y="' + (y + 5) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="' + C_TEXT + '" font-family="sans-serif">×</text>';
  }
  function drawLeftArrow(x, y1, y2) {
    const my = (y1 + y2) / 2;
    return '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + (y2 - 8) + '" stroke="' + C_ARROW + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<polygon points="' + x + ',' + y2 + ' ' + (x - 6) + ',' + (y2 - 11) + ' ' + (x + 6) + ',' + (y2 - 11) + '" fill="' + C_ARROW + '"/>' +
      '<circle cx="' + x + '" cy="' + my + '" r="11" fill="#FFFFFF" stroke="' + C_ARROW + '" stroke-width="2"/>' +
      '<text x="' + x + '" y="' + (my + 5) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="' + C_TEXT + '" font-family="sans-serif">×</text>';
  }

  const cw = 68, ch = 56, x0 = 54, y0 = 42;
  if (input.mode === '1x1') {
    const W = x0 + cw * 3 + 16, H = y0 + ch * 3 + 14;
    let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    out += drawTopArrow(x0 + 8, x0 + cw * 2 - 4, y0 - 18);
    out += drawLeftArrow(x0 - 20, y0 + 8, y0 + ch * 2 - 4);
    const cells = [
      { r: 0, c: 0, fill: C_DARK, val: input.center, ans: false },
      { r: 0, c: 1, fill: C_FILL, val: input.top, ans: false },
      { r: 0, c: 2, fill: '#FFFFFF', val: input.rightAns, ans: true },
      { r: 1, c: 0, fill: C_FILL, val: input.left, ans: false },
      { r: 2, c: 0, fill: '#FFFFFF', val: input.botAns, ans: true }
    ];
    for (const cell of cells) {
      const x = x0 + cell.c * cw, y = y0 + cell.r * ch;
      out += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + cell.fill + '" stroke="' + C_BORDER + '" stroke-width="1.6"/>';
      out += drawToken(cell.val, x + cw / 2, y + ch / 2, cell.ans);
    }
    out += '</svg>';
    return out;
  }
  const W = x0 + cw * 3 + 16, H = y0 + ch * 3 + 14;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += drawTopArrow(x0 + 8, x0 + cw * 2 - 4, y0 - 18);
  out += drawLeftArrow(x0 - 20, y0 + 8, y0 + ch * 2 - 4);
  const g = input.cells || [['1/2', '1/3'], ['1/4', '1/5']];
  const rA = input.rowAns || ['㉠', '㉡'];
  const cA = input.colAns || ['㉢', '㉣'];
  const cells = [
    { r: 0, c: 0, fill: C_FILL, val: g[0][0], ans: false },
    { r: 0, c: 1, fill: C_FILL, val: g[0][1], ans: false },
    { r: 0, c: 2, fill: '#FFFFFF', val: rA[0], ans: true },
    { r: 1, c: 0, fill: C_FILL, val: g[1][0], ans: false },
    { r: 1, c: 1, fill: C_FILL, val: g[1][1], ans: false },
    { r: 1, c: 2, fill: '#FFFFFF', val: rA[1], ans: true },
    { r: 2, c: 0, fill: '#FFFFFF', val: cA[0], ans: true },
    { r: 2, c: 1, fill: '#FFFFFF', val: cA[1], ans: true }
  ];
  for (const cell of cells) {
    const x = x0 + cell.c * cw, y = y0 + cell.r * ch;
    out += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + cell.fill + '" stroke="' + C_BORDER + '" stroke-width="1.6"/>';
    out += drawToken(cell.val, x + cw / 2, y + ch / 2, cell.ans);
  }
  out += '</svg>';
  return out;
}

const NEW_TOOLS = {
  drawCrossMulTablee506c: drawCrossMulTablee506c
};

REGISTER((function (H) {
  const T = [];

  function fracStr(n, d) {
    const g = H.gcd(n, d);
    const nn = n / g, dd = d / g;
    if (dd === 1) return '$' + nn + '$';
    return '$\\frac{' + nn + '}{' + dd + '}$';
  }

  function fracChoicePair(a, b) {
    return a + ', ' + b;
  }

  function fracChoiceTriple(a, b, c) {
    return a + ', ' + b + ', ' + c;
  }

  function fracChoiceQuad(a, b, c, d) {
    return a + ', ' + b + ', ' + c + ', ' + d;
  }

  function wrongFracs(R, n, d, extraList) {
    const g = H.gcd(n, d);
    const cn = n / g, cd = d / g;
    const cands = [
      [cn + 1, cd],
      [Math.max(1, cn - 1), cd],
      [cn, cd + 1],
      [cn, Math.max(2, cd - 1)],
      [cn + 2, cd],
      [cn, cd + 2],
      [n, d],
      [cn, cd * 2]
    ];
    if (extraList) {
      for (const e of extraList) cands.unshift(e);
    }
    const out = [];
    const seen = new Set([fracStr(cn, cd)]);
    for (const [wn, wd] of cands) {
      if (wn <= 0 || wd <= 1) continue;
      const s = fracStr(wn, wd);
      if (!seen.has(s)) {
        seen.add(s);
        out.push(s);
      }
    }
    return out;
  }

  function rawFracTex(n, d) {
    return '$\\frac{' + n + '}{' + d + '}$';
  }

  function mixedFracTex(n, d) {
    const g = H.gcd(n, d);
    const nn = n / g, dd = d / g;
    if (dd === 1) return '$' + nn + '$';
    if (nn > dd) {
      const w = Math.floor(nn / dd), r = nn % dd;
      return '$' + w + '\\frac{' + r + '}{' + dd + '}$';
    }
    return '$\\frac{' + nn + '}{' + dd + '}$';
  }

  // e506c01: p.1 (1)-(2) (진분수)×(단위분수) 분모·분자 곱하기 과정
  T.push({
    id: 'e506c01',
    name: '(진분수)×(단위분수) 분모·분자끼리 곱해 계산하기',
    pages: [1],
    level: 1,
    gen(R) {
      const pool = [
        [2, 3], [2, 5], [3, 5], [4, 5], [2, 7], [3, 7], [4, 7], [5, 7], [6, 7],
        [3, 8], [5, 8], [7, 8], [2, 9], [4, 9], [5, 9], [7, 9], [8, 9], [3, 11], [5, 11]
      ];
      let a, b, c;
      while (true) {
        [a, b] = R.pick(pool);
        c = R.int(2, 9);
        if (H.gcd(a, c) === 1) break;
      }
      const ansN = a, ansD = b * c;
      const correct = fracChoiceQuad('$' + a + '$', '$' + c + '$', '$' + ansN + '$', '$' + ansD + '$');
      const wrongs = [
        fracChoiceQuad('$' + a + '$', '$' + c + '$', '$' + (a + 1) + '$', '$' + ansD + '$'),
        fracChoiceQuad('$' + a + '$', '$' + c + '$', '$' + ansN + '$', '$' + (b + c) + '$'),
        fracChoiceQuad('$' + b + '$', '$' + c + '$', '$' + b + '$', '$' + ansD + '$'),
        fracChoiceQuad('$' + c + '$', '$' + a + '$', '$' + c + '$', '$' + (b * a) + '$'),
        fracChoiceQuad('$' + a + '$', '$' + b + '$', '$' + ansN + '$', '$' + (b * b) + '$')
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산 과정에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracCalcE182H',
          input: {
            mode: 'calc',
            tokens: ['F(' + a + ',' + b + ') × F(1,' + c + ') = BIGF([㉠]_×_1|' + b + '_×_[㉡]) = F([㉢],[㉣])']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '분모는 분모끼리, 분자는 분자끼리 곱하면 $\\frac{' + a + '}{' + b + '} \\times \\frac{1}{' + c + '} = \\frac{' + a + ' \\times 1}{' + b + ' \\times ' + c + '} = \\frac{' + ansN + '}{' + ansD + '}$이다.'
      };
    }
  });

  // e506c02: p.1 (3)-(4) (진분수)×(단위분수) 곱을 구한 다음 약분하기
  T.push({
    id: 'e506c02',
    name: '(진분수)×(단위분수) 곱을 구한 다음 약분하여 계산하기',
    pages: [1],
    level: 2,
    gen(R) {
      const cands = [];
      for (let b = 3; b <= 11; b++) {
        for (let a = 2; a < b; a++) {
          if (H.gcd(a, b) !== 1) continue;
          for (let c = 2; c <= 9; c++) {
            const g = H.gcd(a, c);
            if (g > 1) cands.push([a, b, c, g]);
          }
        }
      }
      const [a, b, c, g] = R.pick(cands);
      const prodD = b * c;
      const ansN = a / g, ansD = prodD / g;
      const correct = fracChoiceQuad('$' + ansN + '$', '$' + ansD + '$', '$' + ansN + '$', '$' + ansD + '$');
      const wrongs = [
        fracChoiceQuad('$' + ansN + '$', '$' + (ansD + 2) + '$', '$' + ansN + '$', '$' + (ansD + 2) + '$'),
        fracChoiceQuad('$' + a + '$', '$' + ansD + '$', '$' + a + '$', '$' + ansD + '$'),
        fracChoiceQuad('$' + ansN + '$', '$' + (ansD + b) + '$', '$' + ansN + '$', '$' + (ansD + b) + '$'),
        fracChoiceQuad('$' + (ansN + 1) + '$', '$' + ansD + '$', '$' + (ansN + 1) + '$', '$' + ansD + '$'),
        fracChoiceQuad('$' + g + '$', '$' + ansD + '$', '$' + g + '$', '$' + ansD + '$')
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '곱을 구한 다음 약분하여 계산하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracCalcE182H',
          input: {
            mode: 'calc',
            tokens: ['F(' + a + ',' + b + ') × F(1,' + c + ') = BIGF(' + a + '_×_1|' + b + '_×_' + c + ') = F(S(' + a + ',[㉠],t),S(' + prodD + ',[㉡],b)) = F([㉢],[㉣])']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + a + '}{' + b + '} \\times \\frac{1}{' + c + '} = \\frac{' + a + '}{' + prodD + '}$에서 분자와 분모를 $' + g + '$' + H.josa(g, '으로') + ' 약분하면 $\\frac{' + ansN + '}{' + ansD + '}$이다.'
      };
    }
  });

  // e506c03: p.1 (5)-(6) (진분수)×(단위분수) 곱을 구하는 과정에서 약분하기
  T.push({
    id: 'e506c03',
    name: '(진분수)×(단위분수) 곱하는 과정에서 약분하여 계산하기',
    pages: [1],
    level: 2,
    gen(R) {
      const cands = [];
      for (let b = 5; b <= 15; b++) {
        for (let a = 2; a < b; a++) {
          if (H.gcd(a, b) !== 1) continue;
          for (let c = 2; c <= 10; c++) {
            const g = H.gcd(a, c);
            if (g > 1) cands.push([a, b, c, g]);
          }
        }
      }
      const [a, b, c, g] = R.pick(cands);
      const aRed = a / g, cRed = c / g;
      const ansN = aRed, ansD = b * cRed;
      const correct = fracChoiceQuad('$1$', '$' + b + '$', '$' + ansN + '$', '$' + ansD + '$');
      const wrongs = [
        fracChoiceQuad('$1$', '$' + b + '$', '$' + a + '$', '$' + (b * c) + '$'),
        fracChoiceQuad('$1$', '$' + c + '$', '$' + ansN + '$', '$' + (c * cRed) + '$'),
        fracChoiceQuad('$' + c + '$', '$' + b + '$', '$' + (aRed * c) + '$', '$' + ansD + '$'),
        fracChoiceQuad('$1$', '$' + b + '$', '$' + ansN + '$', '$' + (b + cRed) + '$'),
        fracChoiceQuad('$' + aRed + '$', '$' + b + '$', '$' + ansN + '$', '$' + (b * c) + '$')
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '곱을 구하는 과정에서 약분하여 계산하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracCalcE182H',
          input: {
            mode: 'calc',
            tokens: ['F(' + a + ',' + b + ') × F(1,' + c + ') = BIGF(S(' + a + ',' + aRed + ',t)_×_[㉠]|[㉡]_×_S(' + c + ',' + cRed + ',b)) = F([㉢],[㉣])']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + a + ' \\times 1}{' + b + ' \\times ' + c + '}$에서 $' + a + '$' + H.josa(a, '과와') + ' $' + c + '$' + H.josa(c, '을를') + ' $' + g + '$' + H.josa(g, '으로') + ' 약분하면 $\\frac{' + ansN + '}{' + ansD + '}$이다.'
      };
    }
  });

  // e506c04: p.1 (7)-(8) (진분수)×(단위분수) 주어진 곱셈식에서 바로 약분하기
  T.push({
    id: 'e506c04',
    name: '(진분수)×(단위분수) 곱셈식에서 바로 약분하여 계산하기',
    pages: [1],
    level: 2,
    gen(R) {
      const cands = [];
      for (let b = 5; b <= 15; b++) {
        for (let a = 2; a < b; a++) {
          if (H.gcd(a, b) !== 1) continue;
          for (let c = 4; c <= 12; c++) {
            if (c % a === 0) cands.push([a, b, c]);
          }
        }
      }
      const [a, b, c] = R.pick(cands);
      const aRed = 1, cRed = c / a;
      const ansN = 1, ansD = b * cRed;
      const correct = fracChoiceQuad('$' + aRed + '$', '$' + cRed + '$', '$' + ansN + '$', '$' + ansD + '$');
      const wrongs = [
        fracChoiceQuad('$' + aRed + '$', '$' + cRed + '$', '$' + a + '$', '$' + ansD + '$'),
        fracChoiceQuad('$' + cRed + '$', '$' + aRed + '$', '$' + cRed + '$', '$' + b + '$'),
        fracChoiceQuad('$' + aRed + '$', '$' + a + '$', '$' + ansN + '$', '$' + (b * a) + '$'),
        fracChoiceQuad('$' + aRed + '$', '$' + cRed + '$', '$' + ansN + '$', '$' + (b + cRed) + '$'),
        fracChoiceQuad('$' + a + '$', '$' + cRed + '$', '$' + a + '$', '$' + (b * c) + '$')
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '주어진 곱셈식에서 바로 약분하여 계산하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracCalcE182H',
          input: {
            mode: 'calc',
            tokens: ['F(S(' + a + ',[㉠],t),' + b + ') × F(1,S(' + c + ',[㉡],b)) = F([㉢],[㉣])']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '$' + H.josa(a, '과와') + ' $' + c + '$' + H.josa(c, '을를') + ' $' + a + '$' + H.josa(a, '으로') + ' 약분하면 ㉠ $= 1$, ㉡ $= ' + cRed + '$이므로 결과는 $\\frac{1}{' + ansD + '}$이다.'
      };
    }
  });

  // e506c05: p.2 (진분수)×(단위분수) ㄱ자 가로·세로 곱셈표
  T.push({
    id: 'e506c05',
    name: '(진분수)×(단위분수) 가로·세로 곱셈표 채우기',
    pages: [2],
    level: 2,
    gen(R) {
      const centers = [
        [3, 4], [5, 6], [3, 11], [2, 9], [5, 8], [3, 10], [5, 7], [5, 12],
        [4, 9], [7, 10], [3, 8], [4, 7], [2, 5], [7, 9]
      ];
      const [a, b] = R.pick(centers);
      const [c1, c2] = R.sample([2, 3, 4, 5, 6, 8, 9, 10], 2);
      const rAns = fracStr(a, b * c1);
      const bAns = fracStr(a, b * c2);
      const correct = fracChoicePair(rAns, bAns);
      const rwList = wrongFracs(R, a, b * c1, [[a, b + c1], [a + 1, b * c1]]);
      const bwList = wrongFracs(R, a, b * c2, [[a, b + c2], [a + 1, b * c2]]);
      const wrongs = [
        fracChoicePair(bAns, rAns),
        fracChoicePair(rwList[0], bAns),
        fracChoicePair(rAns, bwList[0]),
        fracChoicePair(rwList[0], bwList[0]),
        fracChoicePair(rwList[1], bwList[1])
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCrossMulTablee506c',
          input: {
            mode: '1x1',
            center: a + '/' + b,
            top: '1/' + c1,
            left: '1/' + c2,
            rightAns: '㉠',
            botAns: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠ $= \\frac{' + a + '}{' + b + '} \\times \\frac{1}{' + c1 + '} = ' + rAns.replace(/\$/g, '') + '$, ㉡ $= \\frac{' + a + '}{' + b + '} \\times \\frac{1}{' + c2 + '} = ' + bAns.replace(/\$/g, '') + '$이다.'
      };
    }
  });

  // e506c06: p.3 (진분수)×(단위분수) 계산하기
  T.push({
    id: 'e506c06',
    name: '(진분수)×(단위분수) 계산하기',
    pages: [3],
    level: 2,
    gen(R) {
      const denoms = [5, 7, 8, 9, 10, 11, 12, 13];
      let a, b, c;
      while (true) {
        b = R.pick(denoms);
        a = R.int(2, b - 1);
        if (H.gcd(a, b) === 1) break;
      }
      c = R.int(4, 14);
      const ans = fracStr(a, b * c);
      const wrongs = wrongFracs(R, a, b * c, [
        [a, b + c],
        [a + 1, b * c],
        [1, b * c]
      ]);
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '다음을 계산했을 때 알맞은 값을 고르세요.',
        figure: {
          tool: 'drawFracCalcE182H',
          input: {
            mode: 'box',
            style: 'rounded',
            lines: ['F(' + a + ',' + b + ') × F(1,' + c + ')']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + a + '}{' + b + '} \\times \\frac{1}{' + c + '} = ' + ans.replace(/\$/g, '') + '$이다.'
      };
    }
  });

  // e506c07: p.4 (진분수)×(단위분수) 화살표 연산
  T.push({
    id: 'e506c07',
    name: '(진분수)×(단위분수) 화살표 연산하기',
    pages: [4],
    level: 2,
    gen(R) {
      const denoms = [5, 7, 8, 9, 10, 11, 12, 13];
      let a, b, c;
      while (true) {
        b = R.pick(denoms);
        a = R.int(2, b - 1);
        if (H.gcd(a, b) === 1) break;
      }
      c = R.int(2, 9);
      const ans = fracStr(a, b * c);
      const wrongs = wrongFracs(R, a, b * c, [
        [a, b + c],
        [a * c, b],
        [a + 1, b * c]
      ]);
      const ch = H.choices(R, ans, wrongs);
      const color = R.pick(['파랑', '초록', '노랑', '분홍']);
      return {
        question: '빈칸 ㉠에 알맞은 수를 고르세요.',
        figure: {
          tool: 'drawFracDiagramE182H',
          input: {
            mode: 'flow',
            start: 'F(' + a + ',' + b + ')',
            steps: [{ op: '× F(1,' + c + ')', out: '㉠' }],
            color: color
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + a + '}{' + b + '} \\times \\frac{1}{' + c + '} = ' + ans.replace(/\$/g, '') + '$이다.'
      };
    }
  });

  // e506c08: p.5 (1)-(2) (진분수)×(진분수) 분모·분자끼리 곱해 계산하기
  T.push({
    id: 'e506c08',
    name: '(진분수)×(진분수) 분모·분자끼리 곱해 계산하기',
    pages: [5],
    level: 1,
    gen(R) {
      const cands = [];
      for (let b = 3; b <= 9; b++) {
        for (let a = 2; a < b; a++) {
          if (H.gcd(a, b) !== 1) continue;
          for (let d = 3; d <= 9; d++) {
            if (b === d) continue;
            for (let c = 2; c < d; c++) {
              if (H.gcd(c, d) !== 1) continue;
              if (H.gcd(a * c, b * d) === 1) cands.push([a, b, c, d]);
            }
          }
        }
      }
      const [a, b, c, d] = R.pick(cands);
      const variant = R.int(1, 2);
      const ansTex = rawFracTex(a * c, b * d);
      let tokens, correct, wrongs;
      if (variant === 1) {
        tokens = ['F(' + a + ',' + b + ') × F(' + c + ',' + d + ') = BIGF([㉠]_×_' + c + '|' + b + '_×_[㉡]) = [㉢]'];
        correct = fracChoiceTriple('$' + a + '$', '$' + d + '$', ansTex);
        wrongs = [
          fracChoiceTriple('$' + a + '$', '$' + d + '$', rawFracTex(a + c, b * d)),
          fracChoiceTriple('$' + a + '$', '$' + d + '$', rawFracTex(a * c, b + d)),
          fracChoiceTriple('$' + b + '$', '$' + d + '$', rawFracTex(b * c, b * d)),
          fracChoiceTriple('$' + a + '$', '$' + c + '$', rawFracTex(a * c, b * c)),
          fracChoiceTriple('$' + d + '$', '$' + a + '$', rawFracTex(d * c, b * a))
        ];
      } else {
        tokens = ['F(' + a + ',' + b + ') × F(' + c + ',' + d + ') = BIGF([㉠]_×_[㉡]|' + b + '_×_' + d + ') = [㉢]'];
        correct = fracChoiceTriple('$' + a + '$', '$' + c + '$', ansTex);
        wrongs = [
          fracChoiceTriple('$' + a + '$', '$' + c + '$', rawFracTex(a + c, b * d)),
          fracChoiceTriple('$' + a + '$', '$' + c + '$', rawFracTex(a * c, b + d)),
          fracChoiceTriple('$' + a + '$', '$' + d + '$', rawFracTex(a * d, b * d)),
          fracChoiceTriple('$' + b + '$', '$' + c + '$', rawFracTex(b * c, b * d)),
          fracChoiceTriple('$' + b + '$', '$' + d + '$', rawFracTex(a * c, b * d))
        ];
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산 과정에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracCalcE182H',
          input: {
            mode: 'calc',
            tokens: tokens
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '분모는 분모끼리, 분자는 분자끼리 곱하면 $\\frac{' + a + '}{' + b + '} \\times \\frac{' + c + '}{' + d + '} = \\frac{' + a + ' \\times ' + c + '}{' + b + ' \\times ' + d + '} = \\frac{' + (a * c) + '}{' + (b * d) + '}$이다.'
      };
    }
  });

  // e506c09: p.5 (3)-(4) (진분수)×(진분수) 곱을 구한 다음 약분하여 계산하기
  T.push({
    id: 'e506c09',
    name: '(진분수)×(진분수) 곱을 구한 다음 약분하여 계산하기',
    pages: [5],
    level: 2,
    gen(R) {
      const cands = [];
      for (let b = 3; b <= 10; b++) {
        for (let a = 2; a < b; a++) {
          if (H.gcd(a, b) !== 1) continue;
          for (let d = 4; d <= 10; d++) {
            for (let c = 2; c < d; c++) {
              if (H.gcd(c, d) !== 1) continue;
              const g = H.gcd(a * c, b * d);
              if (g > 1) cands.push([a, b, c, d, g]);
            }
          }
        }
      }
      const [a, b, c, d, g] = R.pick(cands);
      const pN = a * c, pD = b * d;
      const ansN = pN / g, ansD = pD / g;
      const ansTex = rawFracTex(ansN, ansD);
      const correct = fracChoiceTriple('$' + ansN + '$', '$' + ansD + '$', ansTex);
      const wrongs = [
        fracChoiceTriple('$' + ansN + '$', '$' + (ansD + 1) + '$', rawFracTex(ansN, ansD + 1)),
        fracChoiceTriple('$' + (ansN + 1) + '$', '$' + ansD + '$', rawFracTex(ansN + 1, ansD)),
        fracChoiceTriple('$' + pN + '$', '$' + ansD + '$', rawFracTex(pN, ansD)),
        fracChoiceTriple('$' + ansN + '$', '$' + pD + '$', rawFracTex(ansN, pD)),
        fracChoiceTriple('$' + g + '$', '$' + ansD + '$', rawFracTex(g, ansD))
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '곱을 구한 다음 약분하여 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracCalcE182H',
          input: {
            mode: 'calc',
            tokens: ['F(' + a + ',' + b + ') × F(' + c + ',' + d + ') = BIGF(' + a + '_×_' + c + '|' + b + '_×_' + d + ') = F(S(' + pN + ',[㉠],t),S(' + pD + ',[㉡],b)) = [㉢]']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + a + ' \\times ' + c + '}{' + b + ' \\times ' + d + '} = \\frac{' + pN + '}{' + pD + '}$에서 분자와 분모를 $' + g + '$' + H.josa(g, '으로') + ' 약분하면 $\\frac{' + ansN + '}{' + ansD + '}$이다.'
      };
    }
  });

  // e506c10: p.5 (5)-(6) (진분수)×(진분수) 곱하는 과정에서 약분하여 계산하기
  T.push({
    id: 'e506c10',
    name: '(진분수)×(진분수) 곱하는 과정에서 약분하여 계산하기',
    pages: [5],
    level: 2,
    gen(R) {
      const cands = [];
      for (let b = 4; b <= 12; b++) {
        for (let a = 2; a < b; a++) {
          if (H.gcd(a, b) !== 1) continue;
          for (let d = 4; d <= 15; d++) {
            for (let c = 2; c < d; c++) {
              if (H.gcd(c, d) !== 1) continue;
              const g1 = H.gcd(a, d), g2 = H.gcd(c, b);
              if (g1 > 1 && g2 === 1) cands.push([a, b, c, d, g1]);
            }
          }
        }
      }
      const [a, b, c, d, g1] = R.pick(cands);
      const aRed = a / g1, dRed = d / g1;
      const ansN = aRed * c, ansD = b * dRed;
      const ansTex = rawFracTex(ansN, ansD);
      const correct = fracChoiceTriple('$' + c + '$', '$' + b + '$', ansTex);
      const wrongs = [
        fracChoiceTriple('$' + c + '$', '$' + b + '$', rawFracTex(a * c, b * d)),
        fracChoiceTriple('$' + b + '$', '$' + c + '$', rawFracTex(aRed * b, c * dRed)),
        fracChoiceTriple('$' + c + '$', '$' + d + '$', rawFracTex(ansN, d * dRed)),
        fracChoiceTriple('$' + a + '$', '$' + b + '$', rawFracTex(aRed * a, ansD)),
        fracChoiceTriple('$' + c + '$', '$' + b + '$', rawFracTex(ansN + 1, ansD))
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '곱을 구하는 과정에서 약분하여 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracCalcE182H',
          input: {
            mode: 'calc',
            tokens: ['F(' + a + ',' + b + ') × F(' + c + ',' + d + ') = BIGF(S(' + a + ',' + aRed + ',t)_×_[㉠]|[㉡]_×_S(' + d + ',' + dRed + ',b)) = [㉢]']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + a + ' \\times ' + c + '}{' + b + ' \\times ' + d + '}$에서 $' + a + '$' + H.josa(a, '과와') + ' $' + d + '$' + H.josa(d, '을를') + ' $' + g1 + '$' + H.josa(g1, '으로') + ' 약분하여 계산하면 $\\frac{' + ansN + '}{' + ansD + '}$이다.'
      };
    }
  });

  // e506c11: p.5 (7)-(8) (진분수)×(진분수) 주어진 곱셈식에서 바로 약분하여 계산하기
  T.push({
    id: 'e506c11',
    name: '(진분수)×(진분수) 곱셈식에서 바로 약분하여 계산하기',
    pages: [5],
    level: 2,
    gen(R) {
      const cands = [];
      for (let b = 4; b <= 12; b++) {
        for (let a = 2; a < b; a++) {
          if (H.gcd(a, b) !== 1) continue;
          for (let d = 5; d <= 14; d++) {
            for (let c = 2; c < d; c++) {
              if (H.gcd(c, d) !== 1) continue;
              const g1 = H.gcd(a, d), g2 = H.gcd(c, b);
              if (g1 > 1 && g2 === 1) cands.push([1, a, b, c, d, g1]);
              if (g1 === 1 && g2 > 1) cands.push([2, a, b, c, d, g2]);
            }
          }
        }
      }
      const [mode, a, b, c, d, g] = R.pick(cands);
      let tokens, u1, u2, ansN, ansD;
      if (mode === 1) {
        u1 = a / g;
        u2 = d / g;
        ansN = u1 * c;
        ansD = b * u2;
        tokens = ['F(S(' + a + ',[㉠],t),' + b + ') × F(' + c + ',S(' + d + ',[㉡],b)) = [㉢]'];
      } else {
        u1 = c / g;
        u2 = b / g;
        ansN = a * u1;
        ansD = u2 * d;
        tokens = ['F(' + a + ',S(' + b + ',[㉡],b)) × F(S(' + c + ',[㉠],t),' + d + ') = [㉢]'];
      }
      const ansTex = rawFracTex(ansN, ansD);
      const correct = fracChoiceTriple('$' + u1 + '$', '$' + u2 + '$', ansTex);
      const wrongs = [
        fracChoiceTriple('$' + u1 + '$', '$' + u2 + '$', rawFracTex(a * c, b * d)),
        fracChoiceTriple('$' + u2 + '$', '$' + u1 + '$', rawFracTex(u2 * c, b * u1)),
        fracChoiceTriple('$' + u1 + '$', '$' + u2 + '$', rawFracTex(ansN + 1, ansD)),
        fracChoiceTriple('$' + g + '$', '$' + u2 + '$', rawFracTex(g * c, ansD)),
        fracChoiceTriple('$' + u1 + '$', '$' + g + '$', rawFracTex(ansN, b * g))
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '주어진 곱셈식에서 바로 약분하여 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracCalcE182H',
          input: {
            mode: 'calc',
            tokens: tokens
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '분자와 분모를 $' + g + '$' + H.josa(g, '으로') + ' 약분하면 ㉠ $= ' + u1 + '$, ㉡ $= ' + u2 + '$이므로 곱은 $\\frac{' + ansN + '}{' + ansD + '}$이다.'
      };
    }
  });

  // e506c12: p.6, 7 (진분수)×(진분수) 계산하기
  T.push({
    id: 'e506c12',
    name: '(진분수)×(진분수) 계산하기',
    pages: [6, 7],
    level: 2,
    gen(R) {
      const denoms = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18, 20, 21, 22, 25, 28];
      let a, b, c, d;
      while (true) {
        b = R.pick(denoms);
        d = R.pick(denoms);
        if (b * d > 180) continue;
        a = R.int(1, b - 1);
        c = R.int(2, d - 1);
        if (H.gcd(a, b) === 1 && H.gcd(c, d) === 1) break;
      }
      const ans = fracStr(a * c, b * d);
      const wrongs = wrongFracs(R, a * c, b * d, [
        [a + c, b + d],
        [a + c, b * d],
        [a * c + 1, b * d]
      ]);
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '다음을 계산했을 때 알맞은 값을 고르세요.',
        figure: {
          tool: 'drawFracCalcE182H',
          input: {
            mode: 'box',
            style: 'rounded',
            lines: ['F(' + a + ',' + b + ') × F(' + c + ',' + d + ')']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + a + '}{' + b + '} \\times \\frac{' + c + '}{' + d + '} = ' + ans.replace(/\$/g, '') + '$이다.'
      };
    }
  });

  // e506c13: p.8 (진분수)×(진분수) 2×2 가로·세로 곱셈표
  T.push({
    id: 'e506c13',
    name: '(진분수)×(진분수) 2×2 가로·세로 곱셈표 채우기',
    pages: [8],
    level: 3,
    gen(R) {
      const pool = [
        [1, 2], [1, 4], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6],
        [3, 7], [4, 7], [5, 7], [3, 8], [2, 9], [4, 9], [5, 9], [7, 10]
      ];
      const [[a1, b1], [a2, b2], [a3, b3], [a4, b4]] = R.sample(pool, 4);
      const r1 = fracStr(a1 * a2, b1 * b2);
      const r2 = fracStr(a3 * a4, b3 * b4);
      const c1 = fracStr(a1 * a3, b1 * b3);
      const c2 = fracStr(a2 * a4, b2 * b4);
      const correct = fracChoiceQuad(r1, r2, c1, c2);
      const w1 = wrongFracs(R, a1 * a2, b1 * b2)[0];
      const w2 = wrongFracs(R, a3 * a4, b3 * b4)[0];
      const w3 = wrongFracs(R, a1 * a3, b1 * b3)[0];
      const w4 = wrongFracs(R, a2 * a4, b2 * b4)[0];
      const wrongs = [
        fracChoiceQuad(c1, c2, r1, r2),
        fracChoiceQuad(w1, r2, c1, c2),
        fracChoiceQuad(r1, w2, c1, c2),
        fracChoiceQuad(r1, r2, w3, c2),
        fracChoiceQuad(r1, r2, c1, w4)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCrossMulTablee506c',
          input: {
            mode: '2x2',
            cells: [
              [a1 + '/' + b1, a2 + '/' + b2],
              [a3 + '/' + b3, a4 + '/' + b4]
            ],
            rowAns: ['㉠', '㉡'],
            colAns: ['㉢', '㉣']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '가로끼리 곱하면 ㉠ $= ' + r1.replace(/\$/g, '') + '$, ㉡ $= ' + r2.replace(/\$/g, '') + '$이고, 세로끼리 곱하면 ㉢ $= ' + c1.replace(/\$/g, '') + '$, ㉣ $= ' + c2.replace(/\$/g, '') + '$이다.'
      };
    }
  });

  // e506c14: p.9 (1)-(3) 세 분수의 곱셈: 앞에서부터 두 분수씩 차례로 계산하기
  T.push({
    id: 'e506c14',
    name: '세 분수의 곱셈 - 앞에서부터 두 분수씩 차례로 계산하기',
    pages: [9],
    level: 2,
    gen(R) {
      const cands = [];
      const frs = [[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7], [4, 7]];
      for (const [a1, b1] of frs) {
        for (const [a2, b2] of frs) {
          if (a1 === a2 && b1 === b2) continue;
          const g12 = H.gcd(a1 * a2, b1 * b2);
          const mN = (a1 * a2) / g12, mD = (b1 * b2) / g12;
          if (mD > 12) continue;
          for (const [a3, b3] of frs) {
            const gFinal = H.gcd(mN * a3, mD * b3);
            if (gFinal === 1 && mD * b3 <= 70) {
              cands.push([a1, b1, a2, b2, a3, b3, mN, mD]);
            }
          }
        }
      }
      const [a1, b1, a2, b2, a3, b3, mN, mD] = R.pick(cands);
      const fN = mN * a3, fD = mD * b3;
      const ansTex = rawFracTex(fN, fD);
      const correct = fracChoicePair('$' + mN + '$', ansTex);
      const wrongs = [
        fracChoicePair('$' + mN + '$', rawFracTex(fN + 1, fD)),
        fracChoicePair('$' + (mN + 1) + '$', rawFracTex((mN + 1) * a3, fD)),
        fracChoicePair('$' + (a1 + a2) + '$', rawFracTex((a1 + a2) * a3, fD)),
        fracChoicePair('$' + mN + '$', rawFracTex(mN + a3, mD + b3)),
        fracChoicePair('$' + mD + '$', rawFracTex(fN, fD + b3))
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '앞에서부터 두 분수씩 차례로 계산하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracCalcE182H',
          input: {
            mode: 'calc',
            tokens: [
              'F(' + a1 + ',' + b1 + ') × F(' + a2 + ',' + b2 + ') × F(' + a3 + ',' + b3 + ') = ( F(' + a1 + ',' + b1 + ') × F(' + a2 + ',' + b2 + ') ) × F(' + a3 + ',' + b3 + ') = F([㉠],' + mD + ') × F(' + a3 + ',' + b3 + ') = [㉡]'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '앞의 두 분수를 먼저 곱하면 $\\frac{' + a1 + '}{' + b1 + '} \\times \\frac{' + a2 + '}{' + b2 + '} = \\frac{' + mN + '}{' + mD + '}$이므로 ㉠ $= ' + mN + '$이고, 여기에 $\\frac{' + a3 + '}{' + b3 + '}$' + H.josa('\\frac{' + a3 + '}{' + b3 + '}', '을를') + ' 곱하면 ㉡ $= \\frac{' + fN + '}{' + fD + '}$이다.'
      };
    }
  });

  // e506c15: p.9 (4)-(5) 세 분수의 곱셈: 한꺼번에 곱하고 약분하여 계산하기
  T.push({
    id: 'e506c15',
    name: '세 분수의 곱셈 - 분모·분자를 한꺼번에 곱해 약분하기',
    pages: [9],
    level: 2,
    gen(R) {
      // a2, a3 이 b2, b3 과 완전히 약분되는 판만: b2 = a3 × j, b3 = a2 × k
      const gcd = (x, y) => y ? gcd(y, x % y) : x;
      const pool = [];
      for (let a2 = 2; a2 <= 9; a2++) for (let a3 = 2; a3 <= 9; a3++) {
        if (gcd(a2, a3) !== 1) continue;
        for (let j = 1; j <= 5; j++) for (let k = 1; k <= 5; k++) {
          const b2 = a3 * j, b3 = a2 * k;
          if (b2 > 18 || b3 > 18 || gcd(a2, b2) !== 1 || gcd(a3, b3) !== 1) continue;
          for (let b1 = 2; b1 <= 7; b1++) for (let a1 = 1; a1 < b1; a1++)
            if (gcd(a1, b1) === 1 && gcd(a1, j * k) === 1) pool.push({ a1, b1, a2, b2, a3, b3, d2Red: j, d3Red: k });
        }
      }
      const it = R.pick(pool);
      const ans = fracStr(it.a1 * it.a2 * it.a3, it.b1 * it.b2 * it.b3);
      const correct = fracChoiceTriple('$' + it.d2Red + '$', '$' + it.d3Red + '$', ans);
      const wFracs = wrongFracs(R, it.a1 * it.a2 * it.a3, it.b1 * it.b2 * it.b3);
      const wrongs = [
        fracChoiceTriple('$' + it.d2Red + '$', '$' + it.d3Red + '$', wFracs[0]),
        fracChoiceTriple('$' + it.d2Red + '$', '$' + (it.d3Red + 1) + '$', wFracs[1]),
        fracChoiceTriple('$' + (it.d2Red + 1) + '$', '$' + it.d3Red + '$', ans),
        fracChoiceTriple('$' + it.b2 + '$', '$' + it.b3 + '$', wFracs[2]),
        fracChoiceTriple('$' + it.d3Red + '$', '$' + it.d2Red + '$', wFracs[0])
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '곱을 구하는 과정에서 약분하여 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracCalcE182H',
          input: {
            mode: 'calc',
            tokens: [
              'F(' + it.a1 + ',' + it.b1 + ') × F(' + it.a2 + ',' + it.b2 + ') × F(' + it.a3 + ',' + it.b3 + ') = BIGF(' + it.a1 + '_×_S(' + it.a2 + ',1,t)_×_S(' + it.a3 + ',1,t)|' + it.b1 + '_×_S(' + it.b2 + ',[㉠],b)_×_S(' + it.b3 + ',[㉡],b)) = [㉢]'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '분자와 분모를 약분하면 ㉠ $= ' + it.d2Red + '$, ㉡ $= ' + it.d3Red + '$이므로 계산 결과는 ㉢ $= ' + ans.replace(/\$/g, '') + '$이다.'
      };
    }
  });

  // 로컬 보정(입력만): 긴 한 줄 식은 괄호 단계를 빼고 두 줄로
  T.forEach(t => { if (t.id !== 'e506c14') return; const g = t.gen; t.gen = R => { const r = g(R), I = r.figure.input; const p = I.tokens[0].split(' = '); I.mode = 'box'; I.style = 'rounded'; I.lines = [p[0], '= ' + p.slice(2).join(' = ')]; delete I.tokens; return r; }; });
  return {
    unit: 'e506c',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e506c',e)}}
