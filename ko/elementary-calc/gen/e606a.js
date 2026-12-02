// ---- e606a
if(!CALLS['e606a']){CALLS['e606a']=1;try{
/**
 * drawTermTreee606a(input) : 비(a : b)의 전항·후항·항 연결 도식(11쪽 1번)을 그린다.
 * 필드: a(number), b(number), topLabel(string, 위쪽 상자), leftLabel(string, 왼쪽 아래 상자), rightLabel(string, 오른쪽 아래 상자)
 * 예시: { "a": 7, "b": 9, "topLabel": "㉠", "leftLabel": "㉡", "rightLabel": "㉢" }
 */
function drawTermTreee606a(input) {
  const a = input.a, b = input.b;
  const topL = String(input.topLabel || '');
  const leftL = String(input.leftLabel || '');
  const rightL = String(input.rightLabel || '');
  const W = 240, H = 160;
  const xA = 88, xC = 120, xB = 152, yMid = 84;
  function box(cx, cy, w, h, txt) {
    return '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>' +
      '<text x="' + cx + '" y="' + (cy + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + txt + '</text>';
  }
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  // 위쪽 괄호선: xA, xB -> 위 상자
  svg += '<path d="M ' + xA + ' ' + (yMid - 18) + ' L ' + xA + ' 54 L ' + xB + ' 54 L ' + xB + ' ' + (yMid - 18) + '" fill="none" stroke="#ED764B" stroke-width="1.8"/>';
  svg += '<line x1="' + xC + '" y1="54" x2="' + xC + '" y2="42" stroke="#ED764B" stroke-width="1.8"/>';
  svg += box(xC, 25, 54, 30, topL);
  // 중앙 비 a : b
  svg += '<text x="' + xA + '" y="' + (yMid + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + a + '</text>';
  svg += '<text x="' + xC + '" y="' + (yMid + 5) + '" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">:</text>';
  svg += '<text x="' + xB + '" y="' + (yMid + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + b + '</text>';
  // 아래쪽 세로선 및 두 상자
  svg += '<line x1="' + xA + '" y1="' + (yMid + 14) + '" x2="' + xA + '" y2="114" stroke="#ED764B" stroke-width="1.8"/>';
  svg += '<line x1="' + xB + '" y1="' + (yMid + 14) + '" x2="' + xB + '" y2="114" stroke="#ED764B" stroke-width="1.8"/>';
  svg += box(xA, 131, 54, 30, leftL);
  svg += box(xB, 131, 54, 30, rightL);
  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawTermTreee606a: drawTermTreee606a
};

REGISTER((function (H) {
  const T = [];

  // [e606a01] 1쪽 (1),(3),(5),(7),(9): 비의 전항과 후항에 같은 수를 곱하기 (빈칸 채우기)
  T.push({
    id: 'e606a01',
    name: '비의 전항과 후항에 같은 수 곱하기 (식 빈칸)',
    pages: [1],
    level: 1,
    gen(R) {
      let a = R.int(2, 9);
      let b = R.int(3, 11);
      while (a === b) b = R.int(3, 11);
      const k = R.int(2, 6);
      const ak = a * k, bk = b * k;
      const color = R.pick(['초록', '파랑', '주황', '분홍', '노랑']);
      const figure = {
        tool: 'drawPropBoxE225H',
        input: {
          mode: 'box',
          lines: [a + ' : ' + b + ' = ( ' + a + ' × ' + k + ' ) : ( ' + b + ' × [㉠] ) = ' + ak + ' : [㉡]'],
          borderColor: color,
          rounded: true
        }
      };
      const correct = k + ', ' + bk;
      const wrongs = [
        k + ', ' + (b + k),
        a + ', ' + bk,
        b + ', ' + bk,
        (k + 1) + ', ' + (b * (k + 1)),
        k + ', ' + ak,
        (k > 2 ? (k - 1) + ', ' + (b * (k - 1)) : '7, ' + (b * 7))
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '비의 성질을 이용하여 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '비의 전항과 후항에 $0$이 아닌 같은 수 ' + H.m(k, '을를') + ' 곱하면 $' + b + ' \\times ' + k + ' = ' + bk + '$이므로 ㉠은 $' + k + '$, ㉡은 $' + bk + '$이다.'
      };
    }
  });

  // [e606a02] 1쪽 (2),(4),(6),(8),(10): 비의 전항과 후항을 같은 수로 나누기 (빈칸 채우기)
  T.push({
    id: 'e606a02',
    name: '비의 전항과 후항을 같은 수로 나누기 (식 빈칸)',
    pages: [1],
    level: 1,
    gen(R) {
      let c = R.int(3, 9);
      let d = R.int(3, 9);
      while (c === d) d = R.int(3, 9);
      const k = R.int(2, 8);
      const a = c * k, b = d * k;
      const color = R.pick(['초록', '파랑', '주황', '분홍', '노랑']);
      const figure = {
        tool: 'drawPropBoxE225H',
        input: {
          mode: 'box',
          lines: [a + ' : ' + b + ' = ( ' + a + ' ÷ ' + k + ' ) : ( ' + b + ' ÷ [㉠] ) = ' + c + ' : [㉡]'],
          borderColor: color,
          rounded: true
        }
      };
      const correct = k + ', ' + d;
      const wrongs = [
        k + ', ' + (d + 1),
        c + ', ' + d,
        k + ', ' + c,
        (k + 1) + ', ' + d,
        k + ', ' + (b - k),
        (k > 2 ? (k - 1) + ', ' + d : '9, ' + d)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '비의 성질을 이용하여 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '비의 전항과 후항을 $0$이 아닌 같은 수 ' + H.m(k, '으로') + ' 나누면 $' + b + ' \\div ' + k + ' = ' + d + '$이므로 ㉠은 $' + k + '$, ㉡은 $' + d + '$이다.'
      };
    }
  });

  // [e606a03] 2쪽 (1)~(10), 4쪽 (1)~(10): 전항과 후항에 같은 수를 곱하여 비율이 같은 비 2개 찾기
  T.push({
    id: 'e606a03',
    name: '전항과 후항에 같은 수를 곱하여 비율이 같은 비 2개 찾기',
    pages: [2, 4],
    level: 2,
    gen(R) {
      let a = R.int(1, 10);
      let b = R.int(1, 14);
      while (a === b || H.gcd(a, b) > 1) {
        a = R.int(1, 10);
        b = R.int(1, 14);
      }
      const ks = R.sample([2, 3, 4, 5], 2).sort((x, y) => x - y);
      const k1 = ks[0], k2 = ks[1];
      const r1 = (a * k1) + ' : ' + (b * k1);
      const r2 = (a * k2) + ' : ' + (b * k2);
      const correct = '$' + r1 + '$, $' + r2 + '$';
      const w1 = '$' + (a * k1) + ' : ' + (b * k1 + 1) + '$, $' + r2 + '$';
      const w2 = '$' + r1 + '$, $' + (b * k2) + ' : ' + (a * k2) + '$';
      const w3 = '$' + (a + k1) + ' : ' + (b + k1) + '$, $' + (a + k2) + ' : ' + (b + k2) + '$';
      const w4 = '$' + (a * k1) + ' : ' + b + '$, $' + (a * k2) + ' : ' + b + '$';
      const w5 = '$' + (a * (k1 + 1)) + ' : ' + (b * k1) + '$, $' + r2 + '$';
      const figure = {
        tool: 'drawRatioBoxE222H',
        input: {
          mode: 'box',
          lines: [a + ' : ' + b + '  ->  [㉠] , [㉡]']
        }
      };
      const ch = H.choices(R, correct, [w1, w2, w3, w4, w5]);
      return {
        question: '비 $' + a + ' : ' + b + '$의 전항과 후항에 $0$이 아닌 같은 수를 곱하여 만들 수 있는 비율이 같은 비를 $2$개 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + ' : ' + b + '$의 전항과 후항에 $' + k1 + '$과 $' + k2 + '$를 각각 곱하면 $' + r1 + '$, $' + r2 + '$가 된다.'
      };
    }
  });

  // [e606a04] 2쪽 (11)~(20), 4쪽 (11)~(20): 전항과 후항을 같은 수로 나누어 비율이 같은 비 2개 찾기
  T.push({
    id: 'e606a04',
    name: '전항과 후항을 같은 수로 나누어 비율이 같은 비 2개 찾기',
    pages: [2, 4],
    level: 2,
    gen(R) {
      const pairs = [[2, 4], [2, 3], [2, 6], [3, 6], [2, 5], [4, 8], [3, 9]];
      const [d1, d2] = R.pick(pairs);
      const L = H.lcm(d1, d2);
      let p = R.int(1, 5);
      let q = R.int(1, 6);
      while (p === q || H.gcd(p, q) > 1) {
        p = R.int(1, 5);
        q = R.int(1, 6);
      }
      const a = p * L, b = q * L;
      const r1 = (a / d1) + ' : ' + (b / d1);
      const r2 = (a / d2) + ' : ' + (b / d2);
      const correct = '$' + r1 + '$, $' + r2 + '$';
      const w1 = '$' + (a / d1) + ' : ' + (b / d1 + 1) + '$, $' + r2 + '$';
      const w2 = '$' + r1 + '$, $' + (b / d2) + ' : ' + (a / d2) + '$';
      const w3 = '$' + (a / d1 + 1) + ' : ' + (b / d1) + '$, $' + r2 + '$';
      const w4 = '$' + r1 + '$, $' + (a / d2) + ' : ' + (b / d2 + 2) + '$';
      const w5 = '$' + (b / d1) + ' : ' + (a / d1) + '$, $' + (b / d2) + ' : ' + (a / d2) + '$';
      const figure = {
        tool: 'drawRatioBoxE222H',
        input: {
          mode: 'box',
          lines: [a + ' : ' + b + '  ->  [㉠] , [㉡]']
        }
      };
      const ch = H.choices(R, correct, [w1, w2, w3, w4, w5]);
      return {
        question: '비 $' + a + ' : ' + b + '$의 전항과 후항을 $0$이 아닌 같은 수로 나누어 만들 수 있는 비율이 같은 비를 $2$개 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + ' : ' + b + '$의 전항과 후항을 $' + d1 + '$와 $' + d2 + '$로 각각 나누면 $' + r1 + '$, $' + r2 + '$가 된다.'
      };
    }
  });

  // [e606a05] 3쪽 (1),(3),(5),(7),(9): 비의 성질 화살표 도식 (곱셈)
  T.push({
    id: 'e606a05',
    name: '비의 성질 화살표 도식 - 곱셈',
    pages: [3],
    level: 2,
    gen(R) {
      let a = R.int(2, 9);
      let b = R.int(2, 11);
      while (a === b) b = R.int(2, 11);
      const k = R.int(3, 8);
      const ak = a * k, bk = b * k;
      const subType = R.int(1, 4);
      const colors = R.pick([['파랑', '초록'], ['주황', '파랑'], ['초록', '보라'], ['분홍', '초록']]);
      let right, topOp, botOp, ans1, ans2, sol;
      if (subType === 1) {
        // (1), (7)형: 위 ×k, 오른쪽 [㉠] : bk 또는 ak : [㉠], 아래 ×[㉡]
        right = '[㉠] : ' + bk;
        topOp = '× ' + k;
        botOp = '× [㉡]';
        ans1 = ak;
        ans2 = k;
        sol = '전항과 후항에 $' + k + '$를 곱하므로 ㉠은 $' + a + ' \\times ' + k + ' = ' + ak + '$, ㉡은 $' + k + '$이다.';
      } else if (subType === 2) {
        // (3)형: 위 ×[㉠], 오른쪽 [㉡] : bk, 아래 ×k
        right = '[㉡] : ' + bk;
        topOp = '× [㉠]';
        botOp = '× ' + k;
        ans1 = k;
        ans2 = ak;
        sol = '전항과 후항에 $' + k + '$를 곱하므로 ㉠은 $' + k + '$, ㉡은 $' + a + ' \\times ' + k + ' = ' + ak + '$이다.';
      } else if (subType === 3) {
        // (5)형: 위 ×[㉠], 오른쪽 ak : bk, 아래 ×[㉡]
        right = ak + ' : ' + bk;
        topOp = '× [㉠]';
        botOp = '× [㉡]';
        ans1 = k;
        ans2 = k;
        sol = '$' + a + ' \\times ' + k + ' = ' + ak + '$, $' + b + ' \\times ' + k + ' = ' + bk + '$이므로 ㉠은 $' + k + '$, ㉡은 $' + k + '$이다.';
      } else {
        // (9)형: 위 ×[㉠], 오른쪽 ak : [㉡], 아래 ×k (3칸을 2칸으로 맞춰 명확화)
        right = ak + ' : [㉡]';
        topOp = '× [㉠]';
        botOp = '× ' + k;
        ans1 = k;
        ans2 = bk;
        sol = '전항과 후항에 $' + k + '$를 곱하므로 ㉠은 $' + k + '$, ㉡은 $' + b + ' \\times ' + k + ' = ' + bk + '$이다.';
      }
      const figure = {
        tool: 'drawRatioFlowE222H',
        input: {
          mode: 'arrows',
          left: a + ' : ' + b,
          right: right,
          topOp: topOp,
          botOp: botOp,
          arrow: true,
          colors: colors
        }
      };
      const correct = ans1 + ', ' + ans2;
      const wrongs = [
        (ans1 + 1) + ', ' + ans2,
        ans1 + ', ' + (ans2 + 2),
        ans2 + ', ' + ans1,
        (ans1 + 2) + ', ' + (ans2 + 1),
        (ans1 > 2 ? ans1 - 1 : ans1 + 3) + ', ' + ans2,
        ans1 + ', ' + (ans2 > 2 ? ans2 - 1 : ans2 + 3)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // [e606a06] 3쪽 (2),(4),(6),(8),(10): 비의 성질 화살표 도식 (나눗셈)
  T.push({
    id: 'e606a06',
    name: '비의 성질 화살표 도식 - 나눗셈',
    pages: [3],
    level: 2,
    gen(R) {
      let c = R.int(2, 9);
      let d = R.int(2, 9);
      while (c === d) d = R.int(2, 9);
      const k = R.int(3, 12);
      const a = c * k, b = d * k;
      const subType = R.int(1, 4);
      const colors = R.pick([['파랑', '초록'], ['주황', '파랑'], ['초록', '보라'], ['분홍', '초록']]);
      let right, topOp, botOp, ans1, ans2, sol;
      if (subType === 1) {
        // (2)형: 위 ÷[㉠], 오른쪽 c : [㉡], 아래 ÷k
        right = c + ' : [㉡]';
        topOp = '÷ [㉠]';
        botOp = '÷ ' + k;
        ans1 = k;
        ans2 = d;
        sol = '전항과 후항을 $' + k + '$' + H.josa(k, '으로') + ' 나누므로 ㉠은 $' + k + '$, ㉡은 $' + b + ' \\div ' + k + ' = ' + d + '$이다.';
      } else if (subType === 2) {
        // (4)형: 위 ÷k, 오른쪽 c : [㉠], 아래 ÷[㉡]
        right = c + ' : [㉠]';
        topOp = '÷ ' + k;
        botOp = '÷ [㉡]';
        ans1 = d;
        ans2 = k;
        sol = '전항과 후항을 $' + k + '$' + H.josa(k, '으로') + ' 나누므로 ㉠은 $' + b + ' \\div ' + k + ' = ' + d + '$, ㉡은 $' + k + '$이다.';
      } else if (subType === 3) {
        // (6)형: 위 ÷[㉠], 오른쪽 c : d, 아래 ÷[㉡]
        right = c + ' : ' + d;
        topOp = '÷ [㉠]';
        botOp = '÷ [㉡]';
        ans1 = k;
        ans2 = k;
        sol = '$' + a + ' \\div ' + k + ' = ' + c + '$, $' + b + ' \\div ' + k + ' = ' + d + '$이므로 ㉠은 $' + k + '$, ㉡은 $' + k + '$이다.';
      } else {
        // (8),(10)형: 위 ÷[㉠], 오른쪽 [㉡] : d, 아래 ÷k
        right = '[㉡] : ' + d;
        topOp = '÷ [㉠]';
        botOp = '÷ ' + k;
        ans1 = k;
        ans2 = c;
        sol = '전항과 후항을 $' + k + '$' + H.josa(k, '으로') + ' 나누므로 ㉠은 $' + k + '$, ㉡은 $' + a + ' \\div ' + k + ' = ' + c + '$이다.';
      }
      const figure = {
        tool: 'drawRatioFlowE222H',
        input: {
          mode: 'arrows',
          left: a + ' : ' + b,
          right: right,
          topOp: topOp,
          botOp: botOp,
          arrow: true,
          colors: colors
        }
      };
      const correct = ans1 + ', ' + ans2;
      const wrongs = [
        (ans1 + 1) + ', ' + ans2,
        ans1 + ', ' + (ans2 + 1),
        ans2 + ', ' + ans1,
        (ans1 + 2) + ', ' + (ans2 + 1),
        (ans1 > 2 ? ans1 - 1 : ans1 + 3) + ', ' + ans2,
        ans1 + ', ' + (ans2 > 2 ? ans2 - 1 : ans2 + 3)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // [e606a07] 5쪽 (1)~(4): 간단한 자연수의 비로 나타내는 과정 (빈칸 채우기)
  T.push({
    id: 'e606a07',
    name: '간단한 자연수의 비로 나타내는 과정',
    pages: [5],
    level: 2,
    gen(R) {
      const subType = R.int(1, 4);
      let figure, correct, wrongs, sol;
      if (subType === 1) {
        // (1) (소수) : (소수)
        let a = R.int(1, 9);
        let b = R.int(1, 9);
        while (a === b || H.gcd(a, b) > 1) {
          a = R.int(1, 9);
          b = R.int(1, 9);
        }
        const da = '0.' + a, db = '0.' + b;
        figure = {
          tool: 'drawRatioFlowE222H',
          input: {
            mode: 'propSteps',
            rows: [
              { badge: '과정', text: da + ' : ' + db + '의 각 항에 [㉠]을 곱합니다.' },
              { badge: '식', text: '( ' + da + ' × 10 ) : ( ' + db + ' × [㉠] ) = [㉡] : [㉢]' }
            ]
          }
        };
        correct = '10, ' + a + ', ' + b;
        wrongs = [
          '10, ' + b + ', ' + a,
          '100, ' + a + ', ' + b,
          '10, ' + (a + 1) + ', ' + b,
          '10, ' + a + ', ' + (b + 1),
          '100, ' + (a * 10) + ', ' + (b * 10)
        ];
        sol = '$' + da + ' : ' + db + '$의 각 항에 $10$을 곱하면 $' + a + ' : ' + b + '$가 된다.';
      } else if (subType === 2) {
        // (2) (분수) : (분수)
        const denPairs = [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [3, 7]];
        const [d1, d2] = R.pick(denPairs);
        const L = d1 * d2;
        figure = {
          tool: 'drawRatioFlowE222H',
          input: {
            mode: 'propSteps',
            rows: [
              { badge: '과정', text: '1/' + d1 + ' : 1/' + d2 + '의 각 항에 ' + d1 + '와 ' + d2 + '의 최소공배수인 [㉠]을 곱합니다.' },
              { badge: '식', text: '( 1/' + d1 + ' × ' + L + ' ) : ( 1/' + d2 + ' × [㉠] ) = [㉡] : [㉢]' }
            ]
          }
        };
        correct = L + ', ' + d2 + ', ' + d1;
        wrongs = [
          L + ', ' + d1 + ', ' + d2,
          (d1 + d2) + ', ' + d2 + ', ' + d1,
          L + ', ' + (d2 + 1) + ', ' + d1,
          L + ', ' + d2 + ', ' + (d1 + 1),
          (L * 2) + ', ' + (d2 * 2) + ', ' + (d1 * 2)
        ];
        sol = '$\\frac{1}{' + d1 + '} : \\frac{1}{' + d2 + '}$의 각 항에 두 분모의 최소공배수인 $' + L + '$' + H.josa(L, '을를') + ' 곱하면 $' + d2 + ' : ' + d1 + '$이 된다.';
      } else if (subType === 3) {
        // (3) (자연수) : (자연수)
        let c = R.int(2, 7);
        let d = R.int(2, 7);
        while (c === d || H.gcd(c, d) > 1) {
          c = R.int(2, 7);
          d = R.int(2, 7);
        }
        const g = R.int(3, 8);
        const a = c * g, b = d * g;
        figure = {
          tool: 'drawRatioFlowE222H',
          input: {
            mode: 'propSteps',
            rows: [
              { badge: '과정', text: a + ' : ' + b + '의 각 항을 최대공약수인 [㉠]로 나눕니다.' },
              { badge: '식', text: '( ' + a + ' ÷ [㉠] ) : ( ' + b + ' ÷ [㉠] ) = [㉡] : [㉢]' }
            ]
          }
        };
        correct = g + ', ' + c + ', ' + d;
        wrongs = [
          g + ', ' + d + ', ' + c,
          c + ', ' + g + ', ' + d,
          g + ', ' + (c + 1) + ', ' + d,
          g + ', ' + c + ', ' + (d + 1),
          (g + 1) + ', ' + c + ', ' + d
        ];
        sol = '$' + a + ' : ' + b + '$의 각 항을 최대공약수인 $' + g + '$' + H.josa(g, '으로') + ' 나누면 $' + c + ' : ' + d + '$가 된다.';
      } else {
        // (4) (소수) : (분수)
        const n1 = R.pick([1, 3, 7, 9]);
        const d2 = R.pick([2, 5]);
        const n2 = R.int(1, d2 - 1);
        const r2 = n2 * (10 / d2);
        figure = {
          tool: 'drawRatioFlowE222H',
          input: {
            mode: 'propSteps',
            rows: [
              { badge: '과정', text: '0.' + n1 + ' : ' + n2 + '/' + d2 + '을 분수로 고친 후 최소공배수 10을 곱합니다.' },
              { badge: '식', text: '( [㉠]/10 × 10 ) : ( ' + n2 + '/' + d2 + ' × 10 ) = [㉡] : [㉢]' }
            ]
          }
        };
        correct = n1 + ', ' + n1 + ', ' + r2;
        wrongs = [
          n1 + ', ' + r2 + ', ' + n1,
          '10, ' + n1 + ', ' + r2,
          n1 + ', ' + n1 + ', ' + n2,
          (n1 + 1) + ', ' + (n1 + 1) + ', ' + r2,
          n1 + ', ' + n1 + ', ' + (r2 + 2)
        ];
        sol = '$0.' + n1 + ' = \\frac{' + n1 + '}{10}$이므로 각 항에 $10$을 곱하면 $' + n1 + ' : ' + r2 + '$가 된다.';
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '간단한 자연수의 비로 나타내는 과정입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // [e606a08] 6쪽 (1)~(4), 8쪽 (1)~(4), 9쪽 (1)~(8): (소수) : (소수)를 가장 간단한 자연수의 비로 나타내기
  T.push({
    id: 'e606a08',
    name: '(소수) : (소수)를 가장 간단한 자연수의 비로 나타내기',
    pages: [6, 8, 9],
    level: 2,
    gen(R) {
      let c = R.int(1, 9);
      let d = R.int(1, 9);
      while (c === d || H.gcd(c, d) > 1) {
        c = R.int(1, 9);
        d = R.int(1, 9);
      }
      const k = R.pick([1, 1, 2, 3, 4, 6, 8, 9]);
      const a = c * k, b = d * k;
      const isTwoDec = (a >= 20 && R.int(0, 1) === 1);
      const div = isTwoDec ? 100 : 10;
      const sa = (a / div).toString();
      const sb = (b / div).toString();
      const color = R.pick(['초록', '파랑', '주황', '분홍', '노랑']);
      const figure = {
        tool: 'drawPropBoxE225H',
        input: {
          mode: 'box',
          lines: [sa + ' : ' + sb],
          borderColor: color,
          rounded: true
        }
      };
      const correct = '$' + c + ' : ' + d + '$';
      const wrongs = [
        '$' + d + ' : ' + c + '$',
        '$' + (c * 2) + ' : ' + (d * 2) + '$',
        '$' + (c + 1) + ' : ' + d + '$',
        '$' + c + ' : ' + (d + 1) + '$',
        '$' + (c + 2) + ' : ' + (d + 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '주어진 비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + sa + ' : ' + sb + '$의 각 항에 $' + div + '$을 곱하여 자연수의 비로 고친 뒤 간단히 하면 $' + c + ' : ' + d + '$이다.'
      };
    }
  });

  // [e606a09] 6쪽 (5)~(8), 8쪽 (5)~(8), 9쪽 (9)~(16): (분수) : (분수)를 가장 간단한 자연수의 비로 나타내기
  T.push({
    id: 'e606a09',
    name: '(분수) : (분수)를 가장 간단한 자연수의 비로 나타내기',
    pages: [6, 8, 9],
    level: 2,
    gen(R) {
      const useMixed = R.int(1, 3) === 1;
      const d1 = R.int(2, 9);
      let d2 = R.int(2, 9);
      while (d1 === d2) d2 = R.int(2, 9);
      let n1, n2, disp1, disp2, tex1, tex2;
      if (!useMixed) {
        n1 = R.int(1, d1 - 1);
        while (H.gcd(n1, d1) > 1) n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        while (H.gcd(n2, d2) > 1) n2 = R.int(1, d2 - 1);
        disp1 = 'F(' + n1 + ',' + d1 + ')';
        disp2 = 'F(' + n2 + ',' + d2 + ')';
        tex1 = '\\frac{' + n1 + '}{' + d1 + '}';
        tex2 = '\\frac{' + n2 + '}{' + d2 + '}';
      } else {
        const w1 = R.int(1, 2);
        let r1 = R.int(1, d1 - 1);
        while (H.gcd(r1, d1) > 1) r1 = R.int(1, d1 - 1);
        n1 = w1 * d1 + r1;
        disp1 = w1 + ' F(' + r1 + ',' + d1 + ')';
        tex1 = w1 + '\\frac{' + r1 + '}{' + d1 + '}';
        const w2 = R.int(0, 2);
        let r2 = R.int(1, d2 - 1);
        while (H.gcd(r2, d2) > 1) r2 = R.int(1, d2 - 1);
        n2 = w2 * d2 + r2;
        disp2 = (w2 > 0 ? w2 + ' ' : '') + 'F(' + r2 + ',' + d2 + ')';
        tex2 = (w2 > 0 ? w2 : '') + '\\frac{' + r2 + '}{' + d2 + '}';
      }
      const L = H.lcm(d1, d2);
      const rawA = n1 * (L / d1);
      const rawB = n2 * (L / d2);
      const g = H.gcd(rawA, rawB);
      const c = rawA / g, d = rawB / g;
      const color = R.pick(['초록', '파랑', '주황', '분홍', '노랑']);
      const figure = {
        tool: 'drawPropBoxE225H',
        input: {
          mode: 'box',
          lines: [disp1 + ' : ' + disp2],
          borderColor: color,
          rounded: true
        }
      };
      const correct = '$' + c + ' : ' + d + '$';
      const wrongs = [
        '$' + d + ' : ' + c + '$',
        '$' + (c * 2) + ' : ' + (d * 2) + '$',
        '$' + (c + 1) + ' : ' + d + '$',
        '$' + c + ' : ' + (d + 1) + '$',
        '$' + d1 + ' : ' + d2 + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '주어진 비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + tex1 + ' : ' + tex2 + '$의 각 항에 두 분모의 최소공배수인 $' + L + '$' + H.josa(L, '을를') + ' 곱하여 간단히 하면 $' + c + ' : ' + d + '$이다.'
      };
    }
  });

  // [e606a10] 6쪽 (9)~(12), 8쪽 (9)~(12), 10쪽 (1)~(8): (자연수) : (자연수)를 가장 간단한 자연수의 비로 나타내기
  T.push({
    id: 'e606a10',
    name: '(자연수) : (자연수)를 가장 간단한 자연수의 비로 나타내기',
    pages: [6, 8, 10],
    level: 1,
    gen(R) {
      let c = R.int(2, 10);
      let d = R.int(2, 10);
      while (c === d || H.gcd(c, d) > 1) {
        c = R.int(2, 10);
        d = R.int(2, 10);
      }
      const g = R.int(3, 12);
      const a = c * g, b = d * g;
      const color = R.pick(['초록', '파랑', '주황', '분홍', '노랑']);
      const figure = {
        tool: 'drawPropBoxE225H',
        input: {
          mode: 'box',
          lines: [a + ' : ' + b],
          borderColor: color,
          rounded: true
        }
      };
      const correct = '$' + c + ' : ' + d + '$';
      const wrongs = [
        '$' + d + ' : ' + c + '$',
        '$' + (c * 2) + ' : ' + (d * 2) + '$',
        '$' + (c + 1) + ' : ' + d + '$',
        '$' + c + ' : ' + (d + 1) + '$',
        '$' + (c + 1) + ' : ' + (d + 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '주어진 비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + ' : ' + b + '$의 각 항을 최대공약수인 $' + g + '$' + H.josa(g, '으로') + ' 나누면 $' + c + ' : ' + d + '$이다.'
      };
    }
  });

  // [e606a11] 6쪽 (13)~(16), 8쪽 (13)~(16), 10쪽 (9)~(16): 분수와 소수·자연수가 섞인 비를 가장 간단한 자연수의 비로 나타내기
  T.push({
    id: 'e606a11',
    name: '분수와 소수가 섞인 비를 가장 간단한 자연수의 비로 나타내기',
    pages: [6, 8, 10],
    level: 3,
    gen(R) {
      const d = R.int(2, 8);
      const w = R.int(0, 2);
      let r = R.int(1, d - 1);
      while (H.gcd(r, d) > 1) r = R.int(1, d - 1);
      const fn = w * d + r;
      const fDisp = (w > 0 ? w + ' ' : '') + 'F(' + r + ',' + d + ')';
      const fTex = (w > 0 ? w : '') + '\\frac{' + r + '}{' + d + '}';

      let decN = R.int(2, 35);
      while (decN % 10 === 0) decN = R.int(2, 35);
      const decStr = (decN / 10).toString();

      const L = H.lcm(d, 10);
      const rawF = fn * (L / d);
      const rawD = decN * (L / 10);
      const g = H.gcd(rawF, rawD);

      const swap = R.int(0, 1) === 1;
      const lineStr = swap ? (decStr + ' : ' + fDisp) : (fDisp + ' : ' + decStr);
      const texStr = swap ? (decStr + ' : ' + fTex) : (fTex + ' : ' + decStr);
      const c1 = swap ? (rawD / g) : (rawF / g);
      const c2 = swap ? (rawF / g) : (rawD / g);

      const color = R.pick(['초록', '파랑', '주황', '분홍', '노랑']);
      const figure = {
        tool: 'drawPropBoxE225H',
        input: {
          mode: 'box',
          lines: [lineStr],
          borderColor: color,
          rounded: true
        }
      };
      const correct = '$' + c1 + ' : ' + c2 + '$';
      const wrongs = [
        '$' + c2 + ' : ' + c1 + '$',
        '$' + (c1 * 2) + ' : ' + (c2 * 2) + '$',
        '$' + (c1 + 1) + ' : ' + c2 + '$',
        '$' + c1 + ' : ' + (c2 + 1) + '$',
        '$' + (c1 + 2) + ' : ' + (c2 + 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '주어진 비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + texStr + '$에서 소수를 분수로 고치고 두 분모의 최소공배수인 $' + L + '$' + H.josa(L, '을를') + ' 곱하여 간단히 하면 $' + c1 + ' : ' + c2 + '$이다.'
      };
    }
  });

  // [e606a12] 7쪽 (1)~(6): 대분수와 소수의 비를 간단한 자연수의 비로 나타내는 단계별 과정
  T.push({
    id: 'e606a12',
    name: '대분수와 소수의 비를 간단한 자연수의 비로 나타내는 단계',
    pages: [7],
    level: 3,
    gen(R) {
      const items = [
        { w: 1, r: 3, d: 4, dec: '1.4', decN: 14 },
        { w: 1, r: 1, d: 6, dec: '2.5', decN: 25 },
        { w: 1, r: 1, d: 4, dec: '1.5', decN: 15 },
        { w: 1, r: 2, d: 3, dec: '2.5', decN: 25 },
        { w: 2, r: 1, d: 4, dec: '1.5', decN: 15 },
        { w: 1, r: 3, d: 5, dec: '2.4', decN: 24 },
        { w: 2, r: 1, d: 6, dec: '1.3', decN: 13 },
        { w: 1, r: 1, d: 3, dec: '1.6', decN: 16 }
      ];
      const it = R.pick(items);
      const fn = it.w * it.d + it.r;
      const L = H.lcm(it.d, 10);
      const m1 = fn * (L / it.d);
      const m2 = it.decN * (L / 10);
      const g = H.gcd(m1, m2);
      const s1 = m1 / g, s2 = m2 / g;
      const swap = R.int(0, 1) === 1;
      const step = R.int(1, 3);

      let rows, correct, wrongs, sol;
      if (!swap) {
        const title = it.w + '과 ' + it.r + '/' + it.d + ' : ' + it.dec;
        if (step === 1) {
          rows = [
            { badge: '비', text: title },
            { badge: '1단계', text: '대분수를 가분수로, 소수를 분수로 고칩니다.' },
            { badge: '식', text: '[㉠]/' + it.d + ' : [㉡]/10' }
          ];
          correct = fn + ', ' + it.decN;
          wrongs = [
            it.decN + ', ' + fn,
            (it.w + it.r) + ', ' + it.decN,
            fn + ', ' + (it.decN + 1),
            (fn + 1) + ', ' + it.decN,
            (it.w * it.r) + ', ' + it.decN
          ];
          sol = '$' + it.w + '\\frac{' + it.r + '}{' + it.d + '} = \\frac{' + fn + '}{' + it.d + '}$, $' + it.dec + ' = \\frac{' + it.decN + '}{10}$이므로 ㉠은 $' + fn + '$, ㉡은 $' + it.decN + '$이다.';
        } else if (step === 2) {
          rows = [
            { badge: '1단계', text: fn + '/' + it.d + ' : ' + it.decN + '/10' },
            { badge: '2단계', text: '각 항에 ' + it.d + '' + H.josa(it.d, '과와') + ' 10의 최소공배수인 [㉠]을 곱합니다.' },
            { badge: '식', text: '( ' + fn + '/' + it.d + ' × [㉠] ) : ( ' + it.decN + '/10 × [㉠] ) = [㉡] : [㉢]' }
          ];
          correct = L + ', ' + m1 + ', ' + m2;
          wrongs = [
            L + ', ' + m2 + ', ' + m1,
            (it.d * 10) + ', ' + (fn * 10) + ', ' + (it.decN * it.d),
            L + ', ' + (m1 + 2) + ', ' + m2,
            L + ', ' + m1 + ', ' + (m2 + 2),
            (L * 2) + ', ' + m1 + ', ' + m2
          ];
          sol = '$' + it.d + '$' + H.josa(it.d, '과와') + ' $10$의 최소공배수인 $' + L + '$' + H.josa(L, '을를') + ' 각 항에 곱하면 $' + m1 + ' : ' + m2 + '$가 된다.';
        } else {
          rows = [
            { badge: '2단계', text: m1 + ' : ' + m2 },
            { badge: '3단계', text: '각 항을 ' + m1 + '' + H.josa(m1, '과와') + ' ' + m2 + '의 최대공약수인 [㉠]로 나눕니다.' },
            { badge: '식', text: '( ' + m1 + ' ÷ [㉠] ) : ( ' + m2 + ' ÷ [㉠] ) = [㉡] : [㉢]' }
          ];
          correct = g + ', ' + s1 + ', ' + s2;
          wrongs = [
            g + ', ' + s2 + ', ' + s1,
            (g + 1) + ', ' + s1 + ', ' + s2,
            g + ', ' + (s1 + 1) + ', ' + s2,
            g + ', ' + s1 + ', ' + (s2 + 1),
            s1 + ', ' + g + ', ' + s2
          ];
          sol = '$' + m1 + '$' + H.josa(m1, '과와') + ' $' + m2 + '$의 최대공약수인 $' + g + '$' + H.josa(g, '으로') + ' 각 항을 나누면 $' + s1 + ' : ' + s2 + '$가 된다.';
        }
      } else {
        const title = it.dec + ' : ' + it.w + '과 ' + it.r + '/' + it.d;
        if (step === 1) {
          rows = [
            { badge: '비', text: title },
            { badge: '1단계', text: '소수를 분수로, 대분수를 가분수로 고칩니다.' },
            { badge: '식', text: '[㉠]/10 : [㉡]/' + it.d }
          ];
          correct = it.decN + ', ' + fn;
          wrongs = [
            fn + ', ' + it.decN,
            it.decN + ', ' + (it.w + it.r),
            (it.decN + 1) + ', ' + fn,
            it.decN + ', ' + (fn + 1),
            it.decN + ', ' + (it.w * it.r)
          ];
          sol = '$' + it.dec + ' = \\frac{' + it.decN + '}{10}$, $' + it.w + '\\frac{' + it.r + '}{' + it.d + '} = \\frac{' + fn + '}{' + it.d + '}$이므로 ㉠은 $' + it.decN + '$, ㉡은 $' + fn + '$이다.';
        } else if (step === 2) {
          rows = [
            { badge: '1단계', text: it.decN + '/10 : ' + fn + '/' + it.d },
            { badge: '2단계', text: '각 항에 10과 ' + it.d + '의 최소공배수인 [㉠]을 곱합니다.' },
            { badge: '식', text: '( ' + it.decN + '/10 × [㉠] ) : ( ' + fn + '/' + it.d + ' × [㉠] ) = [㉡] : [㉢]' }
          ];
          correct = L + ', ' + m2 + ', ' + m1;
          wrongs = [
            L + ', ' + m1 + ', ' + m2,
            (it.d * 10) + ', ' + (it.decN * it.d) + ', ' + (fn * 10),
            L + ', ' + (m2 + 2) + ', ' + m1,
            L + ', ' + m2 + ', ' + (m1 + 2),
            (L * 2) + ', ' + m2 + ', ' + m1
          ];
          sol = '$10$과 $' + it.d + '$의 최소공배수인 $' + L + '$' + H.josa(L, '을를') + ' 각 항에 곱하면 $' + m2 + ' : ' + m1 + '$이 된다.';
        } else {
          rows = [
            { badge: '2단계', text: m2 + ' : ' + m1 },
            { badge: '3단계', text: '각 항을 ' + m2 + '' + H.josa(m2, '과와') + ' ' + m1 + '의 최대공약수인 [㉠]로 나눕니다.' },
            { badge: '식', text: '( ' + m2 + ' ÷ [㉠] ) : ( ' + m1 + ' ÷ [㉠] ) = [㉡] : [㉢]' }
          ];
          correct = g + ', ' + s2 + ', ' + s1;
          wrongs = [
            g + ', ' + s1 + ', ' + s2,
            (g + 1) + ', ' + s2 + ', ' + s1,
            g + ', ' + (s2 + 1) + ', ' + s1,
            g + ', ' + s2 + ', ' + (s1 + 1),
            s2 + ', ' + g + ', ' + s1
          ];
          sol = '$' + m2 + '$' + H.josa(m2, '과와') + ' $' + m1 + '$의 최대공약수인 $' + g + '$' + H.josa(g, '으로') + ' 각 항을 나누면 $' + s2 + ' : ' + s1 + '$이 된다.';
        }
      }
      const figure = {
        tool: 'drawRatioFlowE222H',
        input: {
          mode: 'propSteps',
          rows: rows
        }
      };
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '간단한 자연수의 비로 나타내는 과정입니다. 빈칸에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // [e606a13] 11쪽 (1),(3),(5): 비에서 항, 전항, 후항 알아보기
  T.push({
    id: 'e606a13',
    name: '비의 항, 전항, 후항 알아보기',
    pages: [11],
    level: 1,
    gen(R) {
      let a = R.int(2, 15);
      let b = R.int(2, 15);
      while (a === b) b = R.int(2, 15);
      const subType = R.int(1, 3);
      let figure, question, correct, wrongs, sol;
      if (subType === 1) {
        // (1) 그림에서 항, 전항, 후항 이름 고르기
        figure = {
          tool: 'drawTermTreee606a',
          input: { a: a, b: b, topLabel: '㉠', leftLabel: '㉡', rightLabel: '㉢' }
        };
        question = '그림의 ㉠, ㉡, ㉢에 알맞은 말을 차례로 짝 지은 것을 고르세요.';
        correct = '항, 전항, 후항';
        wrongs = [
          '항, 후항, 전항',
          '전항, 항, 후항',
          '외항, 전항, 후항',
          '비례식, 내항, 외항',
          '후항, 전항, 항'
        ];
        sol = '비 $' + a + ' : ' + b + '$에서 $' + a + '$와 $' + b + '$를 비의 항이라 하고, 기호 $:$ 앞에 있는 $' + a + '$를 전항, 뒤에 있는 $' + b + '$를 후항이라 한다.';
      } else if (subType === 2) {
        // (3) 항, 전항, 후항 값 찾기
        figure = {
          tool: 'drawRatioBoxE222H',
          input: {
            mode: 'box',
            lines: [a + ' : ' + b],
            footer: '전항 [㉠] , 후항 [㉡]'
          }
        };
        question = '비 $' + a + ' : ' + b + '$에서 전항 ㉠과 후항 ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
        correct = a + ', ' + b;
        wrongs = [
          b + ', ' + a,
          a + ', ' + (a + b),
          (a + b) + ', ' + b,
          (a + 1) + ', ' + b,
          a + ', ' + (b + 1)
        ];
        sol = '비 $' + a + ' : ' + b + '$에서 기호 $:$ 앞에 있는 전항 ㉠은 $' + a + '$, 뒤에 있는 후항 ㉡은 $' + b + '$이다.';
      } else {
        // (5) 전항 또는 후항 단답형
        const askFront = R.int(0, 1) === 0;
        figure = {
          tool: 'drawRatioBoxE222H',
          input: {
            mode: 'box',
            lines: [a + ' : ' + b],
            footer: (askFront ? '전항 [□]' : '후항 [□]')
          }
        };
        const ans = askFront ? a : b;
        const termName = askFront ? '전항' : '후항';
        return {
          question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
          figure,
          answer: ans,
          solution: '비 $' + a + ' : ' + b + '$에서 ' + termName + '은 $' + ans + '$이다.'
        };
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // [e606a14] 11쪽 (2),(4),(6): 비례식에서 외항과 내항 알아보기
  T.push({
    id: 'e606a14',
    name: '비례식의 외항과 내항 알아보기',
    pages: [11],
    level: 1,
    gen(R) {
      let a = R.int(2, 9);
      let b = R.int(2, 9);
      while (a === b) b = R.int(2, 9);
      const k = R.int(2, 5);
      const c = a * k, d = b * k;
      const subType = R.int(1, 3);
      let figure, question, correct, wrongs, sol;
      if (subType === 1) {
        // (2) 외항, 내항 용어 고르기
        figure = {
          tool: 'drawPropDiagramE228H',
          input: {
            mode: 'bracketProp',
            style: 'topBot',
            a: a, b: b, c: c, d: d,
            topBlank: '㉠',
            botBlank: '㉡'
          }
        };
        question = '비례식에서 ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.';
        correct = '외항, 내항';
        wrongs = [
          '내항, 외항',
          '전항, 후항',
          '후항, 전항',
          '외항, 후항',
          '전항, 내항'
        ];
        sol = '비례식 $' + a + ' : ' + b + ' = ' + c + ' : ' + d + '$에서 바깥쪽에 있는 두 항 ㉠은 외항, 안쪽에 있는 두 항 ㉡은 내항이다.';
      } else if (subType === 2) {
        // (4) 외항과 내항의 수 채우기 (3칸)
        figure = {
          tool: 'drawPropDiagramE228H',
          input: {
            mode: 'bracketProp',
            style: 'topBot',
            a: a, b: b, c: c, d: d,
            blanks: [a, '㉠', '㉡', '㉢']
          }
        };
        question = '비례식을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
        correct = d + ', ' + b + ', ' + c;
        wrongs = [
          b + ', ' + c + ', ' + d,
          c + ', ' + b + ', ' + d,
          d + ', ' + c + ', ' + a,
          b + ', ' + d + ', ' + c,
          c + ', ' + a + ', ' + d
        ];
        sol = '외항은 바깥쪽에 있는 $' + a + '$와 $' + d + '$이고, 내항은 안쪽에 있는 $' + b + '$와 $' + c + '$이다.';
      } else {
        // (6) 내항과 외항 차례로 찾기
        figure = {
          tool: 'drawPropLinkE225H',
          input: {
            mode: 'outerInnerCheck',
            a: a, b: b, c: c, d: d,
            b1: '㉠', b2: '㉡'
          }
        };
        question = '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
        correct = c + ', ' + d;
        wrongs = [
          d + ', ' + c,
          a + ', ' + d,
          c + ', ' + b,
          b + ', ' + d,
          d + ', ' + a
        ];
        sol = '비례식 $' + a + ' : ' + b + ' = ' + c + ' : ' + d + '$에서 내항은 $' + b + '$와 $' + c + '$이고, 외항은 $' + a + '$와 $' + d + '$이므로 ㉠은 $' + c + '$, ㉡은 $' + d + '$이다.';
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // [e606a15] 12쪽 (1)~(10), 14쪽 (1)~(10): 4개의 비 중에서 비율이 같은 두 비를 찾아 비례식으로 나타내기
  T.push({
    id: 'e606a15',
    name: '비율이 같은 두 비를 찾아 비례식으로 나타내기',
    pages: [12, 14],
    level: 2,
    gen(R) {
      let p = R.int(2, 9);
      let q = R.int(2, 9);
      while (p === q || H.gcd(p, q) > 1) {
        p = R.int(2, 9);
        q = R.int(2, 9);
      }
      const ks = R.sample([1, 2, 3, 4, 5, 6], 2);
      const a1 = p * ks[0], b1 = q * ks[0];
      const a2 = p * ks[1], b2 = q * ks[1];
      const r1 = a1 + ' : ' + b1;
      const r2 = a2 + ' : ' + b2;

      // 비율이 다른 두 비 생성
      const a3 = q * R.int(2, 4), b3 = p * R.int(2, 4);
      const a4 = p * R.int(2, 5), b4 = q * R.int(2, 5) + 1;
      const r3 = a3 + ' : ' + b3;
      const r4 = a4 + ' : ' + b4;

      const items = R.shuffle([r1, r2, r3, r4]);
      const idx1 = items.indexOf(r1);
      const idx2 = items.indexOf(r2);
      const firstR = idx1 < idx2 ? r1 : r2;
      const secondR = idx1 < idx2 ? r2 : r1;

      const color = R.pick(['파랑', '초록', '주황', '분홍', '노랑']);
      const figure = {
        tool: 'drawPropBoxE225H',
        input: {
          mode: 'box',
          lines: items,
          cols: 2,
          borderColor: color,
          rounded: true
        }
      };
      const correct = '$' + firstR + ' = ' + secondR + '$';
      const wrongs = [
        '$' + firstR + ' = ' + r3 + '$',
        '$' + firstR + ' = ' + r4 + '$',
        '$' + secondR + ' = ' + r3 + '$',
        '$' + secondR + ' = ' + r4 + '$',
        '$' + r3 + ' = ' + r4 + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '상자에서 비율이 같은 두 비를 찾아 비례식으로 바르게 나타낸 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + firstR + '$과 $' + secondR + '$의 비율이 $\\frac{' + p + '}{' + q + '}$' + H.josa('\\frac{' + p + '}{' + q + '}', '으로') + ' 같으므로 비례식으로 나타내면 $' + firstR + ' = ' + secondR + '$이다.'
      };
    }
  });

  // 로컬 보정(값·발문·입력만): 14 곱셈 빈칸 판은 두 곱을 답으로, 07 긴 설명 줄은 줄임
  T.forEach(t => { const g = t.gen;
    if (t.id === 'e606a14') t.gen = R => { const r = g(R), I = r.figure.input; if (I.mode !== 'outerInnerCheck') return r; const p = I.a * I.d, f = (x, y) => '$' + x + '$, $' + y + '$';
      const ch = H.choices(R, f(p, I.b * I.c), [f(I.a * I.c, I.b * I.d), f(I.a * I.b, I.c * I.d), f(p, p + I.b), f(p + I.a, p + I.a), f(I.a + I.d, I.b + I.c), f(p + 2, p + 2)]);
      return { question: '그림을 보고 외항의 곱 ㉠과 내항의 곱 ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.', figure: r.figure, choices: ch.choices, answer: ch.answer, solution: '외항의 곱은 $' + I.a + ' \\times ' + I.d + ' = ' + p + '$, 내항의 곱은 $' + I.b + ' \\times ' + I.c + ' = ' + p + '$이다.' }; };
    if (t.id === 'e606a07') t.gen = R => { let r, I; for (let n = 0; n < 200; n++) { r = g(R); I = r.figure.input; if (!JSON.stringify(I).includes(']/')) break; } if (I.rows) I.rows.forEach(x => { x.text = x.text.replace(/^.*의 각 항에 /, '각 항에 ').replace(/^.*의 각 항을 /, '각 항을 '); }); return r; };
  });
  // 로컬 보정(값만): 14 그림에서 가린 수를 그대로 답으로
  T.forEach(t => { if (t.id !== 'e606a14') return; const g = t.gen; t.gen = R => { const r = g(R), I = r.figure.input; if (!I.blanks) return r; const v = [I.a, I.b, I.c, I.d].filter((x, k) => typeof I.blanks[k] === 'string'), j = a => a.join(', ');
    const [x, y, z] = v; const ch = H.choices(R, j(v), [j([z, x, y]), j([x, z, y]), j([y, x, z]), j([y, z, x]), j([z, y, x]), j([x, y, z + 1])]);
    return { question: r.question, figure: r.figure, choices: ch.choices, answer: ch.answer, solution: '그림의 비례식은 $' + I.a + ' : ' + I.b + ' = ' + I.c + ' : ' + I.d + '$이므로 빈칸의 수는 차례로 $' + j(v) + '$이다.' }; }; });
  // 로컬 보정: 아르곤 수리 도구(Fix3)로 바꿔 씀
  T.forEach(t => { if (t.id !== 'e606a12') return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && f.tool === 'drawRatioFlowE222H') f.tool = 'drawRatioFlowE222HFix3'; return r; }; });
  // 로컬 보정: 아르곤 수리 도구(Fix4)로 바꿔 씀
  T.forEach(t => { if (t.id !== 'e606a12') return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && f.tool === 'drawRatioFlowE222HFix3') f.tool = 'drawRatioFlowE222HFix4'; return r; }; });
  return {
    unit: 'e606a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e606a',e)}}
