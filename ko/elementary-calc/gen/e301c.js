// ---- e301c
if(!CALLS['e301c']){CALLS['e301c']=1;try{
/**
 * drawAddMachinee301c(input) : 위에서 수가 들어가고 상자 안의 수를 더해 아래 빈칸으로 나오는 덧셈 상자를 그린다.
 * input: { top: number, add: number, bottom: string|number }
 * 예시: { "top": 377, "add": 858, "bottom": "□" }
 */
function drawAddMachinee301c(input) {
  const top = String(input.top);
  const add = '+ ' + String(input.add);
  const bot = String(input.bottom == null ? '□' : input.bottom);
  const isBlank = bot === '□' || bot === '';
  let s = '<svg viewBox="0 0 240 165" width="240" height="165" xmlns="http://www.w3.org/2000/svg">';
  s += '<text x="72" y="24" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">' + top + '</text>';
  s += '<path d="M 40 50 L 58 50 L 54 34 L 58 34 L 62 50 L 82 50 L 86 34 L 90 34 L 86 50 L 200 50 Q 212 50 212 62 L 212 94 Q 212 106 200 106 L 166 106 L 170 122 L 166 122 L 162 106 L 142 106 L 138 122 L 134 122 L 138 106 L 40 106 Q 28 106 28 94 L 28 62 Q 28 50 40 50 Z" fill="#D9F0E9" stroke="#176E5C" stroke-width="2" stroke-linejoin="round"/>';
  s += '<path d="M 60 50 L 84 50" stroke="#D9F0E9" stroke-width="3"/>';
  s += '<path d="M 140 106 L 164 106" stroke="#D9F0E9" stroke-width="3"/>';
  s += '<path d="M 72 30 L 72 44 M 65 37 L 72 45 L 79 37" fill="none" stroke="#ED764B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
  s += '<text x="120" y="85" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B">' + add + '</text>';
  s += '<path d="M 152 108 L 152 122 M 145 115 L 152 123 L 159 115" fill="none" stroke="#ED764B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
  s += '<rect x="112" y="128" width="80" height="30" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
  if (!isBlank) {
    s += '<text x="152" y="149" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">' + bot + '</text>';
  }
  s += '</svg>';
  return s;
}

/**
 * drawAddGrid2x2e301c(input) : 가로·세로 화살표(+)가 있는 2×2 덧셈 격자표를 그린다.
 * input: { a11: number, a12: number, a21: number, a22: number, r1: string|number, r2: string|number, c1: string|number, c2: string|number }
 * 예시: { "a11": 417, "a12": 252, "a21": 157, "a22": 836, "r1": "㉠", "r2": "㉡", "c1": "㉢", "c2": "㉣" }
 */
function drawAddGrid2x2e301c(input) {
  const x0 = 58, y0 = 42, cw = 84, ch = 44;
  let s = '<svg viewBox="0 0 324 186" width="324" height="186" xmlns="http://www.w3.org/2000/svg">';
  s += '<line x1="' + x0 + '" y1="18" x2="' + (x0 + cw * 2 - 10) + '" y2="18" stroke="#ED764B" stroke-width="4" stroke-linecap="round"/>';
  s += '<polygon points="' + (x0 + cw * 2) + ',18 ' + (x0 + cw * 2 - 14) + ',11 ' + (x0 + cw * 2 - 14) + ',25" fill="#ED764B"/>';
  s += '<circle cx="' + (x0 + cw) + '" cy="18" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  s += '<text x="' + (x0 + cw) + '" y="24" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">+</text>';

  s += '<line x1="26" y1="' + y0 + '" x2="26" y2="' + (y0 + ch * 2 - 10) + '" stroke="#ED764B" stroke-width="4" stroke-linecap="round"/>';
  s += '<polygon points="26,' + (y0 + ch * 2) + ' 19,' + (y0 + ch * 2 - 14) + ' 33,' + (y0 + ch * 2 - 14) + '" fill="#ED764B"/>';
  s += '<circle cx="26" cy="' + (y0 + ch) + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  s += '<text x="26" y="' + (y0 + ch + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">+</text>';

  const cells = [
    [0, 0, input.a11, true],
    [0, 1, input.a12, true],
    [0, 2, input.r1, false],
    [1, 0, input.a21, true],
    [1, 1, input.a22, true],
    [1, 2, input.r2, false],
    [2, 0, input.c1, false],
    [2, 1, input.c2, false]
  ];
  for (let i = 0; i < cells.length; i++) {
    const r = cells[i][0], c = cells[i][1], val = String(cells[i][2]), shaded = cells[i][3];
    const rx = x0 + c * cw, ry = y0 + r * ch;
    const isBlank = val === '□' || val === '';
    s += '<rect x="' + rx + '" y="' + ry + '" width="' + cw + '" height="' + ch + '" fill="' + (shaded ? '#D9F0E9' : '#FFFFFF') + '" stroke="#176E5C" stroke-width="1.8"/>';
    if (!isBlank) {
      const isSym = /^[㉠㉡㉢㉣]$/.test(val);
      s += '<text x="' + (rx + cw / 2) + '" y="' + (ry + ch / 2 + 6) + '" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="' + (isSym ? '#E2553A' : '#1B3A5B') + '">' + val + '</text>';
    }
  }
  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawAddMachinee301c: drawAddMachinee301c,
  drawAddGrid2x2e301c: drawAddGrid2x2e301c
};

REGISTER((function (H) {
  const T = [];

  // e301c01: p.1 받아올림이 세 번 있는 (세 자리 수)+(세 자리 수) - 연산 상자
  T.push({
    id: 'e301c01',
    name: '받아올림이 세 번 있는 (세 자리 수)+(세 자리 수) - 연산 상자',
    pages: [1],
    level: 2,
    gen(R) {
      let a, b;
      while (true) {
        const a3 = R.int(1, 9), b3 = R.int(1, 9);
        if (a3 + b3 < 10) continue;
        const a2 = R.int(0, 9), b2 = R.int(0, 9);
        if (a2 + b2 + 1 < 10) continue;
        const a1 = R.int(1, 9), b1 = R.int(1, 9);
        if (a1 + b1 + 1 < 10) continue;
        a = a1 * 100 + a2 * 10 + a3;
        b = b1 * 100 + b2 * 10 + b3;
        if (a >= 159 && a <= 938 && b >= 294 && b <= 966) break;
      }
      const ans = a + b;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawAddMachinee301c',
          input: { top: a, add: b, bottom: '□' }
        },
        answer: ans,
        solution: '$' + a + '+' + b + '=' + ans + '$이다.'
      };
    }
  });

  // e301c02: p.2 (1)~(12) (세 자리 수)+(세 자리 수) 세로셈 종합
  T.push({
    id: 'e301c02',
    name: '(세 자리 수)+(세 자리 수) 세로셈 종합',
    pages: [2],
    level: 2,
    gen(R) {
      const a = R.int(188, 967);
      const b = R.int(168, 639);
      const ans = a + b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawVertAddE61H',
          input: { mode: 'normal', a: a, b: b }
        },
        answer: ans,
        solution: '$' + a + '+' + b + '=' + ans + '$이다.'
      };
    }
  });

  // e301c03: p.2 (13)~(14) (세 자리 수)+(세 자리 수) 세로셈 벌레먹은셈
  T.push({
    id: 'e301c03',
    name: '(세 자리 수)+(세 자리 수) 세로셈의 빈칸 채우기',
    pages: [2],
    level: 3,
    gen(R) {
      const sum4 = R.pick([false, true]);
      let a1, a2, a3, b1, b2, b3, s, c1, c2, c3, c4;
      while (true) {
        a3 = R.int(1, 9);
        b3 = R.int(1, 9);
        a2 = R.int(1, 9);
        b2 = R.int(1, 9);
        a1 = R.int(2, 6);
        b1 = R.int(2, 5);
        const a = a1 * 100 + a2 * 10 + a3;
        const b = b1 * 100 + b2 * 10 + b3;
        s = a + b;
        if (!sum4 && s >= 700 && s <= 989) {
          c1 = Math.floor(s / 100);
          c2 = Math.floor((s % 100) / 10);
          c3 = s % 10;
          break;
        }
        if (sum4 && s >= 1010 && s <= 1198) {
          c1 = 1;
          c2 = Math.floor((s % 1000) / 100);
          c3 = Math.floor((s % 100) / 10);
          c4 = s % 10;
          break;
        }
      }
      const k1 = a3, k2 = b2, k3 = sum4 ? c2 : c1;
      const sumArr = sum4 ? [1, '㉢', c3, c4] : ['㉢', c2, c3];
      const correct = '㉠ ' + k1 + ', ㉡ ' + k2 + ', ㉢ ' + k3;
      const wrongs = [];
      const deltas = [
        [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0],
        [0, 0, 1], [0, 0, -1], [1, -1, 0], [-1, 1, 0],
        [0, 1, -1], [1, 0, -1]
      ];
      for (let i = 0; i < deltas.length; i++) {
        const w1 = k1 + deltas[i][0];
        const w2 = k2 + deltas[i][1];
        const w3 = k3 + deltas[i][2];
        if (w1 >= 1 && w1 <= 9 && w2 >= 1 && w2 <= 9 && w3 >= 1 && w3 <= 9) {
          wrongs.push('㉠ ' + w1 + ', ㉡ ' + w2 + ', ㉢ ' + w3);
        }
      }
      const ch = H.choices(R, correct, wrongs);
      const aVal = a1 * 100 + a2 * 10 + a3;
      const bVal = b1 * 100 + b2 * 10 + b3;
      return {
        question: '세로셈에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVertAddE61H',
          input: {
            mode: 'normal',
            a: [a1, a2, '㉠'],
            b: [b1, '㉡', b3],
            sum: sumArr,
            boxSymbols: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + aVal + '+' + bVal + '=' + s + '$이므로 ㉠은 $' + k1 + '$, ㉡은 $' + k2 + '$, ㉢은 $' + k3 + '$이다.'
      };
    }
  });

  // e301c04: p.3 (세 자리 수)+(세 자리 수) 가로·세로 덧셈 표
  T.push({
    id: 'e301c04',
    name: '(세 자리 수)+(세 자리 수) 가로·세로 덧셈 표',
    pages: [3],
    level: 3,
    gen(R) {
      const a11 = R.int(187, 869);
      const a12 = R.int(136, 954);
      const a21 = R.int(157, 869);
      const a22 = R.int(239, 852);
      const r1 = a11 + a12;
      const r2 = a21 + a22;
      const c1 = a11 + a21;
      const c2 = a12 + a22;
      const correct = '㉠ ' + r1 + ', ㉡ ' + r2 + ', ㉢ ' + c1 + ', ㉣ ' + c2;
      const wrongs = [
        '㉠ ' + (r1 + 10) + ', ㉡ ' + r2 + ', ㉢ ' + c1 + ', ㉣ ' + c2,
        '㉠ ' + r1 + ', ㉡ ' + (r2 - 10) + ', ㉢ ' + c1 + ', ㉣ ' + c2,
        '㉠ ' + r1 + ', ㉡ ' + r2 + ', ㉢ ' + (c1 + 10) + ', ㉣ ' + c2,
        '㉠ ' + r1 + ', ㉡ ' + r2 + ', ㉢ ' + c1 + ', ㉣ ' + (c2 - 10),
        '㉠ ' + c1 + ', ㉡ ' + c2 + ', ㉢ ' + r1 + ', ㉣ ' + r2,
        '㉠ ' + (r1 - 10) + ', ㉡ ' + (r2 + 10) + ', ㉢ ' + c1 + ', ㉣ ' + c2
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawAddGrid2x2e301c',
          input: { a11: a11, a12: a12, a21: a21, a22: a22, r1: '㉠', r2: '㉡', c1: '㉢', c2: '㉣' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '가로로 더하면 ㉠은 $' + a11 + '+' + a12 + '=' + r1 + '$, ㉡은 $' + a21 + '+' + a22 + '=' + r2 + '$이고, 세로로 더하면 ㉢은 $' + a11 + '+' + a21 + '=' + c1 + '$, ㉣은 $' + a12 + '+' + a22 + '=' + c2 + '$이다.'
      };
    }
  });

  return {
    unit: 'e301c',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e301c',e)}}
