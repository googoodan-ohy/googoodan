// ---- e202d
if(!CALLS['e202d']){CALLS['e202d']=1;try{
function escXe202d(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function drawBoxe202d(x, y, w, h, label, rx) {
  const r = rx || 4;
  const s = String(label == null ? '' : label);
  const isBlank = !s || s === '□';
  const fill = isBlank ? '#FFFFFF' : '#D9F0E9';
  let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="#176E5C" stroke-width="1.8"/>`;
  if (s && s !== '□') {
    out += `<text x="${x + w / 2}" y="${y + h / 2 + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(s)}</text>`;
  }
  return out;
}

/** drawArcPartWholee202d(input) : 수직선 위아래 점선 호로 부분-전체를 나타내고 아래 덧셈·뺄셈식을 그린다 (2, 8쪽)
 *  input: { mode:'add'|'sub', total:65|'[㉠]', left:28|'[㉠]', right:'[㉠]'|15, eq:'28 + [㉡] = 65' } */
function drawArcPartWholee202d(input) {
  const mode = input.mode || 'add';
  const W = 280, H = 148;
  const xL = 30, xR = 250, xM = 145;
  const yLine = 54;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  const renderLabel = (val, cx, cy) => {
    const s = String(val);
    const m = s.match(/^\[(.*)\]$/);
    if (m) return drawBoxe202d(cx - 21, cy - 15, 42, 30, m[1], 4);
    if (s === '□' || s === '') return drawBoxe202d(cx - 21, cy - 15, 42, 30, '□', 4);
    return `<rect x="${cx - 18}" y="${cy - 12}" width="36" height="24" fill="#FFFFFF"/>` +
      `<text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(s)}</text>`;
  };

  if (mode === 'add') {
    svg += `<path d="M ${xL} ${yLine} Q ${(xL + xM) / 2} 14 ${xM} ${yLine}" fill="none" stroke="#176E5C" stroke-width="1.6" stroke-dasharray="3,3"/>`;
    svg += `<path d="M ${xM} ${yLine} Q ${(xM + xR) / 2} 14 ${xR} ${yLine}" fill="none" stroke="#176E5C" stroke-width="1.6" stroke-dasharray="3,3"/>`;
    svg += `<path d="M ${xL} ${yLine} Q ${(xL + xR) / 2} 96 ${xR} ${yLine}" fill="none" stroke="#176E5C" stroke-width="1.6" stroke-dasharray="3,3"/>`;
    svg += `<polygon points="${xR},${yLine} ${xR - 8},${yLine - 6} ${xR - 5},${yLine - 1}" fill="#176E5C"/>`;
    svg += `<polygon points="${xR},${yLine} ${xR - 8},${yLine + 6} ${xR - 5},${yLine + 1}" fill="#176E5C"/>`;
    svg += renderLabel(input.left, (xL + xM) / 2, 26);
    svg += renderLabel(input.right, (xM + xR) / 2, 26);
    svg += renderLabel(input.total, (xL + xR) / 2, 78);
  } else {
    svg += `<path d="M ${xL} ${yLine} Q ${(xL + xR) / 2} 12 ${xR} ${yLine}" fill="none" stroke="#176E5C" stroke-width="1.6" stroke-dasharray="3,3"/>`;
    svg += `<path d="M ${xL} ${yLine} Q ${(xL + xM) / 2} 94 ${xM} ${yLine}" fill="none" stroke="#176E5C" stroke-width="1.6" stroke-dasharray="3,3"/>`;
    svg += `<path d="M ${xR} ${yLine} Q ${(xM + xR) / 2} 94 ${xM} ${yLine}" fill="none" stroke="#ED764B" stroke-width="1.6" stroke-dasharray="3,3"/>`;
    svg += `<polygon points="${xM},${yLine} ${xM + 8},${yLine + 6} ${xM + 5},${yLine + 1}" fill="#ED764B"/>`;
    svg += renderLabel(input.total, (xL + xR) / 2, 24);
    svg += renderLabel(input.left, (xL + xM) / 2, 78);
    svg += renderLabel(input.right, (xM + xR) / 2, 78);
  }

  svg += `<line x1="${xL}" y1="${yLine}" x2="${xR}" y2="${yLine}" stroke="#1B3A5B" stroke-width="2"/>`;
  svg += `<line x1="${xL}" y1="${yLine - 8}" x2="${xL}" y2="${yLine + 8}" stroke="#1B3A5B" stroke-width="2"/>`;
  svg += `<line x1="${xM}" y1="${yLine - 6}" x2="${xM}" y2="${yLine + 6}" stroke="#1B3A5B" stroke-width="2"/>`;
  svg += `<line x1="${xR}" y1="${yLine - 8}" x2="${xR}" y2="${yLine + 8}" stroke="#1B3A5B" stroke-width="2"/>`;

  if (input.eq) {
    const tokens = String(input.eq).trim().split(/\s+/);
    const items = tokens.map(t => {
      const m = t.match(/^\[(.*)\]$/);
      if (m) return { box: true, label: m[1], w: 40 };
      if (t === '□') return { box: true, label: '□', w: 40 };
      return { box: false, text: t, w: t.length * 11 + 8 };
    });
    const totalW = items.reduce((s, it) => s + it.w, 0) + (items.length - 1) * 4;
    let curX = (W - totalW) / 2;
    const eqY = 122;
    for (const it of items) {
      if (it.box) {
        svg += drawBoxe202d(curX, eqY - 16, it.w, 30, it.label, 4);
      } else {
        svg += `<text x="${curX + it.w / 2}" y="${eqY + 5}" text-anchor="middle" font-size="17" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(it.text)}</text>`;
      }
      curX += it.w + 4;
    }
  }

  svg += `</svg>`;
  return svg;
}

/** drawFunnelMachinee202d(input) : 위 입구와 아래 출구가 달린 연산 상자 그림을 그린다 (4, 10쪽)
 *  input: { top:42, op:'+', blank:'□', bottom:60 } */
function drawFunnelMachinee202d(input) {
  const W = 210, H = 144;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<text x="77" y="22" text-anchor="middle" font-size="17" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(input.top)}</text>`;
  svg += `<path d="M 77 27 L 77 41 M 72 36 L 77 42 L 82 36" fill="none" stroke="#ED764B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  svg += `<path d="M 63 32 L 67 44 L 46 44 Q 36 44 36 54 L 36 86 Q 36 96 46 96 L 122 96 L 118 108 M 140 108 L 136 96 L 164 96 Q 174 96 174 86 L 174 54 Q 174 44 164 44 L 87 44 L 91 32" fill="#D9F0E9" stroke="#176E5C" stroke-width="2" stroke-linejoin="round"/>`;
  svg += `<text x="80" y="76" text-anchor="middle" font-size="20" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(input.op)}</text>`;
  svg += drawBoxe202d(94, 54, 44, 32, input.blank || '□', 4);
  svg += `<path d="M 129 98 L 129 112 M 124 107 L 129 113 L 134 107" fill="none" stroke="#ED764B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  svg += `<text x="129" y="133" text-anchor="middle" font-size="17" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(input.bottom)}</text>`;
  svg += `</svg>`;
  return svg;
}

/** drawHeartRelStepse202d(input) : 하트(♥) 기호가 들어간 뺄셈식과 관계식 빈칸을 그린다 (5쪽)
 *  input: { line1:'54 − ♥ = 35', line2:'54 − [㉠] = ♥ , ♥ = [㉡]' } */
function drawHeartRelStepse202d(input) {
  const W = 290, H = 92;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<rect x="10" y="8" width="${W - 20}" height="${H - 16}" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;

  const renderTokens = (str, startX, y, withArrow) => {
    let x = startX;
    if (withArrow) {
      svg += `<path d="M ${x} ${y} L ${x + 12} ${y} M ${x + 8} ${y - 4} L ${x + 13} ${y} L ${x + 8} ${y + 4}" fill="none" stroke="#176E5C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
      x += 20;
    }
    const tokens = String(str).trim().split(/\s+/);
    for (const t of tokens) {
      const m = t.match(/^\[(.*)\]$/);
      if (m || t === '□') {
        const lbl = m ? m[1] : '□';
        svg += drawBoxe202d(x, y - 15, 38, 28, lbl, 4);
        x += 43;
      } else if (t === '♥') {
        svg += `<text x="${x + 9}" y="${y + 6}" text-anchor="middle" font-size="18" font-weight="700" fill="#ED764B" font-family="sans-serif">♥</text>`;
        x += 22;
      } else {
        const w = t === ',' ? 10 : t.length * 10 + 8;
        svg += `<text x="${x + w / 2}" y="${y + 6}" text-anchor="middle" font-size="17" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(t)}</text>`;
        x += w + 2;
      }
    }
  };

  renderTokens(input.line1, 24, 32, false);
  renderTokens(input.line2, 24, 66, true);
  svg += `</svg>`;
  return svg;
}

