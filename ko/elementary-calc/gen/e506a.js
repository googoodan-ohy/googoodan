// ---- e506a
if(!CALLS['e506a']){CALLS['e506a']=1;try{
/**
 * drawLGridMule506a(input) : ㄱ자 모양 곱셈 표(왼쪽 위 기준 분수와 가로·세로 곱하는 자연수, 결과 빈칸)를 그린다.
 * 필드: corner({w,n,d} 대분수), rightMul(가로 곱하는 자연수), downMul(세로 곱하는 자연수), rightOut(가로 결과 표기, 예:'㉠'), downOut(세로 결과 표기, 예:'㉡')
 * 예시: { corner:{w:3,n:2,d:3}, rightMul:2, downMul:6, rightOut:'㉠', downOut:'㉡' }
 */
function drawLGridMule506a(input) {
  const c = input.corner || { w: 2, n: 1, d: 3 };
  const rMul = String(input.rightMul);
  const dMul = String(input.downMul);
  const rOut = String(input.rightOut || '㉠');
  const dOut = String(input.downOut || '㉡');

  const W = 280, H = 240;
  const x0 = 56, y0 = 46, cw = 68, ch = 58;

  function box(x, y, w, h, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.8"/>';
  }
  function mixedSvg(cx, cy, w, n, d) {
    const wx = cx - 12, fx = cx + 8;
    let s = '<text x="' + wx + '" y="' + (cy + 6) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + w + '</text>';
    s += '<text x="' + fx + '" y="' + (cy - 7) + '" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + n + '</text>';
    s += '<line x1="' + (fx - 12) + '" y1="' + cy + '" x2="' + (fx + 12) + '" y2="' + cy + '" stroke="#1B3A5B" stroke-width="1.6"/>';
    s += '<text x="' + fx + '" y="' + (cy + 16) + '" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + d + '</text>';
    return s;
  }
  function labelBox(cx, cy, txt) {
    let s = '<rect x="' + (cx - 16) + '" y="' + (cy - 16) + '" width="32" height="32" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
    if (txt !== '□') {
      s += '<text x="' + cx + '" y="' + (cy + 6) + '" font-family="sans-serif" font-size="16" font-weight="bold" fill="#E2553A" text-anchor="middle">' + txt + '</text>';
    }
    return s;
  }

  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // 상단 화살표 (가로 곱셈)
  const ay = y0 - 22;
  svg += '<line x1="' + (x0 + 14) + '" y1="' + ay + '" x2="' + (x0 + cw * 2 - 18) + '" y2="' + ay + '" stroke="#ED764B" stroke-width="3"/>';
  svg += '<polygon points="' + (x0 + cw * 2 - 10) + ',' + ay + ' ' + (x0 + cw * 2 - 22) + ',' + (ay - 6) + ' ' + (x0 + cw * 2 - 22) + ',' + (ay + 6) + '" fill="#ED764B"/>';
  svg += '<circle cx="' + (x0 + cw) + '" cy="' + ay + '" r="11" fill="#FFFFFF" stroke="#ED764B" stroke-width="1.8"/>';
  svg += '<text x="' + (x0 + cw) + '" y="' + (ay + 5) + '" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">×</text>';

  // 좌측 화살표 (세로 곱셈)
  const ax = x0 - 22;
  svg += '<line x1="' + ax + '" y1="' + (y0 + 14) + '" x2="' + ax + '" y2="' + (y0 + ch * 2 - 18) + '" stroke="#ED764B" stroke-width="3"/>';
  svg += '<polygon points="' + ax + ',' + (y0 + ch * 2 - 10) + ' ' + (ax - 6) + ',' + (y0 + ch * 2 - 22) + ' ' + (ax + 6) + ',' + (y0 + ch * 2 - 22) + '" fill="#ED764B"/>';
  svg += '<circle cx="' + ax + '" cy="' + (y0 + ch) + '" r="11" fill="#FFFFFF" stroke="#ED764B" stroke-width="1.8"/>';
  svg += '<text x="' + ax + '" y="' + (y0 + ch + 5) + '" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">×</text>';

  // 5개 칸 (ㄱ자 배열)
  svg += box(x0, y0, cw, ch, '#AEDDCF');
  svg += box(x0 + cw, y0, cw, ch, '#D9F0E9');
  svg += box(x0 + cw * 2, y0, cw, ch, '#FFFFFF');
  svg += box(x0, y0 + ch, cw, ch, '#D9F0E9');
  svg += box(x0, y0 + ch * 2, cw, ch, '#FFFFFF');

  svg += mixedSvg(x0 + cw / 2, y0 + ch / 2, c.w, c.n, c.d);
  svg += '<text x="' + (x0 + cw * 1.5) + '" y="' + (y0 + ch / 2 + 6) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + rMul + '</text>';
  svg += '<text x="' + (x0 + cw / 2) + '" y="' + (y0 + ch * 1.5 + 6) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + dMul + '</text>';

  svg += labelBox(x0 + cw * 2.5, y0 + ch / 2, rOut);
  svg += labelBox(x0 + cw / 2, y0 + ch * 2.5, dOut);

  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawLGridMule506a: function (input) { return drawLGridMule506a(input); }
};

REGISTER((function (H) {
  const T = [];

  function mixedTex(n, d) {
    const g = H.gcd(n, d) || 1;
    n /= g; d /= g;
    if (d === 1) return String(n);
    const w = Math.floor(n / d), r = n % d;
    if (w === 0) return '\\frac{' + r + '}{' + d + '}';
    return w + '\\frac{' + r + '}{' + d + '}';
  }

  function mixedToolStr(n, d) {
    const g = H.gcd(n, d) || 1;
    n /= g; d /= g;
    if (d === 1) return String(n);
    const w = Math.floor(n / d), r = n % d;
    if (w === 0) return 'F(' + r + ',' + d + ')';
    return 'M(' + w + ',' + r + ',' + d + ')';
  }

  function fracWrongPool(num, den) {
    const g = H.gcd(num, den) || 1;
    const rn = num / g, rd = den / g;
    const w = Math.floor(rn / rd), r = rn % rd;
    const list = [];
    if (rd === 1) {
      list.push('$' + (rn + 1) + '$', '$' + Math.max(1, rn - 1) + '$', '$' + (rn + 2) + '$', '$' + Math.max(1, rn - 2) + '$', '$' + (rn + 3) + '$', '$' + (rn * 2) + '$');
    } else if (w === 0) {
      list.push(
        '$\\frac{' + (rn + 1) + '}{' + rd + '}$',
        '$\\frac{' + Math.max(1, rn - 1) + '}{' + rd + '}$',
        '$\\frac{' + rn + '}{' + (rd + 1) + '}$',
        '$\\frac{' + (rn + 2) + '}{' + rd + '}$',
        '$\\frac{' + rn + '}{' + Math.max(2, rd - 1) + '}$',
        '$' + mixedTex(rn + rd, rd) + '$'
      );
    } else {
      list.push(
        '$' + w + '\\frac{' + (r + 1 < rd ? r + 1 : 1) + '}{' + rd + '}$',
        '$' + (w + 1) + '\\frac{' + r + '}{' + rd + '}$',
        '$' + Math.max(1, w - 1) + '\\frac{' + r + '}{' + rd + '}$',
        '$\\frac{' + rn + '}{' + rd + '}$',
        '$' + (w + 2) + '\\frac{' + r + '}{' + rd + '}$',
        '$' + w + '\\frac{' + r + '}{' + (rd + 1) + '}$'
      );
    }
    return list;
  }

  // e506a01: 1쪽 - (단위분수)×(자연수) 계산 과정 빈칸 채우기
  T.push({
    id: 'e506a01',
    name: '(단위분수)×(자연수)의 계산 과정',
    pages: [1],
    level: 1,
    gen(R) {
      const pairs = [];
      for (let d = 5; d <= 13; d++) {
        for (let k = 2; k < d; k++) {
          if (H.gcd(k, d) === 1) pairs.push([d, k]);
        }
      }
      const [d, k] = R.pick(pairs);
      const ans = '㉠ $' + k + '$, ㉡ $' + d + '$, ㉢ $' + k + '$, ㉣ $' + d + '$';
      const wrongs = [
        '㉠ $' + k + '$, ㉡ $' + d + '$, ㉢ $' + (k + 1) + '$, ㉣ $' + d + '$',
        '㉠ $' + d + '$, ㉡ $' + k + '$, ㉢ $' + d + '$, ㉣ $' + k + '$',
        '㉠ $' + k + '$, ㉡ $' + k + '$, ㉢ $' + k + '$, ㉣ $' + (d * k) + '$',
        '㉠ $1$, ㉡ $' + d + '$, ㉢ $' + (k + 1) + '$, ㉣ $' + d + '$',
        '㉠ $' + k + '$, ㉡ $' + (d * k) + '$, ㉢ $' + k + '$, ㉣ $' + (d * k) + '$',
        '㉠ $' + (k + 1) + '$, ㉡ $' + d + '$, ㉢ $' + k + '$, ㉣ $' + d + '$'
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '다음 계산 과정에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'steps',
            lines: ['F(1,' + d + ') × ' + k + ' = F(1 × [㉠],[㉡]) = F([㉢],[㉣])']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '단위분수의 분자 $1$과 자연수 $' + k + '$' + H.josa(k, '을를') + ' 곱하여 $\\frac{1 \\times ' + k + '}{' + d + '} = \\frac{' + k + '}{' + d + '}$이다.'
      };
    }
  });

  // e506a02: 2쪽 - (단위분수)×(자연수) 계산하기
  T.push({
    id: 'e506a02',
    name: '(단위분수)×(자연수) 계산하기',
    pages: [2],
    level: 1,
    gen(R) {
      const pairs = [];
      for (let d = 3; d <= 21; d++) {
        for (let k = 2; k < d; k++) {
          if (H.gcd(k, d) === 1 && k <= 17) pairs.push([d, k]);
        }
      }
      const [d, k] = R.pick(pairs);
      const ans = '$\\frac{' + k + '}{' + d + '}$';
      const wrongs = [
        '$\\frac{' + (k + 1) + '}{' + d + '}$',
        '$\\frac{' + Math.max(1, k - 1) + '}{' + d + '}$',
        '$\\frac{1}{' + (d * k) + '}$',
        '$\\frac{' + k + '}{' + (d * k) + '}$',
        '$\\frac{' + (k + 2) + '}{' + d + '}$',
        '$1\\frac{' + k + '}{' + d + '}$'
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '다음을 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'box',
            lines: ['F(1,' + d + ') × ' + k],
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{1}{' + d + '} \\times ' + k + ' = \\frac{1 \\times ' + k + '}{' + d + '} = \\frac{' + k + '}{' + d + '}$이다.'
      };
    }
  });

  // e506a03: 3쪽 (1)~(4) - (진분수)×(자연수) 분자와 자연수를 곱해 대분수로 나타내기 과정
  T.push({
    id: 'e506a03',
    name: '(진분수)×(자연수) 분자에 자연수를 곱하는 과정',
    pages: [3],
    level: 2,
    gen(R) {
      const list = [];
      for (let d = 5; d <= 9; d++) {
        for (let n = 2; n < d; n++) {
          if (H.gcd(n, d) !== 1) continue;
          for (let k = 3; k <= 7; k++) {
            if (H.gcd(k, d) === 1 && n * k > d) list.push([n, d, k]);
          }
        }
      }
      const [n, d, k] = R.pick(list);
      const prod = n * k;
      const firstBlank = R.int(0, 1) === 0; // true: [㉠] × k, false: n × [㉠]
      const a1 = firstBlank ? n : k;
      const mTex = mixedTex(prod, d);
      const ans = '㉠ $' + a1 + '$, ㉡ $' + prod + '$, ㉢ $' + mTex + '$';
      const wrongs = [
        '㉠ $' + a1 + '$, ㉡ $' + (prod + n) + '$, ㉢ $' + mixedTex(prod + n, d) + '$',
        '㉠ $' + a1 + '$, ㉡ $' + prod + '$, ㉢ $' + mixedTex(prod + 1, d) + '$',
        '㉠ $' + d + '$, ㉡ $' + prod + '$, ㉢ $' + mTex + '$',
        '㉠ $' + a1 + '$, ㉡ $' + (n + k) + '$, ㉢ $' + mixedTex(n + k, d) + '$',
        '㉠ $' + (a1 + 1) + '$, ㉡ $' + prod + '$, ㉢ $' + mTex + '$'
      ];
      const ch = H.choices(R, ans, wrongs);
      const numExpr = firstBlank ? '[㉠] × ' + k : n + ' × [㉠]';
      return {
        question: '다음 계산 과정에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'steps',
            lines: ['F(' + n + ',' + d + ') × ' + k + ' = F(' + numExpr + ',' + d + ') = F([㉡],' + d + ') = [㉢]']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n + '}{' + d + '} \\times ' + k + ' = \\frac{' + n + ' \\times ' + k + '}{' + d + '} = \\frac{' + prod + '}{' + d + '} = ' + mTex + '$이다.'
      };
    }
  });

  // e506a04: 3쪽 (5)~(8) - (진분수)×(자연수) 주어진 식에서 바로 약분하여 계산하기 과정
  T.push({
    id: 'e506a04',
    name: '(진분수)×(자연수) 약분하여 계산하는 과정',
    pages: [3],
    level: 2,
    gen(R) {
      const list = [];
      for (const g of [2, 3, 4, 5]) {
        for (let d1 = 2; d1 <= 5; d1++) {
          for (let k1 = 2; k1 <= 4; k1++) {
            if (H.gcd(d1, k1) !== 1) continue;
            const d = d1 * g, k = k1 * g;
            if (d > 15 || k > 12) continue;
            for (let n = 2; n < d; n++) {
              if (H.gcd(n, d) === 1 && n * k1 > d1) list.push([n, d, k, d1, k1]);
            }
          }
        }
      }
      const [n, d, k, d1, k1] = R.pick(list);
      const prod = n * k1;
      const mTex = mixedTex(prod, d1);
      const ans = '㉠ $' + d1 + '$, ㉡ $' + k1 + '$, ㉢ $' + prod + '$, ㉣ $' + mTex + '$';
      const wrongs = [
        '㉠ $' + k1 + '$, ㉡ $' + d1 + '$, ㉢ $' + prod + '$, ㉣ $' + mTex + '$',
        '㉠ $' + d1 + '$, ㉡ $' + k1 + '$, ㉢ $' + (prod + n) + '$, ㉣ $' + mixedTex(prod + n, d1) + '$',
        '㉠ $' + d1 + '$, ㉡ $' + k1 + '$, ㉢ $' + prod + '$, ㉣ $' + mixedTex(prod + 1, d1) + '$',
        '㉠ $' + (d1 + 1) + '$, ㉡ $' + k1 + '$, ㉢ $' + prod + '$, ㉣ $' + mTex + '$',
        '㉠ $' + d1 + '$, ㉡ $' + (k1 + 1) + '$, ㉢ $' + (n * (k1 + 1)) + '$, ㉣ $' + mixedTex(n * (k1 + 1), d1) + '$'
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '다음 계산 과정에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracSlashCalcE181H',
          input: {
            mode: 'equation',
            steps: [
              { type: 'frac', n: String(n), d: String(d), dSlash: true, dBotBox: '㉠' },
              '×',
              { type: 'num', val: String(k), slash: true, top: '[㉡]' },
              '= F(' + n + ' × [㉡],[㉠]) = F([㉢],' + d1 + ') = [㉣]'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '분모 $' + d + '$' + H.josa(d, '과와') + ' 자연수 $' + k + '$' + H.josa(k, '을를') + ' 최대공약수로 약분하면 분모는 $' + d1 + '$, 자연수는 $' + k1 + '$' + H.josa(k1, '이가') + ' 되어 $\\frac{' + n + ' \\times ' + k1 + '}{' + d1 + '} = \\frac{' + prod + '}{' + d1 + '} = ' + mTex + '$이다.'
      };
    }
  });

  // e506a05: 4쪽 - (진분수)×(자연수) 계산하기 (1) (약분 없는 경우와 배수 약분 포함)
  T.push({
    id: 'e506a05',
    name: '(진분수)×(자연수) 계산하기 (1)',
    pages: [4],
    level: 2,
    gen(R) {
      const mode = R.int(0, 2); // 0: 약분 없음, 1: 결과가 자연수, 2: 부분 약분
      let n, d, k;
      if (mode === 0) {
        const list = [];
        for (let dd = 4; dd <= 15; dd++) {
          for (let nn = 2; nn < dd; nn++) {
            if (H.gcd(nn, dd) !== 1) continue;
            for (let kk = 3; kk <= 9; kk++) {
              if (H.gcd(kk, dd) === 1) list.push([nn, dd, kk]);
            }
          }
        }
        [n, d, k] = R.pick(list);
      } else if (mode === 1) {
        const list = [];
        for (let dd = 4; dd <= 9; dd++) {
          for (let nn = 2; nn < dd; nn++) {
            if (H.gcd(nn, dd) !== 1) continue;
            for (let m = 1; m <= 3; m++) list.push([nn, dd, dd * m]);
          }
        }
        [n, d, k] = R.pick(list);
      } else {
        const list = [];
        for (let dd = 4; dd <= 18; dd++) {
          for (let nn = 1; nn < dd; nn++) {
            if (H.gcd(nn, dd) !== 1) continue;
            for (let kk = 3; kk <= 15; kk++) {
              const g = H.gcd(kk, dd);
              if (g > 1 && g < dd) list.push([nn, dd, kk]);
            }
          }
        }
        [n, d, k] = R.pick(list);
      }
      const num = n * k, den = d;
      const g = H.gcd(num, den);
      const rn = num / g, rd = den / g;

      if (rd === 1) {
        return {
          question: '다음을 계산하여 □ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawFracMulEqE180H',
            input: {
              mode: 'box',
              lines: ['F(' + n + ',' + d + ') × ' + k + ' = [□]'],
              align: 'center'
            }
          },
          answer: rn,
          solution: '$\\frac{' + n + '}{' + d + '} \\times ' + k + ' = ' + rn + '$이다.'
        };
      }

      const ansTex = '$' + mixedTex(num, den) + '$';
      const wrongs = fracWrongPool(num, den);
      const ch = H.choices(R, ansTex, wrongs);
      return {
        question: '다음을 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'box',
            lines: ['F(' + n + ',' + d + ') × ' + k],
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n + '}{' + d + '} \\times ' + k + ' = \\frac{' + rn + '}{' + rd + '}' + (rn > rd ? ' = ' + mixedTex(num, den) : '') + '$이다.'
      };
    }
  });

  // e506a06: 5~6쪽 - (진분수)×(자연수) 계산하기 (2) (약분 있는 진분수×자연수 연습)
  T.push({
    id: 'e506a06',
    name: '(진분수)×(자연수) 계산하기 (2)',
    pages: [5, 6],
    level: 2,
    gen(R) {
      const list = [];
      for (let d = 6; d <= 30; d++) {
        for (let n = 2; n < d; n++) {
          if (H.gcd(n, d) !== 1) continue;
          for (let k = 4; k <= 30; k++) {
            const g = H.gcd(d, k);
            if (g >= 2 && g < d) list.push([n, d, k]);
          }
        }
      }
      const [n, d, k] = R.pick(list);
      const num = n * k, den = d;
      const g = H.gcd(num, den);
      const rn = num / g, rd = den / g;
      const ansTex = '$' + mixedTex(num, den) + '$';
      const wrongs = fracWrongPool(num, den);
      const ch = H.choices(R, ansTex, wrongs);
      return {
        question: '다음을 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'box',
            lines: ['F(' + n + ',' + d + ') × ' + k],
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '분모 $' + d + '$' + H.josa(d, '과와') + ' 자연수 $' + k + '$' + H.josa(k, '을를') + ' $' + g + '$' + H.josa(g, '으로') + ' 약분하여 계산하면 $\\frac{' + rn + '}{' + rd + '}' + (rn > rd ? ' = ' + mixedTex(num, den) : '') + '$이다.'
      };
    }
  });

  // e506a07: 7쪽 (1),(3),(5) - (대분수)×(자연수) 자연수 부분과 진분수 부분으로 나누어 계산하기
  T.push({
    id: 'e506a07',
    name: '(대분수)×(자연수) 자연수와 진분수 부분으로 나누어 계산하기',
    pages: [7],
    level: 2,
    gen(R) {
      const list = [];
      for (let w = 1; w <= 3; w++) {
        for (let d = 3; d <= 8; d++) {
          for (let n = 1; n < d; n++) {
            if (H.gcd(n, d) !== 1) continue;
            for (let k = 3; k <= 9; k++) {
              if (H.gcd(k, d) === 1 && n * k > d) list.push([w, n, d, k]);
            }
          }
        }
      }
      const [w, n, d, k] = R.pick(list);
      const wProd = w * k;
      const nProd = n * k;
      const fMixed = mixedTex(nProd, d);
      const totalMixed = mixedTex((w * d + n) * k, d);
      const fTool = mixedToolStr(nProd, d);

      const ans = '㉠ $' + w + '$, ㉡ $' + nProd + '$, ㉢ $' + fMixed + '$, ㉣ $' + totalMixed + '$';
      const wrongs = [
        '㉠ $' + w + '$, ㉡ $' + nProd + '$, ㉢ $' + fMixed + '$, ㉣ $' + mixedTex((w * d + n) * k + d, d) + '$',
        '㉠ $' + n + '$, ㉡ $' + nProd + '$, ㉢ $' + fMixed + '$, ㉣ $' + totalMixed + '$',
        '㉠ $' + w + '$, ㉡ $' + (n + k) + '$, ㉢ $' + mixedTex(n + k, d) + '$, ㉣ $' + mixedTex(wProd * d + n + k, d) + '$',
        '㉠ $' + w + '$, ㉡ $' + nProd + '$, ㉢ $' + mixedTex(nProd + 1, d) + '$, ㉣ $' + mixedTex((w * d + n) * k + 1, d) + '$',
        '㉠ $' + (w + 1) + '$, ㉡ $' + nProd + '$, ㉢ $' + fMixed + '$, ㉣ $' + totalMixed + '$'
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '대분수를 자연수 부분과 진분수 부분으로 나누어 계산하는 과정입니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'steps',
            lines: [
              'M(' + w + ',' + n + ',' + d + ') × ' + k + ' = ([㉠] × ' + k + ') + (F(' + n + ',' + d + ') × ' + k + ')',
              '= ' + wProd + ' + F([㉡],' + d + ') = ' + wProd + ' + [㉢] = [㉣]'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$(' + w + ' \\times ' + k + ') + \\left(\\frac{' + n + '}{' + d + '} \\times ' + k + '\\right) = ' + wProd + ' + \\frac{' + nProd + '}{' + d + '} = ' + wProd + ' + ' + fMixed + ' = ' + totalMixed + '$이다.'
      };
    }
  });

  // e506a08: 7쪽 (2),(4),(6) - (대분수)×(자연수) 가분수로 고쳐서 계산하기
  T.push({
    id: 'e506a08',
    name: '(대분수)×(자연수) 가분수로 고쳐서 계산하기',
    pages: [7],
    level: 2,
    gen(R) {
      const list = [];
      for (let w = 1; w <= 3; w++) {
        for (let d = 3; d <= 8; d++) {
          for (let n = 1; n < d; n++) {
            if (H.gcd(n, d) !== 1) continue;
            for (let k = 3; k <= 9; k++) {
              if (H.gcd(k, d) === 1) list.push([w, n, d, k]);
            }
          }
        }
      }
      const [w, n, d, k] = R.pick(list);
      const imp = w * d + n;
      const prod = imp * k;
      const totalMixed = mixedTex(prod, d);

      const ans = '㉠ $' + imp + '$, ㉡ $' + prod + '$, ㉢ $' + totalMixed + '$';
      const wrongs = [
        '㉠ $' + (w + n) + '$, ㉡ $' + ((w + n) * k) + '$, ㉢ $' + mixedTex((w + n) * k, d) + '$',
        '㉠ $' + imp + '$, ㉡ $' + (prod + d) + '$, ㉢ $' + mixedTex(prod + d, d) + '$',
        '㉠ $' + imp + '$, ㉡ $' + prod + '$, ㉢ $' + mixedTex(prod + 1, d) + '$',
        '㉠ $' + (imp + 1) + '$, ㉡ $' + ((imp + 1) * k) + '$, ㉢ $' + mixedTex((imp + 1) * k, d) + '$',
        '㉠ $' + (w * n + d) + '$, ㉡ $' + prod + '$, ㉢ $' + totalMixed + '$'
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '대분수를 가분수로 고쳐서 계산하는 과정입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'steps',
            lines: [
              'M(' + w + ',' + n + ',' + d + ') × ' + k + ' = F([㉠],' + d + ') × ' + k + ' = F([㉡],' + d + ') = [㉢]'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w + '\\frac{' + n + '}{' + d + '} = \\frac{' + imp + '}{' + d + '}$이므로 $\\frac{' + imp + '}{' + d + '} \\times ' + k + ' = \\frac{' + prod + '}{' + d + '} = ' + totalMixed + '$이다.'
      };
    }
  });

  // e506a09: 8~11쪽 - (대분수)×(자연수) 계산하기
  T.push({
    id: 'e506a09',
    name: '(대분수)×(자연수) 계산하기',
    pages: [8, 9, 10, 11],
    level: 2,
    gen(R) {
      const mode = R.int(0, 2); // 0: 약분 없음, 1: 결과가 자연수, 2: 부분 약분
      let w, n, d, k;
      if (mode === 0) {
        const list = [];
        for (let ww = 1; ww <= 5; ww++) {
          for (let dd = 2; dd <= 10; dd++) {
            for (let nn = 1; nn < dd; nn++) {
              if (H.gcd(nn, dd) !== 1) continue;
              for (let kk = 2; kk <= 7; kk++) {
                if (H.gcd(kk, dd) === 1) list.push([ww, nn, dd, kk]);
              }
            }
          }
        }
        [w, n, d, k] = R.pick(list);
      } else if (mode === 1) {
        const list = [];
        for (let ww = 1; ww <= 6; ww++) {
          for (let dd = 3; dd <= 9; dd++) {
            for (let nn = 1; nn < dd; nn++) {
              if (H.gcd(nn, dd) !== 1) continue;
              for (let m = 1; m <= 3; m++) list.push([ww, nn, dd, dd * m]);
            }
          }
        }
        [w, n, d, k] = R.pick(list);
      } else {
        const list = [];
        for (let ww = 1; ww <= 5; ww++) {
          for (let dd = 4; dd <= 16; dd++) {
            for (let nn = 1; nn < dd; nn++) {
              if (H.gcd(nn, dd) !== 1) continue;
              for (let kk = 4; kk <= 24; kk++) {
                const g = H.gcd(dd, kk);
                if (g >= 2 && g < dd) list.push([ww, nn, dd, kk]);
              }
            }
          }
        }
        [w, n, d, k] = R.pick(list);
      }
      const imp = w * d + n;
      const num = imp * k, den = d;
      const g = H.gcd(num, den);
      const rn = num / g, rd = den / g;

      if (rd === 1) {
        return {
          question: '다음을 계산하여 □ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawFracMulEqE180H',
            input: {
              mode: 'box',
              lines: ['M(' + w + ',' + n + ',' + d + ') × ' + k + ' = [□]'],
              align: 'center'
            }
          },
          answer: rn,
          solution: '$' + w + '\\frac{' + n + '}{' + d + '} \\times ' + k + ' = \\frac{' + imp + '}{' + d + '} \\times ' + k + ' = ' + rn + '$이다.'
        };
      }

      const ansTex = '$' + mixedTex(num, den) + '$';
      const wrongs = fracWrongPool(num, den);
      const ch = H.choices(R, ansTex, wrongs);
      return {
        question: '다음을 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'box',
            lines: ['M(' + w + ',' + n + ',' + d + ') × ' + k],
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w + '\\frac{' + n + '}{' + d + '} \\times ' + k + ' = \\frac{' + imp + '}{' + d + '} \\times ' + k + ' = \\frac{' + rn + '}{' + rd + '} = ' + mixedTex(num, den) + '$이다.'
      };
    }
  });

  // e506a10: 12쪽 - ㄱ자 곱셈 표에서 빈칸 채우기
  T.push({
    id: 'e506a10',
    name: '(대분수)×(자연수) 표의 빈칸 채우기',
    pages: [12],
    level: 3,
    gen(R) {
      const list = [];
      for (let w = 1; w <= 5; w++) {
        for (let d = 3; d <= 15; d++) {
          for (let n = 1; n < d; n++) {
            if (H.gcd(n, d) !== 1) continue;
            const k1Cand = [], k2Cand = [];
            for (let k = 2; k <= 20; k++) {
              if (k % d === 0) k2Cand.push(k);
              else k1Cand.push(k);
            }
            if (k1Cand.length && k2Cand.length) {
              list.push([w, n, d, R.pick(k1Cand), R.pick(k2Cand)]);
            }
          }
        }
      }
      const [w, n, d, kA, kB] = R.pick(list);
      const swap = R.int(0, 1) === 0;
      const rMul = swap ? kA : kB;
      const dMul = swap ? kB : kA;

      const imp = w * d + n;
      const rTex = mixedTex(imp * rMul, d);
      const dTex = mixedTex(imp * dMul, d);

      const ans = '㉠ $' + rTex + '$, ㉡ $' + dTex + '$';
      const rWrong1 = mixedTex(imp * rMul + d, d);
      const rWrong2 = mixedTex(imp * rMul + 1, d);
      const dWrong1 = mixedTex(imp * dMul + d, d);
      const dWrong2 = mixedTex(imp * dMul + 1, d);

      const wrongs = [
        '㉠ $' + rWrong1 + '$, ㉡ $' + dTex + '$',
        '㉠ $' + rTex + '$, ㉡ $' + dWrong1 + '$',
        '㉠ $' + dTex + '$, ㉡ $' + rTex + '$',
        '㉠ $' + rWrong2 + '$, ㉡ $' + dWrong1 + '$',
        '㉠ $' + rWrong1 + '$, ㉡ $' + dWrong2 + '$'
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '그림의 빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawLGridMule506a',
          input: {
            corner: { w: w, n: n, d: d },
            rightMul: rMul,
            downMul: dMul,
            rightOut: '㉠',
            downOut: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠ $' + w + '\\frac{' + n + '}{' + d + '} \\times ' + rMul + ' = ' + rTex + '$이고, ㉡ $' + w + '\\frac{' + n + '}{' + d + '} \\times ' + dMul + ' = ' + dTex + '$이다.'
      };
    }
  });

  // e506a11: 13쪽 (1)~(4) - (자연수)×(진분수) 자연수와 분자를 곱해 계산하는 과정
  T.push({
    id: 'e506a11',
    name: '(자연수)×(진분수) 자연수와 분자를 곱하는 과정',
    pages: [13],
    level: 2,
    gen(R) {
      const list = [];
      for (let d = 5; d <= 9; d++) {
        for (let n = 2; n < d; n++) {
          if (H.gcd(n, d) !== 1) continue;
          for (let k = 4; k <= 15; k++) {
            if (H.gcd(k, d) === 1 && k * n > d) list.push([k, n, d]);
          }
        }
      }
      const [k, n, d] = R.pick(list);
      const prod = k * n;
      const firstBlank = R.int(0, 1) === 0; // true: [㉠] × n, false: k × [㉠]
      const a1 = firstBlank ? k : n;
      const mTex = mixedTex(prod, d);
      const ans = '㉠ $' + a1 + '$, ㉡ $' + prod + '$, ㉢ $' + mTex + '$';
      const wrongs = [
        '㉠ $' + a1 + '$, ㉡ $' + (prod + n) + '$, ㉢ $' + mixedTex(prod + n, d) + '$',
        '㉠ $' + a1 + '$, ㉡ $' + prod + '$, ㉢ $' + mixedTex(prod + 1, d) + '$',
        '㉠ $' + d + '$, ㉡ $' + prod + '$, ㉢ $' + mTex + '$',
        '㉠ $' + a1 + '$, ㉡ $' + (k + n) + '$, ㉢ $' + mixedTex(k + n, d) + '$',
        '㉠ $' + (a1 + 1) + '$, ㉡ $' + prod + '$, ㉢ $' + mTex + '$'
      ];
      const ch = H.choices(R, ans, wrongs);
      const numExpr = firstBlank ? '[㉠] × ' + n : k + ' × [㉠]';
      return {
        question: '다음 계산 과정에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'steps',
            lines: [k + ' × F(' + n + ',' + d + ') = F(' + numExpr + ',' + d + ') = F([㉡],' + d + ') = [㉢]']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + k + ' \\times \\frac{' + n + '}{' + d + '} = \\frac{' + k + ' \\times ' + n + '}{' + d + '} = \\frac{' + prod + '}{' + d + '} = ' + mTex + '$이다.'
      };
    }
  });

  // e506a12: 13쪽 (5)~(8) - (자연수)×(진분수) 주어진 식에서 바로 약분하여 계산하는 과정
  T.push({
    id: 'e506a12',
    name: '(자연수)×(진분수) 약분하여 계산하는 과정',
    pages: [13],
    level: 2,
    gen(R) {
      const list = [];
      for (const g of [2, 3, 4, 5]) {
        for (let d1 = 2; d1 <= 5; d1++) {
          for (let k1 = 1; k1 <= 4; k1++) {
            if (H.gcd(d1, k1) !== 1) continue;
            const k = k1 * g, d = d1 * g;
            if (k < 4 || k > 15 || d > 15) continue;
            for (let n = 2; n < d; n++) {
              if (H.gcd(n, d) === 1 && k1 * n > d1) list.push([k, n, d, k1, d1]);
            }
          }
        }
      }
      const [k, n, d, k1, d1] = R.pick(list);
      const prod = k1 * n;
      const mTex = mixedTex(prod, d1);
      const ans = '㉠ $' + k1 + '$, ㉡ $' + d1 + '$, ㉢ $' + prod + '$, ㉣ $' + mTex + '$';
      const wrongs = [
        '㉠ $' + d1 + '$, ㉡ $' + k1 + '$, ㉢ $' + prod + '$, ㉣ $' + mTex + '$',
        '㉠ $' + k1 + '$, ㉡ $' + d1 + '$, ㉢ $' + (prod + n) + '$, ㉣ $' + mixedTex(prod + n, d1) + '$',
        '㉠ $' + k1 + '$, ㉡ $' + d1 + '$, ㉢ $' + prod + '$, ㉣ $' + mixedTex(prod + 1, d1) + '$',
        '㉠ $' + (k1 + 1) + '$, ㉡ $' + d1 + '$, ㉢ $' + ((k1 + 1) * n) + '$, ㉣ $' + mixedTex((k1 + 1) * n, d1) + '$',
        '㉠ $' + k1 + '$, ㉡ $' + (d1 + 1) + '$, ㉢ $' + prod + '$, ㉣ $' + mTex + '$'
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '다음 계산 과정에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracSlashCalcE181H',
          input: {
            mode: 'equation',
            steps: [
              { type: 'num', val: String(k), slash: true, top: '[㉠]' },
              '×',
              { type: 'frac', n: String(n), d: String(d), dSlash: true, dBotBox: '㉡' },
              '= F([㉢],' + d1 + ') = [㉣]'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '자연수 $' + k + '$' + H.josa(k, '과와') + ' 분모 $' + d + '$' + H.josa(d, '을를') + ' 약분하면 자연수는 $' + k1 + '$, 분모는 $' + d1 + '$' + H.josa(d1, '이가') + ' 되어 $\\frac{' + prod + '}{' + d1 + '} = ' + mTex + '$이다.'
      };
    }
  });

  // e506a13: 14쪽 - (자연수)×(진분수) 계산하기
  T.push({
    id: 'e506a13',
    name: '(자연수)×(진분수) 계산하기',
    pages: [14],
    level: 2,
    gen(R) {
      const mode = R.int(0, 2); // 0: 약분 없음, 1: 결과가 자연수, 2: 부분 약분
      let k, n, d;
      if (mode === 0) {
        const list = [];
        for (let dd = 4; dd <= 15; dd++) {
          for (let nn = 2; nn < dd; nn++) {
            if (H.gcd(nn, dd) !== 1) continue;
            for (let kk = 2; kk <= 11; kk++) {
              if (H.gcd(kk, dd) === 1) list.push([kk, nn, dd]);
            }
          }
        }
        [k, n, d] = R.pick(list);
      } else if (mode === 1) {
        const list = [];
        for (let dd = 5; dd <= 9; dd++) {
          for (let nn = 2; nn < dd; nn++) {
            if (H.gcd(nn, dd) !== 1) continue;
            for (let m = 2; m <= 5; m++) list.push([dd * m, nn, dd]);
          }
        }
        [k, n, d] = R.pick(list);
      } else {
        const list = [];
        for (let dd = 6; dd <= 27; dd++) {
          for (let nn = 2; nn < dd; nn++) {
            if (H.gcd(nn, dd) !== 1) continue;
            for (let kk = 3; kk <= 24; kk++) {
              const g = H.gcd(kk, dd);
              if (g >= 2 && g < dd) list.push([kk, nn, dd]);
            }
          }
        }
        [k, n, d] = R.pick(list);
      }
      const num = k * n, den = d;
      const g = H.gcd(num, den);
      const rn = num / g, rd = den / g;

      if (rd === 1) {
        return {
          question: '다음을 계산하여 □ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawFracMulEqE180H',
            input: {
              mode: 'box',
              lines: [k + ' × F(' + n + ',' + d + ') = [□]'],
              align: 'center'
            }
          },
          answer: rn,
          solution: '$' + k + ' \\times \\frac{' + n + '}{' + d + '} = ' + rn + '$이다.'
        };
      }

      const ansTex = '$' + mixedTex(num, den) + '$';
      const wrongs = fracWrongPool(num, den);
      const ch = H.choices(R, ansTex, wrongs);
      return {
        question: '다음을 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'box',
            lines: [k + ' × F(' + n + ',' + d + ')'],
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + k + ' \\times \\frac{' + n + '}{' + d + '} = \\frac{' + rn + '}{' + rd + '}' + (rn > rd ? ' = ' + mixedTex(num, den) : '') + '$이다.'
      };
    }
  });

  // 로컬 보정(입력만): 지운 수 위 작은 글자는 대괄호 없이
  T.forEach(t => { const g = t.gen; t.gen = R => { const r = g(R), I = r.figure && r.figure.input; if (I && Array.isArray(I.steps)) I.steps.forEach(x => { if (x && x.top) x.top = String(x.top).replace('[', '').replace(']', ''); }); return r; }; });
  return {
    unit: 'e506a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e506a',e)}}
