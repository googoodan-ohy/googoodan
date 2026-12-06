// ---- w527
if(!CALLS['w527']){CALLS['w527']=1;try{
/** drawMulTable2x2w527(input) : 2x2 분수 곱셈표를 그린다.
 * 필드: colHeaders([string,string]), rowHeaders([string,string]), cells([[string,string],[string,string]])
 * 토큰: F(n,d), M(w,n,d), [㉠], 일반 문자열
 * 예시: { colHeaders:['F(6,7)','F(3,16)'], rowHeaders:['F(4,9)','F(5,12)'], cells:[['[㉠]','[㉡]'],['[㉢]','[㉣]']] }
 */
function drawMulTable2x2w527(input) {
  const ch = input.colHeaders || ['F(1,2)', 'F(1,3)'];
  const rh = input.rowHeaders || ['F(1,4)', 'F(1,5)'];
  const cells = input.cells || [['[㉠]', '[㉡]'], ['[㉢]', '[㉣]']];
  const W = 250, H = 200;
  const x0 = 20, y0 = 15, cw = 70, ch0 = 55;

  function renderToken(str, cx, cy) {
    str = String(str).trim();
    let m = str.match(/^\[(.+?)\]$/);
    if (m) {
      return '<rect x="' + (cx - 16) + '" y="' + (cy - 16) + '" width="32" height="32" rx="4" fill="#FFFFFF" stroke="#ED764B" stroke-width="1.8"/>' +
        '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + m[1] + '</text>';
    }
    m = str.match(/^F\(([^,]+),([^)]+)\)$/);
    if (m) {
      return '<text x="' + cx + '" y="' + (cy - 6) + '" text-anchor="middle" font-size="15" fill="#1B3A5B">' + m[1] + '</text>' +
        '<line x1="' + (cx - 14) + '" y1="' + cy + '" x2="' + (cx + 14) + '" y2="' + cy + '" stroke="#1B3A5B" stroke-width="1.5"/>' +
        '<text x="' + cx + '" y="' + (cy + 17) + '" text-anchor="middle" font-size="15" fill="#1B3A5B">' + m[2] + '</text>';
    }
    m = str.match(/^M\(([^,]+),([^,]+),([^)]+)\)$/);
    if (m) {
      return '<text x="' + (cx - 12) + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="16" fill="#1B3A5B">' + m[1] + '</text>' +
        '<text x="' + (cx + 6) + '" y="' + (cy - 6) + '" text-anchor="middle" font-size="15" fill="#1B3A5B">' + m[2] + '</text>' +
        '<line x1="' + (cx - 6) + '" y1="' + cy + '" x2="' + (cx + 18) + '" y2="' + cy + '" stroke="#1B3A5B" stroke-width="1.5"/>' +
        '<text x="' + (cx + 6) + '" y="' + (cy + 17) + '" text-anchor="middle" font-size="15" fill="#1B3A5B">' + m[3] + '</text>';
    }
    return '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="16" fill="#1B3A5B">' + str + '</text>';
  }

  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const x = x0 + c * cw, y = y0 + r * ch0;
      const isHeader = (r === 0 || c === 0);
      const fill = (r === 0 && c === 0) ? '#AEDDCF' : (isHeader ? '#D9F0E9' : '#FFFFFF');
      svg += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch0 + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.5"/>';
      const cx = x + cw / 2, cy = y + ch0 / 2;
      if (r === 0 && c === 0) {
        svg += '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">×</text>';
      } else if (r === 0) {
        svg += renderToken(ch[c - 1], cx, cy);
      } else if (c === 0) {
        svg += renderToken(rh[r - 1], cx, cy);
      } else {
        svg += renderToken(cells[r - 1][c - 1], cx, cy);
      }
    }
  }
  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawMulTable2x2w527: drawMulTable2x2w527
};

