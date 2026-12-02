// ---- e405a
if(!CALLS['e405a']){CALLS['e405a']=1;try{
/**
 * drawCompareStepse405a(input) : 두 소수의 자릿수 비교 도식(위쪽 두 소수와 빈 동그라미, 아래쪽 비교하는 자릿수 연결선과 빈 동그라미)을 그린다.
 * 필드: { left: string, right: string, leftDigit: number|string, rightDigit: number|string, leftIdx: number, rightIdx: number, topBlank?: string, botBlank?: string }
 * 예시: { "left": "0.43", "right": "0.36", "leftDigit": 4, "rightDigit": 3, "leftIdx": 2, "rightIdx": 2, "topBlank": "㉠", "botBlank": "㉡" }
 */
function drawCompareStepse405a(input) {
  const left = String(input.left);
  const right = String(input.right);
  const ld = String(input.leftDigit);
  const rd = String(input.rightDigit);
  const lIdx = Number(input.leftIdx) || 0;
  const rIdx = Number(input.rightIdx) || 0;
  const topB = input.topBlank || '';
  const botB = input.botBlank || '';

  const W = 280, H = 115;
  const charW = 14;
  const leftCenter = 68;
  const rightCenter = 212;
  const midX = 140;

  const leftStartX = leftCenter - ((left.length - 1) * charW) / 2;
  const rightStartX = rightCenter - ((right.length - 1) * charW) / 2;

  const lx = leftStartX + lIdx * charW;
  const rx = rightStartX + rIdx * charW;

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  for (let i = 0; i < left.length; i++) {
    const x = leftStartX + i * charW;
    const isTarget = i === lIdx;
    svg += `<text x="${x}" y="36" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="${isTarget ? 'bold' : 'normal'}" fill="${isTarget ? '#E2553A' : '#1B3A5B'}">${left[i]}</text>`;
  }
  for (let i = 0; i < right.length; i++) {
    const x = rightStartX + i * charW;
    const isTarget = i === rIdx;
    svg += `<text x="${x}" y="36" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="${isTarget ? 'bold' : 'normal'}" fill="${isTarget ? '#E2553A' : '#1B3A5B'}">${right[i]}</text>`;
  }

  svg += `<circle cx="${midX}" cy="29" r="15" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
  if (topB) {
    svg += `<text x="${midX}" y="35" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">${topB}</text>`;
  }

  const botLY = 85;
  const botLX = 104;
  const botRX = 176;

  svg += `<polyline points="${lx},43 ${lx},${botLY} ${botLX - 14},${botLY}" fill="none" stroke="#ED764B" stroke-width="1.8"/>`;
  svg += `<polyline points="${ lx - 4 },48 ${ lx },42 ${ lx + 4 },48" fill="none" stroke="#ED764B" stroke-width="1.8"/>`;

  svg += `<polyline points="${rx},43 ${rx},${botLY} ${botRX + 14},${botLY}" fill="none" stroke="#ED764B" stroke-width="1.8"/>`;
  svg += `<polyline points="${ rx - 4 },48 ${ rx },42 ${ rx + 4 },48" fill="none" stroke="#ED764B" stroke-width="1.8"/>`;

  svg += `<text x="${botLX}" y="${botLY + 6}" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B">${ld}</text>`;
  svg += `<text x="${botRX}" y="${botLY + 6}" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B">${rd}</text>`;

  svg += `<circle cx="${midX}" cy="${botLY}" r="14" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
  if (botB) {
    svg += `<text x="${midX}" y="${botLY + 6}" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B">${botB}</text>`;
  }

  svg += `</svg>`;
  return svg;
}

/**
 * drawGridAdd10e405a(input) : 10칸(0.1 단위) 세로 막대 모눈종이 두 개의 덧셈(모눈 + 모눈 -> 합쳐진 모눈)을 그린다.
 * 필드: { a: number, b: number } (a, b는 1~9 자연수, a+b <= 10)
 * 예시: { "a": 2, "b": 4 }
 */