/** drawMixStepTreee202d(input) : 세 수의 혼합 계산 순서 화살표와 단계별 빈칸 3개를 그린다 (11쪽)
 *  input: { a:28, op1:'+', b:42, op2:'−', c:33, blanks:['㉠','㉡','㉢'] } */
function drawMixStepTreee202d(input) {
  const W = 270, H = 142;
  const b = input.blanks || ['㉠', '㉡', '㉢'];
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  const xA = 34, xOp1 = 57, xB = 80, xOp2 = 105, xC = 130, xEq = 154, xBox3 = 168;
  const yEq = 28;

  svg += `<text x="${xA}" y="${yEq}" text-anchor="middle" font-size="18" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(input.a)}</text>`;
  svg += `<text x="${xOp1}" y="${yEq}" text-anchor="middle" font-size="18" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(input.op1)}</text>`;
  svg += `<text x="${xB}" y="${yEq}" text-anchor="middle" font-size="18" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(input.b)}</text>`;
  svg += `<text x="${xOp2}" y="${yEq}" text-anchor="middle" font-size="18" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(input.op2)}</text>`;
  svg += `<text x="${xC}" y="${yEq}" text-anchor="middle" font-size="18" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202d(input.c)}</text>`;
  svg += `<text x="${xEq}" y="${yEq}" text-anchor="middle" font-size="18" font-weight="700" fill="#1B3A5B" font-family="sans-serif">=</text>`;
  svg += drawBoxe202d(xBox3, 10, 44, 30, b[2], 4);

  svg += `<path d="M ${xA} 36 L ${xA} 44 L ${xB} 44 L ${xB} 36" fill="none" stroke="#ED764B" stroke-width="1.6"/>`;
  svg += `<line x1="${(xA + xB) / 2}" y1="44" x2="${(xA + xB) / 2}" y2="54" stroke="#ED764B" stroke-width="1.6"/>`;
  svg += drawBoxe202d(35, 54, 44, 30, b[0], 4);

  svg += `<path d="M 57 84 L 57 94 L ${xC} 94 L ${xC} 36" fill="none" stroke="#176E5C" stroke-width="1.6"/>`;
  svg += `<line x1="93" y1="94" x2="93" y2="104" stroke="#176E5C" stroke-width="1.6"/>`;
  svg += drawBoxe202d(71, 104, 44, 30, b[1], 4);

  svg += `<path d="M 115 119 L 190 119 L 190 45" fill="none" stroke="#ED764B" stroke-width="1.6"/>`;
  svg += `<polygon points="190,41 186,48 194,48" fill="#ED764B"/>`;

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawArcPartWholee202d,
  drawFunnelMachinee202d,
  drawHeartRelStepse202d,
  drawMixStepTreee202d
};

