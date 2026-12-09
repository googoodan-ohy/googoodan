// ---- w310
if(!CALLS['w310']){CALLS['w310']=1;try{
/**
 * drawNapierRodsW310(input) : 네이피어의 막대(1~9단 곱셈표와 선택한 두 막대의 계산 과정)를 그린다.
 * 필드:
 *   - tens: number (십의 자리 막대 숫자, 1~9)
 *   - ones: number (일의 자리 막대 숫자, 1~9)
 *   - mult: number (곱하는 한 자리 수, 2~9)
 * 예시: { "tens": 3, "ones": 2, "mult": 5 }
 */
function drawNapierRodsW310(input) {
  const tens = Number(input.tens) || 3;
  const ones = Number(input.ones) || 2;
  const mult = Number(input.mult) || 5;
  const W = 330, H = 370;
  const cw = 32, ch = 26, x0 = 21, y0 = 10;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  for (let c = 1; c <= 9; c++) {
    const x = x0 + (c - 1) * cw;
    const isSel = (c === tens || c === ones);
    const hFill = isSel ? '#AEDDCF' : '#D9F0E9';
    s += '<rect x="' + x + '" y="' + y0 + '" width="' + cw + '" height="' + ch + '" fill="' + hFill + '" stroke="#176E5C" stroke-width="1.3"/>';
    s += '<text x="' + (x + cw / 2) + '" y="' + (y0 + 18) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">' + c + '</text>';

    for (let r = 1; r <= 9; r++) {
      const y = y0 + r * ch;
      const prod = c * r;
      const t = Math.floor(prod / 10);
      const o = prod % 10;
      const isRow = (r === mult && isSel);
      const fill = isRow ? '#AEDDCF' : '#FFFFFF';
      s += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + fill + '" stroke="#176E5C" stroke-width="1.1"/>';
      s += '<line x1="' + (x + cw) + '" y1="' + y + '" x2="' + x + '" y2="' + (y + ch) + '" stroke="#ED764B" stroke-width="1.1"/>';
      if (t > 0) {
        s += '<text x="' + (x + 8) + '" y="' + (y + 13) + '" text-anchor="middle" font-size="13" fill="#1B3A5B">' + t + '</text>';
      }
      s += '<text x="' + (x + cw - 8) + '" y="' + (y + ch - 4) + '" text-anchor="middle" font-size="13" font-weight="' + (isRow ? 'bold' : 'normal') + '" fill="' + (isRow ? '#E2553A' : '#1B3A5B') + '">' + o + '</text>';
    }
  }

  const by = 282;
  s += '<rect x="16" y="' + by + '" width="298" height="78" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
  const rx1 = 38, rx2 = 86, ry = by + 14, rw = 42, rh = 34;

  const pT = tens * mult, t1 = Math.floor(pT / 10), o1 = pT % 10;
  const pO = ones * mult, t2 = Math.floor(pO / 10), o2 = pO % 10;

  s += '<rect x="' + rx1 + '" y="' + ry + '" width="' + rw + '" height="' + rh + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
  s += '<line x1="' + (rx1 + rw) + '" y1="' + ry + '" x2="' + rx1 + '" y2="' + (ry + rh) + '" stroke="#ED764B" stroke-width="1.3"/>';
  if (t1 > 0) s += '<text x="' + (rx1 + 11) + '" y="' + (ry + 15) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="#E2553A">' + t1 + '</text>';
  s += '<text x="' + (rx1 + rw - 11) + '" y="' + (ry + rh - 5) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">' + o1 + '</text>';
  s += '<text x="' + (rx1 + rw / 2) + '" y="' + (ry + rh + 18) + '" text-anchor="middle" font-size="13" fill="#1B3A5B">' + tens + '의 막대</text>';

  s += '<rect x="' + rx2 + '" y="' + ry + '" width="' + rw + '" height="' + rh + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
  s += '<line x1="' + (rx2 + rw) + '" y1="' + ry + '" x2="' + rx2 + '" y2="' + (ry + rh) + '" stroke="#ED764B" stroke-width="1.3"/>';
  if (t2 > 0) s += '<text x="' + (rx2 + 11) + '" y="' + (ry + 15) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">' + t2 + '</text>';
  s += '<text x="' + (rx2 + rw - 11) + '" y="' + (ry + rh - 5) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="#E2553A">' + o2 + '</text>';
  s += '<text x="' + (rx2 + rw / 2) + '" y="' + (ry + rh + 18) + '" text-anchor="middle" font-size="13" fill="#1B3A5B">' + ones + '의 막대</text>';

  s += '<ellipse cx="' + (rx1 + rw - 6) + '" cy="' + (ry + rh / 2) + '" rx="28" ry="12" fill="none" stroke="#ED764B" stroke-width="1.5" stroke-dasharray="3,2" transform="rotate(-32 ' + (rx1 + rw - 6) + ' ' + (ry + rh / 2) + ')"/>';

  s += '<text x="218" y="' + (by + 28) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">&lt;' + tens + '' + ones + ' × ' + mult + '의 ' + mult + '번째 줄&gt;</text>';
  s += '<text x="218" y="' + (by + 50) + '" text-anchor="middle" font-size="14" fill="#1B3A5B">백: ㉠, 십: ㉡+㉢, 일: ㉣</text>';
  s += '<text x="218" y="' + (by + 70) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="#E2553A">⇨ ' + tens + '' + ones + ' × ' + mult + ' = ㉤</text>';

  s += '</svg>';
  return s;
}

/**
 * drawPlaceMapScaleW310(input) : 기준 거리(예: 약 500 m)가 표시된 장소 지도 그림을 그린다.
 * 필드:
 *   - centerName: string (기준 장소 이름, 예: '학교')
 *   - unitDistText: string (기준 1칸 거리 표시, 예: '약 500 m')
 *   - places: { name: string, units: number, dir: 'left'|'down'|'right' }[]
 *     (units는 centerName으로부터의 단위 거리 배수: 1, 2, 3...)
 * 예시: {
 *   "centerName": "학교",
 *   "unitDistText": "약 500 m",
 *   "places": [
 *     { "name": "우체국", "units": 1, "dir": "left" },
 *     { "name": "도서관", "units": 1, "dir": "down" },
 *     { "name": "슈퍼마켓", "units": 2, "dir": "down" },
 *     { "name": "전망대", "units": 3, "dir": "down" },
 *     { "name": "과일 가게", "units": 2, "dir": "right" }
 *   ]
 * }
 */
function drawPlaceMapScaleW310(input) {
  const centerName = input.centerName || '학교';
  const unitText = input.unitDistText || '약 500 m';
  const places = input.places || [];
  const W = 330, H = 260;
  const cx = 135, cy = 48, step = 62;

  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="8" y="8" width="' + (W - 16) + '" height="' + (H - 16) + '" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';

  function posOf(p) {
    if (p.dir === 'left') return { x: cx - p.units * step, y: cy };
    if (p.dir === 'right') return { x: cx + p.units * step, y: cy + 32 };
    return { x: cx, y: cy + p.units * step };
  }

  for (let i = 0; i < places.length; i++) {
    const pt = posOf(places[i]);
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + pt.x + '" y2="' + pt.y + '" stroke="#1B3A5B" stroke-width="2"/>';
  }

  const left1 = places.find(p => p.dir === 'left' && p.units === 1);
  if (left1) {
    const lx = cx - step;
    const my = cy + 16;
    s += '<path d="M ' + lx + ' ' + (cy + 5) + ' Q ' + ((lx + cx) / 2) + ' ' + (my + 12) + ' ' + cx + ' ' + (cy + 5) + '" fill="none" stroke="#ED764B" stroke-width="1.6" stroke-dasharray="3,2"/>';
    s += '<text x="' + ((lx + cx) / 2) + '" y="' + (my + 24) + '" text-anchor="middle" font-size="14" font-weight="bold" fill="#E2553A">' + unitText + '</text>';
  }

  s += '<rect x="' + (cx - 26) + '" y="' + (cy - 15) + '" width="52" height="26" rx="5" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#E2553A"/>';
  s += '<text x="' + cx + '" y="' + (cy - 20) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">' + centerName + '</text>';

  for (let i = 0; i < places.length; i++) {
    const p = places[i];
    const pt = posOf(p);
    s += '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="4.5" fill="#1B3A5B"/>';
    let tx = pt.x, ty = pt.y, anchor = 'middle';
    if (p.dir === 'left') {
      tx = pt.x - 8;
      ty = pt.y - 10;
      anchor = 'middle';
    } else if (p.dir === 'right') {
      tx = pt.x;
      ty = pt.y - 12;
      anchor = 'middle';
    } else {
      tx = pt.x + 12;
      ty = pt.y + 5;
      anchor = 'start';
    }
    s += '<text x="' + tx + '" y="' + ty + '" text-anchor="' + anchor + '" font-size="15" font-weight="bold" fill="#1B3A5B">' + p.name + '</text>';
  }

  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawNapierRodsW310: drawNapierRodsW310,
  drawPlaceMapScaleW310: drawPlaceMapScaleW310
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (문항 1, 2) - 3단계
  T.push({
    id: 'w31001',
    name: '수 모형으로 (몇십몇)×(몇)의 계산 과정 알기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const tens = R.int(3, 4);
      const b = R.int(4, 5);
      const onesList = [];
      for (let o = 3; o <= 8; o++) {
        if (o * b >= 10 && (tens * 10 + o) * b >= 100) onesList.push(o);
      }
      const ones = R.pick(onesList);
      const a = tens * 10 + ones;
      const onesProd = ones * b;
      const tensCount = tens * b;
      const tensProd = tensCount * 10;
      const total = a * b;

      const askType = R.int(0, 1);
      let lines, correct, wrongs, sol;
      if (askType === 0) {
        lines = [
          '(1) 일 모형의 수: [㉠] × ' + b + ' = [㉡]',
          '(2) 십 모형의 수: ' + tens + ' × ' + b + ' = [㉢](개) ⇨ [㉣]',
          '(3) ' + a + ' × ' + b + ' = [㉤]'
        ];
        correct = ones + ', ' + onesProd + ', ' + tensCount + ', ' + tensProd + ', ' + total;
        wrongs = [
          ones + ', ' + onesProd + ', ' + tensCount + ', ' + tensCount + ', ' + (onesProd + tensCount),
          tens + ', ' + tensCount + ', ' + ones + ', ' + onesProd + ', ' + total,
          ones + ', ' + (ones + b) + ', ' + tensCount + ', ' + tensProd + ', ' + (tensProd + ones + b),
          ones + ', ' + onesProd + ', ' + (tens + b) + ', ' + ((tens + b) * 10) + ', ' + ((tens + b) * 10 + onesProd),
          ones + ', ' + onesProd + ', ' + tensCount + ', ' + tensProd + ', ' + (total - 10)
        ];
        sol = '일 모형은 $' + ones + '\\times' + b + '=' + onesProd + '$이고, 십 모형은 $' + tens + '\\times' + b + '=' + tensCount + '$(개)이므로 $' + tensProd + '$을 나타낸다. 따라서 $' + a + '\\times' + b + '=' + total + '$이다.';
      } else {
        lines = [
          '• 일 모형의 수: ' + ones + ' × ' + b + ' = [㉠]',
          '• 십 모형의 수: ' + tens + ' × ' + b + ' = ' + tensCount + '(개) ⇨ [㉡]',
          '• ' + a + ' × ' + b + ' = [㉢]'
        ];
        correct = onesProd + ', ' + tensProd + ', ' + total;
        wrongs = [
          onesProd + ', ' + tensCount + ', ' + (onesProd + tensCount),
          (ones + b) + ', ' + tensProd + ', ' + (tensProd + ones + b),
          onesProd + ', ' + (tensProd - 10) + ', ' + (total - 10),
          (onesProd + 10) + ', ' + tensProd + ', ' + (total + 10),
          onesProd + ', ' + tensProd + ', ' + (total + b)
        ];
        sol = '일 모형은 $' + ones + '\\times' + b + '=' + onesProd + '$이고, 십 모형 $' + tensCount + '$개는 $' + tensProd + '$을 나타내므로 $' + a + '\\times' + b + '=' + total + '$이다.';
      }

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수 모형으로 $' + a + '\\times' + b + '$의 계산 과정을 나타낸 그림입니다. ' + (askType === 0 ? '㉠, ㉡, ㉢, ㉣, ㉤' : '㉠, ㉡, ㉢') + '에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulVisualE72H',
          input: {
            mode: 'blocksMul',
            tens: tens,
            ones: ones,
            groups: b,
            lines: lines
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 2 (문항 3) - 2단계
  T.push({
    id: 'w31002',
    name: '(몇십몇)×(몇) 세로셈 계산하기',
    pages: [3],
    level: 2,
    gen(R) {
      const tens = R.int(2, 9);
      const ones = R.int(2, 9);
      const b = R.int(2, 9);
      const a = tens * 10 + ones;
      const ans = a * b;
      return {
        question: '곱셈을 해 보세요.',
        figure: {
          tool: 'drawMulVertE72H',
          input: {
            mode: 'single',
            a: [tens, ones],
            b: b
          }
        },
        answer: ans,
        solution: '$' + a + '\\times' + b + '=' + ans + '$이다.'
      };
    }
  });

  // 묶음 3 (문항 4, 5) - 2단계
  T.push({
    id: 'w31003',
    name: '원 안의 두 수의 곱 구하기',
    pages: [4, 5],
    level: 2,
    gen(R) {
      const tens = R.int(3, 8);
      const ones = R.int(2, 9);
      const a = tens * 10 + ones;
      const b = R.int(4, 9);
      const ans = a * b;
      const color = R.pick(['보라', '파랑', '초록', '분홍', '주황']);
      return {
        question: '빈칸에 알맞은 두 수의 곱을 쓰세요.',
        figure: {
          tool: 'drawMulDiagramE72H',
          input: {
            mode: 'prodBox',
            a: a,
            b: b,
            shape: 'circle',
            color: color,
            blank: '□'
          }
        },
        answer: ans,
        solution: '두 수의 곱은 $' + a + '\\times' + b + '=' + ans + '$이다.'
      };
    }
  });

  // 묶음 4 (문항 6) - 3단계
  T.push({
    id: 'w31004',
    name: '세로셈에서 십의 자리 빈칸 구하기',
    pages: [6],
    level: 3,
    gen(R) {
      const tens = R.int(2, 8);
      const ones = R.int(2, 9);
      const b = R.int(3, 9);
      const a = tens * 10 + ones;
      const prod = a * b;
      const resDigits = String(prod).split('').map(Number);
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulVerticalE74H',
          input: {
            mode: 'single',
            boxed: true,
            a: ['□', ones],
            b: ['', b],
            res: resDigits
          }
        },
        answer: tens,
        solution: '$' + a + '\\times' + b + '=' + prod + '$이므로 □ 안에 알맞은 수는 $' + tens + '$이다.'
      };
    }
  });

  // 묶음 5 (문항 7, 8) - 4단계
  T.push({
    id: 'w31005',
    name: '네이피어의 막대를 이용하여 곱셈하기',
    pages: [7, 8],
    level: 4,
    gen(R) {
      const pairs = [];
      for (let t = 2; t <= 9; t++) {
        for (let o = 2; o <= 9; o++) {
          if (t === o) continue;
          for (let m = 3; m <= 9; m++) {
            const pT = t * m;
            const pO = o * m;
            if (pT >= 10 && pO >= 10) {
              pairs.push([t, o, m]);
            }
          }
        }
      }
      const [tens, ones, mult] = R.pick(pairs);
      const num = tens * 10 + ones;
      const pT = tens * mult;
      const pO = ones * mult;
      const hDigit = Math.floor(pT / 10);
      const tDigit1 = pT % 10;
      const tDigit2 = Math.floor(pO / 10);
      const oDigit = pO % 10;
      const total = num * mult;

      const correct = hDigit + ', ' + tDigit1 + ', ' + tDigit2 + ', ' + oDigit + ', ' + total;
      const wrongs = [
        hDigit + ', ' + tDigit2 + ', ' + tDigit1 + ', ' + oDigit + ', ' + (hDigit * 100 + (tDigit1 + tDigit2) * 10 + oDigit - 10),
        tDigit1 + ', ' + hDigit + ', ' + tDigit2 + ', ' + oDigit + ', ' + total,
        hDigit + ', ' + tDigit1 + ', ' + oDigit + ', ' + tDigit2 + ', ' + (num * mult + 9),
        (hDigit + 1) + ', ' + tDigit1 + ', ' + tDigit2 + ', ' + oDigit + ', ' + (total + 100),
        hDigit + ', ' + tDigit1 + ', ' + tDigit2 + ', ' + oDigit + ', ' + (hDigit * 100 + (tDigit1 + tDigit2) + oDigit)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '영국의 수학자 네이피어는 곱셈을 쉽게 계산할 수 있는 막대를 만들었습니다. 네이피어의 막대를 이용하여 $' + num + '$와 $' + mult + '$의 곱을 구할 때, ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawNapierRodsW310',
          input: {
            tens: tens,
            ones: ones,
            mult: mult
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + tens + '$의 막대 $' + mult + '$번째 줄은 $' + pT + '$이고, $' + ones + '$의 막대 $' + mult + '$번째 줄은 $' + pO + '$이다. 백의 자리 수는 $' + hDigit + '$, 십의 자리 수는 $' + tDigit1 + '+' + tDigit2 + '$, 일의 자리 수는 $' + oDigit + '$이므로 $' + num + '\\times' + mult + '=' + total + '$이다.'
      };
    }
  });

  // 묶음 6, 30 (문항 9, 10, 50) - 1단계
  T.push({
    id: 'w31006',
    name: 'mm 단위의 길이 읽기',
    pages: [9, 10, 50],
    level: 1,
    gen(R) {
      const mm = R.int(2, 9);
      const color = R.pick(['초록', '파랑', '분홍', '노랑', '보라']);
      const correct = mm + ' 밀리미터';
      const wrongs = [
        mm + ' 센티미터',
        mm + ' 미터',
        mm + ' 킬로미터',
        (mm * 10) + ' 밀리미터',
        (mm === 9 ? 8 : mm + 1) + ' 밀리미터'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '주어진 길이를 바르게 읽은 것을 고르세요.',
        figure: {
          tool: 'drawDiagramBoxE31H',
          input: {
            mode: 'card',
            text: mm + ' mm',
            color: color
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\text{mm}$는 밀리미터라고 읽으므로 $' + mm + '\\text{ mm}$는 ' + mm + ' 밀리미터라고 읽는다.'
      };
    }
  });

  // 묶음 7 (문항 11) - 2단계
  T.push({
    id: 'w31007',
    name: '두 가지 mm 길이 읽기',
    pages: [11],
    level: 2,
    gen(R) {
      const [a, b] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
      const correct = '(1) ' + a + ' 밀리미터, (2) ' + b + ' 밀리미터';
      const wrongs = [
        '(1) ' + a + ' 센티미터, (2) ' + b + ' 밀리미터',
        '(1) ' + a + ' 밀리미터, (2) ' + b + ' 센티미터',
        '(1) ' + a + ' 센티미터, (2) ' + b + ' 센티미터',
        '(1) ' + b + ' 밀리미터, (2) ' + a + ' 밀리미터',
        '(1) ' + a + ' 미터, (2) ' + b + ' 미터'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '(1)과 (2)의 길이를 바르게 읽은 것을 고르세요.\n(1) $' + a + '\\text{ mm}$    (2) $' + b + '\\text{ mm}$',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\text{mm}$는 밀리미터라고 읽으므로 (1)은 ' + a + ' 밀리미터, (2)는 ' + b + ' 밀리미터이다.'
      };
    }
  });

  // 묶음 8 (문항 12, 13, 14) - 2단계
  T.push({
    id: 'w31008',
    name: '몇 cm 몇 mm 읽기',
    pages: [12, 13, 14],
    level: 2,
    gen(R) {
      const cm = R.int(2, 9);
      const mm = R.int(1, 9);
      const correct = cm + ' 센티미터 ' + mm + ' 밀리미터';
      const wrongs = [...new Set([
        cm + ' 밀리미터 ' + mm + ' 센티미터',
        cm + ' 미터 ' + mm + ' 밀리미터',
        cm + ' 센티미터 ' + mm + ' 미터',
        (cm * 10 + mm) + ' 센티미터',
        mm + ' 센티미터 ' + cm + ' 밀리미터'
      ])].filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '주어진 길이를 바르게 읽은 것을 고르세요.',
        figure: {
          tool: 'drawMathBoxE13H',
          input: {
            mode: 'singleBox',
            text: cm + ' cm ' + mm + ' mm'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + cm + '\\text{ cm } ' + mm + '\\text{ mm}$는 ' + cm + ' 센티미터 ' + mm + ' 밀리미터라고 읽는다.'
      };
    }
  });

  // 묶음 9 (문항 15, 16) - 3단계
  T.push({
    id: 'w31009',
    name: '자로 물건의 길이를 몇 cm 몇 mm와 몇 mm로 나타내기',
    pages: [15, 16],
    level: 3,
    gen(R) {
      const kind = R.pick(['못', '막대', '연필', '크레파스', '클립']);
      const color = R.pick(['초록', '주황', '파랑', '분홍', '보라']);
      const cm = R.int(2, 8);
      const mm = R.int(1, 9);
      const lenMm = cm * 10 + mm;
      const maxCm = cm + 2;

      const correct = '(1) $' + cm + '\\text{ cm } ' + mm + '\\text{ mm}$, (2) $' + lenMm + '\\text{ mm}$';
      const wrongs = [
        '(1) $' + cm + '\\text{ cm } ' + mm + '\\text{ mm}$, (2) $' + (cm * 100 + mm) + '\\text{ mm}$',
        '(1) $' + mm + '\\text{ cm } ' + cm + '\\text{ mm}$, (2) $' + (mm * 10 + cm) + '\\text{ mm}$',
        '(1) $' + (cm + 1) + '\\text{ cm } ' + mm + '\\text{ mm}$, (2) $' + ((cm + 1) * 10 + mm) + '\\text{ mm}$',
        '(1) $' + cm + '\\text{ cm } ' + (10 - mm) + '\\text{ mm}$, (2) $' + (cm * 10 + 10 - mm) + '\\text{ mm}$',
        '(1) $' + cm + '\\text{ cm } ' + mm + '\\text{ mm}$, (2) $' + (cm + mm) + '\\text{ mm}$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 (1)과 (2)에 알맞은 길이를 차례로 짝 지은 것을 고르세요.\n(1) ' + kind + '의 길이는 몇 $\\text{cm}$ 몇 $\\text{mm}$입니까?\n(2) ' + kind + '의 길이는 몇 $\\text{mm}$입니까?',
        figure: {
          tool: 'drawRulerMmE76H',
          input: {
            kind: kind,
            color: color,
            startMm: 0,
            lenMm: lenMm,
            maxCm: maxCm,
            dashed: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: kind + '의 한쪽 끝이 눈금 $0$에 맞춰져 있고 다른 쪽 끝이 $' + cm + '\\text{ cm}$에서 작은 눈금 $' + mm + '$칸 더 갔으므로 $' + cm + '\\text{ cm } ' + mm + '\\text{ mm}$이고, $' + lenMm + '\\text{ mm}$이다.'
      };
    }
  });

  // 묶음 10 (문항 17, 18, 19, 20) - 4단계
  T.push({
    id: 'w31010',
    name: '자의 눈금 중간에 놓인 물건의 길이 재기',
    pages: [17, 18, 19, 20],
    level: 4,
    gen(R) {
      const kind = R.pick(['클립', '연필', '크레파스', '막대', '못']);
      const color = R.pick(['노랑', '파랑', '분홍', '초록', '주황']);
      const startCm = R.int(1, 3);
      const startMm = startCm * 10;
      const cm = R.int(2, 6);
      const mm = R.int(1, 9);
      const lenMm = cm * 10 + mm;
      const maxCm = startCm + cm + 2;

      const correct = '$' + cm + '\\text{ cm } ' + mm + '\\text{ mm}$';
      const wrongs = [
        '$' + (startCm + cm) + '\\text{ cm } ' + mm + '\\text{ mm}$',
        '$' + cm + '\\text{ cm } ' + (10 - mm) + '\\text{ mm}$',
        '$' + (cm + 1) + '\\text{ cm } ' + mm + '\\text{ mm}$',
        '$' + (cm - 1) + '\\text{ cm } ' + mm + '\\text{ mm}$',
        '$' + mm + '\\text{ cm } ' + cm + '\\text{ mm}$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: kind + '의 길이는 몇 $\\text{cm}$ 몇 $\\text{mm}$인지 고르세요.',
        figure: {
          tool: 'drawRulerMmE76H',
          input: {
            kind: kind,
            color: color,
            startMm: startMm,
            lenMm: lenMm,
            maxCm: maxCm,
            dashed: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '눈금 $' + startCm + '\\text{ cm}$부터 $' + (startCm + cm) + '\\text{ cm } ' + mm + '\\text{ mm}$까지이므로 ' + kind + '의 길이는 $' + cm + '\\text{ cm } ' + mm + '\\text{ mm}$이다.'
      };
    }
  });

  // 묶음 11 (문항 21, 22) - 3단계
  T.push({
    id: 'w31011',
    name: 'cm와 mm의 관계를 잘못 나타낸 것 찾기',
    pages: [21, 22],
    level: 3,
    gen(R) {
      const nums = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 3);
      const a = nums[0], b = nums[1], c = nums[2];
      const wrongIdx = R.int(1, 3);
      const typeWrong = R.int(0, 1);

      const line0 = '가. 10 mm = 1 cm';
      const line1 = (wrongIdx === 1)
        ? (typeWrong === 0 ? '나. ' + (a * 10) + ' mm = ' + (a * 100) + ' cm' : '나. ' + (a * 100) + ' mm = ' + a + ' cm')
        : '나. ' + (a * 10) + ' mm = ' + a + ' cm';
      const line2 = (wrongIdx === 2)
        ? '다. ' + b + ' cm = ' + (b * 100) + ' mm'
        : '다. ' + b + ' cm = ' + (b * 10) + ' mm';
      const line3 = (wrongIdx === 3)
        ? (typeWrong === 0 ? '라. ' + (c * 100) + ' mm = ' + c + ' cm' : '라. ' + (c * 10) + ' mm = ' + (c * 100) + ' cm')
        : '라. ' + (c * 100) + ' mm = ' + (c * 10) + ' cm';
      const line4 = '마. ' + (a + 1) + ' cm = ' + ((a + 1) * 10) + ' mm';

      const labels = ['가', '나', '다', '라', '마'];
      const correct = labels[wrongIdx];
      const wrongs = labels.filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);

      let sol = '';
      if (wrongIdx === 1) {
        sol = '$10\\text{ mm}=1\\text{ cm}$이므로 $' + (typeWrong === 0 ? (a * 10) + '\\text{ mm}=' + a + '\\text{ cm}' : (a * 100) + '\\text{ mm}=' + (a * 10) + '\\text{ cm}') + '$이다.';
      } else if (wrongIdx === 2) {
        sol = '$1\\text{ cm}=10\\text{ mm}$이므로 $' + b + '\\text{ cm}=' + (b * 10) + '\\text{ mm}$이다.';
      } else {
        sol = '$10\\text{ mm}=1\\text{ cm}$이므로 $' + (typeWrong === 0 ? (c * 100) + '\\text{ mm}=' + (c * 10) + '\\text{ cm}' : (c * 10) + '\\text{ mm}=' + c + '\\text{ cm}') + '$이다.';
      }

      return {
        question: '다음 중 길이를 잘못 나타낸 것을 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawInfoBoxE34H',
          input: {
            lines: [line0, line1, line2, line3, line4]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 12 (문항 23, 24) - 2단계
  T.push({
    id: 'w31012',
    name: '몇 km 몇 m 읽기',
    pages: [23, 24],
    level: 2,
    gen(R) {
      const km = R.int(1, 9);
      const m = R.int(1, 9) * 100;
      const correct = km + ' 킬로미터 ' + m + ' 미터';
      const wrongs = [
        km + ' 미터 ' + m + ' 킬로미터',
        km + ' 킬로미터 ' + m + ' 센티미터',
        km + ' 센티미터 ' + m + ' 미터',
        (km * 1000 + m) + ' 킬로미터',
        km + ' 킬로미터 ' + (m / 10) + ' 미터'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '주어진 길이를 바르게 읽은 것을 고르세요.',
        figure: {
          tool: 'drawMathBoxE13H',
          input: {
            mode: 'singleBox',
            text: km + ' km ' + m + ' m'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + km + '\\text{ km } ' + m + '\\text{ m}$는 ' + km + ' 킬로미터 ' + m + ' 미터라고 읽는다.'
      };
    }
  });

  // 묶음 13 (문항 25) - 4단계
  T.push({
    id: 'w31013',
    name: '그림을 보고 두 장소 사이의 거리를 몇 km 몇 m와 몇 m로 나타내기',
    pages: [25],
    level: 4,
    gen(R) {
      const name = R.pick(['재영', '민수', '수아', '지호', '하은']);
      const house = name + (H.josa(name, '이가') === '이' ? '이네' : '네');
      const dest = R.pick(['학교', '도서관', '공원', '박물관', '우체국']);
      const km = R.int(1, 7);
      const m = R.int(1, 9) * 100;
      const totalM = km * 1000 + m;

      const correct = '(1) $' + km + '\\text{ km } ' + m + '\\text{ m}$, (2) $' + totalM + '\\text{ m}$';
      const wrongs = [
        '(1) $' + km + '\\text{ km } ' + m + '\\text{ m}$, (2) $' + (km * 100 + m) + '\\text{ m}$',
        '(1) $' + (m / 100) + '\\text{ km } ' + (km * 100) + '\\text{ m}$, (2) $' + totalM + '\\text{ m}$',
        '(1) $' + km + '\\text{ km } ' + m + '\\text{ m}$, (2) $' + (km * 1000 + m / 10) + '\\text{ m}$',
        '(1) $' + (km + 1) + '\\text{ km } ' + m + '\\text{ m}$, (2) $' + ((km + 1) * 1000 + m) + '\\text{ m}$',
        '(1) $' + km + '\\text{ km } ' + (m + 100) + '\\text{ m}$, (2) $' + (totalM + 100) + '\\text{ m}$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 (1)과 (2)에 알맞은 거리를 차례로 짝 지은 것을 고르세요.\n(1) ' + house + ' 집에서 ' + dest + '까지의 거리는 몇 $\\text{km}$ 몇 $\\text{m}$입니까?\n(2) ' + house + ' 집에서 ' + dest + '까지의 거리는 몇 $\\text{m}$입니까?',
        figure: {
          tool: 'drawRouteMapE76H',
          input: {
            mode: 'line',
            leftName: house + ' 집',
            rightName: dest,
            d1: km + ' km',
            d2: m + ' m'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + km + '\\text{ km}$보다 $' + m + '\\text{ m}$ 더 먼 거리이므로 $' + km + '\\text{ km } ' + m + '\\text{ m}$이고, $1\\text{ km}=1000\\text{ m}$이므로 $' + totalM + '\\text{ m}$이다.'
      };
    }
  });

  // 묶음 14 (문항 26) - 2단계
  T.push({
    id: 'w31014',
    name: '몇천몇백 m를 몇 km 몇 m로 나타내기 (거리 그림)',
    pages: [26],
    level: 2,
    gen(R) {
      const pairs = [
        ['학교', '집'],
        ['도서관', '공원'],
        ['학교', '우체국'],
        ['병원', '마트'],
        ['우체국', '공원']
      ];
      const [p1, p2] = R.pick(pairs);
      const km = R.int(1, 8);
      const m = R.int(1, 9) * 100;
      const totalM = km * 1000 + m;

      const correct = '$' + km + '\\text{ km } ' + m + '\\text{ m}$';
      const wrongs = [
        '$' + (m / 100) + '\\text{ km } ' + (km * 100) + '\\text{ m}$',
        '$' + km + '\\text{ km } ' + (m / 10) + '\\text{ m}$',
        '$' + (km * 10) + '\\text{ km } ' + m + '\\text{ m}$',
        '$' + (km + 1) + '\\text{ km } ' + m + '\\text{ m}$',
        '$' + km + '\\text{ km } ' + (1000 - m) + '\\text{ m}$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: p1 + '에서 ' + p2 + '까지의 거리는 몇 $\\text{km}$ 몇 $\\text{m}$인지 고르세요.',
        figure: {
          tool: 'drawMapRouteE77H',
          input: {
            mode: 'lineRoute',
            places: [
              { name: p1, icon: p1 },
              { name: p2, icon: p2 }
            ],
            arcs: [
              { from: 0, to: 1, label: totalM + ' m', side: 'top' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$1000\\text{ m}=1\\text{ km}$이므로 $' + totalM + '\\text{ m}=' + km + '\\text{ km } ' + m + '\\text{ m}$이다.'
      };
    }
  });

  // 묶음 15, 16 (문항 27, 28) - 2단계
  T.push({
    id: 'w31015',
    name: '몇 km를 몇천 m로, 몇천 m를 몇 km로 바꾸기',
    pages: [27, 28],
    level: 2,
    gen(R) {
      const [a, b] = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 2);
      const order = R.int(0, 1);
      let qText, ans1, ans2, sol;
      if (order === 0) {
        ans1 = a * 1000;
        ans2 = b;
        qText = '(1) $' + a + '\\text{ km}=$ ㉠ $\\text{m}$\n(2) $' + (b * 1000) + '\\text{ m}=$ ㉡ $\\text{km}$';
        sol = '$1\\text{ km}=1000\\text{ m}$이므로 $' + a + '\\text{ km}=' + ans1 + '\\text{ m}$이고, $' + (b * 1000) + '\\text{ m}=' + ans2 + '\\text{ km}$이다.';
      } else {
        ans1 = a;
        ans2 = b * 1000;
        qText = '(1) $' + (a * 1000) + '\\text{ m}=$ ㉠ $\\text{km}$\n(2) $' + b + '\\text{ km}=$ ㉡ $\\text{m}$';
        sol = '$1000\\text{ m}=1\\text{ km}$이므로 $' + (a * 1000) + '\\text{ m}=' + ans1 + '\\text{ km}$이고, $' + b + '\\text{ km}=' + ans2 + '\\text{ m}$이다.';
      }

      const correct = ans1 + ', ' + ans2;
      const wrongs = [
        (order === 0 ? a * 100 : a * 10) + ', ' + ans2,
        ans1 + ', ' + (order === 0 ? b * 10 : b * 100),
        (order === 0 ? a * 100 : a * 10) + ', ' + (order === 0 ? b * 10 : b * 100),
        ans2 + ', ' + ans1,
        (order === 0 ? (a + 1) * 1000 : a + 1) + ', ' + ans2
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n' + qText,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 17 (문항 29) - 3단계
  T.push({
    id: 'w31016',
    name: 'mm를 cm와 mm로, m를 km와 m로 바꾸기 (3단계)',
    pages: [29],
    level: 3,
    gen(R) {
      const cm = R.int(1, 8) * 10;
      const mm = R.int(1, 9);
      const totalMm = cm * 10 + mm;
      const km = R.int(1, 8);
      const m = R.int(11, 99) * 10;
      const totalM = km * 1000 + m;

      const correct = cm + ', ' + mm + ', ' + km + ', ' + m;
      const wrongs = [
        (cm / 10) + ', ' + mm + ', ' + km + ', ' + m,
        cm + ', ' + mm + ', ' + (km * 10) + ', ' + (m % 100),
        (cm / 10) + ', ' + mm + ', ' + (km * 10 + Math.floor(m / 100)) + ', ' + (m % 100),
        mm + ', ' + cm + ', ' + km + ', ' + m,
        cm + ', ' + (mm * 10) + ', ' + km + ', ' + (m / 10)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) $' + totalMm + '\\text{ mm}=$ ㉠ $\\text{cm}$ ㉡ $\\text{mm}$\n(2) $' + totalM + '\\text{ m}=$ ㉢ $\\text{km}$ ㉣ $\\text{m}$',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$10\\text{ mm}=1\\text{ cm}$이므로 $' + totalMm + '\\text{ mm}=' + cm + '\\text{ cm } ' + mm + '\\text{ mm}$이고, $1000\\text{ m}=1\\text{ km}$이므로 $' + totalM + '\\text{ m}=' + km + '\\text{ km } ' + m + '\\text{ m}$이다.'
      };
    }
  });

  // 묶음 18 (문항 30) - 3단계
  T.push({
    id: 'w31017',
    name: '몇 km 몇 m와 몇 m의 단위 바꾸기 (3단계)',
    pages: [30],
    level: 3,
    gen(R) {
      const km1 = R.int(1, 8);
      const m1 = R.int(11, 99) * 10;
      const totalM1 = km1 * 1000 + m1;

      const km2 = R.int(1, 9);
      const m2 = R.int(11, 99);
      const totalM2 = km2 * 1000 + m2;

      const correct = totalM1 + ', ' + km2 + ', ' + m2;
      const wrongs = [
        (km1 * 100 + m1) + ', ' + km2 + ', ' + m2,
        totalM1 + ', ' + (km2 * 10) + ', ' + m2,
        totalM1 + ', ' + km2 + ', ' + (m2 * 10),
        (km1 * 100 + m1) + ', ' + km2 + ', ' + (m2 * 10),
        (totalM1 + 100) + ', ' + km2 + ', ' + m2
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) $' + km1 + '\\text{ km } ' + m1 + '\\text{ m}=$ ㉠ $\\text{m}$\n(2) $' + totalM2 + '\\text{ m}=$ ㉡ $\\text{km}$ ㉢ $\\text{m}$',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + km1 + '\\text{ km } ' + m1 + '\\text{ m}=' + totalM1 + '\\text{ m}$이고, $' + totalM2 + '\\text{ m}=' + km2 + '\\text{ km } ' + m2 + '\\text{ m}$이다.'
      };
    }
  });

  // 묶음 19-1 (문항 31, 32, 33) - 2단계
  T.push({
    id: 'w31018',
    name: 'mm를 cm와 mm로, m를 km와 m로 바꾸기 (2단계)',
    pages: [31, 32, 33],
    level: 2,
    gen(R) {
      const cm = R.int(2, 9) * 10;
      const mm = R.int(1, 9);
      const totalMm = cm * 10 + mm;
      const km = R.int(1, 7);
      const m = R.int(11, 89) * 10;
      const totalM = km * 1000 + m;

      const correct = cm + ', ' + mm + ', ' + km + ', ' + m;
      const wrongs = [
        (cm / 10) + ', ' + mm + ', ' + km + ', ' + m,
        cm + ', ' + mm + ', ' + (km * 10) + ', ' + (m % 100),
        (cm / 10) + ', ' + mm + ', ' + (km * 10 + Math.floor(m / 100)) + ', ' + (m % 100),
        mm + ', ' + cm + ', ' + km + ', ' + m,
        cm + ', ' + (mm * 10) + ', ' + km + ', ' + (m / 10)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) $' + totalMm + '\\text{ mm}=$ ㉠ $\\text{cm}$ ㉡ $\\text{mm}$\n(2) $' + totalM + '\\text{ m}=$ ㉢ $\\text{km}$ ㉣ $\\text{m}$',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$10\\text{ mm}=1\\text{ cm}$이므로 $' + totalMm + '\\text{ mm}=' + cm + '\\text{ cm } ' + mm + '\\text{ mm}$이고, $1000\\text{ m}=1\\text{ km}$이므로 $' + totalM + '\\text{ m}=' + km + '\\text{ km } ' + m + '\\text{ m}$이다.'
      };
    }
  });

  // 묶음 19-2 (문항 34) - 2단계
  T.push({
    id: 'w31019',
    name: '몇십몇 mm를 cm와 mm로, 몇 km 몇백 m를 m로 바꾸기',
    pages: [34],
    level: 2,
    gen(R) {
      const cm = R.int(2, 9);
      const mm = R.int(1, 9);
      const totalMm = cm * 10 + mm;
      const km = R.int(1, 9);
      const m = R.int(1, 9) * 100;
      const totalM = km * 1000 + m;

      const correct = cm + ', ' + mm + ', ' + totalM;
      const wrongs = [
        cm + ', ' + mm + ', ' + (km * 100 + m),
        mm + ', ' + cm + ', ' + totalM,
        (cm * 10) + ', ' + mm + ', ' + totalM,
        cm + ', ' + (mm * 10) + ', ' + (km * 100 + m),
        cm + ', ' + mm + ', ' + (km * 1000 + m / 10)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) $' + totalMm + '\\text{ mm}=$ ㉠ $\\text{cm}$ ㉡ $\\text{mm}$\n(2) $' + km + '\\text{ km } ' + m + '\\text{ m}=$ ㉢ $\\text{m}$',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + totalMm + '\\text{ mm}=' + cm + '\\text{ cm } ' + mm + '\\text{ mm}$이고, $' + km + '\\text{ km } ' + m + '\\text{ m}=' + totalM + '\\text{ m}$이다.'
      };
    }
  });

  // 묶음 20, 21 (문항 35, 36) - 2단계
  T.push({
    id: 'w31020',
    name: '몇 km 몇 m와 몇 m의 단위 바꾸기 (2단계)',
    pages: [35, 36],
    level: 2,
    gen(R) {
      const order = R.int(0, 1);
      const km1 = R.int(1, 9);
      const m1 = R.int(1, 9) * 100;
      const totalM1 = km1 * 1000 + m1;

      const km2 = R.int(1, 9);
      const m2 = order === 0 ? R.int(1, 9) * 10 : R.int(11, 99) * 10;
      const totalM2 = km2 * 1000 + m2;

      let qText, correct, wrongs, sol;
      if (order === 0) {
        qText = '(1) $' + totalM1 + '\\text{ m}=$ ㉠ $\\text{km}$ ㉡ $\\text{m}$\n(2) $' + km2 + '\\text{ km } ' + m2 + '\\text{ m}=$ ㉢ $\\text{m}$';
        correct = km1 + ', ' + m1 + ', ' + totalM2;
        wrongs = [
          km1 + ', ' + m1 + ', ' + (km2 * 1000 + m2 * 10),
          km1 + ', ' + (m1 / 10) + ', ' + totalM2,
          (km1 * 10) + ', ' + m1 + ', ' + (km2 * 100 + m2),
          km1 + ', ' + m1 + ', ' + (km2 * 100 + m2),
          (m1 / 100) + ', ' + (km1 * 100) + ', ' + totalM2
        ];
        sol = '$' + totalM1 + '\\text{ m}=' + km1 + '\\text{ km } ' + m1 + '\\text{ m}$이고, $' + km2 + '\\text{ km } ' + m2 + '\\text{ m}=' + totalM2 + '\\text{ m}$이다.';
      } else {
        qText = '(1) $' + km1 + '\\text{ km } ' + m1 + '\\text{ m}=$ ㉠ $\\text{m}$\n(2) $' + totalM2 + '\\text{ m}=$ ㉡ $\\text{km}$ ㉢ $\\text{m}$';
        correct = totalM1 + ', ' + km2 + ', ' + m2;
        wrongs = [
          (km1 * 100 + m1) + ', ' + km2 + ', ' + m2,
          totalM1 + ', ' + (km2 * 10) + ', ' + (m2 % 100),
          totalM1 + ', ' + km2 + ', ' + (m2 / 10),
          (km1 * 100 + m1) + ', ' + km2 + ', ' + (m2 / 10),
          (totalM1 + 100) + ', ' + km2 + ', ' + m2
        ];
        sol = '$' + km1 + '\\text{ km } ' + m1 + '\\text{ m}=' + totalM1 + '\\text{ m}$이고, $' + totalM2 + '\\text{ m}=' + km2 + '\\text{ km } ' + m2 + '\\text{ m}$이다.';
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n' + qText,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 22 (문항 37) - 3단계
  T.push({
    id: 'w31021',
    name: '문장제에서 몇 km 몇백 m를 m로 바꾸기',
    pages: [37],
    level: 3,
    gen(R) {
      const name = R.pick(['한규', '서연', '민준', '지우', '하준', '수아']);
      const act = R.pick(['뛰었습니다', '걸었습니다', '자전거를 탔습니다']);
      const actShort = act === '뛰었습니다' ? '뛴' : act === '걸었습니다' ? '걸은' : '자전거를 탄';
      const km = R.int(1, 6);
      const m = R.int(1, 9) * 100;
      const ans = km * 1000 + m;
      return {
        question: name + H.josa(name, '은는') + ' 아침에 $' + km + '\\text{ km } ' + m + '\\text{ m}$를 ' + act + '. ' + name + H.josa(name, '이가') + ' ' + actShort + ' 거리는 몇 $\\text{m}$인지 쓰세요.',
        answer: ans,
        solution: '$1\\text{ km}=1000\\text{ m}$이므로 $' + km + '\\text{ km } ' + m + '\\text{ m}=' + ans + '\\text{ m}$이다.'
      };
    }
  });

  // 묶음 23 (문항 38) - 2단계
  T.push({
    id: 'w31022',
    name: '문장제에서 몇천몇백몇십 m를 몇 km 몇 m로 바꾸기',
    pages: [38],
    level: 2,
    gen(R) {
      const places = [
        ['산 입구', '정상'],
        ['마을 입구', '호수'],
        ['학교', '박물관'],
        ['집', '할머니 댁'],
        ['기차역', '수목원']
      ];
      const [p1, p2] = R.pick(places);
      const km = R.int(1, 7);
      const m = R.int(11, 99) * 10;
      const totalM = km * 1000 + m;

      const correct = '$' + km + '\\text{ km } ' + m + '\\text{ m}$';
      const wrongs = [
        '$' + (km * 10 + Math.floor(m / 100)) + '\\text{ km } ' + (m % 100) + '\\text{ m}$',
        '$' + km + '\\text{ km } ' + (m / 10) + '\\text{ m}$',
        '$' + (Math.floor(m / 100)) + '\\text{ km } ' + (km * 100 + (m % 100)) + '\\text{ m}$',
        '$' + (km + 1) + '\\text{ km } ' + m + '\\text{ m}$',
        '$' + km + '\\text{ km } ' + (m + 10) + '\\text{ m}$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: p1 + '에서 ' + p2 + '까지의 거리는 $' + totalM + '\\text{ m}$입니다. 이 거리를 몇 $\\text{km}$ 몇 $\\text{m}$로 나타낸 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$1000\\text{ m}=1\\text{ km}$이므로 $' + totalM + '\\text{ m}=' + km + '\\text{ km } ' + m + '\\text{ m}$이다.'
      };
    }
  });

  // 묶음 24 (문항 39, 40) - 3단계
  T.push({
    id: 'w31023',
    name: '네 가지 길이의 크기를 비교하여 긴 것부터 차례로 나열하기',
    pages: [39, 40],
    level: 3,
    gen(R) {
      const baseKm = R.int(2, 9);
      const type = R.int(0, 1);
      let items;
      if (type === 0) {
        const d1 = R.int(2, 9) * 10;
        const d2 = R.int(2, 9);
        const h = R.int(2, 9) * 100;
        items = [
          { val: baseKm * 1000 + d1, text: baseKm + ' km ' + d1 + ' m' },
          { val: baseKm * 1000, text: baseKm + ' km' },
          { val: baseKm * 1000 + h, text: (baseKm * 1000 + h) + ' m' },
          { val: baseKm * 1000 + d2, text: baseKm + ' km ' + d2 + ' m' }
        ];
      } else {
        const d1 = R.int(1, 5) * 10;
        const m1 = R.int(5, 9) * 100 + R.int(2, 8) * 10;
        const m2 = m1 - R.int(2, 7) * 10 - R.int(1, 9);
        items = [
          { val: baseKm * 1000 + d1, text: baseKm + ' km ' + d1 + ' m' },
          { val: baseKm * 1000 + m1, text: (baseKm * 1000 + m1) + ' m' },
          { val: (baseKm + 1) * 1000, text: (baseKm + 1) + ' km' },
          { val: baseKm * 1000 + m2, text: (baseKm * 1000 + m2) + ' m' }
        ];
      }

      const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
      const labeled = items.map((it, idx) => ({
        label: labels[idx],
        val: it.val,
        text: it.text
      }));

      const sorted = labeled.slice().sort((a, b) => b.val - a.val);
      const correct = sorted.map(x => x.label).join(', ');
      const rev = sorted.slice().reverse().map(x => x.label).join(', ');
      const w1 = [sorted[0].label, sorted[2].label, sorted[1].label, sorted[3].label].join(', ');
      const w2 = [sorted[1].label, sorted[0].label, sorted[2].label, sorted[3].label].join(', ');
      const w3 = [sorted[0].label, sorted[1].label, sorted[3].label, sorted[2].label].join(', ');
      const w4 = [sorted[2].label, sorted[0].label, sorted[1].label, sorted[3].label].join(', ');

      const ch = H.choices(R, correct, [rev, w1, w2, w3, w4]);
      const lines = labeled.map(x => x.label + '. ' + x.text);

      return {
        question: '길이가 긴 것부터 차례로 기호를 바르게 나열한 것을 고르세요.',
        figure: {
          tool: 'drawClockBoxE24H',
          input: {
            lines: lines,
            cols: 2
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '단위를 $\\text{m}$로 통일하면 ㄱ은 $' + labeled[0].val + '\\text{ m}$, ㄴ은 $' + labeled[1].val + '\\text{ m}$, ㄷ은 $' + labeled[2].val + '\\text{ m}$, ㄹ은 $' + labeled[3].val + '\\text{ m}$이므로 긴 것부터 차례로 쓰면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 25 (문항 41, 42, 43, 44) - 2단계
  T.push({
    id: 'w31024',
    name: '길이에 알맞은 단위(km, m) 고르기',
    pages: [41, 42, 43, 44],
    level: 2,
    gen(R) {
      const mPool = [
        { desc: '교실의 긴 쪽의 길이는 약', num: 9, unit: 'm' },
        { desc: '설악산의 높이는 약', num: 1700, unit: 'm' },
        { desc: '어느 건물의 높이는 약', num: 30, unit: 'm' },
        { desc: '소나무의 높이는 약', num: 6, unit: 'm' },
        { desc: '학교 운동장의 가로 길이는 약', num: 100, unit: 'm' },
        { desc: '수영장의 길이는 약', num: 50, unit: 'm' }
      ];
      const kmPool = [
        { desc: '서울에서 부산까지의 거리는 약', num: 400, unit: 'km' },
        { desc: '백두대간의 길이는 약', num: 1400, unit: 'km' },
        { desc: '서울에서 대전까지의 거리는 약', num: 161, unit: 'km' },
        { desc: '마라톤 전체 코스의 길이는 약', num: 42, unit: 'km' },
        { desc: '한강의 전체 길이는 약', num: 514, unit: 'km' }
      ];

      const count = R.pick([2, 3]);
      let picked;
      if (count === 2) {
        picked = R.shuffle([R.pick(mPool), R.pick(kmPool)]);
        const u1 = picked[0].unit, u2 = picked[1].unit;
        const correct = '㉠ $\\text{' + u1 + '}$, ㉡ $\\text{' + u2 + '}$';
        const wrongs = [
          '㉠ $\\text{m}$, ㉡ $\\text{m}$',
          '㉠ $\\text{km}$, ㉡ $\\text{km}$',
          '㉠ $\\text{' + u2 + '}$, ㉡ $\\text{' + u1 + '}$',
          '㉠ $\\text{cm}$, ㉡ $\\text{' + u2 + '}$',
          '㉠ $\\text{' + u1 + '}$, ㉡ $\\text{cm}$'
        ].filter(x => x !== correct);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '㉠, ㉡에 $\\text{km}$와 $\\text{m}$ 중 알맞은 단위를 차례로 짝 지은 것을 고르세요.\n(1) ' + picked[0].desc + ' $' + picked[0].num + '$ ㉠입니다.\n(2) ' + picked[1].desc + ' $' + picked[1].num + '$ ㉡입니다.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '(1)은 $\\text{' + u1 + '}$, (2)는 $\\text{' + u2 + '}$가 알맞다.'
        };
      } else {
        const m2 = R.sample(mPool, 2);
        const k1 = R.pick(kmPool);
        picked = [m2[0], k1, m2[1]];
        const u1 = picked[0].unit, u2 = picked[1].unit, u3 = picked[2].unit;
        const correct = '㉠ $\\text{' + u1 + '}$, ㉡ $\\text{' + u2 + '}$, ㉢ $\\text{' + u3 + '}$';
        const wrongs = [
          '㉠ $\\text{m}$, ㉡ $\\text{m}$, ㉢ $\\text{km}$',
          '㉠ $\\text{km}$, ㉡ $\\text{km}$, ㉢ $\\text{m}$',
          '㉠ $\\text{km}$, ㉡ $\\text{m}$, ㉢ $\\text{m}$',
          '㉠ $\\text{m}$, ㉡ $\\text{km}$, ㉢ $\\text{km}$',
          '㉠ $\\text{km}$, ㉡ $\\text{m}$, ㉢ $\\text{km}$'
        ].filter(x => x !== correct);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '㉠, ㉡, ㉢에 $\\text{km}$와 $\\text{m}$ 중 알맞은 단위를 차례로 짝 지은 것을 고르세요.\n(1) ' + picked[0].desc + ' $' + picked[0].num + '$ ㉠입니다.\n(2) ' + picked[1].desc + ' $' + picked[1].num + '$ ㉡입니다.\n(3) ' + picked[2].desc + ' $' + picked[2].num + '$ ㉢입니다.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '(1)은 $\\text{' + u1 + '}$, (2)는 $\\text{' + u2 + '}$, (3)은 $\\text{' + u3 + '}$가 알맞다.'
        };
      }
    }
  });

  // 묶음 26 (문항 45) - 3단계
  T.push({
    id: 'w31025',
    name: '길이가 1 km보다 긴 것 모두 찾기',
    pages: [45],
    level: 3,
    gen(R) {
      const shortList = [
        '내 방에서 화장실까지의 거리',
        '교실의 앞문에서 뒷문까지의 거리',
        '우리 집 거실의 긴 쪽의 길이',
        '학교 복도의 길이',
        '필통의 긴 쪽의 길이'
      ];
      const longList = [
        '자동차로 2시간 동안 갈 수 있는 거리',
        '서울에서 대전까지의 거리',
        '기차로 1시간 동안 갈 수 있는 거리',
        '서울에서 강릉까지의 거리',
        '고속버스로 3시간 동안 달린 거리'
      ];
      const s2 = R.sample(shortList, 2);
      const l2 = R.sample(longList, 2);

      const orderIdx = R.pick([
        [0, 1, 0, 1], // ㄱ:short, ㄴ:long, ㄷ:short, ㄹ:long -> ㄴ, ㄹ
        [1, 0, 1, 0], // ㄱ, ㄷ
        [0, 1, 1, 0], // ㄴ, ㄷ
        [1, 0, 0, 1]  // ㄱ, ㄹ
      ]);
      let si = 0, li = 0;
      const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
      const lines = [];
      const longLabels = [];
      for (let i = 0; i < 4; i++) {
        if (orderIdx[i] === 0) {
          lines.push(labels[i] + '. ' + s2[si++]);
        } else {
          lines.push(labels[i] + '. ' + l2[li++]);
          longLabels.push(labels[i]);
        }
      }

      const correct = longLabels.join(', ');
      const allPairs = ['ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄱ, ㄹ', 'ㄴ, ㄷ', 'ㄴ, ㄹ', 'ㄷ, ㄹ'];
      const wrongs = allPairs.filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '길이가 $1\\text{ km}$보다 긴 것을 모두 찾아 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawInfoBoxE34H',
          input: {
            lines: lines
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '길이가 $1\\text{ km}$보다 긴 것은 ' + correct + '이다.'
      };
    }
  });

  // 묶음 27 (문항 46) - 2단계
  T.push({
    id: 'w31026',
    name: '길이가 1 cm보다 짧은 것 찾기',
    pages: [46],
    level: 2,
    gen(R) {
      const longItems = [
        '빨대의 길이',
        '지우개의 길이',
        '연필의 길이',
        '필통의 길이',
        '공책의 긴 쪽의 길이',
        '크레파스의 길이',
        '숟가락의 길이'
      ];
      const shortItems = [
        '쌀 한 톨의 길이',
        '개미의 몸길이',
        '참깨 한 알의 길이',
        '샤프심의 굵기'
      ];

      const l3 = R.sample(longItems, 3);
      const s1 = R.pick(shortItems);
      const ansIdx = R.int(0, 3);
      const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
      const lines = [];
      let li = 0;
      for (let i = 0; i < 4; i++) {
        if (i === ansIdx) {
          lines.push(labels[i] + '. ' + s1);
        } else {
          lines.push(labels[i] + '. ' + l3[li++]);
        }
      }
      lines.push('ㅁ. ' + R.pick(['교실 문의 높이', '책상의 가로 길이', '우산의 길이']));

      const correct = labels[ansIdx];
      const wrongs = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'].filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '길이가 $1\\text{ cm}$보다 짧은 것을 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawInfoBoxE34H',
          input: {
            lines: lines
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: s1 + '는 $1\\text{ cm}$($10\\text{ mm}$)보다 짧으므로 정답은 ' + correct + '이다.'
      };
    }
  });

  // 묶음 28 (문항 47, 48) - 3단계
  T.push({
    id: 'w31027',
    name: '기준 거리를 이용하여 두 장소 사이의 거리 어림하기',
    pages: [47, 48],
    level: 3,
    gen(R) {
      const p1 = R.pick(['학교', '집', '도서관', '우체국']);
      const p2 = R.pick(['공원', '놀이터', '문구점']);
      const p3 = R.pick(['병원', '마트', '박물관', '소방서', '수영장']);
      const unitKm = R.pick([1, 2]);
      const mult = R.pick([2, 3]);
      const totalKm = unitKm * mult;

      const places = [p1, p2];
      if (mult === 3) places.push('', p3); else places.push(p3, '');

      const correct = '약 $' + totalKm + '\\text{ km}$';
      const wrongs = [];
      for (let k = 1; k <= 6; k++) {
        const cand = k * unitKm;
        if (cand !== totalKm) wrongs.push('약 $' + cand + '\\text{ km}$');
      }
      const ch = H.choices(R, correct, wrongs);

      return {
        question: p1 + '에서 ' + p2 + '까지의 거리는 약 $' + unitKm + '\\text{ km}$입니다. ' + p1 + '에서 ' + p3 + '까지의 거리는 약 몇 $\\text{km}$인지 고르세요.',
        figure: {
          tool: 'drawMapRouteE77H',
          input: {
            mode: 'diagEstimate',
            places: places,
            firstDist: '약 ' + unitKm + ' km'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: p1 + '에서 ' + p3 + '까지의 거리는 ' + p1 + '에서 ' + p2 + '까지의 거리의 약 $' + mult + '$배이므로 약 $' + totalKm + '\\text{ km}$이다.'
      };
    }
  });

  // 묶음 29 (문항 49) - 4단계
  T.push({
    id: 'w31028',
    name: '지도에서 기준 거리로 주어진 거리에 있는 장소 찾기',
    pages: [49],
    level: 4,
    gen(R) {
      const centerName = R.pick(['학교', '시청', '기차역']);
      const leftPlace = R.pick(['우체국', '소방서', '경찰서']);
      const down1 = R.pick(['도서관', '문구점', '빵집']);
      const down2 = R.pick(['슈퍼마켓', '병원', '약국']);
      const down3 = R.pick(['전망대', '박물관', '미술관']);
      const rightPlace = R.pick(['과일 가게', '꽃집', '떡집']);

      const askMult = R.pick([2, 3]);
      const askDistText = askMult === 2 ? '$1\\text{ km}$' : '$1\\text{ km } 500\\text{ m}$';
      const correct = askMult === 2 ? down2 : down3;
      const wrongs = [leftPlace, down1, down2, down3, rightPlace].filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: centerName + '에서 ' + leftPlace + '까지의 거리는 약 $500\\text{ m}$입니다. 그림에서 한 칸은 약 $500\\text{ m}$를 나타냅니다. ' + centerName + '에서 아래쪽으로 약 ' + askDistText + ' 떨어진 곳에는 어떤 장소가 있는지 고르세요.',
        figure: {
          tool: 'drawPlaceMapScaleW310',
          input: {
            centerName: centerName,
            unitDistText: '약 500 m',
            places: [
              { name: leftPlace, units: 1, dir: 'left' },
              { name: down1, units: 1, dir: 'down' },
              { name: down2, units: 2, dir: 'down' },
              { name: down3, units: 3, dir: 'down' },
              { name: rightPlace, units: 2, dir: 'right' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$500\\text{ m}$의 $' + askMult + '$배는 ' + askDistText + '이므로 ' + centerName + '에서 아래쪽으로 약 ' + askDistText + ' 떨어진 곳에 있는 장소는 ' + correct + '이다.'
      };
    }
  });

  return {
    unit: 'w310',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w310',e)}}
