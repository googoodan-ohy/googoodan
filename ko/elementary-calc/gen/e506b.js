// ---- e506b
if(!CALLS['e506b']){CALLS['e506b']=1;try{
/**
 * drawLTablee506b(input) : ㄱ자 모양 곱셈 표(자연수 × 분수 2개)를 그린다.
 * 필드: center(가운데 위 자연수), right(오른쪽 분수 토큰), bottom(아래쪽 분수 토큰),
 *       outRight(오른쪽 결과 토큰), outBottom(아래쪽 결과 토큰)
 * 토큰 표기: '5', 'F(8,25)', 'M(2,1,4)', '㉠', '㉡', '□'
 * 예시: { center: '5', right: 'F(8,25)', bottom: 'F(9,20)', outRight: '㉠', outBottom: '㉡' }
 */
function drawLTablee506b(input) {
  const W = 250, H = 220;
  const x0 = 54, y0 = 44, cw = 62, ch = 56;
  const C_BORDER = '#176E5C', C_FILL = '#D9F0E9', C_DARK = '#AEDDCF', C_ARROW = '#ED764B', C_TEXT = '#1B3A5B';

  function renderToken(tok, cx, cy) {
    const s = String(tok || '').trim();
    const mM = s.match(/^M\(([^,]+),([^,]+),([^)]+)\)$/);
    if (mM) {
      const w = mM[1], n = mM[2], d = mM[3];
      const fw = Math.max(n.length, d.length) * 9 + 6;
      const wx = cx - fw / 2 - 4;
      const fx = cx + 6;
      return `<text x="${wx}" y="${cy + 5}" font-family="sans-serif" font-size="16" font-weight="bold" fill="${C_TEXT}" text-anchor="end">${w}</text>` +
        `<text x="${fx}" y="${cy - 6}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">${n}</text>` +
        `<line x1="${fx - fw / 2}" y1="${cy}" x2="${fx + fw / 2}" y2="${cy}" stroke="${C_TEXT}" stroke-width="1.6"/>` +
        `<text x="${fx}" y="${cy + 16}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">${d}</text>`;
    }
    const mF = s.match(/^F\(([^,]+),([^)]+)\)$/);
    if (mF) {
      const n = mF[1], d = mF[2];
      const fw = Math.max(n.length, d.length) * 9 + 8;
      return `<text x="${cx}" y="${cy - 6}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">${n}</text>` +
        `<line x1="${cx - fw / 2}" y1="${cy}" x2="${cx + fw / 2}" y2="${cy}" stroke="${C_TEXT}" stroke-width="1.6"/>` +
        `<text x="${cx}" y="${cy + 16}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">${d}</text>`;
    }
    return `<text x="${cx}" y="${cy + 6}" font-family="sans-serif" font-size="17" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">${s}</text>`;
  }

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // 위쪽 가로 화살표
  const ay = y0 - 20, ax1 = x0 + 6, ax2 = x0 + cw * 2 - 8, amx = x0 + cw;
  svg += `<line x1="${ax1}" y1="${ay}" x2="${ax2}" y2="${ay}" stroke="${C_ARROW}" stroke-width="3.5" stroke-linecap="round"/>`;
  svg += `<polygon points="${ax2 + 8},${ay} ${ax2 - 4},${ay - 6} ${ax2 - 4},${ay + 6}" fill="${C_ARROW}"/>`;
  svg += `<circle cx="${amx}" cy="${ay}" r="11" fill="#FFFFFF" stroke="${C_ARROW}" stroke-width="2"/>`;
  svg += `<text x="${amx}" y="${ay + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">×</text>`;

  // 왼쪽 세로 화살표
  const vx = x0 - 20, vy1 = y0 + 6, vy2 = y0 + ch * 2 - 8, vmy = y0 + ch;
  svg += `<line x1="${vx}" y1="${vy1}" x2="${vx}" y2="${vy2}" stroke="${C_ARROW}" stroke-width="3.5" stroke-linecap="round"/>`;
  svg += `<polygon points="${vx},${vy2 + 8} ${vx - 6},${vy2 - 4} ${vx + 6},${vy2 - 4}" fill="${C_ARROW}"/>`;
  svg += `<circle cx="${vx}" cy="${vmy}" r="11" fill="#FFFFFF" stroke="${C_ARROW}" stroke-width="2"/>`;
  svg += `<text x="${vx}" y="${vmy + 5}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">×</text>`;

  // 칸 5개 (ㄱ자)
  const cells = [
    { x: x0, y: y0, fill: C_DARK, tok: input.center },
    { x: x0 + cw, y: y0, fill: C_FILL, tok: input.right },
    { x: x0 + cw * 2, y: y0, fill: '#FFFFFF', tok: input.outRight },
    { x: x0, y: y0 + ch, fill: C_FILL, tok: input.bottom },
    { x: x0, y: y0 + ch * 2, fill: '#FFFFFF', tok: input.outBottom }
  ];
  for (const c of cells) {
    svg += `<rect x="${c.x}" y="${c.y}" width="${cw}" height="${ch}" fill="${c.fill}" stroke="${C_BORDER}" stroke-width="1.8"/>`;
    svg += renderToken(c.tok, c.x + cw / 2, c.y + ch / 2);
  }

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawLTablee506b: function (input) { return drawLTablee506b(input); }
};

