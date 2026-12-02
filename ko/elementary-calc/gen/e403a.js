// ---- e403a
if(!CALLS['e403a']){CALLS['e403a']=1;try{
/**
 * drawMulPrinciplee403a(input)
 * (몇백)×(몇십), (세 자리 수)×(몇십)의 원리 도식 및 2단 연산 흐름을 그린다.
 * 필드:
 *  - mode: 'zeroBottom' | 'zeroTop' | 'scale10_1' | 'scale10_2' | 'doubleFlow'
 *  - a: 첫째 수(또는 자릿수), b: 둘째 수(또는 자릿수), c?: 셋째 수
 *  - blanks: 빈칸 기호 배열 (예: ['㉠','㉡'] 또는 ['□'])
 * 예시: { mode: 'zeroBottom', a: 2, b: 8, blanks: ['㉠','㉡'] }
 */
function drawMulPrinciplee403a(input) {
  const mode = input.mode || 'zeroBottom';
  const a = input.a, b = input.b, c = input.c;
  const B = input.blanks || ['□', '□'];

  function box(x, y, w, h, label, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (fill || '#D9F0E9') + '" stroke="#176E5C" stroke-width="1.8"/>' +
      (label ? '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + label + '</text>' : '');
  }

  if (mode === 'zeroBottom') {
    const W = 280, H = 135;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<text x="36" y="42" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + a + '</text>';
    s += '<text x="56" y="42" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">00</text>';
    s += '<text x="80" y="42" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">×</text>';
    s += '<text x="102" y="42" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + b + '</text>';
    s += '<text x="116" y="42" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">0</text>';
    s += '<text x="136" y="42" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">=</text>';
    s += box(150, 18, 46, 32, B[0]);
    s += '<text x="220" y="42" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">000</text>';

    s += '<line x1="30" y1="48" x2="42" y2="48" stroke="#ED764B" stroke-width="2"/>';
    s += '<line x1="96" y1="48" x2="108" y2="48" stroke="#ED764B" stroke-width="2"/>';
    s += '<path d="M 36 48 L 36 64 L 102 64 L 102 48" fill="none" stroke="#ED764B" stroke-width="1.8"/>';
    s += '<line x1="69" y1="64" x2="69" y2="82" stroke="#ED764B" stroke-width="1.8"/>';
    s += '<path d="M 140 100 L 173 100 L 173 55" fill="none" stroke="#ED764B" stroke-width="1.8"/>';
    s += '<polygon points="173,50 169,58 177,58" fill="#ED764B"/>';

    s += '<text x="82" y="106" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B">' + a + ' × ' + b + ' =</text>';
    s += box(122, 84, 46, 32, B[1]);
    s += '</svg>';
    return s;
  }

  if (mode === 'zeroTop') {
    const W = 280, H = 135;
    const p = a * b;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<text x="92" y="34" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">0이</text>';
    s += box(114, 12, 42, 30, B[0]);
    s += '<text x="169" y="34" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">개</text>';

    s += '<path d="M 55 72 L 55 56 L 210 56 L 210 70" fill="none" stroke="#ED764B" stroke-width="1.8"/>';
    s += '<line x1="115" y1="72" x2="115" y2="56" stroke="#ED764B" stroke-width="1.8"/>';
    s += '<line x1="135" y1="42" x2="135" y2="56" stroke="#ED764B" stroke-width="1.8"/>';
    s += '<polygon points="210,74 206,66 214,66" fill="#ED764B"/>';
    s += '<line x1="44" y1="72" x2="66" y2="72" stroke="#ED764B" stroke-width="2"/>';
    s += '<line x1="108" y1="72" x2="122" y2="72" stroke="#ED764B" stroke-width="2"/>';

    s += '<text x="34" y="96" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + a + '</text>';
    s += '<text x="55" y="96" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">00</text>';
    s += '<text x="79" y="96" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">×</text>';
    s += '<text x="101" y="96" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + b + '</text>';
    s += '<text x="115" y="96" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">0</text>';
    s += '<text x="136" y="96" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">=</text>';
    s += '<text x="164" y="96" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + p + '</text>';
    s += box(184, 74, 56, 32, B[1]);
    s += '</svg>';
    return s;
  }

  if (mode === 'scale10_1') {
    const W = 330, H = 70;
    const p1 = a * b;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<text x="75" y="42" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">' + a + ' × ' + b + ' = ' + p1 + '</text>';
    s += '<path d="M 142 36 L 158 36" stroke="#ED764B" stroke-width="3"/>';
    s += '<polygon points="163,36 154,30 154,42" fill="#ED764B"/>';
    s += '<text x="212" y="42" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">' + a + ' × ' + (b * 10) + ' =</text>';
    s += box(258, 19, 62, 34, B[0]);
    s += '</svg>';
    return s;
  }

  if (mode === 'scale10_2') {
    const W = 340, H = 70;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<text x="48" y="42" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">' + a + ' × ' + b + ' =</text>';
    s += box(88, 19, 54, 34, B[0]);
    s += '<path d="M 148 36 L 162 36" stroke="#ED764B" stroke-width="3"/>';
    s += '<polygon points="167,36 158,30 158,42" fill="#ED764B"/>';
    s += '<text x="218" y="42" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">' + a + ' × ' + (b * 10) + ' =</text>';
    s += box(266, 19, 64, 34, B[1]);
    s += '</svg>';
    return s;
  }

  if (mode === 'doubleFlow') {
    const W = 330, H = 96;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect x="14" y="44" width="76" height="38" rx="8" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="52" y="69" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">' + a + '</text>';

    s += '<rect x="127" y="44" width="76" height="38" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="165" y="69" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">' + B[0] + '</text>';

    s += '<rect x="240" y="44" width="76" height="38" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>';
    s += '<text x="278" y="69" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">' + B[1] + '</text>';

    s += '<path d="M 52 44 Q 108 4 160 40" fill="none" stroke="#ED764B" stroke-width="2.2"/>';
    s += '<polygon points="164,43 155,41 160,34" fill="#ED764B"/>';
    s += '<rect x="82" y="10" width="52" height="24" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
    s += '<text x="108" y="27" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">×' + b + '</text>';

    s += '<path d="M 168 44 Q 222 4 273 40" fill="none" stroke="#ED764B" stroke-width="2.2"/>';
    s += '<polygon points="277,43 268,41 273,34" fill="#ED764B"/>';
    s += '<rect x="195" y="10" width="54" height="24" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
    s += '<text x="222" y="27" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">×' + c + '</text>';

    s += '</svg>';
    return s;
  }
  return '';
}

const NEW_TOOLS = {
  drawMulPrinciplee403a: function (input) { return drawMulPrinciplee403a(input); }
};

REGISTER((function (H) {
  const T = [];

  function digits(n) {
    return String(n).split('').map(Number);
  }

  // Type 01: p.1 (1)~(6) (몇백)×(몇십) 원리 - 아래 곱셈식과 000 앞의 수
  T.push({
    id: 'e403a01',
    name: '(몇백)×(몇십)의 계산 원리 ①',
    pages: [1],
    level: 1,
    gen(R) {
      const a = R.int(2, 9);
      let b = R.int(2, 9);
      while ((a * b) % 10 === 0) {
        b = R.int(2, 9);
      }
      const p = a * b;
      const correct = '㉠ ' + p + ', ㉡ ' + p;
      const wrongs = [
        '㉠ ' + (p * 10) + ', ㉡ ' + p,
        '㉠ ' + p + ', ㉡ ' + (p * 10),
        '㉠ ' + (a + b) + ', ㉡ ' + (a + b),
        '㉠ ' + (p + a) + ', ㉡ ' + (p + a),
        '㉠ ' + (p - 2 > 0 ? p - 2 : p + 2) + ', ㉡ ' + (p - 2 > 0 ? p - 2 : p + 2)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulPrinciplee403a',
          input: { mode: 'zeroBottom', a, b, blanks: ['㉠', '㉡'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + ' \\times ' + b + ' = ' + p + '$이므로 $' + (a * 100) + ' \\times ' + (b * 10) + ' = ' + (p * 1000) + '$이다. 따라서 ㉠은 $' + p + '$, ㉡은 $' + p + '$이다.'
      };
    }
  });

  // Type 02: p.1 (7)~(10) (몇백)×(몇십) 원리 - 0의 개수와 뒤에 붙는 000
  T.push({
    id: 'e403a02',
    name: '(몇백)×(몇십)의 계산 원리 ② (0의 개수)',
    pages: [1],
    level: 1,
    gen(R) {
      const a = R.int(2, 9);
      let b = R.int(2, 9);
      while ((a * b) % 10 === 0) {
        b = R.int(2, 9);
      }
      const p = a * b;
      const correct = '㉠ 3, ㉡ 000';
      const wrongs = [
        '㉠ 2, ㉡ 00',
        '㉠ 3, ㉡ 00',
        '㉠ 4, ㉡ 0000',
        '㉠ 2, ㉡ 000',
        '㉠ 4, ㉡ 000'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulPrinciplee403a',
          input: { mode: 'zeroTop', a, b, blanks: ['㉠', '㉡'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '곱하는 두 수의 $0$이 모두 $3$개이므로 $' + a + ' \\times ' + b + ' = ' + p + '$ 뒤에 $0$을 $3$개 붙인다. 따라서 ㉠은 $3$, ㉡은 $000$이다.'
      };
    }
  });

  // Type 03: p.2, p.3 (몇백)×(몇십) 세로셈
  T.push({
    id: 'e403a03',
    name: '(몇백)×(몇십) 세로셈',
    pages: [2, 3],
    level: 1,
    gen(R) {
      const a = R.int(2, 9) * 100;
      const b = R.int(2, 9) * 10;
      const ans = a * b;
      const useGrid = R.int(0, 1) === 1;
      return {
        question: '곱셈을 계산해 보세요.',
        figure: {
          tool: useGrid ? 'drawMulVertE116H' : 'drawVertCalcE117H',
          input: useGrid
            ? { mode: 'placeGrid', a: digits(a), b: digits(b) }
            : { mode: 'mul', a: digits(a), b: digits(b) }
        },
        answer: ans,
        solution: '$' + (a / 100) + ' \\times ' + (b / 10) + ' = ' + ((a / 100) * (b / 10)) + '$이므로 $0$을 $3$개 붙이면 $' + a + ' \\times ' + b + ' = ' + ans + '$이다.'
      };
    }
  });

  // Type 04: p.4 (몇백)×(몇십) 가로셈
  T.push({
    id: 'e403a04',
    name: '(몇백)×(몇십) 가로셈',
    pages: [4],
    level: 1,
    gen(R) {
      const a = R.int(2, 9) * 100;
      const b = R.int(2, 9) * 10;
      const ans = a * b;
      const style = R.int(0, 1);
      return {
        question: '곱셈을 계산해 보세요.',
        figure: style === 0
          ? {
              tool: 'drawMulSceneE116H',
              input: { mode: 'pinkSlice', a: String(a), b: '× ' + b, dashed: false }
            }
          : {
              tool: 'drawMulBoxE116H',
              input: { mode: 'eqBox', boxed: true, lines: [a + ' × ' + b + ' = [□]'] }
            },
        answer: ans,
        solution: '$' + (a / 100) + ' \\times ' + (b / 10) + ' = ' + ((a / 100) * (b / 10)) + '$에 $0$을 $3$개 붙이면 $' + a + ' \\times ' + b + ' = ' + ans + '$이다.'
      };
    }
  });

  // Type 05: p.5 (1)~(4) (세 자리 수)×(몇)을 이용하여 (세 자리 수)×(몇십) 구하기 (빈칸 1개)
  T.push({
    id: 'e403a05',
    name: '(세 자리 수)×(몇십)의 계산 원리 ①',
    pages: [5],
    level: 1,
    gen(R) {
      const a = R.int(12, 98) * 10 + R.int(1, 9);
      const b = R.int(2, 9);
      const p1 = a * b;
      const ans = p1 * 10;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulPrinciplee403a',
          input: { mode: 'scale10_1', a, b, blanks: ['□'] }
        },
        answer: ans,
        solution: '$' + a + ' \\times ' + (b * 10) + '$은 $' + a + ' \\times ' + b + ' = ' + p1 + '$의 $10$배이므로 $' + ans + '$이다.'
      };
    }
  });

  // Type 06: p.5 (5)~(8) (세 자리 수)×(몇)과 (세 자리 수)×(몇십) 차례로 구하기 (빈칸 2개)
  T.push({
    id: 'e403a06',
    name: '(세 자리 수)×(몇십)의 계산 원리 ②',
    pages: [5],
    level: 2,
    gen(R) {
      const a = R.int(12, 98) * 10 + R.int(1, 9);
      const b = R.int(2, 9);
      const p1 = a * b;
      const p2 = p1 * 10;
      const correct = '㉠ ' + p1 + ', ㉡ ' + p2;
      const wrongs = [
        '㉠ ' + p2 + ', ㉡ ' + p1,
        '㉠ ' + (p1 + 10) + ', ㉡ ' + ((p1 + 10) * 10),
        '㉠ ' + (p1 - 10) + ', ㉡ ' + ((p1 - 10) * 10),
        '㉠ ' + p1 + ', ㉡ ' + (p2 * 10),
        '㉠ ' + (p1 + b) + ', ㉡ ' + ((p1 + b) * 10)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulPrinciplee403a',
          input: { mode: 'scale10_2', a, b, blanks: ['㉠', '㉡'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + ' \\times ' + b + ' = ' + p1 + '$이고, 그 값의 $10$배를 하면 $' + a + ' \\times ' + (b * 10) + ' = ' + p2 + '$이다.'
      };
    }
  });

  // Type 07: p.6, p.7 (세 자리 수)×(몇십) 세로셈
  T.push({
    id: 'e403a07',
    name: '(세 자리 수)×(몇십) 세로셈',
    pages: [6, 7],
    level: 2,
    gen(R) {
      const h = R.int(1, 9);
      const t = R.int(0, 9);
      const o = R.int(1, 9);
      const a = h * 100 + t * 10 + o;
      const b = R.int(2, 9) * 10;
      const ans = a * b;
      const useGrid = R.int(0, 1) === 1;
      return {
        question: '곱셈을 계산해 보세요.',
        figure: {
          tool: useGrid ? 'drawMulVertE116H' : 'drawVertCalcE117H',
          input: useGrid
            ? { mode: 'placeGrid', a: [h, t, o], b: digits(b) }
            : { mode: 'mul', a: [h, t, o], b: digits(b) }
        },
        answer: ans,
        solution: '$' + a + ' \\times ' + (b / 10) + ' = ' + (a * (b / 10)) + '$에 $0$을 하나 붙이면 $' + a + ' \\times ' + b + ' = ' + ans + '$이다.'
      };
    }
  });

  // Type 08: p.8 (세 자리 수)×(몇십) 화살표 연산 흐름
  T.push({
    id: 'e403a08',
    name: '(세 자리 수)×(몇십) 화살표 계산',
    pages: [8],
    level: 2,
    gen(R) {
      const h = R.int(1, 8);
      const t = R.int(0, 9);
      const o = R.int(2, 9);
      const a = h * 100 + t * 10 + o;
      const b = R.int(2, 9) * 10;
      const ans = a * b;
      return {
        question: '빈칸에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDivBoxE117H',
          input: { mode: 'flowOp', start: a, op: '× ' + b, blank: '□' }
        },
        answer: ans,
        solution: '$' + a + ' \\times ' + b + ' = ' + ans + '$이다.'
      };
    }
  });

  // Type 09: p.9, p.11 (세 자리 수)×(몇십) 가로셈
  T.push({
    id: 'e403a09',
    name: '(세 자리 수)×(몇십) 가로셈',
    pages: [9, 11],
    level: 2,
    gen(R) {
      const h = R.int(1, 9);
      const t = R.int(0, 9);
      const o = R.int(1, 9);
      const a = h * 100 + t * 10 + o;
      const b = R.int(2, 9) * 10;
      const ans = a * b;
      const style = R.int(0, 1);
      return {
        question: '곱셈을 계산해 보세요.',
        figure: style === 0
          ? {
              tool: 'drawMulSceneE116H',
              input: { mode: 'pinkSlice', a: String(a), b: '× ' + b, dashed: true }
            }
          : {
              tool: 'drawMulBoxE116H',
              input: { mode: 'eqBox', boxed: true, lines: [a + ' × ' + b + ' = [□]'] }
            },
        answer: ans,
        solution: '$' + a + ' \\times ' + (b / 10) + ' = ' + (a * (b / 10)) + '$에 $10$배를 하면 $' + a + ' \\times ' + b + ' = ' + ans + '$이다.'
      };
    }
  });

  // Type 10: p.10 가운데 수와 바깥의 수를 곱하는 원판 계산
  T.push({
    id: 'e403a10',
    name: '(세 자리 수)×(몇십) 원판 계산',
    pages: [10],
    level: 2,
    gen(R) {
      const h = R.int(3, 9);
      const t = R.int(0, 9);
      const o = R.int(2, 9);
      const center = h * 100 + t * 10 + o;
      const inner = R.sample([20, 30, 40, 50, 60, 70, 80, 90], 4);
      const outer = inner.map(x => center * x);
      const idx = R.int(0, 3);
      const ans = outer[idx];
      const dispOuter = outer.map((v, i) => (i === idx ? '□' : v));
      return {
        question: '가운데 수와 안쪽의 수를 곱하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawWheelAndTableE117H',
          input: { mode: 'wheel', center, inner, outer: dispOuter }
        },
        answer: ans,
        solution: '가운데 수 $' + center + '$와 $' + inner[idx] + '$' + H.josa(inner[idx], '을를') + ' 곱하면 $' + center + ' \\times ' + inner[idx] + ' = ' + ans + '$이다.'
      };
    }
  });

  // Type 11: p.12 (두 자리 수)×(몇)×(몇십) 2단계 화살표 계산
  T.push({
    id: 'e403a11',
    name: '(두 자리 수)×(몇)×(몇십) 이어 곱하기',
    pages: [12],
    level: 3,
    gen(R) {
      let a = R.int(2, 9) * 10 + R.int(1, 9);
      let b = R.int(2, 9);
      while (a * b < 100) {
        a = R.int(3, 9) * 10 + R.int(1, 9);
        b = R.int(3, 9);
      }
      const c = R.int(3, 9) * 10;
      const p1 = a * b;
      const p2 = p1 * c;
      const correct = '㉠ ' + p1 + ', ㉡ ' + p2;
      const wrongs = [
        '㉠ ' + p1 + ', ㉡ ' + (p2 / 10),
        '㉠ ' + (p1 + b) + ', ㉡ ' + ((p1 + b) * c),
        '㉠ ' + (p1 - 10) + ', ㉡ ' + ((p1 - 10) * c),
        '㉠ ' + (p1 + 10) + ', ㉡ ' + ((p1 + 10) * c),
        '㉠ ' + p1 + ', ㉡ ' + (p2 + c * 10)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulPrinciplee403a',
          input: { mode: 'doubleFlow', a, b, c, blanks: ['㉠', '㉡'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠은 $' + a + ' \\times ' + b + ' = ' + p1 + '$이고, ㉡은 $' + p1 + ' \\times ' + c + ' = ' + p2 + '$이다.'
      };
    }
  });

  // Type 12: p.13 (세 자리 수)×(두 자리 수) 단계별 부분곱 세로셈
  T.push({
    id: 'e403a12',
    name: '(세 자리 수)×(두 자리 수)의 계산 과정',
    pages: [13],
    level: 3,
    gen(R) {
      const h = R.int(1, 5);
      const t = R.int(1, 9);
      const o = R.int(2, 9);
      const a = h * 100 + t * 10 + o;
      const b1 = R.int(1, 6);
      const b0 = R.int(2, 9);
      const b = b1 * 10 + b0;
      const p1 = a * b0;
      const p2 = a * b1 * 10;
      const sum = p1 + p2;
      const correct = '㉠ ' + p1 + ', ㉡ ' + p2 + ', ㉢ ' + sum;
      const wrongs = [
        '㉠ ' + p1 + ', ㉡ ' + (p2 / 10) + ', ㉢ ' + (p1 + p2 / 10),
        '㉠ ' + p2 + ', ㉡ ' + p1 + ', ㉢ ' + sum,
        '㉠ ' + p1 + ', ㉡ ' + p2 + ', ㉢ ' + (sum + 100),
        '㉠ ' + (p1 + 10) + ', ㉡ ' + p2 + ', ㉢ ' + (sum + 10),
        '㉠ ' + p1 + ', ㉡ ' + (p2 + 100) + ', ㉢ ' + (sum + 100)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '곱셈을 계산하는 과정입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVertCalcE117H',
          input: { mode: 'mulSteps', a: [h, t, o], b: [b1, b0], p1: '㉠', p2: '㉡', res: '㉢' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠은 $' + a + ' \\times ' + b0 + ' = ' + p1 + '$, ㉡은 $' + a + ' \\times ' + (b1 * 10) + ' = ' + p2 + '$, ㉢은 두 곱을 더한 $' + p1 + ' + ' + p2 + ' = ' + sum + '$이다.'
      };
    }
  });

  // Type 13: p.14 (세 자리 수)×(두 자리 수) 세로셈
  T.push({
    id: 'e403a13',
    name: '(세 자리 수)×(두 자리 수) 세로셈',
    pages: [14],
    level: 3,
    gen(R) {
      const h = R.int(1, 8);
      const t = R.int(1, 8);
      const o = R.int(1, 9);
      const a = h * 100 + t * 10 + o;
      const b1 = R.int(1, 9);
      const b0 = R.int(2, 9);
      const b = b1 * 10 + b0;
      const p1 = a * b0;
      const p2 = a * b1 * 10;
      const ans = a * b;
      const useGrid = R.int(0, 1) === 1;
      return {
        question: '곱셈을 계산해 보세요.',
        figure: {
          tool: useGrid ? 'drawMulVertE116H' : 'drawVertCalcE117H',
          input: useGrid
            ? { mode: 'placeGrid', a: [h, t, o], b: [b1, b0] }
            : { mode: 'mul', a: [h, t, o], b: [b1, b0] }
        },
        answer: ans,
        solution: '$' + a + ' \\times ' + b0 + ' = ' + p1 + '$과 $' + a + ' \\times ' + (b1 * 10) + ' = ' + p2 + '$' + H.josa(p2, '을를') + ' 더하면 $' + ans + '$이다.'
      };
    }
  });

    T.forEach((t) => { const g = t.gen; t.gen = (R) => { const r = g(R), f = r.figure, I = f && f.input; if (!I) return r;
    if (f.tool === 'drawMulVertE116H' && I.mode === 'placeGrid') r.figure = { tool: 'drawVertCalcE117H', input: { mode: 'mul', a: I.a, b: I.b } };
    if (t.id === 'e403a12') { const a = I.a.join(''), b = I.b.join(''); r.figure = { tool: f.tool, input: { mode: 'mulSteps', topEq: a + ' × ' + b + ' =', topSym: '㉢', a: a, b: b, b1: String(I.b[1]), b2: String(I.b[0] * 10) } }; }
    return r; }; });
  // 로컬 보정: 아르곤 수리 도구(Fix3)로 바꿔 씀
  T.forEach(t => { if (t.id !== 'e403a10') return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && f.tool === 'drawWheelAndTableE117H') f.tool = 'drawWheelAndTableE117HFix3'; return r; }; });
  return {
    unit: 'e403a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e403a',e)}}
