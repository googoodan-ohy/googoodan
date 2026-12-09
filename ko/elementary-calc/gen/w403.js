// ---- w403
if(!CALLS['w403']){CALLS['w403']=1;try{
function escW403(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** drawShopItemsw403(input) : 물건 가격표와 그림 상자를 그린다. 필드: { items: [{ kind: 'bag'|'microwave'|'shoes'|'bike'|'fan'|'tv'|'tablet'|'book', name: string, price: string }] } */
function drawShopItemsw403(input) {
  const items = (input && input.items) || [];
  const W = 320, H = 220;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  out += '<rect x="8" y="8" width="304" height="204" rx="10" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
  const pos = [
    { lx: 18, ly: 18, ix: 120, iy: 22 },
    { lx: 168, ly: 18, ix: 266, iy: 22 },
    { lx: 18, ly: 84, ix: 120, iy: 88 },
    { lx: 18, ly: 150, ix: 170, iy: 146 }
  ];
  function icon(kind, cx, cy) {
    if (kind === 'bag') {
      return '<rect x="' + (cx - 16) + '" y="' + (cy - 12) + '" width="32" height="36" rx="7" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>' +
        '<path d="M' + (cx - 7) + ' ' + (cy - 12) + ' Q' + cx + ' ' + (cy - 22) + ' ' + (cx + 7) + ' ' + (cy - 12) + '" fill="none" stroke="#176E5C" stroke-width="2"/>' +
        '<rect x="' + (cx - 10) + '" y="' + (cy + 2) + '" width="20" height="14" rx="3" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';
    }
    if (kind === 'microwave') {
      return '<rect x="' + (cx - 24) + '" y="' + (cy - 14) + '" width="48" height="34" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>' +
        '<rect x="' + (cx - 19) + '" y="' + (cy - 9) + '" width="26" height="24" rx="2" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>' +
        '<circle cx="' + (cx + 15) + '" cy="' + (cy - 2) + '" r="2.5" fill="#176E5C"/>' +
        '<circle cx="' + (cx + 15) + '" cy="' + (cy + 7) + '" r="2.5" fill="#ED764B"/>';
    }
    if (kind === 'shoes') {
      return '<path d="M' + (cx - 20) + ' ' + (cy + 12) + ' L' + (cx + 18) + ' ' + (cy + 12) + ' Q' + (cx + 22) + ' ' + (cy + 2) + ' ' + (cx + 8) + ' ' + (cy + 2) + ' L' + (cx - 4) + ' ' + (cy - 8) + ' L' + (cx - 18) + ' ' + (cy - 6) + ' Z" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.8"/>' +
        '<line x1="' + (cx - 20) + '" y1="' + (cy + 15) + '" x2="' + (cx + 19) + '" y2="' + (cy + 15) + '" stroke="#1B3A5B" stroke-width="2.5"/>';
    }
    if (kind === 'bike') {
      return '<circle cx="' + (cx - 22) + '" cy="' + (cy + 12) + '" r="13" fill="none" stroke="#1B3A5B" stroke-width="2"/>' +
        '<circle cx="' + (cx + 22) + '" cy="' + (cy + 12) + '" r="13" fill="none" stroke="#1B3A5B" stroke-width="2"/>' +
        '<path d="M' + (cx - 22) + ' ' + (cy + 12) + ' L' + (cx - 4) + ' ' + (cy - 4) + ' L' + (cx + 14) + ' ' + (cy - 4) + ' L' + (cx + 2) + ' ' + (cy + 12) + ' Z" fill="none" stroke="#176E5C" stroke-width="2"/>' +
        '<line x1="' + (cx + 14) + '" y1="' + (cy - 4) + '" x2="' + (cx + 22) + '" y2="' + (cy + 12) + '" stroke="#176E5C" stroke-width="2"/>' +
        '<line x1="' + (cx + 10) + '" y1="' + (cy - 10) + '" x2="' + (cx + 18) + '" y2="' + (cy - 10) + '" stroke="#1B3A5B" stroke-width="2"/>';
    }
    if (kind === 'fan') {
      return '<circle cx="' + cx + '" cy="' + (cy - 4) + '" r="15" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>' +
        '<circle cx="' + cx + '" cy="' + (cy - 4) + '" r="3" fill="#176E5C"/>' +
        '<line x1="' + cx + '" y1="' + (cy - 17) + '" x2="' + cx + '" y2="' + (cy + 9) + '" stroke="#176E5C" stroke-width="1.5"/>' +
        '<line x1="' + (cx - 13) + '" y1="' + (cy - 4) + '" x2="' + (cx + 13) + '" y2="' + (cy - 4) + '" stroke="#176E5C" stroke-width="1.5"/>' +
        '<line x1="' + cx + '" y1="' + (cy + 11) + '" x2="' + cx + '" y2="' + (cy + 21) + '" stroke="#176E5C" stroke-width="2.5"/>' +
        '<rect x="' + (cx - 12) + '" y="' + (cy + 20) + '" width="24" height="5" rx="2" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>';
    }
    if (kind === 'tv') {
      return '<rect x="' + (cx - 24) + '" y="' + (cy - 14) + '" width="48" height="30" rx="3" fill="#D9F0E9" stroke="#1B3A5B" stroke-width="2"/>' +
        '<line x1="' + cx + '" y1="' + (cy + 16) + '" x2="' + cx + '" y2="' + (cy + 23) + '" stroke="#1B3A5B" stroke-width="2.5"/>' +
        '<line x1="' + (cx - 12) + '" y1="' + (cy + 23) + '" x2="' + (cx + 12) + '" y2="' + (cy + 23) + '" stroke="#1B3A5B" stroke-width="2.5"/>';
    }
    if (kind === 'tablet') {
      return '<rect x="' + (cx - 22) + '" y="' + (cy - 12) + '" width="44" height="28" rx="4" fill="#1B3A5B"/>' +
        '<rect x="' + (cx - 18) + '" y="' + (cy - 9) + '" width="36" height="22" rx="2" fill="#D9F0E9"/>';
    }
    return '<rect x="' + (cx - 18) + '" y="' + (cy - 12) + '" width="36" height="28" rx="4" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>';
  }
  for (let i = 0; i < Math.min(items.length, 4); i++) {
    const it = items[i], p = pos[i];
    out += '<rect x="' + p.lx + '" y="' + p.ly + '" width="92" height="52" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
    out += '<text x="' + (p.lx + 46) + '" y="' + (p.ly + 21) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">' + escW403(it.name) + '</text>';
    out += '<text x="' + (p.lx + 46) + '" y="' + (p.ly + 43) + '" text-anchor="middle" font-size="15" fill="#1B3A5B">' + escW403(it.price) + '</text>';
    out += icon(it.kind, p.ix + 18, p.iy + 20);
  }
  out += '</svg>';
  return out;
}

const NEW_TOOLS = {
  drawShopItemsw403: drawShopItemsw403
};

REGISTER((function (H) {
  const T = [];

  const KOR_DIG = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  function read4(n) {
    const u = ['천', '백', '십', ''];
    const d = [Math.floor(n / 1000) % 10, Math.floor(n / 100) % 10, Math.floor(n / 10) % 10, n % 10];
    let s = '';
    for (let i = 0; i < 4; i++) {
      if (d[i] > 0) s += (d[i] === 1 && i < 3 ? '' : KOR_DIG[d[i]]) + u[i];
    }
    return s;
  }
  function pad4(n) {
    return String(n).padStart(4, '0');
  }

  // 묶음 1 (번호 1, 4단계)
  T.push({
    id: 'w40301',
    name: '1 큰 수 - N조보다 몇억 큰 수',
    pages: [1],
    level: 4,
    gen(R) {
      const k = R.int(1, 9);
      const prev = k === 1 ? '' : (k - 1) + '조 ';
      const target = k + '조';
      const modes = [
        { idx: [0, 1], a: ['1000억', '100억'], q: '㉠, ㉡' },
        { idx: [1, 2], a: ['100억', '10억'], q: '㉡, ㉢' },
        { idx: [2, 3], a: ['10억', '1억'], q: '㉢, ㉣' },
        { idx: [0, 3], a: ['1000억', '1억'], q: '㉠, ㉣' }
      ];
      const m = R.pick(modes);
      const lines = [
        prev + '9000억보다 [㉠] 큰 수',
        prev + '9900억보다 [㉡] 큰 수',
        prev + '9990억보다 [㉢] 큰 수',
        prev + '9999억보다 [㉣] 큰 수'
      ];
      const figure = {
        tool: 'drawBigNumFlowE110H',
        input: { mode: 'bracket', side: 'left', mainText: target + '는', lines }
      };
      const correct = m.a[0] + ', ' + m.a[1];
      const pool = [
        '1000억, 100억', '100억, 10억', '10억, 1억', '1000억, 1억',
        '100억, 1000억', '10억, 100억', '1억, 10억', '1000만, 100만', '1조, 1000억'
      ].filter(x => x !== correct);
      const { choices, answer } = H.choices(R, correct, pool);
      return {
        question: '그림을 보고 ' + m.q + '에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: target + '는 ' + prev + '9000억보다 1000억, ' + prev + '9900억보다 100억, ' + prev + '9990억보다 10억, ' + prev + '9999억보다 1억 큰 수이다.'
      };
    }
  });

  // 묶음 2 (번호 2, 3단계)
  T.push({
    id: 'w40302',
    name: '2 큰 수 - 조와 억의 관계',
    pages: [2],
    level: 3,
    gen(R) {
      const k = R.int(1, 9);
      const pairs = [
        { u1: '10억', v1: k * 1000, u2: '100억', v2: k * 100 },
        { u1: '1억', v1: k * 10000, u2: '10억', v2: k * 1000 },
        { u1: '10억', v1: k * 1000, u2: '1000억', v2: k * 10 },
        { u1: '100억', v1: k * 100, u2: '1000억', v2: k * 10 }
      ];
      const p = R.pick(pairs);
      const figure = {
        tool: 'drawBigNumFlowE110H',
        input: {
          mode: 'bracket',
          side: 'left',
          mainText: k + '조는',
          lines: [p.u1 + '이 [㉠]개인 수', p.u2 + '이 [㉡]개인 수']
        }
      };
      const correct = '$' + p.v1 + '$, $' + p.v2 + '$';
      const wrongs = [
        '$' + p.v2 + '$, $' + p.v1 + '$',
        '$' + (p.v1 / 10) + '$, $' + (p.v2 / 10) + '$',
        '$' + (p.v1 * 10) + '$, $' + (p.v2 * 10) + '$',
        '$' + (p.v1 / 10) + '$, $' + p.v2 + '$',
        '$' + p.v1 + '$, $' + (p.v2 * 10) + '$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: k + '조는 ' + p.u1 + '이 $' + p.v1 + '$개인 수이고, ' + p.u2 + '이 $' + p.v2 + '$개인 수이다.'
      };
    }
  });

  // 묶음 3 (번호 3, 4, 3단계)
  T.push({
    id: 'w40303',
    name: '3 큰 수 - 밑줄 친 숫자가 나타내는 값 찾기',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const d = R.int(2, 9);
      const totalLen = R.pick([11, 13, 15]);
      const idxs = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 5).sort((a, b) => a - b);
      const pickOrder = R.int(0, 4);
      const targetIdx = idxs[pickOrder];
      const arr = [];
      for (let i = 0; i < totalLen; i++) arr.push(R.int(1, 9));
      for (const ix of idxs) arr[ix] = d;
      for (let i = 0; i < totalLen; i++) {
        if (!idxs.includes(i) && arr[i] === d) arr[i] = (d % 9) + 1;
      }
      const numStr = arr.join('');
      const zeros = '0'.repeat(totalLen - 1 - targetIdx);
      const targetVal = d + zeros;
      const labels = ['①', '②', '③', '④', '⑤'];
      const marks = idxs.map((ix, i) => ({ idx: ix, label: labels[i] }));
      const figure = {
        tool: 'drawDigitMarkE110H',
        input: { mode: 'singleMarks', num: numStr, marks, rounded: true }
      };
      return {
        question: '밑줄 친 숫자가 나타내는 수가 $' + targetVal + '$인 것을 고르세요.',
        figure,
        choices: ['①', '②', '③', '④', '⑤'],
        answer: pickOrder + 1,
        solution: '나타내는 수가 $' + targetVal + '$인 숫자는 ' + labels[pickOrder] + '이다.'
      };
    }
  });

  // 묶음 4 & 5 (번호 5, 6, 3단계)
  T.push({
    id: 'w40304',
    name: '4 큰 수 - 몇억과 몇천몇백몇십억 쓰고 읽기',
    pages: [5, 6],
    level: 3,
    gen(R) {
      const is4digit = R.int(0, 1) === 1;
      let n;
      if (is4digit) {
        n = R.int(1, 9) * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10;
      } else {
        n = R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9);
      }
      const kor = read4(n) + '억';
      const w1 = n + '00000000';
      const w2 = n + '억';
      const figure = {
        tool: 'drawBigNumBoxE110H',
        input: {
          mode: 'textBox',
          topGreenBox: '1억이 ' + n + '개인 수',
          lines: ['쓰기: ' + w1 + ' 또는 [㉠]', '읽기: [㉡]']
        }
      };
      const correct = w2 + ', ' + kor;
      const wrongs = [
        (n * 10) + '억, ' + kor,
        n + '만, ' + read4(n) + '만',
        w2 + ', ' + read4(n) + '만',
        (n * 10) + '만, ' + kor,
        w2 + ', ' + KOR_DIG[Math.floor(n / (is4digit ? 1000 : 100))] + '십억'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수나 말을 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '$1$억이 $' + n + '$개인 수는 $' + w2 + '$이라 쓰고, ' + kor + '이라고 읽는다.'
      };
    }
  });

  // 묶음 6 (번호 7, 3단계)
  T.push({
    id: 'w40305',
    name: '5 큰 수 - 읽기를 보고 수 쓰기',
    pages: [7],
    level: 3,
    gen(R) {
      const m1 = R.int(1, 9) * 100 + R.int(1, 9);
      const u1 = R.int(1, 9) * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9);
      const r1 = read4(m1) + '만 ' + read4(u1);
      const v1 = String(m1) + pad4(u1);

      const j2 = R.int(1, 9);
      const e2 = R.int(1, 9) * 100 + R.int(1, 9) * 10;
      const m2 = R.int(1, 9) * 1000;
      const r2 = read4(j2) + '조 ' + read4(e2) + '억 ' + read4(m2) + '만';
      const v2 = String(j2) + pad4(e2) + pad4(m2) + '0000';

      const askFirst = R.int(0, 1) === 0;
      const figure = {
        tool: 'drawPlaceTableE110H',
        input: {
          mode: 'readTable',
          headers: ['수', '읽기'],
          rows: [
            [askFirst ? '□' : v1, r1],
            [askFirst ? v2 : '□', r2]
          ]
        }
      };
      const ansStr = askFirst ? v1 : v2;
      const korStr = askFirst ? r1 : r2;
      const wrongsRaw = askFirst
        ? [
            String(m1) + '0' + pad4(u1),
            String(m1 * 10) + pad4(u1),
            String(m1) + String(u1).slice(0, 3),
            String(m1 + 10) + pad4(u1),
            String(m1) + pad4(u1 + 10)
          ]
        : [
            String(j2) + String(e2) + pad4(m2) + '0000',
            String(j2) + pad4(e2) + pad4(m2) + '000',
            String(j2) + pad4(e2 * 10) + pad4(m2) + '0000',
            String(j2) + pad4(e2) + String(m2) + '0000',
            String(j2) + pad4(e2 + 1) + pad4(m2) + '0000'
          ];
      const wrongs = [...new Set(wrongsRaw.filter(x => x !== ansStr))];
      const { choices, answer } = H.choices(R, '$' + ansStr + '$', wrongs.map(x => '$' + x + '$'));
      return {
        question: '표를 보고 □ 안에 알맞은 수를 고르세요.',
        figure,
        choices,
        answer,
        solution: korStr + H.josa(korStr, '을를') + ' 수로 쓰면 $' + ansStr + '$이다.'
      };
    }
  });

  // 묶음 7 (번호 8, 9, 2단계)
  T.push({
    id: 'w40306',
    name: '6 큰 수 - 특정 자리의 숫자 구하기',
    pages: [8, 9],
    level: 2,
    gen(R) {
      const isJo = R.int(0, 1) === 0;
      const places = isJo
        ? [
            { name: '백조', offset: 14 },
            { name: '십조', offset: 13 },
            { name: '조', offset: 12 },
            { name: '천억', offset: 11 },
            { name: '백억', offset: 10 }
          ]
        : [
            { name: '천억', offset: 11 },
            { name: '백억', offset: 10 },
            { name: '십억', offset: 9 },
            { name: '억', offset: 8 },
            { name: '천만', offset: 7 }
          ];
      const totalLen = isJo ? 15 : 12;
      const nonZeroLen = isJo ? 9 : 8;
      const digs = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], nonZeroLen);
      const numStr = digs.join('') + '0'.repeat(totalLen - nonZeroLen);
      const pl = R.pick(places);
      const idx = totalLen - 1 - pl.offset;
      const ans = Number(numStr[idx]);
      const figure = {
        tool: 'drawBigNumBoxE110H',
        input: { mode: 'textBox', lines: [numStr] }
      };
      return {
        question: pl.name + '의 자리 숫자를 쓰세요.',
        figure,
        answer: ans,
        solution: '$' + numStr + '$에서 ' + pl.name + '의 자리 숫자는 $' + ans + '$이다.'
      };
    }
  });

  // 묶음 8 (번호 10, 11, 3단계)
  T.push({
    id: 'w40307',
    name: '7 큰 수 - 큰 수 읽기',
    pages: [10, 11],
    level: 3,
    gen(R) {
      const style = R.int(0, 1);
      let j, e, m, u;
      if (style === 0) {
        j = R.int(1, 9);
        e = R.int(1, 9) * 100;
        m = R.int(1, 9) * 1000 + R.int(1, 9) * 100;
        u = R.int(1, 9) * 10 + R.int(1, 9);
      } else {
        j = R.int(1, 9) * 1000 + R.int(1, 9) * 100 + R.int(1, 9);
        e = R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9);
        m = R.int(1, 9) * 10 + R.int(1, 9);
        u = R.int(1, 9);
      }
      const numStr = String(j) + pad4(e) + pad4(m) + pad4(u);
      const correct = read4(j) + '조 ' + read4(e) + '억 ' + read4(m) + '만 ' + read4(u);
      const figure = {
        tool: 'drawBigNumBoxE110H',
        input: { mode: 'textBox', lines: [numStr] }
      };
      const w1 = read4(j) + '조 ' + read4(e * 10 % 10000 || e + 10) + '억 ' + read4(m) + '만 ' + read4(u);
      const w2 = read4(j) + '조 ' + read4(e) + '억 ' + read4(m) + '만 ' + read4(u * 10);
      const w3 = read4(j) + '억 ' + read4(e) + '만 ' + read4(m) + '천 ' + read4(u);
      const w4 = read4(j) + '조 ' + read4(m) + '억 ' + read4(e) + '만 ' + read4(u);
      const w5 = read4(j + 1) + '조 ' + read4(e) + '억 ' + read4(m) + '만 ' + read4(u);
      const { choices, answer } = H.choices(R, correct, [w1, w2, w3, w4, w5]);
      return {
        question: '수를 바르게 읽은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '$' + numStr + '$' + H.josa(numStr, '은는') + ' ' + correct + H.josa(correct, '으로') + ' 읽는다.'
      };
    }
  });

  // 묶음 9 (번호 12, 13, 4단계)
  T.push({
    id: 'w40308',
    name: '8 큰 수 - 읽기를 조, 억, 만 단위로 나타내기',
    pages: [12, 13],
    level: 4,
    gen(R) {
      const hasIl = R.int(0, 1) === 0;
      const j = hasIl ? R.int(2, 9) : R.int(1, 9) * 1000 + R.int(1, 9) * 100 + R.int(1, 9);
      const e = hasIl
        ? R.int(1, 9) * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9)
        : R.int(1, 9) * 10 + R.int(1, 9);
      const m = hasIl
        ? R.int(1, 9) * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9)
        : R.int(1, 9) * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10;
      const u = hasIl ? R.int(1, 9) * 1000 : 0;

      const kor = read4(j) + '조 ' + read4(e) + '억 ' + read4(m) + '만' + (hasIl ? ' ' + read4(u) : '');
      const eq = hasIl ? '= [㉠]조 [㉡]억 [㉢]만 [㉣]' : '= [㉠]조 [㉡]억 [㉢]만';
      const figure = {
        tool: 'drawBigNumBoxE110H',
        input: { mode: 'textBox', lines: [kor, eq] }
      };
      const correct = hasIl
        ? '$' + j + '$, $' + e + '$, $' + m + '$, $' + u + '$'
        : '$' + j + '$, $' + e + '$, $' + m + '$';
      const wrongs = hasIl
        ? [
            '$' + j + '$, $' + m + '$, $' + e + '$, $' + u + '$',
            '$' + j + '$, $' + e + '$, $' + m + '$, $' + (u / 10) + '$',
            '$' + (j * 10) + '$, $' + e + '$, $' + m + '$, $' + u + '$',
            '$' + j + '$, $' + (e + 100) + '$, $' + m + '$, $' + u + '$',
            '$' + j + '$, $' + e + '$, $' + (m + 10) + '$, $' + u + '$'
          ]
        : [
            '$' + j + '$, $' + m + '$, $' + e + '$',
            '$' + j + '$, $' + (e * 10) + '$, $' + m + '$',
            '$' + j + '$, $' + e + '$, $' + (m / 10) + '$',
            '$' + (j + 100) + '$, $' + e + '$, $' + m + '$',
            '$' + (j - 1) + '$, $' + (e * 100) + '$, $' + m + '$'
          ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const labels = hasIl ? '㉠, ㉡, ㉢, ㉣' : '㉠, ㉡, ㉢';
      return {
        question: labels + '에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: kor + H.josa(kor, '은는') + ' $' + j + '$조 $' + e + '$억 $' + m + '$만' + (hasIl ? ' $' + u + '$' : '') + '이다.'
      };
    }
  });

  // 묶음 10 (번호 14, 15, 2단계)
  T.push({
    id: 'w40309',
    name: '9 큰 수 - 밑줄 친 두 숫자가 나타내는 값',
    pages: [14, 15],
    level: 2,
    gen(R) {
      const nonZero = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 8);
      const numStr = nonZero.join('') + '00000000';
      const idx1 = R.int(0, 2);
      const idx2 = R.int(5, 7);
      const d1 = numStr[idx1], d2 = numStr[idx2];
      const v1 = d1 + '0'.repeat(15 - idx1);
      const v2 = d2 + '0'.repeat(15 - idx2);
      const figure = {
        tool: 'drawDigitMarkE110H',
        input: {
          mode: 'singleMarks',
          num: numStr,
          marks: [{ idx: idx1, label: '㉠' }, { idx: idx2, label: '㉡' }]
        }
      };
      const correct = '㉠ $' + v1 + '$, ㉡ $' + v2 + '$';
      const wrongs = [
        '㉠ $' + v1.slice(0, -1) + '$, ㉡ $' + v2 + '$',
        '㉠ $' + v1 + '$, ㉡ $' + v2.slice(0, -1) + '$',
        '㉠ $' + v1.slice(0, -1) + '$, ㉡ $' + v2.slice(0, -1) + '$',
        '㉠ $' + v1 + '0$, ㉡ $' + v2 + '$',
        '㉠ $' + v1 + '$, ㉡ $' + v2 + '0$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠과 ㉡이 나타내는 값을 바르게 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '㉠은 $' + v1 + '$을 나타내고, ㉡은 $' + v2 + '$을 나타낸다.'
      };
    }
  });

  // 묶음 11 (번호 16, 3단계)
  T.push({
    id: 'w40310',
    name: '10 큰 수 - 서로 다른 숫자가 나타내는 값의 배수 관계',
    pages: [16],
    level: 3,
    gen(R) {
      const pairs = [[2, 1], [4, 2], [6, 3], [8, 4], [6, 2], [9, 3], [8, 2]];
      const [d1, d2] = R.pick(pairs);
      const diff = R.pick([2, 3, 4]);
      const idx1 = R.int(0, 8 - diff);
      const idx2 = idx1 + diff;
      const pool = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== d1 && x !== d2);
      const picks = R.sample(pool, 7);
      let p = 0;
      const arr = [];
      for (let i = 0; i < 9; i++) {
        if (i === idx1) arr.push(d1);
        else if (i === idx2) arr.push(d2);
        else arr.push(picks[p++]);
      }
      const numStr = arr.join('');
      const ratio = (d1 / d2) * Math.pow(10, diff);
      const v1 = d1 * Math.pow(10, 8 - idx1);
      const v2 = d2 * Math.pow(10, 8 - idx2);
      const figure = {
        tool: 'drawDigitMarkE110H',
        input: {
          mode: 'singleMarks',
          num: numStr,
          rounded: true,
          marks: [
            { idx: idx1, label: '㉠', arrow: true },
            { idx: idx2, label: '㉡', arrow: true }
          ]
        }
      };
      return {
        question: '㉠이 나타내는 수는 ㉡이 나타내는 수의 몇 배인지 구하세요.',
        figure,
        answer: ratio,
        solution: '㉠은 $' + v1 + '$이고 ㉡은 $' + v2 + '$이므로 $' + ratio + '$배이다.'
      };
    }
  });

  // 묶음 12 (번호 17, 3단계)
  T.push({
    id: 'w40311',
    name: '11 큰 수 - 같은 숫자가 나타내는 값의 배수 관계',
    pages: [17],
    level: 3,
    gen(R) {
      const d = R.int(2, 9);
      const diff = R.pick([3, 4, 5, 6]);
      const idx1 = R.int(2, 14 - diff);
      const idx2 = idx1 + diff;
      const pool = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== d);
      const arr = [];
      for (let i = 0; i < 16; i++) {
        if (i === idx1 || i === idx2) arr.push(d);
        else arr.push(R.pick(pool));
      }
      const numStr = arr.join('');
      const ratio = Math.pow(10, diff);
      const figure = {
        tool: 'drawDigitMarkE110H',
        input: {
          mode: 'singleMarks',
          num: numStr,
          marks: [{ idx: idx1, label: '㉠' }, { idx: idx2, label: '㉡' }]
        }
      };
      return {
        question: '㉠이 나타내는 수는 ㉡이 나타내는 수의 몇 배인지 구하세요.',
        figure,
        answer: ratio,
        solution: '㉠과 ㉡은 같은 숫자 $' + d + '$이고 자리가 $' + diff + '$칸 차이 나므로 $' + ratio + '$배이다.'
      };
    }
  });

  // 묶음 13 (번호 18, 19, 4단계)
  T.push({
    id: 'w40312',
    name: '12 큰 수 - 수를 보고 바르게 설명한 것 고르기',
    pages: [18, 19],
    level: 4,
    gen(R) {
      const digs = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 7);
      const numStr = digs.join('') + '00000000';
      const placeNames = ['백조', '십조', '조', '천억', '백억', '십억', '억'];
      const placeUnits = ['100조', '10조', '1조', '1000억', '100억', '10억', '1억'];
      const idxs = R.sample([0, 1, 2, 3, 4, 5, 6], 5);
      const correctPos = idxs[0];
      const correctType = R.int(0, 2);
      function makeStmt(pos, type, isTrue) {
        const d = digs[pos];
        const pName = placeNames[pos];
        const wrongPos = (pos + R.int(1, 6)) % 7;
        const wrongD = digs[wrongPos];
        const wrongPName = placeNames[wrongPos];
        if (type === 0) {
          return '숫자 ' + d + H.josa(d, '은는') + ' ' + (isTrue ? pName : wrongPName) + '의 자리 숫자입니다.';
        }
        if (type === 1) {
          return pName + '의 자리 숫자는 ' + (isTrue ? d : wrongD) + '입니다.';
        }
        const z = 14 - pos;
        const val = isTrue ? d + '0'.repeat(z) : d + '0'.repeat(z === 14 ? 12 : z - 1);
        return '숫자 ' + d + H.josa(d, '은는') + ' ' + val + H.josa(val, '을를') + ' 나타냅니다.';
      }
      const correct = makeStmt(correctPos, correctType, true);
      const wrongs = [
        makeStmt(idxs[1], 0, false),
        makeStmt(idxs[2], 1, false),
        makeStmt(idxs[3], 2, false),
        makeStmt(idxs[4], 0, false),
        makeStmt(idxs[0], (correctType + 1) % 3, false)
      ];
      const figure = {
        tool: 'drawBigNumBoxE110H',
        input: { mode: 'textBox', lines: [numStr] }
      };
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '수를 보고 바르게 설명한 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '$' + numStr + '$에서 ' + placeNames[correctPos] + '의 자리 숫자는 $' + digs[correctPos] + '$이다.'
      };
    }
  });

  // 묶음 14 (번호 20, 2단계)
  T.push({
    id: 'w40313',
    name: '13 큰 수 - 몇억씩 뛰어 세기 (연결 상자, 2단계)',
    pages: [20],
    level: 2,
    gen(R) {
      const step = R.pick([1, 2, 5, 10]);
      const eStart = R.int(10, 50);
      const mPart = R.int(1, 9) * 1000;
      const fmt = (e) => e + '억 ' + mPart + '만';
      const items = [
        fmt(eStart),
        fmt(eStart + step),
        '',
        fmt(eStart + step * 3),
        '㉠'
      ];
      const figure = {
        tool: 'drawJumpChainE111H',
        input: { mode: 'chain', items, perRow: 3, color: '보라' }
      };
      const ansE = eStart + step * 4;
      const correct = ansE + '억 ' + mPart + '만';
      const wrongs = [
        (eStart + step * 2) + '억 ' + mPart + '만',
        (ansE - 1) + '억 ' + (mPart + 1000) + '만',
        ansE + '억 ' + (mPart + 1000) + '만',
        (ansE + step) + '억 ' + mPart + '만',
        (ansE + 1) + '억 ' + mPart + '만'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '$' + step + '$억씩 뛰어서 셀 때, ㉠에 알맞은 수를 고르세요.',
        figure,
        choices,
        answer,
        solution: '$' + fmt(eStart + step * 3) + '$에서 $' + step + '$억만큼 더 뛰어서 세면 $' + correct + '$이다.'
      };
    }
  });

  // 묶음 15 (번호 21, 3단계)
  T.push({
    id: 'w40314',
    name: '14 큰 수 - 몇억씩 뛰어 세기 (구름 상자)',
    pages: [21],
    level: 3,
    gen(R) {
      const step = R.pick([2, 3, 4, 5]);
      const e0 = R.int(100, 400);
      const m = R.int(1, 9) * 1000;
      const fmt = (e) => e + '억 ' + m + '만';
      const figure = {
        tool: 'drawBigNumFlowE110H',
        input: { mode: 'chain', items: [fmt(e0), fmt(e0 + step), '㉠', '㉡', fmt(e0 + step * 4)] }
      };
      const a1 = fmt(e0 + step * 2);
      const a2 = fmt(e0 + step * 3);
      const correct = a1 + ', ' + a2;
      const wrongs = [
        a2 + ', ' + a1,
        fmt(e0 + step * 2 - 1) + ', ' + a2,
        a1 + ', ' + fmt(e0 + step * 3 + 1),
        fmt(e0 + step + 1) + ', ' + fmt(e0 + step * 2 + 1),
        (e0 + step * 2) + '억 ' + (m + 100) + '만, ' + a2
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '$' + step + '$억씩 뛰어 세어 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '$' + step + '$억씩 커지므로 ㉠은 ' + a1 + ', ㉡은 ' + a2 + '이다.'
      };
    }
  });

  // 묶음 16 (번호 22~29, 2단계)
  T.push({
    id: 'w40315',
    name: '15 큰 수 - 얼마씩 뛰어 세었는지 구하기',
    pages: [22, 23, 24, 25, 26, 27, 28, 29],
    level: 2,
    gen(R) {
      const kind = R.int(0, 3);
      let items, correct, wrongs, perRow = 3, rounded = false, color = R.pick(['초록', '파랑', '보라']);
      if (kind === 0) {
        const step = R.pick([10, 100, 1000]);
        const start = R.int(10, 40) * 100 + R.int(1, 8) * 10;
        items = [0, 1, 2, 3, 4, 5].map(i => (start + i * step) + '만');
        correct = step + '만';
        wrongs = ['1만', '10만', '50만', '100만', '500만', '1000만', '5000만'].filter(x => x !== correct);
        rounded = true;
      } else if (kind === 1) {
        const j = R.int(1, 9);
        const step = R.pick([10, 100]);
        const eStart = R.int(1, 3) * 100 + R.int(1, 9) * 10;
        items = [0, 1, 2, 3, 4, 5].map(i => j + '조 ' + (eStart + i * step) + '억');
        correct = step + '억';
        wrongs = ['1억', '10억', '100억', '1000억', '1조', '10조'].filter(x => x !== correct);
      } else if (kind === 2) {
        const step = R.pick([10, 100]);
        const start = R.int(2, 8) * 100 + R.int(1, 5) * 10;
        items = [0, 1, 2, 3].map(i => (start + i * step) + '조');
        perRow = 4;
        correct = step + '조';
        wrongs = ['100억', '1000억', '1조', '10조', '50조', '100조', '1000조'].filter(x => x !== correct);
      } else {
        const j = R.int(1, 5);
        items = [
          (j === 1 ? '' : (j - 1) + '조 ') + '8000억',
          (j === 1 ? '' : (j - 1) + '조 ') + '9000억',
          j + '조',
          j + '조 1000억'
        ];
        perRow = 2;
        correct = '1000억';
        wrongs = ['1억', '10억', '50억', '100억', '1조'];
      }
      const figure = {
        tool: 'drawJumpChainE111H',
        input: { mode: 'chain', items, perRow, color, rounded }
      };
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '얼마씩 뛰어 센 것인지 고르세요.',
        figure,
        choices,
        answer,
        solution: '수들이 ' + correct + '씩 커지므로 ' + correct + '씩 뛰어 센 것이다.'
      };
    }
  });

  // 묶음 17 (번호 30, 4단계)
  T.push({
    id: 'w40316',
    name: '16 큰 수 - 가로·세로 뛰어 세기 규칙 (타원 격자)',
    pages: [30],
    level: 4,
    gen(R) {
      const base = R.int(10, 50) * 100 + R.int(1, 5) * 10;
      const rStep = R.pick([100, 200]);
      const cStep = R.pick([10, 20]);
      const val = (r, c) => (base + r * rStep + c * cStep) + '조';
      const cells = [
        { r: 0, c: 0, text: val(0, 0) },
        { r: 1, c: 0, text: val(1, 0) },
        { r: 1, c: 2, text: val(1, 2) },
        { r: 2, c: 0, text: val(2, 0) },
        { r: 2, c: 1, text: '㉠' },
        { r: 2, c: 2, text: val(2, 2) },
        { r: 2, c: 3, text: val(2, 3) },
        { r: 3, c: 0, text: val(3, 0) },
        { r: 3, c: 2, text: '㉡' },
        { r: 4, c: 2, text: val(4, 2) }
      ];
      const figure = {
        tool: 'drawJumpChainE111H',
        input: { mode: 'ovalGrid', rows: 5, cols: 4, cells, color: '보라' }
      };
      const a1 = val(2, 1);
      const a2 = val(3, 2);
      const correct = a1 + ', ' + a2;
      const wrongs = [
        a2 + ', ' + a1,
        val(2, 1).replace('조', '') - cStep + '조, ' + a2,
        a1 + ', ' + (base + 3 * rStep + 3 * cStep) + '조',
        (base + 2 * rStep + 2 * cStep) + '조, ' + (base + 4 * rStep + 2 * cStep) + '조',
        (base + rStep + cStep) + '조, ' + a2
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '규칙에 따라 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '세로는 $' + rStep + '$조씩, 가로는 $' + cStep + '$조씩 커지므로 ㉠은 ' + a1 + ', ㉡은 ' + a2 + '이다.'
      };
    }
  });

  // 묶음 18 (번호 31, 32, 4단계)
  T.push({
    id: 'w40317',
    name: '17 큰 수 - 뛰어 세기를 하여 만든 수에서 처음 수 구하기',
    pages: [31, 32],
    level: 4,
    gen(R) {
      const stepE = R.pick([20, 30, 40, 50, 200, 300, 400]);
      const cnt = R.int(4, 7);
      const diffE = stepE * cnt;
      const j = R.int(1, 6);
      const remE = R.int(1, Math.floor((diffE - 10) / 10)) * 10;
      const endTotalE = j * 10000 + (stepE >= 200 ? 0 : remE);
      const startTotalE = endTotalE - diffE;
      const fmtE = (tot) => {
        const jo = Math.floor(tot / 10000);
        const eok = tot % 10000;
        if (jo === 0) return eok + '억';
        if (eok === 0) return jo + '조';
        return jo + '조 ' + eok + '억';
      };
      const endStr = fmtE(endTotalE);
      const correct = fmtE(startTotalE);
      const wrongs = [
        fmtE(startTotalE - stepE),
        fmtE(startTotalE + stepE),
        fmtE(endTotalE + diffE),
        fmtE(startTotalE + 100),
        fmtE(startTotalE - 100)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '어떤 수에서 $' + stepE + '$억씩 큰 수로 $' + cnt + '$번 뛰어서 세었더니 ' + endStr + H.josa(endStr, '이가') + ' 되었습니다. 어떤 수를 고르세요.',
        choices,
        answer,
        solution: '$' + stepE + '$억씩 $' + cnt + '$번 뛰어 세면 $' + diffE + '$억만큼 커지므로 어떤 수는 ' + endStr + '보다 $' + diffE + '$억 작은 ' + correct + '이다.'
      };
    }
  });

  // 묶음 19 (번호 33, 34, 4단계)
  T.push({
    id: 'w40318',
    name: '18 큰 수 - 뛰어 세기 실생활 활용',
    pages: [33, 34],
    level: 4,
    gen(R) {
      const isMonth = R.int(0, 1) === 0;
      if (isMonth) {
        const name = R.pick(['지우', '하준', '서연', '민준', '수아']);
        const curMonth = R.int(2, 5);
        const startMan = R.int(3, 7);
        const stepWon = R.pick([12000, 13000, 14000, 15000, 16000]);
        const needMonths = R.int(3, 5);
        const prevSum = startMan * 10000 + stepWon * (needMonths - 1);
        const targetMan = Math.floor(prevSum / 10000) + 1;
        const ans = curMonth + needMonths;
        return {
          question: name + '는 올해 $' + curMonth + '$월 달까지 용돈을 $' + startMan + '$만 원 모았고 앞으로 매달 $' + stepWon + '$원씩 모으려고 합니다. 모은 돈이 처음으로 $' + targetMan + '$만 원을 넘는 때는 몇 월인지 구하세요.',
          answer: ans,
          solution: '매달 $' + stepWon + '$원씩 $' + needMonths + '$번 모으면 $' + targetMan + '$만 원을 넘으므로 $' + ans + '$월이다.'
        };
      } else {
        const item = R.pick(['테니스공', '탁구공', '골프공', '야구공', '볼펜', '지우개']);
        const dailyMan = R.pick([30, 40, 50, 60, 80]);
        const curMan = R.int(10, 30) * 10;
        const days = R.int(4, 8);
        const targetMan = curMan + dailyMan * days;
        return {
          question: item + H.josa(item, '을를') + ' 매일 $' + dailyMan + '$만 개씩 만드는 공장에서 오늘까지 $' + curMan + '$만 개를 만들었습니다. ' + item + ' $' + targetMan + '$만 개를 만들려면 앞으로 며칠이 더 걸리는지 구하세요.',
          answer: days,
          solution: '앞으로 $' + (targetMan - curMan) + '$만 개를 더 만들어야 하므로 매일 $' + dailyMan + '$만 개씩 $' + days + '$일이 더 걸린다.'
        };
      }
    }
  });

  // 묶음 20 (번호 35~42, 2단계)
  T.push({
    id: 'w40319',
    name: '19 큰 수 - 두 수의 크기 비교',
    pages: [35, 36, 37, 38, 39, 40, 41, 42],
    level: 2,
    gen(R) {
      const pairs = [];
      for (let i = 0; i < 5; i++) {
        const sameLen = R.int(0, 2) !== 0;
        let a, b;
        if (sameLen) {
          const len = R.pick([8, 9, 11]);
          const prefixLen = R.int(2, 4);
          let pre = String(R.int(1, 9));
          for (let k = 1; k < prefixLen; k++) pre += R.int(1, 9);
          const d1 = R.int(1, 8);
          const d2 = R.int(d1 + 1, 9);
          let suf1 = '', suf2 = '';
          for (let k = prefixLen + 1; k < len; k++) {
            suf1 += R.int(1, 9);
            suf2 += R.int(1, 9);
          }
          a = Number(pre + d1 + suf1);
          b = Number(pre + d2 + suf2);
          if (R.int(0, 1) === 0) { const t = a; a = b; b = t; }
        } else {
          const len1 = R.pick([6, 8]);
          const len2 = len1 + 1;
          a = R.int(Math.pow(10, len1 - 1), Math.pow(10, len1) - 1);
          b = R.int(Math.pow(10, len2 - 1), Math.pow(10, len2) - 1);
          if (R.int(0, 1) === 0) { const t = a; a = b; b = t; }
        }
        pairs.push([a, b]);
      }
      const correctPair = pairs[0];
      const op = correctPair[0] > correctPair[1] ? '>' : '<';
      const correct = '$' + correctPair[0] + ' ' + op + ' ' + correctPair[1] + '$';
      const wrongs = [];
      for (let i = 1; i < 5; i++) {
        const [x, y] = pairs[i];
        const wOp = i === 4 ? '=' : (x > y ? '<' : '>');
        wrongs.push('$' + x + ' ' + wOp + ' ' + y + '$');
      }
      wrongs.push('$' + correctPair[0] + ' = ' + correctPair[1] + '$');
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '두 수의 크기를 바르게 비교한 것을 고르세요.',
        choices,
        answer,
        solution: '자리 수와 높은 자리의 숫자를 차례로 비교하면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 21 (번호 43, 2단계)
  T.push({
    id: 'w40320',
    name: '20 큰 수 - 가장 큰 수 찾기',
    pages: [43],
    level: 2,
    gen(R) {
      const pre = String(R.int(2, 8)) + String(R.int(1, 9)) + '0';
      const mids = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 5);
      const nums = mids.map(m => {
        let s = pre + m;
        for (let i = 0; i < 5; i++) s += R.int(1, 9);
        return s + '00';
      });
      const askMax = R.int(0, 1) === 0;
      const sorted = nums.slice().sort((a, b) => (askMax ? Number(b) - Number(a) : Number(a) - Number(b)));
      const correct = '$' + sorted[0] + '$';
      const wrongs = sorted.slice(1).map(x => '$' + x + '$');
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '가장 ' + (askMax ? '큰' : '작은') + ' 수를 고르세요.',
        choices,
        answer,
        solution: '높은 자리부터 숫자를 차례로 비교하면 가장 ' + (askMax ? '큰' : '작은') + ' 수는 ' + correct + '이다.'
      };
    }
  });

  // 묶음 22 (번호 44, 3단계)
  T.push({
    id: 'w40321',
    name: '21 큰 수 - 표에서 가장 큰 수 찾기',
    pages: [44],
    level: 3,
    gen(R) {
      const cityPool = ['뉴욕', '멕시코시티', '상하이', '뉴델리', '도쿄', '상파울루', '카이로'];
      const cities = R.sample(cityPool, 5);
      const pops = R.sample([18, 21, 24, 27, 31, 35, 39, 43], 5).map(p => p * 1000000 + R.int(11, 99) * 10000);
      const year = R.pick([2030, 2035, 2040]);
      const askMax = R.int(0, 1) === 0;
      const figure = {
        tool: 'drawPlaceTableE110H',
        input: {
          mode: 'readTable',
          headers: ['도시', year + '년 예상 인구수'],
          rows: cities.map((c, i) => [c, pops[i] + '명'])
        }
      };
      let bestIdx = 0;
      for (let i = 1; i < 5; i++) {
        if (askMax ? pops[i] > pops[bestIdx] : pops[i] < pops[bestIdx]) bestIdx = i;
      }
      const correct = cities[bestIdx];
      const wrongs = cities.filter((_, i) => i !== bestIdx);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: year + '년 도시별 예상 인구수를 나타낸 표입니다. 예상 인구수가 가장 ' + (askMax ? '많은' : '적은') + ' 도시를 고르세요.',
        figure,
        choices,
        answer,
        solution: '예상 인구수를 비교하면 ' + correct + '가 $' + pops[bestIdx] + '$명으로 가장 ' + (askMax ? '많다' : '적다') + '.'
      };
    }
  });

  // 묶음 23 (번호 45, 46, 4단계)
  T.push({
    id: 'w40322',
    name: '22 큰 수 - 수 카드로 가장 큰 수와 가장 작은 수 만들기',
    pages: [45, 46],
    level: 4,
    gen(R) {
      const nonZero = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 7);
      const cards = R.shuffle([0, ...nonZero]);
      const asc = nonZero.slice().sort((a, b) => a - b);
      const desc = nonZero.slice().sort((a, b) => b - a);
      const maxStr = desc.join('') + '0';
      const minStr = asc[0] + '0' + asc.slice(1).join('');
      const figure = {
        tool: 'drawCardsE111H',
        input: { cards }
      };
      const correct = '$' + maxStr + '$, $' + minStr + '$';
      const wMin1 = '0' + asc.join('');
      const wMin2 = asc.join('') + '0';
      const wMax1 = desc.slice(0, 6).join('') + '0' + desc[6];
      const wMin3 = asc[1] + '0' + asc[0] + asc.slice(2).join('');
      const wrongs = [
        '$' + maxStr + '$, $' + wMin1 + '$',
        '$' + maxStr + '$, $' + wMin2 + '$',
        '$' + wMax1 + '$, $' + minStr + '$',
        '$' + maxStr + '$, $' + wMin3 + '$',
        '$' + wMax1 + '$, $' + wMin2 + '$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '수 카드를 한 번씩 모두 사용하여 만들 수 있는 여덟 자리 수 중에서 가장 큰 수와 가장 작은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '가장 큰 수는 큰 숫자부터 차례로 놓은 $' + maxStr + '$이고, 가장 작은 수는 첫째 자리에 $0$이 올 수 없으므로 $' + minStr + '$이다.'
      };
    }
  });

  // 묶음 24 (번호 47, 48, 4단계)
  T.push({
    id: 'w40323',
    name: '23 큰 수 - 부등식을 만족하는 □ 안의 숫자 개수',
    pages: [47, 48],
    level: 4,
    gen(R) {
      const isLong = R.int(0, 1) === 1;
      const isLess = R.int(0, 1) === 0;
      const lead = isLong ? String(R.int(11, 89)) : String(R.int(2, 8));
      const d = R.int(2, 7);
      const tailLen = isLong ? 9 : 6;
      let tail1 = '', tail2 = '';
      for (let i = 0; i < tailLen; i++) {
        tail1 += R.int(1, 8);
        tail2 += R.int(1, 8);
      }
      if (Number(tail1) === Number(tail2)) tail1 = '9' + tail1.slice(1);
      const leftTailBigger = Number(tail1) > Number(tail2);
      const leftNum = lead + d + tail1;
      const rightPre = lead;
      const rightSuf = tail2;
      const op = isLess ? '<' : '>';
      let count = 0;
      for (let x = 0; x <= 9; x++) {
        let ok;
        if (x !== d) {
          ok = isLess ? (d < x) : (d > x);
        } else {
          ok = isLess ? !leftTailBigger : leftTailBigger;
        }
        if (ok) count++;
      }
      const figure = {
        tool: 'drawTextBoxE112H',
        input: { mode: 'compare', expr: leftNum + ' ' + op + ' ' + rightPre + '[□]' + rightSuf }
      };
      return {
        question: '□ 안에 들어갈 수 있는 숫자는 모두 몇 개인지 구하세요. (단, $0$부터 $9$까지의 숫자입니다.)',
        figure,
        answer: count,
        solution: '두 수의 높은 자리부터 차례로 비교하면 □ 안에 들어갈 수 있는 숫자는 모두 $' + count + '$개이다.'
      };
    }
  });

  // 묶음 25 (번호 49, 50, 3단계)
  T.push({
    id: 'w40324',
    name: '24 큰 수 - 모은 돈으로 살 수 있는 물건 찾기',
    pages: [49, 50],
    level: 3,
    gen(R) {
      const name = R.pick(['지민', '하준', '서연', '민수', '수아', '도윤']);
      const budgetMan = R.int(11, 25);
      const budget = budgetMan * 10000;
      const sets = [
        [
          { kind: 'bag', name: '가방' },
          { kind: 'microwave', name: '전자레인지' },
          { kind: 'shoes', name: '운동화' },
          { kind: 'bike', name: '자전거' }
        ],
        [
          { kind: 'fan', name: '선풍기' },
          { kind: 'tv', name: '텔레비전' },
          { kind: 'shoes', name: '신발' },
          { kind: 'tablet', name: '태블릿 PC' }
        ]
      ];
      const baseItems = R.pick(sets);
      const cheapIdx = R.int(0, 3);
      const cheapPrice = (budgetMan - R.int(2, 4)) * 10000 + 5000;
      const otherPrices = [
        (budgetMan + 1) * 10000,
        (budgetMan + R.int(4, 9)) * 10000,
        (budgetMan + R.int(11, 19)) * 10000
      ];
      let pIdx = 0;
      const items = baseItems.map((it, i) => {
        const pr = i === cheapIdx ? cheapPrice : otherPrices[pIdx++];
        return { kind: it.kind, name: it.name, price: pr + '원', numPrice: pr };
      });
      const figure = {
        tool: 'drawShopItemsw403',
        input: { items }
      };
      const correct = items[cheapIdx].name;
      const wrongs = items.filter((_, i) => i !== cheapIdx).map(x => x.name);
      wrongs.push('살 수 있는 물건이 없습니다');
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: name + '이가 $' + budgetMan + '$만 원을 모았습니다. ' + name + '이가 모은 돈으로 살 수 있는 물건을 고르세요.',
        figure,
        choices,
        answer,
        solution: '$' + budgetMan + '$만 원은 $' + budget + '$원이므로 $' + budget + '$원보다 싼 ' + correct + H.josa(correct, '을를') + ' 살 수 있다.'
      };
    }
  });

  // 묶음 26 (번호 51, 3단계)
  T.push({
    id: 'w40325',
    name: '25 큰 수 - 몇억씩 뛰어 세기 (연결 상자, 3단계)',
    pages: [51],
    level: 3,
    gen(R) {
      const step = R.pick([1, 2, 3, 5]);
      const eStart = R.int(15, 60);
      const mPart = R.int(1, 9) * 1000;
      const fmt = (e) => e + '억 ' + mPart + '만';
      const items = [
        fmt(eStart),
        fmt(eStart + step),
        '',
        fmt(eStart + step * 3),
        '㉠'
      ];
      const figure = {
        tool: 'drawJumpChainE111H',
        input: { mode: 'chain', items, perRow: 3, color: '보라' }
      };
      const ansE = eStart + step * 4;
      const correct = ansE + '억 ' + mPart + '만';
      const wrongs = [
        (eStart + step * 2) + '억 ' + mPart + '만',
        (ansE - 1) + '억 ' + (mPart + 1000) + '만',
        ansE + '억 ' + (mPart + 1000) + '만',
        (ansE + step) + '억 ' + mPart + '만',
        (ansE + 1) + '억 ' + mPart + '만'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '$' + step + '$억씩 뛰어서 셀 때, ㉠에 알맞은 수를 고르세요.',
        figure,
        choices,
        answer,
        solution: '$' + fmt(eStart + step * 3) + '$에서 $' + step + '$억만큼 더 뛰어서 세면 $' + correct + '$이다.'
      };
    }
  });

  // 묶음 27 (번호 52, 2단계)
  T.push({
    id: 'w40326',
    name: '26 큰 수 - 한 줄 연결 상자에서 뛰어 세기',
    pages: [52],
    level: 2,
    gen(R) {
      const unit = R.pick(['억', '조']);
      const step = R.pick([1, 2, 5, 10]);
      const start = R.int(15, 70);
      const items = [
        start + unit,
        (start + step) + unit,
        '',
        '',
        '㉠'
      ];
      const figure = {
        tool: 'drawJumpChainE111H',
        input: { mode: 'chain', items, perRow: 5, color: '초록' }
      };
      const ansVal = start + step * 4;
      const correct = ansVal + unit;
      const wrongs = [
        (start + step * 2) + unit,
        (start + step * 3) + unit,
        (ansVal + step) + unit,
        (ansVal + 1) + unit,
        (ansVal + step * 2) + unit
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '$' + step + '$' + unit + '씩 뛰어서 셀 때, ㉠에 알맞은 수를 고르세요.',
        figure,
        choices,
        answer,
        solution: '$' + start + '$' + unit + '에서 $' + step + '$' + unit + '씩 $4$번 뛰어서 세면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 28 (번호 53, 3단계)
  T.push({
    id: 'w40327',
    name: '27 큰 수 - 10배씩 커지는 수의 규칙',
    pages: [53],
    level: 3,
    gen(R) {
      const d = R.int(2, 9);
      const mode = R.int(0, 1);
      let items, a1, a2;
      if (mode === 0) {
        items = [d + '0억', d + '00억', '㉠', d + '조', '㉡'];
        a1 = d + '000억';
        a2 = d + '0조';
      } else {
        items = [d + '0만', d + '00만', '㉠', d + '억', '㉡'];
        a1 = d + '000만';
        a2 = d + '0억';
      }
      const figure = {
        tool: 'drawJumpChainE111H',
        input: { mode: 'chain', items, perRow: 3, color: '초록' }
      };
      const correct = a1 + ', ' + a2;
      const wrongs = mode === 0
        ? [
            d + '00억, ' + d + '0조',
            d + '000억, ' + d + '00조',
            d + '조, ' + d + '0조',
            d + '000만, ' + d + '0억',
            d + '0억, ' + d + '00조'
          ]
        : [
            d + '00만, ' + d + '0억',
            d + '000만, ' + d + '00억',
            d + '억, ' + d + '0억',
            d + '000억, ' + d + '0조',
            d + '0만, ' + d + '00억'
          ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '규칙에 따라 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: '수가 $10$배씩 커지므로 ㉠은 ' + a1 + ', ㉡은 ' + a2 + '이다.'
      };
    }
  });

  // 묶음 29 (번호 54, 2단계)
  T.push({
    id: 'w40328',
    name: '28 큰 수 - 타원 수열에서 뛰어 세기',
    pages: [54],
    level: 2,
    gen(R) {
      const unit = R.pick(['억', '조']);
      const step = R.pick([10, 20, 100]);
      const start = R.int(12, 65) * 10 + R.int(1, 9);
      const items = [
        start + unit,
        (start + step) + unit,
        '',
        '㉠'
      ];
      const figure = {
        tool: 'drawBigNumFlowE110H',
        input: { mode: 'chain', items }
      };
      const ansVal = start + step * 3;
      const correct = ansVal + unit;
      const wrongs = [
        (start + step * 2) + unit,
        (ansVal + 2) + unit,
        (ansVal + step) + unit,
        (ansVal + 12) + unit,
        (ansVal - step + 10) + unit
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '뛰어 세기를 한 것입니다. ㉠에 알맞은 수를 고르세요.',
        figure,
        choices,
        answer,
        solution: '$' + step + '$' + unit + '씩 커지므로 ㉠에 알맞은 수는 ' + correct + '이다.'
      };
    }
  });

  // 묶음 30 (번호 55, 56, 4단계)
  T.push({
    id: 'w40329',
    name: '29 큰 수 - 뛰어 세기 그림에서 처음 수 구하기',
    pages: [55, 56],
    level: 4,
    gen(R) {
      const unit = R.pick(['만', '억', '조']);
      const step = R.pick([10, 100, 200]);
      const start = R.int(20, 75) * 100 + R.int(11, 89);
      const end = start + step * 3;
      const items = ['㉠', '', '', end + unit];
      const figure = {
        tool: 'drawJumpChainE111H',
        input: { mode: 'chain', items, perRow: 4, color: '보라', rounded: true }
      };
      const correct = start + unit;
      const wrongs = [
        (start + step) + unit,
        (start - step) + unit,
        (end + step * 3) + unit,
        (start + 10) + unit,
        (start - 10) + unit
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠에서 $' + step + '$' + unit + '씩 뛰어 세기를 $3$번 한 것입니다. ㉠에 알맞은 수를 고르세요.',
        figure,
        choices,
        answer,
        solution: '$' + end + '$' + unit + '에서 거꾸로 $' + step + '$' + unit + '씩 $3$번 작아지면 ' + correct + '이다.'
      };
    }
  });

  return {
    unit: 'w403',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w403',e)}}