REGISTER((function (H) {
  const T = [];

  function pickAddCarry(R) {
    while (true) {
      const a1 = R.int(1, 7), a0 = R.int(1, 9);
      const b1 = R.int(1, 7), b0 = R.int(10 - a0, 9);
      const a = a1 * 10 + a0, b = b1 * 10 + b0, c = a + b;
      if (c <= 96) return { a, b, c };
    }
  }

  // e202d01: 1쪽, 3쪽 - 받아올림이 있는 두 자리 수 덧셈식 완성하기 (a + □ = c)
  T.push({
    id: 'e202d01',
    name: '받아올림이 있는 두 자리 수 덧셈식 완성하기',
    pages: [1, 3],
    level: 2,
    gen(R) {
      const { a, b, c } = pickAddCarry(R);
      return {
        question: `□ 안에 알맞은 수를 쓰세요.\n$${a}+\\text{□}=${c}$`,
        answer: b,
        solution: `$${a}+\\text{□}=${c}$에서 $\\text{□}=${c}-${a}=${b}$이다.`
      };
    }
  });

  // e202d02: 2쪽 - 수직선 점선 호 그림을 보고 덧셈식 완성하기
  T.push({
    id: 'e202d02',
    name: '수직선 그림을 보고 덧셈식 완성하기',
    pages: [2],
    level: 2,
    gen(R) {
      const { a, b, c } = pickAddCarry(R);
      const blankRight = R.int(0, 1) === 0;
      const ans = blankRight ? b : a;
      const known = blankRight ? a : b;
      const fig = blankRight
        ? { mode: 'add', total: c, left: a, right: '[㉠]', eq: `${a} + [㉡] = ${c}` }
        : { mode: 'add', total: c, left: '[㉠]', right: b, eq: `[㉡] + ${b} = ${c}` };
      const wrongs = [ans + 10, ans - 10, ans + 1, ans - 1, ans + 2, c - known + 10].filter(v => v >= 11 && v <= 99 && v !== ans);
      const ch = H.choices(R, `${ans}, ${ans}`, wrongs.map(w => `${w}, ${w}`));
      return {
        question: `그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: { tool: 'drawArcPartWholee202d', input: fig },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${c}-${known}=${ans}$이므로 ㉠과 ㉡에 알맞은 수는 모두 $${ans}$이다.`
      };
    }
  });

  // e202d03: 4쪽 - 연산 상자 그림에서 더하는 수 구하기
  T.push({
    id: 'e202d03',
    name: '연산 상자에서 더하는 수 구하기',
    pages: [4],
    level: 2,
    gen(R) {
      const { a, b, c } = pickAddCarry(R);
      return {
        question: `그림을 보고 □ 안에 알맞은 수를 쓰세요.`,
        figure: { tool: 'drawFunnelMachinee202d', input: { top: a, op: '+', blank: '□', bottom: c } },
        answer: b,
        solution: `$${a}+\\text{□}=${c}$이므로 $\\text{□}=${c}-${a}=${b}$이다.`
      };
    }
  });

  // e202d04: 5쪽 (1)~(6) - 덧셈과 뺄셈의 관계로 빼는 수(♥) 구하기
  T.push({
    id: 'e202d04',
    name: '덧셈과 뺄셈의 관계로 빼는 수 구하기',
    pages: [5],
    level: 2,
    gen(R) {
      const { a: b, b: c, c: a } = pickAddCarry(R);
      const pairStr = (x, y) => `${x}, ${y}`;
      const correct = pairStr(c, b);
      const cand = [
        pairStr(c, b + 10),
        pairStr(c, b - 10),
        pairStr(b, c),
        pairStr(c, b + 1),
        pairStr(c, b - 1),
        pairStr(a, b)
      ];
      const ch = H.choices(R, correct, cand);
      return {
        question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawHeartRelStepse202d',
          input: {
            line1: `${a} − ♥ = ${c}`,
            line2: `${a} − [㉠] = ♥ , ♥ = [㉡]`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a}-♥=${c}$에서 $${a}-${c}=♥$이므로 ㉠은 $${c}$, ㉡은 $${a}-${c}=${b}$이다.`
      };
    }
  });

  // e202d05: 5쪽 (7)~(10) - 덧셈과 뺄셈의 관계로 빼지는 수(♥) 구하기
  T.push({
    id: 'e202d05',
    name: '덧셈과 뺄셈의 관계로 빼지는 수 구하기',
    pages: [5],
    level: 2,
    gen(R) {
      const { a: b, b: c, c: a } = pickAddCarry(R);
      const pairStr = (x, y) => `${x}, ${y}`;
      const correct = pairStr(c, a);
      const cand = [
        pairStr(c, a - 10),
        pairStr(c, a + 10),
        pairStr(a, c),
        pairStr(c, a + 1),
        pairStr(c, a - 1),
        pairStr(b, a)
      ];
      const ch = H.choices(R, correct, cand);
      return {
        question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawHeartRelStepse202d',
          input: {
            line1: `♥ − ${b} = ${c}`,
            line2: `${b} + [㉠] = ♥ , ♥ = [㉡]`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$♥-${b}=${c}$에서 $${b}+${c}=♥$이므로 ㉠은 $${c}$, ㉡은 $${b}+${c}=${a}$이다.`
      };
    }
  });

  // e202d06: 6, 7, 9쪽 (1)~(10) - 받아내림이 있는 뺄셈식에서 빼는 수 구하기 (a - □ = c)
  T.push({
    id: 'e202d06',
    name: '받아내림이 있는 뺄셈식에서 빼는 수 구하기',
    pages: [6, 7, 9],
    level: 2,
    gen(R) {
      const { a: b, b: c, c: a } = pickAddCarry(R);
      return {
        question: `□ 안에 알맞은 수를 쓰세요.\n$${a}-\\text{□}=${c}$`,
        answer: b,
        solution: `$${a}-\\text{□}=${c}$에서 $\\text{□}=${a}-${c}=${b}$이다.`
      };
    }
  });

  // e202d07: 6, 7, 9쪽 (11)~(20) - 받아내림이 있는 뺄셈식에서 빼지는 수 구하기 (□ - b = c)
  T.push({
    id: 'e202d07',
    name: '받아내림이 있는 뺄셈식에서 빼지는 수 구하기',
    pages: [6, 7, 9],
    level: 2,
    gen(R) {
      const { a: b, b: c, c: a } = pickAddCarry(R);
      return {
        question: `□ 안에 알맞은 수를 쓰세요.\n$\\text{□}-${b}=${c}$`,
        answer: a,
        solution: `$\\text{□}-${b}=${c}$에서 $\\text{□}=${b}+${c}=${a}$이다.`
      };
    }
  });

  // e202d08: 8쪽 - 수직선 점선 호 그림을 보고 뺄셈식 완성하기
  T.push({
    id: 'e202d08',
    name: '수직선 그림을 보고 뺄셈식 완성하기',
    pages: [8],
    level: 2,
    gen(R) {
      const { a: b, b: c, c: a } = pickAddCarry(R);
      const findSubtrahend = R.int(0, 1) === 0;
      const ans = findSubtrahend ? b : a;
      const fig = findSubtrahend
        ? { mode: 'sub', total: a, left: c, right: '[㉠]', eq: `${a} − [㉡] = ${c}` }
        : { mode: 'sub', total: '[㉠]', left: c, right: b, eq: `[㉡] − ${b} = ${c}` };
      const wrongs = [ans + 10, ans - 10, ans + 1, ans - 1, ans + 2, ans - 2].filter(v => v >= 11 && v <= 99 && v !== ans);
      const ch = H.choices(R, `${ans}, ${ans}`, wrongs.map(w => `${w}, ${w}`));
      return {
        question: `그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: { tool: 'drawArcPartWholee202d', input: fig },
        choices: ch.choices,
        answer: ch.answer,
        solution: findSubtrahend
          ? `$${a}-${c}=${b}$이므로 ㉠과 ㉡에 알맞은 수는 모두 $${b}$이다.`
          : `$${c}+${b}=${a}$이므로 ㉠과 ㉡에 알맞은 수는 모두 $${a}$이다.`
      };
    }
  });

  // e202d09: 10쪽 - 연산 상자 그림에서 빼는 수 구하기
  T.push({
    id: 'e202d09',
    name: '연산 상자에서 빼는 수 구하기',
    pages: [10],
    level: 2,
    gen(R) {
      const { a: b, b: c, c: a } = pickAddCarry(R);
      return {
        question: `그림을 보고 □ 안에 알맞은 수를 쓰세요.`,
        figure: { tool: 'drawFunnelMachinee202d', input: { top: a, op: '−', blank: '□', bottom: c } },
        answer: b,
        solution: `$${a}-\\text{□}=${c}$이므로 $\\text{□}=${a}-${c}=${b}$이다.`
      };
    }
  });

  function pickThreeMix(R, ops) {
    while (true) {
      const [op1, op2] = ops || R.pick([['+', '-'], ['-', '+'], ['+', '+'], ['-', '-']]);
      const a = R.int(15, 92);
      const b = R.int(13, 65);
      if (op1 === '+' && (a % 10) + (b % 10) < 10) continue;
      if (op1 === '-' && ((a % 10) >= (b % 10) || a - b < 14)) continue;
      const m = op1 === '+' ? a + b : a - b;
      if (m < 14 || m > 95) continue;
      const c = R.int(13, 67);
      if (op2 === '+' && (m % 10) + (c % 10) < 10) continue;
      if (op2 === '-' && ((m % 10) >= (c % 10) || m - c < 12)) continue;
      const res = op2 === '+' ? m + c : m - c;
      if (res >= 12 && res <= 96) return { a, b, c, op1, op2, m, res };
    }
  }

  // e202d10: 11쪽 - 세 수의 혼합 계산 순서에 따라 단계별 빈칸 채우기
  T.push({
    id: 'e202d10',
    name: '세 수의 혼합 계산 단계별 빈칸 채우기',
    pages: [11],
    level: 3,
    gen(R) {
      const ops = R.pick([['+', '-'], ['-', '+']]);
      const { a, b, c, op1, op2, m, res } = pickThreeMix(R, ops);
      const fmt = (x, y, z) => `${x}, ${y}, ${z}`;
      const correct = fmt(m, res, res);
      const cand = [
        fmt(m + 10, res + 10, res + 10),
        fmt(m - 10, res - 10, res - 10),
        fmt(m, res + 10, res + 10),
        fmt(m, res - 10, res - 10),
        fmt(m, res + 1, res + 1),
        fmt(m + 1, res + 1, res + 1)
      ];
      const ch = H.choices(R, correct, cand);
      return {
        question: `계산 순서에 맞게 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawMixStepTreee202d',
          input: {
            a,
            op1: op1 === '-' ? '−' : '+',
            b,
            op2: op2 === '-' ? '−' : '+',
            c,
            blanks: ['㉠', '㉡', '㉢']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `앞에서부터 차례로 계산하면 $${a}${op1}${b}=${m}$이므로 ㉠은 $${m}$이고, $${m}${op2}${c}=${res}$이므로 ㉡과 ㉢은 모두 $${res}$이다.`
      };
    }
  });

  // e202d11: 12, 13쪽 - 세 수의 덧셈과 뺄셈 혼합 계산하기
  T.push({
    id: 'e202d11',
    name: '세 수의 덧셈과 뺄셈 혼합 계산',
    pages: [12, 13],
    level: 3,
    gen(R) {
      const { a, b, c, op1, op2, m, res } = pickThreeMix(R);
      return {
        question: `다음을 계산하세요.\n$${a}${op1}${b}${op2}${c}=\\text{□}$`,
        answer: res,
        solution: `앞에서부터 차례로 계산하면 $${a}${op1}${b}=${m}$, $${m}${op2}${c}=${res}$이다.`
      };
    }
  });

  // e202d12: 14쪽 - 화살표 연산으로 세 수의 혼합 계산하기
  T.push({
    id: 'e202d12',
    name: '화살표 연산으로 세 수의 혼합 계산하기',
    pages: [14],
    level: 3,
    gen(R) {
      const { a, b, c, op1, op2, m, res } = pickThreeMix(R);
      return {
        question: `그림을 보고 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawThreeCalcE37H',
          input: {
            mode: 'flowArc',
            start: a,
            op1: (op1 === '-' ? '−' : '+') + b,
            op2: (op2 === '-' ? '−' : '+') + c,
            blank: '□'
          }
        },
        answer: res,
        solution: `$${a}${op1}${b}=${m}$이고, $${m}${op2}${c}=${res}$이므로 □ 안에 알맞은 수는 $${res}$이다.`
      };
    }
  });

  // 로컬 보정: 아르곤 수리 도구(Fix2)로 바꿔 씀
  T.forEach(t => { if (!['e202d03', 'e202d09'].includes(t.id)) return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && ['drawAngleBasicE114HFix2', 'drawBigNumFlowE110HFix2', 'drawChuteDecE405DFix2', 'drawDecVertE143HFix2', 'drawDivBoxE160HFix2', 'drawDivMachineE120HFix2', 'drawFracBoxE134HFix2', 'drawFunnelMachinee202dFix2', 'drawGridAdd10e405aFix2', 'drawLadderE160HFix2', 'drawLongDivE94HFix2', 'drawPairPillE401AFix2', 'drawPlaceBlanksE505aFix2', 'drawStepEqe404aFix2', 'drawVertCalcE117HFix2'].includes(f.tool + 'Fix2')) f.tool += 'Fix2'; return r; }; });
  return {
    unit: 'e202d',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e202d',e)}}
