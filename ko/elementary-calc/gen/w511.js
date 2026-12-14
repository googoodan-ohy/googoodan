// ---- w511
if(!CALLS['w511']){CALLS['w511']=1;try{
/**
 * drawMonkeyTreew511(input) : 분수를 따라 내려가 도착하는 음식을 찾는 갈림길 나무 도식을 그린다.
 * 필드:
 *   - n1: [string, string] (1단계 왼쪽·오른쪽 분수, 예: ['2/3', '3/5'])
 *   - n2: [string, string] (2단계 왼쪽·오른쪽 분수, 예: ['2 1/2', '2 3/8'])
 *   - n3: [string, string] (3단계 왼쪽·오른쪽 분수, 예: ['1/6', '2/9'])
 *   - n4: string[] (4단계 7개 도착점 분수, 예: ['9/20','3/4','7/12','1/4','7/18'])
 *   - items: string[] (도착점 7개 물건 이름, 예: ['바나나','땅콩','당근','감자','귤','사과','과자'])
 * 예시: { n1:['2/3','3/5'], n2:['2 1/2','2 3/8'], n3:['1/6','2/9'], n4:['9/20','3/4','7/12','1/4','7/18'], items:['바나나','땅콩','당근','감자','귤','사과','과자'] }
 */
function drawMonkeyTreew511(input) {
  const n1 = input.n1 || ['2/3', '3/5'];
  const n2 = input.n2 || ['2 1/2', '2 3/8'];
  const n3 = input.n3 || ['1/6', '2/9'];
  const n4 = input.n4 || ['9/20', '3/4', '7/12', '1/4', '7/18'];
  const items = input.items || ['귤', '땅콩', '당근', '감자', '밤', '사과', '과자'];
  const W = 340, H = 250;
  const xs = [26, 74, 122, 170, 218, 266, 314];

  function drawFrac(str, cx, cy) {
    const s = String(str).trim();
    const m = s.match(/^(?:(\d+)\s+)?(\d+)\/(\d+)$/);
    if (!m) {
      return '<text x="' + cx + '" y="' + (cy + 5) + '" font-size="15" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">' + s + '</text>';
    }
    const w = m[1], num = m[2], den = m[3];
    const bw = w ? 36 : 24;
    let out = '<rect x="' + (cx - bw / 2) + '" y="' + (cy - 18) + '" width="' + bw + '" height="36" fill="#FFFFFF" opacity="0.92" rx="3"/>';
    const fx = w ? cx + 5 : cx;
    if (w) {
      out += '<text x="' + (cx - 9) + '" y="' + (cy + 5) + '" font-size="15" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">' + w + '</text>';
    }
    out += '<text x="' + fx + '" y="' + (cy - 4) + '" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">' + num + '</text>';
    out += '<line x1="' + (fx - 9) + '" y1="' + cy + '" x2="' + (fx + 9) + '" y2="' + cy + '" stroke="#1B3A5B" stroke-width="1.4"/>';
    out += '<text x="' + fx + '" y="' + (cy + 14) + '" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">' + den + '</text>';
    return out;
  }

  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  // 출발 아이콘(원숭이 얼굴)
  svg += '<circle cx="151" cy="22" r="9" fill="#D49B6A" stroke="#1B3A5B" stroke-width="1.3"/>';
  svg += '<circle cx="169" cy="22" r="9" fill="#D49B6A" stroke="#1B3A5B" stroke-width="1.3"/>';
  svg += '<circle cx="160" cy="24" r="13" fill="#E6B385" stroke="#1B3A5B" stroke-width="1.5"/>';
  svg += '<circle cx="155" cy="22" r="1.8" fill="#1B3A5B"/><circle cx="165" cy="22" r="1.8" fill="#1B3A5B"/>';
  svg += '<path d="M 156 29 Q 160 32 164 29" fill="none" stroke="#1B3A5B" stroke-width="1.4"/>';

  // 갈림길 선
  svg += '<g stroke="#176E5C" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">';
  svg += '<line x1="160" y1="38" x2="160" y2="55"/>';
  svg += '<line x1="50" y1="55" x2="230" y2="55"/>';
  svg += '<line x1="50" y1="55" x2="50" y2="155"/>';
  svg += '<line x1="230" y1="55" x2="230" y2="90"/>';
  svg += '<line x1="170" y1="90" x2="290" y2="90"/>';
  svg += '<line x1="170" y1="90" x2="170" y2="122"/>';
  svg += '<line x1="290" y1="90" x2="290" y2="155"/>';
  svg += '<line x1="122" y1="122" x2="194" y2="122"/>';
  svg += '<line x1="122" y1="122" x2="122" y2="188"/>';
  svg += '<line x1="194" y1="122" x2="194" y2="155"/>';
  svg += '<line x1="26" y1="155" x2="74" y2="155"/>';
  svg += '<line x1="26" y1="155" x2="26" y2="188"/>';
  svg += '<line x1="74" y1="155" x2="74" y2="188"/>';
  svg += '<line x1="170" y1="155" x2="218" y2="155"/>';
  svg += '<line x1="170" y1="155" x2="170" y2="188"/>';
  svg += '<line x1="218" y1="155" x2="218" y2="188"/>';
  svg += '<line x1="266" y1="155" x2="314" y2="155"/>';
  svg += '<line x1="266" y1="155" x2="266" y2="188"/>';
  svg += '<line x1="314" y1="155" x2="314" y2="188"/>';
  svg += '</g>';

  // 분수 배치
  svg += drawFrac(n1[0], 50, 55);
  svg += drawFrac(n1[1], 230, 55);
  svg += drawFrac(n2[0], 170, 90);
  svg += drawFrac(n2[1], 290, 90);
  svg += drawFrac(n3[0], 122, 134);
  svg += drawFrac(n3[1], 194, 134);
  svg += drawFrac(n4[0], 26, 168);
  svg += drawFrac(n4[1], 74, 168);
  svg += drawFrac(n4[2], 218, 168);
  svg += drawFrac(n4[3], 266, 168);
  svg += drawFrac(n4[4], 314, 168);

  // 도착점 상자
  for (let i = 0; i < 7; i++) {
    const cx = xs[i];
    svg += '<rect x="' + (cx - 21) + '" y="192" width="42" height="32" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
    svg += '<text x="' + cx + '" y="213" font-size="14" fill="#1B3A5B" text-anchor="middle" font-weight="bold" font-family="sans-serif">' + items[i] + '</text>';
  }
  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawMonkeyTreew511: function (input) { return drawMonkeyTreew511(input); }
};

REGISTER((function (H) {
  const fixEq = (x) => x.replace(/(\[[^\]]+\]|\d+)\/(\[[^\]]+\]|\d+)/g, (m, a, b) => (a[0] === '[' || b[0] === '[') ? `F(${a}, ${b})` : m);
  const genPair = (R, o) => {
    const numsOf = (m) => { const r = []; for (let t = 1; t < m; t++) if (H.gcd(t, m) === 1) r.push(t); return r; };
    for (let t = 0; t < 400; t++) {
      const b = R.int(2, o.maxD), d = R.int(2, o.maxD);
      if (b === d || b % d === 0 || d % b === 0) continue;
      if (o.needGcd && H.gcd(b, d) === 1) continue;
      if (H.lcm(b, d) > o.maxL) continue;
      return [R.pick(numsOf(b)), b, R.pick(numsOf(d)), d];
    }
    return [3, 4, 5, 6];
  };
  const T = [];

  // 묶음 1 (번호 1, 3단계): 마신 음료 양을 기약분수로 나타내기
  T.push({
    id: 'w51101',
    name: '마신 양을 기약분수로 나타내기',
    pages: [1],
    level: 3,
    gen(R) {
      const names = ['주형이', '민서', '지호', '수아', '도윤이', '하은이', '시우', '서연이'];
      const drinks = [
        { name: '우유', color: '파랑' },
        { name: '오렌지주스', color: '주황' },
        { name: '딸기우유', color: '분홍' },
        { name: '보리차', color: '갈색' },
        { name: '포도주스', color: '보라' },
        { name: '매실차', color: '초록' }
      ];
      const basePairs = [
        [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7], [4, 7], [5, 7],
        [3, 8], [5, 8], [7, 8], [4, 9], [5, 9], [7, 9], [3, 10], [7, 10], [9, 10]
      ];
      const name = R.pick(names);
      const drink = R.pick(drinks);
      const [p, q] = R.pick(basePairs);
      const k = R.pick([4, 6, 7, 8, 9, 11, 12]);
      const num = p * k, den = q * k;

      const correct = '$\\frac{' + p + '}{' + q + '}\\text{ L}$';
      const wrongs = [];
      for (const d of [2, 3, 4]) {
        if (k % d === 0 && k !== d) {
          wrongs.push('$\\frac{' + (p * d) + '}{' + (q * d) + '}\\text{ L}$');
        }
      }
      if (p > 1 && H.gcd(p - 1, q) === 1) wrongs.push('$\\frac{' + (p - 1) + '}{' + q + '}\\text{ L}$');
      if (p + 1 < q && H.gcd(p + 1, q) === 1) wrongs.push('$\\frac{' + (p + 1) + '}{' + q + '}\\text{ L}$');
      wrongs.push('$\\frac{' + p + '}{' + (q + 1) + '}\\text{ L}$');
      wrongs.push('$\\frac{' + (p + 1) + '}{' + (q + 2) + '}\\text{ L}$');
      wrongs.push('$\\frac{' + p + '}{' + (q + 2) + '}\\text{ L}$');
      wrongs.push('$\\frac{' + (p + 1) + '}{' + (q + 1) + '}\\text{ L}$');
      wrongs.push('$\\frac{' + (p + 2) + '}{' + (q + 1) + '}\\text{ L}$');
      wrongs.push('$\\frac{' + p + '}{' + (q + 3) + '}\\text{ L}$');

      const figure = {
        tool: 'drawFracVisualE164H',
        input: {
          mode: 'strips',
          items: [{ parts: q, shaded: p, color: drink.color, rightFrac: num + '/' + den, rightUnit: 'L', show01: true }]
        }
      };

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = name + '는 ' + drink.name + H.josa(drink.name, '을를') + ' $\\frac{' + num + '}{' + den + '}\\text{ L}$ 마셨습니다. ' + name + '가 마신 ' + drink.name + '의 양은 몇 $\\text{L}$인지 기약분수로 나타낸 것을 고르세요.';
      const solution = '$\\frac{' + num + '}{' + den + '}$의 분모와 분자를 최대공약수인 $' + k + '$' + H.josa(k, '으로') + ' 나누면 $\\frac{' + p + '}{' + q + '}$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 2 (번호 2, 3, 3단계): 분모가 주어진 진분수 중 약분하여 특정 분수가 되는 분수 구하기
  T.push({
    id: 'w51102',
    name: '약분하여 주어진 분수가 되는 진분수 구하기',
    pages: [2, 3],
    level: 3,
    gen(R) {
      const basePairs = [
        [2, 5], [3, 5], [4, 5], [3, 7], [4, 7], [5, 7], [6, 7],
        [3, 8], [5, 8], [7, 8], [4, 9], [5, 9], [7, 9],
        [3, 11], [5, 11], [7, 11], [5, 12], [7, 12], [5, 13], [8, 13], [9, 13]
      ];
      const [p, q] = R.pick(basePairs);
      const k = R.int(3, 9);
      const num = p * k, den = q * k;

      const correct = '$\\frac{' + num + '}{' + den + '}$';
      const wrongs = [
        '$\\frac{' + (p * (k - 1)) + '}{' + den + '}$',
        '$\\frac{' + (p * (k + 1)) + '}{' + den + '}$',
        '$\\frac{' + (num + 2) + '}{' + den + '}$',
        '$\\frac{' + (num - 2 > 0 ? num - 2 : num + 3) + '}{' + den + '}$',
        '$\\frac{' + ((p + 1) * k) + '}{' + den + '}$',
        '$\\frac{' + (num + 1) + '}{' + den + '}$'
      ];

      const figure = {
        tool: 'drawFracDiagramE164H',
        input: {
          mode: 'box',
          lines: ['?/(' + den + ')  ->  ' + p + '/' + q]
        }
      };

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '분모가 $' + den + '$인 진분수 중에서 약분하면 $\\frac{' + p + '}{' + q + '}$' + H.josa('\\frac{' + p + '}{' + q + '}', '이가') + ' 되는 분수를 고르세요.';
      const solution = '$\\frac{' + p + '}{' + q + '}$의 분모와 분자에 $' + k + '$' + H.josa(k, '을를') + ' 곱하면 $\\frac{' + num + '}{' + den + '}$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 3 (번호 4, 5, 3단계): 분모와 분자를 같은 수로 나누어 약분하기
  T.push({
    id: 'w51103',
    name: '분모와 분자를 공약수로 나누어 약분하기',
    pages: [4, 5],
    level: 3,
    gen(R) {
      const bases = [
        [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7], [4, 7], [5, 7], [6, 7], [3, 8], [5, 8], [7, 8]
      ];
      const mults = [
        [2, 3, 6], [2, 4, 8], [3, 3, 9], [2, 5, 10], [3, 4, 12], [2, 7, 14], [3, 5, 15]
      ];
      const [a, b] = R.pick(bases);
      const [d1, d2, g] = R.pick(mults);
      const A = a * g, B = b * g;
      const n1 = A / d1, m1 = B / d1;
      const n2 = a, m2 = b;

      const figure = {
        tool: 'drawFracBoxE166H',
        input: {
          mode: 'eqLines',
          lines: [
            A + '/' + B + ' = F(' + A + ' ÷ ' + d1 + ', ' + B + ' ÷ ' + d1 + ') = [㉠]/[㉡]',
            A + '/' + B + ' = F(' + A + ' ÷ ' + g + ', ' + B + ' ÷ ' + g + ') = [㉢]/[㉣]'
          ]
        }
      };

      const correct = '㉠ $' + n1 + '$, ㉡ $' + m1 + '$, ㉢ $' + n2 + '$, ㉣ $' + m2 + '$';
      const wrongs = [
        '㉠ $' + m1 + '$, ㉡ $' + n1 + '$, ㉢ $' + n2 + '$, ㉣ $' + m2 + '$',
        '㉠ $' + n1 + '$, ㉡ $' + m1 + '$, ㉢ $' + m2 + '$, ㉣ $' + n2 + '$',
        '㉠ $' + (A / d2) + '$, ㉡ $' + (B / d2) + '$, ㉢ $' + n2 + '$, ㉣ $' + m2 + '$',
        '㉠ $' + (n1 + 1) + '$, ㉡ $' + m1 + '$, ㉢ $' + n2 + '$, ㉣ $' + (m2 + 1) + '$',
        '㉠ $' + n1 + '$, ㉡ $' + (m1 + 2) + '$, ㉢ $' + (n2 + 1) + '$, ㉣ $' + m2 + '$'
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '다음 약분 과정에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = '$\\frac{' + A + '}{' + B + '}$의 분모와 분자를 $' + d1 + '$' + H.josa(d1, '으로') + ' 나누면 $\\frac{' + n1 + '}{' + m1 + '}$이고, $' + g + '$' + H.josa(g, '으로') + ' 나누면 $\\frac{' + n2 + '}{' + m2 + '}$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 4 (번호 6, 7, 3단계): 최대공약수로 나누어 기약분수로 나타내기
  T.push({
    id: 'w51104',
    name: '최대공약수로 나누어 기약분수로 나타내기',
    pages: [6, 7],
    level: 3,
    gen(R) {
      const bases = [
        [1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [4, 7], [5, 7], [3, 8], [5, 8], [4, 9], [5, 9], [7, 9]
      ];
      const [a, b] = R.pick(bases);
      const g = R.int(4, 15);
      const A = a * g, B = b * g;

      const figure = {
        tool: 'drawFracBoxE166H',
        input: {
          mode: 'eqLines',
          lines: [
            A + H.josa(A, '과와') + ' ' + B + '의 최대공약수 : [㉠]',
            '-> ' + A + '/' + B + ' = F(' + A + ' ÷ [㉠], ' + B + ' ÷ [㉠]) = [㉡]/[㉢]'
          ]
        }
      };

      const correct = '㉠ $' + g + '$, ㉡ $' + a + '$, ㉢ $' + b + '$';
      const wrongs = [
        '㉠ $' + g + '$, ㉡ $' + b + '$, ㉢ $' + a + '$',
        '㉠ $' + (g + 2) + '$, ㉡ $' + a + '$, ㉢ $' + b + '$',
        '㉠ $' + g + '$, ㉡ $' + (a + 1) + '$, ㉢ $' + (b + 1) + '$',
        '㉠ $' + (g > 4 ? g - 2 : g + 3) + '$, ㉡ $' + a + '$, ㉢ $' + (b + 1) + '$',
        '㉠ $' + (a * b) + '$, ㉡ $' + a + '$, ㉢ $' + b + '$'
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '$\\frac{' + A + '}{' + B + '}$' + H.josa('\\frac{' + A + '}{' + B + '}', '을를') + ' 기약분수로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = '$' + A + '$' + H.josa(A, '과와') + ' $' + B + '$의 최대공약수는 $' + g + '$이므로 분모와 분자를 $' + g + '$' + H.josa(g, '으로') + ' 나누면 $\\frac{' + a + '}{' + b + '}$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 5 (번호 8, 9, 3단계): 약분하여 나타낼 수 있는 분수 고르기
  T.push({
    id: 'w51105',
    name: '약분하여 나타낼 수 있는 분수 고르기',
    pages: [8, 9],
    level: 3,
    gen(R) {
      const bases = [
        [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 7], [4, 7], [5, 7], [3, 8], [5, 8], [7, 8]
      ];
      const mults = [6, 8, 9, 10, 12, 14, 15, 16, 18];
      const [p, q] = R.pick(bases);
      const g = R.pick(mults);
      const A = p * g, B = q * g;

      const divs = H.divisors(g).filter(d => d > 1);
      const dPick = R.pick(divs);
      const cNum = A / dPick, cDen = B / dPick;
      const correct = '$\\frac{' + cNum + '}{' + cDen + '}$';

      const wrongs = [];
      const candPairs = [
        [p + 1, q], [p, q + 1], [p + 1, q + 2], [cNum + 1, cDen], [cNum, cDen + 2],
        [p * 2 + 1, q * 2], [p * 3 - 1, q * 3], [cNum + 2, cDen + 1]
      ];
      for (const [wn, wd] of candPairs) {
        if (wn > 0 && wn < wd && wn * q !== wd * p) {
          wrongs.push('$\\frac{' + wn + '}{' + wd + '}$');
        }
      }

      const figure = {
        tool: 'drawFracDiagramE164H',
        input: {
          mode: 'box',
          lines: [A + '/' + B + ' 를 약분하기']
        }
      };

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '$\\frac{' + A + '}{' + B + '}$' + H.josa('\\frac{' + A + '}{' + B + '}', '을를') + ' 약분하여 나타낼 수 있는 분수를 고르세요.';
      const solution = '$\\frac{' + A + '}{' + B + '}$의 분모와 분자를 공약수인 $' + dPick + '$' + H.josa(dPick, '으로') + ' 나누면 $\\frac{' + cNum + '}{' + cDen + '}$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 6 (번호 10, 4단계): 기약분수 고르기
  T.push({
    id: 'w51106',
    name: '기약분수 찾기',
    pages: [10],
    level: 4,
    gen(R) {
      const coprimes = [
        [8, 35], [17, 23], [9, 25], [11, 24], [13, 28], [16, 27], [14, 29], [15, 32],
        [19, 30], [12, 35], [7, 26], [11, 30], [13, 36], [17, 32], [21, 34]
      ];
      const redBases = [
        [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [3, 7], [4, 7], [5, 7], [3, 8], [5, 8], [4, 9], [5, 9], [3, 10], [7, 10]
      ];
      const [cn, cd] = R.pick(coprimes);
      const correct = '$\\frac{' + cn + '}{' + cd + '}$';

      const pickedBases = R.sample(redBases, 6);
      const wrongs = [];
      for (const [rn, rd] of pickedBases) {
        const k = R.int(2, 6);
        wrongs.push('$\\frac{' + (rn * k) + '}{' + (rd * k) + '}$');
      }

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '다음 중 기약분수를 고르세요.';
      const solution = '분모와 분자의 공약수가 $1$뿐인 분수는 $\\frac{' + cn + '}{' + cd + '}$이다.';
      return { question, choices, answer, solution };
    }
  });

  // 묶음 7 (번호 11, 2단계): 분모가 주어진 진분수 중 기약분수가 아닌 것 고르기
  T.push({
    id: 'w51107',
    name: '분모가 같은 진분수 중 기약분수가 아닌 것 찾기',
    pages: [11],
    level: 2,
    gen(R) {
      const dens = [8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28];
      const D = R.pick(dens);
      const irred = [], red = [];
      for (let n = 1; n < D; n++) {
        if (H.gcd(n, D) === 1) irred.push(n);
        else red.push(n);
      }
      const cNum = R.pick(red);
      const g = H.gcd(cNum, D);
      const correct = '$\\frac{' + cNum + '}{' + D + '}$';
      const wrongs = R.sample(irred, 5).map(n => '$\\frac{' + n + '}{' + D + '}$');

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '분모가 $' + D + '$인 진분수 중에서 기약분수가 아닌 것을 고르세요.';
      const solution = '$\\frac{' + cNum + '}{' + D + '}$' + H.josa('\\frac{' + cNum + '}{' + D + '}', '은는') + ' 분모와 분자를 $' + g + '$' + H.josa(g, '으로') + ' 더 약분할 수 있으므로 기약분수가 아니다.';
      return { question, choices, answer, solution };
    }
  });

  // 묶음 8 & 21(번호 37) (번호 12, 13, 37 - 4단계, 3단계): 분모의 곱과 최소공배수를 공통분모로 하여 통분하기
  T.push({
    id: 'w51108',
    name: '분모의 곱과 최소공배수로 통분하기 (4단계)',
    pages: [12, 13],
    level: 4,
    gen(R) {
      const pairs = [
        [1, 4, 7, 8], [3, 4, 5, 6], [1, 6, 3, 8], [2, 9, 5, 6], [3, 8, 7, 12],
        [5, 6, 4, 9], [1, 4, 5, 6], [3, 10, 4, 15], [5, 8, 1, 6], [7, 9, 5, 12],
        [3, 4, 3, 8], [2, 3, 5, 6], [4, 9, 7, 12], [3, 10, 7, 15]
      ];
      const [a, b, c, d] = R.pick(pairs);
      const mode = R.int(0, 1); // 0: 분모의 곱, 1: 최소공배수
      const prodD = b * d, prodN1 = a * d, prodN2 = c * b;
      const lcmD = H.lcm(b, d), lcmN1 = a * (lcmD / b), lcmN2 = c * (lcmD / d);

      const tD = mode === 0 ? prodD : lcmD;
      const tN1 = mode === 0 ? prodN1 : lcmN1;
      const tN2 = mode === 0 ? prodN2 : lcmN2;
      const oD = mode === 0 ? lcmD : prodD;
      const oN1 = mode === 0 ? lcmN1 : prodN1;
      const oN2 = mode === 0 ? lcmN2 : prodN2;
      const methodStr = mode === 0 ? '분모의 곱을' : '분모의 최소공배수를';

      const figure = {
        tool: 'drawFracBoxE166H',
        input: {
          mode: 'eqLines',
          lines: [
            '( ' + a + '/' + b + ' , ' + c + '/' + d + ' ) -> ( [㉠]/[㉡] , [㉢]/[㉣] )'
          ]
        }
      };

      const correct = '㉠ $' + tN1 + '$, ㉡ $' + tD + '$, ㉢ $' + tN2 + '$, ㉣ $' + tD + '$';
      const wrongs = [
        '㉠ $' + oN1 + '$, ㉡ $' + oD + '$, ㉢ $' + oN2 + '$, ㉣ $' + oD + '$',
        '㉠ $' + tN2 + '$, ㉡ $' + tD + '$, ㉢ $' + tN1 + '$, ㉣ $' + tD + '$',
        '㉠ $' + a + '$, ㉡ $' + tD + '$, ㉢ $' + c + '$, ㉣ $' + tD + '$',
        '㉠ $' + (tN1 + 2) + '$, ㉡ $' + tD + '$, ㉢ $' + (tN2 + 2) + '$, ㉣ $' + tD + '$',
        '㉠ $' + tN1 + '$, ㉡ $' + (tD + b) + '$, ㉢ $' + tN2 + '$, ㉣ $' + (tD + b) + '$'
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '$\\frac{' + a + '}{' + b + '}$' + H.josa('\\frac{' + a + '}{' + b + '}', '과와') + ' $\\frac{' + c + '}{' + d + '}$' + H.josa('\\frac{' + c + '}{' + d + '}', '을를') + ' ' + methodStr + ' 공통분모로 하여 통분하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = methodStr + ' 구하면 $' + tD + '$이므로 통분하면 $\\left(\\frac{' + tN1 + '}{' + tD + '}, \\frac{' + tN2 + '}{' + tD + '}\\right)$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 9 (번호 14, 15, 3단계): 공통분모가 될 수 없는 수 고르기
  T.push({
    id: 'w51109',
    name: '공통분모가 될 수 없는 수 찾기',
    pages: [14, 15],
    level: 3,
    gen(R) {
      const dens = [4, 6, 8, 9, 10, 12, 14, 15, 18, 20, 21, 24];
      const dpairs = [];
      for (const x of dens) for (const y of dens) if (x < y && y % x !== 0 && H.gcd(x, y) > 1 && H.lcm(x, y) <= 120) dpairs.push([x, y]);
      const [b, d] = R.pick(dpairs);
      const numsOf = (m) => { const r = []; for (let t = 1; t < m; t++) if (H.gcd(t, m) === 1) r.push(t); return r; };
      const a = R.pick(numsOf(b)), c = R.pick(numsOf(d));
      const L = H.lcm(b, d);

      const wrongs = [L, L * 2, L * 3, L * 4, L * 5];
      const candWrong = [L + b, L + d, L * 2 + b, L * 2 - d, L * 3 + d, L * 3 - b].filter(w => w > 0 && w % L !== 0 && w % b === 0 || w % d === 0 && w % L !== 0);
      const correct = R.pick(candWrong);

      const figure = {
        tool: 'drawFracDiagramE164H',
        input: {
          mode: 'box',
          lines: ['( ' + a + '/' + b + ' , ' + c + '/' + d + ' )']
        }
      };

      const { choices, answer } = H.choices(R, '$' + correct + '$', wrongs.map(x => '$' + x + '$'));
      const question = '두 분수 $\\frac{' + a + '}{' + b + '}$' + H.josa('\\frac{' + a + '}{' + b + '}', '과와') + ' $\\frac{' + c + '}{' + d + '}$' + H.josa('\\frac{' + c + '}{' + d + '}', '을를') + ' 통분하려고 합니다. 공통분모가 될 수 없는 수를 고르세요.';
      const solution = '공통분모는 두 분모 $' + b + '$' + H.josa(b, '과와') + ' $' + d + '$의 최소공배수인 $' + L + '$의 배수여야 하므로 $' + correct + '$' + H.josa(correct, '은는') + ' 공통분모가 될 수 없다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 10 (번호 16, 4단계): 여러 공통분모로 차례로 통분하기 (4단계)
  T.push({
    id: 'w51110',
    name: '여러 공통분모로 통분하기 (4단계)',
    pages: [16],
    level: 4,
    gen(R) {
      const [a, b, c, d] = genPair(R, { maxD: 9, maxL: 40 });
      const L1 = H.lcm(b, d), L2 = L1 * 2;
      const n1 = a * (L1 / b), n2 = c * (L1 / d);
      const n3 = a * (L2 / b), n4 = c * (L2 / d);

      const figure = {
        tool: 'drawFracBoxE166H',
        input: {
          mode: 'eqLines',
          lines: [
            '( ' + a + '/' + b + ' , ' + c + '/' + d + ' ) -> ( [㉠]/' + L1 + ' , [㉡]/' + L1 + ' ) , ( [㉢]/' + L2 + ' , [㉣]/' + L2 + ' )'
          ]
        }
      };

      const correct = '㉠ $' + n1 + '$, ㉡ $' + n2 + '$, ㉢ $' + n3 + '$, ㉣ $' + n4 + '$';
      const wrongs = [
        '㉠ $' + n2 + '$, ㉡ $' + n1 + '$, ㉢ $' + n4 + '$, ㉣ $' + n3 + '$',
        '㉠ $' + n1 + '$, ㉡ $' + n2 + '$, ㉢ $' + (n3 + 2) + '$, ㉣ $' + (n4 + 2) + '$',
        '㉠ $' + a + '$, ㉡ $' + c + '$, ㉢ $' + n3 + '$, ㉣ $' + n4 + '$',
        '㉠ $' + (n1 + 1) + '$, ㉡ $' + (n2 + 1) + '$, ㉢ $' + n3 + '$, ㉣ $' + n4 + '$',
        '㉠ $' + n1 + '$, ㉡ $' + n2 + '$, ㉢ $' + n1 + '$, ㉣ $' + n2 + '$'
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '두 분수를 통분하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = '공통분모를 $' + L1 + '$' + H.josa(L1, '으로') + ' 하면 $\\left(\\frac{' + n1 + '}{' + L1 + '}, \\frac{' + n2 + '}{' + L1 + '}\\right)$이고, $' + L2 + '$' + H.josa(L2, '으로') + ' 하면 $\\left(\\frac{' + n3 + '}{' + L2 + '}, \\frac{' + n4 + '}{' + L2 + '}\\right)$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 11 (번호 17, 3단계): 여러 공통분모로 차례로 통분하기 (3단계)
  T.push({
    id: 'w51111',
    name: '여러 공통분모로 통분하기 (3단계)',
    pages: [17],
    level: 3,
    gen(R) {
      const [a, b, c, d] = genPair(R, { maxD: 9, maxL: 40 });
      const L1 = H.lcm(b, d), L2 = L1 * 2;
      const n1 = a * (L1 / b), n2 = c * (L1 / d);
      const n3 = a * (L2 / b), n4 = c * (L2 / d);

      const figure = {
        tool: 'drawFracBoxE166H',
        input: {
          mode: 'eqLines',
          lines: [
            '( ' + a + '/' + b + ' , ' + c + '/' + d + ' ) -> ( [㉠]/' + L1 + ' , [㉡]/' + L1 + ' ) , ( [㉢]/' + L2 + ' , ' + n4 + '/[㉣] )'
          ]
        }
      };

      const correct = '㉠ $' + n1 + '$, ㉡ $' + n2 + '$, ㉢ $' + n3 + '$, ㉣ $' + L2 + '$';
      const wrongs = [
        '㉠ $' + n2 + '$, ㉡ $' + n1 + '$, ㉢ $' + n3 + '$, ㉣ $' + L2 + '$',
        '㉠ $' + n1 + '$, ㉡ $' + n2 + '$, ㉢ $' + n4 + '$, ㉣ $' + L2 + '$',
        '㉠ $' + n1 + '$, ㉡ $' + n2 + '$, ㉢ $' + n3 + '$, ㉣ $' + L1 + '$',
        '㉠ $' + (n1 + 2) + '$, ㉡ $' + n2 + '$, ㉢ $' + (n3 + 2) + '$, ㉣ $' + L2 + '$',
        '㉠ $' + a + '$, ㉡ $' + c + '$, ㉢ $' + n3 + '$, ㉣ $' + (L2 + b) + '$'
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '두 분수를 통분하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = '공통분모가 $' + L1 + '$일 때 $\\left(\\frac{' + n1 + '}{' + L1 + '}, \\frac{' + n2 + '}{' + L1 + '}\\right)$이고, 공통분모가 $' + L2 + '$일 때 $\\left(\\frac{' + n3 + '}{' + L2 + '}, \\frac{' + n4 + '}{' + L2 + '}\\right)$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 12 (번호 18, 19, 4단계): 가장 작은 수를 공통분모로 하여 통분하기
  T.push({
    id: 'w51112',
    name: '가장 작은 수를 공통분모로 하여 통분하기',
    pages: [18, 19],
    level: 4,
    gen(R) {
      const [a, b, c, d] = genPair(R, { maxD: 21, maxL: 90, needGcd: true });
      const L = H.lcm(b, d);
      const n1 = a * (L / b), n2 = c * (L / d);
      const P = b * d;
      const p1 = a * d, p2 = c * b;

      const figure = {
        tool: 'drawFracDiagramE164H',
        input: {
          mode: 'box',
          lines: ['( ' + a + '/' + b + ' , ' + c + '/' + d + ' )']
        }
      };

      const correct = '$\\left(\\frac{' + n1 + '}{' + L + '}, \\frac{' + n2 + '}{' + L + '}\\right)$';
      const wrongs = [
        '$\\left(\\frac{' + p1 + '}{' + P + '}, \\frac{' + p2 + '}{' + P + '}\\right)$',
        '$\\left(\\frac{' + n2 + '}{' + L + '}, \\frac{' + n1 + '}{' + L + '}\\right)$',
        '$\\left(\\frac{' + a + '}{' + L + '}, \\frac{' + c + '}{' + L + '}\\right)$',
        '$\\left(\\frac{' + (n1 + 2) + '}{' + L + '}, \\frac{' + (n2 + 2) + '}{' + L + '}\\right)$',
        '$\\left(\\frac{' + (n1 * 2) + '}{' + (L * 2) + '}, \\frac{' + (n2 * 2) + '}{' + (L * 2) + '}\\right)$'
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '$\\frac{' + a + '}{' + b + '}$' + H.josa('\\frac{' + a + '}{' + b + '}', '과와') + ' $\\frac{' + c + '}{' + d + '}$' + H.josa('\\frac{' + c + '}{' + d + '}', '을를') + ' 두 분모의 최소공배수를 공통분모로 하여 바르게 통분한 것을 고르세요.';
      const solution = '$' + b + '$' + H.josa(b, '과와') + ' $' + d + '$의 최소공배수는 $' + L + '$이므로 통분하면 $\\left(\\frac{' + n1 + '}{' + L + '}, \\frac{' + n2 + '}{' + L + '}\\right)$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 13 (번호 20, 21, 4단계): 최소공배수를 공통분모로 하여 바르게/잘못 통분한 것 고르기
  T.push({
    id: 'w51113',
    name: '최소공배수로 바르게 통분한 것 찾기',
    pages: [20, 21],
    level: 4,
    gen(R) {
      const pairs = [
        [2, 9, 8, 15], [3, 8, 9, 14], [9, 14, 7, 10], [9, 25, 8, 15], [5, 6, 7, 15],
        [3, 10, 5, 12], [7, 12, 5, 18], [4, 9, 7, 12], [5, 8, 7, 12], [2, 15, 7, 10],
        [3, 14, 5, 21], [7, 15, 11, 20]
      ];
      const askRight = R.int(0, 1) === 1;
      const picked = R.sample(pairs, 5);

      const makeItem = (arr, isCorrect) => {
        const [a, b, c, d] = arr;
        const L = H.lcm(b, d);
        const n1 = a * (L / b), n2 = c * (L / d);
        if (isCorrect) {
          return '$\\left(\\frac{' + a + '}{' + b + '}, \\frac{' + c + '}{' + d + '}\\right) \\rightarrow \\left(\\frac{' + n1 + '}{' + L + '}, \\frac{' + n2 + '}{' + L + '}\\right)$';
        }
        const errType = R.int(0, 2);
        if (errType === 0 && b * d !== L) {
          const P = b * d;
          return '$\\left(\\frac{' + a + '}{' + b + '}, \\frac{' + c + '}{' + d + '}\\right) \\rightarrow \\left(\\frac{' + (a * d) + '}{' + P + '}, \\frac{' + (c * b) + '}{' + P + '}\\right)$';
        } else if (errType === 1) {
          return '$\\left(\\frac{' + a + '}{' + b + '}, \\frac{' + c + '}{' + d + '}\\right) \\rightarrow \\left(\\frac{' + (n1 + 3) + '}{' + L + '}, \\frac{' + n2 + '}{' + L + '}\\right)$';
        } else {
          const L2 = L * 2;
          return '$\\left(\\frac{' + a + '}{' + b + '}, \\frac{' + c + '}{' + d + '}\\right) \\rightarrow \\left(\\frac{' + (n1 * 2) + '}{' + L2 + '}, \\frac{' + (n2 * 2) + '}{' + L2 + '}\\right)$';
        }
      };

      const targetPair = picked[0];
      const [ta, tb, tc, td] = targetPair;
      const tL = H.lcm(tb, td), tn1 = ta * (tL / tb), tn2 = tc * (tL / td);
      const correct = makeItem(targetPair, askRight);
      const wrongs = picked.slice(1).map(p => makeItem(p, !askRight));
      // 보조 오답 1개 추가
      wrongs.push(makeItem([1, 6, 5, 9], !askRight));

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = askRight
        ? '분모의 최소공배수를 공통분모로 하여 바르게 통분한 것을 고르세요.'
        : '분모의 최소공배수를 공통분모로 하여 통분한 것 중에서 잘못 통분한 것을 고르세요.';
      const solution = '$\\frac{' + ta + '}{' + tb + '}$' + H.josa('\\frac{' + ta + '}{' + tb + '}', '과와') + ' $\\frac{' + tc + '}{' + td + '}$의 분모의 최소공배수는 $' + tL + '$이므로 바르게 통분하면 $\\left(\\frac{' + tn1 + '}{' + tL + '}, \\frac{' + tn2 + '}{' + tL + '}\\right)$이다.';
      return { question, choices, answer, solution };
    }
  });

  // 묶음 14 (번호 22, 23, 4단계): 통분한 결과를 보고 원래 분수의 분모·분자 구하기
  T.push({
    id: 'w51114',
    name: '통분한 결과에서 원래 분수의 빈칸 구하기',
    pages: [22, 23],
    level: 4,
    gen(R) {
      const [a, b, c, d] = genPair(R, { maxD: 15, maxL: 60 });
      const L = H.lcm(b, d);
      const n1 = a * (L / b), n2 = c * (L / d);

      const figure = {
        tool: 'drawFracBoxE166H',
        input: {
          mode: 'eqLines',
          lines: [
            '( [㉠]/' + b + ' , ' + c + '/[㉡] ) -> ( ' + n1 + '/' + L + ' , ' + n2 + '/' + L + ' )'
          ]
        }
      };

      const correct = '㉠ $' + a + '$, ㉡ $' + d + '$';
      const wrongs = [
        '㉠ $' + d + '$, ㉡ $' + a + '$',
        '㉠ $' + (a + 1) + '$, ㉡ $' + d + '$',
        '㉠ $' + a + '$, ㉡ $' + (d + 2) + '$',
        '㉠ $' + (L / b) + '$, ㉡ $' + (L / d) + '$',
        '㉠ $' + (a + 1) + '$, ㉡ $' + (d + 1) + '$'
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '어떤 두 분수를 통분한 것입니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = '$\\frac{' + n1 + '}{' + L + '} = \\frac{' + a + '}{' + b + '}$이므로 ㉠은 $' + a + '$이고, $\\frac{' + n2 + '}{' + L + '} = \\frac{' + c + '}{' + d + '}$이므로 ㉡은 $' + d + '$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 15 (번호 24, 25, 4단계): 두 분수를 약분하여 크기 비교하기 (4단계)
  T.push({
    id: 'w51115',
    name: '두 분수를 약분하여 크기 비교하기 (4단계)',
    pages: [24, 25],
    level: 4,
    gen(R) {
      const commonDens = [6, 7, 8, 9, 10, 11, 12];
      const D = R.pick(commonDens);
      const nums = [];
      for (let n = 1; n < D; n++) nums.push(n);
      const [n1, n2] = R.sample(nums, 2);
      const k1 = R.int(2, 6);
      let k2 = R.int(2, 7);
      if (k2 === k1) k2 = (k2 % 6) + 2;

      const A1 = n1 * k1, B1 = D * k1;
      const A2 = n2 * k2, B2 = D * k2;
      const sign = n1 > n2 ? '>' : '<';
      const oppSign = n1 > n2 ? '<' : '>';

      const figure = {
        tool: 'drawFracDiagramE167H',
        input: {
          mode: 'box',
          boxed: true,
          lines: [
            '( ' + A1 + '/' + B1 + ' , ' + A2 + '/' + B2 + ' ) -> ( [㉠]/' + D + ' , [㉡]/' + D + ' )',
            '-> ' + A1 + '/' + B1 + ' (㉢) ' + A2 + '/' + B2
          ]
        }
      };

      const correct = '㉠ $' + n1 + '$, ㉡ $' + n2 + '$, ㉢ $' + sign + '$';
      const wrongs = [
        '㉠ $' + n1 + '$, ㉡ $' + n2 + '$, ㉢ $' + oppSign + '$',
        '㉠ $' + n2 + '$, ㉡ $' + n1 + '$, ㉢ $' + sign + '$',
        '㉠ $' + n2 + '$, ㉡ $' + n1 + '$, ㉢ $' + oppSign + '$',
        '㉠ $' + (n1 + 1) + '$, ㉡ $' + n2 + '$, ㉢ $' + sign + '$',
        '㉠ $' + n1 + '$, ㉡ $' + (n2 + 1) + '$, ㉢ $=$'
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '두 분수를 약분하여 크기를 비교하려고 합니다. ㉠, ㉡에 알맞은 수와 ㉢에 알맞은 부등호를 차례로 짝 지은 것을 고르세요.';
      const solution = '두 분수를 약분하면 $\\frac{' + n1 + '}{' + D + '}$, $\\frac{' + n2 + '}{' + D + '}$이므로 $\\frac{' + A1 + '}{' + B1 + '} ' + sign + ' \\frac{' + A2 + '}{' + B2 + '}$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 16 (번호 26, 27, 28, 29, 3단계): 분모가 다른 두 분수의 크기 비교하기
  T.push({
    id: 'w51116',
    name: '두 분수의 크기 비교하기',
    pages: [26, 27, 28, 29],
    level: 3,
    gen(R) {
      const pairs = [
        [2, 3, 4, 5], [5, 8, 7, 9], [3, 8, 7, 10], [3, 4, 5, 7], [4, 9, 5, 12],
        [5, 6, 7, 8], [2, 5, 3, 7], [7, 12, 3, 5], [5, 9, 3, 5], [4, 7, 5, 9],
        [3, 10, 2, 7], [7, 8, 8, 9], [5, 12, 3, 8], [6, 7, 4, 5], [2, 9, 3, 10]
      ];
      let [a, b, c, d] = R.pick(pairs);
      if (R.int(0, 1) === 1) {
        [a, b, c, d] = [c, d, a, b];
      }
      const L = H.lcm(b, d);
      const n1 = a * (L / b), n2 = c * (L / d);
      const sign = n1 > n2 ? '>' : '<';
      const oppSign = n1 > n2 ? '<' : '>';


      const correct = '$\\frac{' + a + '}{' + b + '} ' + sign + ' \\frac{' + c + '}{' + d + '}$';
      const wrongs = [
        '$\\frac{' + a + '}{' + b + '} ' + oppSign + ' \\frac{' + c + '}{' + d + '}$',
        '$\\frac{' + a + '}{' + b + '} = \\frac{' + c + '}{' + d + '}$',
        '$\\frac{' + a + '}{' + b + '} ' + oppSign + ' \\frac{' + a + '}{' + d + '}$',
        '$\\frac{' + c + '}{' + b + '} = \\frac{' + c + '}{' + d + '}$',
        '$\\frac{' + a + '}{' + d + '} = \\frac{' + c + '}{' + b + '}$'
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '두 분수의 크기를 바르게 비교한 것을 고르세요.';
      const solution = '두 분수를 통분하면 $\\frac{' + n1 + '}{' + L + '}$, $\\frac{' + n2 + '}{' + L + '}$이므로 $\\frac{' + a + '}{' + b + '} ' + sign + ' \\frac{' + c + '}{' + d + '}$이다.';
      return { question, choices, answer, solution };
    }
  });

  // 묶음 17 (번호 30, 4단계): 분수의 크기를 비교하여 갈림길 따라 내려가기
  T.push({
    id: 'w51117',
    name: '분수의 크기를 비교하여 길 찾기',
    pages: [30],
    level: 4,
    gen(R) {
      const foodSets = [
        ['귤', '땅콩', '당근', '감자', '밤', '사과', '과자'],
        ['딸기', '포도', '수박', '참외', '배', '자두', '키위'],
        ['빵', '떡', '우유', '주스', '사탕', '젤리', '쿠키'],
        ['오이', '당근', '호두', '대추', '밤', '감자', '땅콩']
      ];
      const items = R.pick(foodSets);
      const goSmaller = R.int(0, 1) === 0; // true: 작은 분수, false: 큰 분수

      const n1Cases = [
        { pair: ['2/3', '3/5'], smallIdx: 1 },
        { pair: ['3/4', '4/5'], smallIdx: 0 },
        { pair: ['5/6', '3/4'], smallIdx: 1 },
        { pair: ['2/5', '3/7'], smallIdx: 0 }
      ];
      const n2Cases = [
        { pair: ['2 1/2', '2 3/8'], smallIdx: 1 },
        { pair: ['1 2/3', '1 3/4'], smallIdx: 0 },
        { pair: ['2 3/5', '2 1/2'], smallIdx: 1 },
        { pair: ['1 3/8', '1 2/5'], smallIdx: 0 }
      ];
      const n3Cases = [
        { pair: ['1/6', '2/9'], smallIdx: 0 },
        { pair: ['3/8', '1/3'], smallIdx: 1 },
        { pair: ['2/7', '1/3'], smallIdx: 0 }
      ];
      const leftLeaves = [
        { pair: ['9/20', '3/4'], smallIdx: 0 },
        { pair: ['5/8', '1/2'], smallIdx: 1 },
        { pair: ['2/5', '3/7'], smallIdx: 0 }
      ];
      const midRightLeaf = ['7/12', '5/12', '7/10'];
      const rightLeaves = [
        { pair: ['1/4', '7/18'], smallIdx: 0 },
        { pair: ['2/5', '3/10'], smallIdx: 1 },
        { pair: ['1/3', '5/12'], smallIdx: 0 }
      ];

      const c1 = R.pick(n1Cases);
      const c2 = R.pick(n2Cases);
      const c3 = R.pick(n3Cases.filter(x => (goSmaller ? x.smallIdx === 0 : x.smallIdx === 1)));
      const cL = R.pick(leftLeaves);
      const mR = R.pick(midRightLeaf);
      const cR = R.pick(rightLeaves);

      // 경로 추적
      const dir1 = goSmaller ? c1.smallIdx : 1 - c1.smallIdx;
      let targetIdx = 0;
      if (dir1 === 0) {
        const dirL = goSmaller ? cL.smallIdx : 1 - cL.smallIdx;
        targetIdx = dirL === 0 ? 0 : 1;
      } else {
        const dir2 = goSmaller ? c2.smallIdx : 1 - c2.smallIdx;
        if (dir2 === 0) {
          const dir3 = goSmaller ? c3.smallIdx : 1 - c3.smallIdx;
          if (dir3 === 0) {
            targetIdx = 2;
          } else {
            // 1/6 vs 2/9 중 오른쪽으로 가면 감자(3)와 mR(4) 중 원래 그림에서는 감자는 빈칸이지만 둘 다 분수 비교가 되도록 처리
            targetIdx = 4;
          }
        } else {
          const dirR = goSmaller ? cR.smallIdx : 1 - cR.smallIdx;
          targetIdx = dirR === 0 ? 5 : 6;
        }
      }

      const figure = {
        tool: 'drawMonkeyTreew511',
        input: {
          n1: c1.pair,
          n2: c2.pair,
          n3: c3.pair,
          n4: [cL.pair[0], cL.pair[1], mR, cR.pair[0], cR.pair[1]],
          items: items
        }
      };

      const correct = items[targetIdx];
      const wrongs = items.filter((_, idx) => idx !== targetIdx);
      const ruleText = goSmaller ? '더 작은 분수' : '더 큰 분수';

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '원숭이가 갈림길에서 ' + ruleText + '를 따라 내려가면 무엇을 먹게 되는지 고르세요.';
      const solution = '갈림길마다 두 분수의 크기를 비교하여 ' + ruleText + '를 따라 내려가면 ' + correct + H.josa(correct, '을를') + ' 먹게 된다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 18 (번호 31, 32, 3단계): 분수의 크기 비교가 잘못된 것 고르기
  T.push({
    id: 'w51118',
    name: '분수의 크기 비교가 잘못된 것 찾기',
    pages: [31, 32],
    level: 3,
    gen(R) {
      const pool = [
        [1, 4, 1, 5], [3, 8, 2, 5], [3, 4, 7, 10], [7, 11, 12, 13], [5, 6, 9, 14],
        [3, 10, 5, 12], [8, 9, 6, 7], [11, 20, 9, 15], [1, 2, 4, 9], [1, 3, 1, 2],
        [2, 3, 5, 8], [4, 7, 3, 5], [5, 8, 7, 12], [3, 5, 7, 12], [4, 9, 3, 7]
      ];
      const picked = R.sample(pool, 6);

      const fmt = ([a, b, c, d], makeTrue) => {
        const isGt = a * d > c * b;
        const sign = makeTrue ? (isGt ? '>' : '<') : (isGt ? '<' : '>');
        return '$\\frac{' + a + '}{' + b + '} ' + sign + ' \\frac{' + c + '}{' + d + '}$';
      };

      const [ta, tb, tc, td] = picked[0];
      const tL = H.lcm(tb, td);
      const tn1 = ta * (tL / tb), tn2 = tc * (tL / td);
      const trueSign = tn1 > tn2 ? '>' : '<';

      const correct = fmt(picked[0], false);
      const wrongs = picked.slice(1).map(p => fmt(p, true));

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '다음 중에서 두 분수의 크기를 잘못 비교한 것을 고르세요.';
      const solution = '$\\frac{' + ta + '}{' + tb + '} = \\frac{' + tn1 + '}{' + tL + '}$, $\\frac{' + tc + '}{' + td + '} = \\frac{' + tn2 + '}{' + tL + '}$이므로 $\\frac{' + ta + '}{' + tb + '} ' + trueSign + ' \\frac{' + tc + '}{' + td + '}$이다.';
      return { question, choices, answer, solution };
    }
  });

  // 묶음 19 (번호 33, 34, 35, 4단계): 분수의 크기 비교 실생활 문장제 (4단계)
  T.push({
    id: 'w51119',
    name: '분수의 크기 비교 문장제 (4단계)',
    pages: [33, 34, 35],
    level: 4,
    gen(R) {
      const subjects = [
        ['수학', '영어', '국어', '과학', '사회'],
        ['피아노', '태권도', '수영', '미술', '줄넘기'],
        ['독서', '일기 쓰기', '숙제', '복습', '운동']
      ];
      const names = ['정민이', '철민이', '재훈이', '수빈이', '하윤이', '도현이', '지유'];
      const fracPairs = [
        [7, 15, 5, 6], [3, 4, 5, 7], [5, 8, 7, 12], [4, 9, 1, 2], [7, 10, 2, 3],
        [5, 6, 7, 9], [3, 8, 2, 5], [5, 12, 4, 9], [7, 8, 5, 6], [3, 5, 5, 8]
      ];
      const group = R.pick(subjects);
      const [item1, item2, ...restItems] = R.shuffle(group);
      const name = R.pick(names);
      let [a, b, c, d] = R.pick(fracPairs);
      if (R.int(0, 1) === 1) [a, b, c, d] = [c, d, a, b];
      const w = R.int(0, 1); // 0: 진분수, 1: 대분수 1

      const L = H.lcm(b, d);
      const n1 = a * (L / b), n2 = c * (L / d);
      const winner = n1 > n2 ? item1 : item2;
      const loser = n1 > n2 ? item2 : item1;

      const f1 = (w ? '1' : '') + '\\frac{' + a + '}{' + b + '}';
      const f2 = (w ? '1' : '') + '\\frac{' + c + '}{' + d + '}';
      const tf1 = (w ? '1' : '') + '\\frac{' + n1 + '}{' + L + '}';
      const tf2 = (w ? '1' : '') + '\\frac{' + n2 + '}{' + L + '}';

      const figure = {
        tool: 'drawFracDiagramE167H',
        input: {
          mode: 'twoGrid',
          items: [item1 + ' : ' + (w ? '1 ' : '') + a + '/' + b, item2 + ' : ' + (w ? '1 ' : '') + c + '/' + d],
          rounded: true
        }
      };

      const correct = winner;
      const wrongs = [loser, ...restItems, '같다'];

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = name + '는 ' + item1 + ' 활동을 $' + f1 + '$시간 하였고, ' + item2 + ' 활동을 $' + f2 + '$시간 하였습니다. ' + item1 + H.josa(item1, '과와') + ' ' + item2 + ' 중에서 더 오래 한 활동은 어느 것인지 고르세요.';
      const solution = '두 분수를 통분하면 $' + tf1 + '$, $' + tf2 + '$이므로 더 오래 한 활동은 ' + winner + '이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 20 (번호 36, 3단계): 두 끈의 길이 비교하기 (3단계)
  T.push({
    id: 'w51120',
    name: '두 물건의 길이 비교하기 (3단계)',
    pages: [36],
    level: 3,
    gen(R) {
      const colors = ['노란', '초록', '빨간', '파란', '보라', '하얀', '검은'];
      const objects = ['끈', '리본', '테이프', '막대', '철사'];
      const [c1, c2, ...restC] = R.shuffle(colors);
      const obj = R.pick(objects);
      const pairs = [
        [3, 4, 7, 9], [2, 3, 5, 8], [3, 5, 7, 12], [5, 6, 7, 8], [4, 7, 1, 2],
        [3, 8, 5, 12], [5, 9, 3, 5], [7, 10, 3, 4], [2, 5, 3, 7], [4, 9, 5, 12]
      ];
      let [a, b, c, d] = R.pick(pairs);
      if (R.int(0, 1) === 1) [a, b, c, d] = [c, d, a, b];
      const w = R.int(1, 3);

      const L = H.lcm(b, d);
      const n1 = a * (L / b), n2 = c * (L / d);
      const item1 = c1 + ' ' + obj, item2 = c2 + ' ' + obj;
      const winner = n1 > n2 ? item1 : item2;
      const loser = n1 > n2 ? item2 : item1;

      const figure = {
        tool: 'drawFracDiagramE167H',
        input: {
          mode: 'twoGrid',
          items: [item1 + ' : ' + w + ' ' + a + '/' + b, item2 + ' : ' + w + ' ' + c + '/' + d],
          rounded: true
        }
      };

      const correct = winner;
      const wrongs = [loser, ...restC.slice(0, 3).map(col => col + ' ' + obj)];

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = item1 + '의 길이는 $' + w + '\\frac{' + a + '}{' + b + '}\\text{ m}$, ' + item2 + '의 길이는 $' + w + '\\frac{' + c + '}{' + d + '}\\text{ m}$입니다. 어느 ' + obj + H.josa(obj, '이가') + ' 더 긴지 고르세요.';
      const solution = '분수 부분을 통분하면 $' + w + '\\frac{' + n1 + '}{' + L + '}$, $' + w + '\\frac{' + n2 + '}{' + L + '}$이므로 ' + winner + H.josa(winner, '이가') + ' 더 길다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 21 (번호 37, 38, 3단계): 분모의 곱과 최소공배수를 이용하여 두 가지 방법으로 통분하기 (3단계)
  T.push({
    id: 'w51121',
    name: '분모의 곱과 최소공배수로 통분하는 과정 (3단계)',
    pages: [37, 38],
    level: 3,
    gen(R) {
      const pairs = [
        [3, 10, 7, 8], [1, 4, 7, 8], [3, 4, 5, 6], [5, 6, 3, 8], [3, 8, 5, 12],
        [2, 9, 5, 6], [7, 10, 4, 15], [1, 6, 5, 8], [5, 9, 7, 12], [3, 10, 5, 6],
        [7, 8, 5, 12], [4, 9, 5, 6]
      ];
      const [a, b, c, d] = R.pick(pairs);
      const mode = R.int(0, 1); // 0: 분모의 곱, 1: 최소공배수
      const D = mode === 0 ? b * d : H.lcm(b, d);
      const m1 = D / b, m2 = D / d;
      const n1 = a * m1, n2 = c * m2;
      const methodStr = mode === 0 ? '두 분모의 곱을' : '두 분모의 최소공배수를';

      const figure = {
        tool: 'drawFracBoxE166H',
        input: {
          mode: 'eqLines',
          lines: [
            a + '/' + b + ' = F(' + a + ' × [㉠], ' + b + ' × ' + m1 + ') = [㉡]/' + D,
            c + '/' + d + ' = F(' + c + ' × ' + m2 + ', ' + d + ' × [㉢]) = [㉣]/' + D
          ]
        }
      };

      const correct = '㉠ $' + m1 + '$, ㉡ $' + n1 + '$, ㉢ $' + m2 + '$, ㉣ $' + n2 + '$';
      const wrongs = [
        '㉠ $' + m2 + '$, ㉡ $' + n1 + '$, ㉢ $' + m1 + '$, ㉣ $' + n2 + '$',
        '㉠ $' + m1 + '$, ㉡ $' + n2 + '$, ㉢ $' + m2 + '$, ㉣ $' + n1 + '$',
        '㉠ $' + m1 + '$, ㉡ $' + (n1 + 2) + '$, ㉢ $' + m2 + '$, ㉣ $' + (n2 + 2) + '$',
        '㉠ $' + d + '$, ㉡ $' + (a * d) + '$, ㉢ $' + b + '$, ㉣ $' + (c * b) + '$',
        '㉠ $' + (m1 + 1) + '$, ㉡ $' + n1 + '$, ㉢ $' + (m2 + 1) + '$, ㉣ $' + n2 + '$'
      ];
      // mode===0 일 때 d===m1 이어서 오답과 정답이 겹칠 경우 대비 보조 오답
      wrongs.push('㉠ $' + (m1 + 2) + '$, ㉡ $' + (n1 + 4) + '$, ㉢ $' + m2 + '$, ㉣ $' + n2 + '$');

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '$\\frac{' + a + '}{' + b + '}$' + H.josa('\\frac{' + a + '}{' + b + '}', '과와') + ' $\\frac{' + c + '}{' + d + '}$' + H.josa('\\frac{' + c + '}{' + d + '}', '을를') + ' ' + methodStr + ' 공통분모로 하여 통분하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const solution = '공통분모가 $' + D + '$이므로 첫째 분수의 분모와 분자에 $' + m1 + '$' + H.josa(m1, '을를') + ' 곱하면 $\\frac{' + n1 + '}{' + D + '}$이고, 둘째 분수의 분모와 분자에 $' + m2 + '$' + H.josa(m2, '을를') + ' 곱하면 $\\frac{' + n2 + '}{' + D + '}$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 22 (번호 39, 40, 3단계): 두 분수를 약분하여 크기 비교하기 (3단계)
  T.push({
    id: 'w51122',
    name: '두 분수를 약분하여 크기 비교하기 (3단계)',
    pages: [39, 40],
    level: 3,
    gen(R) {
      const commonDens = [5, 6, 7, 8, 9, 10];
      const D = R.pick(commonDens);
      const nums = [];
      for (let n = 1; n < D; n++) nums.push(n);
      const [n1, n2] = R.sample(nums, 2);
      const k1 = R.int(2, 5);
      let k2 = R.int(3, 6);
      if (k2 === k1) k2++;

      const A1 = n1 * k1, B1 = D * k1;
      const A2 = n2 * k2, B2 = D * k2;
      const sign = n1 > n2 ? '>' : '<';
      const oppSign = n1 > n2 ? '<' : '>';

      const figure = {
        tool: 'drawFracDiagramE167H',
        input: {
          mode: 'box',
          boxed: true,
          lines: [
            '( ' + A1 + '/' + B1 + ' , ' + A2 + '/' + B2 + ' ) -> ( [㉠]/' + D + ' , [㉡]/' + D + ' )',
            '-> ' + A1 + '/' + B1 + ' (㉢) ' + A2 + '/' + B2
          ]
        }
      };

      const correct = '㉠ $' + n1 + '$, ㉡ $' + n2 + '$, ㉢ $' + sign + '$';
      const wrongs = [
        '㉠ $' + n1 + '$, ㉡ $' + n2 + '$, ㉢ $' + oppSign + '$',
        '㉠ $' + n2 + '$, ㉡ $' + n1 + '$, ㉢ $' + sign + '$',
        '㉠ $' + n2 + '$, ㉡ $' + n1 + '$, ㉢ $' + oppSign + '$',
        '㉠ $' + (n1 + 1) + '$, ㉡ $' + n2 + '$, ㉢ $' + sign + '$',
        '㉠ $' + n1 + '$, ㉡ $' + (n2 + 1) + '$, ㉢ $=$'
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '두 분수를 약분하여 크기를 비교하려고 합니다. ㉠, ㉡에 알맞은 수와 ㉢에 알맞은 부등호를 차례로 짝 지은 것을 고르세요.';
      const solution = '두 분수를 약분하면 $\\frac{' + n1 + '}{' + D + '}$, $\\frac{' + n2 + '}{' + D + '}$이므로 $\\frac{' + A1 + '}{' + B1 + '} ' + sign + ' \\frac{' + A2 + '}{' + B2 + '}$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 23 (번호 41, 42, 2단계): 두 분모의 곱을 공통분모로 하여 통분하기
  T.push({
    id: 'w51123',
    name: '두 분모의 곱을 공통분모로 하여 통분하기',
    pages: [41, 42],
    level: 2,
    gen(R) {
      const [a, b, c, d] = genPair(R, { maxD: 15, maxL: 90 });
      const P = b * d;
      const p1 = a * d, p2 = c * b;
      const L = H.lcm(b, d);
      const l1 = a * (L / b), l2 = c * (L / d);

      const figure = {
        tool: 'drawFracDiagramE164H',
        input: {
          mode: 'box',
          lines: ['( ' + a + '/' + b + ' , ' + c + '/' + d + ' )']
        }
      };

      const correct = '$\\left(\\frac{' + p1 + '}{' + P + '}, \\frac{' + p2 + '}{' + P + '}\\right)$';
      const wrongs = [
        '$\\left(\\frac{' + p2 + '}{' + P + '}, \\frac{' + p1 + '}{' + P + '}\\right)$',
        '$\\left(\\frac{' + a + '}{' + P + '}, \\frac{' + c + '}{' + P + '}\\right)$',
        '$\\left(\\frac{' + (p1 + 2) + '}{' + P + '}, \\frac{' + (p2 + 2) + '}{' + P + '}\\right)$',
        '$\\left(\\frac{' + (p1 + d) + '}{' + P + '}, \\frac{' + p2 + '}{' + P + '}\\right)$'
      ];
      if (L !== P) {
        wrongs.unshift('$\\left(\\frac{' + l1 + '}{' + L + '}, \\frac{' + l2 + '}{' + L + '}\\right)$');
      } else {
        wrongs.push('$\\left(\\frac{' + p1 + '}{' + (P + b) + '}, \\frac{' + p2 + '}{' + (P + b) + '}\\right)$');
      }

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '두 분모의 곱을 공통분모로 하여 바르게 통분한 것을 고르세요.';
      const solution = '두 분모의 곱은 $' + b + ' \\times ' + d + ' = ' + P + '$이므로 통분하면 $\\left(\\frac{' + p1 + '}{' + P + '}, \\frac{' + p2 + '}{' + P + '}\\right)$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 24 (번호 43, 44, 3단계): 분모의 최소공배수를 공통분모로 하여 통분하기 (3단계)
  T.push({
    id: 'w51124',
    name: '분모의 최소공배수를 공통분모로 하여 통분하기',
    pages: [43, 44],
    level: 3,
    gen(R) {
      const [a, b, c, d] = genPair(R, { maxD: 25, maxL: 100, needGcd: true });
      const L = H.lcm(b, d);
      const n1 = a * (L / b), n2 = c * (L / d);
      const P = b * d;
      const p1 = a * d, p2 = c * b;

      const figure = {
        tool: 'drawFracDiagramE164H',
        input: {
          mode: 'box',
          lines: ['( ' + a + '/' + b + ' , ' + c + '/' + d + ' )']
        }
      };

      const correct = '$\\left(\\frac{' + n1 + '}{' + L + '}, \\frac{' + n2 + '}{' + L + '}\\right)$';
      const wrongs = [
        '$\\left(\\frac{' + p1 + '}{' + P + '}, \\frac{' + p2 + '}{' + P + '}\\right)$',
        '$\\left(\\frac{' + n2 + '}{' + L + '}, \\frac{' + n1 + '}{' + L + '}\\right)$',
        '$\\left(\\frac{' + a + '}{' + L + '}, \\frac{' + c + '}{' + L + '}\\right)$',
        '$\\left(\\frac{' + (n1 + 2) + '}{' + L + '}, \\frac{' + (n2 + 2) + '}{' + L + '}\\right)$',
        '$\\left(\\frac{' + (n1 * 2) + '}{' + (L * 2) + '}, \\frac{' + (n2 * 2) + '}{' + (L * 2) + '}\\right)$'
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '분모의 최소공배수를 공통분모로 하여 바르게 통분한 것을 고르세요.';
      const solution = '$' + b + '$' + H.josa(b, '과와') + ' $' + d + '$의 최소공배수는 $' + L + '$이므로 통분하면 $\\left(\\frac{' + n1 + '}{' + L + '}, \\frac{' + n2 + '}{' + L + '}\\right)$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 25 & 26 (번호 45, 46, 47, 3단계): 소수를 분수로 고쳐서 크기 비교하기
  T.push({
    id: 'w51125',
    name: '소수를 분수로 고쳐서 크기 비교하기',
    pages: [45, 46, 47],
    level: 3,
    gen(R) {
      const denChoices = [
        { d: 20, mult: 5 },
        { d: 25, mult: 4 },
        { d: 50, mult: 2 }
      ];
      const { d, mult } = R.pick(denChoices);
      const candA = [];
      for (let a = 1; a < d; a++) {
        if (H.gcd(a, d) === 1) candA.push(a);
      }
      const a = R.pick(candA);
      const f100 = a * mult;
      const delta = R.pick([-7, -5, -3, -2, -1, 1, 2, 3, 5, 7]);
      let d100 = f100 + delta;
      if (d100 <= 0 || d100 >= 100 || d100 % 10 === 0) {
        d100 = f100 > 50 ? f100 - 3 : f100 + 3;
      }

      const w = R.int(0, 1); // 0: 진분수, 1: 대분수 1
      const decPart = d100 < 10 ? '0' + d100 : String(d100);
      const decStr = (w ? '1.' : '0.') + decPart;
      const fracDiag = (w ? '1 ' : '') + a + '/' + d;
      const resFracDiag = (w ? '1 ' : '') + '[㉠]/100';
      const resDecDiag = (w ? '1 ' : '') + '[㉡]/100';
      const fracTex = (w ? '1' : '') + '\\frac{' + a + '}{' + d + '}';

      const swapOrder = R.int(0, 1) === 1;
      const leftDiag = swapOrder ? decStr : fracDiag;
      const rightDiag = swapOrder ? fracDiag : decStr;
      const leftRes = resFracDiag;
      const rightRes = resDecDiag;

      const v1 = swapOrder ? d100 : f100;
      const v2 = swapOrder ? f100 : d100;
      const sign = v1 > v2 ? '>' : '<';
      const oppSign = v1 > v2 ? '<' : '>';

      const figure = {
        tool: 'drawFracDiagramE167H',
        input: {
          mode: 'box',
          boxed: true,
          lines: [
            '( ' + leftDiag + ' , ' + rightDiag + ' ) -> ( ' + leftRes + ' , ' + rightRes + ' )',
            '-> ' + leftDiag + ' (㉢) ' + rightDiag
          ]
        }
      };

      const correct = '㉠ $' + v1 + '$, ㉡ $' + v2 + '$, ㉢ $' + sign + '$';
      const wrongs = [
        '㉠ $' + v1 + '$, ㉡ $' + v2 + '$, ㉢ $' + oppSign + '$',
        '㉠ $' + v2 + '$, ㉡ $' + v1 + '$, ㉢ $' + sign + '$',
        '㉠ $' + v2 + '$, ㉡ $' + v1 + '$, ㉢ $' + oppSign + '$',
        '㉠ $' + a + '$, ㉡ $' + d100 + '$, ㉢ $' + sign + '$',
        '㉠ $' + v1 + '$, ㉡ $' + v2 + '$, ㉢ $=$'
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '소수를 분수로 고쳐서 두 수의 크기를 비교하려고 합니다. ㉠, ㉡에 알맞은 수와 ㉢에 알맞은 부등호를 차례로 짝 지은 것을 고르세요.';
      const solution = '$' + fracTex + ' = ' + (w ? '1' : '') + '\\frac{' + f100 + '}{100}$이고 $' + decStr + ' = ' + (w ? '1' : '') + '\\frac{' + d100 + '}{100}$이므로 ㉠은 $' + v1 + '$, ㉡은 $' + v2 + '$, ㉢은 $' + sign + '$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 27 (번호 48, 4단계): 분수를 소수로 고쳐서 크기 비교하기
  T.push({
    id: 'w51126',
    name: '분수를 소수로 고쳐서 크기 비교하기',
    pages: [48],
    level: 4,
    gen(R) {
      const cases = [
        // 분모 1000으로 바꾸는 경우
        { a: 1, b: 8, base: 1000, fNum: 125, fDec: '0.125', cDec: '0.135', sign: '>' },
        { a: 1, b: 8, base: 1000, fNum: 125, fDec: '0.125', cDec: '0.12', sign: '<' },
        { a: 3, b: 8, base: 1000, fNum: 375, fDec: '0.375', cDec: '0.385', sign: '>' },
        { a: 3, b: 8, base: 1000, fNum: 375, fDec: '0.375', cDec: '0.365', sign: '<' },
        { a: 5, b: 8, base: 1000, fNum: 625, fDec: '0.625', cDec: '0.615', sign: '<' },
        { a: 5, b: 8, base: 1000, fNum: 625, fDec: '0.625', cDec: '0.64', sign: '>' },
        { a: 7, b: 8, base: 1000, fNum: 875, fDec: '0.875', cDec: '0.885', sign: '>' },
        { a: 7, b: 8, base: 1000, fNum: 875, fDec: '0.875', cDec: '0.865', sign: '<' },
        // 분모 100으로 바꾸는 경우
        { a: 3, b: 20, base: 100, fNum: 15, fDec: '0.15', cDec: '0.16', sign: '>' },
        { a: 7, b: 20, base: 100, fNum: 35, fDec: '0.35', cDec: '0.34', sign: '<' },
        { a: 9, b: 20, base: 100, fNum: 45, fDec: '0.45', cDec: '0.47', sign: '>' },
        { a: 13, b: 20, base: 100, fNum: 65, fDec: '0.65', cDec: '0.63', sign: '<' },
        { a: 17, b: 20, base: 100, fNum: 85, fDec: '0.85', cDec: '0.84', sign: '<' },
        { a: 7, b: 25, base: 100, fNum: 28, fDec: '0.28', cDec: '0.29', sign: '>' },
        { a: 11, b: 25, base: 100, fNum: 44, fDec: '0.44', cDec: '0.42', sign: '<' },
        { a: 16, b: 25, base: 100, fNum: 64, fDec: '0.64', cDec: '0.65', sign: '>' },
        { a: 19, b: 25, base: 100, fNum: 76, fDec: '0.76', cDec: '0.75', sign: '<' },
        { a: 13, b: 50, base: 100, fNum: 26, fDec: '0.26', cDec: '0.25', sign: '<' },
        { a: 27, b: 50, base: 100, fNum: 54, fDec: '0.54', cDec: '0.56', sign: '>' },
        { a: 39, b: 50, base: 100, fNum: 78, fDec: '0.78', cDec: '0.77', sign: '<' }
      ];
      const item = R.pick(cases);
      const { a, b, base, fNum, fDec, cDec, sign } = item;
      const oppSign = sign === '>' ? '<' : '>';

      const figure = {
        tool: 'drawFracDiagramE167H',
        input: {
          mode: 'box',
          boxed: true,
          lines: [
            a + '/' + b + ' = [㉠]/' + base + ' = [㉡]',
            '-> ' + cDec + ' (㉢) ' + a + '/' + b
          ]
        }
      };

      const correct = '㉠ $' + fNum + '$, ㉡ $' + fDec + '$, ㉢ $' + sign + '$';
      const wrongs = [
        '㉠ $' + fNum + '$, ㉡ $' + fDec + '$, ㉢ $' + oppSign + '$',
        '㉠ $' + (fNum + 5) + '$, ㉡ $' + fDec + '$, ㉢ $' + sign + '$',
        '㉠ $' + fNum + '$, ㉡ $' + cDec + '$, ㉢ $=$',
        '㉠ $' + a + '$, ㉡ $0.' + a + '$, ㉢ $' + oppSign + '$',
        '㉠ $' + (fNum + 10) + '$, ㉡ $' + fDec + '$, ㉢ $' + oppSign + '$'
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '분수를 소수로 고쳐서 두 수의 크기를 비교하려고 합니다. ㉠, ㉡에 알맞은 수와 ㉢에 알맞은 부등호를 차례로 짝 지은 것을 고르세요.';
      const solution = '$\\frac{' + a + '}{' + b + '} = \\frac{' + fNum + '}{' + base + '} = ' + fDec + '$이므로 $' + cDec + ' ' + sign + ' \\frac{' + a + '}{' + b + '}$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  return {
    unit: 'w511',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      const r = H.norm(t.gen(H.rng(seed)));
      if (r.figure && r.figure.tool === 'drawFracBoxE166H' && r.figure.input && r.figure.input.lines) r.figure.input.lines = r.figure.input.lines.map(fixEq);
      if (typeId === 'w51101' && r.figure && r.figure.input && r.figure.input.items && r.figure.input.items[0]) {
        const item = r.figure.input.items[0];
        const frac = String(item.rightFrac || '').match(/(\d+)\/(\d+)/);
        // Show the given fraction at its original resolution instead of the
        // already-reduced strip, which disclosed the answer visually.
        if (frac) { item.shaded = Number(frac[1]); item.parts = Number(frac[2]); }
      }
      if (r.figure && r.figure.tool === 'drawFracDiagramE164H' && r.figure.input &&
          ['w51102', 'w51105', 'w51112', 'w51109', 'w51123', 'w51124'].includes(typeId)) {
        r.figure.input.fontSize = 15;
      }
      if (['w51110', 'w51111'].includes(typeId) && r.figure && r.figure.input && r.figure.input.lines) {
        // Put the two equivalence rows on separate lines so fraction boxes do
        // not collide with the closing parentheses in the narrow figure.
        const line = r.figure.input.lines[0];
        const arrow = line.indexOf('->');
        const split = line.indexOf(' , ', arrow + 2);
        if (arrow >= 0 && split >= 0) r.figure.input.lines = [line.slice(0, split), line.slice(split + 3)];
      }
      return r;
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w511',e)}}
