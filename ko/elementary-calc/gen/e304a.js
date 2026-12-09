// ---- e304a
if(!CALLS['e304a']){CALLS['e304a']=1;try{
/**
 * drawFracDecShapeBoxe304a(input)
 * 10등분한 도형(원, 정오각형, 별 모양)에 색칠하고 오른쪽에 화살표와 분수·소수 빈칸 상자를 그린다.
 * input: {
 *   type: 'circle' | 'pentagon' | 'star',
 *   shaded: number, // 1~9 (색칠된 칸 수)
 *   color?: '빨강'|'주황'|'노랑'|'초록'|'파랑'|'보라'|'분홍',
 *   blank1?: string, // 분수 빈칸 기호 (기본 '㉠')
 *   blank2?: string  // 소수 빈칸 기호 (기본 '㉡')
 * }
 * 예시: { type: 'pentagon', shaded: 6, color: '보라', blank1: '㉠', blank2: '㉡' }
 */
function drawFracDecShapeBoxe304a(input) {
  const type = input.type || 'circle';
  const shaded = Math.max(1, Math.min(9, Number(input.shaded) || 3));
  const blank1 = input.blank1 || '㉠';
  const blank2 = input.blank2 || '㉡';
  const fillMap = {
    '빨강': '#F5B7B1', '주황': '#FAD7A0', '노랑': '#F9E79F',
    '초록': '#AEDDCF', '파랑': '#AED6F1', '보라': '#D7BDE2', '분홍': '#F5CBA7'
  };
  const shadeColor = fillMap[input.color] || '#AEDDCF';
  const strokeColor = '#176E5C';
  const textColor = '#1B3A5B';
  const arrowColor = '#ED764B';

  const W = 300, H = 140;
  const cx = 75, cy = 70, R = 52;
  let paths = [];

  if (type === 'circle') {
    for (let i = 0; i < 10; i++) {
      const a1 = (-90 + i * 36) * Math.PI / 180;
      const a2 = (-90 + (i + 1) * 36) * Math.PI / 180;
      const x1 = (cx + R * Math.cos(a1)).toFixed(2);
      const y1 = (cy + R * Math.sin(a1)).toFixed(2);
      const x2 = (cx + R * Math.cos(a2)).toFixed(2);
      const y2 = (cy + R * Math.sin(a2)).toFixed(2);
      const fill = i < shaded ? shadeColor : '#FFFFFF';
      paths.push('<path d="M ' + cx + ' ' + cy + ' L ' + x1 + ' ' + y1 + ' A ' + R + ' ' + R + ' 0 0 1 ' + x2 + ' ' + y2 + ' Z" fill="' + fill + '" stroke="none"/>');
    }
    paths.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="' + strokeColor + '" stroke-width="1.8"/>');
    for (let i = 0; i < 10; i++) {
      const a = (-90 + i * 36) * Math.PI / 180;
      const x = (cx + R * Math.cos(a)).toFixed(2);
      const y = (cy + R * Math.sin(a)).toFixed(2);
      paths.push('<line x1="' + cx + '" y1="' + cy + '" x2="' + x + '" y2="' + y + '" stroke="' + strokeColor + '" stroke-width="1.2" stroke-dasharray="3,2"/>');
    }
  } else {
    const rInner = type === 'star' ? R * 0.42 : R * Math.cos(36 * Math.PI / 180);
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = (-90 + i * 36) * Math.PI / 180;
      const rad = (i % 2 === 0) ? R : rInner;
      pts.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)]);
    }
    for (let i = 0; i < 10; i++) {
      const p1 = pts[i];
      const p2 = pts[(i + 1) % 10];
      const fill = i < shaded ? shadeColor : '#FFFFFF';
      paths.push('<polygon points="' + cx + ',' + cy + ' ' + p1[0].toFixed(2) + ',' + p1[1].toFixed(2) + ' ' + p2[0].toFixed(2) + ',' + p2[1].toFixed(2) + '" fill="' + fill + '" stroke="none"/>');
    }
    for (let i = 0; i < 10; i++) {
      const p = pts[i];
      paths.push('<line x1="' + cx + '" y1="' + cy + '" x2="' + p[0].toFixed(2) + '" y2="' + p[1].toFixed(2) + '" stroke="' + strokeColor + '" stroke-width="1.2" stroke-dasharray="3,2"/>');
    }
    if (type === 'pentagon') {
      const outer = [0, 2, 4, 6, 8].map(i => pts[i][0].toFixed(2) + ',' + pts[i][1].toFixed(2)).join(' ');
      paths.push('<polygon points="' + outer + '" fill="none" stroke="' + strokeColor + '" stroke-width="1.8"/>');
    } else {
      const starPts = pts.map(p => p[0].toFixed(2) + ',' + p[1].toFixed(2)).join(' ');
      paths.push('<polygon points="' + starPts + '" fill="none" stroke="' + strokeColor + '" stroke-width="1.8"/>');
    }
  }

  const arrowSvg = '<path d="M 142 70 L 158 70 M 152 64 L 159 70 L 152 76" fill="none" stroke="' + arrowColor + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  const box1 = '<rect x="170" y="38" width="46" height="64" rx="4" fill="#FFFFFF" stroke="' + strokeColor + '" stroke-width="1.8"/>' +
               '<text x="193" y="76" font-family="sans-serif" font-size="18" font-weight="bold" fill="' + textColor + '" text-anchor="middle">' + blank1 + '</text>';
  const comma = '<text x="225" y="96" font-family="sans-serif" font-size="20" font-weight="bold" fill="' + textColor + '" text-anchor="middle">,</text>';
  const box2 = '<rect x="235" y="50" width="46" height="40" rx="4" fill="#FFFFFF" stroke="' + strokeColor + '" stroke-width="1.8"/>' +
               '<text x="258" y="76" font-family="sans-serif" font-size="18" font-weight="bold" fill="' + textColor + '" text-anchor="middle">' + blank2 + '</text>';

  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' +
    paths.join('') + arrowSvg + box1 + comma + box2 + '</svg>';
}

