// ---- w320
if(!CALLS['w320']){CALLS['w320']=1;try{
/**
 * drawVertCheckRemw320(input) : 세로 나눗셈과 몫·나머지, 확인식 빈칸 도식을 그린다.
 * 필드: { d: number, dividend: number, qSym?: string, rSym?: string, c1Sym?: string, c2Sym?: string, c3Sym?: string, c4Sym?: string }
 * 예시: { d: 3, dividend: 65, qSym: '㉠', rSym: '㉡', c1Sym: '㉢', c2Sym: '㉣', c3Sym: '㉤', c4Sym: '㉥' }
 */
function drawVertCheckRemw320(input) {
  const d = input.d, div = String(input.dividend);
  const qS = input.qSym || '㉠', rS = input.rSym || '㉡';
  const c1 = input.c1Sym || '㉢', c2 = input.c2Sym || '㉣', c3 = input.c3Sym || '㉤', c4 = input.c4Sym || '㉥';
  const W = 320, H = 210;
  function box(x, y, w, h, txt) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 6) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + txt + '</text>';
  }
  function tag(x, y, w, h, txt) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.2"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 6) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">' + txt + '</text>';
  }
  const digits = div.split('');
  let divTxt = '';
  for (let i = 0; i < digits.length; i++) {
    divTxt += '<text x="' + (152 + i * 24) + '" y="42" text-anchor="middle" font-size="20" font-weight="bold" fill="#1B3A5B">' + digits[i] + '</text>';
  }
  const barW = digits.length * 24 + 16;
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' +
    '<text x="120" y="42" text-anchor="middle" font-size="20" font-weight="bold" fill="#1B3A5B">' + d + '</text>' +
    '<path d="M 132 18 Q 140 31 132 46 M 133 18 L ' + (133 + barW) + ' 18" fill="none" stroke="#1B3A5B" stroke-width="2"/>' +
    divTxt +
    tag(24, 68, 32, 28, '몫') +
    '<line x1="62" y1="96" x2="146" y2="96" stroke="#176E5C" stroke-width="1.6"/>' +
    box(86, 62, 36, 30, qS) +
    tag(164, 68, 56, 28, '나머지') +
    '<line x1="226" y1="96" x2="300" y2="96" stroke="#176E5C" stroke-width="1.6"/>' +
    box(245, 62, 36, 30, rS) +
    tag(36, 118, 44, 28, '확인') +
    '<text x="95" y="138" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">' + d + ' ×</text>' +
    box(116, 116, 38, 30, c1) +
    '<text x="166" y="138" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">=</text>' +
    box(180, 116, 42, 30, c2) +
    '<path d="M 118 175 L 138 175 L 138 169 L 148 178 L 138 187 L 138 181 L 118 181 Z" fill="#ED764B"/>' +
    box(156, 162, 42, 30, c2) +
    '<text x="210" y="183" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">+</text>' +
    box(222, 162, 36, 30, c3) +
    '<text x="270" y="183" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">=</text>' +
    box(282, 162, 32, 30, c4) +
    '</svg>';
}

/**
 * drawStoryCheckBoxw320(input) : 상황 문장 상자와 나눗셈식·확인식 빈칸을 그린다.
 * 필드: { lines: string[], divEq: (string|{box:string})[], checkEq: (string|{box:string})[] }
 * 예시: { lines: ['초콜릿 57개를 9명에게 똑같이 나누어 주었더','니 한 사람에게 6개씩 나누어 주고 3개가 남았','습니다.'], divEq: [{box:'㉠'},'÷ 9 =',{box:'㉡'},'…',{box:'㉢'}], checkEq: ['9 ×',{box:'㉡'},'=',{box:'㉣'},',',{box:'㉣'},'+',{box:'㉢'},'=',{box:'㉠'}] }
 */
function drawStoryCheckBoxw320(input) {
  const lines = input.lines || [];
  const divEq = input.divEq || [];
  const checkEq = input.checkEq || [];
  const W = 336, boxH = lines.length * 24 + 20, H = boxH + 106;
  function renderTokens(tokens, startX, y, label) {
    let x = startX;
    let out = '<text x="' + x + '" y="' + y + '" text-anchor="end" font-size="15" font-weight="bold" fill="#1B3A5B">' + label + '</text>';
    x += 8;
    for (let i = 0; i < tokens.length; i++) {
      const tk = tokens[i];
      if (typeof tk === 'string') {
        const w = tk.length * 9 + 6;
        out += '<text x="' + (x + w / 2) + '" y="' + y + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + tk + '</text>';
        x += w + 2;
      } else if (tk && tk.box) {
        out += '<rect x="' + x + '" y="' + (y - 20) + '" width="30" height="26" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>' +
          '<text x="' + (x + 15) + '" y="' + (y - 2) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">' + tk.box + '</text>';
        x += 34;
      }
    }
    return out;
  }
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  svg += '<rect x="12" y="10" width="' + (W - 24) + '" height="' + boxH + '" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
  for (let i = 0; i < lines.length; i++) {
    svg += '<text x="26" y="' + (34 + i * 24) + '" font-size="15" fill="#1B3A5B">' + lines[i] + '</text>';
  }
  svg += renderTokens(divEq, 110, boxH + 42, '(나눗셈식)');
  svg += renderTokens(checkEq, 78, boxH + 84, '(확인)');
  svg += '</svg>';
  return svg;
}

/**
 * drawScaleDivEqsw320(input) : 위아래 나눗셈식과 배수 화살표를 그린다.
 * 필드: { topDividend: number, bottomDividend: number, topDivisor: number, bottomDivisor: number, scale: number, leftScaleText: string, rightScaleText: string, topSym: string, botSym: string }
 * 예시: { topDividend: 40, bottomDividend: 80, topDivisor: 2, bottomDivisor: 4, leftScaleText: '2배', rightScaleText: '2배', topSym: '㉠', botSym: '㉡' }
 */
