// ---- e501a
if(!CALLS['e501a']){CALLS['e501a']=1;try{
/**
 * drawStepTreee501a(input) : 혼합 계산의 순서 화살표·상자 도식(학습지 1,3,5,7,9,11,13쪽 모양)을 그린다.
 * - input.tokens: string[] (예: ['13', '+', '9', '−', '5'] 또는 ['36', '−', '(11', '+', '7)'] 또는 ['51', '−', '24', '+', '49', '÷', '7'])
 * - input.rhs: string (예: '㉣' 또는 '㉢')
 * - input.pattern: 'left3' | 'right3' | 'mid4' | 'leftPar4' | 'rightPar4' | 'twoBranch4'
 *   - 'left3': 3개 수(5토큰), 앞의 두 수 먼저 -> 셋째 수와 계산 -> 등호 뒤 상자 (상자 3개: b1, b2, rhs)
 *   - 'right3': 3개 수(5토큰), 뒤의 두 수(괄호) 먼저 -> 첫 수와 계산 -> 등호 뒤 상자 (상자 3개: b1, b2, rhs)
 *   - 'mid4': 4개 수(7토큰), 가운데(토큰 2~4) 먼저 -> 첫 수(0)와 계산 -> 마지막 수(6)와 계산 -> 등호 뒤 상자 (상자 4개: b1, b2, b3, rhs)
 *   - 'leftPar4': 4개 수(7토큰), 앞의 두 수(0~2) 먼저 -> 셋째 수(4)와 계산 -> 넷째 수(6)와 계산 -> 등호 뒤 상자 (상자 4개)
 *   - 'rightPar4': 4개 수(7토큰), 뒤의 두 수(4~6) 먼저 -> 둘째 수(2)와 계산 -> 첫 수(0)와 계산 -> 등호 뒤 상자 (상자 4개)
 *   - 'twoBranch4': 4개 수(7토큰), 앞(0~2)과 뒤(4~6)를 각각 상자 b1, b2로 -> 두 상자를 합쳐 b3 -> 등호 뒤 상자 (상자 4개)
 * - input.boxes: string[] (상자 안에 들어갈 기호 배열, 예: ['㉠', '㉡'] 또는 ['㉠', '㉡', '㉢'])
 */
function drawStepTreee501a(input) {
  const tokens = input.tokens || [];
  const pattern = input.pattern || 'left3';
  const boxes = input.boxes || ['㉠', '㉡', '㉢'];
  const rhs = input.rhs || '㉢';

  const C_BORDER = '#176E5C';
  const C_FILL = '#D9F0E9';
  const C_LINE = '#ED764B';
  const C_TEXT = '#1B3A5B';

  const n = tokens.length;
  const W = 330;
  const H = (pattern === 'left3' || pattern === 'right3') ? 175 : 215;

  const eqWidth = n === 5 ? 190 : 230;
  const startX = 24;
  const stepX = eqWidth / (n - 1);
  const xs = [];
  for (let i = 0; i < n; i++) xs.push(Math.round(startX + i * stepX));
  const eqSignX = xs[n - 1] + 28;
  const rhsBoxX = eqSignX + 28;

  const yEq = 30;
  const bw = 34, bh = 28;

  function boxSvg(cx, cy, label) {
    const x = Math.round(cx - bw / 2);
    const y = Math.round(cy - bh / 2);
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="4" fill="' + C_FILL + '" stroke="' + C_BORDER + '" stroke-width="1.6"/>' +
      '<text x="' + Math.round(cx) + '" y="' + (Math.round(cy) + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="' + C_TEXT + '">' + label + '</text>'
    );
  }

  function bracketUnder(x1, x2, yTop, yJoin, cx) {
    return (
      '<path d="M ' + Math.round(x1) + ' ' + yTop + ' L ' + Math.round(x1) + ' ' + yJoin + ' L ' + Math.round(x2) + ' ' + yJoin + ' L ' + Math.round(x2) + ' ' + yTop + '" fill="none" stroke="' + C_LINE + '" stroke-width="1.6"/>' +
      '<line x1="' + Math.round(cx) + '" y1="' + yJoin + '" x2="' + Math.round(cx) + '" y2="' + (yJoin + 8) + '" stroke="' + C_LINE + '" stroke-width="1.6"/>'
    );
  }

  function arrowToRhs(fromX, fromY, toX, toYBottom) {
    const yMid = fromY + 10;
    const tipY = toYBottom + 3;
    return (
      '<path d="M ' + Math.round(fromX) + ' ' + fromY + ' L ' + Math.round(fromX) + ' ' + yMid + ' L ' + Math.round(toX) + ' ' + yMid + ' L ' + Math.round(toX) + ' ' + tipY + '" fill="none" stroke="' + C_LINE + '" stroke-width="1.6"/>' +
      '<polygon points="' + Math.round(toX) + ',' + toYBottom + ' ' + (Math.round(toX) - 4) + ',' + (toYBottom + 7) + ' ' + (Math.round(toX) + 4) + ',' + (toYBottom + 7) + '" fill="' + C_LINE + '"/>'
    );
  }

  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  for (let i = 0; i < n; i++) {
    out += '<text x="' + xs[i] + '" y="' + (yEq + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="' + C_TEXT + '">' + tokens[i] + '</text>';
  }
  out += '<text x="' + eqSignX + '" y="' + (yEq + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="' + C_TEXT + '">=</text>';
  out += boxSvg(rhsBoxX, yEq, rhs);

  const yTop0 = yEq + 14;
  const rhsBottom = yEq + bh / 2 + 2;

  if (pattern === 'left3') {
    const b1x = (xs[0] + xs[2]) / 2;
    const b1y = 78;
    out += bracketUnder(xs[0], xs[2], yTop0, 56, b1x);
    out += boxSvg(b1x, b1y, boxes[0]);

    const b2x = (b1x + xs[4]) / 2;
    const b2y = 128;
    out += '<path d="M ' + Math.round(b1x) + ' ' + (b1y + bh / 2) + ' L ' + Math.round(b1x) + ' 106 L ' + Math.round(xs[4]) + ' 106 L ' + Math.round(xs[4]) + ' ' + yTop0 + '" fill="none" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += '<line x1="' + Math.round(b2x) + '" y1="106" x2="' + Math.round(b2x) + '" y2="114" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += boxSvg(b2x, b2y, boxes[1]);
    out += arrowToRhs(b2x, b2y + bh / 2, rhsBoxX, rhsBottom);
  } else if (pattern === 'right3') {
    const b1x = (xs[2] + xs[4]) / 2;
    const b1y = 78;
    out += bracketUnder(xs[2], xs[4], yTop0, 56, b1x);
    out += boxSvg(b1x, b1y, boxes[0]);

    const b2x = (xs[0] + b1x) / 2;
    const b2y = 128;
    out += '<path d="M ' + Math.round(xs[0]) + ' ' + yTop0 + ' L ' + Math.round(xs[0]) + ' 106 L ' + Math.round(b1x) + ' 106 L ' + Math.round(b1x) + ' ' + (b1y + bh / 2) + '" fill="none" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += '<line x1="' + Math.round(b2x) + '" y1="106" x2="' + Math.round(b2x) + '" y2="114" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += boxSvg(b2x, b2y, boxes[1]);
    out += arrowToRhs(b2x, b2y + bh / 2, rhsBoxX, rhsBottom);
  } else if (pattern === 'mid4') {
    const b1x = (xs[2] + xs[4]) / 2;
    const b1y = 76;
    out += bracketUnder(xs[2], xs[4], yTop0, 54, b1x);
    out += boxSvg(b1x, b1y, boxes[0]);

    const b2x = (xs[0] + b1x) / 2;
    const b2y = 124;
    out += '<path d="M ' + Math.round(xs[0]) + ' ' + yTop0 + ' L ' + Math.round(xs[0]) + ' 102 L ' + Math.round(b1x) + ' 102 L ' + Math.round(b1x) + ' ' + (b1y + bh / 2) + '" fill="none" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += '<line x1="' + Math.round(b2x) + '" y1="102" x2="' + Math.round(b2x) + '" y2="110" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += boxSvg(b2x, b2y, boxes[1]);

    const b3x = (b2x + xs[6]) / 2;
    const b3y = 172;
    out += '<path d="M ' + Math.round(b2x) + ' ' + (b2y + bh / 2) + ' L ' + Math.round(b2x) + ' 150 L ' + Math.round(xs[6]) + ' 150 L ' + Math.round(xs[6]) + ' ' + yTop0 + '" fill="none" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += '<line x1="' + Math.round(b3x) + '" y1="150" x2="' + Math.round(b3x) + '" y2="158" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += boxSvg(b3x, b3y, boxes[2]);
    out += arrowToRhs(b3x, b3y + bh / 2, rhsBoxX, rhsBottom);
  } else if (pattern === 'leftPar4') {
    const b1x = (xs[0] + xs[2]) / 2;
    const b1y = 76;
    out += bracketUnder(xs[0], xs[2], yTop0, 54, b1x);
    out += boxSvg(b1x, b1y, boxes[0]);

    const b2x = (b1x + xs[4]) / 2;
    const b2y = 124;
    out += '<path d="M ' + Math.round(b1x) + ' ' + (b1y + bh / 2) + ' L ' + Math.round(b1x) + ' 102 L ' + Math.round(xs[4]) + ' 102 L ' + Math.round(xs[4]) + ' ' + yTop0 + '" fill="none" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += '<line x1="' + Math.round(b2x) + '" y1="102" x2="' + Math.round(b2x) + '" y2="110" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += boxSvg(b2x, b2y, boxes[1]);

    const b3x = (b2x + xs[6]) / 2;
    const b3y = 172;
    out += '<path d="M ' + Math.round(b2x) + ' ' + (b2y + bh / 2) + ' L ' + Math.round(b2x) + ' 150 L ' + Math.round(xs[6]) + ' 150 L ' + Math.round(xs[6]) + ' ' + yTop0 + '" fill="none" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += '<line x1="' + Math.round(b3x) + '" y1="150" x2="' + Math.round(b3x) + '" y2="158" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += boxSvg(b3x, b3y, boxes[2]);
    out += arrowToRhs(b3x, b3y + bh / 2, rhsBoxX, rhsBottom);
  } else if (pattern === 'rightPar4') {
    const b1x = (xs[4] + xs[6]) / 2;
    const b1y = 76;
    out += bracketUnder(xs[4], xs[6], yTop0, 54, b1x);
    out += boxSvg(b1x, b1y, boxes[0]);

    const b2x = (xs[2] + b1x) / 2;
    const b2y = 124;
    out += '<path d="M ' + Math.round(xs[2]) + ' ' + yTop0 + ' L ' + Math.round(xs[2]) + ' 102 L ' + Math.round(b1x) + ' 102 L ' + Math.round(b1x) + ' ' + (b1y + bh / 2) + '" fill="none" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += '<line x1="' + Math.round(b2x) + '" y1="102" x2="' + Math.round(b2x) + '" y2="110" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += boxSvg(b2x, b2y, boxes[1]);

    const b3x = (xs[0] + b2x) / 2;
    const b3y = 172;
    out += '<path d="M ' + Math.round(xs[0]) + ' ' + yTop0 + ' L ' + Math.round(xs[0]) + ' 150 L ' + Math.round(b2x) + ' 150 L ' + Math.round(b2x) + ' ' + (b2y + bh / 2) + '" fill="none" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += '<line x1="' + Math.round(b3x) + '" y1="150" x2="' + Math.round(b3x) + '" y2="158" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += boxSvg(b3x, b3y, boxes[2]);
    out += arrowToRhs(b3x, b3y + bh / 2, rhsBoxX, rhsBottom);
  } else if (pattern === 'twoBranch4') {
    const b1x = (xs[0] + xs[2]) / 2;
    const b2x = (xs[4] + xs[6]) / 2;
    const b1y = 76;
    out += bracketUnder(xs[0], xs[2], yTop0, 54, b1x);
    out += boxSvg(b1x, b1y, boxes[0]);
    out += bracketUnder(xs[4], xs[6], yTop0, 54, b2x);
    out += boxSvg(b2x, b1y, boxes[1]);

    const b3x = (b1x + b2x) / 2;
    const b3y = 128;
    out += '<path d="M ' + Math.round(b1x) + ' ' + (b1y + bh / 2) + ' L ' + Math.round(b1x) + ' 104 L ' + Math.round(b2x) + ' 104 L ' + Math.round(b2x) + ' ' + (b1y + bh / 2) + '" fill="none" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += '<line x1="' + Math.round(b3x) + '" y1="104" x2="' + Math.round(b3x) + '" y2="114" stroke="' + C_LINE + '" stroke-width="1.6"/>';
    out += boxSvg(b3x, b3y, boxes[2]);
    out += arrowToRhs(b3x, b3y + bh / 2, rhsBoxX, rhsBottom);
  }

  out += '</svg>';
  return out;
}

const NEW_TOOLS = {
  drawStepTreee501a: drawStepTreee501a
};

REGISTER((function (H) {
  const T = [];

  // 1쪽: 덧셈과 뺄셈이 섞여 있는 혼합 계산 (계산 순서 도식)
  T.push({
    id: 'e501a01',
    name: '덧셈과 뺄셈이 섞여 있는 혼합 계산 - 순서 도식',
    pages: [1],
    level: 1,
    gen(R) {
      const addFirst = R.int(0, 1) === 1;
      let a, b, c, s1, ans, op1Disp, op2Disp, op1Tex, op2Tex;
      if (addFirst) {
        a = R.int(13, 66);
        b = R.int(6, 27);
        s1 = a + b;
        c = R.int(5, Math.min(34, s1 - 5));
        ans = s1 - c;
        op1Disp = '+'; op2Disp = '−';
        op1Tex = '+'; op2Tex = '-';
      } else {
        a = R.int(20, 65);
        b = R.int(6, Math.min(25, a - 6));
        s1 = a - b;
        c = R.int(8, 26);
        ans = s1 + c;
        op1Disp = '−'; op2Disp = '+';
        op1Tex = '-'; op2Tex = '+';
      }
      const wrong1 = addFirst ? a + Math.abs(b - c) : Math.max(1, a - (b + c));
      const correct = '$' + s1 + '$, $' + ans + '$';
      const wrongs = [
        '$' + wrong1 + '$, $' + ans + '$',
        '$' + s1 + '$, $' + (ans + 2) + '$',
        '$' + s1 + '$, $' + Math.max(1, ans - 2) + '$',
        '$' + (s1 + 10) + '$, $' + (ans + 10) + '$',
        '$' + Math.max(1, s1 - 1) + '$, $' + Math.max(1, ans - 1) + '$',
        '$' + (b + c) + '$, $' + wrong1 + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepTreee501a',
          input: {
            pattern: 'left3',
            tokens: [String(a), op1Disp, String(b), op2Disp, String(c)],
            boxes: ['㉠', '㉡'],
            rhs: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '앞에서부터 차례로 계산하면 $' + a + op1Tex + b + '=' + s1 + '$이므로 ㉠은 $' + s1 + '$이고, $' + s1 + op2Tex + c + '=' + ans + '$이므로 ㉡은 $' + ans + '$이다.'
      };
    }
  });

  // 2쪽: 덧셈과 뺄셈이 섞여 있는 혼합 계산 (식 계산)
  T.push({
    id: 'e501a02',
    name: '덧셈과 뺄셈이 섞여 있는 혼합 계산',
    pages: [2],
    level: 1,
    gen(R) {
      const addFirst = R.int(0, 1) === 1;
      let a, b, c, s1, ans, exprBox, exprTex, stepTex;
      if (addFirst) {
        a = R.int(8, 45);
        b = R.int(7, 46);
        s1 = a + b;
        c = R.int(7, Math.min(25, s1 - 5));
        ans = s1 - c;
        exprBox = a + ' + ' + b + ' − ' + c;
        exprTex = a + '+' + b + '-' + c;
        stepTex = a + '+' + b + '=' + s1 + '$, $' + s1 + '-' + c + '=' + ans;
      } else {
        a = R.int(15, 81);
        b = R.int(3, Math.min(65, a - 2));
        s1 = a - b;
        c = R.int(4, 45);
        ans = s1 + c;
        exprBox = a + ' − ' + b + ' + ' + c;
        exprTex = a + '-' + b + '+' + c;
        stepTex = a + '-' + b + '=' + s1 + '$, $' + s1 + '+' + c + '=' + ans;
      }
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [exprBox],
            rounded: true
          }
        },
        answer: ans,
        solution: '앞에서부터 차례로 계산하면 $' + stepTex + '$이므로 답은 $' + ans + '$이다.'
      };
    }
  });

  // 3쪽: ( )가 있는 덧셈과 뺄셈이 섞여 있는 혼합 계산 (계산 순서 도식)
  T.push({
    id: 'e501a03',
    name: '( )가 있는 덧셈과 뺄셈이 섞여 있는 혼합 계산 - 순서 도식',
    pages: [3],
    level: 1,
    gen(R) {
      const kind = R.int(1, 3);
      let a, b, c, s1, ans, op1Disp, op2Disp, op1Tex, op2Tex;
      if (kind === 1) {
        // a - (b + c)
        b = R.int(8, 33);
        c = R.int(3, 23);
        s1 = b + c;
        a = R.int(s1 + 4, 75);
        ans = a - s1;
        op1Disp = '−'; op2Disp = '+';
        op1Tex = '-'; op2Tex = '+';
      } else if (kind === 2) {
        // a - (b - c)
        c = R.int(6, 19);
        b = R.int(c + 5, 40);
        s1 = b - c;
        a = R.int(s1 + 5, 65);
        ans = a - s1;
        op1Disp = '−'; op2Disp = '−';
        op1Tex = '-'; op2Tex = '-';
      } else {
        // a + (b - c)
        c = R.int(6, 19);
        b = R.int(c + 5, 30);
        s1 = b - c;
        a = R.int(20, 57);
        ans = a + s1;
        op1Disp = '+'; op2Disp = '−';
        op1Tex = '+'; op2Tex = '-';
      }
      const correct = '$' + s1 + '$, $' + ans + '$';
      const wrongs = [
        '$' + (s1 + 2) + '$, $' + Math.max(1, ans - 2) + '$',
        '$' + s1 + '$, $' + (ans + 3) + '$',
        '$' + s1 + '$, $' + Math.max(1, ans - 3) + '$',
        '$' + Math.max(1, a - b) + '$, $' + (Math.max(1, a - b) + c) + '$',
        '$' + (s1 + 10) + '$, $' + (ans + 10) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepTreee501a',
          input: {
            pattern: 'right3',
            tokens: [String(a), op1Disp, '(' + b, op2Disp, c + ')'],
            boxes: ['㉠', '㉡'],
            rhs: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$괄호$ 안을 먼저 계산하면 $' + b + op2Tex + c + '=' + s1 + '$이므로 ㉠은 $' + s1 + '$이고, $' + a + op1Tex + s1 + '=' + ans + '$이므로 ㉡은 $' + ans + '$이다.'
      };
    }
  });

  // 4쪽: ( )가 있는 덧셈과 뺄셈이 섞여 있는 혼합 계산 (식 계산)
  T.push({
    id: 'e501a04',
    name: '( )가 있는 덧셈과 뺄셈이 섞여 있는 혼합 계산',
    pages: [4],
    level: 1,
    gen(R) {
      const kind = R.int(1, 3);
      let a, b, c, s1, ans, exprBox, stepTex;
      if (kind === 1) {
        // a - (b + c)
        b = R.int(5, 43);
        c = R.int(3, 32);
        s1 = b + c;
        a = R.int(s1 + 4, 91);
        ans = a - s1;
        exprBox = a + ' − (' + b + ' + ' + c + ')';
        stepTex = b + '+' + c + '=' + s1 + '$, $' + a + '-' + s1 + '=' + ans;
      } else if (kind === 2) {
        // a - (b - c)
        c = R.int(4, 16);
        b = R.int(c + 5, 25);
        s1 = b - c;
        a = R.int(s1 + 5, 50);
        ans = a - s1;
        exprBox = a + ' − (' + b + ' − ' + c + ')';
        stepTex = b + '-' + c + '=' + s1 + '$, $' + a + '-' + s1 + '=' + ans;
      } else {
        // a + (b - c)
        c = R.int(2, 9);
        b = R.int(c + 4, 18);
        s1 = b - c;
        a = R.int(13, 40);
        ans = a + s1;
        exprBox = a + ' + (' + b + ' − ' + c + ')';
        stepTex = b + '-' + c + '=' + s1 + '$, $' + a + '+' + s1 + '=' + ans;
      }
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [exprBox],
            rounded: true
          }
        },
        answer: ans,
        solution: '$괄호$ 안을 먼저 계산하면 $' + stepTex + '$이므로 답은 $' + ans + '$이다.'
      };
    }
  });

  // 5쪽: 곱셈과 나눗셈이 섞여 있는 혼합 계산 (계산 순서 도식)
  T.push({
    id: 'e501a05',
    name: '곱셈과 나눗셈이 섞여 있는 혼합 계산 - 순서 도식',
    pages: [5],
    level: 1,
    gen(R) {
      const mulFirst = R.int(0, 1) === 1;
      let a, b, c, s1, ans, op1Disp, op2Disp, op1Tex, op2Tex;
      if (mulFirst) {
        const pool = [
          [3, 8, 6], [6, 3, 9], [8, 5, 4], [9, 4, 6],
          [4, 6, 3], [6, 4, 8], [8, 3, 6], [9, 6, 3],
          [4, 9, 6], [6, 8, 4], [8, 6, 4], [9, 8, 6],
          [6, 6, 4], [4, 8, 2], [9, 2, 3], [8, 9, 6]
        ];
        const p = R.pick(pool);
        a = p[0]; b = p[1]; c = p[2];
        s1 = a * b;
        ans = s1 / c;
        op1Disp = '×'; op2Disp = '÷';
        op1Tex = '\\times'; op2Tex = '\\div';
      } else {
        b = R.int(3, 8);
        s1 = R.int(5, 20);
        a = b * s1;
        c = R.int(2, 9);
        ans = s1 * c;
        op1Disp = '÷'; op2Disp = '×';
        op1Tex = '\\div'; op2Tex = '\\times';
      }
      const correct = '$' + s1 + '$, $' + ans + '$';
      const wrongs = [
        '$' + (s1 + 2) + '$, $' + (ans + 2) + '$',
        '$' + s1 + '$, $' + (ans + 3) + '$',
        '$' + s1 + '$, $' + Math.max(1, ans - 2) + '$',
        '$' + Math.max(1, s1 - 2) + '$, $' + ans + '$',
        '$' + (b * c) + '$, $' + Math.max(1, ans - 3) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepTreee501a',
          input: {
            pattern: 'left3',
            tokens: [String(a), op1Disp, String(b), op2Disp, String(c)],
            boxes: ['㉠', '㉡'],
            rhs: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '앞에서부터 차례로 계산하면 $' + a + op1Tex + b + '=' + s1 + '$이므로 ㉠은 $' + s1 + '$이고, $' + s1 + op2Tex + c + '=' + ans + '$이므로 ㉡은 $' + ans + '$이다.'
      };
    }
  });

  // 6쪽: 곱셈과 나눗셈이 섞여 있는 혼합 계산 (식 계산)
  T.push({
    id: 'e501a06',
    name: '곱셈과 나눗셈이 섞여 있는 혼합 계산',
    pages: [6],
    level: 1,
    gen(R) {
      const mulFirst = R.int(0, 1) === 1;
      let a, b, c, s1, ans, exprBox, stepTex;
      if (mulFirst) {
        const pool = [
          [9, 9, 3], [12, 8, 6], [15, 3, 9], [8, 6, 12],
          [16, 4, 8], [8, 4, 16], [9, 6, 3], [4, 15, 10],
          [12, 6, 9], [14, 3, 7], [15, 4, 12], [18, 2, 9],
          [16, 3, 12], [9, 8, 12], [6, 15, 9], [8, 9, 12]
        ];
        const p = R.pick(pool);
        a = p[0]; b = p[1]; c = p[2];
        s1 = a * b;
        ans = s1 / c;
        exprBox = a + ' × ' + b + ' ÷ ' + c;
        stepTex = a + '\\times ' + b + '=' + s1 + '$, $' + s1 + '\\div ' + c + '=' + ans;
      } else {
        b = R.int(2, 12);
        s1 = R.int(4, 12);
        a = b * s1;
        c = R.int(3, 9);
        ans = s1 * c;
        exprBox = a + ' ÷ ' + b + ' × ' + c;
        stepTex = a + '\\div ' + b + '=' + s1 + '$, $' + s1 + '\\times ' + c + '=' + ans;
      }
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [exprBox],
            rounded: true
          }
        },
        answer: ans,
        solution: '앞에서부터 차례로 계산하면 $' + stepTex + '$이므로 답은 $' + ans + '$이다.'
      };
    }
  });

  // 7쪽: ( )가 있는 곱셈과 나눗셈이 섞여 있는 혼합 계산 (계산 순서 도식)
  T.push({
    id: 'e501a07',
    name: '( )가 있는 곱셈과 나눗셈이 섞여 있는 혼합 계산 - 순서 도식',
    pages: [7],
    level: 1,
    gen(R) {
      const divOutside = R.int(0, 1) === 1;
      let a, b, c, s1, ans, op1Disp, op2Disp, op1Tex, op2Tex;
      if (divOutside) {
        // a ÷ (b × c)
        b = R.int(2, 12);
        c = R.int(2, 6);
        s1 = b * c;
        ans = R.int(2, 6);
        a = s1 * ans;
        op1Disp = '÷'; op2Disp = '×';
        op1Tex = '\\div'; op2Tex = '\\times';
      } else {
        // a × (b ÷ c)
        a = R.int(3, 9);
        c = R.int(4, 9);
        s1 = R.int(4, 9);
        b = c * s1;
        ans = a * s1;
        op1Disp = '×'; op2Disp = '÷';
        op1Tex = '\\times'; op2Tex = '\\div';
      }
      const correct = '$' + s1 + '$, $' + ans + '$';
      const wrongs = [
        '$' + (s1 + 2) + '$, $' + (ans + 2) + '$',
        '$' + s1 + '$, $' + (ans + 3) + '$',
        '$' + s1 + '$, $' + Math.max(1, ans - 1) + '$',
        '$' + Math.max(2, s1 - 2) + '$, $' + ans + '$',
        '$' + (s1 + 4) + '$, $' + (ans + 4) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepTreee501a',
          input: {
            pattern: 'right3',
            tokens: [String(a), op1Disp, '(' + b, op2Disp, c + ')'],
            boxes: ['㉠', '㉡'],
            rhs: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$괄호$ 안을 먼저 계산하면 $' + b + op2Tex + c + '=' + s1 + '$이므로 ㉠은 $' + s1 + '$이고, $' + a + op1Tex + s1 + '=' + ans + '$이므로 ㉡은 $' + ans + '$이다.'
      };
    }
  });

  // 8쪽: ( )가 있는 곱셈과 나눗셈이 섞여 있는 혼합 계산 (식 계산)
  T.push({
    id: 'e501a08',
    name: '( )가 있는 곱셈과 나눗셈이 섞여 있는 혼합 계산',
    pages: [8],
    level: 1,
    gen(R) {
      const kind = R.int(1, 3);
      let a, b, c, s1, ans, exprBox, stepTex;
      if (kind === 1) {
        // a × (b ÷ c)
        a = R.int(2, 9);
        c = R.int(4, 17);
        s1 = R.int(2, 9);
        b = c * s1;
        ans = a * s1;
        exprBox = a + ' × (' + b + ' ÷ ' + c + ')';
        stepTex = b + '\\div ' + c + '=' + s1 + '$, $' + a + '\\times ' + s1 + '=' + ans;
      } else if (kind === 2) {
        // a ÷ (b × c)
        b = R.int(3, 12);
        c = R.int(2, 4);
        s1 = b * c;
        ans = R.int(2, 10);
        a = s1 * ans;
        exprBox = a + ' ÷ (' + b + ' × ' + c + ')';
        stepTex = b + '\\times ' + c + '=' + s1 + '$, $' + a + '\\div ' + s1 + '=' + ans;
      } else {
        // a ÷ (b ÷ c)
        c = R.int(2, 5);
        s1 = R.int(4, 11);
        b = c * s1;
        ans = R.int(3, 11);
        a = s1 * ans;
        exprBox = a + ' ÷ (' + b + ' ÷ ' + c + ')';
        stepTex = b + '\\div ' + c + '=' + s1 + '$, $' + a + '\\div ' + s1 + '=' + ans;
      }
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [exprBox],
            rounded: true
          }
        },
        answer: ans,
        solution: '$괄호$ 안을 먼저 계산하면 $' + stepTex + '$이므로 답은 $' + ans + '$이다.'
      };
    }
  });

  // 9쪽: 덧셈, 뺄셈, 곱셈이 섞여 있는 혼합 계산 (계산 순서 도식)
  T.push({
    id: 'e501a09',
    name: '덧셈, 뺄셈, 곱셈이 섞여 있는 혼합 계산 - 순서 도식',
    pages: [9],
    level: 2,
    gen(R) {
      const addFirst = R.int(0, 1) === 1;
      let a, b, c, d, s1, s2, ans, op1Disp, op2Disp, op1Tex, op2Tex;
      if (addFirst) {
        // a + b × c - d
        b = R.int(3, 9);
        c = R.int(2, 9);
        s1 = b * c;
        a = R.int(20, 40);
        s2 = a + s1;
        d = R.int(7, Math.min(48, s2 - 10));
        ans = s2 - d;
        op1Disp = '+'; op2Disp = '−';
        op1Tex = '+'; op2Tex = '-';
      } else {
        // a - b × c + d
        b = R.int(2, 14);
        c = R.int(3, 12);
        s1 = b * c;
        a = R.int(s1 + 10, s1 + 80);
        s2 = a - s1;
        d = R.int(8, 25);
        ans = s2 + d;
        op1Disp = '−'; op2Disp = '+';
        op1Tex = '-'; op2Tex = '+';
      }
      const correct = '$' + s1 + '$, $' + s2 + '$, $' + ans + '$';
      const wrongs = [
        '$' + s1 + '$, $' + s2 + '$, $' + (ans + 2) + '$',
        '$' + s1 + '$, $' + (s2 + 2) + '$, $' + (ans + 2) + '$',
        '$' + (s1 + 3) + '$, $' + (s2 + 3) + '$, $' + (ans + 3) + '$',
        '$' + s1 + '$, $' + s2 + '$, $' + Math.max(1, ans - 2) + '$',
        '$' + s1 + '$, $' + Math.max(1, s2 - 3) + '$, $' + Math.max(1, ans - 3) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepTreee501a',
          input: {
            pattern: 'mid4',
            tokens: [String(a), op1Disp, String(b), '×', String(c), op2Disp, String(d)],
            boxes: ['㉠', '㉡', '㉢'],
            rhs: '㉢'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '곱셈을 먼저 계산하면 $' + b + '\\times ' + c + '=' + s1 + '$이므로 ㉠은 $' + s1 + '$이고, 앞에서부터 차례로 계산하면 $' + a + op1Tex + s1 + '=' + s2 + '$에서 ㉡은 $' + s2 + '$, $' + s2 + op2Tex + d + '=' + ans + '$에서 ㉢은 $' + ans + '$이다.'
      };
    }
  });

  // 10쪽: 덧셈, 뺄셈, 곱셈이 섞여 있는 혼합 계산 (식 계산)
  T.push({
    id: 'e501a10',
    name: '덧셈, 뺄셈, 곱셈이 섞여 있는 혼합 계산',
    pages: [10],
    level: 2,
    gen(R) {
      const kind = R.int(1, 4);
      let a, b, c, d, s1, s2, ans, exprBox, stepTex;
      if (kind === 1) {
        // a + b × c - d
        b = R.int(3, 33);
        c = R.int(2, 7);
        s1 = b * c;
        a = R.int(4, 35);
        s2 = a + s1;
        d = R.int(7, Math.min(25, s2 - 5));
        ans = s2 - d;
        exprBox = a + ' + ' + b + ' × ' + c + ' − ' + d;
        stepTex = b + '\\times ' + c + '=' + s1 + '$, $' + a + '+' + s1 + '=' + s2 + '$, $' + s2 + '-' + d + '=' + ans;
      } else if (kind === 2) {
        // a - b × c + d
        b = R.int(5, 11);
        c = R.int(4, 12);
        s1 = b * c;
        a = R.int(s1 + 12, 92);
        s2 = a - s1;
        d = R.int(9, 25);
        ans = s2 + d;
        exprBox = a + ' − ' + b + ' × ' + c + ' + ' + d;
        stepTex = b + '\\times ' + c + '=' + s1 + '$, $' + a + '-' + s1 + '=' + s2 + '$, $' + s2 + '+' + d + '=' + ans;
      } else if (kind === 3) {
        // a - b + c × d
        c = R.int(3, 8);
        d = R.int(4, 7);
        s1 = c * d;
        b = R.int(8, 20);
        a = R.int(b + 10, 55);
        s2 = a - b;
        ans = s2 + s1;
        exprBox = a + ' − ' + b + ' + ' + c + ' × ' + d;
        stepTex = c + '\\times ' + d + '=' + s1 + '$, $' + a + '-' + b + '=' + s2 + '$, $' + s2 + '+' + s1 + '=' + ans;
      } else {
        // a + b - c × d
        c = R.int(5, 11);
        d = R.int(4, 6);
        s1 = c * d;
        a = R.int(12, 38);
        b = R.int(Math.max(10, s1 - a + 6), 36);
        s2 = a + b;
        ans = s2 - s1;
        exprBox = a + ' + ' + b + ' − ' + c + ' × ' + d;
        stepTex = c + '\\times ' + d + '=' + s1 + '$, $' + a + '+' + b + '=' + s2 + '$, $' + s2 + '-' + s1 + '=' + ans;
      }
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [exprBox],
            rounded: true
          }
        },
        answer: ans,
        solution: '곱셈을 먼저 계산한 뒤 덧셈과 뺄셈을 앞에서부터 차례로 계산하면 $' + stepTex + '$이므로 답은 $' + ans + '$이다.'
      };
    }
  });

  // 11쪽: ( )가 있는 덧셈, 뺄셈, 곱셈이 섞여 있는 혼합 계산 (계산 순서 도식)
  T.push({
    id: 'e501a11',
    name: '( )가 있는 덧셈, 뺄셈, 곱셈이 섞여 있는 혼합 계산 - 순서 도식',
    pages: [11],
    level: 2,
    gen(R) {
      const kind = R.int(1, 4);
      let a, b, c, d, s1, s2, ans, tokens, pattern, stepSol;
      if (kind === 1) {
        // a - (b + c) × d  (pattern: mid4)
        b = R.int(4, 12);
        c = R.int(3, 9);
        s1 = b + c;
        d = R.int(2, 7);
        s2 = s1 * d;
        a = R.int(s2 + 12, s2 + 35);
        ans = a - s2;
        pattern = 'mid4';
        tokens = [String(a), '−', '(' + b, '+', c + ')', '×', String(d)];
        stepSol = '$괄호$ 안을 먼저 계산하면 $' + b + '+' + c + '=' + s1 + '$이므로 ㉠은 $' + s1 + '$이고, 곱셈을 계산하면 $' + s1 + '\\times ' + d + '=' + s2 + '$이므로 ㉡은 $' + s2 + '$, 마지막으로 $' + a + '-' + s2 + '=' + ans + '$이므로 ㉢은 $' + ans + '$이다.';
      } else if (kind === 2) {
        // a + (b - c) × d  (pattern: mid4)
        c = R.int(5, 11);
        b = R.int(c + 5, 22);
        s1 = b - c;
        d = R.int(3, 7);
        s2 = s1 * d;
        a = R.int(10, 35);
        ans = a + s2;
        pattern = 'mid4';
        tokens = [String(a), '+', '(' + b, '−', c + ')', '×', String(d)];
        stepSol = '$괄호$ 안을 먼저 계산하면 $' + b + '-' + c + '=' + s1 + '$이므로 ㉠은 $' + s1 + '$이고, 곱셈을 계산하면 $' + s1 + '\\times ' + d + '=' + s2 + '$이므로 ㉡은 $' + s2 + '$, 마지막으로 $' + a + '+' + s2 + '=' + ans + '$이므로 ㉢은 $' + ans + '$이다.';
      } else if (kind === 3) {
        // a × (b - c) + d  (pattern: mid4)
        c = R.int(6, 13);
        b = R.int(c + 5, 25);
        s1 = b - c;
        a = R.int(3, 8);
        s2 = a * s1;
        d = R.int(8, 20);
        ans = s2 + d;
        pattern = 'mid4';
        tokens = [String(a), '×', '(' + b, '−', c + ')', '+', String(d)];
        stepSol = '$괄호$ 안을 먼저 계산하면 $' + b + '-' + c + '=' + s1 + '$이므로 ㉠은 $' + s1 + '$이고, 곱셈을 계산하면 $' + a + '\\times ' + s1 + '=' + s2 + '$이므로 ㉡은 $' + s2 + '$, 마지막으로 $' + s2 + '+' + d + '=' + ans + '$이므로 ㉢은 $' + ans + '$이다.';
      } else {
        // a + b × (c - d)  (pattern: rightPar4)
        // This diagram spaces seven tokens evenly. Single-digit parenthesis
        // operands keep the order arrows anchored to the intended operation.
        d = R.int(2, 7);
        c = R.int(d + 1, 9);
        s1 = c - d;
        b = R.int(3, 7);
        s2 = b * s1;
        a = R.int(15, 55);
        ans = a + s2;
        pattern = 'rightPar4';
        tokens = [String(a), '+', String(b), '×', '(' + c, '−', d + ')'];
        stepSol = '$괄호$ 안을 먼저 계산하면 $' + c + '-' + d + '=' + s1 + '$이므로 ㉠은 $' + s1 + '$이고, 곱셈을 계산하면 $' + b + '\\times ' + s1 + '=' + s2 + '$이므로 ㉡은 $' + s2 + '$, 마지막으로 $' + a + '+' + s2 + '=' + ans + '$이므로 ㉢은 $' + ans + '$이다.';
      }
      const correct = '$' + s1 + '$, $' + s2 + '$, $' + ans + '$';
      const wrongs = [
        '$' + s1 + '$, $' + s2 + '$, $' + (ans + 3) + '$',
        '$' + s1 + '$, $' + (s2 + 3) + '$, $' + (ans + 3) + '$',
        '$' + (s1 + 2) + '$, $' + (s2 + 4) + '$, $' + (ans + 4) + '$',
        '$' + s1 + '$, $' + s2 + '$, $' + Math.max(1, ans - 3) + '$',
        '$' + s1 + '$, $' + Math.max(1, s2 - 2) + '$, $' + Math.max(1, ans - 2) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepTreee501a',
          input: {
            pattern: pattern,
            tokens: tokens,
            boxes: ['㉠', '㉡', '㉢'],
            rhs: '㉢'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: stepSol
      };
    }
  });

  // 12쪽: ( )가 있는 덧셈, 뺄셈, 곱셈이 섞여 있는 혼합 계산 (식 계산)
  T.push({
    id: 'e501a12',
    name: '( )가 있는 덧셈, 뺄셈, 곱셈이 섞여 있는 혼합 계산',
    pages: [12],
    level: 2,
    gen(R) {
      const kind = R.int(1, 5);
      let a, b, c, d, s1, s2, ans, exprBox, stepTex;
      if (kind === 1) {
        // a + (b - c) × d
        c = R.int(3, 29);
        b = R.int(c + 4, c + 25);
        s1 = b - c;
        d = R.int(2, 12);
        s2 = s1 * d;
        a = R.int(7, 88);
        ans = a + s2;
        exprBox = a + ' + (' + b + ' − ' + c + ') × ' + d;
        stepTex = b + '-' + c + '=' + s1 + '$, $' + s1 + '\\times ' + d + '=' + s2 + '$, $' + a + '+' + s2 + '=' + ans;
      } else if (kind === 2) {
        // a - (b + c) × d
        b = R.int(4, 9);
        c = R.int(4, 9);
        s1 = b + c;
        d = R.int(3, 6);
        s2 = s1 * d;
        a = R.int(s2 + 8, 95);
        ans = a - s2;
        exprBox = a + ' − (' + b + ' + ' + c + ') × ' + d;
        stepTex = b + '+' + c + '=' + s1 + '$, $' + s1 + '\\times ' + d + '=' + s2 + '$, $' + a + '-' + s2 + '=' + ans;
      } else if (kind === 3) {
        // (a - b) × c + d
        b = R.int(5, 12);
        a = R.int(b + 4, 24);
        s1 = a - b;
        c = R.int(3, 8);
        s2 = s1 * c;
        d = R.int(5, 18);
        ans = s2 + d;
        exprBox = '(' + a + ' − ' + b + ') × ' + c + ' + ' + d;
        stepTex = a + '-' + b + '=' + s1 + '$, $' + s1 + '\\times ' + c + '=' + s2 + '$, $' + s2 + '+' + d + '=' + ans;
      } else if (kind === 4) {
        // a × (b - c) + d
        c = R.int(6, 16);
        b = R.int(c + 6, 30);
        s1 = b - c;
        a = R.int(3, 9);
        s2 = a * s1;
        d = R.int(4, 15);
        ans = s2 + d;
        exprBox = a + ' × (' + b + ' − ' + c + ') + ' + d;
        stepTex = b + '-' + c + '=' + s1 + '$, $' + a + '\\times ' + s1 + '=' + s2 + '$, $' + s2 + '+' + d + '=' + ans;
      } else {
        // a - b × (c + d)
        c = R.int(4, 8);
        d = R.int(2, 6);
        s1 = c + d;
        b = R.int(3, 5);
        s2 = b * s1;
        a = R.int(s2 + 10, 80);
        ans = a - s2;
        exprBox = a + ' − ' + b + ' × (' + c + ' + ' + d + ')';
        stepTex = c + '+' + d + '=' + s1 + '$, $' + b + '\\times ' + s1 + '=' + s2 + '$, $' + a + '-' + s2 + '=' + ans;
      }
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [exprBox],
            rounded: true
          }
        },
        answer: ans,
        solution: '$괄호$ 안을 먼저 계산한 뒤 곱셈, 덧셈·뺄셈 순서로 계산하면 $' + stepTex + '$이므로 답은 $' + ans + '$이다.'
      };
    }
  });

  // 13쪽 앞쪽 (1)~(4): 덧셈, 뺄셈, 나눗셈이 섞여 있는 혼합 계산 - 나눗셈이 가운데 있는 순서 도식
  T.push({
    id: 'e501a13',
    name: '덧셈, 뺄셈, 나눗셈이 섞여 있는 혼합 계산 - 순서 도식 (1)',
    pages: [13],
    level: 2,
    gen(R) {
      const addFirst = R.int(0, 1) === 1;
      let a, b, c, d, s1, s2, ans, op1Disp, op2Disp, op1Tex, op2Tex;
      if (addFirst) {
        // a + b ÷ c - d
        c = R.int(3, 9);
        s1 = R.int(4, 9);
        b = c * s1;
        a = R.int(15, 35);
        s2 = a + s1;
        d = R.int(5, Math.min(18, s2 - 6));
        ans = s2 - d;
        op1Disp = '+'; op2Disp = '−';
        op1Tex = '+'; op2Tex = '-';
      } else {
        // a - b ÷ c + d
        c = R.int(4, 9);
        s1 = R.int(4, 9);
        b = c * s1;
        a = R.int(s1 + 7, 70);
        s2 = a - s1;
        d = R.int(5, 15);
        ans = s2 + d;
        op1Disp = '−'; op2Disp = '+';
        op1Tex = '-'; op2Tex = '+';
      }
      const correct = '$' + s1 + '$, $' + s2 + '$, $' + ans + '$';
      const wrongs = [
        '$' + s1 + '$, $' + s2 + '$, $' + (ans + 2) + '$',
        '$' + s1 + '$, $' + (s2 + 2) + '$, $' + (ans + 2) + '$',
        '$' + (s1 + 2) + '$, $' + (s2 + 2) + '$, $' + (ans + 2) + '$',
        '$' + s1 + '$, $' + s2 + '$, $' + Math.max(1, ans - 2) + '$',
        '$' + s1 + '$, $' + Math.max(1, s2 - 2) + '$, $' + Math.max(1, ans - 2) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepTreee501a',
          input: {
            pattern: 'mid4',
            tokens: [String(a), op1Disp, String(b), '÷', String(c), op2Disp, String(d)],
            boxes: ['㉠', '㉡', '㉢'],
            rhs: '㉢'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '나눗셈을 먼저 계산하면 $' + b + '\\div ' + c + '=' + s1 + '$이므로 ㉠은 $' + s1 + '$이고, 앞에서부터 차례로 계산하면 $' + a + op1Tex + s1 + '=' + s2 + '$에서 ㉡은 $' + s2 + '$, $' + s2 + op2Tex + d + '=' + ans + '$에서 ㉢은 $' + ans + '$이다.'
      };
    }
  });

  // 13쪽 뒤쪽 (5)~(6): 덧셈, 뺄셈, 나눗셈이 섞여 있는 혼합 계산 - 나눗셈이 끝에 있는 두 갈래 순서 도식
  T.push({
    id: 'e501a14',
    name: '덧셈, 뺄셈, 나눗셈이 섞여 있는 혼합 계산 - 순서 도식 (2)',
    pages: [13],
    level: 2,
    gen(R) {
      // a - b + c ÷ d  (twoBranch4: b1 = a - b, b2 = c ÷ d, b3 = b1 + b2)
      const b = R.int(3, 28);
      const a = R.int(b + 15, 75);
      const s1 = a - b;
      const d = R.pick([4, 5, 6, 7, 8, 9, 10, 20, 30, 60]);
      const s2 = R.int(2, 9);
      const c = d * s2;
      const ans = s1 + s2;

      const correct = '$' + s1 + '$, $' + s2 + '$, $' + ans + '$';
      const wrongs = [
        '$' + s1 + '$, $' + s2 + '$, $' + (ans + 2) + '$',
        '$' + (s1 + 2) + '$, $' + s2 + '$, $' + (ans + 2) + '$',
        '$' + s1 + '$, $' + (s2 + 2) + '$, $' + (ans + 2) + '$',
        '$' + s1 + '$, $' + s2 + '$, $' + Math.max(1, ans - 2) + '$',
        '$' + s2 + '$, $' + s1 + '$, $' + ans + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStepTreee501a',
          input: {
            pattern: 'twoBranch4',
            tokens: [String(a), '−', String(b), '+', String(c), '÷', String(d)],
            boxes: ['㉠', '㉡', '㉢'],
            rhs: '㉢'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '나눗셈 $' + c + '\\div ' + d + '=' + s2 + '$이므로 ㉡은 $' + s2 + '$이고, 앞에서부터 뺄셈을 계산하면 $' + a + '-' + b + '=' + s1 + '$이므로 ㉠은 $' + s1 + '$, 두 수를 더하면 $' + s1 + '+' + s2 + '=' + ans + '$이므로 ㉢은 $' + ans + '$이다.'
      };
    }
  });

  // 14쪽: 덧셈, 뺄셈, 나눗셈이 섞여 있는 혼합 계산 (식 계산)
  T.push({
    id: 'e501a15',
    name: '덧셈, 뺄셈, 나눗셈이 섞여 있는 혼합 계산',
    pages: [14],
    level: 2,
    gen(R) {
      const kind = R.int(1, 4);
      let a, b, c, d, s1, s2, ans, exprBox, stepTex;
      if (kind === 1) {
        // a - b ÷ c + d
        c = R.int(3, 12);
        s1 = R.int(4, 15);
        b = c * s1;
        a = R.int(s1 + 4, 96);
        s2 = a - s1;
        d = R.int(2, 57);
        ans = s2 + d;
        exprBox = a + ' − ' + b + ' ÷ ' + c + ' + ' + d;
        stepTex = b + '\\div ' + c + '=' + s1 + '$, $' + a + '-' + s1 + '=' + s2 + '$, $' + s2 + '+' + d + '=' + ans;
      } else if (kind === 2) {
        // a + b ÷ c - d
        c = R.int(2, 8);
        s1 = R.int(3, 22);
        b = c * s1;
        a = R.int(11, 35);
        s2 = a + s1;
        d = R.int(5, Math.min(20, s2 - 4));
        ans = s2 - d;
        exprBox = a + ' + ' + b + ' ÷ ' + c + ' − ' + d;
        stepTex = b + '\\div ' + c + '=' + s1 + '$, $' + a + '+' + s1 + '=' + s2 + '$, $' + s2 + '-' + d + '=' + ans;
      } else if (kind === 3) {
        // a - b + c ÷ d
        d = R.int(4, 9);
        s1 = R.int(3, 8);
        c = d * s1;
        b = R.int(2, 15);
        a = R.int(b + 3, 84);
        s2 = a - b;
        ans = s2 + s1;
        exprBox = a + ' − ' + b + ' + ' + c + ' ÷ ' + d;
        stepTex = c + '\\div ' + d + '=' + s1 + '$, $' + a + '-' + b + '=' + s2 + '$, $' + s2 + '+' + s1 + '=' + ans;
      } else {
        // a + b - c ÷ d
        d = R.int(4, 9);
        s1 = R.int(4, 9);
        c = d * s1;
        a = R.int(7, 25);
        b = R.int(Math.max(8, s1 - a + 5), 25);
        s2 = a + b;
        ans = s2 - s1;
        exprBox = a + ' + ' + b + ' − ' + c + ' ÷ ' + d;
        stepTex = c + '\\div ' + d + '=' + s1 + '$, $' + a + '+' + b + '=' + s2 + '$, $' + s2 + '-' + s1 + '=' + ans;
      }
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawCalcBoxE156H',
          input: {
            mode: 'box',
            lines: [exprBox],
            rounded: true
          }
        },
        answer: ans,
        solution: '나눗셈을 먼저 계산한 뒤 덧셈과 뺄셈을 앞에서부터 차례로 계산하면 $' + stepTex + '$이므로 답은 $' + ans + '$이다.'
      };
    }
  });

    T.forEach((t) => { const g = t.gen; t.gen = (R) => { let r; for (let k = 0; k < 80; k++) { r = g(R); if (!/=-[0-9]|[$] ?-[0-9]/.test(r.solution) && !(r.answer < 0)) return r; } throw new Error('음수 중간값'); }; });
  return {
    unit: 'e501a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e501a',e)}}