/**
 * drawDecCompareModelse304a(input)
 * 10등분한 도형(사각형, 원, 정오각형) 묶음 두 개를 나란히 색칠하고 아래에 소수 크기 비교 식을 그린다.
 * input: {
 *   shape: 'grid' | 'circle' | 'pentagon',
 *   units: number, // 한쪽에 그릴 전체 도형 개수 (1~3)
 *   leftTenths: number, // 왼쪽 색칠 칸 수 (0.1 단위 개수)
 *   rightTenths: number, // 오른쪽 색칠 칸 수 (0.1 단위 개수)
 *   color?: '빨강'|'주황'|'노랑'|'초록'|'파랑'|'보라'|'분홍',
 *   blank?: string // 비교 원 안의 기호 (기본 '㉠')
 * }
 * 예시: { shape: 'circle', units: 2, leftTenths: 16, rightTenths: 14, color: '파랑', blank: '㉠' }
 */
function drawDecCompareModelse304a(input) {
  const shape = input.shape || 'circle';
  const units = Math.max(1, Math.min(3, Number(input.units) || 1));
  const leftTenths = Number(input.leftTenths) || 5;
  const rightTenths = Number(input.rightTenths) || 7;
  const blank = input.blank || '㉠';
  const fillMap = {
    '빨강': '#F5B7B1', '주황': '#FAD7A0', '노랑': '#F9E79F',
    '초록': '#AEDDCF', '파랑': '#AED6F1', '보라': '#D7BDE2', '분홍': '#F5CBA7'
  };
  const shadeColor = fillMap[input.color] || '#AEDDCF';
  const strokeColor = '#176E5C';
  const textColor = '#1B3A5B';

  const W = 336, H = 148;
  const parts = [];

  function drawOneUnit(cx, cy, r, shadedCount) {
    const k = Math.max(0, Math.min(10, shadedCount));
    if (shape === 'grid') {
      const gw = r * 2.1, gh = r * 1.5;
      const x0 = cx - gw / 2, y0 = cy - gh / 2;
      const cw = gw / 5, ch = gh / 2;
      for (let i = 0; i < 10; i++) {
        const col = Math.floor(i / 2);
        const row = i % 2;
        const rx = (x0 + col * cw).toFixed(2);
        const ry = (y0 + row * ch).toFixed(2);
        const fill = i < k ? shadeColor : '#FFFFFF';
        parts.push('<rect x="' + rx + '" y="' + ry + '" width="' + cw.toFixed(2) + '" height="' + ch.toFixed(2) + '" fill="' + fill + '" stroke="none"/>');
      }
      for (let c = 1; c < 5; c++) {
        const lx = (x0 + c * cw).toFixed(2);
        parts.push('<line x1="' + lx + '" y1="' + y0.toFixed(2) + '" x2="' + lx + '" y2="' + (y0 + gh).toFixed(2) + '" stroke="' + strokeColor + '" stroke-width="1.1" stroke-dasharray="3,2"/>');
      }
      parts.push('<line x1="' + x0.toFixed(2) + '" y1="' + cy.toFixed(2) + '" x2="' + (x0 + gw).toFixed(2) + '" y2="' + cy.toFixed(2) + '" stroke="' + strokeColor + '" stroke-width="1.1" stroke-dasharray="3,2"/>');
      parts.push('<rect x="' + x0.toFixed(2) + '" y="' + y0.toFixed(2) + '" width="' + gw.toFixed(2) + '" height="' + gh.toFixed(2) + '" fill="none" stroke="' + strokeColor + '" stroke-width="1.6"/>');
    } else if (shape === 'circle') {
      for (let i = 0; i < 10; i++) {
        const a1 = (-90 + i * 36) * Math.PI / 180;
        const a2 = (-90 + (i + 1) * 36) * Math.PI / 180;
        const x1 = (cx + r * Math.cos(a1)).toFixed(2);
        const y1 = (cy + r * Math.sin(a1)).toFixed(2);
        const x2 = (cx + r * Math.cos(a2)).toFixed(2);
        const y2 = (cy + r * Math.sin(a2)).toFixed(2);
        const fill = i < k ? shadeColor : '#FFFFFF';
        parts.push('<path d="M ' + cx.toFixed(2) + ' ' + cy.toFixed(2) + ' L ' + x1 + ' ' + y1 + ' A ' + r + ' ' + r + ' 0 0 1 ' + x2 + ' ' + y2 + ' Z" fill="' + fill + '" stroke="none"/>');
      }
      parts.push('<circle cx="' + cx.toFixed(2) + '" cy="' + cy.toFixed(2) + '" r="' + r + '" fill="none" stroke="' + strokeColor + '" stroke-width="1.6"/>');
      for (let i = 0; i < 10; i++) {
        const a = (-90 + i * 36) * Math.PI / 180;
        const x = (cx + r * Math.cos(a)).toFixed(2);
        const y = (cy + r * Math.sin(a)).toFixed(2);
        parts.push('<line x1="' + cx.toFixed(2) + '" y1="' + cy.toFixed(2) + '" x2="' + x + '" y2="' + y + '" stroke="' + strokeColor + '" stroke-width="1.1" stroke-dasharray="3,2"/>');
      }
    } else {
      const rInner = r * Math.cos(36 * Math.PI / 180);
      const pts = [];
      for (let i = 0; i < 10; i++) {
        const a = (-90 + i * 36) * Math.PI / 180;
        const rad = (i % 2 === 0) ? r : rInner;
        pts.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)]);
      }
      for (let i = 0; i < 10; i++) {
        const p1 = pts[i];
        const p2 = pts[(i + 1) % 10];
        const fill = i < k ? shadeColor : '#FFFFFF';
        parts.push('<polygon points="' + cx.toFixed(2) + ',' + cy.toFixed(2) + ' ' + p1[0].toFixed(2) + ',' + p1[1].toFixed(2) + ' ' + p2[0].toFixed(2) + ',' + p2[1].toFixed(2) + '" fill="' + fill + '" stroke="none"/>');
      }
      for (let i = 0; i < 10; i++) {
        const p = pts[i];
        parts.push('<line x1="' + cx.toFixed(2) + '" y1="' + cy.toFixed(2) + '" x2="' + p[0].toFixed(2) + '" y2="' + p[1].toFixed(2) + '" stroke="' + strokeColor + '" stroke-width="1.1" stroke-dasharray="3,2"/>');
      }
      const outer = [0, 2, 4, 6, 8].map(i => pts[i][0].toFixed(2) + ',' + pts[i][1].toFixed(2)).join(' ');
      parts.push('<polygon points="' + outer + '" fill="none" stroke="' + strokeColor + '" stroke-width="1.6"/>');
    }
  }

  const r = units === 1 ? 38 : units === 2 ? 29 : 21;
  const gap = units === 1 ? 0 : units === 2 ? 64 : 45;
  const leftCenter = 82, rightCenter = 254, cy = 48;

  for (let u = 0; u < units; u++) {
    const offset = (u - (units - 1) / 2) * gap;
    drawOneUnit(leftCenter + offset, cy, r, leftTenths - u * 10);
    drawOneUnit(rightCenter + offset, cy, r, rightTenths - u * 10);
  }

  const leftStr = (leftTenths / 10).toFixed(1);
  const rightStr = (rightTenths / 10).toFixed(1);
  parts.push('<text x="' + leftCenter + '" y="126" font-family="sans-serif" font-size="19" font-weight="bold" fill="' + textColor + '" text-anchor="middle">' + leftStr + '</text>');
  parts.push('<circle cx="168" cy="120" r="15" fill="#FFFFFF" stroke="' + strokeColor + '" stroke-width="1.8"/>');
  parts.push('<text x="168" y="126" font-family="sans-serif" font-size="16" font-weight="bold" fill="' + textColor + '" text-anchor="middle">' + blank + '</text>');
  parts.push('<text x="' + rightCenter + '" y="126" font-family="sans-serif" font-size="19" font-weight="bold" fill="' + textColor + '" text-anchor="middle">' + rightStr + '</text>');

  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + parts.join('') + '</svg>';
}

