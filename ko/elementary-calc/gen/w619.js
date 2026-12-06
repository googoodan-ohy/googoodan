// ---- w619
if(!CALLS['w619']){CALLS['w619']=1;try{
/**
 * drawTapeComparew619(input) : 가·나 두 테이프의 길이를 위아래로 비교하는 그림을 그린다.
 * 필드:
 *  - topLabel: string (위 테이프 기호, 예: '가')
 *  - botLabel: string (아래 테이프 기호, 예: '나')
 *  - topLen: string (위 테이프 길이, 토큰 F(분자,분모), M(자연수,분자,분모) 사용, 예: 'M(1,3,5) m')
 *  - botLen: string (아래 테이프 길이, 예: 'F(4,7) m')
 *  - ratio?: number (아래 테이프 폭 비율 0.25~0.8, 기본 0.45)
 * 예시: { topLabel:'가', botLabel:'나', topLen:'M(1,3,5) m', botLen:'F(4,7) m', ratio:0.45 }
 */
function drawTapeComparew619(input) {
  const topLabel = input.topLabel || '가';
  const botLabel = input.botLabel || '나';
  const topLen = String(input.topLen || '');
  const botLen = String(input.botLen || '');
  const ratio = Math.max(0.28, Math.min(0.78, Number(input.ratio) || 0.45));
  const W = 320, H = 156;
  const x0 = 44, fullW = 252, botW = Math.round(fullW * ratio);

  function renderTokenExpr(str, cx, cy) {
    const mMix = str.match(/M\((\d+),(\d+),(\d+)\)\s*(.*)/);
    if (mMix) {
      const w = mMix[1], n = mMix[2], d = mMix[3], unit = mMix[4] || '';
      return '<g transform="translate(' + cx + ',' + cy + ')" fill="#1B3A5B" font-family="sans-serif">' +
        '<text x="-22" y="5" font-size="15" text-anchor="end">' + w + '</text>' +
        '<text x="-11" y="-4" font-size="13" text-anchor="middle">' + n + '</text>' +
        '<line x1="-19" y1="0" x2="-3" y2="0" stroke="#1B3A5B" stroke-width="1.3"/>' +
        '<text x="-11" y="13" font-size="13" text-anchor="middle">' + d + '</text>' +
        '<text x="2" y="5" font-size="15" text-anchor="start">' + unit + '</text>' +
      '</g>';
    }
    const mFrac = str.match(/F\((\d+),(\d+)\)\s*(.*)/);
    if (mFrac) {
      const n = mFrac[1], d = mFrac[2], unit = mFrac[3] || '';
      return '<g transform="translate(' + cx + ',' + cy + ')" fill="#1B3A5B" font-family="sans-serif">' +
        '<text x="-8" y="-4" font-size="13" text-anchor="middle">' + n + '</text>' +
        '<line x1="-16" y1="0" x2="0" y2="0" stroke="#1B3A5B" stroke-width="1.3"/>' +
        '<text x="-8" y="13" font-size="13" text-anchor="middle">' + d + '</text>' +
        '<text x="5" y="5" font-size="15" text-anchor="start">' + unit + '</text>' +
      '</g>';
    }
    return '<text x="' + cx + '" y="' + (cy + 5) + '" font-size="15" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">' + str + '</text>';
  }

  function arcPath(x1, x2, yBase) {
    const mid = (x1 + x2) / 2;
    const gap = 30;
    return '<path d="M ' + x1 + ' ' + yBase + ' Q ' + ((x1 + mid - gap) / 2) + ' ' + (yBase - 18) + ' ' + (mid - gap) + ' ' + (yBase - 14) + '" fill="none" stroke="#ED764B" stroke-width="1.5" stroke-dasharray="3,2"/>' +
      '<path d="M ' + (mid + gap) + ' ' + (yBase - 14) + ' Q ' + ((x2 + mid + gap) / 2) + ' ' + (yBase - 18) + ' ' + x2 + ' ' + yBase + '" fill="none" stroke="#ED764B" stroke-width="1.5" stroke-dasharray="3,2"/>';
  }

  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  // 위 테이프
  svg += '<circle cx="22" cy="54" r="11" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>';
  svg += '<text x="22" y="59" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">' + topLabel + '</text>';
  svg += arcPath(x0, x0 + fullW, 42);
  svg += renderTokenExpr(topLen, x0 + fullW / 2, 24);
  svg += '<rect x="' + x0 + '" y="44" width="' + fullW + '" height="20" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.6"/>';

  // 아래 테이프
  svg += '<circle cx="22" cy="128" r="11" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>';
  svg += '<text x="22" y="133" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">' + botLabel + '</text>';
  svg += arcPath(x0, x0 + botW, 116);
  svg += renderTokenExpr(botLen, x0 + botW / 2, 98);
  svg += '<rect x="' + x0 + '" y="118" width="' + botW + '" height="20" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';

  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawTapeComparew619: function (input) { return drawTapeComparew619(input); }
};

REGISTER((function (H) {
  // FIXQ: 수식 밖 분수·\, 간격·=$ 꼴 보정 (검증 병렬 B)
  function FIXQ(q) {
    const fx = s => {
      if (typeof s !== 'string') return s;
      s = s.replace(/\\,\\text\{ ?/g, '\\text{ ').replace(/\\,/g, ' ').replace(/\\;/g, ' ').replace(/\\!/g, '');
      s = s.replace(/=\$ (\d*(?:\\frac\{\d+\}\{\d+\})?)/g, '= $1$');
      const p = s.split('$');
      if (p.length % 2 === 1) for (let i = 0; i < p.length; i += 2) p[i] = p[i].replace(/(\d*\\frac\{\d+\}\{\d+\})/g, '$$$1$$');
      return p.join('$');
    };
    q.question = fx(q.question); q.solution = fx(q.solution);
    if (q.choices) q.choices = q.choices.map(fx);
    return q;
  }

  const T = [];

  function texMix(n, d) {
    const g = H.gcd(n, d) || 1;
    n /= g; d /= g;
    if (d === 1) return String(n);
    if (n < d) return '\\frac{' + n + '}{' + d + '}';
    const w = Math.floor(n / d), r = n % d;
    return w + '\\frac{' + r + '}{' + d + '}';
  }

  function tokMix(n, d) {
    const g = H.gcd(n, d) || 1;
    n /= g; d /= g;
    if (d === 1) return String(n);
    if (n < d) return 'F(' + n + ',' + d + ')';
    const w = Math.floor(n / d), r = n % d;
    return 'M(' + w + ',' + r + ',' + d + ')';
  }

  // 묶음 1 (문항 1, 2) - 분모가 다른 진분수의 나눗셈 문장제 (몫이 자연수)
  T.push({
    id: 'w61901',
    name: '분모가 다른 분수의 나눗셈 문장제 (몫이 자연수)',
    pages: [1, 2],
    level: 4,
    gen(R) {
      const d1 = R.pick([2, 3, 4, 5, 6]);
      const k = R.int(2, 5);
      const d2 = d1 * k;
      const a = R.int(1, d1 - 1);
      const num1 = a * k;
      const divs = H.divisors(num1).filter(x => x < num1 && H.gcd(x, d2) === 1);
      const b = divs.length ? R.pick(divs) : 1;
      const ans = num1 / b;
      const f1 = '\\frac{' + a + '}{' + d1 + '}';
      const f2 = '\\frac{' + b + '}{' + d2 + '}';
      const scenes = [
        {
          q: '냉장고에 ' + R.pick(['포도 주스', '오렌지 주스', '우유', '매실차', '식혜']) + '가 $' + f1 + '\\text{ L}$ 있습니다. 하루에 $' + f2 + '\\text{ L}$씩 마신다면 며칠 동안 마실 수 있는지 구하세요.',
          unit: '일'
        },
        {
          q: R.pick(['빵', '쿠키', '머핀', '도넛', '호떡']) + ' 한 개를 만드는 데 밀가루가 $' + f2 + '\\text{ kg}$ 필요합니다. 밀가루 $' + f1 + '\\text{ kg}$으로 몇 개를 만들 수 있는지 구하세요.',
          unit: '개'
        },
        {
          q: '길이가 $' + f1 + '\\text{ m}$인 색 테이프를 한 사람에게 $' + f2 + '\\text{ m}$씩 나누어 주려고 합니다. 몇 명에게 나누어 줄 수 있는지 구하세요.',
          unit: '명'
        }
      ];
      const sc = R.pick(scenes);
      return {
        question: sc.q,
        answer: ans,
        solution: '$' + f1 + ' \\div ' + f2 + ' = \\frac{' + num1 + '}{' + d2 + '} \\div ' + f2 + ' = ' + num1 + ' \\div ' + b + ' = ' + ans + '$(' + sc.unit + ')이다.'
      };
    }
  });

  // 묶음 2 (문항 3, 4) - □ × (분수) = (분수)에서 □ 구하기
  T.push({
    id: 'w61902',
    name: '곱셈식에서 빈칸에 알맞은 자연수 구하기',
    pages: [3, 4],
    level: 4,
    gen(R) {
      const ans = R.int(2, 7);
      const d2 = R.int(4, 11);
      const c = R.int(1, d2 - 1);
      if (H.gcd(c, d2) !== 1) return this.gen(R);
      const d1 = d2 * ans;
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: ['[□] × F(' + c + ',' + d1 + ') = F(' + c + ',' + d2 + ')'],
            boxed: true,
            align: 'center'
          }
        },
        answer: ans,
        solution: '$\\text{□} = \\frac{' + c + '}{' + d2 + '} \\div \\frac{' + c + '}{' + d1 + '} = \\frac{' + (c * ans) + '}{' + d1 + '} \\div \\frac{' + c + '}{' + d1 + '} = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 3 (문항 5, 6) - 분수의 나눗셈을 곱셈식으로 나타내기
  T.push({
    id: 'w61903',
    name: '분수의 나눗셈을 곱셈식으로 나타내기',
    pages: [5, 6],
    level: 3,
    gen(R) {
      const b = R.int(3, 13);
      const a = R.int(1, b - 1);
      const d = R.int(3, 15);
      const c = R.int(2, d - 1);
      if (b === d || H.gcd(a, b) !== 1 || H.gcd(c, d) !== 1) return this.gen(R);
      const correct = '㉠ $' + c + '$, ㉡ $' + d + '$, ㉢ $' + d + '$, ㉣ $' + c + '$';
      const wrongs = [
        '㉠ $' + d + '$, ㉡ $' + c + '$, ㉢ $' + c + '$, ㉣ $' + d + '$',
        '㉠ $' + c + '$, ㉡ $' + d + '$, ㉢ $' + c + '$, ㉣ $' + d + '$',
        '㉠ $' + d + '$, ㉡ $' + c + '$, ㉢ $' + d + '$, ㉣ $' + c + '$',
        '㉠ $' + a + '$, ㉡ $' + b + '$, ㉢ $' + d + '$, ㉣ $' + c + '$',
        '㉠ $' + c + '$, ㉡ $' + b + '$, ㉢ $' + b + '$, ㉣ $' + c + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '분수의 나눗셈을 곱셈식으로 나타내려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: ['F(' + a + ',' + b + ') ÷ F(' + c + ',' + d + ') = F(' + a + ',' + b + ') × F(1,[㉠]) × [㉡] = F(' + a + ',' + b + ') × F([㉢],[㉣])'],
            boxed: true,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + a + '}{' + b + '} \\div \\frac{' + c + '}{' + d + '} = \\frac{' + a + '}{' + b + '} \\times \\frac{1}{' + c + '} \\times ' + d + ' = \\frac{' + a + '}{' + b + '} \\times \\frac{' + d + '}{' + c + '}$이므로 ㉠ $' + c + '$, ㉡ $' + d + '$, ㉢ $' + d + '$, ㉣ $' + c + '$이다.'
      };
    }
  });

  // 묶음 4 (문항 7, 8) - 약분이 되는 (진분수)÷(진분수)
  T.push({
    id: 'w61904',
    name: '분모가 배수 관계인 진분수의 나눗셈',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const d2 = R.int(3, 7);
      const k = R.int(2, 4);
      const d1 = d2 * k;
      const n1 = R.int(1, d1 - 1);
      const n2 = R.int(1, d2 - 1);
      if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1) return this.gen(R);
      const rn = n1 * d2, rd = d1 * n2;
      const g = H.gcd(rn, rd);
      const an = rn / g, ad = rd / g;
      const correct = '$' + texMix(an, ad) + '$';
      const wrongs = [
        '$' + texMix(ad, an) + '$',
        '$' + texMix(n1 * n2, d1 * d2) + '$',
        '$' + texMix(an + 1, ad) + '$',
        '$' + texMix(an, ad + 1) + '$',
        '$' + texMix(an + 2, ad + 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산한 값을 기약분수로 바르게 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE214H',
          input: {
            mode: 'box',
            lines: ['F(' + n1 + ',' + d1 + ') ÷ F(' + n2 + ',' + d2 + ')'],
            rounded: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n1 + '}{' + d1 + '} \\div \\frac{' + n2 + '}{' + d2 + '} = \\frac{' + n1 + '}{' + d1 + '} \\times \\frac{' + d2 + '}{' + n2 + '} = ' + texMix(an, ad) + '$이다.'
      };
    }
  });

  // 묶음 5 (문항 9, 10) - 진분수 연속 나눗셈 화살표 흐름
  T.push({
    id: 'w61905',
    name: '분수의 연속 나눗셈 빈칸 채우기',
    pages: [9, 10],
    level: 4,
    gen(R) {
      const b1 = R.int(4, 12);
      const a1 = R.int(1, b1 - 1);
      const b2 = R.int(3, 9);
      const a2 = R.int(2, b2 - 1);
      const b3 = R.int(4, 11);
      const a3 = R.int(2, b3 - 1);
      if (H.gcd(a1, b1) !== 1 || H.gcd(a2, b2) !== 1 || H.gcd(a3, b3) !== 1) return this.gen(R);
      const n1 = a1 * b2, d1 = b1 * a2;
      const g1 = H.gcd(n1, d1);
      const gn1 = n1 / g1, gd1 = d1 / g1;
      const n2 = gn1 * b3, d2 = gd1 * a3;
      const g2 = H.gcd(n2, d2);
      const gn2 = n2 / g2, gd2 = d2 / g2;

      const s1 = texMix(gn1, gd1);
      const s2 = texMix(gn2, gd2);
      const correct = '㉠ $' + s1 + '$, ㉡ $' + s2 + '$';
      const wrongs = [
        '㉠ $' + texMix(gd1, gn1) + '$, ㉡ $' + s2 + '$',
        '㉠ $' + s1 + '$, ㉡ $' + texMix(gd2, gn2) + '$',
        '㉠ $' + texMix(a1 * a2, b1 * b2) + '$, ㉡ $' + s2 + '$',
        '㉠ $' + s1 + '$, ㉡ $' + texMix(gn1 * a3, gd1 * b3) + '$',
        '㉠ $' + texMix(gn1 + 1, gd1) + '$, ㉡ $' + texMix(gn2 + 1, gd2) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡에 알맞은 기약분수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracFlowTableE217H',
          input: {
            mode: 'arcFlow',
            start: 'F(' + a1 + ',' + b1 + ')',
            steps: [
              { op: '÷ F(' + a2 + ',' + b2 + ')', out: '㉠' },
              { op: '÷ F(' + a3 + ',' + b3 + ')', out: '㉡' }
            ],
            color: R.pick(['파랑', '초록', '주황', '보라'])
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠ $= \\frac{' + a1 + '}{' + b1 + '} \\div \\frac{' + a2 + '}{' + b2 + '} = ' + s1 + '$, ㉡ $= ' + s1 + ' \\div \\frac{' + a3 + '}{' + b3 + '} = ' + s2 + '$이다.'
      };
    }
  });

  // 묶음 6 (문항 11, 12) - 계산 결과가 1보다 큰 나눗셈식 찾기
  T.push({
    id: 'w61906',
    name: '계산 결과가 1보다 큰 나눗셈식 고르기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      function makePair(wantGreater) {
        for (let t = 0; t < 50; t++) {
          const b = R.int(3, 11);
          const a = R.int(1, b - 1);
          const d = R.int(3, 11);
          const c = R.int(1, d - 1);
          if (H.gcd(a, b) !== 1 || H.gcd(c, d) !== 1 || b === d) continue;
          if (wantGreater && a * d > b * c) return [a, b, c, d];
          if (!wantGreater && a * d < b * c) return [a, b, c, d];
        }
        return wantGreater ? [3, 5, 3, 7] : [2, 5, 5, 6];
      }
      const pT = makePair(true);
      const correct = '$\\frac{' + pT[0] + '}{' + pT[1] + '} \\div \\frac{' + pT[2] + '}{' + pT[3] + '}$';
      const wrongs = [];
      while (wrongs.length < 5) {
        const pF = makePair(false);
        const s = '$\\frac{' + pF[0] + '}{' + pF[1] + '} \\div \\frac{' + pF[2] + '}{' + pF[3] + '}$';
        if (!wrongs.includes(s)) wrongs.push(s);
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산 결과가 $1$보다 큰 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '나누어지는 수가 나누는 수보다 크면 몫이 $1$보다 크다. $\\frac{' + pT[0] + '}{' + pT[1] + '} > \\frac{' + pT[2] + '}{' + pT[3] + '}$이므로 ' + correct + '의 계산 결과가 $1$보다 크다.'
      };
    }
  });

  // 묶음 7 (문항 13, 14) - 직사각형의 넓이와 세로로 가로 구하기
  T.push({
    id: 'w61907',
    name: '직사각형의 넓이와 세로를 알 때 가로 구하기',
    pages: [13, 14],
    level: 4,
    gen(R) {
      const b = R.int(3, 9);
      const a = R.int(1, b - 1);
      const d = R.int(3, 9);
      const c = R.int(1, d - 1);
      if (b === d || H.gcd(a, b) !== 1 || H.gcd(c, d) !== 1) return this.gen(R);
      const an = a * d, ad = b * c;
      const g = H.gcd(an, ad);
      const fn = an / g, fd = ad / g;
      const correct = '$' + texMix(fn, fd) + '\\text{ m}$';
      const wrongs = [
        '$' + texMix(fd, fn) + '\\text{ m}$',
        '$' + texMix(a * c, b * d) + '\\text{ m}$',
        '$' + texMix(fn + 1, fd) + '\\text{ m}$',
        '$' + texMix(fn, fd + 1) + '\\text{ m}$',
        '$' + texMix(fn + 2, fd + 1) + '\\text{ m}$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로가 $\\frac{' + c + '}{' + d + '}\\text{ m}$인 직사각형의 넓이가 $\\frac{' + a + '}{' + b + '}\\text{ m}^2$입니다. 이 직사각형의 가로는 몇 $\\text{m}$인지 고르세요.',
        figure: {
          tool: 'drawFracGeoSceneE217H',
          input: {
            mode: 'rect',
            wLabel: 'F(' + a + ',' + b + ') m²',
            hLabel: 'F(' + c + ',' + d + ') m',
            color: R.pick(['보라', '초록', '노랑', '파랑', '주황'])
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$(\\text{가로}) = (\\text{넓이}) \\div (\\text{세로}) = \\frac{' + a + '}{' + b + '} \\div \\frac{' + c + '}{' + d + '} = \\frac{' + a + '}{' + b + '} \\times \\frac{' + d + '}{' + c + '} = ' + texMix(fn, fd) + '(\\text{m})$이다.'
      };
    }
  });

  // 묶음 8-1 (문항 15) - 두 밭의 넓이 몇 배인지 구하기 (분수 몫)
  T.push({
    id: 'w61908',
    name: '두 넓이를 비교하여 몇 배인지 구하기',
    pages: [15],
    level: 4,
    gen(R) {
      const b = R.int(4, 9);
      const a = R.int(2, b - 1);
      const d = R.int(3, 8);
      const c = R.int(1, d - 1);
      if (b === d || H.gcd(a, b) !== 1 || H.gcd(c, d) !== 1 || a * d <= b * c) return this.gen(R);
      const pairs = [['고추', '상추'], ['배추', '무'], ['감자', '고구마'], ['방울토마토', '오이'], ['딸기', '시금치']];
      const [p1, p2] = R.pick(pairs);
      const an = a * d, ad = b * c;
      const g = H.gcd(an, ad);
      const fn = an / g, fd = ad / g;
      if (fd === 1) return this.gen(R);
      const correct = '$' + texMix(fn, fd) + '$배';
      const wrongs = [
        '$' + texMix(fd, fn) + '$배',
        '$' + texMix(a * c, b * d) + '$배',
        '$' + texMix(fn + 1, fd) + '$배',
        '$' + texMix(fn, fd + 1) + '$배',
        '$' + texMix(fn + 2, fd) + '$배'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '텃밭에 ' + p1 + H.josa(p1, '을를') + ' $\\frac{' + a + '}{' + b + '}\\text{ m}^2$ 심었고, ' + p2 + H.josa(p2, '을를') + ' $\\frac{' + c + '}{' + d + '}\\text{ m}^2$ 심었습니다. ' + p1 + H.josa(p1, '을를') + ' 심은 밭의 넓이는 ' + p2 + H.josa(p2, '을를') + ' 심은 밭의 넓이의 몇 배인지 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + a + '}{' + b + '} \\div \\frac{' + c + '}{' + d + '} = \\frac{' + a + '}{' + b + '} \\times \\frac{' + d + '}{' + c + '} = ' + texMix(fn, fd) + '$(배)이다.'
      };
    }
  });

  // 묶음 8-2 (문항 16) - 철사·리본 나누어 주기 (자연수 몫)
  T.push({
    id: 'w61909',
    name: '철사를 똑같이 나누어 줄 수 있는 사람 수 구하기',
    pages: [16],
    level: 4,
    gen(R) {
      const d1 = R.pick([4, 6, 8, 9, 10, 12, 16]);
      const k = R.pick([2, 3, 4]);
      const d2 = d1 * k;
      const ans = R.int(3, 9);
      const c = R.int(1, 5);
      const num1 = ans * c;
      if (num1 % k !== 0) return this.gen(R);
      const a = num1 / k;
      if (a >= d1 || H.gcd(a, d1) !== 1 || H.gcd(c, d2) !== 1) return this.gen(R);
      const item = R.pick(['철사', '리본', '색 테이프', '노끈', '털실']);
      return {
        question: '길이가 $\\frac{' + a + '}{' + d1 + '}\\text{ m}$인 ' + item + H.josa(item, '이가') + ' 있습니다. 한 사람에게 $\\frac{' + c + '}{' + d2 + '}\\text{ m}$씩 나누어 준다면 몇 명에게 줄 수 있는지 구하세요.',
        answer: ans,
        solution: '$\\frac{' + a + '}{' + d1 + '} \\div \\frac{' + c + '}{' + d2 + '} = \\frac{' + a + '}{' + d1 + '} \\times \\frac{' + d2 + '}{' + c + '} = ' + ans + '$(명)이다.'
      };
    }
  });

  // 묶음 9 (문항 17) - (대분수) ÷ (진분수) = (자연수)
  T.push({
    id: 'w61910',
    name: '분모가 같은 대분수와 진분수의 나눗셈 (몫이 자연수)',
    pages: [17],
    level: 3,
    gen(R) {
      const d = R.int(3, 11);
      const c = R.int(2, d - 1);
      const ans = R.int(2, 7);
      const imp = c * ans;
      const w = Math.floor(imp / d);
      const r = imp % d;
      if (w < 1 || r === 0 || H.gcd(r, d) !== 1 || H.gcd(c, d) !== 1) return this.gen(R);
      return {
        question: '계산 결과를 구하세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: ['M(' + w + ',' + r + ',' + d + ') ÷ F(' + c + ',' + d + ')'],
            boxed: true,
            align: 'center'
          }
        },
        answer: ans,
        solution: '$' + w + '\\frac{' + r + '}{' + d + '} \\div \\frac{' + c + '}{' + d + '} = \\frac{' + imp + '}{' + d + '} \\div \\frac{' + c + '}{' + d + '} = ' + imp + ' \\div ' + c + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 10 (문항 18) - (대분수) ÷ (대분수)
  T.push({
    id: 'w61911',
    name: '대분수끼리의 나눗셈',
    pages: [18],
    level: 4,
    gen(R) {
      const d2 = R.int(2, 6);
      const k = R.int(2, 4);
      const d1 = d2 * k;
      const w1 = R.int(1, 3), r1 = R.int(1, d1 - 1);
      const w2 = R.int(1, 5), r2 = R.int(1, d2 - 1);
      if (H.gcd(r1, d1) !== 1 || H.gcd(r2, d2) !== 1) return this.gen(R);
      const imp1 = w1 * d1 + r1;
      const imp2 = w2 * d2 + r2;
      const an = imp1 * d2, ad = d1 * imp2;
      const g = H.gcd(an, ad);
      const fn = an / g, fd = ad / g;
      const correct = '$' + texMix(fn, fd) + '$';
      const wrongs = [
        '$' + texMix(fd, fn) + '$',
        '$' + texMix(fn + 1, fd) + '$',
        '$' + texMix(fn, fd + 1) + '$',
        '$' + texMix(imp1, imp2) + '$',
        '$' + texMix(fn + 2, fd + 1) + '$',
        '$' + texMix(fn + 3, fd) + '$',
        '$' + texMix(fn, fd + 2) + '$',
        '$' + texMix(fn + 1, fd + 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산한 값을 기약분수로 바르게 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: ['M(' + w1 + ',' + r1 + ',' + d1 + ') ÷ M(' + w2 + ',' + r2 + ',' + d2 + ')'],
            boxed: false,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w1 + '\\frac{' + r1 + '}{' + d1 + '} \\div ' + w2 + '\\frac{' + r2 + '}{' + d2 + '} = \\frac{' + imp1 + '}{' + d1 + '} \\times \\frac{' + d2 + '}{' + imp2 + '} = ' + texMix(fn, fd) + '$이다.'
      };
    }
  });

  // 묶음 11 (문항 19, 20) - 두 분수 나눗셈식의 크기 비교
  T.push({
    id: 'w61912',
    name: '분수의 나눗셈 계산 결과 크기 비교하기',
    pages: [19, 20],
    level: 4,
    gen(R) {
      const b1 = R.int(3, 8), w1 = R.int(1, 3), r1 = R.int(1, b1 - 1);
      const d1 = R.int(4, 9), c1 = R.int(2, d1 - 1);
      const b2 = R.int(3, 8), w2 = R.int(1, 3), r2 = R.int(1, b2 - 1);
      const d2 = R.int(4, 9), c2 = R.int(2, d2 - 1);
      if (H.gcd(r1, b1) !== 1 || H.gcd(c1, d1) !== 1 || H.gcd(r2, b2) !== 1 || H.gcd(c2, d2) !== 1) return this.gen(R);
      const imp1 = w1 * b1 + r1, imp2 = w2 * b2 + r2;
      const ln = imp1 * d1, ld = b1 * c1;
      const rn = imp2 * d2, rd = b2 * c2;
      if (ln * rd === rn * ld) return this.gen(R);
      const cmp = ln * rd > rn * ld ? '>' : '<';
      const eL = w1 + '\\frac{' + r1 + '}{' + b1 + '} \\div \\frac{' + c1 + '}{' + d1 + '}';
      const eR = w2 + '\\frac{' + r2 + '}{' + b2 + '} \\div \\frac{' + c2 + '}{' + d2 + '}';
      const correct = '$' + eL + ' ' + cmp + ' ' + eR + '$';
      const opp = cmp === '>' ? '<' : '>';
      const wrongs = [
        '$' + eL + ' ' + opp + ' ' + eR + '$',
        '$' + eL + ' = ' + eR + '$',
        '$' + w1 + '\\frac{' + r1 + '}{' + b1 + '} \\times \\frac{' + c1 + '}{' + d1 + '} > ' + eR + '$',
        '$' + eL + ' = ' + w2 + '\\frac{' + r2 + '}{' + b2 + '} \\times \\frac{' + c2 + '}{' + d2 + '}$',
        '$' + w1 + '\\frac{' + r1 + '}{' + b1 + '} \\times \\frac{' + c1 + '}{' + d1 + '} = ' + w2 + '\\frac{' + r2 + '}{' + b2 + '} \\times \\frac{' + c2 + '}{' + d2 + '}$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 식의 계산 결과의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: ['M(' + w1 + ',' + r1 + ',' + b1 + ') ÷ F(' + c1 + ',' + d1 + ') (O) M(' + w2 + ',' + r2 + ',' + b2 + ') ÷ F(' + c2 + ',' + d2 + ')'],
            boxed: true,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + eL + ' = ' + texMix(ln, ld) + '$, $' + eR + ' = ' + texMix(rn, rd) + '$이므로 $' + eL + ' ' + cmp + ' ' + eR + '$이다.'
      };
    }
  });

  // 묶음 12 (문항 21, 22) - 가 테이프의 길이는 나 테이프의 몇 배인지 구하기
  T.push({
    id: 'w61913',
    name: '그림을 보고 두 테이프의 길이 비교하기',
    pages: [21, 22],
    level: 4,
    gen(R) {
      const b1 = R.int(3, 9), w1 = R.int(1, 2), r1 = R.int(1, b1 - 1);
      const b2 = R.int(4, 10), r2 = R.int(2, b2 - 1);
      if (b1 === b2 || H.gcd(r1, b1) !== 1 || H.gcd(r2, b2) !== 1) return this.gen(R);
      const imp1 = w1 * b1 + r1;
      const an = imp1 * b2, ad = b1 * r2;
      const g = H.gcd(an, ad);
      const fn = an / g, fd = ad / g;
      if (fn <= fd) return this.gen(R);
      const correct = '$' + texMix(fn, fd) + '$배';
      const wrongs = [
        '$' + texMix(fd, fn) + '$배',
        '$' + texMix(imp1 * r2, b1 * b2) + '$배',
        '$' + texMix(fn + 1, fd) + '$배',
        '$' + texMix(fn, fd + 1) + '$배',
        '$' + texMix(fn + 2, fd) + '$배'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '가 테이프의 길이는 나 테이프의 길이의 몇 배인지 기약분수로 바르게 구한 것을 고르세요.',
        figure: {
          tool: 'drawTapeComparew619',
          input: {
            topLabel: '가',
            botLabel: '나',
            topLen: 'M(' + w1 + ',' + r1 + ',' + b1 + ') m',
            botLen: 'F(' + r2 + ',' + b2 + ') m',
            ratio: (r2 / b2) / (imp1 / b1)
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w1 + '\\frac{' + r1 + '}{' + b1 + '} \\div \\frac{' + r2 + '}{' + b2 + '} = \\frac{' + imp1 + '}{' + b1 + '} \\times \\frac{' + b2 + '}{' + r2 + '} = ' + texMix(fn, fd) + '$(배)이다.'
      };
    }
  });

  // 묶음 13 (문항 23, 24) - (대분수)÷(진분수) 계산 결과 찾기
  T.push({
    id: 'w61914',
    name: '대분수와 진분수의 나눗셈 계산 결과 고르기',
    pages: [23, 24],
    level: 3,
    gen(R) {
      const b = R.int(3, 7), w = R.int(2, 4), r = R.int(1, b - 1);
      const d = R.int(4, 9), c = R.int(2, d - 1);
      if (b === d || H.gcd(r, b) !== 1 || H.gcd(c, d) !== 1) return this.gen(R);
      const imp = w * b + r;
      const an = imp * d, ad = b * c;
      const g = H.gcd(an, ad);
      const fn = an / g, fd = ad / g;
      const correct = '$' + texMix(fn, fd) + '$';
      const wrongs = [
        '$' + texMix(fn + 1, fd) + '$',
        '$' + texMix(Math.max(1, fn - 1), fd) + '$',
        '$' + texMix(imp * c, b * d) + '$',
        '$' + texMix(fn + fd, fd) + '$',
        '$' + texMix(fn, fd + 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 식을 계산한 결과를 고르세요.',
        figure: {
          tool: 'drawFracBoxE214H',
          input: {
            mode: 'box',
            lines: ['M(' + w + ',' + r + ',' + b + ') ÷ F(' + c + ',' + d + ')'],
            rounded: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w + '\\frac{' + r + '}{' + b + '} \\div \\frac{' + c + '}{' + d + '} = \\frac{' + imp + '}{' + b + '} \\times \\frac{' + d + '}{' + c + '} = ' + texMix(fn, fd) + '$이다.'
      };
    }
  });

  // 묶음 14, 15, 17 (문항 25, 26, 29) - 분모가 서로소인 진분수끼리의 나눗셈
  T.push({
    id: 'w61915',
    name: '분모가 다른 진분수의 나눗셈',
    pages: [25, 26, 29],
    level: 3,
    gen(R) {
      const b = R.int(3, 9), a = R.int(1, b - 1);
      const d = R.int(3, 9), c = R.int(1, d - 1);
      if (b === d || H.gcd(a, b) !== 1 || H.gcd(c, d) !== 1) return this.gen(R);
      const an = a * d, ad = b * c;
      const g = H.gcd(an, ad);
      const fn = an / g, fd = ad / g;
      const correct = '$' + texMix(fn, fd) + '$';
      const wrongs = [
        '$' + texMix(fd, fn) + '$',
        '$' + texMix(a * c, b * d) + '$',
        '$' + texMix(fn + 1, fd) + '$',
        '$' + texMix(fn, fd + 1) + '$',
        '$' + texMix(fn + 2, fd + 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 나눗셈을 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracBoxE214H',
          input: {
            mode: 'box',
            lines: ['F(' + a + ',' + b + ') ÷ F(' + c + ',' + d + ')'],
            rounded: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + a + '}{' + b + '} \\div \\frac{' + c + '}{' + d + '} = \\frac{' + a + '}{' + b + '} \\times \\frac{' + d + '}{' + c + '} = ' + texMix(fn, fd) + '$이다.'
      };
    }
  });

  // 묶음 16 (문항 27, 28) - <보기>와 같이 (자연수)÷(분수)를 (자연수÷분자)×분모로 계산하기
  T.push({
    id: 'w61916',
    name: '<보기>와 같은 방법으로 (자연수)÷(분수) 계산하기',
    pages: [27, 28],
    level: 3,
    gen(R) {
      const exC = R.int(2, 4), exK = R.int(2, 4), exN = exC * exK;
      const exD = R.int(3, 9);
      if (H.gcd(exC, exD) !== 1) return this.gen(R);
      const exAns = exK * exD;

      const c = R.int(2, 5), k = R.int(2, 5), n = c * k;
      const d = R.int(3, 11);
      if (H.gcd(c, d) !== 1 || (exN === n && exD === d)) return this.gen(R);
      const ans = k * d;
      return {
        question: '<보기>와 같은 방법으로 계산한 값을 구하세요.',
        figure: {
          tool: 'drawFracBoxE214H',
          input: {
            mode: 'box',
            example: {
              title: '<보기>',
              lines: [exN + ' ÷ F(' + exC + ',' + exD + ') = (' + exN + ' ÷ ' + exC + ') × ' + exD + ' = ' + exAns]
            },
            lines: [n + ' ÷ F(' + c + ',' + d + ')'],
            rounded: false
          }
        },
        answer: ans,
        solution: '$' + n + ' \\div \\frac{' + c + '}{' + d + '} = (' + n + ' \\div ' + c + ') \\times ' + d + ' = ' + k + ' \\times ' + d + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 18 (문항 30, 31) - 분모가 같은 분수의 나눗셈 문장제
  T.push({
    id: 'w61917',
    name: '분모가 같은 진분수의 나눗셈 문장제',
    pages: [30, 31],
    level: 4,
    gen(R) {
      const d = R.int(7, 23);
      const c = R.int(1, 4);
      const ans = R.int(3, 9);
      const a = c * ans;
      if (a >= d || H.gcd(a, d) !== 1 || H.gcd(c, d) !== 1) return this.gen(R);
      const scenes = [
        {
          q: '길이가 $\\frac{' + a + '}{' + d + '}\\text{ m}$인 끈을 $\\frac{' + c + '}{' + d + '}\\text{ m}$씩 자르면 몇 도막이 되는지 구하세요.',
          unit: '도막'
        },
        {
          q: R.pick(['콜라', '사이다', '보리차', '오렌지 주스', '우유']) + ' $\\frac{' + a + '}{' + d + '}\\text{ L}$를 $\\frac{' + c + '}{' + d + '}\\text{ L}$씩 컵에 나누어 담으려고 합니다. 컵은 모두 몇 개 필요한지 구하세요.',
          unit: '개'
        }
      ];
      const sc = R.pick(scenes);
      return {
        question: sc.q,
        answer: ans,
        solution: '$\\frac{' + a + '}{' + d + '} \\div \\frac{' + c + '}{' + d + '} = ' + a + ' \\div ' + c + ' = ' + ans + '$(' + sc.unit + ')이다.'
      };
    }
  });

  // 묶음 19 (문항 32, 33) - 단위량(1 L로 가는 거리, 1 m의 무게) 구하기
  T.push({
    id: 'w61918',
    name: '분수의 나눗셈으로 단위량 구하기',
    pages: [32, 33],
    level: 4,
    gen(R) {
      const b = R.int(3, 8), w = R.int(1, 3), r = R.int(1, b - 1);
      const d = R.int(4, 9), c = R.int(2, d - 1);
      if (b === d || H.gcd(r, b) !== 1 || H.gcd(c, d) !== 1) return this.gen(R);
      const imp = w * b + r;
      const an = imp * d, ad = b * c;
      const g = H.gcd(an, ad);
      const fn = an / g, fd = ad / g;
      const scenes = [
        {
          q: '휘발유 $\\frac{' + c + '}{' + d + '}\\text{ L}$로 $' + w + '\\frac{' + r + '}{' + b + '}\\text{ km}$를 가는 자동차가 있습니다. 이 자동차는 휘발유 $1\\text{ L}$로 몇 $\\text{km}$를 갈 수 있는지 고르세요.',
          u: 'km'
        },
        {
          q: R.pick(['쇠막대', '각목', '철근', '대나무', '구리관']) + ' $\\frac{' + c + '}{' + d + '}\\text{ m}$의 무게가 $' + w + '\\frac{' + r + '}{' + b + '}\\text{ kg}$입니다. 이 막대 $1\\text{ m}$의 무게는 몇 $\\text{kg}$인지 고르세요.',
          u: 'kg'
        }
      ];
      const sc = R.pick(scenes);
      const correct = '$' + texMix(fn, fd) + '\\text{ ' + sc.u + '}$';
      const wrongs = [
        '$' + texMix(fd, fn) + '\\text{ ' + sc.u + '}$',
        '$' + texMix(imp * c, b * d) + '\\text{ ' + sc.u + '}$',
        '$' + texMix(fn + 1, fd) + '\\text{ ' + sc.u + '}$',
        '$' + texMix(fn, fd + 1) + '\\text{ ' + sc.u + '}$',
        '$' + texMix(fn + 2, fd + 1) + '\\text{ ' + sc.u + '}$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: sc.q,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w + '\\frac{' + r + '}{' + b + '} \\div \\frac{' + c + '}{' + d + '} = \\frac{' + imp + '}{' + b + '} \\times \\frac{' + d + '}{' + c + '} = ' + texMix(fn, fd) + '(\\text{' + sc.u + '})$이다.'
      };
    }
  });

  // 묶음 20 (문항 34, 35, 36, 37) - 단위분수 시간 동안 만든 양으로 1시간 동안의 양 구하기 (막대 그림)
  T.push({
    id: 'w61919',
    name: '수직선과 막대를 이용하여 (자연수)÷(단위분수) 계산하기',
    pages: [34, 35, 36, 37],
    level: 4,
    gen(R) {
      const den = R.int(3, 10);
      const val = R.int(2, 9);
      const res = val * den;
      const items = [
        { place: '공장', thing: '물건', verb: '옮길' },
        { place: '시멘트 공장', thing: '시멘트', verb: '만들' },
        { place: '사탕 공장', thing: '사탕', verb: '만들' },
        { place: '제과점', thing: '밀가루 반죽', verb: '만들' },
        { place: '농장', thing: '사과', verb: '수확할' }
      ];
      const it = R.pick(items);
      const mk4 = (a, b, c, d) => '㉠ $' + a + '$, ㉡ $' + b + '$, ㉢ $' + c + '$, ㉣ $' + d + '$';
      const correct = mk4(val, den, res, res);
      const wrongs = [
        mk4(den, res, den, res),
        mk4(val, den, val, res),
        mk4(val, res, den, res),
        mk4(val, den, res, den),
        mk4(val, den - 1, val * (den - 1), val * (den - 1)),
        mk4(res, den, res, den)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '어느 ' + it.place + '에서는 $\\frac{1}{' + den + '}$시간 동안 ' + it.thing + H.josa(it.thing, '을를') + ' $' + val + '\\text{ kg}$ ' + it.verb + ' 수 있습니다. $1$시간 동안 ' + it.verb + ' 수 있는 ' + it.thing + H.josa(it.thing, '은는') + ' 몇 $\\text{kg}$인지 구하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawUnitRateBarE220H',
          input: {
            val: val,
            num: 1,
            den: den,
            unit: 'kg',
            unitBar: '시간',
            color: R.pick(['파랑', '주황', '노랑', '초록']),
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$1$시간은 $\\frac{1}{' + den + '}$시간의 $' + den + '$배이므로 $' + val + ' \\div \\frac{1}{' + den + '} = ' + val + ' \\times ' + den + ' = ' + res + '(\\text{kg})$이다.'
      };
    }
  });

  // 묶음 21 (문항 38, 39, 40, 41) - (자연수) ÷ (단위분수) 계산하기
  T.push({
    id: 'w61920',
    name: '(자연수)÷(단위분수) 계산하기',
    pages: [38, 39, 40, 41],
    level: 2,
    gen(R) {
      const n = R.int(2, 12);
      const d = R.int(2, 12);
      const ans = n * d;
      const correct = '$' + ans + '$';
      const wrongs = [
        '$' + (ans + d) + '$',
        '$' + Math.max(1, ans - d) + '$',
        '$' + (n + d) + '$',
        '$' + (ans + 2) + '$',
        '$' + Math.max(1, ans - 2) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산한 값은 얼마인지 고르세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: [n + ' ÷ F(1,' + d + ')'],
            boxed: true,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + n + ' \\div \\frac{1}{' + d + '} = ' + n + ' \\times ' + d + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 22 (문항 42, 43) - 분모가 같은 분수 나눗셈 후 단위분수로 나누는 화살표 흐름
  T.push({
    id: 'w61921',
    name: '화살표 흐름에 따라 분수의 나눗셈 계산하기',
    pages: [42, 43],
    level: 4,
    gen(R) {
      const d1 = R.int(5, 17);
      const c = R.int(2, 5);
      const k = R.int(2, 5);
      const a = c * k;
      if (a >= d1 || H.gcd(a, d1) !== 1 || H.gcd(c, d1) !== 1) return this.gen(R);
      const d2 = R.int(3, 13);
      const res = k * d2;
      const correct = '㉠ $' + k + '$, ㉡ $' + res + '$';
      const wrongs = [
        '㉠ $' + c + '$, ㉡ $' + (c * d2) + '$',
        '㉠ $' + k + '$, ㉡ $' + (k + d2) + '$',
        '㉠ $' + (a * c) + '$, ㉡ $' + (a * c * d2) + '$',
        '㉠ $' + (k + 1) + '$, ㉡ $' + ((k + 1) * d2) + '$',
        '㉠ $' + k + '$, ㉡ $' + d2 + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracFlowTableE217H',
          input: {
            mode: 'arcFlow',
            start: 'F(' + a + ',' + d1 + ')',
            steps: [
              { op: '÷ F(' + c + ',' + d1 + ')', out: '㉠' },
              { op: '÷ F(1,' + d2 + ')', out: '㉡' }
            ],
            color: R.pick(['초록', '주황', '파랑', '보라'])
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠ $= \\frac{' + a + '}{' + d1 + '} \\div \\frac{' + c + '}{' + d1 + '} = ' + a + ' \\div ' + c + ' = ' + k + '$, ㉡ $= ' + k + ' \\div \\frac{1}{' + d2 + '} = ' + k + ' \\times ' + d2 + ' = ' + res + '$이다.'
      };
    }
  });

  // 묶음 23 (문항 44, 45) - (자연수) ÷ (단위분수) 식에 대한 설명 판단하기
  T.push({
    id: 'w61922',
    name: '(자연수)÷(단위분수) 식을 보고 바르게 설명한 것 찾기',
    pages: [44, 45],
    level: 4,
    gen(R) {
      const n = R.int(2, 11);
      const d = R.int(3, 12);
      if (n === d) return this.gen(R);
      const drink = R.pick(['우유', '주스', '식혜', '매실차', '보리차']);
      const modeRight = R.int(0, 1) === 0;

      if (modeRight) {
        const correct = drink + ' $' + n + '\\text{ L}$를 한 병에 $\\frac{1}{' + d + '}\\text{ L}$씩 나누어 담을 때 모두 몇 병에 담을 수 있는지 구하는 식입니다.';
        const wrongs = [
          '$' + n + ' \\div \\frac{1}{' + d + '}$에서 몫은 나누어지는 수 $' + n + '$보다 작아집니다.',
          '$' + n + ' \\times ' + (d + 1) + '$' + H.josa(d + 1, '으로') + ' 바꾸어 계산할 수 있습니다.',
          '$' + n + '$' + H.josa(n, '을를') + ' 똑같이 $' + d + '$' + H.josa(d, '으로') + ' 나눈 것 중의 $1$이므로 $' + texMix(n, d) + '$입니다.',
          '$1 \\div ' + n + '$' + H.josa(n, '으로') + ' 계산한 값과 같습니다.',
          '$' + d + ' \\div ' + n + '$' + H.josa(n, '으로') + ' 계산한 값과 같습니다.'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '다음 식을 보고 바르게 설명한 것을 고르세요.',
          figure: {
            tool: 'drawFracBoxEqE217H',
            input: { lines: [n + ' ÷ F(1,' + d + ')'], boxed: true, align: 'center' }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + n + ' \\div \\frac{1}{' + d + '} = ' + n + ' \\times ' + d + ' = ' + (n * d) + '$이며, ' + drink + ' $' + n + '\\text{ L}$를 $\\frac{1}{' + d + '}\\text{ L}$씩 나누어 담는 병 수를 구하는 식이다.'
        };
      } else {
        const wrongStmt = '$' + (n * 2) + ' \\div \\frac{1}{' + (d * 2) + '}$과 계산 결과가 같습니다.';
        const rights = [
          '$' + n + ' \\div \\frac{1}{' + d + '}$에서 몫은 나누어지는 수 $' + n + '$보다 커집니다.',
          '$' + n + ' \\times ' + d + '$' + H.josa(d, '으로') + ' 바꾸어 계산할 수 있습니다.',
          drink + ' $' + n + '\\text{ L}$를 한 병에 $\\frac{1}{' + d + '}\\text{ L}$씩 나누어 담을 때 모두 몇 병에 담을 수 있는지 구하는 식입니다.',
          '$' + d + ' \\div \\frac{1}{' + n + '}$과 계산 결과가 같습니다.',
          '계산한 몫은 자연수 $' + (n * d) + '$입니다.'
        ];
        const ch = H.choices(R, wrongStmt, rights);
        return {
          question: '다음 식을 보고 잘못 설명한 것을 고르세요.',
          figure: {
            tool: 'drawFracBoxEqE217H',
            input: { lines: [n + ' ÷ F(1,' + d + ')'], boxed: true, align: 'center' }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + n + ' \\div \\frac{1}{' + d + '} = ' + (n * d) + '$이고, $' + (n * 2) + ' \\div \\frac{1}{' + (d * 2) + '} = ' + (n * d * 4) + '$이므로 계산 결과가 서로 다르다.'
        };
      }
    }
  });

  // 묶음 24 (문항 46, 47) - (자연수) ÷ (진분수) 문장제 (몫이 자연수)
  T.push({
    id: 'w61923',
    name: '(자연수)÷(진분수) 문장제',
    pages: [46, 47],
    level: 4,
    gen(R) {
      const c = R.int(2, 5);
      const k = R.int(2, 4);
      const n = c * k;
      const d = R.int(c + 1, 15);
      if (H.gcd(c, d) !== 1) return this.gen(R);
      const ans = k * d;
      const scenes = [
        {
          q: '길이가 $' + n + '\\text{ m}$인 색 테이프를 $\\frac{' + c + '}{' + d + '}\\text{ m}$씩 자르면 모두 몇 도막이 되는지 구하세요.',
          unit: '도막'
        },
        {
          q: R.pick(['나리', '민준', '서연', '지호', '하은']) + '는 $' + n + '\\text{ m}$의 리본을 $\\frac{' + c + '}{' + d + '}\\text{ m}$씩 잘라 종이꽃을 만들려고 합니다. 종이꽃은 몇 개 만들 수 있는지 구하세요.',
          unit: '개'
        }
      ];
      const sc = R.pick(scenes);
      return {
        question: sc.q,
        answer: ans,
        solution: '$' + n + ' \\div \\frac{' + c + '}{' + d + '} = ' + n + ' \\times \\frac{' + d + '}{' + c + '} = ' + ans + '$(' + sc.unit + ')이다.'
      };
    }
  });

  // 묶음 25-1 (문항 48) - 잘못 계산한 어떤 수 바르게 구하기
  T.push({
    id: 'w61924',
    name: '잘못하여 곱했을 때 바르게 계산한 값 구하기',
    pages: [48],
    level: 4,
    gen(R) {
      const b = R.int(3, 8);
      const a = R.int(2, b - 1);
      const m = R.int(2, 9);
      if (H.gcd(a, b) !== 1) return this.gen(R);
      const an = m * b * b, ad = a * a;
      const g = H.gcd(an, ad);
      const fn = an / g, fd = ad / g;
      const correct = '$' + texMix(fn, fd) + '$';
      const wrongs = [
        '$' + texMix(m * b, a) + '$',
        '$' + texMix(m * a, b) + '$',
        '$' + texMix(fd, fn) + '$',
        '$' + texMix(fn + 1, fd) + '$',
        '$' + texMix(fn, fd + 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '어떤 수를 $\\frac{' + a + '}{' + b + '}$' + H.josa('\\frac{' + a + '}{' + b + '}', '으로') + ' 나누어야 할 것을 잘못하여 곱하였더니 $' + m + '$' + H.josa(m, '이가') + ' 되었습니다. 바르게 계산한 값을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '어떤 수를 $\\text{□}$라 하면 $\\text{□} \\times \\frac{' + a + '}{' + b + '} = ' + m + '$이므로 $\\text{□} = ' + m + ' \\div \\frac{' + a + '}{' + b + '} = ' + m + ' \\times \\frac{' + b + '}{' + a + '} = ' + texMix(m * b, a) + '$이다. 바르게 계산한 값은 $' + texMix(m * b, a) + ' \\div \\frac{' + a + '}{' + b + '} = ' + texMix(m * b, a) + ' \\times \\frac{' + b + '}{' + a + '} = ' + texMix(fn, fd) + '$이다.'
      };
    }
  });

  // 묶음 25-2 (문항 49) - 어떤 수에 가분수를 곱했더니 자연수가 되었을 때 어떤 수 구하기
  T.push({
    id: 'w61925',
    name: '어떤 수에 분수를 곱한 값으로 어떤 수 구하기',
    pages: [49],
    level: 4,
    gen(R) {
      const b = R.int(3, 9);
      const a = R.int(b + 1, b + 5);
      const m = R.int(2, 9);
      if (H.gcd(a, b) !== 1) return this.gen(R);
      const an = m * b, ad = a;
      const g = H.gcd(an, ad);
      const fn = an / g, fd = ad / g;
      if (fd === 1) return this.gen(R);
      const correct = '$' + texMix(fn, fd) + '$';
      const wrongs = [
        '$' + texMix(fd, fn) + '$',
        '$' + texMix(m * a, b) + '$',
        '$' + texMix(fn + 1, fd) + '$',
        '$' + texMix(fn, fd + 1) + '$',
        '$' + texMix(fn + 2, fd) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '어떤 수에 $\\frac{' + a + '}{' + b + '}$' + H.josa('\\frac{' + a + '}{' + b + '}', '을를') + ' 곱했더니 $' + m + '$' + H.josa(m, '이가') + ' 되었습니다. 어떤 수를 기약분수로 바르게 구한 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$(\\text{어떤 수}) = ' + m + ' \\div \\frac{' + a + '}{' + b + '} = ' + m + ' \\times \\frac{' + b + '}{' + a + '} = ' + texMix(fn, fd) + '$이다.'
      };
    }
  });

  // 묶음 26, 27-1 (문항 50, 52) - (자연수) ÷ (진분수) = 자연수 (약분하여 구하기)
  T.push({
    id: 'w61926',
    name: '(자연수)÷(분수)를 약분하여 자연수 몫 구하기',
    pages: [50, 52],
    level: 3,
    gen(R) {
      const c = R.int(2, 7);
      const k = R.int(2, 9);
      const n = c * k;
      const d = R.int(c + 1, 13);
      if (H.gcd(c, d) !== 1) return this.gen(R);
      const ans = k * d;
      return {
        question: '계산한 값을 약분하여 구하세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: [n + ' ÷ F(' + c + ',' + d + ')'],
            boxed: false,
            align: 'center'
          }
        },
        answer: ans,
        solution: '$' + n + ' \\div \\frac{' + c + '}{' + d + '} = ' + n + ' \\times \\frac{' + d + '}{' + c + '} = ' + k + ' \\times ' + d + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 26, 27-2 (문항 51, 53) - (자연수) ÷ (진분수) = 기약분수(대분수)
  T.push({
    id: 'w61927',
    name: '(자연수)÷(분수)의 몫을 기약분수로 나타내기',
    pages: [51, 53],
    level: 3,
    gen(R) {
      const g0 = R.int(2, 4);
      const c0 = R.int(2, 5);
      const k0 = R.int(2, 6);
      if (H.gcd(c0, k0) !== 1) return this.gen(R);
      const c = c0 * g0;
      const n = k0 * g0;
      const d = R.int(c + 1, c + 8);
      if (H.gcd(c, d) !== 1) return this.gen(R);
      const fn = k0 * d, fd = c0;
      const correct = '$' + texMix(fn, fd) + '$';
      const wrongs = [
        '$' + texMix(fd, fn) + '$',
        '$' + texMix(n * c, d) + '$',
        '$' + texMix(fn + 1, fd) + '$',
        '$' + texMix(fn, fd + 1) + '$',
        '$' + texMix(fn + 2, fd) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산한 값을 기약분수로 바르게 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: [n + ' ÷ F(' + c + ',' + d + ')'],
            boxed: false,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + n + ' \\div \\frac{' + c + '}{' + d + '} = ' + n + ' \\times \\frac{' + d + '}{' + c + '} = ' + texMix(fn, fd) + '$이다.'
      };
    }
  });

  // 묶음 28 (문항 54) - 두 수 카드에서 자연수를 분수로 나눈 몫 구하기 (자연수 답)
  T.push({
    id: 'w61928',
    name: '수 카드의 자연수를 분수로 나눈 몫 구하기 (자연수 몫)',
    pages: [54],
    level: 3,
    gen(R) {
      const c = R.int(2, 6);
      const k = R.int(2, 6);
      const n = c * k;
      const d = R.int(c + 1, 13);
      if (H.gcd(c, d) !== 1) return this.gen(R);
      const ans = k * d;
      const cards = R.int(0, 1) === 0 ? [String(n), 'F(' + c + ',' + d + ')'] : ['F(' + c + ',' + d + ')', String(n)];
      return {
        question: '자연수를 분수로 나눈 몫을 구하세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: [cards.join('          ')],
            boxed: true,
            rounded: false,
            align: 'center'
          }
        },
        answer: ans,
        solution: '$' + n + ' \\div \\frac{' + c + '}{' + d + '} = ' + n + ' \\times \\frac{' + d + '}{' + c + '} = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 29 (문항 55) - 두 수 카드에서 자연수를 분수로 나눈 몫을 기약분수로 구하기
  T.push({
    id: 'w61929',
    name: '수 카드의 자연수를 분수로 나눈 몫을 기약분수로 구하기',
    pages: [55],
    level: 4,
    gen(R) {
      const g0 = R.int(2, 4);
      const c0 = R.int(2, 5);
      const k0 = R.int(2, 6);
      if (H.gcd(c0, k0) !== 1) return this.gen(R);
      const c = c0 * g0;
      const n = k0 * g0;
      const d = R.int(c + 1, c + 7);
      if (H.gcd(c, d) !== 1) return this.gen(R);
      const fn = k0 * d, fd = c0;
      const cards = R.int(0, 1) === 0 ? ['F(' + c + ',' + d + ')', String(n)] : [String(n), 'F(' + c + ',' + d + ')'];
      const correct = '$' + texMix(fn, fd) + '$';
      const wrongs = [
        '$' + texMix(fd, fn) + '$',
        '$' + texMix(n * c, d) + '$',
        '$' + texMix(fn + 1, fd) + '$',
        '$' + texMix(fn, fd + 1) + '$',
        '$' + texMix(fn + 2, fd) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '자연수를 분수로 나눈 몫을 기약분수로 바르게 구한 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: [cards.join('          ')],
            boxed: true,
            rounded: false,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + n + ' \\div \\frac{' + c + '}{' + d + '} = ' + n + ' \\times \\frac{' + d + '}{' + c + '} = ' + texMix(fn, fd) + '$이다.'
      };
    }
  });

  // 묶음 30 (문항 56, 57) - (자연수) ÷ (진분수)와 계산 결과가 같은 곱셈식 찾기
  T.push({
    id: 'w61930',
    name: '(자연수)÷(분수)와 계산 결과가 같은 곱셈식 고르기',
    pages: [56, 57],
    level: 2,
    gen(R) {
      const n = R.int(3, 16);
      const d = R.int(4, 15);
      const c = R.int(2, d - 1);
      if (n === c || n === d || H.gcd(c, d) !== 1) return this.gen(R);
      const correct = '$' + n + ' \\times \\frac{' + d + '}{' + c + '}$';
      const wrongs = [
        '$' + n + ' \\times \\frac{' + c + '}{' + d + '}$',
        '$\\frac{1}{' + n + '} \\div \\frac{' + c + '}{' + d + '}$',
        '$\\frac{1}{' + n + '} \\times \\frac{' + d + '}{' + c + '}$',
        '$\\frac{1}{' + n + '} \\times \\frac{' + c + '}{' + d + '}$',
        '$\\frac{' + c + '}{' + n + '} \\times \\frac{' + d + '}{' + c + '}$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '$' + n + ' \\div \\frac{' + c + '}{' + d + '}$' + H.josa('\\frac{' + c + '}{' + d + '}', '과와') + ' 계산 결과가 같은 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '자연수를 분수로 나눌 때에는 나누는 분수의 분모와 분자를 바꾼 분수를 곱하므로 $' + n + ' \\div \\frac{' + c + '}{' + d + '} = ' + n + ' \\times \\frac{' + d + '}{' + c + '}$이다.'
      };
    }
  });

  return {
    unit: 'w619',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return FIXQ(H.norm(t.gen(H.rng(seed))));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w619',e)}}