REGISTER((function (H) {
  const T = [];

  function texF(n, d) {
    const g = H.gcd(n, d);
    n /= g; d /= g;
    if (d === 1) return String(n);
    const w = Math.floor(n / d), r = n % d;
    return w > 0 ? w + '\\frac{' + r + '}{' + d + '}' : '\\frac{' + r + '}{' + d + '}';
  }

  function tokF(n, d) {
    const g = H.gcd(n, d);
    n /= g; d /= g;
    if (d === 1) return String(n);
    const w = Math.floor(n / d), r = n % d;
    return w > 0 ? 'M(' + w + ',' + r + ',' + d + ')' : 'F(' + r + ',' + d + ')';
  }

  function makeProdGt1(R) {
    let w1, n1, d1, n2, d2;
    while (true) {
      d1 = R.int(3, 8);
      n1 = R.int(1, d1 - 1);
      if (H.gcd(n1, d1) !== 1) continue;
      w1 = R.int(1, 2);
      d2 = R.int(4, 9);
      n2 = R.int(2, d2 - 1);
      if (H.gcd(n2, d2) !== 1 || d1 === d2) continue;
      if ((w1 * d1 + n1) * n2 > d1 * d2) break;
    }
    const correct = '$' + w1 + '\\frac{' + n1 + '}{' + d1 + '} \\times \\frac{' + n2 + '}{' + d2 + '}$';

    const wrongs = [];
    while (wrongs.length < 2) {
      const a = R.int(1, 7), b = R.int(a + 1, 9);
      const c = R.int(1, 7), d = R.int(c + 1, 9);
      if (H.gcd(a, b) === 1 && H.gcd(c, d) === 1) {
        const s = '$\\frac{' + a + '}{' + b + '} \\times \\frac{' + c + '}{' + d + '}$';
        if (!wrongs.includes(s)) wrongs.push(s);
      }
    }
    let tries = 0;
    while (wrongs.length < 6 && tries++ < 200) {
      const dw = R.int(1, 2), dd1 = R.int(3, 9), dn1 = R.int(1, dd1 - 1);
      const dd2 = R.int(3, 11), dn2 = R.int(1, dd2 - 1);
      if (H.gcd(dn1, dd1) !== 1 || H.gcd(dn2, dd2) !== 1) continue;
      if ((dw * dd1 + dn1) * dn2 < dd1 * dd2) {
        const s = R.next() < 0.5
          ? '$' + dw + '\\frac{' + dn1 + '}{' + dd1 + '} \\times \\frac{' + dn2 + '}{' + dd2 + '}$'
          : '$\\frac{' + dn2 + '}{' + dd2 + '} \\times ' + dw + '\\frac{' + dn1 + '}{' + dd1 + '}$';
        if (!wrongs.includes(s)) wrongs.push(s);
      }
    }
    const ch = H.choices(R, correct, wrongs);
    return {
      question: '다음 중 곱이 $1$보다 큰 것을 고르세요.',
      choices: ch.choices,
      answer: ch.answer,
      solution: correct + '의 값을 계산하면 $' + texF((w1 * d1 + n1) * n2, d1 * d2) + '$이므로 $1$보다 크다.'
    };
  }

  function makeThreeFracMul(R) {
    let n1, d1, n2, d2, n3, d3;
    while (true) {
      d1 = R.int(2, 7); n1 = R.int(1, d1 - 1);
      d2 = R.int(2, 7); n2 = R.int(1, d2 - 1);
      d3 = R.int(3, 9); n3 = R.int(1, d3 - 1);
      if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1 || H.gcd(n3, d3) !== 1) continue;
      const num = n1 * n2 * n3, den = d1 * d2 * d3;
      if (H.gcd(num, den) >= 2) break;
    }
    const pNum = n1 * n2 * n3, pDen = d1 * d2 * d3;
    const g = H.gcd(pNum, pDen);
    const rn = pNum / g, rd = pDen / g;
    const correct = '$' + texF(rn, rd) + '$';
    const wrongs = [
      '$' + texF(rn + 1, rd) + '$',
      '$' + texF(rn, rd + 1) + '$',
      '$' + texF(rn, Math.max(2, rd - 1)) + '$',
      '$' + texF(rn + 1, rd + 2) + '$',
      '$' + texF(rn + 2, rd + 1) + '$'
    ];
    const ch = H.choices(R, correct, wrongs);
    return {
      question: '다음을 계산한 값을 고르세요.',
      figure: {
        tool: 'drawFracCalcE182H',
        input: {
          mode: 'box',
          style: 'rect',
          lines: ['F(' + n1 + ',' + d1 + ') × F(' + n2 + ',' + d2 + ') × F(' + n3 + ',' + d3 + ')']
        }
      },
      choices: ch.choices,
      answer: ch.answer,
      solution: '$\\frac{' + n1 + '}{' + d1 + '} \\times \\frac{' + n2 + '}{' + d2 + '} \\times \\frac{' + n3 + '}{' + d3 + '} = \\frac{' + rn + '}{' + rd + '}$이다.'
    };
  }

  // w52701: 묶음 1 (번호 1) - 3단계
  T.push({
    id: 'w52701',
    name: '곱이 1보다 큰 식 찾기 (3단계)',
    pages: [1],
    level: 3,
    gen(R) { return makeProdGt1(R); }
  });

  // w52702: 묶음 2 (번호 2) - 4단계
  T.push({
    id: 'w52702',
    name: '계산 결과가 자연수보다 큰 대분수의 곱셈',
    pages: [2],
    level: 4,
    gen(R) {
      const K = R.int(4, 8);
      let cw1, cn1, cd1, cw2, cn2, cd2;
      while (true) {
        cd1 = R.int(2, 8); cn1 = R.int(1, cd1 - 1);
        cd2 = R.int(2, 9); cn2 = R.int(1, cd2 - 1);
        if (H.gcd(cn1, cd1) !== 1 || H.gcd(cn2, cd2) !== 1) continue;
        cw1 = R.int(1, 3); cw2 = R.int(1, 3);
        const num = (cw1 * cd1 + cn1) * (cw2 * cd2 + cn2);
        const den = cd1 * cd2;
        if (num > K * den && num < (K + 3) * den) break;
      }
      const correct = '$' + cw1 + '\\frac{' + cn1 + '}{' + cd1 + '} \\times ' + cw2 + '\\frac{' + cn2 + '}{' + cd2 + '}$';

      const wrongs = [];
      let tries = 0;
      while (wrongs.length < 6 && tries++ < 300) {
        const d1 = R.int(2, 9), n1 = R.int(1, d1 - 1);
        const d2 = R.int(2, 10), n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) continue;
        const w1 = R.int(1, 3), w2 = R.int(1, 4);
        const num = (w1 * d1 + n1) * (w2 * d2 + n2);
        const den = d1 * d2;
        if (num < K * den && num > (K - 3) * den) {
          const s = '$' + w1 + '\\frac{' + n1 + '}{' + d1 + '} \\times ' + w2 + '\\frac{' + n2 + '}{' + d2 + '}$';
          if (!wrongs.includes(s)) wrongs.push(s);
        }
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 중 계산 결과가 $' + K + '$보다 큰 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: correct + '의 값을 계산하면 $' + texF((cw1 * cd1 + cn1) * (cw2 * cd2 + cn2), cd1 * cd2) + '$이므로 $' + K + '$보다 크다.'
      };
    }
  });

  // w52703: 묶음 3 (번호 3, 4) - 3단계
  T.push({
    id: 'w52703',
    name: '(진분수)×(자연수) 계산 과정 빈칸 채우기',
    pages: [3, 4],
    level: 3,
    gen(R) {
      let n, d, m;
      while (true) {
        d = R.int(4, 11);
        n = R.int(2, d - 1);
        m = R.int(2, 7);
        if (H.gcd(n, d) === 1 && H.gcd(m, d) === 1 && n * m > d) break;
      }
      const prod = n * m;
      const w = Math.floor(prod / d), r = prod % d;
      const correct = '$' + m + '$, $' + prod + '$, $' + w + '\\frac{' + r + '}{' + d + '}$';
      const wrongs = [
        '$' + m + '$, $' + prod + '$, $' + (w + 1) + '\\frac{' + r + '}{' + d + '}$',
        '$' + n + '$, $' + (n * n) + '$, $' + w + '\\frac{' + r + '}{' + d + '}$',
        '$' + m + '$, $' + (n + m) + '$, $' + w + '\\frac{' + r + '}{' + d + '}$',
        '$' + d + '$, $' + prod + '$, $' + w + '\\frac{' + r + '}{' + d + '}$',
        '$' + m + '$, $' + prod + '$, $' + w + '\\frac{' + (r === 1 ? 2 : r - 1) + '}{' + d + '}$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'steps',
            lines: ['F(' + n + ',' + d + ') × ' + m + ' = F(' + n + ' × [㉠],' + d + ') = F([㉡],' + d + ') = [㉢]']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n + '}{' + d + '} \\times ' + m + ' = \\frac{' + n + ' \\times ' + m + '}{' + d + '} = \\frac{' + prod + '}{' + d + '} = ' + w + '\\frac{' + r + '}{' + d + '}$이다.'
      };
    }
  });

  // w52704: 묶음 4, 5 (번호 5, 6, 7) - 3단계
  T.push({
    id: 'w52704',
    name: '(자연수)×(대분수) 계산하기',
    pages: [5, 6, 7],
    level: 3,
    gen(R) {
      let g, d1, m1, m, d, n, w;
      while (true) {
        g = R.int(2, 5);
        d1 = R.int(1, 5);
        m1 = R.int(2, 6);
        if (H.gcd(m1, d1) !== 1) continue;
        m = g * m1;
        d = g * d1;
        if (d < 2) continue;
        n = R.int(1, d - 1);
        if (H.gcd(n, d) !== 1) continue;
        w = R.int(1, 4);
        if (m <= 24 && d <= 20) break;
      }
      const num = m1 * (w * d + n), den = d1;
      const correct = '$' + texF(num, den) + '$';
      const wrongs = [
        '$' + texF(num + 1, den) + '$',
        '$' + texF(Math.max(1, num - 1), den) + '$',
        '$' + texF(num + den, den) + '$',
        '$' + texF(Math.max(1, num - den), den) + '$',
        '$' + texF(num + 2, den) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음을 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'box',
            lines: [m + ' × M(' + w + ',' + n + ',' + d + ')'],
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + m + ' \\times ' + w + '\\frac{' + n + '}{' + d + '} = ' + m + ' \\times \\frac{' + (w * d + n) + '}{' + d + '} = ' + texF(num, den) + '$이다.'
      };
    }
  });

  // w52705: 묶음 6 (번호 8) - 3단계
  T.push({
    id: 'w52705',
    name: '(대분수)×(대분수) 계산하기',
    pages: [8],
    level: 3,
    gen(R) {
      let d1, d2, w1, n1, w2, n2;
      while (true) {
        d1 = R.int(3, 8);
        d2 = R.int(3, 8);
        w1 = R.int(1, 4); n1 = R.int(1, d1 - 1);
        w2 = R.int(1, 4); n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) continue;
        const imp1 = w1 * d1 + n1;
        const imp2 = w2 * d2 + n2;
        if ((imp1 % d2 === 0 || imp2 % d1 === 0) && (imp1 * imp2) % (d1 * d2) !== 0) break;
      }
      const num = (w1 * d1 + n1) * (w2 * d2 + n2);
      const den = d1 * d2;
      const g = H.gcd(num, den);
      const rn = num / g, rd = den / g;
      const correct = '$' + texF(rn, rd) + '$';
      const wrongs = [
        '$' + texF(rn + 1, rd) + '$',
        '$' + texF(Math.max(1, rn - 1), rd) + '$',
        '$' + texF(rn + rd, rd) + '$',
        '$' + (w1 * w2) + '\\frac{' + (n1 * n2) + '}{' + (d1 * d2) + '}$',
        '$' + texF(rn + 2, rd) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음을 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracCalcE182H',
          input: {
            mode: 'box',
            style: 'rect',
            lines: ['M(' + w1 + ',' + n1 + ',' + d1 + ') × M(' + w2 + ',' + n2 + ',' + d2 + ')']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w1 + '\\frac{' + n1 + '}{' + d1 + '} \\times ' + w2 + '\\frac{' + n2 + '}{' + d2 + '} = \\frac{' + (w1 * d1 + n1) + '}{' + d1 + '} \\times \\frac{' + (w2 * d2 + n2) + '}{' + d2 + '} = ' + texF(rn, rd) + '$이다.'
      };
    }
  });

  // w52706: 묶음 7 (번호 9, 10) - 3단계
  T.push({
    id: 'w52706',
    name: '계산 결과가 자연수인 (자연수)×(진분수) 찾기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      let d, n, k, m;
      while (true) {
        d = R.int(3, 11);
        n = R.int(2, d - 1);
        if (H.gcd(n, d) !== 1) continue;
        k = R.int(2, 4);
        m = d * k;
        if (m <= 28) break;
      }
      const correct = '$' + m + ' \\times \\frac{' + n + '}{' + d + '}$';
      const wrongs = [];
      let tries = 0;
      while (wrongs.length < 6 && tries++ < 200) {
        const wd = R.int(4, 12);
        const wn = R.int(1, wd - 1);
        if (H.gcd(wn, wd) !== 1) continue;
        const wm = R.int(4, 25);
        if (wm % wd !== 0 && H.gcd(wm, wd) > 1) {
          const s = '$' + wm + ' \\times \\frac{' + wn + '}{' + wd + '}$';
          if (!wrongs.includes(s)) wrongs.push(s);
        }
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산 결과가 자연수인 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: correct + '에서 $' + m + '$은 분모 $' + d + '$의 배수이므로 계산 결과는 자연수 $' + (k * n) + '$이다.'
      };
    }
  });

  // w52707: 묶음 8 (번호 11, 12) - 4단계
  T.push({
    id: 'w52707',
    name: '곱하는 수에 따른 곱의 크기 판별하기',
    pages: [11, 12],
    level: 4,
    gen(R) {
      const M = R.int(4, 12);
      const askLarger = R.next() < 0.5;
      let d1 = R.int(5, 14), n1 = R.int(2, d1 - 1);
      while (H.gcd(n1, d1) !== 1) n1 = R.int(2, d1 - 1);

      let d2 = R.int(4, 11), n2 = R.int(d2 + 1, d2 + 5);
      while (H.gcd(n2, d2) !== 1) n2 = R.int(d2 + 1, d2 + 5);

      let d3 = R.int(4, 12), n3 = R.int(1, d3 - 1);
      while (H.gcd(n3, d3) !== 1) n3 = R.int(1, d3 - 1);

      const items = R.shuffle([
        { type: 'small', tok: M + ' × F(' + n1 + ',' + d1 + ')' },
        { type: 'equal', tok: M + ' × 1' },
        { type: 'large1', tok: M + ' × F(' + n2 + ',' + d2 + ')' },
        { type: 'large2', tok: M + ' × M(1,' + n3 + ',' + d3 + ')' }
      ]);
      const labels = ['가', '나', '다', '라'];
      const lines = items.map((it, idx) => labels[idx] + '. ' + it.tok);

      const smallLabel = labels[items.findIndex(it => it.type === 'small')];
      const eqLabel = labels[items.findIndex(it => it.type === 'equal')];
      const largeLabels = items
        .map((it, idx) => (it.type.startsWith('large') ? labels[idx] : null))
        .filter(Boolean);

      let question, correct, wrongs, sol;
      if (askLarger) {
        question = '계산 결과가 $' + M + '$보다 큰 식을 모두 고른 것은 어느 것인지 고르세요.';
        correct = largeLabels.join(', ');
        wrongs = [
          smallLabel,
          smallLabel + ', ' + eqLabel,
          largeLabels[0] + ', ' + smallLabel,
          largeLabels[1] + ', ' + eqLabel,
          eqLabel + ', ' + largeLabels[0]
        ];
        sol = '$' + M + '$에 $1$보다 큰 수를 곱하면 계산 결과가 $' + M + '$보다 크므로 ' + correct + '이다.';
      } else {
        question = '계산 결과가 $' + M + '$보다 작은 식의 기호를 고르세요.';
        correct = smallLabel;
        wrongs = [
          eqLabel,
          largeLabels[0],
          largeLabels[1],
          largeLabels.join(', '),
          smallLabel + ', ' + eqLabel
        ];
        sol = '$' + M + '$에 $1$보다 작은 진분수를 곱하면 계산 결과가 $' + M + '$보다 작으므로 ' + correct + '이다.';
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: question,
        figure: {
          tool: 'drawFracBoxE181H',
          input: {
            lines: lines,
            cols: 2,
            boxed: true,
            align: 'left'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // w52708: 묶음 9 (번호 13, 14) - 4단계
  T.push({
    id: 'w52708',
    name: '분수의 곱셈 크기 비교하기',
    pages: [13, 14],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1);
      let leftTex, rightTex, leftTok, rightTok, lv, rv;
      if (mode === 0) {
        let d2 = R.int(3, 8), n2 = R.int(1, d2 - 1);
        while (H.gcd(n2, d2) !== 1) n2 = R.int(1, d2 - 1);
        const w2 = R.int(2, 4), m2 = R.int(3, 7);
        rv = (w2 * d2 + n2) * m2 / d2;

        const d1 = R.pick([2, 4, 5]);
        const n1 = R.int(1, d1 - 1);
        const w1 = Math.max(2, Math.round(rv) + R.pick([-3, -2, -1, 1, 2, 3]));
        lv = w1 + n1 / d1;

        leftTex = w1 + '\\frac{' + n1 + '}{' + d1 + '}';
        rightTex = w2 + '\\frac{' + n2 + '}{' + d2 + '} \\times ' + m2;
        leftTok = 'M(' + w1 + ',' + n1 + ',' + d1 + ')';
        rightTok = 'M(' + w2 + ',' + n2 + ',' + d2 + ') × ' + m2;
      } else {
        let d1 = R.int(3, 8), n1 = R.int(1, d1 - 1);
        while (H.gcd(n1, d1) !== 1) n1 = R.int(1, d1 - 1);
        const w1 = R.int(1, 3), m1 = R.int(3, 5);

        let d2 = R.int(3, 9), n2 = R.int(1, d2 - 1);
        while (H.gcd(n2, d2) !== 1 || d1 === d2) { d2 = R.int(3, 9); n2 = R.int(1, d2 - 1); }
        const w2 = R.int(3, 5), m2 = R.int(2, 3);

        lv = (w1 * d1 + n1) * m1 / d1;
        rv = (w2 * d2 + n2) * m2 / d2;

        leftTex = w1 + '\\frac{' + n1 + '}{' + d1 + '} \\times ' + m1;
        rightTex = w2 + '\\frac{' + n2 + '}{' + d2 + '} \\times ' + m2;
        leftTok = 'M(' + w1 + ',' + n1 + ',' + d1 + ') × ' + m1;
        rightTok = 'M(' + w2 + ',' + n2 + ',' + d2 + ') × ' + m2;
      }

      const sign = Math.abs(lv - rv) < 1e-9 ? '=' : (lv > rv ? '>' : '<');
      const correct = '$' + leftTex + ' ' + sign + ' ' + rightTex + '$';
      const otherSigns = ['>', '=', '<'].filter(s => s !== sign);
      const wrongs = [
        '$' + leftTex + ' ' + otherSigns[0] + ' ' + rightTex + '$',
        '$' + leftTex + ' ' + otherSigns[1] + ' ' + rightTex + '$',
        '$' + rightTex + ' ' + sign + ' ' + leftTex + '$',
        '$' + rightTex + ' = ' + leftTex + '$'
      ];
      for (const s of ['>', '<']) {
        const cand = '$' + leftTex + ' ' + s + ' ' + leftTex + '$';
        if (!wrongs.includes(cand)) wrongs.push(cand);
      }

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 값의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE181H',
          input: {
            lines: [leftTok + ' (○) ' + rightTok],
            boxed: true,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '두 식의 값을 계산하여 비교하면 ' + correct + '이다.'
      };
    }
  });

  // w52709: 묶음 10 (번호 15, 16) - 4단계
  T.push({
    id: 'w52709',
    name: '(자연수)×(대분수) 문장제',
    pages: [15, 16],
    level: 4,
    gen(R) {
      const ctx = R.pick([
        { p1: '현우', p2: '아버지', item: '몸무게', unit: 'kg', kRange: [3, 6] },
        { p1: '동생', p2: '형', item: '구슬', unit: '개', kRange: [2, 5] },
        { p1: '민지', p2: '어머니', item: '몸무게', unit: 'kg', kRange: [3, 5] },
        { p1: '수호', p2: '누나', item: '색종이', unit: '장', kRange: [2, 6] },
        { p1: '지아', p2: '오빠', item: '연필', unit: '자루', kRange: [2, 5] }
      ]);
      let d = R.int(4, 9), n = R.int(1, d - 1);
      while (H.gcd(n, d) !== 1) n = R.int(1, d - 1);
      const w = R.int(1, 2);
      const k = R.int(ctx.kRange[0], ctx.kRange[1]);
      const base = d * k;
      const ans = k * (w * d + n);

      let q;
      if (ctx.item === '몸무게') {
        q = ctx.p1 + '의 몸무게는 $' + base + '\\text{ kg}$입니다. ' + ctx.p2 + '의 몸무게는 ' + ctx.p1 + '의 몸무게의 $' + w + '\\frac{' + n + '}{' + d + '}$배라고 합니다. ' + ctx.p2 + '의 몸무게는 몇 $\\text{kg}$인지 구하세요.';
      } else {
        q = ctx.p1 + H.josa(ctx.p1, '은는') + ' ' + ctx.item + H.josa(ctx.item, '을를') + ' $' + base + '$' + ctx.unit + ' 가지고 있고, ' + ctx.p2 + H.josa(ctx.p2, '은는') + ' ' + ctx.p1 + '의 $' + w + '\\frac{' + n + '}{' + d + '}$배를 가지고 있습니다. ' + ctx.p2 + H.josa(ctx.p2, '이가') + ' 가지고 있는 ' + ctx.item + H.josa(ctx.item, '은는') + ' 몇 ' + ctx.unit + '인지 구하세요.';
      }
      return {
        question: q,
        answer: ans,
        solution: '$' + base + ' \\times ' + w + '\\frac{' + n + '}{' + d + '} = ' + base + ' \\times \\frac{' + (w * d + n) + '}{' + d + '} = ' + ans + '$(' + ctx.unit + ')이다.'
      };
    }
  });

  // w52710: 묶음 11 (번호 17, 18) - 4단계
  T.push({
    id: 'w52710',
    name: '가장 큰 수와 가장 작은 수의 곱 구하기',
    pages: [17, 18],
    level: 4,
    gen(R) {
      const pool = [];
      while (pool.length < 4) {
        const d = R.int(3, 10), n = R.int(1, d - 1);
        if (H.gcd(n, d) !== 1) continue;
        const w = R.int(2, 6);
        const val = w + n / d;
        if (pool.some(p => Math.abs(p.val - val) < 0.05)) continue;
        const asImp = R.next() < 0.3;
        pool.push({
          w, n, d,
          num: w * d + n,
          den: d,
          val,
          tok: asImp ? 'F(' + (w * d + n) + ',' + d + ')' : 'M(' + w + ',' + n + ',' + d + ')',
          tex: asImp ? '\\frac{' + (w * d + n) + '}{' + d + '}' : w + '\\frac{' + n + '}{' + d + '}'
        });
      }
      const sorted = pool.slice().sort((a, b) => a.val - b.val);
      const minP = sorted[0], maxP = sorted[3];
      const pNum = minP.num * maxP.num, pDen = minP.den * maxP.den;
      const g = H.gcd(pNum, pDen);
      const rn = pNum / g, rd = pDen / g;

      const correct = '$' + texF(rn, rd) + '$';
      const wrongs = [
        '$' + texF(sorted[1].num * maxP.num, sorted[1].den * maxP.den) + '$',
        '$' + texF(minP.num * sorted[2].num, minP.den * sorted[2].den) + '$',
        '$' + texF(rn + 1, rd) + '$',
        '$' + texF(Math.max(1, rn - 1), rd) + '$',
        '$' + texF(rn + rd, rd) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '가장 큰 수와 가장 작은 수의 곱을 고르세요.',
        figure: {
          tool: 'drawFracCalcE182H',
          input: {
            mode: 'box',
            style: R.pick(['tag', 'rect', 'rounded']),
            lines: [pool.map(p => p.tok).join('   ')]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '가장 큰 수는 $' + maxP.tex + '$이고 가장 작은 수는 $' + minP.tex + '$이므로 두 수의 곱은 $' + maxP.tex + ' \\times ' + minP.tex + ' = ' + texF(rn, rd) + '$이다.'
      };
    }
  });

  // w52711: 묶음 12 (번호 19, 20) - 3단계
  T.push({
    id: 'w52711',
    name: '직사각형의 넓이 구하기',
    pages: [19, 20],
    level: 3,
    gen(R) {
      let d, n, w, h;
      while (true) {
        d = R.int(3, 10);
        n = R.int(1, d - 1);
        if (H.gcd(n, d) !== 1) continue;
        w = R.int(2, 8);
        h = R.int(2, 7);
        if (((w * d + n) * h) % d !== 0) break;
      }
      const num = (w * d + n) * h, den = d;
      const g = H.gcd(num, den);
      const rn = num / g, rd = den / g;
      const correct = '$' + texF(rn, rd) + '\\text{ cm}^2$';
      const wrongs = [
        '$' + texF(rn + 1, rd) + '\\text{ cm}^2$',
        '$' + texF(Math.max(1, rn - 1), rd) + '\\text{ cm}^2$',
        '$' + texF(rn + rd, rd) + '\\text{ cm}^2$',
        '$' + (w * h) + '\\frac{' + n + '}{' + d + '}\\text{ cm}^2$',
        '$' + texF(rn + 2, rd) + '\\text{ cm}^2$'
      ];
      const ch = H.choices(R, correct, wrongs);
      const orient = w >= h ? 'h' : 'v';
      return {
        question: '직사각형의 넓이는 몇 $\\text{cm}^2$인지 고르세요.',
        figure: {
          tool: 'drawFracGeoE180H',
          input: {
            mode: 'rect',
            orient: orient,
            color: R.pick(['파랑', '초록', '노랑', '분홍', '보라']),
            hPos: 'bottom',
            dimH: 'M(' + w + ',' + n + ',' + d + ') cm',
            dimV: h + ' cm'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '(직사각형의 넓이) $= ' + w + '\\frac{' + n + '}{' + d + '} \\times ' + h + ' = ' + texF(rn, rd) + '(\\text{cm}^2)$이다.'
      };
    }
  });

  // w52712: 묶음 13 (번호 21, 22) - 3단계
  T.push({
    id: 'w52712',
    name: '세 진분수의 곱셈 바르게 계산한 것 찾기',
    pages: [21, 22],
    level: 3,
    gen(R) {
      function makeTriple(isCorrect) {
        while (true) {
          const d1 = R.int(3, 9), n1 = R.int(1, d1 - 1);
          const d2 = R.int(3, 9), n2 = R.int(1, d2 - 1);
          const d3 = R.int(3, 9), n3 = R.int(1, d3 - 1);
          if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1 || H.gcd(n3, d3) !== 1) continue;
          const num = n1 * n2 * n3, den = d1 * d2 * d3;
          const g = H.gcd(num, den);
          if (g < 3) continue;
          let rn = num / g, rd = den / g;
          if (!isCorrect) {
            const trueRd = rd;
            for (let t = 0; t < 50; t++) {
              rd = Math.max(2, trueRd + R.pick([-2, -1, 1, 2, 3, 4]));
              if (rd !== trueRd && H.gcd(rn, rd) === 1) break;
            }
            if (rd === trueRd) rd = trueRd + 1;
          }
          return '$' + '\\frac{' + n1 + '}{' + d1 + '} \\times \\frac{' + n2 + '}{' + d2 + '} \\times \\frac{' + n3 + '}{' + d3 + '} = \\frac{' + rn + '}{' + rd + '}$';
        }
      }
      const correct = makeTriple(true);
      const wrongs = [];
      while (wrongs.length < 5) {
        const w = makeTriple(false);
        if (w !== correct && !wrongs.includes(w)) wrongs.push(w);
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 중 바르게 계산한 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '분모와 분자를 약분하여 바르게 계산한 것은 ' + correct + '이다.'
      };
    }
  });

  // w52713: 묶음 14 (번호 23, 24) - 3단계
  T.push({
    id: 'w52713',
    name: '<보기>와 같이 약분하여 진분수의 곱셈 계산하기',
    pages: [23, 24],
    level: 3,
    gen(R) {
      let n1, d1, n2, d2;
      while (true) {
        const g1 = R.int(2, 5), g2 = R.int(2, 5);
        const a = R.int(1, 3), b = R.int(2, 5);
        const c = R.int(1, 3), d = R.int(2, 5);
        if (H.gcd(a, d) !== 1 || H.gcd(c, b) !== 1) continue;
        n1 = a * g1; d1 = b * g2;
        n2 = c * g2; d2 = d * g1;
        if (n1 < d1 && n2 < d2 && H.gcd(n1, d1) === 1 && H.gcd(n2, d2) === 1) break;
      }
      const pNum = n1 * n2, pDen = d1 * d2;
      const g = H.gcd(pNum, pDen);
      const rn = pNum / g, rd = pDen / g;
      const correct = '$' + texF(rn, rd) + '$';
      const wrongs = [
        '$' + texF(rn + 1, rd) + '$',
        '$' + texF(rn, rd + 1) + '$',
        '$' + texF(rn, Math.max(2, rd - 1)) + '$',
        '$' + texF(rn + 2, rd + 1) + '$',
        '$' + texF(rn + 1, rd + 2) + '$'
      ];
      for (const [xx, yy] of [[rn + 3, rd], [rn, rd + 2], [rn + 1, rd + 1], [rn * 2 + 1, rd], [rn, rd * 2 + 1], [rn + 2, rd + 3]]) wrongs.push('$' + texF(xx, yy) + '$');
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '<보기>와 같이 계산할 때, 주어진 식의 계산 결과를 고르세요.',
        figure: {
          tool: 'drawFracCalcE182H',
          input: {
            mode: 'exampleAndProb',
            example: ['F(5,6) × F(9,10) = BIGF(S(5,1,t)_×_S(9,3,t)|S(6,2,b)_×_S(10,2,b)) = F(3,4)'],
            prob: 'F(' + n1 + ',' + d1 + ') × F(' + n2 + ',' + d2 + ')'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n1 + '}{' + d1 + '} \\times \\frac{' + n2 + '}{' + d2 + '} = \\frac{' + rn + '}{' + rd + '}$이다.'
      };
    }
  });

  // w52714: 묶음 15 (번호 25) - 2단계
  T.push({
    id: 'w52714',
    name: '(진분수)×(진분수) - 한 쌍 약분 (2단계)',
    pages: [25],
    level: 2,
    gen(R) {
      let n1, d1, n2, d2;
      while (true) {
        const g = R.int(2, 7);
        const a = 1, d = R.int(2, 4);
        n1 = a * g; d2 = d * g;
        d1 = R.int(n1 + 1, 12);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) === 1 && H.gcd(n2, d2) === 1 && H.gcd(n2, d1) === 1) break;
      }
      const pNum = n1 * n2, pDen = d1 * d2;
      const g = H.gcd(pNum, pDen);
      const rn = pNum / g, rd = pDen / g;
      const correct = '$' + texF(rn, rd) + '$';
      const wrongs = [
        '$' + texF(rn + 1, rd) + '$',
        '$' + texF(Math.max(1, rn - 1), rd) + '$',
        '$' + texF(rn, rd + 2) + '$',
        '$' + texF(rn, Math.max(2, rd - 2)) + '$',
        '$' + texF(rn + 2, rd + 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음을 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracCalcE182H',
          input: {
            mode: 'box',
            style: 'rect',
            lines: ['F(' + n1 + ',' + d1 + ') × F(' + n2 + ',' + d2 + ')']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n1 + '}{' + d1 + '} \\times \\frac{' + n2 + '}{' + d2 + '} = \\frac{' + rn + '}{' + rd + '}$이다.'
      };
    }
  });

  // w52715: 묶음 16 (번호 26) - 3단계
  T.push({
    id: 'w52715',
    name: '(진분수)×(진분수) - 두 쌍 약분 (3단계)',
    pages: [26],
    level: 3,
    gen(R) {
      let n1, d1, n2, d2;
      while (true) {
        const g1 = R.int(2, 6), g2 = R.int(2, 6);
        const a = R.int(2, 6), d = R.int(2, 6);
        const c = R.int(1, 2), b = R.int(2, 7);
        if (H.gcd(a, d) !== 1 || H.gcd(c, b) !== 1) continue;
        n1 = a * g1; d1 = b * g2;
        n2 = c * g2; d2 = d * g1;
        if (n1 < d1 && n2 < d2 && H.gcd(n1, d1) === 1 && H.gcd(n2, d2) === 1) break;
      }
      const pNum = n1 * n2, pDen = d1 * d2;
      const g = H.gcd(pNum, pDen);
      const rn = pNum / g, rd = pDen / g;
      const correct = '$' + texF(rn, rd) + '$';
      const wrongs = [
        '$' + texF(rn + 1, rd) + '$',
        '$' + texF(Math.max(1, rn - 1), rd) + '$',
        '$' + texF(rn, rd + 1) + '$',
        '$' + texF(rn, Math.max(2, rd - 1)) + '$',
        '$' + texF(rn + 2, rd + 1) + '$'
      ];
      for (const [xx, yy] of [[rn + 3, rd], [rn, rd + 2], [rn + 1, rd + 1], [rn * 2 + 1, rd], [rn, rd * 2 + 1], [rn + 2, rd + 3]]) wrongs.push('$' + texF(xx, yy) + '$');
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음을 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracCalcE182H',
          input: {
            mode: 'box',
            style: 'rect',
            lines: ['F(' + n1 + ',' + d1 + ') × F(' + n2 + ',' + d2 + ')']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n1 + '}{' + d1 + '} \\times \\frac{' + n2 + '}{' + d2 + '} = \\frac{' + rn + '}{' + rd + '}$이다.'
      };
    }
  });

  // w52716: 묶음 17 (번호 27, 28) - 2단계
  T.push({
    id: 'w52716',
    name: '세 진분수의 곱셈 (2단계)',
    pages: [27, 28],
    level: 2,
    gen(R) { return makeThreeFracMul(R); }
  });

  // w52717: 묶음 18 - 번호 29 (화살표 연산 상자) - 3단계
  T.push({
    id: 'w52717',
    name: '진분수의 곱셈 화살표 연산 상자',
    pages: [29],
    level: 3,
    gen(R) {
      let n1, d1, n2, d2;
      while (true) {
        d1 = R.int(3, 9); n1 = R.int(1, d1 - 1);
        d2 = R.int(3, 9); n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) === 1 && H.gcd(n2, d2) === 1 && H.gcd(n1 * n2, d1 * d2) >= 2) break;
      }
      const pNum = n1 * n2, pDen = d1 * d2;
      const g = H.gcd(pNum, pDen);
      const rn = pNum / g, rd = pDen / g;
      const correct = '$' + texF(rn, rd) + '$';
      const wrongs = [
        '$' + texF(rn + 1, rd) + '$',
        '$' + texF(rn, rd + 1) + '$',
        '$' + texF(rn, Math.max(2, rd - 1)) + '$',
        '$' + texF(rn + 1, rd + 2) + '$',
        '$' + texF(rn + 2, rd + 1) + '$'
      ];
      for (const [xx, yy] of [[rn + 3, rd], [rn, rd + 2], [rn + 1, rd + 1], [rn * 2 + 1, rd], [rn, rd * 2 + 1], [rn + 2, rd + 3]]) wrongs.push('$' + texF(xx, yy) + '$');
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠에 알맞은 분수를 고르세요.',
        figure: {
          tool: 'drawFracMulModelE180H',
          input: {
            mode: 'flow',
            style: 'machineV',
            left: 'F(' + n1 + ',' + d1 + ')',
            op: '× F(' + n2 + ',' + d2 + ')',
            right: '[㉠]',
            colorL: R.pick(['파랑', '초록', '노랑', '분홍'])
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n1 + '}{' + d1 + '} \\times \\frac{' + n2 + '}{' + d2 + '} = \\frac{' + rn + '}{' + rd + '}$이다.'
      };
    }
  });

  // w52718: 묶음 18 - 번호 30 (2×2 곱셈표) - 3단계
  T.push({
    id: 'w52718',
    name: '진분수의 2×2 곱셈표 빈칸 채우기',
    pages: [30],
    level: 3,
    gen(R) {
      function pickFrac(minD, maxD) {
        while (true) {
          const d = R.int(minD, maxD), n = R.int(1, d - 1);
          if (H.gcd(n, d) === 1) return [n, d];
        }
      }
      let cn1, cd1, cn2, cd2, rn1, rd1, rn2, rd2, v11, v12, v21, v22;
      for (let tries = 0; tries < 200; tries++) {
        [cn1, cd1] = pickFrac(4, 9);
        [cn2, cd2] = pickFrac(5, 12);
        [rn1, rd1] = pickFrac(4, 9);
        [rn2, rd2] = pickFrac(5, 12);
        v11 = texF(rn1 * cn1, rd1 * cd1);
        v12 = texF(rn1 * cn2, rd1 * cd2);
        v21 = texF(rn2 * cn1, rd2 * cd1);
        v22 = texF(rn2 * cn2, rd2 * cd2);
        if (new Set([v11, v12, v21, v22]).size === 4 && new Set([cd1 + '/' + cn1, cd2 + '/' + cn2, rd1 + '/' + rn1, rd2 + '/' + rn2]).size === 4) break;
      }

      const askDiagonal = R.next() < 0.5;
      let question, cells, correct, wrongs, sol;
      if (askDiagonal) {
        question = '곱셈표의 빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
        cells = [
          ['[㉠]', tokF(rn1 * cn2, rd1 * cd2)],
          [tokF(rn2 * cn1, rd2 * cd1), '[㉡]']
        ];
        correct = '$' + v11 + '$, $' + v22 + '$';
        wrongs = [
          '$' + v22 + '$, $' + v11 + '$',
          '$' + v12 + '$, $' + v22 + '$',
          '$' + v11 + '$, $' + v21 + '$',
          '$' + texF(rn1 * cn1 + 1, rd1 * cd1) + '$, $' + v22 + '$',
          '$' + v11 + '$, $' + texF(rn2 * cn2 + 1, rd2 * cd2) + '$'
        ];
        sol = '㉠ $= \\frac{' + rn1 + '}{' + rd1 + '} \\times \\frac{' + cn1 + '}{' + cd1 + '} = ' + v11 + '$, ㉡ $= \\frac{' + rn2 + '}{' + rd2 + '} \\times \\frac{' + cn2 + '}{' + cd2 + '} = ' + v22 + '$이다.';
      } else {
        question = '곱셈표의 빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
        cells = [
          [tokF(rn1 * cn1, rd1 * cd1), '[㉠]'],
          ['[㉡]', tokF(rn2 * cn2, rd2 * cd2)]
        ];
        correct = '$' + v12 + '$, $' + v21 + '$';
        wrongs = [
          '$' + v21 + '$, $' + v12 + '$',
          '$' + v11 + '$, $' + v21 + '$',
          '$' + v12 + '$, $' + v22 + '$',
          '$' + texF(rn1 * cn2 + 1, rd1 * cd2) + '$, $' + v21 + '$',
          '$' + v12 + '$, $' + texF(rn2 * cn1 + 1, rd2 * cd1) + '$'
        ];
        sol = '㉠ $= \\frac{' + rn1 + '}{' + rd1 + '} \\times \\frac{' + cn2 + '}{' + cd2 + '} = ' + v12 + '$, ㉡ $= \\frac{' + rn2 + '}{' + rd2 + '} \\times \\frac{' + cn1 + '}{' + cd1 + '} = ' + v21 + '$이다.';
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: question,
        figure: {
          tool: 'drawMulTable2x2w527',
          input: {
            colHeaders: ['F(' + cn1 + ',' + cd1 + ')', 'F(' + cn2 + ',' + cd2 + ')'],
            rowHeaders: ['F(' + rn1 + ',' + rd1 + ')', 'F(' + rn2 + ',' + rd2 + ')'],
            cells: cells
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // w52719: 묶음 19 (번호 31, 32) - 3단계
  T.push({
    id: 'w52719',
    name: '계산 결과가 다른 진분수의 곱셈 찾기',
    pages: [31, 32],
    level: 3,
    gen(R) {
      const target = R.pick([
        { tn: 2, td: 15 },
        { tn: 3, td: 20 },
        { tn: 1, td: 12 },
        { tn: 2, td: 21 },
        { tn: 3, td: 16 },
        { tn: 1, td: 10 },
        { tn: 3, td: 14 }
      ]);
      const tn = target.tn, td = target.td;

      const samePool = [];
      for (let k = 2; k <= 6; k++) {
        const P = tn * k, Q = td * k;
        for (let n1 = 1; n1 <= P; n1++) {
          if (P % n1 !== 0) continue;
          const n2 = P / n1;
          for (let d1 = n1 + 1; d1 < Q; d1++) {
            if (Q % d1 !== 0) continue;
            const d2 = Q / d1;
            if (n2 >= d2) continue;
            if (H.gcd(n1, d1) === 1 && H.gcd(n2, d2) === 1) {
              const s = '$\\frac{' + n1 + '}{' + d1 + '} \\times \\frac{' + n2 + '}{' + d2 + '}$';
              if (!samePool.includes(s)) samePool.push(s);
            }
          }
        }
      }
      const wrongs = R.sample(samePool, 4);

      let correct, cn, cd;
      while (true) {
        const d1 = R.int(3, 10), n1 = R.int(1, d1 - 1);
        const d2 = R.int(3, 10), n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) continue;
        if (n1 * n2 * td !== d1 * d2 * tn && H.gcd(n1 * n2, d1 * d2) > 1) {
          correct = '$\\frac{' + n1 + '}{' + d1 + '} \\times \\frac{' + n2 + '}{' + d2 + '}$';
          cn = n1 * n2; cd = d1 * d2;
          break;
        }
      }

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 중 계산 결과가 다른 하나를 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '나머지 네 식의 계산 결과는 모두 $\\frac{' + tn + '}{' + td + '}$이고, ' + correct + '의 계산 결과만 $' + texF(cn, cd) + '$이다.'
      };
    }
  });

  // w52720: 묶음 20 (번호 33) - 4단계
  T.push({
    id: 'w52720',
    name: '(진분수)×(진분수) 문장제',
    pages: [33],
    level: 4,
    gen(R) {
      const name = R.pick(['수현', '지민', '도윤', '서연', '하준', '예은']);
      const item = R.pick([
        { thing: '음료수', unit: 'L', verb: '마셨습니다', ask: '마신 음료수는' },
        { thing: '우유', unit: 'L', verb: '마셨습니다', ask: '마신 우유는' },
        { thing: '밀가루', unit: 'kg', verb: '사용했습니다', ask: '사용한 밀가루는' },
        { thing: '리본', unit: 'm', verb: '사용했습니다', ask: '사용한 리본은' },
        { thing: '페인트', unit: 'L', verb: '사용했습니다', ask: '사용한 페인트는' }
      ]);
      let d1, n1, d2, n2;
      while (true) {
        d1 = R.int(4, 11); n1 = R.int(2, d1 - 1);
        d2 = R.int(3, 9); n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) === 1 && H.gcd(n2, d2) === 1 && d1 !== d2) break;
      }
      const pNum = n1 * n2, pDen = d1 * d2;
      const g = H.gcd(pNum, pDen);
      const rn = pNum / g, rd = pDen / g;
      const correct = '$' + texF(rn, rd) + '\\text{ ' + item.unit + '}$';
      const wrongs = [
        '$' + texF(rn + 1, rd) + '\\text{ ' + item.unit + '}$',
        '$' + texF(Math.max(1, rn - 1), rd) + '\\text{ ' + item.unit + '}$',
        '$' + texF(rn, rd + 1) + '\\text{ ' + item.unit + '}$',
        '$' + texF(rn, Math.max(2, rd - 1)) + '\\text{ ' + item.unit + '}$',
        '$' + texF(rn + 2, rd + 1) + '\\text{ ' + item.unit + '}$'
      ];
      for (const [xx, yy] of [[rn + 3, rd], [rn, rd + 2], [rn + 1, rd + 1], [rn * 2 + 1, rd], [rn, rd * 2 + 1], [rn + 2, rd + 3]]) wrongs.push('$' + texF(xx, yy) + '\\text{ ' + item.unit + '}$');
      const ch = H.choices(R, correct, wrongs);
      return {
        question: name + '이는 ' + item.thing + ' $\\frac{' + n1 + '}{' + d1 + '}\\text{ ' + item.unit + '}$ 중 $\\frac{' + n2 + '}{' + d2 + '}$' + H.josa('\\frac{' + n2 + '}{' + d2 + '}', '을를') + ' ' + item.verb + '. ' + name + '이가 ' + item.ask + ' 몇 $\\text{' + item.unit + '}$인지 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n1 + '}{' + d1 + '} \\times \\frac{' + n2 + '}{' + d2 + '} = \\frac{' + rn + '}{' + rd + '}(\\text{' + item.unit + '})$이다.'
      };
    }
  });

  // w52721: 묶음 21 (번호 34, 35) - 4단계
  T.push({
    id: 'w52721',
    name: '원형 곱셈판 빈칸 채우기',
    pages: [34, 35],
    level: 4,
    gen(R) {
      let cd, cn;
      while (true) {
        cd = R.int(5, 10); cn = R.int(2, cd - 1);
        if (H.gcd(cn, cd) === 1) break;
      }
      const ops = [];
      while (ops.length < 4) {
        const d = R.int(3, 9), n = R.int(1, d - 1);
        if (H.gcd(n, d) !== 1) continue;
        if (ops.some(o => o.n === n && o.d === d)) continue;
        ops.push({ n, d, resTex: texF(cn * n, cd * d), resTok: tokF(cn * n, cd * d) });
      }
      const correct = '$' + ops[1].resTex + '$, $' + ops[2].resTex + '$, $' + ops[3].resTex + '$';
      const wrongs = [
        '$' + ops[2].resTex + '$, $' + ops[1].resTex + '$, $' + ops[3].resTex + '$',
        '$' + ops[1].resTex + '$, $' + ops[3].resTex + '$, $' + ops[2].resTex + '$',
        '$' + ops[0].resTex + '$, $' + ops[2].resTex + '$, $' + ops[3].resTex + '$',
        '$' + texF(cn * ops[1].n + 1, cd * ops[1].d) + '$, $' + ops[2].resTex + '$, $' + ops[3].resTex + '$',
        '$' + ops[1].resTex + '$, $' + texF(cn * ops[2].n + 1, cd * ops[2].d) + '$, $' + ops[3].resTex + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈 곳 ㉠, ㉡, ㉢에 알맞은 분수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracDiagramE182H',
          input: {
            mode: 'wheel',
            center: 'F(' + cn + ',' + cd + ')',
            sectors: [
              { op: '× F(' + ops[0].n + ',' + ops[0].d + ')', out: ops[0].resTok },
              { op: '× F(' + ops[1].n + ',' + ops[1].d + ')', out: '㉠' },
              { op: '× F(' + ops[2].n + ',' + ops[2].d + ')', out: '㉡' },
              { op: '× F(' + ops[3].n + ',' + ops[3].d + ')', out: '㉢' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠ $= \\frac{' + cn + '}{' + cd + '} \\times \\frac{' + ops[1].n + '}{' + ops[1].d + '} = ' + ops[1].resTex + '$, ㉡ $= \\frac{' + cn + '}{' + cd + '} \\times \\frac{' + ops[2].n + '}{' + ops[2].d + '} = ' + ops[2].resTex + '$, ㉢ $= \\frac{' + cn + '}{' + cd + '} \\times \\frac{' + ops[3].n + '}{' + ops[3].d + '} = ' + ops[3].resTex + '$이다.'
      };
    }
  });

  // w52722: 묶음 22 (번호 36, 37) - 4단계
  T.push({
    id: 'w52722',
    name: '모눈 그림을 보고 대분수의 곱셈하기',
    pages: [36, 37],
    level: 4,
    gen(R) {
      let divX, divY, wX, rX, wY, rY, shadeX, shadeY, rn, rd, rw, rr;
      while (true) {
        divX = R.int(2, 4);
        divY = R.int(2, 4);
        wX = R.int(1, 3); rX = R.int(1, divX - 1);
        wY = R.int(1, 2); rY = R.int(1, divY - 1);
        if (H.gcd(rX, divX) !== 1 || H.gcd(rY, divY) !== 1) continue;
        shadeX = wX * divX + rX;
        shadeY = wY * divY + rY;
        const pNum = shadeX * shadeY, pDen = divX * divY;
        const g = H.gcd(pNum, pDen);
        rn = pNum / g; rd = pDen / g;
        if (rd > 1) {
          rw = Math.floor(rn / rd);
          rr = rn % rd;
          break;
        }
      }
      const correct = '$' + rw + '$, $' + rr + '$, $' + rd + '$';
      const wrongs = [
        '$' + (rw + 1) + '$, $' + rr + '$, $' + rd + '$',
        '$' + rw + '$, $' + (rr + 1) + '$, $' + rd + '$',
        '$' + (wX * wY) + '$, $' + (rX * rY) + '$, $' + (divX * divY) + '$',
        '$' + rw + '$, $' + rr + '$, $' + (divX * divY + 1) + '$',
        '$' + Math.max(1, rw - 1) + '$, $' + rr + '$, $' + rd + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracMulGridE181H',
          input: {
            mode: 'mixedGrid',
            maxX: wX + 1,
            divX: divX,
            maxY: wY + 1,
            divY: divY,
            shadeX: shadeX,
            shadeY: shadeY,
            color: R.pick(['분홍', '파랑', '초록', '노랑']),
            xLabel: 'M(' + wX + ',' + rX + ',' + divX + ')',
            yLabel: 'M(' + wY + ',' + rY + ',' + divY + ')',
            eq: 'M(' + wX + ',' + rX + ',' + divX + ') × M(' + wY + ',' + rY + ',' + divY + ') = [㉠] F([㉡],[㉢])'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + wX + '\\frac{' + rX + '}{' + divX + '} \\times ' + wY + '\\frac{' + rY + '}{' + divY + '} = \\frac{' + shadeX + '}{' + divX + '} \\times \\frac{' + shadeY + '}{' + divY + '} = ' + rw + '\\frac{' + rr + '}{' + rd + '}$이다.'
      };
    }
  });

  // w52723: 묶음 23 (번호 38, 39) - 4단계
  T.push({
    id: 'w52723',
    name: '가로·세로 화살표 곱셈표 빈칸 채우기',
    pages: [38, 39],
    level: 4,
    gen(R) {
      let d1 = R.int(4, 12), n1 = R.int(1, d1 - 1);
      while (H.gcd(n1, d1) !== 1) n1 = R.int(1, d1 - 1);

      const m2 = R.int(4, 12);

      let d3 = R.int(4, 12), n3 = R.int(1, d3 - 1);
      while (H.gcd(n3, d3) !== 1) n3 = R.int(1, d3 - 1);

      let d4 = R.int(3, 9), n4 = R.int(1, d4 - 1);
      while (H.gcd(n4, d4) !== 1) n4 = R.int(1, d4 - 1);
      const w4 = 1;
      const imp4 = w4 * d4 + n4;

      const r1Tex = texF(n1 * m2, d1);
      const r2Tex = texF(n3 * imp4, d3 * d4);
      const c1Tex = texF(n1 * n3, d1 * d3);
      const c2Tex = texF(m2 * imp4, d4);

      const askRows = R.next() < 0.5;
      let question, inputObj, correct, wrongs, sol;
      if (askRows) {
        question = '빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
        inputObj = {
          mode: 'mulGrid2x2',
          tl: 'F(' + n1 + ',' + d1 + ')',
          tr: String(m2),
          bl: 'F(' + n3 + ',' + d3 + ')',
          br: 'M(' + w4 + ',' + n4 + ',' + d4 + ')',
          r1: '㉠',
          r2: '㉡',
          c1: tokF(n1 * n3, d1 * d3),
          c2: tokF(m2 * imp4, d4),
          color: R.pick(['보라', '주황', '파랑', '초록'])
        };
        correct = '$' + r1Tex + '$, $' + r2Tex + '$';
        wrongs = [
          '$' + r2Tex + '$, $' + r1Tex + '$',
          '$' + c1Tex + '$, $' + r2Tex + '$',
          '$' + r1Tex + '$, $' + c2Tex + '$',
          '$' + texF(n1 * m2 + 1, d1) + '$, $' + r2Tex + '$',
          '$' + r1Tex + '$, $' + texF(n3 * imp4 + 1, d3 * d4) + '$'
        ];
        sol = '㉠ $= \\frac{' + n1 + '}{' + d1 + '} \\times ' + m2 + ' = ' + r1Tex + '$, ㉡ $= \\frac{' + n3 + '}{' + d3 + '} \\times 1\\frac{' + n4 + '}{' + d4 + '} = ' + r2Tex + '$이다.';
      } else {
        question = '빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
        inputObj = {
          mode: 'mulGrid2x2',
          tl: 'F(' + n1 + ',' + d1 + ')',
          tr: String(m2),
          bl: 'F(' + n3 + ',' + d3 + ')',
          br: 'M(' + w4 + ',' + n4 + ',' + d4 + ')',
          r1: tokF(n1 * m2, d1),
          r2: tokF(n3 * imp4, d3 * d4),
          c1: '㉠',
          c2: '㉡',
          color: R.pick(['보라', '주황', '파랑', '초록'])
        };
        correct = '$' + c1Tex + '$, $' + c2Tex + '$';
        wrongs = [
          '$' + c2Tex + '$, $' + c1Tex + '$',
          '$' + r1Tex + '$, $' + c2Tex + '$',
          '$' + c1Tex + '$, $' + r2Tex + '$',
          '$' + texF(n1 * n3 + 1, d1 * d3) + '$, $' + c2Tex + '$',
          '$' + c1Tex + '$, $' + texF(m2 * imp4 + 1, d4) + '$'
        ];
        sol = '㉠ $= \\frac{' + n1 + '}{' + d1 + '} \\times \\frac{' + n3 + '}{' + d3 + '} = ' + c1Tex + '$, ㉡ $= ' + m2 + ' \\times 1\\frac{' + n4 + '}{' + d4 + '} = ' + c2Tex + '$이다.';
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: question,
        figure: {
          tool: 'drawFracDiagramE182H',
          input: inputObj
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // w52724: 묶음 24 (번호 40) - 4단계
  T.push({
    id: 'w52724',
    name: '곱이 1보다 큰 식 찾기 (4단계)',
    pages: [40],
    level: 4,
    gen(R) { return makeProdGt1(R); }
  });

  // w52725: 묶음 25 (번호 41, 42) - 4단계
  T.push({
    id: 'w52725',
    name: '(대분수)×(대분수) 문장제',
    pages: [41, 42],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1);
      let d1, n1, w1, d2, n2, w2;
      while (true) {
        d1 = R.int(4, 10); n1 = R.int(1, d1 - 1);
        d2 = R.int(3, 8); n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) continue;
        w1 = R.int(1, 3); w2 = R.int(2, 5);
        const pNum = (w1 * d1 + n1) * (w2 * d2 + n2);
        const pDen = d1 * d2;
        if (pNum % pDen !== 0) break;
      }
      const pNum = (w1 * d1 + n1) * (w2 * d2 + n2), pDen = d1 * d2;
      const g = H.gcd(pNum, pDen);
      const rn = pNum / g, rd = pDen / g;

      let q, unit;
      if (mode === 0) {
        const name = R.pick(['희열', '민준', '서윤', '하은', '지호']);
        const c1 = R.pick(['노란색', '빨간색', '초록색']);
        const c2 = R.pick(['파란색', '보라색', '하얀색']);
        unit = 'm';
        q = name + '이는 ' + c1 + ' 리본을 $' + w1 + '\\frac{' + n1 + '}{' + d1 + '}\\text{ m}$ 가지고 있습니다. ' + c2 + ' 리본은 ' + c1 + ' 리본의 $' + w2 + '\\frac{' + n2 + '}{' + d2 + '}$배를 가지고 있습니다. ' + c2 + ' 리본의 길이는 몇 $\\text{m}$인지 고르세요.';
      } else {
        unit = 'L';
        const timeUnit = R.pick(['분', '시간']);
        q = '$1$' + timeUnit + '에 $' + w1 + '\\frac{' + n1 + '}{' + d1 + '}\\text{ L}$씩 물이 나오는 수도가 있습니다. 이 수도에서 $' + w2 + '\\frac{' + n2 + '}{' + d2 + '}$' + timeUnit + ' 동안 받은 물은 모두 몇 $\\text{L}$인지 고르세요.';
      }
      const correct = '$' + texF(rn, rd) + '\\text{ ' + unit + '}$';
      const wrongs = [
        '$' + texF(rn + 1, rd) + '\\text{ ' + unit + '}$',
        '$' + texF(Math.max(1, rn - 1), rd) + '\\text{ ' + unit + '}$',
        '$' + texF(rn + rd, rd) + '\\text{ ' + unit + '}$',
        '$' + (w1 * w2) + '\\frac{' + (n1 * n2) + '}{' + (d1 * d2) + '}\\text{ ' + unit + '}$',
        '$' + texF(rn + 2, rd) + '\\text{ ' + unit + '}$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: q,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w1 + '\\frac{' + n1 + '}{' + d1 + '} \\times ' + w2 + '\\frac{' + n2 + '}{' + d2 + '} = ' + texF(rn, rd) + '(\\text{' + unit + '})$이다.'
      };
    }
  });

  // w52726: 묶음 26 (번호 43) - 3단계
  T.push({
    id: 'w52726',
    name: '(대분수)×(자연수) - 결과가 자연수',
    pages: [43],
    level: 3,
    gen(R) {
      let d, n, w, k, m;
      while (true) {
        d = R.int(3, 9);
        n = R.int(1, d - 1);
        if (H.gcd(n, d) !== 1) continue;
        w = R.int(1, 5);
        k = R.int(2, 4);
        m = d * k;
        if (m <= 28) break;
      }
      const ans = (w * d + n) * k;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawFracCalcE182H',
          input: {
            mode: 'box',
            style: 'rect',
            lines: ['M(' + w + ',' + n + ',' + d + ') × ' + m]
          }
        },
        answer: ans,
        solution: '$' + w + '\\frac{' + n + '}{' + d + '} \\times ' + m + ' = \\frac{' + (w * d + n) + '}{' + d + '} \\times ' + m + ' = ' + ans + '$이다.'
      };
    }
  });

  // w52727: 묶음 27 (번호 44) - 3단계
  T.push({
    id: 'w52727',
    name: '(대분수)×(자연수) - 결과가 대분수',
    pages: [44],
    level: 3,
    gen(R) {
      let g, d1, m1, d, m, n, w;
      while (true) {
        g = R.int(2, 5);
        d1 = R.int(2, 5);
        m1 = R.int(2, 6);
        if (H.gcd(d1, m1) !== 1) continue;
        d = g * d1;
        m = g * m1;
        n = R.int(1, d - 1);
        if (H.gcd(n, d) !== 1) continue;
        w = R.int(1, 3);
        if (d <= 20 && m <= 25) break;
      }
      const rn = (w * d + n) * m1, rd = d1;
      const correct = '$' + texF(rn, rd) + '$';
      const wrongs = [
        '$' + texF(rn + 1, rd) + '$',
        '$' + texF(Math.max(1, rn - 1), rd) + '$',
        '$' + texF(rn + rd, rd) + '$',
        '$' + texF(Math.max(1, rn - rd), rd) + '$',
        '$' + texF(rn + 2, rd) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음을 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'box',
            lines: ['M(' + w + ',' + n + ',' + d + ') × ' + m],
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w + '\\frac{' + n + '}{' + d + '} \\times ' + m + ' = \\frac{' + (w * d + n) + '}{' + d + '} \\times ' + m + ' = ' + texF(rn, rd) + '$이다.'
      };
    }
  });

  // w52728: 묶음 28 (번호 45) - 4단계
  T.push({
    id: 'w52728',
    name: '(자연수)×(대분수) - 약분하여 대분수로 나타내기 (4단계)',
    pages: [45],
    level: 4,
    gen(R) {
      let g, d1, m1, d, m, n, w;
      while (true) {
        g = R.int(3, 9);
        d1 = R.int(2, 4);
        m1 = R.int(2, 5);
        if (H.gcd(d1, m1) !== 1) continue;
        d = g * d1;
        m = g * m1;
        n = R.int(1, d - 1);
        if (H.gcd(n, d) !== 1) continue;
        w = R.int(2, 4);
        if (d <= 28 && m <= 35) break;
      }
      const rn = m1 * (w * d + n), rd = d1;
      const correct = '$' + texF(rn, rd) + '$';
      const wrongs = [
        '$' + texF(rn + 1, rd) + '$',
        '$' + texF(Math.max(1, rn - 1), rd) + '$',
        '$' + texF(rn + rd, rd) + '$',
        '$' + texF(Math.max(1, rn - rd), rd) + '$',
        '$' + texF(rn + 2, rd) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음을 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'box',
            lines: [m + ' × M(' + w + ',' + n + ',' + d + ')'],
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + m + ' \\times ' + w + '\\frac{' + n + '}{' + d + '} = ' + m + ' \\times \\frac{' + (w * d + n) + '}{' + d + '} = ' + texF(rn, rd) + '$이다.'
      };
    }
  });

  // w52729: 묶음 29 (번호 46, 47) - 4단계
  T.push({
    id: 'w52729',
    name: '세 진분수의 곱셈 (4단계)',
    pages: [46, 47],
    level: 4,
    gen(R) { return makeThreeFracMul(R); }
  });

  // w52730: 묶음 30 (번호 48, 49) - 4단계
  T.push({
    id: 'w52730',
    name: '계산 결과가 같은 분수의 곱셈식 찾기',
    pages: [48, 49],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1);
      let probTok, probTex, correct, wrongs, sol;
      if (mode === 0) {
        // 진분수 * 자연수: (a / d) * b = a * (b / d)
        let d, a, b;
        while (true) {
          d = R.int(7, 17);
          a = R.int(2, d - 2);
          b = R.int(a + 1, d - 1);
          if (H.gcd(a, d) === 1 && H.gcd(b, d) === 1 && a !== b) break;
        }
        probTok = 'F(' + a + ',' + d + ') × ' + b;
        probTex = '\\frac{' + a + '}{' + d + '} \\times ' + b;
        correct = '$' + a + ' \\times \\frac{' + b + '}{' + d + '}$';
        wrongs = [
          '$' + b + ' \\times \\frac{' + b + '}{' + d + '}$',
          '$' + a + ' \\times \\frac{' + a + '}{' + d + '}$',
          '$' + d + ' \\times \\frac{' + a + '}{' + b + '}$',
          '$' + (a + 1) + ' \\times \\frac{' + b + '}{' + d + '}$',
          '$' + a + ' \\times \\frac{' + (b + 1) + '}{' + d + '}$'
        ];
        sol = '$' + probTex + ' = \\frac{' + a + ' \\times ' + b + '}{' + d + '} = ' + a + ' \\times \\frac{' + b + '}{' + d + '}$이므로 계산 결과가 같은 식은 ' + correct + '이다.';
      } else {
        // 대분수 * 자연수: w n/d * m = (g*m1) * ((w*d+n)/d1)
        let g, d1, d, n, w, m1, m, imp;
        while (true) {
          g = R.int(2, 4);
          d1 = R.int(3, 5);
          d = g * d1;
          n = R.int(1, d - 1);
          if (H.gcd(n, d) !== 1) continue;
          w = R.int(1, 3);
          m1 = R.int(2, 4);
          if (H.gcd(m1, d1) !== 1) continue;
          m = g * m1;
          imp = w * d + n;
          break;
        }
        probTok = 'M(' + w + ',' + n + ',' + d + ') × ' + m;
        probTex = w + '\\frac{' + n + '}{' + d + '} \\times ' + m;
        correct = '$' + m1 + ' \\times \\frac{' + imp + '}{' + d1 + '}$';
        wrongs = [
          '$' + m + ' \\times \\frac{' + imp + '}{' + d1 + '}$',
          '$' + m1 + ' \\times \\frac{' + imp + '}{' + d + '}$',
          '$' + g + ' \\times \\frac{' + imp + '}{' + d1 + '}$',
          '$' + (m1 + 1) + ' \\times \\frac{' + imp + '}{' + d1 + '}$',
          '$' + m1 + ' \\times \\frac{' + (imp + 1) + '}{' + d1 + '}$'
        ];
        sol = '$' + probTex + ' = \\frac{' + imp + '}{' + d + '} \\times ' + m + ' = ' + m1 + ' \\times \\frac{' + imp + '}{' + d1 + '}$이므로 계산 결과가 같은 식은 ' + correct + '이다.';
      }
      {
        const keyOf = x => { const m = x.replace(/[$\\]/g, '').replace(/times/g, '*').match(/^(\d+) \* frac\{(\d+)\}\{(\d+)\}$/); if (!m) return x; const nn = +m[1] * +m[2], dd = +m[3]; const gg = H.gcd(nn, dd); return (nn / gg) + '/' + (dd / gg); };
        const ck = keyOf(correct), seenK = new Set([ck]);
        wrongs = wrongs.filter(x => { const k = keyOf(x); if (seenK.has(k)) return false; seenK.add(k); return true; });
        const mm = correct.replace(/[$]/g, '').match(/^(\d+) \\times \\frac\{(\d+)\}\{(\d+)\}$/);
        for (let k = 2; wrongs.length < 6 && k < 30 && mm; k++) { const x = '$' + (+mm[1] + k) + ' \\times \\frac{' + mm[2] + '}{' + mm[3] + '}$'; const kk = keyOf(x); if (!seenK.has(kk)) { seenK.add(kk); wrongs.push(x); } }
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '주어진 식과 계산 결과가 같은 것을 고르세요.',
        figure: {
          tool: 'drawFracCalcE182H',
          input: {
            mode: 'box',
            style: 'rounded',
            lines: [probTok]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  return {
    unit: 'w527',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w527',e)}}