function drawGridAdd10e405a(input) {
  const a = Number(input.a) || 1;
  const b = Number(input.b) || 1;
  const W = 310, H = 96;
  const gw = 70, gh = 70, y0 = 13;
  const colW = gw / 10;

  function drawGrid(x0, c1, c2) {
    let s = '';
    for (let i = 0; i < 10; i++) {
      let fill = '#FFFFFF';
      if (i < c1) fill = '#D9F0E9';
      else if (i < c1 + c2) fill = '#AEDDCF';
      s += `<rect x="${x0 + i * colW}" y="${y0}" width="${colW}" height="${gh}" fill="${fill}" stroke="none"/>`;
    }
    for (let j = 1; j < 10; j++) {
      const y = y0 + (gh / 10) * j;
      s += `<line x1="${x0}" y1="${y}" x2="${x0 + gw}" y2="${y}" stroke="#176E5C" stroke-width="0.5" stroke-dasharray="1.5,1.5"/>`;
    }
    for (let i = 1; i < 10; i++) {
      const x = x0 + i * colW;
      s += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y0 + gh}" stroke="#176E5C" stroke-width="0.9"/>`;
    }
    s += `<rect x="${x0}" y="${y0}" width="${gw}" height="${gh}" fill="none" stroke="#176E5C" stroke-width="1.6"/>`;
    return s;
  }

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += drawGrid(14, a, 0);
  svg += `<text x="99" y="55" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#1B3A5B">+</text>`;
  svg += drawGrid(114, 0, b);
  svg += `<line x1="196" y1="48" x2="212" y2="48" stroke="#ED764B" stroke-width="2.5"/>`;
  svg += `<polyline points="207,43 213,48 207,53" fill="none" stroke="#ED764B" stroke-width="2.5"/>`;
  svg += drawGrid(224, a, b);
  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawCompareStepse405a: function (input) { return drawCompareStepse405a(input); },
  drawGridAdd10e405a: function (input) { return drawGridAdd10e405a(input); }
};

