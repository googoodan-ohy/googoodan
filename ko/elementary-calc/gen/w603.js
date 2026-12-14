// ---- w603
if(!CALLS['w603']){CALLS['w603']=1;try{
/**
 * drawPolyEqualPerimw603(input)
 * 왼쪽 정다각형(한 변의 길이 표시)에서 화살표로 오른쪽 정다각형으로 이어지는 둘레 비교 도식을 그린다.
 * input: { leftSides: number, rightSides: number, sideLabel: string }
 * 예시: { leftSides: 4, rightSides: 5, sideLabel: "6 M(2,3) cm" }
 */
function drawPolyEqualPerimw603(input) {
  const ls = input.leftSides || 4;
  const rs = input.rightSides || 5;
  const label = String(input.sideLabel || '');
  const W = 320, H = 175;
  const C_BORDER = '#176E5C', C_FILL = '#D9F0E9', C_ARROW = '#ED764B', C_TEXT = '#1B3A5B';

  function polyPts(cx, cy, r, n) {
    const pts = [];
    const rot = -Math.PI / 2 - Math.PI / n;
    for (let i = 0; i < n; i++) {
      const a = rot + (2 * Math.PI * i) / n;
      pts.push([+(cx + r * Math.cos(a)).toFixed(1), +(cy + r * Math.sin(a)).toFixed(1)]);
    }
    return pts;
  }

  function renderLabel(x, y, str) {
    // M(w,n,d) 또는 F(n,d) 처리
    const mMatch = str.match(/M\((\d+),(\d+),(\d+)\)(.*)/);
    if (mMatch) {
      const [, w, n, d, unit] = mMatch;
      return `<g transform="translate(${x},${y})" fill="${C_TEXT}" font-family="sans-serif" text-anchor="middle">` +
        `<text x="-22" y="5" font-size="16" font-weight="bold">${w}</text>` +
        `<text x="-9" y="-4" font-size="13" font-weight="bold">${n}</text>` +
        `<line x1="-16" y1="0" x2="-2" y2="0" stroke="${C_TEXT}" stroke-width="1.5"/>` +
        `<text x="-9" y="14" font-size="13" font-weight="bold">${d}</text>` +
        `<text x="15" y="5" font-size="15">${unit.trim()}</text>` +
        `</g>`;
    }
    const fMatch = str.match(/F\((\d+),(\d+)\)(.*)/);
    if (fMatch) {
      const [, n, d, unit] = fMatch;
      return `<g transform="translate(${x},${y})" fill="${C_TEXT}" font-family="sans-serif" text-anchor="middle">` +
        `<text x="-12" y="-4" font-size="13" font-weight="bold">${n}</text>` +
        `<line x1="-19" y1="0" x2="-5" y2="0" stroke="${C_TEXT}" stroke-width="1.5"/>` +
        `<text x="-12" y="14" font-size="13" font-weight="bold">${d}</text>` +
        `<text x="12" y="5" font-size="15">${unit.trim()}</text>` +
        `</g>`;
    }
    return `<text x="${x}" y="${y + 5}" fill="${C_TEXT}" font-family="sans-serif" font-size="15" font-weight="bold" text-anchor="middle">${str}</text>`;
  }

  const lPts = polyPts(78, 72, 48, ls);
  const rPts = polyPts(242, 74, 50, rs);

  // 왼쪽 다각형 아랫변 양 끝점 찾기 (y가 가장 큰 두 점)
  const sorted = lPts.slice().sort((a, b) => b[1] - a[1]);
  const pA = sorted[0][0] < sorted[1][0] ? sorted[0] : sorted[1];
  const pB = sorted[0][0] < sorted[1][0] ? sorted[1] : sorted[0];
  const midX = (pA[0] + pB[0]) / 2;
  const midY = Math.max(pA[1], pB[1]) + 22;

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<polygon points="${lPts.map(p => p.join(',')).join(' ')}" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="2"/>`;
  svg += `<polygon points="${rPts.map(p => p.join(',')).join(' ')}" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="2"/>`;

  // 치수 점선 호
  svg += `<path d="M ${pA[0]} ${pA[1] + 2} Q ${midX} ${midY + 8} ${pB[0]} ${pB[1] + 2}" fill="none" stroke="${C_TEXT}" stroke-width="1.3" stroke-dasharray="3,3"/>`;
  svg += `<rect x="${midX - 36}" y="${midY - 14}" width="72" height="28" rx="4" fill="#FFFFFF" opacity="0.9"/>`;
  svg += renderLabel(midX, midY, label);

  // 가운데 화살표
  svg += `<g transform="translate(158, 72)">` +
    `<path d="M -14 -5 L 2 -5 L 2 -11 L 14 0 L 2 11 L 2 5 L -14 5 Z" fill="#AEDDCF" stroke="${C_ARROW}" stroke-width="1.6"/>` +
    `</g>`;

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawPolyEqualPerimw603
};

REGISTER((function (H) {
  const T = [];

  function mTex(w, n, d) {
    return (w ? w : '') + '\\frac{' + n + '}{' + d + '}';
  }
  function reduceF(n, d) {
    const g = H.gcd(n, d);
    return [n / g, d / g];
  }
  function fmtFrac(n, d, asMixed) {
    const [rn, rd] = reduceF(n, d);
    if (rd === 1) return '$' + rn + '$';
    if (asMixed && rn > rd) {
      const w = Math.floor(rn / rd);
      const rem = rn % rd;
      return '$' + w + '\\frac{' + rem + '}{' + rd + '}$';
    }
    return '$\\frac{' + rn + '}{' + rd + '}$';
  }
  function fmtFracUnit(n, d, unit, asMixed) {
    const [rn, rd] = reduceF(n, d);
    const inM = unit && /^\\text/.test(unit);
    const uIn = inM ? unit.replace('\\text{', '\\text{ ') : '';
    const uOut = unit && !inM ? ' ' + unit : '';
    if (rd === 1) return '$' + rn + uIn + '$' + uOut;
    if (asMixed && rn > rd) {
      const w = Math.floor(rn / rd);
      const rem = rn % rd;
      return '$' + w + '\\frac{' + rem + '}{' + rd + '}' + uIn + '$' + uOut;
    }
    return '$\\frac{' + rn + '}{' + rd + '}' + uIn + '$' + uOut;
  }

  // 묶음 1 (번호 1, 2) - 3단계: (자연수)÷(자연수)의 몫을 대분수로 나타내기
  T.push({
    id: 'w60301',
    name: '나눗셈의 몫을 대분수로 나타내기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const b = R.int(2, 12);
      const w = R.int(1, 5);
      const remCandidates = [];
      for (let r = 1; r < b; r++) {
        if (H.gcd(r, b) === 1) remCandidates.push(r);
      }
      const rem = R.pick(remCandidates);
      const a = w * b + rem;
      const correct = '$' + w + '\\frac{' + rem + '}{' + b + '}$';
      const wrongs = [
        '$\\frac{' + a + '}{' + b + '}$',
        '$' + w + '\\frac{' + (rem === 1 ? 2 : rem - 1) + '}{' + b + '}$',
        '$' + (w + 1) + '\\frac{' + rem + '}{' + b + '}$',
        '$' + rem + '\\frac{' + w + '}{' + b + '}$',
        '$' + w + '\\frac{' + rem + '}{' + a + '}$',
        '$\\frac{' + b + '}{' + a + '}$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫을 대분수로 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE181H',
          input: { lines: [a + ' ÷ ' + b], boxed: true, align: 'center' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + ' \\div ' + b + ' = \\frac{' + a + '}{' + b + '} = ' + w + '\\frac{' + rem + '}{' + b + '}$이다.'
      };
    }
  });

  // 묶음 2 (번호 3, 4) - 3단계: 나눗셈의 몫을 분수로 잘못 나타낸 것 찾기
  T.push({
    id: 'w60302',
    name: '나눗셈의 몫을 분수로 잘못 나타낸 것 고르기',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const pairs = [];
      const used = new Set();
      while (pairs.length < 5) {
        const a = R.int(2, 15);
        const b = R.int(a + 1, 23);
        const key = a + '/' + b;
        if (H.gcd(a, b) === 1 && !used.has(key)) {
          used.add(key);
          pairs.push([a, b]);
        }
      }
      const [wa, wb] = pairs[0];
      const correct = '$' + wa + ' \\div ' + wb + ' = \\frac{' + wb + '}{' + wa + '}$';
      const wrongs = pairs.slice(1).map(([a, b]) => '$' + a + ' \\div ' + b + ' = \\frac{' + a + '}{' + b + '}$');
      const [ea, eb] = [wa + 1, wb + 2];
      wrongs.push('$' + ea + ' \\div ' + eb + ' = \\frac{' + ea + '}{' + eb + '}$');
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫을 분수로 잘못 나타낸 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + wa + ' \\div ' + wb + '$의 몫은 $\\frac{' + wa + '}{' + wb + '}$이다.'
      };
    }
  });

  // 묶음 3 (번호 5, 6) - 3단계: 대분수 ÷ 자연수 (몫이 대분수)
  T.push({
    id: 'w60303',
    name: '(대분수) ÷ (자연수) 계산하기 (1)',
    pages: [5, 6],
    level: 3,
    gen(R) {
      const d = R.int(3, 11);
      let k = R.int(2, 9);
      while (k % d === 0) k = R.int(2, 9);
      const qCandidates = [];
      for (let q = d + 1; q < 2 * d; q++) {
        if (H.gcd(q, d) === 1) qCandidates.push(q);
      }
      const q = R.pick(qCandidates);
      const num = q * k;
      const w = Math.floor(num / d);
      const rem = num % d;
      const qw = Math.floor(q / d);
      const qrem = q % d;

      const correct = '$' + qw + '\\frac{' + qrem + '}{' + d + '}$';
      const wrongs = [
        '$\\frac{' + qrem + '}{' + d + '}$',
        '$' + (qw + 1) + '\\frac{' + qrem + '}{' + d + '}$',
        '$' + qw + '\\frac{' + (qrem === 1 ? 2 : qrem - 1) + '}{' + d + '}$',
        '$' + w + '\\frac{' + rem + '}{' + (d * k) + '}$',
        '$\\frac{' + d + '}{' + q + '}$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫을 대분수로 바르게 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE171H',
          input: { mode: 'box', lines: ['M(' + w + ',' + rem + ',' + d + ') ÷ ' + k], boxed: true, align: 'center' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w + '\\frac{' + rem + '}{' + d + '} \\div ' + k + ' = \\frac{' + num + '}{' + d + '} \\div ' + k + ' = \\frac{' + q + '}{' + d + '} = ' + qw + '\\frac{' + qrem + '}{' + d + '}$이다.'
      };
    }
  });

  // 묶음 4 (번호 7, 8) - 3단계: 분수의 나눗셈 계산 결과 짝 짓기 (선 잇기 변형)
  T.push({
    id: 'w60304',
    name: '(분수) ÷ (자연수) 계산 결과 짝 짓기',
    pages: [7, 8],
    level: 3,
    gen(R) {
      // (가) 진분수 ÷ 자연수 (분자가 나누어떨어지지 않는 경우)
      const d1 = R.int(3, 9);
      const n1List = [];
      for (let i = 1; i < d1; i++) if (H.gcd(i, d1) === 1) n1List.push(i);
      const n1 = R.pick(n1List);
      const k1List = [];
      for (let k = 2; k <= 7; k++) if (n1 % k !== 0 && H.gcd(n1, k) === 1) k1List.push(k);
      const k1 = R.pick(k1List.length ? k1List : [2]);

      // (나) 대분수 ÷ 자연수
      const d2 = R.int(3, 9);
      const q2List = [];
      for (let i = 2; i < d2; i++) if (H.gcd(i, d2) === 1) q2List.push(i);
      const q2 = R.pick(q2List);
      const k2 = R.int(3, 9);
      const tot2 = q2 * k2;
      const w2 = Math.floor(tot2 / d2);
      const r2 = tot2 % d2;

      const ans1 = fmtFrac(n1, d1 * k1, false);
      const ans2 = fmtFrac(q2, d2, false);
      const wrong1 = fmtFrac(n1 * k1, d1, false);
      const wrong2 = fmtFrac(q2, d2 * k2, false);
      const wrong3 = fmtFrac(n1 + 1, d1 * k1, false);

      const correct = '㉠ ' + ans1 + ', ㉡ ' + ans2;
      const wrongs = [
        '㉠ ' + ans2 + ', ㉡ ' + ans1,
        '㉠ ' + wrong1 + ', ㉡ ' + ans2,
        '㉠ ' + ans1 + ', ㉡ ' + wrong2,
        '㉠ ' + wrong3 + ', ㉡ ' + wrong2,
        '㉠ ' + wrong1 + ', ㉡ ' + wrong3
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡에 알맞은 기약분수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE171H',
          input: {
            mode: 'box',
            lines: [
              'F(' + n1 + ',' + d1 + ') ÷ ' + k1 + ' = [㉠]',
              'M(' + w2 + ',' + r2 + ',' + d2 + ') ÷ ' + k2 + ' = [㉡]'
            ],
            boxed: true,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n1 + '}{' + d1 + '} \\div ' + k1 + ' = \\frac{' + n1 + '}{' + (d1 * k1) + '}$이고, $' + w2 + '\\frac{' + r2 + '}{' + d2 + '} \\div ' + k2 + ' = \\frac{' + tot2 + '}{' + d2 + '} \\div ' + k2 + ' = \\frac{' + q2 + '}{' + d2 + '}$이다.'
      };
    }
  });

  // 묶음 5 (번호 9, 10) - 2단계: (자연수)÷(자연수) 문장제 (진분수 몫)
  T.push({
    id: 'w60305',
    name: '똑같이 나누는 나눗셈의 몫을 분수로 나타내기 (1)',
    pages: [9, 10],
    level: 2,
    gen(R) {
      const items = [
        { item: '사과', unit: '개', target: '사람', tUnit: '명', verb: '나누어 먹으려고 합니다. 한 사람이 먹게 될 사과는 몇 개인지' },
        { item: '배', unit: '개', target: '사람', tUnit: '명', verb: '나누어 먹으려고 합니다. 한 사람이 먹게 될 배는 몇 개인지' },
        { item: '딸기', unit: 'kg', target: '그릇', tUnit: '개', verb: '나누어 담았습니다. 그릇 한 개에 담은 딸기는 몇 $\\text{kg}$인지' },
        { item: '포도', unit: 'kg', target: '상자', tUnit: '개', verb: '나누어 담았습니다. 상자 한 개에 담은 포도는 몇 $\\text{kg}$인지' },
        { item: '우유', unit: 'L', target: '컵', tUnit: '개', verb: '나누어 따랐습니다. 컵 한 개에 따른 우유는 몇 $\\text{L}$인지' },
        { item: '리본', unit: 'm', target: '명', tUnit: '명', verb: '나누어 가지려고 합니다. 한 사람이 가지게 될 리본은 몇 $\\text{m}$인지' }
      ];
      const sc = R.pick(items);
      const a = R.int(2, 11);
      const bList = [];
      for (let b = a + 1; b <= 17; b++) if (H.gcd(a, b) === 1) bList.push(b);
      const b = R.pick(bList);

      const uDisp = sc.unit === '개' ? '개' : '$' + sc.unit + '$';
      const aDisp = sc.unit === '개' ? '$' + a + '$개' : '$' + a + '\\text{ ' + sc.unit + '}$';
      const targetDisp = sc.target === '명' ? '$' + b + '$명이' : sc.target + ' $' + b + '$' + sc.tUnit + '에';

      const correct = '$\\frac{' + a + '}{' + b + '}$' + (sc.unit === '개' ? '개' : ' $\\text{' + sc.unit + '}$');
      const wrongs = [
        '$\\frac{' + b + '}{' + a + '}$' + (sc.unit === '개' ? '개' : ' $\\text{' + sc.unit + '}$'),
        '$\\frac{1}{' + b + '}$' + (sc.unit === '개' ? '개' : ' $\\text{' + sc.unit + '}$'),
        '$\\frac{' + a + '}{' + (a + b) + '}$' + (sc.unit === '개' ? '개' : ' $\\text{' + sc.unit + '}$'),
        '$\\frac{' + (a + 1) + '}{' + b + '}$' + (sc.unit === '개' ? '개' : ' $\\text{' + sc.unit + '}$'),
        '$\\frac{' + (a - 1) + '}{' + b + '}$' + (sc.unit === '개' ? '개' : ' $\\text{' + sc.unit + '}$')
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: sc.item + ' ' + aDisp + H.josa(sc.unit, '을를') + ' ' + targetDisp + ' 똑같이 ' + sc.verb + ' 분수로 나타낸 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + ' \\div ' + b + ' = \\frac{' + a + '}{' + b + '}$이다.'
      };
    }
  });

  // 묶음 6 (번호 11, 12) - 4단계: 계산이 잘못된 곳을 찾아 바르게 계산하기 (나눗셈을 곱셈으로 잘못 바꾼 식)
  T.push({
    id: 'w60306',
    name: '잘못 계산한 식을 바르게 계산하기 (1)',
    pages: [11, 12],
    level: 4,
    gen(R) {
      const d = R.int(4, 15);
      const nList = [];
      for (let i = 2; i < d; i++) if (H.gcd(i, d) === 1) nList.push(i);
      const n = R.pick(nList);
      const k = R.int(2, 9);

      const wNum = n * k;
      const gW = H.gcd(wNum, d);
      const rWn = wNum / gW, rWd = d / gW;
      let wrongEnd = 'F(' + wNum + ',' + d + ')';
      if (gW > 1 && rWd > 1) {
        wrongEnd += ' = F(' + rWn + ',' + rWd + ')';
      }
      if (rWn > rWd && rWd > 1) {
        wrongEnd += ' = M(' + Math.floor(rWn / rWd) + ',' + (rWn % rWd) + ',' + rWd + ')';
      }

      const [cn, cd] = reduceF(n, d * k);
      const correct = '$\\frac{' + cn + '}{' + cd + '}$';
      const wrongs = [
        fmtFrac(wNum, d, true),
        fmtFrac(n, d, false),
        fmtFrac(cn + 1, cd, false),
        fmtFrac(cn, cd + d, false),
        fmtFrac(d, n * k, false)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산이 잘못된 곳을 찾아 바르게 계산하여 기약분수로 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE171H',
          input: {
            mode: 'box',
            lines: ['F(' + n + ',' + d + ') ÷ ' + k + ' = F(' + n + ',' + d + ') × ' + k + ' = ' + wrongEnd],
            boxed: true,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\div ' + k + '$을 $\\times \\frac{1}{' + k + '}$로 바꾸어 계산하면 $\\frac{' + n + '}{' + d + '} \\div ' + k + ' = \\frac{' + n + '}{' + d + '} \\times \\frac{1}{' + k + '} = \\frac{' + cn + '}{' + cd + '}$이다.'
      };
    }
  });

  // 묶음 7 & 묶음 12 (번호 13, 14, 21, 22):
  // 번호 13, 14는 2단계, 번호 21, 22는 4단계. 단계가 다르므로 생성기를 분리한다.
  // 묶음 7 (번호 13, 14) - 2단계: 분자가 자연수의 배수인 (진분수)÷(자연수) 문장제
  T.push({
    id: 'w60307',
    name: '(진분수) ÷ (자연수) 문장제 (분자가 나누어떨어지는 경우)',
    pages: [13, 14],
    level: 2,
    gen(R) {
      const scenes = [
        { item: '주스', unit: 'L', target: '사람', tUnit: '명이', action: '똑같이 나누어 마셨습니다. 한 사람이 마신 주스는 몇 $\\text{L}$인지' },
        { item: '우유', unit: 'L', target: '사람', tUnit: '명이', action: '똑같이 나누어 마셨습니다. 한 사람이 마신 우유는 몇 $\\text{L}$인지' },
        { item: '빵', unit: 'kg', target: '조각', tUnit: '조각으로', action: '똑같이 잘랐습니다. 빵 한 조각은 몇 $\\text{kg}$인지' },
        { item: '떡', unit: 'kg', target: '조각', tUnit: '조각으로', action: '똑같이 잘랐습니다. 떡 한 조각은 몇 $\\text{kg}$인지' },
        { item: '색테이프', unit: 'm', target: '도막', tUnit: '도막으로', action: '똑같이 잘랐습니다. 색테이프 한 도막은 몇 $\\text{m}$인지' }
      ];
      const sc = R.pick(scenes);
      const k = R.int(2, 6);
      const q = R.int(1, 5);
      const n = q * k;
      const dList = [];
      for (let d = n + 1; d <= n + 12; d++) if (H.gcd(n, d) === 1) dList.push(d);
      const d = R.pick(dList);

      const correct = '$\\frac{' + q + '}{' + d + '}\\text{ ' + sc.unit + '}$';
      const wrongs = [
        '$\\frac{' + n + '}{' + (d * k) + '}\\text{ ' + sc.unit + '}$',
        '$\\frac{' + (q + 1) + '}{' + d + '}\\text{ ' + sc.unit + '}$',
        '$\\frac{' + q + '}{' + (d * k) + '}\\text{ ' + sc.unit + '}$',
        '$\\frac{' + n + '}{' + d + '}\\text{ ' + sc.unit + '}$',
        '$\\frac{' + d + '}{' + q + '}\\text{ ' + sc.unit + '}$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: sc.item + ' $\\frac{' + n + '}{' + d + '}\\text{ ' + sc.unit + '}$를 $' + k + '$' + sc.tUnit + ' ' + sc.action + ' 기약분수로 구한 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n + '}{' + d + '} \\div ' + k + ' = \\frac{' + n + ' \\div ' + k + '}{' + d + '} = \\frac{' + q + '}{' + d + '}(' + sc.unit + ')$이다.'
      };
    }
  });

  // 묶음 8 (번호 15) - 2단계: 나누어지는 수가 같을 때 몫이 가장 큰 것 고르기
  T.push({
    id: 'w60308',
    name: '나누어지는 수가 같을 때 몫의 크기 비교하기 (1)',
    pages: [15],
    level: 2,
    gen(R) {
      const w = R.int(1, 7);
      const d = R.int(3, 13);
      const nList = [];
      for (let i = 1; i < d; i++) if (H.gcd(i, d) === 1) nList.push(i);
      const n = R.pick(nList);
      const startK = R.int(2, 6);
      const askLargest = R.int(0, 1) === 0;
      const ks = [startK, startK + 1, startK + 2, startK + 3, startK + 4];
      const ansK = askLargest ? ks[0] : ks[4];

      const fmt = (k) => '$' + w + '\\frac{' + n + '}{' + d + '} \\div ' + k + '$';
      const correct = fmt(ansK);
      const wrongs = ks.filter(k => k !== ansK).map(fmt);
      wrongs.push(fmt(startK + 5));
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '몫이 가장 ' + (askLargest ? '큰' : '작은') + ' 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '나누어지는 수가 같을 때 나누는 수가 ' + (askLargest ? '작을수록 몫이 크므로' : '클수록 몫이 작으므로') + ' ' + correct + '의 몫이 가장 ' + (askLargest ? '크다.' : '작다.')
      };
    }
  });

  // 묶음 9 (번호 16) - 4단계: 세 나눗셈의 몫의 크기 비교하여 순서대로 나열하기
  T.push({
    id: 'w60309',
    name: '세 나눗셈의 몫의 크기 비교하기',
    pages: [16],
    level: 4,
    gen(R) {
      // 가: 진분수 ÷ 자연수, 나: 가분수 ÷ 자연수, 다: 대분수 ÷ 자연수 (몫이 모두 서로 다른 세 분수)
      let ga, na, da, vGa, vNa, vDa;
      while (true) {
        const d1 = R.int(4, 9), n1 = R.int(2, d1 - 1), k1 = R.int(2, 4);
        const d2 = R.int(3, 7), q2 = R.int(2, d2 - 1), k2 = R.int(3, 7), n2 = q2 * k2;
        const d3 = R.int(4, 8), q3 = R.int(3, d3 - 1), k3 = R.int(3, 7), tot3 = q3 * k3;
        if (tot3 <= d3 || n2 <= d2 || tot3 % d3 === 0) continue;
        if (H.gcd(n1, d1) !== 1 || H.gcd(q2, d2) !== 1 || H.gcd(q3, d3) !== 1) continue;
        vGa = n1 / (d1 * k1);
        vNa = q2 / d2;
        vDa = q3 / d3;
        if (Math.abs(vGa - vNa) > 0.03 && Math.abs(vNa - vDa) > 0.03 && Math.abs(vGa - vDa) > 0.03) {
          ga = { str: 'F(' + n1 + ',' + d1 + ') ÷ ' + k1, val: vGa, label: '가', ansTex: fmtFrac(n1, d1 * k1, false) };
          na = { str: 'F(' + n2 + ',' + d2 + ') ÷ ' + k2, val: vNa, label: '나', ansTex: fmtFrac(q2, d2, false) };
          da = { str: 'M(' + Math.floor(tot3 / d3) + ',' + (tot3 % d3) + ',' + d3 + ') ÷ ' + k3, val: vDa, label: '다', ansTex: fmtFrac(q3, d3, false) };
          break;
        }
      }
      const arr = [ga, na, da];
      const sorted = arr.slice().sort((a, b) => b.val - a.val).map(x => x.label);
      const correct = sorted.join(', ');
      const allOrders = [
        '가, 나, 다', '가, 다, 나', '나, 가, 다',
        '나, 다, 가', '다, 가, 나', '다, 나, 가'
      ];
      const wrongs = allOrders.filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫이 큰 것부터 차례대로 기호를 바르게 나열한 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE171H',
          input: {
            mode: 'box',
            lines: ['가. ' + ga.str + '    나. ' + na.str + '    다. ' + da.str],
            boxed: true,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '몫을 각각 구하면 가: ' + ga.ansTex + ', 나: ' + na.ansTex + ', 다: ' + da.ansTex + '이므로 큰 것부터 차례대로 쓰면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 10 (번호 17, 18) - 3단계: 사각형 등분 그림을 보고 분자를 자연수의 배수로 바꾸어 나눗셈 계산하기
  T.push({
    id: 'w60310',
    name: '그림을 보고 크기가 같은 분수로 바꾸어 (분수) ÷ (자연수) 계산하기',
    pages: [17, 18],
    level: 3,
    gen(R) {
      const den = R.int(3, 8);
      const numList = [];
      for (let i = 1; i < den; i++) if (H.gcd(i, den) === 1) numList.push(i);
      const num = R.pick(numList);
      const divList = [];
      for (let k = 2; k <= 5; k++) if (num % k !== 0) divList.push(k);
      const div = R.pick(divList);
      const colors = ['초록', '주황', '파랑', '분홍', '보라'];
      const color = R.pick(colors);

      const a = div;
      const b = num * div;
      const c = num;
      const d = den * div;

      const correct = '㉠ $' + a + '$, ㉡ $' + b + '$, ㉢ $' + c + '$, ㉣ $' + d + '$';
      const wrongs = [
        '㉠ $' + a + '$, ㉡ $' + b + '$, ㉢ $' + b + '$, ㉣ $' + d + '$',
        '㉠ $' + den + '$, ㉡ $' + (num * den) + '$, ㉢ $' + c + '$, ㉣ $' + d + '$',
        '㉠ $' + a + '$, ㉡ $' + c + '$, ㉢ $' + b + '$, ㉣ $' + d + '$',
        '㉠ $' + a + '$, ㉡ $' + b + '$, ㉢ $' + c + '$, ㉣ $' + den + '$',
        '㉠ $' + c + '$, ㉡ $' + b + '$, ㉢ $' + a + '$, ㉣ $' + d + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 $\\frac{' + num + '}{' + den + '} \\div ' + div + '$의 몫을 구하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracDivModelE200H',
          input: { mode: 'gridDiv', num, den, div, color }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + num + '}{' + den + '} \\div ' + div + ' = \\frac{' + num + ' \\times ' + a + '}{' + den + ' \\times ' + a + '} \\div ' + div + ' = \\frac{' + b + ' \\div ' + div + '}{' + d + '} = \\frac{' + c + '}{' + d + '}$이다.'
      };
    }
  });

  // 묶음 11 (번호 19, 20) - 3단계: 분자가 자연수의 배수인 (진분수)÷(자연수) 계산하기
  T.push({
    id: 'w60311',
    name: '(진분수) ÷ (자연수) 계산하기 (분자가 자연수의 배수인 경우)',
    pages: [19, 20],
    level: 3,
    gen(R) {
      const k = R.int(2, 8);
      const q = R.int(2, 9);
      const n = q * k;
      const dList = [];
      for (let d = n + 1; d <= n + 15; d++) if (H.gcd(n, d) === 1) dList.push(d);
      const d = R.pick(dList);

      const correct = '$\\frac{' + q + '}{' + d + '}$';
      const wrongs = [
        '$\\frac{' + n + '}{' + (d * k) + '}$',
        '$\\frac{' + q + '}{' + (d * k) + '}$',
        '$\\frac{' + (q + 1) + '}{' + d + '}$',
        '$\\frac{' + (q - 1) + '}{' + d + '}$',
        '$\\frac{' + d + '}{' + q + '}$',
        '$\\frac{' + q + '}{' + (d + k) + '}$',
        '$\\frac{' + (q + 2) + '}{' + d + '}$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫을 기약분수로 구한 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE171H',
          input: { mode: 'box', lines: ['F(' + n + ',' + d + ') ÷ ' + k], boxed: true, align: 'center' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n + '}{' + d + '} \\div ' + k + ' = \\frac{' + n + ' \\div ' + k + '}{' + d + '} = \\frac{' + q + '}{' + d + '}$이다.'
      };
    }
  });

  // 묶음 12 (번호 21, 22) - 4단계: 분자가 자연수의 배수인 (진분수)÷(자연수) 실생활 문장제
  T.push({
    id: 'w60312',
    name: '(진분수) ÷ (자연수) 실생활 문장제 (1)',
    pages: [21, 22],
    level: 4,
    gen(R) {
      const scenes = [
        { text: (n, d, k) => '과학 시간에 바닷물을 증발시켜 소금을 얻는 실험을 하려고 합니다. 바닷물 $\\frac{' + n + '}{' + d + '}\\text{ L}$를 비커 $' + k + '$개에 똑같이 나누어 담았습니다. 비커 한 개에 담은 바닷물은 몇 $\\text{L}$인지 기약분수로 구한 것을 고르세요.', unit: 'L' },
        { text: (n, d, k) => '주스 $\\frac{' + n + '}{' + d + '}\\text{ L}$를 $' + k + '$명이 똑같이 나누어 마셨습니다. 한 사람이 마신 주스는 몇 $\\text{L}$인지 기약분수로 구한 것을 고르세요.', unit: 'L' },
        { text: (n, d, k) => '매실액 $\\frac{' + n + '}{' + d + '}\\text{ L}$를 병 $' + k + '$개에 똑같이 나누어 담았습니다. 병 한 개에 담은 매실액은 몇 $\\text{L}$인지 기약분수로 구한 것을 고르세요.', unit: 'L' },
        { text: (n, d, k) => '밀가루 $\\frac{' + n + '}{' + d + '}\\text{ kg}$을 봉지 $' + k + '$개에 똑같이 나누어 담았습니다. 봉지 한 개에 담은 밀가루는 몇 $\\text{kg}$인지 기약분수로 구한 것을 고르세요.', unit: 'kg' }
      ];
      const sc = R.pick(scenes);
      const k = R.int(2, 7);
      const q = R.int(2, 12);
      const n = q * k;
      const dList = [];
      for (let d = n + 1; d <= n + 15; d++) if (H.gcd(n, d) === 1) dList.push(d);
      const d = R.pick(dList);

      const correct = '$\\frac{' + q + '}{' + d + '}\\text{ ' + sc.unit + '}$';
      const wrongs = [
        '$\\frac{' + q + '}{' + (d * k) + '}\\text{ ' + sc.unit + '}$',
        '$\\frac{' + (q + 1) + '}{' + d + '}\\text{ ' + sc.unit + '}$',
        '$\\frac{' + (q - 1) + '}{' + d + '}\\text{ ' + sc.unit + '}$',
        '$\\frac{' + n + '}{' + d + '}\\text{ ' + sc.unit + '}$',
        '$\\frac{' + d + '}{' + q + '}\\text{ ' + sc.unit + '}$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: sc.text(n, d, k),
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n + '}{' + d + '} \\div ' + k + ' = \\frac{' + n + ' \\div ' + k + '}{' + d + '} = \\frac{' + q + '}{' + d + '}(' + sc.unit + ')$이다.'
      };
    }
  });

  // 묶음 13 (번호 23, 24) - 4단계: □ × (자연수) = (진분수)에서 □ 안에 알맞은 분수 구하기
  T.push({
    id: 'w60313',
    name: '곱셈식에서 빈칸에 알맞은 분수 구하기',
    pages: [23, 24],
    level: 4,
    gen(R) {
      const d = R.int(3, 13);
      const nList = [];
      for (let i = 2; i < d; i++) if (H.gcd(i, d) === 1) nList.push(i);
      const n = R.pick(nList);
      const kList = [];
      for (let k = 2; k <= 9; k++) if (H.gcd(n, k) === 1) kList.push(k);
      const k = R.pick(kList.length ? kList : [3]);

      const [cn, cd] = reduceF(n, d * k);
      const correct = '$\\frac{' + cn + '}{' + cd + '}$';
      const wrongs = [
        fmtFrac(n * k, d, false),
        fmtFrac(cn + 1, cd, false),
        fmtFrac(cn, d, false),
        fmtFrac(cd, cn, false),
        fmtFrac(cn, cd + k, false)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠에 알맞은 기약분수를 고르세요.',
        figure: {
          tool: 'drawFracBoxE171H',
          input: { mode: 'box', lines: ['[㉠] × ' + k + ' = F(' + n + ',' + d + ')'], boxed: true, align: 'center' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\text{㉠} = \\frac{' + n + '}{' + d + '} \\div ' + k + ' = \\frac{' + n + '}{' + d + '} \\times \\frac{1}{' + k + '} = \\frac{' + cn + '}{' + cd + '}$이다.'
      };
    }
  });

  // 묶음 14 (번호 25, 26, 27, 28, 29, 30) - 4단계: (진분수)÷(자연수)를 곱셈으로 나타내어 해결하는 문장제
  T.push({
    id: 'w60314',
    name: '(진분수) ÷ (자연수) 실생활 문장제 (2)',
    pages: [25, 26, 27, 28, 29, 30],
    level: 4,
    gen(R) {
      const scenes = [
        { text: (n, d, k) => '어느 공장에서는 $\\frac{' + n + '}{' + d + '}\\text{ m}$의 끈을 똑같이 잘라서 모두 $' + k + '$개의 리본을 만들려고 합니다. 리본 한 개를 만들기 위해 필요한끈의 길이는 몇 $\\text{m}$인지 고르세요.', unit: 'm' },
        { text: (n, d, k) => '$\\frac{' + n + '}{' + d + '}\\text{ L}$의 기름을 통 $' + k + '$개에 똑같이 나누어 담았습니다. 한 개의 통에 들어 있는 기름의 양은 몇 $\\text{L}$인지 고르세요.', unit: 'L' },
        { text: (n, d, k) => '무지개떡이 $\\frac{' + n + '}{' + d + '}\\text{ kg}$ 있습니다. 이 떡을 모두 $' + k + '$번에 똑같이 나누어 먹으려고 한다면, 한 번에 먹을 수 있는 무지개떡의 양은 몇 $\\text{kg}$인지 고르세요.', unit: 'kg' },
        { text: (n, d, k) => '$\\frac{' + n + '}{' + d + '}\\text{ kg}$의 고기를 똑같이 $' + k + '$번으로 나누어 국을 끓여 먹으려고 합니다. 한 번에 몇 $\\text{kg}$씩 먹게 되는지 고르세요.', unit: 'kg' },
        { text: (n, d, k) => '철사 $\\frac{' + n + '}{' + d + '}\\text{ m}$를 똑같이 $' + k + '$도막으로 잘랐습니다. 한 도막의 길이는 몇 $\\text{m}$인지 고르세요.', unit: 'm' }
      ];
      const sc = R.pick(scenes);
      const d = R.int(5, 24);
      const nList = [];
      for (let i = 2; i < d; i++) if (H.gcd(i, d) === 1) nList.push(i);
      const n = R.pick(nList);
      const kList = [];
      for (let k = 2; k <= 10; k++) if (n % k !== 0) kList.push(k);
      const k = R.pick(kList);

      const [cn, cd] = reduceF(n, d * k);
      const correct = '$\\frac{' + cn + '}{' + cd + '}\\text{ ' + sc.unit + '}$';
      const wrongs = [
        fmtFracUnit(n + k, d * k, '\\text{' + sc.unit + '}', false),
        fmtFracUnit(n, d, '\\text{' + sc.unit + '}', false),
        fmtFracUnit(cn + 1, cd, '\\text{' + sc.unit + '}', false),
        fmtFracUnit(k, d, '\\text{' + sc.unit + '}', false),
        fmtFracUnit(cn, cd + d, '\\text{' + sc.unit + '}', false)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: sc.text(n, d, k),
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n + '}{' + d + '} \\div ' + k + ' = \\frac{' + n + '}{' + d + '} \\times \\frac{1}{' + k + '} = \\frac{' + cn + '}{' + cd + '}(' + sc.unit + ')$이다.'
      };
    }
  });

  // 묶음 15 (번호 31, 32) - 4단계: 말풍선 그림(일주일/이주일 등 기간 동안 사료 나누어 주기)
  T.push({
    id: 'w60315',
    name: '말풍선 대화를 보고 하루에 준 양 구하기',
    pages: [31, 32],
    level: 4,
    gen(R) {
      const kids = [
        { name: '예나', role: 'girl' },
        { name: '성준', role: 'boy' },
        { name: '지우', role: 'girl' },
        { name: '도윤', role: 'boy' },
        { name: '서연', role: 'girl' },
        { name: '민준', role: 'boy' }
      ];
      const kid = R.pick(kids);
      const pets = ['강아지 사료', '고양이 사료', '토끼 먹이', '햄스터 먹이'];
      const pet = R.pick(pets);
      const periods = [
        { word: '일주일', days: 7 },
        { word: '이주일', days: 14 },
        { word: '삼주일', days: 21 }
      ];
      const per = R.pick(periods);
      const q = R.int(2, 6);
      const n = q * per.days;
      const dList = [];
      for (let d = q + 1; d <= 19; d++) if (H.gcd(n, d) === 1 && H.gcd(q, d) === 1) dList.push(d);
      const d = R.pick(dList.length ? dList : [11]);

      const [cn, cd] = reduceF(q, d);
      const correct = '$\\frac{' + cn + '}{' + cd + '}\\text{ kg}$';
      const wrongs = [
        fmtFracUnit(n, d * per.days + 1, '\\text{kg}', false),
        fmtFracUnit(cn + 1, cd, '\\text{kg}', false),
        fmtFracUnit(cn, cd * 7, '\\text{kg}', false),
        fmtFracUnit(n, d, '\\text{kg}', false),
        fmtFracUnit(cd, cn, '\\text{kg}', false)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: kid.name + H.josa(kid.name, '은는') + ' 하루에 ' + pet + H.josa(pet, '을를') + ' 몇 $\\text{kg}$씩 주었는지 고르세요.',
        figure: {
          tool: 'drawSceneGeoE160H',
          input: {
            mode: 'kidsTalk',
            kids: [{
              name: kid.name,
              role: kid.role,
              text: pet + ' ' + n + '/' + d + ' kg을 ' + per.word + ' 동안 남김없이 똑같이 나누어 주었어.'
            }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: per.word + '은 $' + per.days + '$일이므로 $\\frac{' + n + '}{' + d + '} \\div ' + per.days + ' = \\frac{' + cn + '}{' + cd + '}(\\text{kg})$이다.'
      };
    }
  });

  // 묶음 16 (번호 33, 34) - 4단계: 대분수 ÷ 자연수를 두 가지 방법으로 계산하기
  T.push({
    id: 'w60316',
    name: '(대분수) ÷ (자연수)를 두 가지 방법으로 계산하기',
    pages: [33, 34],
    level: 4,
    gen(R) {
      const type = R.int(0, 1);
      if (type === 0) {
        // 번호 33 꼴: 가분수 분자가 자연수의 배수인 경우
        let d, k, qList;
        do {
          d = R.int(3, 9);
          k = R.int(2, 6);
          qList = [];
          for (let q = 1; q < d; q++) if (H.gcd(q, d) === 1 && q * k > d && (q * k) % d !== 0) qList.push(q);
        } while (!qList.length);
        const q = R.pick(qList);
        const imp = q * k;
        const w = Math.floor(imp / d);
        const rem = imp % d;

        // ㉠ = imp, ㉡ = q, ㉢ = k
        const correct = '㉠ $' + imp + '$, ㉡ $' + q + '$, ㉢ $' + k + '$';
        const wrongs = [
          '㉠ $' + imp + '$, ㉡ $' + imp + '$, ㉢ $' + k + '$',
          '㉠ $' + (w * d) + '$, ㉡ $' + q + '$, ㉢ $' + k + '$',
          '㉠ $' + imp + '$, ㉡ $' + q + '$, ㉢ $' + d + '$',
          '㉠ $' + q + '$, ㉡ $' + imp + '$, ㉢ $' + k + '$',
          '㉠ $' + imp + '$, ㉡ $' + (q + 1) + '$, ㉢ $' + k + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '$' + w + '\\frac{' + rem + '}{' + d + '} \\div ' + k + '$을 두 가지 방법으로 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawFracDivEqE203H',
            input: {
              mode: 'steps',
              boxed: true,
              lines: [
                '(1) M(' + w + ',' + rem + ',' + d + ') ÷ ' + k + ' = F([㉠],' + d + ') ÷ ' + k + ' = F([㉠] ÷ ' + k + ',' + d + ') = F([㉡],' + d + ')',
                '(2) M(' + w + ',' + rem + ',' + d + ') ÷ ' + k + ' = F([㉠],' + d + ') ÷ ' + k + ' = F([㉠],' + d + ') × F(1,[㉢]) = F([㉡],' + d + ')'
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + w + '\\frac{' + rem + '}{' + d + '} = \\frac{' + imp + '}{' + d + '}$이므로 ㉠은 $' + imp + '$, ㉡은 $' + imp + ' \\div ' + k + ' = ' + q + '$, ㉢은 $' + k + '$이다.'
        };
      } else {
        // 번호 34 꼴: 가분수 분자가 자연수의 배수가 아닌 경우
        const d = R.int(3, 8);
        const w = R.int(1, 3);
        const remList = [];
        for (let r = 1; r < d; r++) if (H.gcd(r, d) === 1) remList.push(r);
        const rem = R.pick(remList);
        const imp = w * d + rem;
        const kList = [];
        for (let k = 2; k <= 5; k++) if (imp % k !== 0 && H.gcd(imp, k) === 1) kList.push(k);
        const k = R.pick(kList.length ? kList : [3]);

        // ㉠ = d * k, ㉡ = imp, ㉢ = k
        const a = d * k, b = imp, c = k;
        const correct = '㉠ $' + a + '$, ㉡ $' + b + '$, ㉢ $' + c + '$';
        const wrongs = [
          '㉠ $' + a + '$, ㉡ $' + (b * k) + '$, ㉢ $' + c + '$',
          '㉠ $' + d + '$, ㉡ $' + b + '$, ㉢ $' + c + '$',
          '㉠ $' + a + '$, ㉡ $' + b + '$, ㉢ $' + d + '$',
          '㉠ $' + b + '$, ㉡ $' + a + '$, ㉢ $' + c + '$',
          '㉠ $' + (a + d) + '$, ㉡ $' + b + '$, ㉢ $' + c + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '$' + w + '\\frac{' + rem + '}{' + d + '} \\div ' + k + '$을 두 가지 방법으로 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawFracDivEqE203H',
            input: {
              mode: 'steps',
              boxed: true,
              lines: [
                '(1) M(' + w + ',' + rem + ',' + d + ') ÷ ' + k + ' = F(' + imp + ',' + d + ') ÷ ' + k + ' = F(' + (imp * k) + ',[㉠]) ÷ ' + k + ' = F([㉡],[㉠])',
                '(2) M(' + w + ',' + rem + ',' + d + ') ÷ ' + k + ' = F(' + imp + ',' + d + ') ÷ ' + k + ' = F(' + imp + ',' + d + ') × F(1,[㉢]) = F([㉡],[㉠])'
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '분모와 분자에 $' + k + '$을 곱하거나 $\\times \\frac{1}{' + k + '}$로 고쳐 계산하면 ㉠은 $' + a + '$, ㉡은 $' + b + '$, ㉢은 $' + c + '$이다.'
        };
      }
    }
  });

  // 묶음 17 (번호 35, 36) - 4단계: (대분수) ÷ (자연수) 계산하기 (몫이 진분수)
  T.push({
    id: 'w60317',
    name: '(대분수) ÷ (자연수) 계산하기 (2)',
    pages: [35, 36],
    level: 4,
    gen(R) {
      const d = R.int(3, 11);
      const w = R.int(1, 7);
      const remList = [];
      for (let r = 1; r < d; r++) if (H.gcd(r, d) === 1) remList.push(r);
      const rem = R.pick(remList);
      const imp = w * d + rem;
      const k = R.int(w + 1, w + 6);

      const [cn, cd] = reduceF(imp, d * k);
      const correct = '$\\frac{' + cn + '}{' + cd + '}$';
      const wrongs = [
        fmtFrac(imp * k, d, false),
        fmtFrac(cn + 1, cd, false),
        fmtFrac(rem, d * k, false),
        fmtFrac(w * d + rem, d, false),
        fmtFrac(cd, cn, false)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫을 기약분수로 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE171H',
          input: { mode: 'box', lines: ['M(' + w + ',' + rem + ',' + d + ') ÷ ' + k], boxed: true, align: 'center' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w + '\\frac{' + rem + '}{' + d + '} \\div ' + k + ' = \\frac{' + imp + '}{' + d + '} \\times \\frac{1}{' + k + '} = \\frac{' + cn + '}{' + cd + '}$이다.'
      };
    }
  });

  // 묶음 18 (번호 37, 38) - 4단계: (대분수) ÷ (자연수) 실생활 문장제
  T.push({
    id: 'w60318',
    name: '(대분수) ÷ (자연수) 실생활 문장제',
    pages: [37, 38],
    level: 4,
    gen(R) {
      const scenes = [
        { text: (w, r, d, k) => '$' + w + '\\frac{' + r + '}{' + d + '}\\text{ L}$의 우유를 $' + k + '$사람이 똑같이 나누어 마셨습니다. 한 사람이 몇 $\\text{L}$의 우유를 마셨는지 기약분수로 나타낸 것을 고르세요.', unit: 'L' },
        { text: (w, r, d, k) => '혜주는 $' + w + '\\frac{' + r + '}{' + d + '}\\text{ L}$의 약수를 크기가 같은 $' + k + '$개의 병에 똑같이 나누어 담으려고 합니다. 병 한 개에 약수는 몇 $\\text{L}$씩 들어가겠는지 기약분수로 나타낸 것을 고르세요.', unit: 'L' },
        { text: (w, r, d, k) => '$' + w + '\\frac{' + r + '}{' + d + '}\\text{ kg}$의 감자를 상자 $' + k + '$개에 똑같이 나누어 담았습니다. 상자 한 개에 담은 감자는 몇 $\\text{kg}$인지 기약분수로 나타낸 것을 고르세요.', unit: 'kg' },
        { text: (w, r, d, k) => '길이가 $' + w + '\\frac{' + r + '}{' + d + '}\\text{ m}$인 색테이프를 $' + k + '$명이 똑같이 나누어 가졌습니다. 한 사람이 가진 색테이프는 몇 $\\text{m}$인지 기약분수로 나타낸 것을 고르세요.', unit: 'm' }
      ];
      const sc = R.pick(scenes);
      const d = R.int(3, 9);
      const w = R.int(2, 7);
      const remList = [];
      for (let r = 1; r < d; r++) if (H.gcd(r, d) === 1) remList.push(r);
      const r = R.pick(remList);
      const imp = w * d + r;
      const k = R.int(w + 1, w + 5);

      const [cn, cd] = reduceF(imp, d * k);
      const correct = '$\\frac{' + cn + '}{' + cd + '}\\text{ ' + sc.unit + '}$';
      const wrongs = [
        fmtFracUnit(cn + 1, cd, '\\text{' + sc.unit + '}', false),
        fmtFracUnit(r, d * k, '\\text{' + sc.unit + '}', false),
        fmtFracUnit(imp, d, '\\text{' + sc.unit + '}', false),
        fmtFracUnit(cd, cn, '\\text{' + sc.unit + '}', false),
        fmtFracUnit(cn, cd + d, '\\text{' + sc.unit + '}', false)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: sc.text(w, r, d, k),
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w + '\\frac{' + r + '}{' + d + '} \\div ' + k + ' = \\frac{' + imp + '}{' + d + '} \\times \\frac{1}{' + k + '} = \\frac{' + cn + '}{' + cd + '}(' + sc.unit + ')$이다.'
      };
    }
  });

  // 묶음 19 (번호 39, 40) - 4단계: 대분수를 가분수로 고치지 않고 분자만 나눈 잘못된 계산 바르게 고치기
  T.push({
    id: 'w60319',
    name: '잘못 계산한 식을 바르게 계산하기 (2)',
    pages: [39, 40],
    level: 4,
    gen(R) {
      const k = R.int(2, 5);
      const q = R.int(1, 4);
      const r = q * k;
      const dList = [];
      for (let d = r + 1; d <= r + 9; d++) if (H.gcd(r, d) === 1) dList.push(d);
      const d = R.pick(dList);
      const w = R.int(1, 4);
      const imp = w * d + r;

      const [cn, cd] = reduceF(imp, d * k);
      const correct = fmtFrac(cn, cd, true);
      const wrongs = [
        '$' + w + '\\frac{' + q + '}{' + d + '}$',
        fmtFrac(cn, cd, false) === correct ? fmtFrac(cn + 1, cd, true) : fmtFrac(cn + d, cd, true),
        fmtFrac(imp, d, true),
        fmtFrac(r, d * k, false),
        fmtFrac(cd, cn, true)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음에서 잘못 계산한 곳을 찾아 바르게 계산한 것을 고르세요.',
        figure: {
          tool: 'drawFracDivEqE203H',
          input: {
            mode: 'wrongFix',
            wrong: 'M(' + w + ',' + r + ',' + d + ') ÷ ' + k + ' = ' + w + ' F(' + r + ' ÷ ' + k + ',' + d + ') = M(' + w + ',' + q + ',' + d + ')',
            prob: 'M(' + w + ',' + r + ',' + d + ') ÷ ' + k
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '대분수를 가분수로 바꾸어 계산하면 $' + w + '\\frac{' + r + '}{' + d + '} \\div ' + k + ' = \\frac{' + imp + '}{' + d + '} \\times \\frac{1}{' + k + '} = \\frac{' + cn + '}{' + cd + '}$이므로 ' + correct + '이다.'
      };
    }
  });

  // 묶음 20 (번호 41, 42) - 3단계: (진분수)÷(자연수)의 계산 과정과 결과 연결하기 (선 잇기 변형)
  T.push({
    id: 'w60320',
    name: '(진분수) ÷ (자연수)를 알맞은 계산식과 짝 짓기',
    pages: [41, 42],
    level: 3,
    gen(R) {
      const d = R.int(4, 11);
      const k1 = R.int(2, 4);
      const q1 = R.int(1, Math.max(1, Math.floor((d - 1) / k1)));
      const n1 = q1 * k1; // 분자가 k1의 배수

      let n2 = R.int(1, d - 1);
      let k2 = R.int(2, 6);
      while (n2 % k2 === 0) {
        k2 = R.int(2, 6);
      }

      const mode = R.int(0, 1);
      if (mode === 0) {
        // 분자가 자연수의 배수인 나눗셈과 같은 식 고르기
        const correct = '$\\frac{' + n1 + ' \\div ' + k1 + '}{' + d + '}$';
        const wrongs = [
          '$\\frac{' + n1 + '}{' + d + ' \\div ' + k1 + '}$',
          '$\\frac{' + (n1 + 1) + '}{' + d + '}$',
          '$\\frac{' + n1 + '}{' + (d + 3) + '}$',
          '$\\frac{' + (d + 1) + '}{' + n1 + '} \\times \\frac{1}{' + k1 + '}$',
          '$\\frac{' + n1 + '}{' + (d + k1) + '}$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '다음 나눗셈을 바르게 나타낸 식을 고르세요.',
          figure: {
            tool: 'drawFracBoxE171H',
            input: { mode: 'box', lines: ['F(' + n1 + ',' + d + ') ÷ ' + k1], boxed: true, align: 'center' }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '분자 $' + n1 + '$' + H.josa(n1, '이가') + ' $' + k1 + '$' + H.josa(k1, '으로') + ' 나누어떨어지므로 $\\frac{' + n1 + '}{' + d + '} \\div ' + k1 + ' = \\frac{' + n1 + ' \\div ' + k1 + '}{' + d + '}$이다.'
        };
      } else {
        // 곱셈으로 바꾼 식 고르기
        const correct = '$\\frac{' + n2 + '}{' + d + '} \\times \\frac{1}{' + k2 + '}$';
        const wrongs = [
          '$\\frac{' + n2 + '}{' + d + '} \\times ' + k2 + '$',
          '$\\frac{' + (d + 1) + '}{' + n2 + '} \\times \\frac{1}{' + k2 + '}$',
          '$\\frac{' + (n2 + 1) + '}{' + d + '} \\times \\frac{1}{' + k2 + '}$',
          '$\\frac{' + n2 + '}{' + (d + 3) + '} \\times ' + k2 + '$',
          '$\\frac{' + n2 + '}{' + d + '} \\times \\frac{1}{' + (k2 + 1) + '}$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '다음 나눗셈을 곱셈으로 바르게 나타낸 식을 고르세요.',
          figure: {
            tool: 'drawFracBoxE171H',
            input: { mode: 'box', lines: ['F(' + n2 + ',' + d + ') ÷ ' + k2], boxed: true, align: 'center' }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '$\\frac{' + n2 + '}{' + d + '} \\div ' + k2 + ' = \\frac{' + n2 + '}{' + d + '} \\times \\frac{1}{' + k2 + '}$이다.'
        };
      }
    }
  });

  // 묶음 21 & 묶음 22 (번호 43, 44) - 2단계: 1 ÷ (자연수)를 분수로 나타내기 (형식·수 범위·단계가 완전히 같으므로 통합)
  T.push({
    id: 'w60321',
    name: '1 ÷ (자연수)의 몫을 분수로 나타내기',
    pages: [43, 44],
    level: 2,
    gen(R) {
      const b = R.int(3, 55);
      const correct = '$\\frac{1}{' + b + '}$';
      const wrongs = [
        '$' + b + '$',
        '$\\frac{' + b + '}{1}$',
        '$\\frac{1}{' + (b + 1) + '}$',
        '$\\frac{1}{' + (b - 1) + '}$',
        '$\\frac{2}{' + b + '}$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫을 분수로 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE181H',
          input: { lines: ['1 ÷ ' + b], boxed: true, align: 'center' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$1 \\div ' + b + ' = \\frac{1}{' + b + '}$이다.'
      };
    }
  });

  // 묶음 23 (번호 45) - 2단계: (진분수) ÷ (자연수) (약분이 있는 곱셈 변환)
  T.push({
    id: 'w60322',
    name: '(진분수) ÷ (자연수) 계산하기 (약분하여 기약분수로 나타내기)',
    pages: [45],
    level: 2,
    gen(R) {
      const g = R.int(2, 7);
      const nMult = R.int(1, 3);
      const kMult = R.int(2, 5);
      const n = g * nMult;
      const k = g * kMult;
      const dList = [];
      for (let d = n + 1; d <= n + 12; d++) if (H.gcd(n, d) === 1) dList.push(d);
      const d = R.pick(dList);

      const [cn, cd] = reduceF(n, d * k);
      const correct = '$\\frac{' + cn + '}{' + cd + '}$';
      const wrongs = [
        fmtFrac(n * k, d, false),
        fmtFrac(cn + 1, cd, false),
        fmtFrac(cn, d, false),
        fmtFrac(cd, cn, false),
        fmtFrac(cn, cd + d, false)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈을 계산하여 기약분수로 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE171H',
          input: { mode: 'box', lines: ['F(' + n + ',' + d + ') ÷ ' + k], boxed: true, align: 'center' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n + '}{' + d + '} \\div ' + k + ' = \\frac{' + n + '}{' + d + '} \\times \\frac{1}{' + k + '} = \\frac{' + cn + '}{' + cd + '}$이다.'
      };
    }
  });

  // 묶음 24 (번호 46) - 3단계: (대분수) ÷ (자연수)의 몫 구하기
  T.push({
    id: 'w60323',
    name: '(대분수) ÷ (자연수)의 몫 구하기',
    pages: [46],
    level: 3,
    gen(R) {
      const d = R.int(3, 10);
      const w = R.int(1, 5);
      const remList = [];
      for (let r = 1; r < d; r++) if (H.gcd(r, d) === 1) remList.push(r);
      const r = R.pick(remList);
      const imp = w * d + r;
      const k = R.int(w + 1, w + 5);

      const [cn, cd] = reduceF(imp, d * k);
      const correct = '$\\frac{' + cn + '}{' + cd + '}$';
      const wrongs = [
        fmtFrac(r, d * k, false),
        fmtFrac(cn + 1, cd, false),
        fmtFrac(imp * k, d, false),
        fmtFrac(cd, cn, false),
        fmtFrac(cn, cd + k, false)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫을 기약분수로 구한 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE171H',
          input: { mode: 'box', lines: ['M(' + w + ',' + r + ',' + d + ') ÷ ' + k], boxed: true, align: 'center' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w + '\\frac{' + r + '}{' + d + '} \\div ' + k + ' = \\frac{' + imp + '}{' + d + '} \\times \\frac{1}{' + k + '} = \\frac{' + cn + '}{' + cd + '}$이다.'
      };
    }
  });

  // 묶음 25 (번호 47, 48) - 3단계: 나누어지는 대분수가 같을 때 몫이 가장 큰 것 고르기
  T.push({
    id: 'w60324',
    name: '나누어지는 수가 같을 때 몫의 크기 비교하기 (2)',
    pages: [47, 48],
    level: 3,
    gen(R) {
      const w = R.int(2, 9);
      const d = R.int(4, 15);
      const nList = [];
      for (let i = 1; i < d; i++) if (H.gcd(i, d) === 1) nList.push(i);
      const n = R.pick(nList);
      const startK = R.int(2, 7);
      const askLargest = R.int(0, 1) === 0;
      const ks = [startK, startK + 1, startK + 2, startK + 3, startK + 4];
      const ansK = askLargest ? ks[0] : ks[4];

      const fmt = (k) => '$' + w + '\\frac{' + n + '}{' + d + '} \\div ' + k + '$';
      const correct = fmt(ansK);
      const wrongs = ks.filter(k => k !== ansK).map(fmt);
      wrongs.push(fmt(startK + 5));
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 중 몫이 가장 ' + (askLargest ? '큰' : '작은') + ' 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '나누어지는 수가 같을 때 나누는 수가 ' + (askLargest ? '작을수록 몫이 크므로' : '클수록 몫이 작으므로') + ' ' + correct + '의 몫이 가장 ' + (askLargest ? '크다.' : '작다.')
      };
    }
  });

  // 묶음 26 (번호 49, 50) - 4단계: 몫이 1보다 큰 (자연수)÷(자연수) 문장제 (식탁 위 빵 나누기 그림 포함)
  T.push({
    id: 'w60325',
    name: '똑같이 나누는 나눗셈의 몫을 분수로 나타내기 (2)',
    pages: [49, 50],
    level: 4,
    gen(R) {
      const useBreadScene = R.int(0, 1) === 0;
      if (useBreadScene) {
        const people = R.int(3, 6);
        const breadsList = [];
        for (let b = people + 1; b <= 11; b++) if (H.gcd(b, people) === 1) breadsList.push(b);
        const breads = R.pick(breadsList);
        const w = Math.floor(breads / people);
        const rem = breads % people;

        const correct = '$' + w + '\\frac{' + rem + '}{' + people + '}$개';
        const wrongs = [
          '$\\frac{' + people + '}{' + breads + '}$개',
          '$' + w + '\\frac{' + (rem === 1 ? 2 : rem - 1) + '}{' + people + '}$개',
          '$' + (w + 1) + '\\frac{' + rem + '}{' + people + '}$개',
          '$\\frac{1}{' + people + '}$개',
          '$' + rem + '\\frac{' + w + '}{' + people + '}$개'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '빵 $' + breads + '$개를 $' + people + '$명이 똑같이 나누어 먹으려고 합니다. 한 사람이 먹을 수 있는 빵은 몇 개인지 대분수로 나타낸 것을 고르세요.',
          figure: {
            tool: 'drawDivSceneE197H',
            input: { mode: 'tableBreads', people, breads, seed: 'bread-' + breads + '-' + people }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + breads + ' \\div ' + people + ' = \\frac{' + breads + '}{' + people + '} = ' + w + '\\frac{' + rem + '}{' + people + '}$(개)이다.'
        };
      } else {
        const items = [
          { item: '우유', unit: 'L', container: '병', cUnit: '병에' },
          { item: '주스', unit: 'L', container: '병', cUnit: '병에' },
          { item: '쌀', unit: 'kg', container: '자루', cUnit: '자루에' },
          { item: '밀가루', unit: 'kg', container: '봉지', cUnit: '봉지에' }
        ];
        const sc = R.pick(items);
        const b = R.int(3, 8);
        const w = R.int(1, 4);
        const remList = [];
        for (let r = 1; r < b; r++) if (H.gcd(r, b) === 1) remList.push(r);
        const rem = R.pick(remList);
        const a = w * b + rem;

        const correct = '$' + w + '\\frac{' + rem + '}{' + b + '}\\text{ ' + sc.unit + '}$';
        const wrongs = [
          '$\\frac{' + b + '}{' + a + '}\\text{ ' + sc.unit + '}$',
          '$' + w + '\\frac{' + (rem === 1 ? 2 : rem - 1) + '}{' + b + '}\\text{ ' + sc.unit + '}$',
          '$' + (w + 1) + '\\frac{' + rem + '}{' + b + '}\\text{ ' + sc.unit + '}$',
          '$\\frac{1}{' + b + '}\\text{ ' + sc.unit + '}$',
          '$' + rem + '\\frac{' + w + '}{' + b + '}\\text{ ' + sc.unit + '}$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: sc.item + ' $' + a + '\\text{ ' + sc.unit + '}$를 $' + b + '$' + sc.cUnit + ' 똑같이 나누어 담았습니다. 한 ' + sc.container + '에 담은 ' + sc.item + H.josa(sc.item, '은는') + ' 몇 $\\text{' + sc.unit + '}$인지 대분수로 나타낸 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + a + ' \\div ' + b + ' = \\frac{' + a + '}{' + b + '} = ' + w + '\\frac{' + rem + '}{' + b + '}(' + sc.unit + ')$이다.'
        };
      }
    }
  });

  // 묶음 27 (번호 51) - 4단계: 둘레가 같은 두 정다각형에서 한 변의 길이 구하기
  T.push({
    id: 'w60326',
    name: '둘레가 같은 정다각형의 한 변의 길이 구하기',
    pages: [51],
    level: 4,
    gen(R) {
      const polyNames = { 3: '정삼각형', 4: '정사각형', 5: '정오각형', 6: '정육각형' };
      const pairs = [
        [4, 5], [4, 6], [3, 5], [3, 4], [5, 6], [6, 5], [5, 4]
      ];
      const [s1, s2] = R.pick(pairs);
      const name1 = polyNames[s1];
      const name2 = polyNames[s2];

      const d = R.int(2, 7);
      const w = R.int(2, 8);
      const remList = [];
      for (let r = 1; r < d; r++) if (H.gcd(r, d) === 1) remList.push(r);
      const r = R.pick(remList);
      const imp1 = w * d + r;

      // 둘레 = imp1 * s1 / d, 두 번째 다각형의 한 변 = (imp1 * s1) / (d * s2)
      const [cn, cd] = reduceF(imp1 * s1, d * s2);
      const [pN, pD] = reduceF(imp1 * s1, d);
      const perimTex = fmtFrac(pN, pD, true);
      const correct = fmtFracUnit(cn, cd, '\\text{cm}', true);
      const wrongs = [
        fmtFracUnit(imp1, d * s2, '\\text{cm}', true),
        fmtFracUnit(cn + cd, cd, '\\text{cm}', true),
        fmtFracUnit(cn + 1, cd, '\\text{cm}', true),
        fmtFracUnit(imp1 * s2, d * s1, '\\text{cm}', true),
        fmtFracUnit(pN, pD, '\\text{cm}', true)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: name1 + '과 ' + name2 + '의 둘레는 같습니다. ' + name2 + '의 한 변은 몇 $\\text{cm}$인지 기약분수로 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawPolyEqualPerimw603',
          input: {
            leftSides: s1,
            rightSides: s2,
            sideLabel: 'M(' + w + ',' + r + ',' + d + ') cm'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: name1 + '의 둘레는 $' + w + '\\frac{' + r + '}{' + d + '} \\times ' + s1 + ' = ' + perimTex.replace(/\$/g, '') + '\\text{ cm}$이므로 ' + name2 + '의 한 변의 길이는 $' + perimTex.replace(/\$/g, '') + ' \\div ' + s2 + ' = ' + correct.replace(/\$/g, '') + '$이다.'
      };
    }
  });

  return {
    unit: 'w603',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w603',e)}}