REGISTER((function (H) {
  const T = [];

  function texMixed(n, d) {
    const g = H.gcd(n, d) || 1;
    const nn = n / g, dd = d / g;
    if (dd === 1) return String(nn);
    const w = Math.floor(nn / dd), r = nn % dd;
    if (w === 0) return `\\frac{${r}}{${dd}}`;
    return `${w}\\frac{${r}}{${dd}}`;
  }

  function fracWrongs(n, d, rawW, rawN, rawD) {
    const g = H.gcd(n, d) || 1;
    const nn = n / g, dd = d / g;
    const w = Math.floor(nn / dd), r = nn % dd;
    const cand = new Set();
    const add = (num, den) => {
      if (num > 0 && den > 0) {
        const s = texMixed(num, den);
        cand.add(`$${s}$`);
      }
    };
    if (dd > 1) cand.add(`$\\frac{${nn}}{${dd}}$`);
    if (g > 1 && d > 1) {
      const rw = Math.floor(n / d), rr = n % d;
      if (rw > 0 && rr > 0) cand.add(`$${rw}\\frac{${rr}}{${d}}$`);
      cand.add(`$\\frac{${n}}{${d}}$`);
    }
    if (rawW && rawN && rawD) {
      add(rawW * rawD + rawN, rawD);
      add((rawW + 1) * rawD + rawN, rawD);
    }
    add(nn + 1, dd);
    if (nn > 1) add(nn - 1, dd);
    add(nn + dd, dd);
    if (nn > dd) add(nn - dd, dd);
    add(nn + 2, dd);
    add(nn, dd + 1);
    if (dd > 2) add(nn, dd - 1);
    if (w > 0 && r > 0) {
      if (r + 1 < dd) cand.add(`$${w}\\frac{${r + 1}}{${dd}}$`);
      if (r > 1) cand.add(`$${w}\\frac{${r - 1}}{${dd}}$`);
      cand.add(`$${w + 1}\\frac{${r}}{${dd}}$`);
      if (w > 1) cand.add(`$${w - 1}\\frac{${r}}{${dd}}$`);
    }
    const corr = `$${texMixed(n, d)}$`;
    cand.delete(corr);
    return Array.from(cand);
  }

  // e506b01: p.1, 3 (자연수)×(진분수) 계산하기
  T.push({
    id: 'e506b01',
    name: '(자연수)×(진분수) 계산하기',
    pages: [1, 3],
    level: 2,
    gen(R) {
      const denoms = [5, 7, 8, 9, 10, 15, 18, 20, 21, 22, 24, 25, 27];
      let W, N, D;
      for (let t = 0; t < 50; t++) {
        D = R.pick(denoms);
        N = R.int(2, Math.min(16, D - 1));
        if (H.gcd(N, D) !== 1) continue;
        W = R.int(2, 20);
        if (W * N > D) break;
      }
      const num = W * N, den = D;
      const corr = `$${texMixed(num, den)}$`;
      const wrongs = fracWrongs(num, den, W, N, D);
      const { choices, answer } = H.choices(R, corr, wrongs);
      const color = R.pick(['파랑', '초록', '노랑', '분홍', '보라']);
      return {
        question: `다음을 계산한 값을 고르세요.`,
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'box',
            lines: [`${W} × F(${N},${D})`],
            align: 'center',
            rounded: true,
            borderColor: color
          }
        },
        choices,
        answer,
        solution: `$${W} \\times \\frac{${N}}{${D}} = ${texMixed(num, den)}$이다.`
      };
    }
  });

  // e506b02: p.2 (자연수)×(진분수) 화살표 연산
  T.push({
    id: 'e506b02',
    name: '(자연수)×(진분수) - 화살표 연산',
    pages: [2],
    level: 2,
    gen(R) {
      const pairs = [
        [15, 3, 10], [20, 2, 15], [14, 4, 21], [16, 5, 24], [12, 5, 32],
        [15, 7, 20], [25, 8, 15], [10, 11, 18], [18, 3, 16], [12, 4, 21],
        [14, 5, 21], [16, 7, 24], [15, 9, 20], [18, 5, 16], [20, 4, 15],
        [25, 4, 15], [12, 7, 16], [18, 7, 24], [15, 4, 25], [20, 7, 15],
        [16, 9, 24], [14, 6, 21], [22, 5, 33], [12, 9, 32], [10, 7, 18]
      ];
      const [W, N, D] = R.pick(pairs);
      const num = W * N, den = D;
      const corr = `$${texMixed(num, den)}$`;
      const wrongs = fracWrongs(num, den, W, N, D);
      const { choices, answer } = H.choices(R, corr, wrongs);
      const color = R.pick(['파랑', '초록', '노랑', '분홍']);
      return {
        question: `그림을 보고 ㉠에 알맞은 수를 고르세요.`,
        figure: {
          tool: 'drawFracFlowWheelE181H',
          input: {
            mode: 'flow',
            start: String(W),
            steps: [{ op: `× F(${N},${D})`, out: '[㉠]' }],
            color
          }
        },
        choices,
        answer,
        solution: `$${W} \\times \\frac{${N}}{${D}} = ${texMixed(num, den)}$이다.`
      };
    }
  });

  // 로컬 보정: 값이 정답과 같은 오답(약분 전 가분수 등)을 뺀다
  function texVal(t) { const m = String(t).match(/^(\d*)\\frac\{(\d+)\}\{(\d+)\}$/); return m ? Number(m[1] || 0) + m[2] / m[3] : Number(t); }
  // e506b03: p.4 (자연수)×(진분수) ㄱ자 표 채우기
  T.push({
    id: 'e506b03',
    name: '(자연수)×(진분수) - 곱셈 표 채우기',
    pages: [4],
    level: 3,
    gen(R) {
      const items = [
        [5, 8, 25, 9, 20], [9, 7, 27, 11, 15], [11, 8, 33, 5, 22], [16, 7, 24, 9, 20],
        [10, 5, 18, 3, 25], [21, 8, 15, 3, 14], [6, 10, 21, 7, 15], [18, 5, 24, 8, 21],
        [5, 7, 20, 6, 25], [9, 5, 18, 7, 15], [12, 5, 16, 7, 18], [15, 4, 25, 7, 20],
        [8, 5, 12, 9, 20], [14, 5, 21, 9, 14], [16, 5, 24, 7, 20], [10, 7, 18, 6, 25],
        [6, 8, 15, 5, 21], [12, 7, 20, 5, 18], [15, 8, 25, 3, 20], [18, 7, 24, 5, 21],
        [20, 7, 15, 9, 25], [14, 8, 21, 5, 14]
      ];
      const [W, n1, d1, n2, d2] = R.pick(items);
      const ans1 = texMixed(W * n1, d1);
      const ans2 = texMixed(W * n2, d2);
      const corr = `㉠ $${ans1}$, ㉡ $${ans2}$`;

      const w1List = fracWrongs(W * n1, d1, W, n1, d1).map(s => s.replace(/\$/g, '')).filter(x => Math.abs(texVal(x) - texVal(ans1)) > 1e-9);
      const w2List = fracWrongs(W * n2, d2, W, n2, d2).map(s => s.replace(/\$/g, '')).filter(x => Math.abs(texVal(x) - texVal(ans2)) > 1e-9);
      const wrongs = [
        `㉠ $${ans2}$, ㉡ $${ans1}$`,
        `㉠ $${w1List[0]}$, ㉡ $${ans2}$`,
        `㉠ $${ans1}$, ㉡ $${w2List[0]}$`,
        `㉠ $${w1List[0]}$, ㉡ $${w2List[0]}$`,
        `㉠ $${w1List[1] || w1List[0]}$, ㉡ $${w2List[1] || w2List[0]}$`
      ];
      const { choices, answer } = H.choices(R, corr, wrongs);

      return {
        question: `빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawLTablee506b',
          input: {
            center: String(W),
            right: `F(${n1},${d1})`,
            bottom: `F(${n2},${d2})`,
            outRight: '㉠',
            outBottom: '㉡'
          }
        },
        choices,
        answer,
        solution: `㉠은 $${W} \\times \\frac{${n1}}{${d1}} = ${ans1}$이고, ㉡은 $${W} \\times \\frac{${n2}}{${d2}} = ${ans2}$이다.`
      };
    }
  });

  // e506b04: p.5 (자연수)×(대분수) 방법 1: 자연수 부분과 진분수 부분으로 나누어 계산하기
  T.push({
    id: 'e506b04',
    name: '(자연수)×(대분수) - 자연수와 진분수로 나누어 계산하기',
    pages: [5],
    level: 2,
    gen(R) {
      // 패턴 A: A가 D의 배수여서 약분 후 자연수가 되는 경우 (p.5 (1), (3))
      // 패턴 B: gcd(A, D) > 1 이지만 분모가 남는 경우 (p.5 (5))
      const cases = [
        { A: 6, B: 3, C: 2, D: 3 }, { A: 8, B: 2, C: 1, D: 4 }, { A: 6, B: 2, C: 1, D: 3 },
        { A: 8, B: 1, C: 3, D: 4 }, { A: 9, B: 2, C: 2, D: 3 }, { A: 10, B: 1, C: 3, D: 5 },
        { A: 12, B: 2, C: 3, D: 4 }, { A: 12, B: 1, C: 5, D: 6 }, { A: 15, B: 2, C: 2, D: 5 },
        { A: 10, B: 3, C: 1, D: 2 }, { A: 9, B: 1, C: 1, D: 3 }, { A: 14, B: 2, C: 3, D: 7 },
        { A: 4, B: 1, C: 5, D: 6 }, { A: 6, B: 1, C: 3, D: 4 }, { A: 8, B: 1, C: 5, D: 6 },
        { A: 6, B: 2, C: 3, D: 4 }, { A: 9, B: 1, C: 5, D: 6 }, { A: 10, B: 1, C: 3, D: 4 },
        { A: 4, B: 2, C: 5, D: 6 }, { A: 15, B: 1, C: 5, D: 6 }, { A: 12, B: 1, C: 7, D: 8 }
      ];
      const { A, B, C, D } = R.pick(cases);
      const g = H.gcd(A, D);
      const aTop = A / g, dBot = D / g;
      const p1 = A * B;
      const num2 = aTop * C;

      if (dBot === 1) {
        const p2 = num2;
        const tot = p1 + p2;
        const corr = `㉠ $${p1}$, ㉡ $${p2}$, ㉢ $${tot}$`;
        const wrongs = [
          `㉠ $${p1}$, ㉡ $${A * C}$, ㉢ $${p1 + A * C}$`,
          `㉠ $${A + B}$, ㉡ $${p2}$, ㉢ $${A + B + p2}$`,
          `㉠ $${p1}$, ㉡ $${p2 + 1}$, ㉢ $${tot + 1}$`,
          `㉠ $${p1}$, ㉡ $${C}$, ㉢ $${p1 + C}$`,
          `㉠ $${p1 + A}$, ㉡ $${p2}$, ㉢ $${tot + A}$`
        ];
        const { choices, answer } = H.choices(R, corr, wrongs);
        return {
          question: `다음 계산 과정에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawFracSlashCalcE181H',
            input: {
              mode: 'equation',
              boxed: true,
              rounded: true,
              steps: [
                `${A} × M(${B},${C},${D}) = (${A} × ${B}) + (`,
                { type: 'num', val: String(A), slash: true, top: String(aTop) },
                '×',
                { type: 'frac', n: String(C), d: String(D), dSlash: true, dBot: '1' },
                `) = [㉠] + [㉡] = [㉢]`
              ]
            }
          },
          choices,
          answer,
          solution: `$${A} \\times ${B} = ${p1}$이고, $${A} \\times \\frac{${C}}{${D}} = ${p2}$이므로 $${p1} + ${p2} = ${tot}$이다.`
        };
      } else {
        const totTex = texMixed(p1 * dBot + num2, dBot);
        const corr = `㉠ $${p1}$, ㉡ $${num2}$, ㉢ $${totTex}$`;
        const wTot1 = texMixed(p1 * dBot + num2 + 1, dBot);
        const wTot2 = texMixed((p1 + 1) * dBot + num2, dBot);
        const wrongs = [
          `㉠ $${p1}$, ㉡ $${A * C}$, ㉢ $${totTex}$`,
          `㉠ $${p1}$, ㉡ $${num2}$, ㉢ $${wTot1}$`,
          `㉠ $${A + B}$, ㉡ $${num2}$, ㉢ $${wTot2}$`,
          `㉠ $${p1}$, ㉡ $${C}$, ㉢ $${wTot1}$`,
          `㉠ $${p1}$, ㉡ $${num2 + 1}$, ㉢ $${wTot2}$`
        ];
        const { choices, answer } = H.choices(R, corr, wrongs);
        return {
          question: `다음 계산 과정에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawFracSlashCalcE181H',
            input: {
              mode: 'equation',
              boxed: true,
              rounded: true,
              steps: [
                `${A} × M(${B},${C},${D}) = (${A} × ${B}) + (`,
                { type: 'num', val: String(A), slash: true, top: String(aTop) },
                '×',
                { type: 'frac', n: String(C), d: String(D), dSlash: true, dBot: String(dBot) },
                `) = [㉠] + F([㉡],${dBot}) = [㉢]`
              ]
            }
          },
          choices,
          answer,
          solution: `$${A} \\times ${B} = ${p1}$이고, $${A} \\times \\frac{${C}}{${D}} = \\frac{${num2}}{${dBot}}$이므로 더하면 $${totTex}$이다.`
        };
      }
    }
  });

  // e506b05: p.5 (자연수)×(대분수) 방법 2: 대분수를 가분수로 고쳐서 계산하기
  T.push({
    id: 'e506b05',
    name: '(자연수)×(대분수) - 가분수로 고쳐서 계산하기',
    pages: [5],
    level: 2,
    gen(R) {
      const cases = [
        { A: 6, B: 3, C: 2, D: 3 }, { A: 8, B: 2, C: 1, D: 4 }, { A: 4, B: 1, C: 5, D: 6 },
        { A: 6, B: 1, C: 1, D: 4 }, { A: 6, B: 2, C: 1, D: 3 }, { A: 8, B: 1, C: 3, D: 4 },
        { A: 9, B: 2, C: 2, D: 3 }, { A: 10, B: 1, C: 3, D: 5 }, { A: 12, B: 2, C: 3, D: 4 },
        { A: 12, B: 1, C: 5, D: 6 }, { A: 15, B: 2, C: 2, D: 5 }, { A: 6, B: 1, C: 3, D: 4 },
        { A: 8, B: 1, C: 5, D: 6 }, { A: 6, B: 2, C: 3, D: 4 }, { A: 9, B: 1, C: 5, D: 6 },
        { A: 10, B: 1, C: 3, D: 4 }, { A: 4, B: 2, C: 5, D: 6 }, { A: 15, B: 1, C: 5, D: 6 },
        { A: 10, B: 2, C: 1, D: 4 }, { A: 14, B: 1, C: 3, D: 7 }, { A: 12, B: 1, C: 7, D: 8 }
      ];
      const { A, B, C, D } = R.pick(cases);
      const impN = B * D + C;
      const g = H.gcd(A, D);
      const aTop = A / g, dBot = D / g;
      const prodN = aTop * impN;
      const totTex = texMixed(prodN, dBot);

      const corr = `㉠ $${aTop}$, ㉡ $${impN}$, ㉢ $${totTex}$`;
      const wTot1 = texMixed(prodN + 1, dBot);
      const wTot2 = texMixed(prodN + dBot, dBot);
      const wrongs = [
        `㉠ $${aTop}$, ㉡ $${B + C}$, ㉢ $${totTex}$`,
        `㉠ $${g}$, ㉡ $${impN}$, ㉢ $${totTex}$`,
        `㉠ $${aTop}$, ㉡ $${impN}$, ㉢ $${wTot1}$`,
        `㉠ $${aTop + 1}$, ㉡ $${impN}$, ㉢ $${wTot2}$`,
        `㉠ $${aTop}$, ㉡ $${B * D}$, ㉢ $${wTot1}$`
      ];
      const { choices, answer } = H.choices(R, corr, wrongs);

      return {
        question: `다음 계산 과정에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracSlashCalcE181H',
          input: {
            mode: 'equation',
            boxed: true,
            rounded: true,
            steps: [
              `${A} × M(${B},${C},${D}) =`,
              { type: 'num', val: String(A), slash: true, top: '[㉠]' },
              '×',
              { type: 'frac', n: '[㉡]', d: String(D), dSlash: true, dBot: String(dBot) },
              `= [㉢]`
            ]
          }
        },
        choices,
        answer,
        solution: `$${B}\\frac{${C}}{${D}} = \\frac{${impN}}{${D}}$이고, $${A}$와 $${D}$을 $${g}$${H.josa(g, '으로')} 약분하여 계산하면 $${totTex}$이다.`
      };
    }
  });

  // e506b06: p.6, 7, 9 (자연수)×(대분수) 계산하기
  T.push({
    id: 'e506b06',
    name: '(자연수)×(대분수) 계산하기',
    pages: [6, 7, 9],
    level: 2,
    gen(R) {
      const denoms = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 18, 20, 22, 26];
      let W, B, C, D;
      for (let t = 0; t < 50; t++) {
        D = R.pick(denoms);
        C = R.int(1, Math.min(9, D - 1));
        if (H.gcd(C, D) !== 1) continue;
        B = R.int(1, 4);
        W = R.int(2, 20);
        if (H.gcd(W, D) > 1 || D <= 10) break;
      }
      const impN = B * D + C;
      const num = W * impN, den = D;
      const corr = `$${texMixed(num, den)}$`;
      const wrongs = fracWrongs(num, den, W, C, D);
      // 자연수 부분만 곱하고 분수를 그대로 붙인 흔한 오답 추가
      wrongs.unshift(`$${W * B}\\frac{${C}}{${D}}$`);
      const { choices, answer } = H.choices(R, corr, wrongs);
      const color = R.pick(['파랑', '초록', '노랑', '분홍', '보라']);

      return {
        question: `다음을 계산한 값을 고르세요.`,
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'box',
            lines: [`${W} × M(${B},${C},${D})`],
            align: 'center',
            rounded: true,
            borderColor: color
          }
        },
        choices,
        answer,
        solution: `$${W} \\times ${B}\\frac{${C}}{${D}} = ${W} \\times \\frac{${impN}}{${D}} = ${texMixed(num, den)}$이다.`
      };
    }
  });

  // e506b07: p.8 (자연수)×(대분수) ㄱ자 표 채우기
  T.push({
    id: 'e506b07',
    name: '(자연수)×(대분수) - 곱셈 표 채우기',
    pages: [8],
    level: 3,
    gen(R) {
      const items = [
        [4, 2, 1, 4, 1, 5, 6], [5, 2, 2, 5, 1, 2, 3], [6, 1, 8, 9, 3, 5, 6], [8, 2, 3, 4, 1, 7, 10],
        [9, 3, 2, 3, 1, 4, 27], [15, 1, 7, 20, 2, 4, 5], [21, 2, 3, 7, 1, 1, 14], [30, 2, 5, 6, 4, 8, 15],
        [4, 1, 3, 4, 2, 1, 6], [6, 2, 1, 3, 1, 5, 9], [8, 1, 3, 4, 2, 3, 10], [9, 2, 1, 3, 1, 5, 18],
        [10, 2, 3, 5, 1, 3, 4], [12, 1, 3, 4, 2, 5, 8], [14, 1, 2, 7, 2, 3, 14], [15, 2, 1, 5, 1, 3, 10],
        [16, 1, 3, 8, 2, 1, 4], [18, 1, 5, 9, 2, 1, 6], [20, 1, 3, 5, 2, 1, 10], [12, 2, 1, 6, 1, 4, 9]
      ];
      const [W, w1, n1, d1, w2, n2, d2] = R.pick(items);
      const num1 = W * (w1 * d1 + n1), den1 = d1;
      const num2 = W * (w2 * d2 + n2), den2 = d2;
      const ans1 = texMixed(num1, den1);
      const ans2 = texMixed(num2, den2);
      const corr = `㉠ $${ans1}$, ㉡ $${ans2}$`;

      const w1List = fracWrongs(num1, den1, W, n1, d1).map(s => s.replace(/\$/g, '')).filter(x => Math.abs(texVal(x) - texVal(ans1)) > 1e-9);
      const w2List = fracWrongs(num2, den2, W, n2, d2).map(s => s.replace(/\$/g, '')).filter(x => Math.abs(texVal(x) - texVal(ans2)) > 1e-9);
      const wrongs = [
        `㉠ $${ans2}$, ㉡ $${ans1}$`,
        `㉠ $${w1List[0]}$, ㉡ $${ans2}$`,
        `㉠ $${ans1}$, ㉡ $${w2List[0]}$`,
        `㉠ $${w1List[0]}$, ㉡ $${w2List[0]}$`,
        `㉠ $${w1List[1] || w1List[0]}$, ㉡ $${w2List[1] || w2List[0]}$`
      ];
      const { choices, answer } = H.choices(R, corr, wrongs);

      return {
        question: `빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawLTablee506b',
          input: {
            center: String(W),
            right: `M(${w1},${n1},${d1})`,
            bottom: `M(${w2},${n2},${d2})`,
            outRight: '㉠',
            outBottom: '㉡'
          }
        },
        choices,
        answer,
        solution: `㉠은 $${W} \\times ${w1}\\frac{${n1}}{${d1}} = ${ans1}$이고, ㉡은 $${W} \\times ${w2}\\frac{${n2}}{${d2}} = ${ans2}$이다.`
      };
    }
  });

  // e506b08: p.10 (자연수)×(대분수) 화살표 연산
  T.push({
    id: 'e506b08',
    name: '(자연수)×(대분수) - 화살표 연산',
    pages: [10],
    level: 2,
    gen(R) {
      const items = [
        [5, 1, 2, 7], [3, 3, 2, 9], [10, 4, 2, 15], [2, 2, 5, 8], [8, 2, 1, 3],
        [11, 2, 1, 22], [4, 4, 1, 6], [6, 1, 4, 9], [7, 3, 1, 14], [9, 1, 5, 18],
        [4, 2, 1, 6], [5, 1, 7, 10], [6, 2, 3, 8], [10, 1, 4, 15], [7, 1, 3, 14],
        [6, 3, 5, 8], [5, 3, 1, 10], [4, 2, 5, 8], [6, 2, 1, 9], [5, 3, 2, 15],
        [8, 2, 3, 10], [9, 3, 5, 6]
      ];
      const [W, B, C, D] = R.pick(items);
      const impN = B * D + C;
      const num = W * impN, den = D;
      const corr = `$${texMixed(num, den)}$`;
      const wrongs = fracWrongs(num, den, W, C, D);
      wrongs.unshift(`$${W * B}\\frac{${C}}{${D}}$`);
      const { choices, answer } = H.choices(R, corr, wrongs);
      const color = R.pick(['파랑', '초록', '노랑', '분홍']);

      return {
        question: `그림을 보고 ㉠에 알맞은 수를 고르세요.`,
        figure: {
          tool: 'drawFracFlowWheelE181H',
          input: {
            mode: 'flow',
            start: String(W),
            steps: [{ op: `× M(${B},${C},${D})`, out: '[㉠]' }],
            color
          }
        },
        choices,
        answer,
        solution: `$${W} \\times ${B}\\frac{${C}}{${D}} = ${W} \\times \\frac{${impN}}{${D}} = ${texMixed(num, den)}$이다.`
      };
    }
  });

  // e506b09: p.11 (단위분수)×(단위분수) 계산 과정 빈칸 채우기
  T.push({
    id: 'e506b09',
    name: '(단위분수)×(단위분수) - 분모끼리 곱하는 과정',
    pages: [11],
    level: 1,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 9);
      const prod = a * b;
      const corr = `㉠ $${a}$, ㉡ $${b}$, ㉢ $${prod}$`;
      const wrongs = [
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${a + b}$`,
        `㉠ $${b}$, ㉡ $${a}$, ㉢ $${a + b}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${prod + a}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${prod - 1}$`,
        `㉠ $${a + 1}$, ㉡ $${b}$, ㉢ $${(a + 1) * b}$`
      ];
      const { choices, answer } = H.choices(R, corr, wrongs);

      return {
        question: `다음 계산 과정에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracCalcE182H',
          input: {
            mode: 'box',
            style: 'rounded',
            lines: [`F(1,${a}) × F(1,${b}) = BIGF(1|[㉠] _ × _ [㉡]) = F(1,[㉢])`]
          }
        },
        choices,
        answer,
        solution: `단위분수끼리의 곱셈은 분자는 $1$로 그대로 두고 분모끼리 곱하므로 $\\frac{1}{${a}} \\times \\frac{1}{${b}} = \\frac{1}{${a} \\times ${b}} = \\frac{1}{${prod}}$이다.`
      };
    }
  });

  // e506b10: p.12, 13 (단위분수)×(단위분수) 계산하기
  T.push({
    id: 'e506b10',
    name: '(단위분수)×(단위분수) 계산하기',
    pages: [12, 13],
    level: 1,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 9);
      const prod = a * b;
      const corr = `$\\frac{1}{${prod}}$`;
      const wrongs = [
        `$\\frac{1}{${a + b}}$`,
        `$\\frac{2}{${prod}}$`,
        `$\\frac{2}{${a + b}}$`,
        `$\\frac{1}{${prod + a}}$`,
        `$\\frac{1}{${Math.max(2, prod - b)}}$`,
        `$\\frac{1}{${prod + 1}}$`,
        `$\frac{1}{${prod + 2}}$`,
        `$\frac{1}{${prod + b}}$`,
        `$\frac{1}{${prod + a + b}}$`
      ];
      const { choices, answer } = H.choices(R, corr, wrongs);
      const color = R.pick(['파랑', '초록', '노랑', '분홍', '보라']);

      return {
        question: `다음을 계산한 값을 고르세요.`,
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'box',
            lines: [`F(1,${a}) × F(1,${b})`],
            align: 'center',
            rounded: true,
            borderColor: color
          }
        },
        choices,
        answer,
        solution: `$\\frac{1}{${a}} \\times \\frac{1}{${b}} = \\frac{1}{${a} \\times ${b}} = \\frac{1}{${prod}}$이다.`
      };
    }
  });

  // e506b11: p.14 (단위분수)×(단위분수) 크기 비교하기
  T.push({
    id: 'e506b11',
    name: '(단위분수)×(단위분수) - 크기 비교하기',
    pages: [14],
    level: 2,
    gen(R) {
      // 학습지 p.14 (1)~(8)은 단위분수 1개와 단위분수 곱 비교, (9)~(14)는 양쪽 모두 단위분수 곱 비교
      // 5지선다 객관식으로 구성하기 위해 ㉠(단위분수 1개 vs 곱), ㉡(단위분수 곱 vs 곱) 두 줄의 크기 비교 기호를 차례로 고르게 한다.
      const a1 = R.int(2, 9);
      const b1 = R.int(2, 9);
      const leftFirst = R.int(0, 1) === 0;
      const line1 = leftFirst
        ? `F(1,${a1}) × F(1,${b1}) (㉠) F(1,${a1})`
        : `F(1,${a1}) (㉠) F(1,${a1}) × F(1,${b1})`;
      const sign1 = leftFirst ? '<' : '>';

      const a2 = R.int(2, 9);
      const b2 = R.int(2, 9);
      let c2 = R.int(2, 9);
      let d2 = R.int(2, 9);
      if (a2 * b2 === c2 * d2 && R.int(0, 3) > 0) {
        d2 = d2 < 9 ? d2 + 1 : d2 - 1;
      }
      const pL = a2 * b2, pR = c2 * d2;
      const sign2 = pL < pR ? '>' : pL > pR ? '<' : '=';
      const line2 = `F(1,${a2}) × F(1,${b2}) (㉡) F(1,${c2}) × F(1,${d2})`;

      const corr = `㉠ $${sign1}$, ㉡ $${sign2}$`;
      const allSigns = ['>', '<', '='];
      const wrongs = [];
      for (const s1 of allSigns) {
        for (const s2 of allSigns) {
          const cand = `㉠ $${s1}$, ㉡ $${s2}$`;
          if (cand !== corr) wrongs.push(cand);
        }
      }
      const { choices, answer } = H.choices(R, corr, wrongs);

      return {
        question: `○ 안에 들어갈 $>$, $=$, $<$를 ㉠, ㉡의 차례로 알맞게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE181H',
          input: {
            lines: [line1, line2],
            boxed: true,
            rounded: true,
            align: 'center'
          }
        },
        choices,
        answer,
        solution: `㉠ 분수에 단위분수를 곱하면 크기가 작아지므로 $${sign1}$이고, ㉡ $\\frac{1}{${pL}}$과 $\\frac{1}{${pR}}$을 비교하면 $${sign2}$이다.`
      };
    }
  });

  // 로컬 보정(입력·발문만): 지운 수 둘레 글자는 대괄호 없이, 11번 발문은 그림 기호에 맞춤
  T.forEach(t => { const g = t.gen; t.gen = R => { const r = g(R), I = r.figure && r.figure.input; if (I && Array.isArray(I.steps)) I.steps.forEach(x => { if (x && typeof x === 'object') for (const k of ['top', 'n', 'val']) if (x[k]) x[k] = String(x[k]).replace('[', '').replace(']', ''); }); r.question = r.question.replace('○ 안에 들어갈', '㉠, ㉡에 들어갈').replace('를 ㉠, ㉡의 차례로', '를 차례로'); return r; }; });
  return {
    unit: 'e506b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e506b',e)}}