function drawScaleDivEqsw320(input) {
  const W = 280, H = 136;
  const tA = input.topDividend, bA = input.bottomDividend;
  const tB = input.topDivisor, bB = input.bottomDivisor;
  const lTxt = input.leftScaleText || '', rTxt = input.rightScaleText || '';
  const tS = input.topSym || '㉠', bS = input.botSym || '㉡';
  function rBox(x, y, txt) {
    return '<rect x="' + x + '" y="' + y + '" width="44" height="30" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>' +
      '<text x="' + (x + 22) + '" y="' + (y + 21) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + txt + '</text>';
  }
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' +
    '<text x="95" y="34" text-anchor="middle" font-size="20" font-weight="bold" fill="#1B3A5B">' + tA + '</text>' +
    '<text x="122" y="34" text-anchor="middle" font-size="20" font-weight="bold" fill="#1B3A5B">÷</text>' +
    '<text x="145" y="34" text-anchor="middle" font-size="20" font-weight="bold" fill="#1B3A5B">' + tB + '</text>' +
    '<text x="170" y="34" text-anchor="middle" font-size="20" font-weight="bold" fill="#1B3A5B">=</text>' +
    rBox(186, 13, tS) +
    '<line x1="95" y1="44" x2="95" y2="78" stroke="#ED764B" stroke-width="2"/>' +
    '<polygon points="95,84 90,75 100,75" fill="#ED764B"/>' +
    '<text x="86" y="68" text-anchor="end" font-size="15" font-weight="bold" fill="#1B3A5B">' + lTxt + '</text>' +
    '<line x1="145" y1="44" x2="145" y2="78" stroke="#ED764B" stroke-width="2"/>' +
    '<polygon points="145,84 140,75 150,75" fill="#ED764B"/>' +
    '<text x="154" y="68" text-anchor="start" font-size="15" font-weight="bold" fill="#1B3A5B">' + rTxt + '</text>' +
    '<text x="95" y="112" text-anchor="middle" font-size="20" font-weight="bold" fill="#1B3A5B">' + bA + '</text>' +
    '<text x="122" y="112" text-anchor="middle" font-size="20" font-weight="bold" fill="#1B3A5B">÷</text>' +
    '<text x="145" y="112" text-anchor="middle" font-size="20" font-weight="bold" fill="#1B3A5B">' + bB + '</text>' +
    '<text x="170" y="112" text-anchor="middle" font-size="20" font-weight="bold" fill="#1B3A5B">=</text>' +
    rBox(186, 91, bS) +
    '</svg>';
}

