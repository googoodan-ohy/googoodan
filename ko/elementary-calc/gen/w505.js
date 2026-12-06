// ---- w505
if(!CALLS['w505']){CALLS['w505']=1;try{
/**
 * drawTreePathw505(input) : 산책로 입구부터 일정한 간격으로 심은 나무 그림
 * input: { gapLabel: string, startLabel?: string }
 * 예시: { gapLabel: "11 m", startLabel: "입구" }
 */
function drawTreePathw505(input) {
  const gapLabel = (input && input.gapLabel) || '10 m';
  const startLabel = (input && input.startLabel) || '입구';
  const W = 320, H = 135;
  const xs = [45, 100, 155, 210];
  const groundY = 82;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // 지면
  s += '<line x1="20" y1="' + groundY + '" x2="300" y2="' + groundY + '" stroke="#176E5C" stroke-width="2.5"/>';
  for (let gx = 26; gx <= 294; gx += 12) {
    s += '<line x1="' + gx + '" y1="' + groundY + '" x2="' + (gx - 4) + '" y2="' + (groundY + 6) + '" stroke="#176E5C" stroke-width="1.2"/>';
  }

  // 나무 4그루
  for (let i = 0; i < xs.length; i++) {
    const cx = xs[i];
    // 기둥
    s += '<rect x="' + (cx - 4) + '" y="' + (groundY - 26) + '" width="8" height="26" rx="1.5" fill="#A67C52" stroke="#1B3A5B" stroke-width="1.2"/>';
    // 나뭇가지
    s += '<line x1="' + cx + '" y1="' + (groundY - 16) + '" x2="' + (cx - 7) + '" y2="' + (groundY - 23) + '" stroke="#1B3A5B" stroke-width="1.2"/>';
    s += '<line x1="' + cx + '" y1="' + (groundY - 18) + '" x2="' + (cx + 7) + '" y2="' + (groundY - 25) + '" stroke="#1B3A5B" stroke-width="1.2"/>';
    // 수관 (초록색 겹침 원)
    s += '<circle cx="' + (cx - 9) + '" cy="' + (groundY - 36) + '" r="11" fill="#7BC67B" stroke="#176E5C" stroke-width="1.2"/>';
    s += '<circle cx="' + (cx + 9) + '" cy="' + (groundY - 36) + '" r="11" fill="#7BC67B" stroke="#176E5C" stroke-width="1.2"/>';
    s += '<circle cx="' + cx + '" cy="' + (groundY - 45) + '" r="13" fill="#8FD68F" stroke="#176E5C" stroke-width="1.2"/>';
    s += '<circle cx="' + cx + '" cy="' + (groundY - 33) + '" r="10" fill="#7BC67B"/>';
    // 바닥 눈금
    s += '<line x1="' + cx + '" y1="' + (groundY - 3) + '" x2="' + cx + '" y2="' + (groundY + 5) + '" stroke="#1B3A5B" stroke-width="1.5"/>';
  }

  // 말줄임표
  s += '<text x="260" y="' + (groundY - 22) + '" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">⋯</text>';

  // 간격 호 + 치수
  for (let i = 0; i < 3; i++) {
    const x1 = xs[i], x2 = xs[i + 1], xm = (x1 + x2) / 2;
    s += '<path d="M ' + (x1 + 2) + ' ' + (groundY + 3) + ' Q ' + xm + ' ' + (groundY + 15) + ' ' + (x2 - 2) + ' ' + (groundY + 3) + '" fill="none" stroke="#ED764B" stroke-width="1.6" stroke-dasharray="3,2"/>';
    s += '<text x="' + xm + '" y="' + (groundY + 26) + '" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">' + gapLabel + '</text>';
  }

  // 입구 화살표 및 글자
  const sx = xs[0];
  s += '<line x1="' + sx + '" y1="' + (groundY + 38) + '" x2="' + sx + '" y2="' + (groundY + 12) + '" stroke="#E2553A" stroke-width="1.8"/>';
  s += '<polygon points="' + sx + ',' + (groundY + 9) + ' ' + (sx - 4) + ',' + (groundY + 16) + ' ' + (sx + 4) + ',' + (groundY + 16) + '" fill="#E2553A"/>';
  s += '<text x="' + sx + '" y="' + (groundY + 53) + '" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B" text-anchor="middle">' + startLabel + '</text>';

  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawTreePathw505: function (input) { return drawTreePathw505(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (문항 1): 단계 4 - 화씨온도를 섭씨온도로 바꾸기 (혼합 계산 활용)
  T.push({
    id: 'w50501',
    name: '화씨온도를 섭씨온도로 나타내기',
    pages: [1],
    level: 4,
    gen(R) {
      const c = R.int(1, 36) * 5; // 5 ~ 180
      const f = (c * 9) / 5 + 32;
      const wrong1 = c - 5 > 0 ? c - 5 : c + 25;
      const wrong2 = c + 5;
      const wrong3 = c + 10;
      const wrong4 = c + 15;
      const wrong5 = c - 10 > 0 ? c - 10 : c + 20;
      const ch = H.choices(
        R,
        '$' + c + '^\\circ\\text{C}$',
        [
          '$' + wrong1 + '^\\circ\\text{C}$',
          '$' + wrong2 + '^\\circ\\text{C}$',
          '$' + wrong3 + '^\\circ\\text{C}$',
          '$' + wrong4 + '^\\circ\\text{C}$',
          '$' + wrong5 + '^\\circ\\text{C}$'
        ]
      );
      return {
        question: '온도를 나타내는 단위에는 섭씨($^\\circ\\text{C}$)와 화씨($^\\circ\\text{F}$)가 있습니다. 화씨온도에서 $32$를 뺀 수에 $5$를 곱하고 $9$로 나누면 섭씨온도가 됩니다. 화씨온도 $' + f + '^\\circ\\text{F}$를 섭씨로 나타내면 몇 도($^\\circ\\text{C}$)인지 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$(' + f + '-32)\\times 5\\div 9=' + (f - 32) + '\\times 5\\div 9=' + ((f - 32) * 5) + '\\div 9=' + c + '$이므로 섭씨로 나타내면 $' + c + '^\\circ\\text{C}$이다.'
      };
    }
  });

  // 묶음 2 (문항 2, 3): 단계 3 - 나눗셈식을 이용하여 약수 구하기 (4개 약수)
  T.push({
    id: 'w50502',
    name: '나눗셈식을 보고 약수 구하기',
    pages: [2, 3],
    level: 3,
    gen(R) {
      const pool = [6, 8, 10, 14, 15, 21, 22, 26, 27, 33, 34, 35, 38, 39, 46, 51, 55, 57, 58, 62, 65, 69, 74, 77, 85];
      const n = R.pick(pool);
      const d = H.divisors(n); // [1, d1, d2, n]
      const fig = {
        tool: 'drawDivBoxE160H',
        input: {
          mode: 'box',
          lines: [
            n + ' ÷ [㉠] = ' + d[3],
            n + ' ÷ [㉡] = ' + d[2],
            n + ' ÷ [㉢] = ' + d[1],
            n + ' ÷ [㉣] = ' + d[0]
          ],
          cols: 2,
          belowLines: ['⇨ ' + n + '의 약수 : [㉠], [㉡], [㉢], [㉣]']
        }
      };
      const correct = '$' + d[0] + '$, $' + d[1] + '$, $' + d[2] + '$, $' + d[3] + '$';
      const w1 = '$' + d[0] + '$, $' + (d[1] + 1) + '$, $' + d[2] + '$, $' + d[3] + '$';
      const w2 = '$' + d[0] + '$, $' + d[1] + '$, $' + (d[2] + 1) + '$, $' + d[3] + '$';
      const w3 = '$' + d[3] + '$, $' + d[2] + '$, $' + d[1] + '$, $' + d[0] + '$';
      const w4 = '$' + d[0] + '$, $' + (d[1] + 2) + '$, $' + (d[2] + 2) + '$, $' + d[3] + '$';
      const w5 = '$2$, $' + d[1] + '$, $' + d[2] + '$, $' + d[3] + '$';
      const ch = H.choices(R, correct, [w1, w2, w3, w4, w5]);
      return {
        question: '$' + n + '$의 약수를 구하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + n + '$을 나누어떨어지게 하는 수는 $' + d.join(', ') + '$이므로 ㉠은 $' + d[0] + '$, ㉡은 $' + d[1] + '$, ㉢은 $' + d[2] + '$, ㉣은 $' + d[3] + '$이다.'
      };
    }
  });

  // 묶음 3 (문항 4, 5, 6, 7): 단계 3 - 주어진 수의 약수 모두 구하기
  T.push({
    id: 'w50503',
    name: '약수 모두 구하기',
    pages: [4, 5, 6, 7],
    level: 3,
    gen(R) {
      const pool = [8, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 26, 27, 28, 30, 32, 33, 35, 36, 38, 40, 42, 45];
      const n = R.pick(pool);
      const d = H.divisors(n);
      const colors = ['분홍', '초록', '노랑', '파랑', '보라', '주황'];
      const fig = {
        tool: 'drawDivBoxE160H',
        input: {
          mode: 'box',
          lines: [n + '의 약수'],
          align: 'center'
        }
      };
      const fmt = (arr) => arr.map(x => '$' + x + '$').join(', ');
      const correct = fmt(d);
      const wrongs = [];
      // 약수 하나 빠뜨리기
      if (d.length >= 3) {
        const omit1 = d.filter((_, idx) => idx !== d.length - 2);
        wrongs.push(fmt(omit1));
        const omit2 = d.filter((_, idx) => idx !== 1);
        wrongs.push(fmt(omit2));
      }
      // 약수가 아닌 수 섞기
      for (let extra of [d[1] + 1, d[d.length - 2] + 1, d[1] + 2, n - 1]) {
        if (!d.includes(extra) && extra > 1 && extra < n) {
          const mod = d.slice();
          mod[1] = extra;
          mod.sort((a, b) => a - b);
          wrongs.push(fmt(mod));
        }
      }
      const modLast = d.slice(0, -1).concat([n + 2]);
      wrongs.push(fmt(modLast));
      const modFirst = [2].concat(d.slice(1));
      if (d[1] !== 2) wrongs.push(fmt(modFirst));

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '$' + n + '$의 약수를 모두 구한 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + n + '$을 나누어떨어지게 하는 수를 작은 수부터 차례로 구하면 $' + d.join(', ') + '$이다.'
      };
    }
  });

  // 묶음 4 (문항 8): 단계 4 - 약수의 개수가 다른 하나 고르기 (5지선다, 합성수)
  T.push({
    id: 'w50504',
    name: '약수의 개수가 다른 하나 찾기 (오지선다)',
    pages: [8],
    level: 4,
    gen(R) {
      // 약수가 4개인 두 자리 수 (2*p 또는 p*q 또는 p^3)
      const fourDivs = [14, 15, 21, 22, 26, 27, 33, 34, 35, 38, 39, 46, 51, 55, 57, 58, 62, 65, 69, 74, 77, 82, 85, 86, 87, 91, 93, 94, 95];
      // 약수가 6개 또는 8개인 두 자리 수
      const otherDivs = [12, 18, 20, 24, 28, 30, 32, 40, 42, 44, 45, 50, 52, 54, 56, 63, 66, 68, 70, 75, 76, 78, 84, 88, 90];
      const same4 = R.sample(fourDivs, 4);
      const odd = R.pick(otherDivs);
      const oddCnt = H.divisors(odd).length;
      const ch = H.choices(
        R,
        '$' + odd + '$',
        same4.map(x => '$' + x + '$').concat(['$' + fourDivs.find(x => !same4.includes(x)) + '$'])
      );
      return {
        question: '약수의 개수가 다른 하나는 어느 것인지 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + same4.join(', ') + '$의 약수는 모두 $4$개이고, $' + odd + '$의 약수는 $' + H.divisors(odd).join(', ') + '$로 $' + oddCnt + '$개이다.'
      };
    }
  });

  // 묶음 5 (문항 9): 단계 3 - 상자 안에서 약수의 개수가 다른 하나 찾기
  T.push({
    id: 'w50505',
    name: '상자에서 약수의 개수가 다른 수 찾기',
    pages: [9],
    level: 3,
    gen(R) {
      // 소수(약수 2개) 4개 vs 약수 4개인 합성수 1개
      const primes = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
      const comps = [15, 21, 25, 27, 33, 35, 39, 49, 51, 55, 57, 65, 77, 85, 91];
      const p4 = R.sample(primes, 4);
      const odd = R.pick(comps);
      const oddIdx = R.int(0, 4);
      const labels = ['가', '나', '다', '라', '마'];
      const nums = [];
      let pi = 0;
      for (let i = 0; i < 5; i++) {
        nums.push(i === oddIdx ? odd : p4[pi++]);
      }
      const fig = {
        tool: 'drawDivBoxE160H',
        input: {
          mode: 'box',
          lines: labels.map((lb, idx) => lb + '. ' + nums[idx]),
          cols: 2
        }
      };
      return {
        question: '약수의 개수가 다른 하나를 찾아 기호를 고르세요.',
        figure: fig,
        choices: labels,
        answer: oddIdx + 1,
        solution: '$' + p4.join(', ') + '$의 약수는 $1$과 자기 자신뿐이므로 $2$개이고, $' + odd + '$의 약수는 $' + H.divisors(odd).join(', ') + '$로 $' + H.divisors(odd).length + '$개이므로 약수의 개수가 다른 하나는 ' + labels[oddIdx] + '이다.'
      };
    }
  });

  // 묶음 6 (문항 10): 단계 3 - 약수 중에서 가장 작은 수와 가장 큰 수 구하기
  T.push({
    id: 'w50506',
    name: '가장 작은 약수와 가장 큰 약수',
    pages: [10],
    level: 3,
    gen(R) {
      const pool = [12, 15, 16, 18, 20, 24, 25, 27, 28, 30, 32, 35, 36, 40, 42, 45, 48, 50, 54, 56, 60, 64, 72];
      const n = R.pick(pool);
      const d = H.divisors(n);
      const correct = '$1$, $' + n + '$';
      const w1 = '$' + d[1] + '$, $' + n + '$';
      const w2 = '$1$, $' + d[d.length - 2] + '$';
      const w3 = '$' + d[1] + '$, $' + d[d.length - 2] + '$';
      const w4 = '$2$, $' + (n * 2) + '$';
      const w5 = '$1$, $' + (n * 2) + '$';
      const ch = H.choices(R, correct, [w1, w2, w3, w4, w5]);
      return {
        question: '$' + n + '$의 약수 중에서 가장 작은 수와 가장 큰 수를 차례로 짝 지은 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '어떤 수의 약수 중에서 가장 작은 수는 항상 $1$이고, 가장 큰 수는 자기 자신인 $' + n + '$이다.'
      };
    }
  });

  // 묶음 7 (문항 11) + 묶음 18 (문항 32, 33): 단계 2 - 어떤 수의 약수가 아닌 것 찾기
  T.push({
    id: 'w50507',
    name: '약수가 아닌 수 찾기',
    pages: [11, 32, 33],
    level: 2,
    gen(R) {
      const pool = [12, 14, 15, 16, 18, 20, 21, 22, 24, 26, 27, 28, 30, 32, 33, 35, 36, 40, 42, 45, 48, 50];
      const n = R.pick(pool);
      const d = H.divisors(n);
      const picked4 = R.sample(d, 4);
      const nonDivs = [];
      for (let k = 2; k < n; k++) {
        if (n % k !== 0) nonDivs.push(k);
      }
      const wrongVal = R.pick(nonDivs);
      const colors = ['분홍', '파랑', '초록', '노랑', '주황', '보라'];
      const fig = {
        tool: 'drawRectBalloonE159H',
        input: {
          mode: 'balloon',
          num: n,
          color: R.pick(colors)
        }
      };
      const ch = H.choices(
        R,
        '$' + wrongVal + '$',
        d.map(x => '$' + x + '$').slice(0, 6)
      );
      return {
        question: '$' + n + '$의 약수가 아닌 것은 어느 것인지 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + n + '$의 약수는 $' + d.join(', ') + '$이므로 $' + wrongVal + '$' + H.josa(wrongVal, '은는') + ' $' + n + '$의 약수가 아니다.'
      };
    }
  });

  // 묶음 8 (문항 12, 13): 단계 3 - 약수에 대한 설명으로 옳지 않은 것 찾기
  T.push({
    id: 'w50508',
    name: '약수에 대한 설명 중 옳지 않은 것 고르기',
    pages: [12, 13],
    level: 3,
    gen(R) {
      const listNums = [6, 8, 10, 14, 15, 21, 22, 26, 27, 33, 35];
      const n1 = R.pick(listNums);
      const d1 = H.divisors(n1);

      const sqNums = [9, 16, 25, 36, 49, 64, 81];
      const nSq = R.pick(sqNums);
      const dSq = H.divisors(nSq);
      const fakeCnt = dSq.length + 1; // 홀수 개를 짝수 개로 틀리게 제시

      const cntNums = [12, 18, 20, 24, 28, 30, 32, 40, 42, 45];
      const n2 = R.pick(cntNums);
      const d2 = H.divisors(n2);

      const truePool = [
        '$1$은 모든 자연수의 약수입니다.',
        '$' + n1 + '$의 약수는 $' + d1.join(', ') + '$입니다.',
        '어떤 수의 약수는 셀 수 있습니다.',
        '$' + n2 + '$의 약수는 $' + d2.length + '$개입니다.',
        '어떤 수의 약수 중에서 가장 큰 수는 자기 자신입니다.',
        '어떤 수의 약수 중에서 가장 작은 수는 $1$입니다.'
      ];
      const falseStmt = '$' + nSq + '$의 약수는 $' + fakeCnt + '$개입니다.';
      const ch = H.choices(R, falseStmt, truePool);
      return {
        question: '다음 중에서 약수에 대한 설명으로 옳지 않은 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + nSq + '$의 약수는 $' + dSq.join(', ') + '$로 모두 $' + dSq.length + '$개이다.'
      };
    }
  });

  // 묶음 9 (문항 14): 단계 4 - 물건을 학생들에게 남김없이 똑같이 나누어 주는 방법의 수
  T.push({
    id: 'w50509',
    name: '물건을 남김없이 똑같이 나누어 주는 방법의 수 (4단계)',
    pages: [14],
    level: 4,
    gen(R) {
      const nums = [16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 50, 54, 56, 60];
      const items = ['초콜릿', '사탕', '쿠키', '젤리', '지우개', '구슬', '귤'];
      const n = R.pick(nums);
      const item = R.pick(items);
      const d = H.divisors(n);
      const ans = d.length - 1; // 학생 한 명에게 모두 주지는 않음 (1 제외)
      return {
        question: item + ' $' + n + '$개를 학생들에게 남김없이 똑같이 나누어 주려고 합니다. ' + item + H.josa(item, '을를') + ' 나누어 줄 수 있는 방법은 모두 몇 가지인지 구하세요. (단, ' + item + ' $' + n + '$개를 학생 한 명에게 모두 주지는 않습니다.)',
        answer: ans,
        solution: '$' + n + '$의 약수는 $' + d.join(', ') + '$로 $' + d.length + '$개이고, 학생 한 명에게 모두 주지는 않으므로 나누어 줄 수 있는 학생 수는 $' + d.slice(1).join('$, $') + '$명으로 모두 $' + ans + '$가지이다.'
      };
    }
  });

  // 묶음 10 (문항 15): 단계 3 - 친구들에게 물건을 남김없이 똑같이 나누어 주는 방법의 수
  T.push({
    id: 'w50510',
    name: '친구들에게 물건을 똑같이 나누어 주는 방법의 수 (3단계)',
    pages: [15],
    level: 3,
    gen(R) {
      const names = ['상우', '민지', '도윤', '서아', '하준', '지유', '시우', '예은'];
      const items = ['사탕', '초콜릿', '구슬', '젤리', '귤', '쿠키'];
      const nums = [6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 25, 26, 27];
      const name = R.pick(names);
      const item = R.pick(items);
      const n = R.pick(nums);
      const d = H.divisors(n);
      const ans = d.length - 1;
      return {
        question: name + H.josa(name, '은는') + ' ' + item + ' $' + n + '$개를 친구들에게 남김없이 똑같이 나누어 주려고 합니다. 친구들에게 나누어 줄 수 있는 방법은 모두 몇 가지인지 구하세요. (단, ' + item + ' $' + n + '$개를 친구 한 명에게 모두 주지는 않습니다.)',
        answer: ans,
        solution: '$' + n + '$의 약수는 $' + d.join(', ') + '$로 $' + d.length + '$개이고, 한 명에게 모두 주지는 않으므로 나누어 줄 수 있는 방법은 $' + d.slice(1).join('$, $') + '$명에게 주는 $' + ans + '$가지이다.'
      };
    }
  });

  // 묶음 11 (문항 16, 17): 단계 4 - 두 수의 공약수와 최대공약수 구하기
  T.push({
    id: 'w50511',
    name: '두 수의 공약수와 최대공약수 구하기',
    pages: [16, 17],
    level: 4,
    gen(R) {
      const pairs = [
        [12, 18], [16, 24], [18, 27], [20, 30], [24, 36], [28, 42], [30, 45],
        [32, 48], [36, 42], [36, 54], [40, 60], [45, 60], [48, 64], [55, 66],
        [33, 44], [26, 39], [34, 51], [38, 57], [42, 56], [45, 75], [54, 72]
      ];
      const [a, b] = R.pick(pairs);
      const g = H.gcd(a, b);
      const cd = H.divisors(g);
      const fig = {
        tool: 'drawDivBoxE160H',
        input: {
          mode: 'box',
          lines: ['(' + a + ', ' + b + ')'],
          align: 'center'
        }
      };
      const fmt = (arr, maxG) => '공약수: ' + arr.map(x => '$' + x + '$').join(', ') + ', 최대공약수: $' + maxG + '$';
      const correct = fmt(cd, g);

      const wrongs = [];
      // 1) 공약수 중 하나 빠짐
      if (cd.length >= 3) {
        const omit = cd.filter((_, i) => i !== cd.length - 2);
        wrongs.push(fmt(omit, g));
      } else {
        wrongs.push(fmt([1, 2, g], g));
      }
      // 2) 최대공약수를 두 번째로 큰 약수로 잘못 씀
      const subG = cd.length >= 2 ? cd[cd.length - 2] : g + 1;
      if (subG > 1) {
        wrongs.push(fmt(cd.slice(0, -1), subG));
      }
      // 3) 공약수에 약수가 아닌 수 추가
      let extra = 2;
      while (cd.includes(extra)) extra++;
      const withExtra = cd.concat([extra]).sort((x, y) => x - y);
      wrongs.push(fmt(withExtra, g));
      // 4) 최대공약수를 2배로
      const d2 = H.divisors(g * 2);
      wrongs.push(fmt(d2, g * 2));
      // 5) a의 약수 전체
      const da = H.divisors(a);
      wrongs.push(fmt(da, a));

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 수의 공약수와 최대공약수를 바르게 구한 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '$' + H.josa(a, '과와') + ' $' + b + '$의 공약수는 $' + cd.join(', ') + '$이고, 그중에서 가장 큰 수인 최대공약수는 $' + g + '$이다.'
      };
    }
  });

  // 묶음 12-A (문항 18, 20): 단계 4 - 나눗셈 세로셈에서 ㉠과 ㉡의 곱(최대공약수) 구하기
  T.push({
    id: 'w50512',
    name: '공약수로 나누어 최대공약수 구하기 (곱 구하기)',
    pages: [18, 20],
    level: 4,
    gen(R) {
      const pList = [2, 3, 5, 7];
      const coprimePairs = [[2, 3], [2, 5], [3, 4], [3, 5], [3, 7], [4, 5], [2, 7], [5, 6]];
      const d1 = R.pick(pList);
      const d2 = R.pick(pList);
      const [q1, q2] = R.pick(coprimePairs);
      const m1 = q1 * d2, m2 = q2 * d2;
      const a = m1 * d1, b = m2 * d1;
      const ans = d1 * d2;
      const fig = {
        tool: 'drawLadderE160H',
        input: {
          steps: [
            { d: '㉠', nums: [a, b] },
            { d: '㉡', nums: [m1, m2] }
          ],
          bottom: [q1, q2],
          footer: ['→ 최대공약수 : ㉠ × ㉡'],
          boxed: true
        }
      };
      return {
        question: '$' + a + '$' + H.josa(a, '과와') + ' $' + b + '$의 최대공약수를 구하려고 합니다. ㉠과 ㉡의 곱을 구하세요.',
        figure: fig,
        answer: ans,
        solution: '$' + a + '\\div ' + m1 + '=' + d1 + '$이므로 ㉠은 $' + d1 + '$이고, $' + m1 + '\\div ' + q1 + '=' + d2 + '$이므로 ㉡은 $' + d2 + '$이다. 따라서 ㉠과 ㉡의 곱은 $' + d1 + '\\times ' + d2 + '=' + ans + '$이다.'
      };
    }
  });

  // 묶음 12-B (문항 19, 21): 단계 4 - 나눗셈 세로셈의 빈칸 채워 최대공약수 구하기
  T.push({
    id: 'w50513',
    name: '최대공약수를 구하는 나눗셈식의 빈칸 채우기',
    pages: [19, 21],
    level: 4,
    gen(R) {
      const pList = [2, 3, 5, 7];
      const coprimePairs = [[2, 3], [2, 5], [3, 4], [3, 5], [3, 7], [4, 5], [5, 7], [4, 7]];
      const d1 = R.pick(pList);
      const d2 = R.pick(pList);
      const [q1, q2] = R.pick(coprimePairs);
      const m1 = q1 * d2, m2 = q2 * d2;
      const a = m1 * d1, b = m2 * d1;
      const g = d1 * d2;
      const fig = {
        tool: 'drawLadderE160H',
        input: {
          steps: [
            { d: '㉠', nums: [a, b] },
            { d: d2, nums: [m1, m2] }
          ],
          bottom: ['㉡', '㉢'],
          footer: ['⇨ 최대공약수 : ㉠ × ' + d2 + ' = ㉣'],
          boxed: true
        }
      };
      const correct = '$' + d1 + '$, $' + q1 + '$, $' + q2 + '$, $' + g + '$';
      const w1 = '$' + d1 + '$, $' + q2 + '$, $' + q1 + '$, $' + g + '$';
      const w2 = '$' + d2 + '$, $' + q1 + '$, $' + q2 + '$, $' + (d2 * d2) + '$';
      const w3 = '$' + d1 + '$, $' + (q1 + 1) + '$, $' + (q2 + 1) + '$, $' + g + '$';
      const w4 = '$' + d1 + '$, $' + q1 + '$, $' + q2 + '$, $' + (g * q1 * q2) + '$';
      const w5 = '$' + (d1 + 1) + '$, $' + q1 + '$, $' + q2 + '$, $' + ((d1 + 1) * d2) + '$';
      const ch = H.choices(R, correct, [w1, w2, w3, w4, w5]);
      return {
        question: '$' + a + '$' + H.josa(a, '과와') + ' $' + b + '$의 최대공약수를 구하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '\\div ' + m1 + '=' + d1 + '$이므로 ㉠은 $' + d1 + '$이고, $' + m1 + '\\div ' + d2 + '=' + q1 + '$, $' + m2 + '\\div ' + d2 + '=' + q2 + '$이므로 ㉡은 $' + q1 + '$, ㉢은 $' + q2 + '$이다. 따라서 최대공약수 ㉣은 $' + d1 + '\\times ' + d2 + '=' + g + '$이다.'
      };
    }
  });

  // 묶음 13 (문항 22, 23): 단계 3 - 두 수의 최대공약수 구하기
  T.push({
    id: 'w50514',
    name: '두 수의 최대공약수 구하기',
    pages: [22, 23],
    level: 3,
    gen(R) {
      const pairs = [
        [16, 24], [18, 27], [20, 32], [24, 36], [28, 42], [30, 45], [32, 48],
        [36, 48], [36, 54], [40, 56], [42, 63], [45, 60], [48, 60], [48, 72],
        [54, 81], [56, 70], [60, 75], [63, 84], [64, 80], [50, 75], [44, 66]
      ];
      const [a, b] = R.pick(pairs);
      const g = H.gcd(a, b);
      const fig = {
        tool: 'drawDivBoxE160H',
        input: {
          mode: 'box',
          lines: ['(' + a + ', ' + b + ')'],
          align: 'center'
        }
      };
      return {
        question: '두 수 $' + a + '$' + H.josa(a, '과와') + ' $' + b + '$의 최대공약수를 구하세요.',
        figure: fig,
        answer: g,
        solution: '$' + a + '=' + g + '\\times ' + (a / g) + '$, $' + b + '=' + g + '\\times ' + (b / g) + '$이므로 두 수의 최대공약수는 $' + g + '$이다.'
      };
    }
  });

  // 묶음 14 (문항 24, 25): 단계 3 - 최대공약수가 주어졌을 때 두 수의 공약수 모두 구하기
  T.push({
    id: 'w50515',
    name: '최대공약수를 이용하여 공약수 모두 구하기',
    pages: [24, 25],
    level: 3,
    gen(R) {
      const gPool = [8, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 26, 27, 28, 30, 32, 35, 36, 40, 42, 45];
      const g = R.pick(gPool);
      const d = H.divisors(g);
      const fmt = (arr) => arr.map(x => '$' + x + '$').join(', ');
      const correct = fmt(d);
      const wrongs = [];
      if (d.length >= 3) {
        wrongs.push(fmt(d.filter((_, idx) => idx !== d.length - 2)));
        wrongs.push(fmt(d.filter((_, idx) => idx !== 1)));
      }
      for (let ex of [d[1] + 1, d[d.length - 2] + 1, g - 1]) {
        if (!d.includes(ex) && ex > 1 && ex < g) {
          const m = d.slice();
          m[1] = ex;
          m.sort((a, b) => a - b);
          wrongs.push(fmt(m));
        }
      }
      wrongs.push(fmt(d.concat([g * 2])));
      wrongs.push(fmt(d.slice(1)));

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '어떤 두 수의 최대공약수가 $' + g + '$일 때, 이 두 수의 공약수를 모두 구한 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '두 수의 공약수는 최대공약수의 약수와 같으므로 $' + g + '$의 약수인 $' + d.join(', ') + '$이다.'
      };
    }
  });

  // 묶음 15 (문항 26, 27): 단계 3 - 최대공약수가 주어졌을 때 공약수가 아닌 것 찾기
  T.push({
    id: 'w50516',
    name: '최대공약수를 보고 공약수가 아닌 것 찾기',
    pages: [26, 27],
    level: 3,
    gen(R) {
      const gPool = [12, 14, 15, 16, 18, 20, 21, 24, 27, 28, 30, 32, 35, 36, 40, 42, 45, 48, 50, 54];
      const g = R.pick(gPool);
      const d = H.divisors(g);
      const nonDivs = [];
      for (let k = 2; k < g; k++) {
        if (g % k !== 0) nonDivs.push(k);
      }
      const wrongVal = R.pick(nonDivs);
      const ch = H.choices(
        R,
        '$' + wrongVal + '$',
        d.map(x => '$' + x + '$').slice(0, 6)
      );
      return {
        question: '어떤 두 수의 최대공약수가 $' + g + '$일 때, 다음 중 두 수의 공약수가 아닌 것은 어느 것인지 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '두 수의 공약수는 최대공약수인 $' + g + '$의 약수($' + d.join(', ') + '$)이므로 $' + wrongVal + '$' + H.josa(wrongVal, '은는') + ' 두 수의 공약수가 아니다.'
      };
    }
  });

  // 묶음 16 (문항 28, 29): 단계 4 - 두 종류의 물건을 최대한 많은 학생에게 똑같이 나누어 주기
  T.push({
    id: 'w50517',
    name: '두 가지 물건을 최대한 많은 학생에게 나누어 주기',
    pages: [28, 29],
    level: 4,
    gen(R) {
      const itemPairs = [
        ['공책', '권', '자', '개'],
        ['자두', '개', '토마토', '개'],
        ['사과', '개', '배', '개'],
        ['연필', '자루', '지우개', '개'],
        ['사탕', '개', '초콜릿', '개'],
        ['색종이', '장', '도화지', '장'],
        ['귤', '개', '딸기', '개']
      ];
      const numPairs = [
        [18, 24], [20, 30], [24, 18], [24, 36], [28, 42], [30, 45], [32, 48],
        [36, 48], [36, 54], [45, 72], [40, 64], [42, 56], [48, 60], [54, 72],
        [27, 45], [35, 49], [32, 40], [45, 60], [50, 75], [56, 84]
      ];
      const [item1, unit1, item2, unit2] = R.pick(itemPairs);
      const [a, b] = R.pick(numPairs);
      const g = H.gcd(a, b);
      return {
        question: item1 + ' $' + a + '$' + unit1 + H.josa(unit1, '과와') + ' ' + item2 + ' $' + b + '$' + unit2 + H.josa(unit2, '을를') + ' 최대한 많은 학생에게 남김없이 똑같이 나누어 주려고 합니다. 최대 몇 명의 학생에게 나누어 줄 수 있는지 구하세요.',
        answer: g,
        solution: '최대한 많은 학생에게 남김없이 똑같이 나누어 주려면 $' + a + '$' + H.josa(a, '과와') + ' $' + b + '$의 최대공약수를 구해야 한다. 두 수의 최대공약수는 $' + g + '$이므로 최대 $' + g + '$명에게 나누어 줄 수 있다.'
      };
    }
  });

  // 묶음 17 (문항 30, 31): 단계 2 - 어떤 수의 배수를 가장 작은 수부터 차례대로 3개 구하기
  T.push({
    id: 'w50518',
    name: '배수를 가장 작은 수부터 차례로 3개 구하기',
    pages: [30, 31],
    level: 2,
    gen(R) {
      const n = R.int(3, 29);
      const colors = ['보라', '분홍', '초록', '노랑', '파랑', '주황'];
      const fig = {
        tool: 'drawDivBoxE160H',
        input: {
          mode: 'box',
          lines: [n + '의 배수'],
          align: 'center'
        }
      };
      const fmt = (a, b, c) => '$' + a + '$, $' + b + '$, $' + c + '$';
      const correct = fmt(n, n * 2, n * 3);
      const w1 = fmt(n, n * 2, n * 4);
      const w2 = fmt(1, n, n * 2);
      const w3 = fmt(n * 2, n * 3, n * 4);
      const w4 = fmt(n, n + 1, n + 2);
      const w5 = fmt(n, n * 2, n * 3 + 1);
      const ch = H.choices(R, correct, [w1, w2, w3, w4, w5]);
      return {
        question: '$' + n + '$의 배수를 가장 작은 수부터 차례대로 $3$개 바르게 쓴 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + n + '$을 $1$배, $2$배, $3$배 한 수는 $' + n + '\\times 1=' + n + '$, $' + n + '\\times 2=' + (n * 2) + '$, $' + n + '\\times 3=' + (n * 3) + '$이다.'
      };
    }
  });

  // 묶음 19 (문항 34, 35): 단계 3 - 세 자리 수의 약수인지 알아보고 이유 설명하기
  T.push({
    id: 'w50519',
    name: '나눗셈을 이용하여 약수인지 알아보기',
    pages: [34, 35],
    level: 3,
    gen(R) {
      const d = R.int(4, 9);
      const qMin = Math.ceil(105 / d);
      const qMax = Math.floor(495 / d);
      const q = R.int(qMin, qMax);
      const n = d * q;
      const fig = {
        tool: 'drawDivBoxE160H',
        input: {
          mode: 'box',
          lines: [
            '(답) [㉠]은 [㉡]의 약수입니다.',
            '(이유) ' + n + ' ÷ ' + d + ' = [㉢]이므로',
            n + H.josa(n, '을를') + ' ' + d + H.josa(d, '으로') + ' 나누면',
            '나누어떨어지기 때문입니다.'
          ],
          align: 'left'
        }
      };
      const fmt = (a, b, c) => '$' + a + '$, $' + b + '$, $' + c + '$';
      const correct = fmt(d, n, q);
      const w1 = fmt(n, d, q);
      const w2 = fmt(d, n, q + 1);
      const w3 = fmt(d, n, q - 1);
      const w4 = fmt(n, d, q + 1);
      const w5 = fmt(q, n, d);
      const ch = H.choices(R, correct, [w1, w2, w3, w4, w5]);
      return {
        question: '$' + d + '$' + H.josa(d, '은는') + ' $' + n + '$의 약수인지 아닌지 알아보고 그 이유를 쓰려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + n + '\\div ' + d + '=' + q + '$' + H.josa(q, '으로') + ' 나누어떨어지므로 $' + d + '$' + H.josa(d, '은는') + ' $' + n + '$의 약수이다. 따라서 ㉠은 $' + d + '$, ㉡은 $' + n + '$, ㉢은 $' + q + '$이다.'
      };
    }
  });

  // 묶음 20 (문항 36): 단계 3 - 배수를 가장 작은 수부터 쓴 규칙에서 n번째 수 구하기 (두 자리 번째)
  T.push({
    id: 'w50520',
    name: '배수의 나열에서 몇 번째 수 구하기 (3단계)',
    pages: [36],
    level: 3,
    gen(R) {
      const m = R.int(4, 12);
      const k = R.int(11, 19);
      const ans = m * k;
      const fig = {
        tool: 'drawDivBoxE160H',
        input: {
          mode: 'box',
          lines: [m + ',  ' + (m * 2) + ',  ' + (m * 3) + ',  ' + (m * 4) + ',  ⋯⋯'],
          align: 'center'
        }
      };
      return {
        question: '어떤 수의 배수를 가장 작은 수부터 쓴 것입니다. $' + k + '$번째의 수를 구하세요.',
        figure: fig,
        answer: ans,
        solution: '$' + m + '$의 배수를 가장 작은 수부터 쓴 것이므로 $' + k + '$번째의 수는 $' + m + '\\times ' + k + '=' + ans + '$이다.'
      };
    }
  });

  // 묶음 21 (문항 37): 단계 2 - 배수를 가장 작은 수부터 쓴 규칙에서 n번째 수 구하기 (한 자리 번째)
  T.push({
    id: 'w50521',
    name: '배수의 나열에서 몇 번째 수 구하기 (2단계)',
    pages: [37],
    level: 2,
    gen(R) {
      const m = R.int(3, 9);
      const k = R.int(6, 9);
      const ans = m * k;
      const fig = {
        tool: 'drawDivBoxE160H',
        input: {
          mode: 'box',
          lines: [m + ',  ' + (m * 2) + ',  ' + (m * 3) + ',  ' + (m * 4) + ',  ⋯⋯'],
          align: 'center'
        }
      };
      return {
        question: '어떤 수의 배수를 가장 작은 수부터 쓴 것입니다. $' + k + '$번째의 수를 구하세요.',
        figure: fig,
        answer: ans,
        solution: '$' + m + '$의 배수를 가장 작은 수부터 쓴 것이므로 $' + k + '$번째의 수는 $' + m + '\\times ' + k + '=' + ans + '$이다.'
      };
    }
  });

  // 묶음 22 (문항 38, 39): 단계 4 - 산책로 입구에서부터 일정한 간격으로 나무 심기
  T.push({
    id: 'w50522',
    name: '일정한 간격으로 심은 나무까지의 거리 구하기',
    pages: [38, 39],
    level: 4,
    gen(R) {
      const gap = R.int(8, 25);
      const nth = R.int(6, 15);
      const ans = gap * (nth - 1);
      const fig = {
        tool: 'drawTreePathw505',
        input: {
          gapLabel: gap + ' m',
          startLabel: '입구'
        }
      };
      return {
        question: '직선 산책로의 입구에서부터 $' + gap + '\\text{ m}$ 간격으로 나무를 심으려고 합니다. $' + nth + '$번째로 심은 나무는 입구에서부터 몇 $\\text{m}$ 떨어져 있는지 구하세요. (단, 나무의 두께는 생각하지 않습니다.)',
        figure: fig,
        answer: ans,
        solution: '입구에 첫 번째 나무를 심으므로 $' + nth + '$번째 나무까지의 간격은 $' + nth + '-1=' + (nth - 1) + '$군데이다. 따라서 입구에서부터 $' + gap + '\\times ' + (nth - 1) + '=' + ans + '(\\text{m})$ 떨어져 있다.'
      };
    }
  });

  // 묶음 23 (문항 40): 단계 3 - 두 수의 약수를 보고 공약수와 최대공약수 구하기
  T.push({
    id: 'w50523',
    name: '두 수의 약수를 보고 공약수와 최대공약수 구하기',
    pages: [40],
    level: 3,
    gen(R) {
      const pairs = [
        [8, 12], [10, 15], [12, 16], [12, 18], [12, 20], [14, 21], [15, 20],
        [16, 20], [16, 24], [18, 24], [18, 27], [20, 28], [20, 30], [21, 28],
        [24, 30], [24, 32], [24, 36], [27, 36], [28, 35], [30, 40], [32, 40]
      ];
      const [a, b] = R.pick(pairs);
      const da = H.divisors(a);
      const db = H.divisors(b);
      const g = H.gcd(a, b);
      const cd = H.divisors(g);
      const fig = {
        tool: 'drawDivBoxE160H',
        input: {
          mode: 'box',
          lines: [
            a + '의 약수 : ' + da.join(', '),
            b + '의 약수 : ' + db.join(', ')
          ],
          align: 'left'
        }
      };
      const fmt = (arr, maxG) => '공약수: ' + arr.map(x => '$' + x + '$').join(', ') + ', 최대공약수: $' + maxG + '$';
      const correct = fmt(cd, g);

      const wrongs = [];
      if (cd.length >= 3) {
        wrongs.push(fmt(cd.filter((_, i) => i !== cd.length - 2), g));
      } else {
        wrongs.push(fmt([1, 2, g], g));
      }
      const subG = cd.length >= 2 ? cd[cd.length - 2] : g + 1;
      if (subG > 1) {
        wrongs.push(fmt(cd.slice(0, -1), subG));
      }
      const onlyA = da.find(x => !cd.includes(x)) || (g + 2);
      wrongs.push(fmt(cd.concat([onlyA]).sort((x, y) => x - y), Math.max(g, onlyA)));
      wrongs.push(fmt(da, a));
      wrongs.push(fmt(db, b));

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 수의 약수를 보고 $' + a + '$' + H.josa(a, '과와') + ' $' + b + '$의 공약수와 최대공약수를 바르게 구한 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '$의 약수와 $' + b + '$의 약수에 공통으로 들어 있는 공약수는 $' + cd.join(', ') + '$이고, 그중에서 가장 큰 수인 최대공약수는 $' + g + '$이다.'
      };
    }
  });

  return {
    unit: 'w505',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w505',e)}}
