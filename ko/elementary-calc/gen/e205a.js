// ---- e205a
if(!CALLS['e205a']){CALLS['e205a']=1;try{
/** drawMulStepBranche205a(input) : 왼쪽 단 원, 가운데 곱하는 수 4칸, 오른쪽 곱 4칸과 사이사이에 +□ 화살표가 달린 곱셈구구 규칙 그림을 그린다 (13쪽)
 *  input: { dan:2, mids:['4','5','6','7'], rights:['8','㉠','㉡','㉢'], diffs:['㉣','㉣','㉣'] } */
function drawMulStepBranche205a(input) {
  const dan = String(input.dan);
  const mids = input.mids || ['4', '5', '6', '7'];
  const rights = input.rights || ['8', '㉠', '㉡', '㉢'];
  const diffs = input.diffs || ['㉣', '㉣', '㉣'];
  const W = 280, H = 200;
  const ys = [30, 74, 118, 162];
  const isBlank = (s) => s === '' || s === '□' || /^[㉠-㉭]$/.test(String(s));
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  // 왼쪽 단 동그라미와 ×
  s += '<circle cx="30" cy="96" r="18" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>';
  s += '<text x="30" y="102" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">' + dan + '</text>';
  s += '<text x="61" y="102" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">×</text>';

  // 가운데 세로로 붙은 4칸 둥근 상자
  s += '<rect x="76" y="10" width="38" height="172" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>';
  for (let i = 1; i < 4; i++) {
    const ly = 10 + i * 43;
    s += '<line x1="76" y1="' + ly + '" x2="114" y2="' + ly + '" stroke="#176E5C" stroke-width="1.5"/>';
  }
  for (let i = 0; i < 4; i++) {
    const m = String(mids[i]);
    const cy = ys[i];
    if (isBlank(m)) {
      s += '<rect x="81" y="' + (cy - 15) + '" width="28" height="30" rx="5" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
      if (m !== '' && m !== '□') {
        s += '<text x="95" y="' + (cy + 6) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + m + '</text>';
      }
    } else {
      s += '<text x="95" y="' + (cy + 6) + '" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">' + m + '</text>';
    }
  }

  // 가운데 -> 오른쪽 화살표와 오른쪽 4칸 상자
  for (let i = 0; i < 4; i++) {
    const cy = ys[i];
    s += '<line x1="120" y1="' + cy + '" x2="146" y2="' + cy + '" stroke="#176E5C" stroke-width="2"/>';
    s += '<polygon points="151,' + cy + ' 143,' + (cy - 4) + ' 143,' + (cy + 4) + '" fill="#176E5C"/>';

    const r = String(rights[i]);
    const blank = isBlank(r);
    s += '<rect x="155" y="' + (cy - 18) + '" width="52" height="36" rx="9" fill="' + (blank ? '#FFFFFF' : '#D9F0E9') + '" stroke="#176E5C" stroke-width="2"/>';
    if (r !== '' && r !== '□') {
      s += '<text x="181" y="' + (cy + 6) + '" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">' + r + '</text>';
    }
  }

  // 오른쪽 휜 화살표와 +□
  for (let i = 0; i < 3; i++) {
    const y1 = ys[i] + 5;
    const y2 = ys[i + 1] - 5;
    const my = (ys[i] + ys[i + 1]) / 2;
    s += '<path d="M 209 ' + y1 + ' Q 223 ' + my + ' 211 ' + y2 + '" fill="none" stroke="#ED764B" stroke-width="2"/>';
    s += '<polygon points="208,' + (y2 + 2) + ' 216,' + (y2 - 1) + ' 211,' + (y2 - 6) + '" fill="#ED764B"/>';
    s += '<text x="228" y="' + (my + 5) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">+</text>';

    const d = String(diffs[i]);
    const dBlank = isBlank(d);
    s += '<rect x="238" y="' + (my - 14) + '" width="30" height="28" rx="4" fill="' + (dBlank ? '#FFFFFF' : '#D9F0E9') + '" stroke="#176E5C" stroke-width="1.8"/>';
    if (d !== '' && d !== '□') {
      s += '<text x="253" y="' + (my + 6) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + d + '</text>';
    }
  }

  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawMulStepBranche205a: drawMulStepBranche205a
};

REGISTER((function (H) {
  const T = [];

  // 1쪽: 2의 단과 5의 단 묶음 배열 그림 보고 계산하기
  T.push({
    id: 'e205a01',
    name: '2의 단과 5의 단 곱셈구구 - 묶음 그림과 곱셈식',
    pages: [1],
    level: 1,
    gen(R) {
      const dan = R.pick([2, 5]);
      const m = R.int(2, 9);
      const ans = dan * m;
      const askBoth = R.int(0, 1) === 1;
      const items2 = [
        { kind: '하트', color: '분홍' },
        { kind: '딸기', color: '빨강' },
        { kind: '사과', color: '빨강' },
        { kind: '별', color: '노랑' },
        { kind: '감', color: '주황' }
      ];
      const items5 = [
        { kind: '구슬', color: '파랑', container: 'skewer' },
        { kind: '구슬', color: '초록', container: 'skewer' },
        { kind: '구슬', color: '보라', container: 'skewer' },
        { kind: '쿠키', color: '분홍', container: 'plate' },
        { kind: '꽃', color: '노랑', container: 'plate' }
      ];
      const item = dan === 2 ? R.pick(items2) : R.pick(items5);
      if (!askBoth) {
        return {
          question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawMulGroupsE46H',
            input: {
              mode: 'groups',
              kind: item.kind,
              color: item.color,
              container: item.container || 'plate',
              groups: m,
              perGroup: dan,
              cols: 3,
              eqs: [dan + ' × ' + m + ' = □']
            }
          },
          answer: ans,
          solution: '$' + dan + '$개씩 $' + m + '$묶음이므로 $' + dan + '\\times' + m + '=' + ans + '$이다.'
        };
      }
      const correct = m + ', ' + ans;
      const wrongs = [
        (m + 1) + ', ' + (dan * (m + 1)),
        (m - 1) + ', ' + (dan * (m - 1)),
        m + ', ' + (ans + dan),
        m + ', ' + (dan + m),
        dan + ', ' + ans,
        (m + 1) + ', ' + ans
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulGroupsE46H',
          input: {
            mode: 'groups',
            kind: item.kind,
            color: item.color,
            container: item.container || 'plate',
            groups: m,
            perGroup: dan,
            cols: 3,
            eqs: [dan + ' × ㉠ = ㉡']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + dan + '$개씩 $' + m + '$묶음이므로 $' + dan + '\\times' + m + '=' + ans + '$이다. 따라서 ㉠은 $' + m + '$, ㉡은 $' + ans + '$이다.'
      };
    }
  });

  // 2, 4, 5쪽: 2의 단과 5의 단 곱셈하기
  T.push({
    id: 'e205a02',
    name: '2의 단과 5의 단 곱셈구구 계산하기',
    pages: [2, 4, 5],
    level: 1,
    gen(R) {
      const dan = R.pick([2, 5]);
      const m = R.int(1, 9);
      const ans = dan * m;
      return {
        question: '곱셈을 하세요.\n$' + dan + '\\times' + m + '=$ □',
        answer: ans,
        solution: '$' + dan + '\\times' + m + '=' + ans + '$이다.'
      };
    }
  });

  // 3쪽 (1)~(6): 2의 단과 5의 단 물건 묶음 그림 보고 곱셈하기
  T.push({
    id: 'e205a03',
    name: '2의 단과 5의 단 곱셈구구 - 물건 묶음 그림',
    pages: [3],
    level: 1,
    gen(R) {
      const dan = R.pick([2, 5]);
      const m = R.int(2, 8);
      const ans = dan * m;
      const items = [
        { kind: '빵', color: '주황', wrap: 'plate' },
        { kind: '사과', color: '빨강', wrap: 'plate' },
        { kind: '감', color: '주황', wrap: 'bag' },
        { kind: '쿠키', color: '분홍', wrap: 'bag' },
        { kind: '딸기', color: '빨강', wrap: 'box' },
        { kind: '구슬', color: '파랑', wrap: 'box' },
        { kind: '꽃', color: '노랑', wrap: 'box' }
      ];
      const it = R.pick(items);
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulGroupsE48H',
          input: {
            mode: 'boxes',
            kind: it.kind,
            color: it.color,
            groups: m,
            perGroup: dan,
            wrap: it.wrap,
            eq: dan + ' × ' + m + ' = □'
          }
        },
        answer: ans,
        solution: '한 묶음에 $' + dan + '$개씩 $' + m + '$묶음이므로 $' + dan + '\\times' + m + '=' + ans + '$이다.'
      };
    }
  });

  // 3쪽 (7)~(10): 2의 단과 5의 단 수직선 그림 보고 곱셈하기
  T.push({
    id: 'e205a04',
    name: '2의 단과 5의 단 곱셈구구 - 수직선',
    pages: [3],
    level: 1,
    gen(R) {
      const dan = R.pick([2, 5]);
      const m = dan === 2 ? R.int(2, 9) : R.int(2, 5);
      const end = dan === 2 ? 20 : 25;
      const ans = dan * m;
      return {
        question: '수직선을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDiagramE48H',
          input: {
            mode: 'numberLine',
            start: 0,
            end: end,
            step: 1,
            majorStep: 5,
            jumps: { count: m, size: dan },
            eq: dan + ' × ' + m + ' = □'
          }
        },
        answer: ans,
        solution: '수직선에서 $' + dan + '$씩 $' + m + '$번 뛰었으므로 $' + dan + '\\times' + m + '=' + ans + '$이다.'
      };
    }
  });

  // 6쪽: 2의 단과 5의 단 화살표 연산
  T.push({
    id: 'e205a05',
    name: '2의 단과 5의 단 곱셈구구 - 화살표 계산',
    pages: [6],
    level: 1,
    gen(R) {
      const dan = R.pick([2, 5]);
      const m = R.int(2, 9);
      const ans = dan * m;
      return {
        question: '빈칸에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawArcJumpBoxese102b',
          input: {
            left: String(dan),
            right: '□',
            op: '×' + m
          }
        },
        answer: ans,
        solution: '$' + dan + '\\times' + m + '=' + ans + '$이다.'
      };
    }
  });

  // 7쪽 (1)~(4): 3의 단 구슬 묶음 그림 보고 곱셈하기
  T.push({
    id: 'e205a06',
    name: '3의 단 곱셈구구 - 묶음 그림과 곱셈식',
    pages: [7],
    level: 1,
    gen(R) {
      const dan = 3;
      const m = R.int(2, 9);
      const ans = dan * m;
      const askBoth = R.int(0, 1) === 1;
      const items = [
        { kind: '구슬', color: '파랑' },
        { kind: '구슬', color: '분홍' },
        { kind: '구슬', color: '주황' },
        { kind: '구슬', color: '초록' },
        { kind: '쿠키', color: '노랑' },
        { kind: '감', color: '주황' },
        { kind: '별', color: '노랑' }
      ];
      const it = R.pick(items);
      if (!askBoth) {
        return {
          question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawMulGroupsE46H',
            input: {
              mode: 'groups',
              kind: it.kind,
              color: it.color,
              container: 'none',
              groups: m,
              perGroup: dan,
              cols: m,
              eqs: ['3 × ' + m + ' = □']
            }
          },
          answer: ans,
          solution: '$3$개씩 $' + m + '$묶음이므로 $3\\times' + m + '=' + ans + '$이다.'
        };
      }
      const correct = m + ', ' + ans;
      const wrongs = [
        (m + 1) + ', ' + (3 * (m + 1)),
        (m - 1) + ', ' + (3 * (m - 1)),
        m + ', ' + (ans + 3),
        m + ', ' + (3 + m),
        '3, ' + ans,
        (m + 1) + ', ' + ans
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulGroupsE46H',
          input: {
            mode: 'groups',
            kind: it.kind,
            color: it.color,
            container: 'none',
            groups: m,
            perGroup: dan,
            cols: m,
            eqs: ['3 × ㉠ = ㉡']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$3$개씩 $' + m + '$묶음이므로 $3\\times' + m + '=' + ans + '$이다. 따라서 ㉠은 $' + m + '$, ㉡은 $' + ans + '$이다.'
      };
    }
  });

  // 7쪽 (5)~(8): 4의 단 연결 큐브 그림 보고 곱셈하기
  T.push({
    id: 'e205a07',
    name: '4의 단 곱셈구구 - 연결 모형과 곱셈식',
    pages: [7],
    level: 1,
    gen(R) {
      const dan = 4;
      const m = R.int(2, 9);
      const ans = dan * m;
      const askBoth = R.int(0, 1) === 1;
      const color = R.pick(['파랑', '초록', '노랑', '분홍', '주황']);
      if (!askBoth) {
        return {
          question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawMulGroupsE48H',
            input: {
              mode: 'cubes',
              color: color,
              rows: m,
              cols: dan,
              footer: '4 × ' + m + ' = □'
            }
          },
          answer: ans,
          solution: '모형이 $4$개씩 $' + m + '$줄이므로 $4\\times' + m + '=' + ans + '$이다.'
        };
      }
      const correct = m + ', ' + ans;
      const wrongs = [
        (m + 1) + ', ' + (4 * (m + 1)),
        (m - 1) + ', ' + (4 * (m - 1)),
        m + ', ' + (ans + 4),
        m + ', ' + (4 + m),
        '4, ' + ans,
        (m + 1) + ', ' + ans
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulGroupsE48H',
          input: {
            mode: 'cubes',
            color: color,
            rows: m,
            cols: dan,
            footer: '4 × ㉠ = ㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '모형이 $4$개씩 $' + m + '$줄이므로 $4\\times' + m + '=' + ans + '$이다. 따라서 ㉠은 $' + m + '$, ㉡은 $' + ans + '$이다.'
      };
    }
  });

  // 8, 10, 11쪽: 3의 단과 4의 단 곱셈하기
  T.push({
    id: 'e205a08',
    name: '3의 단과 4의 단 곱셈구구 계산하기',
    pages: [8, 10, 11],
    level: 1,
    gen(R) {
      const dan = R.pick([3, 4]);
      const m = R.int(1, 9);
      const ans = dan * m;
      return {
        question: '곱셈을 하세요.\n$' + dan + '\\times' + m + '=$ □',
        answer: ans,
        solution: '$' + dan + '\\times' + m + '=' + ans + '$이다.'
      };
    }
  });

  // 9쪽 (1)~(6): 3의 단과 4의 단 물건 묶음 그림 보고 곱셈하기
  T.push({
    id: 'e205a09',
    name: '3의 단과 4의 단 곱셈구구 - 물건 묶음 그림',
    pages: [9],
    level: 1,
    gen(R) {
      const dan = R.pick([3, 4]);
      const m = R.int(2, 8);
      const ans = dan * m;
      const items = [
        { kind: '감', color: '주황', wrap: 'plate' },
        { kind: '딸기', color: '빨강', wrap: 'plate' },
        { kind: '사과', color: '빨강', wrap: 'bag' },
        { kind: '꽃', color: '파랑', wrap: 'box' },
        { kind: '구슬', color: '초록', wrap: 'box' },
        { kind: '빵', color: '주황', wrap: 'box' },
        { kind: '쿠키', color: '분홍', wrap: 'bag' }
      ];
      const it = R.pick(items);
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulGroupsE48H',
          input: {
            mode: 'boxes',
            kind: it.kind,
            color: it.color,
            groups: m,
            perGroup: dan,
            wrap: it.wrap,
            eq: dan + ' × ' + m + ' = □'
          }
        },
        answer: ans,
        solution: '한 묶음에 $' + dan + '$개씩 $' + m + '$묶음이므로 $' + dan + '\\times' + m + '=' + ans + '$이다.'
      };
    }
  });

  // 9쪽 (7)~(10): 3의 단과 4의 단 수직선 그림 보고 곱셈하기
  T.push({
    id: 'e205a10',
    name: '3의 단과 4의 단 곱셈구구 - 수직선',
    pages: [9],
    level: 1,
    gen(R) {
      const dan = R.pick([3, 4]);
      const m = R.int(2, 6);
      const end = dan === 3 ? 20 : 25;
      const ans = dan * m;
      return {
        question: '수직선을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDiagramE48H',
          input: {
            mode: 'numberLine',
            start: 0,
            end: end,
            step: 1,
            majorStep: 5,
            jumps: { count: m, size: dan },
            eq: dan + ' × ' + m + ' = □'
          }
        },
        answer: ans,
        solution: '수직선에서 $' + dan + '$씩 $' + m + '$번 뛰었으므로 $' + dan + '\\times' + m + '=' + ans + '$이다.'
      };
    }
  });

  // 12쪽: 3의 단과 4의 단 화살표 연산
  T.push({
    id: 'e205a11',
    name: '3의 단과 4의 단 곱셈구구 - 화살표 계산',
    pages: [12],
    level: 1,
    gen(R) {
      const dan = R.pick([3, 4]);
      const m = R.int(2, 9);
      const ans = dan * m;
      return {
        question: '빈칸에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawArcJumpBoxese102b',
          input: {
            left: String(dan),
            right: '□',
            op: '×' + m
          }
        },
        answer: ans,
        solution: '$' + dan + '\\times' + m + '=' + ans + '$이다.'
      };
    }
  });

  // 13쪽: 2, 3, 4, 5의 단 곱셈구구에서 곱이 커지는 규칙
  T.push({
    id: 'e205a12',
    name: '2, 3, 4, 5의 단 곱셈구구 - 곱이 커지는 규칙',
    pages: [13],
    level: 2,
    gen(R) {
      const dan = R.pick([2, 3, 4, 5]);
      const start = R.int(1, 6);
      const pattern = R.pick([1, 2, 3]);
      let mids, rights, diffs, correct, wrongs, sol;

      if (pattern === 1) {
        // 13쪽 (1)형: 곱하는 수 4개가 모두 주어지고 첫 곱만 주어진 경우
        mids = [String(start), String(start + 1), String(start + 2), String(start + 3)];
        const r1 = dan * (start + 1);
        const r2 = dan * (start + 2);
        const r3 = dan * (start + 3);
        rights = [String(dan * start), '㉠', '㉡', '㉢'];
        diffs = ['㉣', '㉣', '㉣'];
        correct = r1 + ', ' + r2 + ', ' + r3 + ', ' + dan;
        wrongs = [
          (r1 + 1) + ', ' + (r2 + 1) + ', ' + (r3 + 1) + ', ' + dan,
          r1 + ', ' + r2 + ', ' + r3 + ', ' + (dan + 1),
          (dan * start + 1) + ', ' + (dan * start + 2) + ', ' + (dan * start + 3) + ', 1',
          (r1 + dan) + ', ' + (r2 + dan) + ', ' + (r3 + dan) + ', ' + dan,
          r1 + ', ' + (r2 + 1) + ', ' + (r3 + 2) + ', ' + dan
        ];
        sol = '$' + dan + '$의 단 곱셈구구는 곱이 $' + dan + '$씩 커지므로 ㉠은 $' + r1 + '$, ㉡은 $' + r2 + '$, ㉢은 $' + r3 + '$, ㉣은 $' + dan + '$이다.';
      } else if (pattern === 2) {
        // 13쪽 (2),(4)형: 마지막 곱하는 수가 빈칸이고 첫 곱과 마지막 곱이 주어진 경우
        const m3 = start + 3;
        const r1 = dan * (start + 1);
        const r2 = dan * (start + 2);
        mids = [String(start), String(start + 1), String(start + 2), '㉠'];
        rights = [String(dan * start), '㉡', '㉢', String(dan * m3)];
        diffs = ['㉣', '㉣', '㉣'];
        correct = m3 + ', ' + r1 + ', ' + r2 + ', ' + dan;
        wrongs = [
          (m3 + 1) + ', ' + r1 + ', ' + r2 + ', ' + dan,
          m3 + ', ' + (r1 + 1) + ', ' + (r2 + 1) + ', ' + dan,
          m3 + ', ' + r1 + ', ' + r2 + ', ' + (dan + 1),
          (m3 - 1) + ', ' + r1 + ', ' + r2 + ', ' + dan,
          m3 + ', ' + (r1 + dan) + ', ' + (r2 + dan) + ', ' + dan
        ];
        sol = '곱하는 수가 $1$씩 커지므로 ㉠은 $' + m3 + '$이고, 곱은 $' + dan + '$씩 커지므로 ㉡은 $' + r1 + '$, ㉢은 $' + r2 + '$, ㉣은 $' + dan + '$이다.';
      } else {
        // 13쪽 (3)형: 세 번째 곱하는 수가 빈칸이고 세 번째 곱이 주어진 경우
        const m2 = start + 2;
        const r0 = dan * start;
        const r1 = dan * (start + 1);
        const r3 = dan * (start + 3);
        mids = [String(start), String(start + 1), '㉠', String(start + 3)];
        rights = ['㉡', '㉢', String(dan * m2), String(r3)];
        diffs = ['㉣', '㉣', '㉣'];
        correct = m2 + ', ' + r0 + ', ' + r1 + ', ' + dan;
        wrongs = [
          (m2 + 1) + ', ' + r0 + ', ' + r1 + ', ' + dan,
          m2 + ', ' + (r0 + 1) + ', ' + (r1 + 1) + ', ' + dan,
          m2 + ', ' + r0 + ', ' + r1 + ', ' + (dan + 1),
          (m2 - 1) + ', ' + r0 + ', ' + r1 + ', ' + dan,
          m2 + ', ' + (r0 + dan) + ', ' + (r1 + dan) + ', ' + dan
        ];
        sol = '곱하는 수가 $1$씩 커지므로 ㉠은 $' + m2 + '$이고, 곱은 $' + dan + '$씩 커지므로 ㉡은 $' + r0 + '$, ㉢은 $' + r1 + '$, ㉣은 $' + dan + '$이다.';
      }

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulStepBranche205a',
          input: {
            dan: dan,
            mids: mids,
            rights: rights,
            diffs: diffs
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 14쪽: 2, 3, 4, 5의 단 곱셈하기
  T.push({
    id: 'e205a13',
    name: '2, 3, 4, 5의 단 곱셈구구 종합 계산하기',
    pages: [14],
    level: 1,
    gen(R) {
      const dan = R.pick([2, 3, 4, 5]);
      const m = R.int(1, 9);
      const ans = dan * m;
      return {
        question: '곱셈을 하세요.\n$' + dan + '\\times' + m + '=$ □',
        answer: ans,
        solution: '$' + dan + '\\times' + m + '=' + ans + '$이다.'
      };
    }
  });

  return {
    unit: 'e205a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e205a',e)}}