const NEW_TOOLS = {
  drawFracDecShapeBoxe304a: function (input) { return drawFracDecShapeBoxe304a(input); },
  drawDecCompareModelse304a: function (input) { return drawDecCompareModelse304a(input); }
};

REGISTER((function (H) {
  const T = [];
  const COLORS = ['초록', '파랑', '분홍', '주황', '보라', '노랑'];
  const DIGIT_KO = ['영', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  function decToKo(n10) {
    const w = Math.floor(n10 / 10), d = n10 % 10;
    return DIGIT_KO[w] + ' 점 ' + DIGIT_KO[d];
  }
  function decStr(n10) {
    return Math.floor(n10 / 10) + '.' + (n10 % 10);
  }

  // 1. p.1 분모가 같은 분수의 크기 비교 (그림)
  T.push({
    id: 'e304a01',
    name: '그림을 보고 분모가 같은 분수의 크기 비교하기',
    pages: [1],
    level: 1,
    gen(R) {
      const den = R.pick([4, 5, 6, 7, 8, 9]);
      const [a, b] = R.sample(Array.from({ length: den - 1 }, (_, i) => i + 1), 2);
      const color = R.pick(COLORS);
      const mode = R.pick(['twoCircles', 'twoGrids', 'strips']);
      let figure;
      if (mode === 'twoCircles' || (den !== 4 && den !== 6 && den !== 8 && den !== 9)) {
        figure = {
          tool: 'drawFracModelE82H',
          input: {
            mode: 'twoCircles',
            color,
            left: { divs: den, filled: a, label: a + '/' + den },
            right: { divs: den, filled: b, label: b + '/' + den },
            compare: [a + '/' + den, b + '/' + den]
          }
        };
      } else if (mode === 'twoGrids') {
        const rc = { 4: [2, 2], 6: [2, 3], 8: [2, 4], 9: [3, 3] }[den];
        figure = {
          tool: 'drawFracModelE82H',
          input: {
            mode: 'twoGrids',
            color,
            left: { rows: rc[0], cols: rc[1], filled: a, label: a + '/' + den },
            right: { rows: rc[0], cols: rc[1], filled: b, label: b + '/' + den },
            compare: [a + '/' + den, b + '/' + den]
          }
        };
      } else {
        figure = {
          tool: 'drawFracModelE82H',
          input: {
            mode: 'strips',
            color,
            items: [
              { divs: den, filled: a, label: a + '/' + den, card: true },
              { divs: den, filled: b, label: b + '/' + den, card: true }
            ],
            compare: [a + '/' + den, b + '/' + den]
          }
        };
      }
      const sign = a > b ? '>' : '<';
      const wrongSign = a > b ? '<' : '>';
      const f1 = '\\frac{' + a + '}{' + den + '}';
      const f2 = '\\frac{' + b + '}{' + den + '}';
      const correct = '$' + f1 + ' ' + sign + ' ' + f2 + '$';
      const wrongs = [
        '$' + f1 + ' ' + wrongSign + ' ' + f2 + '$',
        '$' + f1 + ' = ' + f2 + '$',
        '$\\frac{' + den + '}{' + a + '} ' + sign + ' \\frac{' + den + '}{' + b + '}$',
        '$\\frac{' + den + '}{' + a + '} ' + wrongSign + ' \\frac{' + den + '}{' + b + '}$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 두 분수의 크기를 바르게 비교한 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '분모가 같은 분수는 분자가 클수록 더 크다. $' + a + ' ' + sign + ' ' + b + '$이므로 $' + f1 + ' ' + sign + ' ' + f2 + '$이다.'
      };
    }
  });

  // 2. p.2~3 분모가 같은 두 분수의 크기 비교
  T.push({
    id: 'e304a02',
    name: '분모가 같은 두 분수의 크기 비교하기',
    pages: [2, 3],
    level: 1,
    gen(R) {
      const den = R.int(3, 21);
      const [a, b] = R.sample(Array.from({ length: den - 1 }, (_, i) => i + 1), 2);
      const askGreater = R.int(0, 1) === 0;
      const f1 = '\\frac{' + a + '}{' + den + '}';
      const f2 = '\\frac{' + b + '}{' + den + '}';
      const figure = {
        tool: 'drawFracBoxE82H',
        input: {
          mode: 'compare',
          left: a + '/' + den,
          right: b + '/' + den,
          boxed: true,
          circleLabel: '㉠'
        }
      };
      const sign = a > b ? '>' : '<';
      const wrongSign = a > b ? '<' : '>';
      const bigF = a > b ? f1 : f2;
      const smallF = a > b ? f2 : f1;
      const correct = '$' + f1 + ' ' + sign + ' ' + f2 + '$' + (askGreater ? ', $' + bigF + '$' : ', $' + smallF + '$');
      const wrongs = [
        '$' + f1 + ' ' + wrongSign + ' ' + f2 + '$' + (askGreater ? ', $' + smallF + '$' : ', $' + bigF + '$'),
        '$' + f1 + ' ' + sign + ' ' + f2 + '$' + (askGreater ? ', $' + smallF + '$' : ', $' + bigF + '$'),
        '$' + f1 + ' ' + wrongSign + ' ' + f2 + '$' + (askGreater ? ', $' + bigF + '$' : ', $' + smallF + '$'),
        '$' + f1 + ' = ' + f2 + '$' + (askGreater ? ', $' + bigF + '$' : ', $' + smallF + '$')
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '두 분수의 크기를 비교하여 ㉠에 알맞은 기호와 더 ' + (askGreater ? '큰' : '작은') + ' 분수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '분모가 ' + H.m(den, '으로') + ' 같으므로 분자를 비교하면 $' + a + ' ' + sign + ' ' + b + '$이다. 따라서 $' + f1 + ' ' + sign + ' ' + f2 + '$이고, 더 ' + (askGreater ? '큰' : '작은') + ' 분수는 ' + H.m(askGreater ? bigF : smallF, '이다') + '.'
      };
    }
  });

  // 3. p.4 분모가 같은 분수를 큰 수부터 차례로 쓰기
  T.push({
    id: 'e304a03',
    name: '분모가 같은 분수를 큰 수부터 차례로 나열하기',
    pages: [4],
    level: 2,
    gen(R) {
      const den = R.pick([5, 8, 9, 10, 11, 12, 13, 15, 16, 18, 20, 24, 27, 30]);
      const count = R.pick([3, 3, 4]);
      const nums = R.sample(Array.from({ length: den - 1 }, (_, i) => i + 1), count);
      const figure = {
        tool: 'drawFracBoxE82H',
        input: {
          mode: 'listBox',
          layout: 'row',
          items: nums.map(n => n + '/' + den),
          rounded: true
        }
      };
      const sortedDesc = nums.slice().sort((x, y) => y - x);
      const sortedAsc = nums.slice().sort((x, y) => x - y);
      const fmt = (arr) => arr.map(n => '$\\frac{' + n + '}{' + den + '}$').join(', ');
      const correct = fmt(sortedDesc);
      const wSet = new Set([fmt(sortedAsc)]);
      for (let i = 0; i < 30 && wSet.size < 5; i++) {
        const p = R.shuffle(nums);
        const s = fmt(p);
        if (s !== correct) wSet.add(s);
      }
      if (wSet.size < 4) {
        const extra = sortedDesc.slice();
        extra[count - 1] = extra[count - 1] === 1 ? 2 : 1;
        wSet.add(fmt(extra));
      }
      const { choices, answer } = H.choices(R, correct, Array.from(wSet));
      return {
        question: '분수의 크기를 비교하여 큰 수부터 차례로 나열한 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '분모가 같은 분수는 분자가 클수록 큰 수이므로 큰 수부터 차례로 쓰면 ' + correct + '이다.'
      };
    }
  });

  // 4. p.5 분자가 1인 분수의 크기 비교 (그림)
  T.push({
    id: 'e304a04',
    name: '그림을 보고 분자가 1인 분수의 크기 비교하기',
    pages: [5],
    level: 1,
    gen(R) {
      const [d1, d2] = R.sample([2, 3, 4, 5, 6, 8, 9, 10], 2);
      const color = R.pick(COLORS);
      const mode = R.pick(['twoCircles', 'strips', 'fracLine']);
      let figure;
      if (mode === 'twoCircles') {
        figure = {
          tool: 'drawFracModelE82H',
          input: {
            mode: 'twoCircles',
            color,
            left: { divs: d1, filled: 1, label: '1/' + d1 },
            right: { divs: d2, filled: 1, label: '1/' + d2 },
            compare: ['1/' + d1, '1/' + d2]
          }
        };
      } else if (mode === 'strips') {
        figure = {
          tool: 'drawFracModelE82H',
          input: {
            mode: 'strips',
            color,
            items: [
              { divs: d1, filled: 1, label: '1/' + d1, card: true },
              { divs: d2, filled: 1, label: '1/' + d2, card: true }
            ],
            compare: ['1/' + d1, '1/' + d2]
          }
        };
      } else {
        figure = {
          tool: 'drawFracLineE81H',
          input: {
            lines: [d1, d2],
            compare: ['1/' + d1, '1/' + d2]
          }
        };
      }
      const sign = d1 < d2 ? '>' : '<';
      const wrongSign = d1 < d2 ? '<' : '>';
      const f1 = '\\frac{1}{' + d1 + '}';
      const f2 = '\\frac{1}{' + d2 + '}';
      const correct = '$' + f1 + ' ' + sign + ' ' + f2 + '$';
      const wrongs = [
        '$' + f1 + ' ' + wrongSign + ' ' + f2 + '$',
        '$' + f1 + ' = ' + f2 + '$',
        '$\\frac{' + d1 + '}{1} ' + sign + ' \\frac{' + d2 + '}{1}$',
        '$\\frac{' + d1 + '}{1} ' + wrongSign + ' \\frac{' + d2 + '}{1}$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 두 단위분수의 크기를 바르게 비교한 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '분자가 $1$인 분수는 분모가 작을수록 더 큰 수이다. $' + d1 + ' ' + (d1 < d2 ? '<' : '>') + ' ' + d2 + '$이므로 $' + f1 + ' ' + sign + ' ' + f2 + '$이다.'
      };
    }
  });

  // 5. p.6~7 분자가 1인 두 분수의 크기 비교
  T.push({
    id: 'e304a05',
    name: '분자가 1인 두 분수의 크기 비교하기',
    pages: [6, 7],
    level: 1,
    gen(R) {
      const pool = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 25, 30];
      const [d1, d2] = R.sample(pool, 2);
      const askGreater = R.int(0, 1) === 0;
      const f1 = '\\frac{1}{' + d1 + '}';
      const f2 = '\\frac{1}{' + d2 + '}';
      const figure = {
        tool: 'drawFracBoxE82H',
        input: {
          mode: 'compare',
          left: '1/' + d1,
          right: '1/' + d2,
          boxed: true,
          circleLabel: '㉠'
        }
      };
      const sign = d1 < d2 ? '>' : '<';
      const wrongSign = d1 < d2 ? '<' : '>';
      const bigF = d1 < d2 ? f1 : f2;
      const smallF = d1 < d2 ? f2 : f1;
      const correct = '$' + f1 + ' ' + sign + ' ' + f2 + '$' + (askGreater ? ', $' + bigF + '$' : ', $' + smallF + '$');
      const wrongs = [
        '$' + f1 + ' ' + wrongSign + ' ' + f2 + '$' + (askGreater ? ', $' + smallF + '$' : ', $' + bigF + '$'),
        '$' + f1 + ' ' + sign + ' ' + f2 + '$' + (askGreater ? ', $' + smallF + '$' : ', $' + bigF + '$'),
        '$' + f1 + ' ' + wrongSign + ' ' + f2 + '$' + (askGreater ? ', $' + bigF + '$' : ', $' + smallF + '$'),
        '$' + f1 + ' = ' + f2 + '$' + (askGreater ? ', $' + bigF + '$' : ', $' + smallF + '$')
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '두 분수의 크기를 비교하여 ㉠에 알맞은 기호와 더 ' + (askGreater ? '큰' : '작은') + ' 분수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '분자가 $1$인 분수는 분모가 클수록 작다. $' + d1 + ' ' + (d1 < d2 ? '<' : '>') + ' ' + d2 + '$이므로 $' + f1 + ' ' + sign + ' ' + f2 + '$이고, 더 ' + (askGreater ? '큰' : '작은') + ' 분수는 ' + H.m(askGreater ? bigF : smallF, '이다') + '.'
      };
    }
  });

  // 6. p.8 분자가 1인 분수를 작은 수부터 차례로 쓰기
  T.push({
    id: 'e304a06',
    name: '분자가 1인 분수를 작은 수부터 차례로 나열하기',
    pages: [8],
    level: 2,
    gen(R) {
      const pool = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 24, 25, 30];
      const count = R.pick([3, 3, 4]);
      const dens = R.sample(pool, count);
      const figure = {
        tool: 'drawFracBoxE82H',
        input: {
          mode: 'listBox',
          layout: 'row',
          items: dens.map(d => '1/' + d),
          rounded: true
        }
      };
      // 분자가 1인 분수는 분모가 클수록 작은 수이므로 분모 내림차순 = 분수 오름차순(작은 수부터)
      const sortedSmallToLarge = dens.slice().sort((x, y) => y - x);
      const sortedLargeToSmall = dens.slice().sort((x, y) => x - y);
      const fmt = (arr) => arr.map(d => '$\\frac{1}{' + d + '}$').join(', ');
      const correct = fmt(sortedSmallToLarge);
      const wSet = new Set([fmt(sortedLargeToSmall)]);
      for (let i = 0; i < 30 && wSet.size < 5; i++) {
        const p = R.shuffle(dens);
        const s = fmt(p);
        if (s !== correct) wSet.add(s);
      }
      const { choices, answer } = H.choices(R, correct, Array.from(wSet));
      return {
        question: '분수의 크기를 비교하여 작은 수부터 차례로 나열한 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '분자가 $1$인 분수는 분모가 클수록 작은 수이므로 작은 수부터 차례로 쓰면 ' + correct + '이다.'
      };
    }
  });

  // 7. p.9 그림을 보고 분수와 소수로 나타내기
  T.push({
    id: 'e304a07',
    name: '그림을 보고 분모가 10인 분수와 소수로 나타내기',
    pages: [9],
    level: 1,
    gen(R) {
      const n = R.int(1, 9);
      const type = R.pick(['circle', 'pentagon', 'star']);
      const color = R.pick(COLORS);
      const figure = {
        tool: 'drawFracDecShapeBoxe304a',
        input: {
          type,
          shaded: n,
          color,
          blank1: '㉠',
          blank2: '㉡'
        }
      };
      const correct = '$\\frac{' + n + '}{10}$, $0.' + n + '$';
      const other1 = n === 9 ? 8 : n + 1;
      const other2 = 10 - n === n ? (n === 1 ? 2 : n - 1) : 10 - n;
      const wrongs = [
        '$0.' + n + '$, $\\frac{' + n + '}{10}$',
        '$\\frac{' + other2 + '}{10}$, $0.' + other2 + '$',
        '$\\frac{' + n + '}{10}$, $' + n + '.1$',
        '$\\frac{10}{' + n + '}$, $0.' + n + '$',
        '$\\frac{' + other1 + '}{10}$, $0.' + other1 + '$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림에서 색칠한 부분을 보고 ㉠에 알맞은 분수와 ㉡에 알맞은 소수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '전체를 똑같이 $10$으로 나눈 것 중의 $' + n + '$이므로 분수로 나타내면 $\\frac{' + n + '}{10}$이고, 소수로 나타내면 $0.' + n + '$이다.'
      };
    }
  });

  // 8. p.10 소수 읽기 (0.1 ~ 9.9, 0.1이 몇 개인 수 읽기 포함)
  T.push({
    id: 'e304a08',
    name: '소수 읽기',
    pages: [10],
    level: 1,
    gen(R) {
      const w = R.int(0, 9);
      const d = R.int(1, 9);
      const n10 = w * 10 + d;
      const isCountType = R.int(1, 5) === 1;
      const promptText = isCountType
        ? '0.1이 ' + n10 + '개인 수  ⇨  (  ㉠  )'
        : decStr(n10) + '  ⇨  (  ㉠  )';
      const figure = {
        tool: 'drawDecimalDiagE83H',
        input: {
          mode: 'box',
          lines: [promptText]
        }
      };
      const correct = decToKo(n10);
      const w2 = (w + 1) % 10;
      const d2 = d === 9 ? 8 : d + 1;
      const wrongs = [
        DIGIT_KO[d] + ' 점 ' + DIGIT_KO[w],
        (w > 0 ? DIGIT_KO[w] + '십' + DIGIT_KO[d] : '영십' + DIGIT_KO[d]),
        DIGIT_KO[w] + '과 ' + DIGIT_KO[d],
        decToKo(w2 * 10 + d),
        decToKo(w * 10 + d2)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '주어진 수를 바르게 읽은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: (isCountType ? '$0.1$이 $' + n10 + '$개인 수는 $' + decStr(n10) + '$이므로 ' : '소수 $' + decStr(n10) + '$은 ') + '「' + correct + '」이라고 읽는다.'
      };
    }
  });

  // 9. p.11 읽는 말을 소수로 나타내기
  T.push({
    id: 'e304a09',
    name: '읽는 말을 소수로 나타내기',
    pages: [11],
    level: 1,
    gen(R) {
      const w = R.int(0, 9);
      const d = R.int(1, 9);
      const n10 = w * 10 + d;
      const ko = decToKo(n10);
      const answer = Number(decStr(n10));
      const figure = {
        tool: 'drawDecimalDiagE83H',
        input: {
          mode: 'box',
          lines: [ko + '  ⇨  (  □  )']
        }
      };
      return {
        question: '다음은 소수를 읽은 것입니다. 읽는 말을 소수로 나타내어 □ 안에 쓰세요.',
        figure,
        answer,
        solution: '「' + ko + '」은 소수로 $' + decStr(n10) + '$이라 쓴다.'
      };
    }
  });

  // 10. p.12(1~10) mm를 cm 소수로 나타내기
  T.push({
    id: 'e304a10',
    name: 'mm 단위의 길이를 cm 단위의 소수로 나타내기',
    pages: [12],
    level: 2,
    gen(R) {
      const useRuler = R.int(0, 1) === 0;
      let mm;
      if (useRuler) {
        const w = R.int(0, 6);
        const d = R.int(1, 9);
        mm = w * 10 + d;
      } else {
        const w = R.int(0, 9);
        const d = R.int(1, 9);
        mm = w * 10 + d;
      }
      const answer = Number(decStr(mm));
      const figure = useRuler
        ? {
            tool: 'drawDecimalMeasureE83H',
            input: {
              mode: 'ruler',
              maxCm: Math.max(2, Math.ceil(mm / 10) + 1),
              item: {
                kind: R.pick(['지우개', '크레파스']),
                lenMm: mm,
                color: R.pick(COLORS)
              }
            }
          }
        : {
            tool: 'drawDecimalDiagE83H',
            input: {
              mode: 'box',
              lines: [mm + ' mm = [□] cm']
            }
          };
      return {
        question: '□ 안에 알맞은 소수를 쓰세요.\n$' + mm + '\\text{ mm} =$ □ $\\text{cm}$',
        figure,
        answer,
        solution: '$1\\text{ mm} = 0.1\\text{ cm}$이므로 $' + mm + '\\text{ mm} = ' + decStr(mm) + '\\text{ cm}$이다.'
      };
    }
  });

  // 11. p.12(11~16) 소수는 0.1이 몇 개인지 구하기
  T.push({
    id: 'e304a11',
    name: '소수는 0.1이 몇 개인 수인지 구하기',
    pages: [12],
    level: 2,
    gen(R) {
      const w = R.int(0, 9);
      const d = R.int(1, 9);
      const n10 = w * 10 + d;
      const s = decStr(n10);
      const figure = {
        tool: 'drawDecimalDiagE83H',
        input: {
          mode: 'box',
          lines: [s + H.josa(s, '은는') + ' 0.1이 [□]개']
        }
      };
      return {
        question: '□ 안에 알맞은 수를 쓰세요.\n' + H.m(s, '은는') + ' $0.1$이 □개입니다.',
        figure,
        answer: n10,
        solution: H.m(s, '은는') + ' $0.1$이 $' + n10 + '$개인 수이다.'
      };
    }
  });

  // 12. p.12(17~22) 0.1이 몇 개이면 얼마인지 소수로 쓰기
  T.push({
    id: 'e304a12',
    name: '0.1의 개수로 소수 구하기',
    pages: [12],
    level: 2,
    gen(R) {
      const w = R.int(0, 9);
      const d = R.int(1, 9);
      const n10 = w * 10 + d;
      const answer = Number(decStr(n10));
      const figure = {
        tool: 'drawDecimalDiagE83H',
        input: {
          mode: 'box',
          lines: ['0.1이 ' + n10 + '개이면 [□]']
        }
      };
      return {
        question: '□ 안에 알맞은 소수를 쓰세요.\n$0.1$이 $' + n10 + '$개이면 □입니다.',
        figure,
        answer,
        solution: '$0.1$이 $' + n10 + '$개이면 $' + decStr(n10) + '$이다.'
      };
    }
  });

  // 13. p.13 그림을 보고 소수의 크기 비교
  T.push({
    id: 'e304a13',
    name: '그림을 보고 소수의 크기 비교하기',
    pages: [13],
    level: 1,
    gen(R) {
      const units = R.pick([1, 2, 3]);
      const shape = R.pick(['grid', 'pentagon']);
      const color = R.pick(COLORS);
      const minT = (units - 1) * 10 + 1;
      const maxT = units * 10 - 1;
      const [leftTenths, rightTenths] = R.sample(Array.from({ length: maxT - minT + 1 }, (_, i) => minT + i), 2);
      const figure = {
        tool: 'drawDecCompareModelse304a',
        input: {
          shape,
          units,
          leftTenths,
          rightTenths,
          color,
          blank: '㉠'
        }
      };
      const s1 = decStr(leftTenths);
      const s2 = decStr(rightTenths);
      const sign = leftTenths > rightTenths ? '>' : '<';
      const wrongSign = leftTenths > rightTenths ? '<' : '>';
      const correct = '$' + s1 + ' ' + sign + ' ' + s2 + '$';
      const wrongs = [
        '$' + s1 + ' ' + wrongSign + ' ' + s2 + '$',
        '$' + s1 + ' = ' + s2 + '$',
        '$0.1$이 $' + leftTenths + '$개인 수가 $0.1$이 $' + rightTenths + '$개인 수보다 더 ' + (leftTenths > rightTenths ? '작습니다.' : '큽니다.'),
        '$' + s1 + '$과 $' + s2 + '$ 중에서 더 큰 수는 $' + (leftTenths > rightTenths ? s2 : s1) + '$입니다.'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림의 두 소수 사이에 알맞은 비교 기호를 넣어 바르게 비교한 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '$' + s1 + '$' + H.josa(s1, '은는') + ' $0.1$이 $' + leftTenths + '$개이고, $' + s2 + '$' + H.josa(s2, '은는') + ' $0.1$이 $' + rightTenths + '$개이므로 $' + s1 + ' ' + sign + ' ' + s2 + '$이다.'
      };
    }
  });

  // 14. p.14~15 두 소수(또는 소수 표현)의 크기 비교
  T.push({
    id: 'e304a14',
    name: '여러 가지로 나타낸 두 소수의 크기 비교하기',
    pages: [14, 15],
    level: 2,
    gen(R) {
      const style = R.pick(['plainSameWhole', 'plainDiffWhole', 'count01', 'countFrac10', 'wordRead', 'mixedAnd']);
      let a10, b10, leftText, rightText, leftTex, rightTex;

      if (style === 'plainSameWhole') {
        const w = R.int(0, 9);
        const [d1, d2] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
        a10 = w * 10 + d1;
        b10 = w * 10 + d2;
        leftText = decStr(a10);
        rightText = decStr(b10);
        leftTex = '$' + leftText + '$';
        rightTex = '$' + rightText + '$';
      } else if (style === 'plainDiffWhole') {
        const [w1, w2] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
        const d1 = R.int(1, 9), d2 = R.int(1, 9);
        a10 = w1 * 10 + d1;
        b10 = w2 * 10 + d2;
        leftText = decStr(a10);
        rightText = decStr(b10);
        leftTex = '$' + leftText + '$';
        rightTex = '$' + rightText + '$';
      } else if (style === 'count01') {
        const w = R.int(0, 8);
        const [d1, d2] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
        a10 = w * 10 + d1;
        b10 = w * 10 + d2;
        if (R.int(0, 1) === 0) {
          leftText = '0.1이 ' + a10 + '개인 수';
          rightText = decStr(b10);
          leftTex = '$0.1$이 $' + a10 + '$개인 수';
          rightTex = '$' + rightText + '$';
        } else {
          leftText = '0.1이 ' + a10 + '개인 수';
          rightText = '0.1이 ' + b10 + '개인 수';
          leftTex = '$0.1$이 $' + a10 + '$개인 수';
          rightTex = '$0.1$이 $' + b10 + '$개인 수';
        }
      } else if (style === 'countFrac10') {
        const w = R.int(0, 5);
        const [d1, d2] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
        a10 = w * 10 + d1;
        b10 = w * 10 + d2;
        leftText = '0.1이 ' + a10 + '개인 수';
        rightText = decStr(b10);
        leftTex = '$0.1$이 $' + a10 + '$개인 수';
        rightTex = '$' + rightText + '$';
      } else if (style === 'wordRead') {
        const w = R.int(1, 6);
        const [d1, d2] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
        a10 = w * 10 + d1;
        b10 = w * 10 + d2;
        leftText = '0.1이 ' + a10 + '개인 수';
        rightText = decToKo(b10);
        leftTex = '$0.1$이 $' + a10 + '$개인 수';
        rightTex = rightText;
      } else {
        const w = R.int(1, 8);
        const [d1, d2] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
        a10 = w * 10 + d1;
        b10 = w * 10 + d2;
        leftText = w + H.josa(w, '과와') + ' 0.' + d1 + '만큼인 수';
        rightText = w + H.josa(w, '과와') + ' 0.' + d2 + '만큼인 수';
        leftTex = '$' + w + '$' + H.josa(w, '과와') + ' $0.' + d1 + '$만큼인 수';
        rightTex = '$' + w + '$' + H.josa(w, '과와') + ' $0.' + d2 + '$만큼인 수';
      }

      const figure = {
        tool: 'drawDecimalBoxE84H',
        input: {
          mode: 'compareCircle',
          left: leftText,
          right: rightText
        }
      };

      const askGreater = R.int(0, 1) === 0;
      const sign = a10 > b10 ? '>' : '<';
      const wrongSign = a10 > b10 ? '<' : '>';
      const bigLabel = a10 > b10 ? leftTex : rightTex;
      const smallLabel = a10 > b10 ? rightTex : leftTex;
      const targetLabel = askGreater ? bigLabel : smallLabel;
      const otherLabel = askGreater ? smallLabel : bigLabel;

      const correct = '$' + sign + '$, ' + targetLabel;
      const wrongs = [
        '$' + wrongSign + '$, ' + otherLabel,
        '$' + sign + '$, ' + otherLabel,
        '$' + wrongSign + '$, ' + targetLabel,
        '$=$, ' + targetLabel
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '두 수의 크기를 비교하여 ○ 안에 알맞은 기호와 더 ' + (askGreater ? '큰' : '작은') + ' 수를 차례로 짝 지은 것을 고르세요.\n' + leftTex + ' ○ ' + rightTex,
        figure,
        choices,
        answer,
        solution: leftTex + '는 소수로 $' + decStr(a10) + '$이고, ' + rightTex + '는 소수로 $' + decStr(b10) + '$이다. $' + decStr(a10) + ' ' + sign + ' ' + decStr(b10) + '$이므로 더 ' + (askGreater ? '큰' : '작은') + ' 수는 ' + targetLabel + '이다.'
      };
    }
  });

  // 15. p.16 부등식을 만족하는 □ 안의 한 자리 수 찾기
  T.push({
    id: 'e304a15',
    name: '소수의 크기 비교에서 빈칸에 들어갈 수 있는 수 찾기',
    pages: [16],
    level: 3,
    gen(R) {
      const subType = R.pick(['tenthUpper', 'tenthLower', 'wholeUpper', 'wholeLower', 'between']);
      let exprText, exprTex, candList, validNums, solText;

      if (subType === 'tenthUpper') {
        const w = R.int(0, 8);
        const k = R.int(3, 5);
        const swap = R.int(0, 1) === 0;
        exprText = swap ? (w + '.㉠ < ' + w + '.' + k) : (w + '.' + k + ' > ' + w + '.㉠');
        exprTex = swap ? ('$' + w + '.$㉠ $< ' + w + '.' + k + '$') : ('$' + w + '.' + k + ' > ' + w + '.$㉠');
        candList = [1, 2, 3, 4, 5];
        validNums = candList.filter(x => x < k);
        solText = '$' + w + '.' + k + '$보다 작은 소수가 되어야 하므로 ㉠에 들어갈 수 있는 수는 ' + validNums.map(x => '$' + x + '$').join(', ') + '이다.';
      } else if (subType === 'tenthLower') {
        const w = R.int(0, 8);
        const k = R.int(5, 7);
        const swap = R.int(0, 1) === 0;
        exprText = swap ? (w + '.㉠ > ' + w + '.' + k) : (w + '.' + k + ' < ' + w + '.㉠');
        exprTex = swap ? ('$' + w + '.$㉠ $> ' + w + '.' + k + '$') : ('$' + w + '.' + k + ' < ' + w + '.$㉠');
        candList = [5, 6, 7, 8, 9];
        validNums = candList.filter(x => x > k);
        solText = '$' + w + '.' + k + '$보다 큰 소수가 되어야 하므로 ㉠에 들어갈 수 있는 수는 ' + validNums.map(x => '$' + x + '$').join(', ') + '이다.';
      } else if (subType === 'wholeUpper') {
        const w = R.int(2, 4);
        const d1 = R.int(1, 4);
        const d2 = R.int(d1 + 1, 9);
        const swap = R.int(0, 1) === 0;
        // w.d1 > ㉠.d2 (d1 < d2 이므로 ㉠ < w)
        exprText = swap ? (w + '.' + d1 + ' > ㉠.' + d2) : ('㉠.' + d2 + ' < ' + w + '.' + d1);
        exprTex = swap ? ('$' + w + '.' + d1 + ' >$ ㉠$.' + d2 + '$') : ('㉠$.' + d2 + ' < ' + w + '.' + d1 + '$');
        candList = [0, 1, 2, 3, 4];
        validNums = candList.filter(x => x * 10 + d2 < w * 10 + d1);
        solText = '소수 첫째 자리 수가 $' + d2 + ' > ' + d1 + '$이므로 자연수 부분인 ㉠은 $' + w + '$보다 작아야 한다. 따라서 들어갈 수 있는 수는 ' + validNums.map(x => '$' + x + '$').join(', ') + '이다.';
      } else if (subType === 'wholeLower') {
        const w = R.int(5, 7);
        const d1 = R.int(5, 9);
        const d2 = R.int(1, d1 - 1);
        // w.d1 < ㉠.d2 (d1 > d2 이므로 ㉠ > w)
        exprText = w + '.' + d1 + ' < ㉠.' + d2;
        exprTex = '$' + w + '.' + d1 + ' <$ ㉠$.' + d2 + '$';
        candList = [5, 6, 7, 8, 9];
        validNums = candList.filter(x => x * 10 + d2 > w * 10 + d1);
        solText = '소수 첫째 자리 수가 $' + d1 + ' > ' + d2 + '$이므로 자연수 부분인 ㉠은 $' + w + '$보다 커야 한다. 따라서 들어갈 수 있는 수는 ' + validNums.map(x => '$' + x + '$').join(', ') + '이다.';
      } else {
        const w = R.int(0, 8);
        const a = R.pick([1, 2, 5, 6]);
        const b = Math.min(9, a + R.pick([3, 4]));
        const useCount = R.int(0, 1) === 0;
        const rightBoundText = useCount ? ('0.1이 ' + (w * 10 + b) + '개인 수') : (w + '.' + b);
        const rightBoundTex = useCount ? ('$0.1$이 $' + (w * 10 + b) + '$개인 수') : ('$' + w + '.' + b + '$');
        exprText = w + '.' + a + ' < ' + w + '.㉠ < ' + rightBoundText;
        exprTex = '$' + w + '.' + a + ' < ' + w + '.$㉠ $< $ ' + rightBoundTex;
        candList = a >= 5 ? [5, 6, 7, 8, 9] : [1, 2, 3, 4, 5];
        validNums = candList.filter(x => x > a && x < b);
        solText = '$' + w + '.' + a + ' < ' + w + '.$㉠ $< ' + w + '.' + b + '$이므로 ㉠에 들어갈 수 있는 수는 ' + validNums.map(x => '$' + x + '$').join(', ') + '이다.';
      }

      const figure = {
        tool: 'drawDecimalDiagE83H',
        input: {
          mode: 'box',
          lines: [
            exprText,
            '( ' + candList.join(', ') + ' )'
          ]
        }
      };

      const fmt = (arr) => arr.map(x => '$' + x + '$').join(', ');
      const correct = fmt(validNums);
      const invalidNums = candList.filter(x => !validNums.includes(x));
      const wSet = new Set();
      if (invalidNums.length > 0) wSet.add(fmt(invalidNums));
      if (validNums.length > 1) wSet.add(fmt(validNums.slice(0, -1)));
      if (invalidNums.length > 0) wSet.add(fmt([...validNums, invalidNums[0]].sort((x, y) => x - y)));
      if (invalidNums.length > 0 && validNums.length > 1) {
        wSet.add(fmt([...validNums.slice(1), invalidNums[0]].sort((x, y) => x - y)));
      }
      for (const x of candList) {
        if (wSet.size >= 5) break;
        const s = '$' + x + '$';
        if (s !== correct) wSet.add(s);
      }
      const { choices, answer } = H.choices(R, correct, Array.from(wSet));
      return {
        question: '주어진 수 중에서 ㉠ 안에 들어갈 수 있는 수를 모두 모은 것을 고르세요.\n' + exprTex,
        figure,
        choices,
        answer,
        solution: solText
      };
    }
  });

    // 그림 상자에 같은 식이 있으면 발문의 둘째 줄을 뺀다
  T.forEach(x => { if (!['e304a10', 'e304a11', 'e304a12', 'e304a14', 'e304a15'].includes(x.id)) return; const g = x.gen; x.gen = R => { const q = g(R); if (q.figure && /^draw(Decimal(Diag|Box))/.test(q.figure.tool)) q.question = q.question.split(String.fromCharCode(10))[0]; return q; }; });
  // 로컬 보정: 아르곤 수리 도구(Fix3)로 바꿔 씀
  T.forEach(t => { if (t.id !== 'e304a14') return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && f.tool === 'drawDecimalBoxE84H') f.tool = 'drawDecimalBoxE84HFix3'; return r; }; });
return {
    unit: 'e304a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e304a',e)}}
