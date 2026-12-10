// ---- e105a
if(!CALLS['e105a']){CALLS['e105a']=1;try{
/** drawBlocksTwoReadse105a(input) : 왼쪽 십 모형 상자와 오른쪽 수 빈칸 및 두 가지 읽기 빈칸을 그린다 (3쪽)
 *  input: { tens:8, labels:['㉠','㉡','㉢'] } */
function drawBlocksTwoReadse105a(input) {
  const tens = Math.max(1, Math.min(9, Number(input && input.tens) || 6));
  const labels = (input && input.labels) || ['㉠', '㉡', '㉢'];
  const W = 330, H = 136;
  const boxX = 12, boxY = 14, boxW = 148, boxH = 108;
  const barW = 9, segH = 7.4, barH = segH * 10;
  const gap = Math.min(15, (boxW - 24) / tens);
  const totalBarsW = (tens - 1) * gap + barW;
  const startX = boxX + (boxW - totalBarsW) / 2;
  const startY = boxY + (boxH - barH) / 2 + 2;

  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="' + boxX + '" y="' + boxY + '" width="' + boxW + '" height="' + boxH + '" rx="8" fill="#ffffff" stroke="#a6cee8" stroke-width="2"/>';

  for (let i = 0; i < tens; i++) {
    const x = startX + i * gap;
    for (let k = 0; k < 10; k++) {
      const y = startY + k * segH;
      s += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + (barW - 2) + '" height="' + segH.toFixed(1) + '" fill="#5c93c4" stroke="#ffffff" stroke-width="0.6"/>';
      s += '<polygon points="' + (x + barW - 2).toFixed(1) + ',' + y.toFixed(1) + ' ' + (x + barW).toFixed(1) + ',' + (y - 1.8).toFixed(1) + ' ' + (x + barW).toFixed(1) + ',' + (y + segH - 1.8).toFixed(1) + ' ' + (x + barW - 2).toFixed(1) + ',' + (y + segH).toFixed(1) + '" fill="#3d6fa0" stroke="#ffffff" stroke-width="0.4"/>';
    }
    s += '<polygon points="' + x.toFixed(1) + ',' + startY.toFixed(1) + ' ' + (x + 2).toFixed(1) + ',' + (startY - 1.8).toFixed(1) + ' ' + (x + barW).toFixed(1) + ',' + (startY - 1.8).toFixed(1) + ' ' + (x + barW - 2).toFixed(1) + ',' + startY.toFixed(1) + '" fill="#8bb9e0" stroke="#ffffff" stroke-width="0.4"/>';
  }

  const numBoxX = 222, numBoxY = 30, numBoxW = 44, numBoxH = 34;
  s += '<rect x="' + numBoxX + '" y="' + numBoxY + '" width="' + numBoxW + '" height="' + numBoxH + '" rx="4" fill="#ffffff" stroke="#b0b0b0" stroke-width="1.5"/>';
  s += '<text x="' + (numBoxX + numBoxW / 2) + '" y="' + (numBoxY + 23) + '" text-anchor="middle" font-size="16" font-family="sans-serif" fill="#333">' + labels[0] + '</text>';

  const rY = 92;
  s += '<text x="172" y="' + rY + '" font-size="16" font-family="sans-serif" fill="#333">(</text>';
  s += '<text x="198" y="' + rY + '" text-anchor="middle" font-size="16" font-family="sans-serif" fill="#333">' + labels[1] + '</text>';
  s += '<text x="222" y="' + rY + '" font-size="16" font-family="sans-serif" fill="#333">), (</text>';
  s += '<text x="275" y="' + rY + '" text-anchor="middle" font-size="16" font-family="sans-serif" fill="#333">' + labels[2] + '</text>';
  s += '<text x="303" y="' + rY + '" font-size="16" font-family="sans-serif" fill="#333">)</text>';

  s += '</svg>';
  return s;
}

/** drawMatchBeadGridse105a(input) : 왼쪽 10×n 구슬 격자, 가운데 수 육각형, 오른쪽 읽기 말 3열 선 잇기 그림을 그린다 (2쪽 (3))
 *  input: { left:[{label:'(1)',tens:9,color:'초록'},...], mid:[{label:'가',text:'90'},...], right:[{label:'ㄱ',text:'예순'},...] } */
function drawMatchBeadGridse105a(input) {
  const left = (input && input.left) || [];
  const mid = (input && input.mid) || [];
  const right = (input && input.right) || [];
  const n = Math.max(left.length, mid.length, right.length, 3);
  const rowH = 66;
  const W = 336, H = n * rowH + 16;
  const COLORS = {
    '초록': ['#b8e186', '#4d9221'],
    '파랑': ['#a6cee3', '#1f78b4'],
    '주황': ['#fdbf6f', '#e66101'],
    '보라': ['#cab2d6', '#6a3d9a'],
    '분홍': ['#fbb4ae', '#c51b7d'],
    '노랑': ['#fff2ae', '#d99b00']
  };
  const HEX_FILLS = ['#f9d5e5', '#fdebd0', '#d4e6f1', '#e8daef'];

  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  for (let i = 0; i < left.length; i++) {
    const item = left[i];
    const tens = Math.max(1, Math.min(9, Number(item.tens) || 6));
    const cy = 12 + i * rowH + rowH / 2;
    const pal = COLORS[item.color] || COLORS['초록'];
    s += '<text x="10" y="' + (cy + 5) + '" font-size="15" font-family="sans-serif" fill="#333">' + (item.label || '') + '</text>';
    const gx = 38, r = 2.6, dx = 6.2, dy = 5.8;
    const totalH = (tens - 1) * dy;
    const gy0 = cy - totalH / 2;
    for (let row = 0; row < tens; row++) {
      for (let col = 0; col < 10; col++) {
        const bx = gx + col * dx;
        const by = gy0 + row * dy;
        s += '<circle cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" r="' + r + '" fill="' + pal[0] + '" stroke="' + pal[1] + '" stroke-width="0.8"/>';
      }
    }
    s += '<circle cx="114" cy="' + cy.toFixed(1) + '" r="2.5" fill="#333"/>';
  }

  for (let i = 0; i < mid.length; i++) {
    const item = mid[i];
    const cy = 12 + i * rowH + rowH / 2;
    s += '<circle cx="146" cy="' + cy.toFixed(1) + '" r="2.5" fill="#333"/>';
    s += '<text x="156" y="' + (cy + 5) + '" font-size="15" font-family="sans-serif" fill="#333">' + (item.label || '') + '</text>';
    const hx = 194, hw = 18, hh = 15;
    const pts = [
      (hx - hw) + ',' + cy,
      (hx - hw * 0.55) + ',' + (cy - hh),
      (hx + hw * 0.55) + ',' + (cy - hh),
      (hx + hw) + ',' + cy,
      (hx + hw * 0.55) + ',' + (cy + hh),
      (hx - hw * 0.55) + ',' + (cy + hh)
    ].join(' ');
    s += '<polygon points="' + pts + '" fill="' + HEX_FILLS[i % HEX_FILLS.length] + '"/>';
    s += '<text x="' + hx + '" y="' + (cy + 5) + '" text-anchor="middle" font-size="15" font-weight="bold" font-family="sans-serif" fill="#333">' + item.text + '</text>';
    s += '<circle cx="222" cy="' + cy.toFixed(1) + '" r="2.5" fill="#333"/>';
  }

  for (let i = 0; i < right.length; i++) {
    const item = right[i];
    const cy = 12 + i * rowH + rowH / 2;
    s += '<circle cx="254" cy="' + cy.toFixed(1) + '" r="2.5" fill="#333"/>';
    s += '<text x="264" y="' + (cy + 5) + '" font-size="15" font-family="sans-serif" fill="#333">' + (item.label || '') + '</text>';
    s += '<rect x="284" y="' + (cy - 15).toFixed(1) + '" width="42" height="30" fill="#c9d9ee"/>';
    s += '<text x="305" y="' + (cy + 5) + '" text-anchor="middle" font-size="15" font-family="sans-serif" fill="#333">' + item.text + '</text>';
  }

  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawBlocksTwoReadse105a: drawBlocksTwoReadse105a,
  drawMatchBeadGridse105a: drawMatchBeadGridse105a
};

REGISTER((function (H) {
  const T = [];

  const SINO_TENS = { 5: '오십', 6: '육십', 7: '칠십', 8: '팔십', 9: '구십' };
  const NATIVE_TENS = { 5: '쉰', 6: '예순', 7: '일흔', 8: '여든', 9: '아흔' };
  const SINO_ONES = { 1: '일', 2: '이', 3: '삼', 4: '사', 5: '오', 6: '육', 7: '칠', 8: '팔', 9: '구' };
  const NATIVE_ONES = { 1: '하나', 2: '둘', 3: '셋', 4: '넷', 5: '다섯', 6: '여섯', 7: '일곱', 8: '여덟', 9: '아홉' };

  function readSino(n) {
    const t = Math.floor(n / 10), o = n % 10;
    return SINO_TENS[t] + (o ? SINO_ONES[o] : '');
  }
  function readNative(n) {
    const t = Math.floor(n / 10), o = n % 10;
    return NATIVE_TENS[t] + (o ? NATIVE_ONES[o] : '');
  }

  // 1쪽: 몇십 그림 보고 10개씩 묶음 몇 개와 몇십 쓰기
  T.push({
    id: 'e105a01',
    name: '몇십 알아보기 - 그림을 보고 묶음 수와 몇십 찾기',
    pages: [1],
    level: 1,
    gen(R) {
      const tens = R.int(6, 9);
      const num = tens * 10;
      const styles = [
        { mode: 'boxesAndLoose', kind: '과자', boxStyle: 'stack', color: '보라' },
        { mode: 'boxesAndLoose', kind: '색연필', boxStyle: 'crayonPack', color: '파랑' },
        { mode: 'clusters', kind: '구슬', clusterStyle: 'pile', color: '분홍' },
        { mode: 'clusters', kind: '사탕', clusterStyle: 'bag', color: '주황' },
        { mode: 'clusters', kind: '풍선', clusterStyle: 'balloonCluster', color: '빨강' },
        { mode: 'gridRows', kind: '귤', cols: 2, color: '주황' },
        { mode: 'gridRows', kind: '사과', cols: 2, color: '빨강' },
        { mode: 'skewers', kind: '밤', color: '갈색' },
        { mode: 'skewers', kind: '딸기', color: '빨강' }
      ];
      const st = R.pick(styles);
      const figInput = {
        mode: st.mode,
        kind: st.kind,
        color: st.color,
        tens: tens,
        ones: 0,
        footer: { type: 'sentence', template: 'tens_only', blanks: ['㉠', '㉡'] }
      };
      if (st.boxStyle) figInput.boxStyle = st.boxStyle;
      if (st.clusterStyle) figInput.clusterStyle = st.clusterStyle;
      if (st.cols) figInput.cols = st.cols;

      const correct = '㉠ $' + tens + '$, ㉡ $' + num + '$';
      const wrongs = [];
      for (const dt of [-2, -1, 1, 2]) {
        const t2 = tens + dt;
        if (t2 >= 5 && t2 <= 9) {
          wrongs.push('㉠ $' + t2 + '$, ㉡ $' + (t2 * 10) + '$');
          wrongs.push('㉠ $' + tens + '$, ㉡ $' + (t2 * 10) + '$');
        }
      }
      wrongs.push('㉠ $' + num + '$, ㉡ $' + tens + '$');
      wrongs.push('㉠ $10$, ㉡ $' + num + '$');
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawBundleGroupE16H', input: figInput },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$10$개씩 묶음 $' + tens + '$개를 $' + num + '$이라고 하므로 ㉠은 $' + tens + '$, ㉡은 $' + num + '$이다.'
      };
    }
  });

  // 2쪽 (1): 10개씩 묶음 그림과 몇십 선 잇기
  T.push({
    id: 'e105a02',
    name: '몇십 알아보기 - 10개씩 묶음 그림을 보고 수 쓰기',
    pages: [2],
    level: 1,
    gen(R) {
      const t = R.int(5, 9);
      const kind = '구슬', color = R.pick(['파랑', '분홍', '초록', '보라', '주황', '빨강']);
      return {
        question: '그림의 수 모형이 나타내는 수를 쓰세요.',
        figure: { tool: 'drawBundleGroupE16H', input: { mode: 'blocks', kind: kind, color: color, tens: t, ones: 0 } },
        answer: t * 10,
        solution: '10개씩 묶음 $' + t + '$개이므로 $' + (t * 10) + '$이다.'
      };
    }
  });

  // 2쪽 (2): 몇십의 읽기와 수 3열 이어 보기
  T.push({
    id: 'e105a03',
    name: '몇십 알아보기 - 두 가지 읽기 바르게 짝 짓기',
    pages: [2],
    level: 2,
    gen(R) {
      const S = SINO_TENS, N = NATIVE_TENS, L = [6, 7, 8, 9];
      const t = R.pick(L), v = t * 10;
      const kind = '구슬', color = R.pick(['파랑', '분홍', '초록', '보라', '주황', '빨강']);
      const word = u => S[u] + ', ' + N[u];
      const others = L.filter(u => u !== t);
      const wrongs = others.map(word).concat(others.map(u => S[t] + ', ' + N[u]));
      const ch = H.choices(R, word(t), R.shuffle(wrongs));
      return {
        question: '그림의 수 모형이 나타내는 수를 두 가지로 바르게 읽은 것을 고르세요.',
        figure: { tool: 'drawBundleGroupE16H', input: { mode: 'blocks', kind: kind, color: color, tens: t, ones: 0 } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '10개씩 묶음 $' + t + '$개이므로 $' + v + '$이고, ' + S[t] + ' 또는 ' + N[t] + H.josa(N[t], '으로') + ' 읽는다.'
      };
    }
  });

  // 2쪽 (3): 구슬 묶음 그림, 몇십, 읽기 3열 이어 보기
  T.push({
    id: 'e105a04',
    name: '몇십 알아보기 - 그림의 수와 읽기 바르게 짝 짓기',
    pages: [2],
    level: 2,
    gen(R) {
      const S = SINO_TENS, N = NATIVE_TENS, L = [6, 7, 8, 9];
      const t = R.pick(L), v = t * 10;
      const kind = '구슬', color = R.pick(['파랑', '분홍', '초록', '보라', '주황', '빨강']);
      const word = (() => { const A = R.pick([S, N]); return u => (u * 10) + ' − ' + A[u]; })();
      const others = L.filter(u => u !== t);
      const wrongs = others.map(word).concat(others.map(u => v + ' − ' + word(u).split(' − ')[1]));
      const ch = H.choices(R, word(t), R.shuffle(wrongs));
      return {
        question: '그림의 수 모형이 나타내는 수와 읽기를 바르게 짝 지은 것을 고르세요.',
        figure: { tool: 'drawBundleGroupE16H', input: { mode: 'blocks', kind: kind, color: color, tens: t, ones: 0 } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '10개씩 묶음 $' + t + '$개이므로 $' + v + '$이고, ' + S[t] + ' 또는 ' + N[t] + H.josa(N[t], '으로') + ' 읽는다.'
      };
    }
  });

  // 3쪽: 십 모형을 세어 몇십을 쓰고 두 가지로 읽기
  T.push({
    id: 'e105a05',
    name: '몇십 알아보기 - 수 모형을 세어 쓰고 두 가지로 읽기',
    pages: [3],
    level: 2,
    gen(R) {
      const tens = R.int(6, 9);
      const num = tens * 10;
      const sino = SINO_TENS[tens];
      const native = NATIVE_TENS[tens];
      const orderFlip = R.int(0, 1) === 1;
      const r1 = orderFlip ? native : sino;
      const r2 = orderFlip ? sino : native;

      const correct = '㉠ $' + num + '$, ㉡ ' + r1 + ', ㉢ ' + r2;
      const wrongs = [];
      for (const t2 of [6, 7, 8, 9]) {
        if (t2 !== tens) {
          const s2 = orderFlip ? NATIVE_TENS[t2] : SINO_TENS[t2];
          const n2 = orderFlip ? SINO_TENS[t2] : NATIVE_TENS[t2];
          wrongs.push('㉠ $' + (t2 * 10) + '$, ㉡ ' + s2 + ', ㉢ ' + n2);
          wrongs.push('㉠ $' + num + '$, ㉡ ' + r1 + ', ㉢ ' + n2);
          wrongs.push('㉠ $' + (t2 * 10) + '$, ㉡ ' + r1 + ', ㉢ ' + r2);
        }
      }
      wrongs.push('㉠ $' + tens + '$, ㉡ ' + r1 + ', ㉢ ' + r2);
      const ch = H.choices(R, correct, R.shuffle(wrongs));

      return {
        question: '수를 세어 ㉠에 알맞은 수와 ㉡, ㉢에 알맞은 읽기를 바르게 짝 지은 것을 고르세요.',
        figure: { tool: 'drawBlocksTwoReadse105a', input: { tens: tens, labels: ['㉠', '㉡', '㉢'] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$10$개씩 묶음이 $' + tens + '$개이므로 $' + num + '$이고, ' + sino + ' 또는 ' + native + H.josa(native, '으로') + ' 읽는다.'
      };
    }
  });

  // 4쪽 (1)~(4), (13)~(16): 10개씩 묶음 몇 개를 몇십으로 나타내기
  T.push({
    id: 'e105a06',
    name: '몇십 알아보기 - 10개씩 묶음 수로 몇십 구하기',
    pages: [4],
    level: 1,
    gen(R) {
      const tens = R.int(6, 9);
      const num = tens * 10;
      const form = R.int(0, 1);
      const line = form === 0
        ? '10개씩 묶음 ' + tens + '개는 □입니다.'
        : '□' + H.josa(num, '은는') + ' 10개씩 묶음 ' + tens + '개입니다.';

      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawCardLayoutE09H', input: { mode: 'textBox', lines: [line] } },
        answer: num,
        solution: '$10$개씩 묶음 $' + tens + '$개는 $' + num + '$이다.'
      };
    }
  });

  // 4쪽 (5)~(12): 몇십에서 10개씩 묶음 수 구하기
  T.push({
    id: 'e105a07',
    name: '몇십 알아보기 - 몇십에서 10개씩 묶음 수 구하기',
    pages: [4],
    level: 1,
    gen(R) {
      const tens = R.int(6, 9);
      const num = tens * 10;
      const form = R.int(0, 1);
      const line = form === 0
        ? num + '은 10개씩 묶으면 □묶음입니다.'
        : '10개씩 묶으면 ' + num + '은 □묶음입니다.';

      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawCardLayoutE09H', input: { mode: 'textBox', lines: [line] } },
        answer: tens,
        solution: '$' + num + '$' + H.josa(num, '은는') + ' $10$개씩 묶음 $' + tens + '$개이다.'
      };
    }
  });

  // 5쪽: 그림을 보고 10개씩 묶음 몇 개와 낱개 몇 개인 수 구하기 (빈칸 1개)
  T.push({
    id: 'e105a08',
    name: '99까지의 수 알아보기 - 그림을 보고 몇십몇 구하기',
    pages: [5],
    level: 1,
    gen(R) {
      const tens = R.int(5, 9);
      const ones = R.int(1, 9);
      const num = tens * 10 + ones;
      const styles = [
        { mode: 'skewers', kind: '밤', color: '갈색' },
        { mode: 'skewers', kind: '사탕', color: '분홍' },
        { mode: 'skewers', kind: '딸기', color: '빨강' },
        { mode: 'boxesAndLoose', kind: '색연필', boxStyle: 'crayonPack', color: '초록' },
        { mode: 'boxesAndLoose', kind: '과자', boxStyle: 'stack', color: '주황' },
        { mode: 'clusters', kind: '구슬', clusterStyle: 'bag', color: '파랑' }
      ];
      const st = R.pick(styles);
      const figInput = {
        mode: st.mode,
        kind: st.kind,
        color: st.color,
        tens: tens,
        ones: ones,
      };
      if (st.boxStyle) figInput.boxStyle = st.boxStyle;
      if (st.clusterStyle) figInput.clusterStyle = st.clusterStyle;

      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.\n\n$10$개씩 묶음 $' + tens + '$개와 낱개 $' + ones + '$개이므로 □입니다.',
        figure: { tool: 'drawBundleGroupE16H', input: { mode: 'blocks', kind: '구슬', tens: tens, ones: ones } },
        answer: num,
        solution: '$10$개씩 묶음 $' + tens + '$개와 낱개 $' + ones + '$개이므로 $' + num + '$이다.'
      };
    }
  });

  // 6쪽: 수 모형 그림을 보고 묶음 수, 낱개 수, 몇십몇 모두 구하기 (빈칸 3개)
  T.push({
    id: 'e105a09',
    name: '99까지의 수 알아보기 - 수 모형을 보고 묶음과 낱개, 수 찾기',
    pages: [6],
    level: 2,
    gen(R) {
      const tens = R.int(5, 9);
      const ones = R.int(1, 9);
      const num = tens * 10 + ones;

      const correct = '㉠ $' + tens + '$, ㉡ $' + ones + '$, ㉢ $' + num + '$';
      const wrongs = [];
      if (ones !== tens) {
        wrongs.push('㉠ $' + ones + '$, ㉡ $' + tens + '$, ㉢ $' + (ones * 10 + tens) + '$');
        wrongs.push('㉠ $' + tens + '$, ㉡ $' + ones + '$, ㉢ $' + (ones * 10 + tens) + '$');
      }
      const t2 = tens < 9 ? tens + 1 : tens - 1;
      const o2 = ones < 9 ? ones + 1 : ones - 1;
      wrongs.push('㉠ $' + t2 + '$, ㉡ $' + ones + '$, ㉢ $' + (t2 * 10 + ones) + '$');
      wrongs.push('㉠ $' + tens + '$, ㉡ $' + o2 + '$, ㉢ $' + (tens * 10 + o2) + '$');
      wrongs.push('㉠ $' + t2 + '$, ㉡ $' + o2 + '$, ㉢ $' + (t2 * 10 + o2) + '$');
      wrongs.push('㉠ $' + (tens * 10) + '$, ㉡ $' + ones + '$, ㉢ $' + num + '$');
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawBundleGroupE16H',
          input: {
            mode: 'blocks',
            kind: '구슬',
            tens: tens,
            ones: ones,
            footer: { type: 'sentence', blanks: ['㉠', '㉡', '㉢'] }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$10$개씩 묶음 $' + tens + '$개와 낱개 $' + ones + '$개이므로 $' + num + '$이다. 따라서 ㉠은 $' + tens + '$, ㉡은 $' + ones + '$, ㉢은 $' + num + '$이다.'
      };
    }
  });

  // 7쪽: 99까지의 수를 두 가지로 읽기
  T.push({
    id: 'e105a10',
    name: '99까지의 수 알아보기 - 두 가지로 읽기',
    pages: [7],
    level: 2,
    gen(R) {
      const tens = R.int(5, 9);
      const ones = R.int(1, 9);
      const num = tens * 10 + ones;
      const sino = readSino(num);
      const native = readNative(num);

      const correct = sino + ', ' + native;
      const wrongs = [];
      const t2 = tens < 9 ? tens + 1 : tens - 1;
      const o2 = ones < 9 ? ones + 1 : ones - 1;
      wrongs.push(readSino(t2 * 10 + ones) + ', ' + readNative(t2 * 10 + ones));
      wrongs.push(readSino(tens * 10 + o2) + ', ' + readNative(tens * 10 + o2));
      wrongs.push(sino + ', ' + readNative(t2 * 10 + ones));
      wrongs.push(readSino(t2 * 10 + ones) + ', ' + native);
      if (ones >= 5 && ones !== tens) {
        wrongs.push(readSino(ones * 10 + tens) + ', ' + readNative(ones * 10 + tens));
      }
      wrongs.push(sino + ', ' + readNative(tens * 10 + o2));
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '다음 수를 두 가지 방법으로 바르게 읽은 것을 고르세요.',
        figure: {
          tool: 'drawNumberDiagramE08H',
          input: { mode: 'numberCards', cards: [{ text: String(num) }] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + num + '$' + H.josa(num, '은는') + ' ' + sino + ' 또는 ' + native + H.josa(native, '으로') + ' 읽는다.'
      };
    }
  });

  // 8쪽: 읽기를 보고 수로 나타내기
  T.push({
    id: 'e105a11',
    name: '99까지의 수 알아보기 - 읽기를 보고 수로 나타내기',
    pages: [8],
    level: 1,
    gen(R) {
      const tens = R.int(5, 9);
      const ones = R.int(1, 9);
      const num = tens * 10 + ones;
      const useNative = R.int(0, 1) === 1;
      const word = useNative ? readNative(num) : readSino(num);

      return {
        question: '다음을 수로 나타내세요.',
        figure: {
          tool: 'drawNumberDiagramE08H',
          input: { mode: 'numberCards', cards: [{ text: word }] }
        },
        answer: num,
        solution: word + H.josa(word, '은는') + ' 수로 나타내면 $' + num + '$이다.'
      };
    }
  });

  // 9쪽: 10개씩 묶음 몇 개와 낱개 몇 개를 수로 나타내기
  T.push({
    id: 'e105a12',
    name: '99까지의 수 알아보기 - 10개씩 묶음과 낱개로 수 구하기',
    pages: [9],
    level: 1,
    gen(R) {
      const tens = R.int(5, 9);
      const ones = R.int(1, 9);
      const num = tens * 10 + ones;
      const line = '10개씩 묶음 ' + tens + '개와 낱개 ' + ones + '개는 □입니다.';

      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawCardLayoutE09H', input: { mode: 'textBox', lines: [line] } },
        answer: num,
        solution: '$10$개씩 묶음 $' + tens + '$개와 낱개 $' + ones + '$개는 $' + num + '$이다.'
      };
    }
  });

  // 10쪽: 두 자리 수를 10개씩 묶음과 낱개로 나타내기
  T.push({
    id: 'e105a13',
    name: '99까지의 수 알아보기 - 두 자리 수를 묶음과 낱개로 나타내기',
    pages: [10],
    level: 2,
    gen(R) {
      const tens = R.int(5, 9);
      const ones = R.int(1, 9);
      const num = tens * 10 + ones;
       const line = num + '은 10개씩 묶음 ㉠개와 낱개 ㉡개입니다.';

      const correct = '㉠ $' + tens + '$, ㉡ $' + ones + '$';
      const wrongs = [];
      if (tens !== ones) wrongs.push('㉠ $' + ones + '$, ㉡ $' + tens + '$');
      const t2 = tens < 9 ? tens + 1 : tens - 1;
      const o2 = ones < 9 ? ones + 1 : ones - 1;
      wrongs.push('㉠ $' + t2 + '$, ㉡ $' + ones + '$');
      wrongs.push('㉠ $' + tens + '$, ㉡ $' + o2 + '$');
      wrongs.push('㉠ $' + (tens * 10) + '$, ㉡ $' + ones + '$');
      wrongs.push('㉠ $' + t2 + '$, ㉡ $' + o2 + '$');
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawCardLayoutE09H', input: { mode: 'textBox', lines: [line] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + num + '$' + H.josa(num, '은는') + ' $10$개씩 묶음 $' + tens + '$개와 낱개 $' + ones + '$개이므로 ㉠은 $' + tens + '$, ㉡은 $' + ones + '$이다.'
      };
    }
  });

  // 11쪽 (1), (3), (5), (7): 1 큰 수와 덧셈식
  T.push({
    id: 'e105a14',
    name: '수의 순서 알아보기 - 1 큰 수와 덧셈식',
    pages: [11],
    level: 1,
    gen(R) {
      const n = R.int(51, 98);
      return {
        question: '빈칸에 공통으로 들어갈 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawStepOneFlowe103b',
          input: { mode: 'next', n: n, labels: ['□', '□'] }
        },
        answer: n + 1,
        solution: '$' + n + '$보다 $1$ 큰 수는 $' + n + '+1=' + (n + 1) + '$이다.'
      };
    }
  });

  // 11쪽 (2), (4), (6), (8): 1 작은 수와 뺄셈식
  T.push({
    id: 'e105a15',
    name: '수의 순서 알아보기 - 1 작은 수와 뺄셈식',
    pages: [11],
    level: 1,
    gen(R) {
      const n = R.int(52, 99);
      return {
        question: '빈칸에 공통으로 들어갈 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawStepOneFlowe103b',
          input: { mode: 'prev', n: n, labels: ['□', '□'] }
        },
        answer: n - 1,
        solution: '$' + n + '$보다 $1$ 작은 수는 $' + n + '-1=' + (n - 1) + '$이다.'
      };
    }
  });

  return {
    unit: 'e105a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e105a',e)}}
