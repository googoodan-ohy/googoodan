// ---- e501b
if(!CALLS['e501b']){CALLS['e501b']=1;try{
/**
 * drawStepTreee501b(input) : 혼합 계산의 단계별 순서 가지와 빈칸 상자 및 등호 화살표를 그린다.
 * 필드:
 *   - tokens: string[] (등호 왼쪽의 수·기호·괄호 토큰 배열. 예: ['66','÷','(','15','−','4',')','+','17'])
 *   - steps: { from: number|string, to: number|string, box: string }[]
 *            (from, to는 토큰 인덱스 또는 's0','s1','s2' 같은 이전 단계 참조, box는 상자 안 문자열 '㉠','㉡' 등)
 *   - rhsBox: string (등호 오른쪽 최종 상자 안 문자열. 예: '㉣')
 * 예시:
 *   { tokens:['66','÷','(','15','−','4',')','+','17'],
 *     steps:[{from:3,to:5,box:'㉠'},{from:0,to:'s0',box:'㉡'},{from:'s1',to:8,box:'㉢'}],
 *     rhsBox:'㉣' }
 */
function drawStepTreee501b(input) {
  const tokens = input.tokens || [];
  const steps = input.steps || [];
  const rhsBox = input.rhsBox || '□';

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const charW = (t) => {
    const s = String(t);
    if (s === '(' || s === ')') return 11;
    if (s === '+' || s === '−' || s === '-' || s === '×' || s === '÷' || s === '=') return 18;
    return Math.max(18, s.length * 11 + 6);
  };

  const gap = 3;
  const xs = [];
  let curX = 14;
  for (let i = 0; i < tokens.length; i++) {
    const w = charW(tokens[i]);
    xs.push(curX + w / 2);
    curX += w + gap;
  }
  const eqX = curX + 10;
  const rhsW = 34, rhsH = 26;
  const rhsX = eqX + 14 + rhsW / 2;
  const totalRight = rhsX + rhsW / 2 + 14;

  const W = Math.min(340, Math.max(240, Math.ceil(totalRight)));
  const shiftX = (W - totalRight + 14) / 2 - 7;
  for (let i = 0; i < xs.length; i++) xs[i] += shiftX;
  const eqX2 = eqX + shiftX;
  const rhsX2 = rhsX + shiftX;

  const topY = 26;
  const tokenBottomY = 36;
  const stepH = 44;
  const boxW = 32, boxH = 24;
  const lastStepIdx = steps.length - 1;
  const H = topY + 20 + steps.length * stepH + 14;

  const stepPos = [];
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // Tokens
  for (let i = 0; i < tokens.length; i++) {
    const t = String(tokens[i]).replace(/-/g, '−');
    svg += '<text x="' + xs[i].toFixed(1) + '" y="' + topY + '" text-anchor="middle" dominant-baseline="central" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">' + esc(t) + '</text>';
  }
  svg += '<text x="' + eqX2.toFixed(1) + '" y="' + topY + '" text-anchor="middle" dominant-baseline="central" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">=</text>';

  // RHS box
  const rbx = rhsX2 - rhsW / 2, rby = topY - rhsH / 2;
  svg += '<rect x="' + rbx.toFixed(1) + '" y="' + rby.toFixed(1) + '" width="' + rhsW + '" height="' + rhsH + '" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
  if (rhsBox && rhsBox !== '□') {
    svg += '<text x="' + rhsX2.toFixed(1) + '" y="' + topY + '" text-anchor="middle" dominant-baseline="central" font-family="sans-serif" font-size="15" font-weight="bold" fill="#E2553A">' + esc(rhsBox) + '</text>';
  }

  const getAnchor = (ref) => {
    if (typeof ref === 'string' && ref.startsWith('s')) {
      const idx = parseInt(ref.slice(1), 10);
      return stepPos[idx];
    }
    const idx = Number(ref);
    return { x: xs[idx], y: tokenBottomY };
  };

  for (let i = 0; i < steps.length; i++) {
    const st = steps[i];
    const a1 = getAnchor(st.from);
    const a2 = getAnchor(st.to);
    const joinY = topY + 18 + i * stepH;
    const midX = (a1.x + a2.x) / 2;
    const boxTopY = joinY;
    const boxBotY = boxTopY + boxH;

    // Bracket lines from a1 and a2 down to joinY
    svg += '<path d="M ' + a1.x.toFixed(1) + ' ' + a1.y.toFixed(1) + ' L ' + a1.x.toFixed(1) + ' ' + joinY.toFixed(1) + ' L ' + a2.x.toFixed(1) + ' ' + joinY.toFixed(1) + ' L ' + a2.x.toFixed(1) + ' ' + a2.y.toFixed(1) + '" fill="none" stroke="#ED764B" stroke-width="1.5"/>';

    // Box centered at midX, top at joinY
    const bx = midX - boxW / 2;
    svg += '<rect x="' + bx.toFixed(1) + '" y="' + boxTopY.toFixed(1) + '" width="' + boxW + '" height="' + boxH + '" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
    if (st.box && st.box !== '□') {
      svg += '<text x="' + midX.toFixed(1) + '" y="' + (boxTopY + boxH / 2).toFixed(1) + '" text-anchor="middle" dominant-baseline="central" font-family="sans-serif" font-size="15" font-weight="bold" fill="#E2553A">' + esc(st.box) + '</text>';
    }

    stepPos.push({ x: midX, y: boxBotY });

    // If last step, draw arrow from right of box to bottom of RHS box
    if (i === lastStepIdx) {
      const startX = midX + boxW / 2;
      const startY = boxTopY + boxH / 2;
      const endX = rhsX2;
      const endY = rby + rhsH + 2;
      svg += '<path d="M ' + startX.toFixed(1) + ' ' + startY.toFixed(1) + ' L ' + endX.toFixed(1) + ' ' + startY.toFixed(1) + ' L ' + endX.toFixed(1) + ' ' + (endY + 4).toFixed(1) + '" fill="none" stroke="#ED764B" stroke-width="1.5"/>';
      svg += '<polygon points="' + endX.toFixed(1) + ',' + endY.toFixed(1) + ' ' + (endX - 4).toFixed(1) + ',' + (endY + 7).toFixed(1) + ' ' + (endX + 4).toFixed(1) + ',' + (endY + 7).toFixed(1) + '" fill="#ED764B"/>';
    }
  }

  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawStepTreee501b: function (input) { return drawStepTreee501b(input); }
};

REGISTER((function (H) {
  const T = [];

  // e501b01: p.1 ( )가 있는 덧셈, 뺄셈, 나눗셈이 섞여 있는 혼합 계산 - 순서 빈칸 채우기
  T.push({
    id: 'e501b01',
    name: '( )가 있는 덧셈, 뺄셈, 나눗셈의 혼합 계산 - 빈칸 채우기',
    pages: [1],
    level: 2,
    gen(R) {
      const pattern = R.int(1, 5);
      let tokens, steps, s1, s2, s3, tex;

      if (pattern === 1) {
        // A ÷ (B − C) + D (예: 66 ÷ (15 - 4) + 17)
        s1 = R.int(3, 12);
        const C = R.int(3, 19);
        const B = C + s1;
        s2 = R.int(3, 9);
        const A = s1 * s2;
        const D = R.int(11, 29);
        s3 = s2 + D;
        tokens = [String(A), '÷', '(', String(B), '−', String(C), ')', '+', String(D)];
        steps = [
          { from: 3, to: 5, box: '㉠' },
          { from: 0, to: 's0', box: '㉡' },
          { from: 's1', to: 8, box: '㉢' }
        ];
        tex = `$${A} \\div (${B} - ${C}) + ${D}$`;
      } else if (pattern === 2) {
        // A − (B + C) ÷ D (예: 47 - (16 + 8) ÷ 3)
        const D = R.int(3, 7);
        s2 = R.int(4, 12);
        s1 = D * s2;
        const B = R.int(6, s1 - 4);
        const C = s1 - B;
        const A = R.int(s2 + 12, 55);
        s3 = A - s2;
        tokens = [String(A), '−', '(', String(B), '+', String(C), ')', '÷', String(D)];
        steps = [
          { from: 3, to: 5, box: '㉠' },
          { from: 's0', to: 8, box: '㉡' },
          { from: 0, to: 's1', box: '㉢' }
        ];
        tex = `$${A} - (${B} + ${C}) \\div ${D}$`;
      } else if (pattern === 3) {
        // A + (B − C) ÷ D (예: 24 + (48 - 6) ÷ 3)
        const D = R.int(3, 7);
        s2 = R.int(6, 15);
        s1 = D * s2;
        const C = R.int(4, 15);
        const B = s1 + C;
        const A = R.int(12, 35);
        s3 = A + s2;
        tokens = [String(A), '+', '(', String(B), '−', String(C), ')', '÷', String(D)];
        steps = [
          { from: 3, to: 5, box: '㉠' },
          { from: 's0', to: 8, box: '㉡' },
          { from: 0, to: 's1', box: '㉢' }
        ];
        tex = `$${A} + (${B} - ${C}) \\div ${D}$`;
      } else if (pattern === 4) {
        // (A − B) ÷ C + D (예: (51 - 15) ÷ 3 + 27)
        const C = R.int(3, 7);
        s2 = R.int(6, 15);
        s1 = C * s2;
        const B = R.int(8, 25);
        const A = s1 + B;
        const D = R.int(12, 32);
        s3 = s2 + D;
        tokens = ['(', String(A), '−', String(B), ')', '÷', String(C), '+', String(D)];
        steps = [
          { from: 1, to: 3, box: '㉠' },
          { from: 's0', to: 6, box: '㉡' },
          { from: 's1', to: 8, box: '㉢' }
        ];
        tex = `$(${A} - ${B}) \\div ${C} + ${D}$`;
      } else {
        // A + B ÷ (C − D) (예: 14 + 80 ÷ (43 - 27))
        s1 = R.int(4, 16);
        const D = R.int(11, 29);
        const C = D + s1;
        s2 = R.int(4, 9);
        const B = s1 * s2;
        const A = R.int(11, 35);
        s3 = A + s2;
        tokens = [String(A), '+', String(B), '÷', '(', String(C), '−', String(D), ')'];
        steps = [
          { from: 5, to: 7, box: '㉠' },
          { from: 2, to: 's0', box: '㉡' },
          { from: 0, to: 's1', box: '㉢' }
        ];
        tex = `$${A} + ${B} \\div (${C} - ${D})$`;
      }

      const correct = `㉠ $${s1}$, ㉡ $${s2}$, ㉢ $${s3}$, ㉣ $${s3}$`;
      const wrongs = [
        `㉠ $${s1}$, ㉡ $${s2}$, ㉢ $${s3 + 2}$, ㉣ $${s3 + 2}$`,
        `㉠ $${s1 + 2}$, ㉡ $${s2}$, ㉢ $${s3}$, ㉣ $${s3}$`,
        `㉠ $${s1}$, ㉡ $${s2 + 1}$, ㉢ $${s3 + 1}$, ㉣ $${s3 + 1}$`,
        `㉠ $${s1}$, ㉡ $${s2 - 1 > 0 ? s2 - 1 : s2 + 3}$, ㉢ $${s3 - 1 > 0 ? s3 - 1 : s3 + 3}$, ㉣ $${s3 - 1 > 0 ? s3 - 1 : s3 + 3}$`,
        `㉠ $${s1 + 1}$, ㉡ $${s2 + 2}$, ㉢ $${s3 + 3}$, ㉣ $${s3 + 3}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '계산 순서에 맞게 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepTreee501b',
          input: { tokens, steps, rhsBox: '㉣' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${tex}에서 $괄호$ 안을 먼저 계산하면 ㉠은 $${s1}$이고, 나눗셈을 계산하면 ㉡은 $${s2}$, 마지막으로 계산하면 ㉢과 ㉣은 $${s3}$이다.`
      };
    }
  });

  // e501b02: p.2 ( )가 있는 덧셈, 뺄셈, 나눗셈이 섞여 있는 혼합 계산 - 식 계산하기
  T.push({
    id: 'e501b02',
    name: '( )가 있는 덧셈, 뺄셈, 나눗셈의 혼합 계산',
    pages: [2],
    level: 2,
    gen(R) {
      const pattern = R.int(1, 7);
      let expr, boxLine, ans, sol;

      if (pattern === 1) {
        // A - (B + C) ÷ D (예: 16 - (12 + 8) ÷ 4)
        const D = R.int(3, 8);
        const q = R.int(3, 12);
        const s1 = D * q;
        const B = R.int(5, s1 - 4);
        const C = s1 - B;
        const A = R.int(q + 6, 48);
        ans = A - q;
        expr = `${A} - (${B} + ${C}) \\div ${D}`;
        boxLine = `${A} − (${B} + ${C}) ÷ ${D} = [□]`;
        sol = `$(${B} + ${C}) = ${s1}$을 먼저 계산한 뒤 $${s1} \\div ${D} = ${q}$을 계산하면 $${A} - ${q} = ${ans}$이다.`;
      } else if (pattern === 2) {
        // (A - B) ÷ C + D (예: (43 - 15) ÷ 7 + 21)
        const C = R.int(3, 8);
        const q = R.int(3, 12);
        const s1 = C * q;
        const B = R.int(11, 42);
        const A = s1 + B;
        const D = R.int(11, 35);
        ans = q + D;
        expr = `(${A} - ${B}) \\div ${C} + ${D}`;
        boxLine = `(${A} − ${B}) ÷ ${C} + ${D} = [□]`;
        sol = `$(${A} - ${B}) = ${s1}$을 먼저 계산한 뒤 $${s1} \\div ${C} = ${q}$을 계산하면 $${q} + ${D} = ${ans}$이다.`;
      } else if (pattern === 3) {
        // A ÷ (B - C) + D (예: 32 ÷ (17 - 13) + 5)
        const s1 = R.int(4, 15);
        const C = R.int(6, 25);
        const B = C + s1;
        const q = R.int(3, 9);
        const A = s1 * q;
        const D = R.int(5, 45);
        ans = q + D;
        expr = `${A} \\div (${B} - ${C}) + ${D}`;
        boxLine = `${A} ÷ (${B} − ${C}) + ${D} = [□]`;
        sol = `$(${B} - ${C}) = ${s1}$을 먼저 계산한 뒤 $${A} \\div ${s1} = ${q}$을 계산하면 $${q} + ${D} = ${ans}$이다.`;
      } else if (pattern === 4) {
        // A ÷ (B + C) - D (예: 56 ÷ (2 + 5) - 3)
        const B = R.int(2, 9);
        const C = R.int(3, 9);
        const s1 = B + C;
        const q = R.int(5, 12);
        const A = s1 * q;
        const D = R.int(2, q - 2);
        ans = q - D;
        expr = `${A} \\div (${B} + ${C}) - ${D}`;
        boxLine = `${A} ÷ (${B} + ${C}) − ${D} = [□]`;
        sol = `$(${B} + ${C}) = ${s1}$을 먼저 계산한 뒤 $${A} \\div ${s1} = ${q}$을 계산하면 $${q} - ${D} = ${ans}$이다.`;
      } else if (pattern === 5) {
        // (A + B) ÷ C - D (예: (25 + 35) ÷ 15 - 2)
        const C = R.int(4, 15);
        const q = R.int(4, 11);
        const s1 = C * q;
        const A = R.int(12, s1 - 10);
        const B = s1 - A;
        const D = R.int(2, q - 2);
        ans = q - D;
        expr = `(${A} + ${B}) \\div ${C} - ${D}`;
        boxLine = `(${A} + ${B}) ÷ ${C} − ${D} = [□]`;
        sol = `$(${A} + ${B}) = ${s1}$을 먼저 계산한 뒤 $${s1} \\div ${C} = ${q}$을 계산하면 $${q} - ${D} = ${ans}$이다.`;
      } else if (pattern === 6) {
        // A + B ÷ (C + D) (예: 15 + 56 ÷ (9 + 5))
        const C = R.int(3, 9);
        const D = R.int(3, 9);
        const s1 = C + D;
        const q = R.int(3, 8);
        const B = s1 * q;
        const A = R.int(12, 35);
        ans = A + q;
        expr = `${A} + ${B} \\div (${C} + ${D})`;
        boxLine = `${A} + ${B} ÷ (${C} + ${D}) = [□]`;
        sol = `$(${C} + ${D}) = ${s1}$을 먼저 계산한 뒤 $${B} \\div ${s1} = ${q}$을 계산하면 $${A} + ${q} = ${ans}$이다.`;
      } else {
        // A ÷ B - (C + D) (예: 84 ÷ 2 - (7 + 8))
        const B = R.int(2, 6);
        const q = R.int(18, 42);
        const A = B * q;
        const C = R.int(4, 9);
        const D = R.int(4, 9);
        const s1 = C + D;
        ans = q - s1;
        expr = `${A} \\div ${B} - (${C} + ${D})`;
        boxLine = `${A} ÷ ${B} − (${C} + ${D}) = [□]`;
        sol = `$(${C} + ${D}) = ${s1}$과 $${A} \\div ${B} = ${q}$을 차례로 계산한 뒤 빼면 $${q} - ${s1} = ${ans}$이다.`;
      }

      return {
        question: '다음 식을 계산하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [boxLine] }
        },
        answer: ans,
        solution: sol
      };
    }
  });

  // e501b03: p.3 덧셈, 뺄셈, 곱셈, 나눗셈이 섞여 있는 혼합 계산 ① - 순서 빈칸 채우기
  T.push({
    id: 'e501b03',
    name: '덧셈, 뺄셈, 곱셈, 나눗셈의 혼합 계산 - 빈칸 채우기 (1)',
    pages: [3],
    level: 2,
    gen(R) {
      const pattern = R.int(1, 5);
      let tokens, steps, s1, s2, s3, s4, tex;

      if (pattern === 1) {
        // A × B − C ÷ D + E (예: 12 × 4 - 63 ÷ 7 + 6)
        const A = R.int(6, 15);
        const B = R.int(3, 6);
        s1 = A * B;
        const D = R.int(3, 9);
        s2 = R.int(3, Math.min(12, s1 - 5));
        const C = D * s2;
        s3 = s1 - s2;
        const E = R.int(4, 19);
        s4 = s3 + E;
        tokens = [String(A), '×', String(B), '−', String(C), '÷', String(D), '+', String(E)];
        steps = [
          { from: 0, to: 2, box: '㉠' },
          { from: 4, to: 6, box: '㉡' },
          { from: 's0', to: 's1', box: '㉢' },
          { from: 's2', to: 8, box: '㉣' }
        ];
        tex = `$${A} \\times ${B} - ${C} \\div ${D} + ${E}$`;
      } else if (pattern === 2) {
        // A + B − C ÷ D × E (예: 17 + 23 - 84 ÷ 12 × 3)
        const D = R.int(4, 12);
        s1 = R.int(3, 8);
        const C = D * s1;
        const E = R.int(2, 4);
        s2 = s1 * E;
        const A = R.int(12, 28);
        const B = R.int(Math.max(10, s2 - A + 5), 29);
        s3 = A + B;
        s4 = s3 - s2;
        tokens = [String(A), '+', String(B), '−', String(C), '÷', String(D), '×', String(E)];
        steps = [
          { from: 4, to: 6, box: '㉠' },
          { from: 's0', to: 8, box: '㉡' },
          { from: 0, to: 2, box: '㉢' },
          { from: 's2', to: 's1', box: '㉣' }
        ];
        tex = `$${A} + ${B} - ${C} \\div ${D} \\times ${E}$`;
      } else if (pattern === 3) {
        // A + B ÷ C × D − E (예: 30 + 48 ÷ 6 × 4 - 57)
        const C = R.int(3, 8);
        s1 = R.int(4, 9);
        const B = C * s1;
        const D = R.int(2, 5);
        s2 = s1 * D;
        const A = R.int(18, 38);
        s3 = A + s2;
        const E = R.int(12, s3 - 4);
        s4 = s3 - E;
        tokens = [String(A), '+', String(B), '÷', String(C), '×', String(D), '−', String(E)];
        steps = [
          { from: 2, to: 4, box: '㉠' },
          { from: 's0', to: 6, box: '㉡' },
          { from: 0, to: 's1', box: '㉢' },
          { from: 's2', to: 8, box: '㉣' }
        ];
        tex = `$${A} + ${B} \\div ${C} \\times ${D} - ${E}$`;
      } else if (pattern === 4) {
        // A − B × C ÷ D + E (예: 25 - 14 × 2 ÷ 4 + 33)
        const D = R.int(2, 6);
        const C = R.int(2, 4);
        const k = R.int(2, 5);
        const B = D * k;
        s1 = B * C;
        s2 = s1 / D;
        const A = R.int(s2 + 6, 45);
        s3 = A - s2;
        const E = R.int(11, 35);
        s4 = s3 + E;
        tokens = [String(A), '−', String(B), '×', String(C), '÷', String(D), '+', String(E)];
        steps = [
          { from: 2, to: 4, box: '㉠' },
          { from: 's0', to: 6, box: '㉡' },
          { from: 0, to: 's1', box: '㉢' },
          { from: 's2', to: 8, box: '㉣' }
        ];
        tex = `$${A} - ${B} \\times ${C} \\div ${D} + ${E}$`;
      } else {
        // A ÷ B − C × D + E (예: 87 ÷ 3 - 2 × 7 + 15)
        const B = R.int(3, 6);
        s1 = R.int(18, 32);
        const A = B * s1;
        const C = R.int(2, 5);
        const D = R.int(3, 6);
        s2 = C * D;
        s3 = s1 - s2;
        const E = R.int(8, 25);
        s4 = s3 + E;
        tokens = [String(A), '÷', String(B), '−', String(C), '×', String(D), '+', String(E)];
        steps = [
          { from: 0, to: 2, box: '㉠' },
          { from: 4, to: 6, box: '㉡' },
          { from: 's0', to: 's1', box: '㉢' },
          { from: 's2', to: 8, box: '㉣' }
        ];
        tex = `$${A} \\div ${B} - ${C} \\times ${D} + ${E}$`;
      }

      const correct = `㉠ $${s1}$, ㉡ $${s2}$, ㉢ $${s3}$, ㉣ $${s4}$`;
      const wrongs = [
        `㉠ $${s1}$, ㉡ $${s2}$, ㉢ $${s3 + 2}$, ㉣ $${s4 + 2}$`,
        `㉠ $${s1 + 2}$, ㉡ $${s2}$, ㉢ $${s3}$, ㉣ $${s4}$`,
        `㉠ $${s1}$, ㉡ $${s2 + 1}$, ㉢ $${s3 - 1 > 0 ? s3 - 1 : s3 + 3}$, ㉣ $${s4 - 1 > 0 ? s4 - 1 : s4 + 3}$`,
        `㉠ $${s1}$, ㉡ $${s2}$, ㉢ $${s3}$, ㉣ $${s4 + 4}$`,
        `㉠ $${s1 + 1}$, ㉡ $${s2 + 1}$, ㉢ $${s3 + 1}$, ㉣ $${s4 + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '계산 순서에 맞게 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepTreee501b',
          input: { tokens, steps, rhsBox: '㉣' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${tex}에서 곱셈과 나눗셈을 먼저 계산하고 덧셈과 뺄셈을 앞에서부터 차례로 계산하면 ㉠ $${s1}$, ㉡ $${s2}$, ㉢ $${s3}$, ㉣ $${s4}$이다.`
      };
    }
  });

  // e501b04: p.5 덧셈, 뺄셈, 곱셈, 나눗셈이 섞여 있는 혼합 계산 ② - 순서 트리와 단계 채우기
  T.push({
    id: 'e501b04',
    name: '덧셈, 뺄셈, 곱셈, 나눗셈의 혼합 계산 - 계산 순서와 결과',
    pages: [5],
    level: 2,
    gen(R) {
      const pattern = R.int(1, 5);
      let tokens, steps, eqRows, s1, s2, s3, s4, tex;

      if (pattern === 1) {
        // A - B × C ÷ D + E (예: 25 - 12 × 3 ÷ 4 + 6)
        const D = R.int(3, 6);
        const C = R.int(2, 4);
        const k = R.int(2, 4);
        const B = D * k;
        s1 = B * C;
        s2 = s1 / D;
        const A = R.int(s2 + 6, 45);
        s3 = A - s2;
        const E = R.int(4, 18);
        s4 = s3 + E;
        tokens = [String(A), '-', String(B), '×', String(C), '÷', String(D), '+', String(E)];
        steps = [
          { from: 2, to: 4, label: '①', level: 1 },
          { from: 's0', to: 6, label: '②', level: 2 },
          { from: 0, to: 's1', label: '③', level: 3 },
          { from: 's2', to: 8, label: '④', level: 4 }
        ];
        eqRows = [`${A} - [㉠] ÷ ${D} + ${E}`, `${A} - [㉡] + ${E}`, `[㉢] + ${E}`, `[㉣]`];
        tex = `$${A} - ${B} \\times ${C} \\div ${D} + ${E}$`;
      } else if (pattern === 2) {
        // A + B - C ÷ D × E (예: 32 + 26 - 72 ÷ 6 × 4)
        const D = R.int(4, 9);
        s1 = R.int(4, 12);
        const C = D * s1;
        const E = R.int(2, 4);
        s2 = s1 * E;
        const A = R.int(20, 38);
        const B = R.int(Math.max(12, s2 - A + 5), 32);
        s3 = A + B;
        s4 = s3 - s2;
        tokens = [String(A), '+', String(B), '-', String(C), '÷', String(D), '×', String(E)];
        steps = [
          { from: 4, to: 6, label: '①', level: 1 },
          { from: 's0', to: 8, label: '②', level: 2 },
          { from: 0, to: 2, label: '③', level: 3 },
          { from: 's2', to: 's1', label: '④', level: 4 }
        ];
        eqRows = [`${A} + ${B} - [㉠] × ${E}`, `${A} + ${B} - [㉡]`, `[㉢] - ${s2}`, `[㉣]`];
        tex = `$${A} + ${B} - ${C} \\div ${D} \\times ${E}$`;
      } else if (pattern === 3) {
        // A × B + C ÷ D - E (예: 15 × 4 + 24 ÷ 4 - 32)
        const A = R.int(6, 15);
        const B = R.int(3, 7);
        s1 = A * B;
        const D = R.int(3, 6);
        s2 = R.int(3, 9);
        const C = D * s2;
        s3 = s1 + s2;
        const E = R.int(10, s3 - 5);
        s4 = s3 - E;
        tokens = [String(A), '×', String(B), '+', String(C), '÷', String(D), '-', String(E)];
        steps = [
          { from: 0, to: 2, label: '①', level: 1 },
          { from: 4, to: 6, label: '②', level: 1 },
          { from: 's0', to: 's1', label: '③', level: 2 },
          { from: 's2', to: 8, label: '④', level: 3 }
        ];
        eqRows = [`[㉠] + [㉡] - ${E}`, `[㉢] - ${E}`, `[㉣]`];
        tex = `$${A} \\times ${B} + ${C} \\div ${D} - ${E}$`;
      } else if (pattern === 4) {
        // A × B - C ÷ D + E (예: 8 × 7 - 24 ÷ 4 + 9)
        const A = R.int(6, 12);
        const B = R.int(4, 9);
        s1 = A * B;
        const D = R.int(3, 6);
        s2 = R.int(3, 9);
        const C = D * s2;
        s3 = s1 - s2;
        const E = R.int(4, 19);
        s4 = s3 + E;
        tokens = [String(A), '×', String(B), '-', String(C), '÷', String(D), '+', String(E)];
        steps = [
          { from: 0, to: 2, label: '①', level: 1 },
          { from: 4, to: 6, label: '②', level: 1 },
          { from: 's0', to: 's1', label: '③', level: 2 },
          { from: 's2', to: 8, label: '④', level: 3 }
        ];
        eqRows = [`[㉠] - [㉡] + ${E}`, `[㉢] + ${E}`, `[㉣]`];
        tex = `$${A} \\times ${B} - ${C} \\div ${D} + ${E}$`;
      } else {
        // A ÷ B - C × D + E (예: 90 ÷ 6 - 4 × 3 + 26)
        const B = R.int(3, 6);
        s1 = R.int(12, 22);
        const A = B * s1;
        const C = R.int(2, 5);
        const D = R.int(2, 4);
        s2 = C * D;
        s3 = s1 - s2;
        const E = R.int(11, 29);
        s4 = s3 + E;
        tokens = [String(A), '÷', String(B), '-', String(C), '×', String(D), '+', String(E)];
        steps = [
          { from: 0, to: 2, label: '①', level: 1 },
          { from: 4, to: 6, label: '②', level: 1 },
          { from: 's0', to: 's1', label: '③', level: 2 },
          { from: 's2', to: 8, label: '④', level: 3 }
        ];
        eqRows = [`[㉠] - [㉡] + ${E}`, `[㉢] + ${E}`, `[㉣]`];
        tex = `$${A} \\div ${B} - ${C} \\times ${D} + ${E}$`;
      }

      const correct = `㉠ $${s1}$, ㉡ $${s2}$, ㉢ $${s3}$, ㉣ $${s4}$`;
      const wrongs = [
        `㉠ $${s1}$, ㉡ $${s2}$, ㉢ $${s3 + 3}$, ㉣ $${s4 + 3}$`,
        `㉠ $${s1 + 2}$, ㉡ $${s2}$, ㉢ $${s3}$, ㉣ $${s4}$`,
        `㉠ $${s1}$, ㉡ $${s2 + 2}$, ㉢ $${s3 - 2 > 0 ? s3 - 2 : s3 + 4}$, ㉣ $${s4 - 2 > 0 ? s4 - 2 : s4 + 4}$`,
        `㉠ $${s1}$, ㉡ $${s2}$, ㉢ $${s3}$, ㉣ $${s4 + 5}$`,
        `㉠ $${s1 + 1}$, ㉡ $${s2 + 1}$, ㉢ $${s3 + 1}$, ㉣ $${s4 + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '그림의 계산 순서에 따라 계산할 때 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawOrderTreeE157H',
          input: { mode: 'single', tokens, steps, eqRows }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${tex}을 순서대로 계산하면 ①은 $${s1}$, ②는 $${s2}$, ③은 $${s3}$, ④는 $${s4}$이다.`
      };
    }
  });

  // e501b05: p.4, 6 덧셈, 뺄셈, 곱셈, 나눗셈이 섞여 있는 혼합 계산 - 식 계산하기
  T.push({
    id: 'e501b05',
    name: '덧셈, 뺄셈, 곱셈, 나눗셈의 혼합 계산',
    pages: [4, 6],
    level: 2,
    gen(R) {
      const pattern = R.int(1, 7);
      let boxLine, ans, sol;

      if (pattern === 1) {
        // A + B ÷ C × D - E (예: 36 + 42 ÷ 7 × 5 - 29)
        const C = R.int(3, 9);
        const q = R.int(4, 9);
        const B = C * q;
        const D = R.int(3, 6);
        const p = q * D;
        const A = R.int(20, 48);
        const E = R.int(11, A + p - 5);
        ans = A + p - E;
        boxLine = `${A} + ${B} ÷ ${C} × ${D} − ${E} = [□]`;
        sol = `$${B} \\div ${C} \\times ${D} = ${p}$을 먼저 계산한 뒤 덧셈과 뺄셈을 차례로 계산하면 $${A} + ${p} - ${E} = ${ans}$이다.`;
      } else if (pattern === 2) {
        // A - B × C + D ÷ E (예: 72 - 12 × 2 + 16 ÷ 4)
        const B = R.int(6, 15);
        const C = R.int(2, 8);
        const p = B * C;
        const E = R.int(3, 9);
        const q = R.int(3, 9);
        const D = E * q;
        const A = R.int(p + 8, 117);
        ans = A - p + q;
        boxLine = `${A} − ${B} × ${C} + ${D} ÷ ${E} = [□]`;
        sol = `$${B} \\times ${C} = ${p}$과 $${D} \\div ${E} = ${q}$을 먼저 계산한 뒤 차례로 계산하면 $${A} - ${p} + ${q} = ${ans}$이다.`;
      } else if (pattern === 3) {
        // A - B ÷ C × D + E (예: 40 - 10 ÷ 5 × 3 + 32)
        const C = R.int(3, 9);
        const q = R.int(2, 8);
        const B = C * q;
        const D = R.int(2, 5);
        const p = q * D;
        const A = R.int(p + 5, 55);
        const E = R.int(5, 35);
        ans = A - p + E;
        boxLine = `${A} − ${B} ÷ ${C} × ${D} + ${E} = [□]`;
        sol = `$${B} \\div ${C} \\times ${D} = ${p}$을 먼저 계산한 뒤 뺄셈과 덧셈을 차례로 계산하면 $${A} - ${p} + ${E} = ${ans}$이다.`;
      } else if (pattern === 4) {
        // A × B - C ÷ D + E (예: 5 × 13 - 30 ÷ 2 + 7)
        const A = R.int(5, 14);
        const B = R.int(3, 13);
        const p = A * B;
        const D = R.int(2, 9);
        const q = R.int(3, Math.min(15, p - 5));
        const C = D * q;
        const E = R.int(5, 19);
        ans = p - q + E;
        boxLine = `${A} × ${B} − ${C} ÷ ${D} + ${E} = [□]`;
        sol = `$${A} \\times ${B} = ${p}$과 $${C} \\div ${D} = ${q}$을 먼저 계산한 뒤 차례로 계산하면 $${p} - ${q} + ${E} = ${ans}$이다.`;
      } else if (pattern === 5) {
        // A ÷ B - C × D + E (예: 51 ÷ 3 - 6 × 2 + 8)
        const B = R.int(3, 6);
        const q = R.int(12, 25);
        const A = B * q;
        const C = R.int(3, 7);
        const D = R.int(2, 3);
        const p = C * D;
        const E = R.int(5, 25);
        ans = q - p + E;
        boxLine = `${A} ÷ ${B} − ${C} × ${D} + ${E} = [□]`;
        sol = `$${A} \\div ${B} = ${q}$과 $${C} \\times ${D} = ${p}$을 먼저 계산한 뒤 차례로 계산하면 $${q} - ${p} + ${E} = ${ans}$이다.`;
      } else if (pattern === 6) {
        // A + B × C - D ÷ E (예: 8 + 15 × 3 - 125 ÷ 5)
        const B = R.int(3, 15);
        const C = R.int(3, 8);
        const p = B * C;
        const A = R.int(8, 35);
        const E = R.int(3, 6);
        const q = R.int(3, Math.min(25, A + p - 5));
        const D = E * q;
        ans = A + p - q;
        boxLine = `${A} + ${B} × ${C} − ${D} ÷ ${E} = [□]`;
        sol = `$${B} \\times ${C} = ${p}$과 $${D} \\div ${E} = ${q}$을 먼저 계산한 뒤 차례로 계산하면 $${A} + ${p} - ${q} = ${ans}$이다.`;
      } else {
        // A ÷ B × C - D + E (예: 90 ÷ 5 × 3 - 37 + 18)
        const B = R.int(3, 6);
        const q = R.int(11, 20);
        const A = B * q;
        const C = R.int(2, 4);
        const p = q * C;
        const D = R.int(12, p - 4);
        const E = R.int(8, 25);
        ans = p - D + E;
        boxLine = `${A} ÷ ${B} × ${C} − ${D} + ${E} = [□]`;
        sol = `$${A} \\div ${B} \\times ${C} = ${p}$을 먼저 계산한 뒤 뺄셈과 덧셈을 차례로 계산하면 $${p} - ${D} + ${E} = ${ans}$이다.`;
      }

      return {
        question: '다음 식을 계산하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [boxLine] }
        },
        answer: ans,
        solution: sol
      };
    }
  });

  // e501b06: p.7 ( )가 있는 덧셈, 뺄셈, 곱셈, 나눗셈이 섞여 있는 혼합 계산 ① - 순서 빈칸 채우기
  T.push({
    id: 'e501b06',
    name: '( )가 있는 덧셈, 뺄셈, 곱셈, 나눗셈의 혼합 계산 - 빈칸 채우기 (1)',
    pages: [7],
    level: 3,
    gen(R) {
      const pattern = R.int(1, 6);
      let tokens, steps, s1, s2, s3, s4, tex;

      if (pattern === 1) {
        // (A + B) × C − D ÷ E (예: (17 + 8) × 3 - 45 ÷ 5)
        const A = R.int(6, 18);
        const B = R.int(4, 12);
        s1 = A + B;
        const C = R.int(2, 4);
        s2 = s1 * C;
        const E = R.int(3, 9);
        s3 = R.int(3, 12);
        const D = E * s3;
        s4 = s2 - s3;
        tokens = ['(', String(A), '+', String(B), ')', '×', String(C), '−', String(D), '÷', String(E)];
        steps = [
          { from: 1, to: 3, box: '㉠' },
          { from: 's0', to: 6, box: '㉡' },
          { from: 8, to: 10, box: '㉢' },
          { from: 's1', to: 's2', box: '㉣' }
        ];
        tex = `$(${A} + ${B}) \\times ${C} - ${D} \\div ${E}$`;
      } else if (pattern === 2) {
        // A + (B − C) × D ÷ E (예: 12 + (10 - 7) × 8 ÷ 4)
        s1 = R.int(2, 6);
        const C = R.int(4, 15);
        const B = C + s1;
        const E = R.int(2, 5);
        const k = R.int(2, 4);
        const D = E * k;
        s2 = s1 * D;
        s3 = s2 / E;
        const A = R.int(11, 35);
        s4 = A + s3;
        tokens = [String(A), '+', '(', String(B), '−', String(C), ')', '×', String(D), '÷', String(E)];
        steps = [
          { from: 3, to: 5, box: '㉠' },
          { from: 's0', to: 8, box: '㉡' },
          { from: 's1', to: 10, box: '㉢' },
          { from: 0, to: 's2', box: '㉣' }
        ];
        tex = `$${A} + (${B} - ${C}) \\times ${D} \\div ${E}$`;
      } else if (pattern === 3) {
        // A + B − C × (D ÷ E) (예: 48 + 25 - 6 × (36 ÷ 9))
        const E = R.int(3, 9);
        s1 = R.int(3, 7);
        const D = E * s1;
        const C = R.int(3, 7);
        s2 = C * s1;
        const A = R.int(25, 48);
        const B = R.int(15, 32);
        s3 = A + B;
        s4 = s3 - s2;
        tokens = [String(A), '+', String(B), '−', String(C), '×', '(', String(D), '÷', String(E), ')'];
        steps = [
          { from: 7, to: 9, box: '㉠' },
          { from: 4, to: 's0', box: '㉡' },
          { from: 0, to: 2, box: '㉢' },
          { from: 's2', to: 's1', box: '㉣' }
        ];
        tex = `$${A} + ${B} - ${C} \\times (${D} \\div ${E})$`;
      } else if (pattern === 4) {
        // A × B − C ÷ (D + E) (예: 16 × 3 - 51 ÷ (13 + 4))
        const A = R.int(11, 18);
        const B = R.int(2, 4);
        s2 = A * B;
        const D = R.int(5, 14);
        const E = R.int(3, 9);
        s1 = D + E;
        s3 = R.int(2, 5);
        const C = s1 * s3;
        s4 = s2 - s3;
        tokens = [String(A), '×', String(B), '−', String(C), '÷', '(', String(D), '+', String(E), ')'];
        steps = [
          { from: 7, to: 9, box: '㉠' },
          { from: 0, to: 2, box: '㉡' },
          { from: 4, to: 's0', box: '㉢' },
          { from: 's1', to: 's2', box: '㉣' }
        ];
        tex = `$${A} \\times ${B} - ${C} \\div (${D} + ${E})$`;
      } else if (pattern === 5) {
        // A × (B − C) + D ÷ E (예: 9 × (21 - 15) + 18 ÷ 6)
        s1 = R.int(3, 9);
        const C = R.int(8, 22);
        const B = C + s1;
        const A = R.int(4, 9);
        s2 = A * s1;
        const E = R.int(3, 8);
        s3 = R.int(3, 9);
        const D = E * s3;
        s4 = s2 + s3;
        tokens = [String(A), '×', '(', String(B), '−', String(C), ')', '+', String(D), '÷', String(E)];
        steps = [
          { from: 3, to: 5, box: '㉠' },
          { from: 0, to: 's0', box: '㉡' },
          { from: 8, to: 10, box: '㉢' },
          { from: 's1', to: 's2', box: '㉣' }
        ];
        tex = `$${A} \\times (${B} - ${C}) + ${D} \\div ${E}$`;
      } else {
        // (A + B) × (C ÷ D) − E (예: (4 + 7) × (20 ÷ 4) - 35)
        const A = R.int(3, 9);
        const B = R.int(4, 9);
        s1 = A + B;
        const D = R.int(3, 8);
        s2 = R.int(3, 7);
        const C = D * s2;
        s3 = s1 * s2;
        const E = R.int(11, s3 - 5);
        s4 = s3 - E;
        tokens = ['(', String(A), '+', String(B), ')', '×', '(', String(C), '÷', String(D), ')', '−', String(E)];
        steps = [
          { from: 1, to: 3, box: '㉠' },
          { from: 7, to: 9, box: '㉡' },
          { from: 's0', to: 's1', box: '㉢' },
          { from: 's2', to: 12, box: '㉣' }
        ];
        tex = `$(${A} + ${B}) \\times (${C} \\div ${D}) - ${E}$`;
      }

      const correct = `㉠ $${s1}$, ㉡ $${s2}$, ㉢ $${s3}$, ㉣ $${s4}$`;
      const wrongs = [
        `㉠ $${s1}$, ㉡ $${s2}$, ㉢ $${s3 + 2}$, ㉣ $${s4 + 2}$`,
        `㉠ $${s1 + 2}$, ㉡ $${s2}$, ㉢ $${s3}$, ㉣ $${s4}$`,
        `㉠ $${s1}$, ㉡ $${s2 + 1}$, ㉢ $${s3 - 1 > 0 ? s3 - 1 : s3 + 3}$, ㉣ $${s4 - 1 > 0 ? s4 - 1 : s4 + 3}$`,
        `㉠ $${s1}$, ㉡ $${s2}$, ㉢ $${s3}$, ㉣ $${s4 + 4}$`,
        `㉠ $${s1 + 1}$, ㉡ $${s2 + 1}$, ㉢ $${s3 + 1}$, ㉣ $${s4 + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '계산 순서에 맞게 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepTreee501b',
          input: { tokens, steps, rhsBox: '㉣' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${tex}에서 $괄호$ 안을 먼저 계산하고, 곱셈과 나눗셈을 계산한 뒤 덧셈과 뺄셈을 계산하면 ㉠ $${s1}$, ㉡ $${s2}$, ㉢ $${s3}$, ㉣ $${s4}$이다.`
      };
    }
  });

  // e501b07: p.9 ( )가 있는 덧셈, 뺄셈, 곱셈, 나눗셈이 섞여 있는 혼합 계산 ② - 순서 트리와 단계 채우기
  T.push({
    id: 'e501b07',
    name: '( )가 있는 덧셈, 뺄셈, 곱셈, 나눗셈의 혼합 계산 - 계산 순서와 결과',
    pages: [9],
    level: 3,
    gen(R) {
      const pattern = R.int(1, 5);
      let tokens, steps, eqRows, s1, s2, s3, s4, tex;

      if (pattern === 1) {
        // (A + B) ÷ C × D - E (예: (8 + 73) ÷ 9 × 4 - 12)
        const C = R.int(4, 9);
        s2 = R.int(5, 11);
        s1 = C * s2;
        const A = R.int(6, s1 - 12);
        const B = s1 - A;
        const D = R.int(3, 6);
        s3 = s2 * D;
        const E = R.int(8, s3 - 4);
        s4 = s3 - E;
        tokens = ['(', String(A), '+', String(B), ')', '÷', String(C), '×', String(D), '-', String(E)];
        steps = [
          { from: 1, to: 3, label: '①', level: 1 },
          { from: 's0', to: 6, label: '②', level: 2 },
          { from: 's1', to: 8, label: '③', level: 3 },
          { from: 's2', to: 10, label: '④', level: 4 }
        ];
        eqRows = [`[㉠] ÷ ${C} × ${D} - ${E}`, `[㉡] × ${D} - ${E}`, `[㉢] - ${E}`, `[㉣]`];
        tex = `$(${A} + ${B}) \\div ${C} \\times ${D} - ${E}$`;
      } else if (pattern === 2) {
        // A ÷ (B - C) + D × E (예: 63 ÷ (25 - 18) + 3 × 5)
        s1 = R.int(4, 9);
        const C = R.int(11, 25);
        const B = C + s1;
        s2 = R.int(5, 12);
        const A = s1 * s2;
        const D = R.int(3, 8);
        const E = R.int(3, 7);
        s3 = D * E;
        s4 = s2 + s3;
        tokens = [String(A), '÷', '(', String(B), '-', String(C), ')', '+', String(D), '×', String(E)];
        steps = [
          { from: 3, to: 5, label: '①', level: 1 },
          { from: 0, to: 's0', label: '②', level: 2 },
          { from: 8, to: 10, label: '③', level: 2 },
          { from: 's1', to: 's2', label: '④', level: 3 }
        ];
        eqRows = [`${A} ÷ [㉠] + ${D} × ${E}`, `[㉡] + [㉢]`, `[㉣]`];
        tex = `$${A} \\div (${B} - ${C}) + ${D} \\times ${E}$`;
      } else if (pattern === 3) {
        // A + B ÷ C × (D - E) (예: 13 + 28 ÷ 4 × (11 - 7))
        s1 = R.int(3, 7);
        const E = R.int(4, 15);
        const D = E + s1;
        const C = R.int(3, 8);
        s2 = R.int(4, 9);
        const B = C * s2;
        s3 = s2 * s1;
        const A = R.int(11, 35);
        s4 = A + s3;
        tokens = [String(A), '+', String(B), '÷', String(C), '×', '(', String(D), '-', String(E), ')'];
        steps = [
          { from: 7, to: 9, label: '①', level: 1 },
          { from: 2, to: 4, label: '②', level: 2 },
          { from: 's1', to: 's0', label: '③', level: 3 },
          { from: 0, to: 's2', label: '④', level: 4 }
        ];
        eqRows = [`${A} + ${B} ÷ ${C} × [㉠]`, `${A} + [㉡] × ${s1}`, `${A} + [㉢]`, `[㉣]`];
        tex = `$${A} + ${B} \\div ${C} \\times (${D} - ${E})$`;
      } else if (pattern === 4) {
        // A - (B + C) ÷ D × E (예: 94 - (11 + 14) ÷ 5 × 7)
        const D = R.int(3, 7);
        s2 = R.int(4, 8);
        s1 = D * s2;
        const B = R.int(6, s1 - 5);
        const C = s1 - B;
        const E = R.int(3, 7);
        s3 = s2 * E;
        const A = R.int(s3 + 12, 98);
        s4 = A - s3;
        tokens = [String(A), '-', '(', String(B), '+', String(C), ')', '÷', String(D), '×', String(E)];
        steps = [
          { from: 3, to: 5, label: '①', level: 1 },
          { from: 's0', to: 8, label: '②', level: 2 },
          { from: 's1', to: 10, label: '③', level: 3 },
          { from: 0, to: 's2', label: '④', level: 4 }
        ];
        eqRows = [`${A} - [㉠] ÷ ${D} × ${E}`, `${A} - [㉡] × ${E}`, `${A} - [㉢]`, `[㉣]`];
        tex = `$${A} - (${B} + ${C}) \\div ${D} \\times ${E}$`;
      } else {
        // A + B ÷ (C × D) - E (예: 56 + 72 ÷ (6 × 3) - 21)
        const C = R.int(2, 6);
        const D = R.int(2, 4);
        s1 = C * D;
        s2 = R.int(3, 7);
        const B = s1 * s2;
        const A = R.int(25, 65);
        s3 = A + s2;
        const E = R.int(11, s3 - 5);
        s4 = s3 - E;
        tokens = [String(A), '+', String(B), '÷', '(', String(C), '×', String(D), ')', '-', String(E)];
        steps = [
          { from: 5, to: 7, label: '①', level: 1 },
          { from: 2, to: 's0', label: '②', level: 2 },
          { from: 0, to: 's1', label: '③', level: 3 },
          { from: 's2', to: 10, label: '④', level: 4 }
        ];
        eqRows = [`${A} + ${B} ÷ [㉠] - ${E}`, `${A} + [㉡] - ${E}`, `[㉢] - ${E}`, `[㉣]`];
        tex = `$${A} + ${B} \\div (${C} \\times ${D}) - ${E}$`;
      }

      const correct = `㉠ $${s1}$, ㉡ $${s2}$, ㉢ $${s3}$, ㉣ $${s4}$`;
      const wrongs = [
        `㉠ $${s1}$, ㉡ $${s2}$, ㉢ $${s3 + 3}$, ㉣ $${s4 + 3}$`,
        `㉠ $${s1 + 2}$, ㉡ $${s2}$, ㉢ $${s3}$, ㉣ $${s4}$`,
        `㉠ $${s1}$, ㉡ $${s2 + 1}$, ㉢ $${s3 - 2 > 0 ? s3 - 2 : s3 + 4}$, ㉣ $${s4 - 2 > 0 ? s4 - 2 : s4 + 4}$`,
        `㉠ $${s1}$, ㉡ $${s2}$, ㉢ $${s3}$, ㉣ $${s4 + 5}$`,
        `㉠ $${s1 + 1}$, ㉡ $${s2 + 1}$, ㉢ $${s3 + 1}$, ㉣ $${s4 + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '그림의 계산 순서에 따라 계산할 때 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawOrderTreeE157H',
          input: { mode: 'single', tokens, steps, eqRows }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${tex}을 순서대로 계산하면 ①은 $${s1}$, ②는 $${s2}$, ③은 $${s3}$, ④는 $${s4}$이다.`
      };
    }
  });

  // e501b08: p.8, 10 ( )가 있는 덧셈, 뺄셈, 곱셈, 나눗셈이 섞여 있는 혼합 계산 - 식 계산하기
  T.push({
    id: 'e501b08',
    name: '( )가 있는 덧셈, 뺄셈, 곱셈, 나눗셈의 혼합 계산',
    pages: [8, 10],
    level: 3,
    gen(R) {
      const pattern = R.int(1, 8);
      let boxLine, ans, sol;

      if (pattern === 1) {
        // A - (B + C) × D ÷ E (예: 51 - (54 + 18) × 2 ÷ 3)
        const E = R.int(3, 6);
        const D = R.int(2, 4);
        const k = R.int(3, 7);
        const s1 = E * k;
        const B = R.int(5, s1 - 4);
        const C = s1 - B;
        const p = s1 * D;
        const q = p / E;
        const A = R.int(q + 4, 85);
        ans = A - q;
        boxLine = `${A} − (${B} + ${C}) × ${D} ÷ ${E} = [□]`;
        sol = `$(${B} + ${C}) = ${s1}$을 먼저 계산한 뒤 $${s1} \\times ${D} \\div ${E} = ${q}$을 계산하면 $${A} - ${q} = ${ans}$이다.`;
      } else if (pattern === 2) {
        // A + B × C ÷ (D - E) (예: 8 + 5 × 42 ÷ (16 - 9))
        const s1 = R.int(4, 9);
        const E = R.int(6, 18);
        const D = E + s1;
        const k = R.int(3, 7);
        const C = s1 * k;
        const B = R.int(2, 6);
        const q = B * k;
        const A = R.int(8, 35);
        ans = A + q;
        boxLine = `${A} + ${B} × ${C} ÷ (${D} − ${E}) = [□]`;
        sol = `$(${D} - ${E}) = ${s1}$을 먼저 계산한 뒤 $${B} \\times ${C} \\div ${s1} = ${q}$을 계산하면 $${A} + ${q} = ${ans}$이다.`;
      } else if (pattern === 3) {
        // A ÷ (B + C) × D - E (예: 72 ÷ (9 + 3) × 10 - 7)
        const B = R.int(3, 9);
        const C = R.int(3, 8);
        const s1 = B + C;
        const q = R.int(4, 8);
        const A = s1 * q;
        const D = R.int(4, 10);
        const p = q * D;
        const E = R.int(5, p - 5);
        ans = p - E;
        boxLine = `${A} ÷ (${B} + ${C}) × ${D} − ${E} = [□]`;
        sol = `$(${B} + ${C}) = ${s1}$을 먼저 계산한 뒤 $${A} \\div ${s1} \\times ${D} = ${p}$을 계산하면 $${p} - ${E} = ${ans}$이다.`;
      } else if (pattern === 4) {
        // (A + B) × C - D ÷ E (예: (11 + 9) × 3 - 72 ÷ 6)
        const A = R.int(6, 16);
        const B = R.int(5, 14);
        const s1 = A + B;
        const C = R.int(2, 4);
        const p = s1 * C;
        const E = R.int(4, 8);
        const q = R.int(3, 12);
        const D = E * q;
        ans = p - q;
        boxLine = `(${A} + ${B}) × ${C} − ${D} ÷ ${E} = [□]`;
        sol = `$(${A} + ${B}) \\times ${C} = ${p}$과 $${D} \\div ${E} = ${q}$을 차례로 계산한 뒤 빼면 $${p} - ${q} = ${ans}$이다.`;
      } else if (pattern === 5) {
        // A × (B - C) - D ÷ E (예: 5 × (25 - 16) - 91 ÷ 7)
        const s1 = R.int(6, 14);
        const C = R.int(9, 21);
        const B = C + s1;
        const A = R.int(4, 8);
        const p = A * s1;
        const E = R.int(4, 8);
        const q = R.int(3, 13);
        const D = E * q;
        ans = p - q;
        boxLine = `${A} × (${B} − ${C}) − ${D} ÷ ${E} = [□]`;
        sol = `$(${B} - ${C}) = ${s1}$을 먼저 계산한 뒤 $${A} \\times ${s1} = ${p}$과 $${D} \\div ${E} = ${q}$을 계산하면 $${p} - ${q} = ${ans}$이다.`;
      } else if (pattern === 6) {
        // A ÷ (B × C) + D - E (예: 96 ÷ (8 × 3) + 31 - 17)
        const B = R.int(3, 8);
        const C = R.int(2, 4);
        const s1 = B * C;
        const q = R.int(3, 6);
        const A = s1 * q;
        const D = R.int(20, 60);
        const E = R.int(8, q + D - 5);
        ans = q + D - E;
        boxLine = `${A} ÷ (${B} × ${C}) + ${D} − ${E} = [□]`;
        sol = `$(${B} \\times ${C}) = ${s1}$을 먼저 계산한 뒤 $${A} \\div ${s1} = ${q}$을 계산하면 $${q} + ${D} - ${E} = ${ans}$이다.`;
      } else if (pattern === 7) {
        // A - B × (C ÷ D) + E (예: 42 - 8 × (21 ÷ 7) + 15)
        const D = R.int(4, 15);
        const s1 = R.int(2, 5);
        const C = D * s1;
        const B = R.int(3, 9);
        const p = B * s1;
        const A = R.int(p + 5, 58);
        const E = R.int(8, 25);
        ans = A - p + E;
        boxLine = `${A} − ${B} × (${C} ÷ ${D}) + ${E} = [□]`;
        sol = `$(${C} \\div ${D}) = ${s1}$을 먼저 계산한 뒤 $${B} \\times ${s1} = ${p}$을 계산하면 $${A} - ${p} + ${E} = ${ans}$이다.`;
      } else {
        // (A + B) × (C ÷ D) - E (예: (12 + 3) × (48 ÷ 8) - 59)
        const A = R.int(6, 15);
        const B = R.int(3, 9);
        const s1 = A + B;
        const D = R.int(4, 9);
        const s2 = R.int(4, 8);
        const C = D * s2;
        const p = s1 * s2;
        const E = R.int(15, p - 6);
        ans = p - E;
        boxLine = `(${A} + ${B}) × (${C} ÷ ${D}) − ${E} = [□]`;
        sol = `$(${A} + ${B}) = ${s1}$과 $(${C} \\div ${D}) = ${s2}$을 먼저 계산한 뒤 $${s1} \\times ${s2} - ${E} = ${ans}$이다.`;
      }

      return {
        question: '다음 식을 계산하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: { mode: 'box', lines: [boxLine] }
        },
        answer: ans,
        solution: sol
      };
    }
  });

    T.forEach((t) => { const g = t.gen; t.gen = (R) => { const r = g(R), I = r.figure && r.figure.input; if (I) { const m = (x) => String(x).split(' - ').join(' − '); if (I.eqRows) I.eqRows = I.eqRows.map(m); if (I.tokens) I.tokens = I.tokens.map((x) => (x === '-' ? '−' : x)); } return r; }; });
    T.forEach((t) => { const g = t.gen; t.gen = (R) => { let r; for (let k = 0; k < 80; k++) { r = g(R); const all = [r.solution, ...(r.choices || [])].join(' '); if (!/[$] ?-[0-9]/.test(all) && !(r.answer < 0)) return r; } throw new Error('음수 중간값'); }; });
  return {
    unit: 'e501b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e501b',e)}}