const NEW_TOOLS = {
  drawVertCheckRemw320: drawVertCheckRemw320,
  drawStoryCheckBoxw320: drawStoryCheckBoxw320,
  drawScaleDivEqsw320: drawScaleDivEqsw320
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (문항 1, 2) - 3단계
  T.push({
    id: 'w32001',
    name: '나눗셈의 몫과 나머지 구하기 (두 자리 수 ÷ 한 자리 수)',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const d = R.int(3, 8);
      const q = R.int(12, Math.floor(98 / d));
      const r = R.int(1, d - 1);
      const a = d * q + r;
      const correct = '몫: $' + q + '$, 나머지: $' + r + '$';
      const wrongs = [
        '몫: $' + (q + 1) + '$, 나머지: $' + r + '$',
        '몫: $' + (q - 1) + '$, 나머지: $' + r + '$',
        '몫: $' + q + '$, 나머지: $' + ((r % (d - 1)) + 1) + '$',
        '몫: $' + (q + 1) + '$, 나머지: $' + ((r % (d - 1)) + 1) + '$',
        '몫: $' + (q - 1) + '$, 나머지: $' + (d - r) + '$',
        '몫: $' + (q + 2) + '$, 나머지: $' + r + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫과 나머지를 바르게 짝 지은 것을 고르세요.',
        figure: { tool: 'drawDivDiagramE70H', input: { mode: 'textBox', lines: [a + ' ÷ ' + d] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + ' \\div ' + d + ' = ' + q + ' \\cdots ' + r + '$이므로 몫은 $' + q + '$, 나머지는 $' + r + '$이다.'
      };
    }
  });

  // 묶음 2-A (문항 3) - 3단계
  T.push({
    id: 'w32002',
    name: '큰 수를 작은 수로 나눈 몫과 나머지 (타원-상자-원 도식)',
    pages: [3],
    level: 3,
    gen(R) {
      const d = R.int(3, 8);
      const q = R.int(12, Math.floor(98 / d));
      const r = R.int(1, d - 1);
      const a = d * q + r;
      const swap = R.int(0, 1) === 1;
      const top = swap ? d : a;
      const bot = swap ? a : d;
      const correct = '㉠ $' + q + '$, ㉡ $' + r + '$';
      const r2 = (r % (d - 1)) + 1;
      const wrongs = [
        '㉠ $' + (q + 1) + '$, ㉡ $' + r + '$',
        '㉠ $' + (q - 1) + '$, ㉡ $' + r + '$',
        '㉠ $' + q + '$, ㉡ $' + r2 + '$',
        '㉠ $' + (q - 1) + '$, ㉡ $' + (d - r) + '$',
        '㉠ $' + (q + 2) + '$, ㉡ $' + r + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '큰 수를 작은 수로 나눈 몫을 ㉠, 나머지를 ㉡이라 할 때 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawDivCalcE95H', input: { mode: 'flowOp', top: top, bot: bot, box: '㉠', circle: '㉡' } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + ' \\div ' + d + ' = ' + q + ' \\cdots ' + r + '$이므로 ㉠은 $' + q + '$, ㉡은 $' + r + '$이다.'
      };
    }
  });

  // 묶음 2-B (문항 4) - 3단계
  T.push({
    id: 'w32003',
    name: '나눗셈 표에서 몫과 나머지 구하기',
    pages: [4],
    level: 3,
    gen(R) {
      const d1 = R.int(4, 7);
      const d2 = d1 + R.int(1, 2);
      const q1 = R.int(12, Math.floor(95 / d1));
      const r1 = R.int(1, d1 - 1);
      const a1 = d1 * q1 + r1;
      const q2 = R.int(12, Math.floor(95 / d2));
      const r2 = R.int(1, d2 - 1);
      const a2 = d2 * q2 + r2;
      const correct = '㉠ $' + q1 + '$, ㉡ $' + r1 + '$, ㉢ $' + q2 + '$, ㉣ $' + r2 + '$';
      const wrongs = [
        '㉠ $' + (q1 + 1) + '$, ㉡ $' + r1 + '$, ㉢ $' + q2 + '$, ㉣ $' + r2 + '$',
        '㉠ $' + q1 + '$, ㉡ $' + r1 + '$, ㉢ $' + (q2 + 1) + '$, ㉣ $' + r2 + '$',
        '㉠ $' + (q1 - 1) + '$, ㉡ $' + r1 + '$, ㉢ $' + (q2 - 1) + '$, ㉣ $' + r2 + '$',
        '㉠ $' + q1 + '$, ㉡ $' + (d1 - r1) + '$, ㉢ $' + q2 + '$, ㉣ $' + (d2 - r2) + '$',
        '㉠ $' + q2 + '$, ㉡ $' + r2 + '$, ㉢ $' + q1 + '$, ㉣ $' + r1 + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉢에는 몫을, ㉡, ㉣에는 나머지를 쓸 때 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDivBoxE94H',
          input: {
            mode: 'tableDiv',
            op: '÷',
            rows: [
              [a1, d1, '㉠', '㉡'],
              [a2, d2, '㉢', '㉣']
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a1 + ' \\div ' + d1 + ' = ' + q1 + ' \\cdots ' + r1 + '$이고, $' + a2 + ' \\div ' + d2 + ' = ' + q2 + ' \\cdots ' + r2 + '$이다.'
      };
    }
  });

  // 묶음 3 (문항 5) - 4단계
  T.push({
    id: 'w32004',
    name: '나누어떨어지는 식과 나누어떨어지지 않는 식 찾기',
    pages: [5],
    level: 4,
    gen(R) {
      const d = R.int(4, 9);
      const askNot = R.int(0, 1) === 1;
      const mults = [];
      for (let q = Math.ceil(30 / d); q <= Math.floor(98 / d); q++) mults.push(q * d);
      const nonMults = [];
      for (let n = 31; n <= 98; n++) if (n % d !== 0) nonMults.push(n);
      let correct, wrongs;
      if (askNot) {
        const ansN = R.pick(nonMults);
        const wNs = R.sample(mults, 5);
        correct = '$' + ansN + ' \\div ' + d + '$';
        wrongs = wNs.map(x => '$' + x + ' \\div ' + d + '$');
      } else {
        const ansN = R.pick(mults);
        const wNs = R.sample(nonMults, 5);
        correct = '$' + ansN + ' \\div ' + d + '$';
        wrongs = wNs.map(x => '$' + x + ' \\div ' + d + '$');
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: H.m(d, '으로') + ' 나누어떨어지는 식' + (askNot ? '이 아닌 것' : '') + '을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: correct + '의 나머지가 ' + (askNot ? '있으므로 나누어떨어지지 않는다.' : '없으므로 나누어떨어진다.')
      };
    }
  });

  // 묶음 4 (문항 6, 7) - 4단계
  T.push({
    id: 'w32005',
    name: '물건을 똑같이 나누어 담고 남는 개수 구하기',
    pages: [6, 7],
    level: 4,
    gen(R) {
      const item = R.pick([
        { name: '귤', box: '봉지' },
        { name: '사과', box: '바구니' },
        { name: '배', box: '상자' },
        { name: '감', box: '봉지' },
        { name: '복숭아', box: '바구니' }
      ]);
      const d = R.int(4, 8);
      const q = R.int(11, Math.floor(95 / d));
      const r = R.int(1, d - 1);
      const a = d * q + r;
      return {
        question: item.name + ' $' + a + '$개를 한 ' + item.box + '에 $' + d + '$개씩 담으려고 합니다. ' + item.box + '에 담고 남는 ' + item.name + H.josa(item.name, '은는') + ' 몇 개인지 구하세요.',
        answer: r,
        solution: '$' + a + ' \\div ' + d + ' = ' + q + ' \\cdots ' + r + '$이므로 남는 ' + item.name + H.josa(item.name, '은는') + ' $' + r + '$개이다.'
      };
    }
  });

  // 묶음 5 (문항 8, 9) - 3단계
  T.push({
    id: 'w32006',
    name: '(세 자리 수) ÷ (한 자리 수) 계산하기 (나누어떨어지는 경우)',
    pages: [8, 9],
    level: 3,
    gen(R) {
      const d = R.int(2, 8);
      const qMin = Math.max(112, Math.ceil(200 / d));
      const qMax = Math.floor(980 / d);
      const pool = [];
      for (let q = qMin; q <= qMax; q++) {
        if (q % 10 !== 0 && (q * d) % 10 !== 0) pool.push(q);
      }
      const q = R.pick(pool);
      const a = d * q;
      return {
        question: '나눗셈을 계산하세요.',
        figure: { tool: 'drawDivDiagramE70H', input: { mode: 'textBox', lines: [a + ' ÷ ' + d] } },
        answer: q,
        solution: '$' + a + ' \\div ' + d + ' = ' + q + '$이다.'
      };
    }
  });

  // 묶음 6 (문항 10, 11) - 3단계
  T.push({
    id: 'w32007',
    name: '화살표 연산 상자에서 (세 자리 수) ÷ (한 자리 수)의 몫 구하기',
    pages: [10, 11],
    level: 3,
    gen(R) {
      const d = R.int(3, 8);
      const useZero = R.int(0, 1) === 1;
      let q;
      if (useZero) {
        q = R.int(12, Math.floor(96 / d)) * 10;
      } else {
        const qMin = Math.max(112, Math.ceil(210 / d));
        const qMax = Math.floor(980 / d);
        q = R.int(qMin, qMax);
        if (q % 10 === 0) q += 2;
      }
      const a = d * q;
      const mode = R.int(0, 1) === 0 ? 'flowOp' : 'machine';
      const fig = mode === 'flowOp'
        ? { tool: 'drawMulDiagramE48H', input: { mode: 'flowOp', start: a, op: '÷ ' + d, end: '□' } }
        : { tool: 'drawMulDiagramE74H', input: { mode: 'machine', dir: 'v', inp: a, op: '÷ ' + d } };
      return {
        question: '빈칸에 알맞은 몫을 쓰세요.',
        figure: fig,
        answer: q,
        solution: '$' + a + ' \\div ' + d + ' = ' + q + '$이다.'
      };
    }
  });

  // 묶음 7 (문항 12, 13) - 4단계
  T.push({
    id: 'w32008',
    name: '네 변의 길이의 합이 주어진 정사각형의 한 변의 길이 구하기',
    pages: [12, 13],
    level: 4,
    gen(R) {
      const q = R.int(26, 89);
      const sum = q * 4;
      return {
        question: '네 변의 길이의 합이 $' + sum + '\\text{ cm}$인 정사각형이 있습니다. 이 정사각형의 한 변의 길이는 몇 $\\text{cm}$인지 구하세요.',
        answer: q,
        solution: '정사각형은 네 변의 길이가 모두 같으므로 한 변의 길이는 $' + sum + ' \\div 4 = ' + q + '(\\text{cm})$이다.'
      };
    }
  });

  // 묶음 8 (문항 14, 15) - 3단계
  T.push({
    id: 'w32009',
    name: '(세 자리 수) ÷ (한 자리 수)의 몫과 나머지 구하기',
    pages: [14, 15],
    level: 3,
    gen(R) {
      const d = R.int(2, 8);
      const q = R.int(Math.ceil(120 / d), Math.floor(960 / d));
      const r = R.int(1, d - 1);
      const a = d * q + r;
      const correct = '㉠ $' + q + '$, ㉡ $' + r + '$';
      const r2 = (r % (d - 1)) + 1;
      const wrongs = [
        '㉠ $' + (q + 1) + '$, ㉡ $' + r + '$',
        '㉠ $' + (q - 1) + '$, ㉡ $' + r + '$',
        '㉠ $' + q + '$, ㉡ $' + r2 + '$',
        '㉠ $' + (q + 10) + '$, ㉡ $' + r + '$',
        '㉠ $' + (q - 1) + '$, ㉡ $' + (d - r) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 계산하여 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDivBoxE94H',
          input: {
            mode: 'eqRow',
            parts: [a + ' ÷ ' + d + ' = [㉠] … [㉡]']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + ' \\div ' + d + ' = ' + q + ' \\cdots ' + r + '$이므로 ㉠은 $' + q + '$, ㉡은 $' + r + '$이다.'
      };
    }
  });

  // 묶음 9 (문항 16, 17) - 4단계
  T.push({
    id: 'w32010',
    name: '(세 자리 수) ÷ (한 자리 수)의 몫과 나머지 실생활 문제',
    pages: [16, 17],
    level: 4,
    gen(R) {
      const type = R.int(0, 2);
      const d = R.int(4, 9);
      const q = R.int(24, Math.floor(750 / d));
      const r = R.int(1, d - 1);
      const a = d * q + r;
      let qText, unit1, unit2;
      if (type === 0) {
        unit1 = '개'; unit2 = '개';
        qText = '팔찌 한 개를 만드는 데 구슬 $' + d + '$개가 필요합니다. 구슬 $' + a + '$개로 팔찌를 몇 개까지 만들 수 있고 구슬은 몇 개가 남는지 차례로 짝 지은 것을 고르세요.';
      } else if (type === 1) {
        unit1 = '명'; unit2 = '개';
        qText = '과자 $' + a + '$개를 한 명에게 $' + d + '$개씩 나누어 주려고 합니다. 몇 명까지 나누어 줄 수 있고 과자는 몇 개가 남는지 차례로 짝 지은 것을 고르세요.';
      } else {
        unit1 = '상자'; unit2 = '개';
        qText = '사과 $' + a + '$개를 한 상자에 $' + d + '$개씩 담으려고 합니다. 몇 상자까지 담을 수 있고 사과는 몇 개가 남는지 차례로 짝 지은 것을 고르세요.';
      }
      const correct = '$' + q + '$' + unit1 + ', $' + r + '$' + unit2;
      const r2 = (r % (d - 1)) + 1;
      const wrongs = [
        '$' + (q + 1) + '$' + unit1 + ', $' + r + '$' + unit2,
        '$' + (q - 1) + '$' + unit1 + ', $' + r + '$' + unit2,
        '$' + q + '$' + unit1 + ', $' + r2 + '$' + unit2,
        '$' + (q + 1) + '$' + unit1 + ', $' + (d - r) + '$' + unit2,
        '$' + (q - 1) + '$' + unit1 + ', $' + r2 + '$' + unit2
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: qText,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + ' \\div ' + d + ' = ' + q + ' \\cdots ' + r + '$이므로 $' + q + '$' + unit1 + '이고 $' + r + '$' + unit2 + '가 남는다.'
      };
    }
  });

  // 묶음 10-A (문항 18) - 3단계
  T.push({
    id: 'w32011',
    name: '나눗셈식의 계산 결과가 맞는지 바르게 확인한 식 찾기',
    pages: [18],
    level: 3,
    gen(R) {
      const d = R.int(3, 8);
      const q = R.int(12, Math.floor(97 / d));
      const r = R.int(1, d - 1);
      const p = d * q;
      const a = p + r;
      const correct = '$' + d + ' \\times ' + q + ' = ' + p + '$, $' + p + ' + ' + r + ' = ' + a + '$';
      const wrongs = [
        '$' + d + ' + ' + q + ' = ' + (d + q) + '$, $' + (d + q) + ' \\times ' + r + ' = ' + ((d + q) * r) + '$',
        '$' + d + ' \\times ' + q + ' = ' + p + '$, $' + p + ' \\times ' + r + ' = ' + (p * r) + '$',
        '$' + d + ' \\times ' + q + ' = ' + p + '$, $' + p + ' - ' + r + ' = ' + (p - r) + '$',
        '$' + q + ' - ' + d + ' = ' + (q - d) + '$, $' + (q - d) + ' \\times ' + r + ' = ' + ((q - d) * r) + '$',
        '$' + d + ' \\times ' + r + ' = ' + (d * r) + '$, $' + (d * r) + ' + ' + q + ' = ' + (d * r + q) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 나눗셈식의 계산 결과가 맞는지 바르게 확인한 것을 고르세요.',
        figure: { tool: 'drawDivBoxE94H', input: { mode: 'eqBox', boxed: true, lines: [a + ' ÷ ' + d + ' = ' + q + ' … ' + r] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '(나누는 수)$\\times$(몫)은 $' + d + ' \\times ' + q + ' = ' + p + '$, $' + p + '+' + r + '=' + a + '$로 확인한다.'
      };
    }
  });

  // 묶음 10-B (문항 19) - 3단계
  T.push({
    id: 'w32012',
    name: '확인한 식을 보고 계산한 나눗셈식 찾기',
    pages: [19],
    level: 3,
    gen(R) {
      const d = R.int(3, 8);
      const q = R.int(12, Math.floor(96 / d));
      const r = R.int(1, d - 1);
      const p = d * q;
      const a = p + r;
      const correct = '$' + a + ' \\div ' + d + '$';
      const wrongs = [
        '$' + (a - 3) + ' \\div ' + d + '$',
        '$' + (a - 2) + ' \\div ' + d + '$',
        '$' + (a - 1) + ' \\div ' + d + '$',
        '$' + (a + 1) + ' \\div ' + d + '$',
        '$' + (a + 2) + ' \\div ' + d + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '(몇십몇)$\\div$(몇)을 계산하고 계산 결과가 맞는지 확인한 식이 <보기>와 같습니다. 계산한 나눗셈식을 고르세요.',
        figure: {
          tool: 'drawInfoBoxE34H',
          input: {
            title: '<보기>',
            lines: [d + ' × ' + q + ' = ' + p, p + ' + ' + r + ' = ' + a]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '나누어지는 수는 $' + a + '$, 나누는 수는 $' + d + '$이므로 계산한 나눗셈식은 $' + a + ' \\div ' + d + '$이다.'
      };
    }
  });

  // 묶음 11 (문항 20, 21) - 3단계
  T.push({
    id: 'w32013',
    name: '세로 나눗셈을 계산하고 곱셈으로 확인하기',
    pages: [20, 21],
    level: 3,
    gen(R) {
      const isThree = R.int(0, 1) === 1;
      const d = R.int(3, 8);
      const q = isThree ? R.int(21, 89) : R.int(12, Math.floor(96 / d));
      const a = d * q;
      const correct = '㉠ $' + q + '$, ㉡ $' + q + '$, ㉢ $' + a + '$';
      const wrongs = [
        '㉠ $' + (q + 1) + '$, ㉡ $' + (q + 1) + '$, ㉢ $' + a + '$',
        '㉠ $' + (q - 1) + '$, ㉡ $' + (q - 1) + '$, ㉢ $' + a + '$',
        '㉠ $' + q + '$, ㉡ $' + q + '$, ㉢ $' + (a + d) + '$',
        '㉠ $' + q + '$, ㉡ $' + d + '$, ㉢ $' + a + '$',
        '㉠ $' + (q + 2) + '$, ㉡ $' + (q + 2) + '$, ㉢ $' + (a + d) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 계산하고 맞게 계산했는지 확인하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVertCheckRemw320',
          input: { d: d, dividend: a, qSym: '㉠', rSym: '0', c1Sym: '㉡', c2Sym: '㉢', c3Sym: '0', c4Sym: String(a) }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + ' \\div ' + d + ' = ' + q + '$이고, 확인하면 $' + d + ' \\times ' + q + ' = ' + a + '$이다.'
      };
    }
  });

  // 묶음 12 (문항 22) - 3단계
  T.push({
    id: 'w32014',
    name: '(몇십몇) ÷ (몇)을 계산하고 곱셈으로 확인하기',
    pages: [22],
    level: 3,
    gen(R) {
      const d = R.int(3, 8);
      const q = R.int(12, Math.floor(96 / d));
      const a = d * q;
      const correct = '㉠ $' + q + '$, ㉡ $' + q + '$, ㉢ $' + a + '$';
      const wrongs = [
        '㉠ $' + (q + 1) + '$, ㉡ $' + (q + 1) + '$, ㉢ $' + a + '$',
        '㉠ $' + (q - 1) + '$, ㉡ $' + (q - 1) + '$, ㉢ $' + a + '$',
        '㉠ $' + q + '$, ㉡ $' + q + '$, ㉢ $' + (a - d) + '$',
        '㉠ $' + q + '$, ㉡ $' + d + '$, ㉢ $' + a + '$',
        '㉠ $' + (q + 2) + '$, ㉡ $' + (q + 2) + '$, ㉢ $' + (a + d) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 계산하고 맞게 계산했는지 확인하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVertCheckRemw320',
          input: { d: d, dividend: a, qSym: '㉠', rSym: '0', c1Sym: '㉡', c2Sym: '㉢', c3Sym: '0', c4Sym: String(a) }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + ' \\div ' + d + ' = ' + q + '$이고, 확인하면 $' + d + ' \\times ' + q + ' = ' + a + '$이다.'
      };
    }
  });

  // 묶음 13 (문항 23) - 3단계
  T.push({
    id: 'w32015',
    name: '나머지가 있는 세로 나눗셈을 계산하고 확인하기 (1)',
    pages: [23],
    level: 3,
    gen(R) {
      const d = R.int(3, 7);
      const q = R.int(12, Math.floor(95 / d));
      const r = R.int(1, d - 1);
      const p = d * q;
      const a = p + r;
      const correct = '㉠ $' + q + '$, ㉡ $' + r + '$, ㉢ $' + q + '$, ㉣ $' + p + '$, ㉤ $' + r + '$, ㉥ $' + a + '$';
      const r2 = (r % (d - 1)) + 1;
      const wrongs = [
        '㉠ $' + (q + 1) + '$, ㉡ $' + r + '$, ㉢ $' + (q + 1) + '$, ㉣ $' + p + '$, ㉤ $' + r + '$, ㉥ $' + a + '$',
        '㉠ $' + q + '$, ㉡ $' + r2 + '$, ㉢ $' + q + '$, ㉣ $' + p + '$, ㉤ $' + r2 + '$, ㉥ $' + a + '$',
        '㉠ $' + q + '$, ㉡ $' + r + '$, ㉢ $' + q + '$, ㉣ $' + a + '$, ㉤ $' + r + '$, ㉥ $' + (a + r) + '$',
        '㉠ $' + (q - 1) + '$, ㉡ $' + r + '$, ㉢ $' + (q - 1) + '$, ㉣ $' + (p - d) + '$, ㉤ $' + r + '$, ㉥ $' + a + '$',
        '㉠ $' + q + '$, ㉡ $' + r + '$, ㉢ $' + r + '$, ㉣ $' + p + '$, ㉤ $' + q + '$, ㉥ $' + a + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 계산하고 맞게 계산했는지 확인하려고 합니다. ㉠~㉥에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVertCheckRemw320',
          input: { d: d, dividend: a, qSym: '㉠', rSym: '㉡', c1Sym: '㉢', c2Sym: '㉣', c3Sym: '㉤', c4Sym: '㉥' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + ' \\div ' + d + ' = ' + q + ' \\cdots ' + r + '$이므로 $' + d + ' \\times ' + q + ' = ' + p + '$, $' + p + ' + ' + r + ' = ' + a + '$이다.'
      };
    }
  });

  // 묶음 14 (문항 24) - 3단계
  T.push({
    id: 'w32016',
    name: '나머지가 있는 세로 나눗셈을 계산하고 확인하기 (2)',
    pages: [24],
    level: 3,
    gen(R) {
      const d = R.int(3, 8);
      const q = R.int(13, Math.floor(97 / d));
      const r = R.int(1, d - 1);
      const p = d * q;
      const a = p + r;
      const correct = '㉠ $' + q + '$, ㉡ $' + r + '$, ㉢ $' + q + '$, ㉣ $' + p + '$, ㉤ $' + r + '$, ㉥ $' + a + '$';
      const r2 = (r % (d - 1)) + 1;
      const wrongs = [
        '㉠ $' + (q + 1) + '$, ㉡ $' + r + '$, ㉢ $' + (q + 1) + '$, ㉣ $' + p + '$, ㉤ $' + r + '$, ㉥ $' + a + '$',
        '㉠ $' + q + '$, ㉡ $' + r2 + '$, ㉢ $' + q + '$, ㉣ $' + p + '$, ㉤ $' + r2 + '$, ㉥ $' + a + '$',
        '㉠ $' + q + '$, ㉡ $' + r + '$, ㉢ $' + q + '$, ㉣ $' + a + '$, ㉤ $' + r + '$, ㉥ $' + (a + r) + '$',
        '㉠ $' + (q - 1) + '$, ㉡ $' + r + '$, ㉢ $' + (q - 1) + '$, ㉣ $' + (p - d) + '$, ㉤ $' + r + '$, ㉥ $' + a + '$',
        '㉠ $' + q + '$, ㉡ $' + r + '$, ㉢ $' + r + '$, ㉣ $' + p + '$, ㉤ $' + q + '$, ㉥ $' + a + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 계산하고 맞게 계산했는지 확인하려고 합니다. ㉠~㉥에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVertCheckRemw320',
          input: { d: d, dividend: a, qSym: '㉠', rSym: '㉡', c1Sym: '㉢', c2Sym: '㉣', c3Sym: '㉤', c4Sym: '㉥' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + ' \\div ' + d + ' = ' + q + ' \\cdots ' + r + '$이므로 $' + d + ' \\times ' + q + ' = ' + p + '$, $' + p + ' + ' + r + ' = ' + a + '$이다.'
      };
    }
  });

  // 묶음 15 (문항 25, 26) - 4단계
  T.push({
    id: 'w32017',
    name: '글을 읽고 나눗셈식과 확인식으로 나타내기',
    pages: [25, 26],
    level: 4,
    gen(R) {
      const isType2 = R.int(0, 1) === 1;
      const d = R.int(4, 9);
      const q = isType2 ? R.int(12, Math.floor(95 / d)) : R.int(5, 9);
      const r = R.int(1, d - 1);
      const p = d * q;
      const a = p + r;
      const item = R.pick([
        { name: '초콜릿', u: '개', target: '명에게 똑같이 나누어 주었더니 한 사람에게', tu: '명', qu: '개씩 나누어 주고' },
        { name: '사탕', u: '개', target: '봉지에 똑같이 나누어 담았더니 한 봉지에', tu: '봉지', qu: '개씩 담고' },
        { name: '구슬', u: '개', target: '상자에 똑같이 나누어 담았더니 한 상자에', tu: '상자', qu: '개씩 담고' }
      ]);
      const lines = [
        item.name + ' ' + a + item.u + '를 ' + d + (item.tu === '명' ? '명에게' : item.tu === '봉지' ? '봉지에' : '상자에'),
        item.target.slice(item.target.indexOf(' ') + 1),
        q + item.qu + ' ' + r + item.u + '가 남았습니다.'
      ];
      const divEq = [{ box: '㉠' }, '÷ ' + d + ' =', { box: '㉡' }, '…', { box: '㉢' }];
      lines.push('(곱셈) ' + d + ' × ㉡ = ㉣');
      const checkEq = [{ box: '㉣' }, '+', { box: '㉢' }, '=', { box: '㉠' }];
      const correct = '㉠ $' + a + '$, ㉡ $' + q + '$, ㉢ $' + r + '$, ㉣ $' + p + '$';
      const r2 = (r % (d - 1)) + 1;
      const wrongs = [
        '㉠ $' + a + '$, ㉡ $' + r + '$, ㉢ $' + q + '$, ㉣ $' + p + '$',
        '㉠ $' + p + '$, ㉡ $' + q + '$, ㉢ $' + r + '$, ㉣ $' + a + '$',
        '㉠ $' + a + '$, ㉡ $' + (q + 1) + '$, ㉢ $' + r + '$, ㉣ $' + (p + d) + '$',
        '㉠ $' + a + '$, ㉡ $' + q + '$, ㉢ $' + r2 + '$, ㉣ $' + (p + d) + '$',
        '㉠ $' + (a - r) + '$, ㉡ $' + q + '$, ㉢ $' + r + '$, ㉣ $' + p + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음을 읽고 나눗셈식으로 나타낸 뒤 계산 결과가 맞는지 확인하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStoryCheckBoxw320',
          input: { lines: lines, divEq: divEq, checkEq: checkEq }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '(나눗셈식) $' + a + ' \\div ' + d + ' = ' + q + ' \\cdots ' + r + '$, (확인) $' + d + ' \\times ' + q + ' = ' + p + '$, $' + p + ' + ' + r + ' = ' + a + '$이다.'
      };
    }
  });

  // 묶음 16 (문항 27, 28) - 2단계
  T.push({
    id: 'w32018',
    name: '나눗셈을 확인하여 바르게 계산한 식 찾기',
    pages: [27, 28],
    level: 2,
    gen(R) {
      const askRight = R.int(0, 1) === 1;
      function makeRight() {
        const d = R.int(4, 9);
        const q = R.int(5, 9);
        const r = R.int(1, d - 1);
        const a = d * q + r;
        return { text: '$' + a + ' \\div ' + d + ' = ' + q + ' \\cdots ' + r + '$', a, d, q, r };
      }
      function makeWrong() {
        const d = R.int(4, 9);
        const q = R.int(5, 9);
        const r = R.int(1, d - 1);
        const diff = R.pick([-2, -1, 1, 2]);
        const a = d * q + r + diff;
        if (a % d === r) return makeWrong();
        return { text: '$' + a + ' \\div ' + d + ' = ' + q + ' \\cdots ' + r + '$', a, d, q, r };
      }
      let correct, wrongs = [];
      if (askRight) {
        const c = makeRight();
        correct = c.text;
        while (wrongs.length < 6) {
          const w = makeWrong().text;
          if (!wrongs.includes(w)) wrongs.push(w);
        }
      } else {
        const c = makeWrong();
        correct = c.text;
        while (wrongs.length < 6) {
          const w = makeRight().text;
          if (!wrongs.includes(w)) wrongs.push(w);
        }
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 확인하여 ' + (askRight ? '바르게 계산한' : '틀리게 계산한') + ' 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: correct + '를 확인하면 계산이 ' + (askRight ? '맞다.' : '틀렸다.')
      };
    }
  });

  // 묶음 17 (문항 29, 30) - 3단계
  T.push({
    id: 'w32019',
    name: '나누어지는 수와 나누는 수에 같은 수를 곱한 나눗셈의 몫',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const q = R.pick([10, 20, 30, 40]);
      const d1 = R.int(2, 3);
      const scale = R.int(2, 4);
      const a1 = q * d1;
      const a2 = a1 * scale;
      const d2 = d1 * scale;
      const correct = '㉠ $' + q + '$, ㉡ $' + q + '$';
      const wrongs = [
        '㉠ $' + q + '$, ㉡ $' + (q * scale) + '$',
        '㉠ $' + (q * scale) + '$, ㉡ $' + q + '$',
        '㉠ $' + (q + 10) + '$, ㉡ $' + (q + 10) + '$',
        '㉠ $' + q + '$, ㉡ $' + (q + 10) + '$',
        '㉠ $' + (q * scale) + '$, ㉡ $' + (q * scale) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawScaleDivEqsw320',
          input: {
            topDividend: a1,
            bottomDividend: a2,
            topDivisor: d1,
            bottomDivisor: d2,
            leftScaleText: scale + '배',
            rightScaleText: scale + '배',
            topSym: '㉠',
            botSym: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a1 + ' \\div ' + d1 + ' = ' + q + '$이고, 나누어지는 수와 나누는 수에 같은 수를 곱해도 몫은 같으므로 $' + a2 + ' \\div ' + d2 + ' = ' + q + '$이다.'
      };
    }
  });

  // 묶음 18, 19 (문항 31, 32, 33, 34, 35, 36) - 2단계
  T.push({
    id: 'w32020',
    name: '(몇십) ÷ (몇) 계산하기',
    pages: [31, 32, 33, 34, 35, 36],
    level: 2,
    gen(R) {
      const pairs = [
        [20, 2], [30, 2], [30, 3], [40, 2], [40, 4],
        [50, 2], [50, 5], [60, 2], [60, 3], [60, 4], [60, 5], [60, 6],
        [70, 2], [70, 5], [70, 7], [80, 2], [80, 4], [80, 5], [80, 8],
        [90, 2], [90, 3], [90, 5], [90, 6], [90, 9]
      ];
      const [a, d] = R.pick(pairs);
      const q = a / d;
      return {
        question: '나눗셈을 계산하세요.',
        figure: { tool: 'drawMathBoxE13H', input: { mode: 'singleBox', text: a + ' ÷ ' + d } },
        answer: q,
        solution: '$' + a + ' \\div ' + d + ' = ' + q + '$이다.'
      };
    }
  });

  // 묶음 20, 21 (문항 37, 38, 39, 40, 41, 42) - 2단계
  T.push({
    id: 'w32021',
    name: '연산 도식에서 (몇십) ÷ (몇)의 몫 구하기',
    pages: [37, 38, 39, 40, 41, 42],
    level: 2,
    gen(R) {
      const pairs = [
        [20, 2], [30, 2], [30, 3], [40, 2], [40, 4],
        [50, 2], [50, 5], [60, 2], [60, 3], [60, 4], [60, 5], [60, 6],
        [70, 2], [70, 5], [70, 7], [80, 2], [80, 4], [80, 5], [80, 8],
        [90, 2], [90, 3], [90, 5], [90, 6], [90, 9]
      ];
      const [a, d] = R.pick(pairs);
      const q = a / d;
      const figType = R.int(0, 1);
      const fig = figType === 0
        ? { tool: 'drawMulDiagramE48H', input: { mode: 'flowOp', start: a, op: '÷ ' + d, end: '□' } }
        : { tool: 'drawDivDiagramE90H', input: { mode: 'waveStrip', a: a, op: '÷ ' + d, blank: '□' } };
      return {
        question: '빈칸에 알맞은 몫을 쓰세요.',
        figure: fig,
        answer: q,
        solution: '$' + a + ' \\div ' + d + ' = ' + q + '$이다.'
      };
    }
  });

  // 묶음 22 (문항 43, 44) - 3단계
  T.push({
    id: 'w32022',
    name: '수 모형을 보고 (몇십) ÷ (몇) 계산하기',
    pages: [43, 44],
    level: 3,
    gen(R) {
      const pairs = [
        [30, 2], [50, 2], [70, 2], [90, 2],
        [40, 2], [60, 2], [80, 2],
        [60, 3], [90, 3], [60, 4], [80, 4],
        [20, 2], [30, 3], [40, 4], [50, 5], [60, 5], [70, 5], [80, 5], [90, 5], [90, 6]
      ];
      const [a, d] = R.pick(pairs);
      const q = a / d;
      return {
        question: '수 모형을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDivModelE92H',
          input: {
            mode: 'base10Split',
            h: 0,
            t: a / 10,
            o: 0,
            groups: d,
            qT: Math.floor(q / 10),
            qO: q % 10,
            rem: 0,
            eq: a + ' ÷ ' + d + ' = [□]'
          }
        },
        answer: q,
        solution: '수 모형 $' + a + '$을 $' + d + '$묶음으로 똑같이 나누면 한 묶음에 $' + q + '$씩이므로 $' + a + ' \\div ' + d + ' = ' + q + '$이다.'
      };
    }
  });

  // 묶음 23, 24 (문항 45, 46) - 2단계
  T.push({
    id: 'w32023',
    name: '세로 나눗셈으로 (몇십) ÷ (몇) 계산하기',
    pages: [45, 46],
    level: 2,
    gen(R) {
      const pairs = [
        [20, 2], [30, 3], [40, 4], [50, 5], [30, 2], [40, 2], [50, 2], [60, 2], [70, 2], [80, 2], [90, 2],
        [60, 3], [90, 3], [60, 4], [80, 4],
        [60, 5], [70, 5], [80, 5], [90, 5], [90, 6], [70, 7], [80, 8], [90, 9]
      ];
      const [a, d] = R.pick(pairs);
      const q = a / d;
      return {
        question: '나눗셈을 계산하세요.',
        figure: { tool: 'drawLongDivE91H', input: { mode: 'basic', d: d, dividend: a } },
        answer: q,
        solution: '$' + a + ' \\div ' + d + ' = ' + q + '$이다.'
      };
    }
  });

  // 묶음 25 (문항 47, 48) - 3단계
  T.push({
    id: 'w32024',
    name: '(몇십) ÷ (몇)의 몫의 크기 비교하기',
    pages: [47, 48],
    level: 3,
    gen(R) {
      const pairs = [
        [30, 2], [40, 2], [50, 2], [60, 2], [70, 2], [80, 2], [90, 2],
        [30, 3], [60, 3], [90, 3], [40, 4], [60, 4], [80, 4],
        [50, 5], [60, 5], [70, 5], [80, 5], [90, 5], [60, 6], [90, 6]
      ];
      const [a1, d1] = R.pick(pairs);
      let [a2, d2] = R.pick(pairs);
      while (a1 === a2 && d1 === d2) [a2, d2] = R.pick(pairs);
      const q1 = a1 / d1, q2 = a2 / d2;
      const sym = q1 > q2 ? '>' : q1 < q2 ? '<' : '=';
      const e1 = a1 + ' \\div ' + d1, e2 = a2 + ' \\div ' + d2;
      const correct = '$' + e1 + ' ' + sym + ' ' + e2 + '$';
      const otherSyms = ['>', '=', '<'].filter(s => s !== sym);
      let [a3, d3] = R.pick(pairs);
      while ((a3 === a1 && d3 === d1) || (a3 === a2 && d3 === d2)) [a3, d3] = R.pick(pairs);
      const q3 = a3 / d3;
      const e3 = a3 + ' \\div ' + d3;
      const wSym13 = q1 > q3 ? '<' : '>';
      const wSym23 = q3 > q2 ? '<' : '>';
      const wrongs = [
        '$' + e1 + ' ' + otherSyms[0] + ' ' + e2 + '$',
        '$' + e1 + ' ' + otherSyms[1] + ' ' + e2 + '$',
        '$' + e2 + ' ' + (sym === '=' ? '>' : sym) + ' ' + e1 + '$',
        '$' + e1 + ' ' + wSym13 + ' ' + e3 + '$',
        '$' + e3 + ' ' + wSym23 + ' ' + e2 + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 나눗셈의 몫의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawDivFlowMatchE71H',
          input: { mode: 'compareCircles', rows: [{ left: a1 + ' ÷ ' + d1, right: a2 + ' ÷ ' + d2 }] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + e1 + ' = ' + q1 + '$, $' + e2 + ' = ' + q2 + '$이므로 ' + correct + '이다.'
      };
    }
  });

  // 묶음 26 (문항 49, 50, 51, 52) - 4단계
  T.push({
    id: 'w32025',
    name: '(몇십) ÷ (몇) 실생활 문장제',
    pages: [49, 50, 51, 52],
    level: 4,
    gen(R) {
      const pairs = [
        [30, 2], [50, 2], [70, 2], [90, 2],
        [60, 4], [80, 4], [60, 5], [70, 5], [80, 5], [90, 5], [90, 6]
      ];
      const [a, d] = R.pick(pairs);
      const q = a / d;
      const tpl = R.int(0, 2);
      let qText;
      if (tpl === 0) {
        qText = '동화책 $' + a + '$권을 책꽂이 $' + d + '$칸에 똑같게 나누어 꽂으려고 합니다. 책꽂이 $1$칸에 몇 권씩 꽂아야 하는지 구하세요.';
      } else if (tpl === 1) {
        qText = '스티커 $' + a + '$장을 $' + d + '$사람이 똑같이 나누어 가지려고 합니다. 한 사람이 몇 장씩 가지면 되는지 구하세요.';
      } else {
        qText = '구슬 $' + a + '$개를 $' + d + '$상자에 똑같이 나누어 담으려고 합니다. 한 상자에 몇 개씩 담으면 되는지 구하세요.';
      }
      return {
        question: qText,
        answer: q,
        solution: '$' + a + ' \\div ' + d + ' = ' + q + '$이다.'
      };
    }
  });

  // 묶음 27 (문항 53, 54) - 3단계
  T.push({
    id: 'w32026',
    name: '(몇십) ÷ (몇)의 몫의 크기를 비교하여 순서대로 나열하기',
    pages: [53, 54],
    level: 3,
    gen(R) {
      const pairs = [
        [30, 2], [50, 2], [70, 2], [90, 2],
        [60, 4], [80, 4], [60, 5], [70, 5], [80, 5], [90, 5], [90, 6], [80, 2], [60, 3]
      ];
      let p1, p2, p3;
      while (true) {
        [p1, p2, p3] = R.sample(pairs, 3);
        const q1 = p1[0] / p1[1], q2 = p2[0] / p2[1], q3 = p3[0] / p3[1];
        if (q1 !== q2 && q2 !== q3 && q1 !== q3) break;
      }
      const items = [
        { label: '가', a: p1[0], d: p1[1], q: p1[0] / p1[1] },
        { label: '나', a: p2[0], d: p2[1], q: p2[0] / p2[1] },
        { label: '다', a: p3[0], d: p3[1], q: p3[0] / p3[1] }
      ];
      const sorted = items.slice().sort((x, y) => y.q - x.q);
      const correct = sorted.map(x => x.label).join(', ');
      const perms = [
        '가, 나, 다', '가, 다, 나', '나, 가, 다', '나, 다, 가', '다, 가, 나', '다, 나, 가'
      ].filter(s => s !== correct);
      const ch = H.choices(R, correct, perms);
      return {
        question: '몫이 큰 것부터 차례로 기호를 바르게 나열한 것을 고르세요.',
        figure: { tool: 'drawDivBoxE94H', input: { mode: 'eqBox', boxed: true, cols: 1, lines: items.map(x => x.label + '. ' + x.a + ' ÷ ' + x.d) } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '가: $' + items[0].q + '$, 나: $' + items[1].q + '$, 다: $' + items[2].q + '$이므로 몫이 큰 것부터 쓰면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 28 (문항 55, 56, 57, 58) - 2단계
  T.push({
    id: 'w32027',
    name: '수 모형을 보고 (몇십몇) ÷ (몇) 계산하기',
    pages: [55, 56, 57, 58],
    level: 2,
    gen(R) {
      const pool = [
        [24, 2], [26, 2], [28, 2], [42, 2], [46, 2], [48, 2], [62, 2], [64, 2], [68, 2], [84, 2],
        [36, 3], [39, 3], [63, 3], [69, 3], [93, 3], [96, 3], [48, 4], [84, 4],
        [32, 2], [34, 2], [36, 2], [38, 2], [52, 2], [54, 2], [56, 2], [72, 2],
        [42, 3], [45, 3], [48, 3], [51, 3], [54, 3], [57, 3], [72, 3],
        [52, 4], [56, 4], [64, 4], [68, 4], [72, 4], [76, 4]
      ];
      const [a, d] = R.pick(pool);
      const q = a / d;
      return {
        question: '수 모형을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDivModelE92H',
          input: {
            mode: 'base10Split',
            h: 0,
            t: Math.floor(a / 10),
            o: a % 10,
            groups: d,
            qT: Math.floor(q / 10),
            qO: q % 10,
            rem: 0,
            eq: a + ' ÷ ' + d + ' = [□]'
          }
        },
        answer: q,
        solution: '수 모형 $' + a + '$' + H.josa(a, '을를') + ' $' + d + '$묶음으로 똑같이 나누면 한 묶음에 $' + q + '$씩이므로 $' + a + ' \\div ' + d + ' = ' + q + '$이다.'
      };
    }
  });

  // 묶음 29 (문항 59) - 1단계
  T.push({
    id: 'w32028',
    name: '내림이 없는 (몇십몇) ÷ (몇) 가로셈 계산하기',
    pages: [59],
    level: 1,
    gen(R) {
      const pool = [];
      for (let d = 2; d <= 4; d++) {
        for (let qT = 1; qT * d <= 9; qT++) {
          for (let qO = 1; qO * d <= 9; qO++) {
            const q = qT * 10 + qO;
            pool.push([q * d, d]);
          }
        }
      }
      const [a, d] = R.pick(pool);
      const q = a / d;
      return {
        question: '나눗셈을 계산하세요.',
        figure: { tool: 'drawMathBoxE13H', input: { mode: 'singleBox', text: a + ' ÷ ' + d } },
        answer: q,
        solution: '$' + a + ' \\div ' + d + ' = ' + q + '$이다.'
      };
    }
  });

  // 묶음 30 (문항 60) - 1단계
  T.push({
    id: 'w32029',
    name: '내림이 없는 (몇십몇) ÷ (몇) 세로셈 계산하기',
    pages: [60],
    level: 1,
    gen(R) {
      const pool = [];
      for (let d = 2; d <= 4; d++) {
        for (let qT = 1; qT * d <= 9; qT++) {
          for (let qO = 1; qO * d <= 9; qO++) {
            const q = qT * 10 + qO;
            pool.push([q * d, d]);
          }
        }
      }
      const [a, d] = R.pick(pool);
      const q = a / d;
      return {
        question: '나눗셈을 계산하세요.',
        figure: { tool: 'drawLongDivE91H', input: { mode: 'basic', d: d, dividend: a } },
        answer: q,
        solution: '$' + a + ' \\div ' + d + ' = ' + q + '$이다.'
      };
    }
  });

  return {
    unit: 'w320',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w320',e)}}
