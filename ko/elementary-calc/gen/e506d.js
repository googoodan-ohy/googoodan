// ---- e506d
if(!CALLS['e506d']){CALLS['e506d']=1;try{
/**
 * drawThreeFracArce506d(input)
 * 세 분수의 곱셈 호 화살표 연산 그림을 그린다.
 * 필드:
 *   start: 시작 분수 문자열 (예: 'F(1,3)' 또는 'M(1,2,3)')
 *   op1: 첫 번째 곱셈 식 (예: '× F(4,9)')
 *   op2: 두 번째 곱셈 식 (예: '× F(3,4)')
 *   end: 끝 빈칸 문자열 (예: '㉠' 또는 '□')
 * 예시: { "start": "F(1,3)", "op1": "× F(4,9)", "op2": "× F(3,4)", "end": "㉠" }
 */
function drawThreeFracArce506d(input) {
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function parseToken(str) {
    const s = String(str).trim();
    let hasMul = false;
    let body = s;
    if (body.startsWith('×')) {
      hasMul = true;
      body = body.slice(1).trim();
    }
    const mMatch = body.match(/^M\((\d+),(\d+),(\d+)\)$/);
    if (mMatch) {
      return { hasMul, type: 'mixed', w: mMatch[1], n: mMatch[2], d: mMatch[3] };
    }
    const fMatch = body.match(/^F\((\d+),(\d+)\)$/);
    if (fMatch) {
      return { hasMul, type: 'frac', n: fMatch[1], d: fMatch[2] };
    }
    return { hasMul, type: 'text', text: body };
  }

  function renderMath(cx, cy, str, color) {
    const t = parseToken(str);
    let out = '';
    if (t.type === 'frac') {
      const fx = t.hasMul ? cx + 9 : cx;
      if (t.hasMul) {
        out += `<text x="${cx - 14}" y="${cy + 6}" font-family="sans-serif" font-size="16" font-weight="bold" fill="${color}" text-anchor="middle">×</text>`;
      }
      const lineW = Math.max(t.n.length, t.d.length) * 10 + 8;
      out += `<text x="${fx}" y="${cy - 6}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${color}" text-anchor="middle">${esc(t.n)}</text>`;
      out += `<line x1="${fx - lineW / 2}" y1="${cy}" x2="${fx + lineW / 2}" y2="${cy}" stroke="${color}" stroke-width="1.8" />`;
      out += `<text x="${fx}" y="${cy + 16}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${color}" text-anchor="middle">${esc(t.d)}</text>`;
    } else if (t.type === 'mixed') {
      const offset = t.hasMul ? 8 : 0;
      if (t.hasMul) {
        out += `<text x="${cx - 21}" y="${cy + 6}" font-family="sans-serif" font-size="16" font-weight="bold" fill="${color}" text-anchor="middle">×</text>`;
      }
      const wx = cx - 10 + offset;
      const fx = cx + 6 + offset;
      const lineW = Math.max(t.n.length, t.d.length) * 9 + 6;
      out += `<text x="${wx}" y="${cy + 6}" font-family="sans-serif" font-size="16" font-weight="bold" fill="${color}" text-anchor="middle">${esc(t.w)}</text>`;
      out += `<text x="${fx}" y="${cy - 6}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${color}" text-anchor="middle">${esc(t.n)}</text>`;
      out += `<line x1="${fx - lineW / 2}" y1="${cy}" x2="${fx + lineW / 2}" y2="${cy}" stroke="${color}" stroke-width="1.8" />`;
      out += `<text x="${fx}" y="${cy + 16}" font-family="sans-serif" font-size="15" font-weight="bold" fill="${color}" text-anchor="middle">${esc(t.d)}</text>`;
    } else {
      const txt = t. text === '□' ? '' : t.text;
      if (txt) {
        out += `<text x="${cx}" y="${cy + 6}" font-family="sans-serif" font-size="18" font-weight="bold" fill="${color}" text-anchor="middle">${esc(txt)}</text>`;
      }
    }
    return out;
  }

  const W = 300, H = 148;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // 호 화살표 선
  svg += `<path d="M 55 78 A 95 66 0 0 1 241 72" fill="none" stroke="#ED764B" stroke-width="3.5" stroke-linecap="round" />`;
  // 화살촉
  svg += `<polygon points="245,78 232,69 246,62" fill="#ED764B" />`;

  // 위쪽 연산 동그라미 2개
  const c1x = 112, c2x = 188, cy = 40, r = 28;
  svg += `<circle cx="${c1x}" cy="${cy}" r="${r}" fill="#D9F0E9" stroke="#176E5C" stroke-width="2" />`;
  svg += `<circle cx="${c2x}" cy="${cy}" r="${r}" fill="#D9F0E9" stroke="#176E5C" stroke-width="2" />`;

  svg += renderMath(c1x, cy, input.op1 || '× F(1,2)', '#1B3A5B');
  svg += renderMath(c2x, cy, input.op2 || '× F(1,3)', '#1B3A5B');

  // 왼쪽 시작 상자, 오른쪽 결과 상자
  const bW = 70, bH = 56, bY = 80;
  svg += `<rect x="20" y="${bY}" width="${bW}" height="${bH}" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="2" />`;
  svg += `<rect x="210" y="${bY}" width="${bW}" height="${bH}" rx="10" fill="#FFFFFF" stroke="#176E5C" stroke-width="2" />`;

  svg += renderMath(55, bY + bH / 2, input.start || 'F(1,2)', '#1B3A5B');
  svg += renderMath(245, bY + bH / 2, input.end || '㉠', '#E2553A');

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawThreeFracArce506d: function (input) {
    return drawThreeFracArce506d(input);
  }
};

REGISTER((function (H) {
  const T = [];

  function fmtTex(n, d) {
    const g = H.gcd(n, d) || 1;
    const rn = n / g, rd = d / g;
    if (rd === 1) return String(rn);
    if (rn > rd) {
      const w = Math.floor(rn / rd);
      const rem = rn % rd;
      return `${w}\\frac{${rem}}{${rd}}`;
    }
    return `\\frac{${rn}}{${rd}}`;
  }

  function fmtTool(n, d) {
    if (n > d && n % d !== 0) {
      const w = Math.floor(n / d);
      const rem = n % d;
      return `M(${w},${rem},${d})`;
    }
    return `F(${n},${d})`;
  }

  function fmtInputTex(n, d) {
    if (n > d && n % d !== 0) {
      const w = Math.floor(n / d);
      const rem = n % d;
      return `${w}\\frac{${rem}}{${d}}`;
    }
    return `\\frac{${n}}{${d}}`;
  }

  function makeFracWrongs(n1, d1, n2, d2, n3, d3) {
    const rawN = n1 * n2 * n3;
    const rawD = d1 * d2 * d3;
    const g = H.gcd(rawN, rawD) || 1;
    const ansN = rawN / g;
    const ansD = rawD / g;

    const cand = [
      [ansN + 1, ansD],
      [Math.max(1, ansN - 1), ansD],
      [ansN, ansD + 1],
      [ansN, Math.max(2, ansD - 1)],
      [ansN + 2, ansD + 1],
      [ansN + 1, ansD + 2],
      [Math.max(1, n1 + n2 + n3), Math.max(2, d1 + d2 + d3)],
      [ansD, Math.max(2, ansN)],
      [ansN * 2, ansD + 1],
      [ansN + 3, ansD]
    ];

    const list = [];
    for (const [wn, wd] of cand) {
      if (wn > 0 && wd > 0) {
        list.push(`$${fmtTex(wn, wd)}$`);
      }
    }
    return list;
  }

  // 유형 1: 세 진분수의 곱셈 (p.1 전반, p.2 전반)
  T.push({
    id: 'e506d01',
    name: '세 진분수의 곱셈',
    pages: [1, 2],
    level: 2,
    gen(R) {
      let n1, d1, n2, d2, n3, d3;
      const mode = R.int(1, 3);
      if (mode === 1) {
        // 두 번 약분되는 세 진분수
        const k1 = R.int(2, 5);
        const k2 = R.int(2, 4);
        const a = R.int(1, 3);
        const b = R.int(2, 5);
        const c = R.int(1, 4);
        const d = R.int(2, 5);

        const nums = [k1, k2, c];
        const dens = [b * k1, d * k2, a + c + 1];
        // 진분수가 되도록 조합
        n1 = k1; d1 = k1 * R.int(2, 4);
        n2 = k2; d2 = k1 * R.int(2, 3);
        n3 = R.int(1, 4); d3 = k2 * R.int(2, 3);
        if (n1 >= d1) n1 = d1 - 1;
        if (n2 >= d2) n2 = d2 - 1;
        if (n3 >= d3) n3 = d3 - 1;
      } else if (mode === 2) {
        // 교차 약분 형태 (예: 5/6 * 4/15 * 8/9)
        const pool = [
          [[2, 3], [1, 8], [3, 5]],
          [[3, 5], [1, 7], [1, 6]],
          [[5, 6], [4, 15], [8, 9]],
          [[5, 7], [14, 19], [3, 5]],
          [[3, 10], [5, 6], [7, 9]],
          [[4, 21], [3, 8], [6, 7]],
          [[3, 4], [1, 2], [7, 9]],
          [[3, 8], [4, 5], [1, 6]],
          [[2, 5], [3, 4], [1, 6]],
          [[4, 15], [5, 7], [9, 10]],
          [[3, 16], [4, 5], [2, 9]],
          [[7, 18], [1, 7], [9, 20]],
          [[3, 7], [14, 15], [5, 6]],
          [[4, 9], [3, 8], [6, 7]],
          [[5, 12], [3, 10], [4, 7]],
          [[2, 9], [3, 14], [7, 8]],
          [[5, 8], [4, 15], [3, 7]],
          [[6, 11], [11, 18], [3, 5]],
          [[7, 12], [4, 21], [9, 10]],
          [[8, 15], [5, 12], [9, 14]],
          [[3, 14], [7, 9], [6, 11]],
          [[5, 16], [8, 15], [3, 10]],
          [[4, 7], [7, 12], [3, 5]],
          [[9, 14], [7, 18], [4, 15]]
        ];
        const picked = R.shuffle(R.pick(pool));
        [n1, d1] = picked[0];
        [n2, d2] = picked[1];
        [n3, d3] = picked[2];
      } else {
        const dens = R.sample([3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21], 3);
        d1 = dens[0]; d2 = dens[1]; d3 = dens[2];
        n1 = R.int(1, Math.min(d1 - 1, 9));
        n2 = R.int(1, Math.min(d2 - 1, 9));
        n3 = R.int(1, Math.min(d3 - 1, 9));
      }

      const f1Tex = fmtInputTex(n1, d1);
      const f2Tex = fmtInputTex(n2, d2);
      const f3Tex = fmtInputTex(n3, d3);

      const rawN = n1 * n2 * n3;
      const rawD = d1 * d2 * d3;
      const ansTex = fmtTex(rawN, rawD);

      const style = R.pick(['rect', 'rounded', 'purple', 'tag']);
      const figure = {
        tool: 'drawFracCalcE182H',
        input: {
          mode: 'box',
          style,
          lines: [`${fmtTool(n1, d1)} × ${fmtTool(n2, d2)} × ${fmtTool(n3, d3)}`]
        }
      };

      const question = `다음을 계산한 값을 고르세요.`;
      const correct = `$${ansTex}$`;
      const wrongs = makeFracWrongs(n1, d1, n2, d2, n3, d3);
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `$${f1Tex} \\times ${f2Tex} \\times ${f3Tex} = ${ansTex}$이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 유형 2: 대분수가 있는 세 분수의 곱셈 (p.1 후반, p.2 후반)
  T.push({
    id: 'e506d02',
    name: '대분수가 있는 세 분수의 곱셈',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const pool = [
        // 대분수 1개 + 진분수 2개
        [[7, 4], [5, 6], [2, 7]],
        [[4, 5], [5, 3], [5, 8]],
        [[2, 7], [14, 9], [3, 4]],
        [[9, 8], [1, 10], [4, 9]],
        [[11, 6], [4, 5], [1, 22]],
        [[15, 4], [1, 20], [2, 7]],
        [[3, 7], [14, 5], [5, 6]],
        [[1, 12], [17, 15], [6, 17]],
        [[4, 9], [12, 5], [3, 4]],
        [[3, 8], [4, 25], [25, 7]],
        [[7, 5], [5, 14], [4, 9]],
        [[9, 7], [7, 12], [4, 15]],
        [[11, 8], [4, 11], [3, 5]],
        [[8, 5], [5, 12], [3, 10]],
        [[3, 10], [15, 8], [4, 9]],
        [[5, 12], [18, 7], [7, 15]],
        [[2, 9], [15, 8], [6, 25]],
        [[13, 6], [3, 13], [4, 7]],
        [[14, 9], [3, 7], [5, 8]],
        // 대분수 2개 + 진분수 1개
        [[4, 3], [5, 14], [14, 9]],
        [[7, 5], [3, 8], [16, 21]],
        [[9, 4], [2, 15], [10, 9]],
        [[8, 7], [14, 9], [3, 16]],
        [[7, 6], [9, 14], [4, 15]],
        // 대분수 3개
        [[16, 5], [15, 8], [11, 9]],
        [[7, 4], [8, 7], [6, 5]],
        [[9, 5], [10, 9], [7, 6]],
        [[5, 3], [9, 8], [12, 5]]
      ];

      const base = R.pick(pool);
      const picked = R.shuffle(base);
      const [n1, d1] = picked[0];
      const [n2, d2] = picked[1];
      const [n3, d3] = picked[2];

      const f1Tex = fmtInputTex(n1, d1);
      const f2Tex = fmtInputTex(n2, d2);
      const f3Tex = fmtInputTex(n3, d3);

      const imp1Tex = `\\frac{${n1}}{${d1}}`;
      const imp2Tex = `\\frac{${n2}}{${d2}}`;
      const imp3Tex = `\\frac{${n3}}{${d3}}`;

      const rawN = n1 * n2 * n3;
      const rawD = d1 * d2 * d3;
      const ansTex = fmtTex(rawN, rawD);

      const style = R.pick(['rect', 'rounded', 'purple', 'tag']);
      const figure = {
        tool: 'drawFracCalcE182H',
        input: {
          mode: 'box',
          style,
          lines: [`${fmtTool(n1, d1)} × ${fmtTool(n2, d2)} × ${fmtTool(n3, d3)}`]
        }
      };

      const question = `다음을 계산한 값을 고르세요.`;
      const correct = `$${ansTex}$`;
      const wrongs = makeFracWrongs(n1, d1, n2, d2, n3, d3);
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `대분수를 가분수로 바꾸어 계산하면 $${f1Tex} \\times ${f2Tex} \\times ${f3Tex} = ${imp1Tex} \\times ${imp2Tex} \\times ${imp3Tex} = ${ansTex}$이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 유형 3: 세 분수의 곱셈 - 빈 곳에 알맞은 수 넣기 (p.3)
  T.push({
    id: 'e506d03',
    name: '세 분수의 곱셈 - 화살표 연산',
    pages: [3],
    level: 3,
    gen(R) {
      const pool = [
        // 원본 p.3 기반 + 같은 난이도·수 범위 쌍둥이 조합
        [[1, 3], [4, 9], [3, 4]],
        [[4, 7], [3, 4], [8, 15]],
        [[7, 8], [2, 5], [5, 14]],
        [[5, 3], [4, 5], [7, 12]],
        [[3, 2], [3, 10], [16, 9]],
        [[24, 7], [5, 8], [4, 5]],
        [[25, 6], [7, 5], [9, 14]],
        [[5, 12], [1, 2], [4, 5]],
        [[3, 4], [13, 20], [5, 26]],
        [[11, 8], [16, 7], [5, 4]],
        [[2, 5], [5, 8], [4, 7]],
        [[3, 7], [7, 12], [4, 9]],
        [[5, 6], [3, 10], [8, 9]],
        [[4, 9], [9, 16], [8, 15]],
        [[7, 10], [5, 14], [4, 9]],
        [[7, 4], [8, 21], [3, 5]],
        [[9, 5], [5, 12], [8, 9]],
        [[11, 6], [3, 11], [4, 7]],
        [[14, 5], [5, 7], [3, 8]],
        [[15, 8], [4, 15], [6, 7]],
        [[8, 3], [9, 16], [4, 9]],
        [[13, 6], [12, 13], [3, 8]],
        [[5, 9], [18, 25], [5, 12]],
        [[7, 15], [5, 14], [6, 7]],
        [[9, 8], [16, 27], [3, 10]]
      ];

      const item = R.pick(pool);
      const [n1, d1] = item[0];
      const opPair = R.shuffle([item[1], item[2]]);
      const [n2, d2] = opPair[0];
      const [n3, d3] = opPair[1];

      const f1Tex = fmtInputTex(n1, d1);
      const f2Tex = fmtInputTex(n2, d2);
      const f3Tex = fmtInputTex(n3, d3);

      const rawN = n1 * n2 * n3;
      const rawD = d1 * d2 * d3;
      const ansTex = fmtTex(rawN, rawD);

      const figure = {
        tool: 'drawThreeFracArce506d',
        input: {
          start: fmtTool(n1, d1),
          op1: `× ${fmtTool(n2, d2)}`,
          op2: `× ${fmtTool(n3, d3)}`,
          end: '㉠'
        }
      };

      const question = `빈 곳 ㉠에 알맞은 수를 고르세요.`;
      const correct = `$${ansTex}$`;
      const wrongs = makeFracWrongs(n1, d1, n2, d2, n3, d3);
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `$${f1Tex} \\times ${f2Tex} \\times ${f3Tex} = ${ansTex}$이므로 ㉠에 알맞은 수는 $${ansTex}$이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 로컬 보정: 아르곤 수리 도구(Fix3)로 바꿔 씀
  T.forEach(t => { if (t.id !== 'e506d03') return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && f.tool === 'drawThreeFracArce506d') f.tool = 'drawThreeFracArce506dFix3'; return r; }; });
  return {
    unit: 'e506d',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e506d',e)}}
