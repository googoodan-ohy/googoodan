// ---- e603a
if(!CALLS['e603a']){CALLS['e603a']=1;try{
function escE603a(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function drawBlankBoxE603a(x, y, w, h, label) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>' +
    (label ? '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 5) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#E2553A">' + escE603a(label) + '</text>' : '');
}

/**
 * drawTapeCompareE603a(input) : 두 수의 크기를 띠 막대 두 줄((가), (나))로 비교하는 그림을 그린다.
 * 필드: { topLabel?: string, bottomLabel?: string, topCount: number, bottomCount: number }
 * 예시: { topLabel: '(가)', bottomLabel: '(나)', topCount: 4, bottomCount: 7 }
 */
function drawTapeCompareE603a(input) {
  var topLabel = input.topLabel || '(가)';
  var bottomLabel = input.bottomLabel || '(나)';
  var a = Math.max(1, Number(input.topCount) || 4);
  var b = Math.max(1, Number(input.bottomCount) || 7);
  var maxN = Math.max(a, b);
  var cellW = Math.min(26, Math.floor(240 / maxN));
  var cellH = 26;
  var x0 = 56;
  var W = Math.min(340, x0 + maxN * cellW + 24);
  var H = 96;
  var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<text x="28" y="34" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + escE603a(topLabel) + '</text>';
  for (var i = 0; i < a; i++) {
    out += '<rect x="' + (x0 + i * cellW) + '" y="16" width="' + cellW + '" height="' + cellH + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';
  }
  out += '<text x="28" y="74" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + escE603a(bottomLabel) + '</text>';
  for (var j = 0; j < b; j++) {
    out += '<rect x="' + (x0 + j * cellW) + '" y="56" width="' + cellW + '" height="' + cellH + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
  }
  out += '</svg>';
  return out;
}

function renderTokensLineE603a(tokens, x, y) {
  var cx = x;
  var svg = '';
  for (var i = 0; i < tokens.length; i++) {
    var tk = String(tokens[i]);
    if (tk.charAt(0) === '[' && tk.charAt(tk.length - 1) === ']') {
      var lbl = tk.slice(1, -1);
      svg += drawBlankBoxE603a(cx, y - 19, 30, 26, lbl);
      cx += 34;
    } else {
      svg += '<text x="' + cx + '" y="' + y + '" font-size="16" fill="#1B3A5B">' + escE603a(tk) + '</text>';
      cx += tk.length * 10 + 4;
    }
  }
  return svg;
}

/**
 * drawRatioReadTreeE603a(input) : 비(a : b)를 읽는 4가지 방법 가지 그림을 그린다.
 * 필드: { ratioText: string, lines: string[][] } (각 줄은 문자열 배열이며 '[㉠]' 형태는 빈칸 상자로 그림)
 * 예시: { ratioText: '3 : 5', lines: [['3 대 ', '[㉠]'], ['[㉡]', '에 대한 3의 비'], ['3의 ', '[㉢]', '에 대한 비'], ['[㉣]', '과 5의 비']] }
 */
function drawRatioReadTreeE603a(input) {
  var ratioText = input.ratioText || '3 : 5';
  var lines = input.lines || [];
  var W = 330;
  var H = 176;
  var ys = [30, 68, 106, 144];
  var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="12" y="68" width="76" height="38" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
  out += '<text x="50" y="93" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">' + escE603a(ratioText) + '</text>';
  out += '<path d="M 96 87 L 114 87 M 108 81 L 115 87 L 108 93" fill="none" stroke="#ED764B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
  out += '<path d="M 138 30 L 124 30 L 124 144 L 138 144 M 124 68 L 138 68 M 124 106 L 138 106" fill="none" stroke="#176E5C" stroke-width="1.5"/>';
  for (var i = 0; i < lines.length && i < 4; i++) {
    out += renderTokensLineE603a(lines[i], 146, ys[i] + 5);
  }
  out += '</svg>';
  return out;
}

/**
 * drawFractionShapeE603a(input) : 등분된 도형(정사각형 대각선, 삼각형, 평행사변형, 직각삼각형, 정오각형)에 색칠한 그림을 그린다.
 * 필드: { shape: 'diagSquare'|'triCenter'|'paraStrip'|'rightTri9'|'pentagon', shaded: number }
 * 예시: { shape: 'pentagon', shaded: 4 }
 */
function drawFractionShapeE603a(input) {
  var shape = input.shape || 'diagSquare';
  var shaded = Number(input.shaded) || 1;
  var W = 180, H = 150;
  var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  var polys = [];
  if (shape === 'diagSquare') {
    polys = [
      '35,20 145,20 90,75',
      '145,20 145,130 90,75',
      '145,130 35,130 90,75',
      '35,130 35,20 90,75'
    ];
  } else if (shape === 'triCenter') {
    polys = [
      '90,20 30,130 90,93',
      '90,20 90,93 150,130',
      '30,130 150,130 90,93'
    ];
  } else if (shape === 'paraStrip') {
    var x0 = 25, dx = 26, s = 18;
    for (var i = 0; i < 4; i++) {
      var a = x0 + i * dx, b = a + dx;
      polys.push((a + s) + ',25 ' + (b + s) + ',25 ' + b + ',125 ' + a + ',125');
    }
  } else if (shape === 'rightTri9') {
    var ox = 35, oy = 15, u = 36;
    for (var r = 0; r < 3; r++) {
      var y1 = oy + r * u, y2 = y1 + u;
      for (var c = 0; c <= r; c++) {
        var x1 = ox + c * u, x2 = x1 + u;
        polys.push(x1 + ',' + y1 + ' ' + x1 + ',' + y2 + ' ' + x2 + ',' + y2);
        if (c < r) {
          polys.push(x1 + ',' + y1 + ' ' + x2 + ',' + y1 + ' ' + x2 + ',' + y2);
        }
      }
    }
  } else if (shape === 'pentagon') {
    var cx = 90, cy = 78, R = 58;
    var pts = [];
    for (var k = 0; k < 5; k++) {
      var ang = (-90 + k * 72) * Math.PI / 180;
      pts.push([Math.round(cx + R * Math.cos(ang)), Math.round(cy + R * Math.sin(ang))]);
    }
    for (var m = 0; m < 5; m++) {
      var p1 = pts[m], p2 = pts[(m + 1) % 5];
      polys.push(cx + ',' + cy + ' ' + p1[0] + ',' + p1[1] + ' ' + p2[0] + ',' + p2[1]);
    }
  }
  for (var p = 0; p < polys.length; p++) {
    var fill = p < shaded ? '#AEDDCF' : '#FFFFFF';
    out += '<polygon points="' + polys[p] + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.5"/>';
  }
  out += '</svg>';
  return out;
}

const NEW_TOOLS = {
  drawTapeCompareE603a: drawTapeCompareE603a,
  drawRatioReadTreeE603a: drawRatioReadTreeE603a,
  drawFractionShapeE603a: drawFractionShapeE603a
};

REGISTER((function (H) {
  const T = [];

  const ITEMS_POOL = [
    ['사과', '귤', '개'],
    ['딸기', '바나나', '개'],
    ['당근', '가지', '개'],
    ['토마토', '귤', '개'],
    ['연필', '지우개', '개'],
    ['축구공', '바나나', '개'],
    ['사과', '딸기', '개'],
    ['당근', '토마토', '개']
  ];

  // e603a01: p.1~2 두 수의 비교 - ① (방법 1 뺄셈, 방법 2 나눗셈)
  T.push({
    id: 'e603a01',
    name: '두 양의 크기를 뺄셈과 나눗셈으로 비교하기',
    pages: [1, 2],
    level: 1,
    gen(R) {
      const mode = R.int(0, 1);
      const b = R.int(2, 5);
      const mult = R.int(2, 4);
      const a = b * mult;
      const diff = a - b;

      let question, figure, unit;
      if (mode === 0) {
        const pair = R.pick(ITEMS_POOL);
        const k1 = pair[0], k2 = pair[1];
        unit = pair[2];
        figure = {
          tool: 'drawRatioItemsE206H',
          input: {
            mode: 'oneBox',
            left: { kind: k1, count: a },
            right: { kind: k2, count: b }
          }
        };
        question = '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n' +
          '• 뺄셈으로 비교하기: $' + a + '-' + b + '=$ ㉠, ' + k1 + H.josa(k1, '은는') + ' ' + k2 + '보다 ㉠' + unit + ' 더 많습니다.\n' +
          '• 나눗셈으로 비교하기: $' + a + '\\div' + b + '=$ ㉡, ' + k1 + ' 수는 ' + k2 + ' 수의 ㉡배입니다.';
      } else {
        const textPairs = [
          ['남학생', '여학생', '명'],
          ['탁구공', '야구공', '개'],
          ['도넛', '케이크', '개'],
          ['빨간색 종이', '초록색 종이', '장'],
          ['농구공', '배구공', '개']
        ];
        const tp = R.pick(textPairs);
        const k1 = tp[0], k2 = tp[1];
        unit = tp[2];
        figure = {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'box',
            boxed: true,
            align: 'left',
            lines: [
              '[방법 1] ' + a + ' − ' + b + ' = [㉠]',
              '  ⇨ ' + k1 + H.josa(k1, '은는') + ' ' + k2 + '보다 [㉠]' + unit + ' 더 많습니다.',
              '[방법 2] ' + a + ' ÷ ' + b + ' = [㉡]',
              '  ⇨ ' + k1 + ' 수는 ' + k2 + ' 수의 [㉡]배입니다.'
            ]
          }
        };
        question = k1 + ' $' + a + '$' + unit + H.josa(unit, '과와') + ' ' + k2 + ' $' + b + '$' + unit + H.josa(unit, '이가') +
          ' 있을 때 두 수를 비교하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      }

      const correct = '㉠ $' + diff + '$, ㉡ $' + mult + '$';
      const wrongs = [
        '㉠ $' + mult + '$, ㉡ $' + diff + '$',
        '㉠ $' + (diff + 1) + '$, ㉡ $' + mult + '$',
        '㉠ $' + diff + '$, ㉡ $' + (mult + 1) + '$',
        '㉠ $' + (a + b) + '$, ㉡ $' + mult + '$',
        '㉠ $' + diff + '$, ㉡ $' + b + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '-' + b + '=' + diff + '$이므로 $' + diff + '$' + unit + ' 더 많고, $' + a + '\\div' + b + '=' + mult + '$이므로 $' + mult + '$배이다.'
      };
    }
  });

  // e603a02: p.2 (1)~(3) 그림을 보고 뺄셈과 나눗셈으로 비교한 문장 완성하기
  T.push({
    id: 'e603a02',
    name: '그림을 보고 두 양을 뺄셈과 나눗셈으로 비교하기',
    pages: [2],
    level: 1,
    gen(R) {
      const pair = R.pick(ITEMS_POOL);
      const k1 = pair[0], k2 = pair[1], unit = pair[2];
      const b = R.int(2, 4);
      const mult = R.int(2, 4);
      const a = b * mult;
      const diff = a - b;

      const figure = {
        tool: 'drawRatioItemsE206H',
        input: {
          mode: 'oneBox',
          left: { kind: k1, count: a },
          right: { kind: k2, count: b }
        }
      };
      const question = '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n' +
        '• ' + k1 + H.josa(k1, '이가') + ' ' + k2 + '보다 ㉠' + unit + ' 더 많습니다.\n' +
        '• ' + k1 + ' 수는 ' + k2 + ' 수의 ㉡배입니다.';

      const correct = '㉠ $' + diff + '$, ㉡ $' + mult + '$';
      const wrongs = [
        '㉠ $' + mult + '$, ㉡ $' + diff + '$',
        '㉠ $' + a + '$, ㉡ $' + b + '$',
        '㉠ $' + (diff + 2) + '$, ㉡ $' + mult + '$',
        '㉠ $' + diff + '$, ㉡ $' + (mult + 1) + '$',
        '㉠ $' + (a + b) + '$, ㉡ $' + mult + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: k1 + H.josa(k1, '은는') + ' $' + a + '$' + unit + ', ' + k2 + H.josa(k2, '은는') + ' $' + b + '$' + unit +
          '이므로 $' + a + '-' + b + '=' + diff + '$(' + unit + ') 더 많고, $' + a + '\\div' + b + '=' + mult + '$(배)이다.'
      };
    }
  });

  // e603a03: p.3~4 변하는 두 양의 관계 표에서 뺄셈으로 비교하기
  T.push({
    id: 'e603a03',
    name: '변하는 두 양의 관계 표를 보고 뺄셈으로 비교하기',
    pages: [3, 4],
    level: 2,
    gen(R) {
      const contexts = [
        ['모둠 수', '남학생 수(명)', '여학생 수(명)', '남학생', '여학생', '명', 1],
        ['모둠 수', '모둠원 수(명)', '사탕 수(개)', '사탕', '모둠원', '개', 2],
        ['모둠 수', '모둠원 수(명)', '농구공 수(개)', '모둠원', '농구공', '명', 1],
        ['묶음 수', '사과 수(개)', '배 수(개)', '사과', '배', '개', 1],
        ['상자 수', '연필 수(자루)', '지우개 수(개)', '연필', '지우개', '자루', 1]
      ];
      const ctx = R.pick(contexts);
      const small = R.int(2, 4);
      const mult = R.int(2, 4);
      const big = small * mult;
      const r1 = ctx[6] === 1 ? big : small;
      const r2 = ctx[6] === 1 ? small : big;
      const d = big - small;
      const color = R.pick(['초록', '파랑', '노랑', '주황']);

      const rows = [
        [ctx[0], 1, 2, 3, 4, 5],
        [ctx[1], r1, r1 * 2, r1 * 3, r1 * 4, r1 * 5],
        [ctx[2], r2, r2 * 2, r2 * 3, r2 * 4, r2 * 5]
      ];
      const figure = {
        tool: 'drawTableE163H',
        input: {
          layout: 'rowHeader',
          rows: rows,
          headerColor: color
        }
      };
      const u = ctx[5];
      const question = '표를 보고 ' + ctx[0] + '에 따른 ' + ctx[3] + ' 수와 ' + ctx[4] + ' 수를 비교하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n' +
        '• ' + ctx[0] + '에 따라 ' + ctx[3] + H.josa(ctx[3], '은는') + ' ' + ctx[4] + '보다 각각 $' + d + '$' + u + ', $' + (d * 2) + '$' + u + ', ㉠' + u + ', ㉡' + u + ', ㉢' + u + ' 더 많습니다.';

      const correct = '㉠ $' + (d * 3) + '$, ㉡ $' + (d * 4) + '$, ㉢ $' + (d * 5) + '$';
      const wrongs = [
        '㉠ $' + (d * 2 + 1) + '$, ㉡ $' + (d * 3 + 1) + '$, ㉢ $' + (d * 4 + 1) + '$',
        '㉠ $' + (big * 3) + '$, ㉡ $' + (big * 4) + '$, ㉢ $' + (big * 5) + '$',
        '㉠ $' + (small * 3) + '$, ㉡ $' + (small * 4) + '$, ㉢ $' + (small * 5) + '$',
        '㉠ $' + (d * 3) + '$, ㉡ $' + (d * 4) + '$, ㉢ $' + (d * 6) + '$',
        '㉠ $' + (d * 4) + '$, ㉡ $' + (d * 5) + '$, ㉢ $' + (d * 6) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: ctx[0] + '가 $1$씩 늘어날 때마다 두 수의 차는 $' + d + '$씩 늘어나므로 각각 $' + (d * 3) + '$, $' + (d * 4) + '$, $' + (d * 5) + '$이다.'
      };
    }
  });

  // e603a04: p.3~4 변하는 두 양의 관계 표에서 나눗셈(몇 배)으로 비교하기
  T.push({
    id: 'e603a04',
    name: '변하는 두 양의 관계 표를 보고 나눗셈으로 비교하기',
    pages: [3, 4],
    level: 1,
    gen(R) {
      const contexts = [
        ['모둠 수', '남학생 수(명)', '여학생 수(명)', '남학생', '여학생', 1],
        ['모둠 수', '모둠원 수(명)', '사탕 수(개)', '사탕', '모둠원', 2],
        ['모둠 수', '모둠원 수(명)', '농구공 수(개)', '모둠원', '농구공', 1],
        ['묶음 수', '사과 수(개)', '배 수(개)', '사과', '배', 1],
        ['봉지 수', '귤 수(개)', '참외 수(개)', '귤', '참외', 1]
      ];
      const ctx = R.pick(contexts);
      const small = R.int(2, 5);
      const mult = R.int(2, 5);
      const big = small * mult;
      const r1 = ctx[5] === 1 ? big : small;
      const r2 = ctx[5] === 1 ? small : big;
      const color = R.pick(['초록', '파랑', '노랑', '주황', '분홍']);

      const figure = {
        tool: 'drawTableE163H',
        input: {
          layout: 'rowHeader',
          rows: [
            [ctx[0], 1, 2, 3, 4, 5],
            [ctx[1], r1, r1 * 2, r1 * 3, r1 * 4, r1 * 5],
            [ctx[2], r2, r2 * 2, r2 * 3, r2 * 4, r2 * 5]
          ],
          headerColor: color
        }
      };
      const question = '표를 보고 □ 안에 알맞은 수를 쓰세요.\n' +
        '• ' + ctx[3] + ' 수는 항상 ' + ctx[4] + ' 수의 □배입니다.';

      return {
        question,
        figure,
        answer: mult,
        solution: '$' + big + '\\div' + small + '=' + mult + '$이므로 ' + ctx[3] + ' 수는 항상 ' + ctx[4] + ' 수의 $' + mult + '$배이다.'
      };
    }
  });

  // e603a05: p.5 그림을 보고 비를 쓰고 읽기 ([쓰기] a : b, [읽기] a 대 b)
  T.push({
    id: 'e603a05',
    name: '그림을 보고 비로 쓰고 읽기',
    pages: [5],
    level: 1,
    gen(R) {
      const pair = R.pick(ITEMS_POOL);
      const k1 = pair[0], k2 = pair[1];
      const a = R.int(2, 8);
      let b = R.int(2, 8);
      if (b === a) b = a < 8 ? a + 1 : a - 1;
      const mode = R.pick(['oneBox', 'twoRows']);
      const figInput = mode === 'oneBox'
        ? { mode: 'oneBox', divider: true, left: { kind: k1, count: a }, right: { kind: k2, count: b } }
        : { mode: 'twoRows', top: { kind: k1, count: a }, bottom: { kind: k2, count: b } };

      const figure = {
        tool: 'drawRatioItemsE206H',
        input: figInput
      };
      const question = '그림을 보고 ' + k1 + ' 수와 ' + k2 + ' 수의 비를 쓰고 읽으려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n' +
        '• [쓰기] ㉠ : ㉡    [읽기] ㉠ 대 ㉡';

      const correct = '㉠ $' + a + '$, ㉡ $' + b + '$';
      const wrongs = [
        '㉠ $' + b + '$, ㉡ $' + a + '$',
        '㉠ $' + a + '$, ㉡ $' + (a + b) + '$',
        '㉠ $' + (a + b) + '$, ㉡ $' + b + '$',
        '㉠ $' + (a + 1) + '$, ㉡ $' + b + '$',
        '㉠ $' + a + '$, ㉡ $' + (b + 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: k1 + ' 수는 $' + a + '$, ' + k2 + ' 수는 $' + b + '$이므로 비로 쓰면 $' + a + ' : ' + b + '$이고, $' + a + '$ 대 $' + b + '$' + H.josa(String(b), '으로') + ' 읽는다.'
      };
    }
  });

  // e603a06: p.6 (1)~(4) 그림을 보고 두 순서의 비 나타내기 (A와 B의 비, B와 A의 비)
  T.push({
    id: 'e603a06',
    name: '물건 그림을 보고 두 양의 비를 차례로 나타내기',
    pages: [6],
    level: 1,
    gen(R) {
      const pair = R.pick(ITEMS_POOL);
      const k1 = pair[0], k2 = pair[1];
      const a = R.int(2, 9);
      let b = R.int(2, 9);
      if (b === a) b = a < 9 ? a + 1 : a - 1;

      const figure = {
        tool: 'drawRatioItemsE206H',
        input: {
          mode: 'oneBox',
          divider: true,
          left: { kind: k1, count: a },
          right: { kind: k2, count: b }
        }
      };
      const question = '그림을 보고 ㉠, ㉡에 알맞은 비를 차례로 짝 지은 것을 고르세요.\n' +
        '• ' + k1 + ' 수와 ' + k2 + ' 수의 비 ⇨ ㉠\n' +
        '• ' + k2 + ' 수와 ' + k1 + ' 수의 비 ⇨ ㉡';

      const correct = '㉠ $' + a + ' : ' + b + '$, ㉡ $' + b + ' : ' + a + '$';
      const wrongs = [
        '㉠ $' + b + ' : ' + a + '$, ㉡ $' + a + ' : ' + b + '$',
        '㉠ $' + a + ' : ' + (a + b) + '$, ㉡ $' + b + ' : ' + (a + b) + '$',
        '㉠ $' + a + ' : ' + b + '$, ㉡ $' + a + ' : ' + (a + b) + '$',
        '㉠ $' + (a + 1) + ' : ' + b + '$, ㉡ $' + b + ' : ' + (a + 1) + '$',
        '㉠ $' + a + ' : ' + (b + 1) + '$, ㉡ $' + (b + 1) + ' : ' + a + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: k1 + ' 수와 ' + k2 + ' 수의 비는 $' + a + ' : ' + b + '$이고, ' + k2 + ' 수와 ' + k1 + ' 수의 비는 $' + b + ' : ' + a + '$이다.'
      };
    }
  });

  // e603a07: p.6 (5)~(6) 띠 막대 그림을 보고 (가)와 (나)의 비, (나)와 (가)의 비 구하기
  T.push({
    id: 'e603a07',
    name: '띠 막대 그림을 보고 (가)와 (나)의 비 나타내기',
    pages: [6],
    level: 1,
    gen(R) {
      const a = R.int(3, 9);
      let b = R.int(3, 9);
      if (b === a) b = a < 9 ? a + 1 : a - 1;

      const figure = {
        tool: 'drawTapeCompareE603a',
        input: {
          topLabel: '(가)',
          bottomLabel: '(나)',
          topCount: a,
          bottomCount: b
        }
      };
      const question = '그림을 보고 ㉠, ㉡에 알맞은 비를 차례로 짝 지은 것을 고르세요.\n' +
        '• (가)와 (나)의 비 ⇨ ㉠\n' +
        '• (나)와 (가)의 비 ⇨ ㉡';

      const correct = '㉠ $' + a + ' : ' + b + '$, ㉡ $' + b + ' : ' + a + '$';
      const wrongs = [
        '㉠ $' + b + ' : ' + a + '$, ㉡ $' + a + ' : ' + b + '$',
        '㉠ $' + a + ' : ' + (a + b) + '$, ㉡ $' + b + ' : ' + (a + b) + '$',
        '㉠ $' + (a + 1) + ' : ' + b + '$, ㉡ $' + b + ' : ' + (a + 1) + '$',
        '㉠ $' + a + ' : ' + (b + 1) + '$, ㉡ $' + (b + 1) + ' : ' + a + '$',
        '㉠ $' + a + ' : ' + b + '$, ㉡ $' + a + ' : ' + b + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '(가)는 $' + a + '$칸, (나)는 $' + b + '$칸이므로 (가)와 (나)의 비는 $' + a + ' : ' + b + '$이고, (나)와 (가)의 비는 $' + b + ' : ' + a + '$이다.'
      };
    }
  });

  // e603a08: p.7 비를 여러 가지 방법으로 읽기 (가지 그림)
  T.push({
    id: 'e603a08',
    name: '비를 여러 가지 방법으로 읽기',
    pages: [7],
    level: 2,
    gen(R) {
      const a = R.int(2, 15);
      let b = R.int(2, 15);
      if (b === a) b = a < 15 ? a + 1 : a - 1;
      const pat = R.int(0, 1);

      let lines, ans1, ans2, ans3, ans4;
      if (pat === 0) {
        lines = [
          [String(a) + ' 대 ', '[㉠]'],
          ['[㉡]', '에 대한 ' + a + '의 비'],
          [String(a) + '의 ', '[㉢]', '에 대한 비'],
          ['[㉣]', H.josa(String(a), '과와') + ' ' + b + '의 비']
        ];
        ans1 = b; ans2 = b; ans3 = b; ans4 = a;
      } else {
        lines = [
          ['[㉠]', ' 대 ' + b],
          [String(b) + '에 대한 ', '[㉡]', '의 비'],
          ['[㉢]', '의 ' + b + '에 대한 비'],
          ['[㉣]', H.josa(String(a), '과와') + ' ' + b + '의 비']
        ];
        ans1 = a; ans2 = a; ans3 = a; ans4 = a;
      }

      const figure = {
        tool: 'drawRatioReadTreeE603a',
        input: {
          ratioText: a + ' : ' + b,
          lines: lines
        }
      };
      const question = '그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.';

      const correct = '㉠ $' + ans1 + '$, ㉡ $' + ans2 + '$, ㉢ $' + ans3 + '$, ㉣ $' + ans4 + '$';
      const wrongs = [
        '㉠ $' + b + '$, ㉡ $' + a + '$, ㉢ $' + b + '$, ㉣ $' + a + '$',
        '㉠ $' + a + '$, ㉡ $' + b + '$, ㉢ $' + a + '$, ㉣ $' + b + '$',
        '㉠ $' + ans1 + '$, ㉡ $' + ans2 + '$, ㉢ $' + ans4 + '$, ㉣ $' + b + '$',
        '㉠ $' + b + '$, ㉡ $' + b + '$, ㉢ $' + b + '$, ㉣ $' + b + '$',
        '㉠ $' + a + '$, ㉡ $' + a + '$, ㉢ $' + b + '$, ㉣ $' + b + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + ' : ' + b + '$는 $' + a + '$ 대 $' + b + '$, $' + b + '$에 대한 $' + a + '$의 비, $' + a + '$의 $' + b + '$에 대한 비, $' + a + '$' + H.josa(String(a), '과와') + ' $' + b + '$의 비로 읽는다.'
      };
    }
  });

  // e603a09: p.8, 10 읽은 표현을 기호 : 을 사용하여 비로 나타내기
  T.push({
    id: 'e603a09',
    name: '말로 나타낸 비를 기호 : 을 사용하여 나타내기',
    pages: [8, 10],
    level: 1,
    gen(R) {
      const a = R.int(1, 35);
      let b = R.int(2, 35);
      if (b === a) b = a < 35 ? a + 1 : a - 1;
      const form = R.int(0, 3);
      let phrase;
      if (form === 0) phrase = '$' + a + '$ 대 $' + b + '$';
      else if (form === 1) phrase = '$' + b + '$에 대한 $' + a + '$의 비';
      else if (form === 2) phrase = '$' + a + '$의 $' + b + '$에 대한 비';
      else phrase = '$' + a + '$' + H.josa(String(a), '과와') + ' $' + b + '$의 비';

      const rawText = form === 0 ? (a + ' 대 ' + b)
        : form === 1 ? (b + '에 대한 ' + a + '의 비')
        : form === 2 ? (a + '의 ' + b + '에 대한 비')
        : (a + H.josa(String(a), '과와') + ' ' + b + '의 비');

      const figure = {
        tool: 'drawDivBoxE160H',
        input: {
          mode: 'box',
          boxed: true,
          align: 'center',
          lines: [rawText + '  ⇨  [㉠] : [㉡]']
        }
      };
      const question = '다음 비를 기호 : 을 사용하여 나타낼 때 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';

      const correct = '㉠ $' + a + '$, ㉡ $' + b + '$';
      const wrongs = [
        '㉠ $' + b + '$, ㉡ $' + a + '$',
        '㉠ $' + a + '$, ㉡ $' + (a + b) + '$',
        '㉠ $' + (a + b) + '$, ㉡ $' + b + '$',
        '㉠ $' + (a + 1) + '$, ㉡ $' + b + '$',
        '㉠ $' + a + '$, ㉡ $' + (b + 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: phrase + '에서 비교하는 양은 $' + a + '$, 기준량은 $' + b + '$이므로 $' + a + ' : ' + b + '$이다.'
      };
    }
  });

  // e603a10: p.9 도형을 보고 전체에 대한 색칠한 부분의 비 나타내기
  T.push({
    id: 'e603a10',
    name: '도형을 보고 전체에 대한 색칠한 부분의 비 구하기',
    pages: [9],
    level: 2,
    gen(R) {
      const kind = R.int(0, 7);
      let figure, total, shaded;
      const color = R.pick(['파랑', '초록', '보라', '주황', '분홍']);

      if (kind === 0) {
        total = 4; shaded = R.int(1, 3);
        figure = { tool: 'drawFractionShapeE603a', input: { shape: 'diagSquare', shaded: shaded } };
      } else if (kind === 1) {
        const rows = R.pick([2, 3]);
        const cols = R.pick([3, 4, 5]);
        total = rows * cols;
        shaded = R.int(2, total - 1);
        figure = { tool: 'drawRatioGeoE206H', input: { mode: 'grid', rows: rows, cols: cols, shaded: shaded, color: color } };
      } else if (kind === 2) {
        total = R.pick([5, 6, 8]);
        shaded = R.int(1, total - 1);
        const idx = [];
        for (let i = 0; i < shaded; i++) idx.push(i);
        figure = { tool: 'drawRatioGeoE206H', input: { mode: 'pie', parts: total, shaded: idx, color: color } };
      } else if (kind === 3) {
        total = 4;
        shaded = R.int(1, 3);
        const idx = [];
        for (let i = 0; i < shaded; i++) idx.push(i);
        figure = { tool: 'drawRatioGeoE209H', input: { mode: 'midTri', shaded: idx, color: color } };
      } else if (kind === 4) {
        total = 3; shaded = R.int(1, 2);
        figure = { tool: 'drawFractionShapeE603a', input: { shape: 'triCenter', shaded: shaded } };
      } else if (kind === 5) {
        total = 4; shaded = R.int(1, 3);
        figure = { tool: 'drawFractionShapeE603a', input: { shape: 'paraStrip', shaded: shaded } };
      } else if (kind === 6) {
        total = 9; shaded = R.int(2, 8);
        figure = { tool: 'drawFractionShapeE603a', input: { shape: 'rightTri9', shaded: shaded } };
      } else {
        total = 5; shaded = R.int(1, 4);
        figure = { tool: 'drawFractionShapeE603a', input: { shape: 'pentagon', shaded: shaded } };
      }

      const unshaded = total - shaded;
      const question = '그림을 보고 전체에 대한 색칠한 부분의 비를 고르세요.';

      const correct = '$' + shaded + ' : ' + total + '$';
      const wrongs = [
        '$' + total + ' : ' + shaded + '$',
        '$' + shaded + ' : ' + unshaded + '$',
        '$' + unshaded + ' : ' + total + '$',
        '$' + total + ' : ' + unshaded + '$',
        '$' + (shaded + 1) + ' : ' + total + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '전체는 똑같이 $' + total + '$칸으로 나누어져 있고 색칠한 부분은 $' + shaded + '$칸이므로 전체에 대한 색칠한 부분의 비는 $' + shaded + ' : ' + total + '$이다.'
      };
    }
  });

  // e603a11: p.11 비를 보고 기준량, 비교하는 양, 분수 비율, 소수 비율 구하기
  T.push({
    id: 'e603a11',
    name: '비에서 기준량과 비교하는 양을 찾고 비율을 분수와 소수로 나타내기',
    pages: [11],
    level: 2,
    gen(R) {
      const den = R.pick([2, 4, 5, 8, 10, 20, 25]);
      let num = R.int(1, den - 1);
      while (H.gcd(num, den) !== 1) {
        num = R.int(1, den - 1);
      }
      const dec = Number((num / den).toFixed(3));
      const fracTex = '\\frac{' + num + '}{' + den + '}';

      const figure = {
        tool: 'drawPercentBoxE209H',
        input: {
          mode: 'box',
          title: num + ' : ' + den,
          align: 'left',
          lines: [
            '기준량은 [㉠]이고 비교하는 양은 [㉡]입니다.',
            '비율을 분수로 나타내면 [㉢]이고,',
            '소수로 나타내면 [㉣]입니다.'
          ]
        }
      };
      const question = '비를 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.';

      const correct = '㉠ $' + den + '$, ㉡ $' + num + '$, ㉢ $' + fracTex + '$, ㉣ $' + dec + '$';
      const wrongDec = Number(((den - num) / den).toFixed(3));
      const wrongs = [
        '㉠ $' + num + '$, ㉡ $' + den + '$, ㉢ $' + fracTex + '$, ㉣ $' + dec + '$',
        '㉠ $' + den + '$, ㉡ $' + num + '$, ㉢ $\\frac{' + den + '}{' + num + '}$, ㉣ $' + dec + '$',
        '㉠ $' + den + '$, ㉡ $' + num + '$, ㉢ $' + fracTex + '$, ㉣ $' + wrongDec + '$',
        '㉠ $' + num + '$, ㉡ $' + den + '$, ㉢ $\\frac{' + den + '}{' + num + '}$, ㉣ $' + wrongDec + '$',
        '㉠ $' + den + '$, ㉡ $' + num + '$, ㉢ $' + fracTex + '$, ㉣ $' + Number((dec + 0.1).toFixed(3)) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '비 $' + num + ' : ' + den + '$에서 기준량은 오른쪽에 있는 $' + den + '$, 비교하는 양은 왼쪽에 있는 $' + num + '$이고, 비율은 $' + fracTex + '=(' + dec + ')$이다.'
      };
    }
  });

  // e603a12: p.12, 13 표에서 비교하는 양, 기준량, 비율 구하기
  T.push({
    id: 'e603a12',
    name: '비에서 비교하는 양과 기준량을 찾아 비율 구하기',
    pages: [12, 13],
    level: 2,
    gen(R) {
      const den = R.pick([2, 4, 5, 7, 8, 10, 13, 14, 15, 17, 20, 25, 27, 35, 40, 50]);
      let num = R.int(1, 36);
      if (num === den) num = den + 1;
      const form = R.int(0, 4);
      let ratioStr;
      if (form === 0) ratioStr = num + ' : ' + den;
      else if (form === 1) ratioStr = num + ' 대 ' + den;
      else if (form === 2) ratioStr = num + H.josa(String(num), '과와') + ' ' + den + '의 비';
      else if (form === 3) ratioStr = num + '의 ' + den + '에 대한 비';
      else ratioStr = den + '에 대한 ' + num + '의 비';

      const figure = {
        tool: 'drawRoundTableE179H',
        input: {
          headers: ['비', '비교하는 양', '기준량', '비율'],
          rows: [[ratioStr, '㉠', '㉡', '㉢']],
          headerColor: R.pick(['초록', '노랑', '파랑', '주황'])
        }
      };
      const fracTex = H.frac(num, den);
      const revFracTex = H.frac(den, num);
      const question = '표를 보고 비교하는 양, 기준량, 비율을 찾아 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.';

      const correct = '㉠ $' + num + '$, ㉡ $' + den + '$, ㉢ $' + fracTex + '$';
      const wrongs = [
        '㉠ $' + den + '$, ㉡ $' + num + '$, ㉢ $' + fracTex + '$',
        '㉠ $' + num + '$, ㉡ $' + den + '$, ㉢ $' + revFracTex + '$',
        '㉠ $' + den + '$, ㉡ $' + num + '$, ㉢ $' + revFracTex + '$',
        '㉠ $' + num + '$, ㉡ $' + (num + den) + '$, ㉢ $' + H.frac(num, num + den) + '$',
        '㉠ $' + num + '$, ㉡ $' + den + '$, ㉢ $' + H.frac(num + 1, den) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '비교하는 양은 $' + num + '$, 기준량은 $' + den + '$이므로 비율은 $\\frac{\\text{비교하는 양}}{\\text{기준량}}=' + fracTex + '$이다.'
      };
    }
  });

  // e603a13: p.14 두 비율의 크기를 비교하여 더 큰 것 고르기
  T.push({
    id: 'e603a13',
    name: '두 비율의 크기를 비교하여 더 큰 비율 찾기',
    pages: [14],
    level: 3,
    gen(R) {
      const dens = [3, 4, 5, 8, 10, 12, 15, 20, 25, 40, 50, 100];
      const d1 = R.pick(dens);
      let d2 = R.pick(dens);
      if (d2 === d1) d2 = d1 === 10 ? 20 : 10;
      const n1 = R.int(1, d1 + 4);
      let n2 = R.int(1, d2 + 4);
      while (n1 * d2 === n2 * d1) {
        n2 = R.int(1, d2 + 4);
      }

      function makePhrase(n, d, f) {
        if (f === 0) return n + ' : ' + d;
        if (f === 1) return n + ' 대 ' + d;
        if (f === 2) return n + H.josa(String(n), '과와') + ' ' + d + '의 비';
        if (f === 3) return n + '의 ' + d + '에 대한 비';
        return d + '에 대한 ' + n + '의 비';
      }

      const f1 = R.int(0, 4);
      let f2 = R.int(0, 4);
      if (f2 === f1) f2 = (f1 + 1) % 5;
      const p1 = makePhrase(n1, d1, f1);
      const p2 = makePhrase(n2, d2, f2);

      const figure = {
        tool: 'drawDivBoxE160H',
        input: {
          mode: 'box',
          boxed: true,
          rounded: true,
          align: 'left',
          lines: [
            '㉠ ' + p1,
            '㉡ ' + p2
          ]
        }
      };

      const bigger = n1 * d2 > n2 * d1 ? '㉠' : '㉡';
      const r1Tex = H.frac(n1, d1);
      const r2Tex = H.frac(n2, d2);
      const bigTex = bigger === '㉠' ? r1Tex : r2Tex;
      const smallTex = bigger === '㉠' ? r2Tex : r1Tex;
      const other = bigger === '㉠' ? '㉡' : '㉠';

      const question = '두 비율의 크기를 비교할 때 비율이 더 큰 것의 기호와 그 비율을 바르게 짝 지은 것을 고르세요.';

      const correct = bigger + ', $' + bigTex + '$';
      const wrongs = [
        other + ', $' + smallTex + '$',
        bigger + ', $' + smallTex + '$',
        other + ', $' + bigTex + '$',
        bigger + ', $' + H.frac(d1, n1) + '$',
        other + ', $' + H.frac(d2, n2) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '㉠의 비율은 $' + r1Tex + '$이고, ㉡의 비율은 $' + r2Tex + '$이므로 비율이 더 큰 것은 ' + bigger + '이다.'
      };
    }
  });

  return {
    unit: 'e603a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e603a',e)}}
