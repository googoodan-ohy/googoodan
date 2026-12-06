// ---- w202
if(!CALLS['w202']){CALLS['w202']=1;try{
function escW202(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function hasBatchimW202(x) {
  const s = String(x).trim();
  const ch = s[s.length - 1] || '';
  if (/\d/.test(ch)) return ch === '0' || ch === '1' || ch === '3' || ch === '6' || ch === '7' || ch === '8';
  const k = ch.charCodeAt(0);
  if (k >= 0xac00 && k <= 0xd7a3) return (k - 0xac00) % 28 !== 0;
  return false;
}

/**
 * drawDigitValueTablew202(input) : 세 자리 수의 각 자리 숫자가 나타내는 값 표를 그린다.
 * 필드: { num: number, rows: { digit: number, blank: string }[] }
 * 예시: { num: 295, rows: [{ digit: 2, blank: '㉠' }, { digit: 9, blank: '㉡' }, { digit: 5, blank: '㉢' }] }
 */
function drawDigitValueTablew202(input) {
  const W = 320, H = 200;
  const rows = input.rows || [];
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  svg += '<rect x="14" y="10" width="292" height="180" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
  svg += '<path d="M14 52 H306 V18 Q306 10 298 10 H22 Q14 10 14 18 Z" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>';
  svg += '<text x="160" y="38" text-anchor="middle" font-family="sans-serif" font-size="21" font-weight="bold" fill="#1B3A5B">' + escW202(input.num) + '</text>';
  for (let i = 0; i < rows.length; i++) {
    const y0 = 52 + i * 46;
    if (i > 0) svg += '<line x1="14" y1="' + y0 + '" x2="306" y2="' + y0 + '" stroke="#176E5C" stroke-width="1.2"/>';
    const d = rows[i].digit;
    const topic = d + (hasBatchimW202(d) ? '은' : '는');
    const b = String(rows[i].blank || '□');
    svg += '<text x="34" y="' + (y0 + 30) + '" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B">' + escW202(topic) + '</text>';
    svg += '<rect x="78" y="' + (y0 + 9) + '" width="66" height="29" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>';
    if (b !== '□' && b !== '') {
      svg += '<text x="111" y="' + (y0 + 29) + '" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#E2553A">' + escW202(b) + '</text>';
    }
    svg += '<text x="154" y="' + (y0 + 30) + '" font-family="sans-serif" font-size="16" fill="#1B3A5B">을/를 나타냅니다.</text>';
  }
  svg += '</svg>';
  return svg;
}

/**
 * drawKidSpeechw202(input) : 말풍선으로 설명하는 어린이 그림을 그린다.
 * 필드: { name: string, role?: 'girl'|'boy', lines: string[] }
 * 예시: { name: '수빈', role: 'girl', lines: ['내가 만든 수는 100이 7개인 세 자리', '수야. 십의 자리 숫자는 40을 나타내고,', '538과 일의 자리 숫자는 똑같아.'] }
 */
function drawKidSpeechw202(input) {
  const W = 336, H = 206;
  const lines = input.lines || [];
  const isGirl = input.role !== 'boy';
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  svg += '<path d="M12 18 Q12 10 20 10 H316 Q324 10 324 18 V98 Q324 106 316 106 H184 L164 122 L168 106 H20 Q12 106 12 98 Z" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
  for (let i = 0; i < lines.length; i++) {
    svg += '<text x="24" y="' + (36 + i * 26) + '" font-family="sans-serif" font-size="15.5" fill="#1B3A5B">' + escW202(lines[i]) + '</text>';
  }
  if (isGirl) {
    svg += '<circle cx="146" cy="154" r="8" fill="#7A4B2A"/>';
    svg += '<circle cx="190" cy="154" r="8" fill="#7A4B2A"/>';
  }
  svg += '<path d="M148 180 Q168 166 188 180 Z" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';
  svg += '<circle cx="168" cy="150" r="18" fill="#FDE2C8" stroke="#1B3A5B" stroke-width="1.5"/>';
  svg += '<path d="M150 148 Q152 128 168 129 Q184 128 186 148 Q177 140 168 142 Q159 140 150 148 Z" fill="#7A4B2A"/>';
  svg += '<circle cx="162" cy="151" r="2" fill="#1B3A5B"/>';
  svg += '<circle cx="174" cy="151" r="2" fill="#1B3A5B"/>';
  svg += '<path d="M163 158 Q168 163 173 158" fill="none" stroke="#E2553A" stroke-width="1.8" stroke-linecap="round"/>';
  svg += '<text x="168" y="197" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">' + escW202(input.name || '') + '</text>';
  svg += '</svg>';
  return svg;
}

/**
 * drawUnderlineCardw202(input) : 특정 자리 숫자에 밑줄이 그어진 세 자리 수 카드를 그린다.
 * 필드: { num: number, underlineIdx: number }
 * 예시: { num: 197, underlineIdx: 1 }
 */
function drawUnderlineCardw202(input) {
  const W = 220, H = 78;
  const digits = String(input.num).split('');
  const idx = input.underlineIdx || 0;
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  svg += '<rect x="46" y="12" width="128" height="54" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>';
  for (let i = 0; i < digits.length; i++) {
    const cx = 82 + i * 28;
    svg += '<text x="' + cx + '" y="46" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="bold" fill="#1B3A5B">' + escW202(digits[i]) + '</text>';
    if (i === idx) {
      svg += '<line x1="' + (cx - 10) + '" y1="54" x2="' + (cx + 10) + '" y2="54" stroke="#E2553A" stroke-width="3" stroke-linecap="round"/>';
    }
  }
  svg += '</svg>';
  return svg;
}

/**
 * drawNumberBoxw202(input) : 테두리 상자 안에 나열된 수들을 그린다.
 * 필드: { nums: (number|string)[] }
 * 예시: { nums: [199, 362, 903, 248, 196] }
 */
function drawNumberBoxw202(input) {
  const W = 330, H = 72;
  const nums = input.nums || [];
  const step = 286 / Math.max(1, nums.length);
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  svg += '<rect x="12" y="12" width="306" height="48" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
  for (let i = 0; i < nums.length; i++) {
    const cx = 22 + step * (i + 0.5);
    svg += '<text x="' + cx.toFixed(1) + '" y="43" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B">' + escW202(nums[i]) + '</text>';
  }
  svg += '</svg>';
  return svg;
}

/**
 * drawCompareBlankw202(input) : 숫자 자리에 빈칸이 있는 두 세 자리 수의 크기 비교 식을 그린다.
 * 필드: { left: (string|number)[], sym: '>'|'<', right: (string|number)[] }
 * 예시: { left: ['4', '7', '2'], sym: '>', right: ['㉠', '2', '1'] }
 */
function drawCompareBlankw202(input) {
  const W = 304, H = 76;
  function renderSide(arr, baseX) {
    let out = '<rect x="' + baseX + '" y="12" width="112" height="52" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
    const hasBox = arr.some(v => isNaN(Number(v)));
    if (!hasBox) {
      out += '<text x="' + (baseX + 56) + '" y="45" text-anchor="middle" font-family="sans-serif" font-size="21" font-weight="bold" fill="#1B3A5B">' + escW202(arr.join('')) + '</text>';
      return out;
    }
    for (let i = 0; i < arr.length; i++) {
      const cx = baseX + 28 + i * 28;
      const v = String(arr[i]);
      if (isNaN(Number(v))) {
        out += '<rect x="' + (cx - 13) + '" y="23" width="26" height="30" rx="4" fill="#D9F0E9" stroke="#E2553A" stroke-width="1.8"/>';
        if (v !== '□' && v !== '') {
          out += '<text x="' + cx + '" y="44" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#E2553A">' + escW202(v) + '</text>';
        }
      } else {
        out += '<text x="' + cx + '" y="45" text-anchor="middle" font-family="sans-serif" font-size="21" font-weight="bold" fill="#1B3A5B">' + escW202(v) + '</text>';
      }
    }
    return out;
  }
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  svg += renderSide(input.left || [], 18);
  svg += '<text x="152" y="45" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#ED764B">' + escW202(input.sym || '>') + '</text>';
  svg += renderSide(input.right || [], 174);
  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawDigitValueTablew202: drawDigitValueTablew202,
  drawKidSpeechw202: drawKidSpeechw202,
  drawUnderlineCardw202: drawUnderlineCardw202,
  drawNumberBoxw202: drawNumberBoxw202,
  drawCompareBlankw202: drawCompareBlankw202
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1) - 2단계
  T.push({
    id: 'w20201',
    name: '세 자리 수의 각 자리 숫자가 나타내는 값',
    pages: [1],
    level: 2,
    gen(R) {
      const digits = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
      const h = digits[0], t = digits[1], o = digits[2];
      const num = h * 100 + t * 10 + o;
      const vh = h * 100, vt = t * 10, vo = o;
      const fmt = (a, b, c) => '$' + a + '$, $' + b + '$, $' + c + '$';
      const correct = fmt(vh, vt, vo);
      const wrongs = [
        fmt(h, t, o),
        fmt(vh, t, vo),
        fmt(h, vt, vo),
        fmt(vh, vt * 10, vo),
        fmt(vo * 100, vt, h),
        fmt(vh, vo * 10, t)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '표를 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDigitValueTablew202',
          input: {
            num,
            rows: [
              { digit: h, blank: '㉠' },
              { digit: t, blank: '㉡' },
              { digit: o, blank: '㉢' }
            ]
          }
        },
        choices,
        answer,
        solution: '$' + num + '$에서 백의 자리 숫자 $' + h + '$' + H.josa(h, '은는') + ' $' + vh + '$, 십의 자리 숫자 $' + t + '$' + H.josa(t, '은는') + ' $' + vt + '$, 일의 자리 숫자 $' + o + '$' + H.josa(o, '은는') + ' $' + vo + '$' + H.josa(vo, '을를') + ' 나타낸다.'
      };
    }
  });

  // 묶음 2 (번호 2, 3) - 4단계
  T.push({
    id: 'w20202',
    name: '조건을 만족하는 세 자리 수 구하기',
    pages: [2, 3],
    level: 4,
    gen(R) {
      const kids = [
        { name: '수빈', role: 'girl' },
        { name: '지아', role: 'girl' },
        { name: '하은', role: 'girl' },
        { name: '민준', role: 'boy' },
        { name: '도윤', role: 'boy' },
        { name: '서준', role: 'boy' }
      ];
      const kid = R.pick(kids);
      const h = R.int(1, 9);
      const t = R.int(1, 9);
      const o = R.int(1, 9);
      let rh = R.int(1, 9);
      if (rh === h) rh = (rh % 9) + 1;
      let rt = R.int(1, 9);
      if (rt === t) rt = (rt % 9) + 1;
      const refNum = rh * 100 + rt * 10 + o;
      const ans = h * 100 + t * 10 + o;
      const tVal = t * 10;
      return {
        question: kid.name + H.josa(kid.name, '이가') + ' 만든 세 자리 수를 쓰세요.',
        figure: {
          tool: 'drawKidSpeechw202',
          input: {
            name: kid.name,
            role: kid.role,
            lines: [
              '내가 만든 수는 100이 ' + h + '개인 세 자리',
              '수야. 십의 자리 숫자는 ' + tVal + '을 나타내고,',
              refNum + H.josa(refNum, '과와') + ' 일의 자리 숫자는 똑같아.'
            ]
          }
        },
        answer: ans,
        solution: '$100$이 $' + h + '$개이므로 백의 자리 숫자는 $' + h + '$, 십의 자리 숫자는 $' + t + '$, 일의 자리 숫자는 $' + o + '$이므로 만든 수는 $' + ans + '$이다.'
      };
    }
  });

  // 묶음 3 (번호 4, 5) - 2단계
  T.push({
    id: 'w20203',
    name: '밑줄 친 숫자가 나타내는 값',
    pages: [4, 5],
    level: 2,
    gen(R) {
      const digits = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
      const num = digits[0] * 100 + digits[1] * 10 + digits[2];
      const underlineIdx = R.int(0, 2);
      const places = [100, 10, 1];
      const placeNames = ['백', '십', '일'];
      const d = digits[underlineIdx];
      const ans = d * places[underlineIdx];
      return {
        question: '밑줄 친 숫자가 나타내는 수를 쓰세요.',
        figure: {
          tool: 'drawUnderlineCardw202',
          input: { num, underlineIdx }
        },
        answer: ans,
        solution: '밑줄 친 숫자 $' + d + '$' + H.josa(d, '은는') + ' ' + placeNames[underlineIdx] + '의 자리 숫자이므로 $' + ans + '$' + H.josa(ans, '을를') + ' 나타낸다.'
      };
    }
  });

  // 묶음 4 (번호 6, 7) - 4단계
  T.push({
    id: 'w20204',
    name: '수 배열표에서 두 가지 색이 칠해진 수 찾기',
    pages: [6, 7],
    level: 4,
    gen(R) {
      const baseH = R.int(2, 8);
      const startT = R.int(1, 5);
      const startO = R.int(1, 5);
      const rows = [];
      for (let r = 0; r < 5; r++) {
        const row = [];
        for (let c = 0; c < 5; c++) {
          row.push(baseH * 100 + (startT + r) * 10 + (startO + c));
        }
        rows.push(row);
      }
      const tr = R.int(0, 4);
      const tc = R.int(0, 4);
      const targetT = startT + tr;
      const targetO = startO + tc;
      const ansNum = baseH * 100 + targetT * 10 + targetO;
      const colorPairs = [
        ['분홍색', '노란색'],
        ['하늘색', '연두색'],
        ['노란색', '하늘색'],
        ['분홍색', '연두색']
      ];
      const [c1, c2] = R.pick(colorPairs);
      const pool = [];
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          const v = rows[r][c];
          if (v !== ansNum) pool.push('$' + v + '$');
        }
      }
      const wrongs = [];
      if (tc > 0) wrongs.push('$' + rows[tr][tc - 1] + '$');
      if (tc < 4) wrongs.push('$' + rows[tr][tc + 1] + '$');
      if (tr > 0) wrongs.push('$' + rows[tr - 1][tc] + '$');
      if (tr < 4) wrongs.push('$' + rows[tr + 1][tc] + '$');
      if (targetT !== targetO) wrongs.push('$' + (baseH * 100 + targetO * 10 + targetT) + '$');
      for (const p of R.shuffle(pool)) wrongs.push(p);

      const { choices, answer } = H.choices(R, '$' + ansNum + '$', wrongs);
      return {
        question: '다음 수 배열표에서 십의 자리 숫자가 $' + targetT + '$인 수를 모두 찾아 ' + c1 + '으로 색칠하고, 일의 자리 숫자가 $' + targetO + '$인 수를 모두 찾아 ' + c2 + '으로 색칠하였습니다. 두 가지 색이 모두 칠해진 수를 고르세요.',
        figure: {
          tool: 'drawNumberGridE32H',
          input: { mode: 'grid', rows }
        },
        choices,
        answer,
        solution: '십의 자리 숫자가 $' + targetT + '$이고 일의 자리 숫자가 $' + targetO + '$인 세 자리 수는 $' + ansNum + '$이다.'
      };
    }
  });

  // 묶음 5 (번호 8) - 2단계
  T.push({
    id: 'w20205',
    name: '100씩 뛰어 세기 (몇백몇십)',
    pages: [8],
    level: 2,
    gen(R) {
      const startH = R.int(1, 3);
      const t = R.int(1, 9);
      const seq = [];
      for (let i = 0; i < 7; i++) seq.push((startH + i) * 100 + t * 10);
      const patterns = [
        [2, 5, 6],
        [1, 4, 6],
        [2, 4, 5],
        [1, 3, 5]
      ];
      const idxs = R.pick(patterns);
      const labels = ['㉠', '㉡', '㉢'];
      const items = seq.slice();
      for (let k = 0; k < 3; k++) items[idxs[k]] = labels[k];
      const v0 = seq[idxs[0]], v1 = seq[idxs[1]], v2 = seq[idxs[2]];
      const fmt = (a, b, c) => '$' + a + '$, $' + b + '$, $' + c + '$';
      const correct = fmt(v0, v1, v2);
      const wrongs = [
        fmt(v0 - 90, v1 - 90, v2 - 90),
        fmt(v0 + 10, v1 + 10, v2 + 10),
        fmt(v0 + 100, v1 + 100, v2 + 100),
        fmt(v0 - 100, v1, v2 + 100),
        fmt(v0, v1 - 90, v2 - 80),
        fmt(v0 + 10, v1 + 100, v2 + 100)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const color = R.pick(['민트', '하늘', '분홍', '초록']);
      return {
        question: '$100$씩 뛰어 세어 보려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawJumpSeqE32H',
          input: {
            mode: 'chain',
            color,
            sequences: [{ items, perRow: 4 }]
          }
        },
        choices,
        answer,
        solution: '$100$씩 뛰어 세면 백의 자리 숫자가 $1$씩 커지므로 ㉠은 $' + v0 + '$, ㉡은 $' + v1 + '$, ㉢은 $' + v2 + '$이다.'
      };
    }
  });

  // 묶음 6 (번호 9) - 2단계
  T.push({
    id: 'w20206',
    name: '100씩 뛰어 세기 (세 자리 수)',
    pages: [9],
    level: 2,
    gen(R) {
      const startH = R.int(1, 4);
      const t = R.int(1, 9);
      const o = R.int(1, 9);
      const seq = [];
      for (let i = 0; i < 6; i++) seq.push((startH + i) * 100 + t * 10 + o);
      const patterns = [
        [1, 3, 4],
        [1, 2, 4],
        [1, 3, 5],
        [2, 3, 5]
      ];
      const idxs = R.pick(patterns);
      const labels = ['㉠', '㉡', '㉢'];
      const items = seq.slice();
      for (let k = 0; k < 3; k++) items[idxs[k]] = labels[k];
      const v0 = seq[idxs[0]], v1 = seq[idxs[1]], v2 = seq[idxs[2]];
      const fmt = (a, b, c) => '$' + a + '$, $' + b + '$, $' + c + '$';
      const correct = fmt(v0, v1, v2);
      const wrongs = [
        fmt(v0 - 90, v1 - 90, v2 - 90),
        fmt(v0 + 10, v1 + 10, v2 + 10),
        fmt(v0 + 100, v1 + 100, v2 + 100),
        fmt(v0, v1 + 10, v2 + 20),
        fmt(v0 - 100, v1, v2 + 100),
        fmt(v0 + 1, v1 + 1, v2 + 1)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const color = R.pick(['초록', '민트', '하늘', '분홍']);
      return {
        question: '$100$씩 뛰어 세어 보려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawJumpSeqE32H',
          input: {
            mode: 'chain',
            color,
            sequences: [{ items, perRow: 3 }]
          }
        },
        choices,
        answer,
        solution: '$100$씩 뛰어 세면 백의 자리 숫자가 $1$씩 커지므로 ㉠은 $' + v0 + '$, ㉡은 $' + v1 + '$, ㉢은 $' + v2 + '$이다.'
      };
    }
  });

  // 묶음 7 (번호 10) - 3단계
  T.push({
    id: 'w20207',
    name: '10씩 뛰어 세기 (백의 자리가 바뀌는 경우)',
    pages: [10],
    level: 3,
    gen(R) {
      const h = R.int(1, 8);
      const startT = R.int(5, 7);
      const o = R.int(1, 9);
      const start = h * 100 + startT * 10 + o;
      const seq = [];
      for (let i = 0; i < 6; i++) seq.push(start + i * 10);
      const patterns = [
        [1, 4, 5],
        [2, 4, 5],
        [1, 3, 5]
      ];
      const idxs = R.pick(patterns);
      const labels = ['㉠', '㉡', '㉢'];
      const items = seq.slice();
      for (let k = 0; k < 3; k++) items[idxs[k]] = labels[k];
      const v0 = seq[idxs[0]], v1 = seq[idxs[1]], v2 = seq[idxs[2]];
      const fmt = (a, b, c) => '$' + a + '$, $' + b + '$, $' + c + '$';
      const correct = fmt(v0, v1, v2);
      const wrongs = [
        fmt(v0, v1, v2 - 100),
        fmt(v0, v1 - 9, v2 - 9),
        fmt(v0 + 10, v1 + 10, v2 + 10),
        fmt(v0 + 1, v1 + 1, v2 + 1),
        fmt(v0, v1 + 90, v2 + 90),
        fmt(v0 - 10, v1, v2 - 100)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const color = R.pick(['하늘', '민트', '분홍', '초록']);
      return {
        question: '$10$씩 뛰어 세어 보려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawJumpSeqE32H',
          input: {
            mode: 'chain',
            color,
            sequences: [{ items, perRow: 3 }]
          }
        },
        choices,
        answer,
        solution: '$10$씩 뛰어 세어 백의 자리가 바뀌는 것에 주의하면 ㉠은 $' + v0 + '$, ㉡은 $' + v1 + '$, ㉢은 $' + v2 + '$이다.'
      };
    }
  });

  // 묶음 8 (번호 11) - 3단계
  T.push({
    id: 'w20208',
    name: '10씩 뛰어 세기 (점선)',
    pages: [11],
    level: 3,
    gen(R) {
      const h = R.int(1, 8);
      const startT = R.int(1, 4);
      const o = R.int(1, 9);
      const start = h * 100 + startT * 10 + o;
      const seq = [];
      for (let i = 0; i < 6; i++) seq.push(start + i * 10);
      const patterns = [
        [2, 4, 5],
        [1, 3, 5],
        [2, 3, 5],
        [1, 4, 5]
      ];
      const idxs = R.pick(patterns);
      const labels = ['㉠', '㉡', '㉢'];
      const items = seq.slice();
      for (let k = 0; k < 3; k++) items[idxs[k]] = labels[k];
      const v0 = seq[idxs[0]], v1 = seq[idxs[1]], v2 = seq[idxs[2]];
      const fmt = (a, b, c) => '$' + a + '$, $' + b + '$, $' + c + '$';
      const correct = fmt(v0, v1, v2);
      const wrongs = [
        fmt(v0 + 1, v1 + 1, v2 + 1),
        fmt(v0 + 10, v1 + 10, v2 + 10),
        fmt(v0 + 90, v1 + 90, v2 + 90),
        fmt(v0 - 10, v1, v2 + 10),
        fmt(v0, v1 + 10, v2 + 20),
        fmt(v0 - 9, v1 - 9, v2 - 9)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const color = R.pick(['민트', '초록', '하늘', '분홍']);
      return {
        question: '$10$씩 뛰어 세어 보려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawJumpSeqE32H',
          input: {
            mode: 'chain',
            color,
            sequences: [{ items, perRow: 3, dotted: true }]
          }
        },
        choices,
        answer,
        solution: '$10$씩 뛰어 세면 십의 자리 숫자가 $1$씩 커지므로 ㉠은 $' + v0 + '$, ㉡은 $' + v1 + '$, ㉢은 $' + v2 + '$이다.'
      };
    }
  });

  // 묶음 9 (번호 12) - 2단계
  T.push({
    id: 'w20209',
    name: '1씩 뛰어 세기 (연속 빈칸)',
    pages: [12],
    level: 2,
    gen(R) {
      const h = R.int(1, 9);
      const t = R.int(1, 8);
      const startO = R.pick([6, 7, 8]);
      const start = h * 100 + t * 10 + startO;
      const seq = [];
      for (let i = 0; i < 6; i++) seq.push(start + i);
      const patterns = [
        [1, 2, 5],
        [1, 2, 4],
        [2, 3, 5]
      ];
      const idxs = R.pick(patterns);
      const labels = ['㉠', '㉡', '㉢'];
      const items = seq.slice();
      for (let k = 0; k < 3; k++) items[idxs[k]] = labels[k];
      const v0 = seq[idxs[0]], v1 = seq[idxs[1]], v2 = seq[idxs[2]];
      const fmt = (a, b, c) => '$' + a + '$, $' + b + '$, $' + c + '$';
      const correct = fmt(v0, v1, v2);
      const wrongs = [
        fmt(v0 + 1, v1 + 1, v2 + 1),
        fmt(v0 + 9, v1 + 9, v2 + 9),
        fmt(v0 - 1, v1 - 1, v2 - 1),
        fmt(v0, v1 + 1, v2 + 2),
        fmt(v0, v1, v2 + 10),
        fmt(v0, v1 + 9, v2)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const color = R.pick(['민트', '하늘', '초록', '분홍']);
      return {
        question: '$1$씩 뛰어 세어 보려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawJumpSeqE32H',
          input: {
            mode: 'chain',
            color,
            sequences: [{ items, perRow: 3 }]
          }
        },
        choices,
        answer,
        solution: '$1$씩 뛰어 세면 $1$씩 커지므로 ㉠은 $' + v0 + '$, ㉡은 $' + v1 + '$, ㉢은 $' + v2 + '$이다.'
      };
    }
  });

  // 묶음 10 (번호 13) - 2단계
  T.push({
    id: 'w20210',
    name: '1씩 뛰어 세기 (징검다리 빈칸)',
    pages: [13],
    level: 2,
    gen(R) {
      const h = R.int(1, 9);
      const t = R.int(1, 8);
      const startO = R.pick([6, 7]);
      const start = h * 100 + t * 10 + startO;
      const seq = [];
      for (let i = 0; i < 6; i++) seq.push(start + i);
      const idxs = startO === 7 ? [1, 3, 5] : [1, 4, 5];
      const labels = ['㉠', '㉡', '㉢'];
      const items = seq.slice();
      for (let k = 0; k < 3; k++) items[idxs[k]] = labels[k];
      const v0 = seq[idxs[0]], v1 = seq[idxs[1]], v2 = seq[idxs[2]];
      const fmt = (a, b, c) => '$' + a + '$, $' + b + '$, $' + c + '$';
      const correct = fmt(v0, v1, v2);
      const wrongs = [
        fmt(v0, v1 - 10, v2),
        fmt(v0 + 1, v1 + 1, v2 + 1),
        fmt(v0 + 9, v1 + 9, v2 + 9),
        fmt(v0, v1 + 10, v2 + 10),
        fmt(v0 - 1, v1, v2 + 1),
        fmt(v0, v1 - 1, v2 - 1)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const color = R.pick(['초록', '민트', '분홍', '하늘']);
      return {
        question: '$1$씩 뛰어 세어 보려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawJumpSeqE32H',
          input: {
            mode: 'chain',
            color,
            sequences: [{ items, perRow: 3 }]
          }
        },
        choices,
        answer,
        solution: '$1$씩 뛰어 세어 십의 자리가 바뀌는 것에 주의하면 ㉠은 $' + v0 + '$, ㉡은 $' + v1 + '$, ㉢은 $' + v2 + '$이다.'
      };
    }
  });

  // 묶음 11-1 (번호 14) - 2단계
  T.push({
    id: 'w20211',
    name: '몇씩 뛰어 세었는지 구하기 (수열 상자)',
    pages: [14],
    level: 2,
    gen(R) {
      const step = R.pick([100, 10, 1]);
      let start;
      if (step === 100) {
        start = R.int(1, 5) * 100 + R.int(1, 9) * 10 + R.int(1, 9);
      } else if (step === 10) {
        start = R.int(1, 8) * 100 + R.int(1, 5) * 10 + R.int(1, 9);
      } else {
        start = R.int(1, 9) * 100 + R.int(1, 8) * 10 + R.int(1, 5);
      }
      const items = [];
      for (let i = 0; i < 5; i++) items.push(start + i * step);
      const placeMap = { 100: '백', 10: '십', 1: '일' };
      return {
        question: '수들이 규칙에 따라 나열되어 있습니다. □ 안에 알맞은 수를 쓰세요.\n□씩 뛰어 세었습니다.',
        figure: {
          tool: 'drawJumpSeqE32H',
          input: {
            mode: 'lineBox',
            items,
            sep: '−'
          }
        },
        answer: step,
        solution: placeMap[step] + '의 자리 숫자가 $1$씩 커지므로 $' + step + '$씩 뛰어 세었다.'
      };
    }
  });

  // 묶음 11-2 (번호 15) - 2단계
  T.push({
    id: 'w20212',
    name: '몇씩 뛰어 세었는지 구하기 (연결 상자)',
    pages: [15],
    level: 2,
    gen(R) {
      const step = R.pick([100, 10, 1]);
      let start;
      if (step === 100) {
        start = R.int(1, 5) * 100 + R.int(1, 9) * 10 + R.int(1, 9);
      } else if (step === 10) {
        start = R.int(1, 8) * 100 + R.int(1, 5) * 10 + R.int(1, 9);
      } else {
        start = R.int(1, 9) * 100 + R.int(1, 8) * 10 + R.int(1, 5);
      }
      const items = [];
      for (let i = 0; i < 5; i++) items.push(start + i * step);
      const color = R.pick(['민트', '하늘', '분홍', '초록']);
      const placeMap = { 100: '백', 10: '십', 1: '일' };
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawJumpSeqE32H',
          input: {
            mode: 'chain',
            color,
            sequences: [{ items, perRow: 3 }],
            footer: '⇨ □씩 뛰어 세었습니다.'
          }
        },
        answer: step,
        solution: placeMap[step] + '의 자리 숫자가 $1$씩 커지므로 $' + step + '$씩 뛰어 세었다.'
      };
    }
  });

  // 묶음 12 (번호 16, 17) - 3단계
  T.push({
    id: 'w20213',
    name: '대화를 읽고 앞으로·거꾸로 뛰어 세기',
    pages: [16, 17],
    level: 3,
    gen(R) {
      const names = R.sample(['서준', '민국', '지윤', '민서', '하준', '서연'], 2);
      const step1 = R.pick([1, 10, 100]);
      const step2 = R.pick([10, 100]);
      let s1;
      if (step1 === 100) s1 = R.int(1, 5) * 100 + R.int(0, 9) * 10;
      else if (step1 === 10) s1 = R.int(2, 7) * 100 + R.int(1, 5) * 10;
      else s1 = R.int(2, 8) * 100 + R.int(0, 8) * 10;

      let s2;
      if (step2 === 100) s2 = R.int(5, 9) * 100 + R.int(0, 9) * 10;
      else s2 = R.int(3, 9) * 100 + R.int(4, 9) * 10;

      const seq1 = [s1, s1 + step1, s1 + step1 * 2, s1 + step1 * 3];
      const seq2 = [s2, s2 - step2, s2 - step2 * 2, s2 - step2 * 3];
      const b1 = R.int(1, 3);
      const b2 = R.int(1, 3);
      const v1 = seq1[b1];
      const v2 = seq2[b2];
      const items1 = seq1.slice();
      const items2 = seq2.slice();
      items1[b1] = '㉠';
      items2[b2] = '㉡';

      const fmt = (a, b) => '$' + a + '$, $' + b + '$';
      const correct = fmt(v1, v2);
      const wrongs = [
        fmt(v1, s2 + step2 * b2),
        fmt(s1 + step1 * (b1 + 1), v2),
        fmt(v1, v2 - step2),
        fmt(v1 - step1, v2 + step2),
        fmt(v2, v1),
        fmt(v1 + 10, v2 - 10)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const color = R.pick(['하늘', '분홍', '민트', '초록']);
      return {
        question: names[0] + '이와 ' + names[1] + '이의 대화를 읽고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawJumpSeqE32H',
          input: {
            mode: 'chain',
            color,
            dialogue: [
              { name: names[0], text: '난 ' + s1 + '에서 출발하여 ' + step1 + '씩 뛰어 세었어.' },
              { name: names[1], text: '난 ' + s2 + '에서 출발하여 ' + step2 + '씩 거꾸로 뛰어 세었어.' }
            ],
            sequences: [
              { label: '(1) ' + names[0], items: items1, perRow: 4 },
              { label: '(2) ' + names[1], items: items2, perRow: 4 }
            ]
          }
        },
        choices,
        answer,
        solution: names[0] + '이는 $' + step1 + '$씩 커지므로 ㉠은 $' + v1 + '$이고, ' + names[1] + '이는 $' + step2 + '$씩 작아지므로 ㉡은 $' + v2 + '$이다.'
      };
    }
  });

  // 묶음 13 (번호 18, 19) - 4단계
  T.push({
    id: 'w20214',
    name: '수 배열표에서 글자를 찾아 낱말 만들기',
    pages: [18, 19],
    level: 4,
    gen(R) {
      const wordPool = [
        { word: '새우', jamo: ['ㅅ', 'ㅐ', 'ㅇ', 'ㅜ'] },
        { word: '모래', jamo: ['ㅁ', 'ㅗ', 'ㄹ', 'ㅐ'] },
        { word: '나비', jamo: ['ㄴ', 'ㅏ', 'ㅂ', 'ㅣ'] },
        { word: '노래', jamo: ['ㄴ', 'ㅗ', 'ㄹ', 'ㅐ'] },
        { word: '기차', jamo: ['ㄱ', 'ㅣ', 'ㅊ', 'ㅏ'] },
        { word: '오리', jamo: ['ㅇ', 'ㅗ', 'ㄹ', 'ㅣ'] },
        { word: '나무', jamo: ['ㄴ', 'ㅏ', 'ㅁ', 'ㅜ'] },
        { word: '비누', jamo: ['ㅂ', 'ㅣ', 'ㄴ', 'ㅜ'] },
        { word: '지구', jamo: ['ㅈ', 'ㅣ', 'ㄱ', 'ㅜ'] },
        { word: '파도', jamo: ['ㅍ', 'ㅏ', 'ㄷ', 'ㅗ'] },
        { word: '치마', jamo: ['ㅊ', 'ㅣ', 'ㅁ', 'ㅏ'] },
        { word: '모자', jamo: ['ㅁ', 'ㅗ', 'ㅈ', 'ㅏ'] },
        { word: '소리', jamo: ['ㅅ', 'ㅗ', 'ㄹ', 'ㅣ'] },
        { word: '보리', jamo: ['ㅂ', 'ㅗ', 'ㄹ', 'ㅣ'] }
      ];
      const picked = R.sample(wordPool, 5);
      const target = picked[0];
      const wrongs = picked.slice(1).map(x => x.word);

      const useDoubleStep = R.int(0, 1) === 1;
      const rowStep = useDoubleStep ? 200 : 100;
      const colStep = useDoubleStep ? 20 : 10;
      const baseH = useDoubleStep ? R.int(1, 5) : R.int(1, 7);
      const baseT = useDoubleStep ? R.int(0, 1) * 10 : R.int(0, 5) * 10;
      const start = baseH * 100 + baseT;

      const vals = [];
      const rows = [];
      for (let r = 0; r < 3; r++) {
        const row = [];
        for (let c = 0; c < 5; c++) {
          const v = start + r * rowStep + c * colStep;
          row.push(v);
          vals.push([r, c, v]);
        }
        rows.push(row);
      }

      // 0열은 기준 숫자로 남겨 두고 나머지 12칸 중 4칸에 글자, 2칸에 빈칸 배치
      const cand = vals.filter(x => x[1] > 0);
      const chosen = R.sample(cand, 6);
      const query = [];
      for (let k = 0; k < 4; k++) {
        const [r, c, v] = chosen[k];
        rows[r][c] = target.jamo[k];
        query.push(v);
      }
      for (let k = 4; k < 6; k++) {
        const [r, c] = chosen[k];
        rows[r][c] = '';
      }

      const { choices, answer } = H.choices(R, target.word, wrongs);
      return {
        question: '수 배열표에서 수에 해당하는 글자를 차례로 찾아 만들 수 있는 낱말을 고르세요.',
        figure: {
          tool: 'drawNumberGridE32H',
          input: {
            mode: 'wordPuzzle',
            rows,
            query
          }
        },
        choices,
        answer,
        solution: '오른쪽으로 $' + colStep + '$씩, 아래로 $' + rowStep + '$씩 커지는 규칙으로 글자를 차례로 찾으면 \'' + target.word + '\'이다.'
      };
    }
  });

  // 묶음 14 (번호 20, 21) - 2단계
  T.push({
    id: 'w20215',
    name: '자릿값 표를 완성하고 두 수의 크기 비교하기',
    pages: [20, 21],
    level: 2,
    gen(R) {
      const ah = R.int(1, 9), at = R.int(1, 9), ao = R.int(1, 9);
      let bh = R.int(1, 9), bt = R.int(1, 9), bo = R.int(1, 9);
      if (ah === bh && at === bt && ao === bo) bh = (bh % 9) + 1;
      const a = ah * 100 + at * 10 + ao;
      const b = bh * 100 + bt * 10 + bo;
      const sym = a > b ? '>' : '<';
      const opp = a > b ? '<' : '>';

      const fmt = (d1, d2, d3, s) => '$' + d1 + '$, $' + d2 + '$, $' + d3 + '$, $' + s + '$';
      const correct = fmt(bh, bt, bo, sym);
      const wrongs = [
        fmt(bh, bt, bo, opp),
        fmt(bo, bt, bh, sym),
        fmt(bo, bt, bh, opp),
        fmt(bh, bo, bt, sym),
        fmt(ah, at, ao, sym),
        fmt(bh, bo, bt, opp)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '표를 보고 ㉠, ㉡, ㉢에 알맞은 숫자와 ㉣에 알맞은 기호를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawNumberGridE32H',
          input: {
            mode: 'placeTable',
            rows: [
              { num: a, cells: [ah, at, ao] },
              { num: b, cells: ['㉠', '㉡', '㉢'] }
            ],
            compare: [a, '㉣', b]
          }
        },
        choices,
        answer,
        solution: '$' + b + '$의 백의 자리 숫자는 $' + bh + '$, 십의 자리 숫자는 $' + bt + '$, 일의 자리 숫자는 $' + bo + '$이고 $' + a + ' ' + sym + ' ' + b + '$이다.'
      };
    }
  });

  // 묶음 15 (번호 22, 23) - 2단계
  T.push({
    id: 'w20216',
    name: '다섯 수 중 가장 큰 수와 가장 작은 수 찾기',
    pages: [22, 23],
    level: 2,
    gen(R) {
      const lowH = R.int(1, 3);
      const highH = R.int(7, 9);
      const midH1 = R.int(4, 6);
      const midH2 = R.int(2, 8);
      const makeTail = () => R.int(1, 9) * 10 + R.int(1, 9);

      const t1 = makeTail();
      let t2 = makeTail();
      if (t2 === t1) t2 = ((t1 + 11) % 89) + 11;
      if (t2 % 10 === 0) t2 += 1;

      const t3 = makeTail();
      let t4 = makeTail();
      if (t4 === t3) t4 = ((t3 + 11) % 89) + 11;
      if (t4 % 10 === 0) t4 += 1;

      let mid1 = midH1 * 100 + makeTail();
      let mid2 = midH2 * 100 + makeTail();
      const set = new Set([lowH * 100 + t1, lowH * 100 + t2, highH * 100 + t3, highH * 100 + t4, mid1]);
      while (set.size < 5) {
        mid2 = R.int(3, 7) * 100 + makeTail();
        set.add(mid2);
      }
      const nums = R.shuffle(Array.from(set).slice(0, 5));
      const sorted = nums.slice().sort((x, y) => x - y);
      const minN = sorted[0];
      const min2 = sorted[1];
      const max2 = sorted[3];
      const maxN = sorted[4];

      const fmt = (a, b) => '$' + a + '$, $' + b + '$';
      const correct = fmt(maxN, minN);
      const wrongs = [
        fmt(minN, maxN),
        fmt(maxN, min2),
        fmt(max2, minN),
        fmt(max2, min2),
        fmt(min2, maxN),
        fmt(sorted[2], minN)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '상자 안의 수 중에서 가장 큰 수와 가장 작은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawNumberBoxw202',
          input: { nums }
        },
        choices,
        answer,
        solution: '백의 자리 숫자부터 차례로 비교하면 가장 큰 수는 $' + maxN + '$이고 가장 작은 수는 $' + minN + '$이다.'
      };
    }
  });

  // 묶음 16 (번호 24, 25) - 4단계
  T.push({
    id: 'w20217',
    name: '크기 비교 식의 빈칸에 들어갈 수 있는 숫자 모두 찾기',
    pages: [24, 25],
    level: 4,
    gen(R) {
      const isGreater = R.int(0, 1) === 0;
      const sym = isGreater ? '>' : '<';
      const lh = isGreater ? R.int(3, 5) : R.int(5, 7);
      const lt = R.int(1, 9), lo = R.int(1, 9);
      let rt = R.int(1, 9), ro = R.int(1, 9);
      if (lt === rt && lo === ro) rt = (rt % 9) + 1;

      const leftNum = lh * 100 + lt * 10 + lo;
      const valid = [];
      for (let d = 1; d <= 9; d++) {
        const rightNum = d * 100 + rt * 10 + ro;
        if (isGreater ? leftNum > rightNum : leftNum < rightNum) valid.push(d);
      }

      const fmtArr = (arr) => arr.map(x => '$' + x + '$').join(', ');
      const correct = fmtArr(valid);

      const candSets = [];
      if (isGreater) {
        const k = valid[valid.length - 1];
        if (k < 9) candSets.push(valid.concat([k + 1]));
        if (k + 1 < 9) candSets.push(valid.concat([k + 1, k + 2]));
        if (valid.length > 1) candSets.push(valid.slice(0, -1));
        if (valid.length > 1) candSets.push(valid.slice(1));
        const comp = [];
        for (let d = k + 1; d <= 9; d++) comp.push(d);
        if (comp.length > 0) candSets.push(comp);
        if (k <= 9) {
          const comp2 = [];
          for (let d = k; d <= 9; d++) comp2.push(d);
          candSets.push(comp2);
        }
      } else {
        const k = valid[0];
        if (k > 1) candSets.push([k - 1].concat(valid));
        if (k - 1 > 1) candSets.push([k - 2, k - 1].concat(valid));
        if (valid.length > 1) candSets.push(valid.slice(1));
        if (valid.length > 1) candSets.push(valid.slice(0, -1));
        const comp = [];
        for (let d = 1; d < k; d++) comp.push(d);
        if (comp.length > 0) candSets.push(comp);
        const comp2 = [];
        for (let d = 1; d <= k; d++) comp2.push(d);
        candSets.push(comp2);
      }
      const wrongs = candSets.filter(a => a.length > 0).map(fmtArr);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '세 자리 수의 크기를 비교하여 다음과 같이 나타내었습니다. $1$부터 $9$까지의 숫자 중 ㉠ 안에 들어갈 수 있는 숫자를 모두 찾은 것을 고르세요.',
        figure: {
          tool: 'drawCompareBlankw202',
          input: {
            left: [String(lh), String(lt), String(lo)],
            sym,
            right: ['㉠', String(rt), String(ro)]
          }
        },
        choices,
        answer,
        solution: '$' + leftNum + '$과 백의 자리, 십의 자리, 일의 자리 숫자를 차례로 비교하면 ㉠에 들어갈 수 있는 숫자는 ' + correct + '이다.'
      };
    }
  });

  // 묶음 17 (번호 26, 27) - 3단계
  T.push({
    id: 'w20218',
    name: '수 카드로 가장 큰 세 자리 수와 가장 작은 세 자리 수 만들기',
    pages: [26, 27],
    level: 3,
    gen(R) {
      const cards = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
      const asc = cards.slice().sort((a, b) => a - b);
      const d1 = asc[0], d2 = asc[1], d3 = asc[2];
      const maxN = d3 * 100 + d2 * 10 + d1;
      const minN = d1 * 100 + d2 * 10 + d3;
      const mid1 = d3 * 100 + d1 * 10 + d2;
      const mid2 = d1 * 100 + d3 * 10 + d2;
      const mid3 = d2 * 100 + d3 * 10 + d1;

      const fmt = (a, b) => '$' + a + '$, $' + b + '$';
      const correct = fmt(maxN, minN);
      const wrongs = [
        fmt(minN, maxN),
        fmt(maxN, mid2),
        fmt(mid1, minN),
        fmt(mid1, mid2),
        fmt(mid3, minN),
        fmt(maxN, d2 * 100 + d1 * 10 + d3)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '수 카드를 한 번씩만 사용하여 만들 수 있는 가장 큰 세 자리 수와 가장 작은 세 자리 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCompareMathE32H',
          input: {
            mode: 'cards',
            cards
          }
        },
        choices,
        answer,
        solution: '큰 숫자부터 놓으면 가장 큰 세 자리 수는 $' + maxN + '$이고, 작은 숫자부터 놓으면 가장 작은 세 자리 수는 $' + minN + '$이다.'
      };
    }
  });

  return {
    unit: 'w202',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w202',e)}}