REGISTER((function (H) {
  const T = [];

  // 1. p1: 소수 두 자리 수의 크기 비교 (자릿수 비교 도식)
  T.push({
    id: 'e405a01',
    name: '소수 두 자리 수의 크기 비교 - 자릿수 비교 도식',
    pages: [1],
    level: 1,
    gen(R) {
      const mode = R.int(1, 3); // 1: 자연수 다름, 2: 소수 첫째 자리 다름, 3: 소수 둘째 자리 다름
      let w1, w2, t1, t2, h1, h2, lIdx, rIdx, ld, rd;
      if (mode === 1) {
        w1 = R.int(1, 8);
        do { w2 = R.int(1, 8); } while (w2 === w1);
        t1 = R.int(1, 9); t2 = R.int(1, 9);
        h1 = R.int(1, 9); h2 = R.int(1, 9);
        lIdx = 0; rIdx = 0; ld = w1; rd = w2;
      } else if (mode === 2) {
        w1 = R.int(0, 8); w2 = w1;
        t1 = R.int(1, 9);
        do { t2 = R.int(1, 9); } while (t2 === t1);
        h1 = R.int(1, 9); h2 = R.int(1, 9);
        lIdx = 2; rIdx = 2; ld = t1; rd = t2;
      } else {
        w1 = R.int(0, 8); w2 = w1;
        t1 = R.int(1, 9); t2 = t1;
        h1 = R.int(1, 9);
        do { h2 = R.int(1, 9); } while (h2 === h1);
        lIdx = 3; rIdx = 3; ld = h1; rd = h2;
      }
      const left = `${w1}.${t1}${h1}`;
      const right = `${w2}.${t2}${h2}`;
      const sign = ld > rd ? '>' : '<';
      const opp = ld > rd ? '<' : '>';

      const correct = `㉠ $${sign}$, ㉡ $${sign}$`;
      const wrongs = [
        `㉠ $${opp}$, ㉡ $${opp}$`,
        `㉠ $${sign}$, ㉡ $${opp}$`,
        `㉠ $${opp}$, ㉡ $${sign}$`,
        `㉠ $=$, ㉡ $${sign}$`,
        `㉠ $${sign}$, ㉡ $=$`
      ];
      const ch = H.choices(R, correct, wrongs);
      const placeName = mode === 1 ? '자연수 부분' : mode === 2 ? '소수 첫째 자리 수' : '소수 둘째 자리 수';

      return {
        question: `두 수의 크기를 비교하여 ㉠, ㉡에 알맞은 기호를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawCompareStepse405a',
          input: { left, right, leftDigit: ld, rightDigit: rd, leftIdx: lIdx, rightIdx: rIdx, topBlank: '㉠', botBlank: '㉡' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${placeName}를 비교하면 $${ld} ${sign} ${rd}$이므로 $${left} ${sign} ${right}$이다.`
      };
    }
  });

  // 2. p2(1~20): 소수 두 자리 수의 크기 비교
  T.push({
    id: 'e405a02',
    name: '소수 두 자리 수의 크기 비교',
    pages: [2],
    level: 1,
    gen(R) {
      const mode = R.int(1, 4);
      let a, b;
      if (mode === 1) {
        const w1 = R.int(1, 13);
        let w2;
        do { w2 = R.int(1, 13); } while (w2 === w1);
        const d1 = R.int(1, 9), d2 = R.int(1, 9);
        const e1 = R.int(1, 9), e2 = R.int(1, 9);
        a = `${w1}.${d1}${e1}`;
        b = `${w2}.${d2}${e2}`;
      } else if (mode === 2) {
        const w = R.int(0, 9);
        const t1 = R.int(1, 9);
        let t2;
        do { t2 = R.int(1, 9); } while (t2 === t1);
        const h1 = R.int(1, 9), h2 = R.int(1, 9);
        a = `${w}.${t1}${h1}`;
        b = `${w}.${t2}${h2}`;
      } else if (mode === 3) {
        const w = R.int(0, 9);
        const t = R.int(0, 9);
        const h1 = R.int(1, 9);
        let h2;
        do { h2 = R.int(1, 9); } while (h2 === h1);
        a = `${w}.${t}${h1}`;
        b = `${w}.${t}${h2}`;
      } else {
        const x = R.int(1, 8), y = R.int(1, 8);
        let z;
        do { z = R.int(1, 9); } while (z === x);
        a = `${x}.${z}${x}`;
        b = `${z}.${x}${y}`;
      }

      const va = parseFloat(a), vb = parseFloat(b);
      const ansSign = va > vb ? '>' : '<';
      const choices = [`$>$`, `$<$`, `$=$`, `$\\ge$`, `$\\le$`];
      const answer = va > vb ? 1 : 2;

      return {
        question: `두 수의 크기를 비교하여 ㉠ 안에 알맞은 기호를 고르세요.`,
        figure: {
          tool: 'drawDecBoxCardsE141H',
          input: { mode: 'box', compare: { left: a, right: b, blank: '㉠' } }
        },
        choices,
        answer,
        solution: `높은 자리 수부터 차례로 비교하면 $${a} ${ansSign} ${b}$이다.`
      };
    }
  });

  // 3. p2(21~24): 소수 한 자리 수와 소수 두 자리 수의 크기 비교
  T.push({
    id: 'e405a03',
    name: '소수 한 자리 수와 소수 두 자리 수의 크기 비교',
    pages: [2],
    level: 2,
    gen(R) {
      const w = R.int(0, 9);
      const t1 = R.int(1, 9);
      const sub = R.int(1, 2);
      let t2, h2;
      if (sub === 1) {
        t2 = t1;
        h2 = R.int(1, 9);
      } else {
        t2 = t1 > 1 ? t1 - 1 : t1 + 1;
        h2 = R.int(7, 9);
      }
      const oneDec = `${w}.${t1}`;
      const twoDec = `${w}.${t2}${h2}`;
      const swap = R.int(0, 1) === 1;
      const a = swap ? oneDec : twoDec;
      const b = swap ? twoDec : oneDec;
      const va = parseFloat(a), vb = parseFloat(b);
      const ansSign = va > vb ? '>' : '<';
      const choices = [`$>$`, `$<$`, `$=$`, `$\\ge$`, `$\\le$`];
      const answer = va > vb ? 1 : 2;

      return {
        question: `두 수의 크기를 비교하여 ㉠ 안에 알맞은 기호를 고르세요.`,
        figure: {
          tool: 'drawDecBoxCardsE141H',
          input: { mode: 'box', compare: { left: a, right: b, blank: '㉠' } }
        },
        choices,
        answer,
        solution: `$${oneDec} = ${oneDec}0$이므로 자릿수를 맞추어 비교하면 $${a} ${ansSign} ${b}$이다.`
      };
    }
  });

  // 4. p3: 소수 세 자리 수의 크기 비교 (자릿수 비교 도식)
  T.push({
    id: 'e405a04',
    name: '소수 세 자리 수의 크기 비교 - 자릿수 비교 도식',
    pages: [3],
    level: 1,
    gen(R) {
      const mode = R.int(1, 4); // 1: 자연수, 2: 소수 첫째, 3: 소수 둘째, 4: 소수 셋째
      let w1, w2, t1, t2, h1, h2, k1, k2, lIdx, rIdx, ld, rd;
      if (mode === 1) {
        w1 = R.int(1, 8);
        do { w2 = R.int(1, 8); } while (w2 === w1);
        t1 = R.int(1, 9); t2 = R.int(1, 9);
        h1 = R.int(1, 9); h2 = R.int(1, 9);
        k1 = R.int(1, 9); k2 = R.int(1, 9);
        lIdx = 0; rIdx = 0; ld = w1; rd = w2;
      } else if (mode === 2) {
        w1 = R.int(0, 8); w2 = w1;
        t1 = R.int(1, 9);
        do { t2 = R.int(1, 9); } while (t2 === t1);
        h1 = R.int(1, 9); h2 = R.int(1, 9);
        k1 = R.int(1, 9); k2 = R.int(1, 9);
        lIdx = 2; rIdx = 2; ld = t1; rd = t2;
      } else if (mode === 3) {
        w1 = R.int(0, 8); w2 = w1;
        t1 = R.int(0, 9); t2 = t1;
        h1 = R.int(1, 9);
        do { h2 = R.int(1, 9); } while (h2 === h1);
        k1 = R.int(1, 9); k2 = R.int(1, 9);
        lIdx = 3; rIdx = 3; ld = h1; rd = h2;
      } else {
        w1 = R.int(0, 8); w2 = w1;
        t1 = R.int(1, 9); t2 = t1;
        h1 = R.int(1, 9); h2 = h1;
        k1 = R.int(1, 9);
        do { k2 = R.int(1, 9); } while (k2 === k1);
        lIdx = 4; rIdx = 4; ld = k1; rd = k2;
      }
      const left = `${w1}.${t1}${h1}${k1}`;
      const right = `${w2}.${t2}${h2}${k2}`;
      const sign = ld > rd ? '>' : '<';
      const opp = ld > rd ? '<' : '>';

      const correct = `㉠ $${sign}$, ㉡ $${sign}$`;
      const wrongs = [
        `㉠ $${opp}$, ㉡ $${opp}$`,
        `㉠ $${sign}$, ㉡ $${opp}$`,
        `㉠ $${opp}$, ㉡ $${sign}$`,
        `㉠ $=$, ㉡ $${sign}$`,
        `㉠ $${sign}$, ㉡ $=$`
      ];
      const ch = H.choices(R, correct, wrongs);
      const placeName = mode === 1 ? '자연수 부분' : mode === 2 ? '소수 첫째 자리 수' : mode === 3 ? '소수 둘째 자리 수' : '소수 셋째 자리 수';

      return {
        question: `두 수의 크기를 비교하여 ㉠, ㉡에 알맞은 기호를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawCompareStepse405a',
          input: { left, right, leftDigit: ld, rightDigit: rd, leftIdx: lIdx, rightIdx: rIdx, topBlank: '㉠', botBlank: '㉡' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${placeName}를 비교하면 $${ld} ${sign} ${rd}$이므로 $${left} ${sign} ${right}$이다.`
      };
    }
  });

  // 5. p4(1~20): 소수 세 자리 수의 크기 비교
  T.push({
    id: 'e405a05',
    name: '소수 세 자리 수의 크기 비교',
    pages: [4],
    level: 1,
    gen(R) {
      const mode = R.int(1, 4);
      let a, b;
      if (mode === 1) {
        const w1 = R.int(1, 23);
        let w2;
        do { w2 = R.int(1, 23); } while (w2 === w1);
        a = `${w1}.${R.int(1, 9)}${R.int(1, 9)}${R.int(1, 9)}`;
        b = `${w2}.${R.int(1, 9)}${R.int(1, 9)}${R.int(1, 9)}`;
      } else if (mode === 2) {
        const w = R.int(0, 23);
        const t1 = R.int(1, 9);
        let t2;
        do { t2 = R.int(0, 9); } while (t2 === t1);
        a = `${w}.${t1}${R.int(1, 9)}${R.int(1, 9)}`;
        b = `${w}.${t2}${R.int(1, 9)}${R.int(1, 9)}`;
      } else if (mode === 3) {
        const w = R.int(0, 9);
        const t = R.int(1, 9);
        const h1 = R.int(1, 9);
        let h2;
        do { h2 = R.int(1, 9); } while (h2 === h1);
        a = `${w}.${t}${h1}${R.int(1, 9)}`;
        b = `${w}.${t}${h2}${R.int(1, 9)}`;
      } else {
        const w = R.int(0, 9);
        const t = R.int(1, 9);
        const h = R.int(1, 9);
        const k1 = R.int(1, 9);
        let k2;
        do { k2 = R.int(1, 9); } while (k2 === k1);
        a = `${w}.${t}${h}${k1}`;
        b = `${w}.${t}${h}${k2}`;
      }

      const va = parseFloat(a), vb = parseFloat(b);
      const ansSign = va > vb ? '>' : '<';
      const choices = [`$>$`, `$<$`, `$=$`, `$\\ge$`, `$\\le$`];
      const answer = va > vb ? 1 : 2;

      return {
        question: `두 수의 크기를 비교하여 ㉠ 안에 알맞은 기호를 고르세요.`,
        figure: {
          tool: 'drawDecBoxCardsE141H',
          input: { mode: 'box', compare: { left: a, right: b, blank: '㉠' } }
        },
        choices,
        answer,
        solution: `높은 자리 수부터 차례로 비교하면 $${a} ${ansSign} ${b}$이다.`
      };
    }
  });

  // 6. p4(21~24): 소수 두 자리 수와 소수 세 자리 수의 크기 비교
  T.push({
    id: 'e405a06',
    name: '소수 두 자리 수와 소수 세 자리 수의 크기 비교',
    pages: [4],
    level: 2,
    gen(R) {
      const mode = R.int(1, 3);
      let twoDec, threeDec;
      if (mode === 1) {
        const d1 = R.int(1, 9), d2 = R.int(1, 9);
        twoDec = `0.${d1}${d2}`;
        threeDec = `0.0${d1}${d2}`;
      } else if (mode === 2) {
        const w = R.int(1, 12);
        const t = R.int(1, 8);
        const h = R.int(1, 9);
        const k = R.int(1, 9);
        twoDec = `${w}.${t}${h}`;
        threeDec = `${w}.${t}${h - 1}${k}`;
      } else {
        twoDec = `0.9${R.int(5, 9)}`;
        threeDec = `1.0${R.int(1, 5)}${R.int(1, 9)}`;
      }
      const swap = R.int(0, 1) === 1;
      const a = swap ? twoDec : threeDec;
      const b = swap ? threeDec : twoDec;
      const va = parseFloat(a), vb = parseFloat(b);
      const ansSign = va > vb ? '>' : '<';
      const choices = [`$>$`, `$<$`, `$=$`, `$\\ge$`, `$\\le$`];
      const answer = va > vb ? 1 : 2;

      return {
        question: `두 수의 크기를 비교하여 ㉠ 안에 알맞은 기호를 고르세요.`,
        figure: {
          tool: 'drawDecBoxCardsE141H',
          input: { mode: 'box', compare: { left: a, right: b, blank: '㉠' } }
        },
        choices,
        answer,
        solution: `$${twoDec} = ${twoDec}0$이므로 자릿수를 맞추어 비교하면 $${a} ${ansSign} ${b}$이다.`
      };
    }
  });

  // 7. p5(1~2): 모눈종이 그림을 보고 소수 한 자리 수의 덧셈하기
  T.push({
    id: 'e405a07',
    name: '소수 한 자리 수의 덧셈 - 모눈종이 그림',
    pages: [5],
    level: 1,
    gen(R) {
      const a = R.int(1, 8);
      const b = R.int(1, 9 - a);
      const da = `0.${a}`, db = `0.${b}`;
      const ans = (a + b) / 10;

      return {
        question: `그림을 보고 □ 안에 알맞은 수를 쓰세요.\n$${da} + ${db} =$ □`,
        figure: {
          tool: 'drawGridAdd10e405a',
          input: { a, b }
        },
        answer: ans,
        solution: `$0.1$이 $${a}$개인 수와 $${b}$개인 수를 더하면 $0.1$이 $${a + b}$개인 수이므로 $${ans}$이다.`
      };
    }
  });

  // 8. p5(3~6): 소수 한 자리 수의 덧셈 (세로셈 자리 맞추어 쓰기)
  T.push({
    id: 'e405a08',
    name: '소수 한 자리 수의 덧셈 - 세로셈 자릿값 빈칸',
    pages: [5],
    level: 1,
    gen(R) {
      const a = R.int(1, 9);
      let b;
      do { b = R.int(1, 9); } while (a + b === 10);
      const sum = a + b;
      const w = Math.floor(sum / 10);
      const t = sum % 10;

      const correct = `㉠ $${w}$, ㉡ $${t}$`;
      const wrongs = [
        `㉠ $${t}$, ㉡ $${w}$`,
        `㉠ $${w + 1}$, ㉡ $${t}$`,
        `㉠ $${w}$, ㉡ $${(t + 1) % 10}$`,
        `㉠ $${w}$, ㉡ $${(t + 8) % 10 + 1}$`,
        `㉠ $${w + 1}$, ㉡ $${(t + 2) % 10}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `계산을 하여 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecCalcE144H',
          input: {
            mode: 'vertical',
            op: '+',
            a: ['0', '.', String(a)],
            b: ['0', '.', String(b)],
            res: ['㉠', '.', '㉡']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$0.${a} + 0.${b} = ${w}.${t}$이므로 ㉠은 $${w}$, ㉡은 $${t}$이다.`
      };
    }
  });

  // 9. p6(1~12), p8(1~12), p9(1~12), p11(1~12): 소수 한 자리 수의 세로 덧셈
  T.push({
    id: 'e405a09',
    name: '소수 한 자리 수의 세로 덧셈',
    pages: [6, 8, 9, 11],
    level: 1,
    gen(R) {
      const a = R.int(1, 9);
      const b = R.int(1, 9);
      const ans = (a + b) / 10;

      return {
        question: `다음을 계산하세요.`,
        figure: {
          tool: 'drawDecVertCalcE142H',
          input: { mode: 'vert', op: '+', a: `0.${a}`, b: `0.${b}` }
        },
        answer: ans,
        solution: `소수점끼리 자리를 맞추어 더하면 $0.${a} + 0.${b} = ${ans}$이다.`
      };
    }
  });

  // 10. p6(13~14), p8(13~14), p9(13~14), p11(13~14): 소수 한 자리 수의 덧셈 벌레먹은 셈
  T.push({
    id: 'e405a10',
    name: '소수 한 자리 수의 세로 덧셈 - 빈칸 채우기',
    pages: [6, 8, 9, 11],
    level: 2,
    gen(R) {
      const mode = R.int(1, 3);
      const a = R.int(2, 9);
      const b = R.int(11 - a, 9);
      const sum = a + b;
      const w = Math.floor(sum / 10);
      const t = sum % 10;

      let rows, v1, v2;
      if (mode === 1) {
        // 0.a + 0.[㉠] = [㉡].t
        rows = [
          ['', 0, '.', a],
          ['+', 0, '.', '㉠'],
          ['', '㉡', '.', t]
        ];
        v1 = b; v2 = w;
      } else if (mode === 2) {
        // 0.[㉠] + 0.b = [㉡].t
        rows = [
          ['', 0, '.', '㉠'],
          ['+', 0, '.', b],
          ['', '㉡', '.', t]
        ];
        v1 = a; v2 = w;
      } else {
        // [㉠].a + 0.[㉡] = 1.t
        rows = [
          ['', '㉠', '.', a],
          ['+', 0, '.', '㉡'],
          ['', w, '.', t]
        ];
        v1 = 0; v2 = b;
      }

      const correct = `㉠ $${v1}$, ㉡ $${v2}$`;
      const wrongs = [
        `㉠ $${v1 === 9 ? 8 : v1 + 1}$, ㉡ $${v2}$`,
        `㉠ $${v1 > 1 ? v1 - 1 : v1 + 2}$, ㉡ $${v2}$`,
        `㉠ $${v1}$, ㉡ $${v2 === 1 ? 2 : 1}$`,
        `㉠ $${v2}$, ㉡ $${v1}$`,
        `㉠ $${v1 === 9 ? 7 : v1 + 1}$, ㉡ $${v2 === 1 ? 2 : 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `계산에서 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecVertE143H',
          input: { mode: 'puzzleVert', op: '+', rows }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$0.${a} + 0.${b} = ${w}.${t}$이므로 ㉠은 $${v1}$, ㉡은 $${v2}$이다.`
      };
    }
  });

  // 11. p7: 0.1의 개수로 소수 한 자리 수의 덧셈하기
  T.push({
    id: 'e405a11',
    name: '소수 한 자리 수의 덧셈 - 0.1의 개수로 계산하기',
    pages: [7],
    level: 1,
    gen(R) {
      const a = R.int(1, 9);
      let b;
      do { b = R.int(1, 9); } while (a + b === 10);
      const sumCnt = a + b;
      const sumDec = sumCnt / 10;

      const correct = `㉠ $${a}$, ㉡ $${b}$, ㉢ $${sumCnt}$, ㉣ $${sumDec}$`;
      const wrongs = [
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${sumCnt}$, ㉣ $${sumCnt}$`,
        `㉠ $${b}$, ㉡ $${a}$, ㉢ $${sumCnt}$, ㉣ $${sumDec}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${sumDec}$, ㉣ $${sumCnt}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${sumCnt + 1}$, ㉣ $${(sumCnt + 1) / 10}$`,
        `㉠ $${a + 1}$, ㉡ $${b}$, ㉢ $${sumCnt + 1}$, ㉣ $${sumDec}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `계산 과정에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecVertE143H',
          input: {
            mode: 'unitSplit',
            op: '+',
            a: `0.${a}`,
            b: `0.${b}`,
            unit: '0.1',
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$0.${a}$는 $0.1$이 $${a}$개, $0.${b}$는 $0.1$이 $${b}$개이므로 더하면 $0.1$이 $${sumCnt}$개인 $${sumDec}$이다.`
      };
    }
  });

  // 12. p10: 화살표 연산 도식으로 소수 한 자리 수의 덧셈하기
  T.push({
    id: 'e405a12',
    name: '소수 한 자리 수의 덧셈 - 화살표 연산 도식',
    pages: [10],
    level: 1,
    gen(R) {
      const a = R.int(1, 9);
      const b = R.int(1, 9);
      const ans = (a + b) / 10;
      const color = R.pick(['초록', '파랑', '노랑', '분홍']);

      return {
        question: `빈칸 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawDecDiagramE143H',
          input: { mode: 'flow', start: `0.${a}`, op: `+ 0.${b}`, blank: '□', color }
        },
        answer: ans,
        solution: `$0.${a} + 0.${b} = ${ans}$이다.`
      };
    }
  });

  // 13. p12: 계산 결과가 더 큰 덧셈식 고르기
  T.push({
    id: 'e405a13',
    name: '소수 한 자리 수의 덧셈 - 계산 결과 비교하기',
    pages: [12],
    level: 2,
    gen(R) {
      const a1 = R.int(1, 9), b1 = R.int(1, 9);
      let a2, b2;
      do {
        a2 = R.int(1, 9);
        b2 = R.int(1, 9);
      } while (a1 + b1 === a2 + b2 || Math.abs((a1 + b1) - (a2 + b2)) > 3);

      const s1 = (a1 + b1) / 10;
      const s2 = (a2 + b2) / 10;
      const eq1 = `0.${a1} + 0.${b1}`;
      const eq2 = `0.${a2} + 0.${b2}`;
      const bigEq = s1 > s2 ? eq1 : eq2;
      const bigVal = s1 > s2 ? s1 : s2;
      const smallEq = s1 > s2 ? eq2 : eq1;
      const smallVal = s1 > s2 ? s2 : s1;

      const correct = `$${bigEq}$ (계산 결과: $${bigVal}$)`;
      const wrongs = [
        `$${smallEq}$ (계산 결과: $${smallVal}$)`,
        `$${bigEq}$ (계산 결과: $${smallVal}$)`,
        `$${smallEq}$ (계산 결과: $${bigVal}$)`,
        `$${bigEq}$ (계산 결과: $${Math.round((bigVal + 0.1) * 10) / 10}$)`,
        `$${smallEq}$ (계산 결과: $${Math.round((smallVal + 0.2) * 10) / 10}$)`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `두 식을 계산하여 계산 결과가 더 큰 식과 그 계산 결과를 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecDiagramE144H',
          input: { mode: 'box', cols: 2, lines: [eq1, eq2] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${eq1} = ${s1}$, $${eq2} = ${s2}$이므로 계산 결과가 더 큰 식은 $${bigEq}$이고 그 결과는 $${bigVal}$이다.`
      };
    }
  });

  // 14. p13: 소수 두 자리 수의 덧셈 (세로셈 자릿값과 받아올림 빈칸)
  T.push({
    id: 'e405a14',
    name: '소수 두 자리 수의 덧셈 - 세로셈 자릿값 빈칸',
    pages: [13],
    level: 2,
    gen(R) {
      const hasCarryBox = R.int(0, 1) === 1;
      let a, b;
      if (hasCarryBox) {
        const t1 = R.int(1, 8), t2 = R.int(1, 8);
        const h1 = R.int(2, 9);
        const h2 = R.int(10 - h1, 9);
        a = t1 * 10 + h1;
        b = t2 * 10 + h2;
        if ((a + b) % 100 === 0 || (a + b) % 10 === 0) {
          b += 1;
        }
      } else {
        const t1 = R.int(1, 9), t2 = R.int(1, 9);
        const h1 = R.int(1, 8);
        const h2 = R.int(1, 9 - h1);
        a = t1 * 10 + h1;
        b = t2 * 10 + h2;
        if ((a + b) % 100 === 0) {
          a += 10;
        }
      }

      const sum = a + b;
      const w = Math.floor(sum / 100);
      const t = Math.floor((sum % 100) / 10);
      const h = sum % 10;
      const aStr = `0.${Math.floor(a / 10)}${a % 10}`;
      const bStr = `0.${Math.floor(b / 10)}${b % 10}`;

      if (!hasCarryBox) {
        const correct = `㉠ $${w}$, ㉡ $${t}$, ㉢ $${h}$`;
        const wrongs = [
          `㉠ $${w}$, ㉡ $${h}$, ㉢ $${t}$`,
          `㉠ $${w + 1}$, ㉡ $${t}$, ㉢ $${h}$`,
          `㉠ $${w}$, ㉡ $${(t + 1) % 10}$, ㉢ $${h}$`,
          `㉠ $${w}$, ㉡ $${t}$, ㉢ $${(h + 1) % 10 || 1}$`,
          `㉠ $${t}$, ㉡ $${w}$, ㉢ $${h}$`
        ];
        const ch = H.choices(R, correct, wrongs);

        return {
          question: `계산을 하여 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawDecCalcE144H',
            input: {
              mode: 'vertical',
              op: '+',
              a: ['0', '.', String(Math.floor(a / 10)), String(a % 10)],
              b: ['0', '.', String(Math.floor(b / 10)), String(b % 10)],
              res: ['㉠', '.', '㉡', '㉢']
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${aStr} + ${bStr} = ${w}.${t}${h}$이므로 ㉠은 $${w}$, ㉡은 $${t}$, ㉢은 $${h}$이다.`
        };
      } else {
        const correct = `㉠ $1$, ㉡ $${w}$, ㉢ $${t}$, ㉣ $${h}$`;
        const wrongs = [
          `㉠ $1$, ㉡ $${w}$, ㉢ $${(t + 9) % 10}$, ㉣ $${h}$`,
          `㉠ $1$, ㉡ $${w}$, ㉢ $${h}$, ㉣ $${t}$`,
          `㉠ $2$, ㉡ $${w}$, ㉢ $${t}$, ㉣ $${h}$`,
          `㉠ $1$, ㉡ $${w + 1}$, ㉢ $${t}$, ㉣ $${h}$`,
          `㉠ $1$, ㉡ $${w}$, ㉢ $${t}$, ㉣ $${(h + 1) % 10 || 1}$`
        ];
        const ch = H.choices(R, correct, wrongs);

        return {
          question: `계산을 하여 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawDecCalcE144H',
            input: {
              mode: 'vertical',
              op: '+',
              a: ['0', '.', String(Math.floor(a / 10)), String(a % 10)],
              b: ['0', '.', String(Math.floor(b / 10)), String(b % 10)],
              carry: ['', '', '㉠', ''],
              res: ['㉡', '.', '㉢', '㉣']
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `소수 둘째 자리에서 받아올림한 수 ㉠은 $1$이고, $${aStr} + ${bStr} = ${w}.${t}${h}$이므로 ㉡은 $${w}$, ㉢은 $${t}$, ㉣은 $${h}$이다.`
        };
      }
    }
  });

  // 15. p14(1~12): 소수 두 자리 수의 세로 덧셈
  T.push({
    id: 'e405a15',
    name: '소수 두 자리 수의 세로 덧셈',
    pages: [14],
    level: 1,
    gen(R) {
      let a, b;
      do {
        a = R.int(4, 96);
        b = R.int(12, 95);
      } while (a % 10 === 0 || b % 10 === 0 || (a + b) % 10 === 0);

      const aStr = `0.${a < 10 ? '0' + a : a}`;
      const bStr = `0.${b < 10 ? '0' + b : b}`;
      const ans = (a + b) / 100;

      return {
        question: `다음을 계산하세요.`,
        figure: {
          tool: 'drawDecVertCalcE142H',
          input: { mode: 'vert', op: '+', a: aStr, b: bStr }
        },
        answer: ans,
        solution: `소수점끼리 자리를 맞추어 더하면 $${aStr} + ${bStr} = ${ans}$이다.`
      };
    }
  });

    H.compare(T, ['e405a02', 'e405a03', 'e405a05', 'e405a06'], (r) => [r.figure.input.compare.left, r.figure.input.compare.right]);
    T.forEach((t) => { const g = t.gen; t.gen = (R) => { const r = g(R), I = r.figure && r.figure.input;
    if (t.id === 'e405a10') I.rows[1][0] = '';
    if (t.id === 'e405a14' && Array.isArray(I.carry)) I.carry = I.carry.filter(Boolean).join('');
    if (t.id === 'e405a13') r.figure = { tool: 'drawDecBoxCardsE141H', input: { mode: 'box', cols: 2, lines: I.lines } };
    return r; }; });
  // 로컬 보정: 아르곤 수리 도구(Fix2)로 바꿔 씀
  T.forEach(t => { if (!['e405a07'].includes(t.id)) return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && ['drawAngleBasicE114HFix2', 'drawBigNumFlowE110HFix2', 'drawChuteDecE405DFix2', 'drawDecVertE143HFix2', 'drawDivBoxE160HFix2', 'drawDivMachineE120HFix2', 'drawFracBoxE134HFix2', 'drawFunnelMachinee202dFix2', 'drawGridAdd10e405aFix2', 'drawLadderE160HFix2', 'drawLongDivE94HFix2', 'drawPairPillE401AFix2', 'drawPlaceBlanksE505aFix2', 'drawStepEqe404aFix2', 'drawVertCalcE117HFix2'].includes(f.tool + 'Fix2')) f.tool += 'Fix2'; return r; }; });
  return {
    unit: 'e405a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e405a',e)}}
