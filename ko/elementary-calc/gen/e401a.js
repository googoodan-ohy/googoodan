// ---- e401a
if(!CALLS['e401a']){CALLS['e401a']=1;try{
function escE401A(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function drawBlankBoxE401A(x, y, w, h, label) {
  const isSq = label === '□' || label === '';
  let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
  if (!isSq) {
    out += `<text x="${x + w / 2}" y="${y + h / 2 + 5.5}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#E2553A" text-anchor="middle">${escE401A(label)}</text>`;
  }
  return out;
}

/**
 * drawPlaceBracketE401A(input) : 자릿값 개수 목록을 오른쪽 괄호로 묶어 빈칸(□)으로 연결하는 그림
 * 필드: { lines: string[], joinText?: string, blank?: string }
 * 예시: { "lines": ["10000이 2개", "1000이 5개", "100이 7개", "10이 4개", "1이 9개"], "joinText": "이면", "blank": "□" }
 */
function drawPlaceBracketE401A(input) {
  const lines = input.lines || [];
  const joinText = input.joinText || '이면';
  const blank = input.blank || '□';
  const rowH = 26;
  const padY = 14;
  const H = Math.max(90, padY * 2 + lines.length * rowH);
  const W = 310;
  const textX = 128;
  const brkX1 = 136;
  const brkX2 = 148;
  const topY = padY + 12;
  const botY = padY + (lines.length - 1) * rowH + 12;
  const midY = (topY + botY) / 2;

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<rect x="8" y="6" width="${W - 16}" height="${H - 12}" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;

  for (let i = 0; i < lines.length; i++) {
    const y = padY + i * rowH + 12;
    svg += `<text x="${textX}" y="${y + 5}" font-family="sans-serif" font-size="15.5" font-weight="bold" fill="#1B3A5B" text-anchor="end">${escE401A(lines[i])}</text>`;
    svg += `<line x1="${brkX1}" y1="${y}" x2="${brkX2}" y2="${y}" stroke="#176E5C" stroke-width="1.6"/>`;
  }
  svg += `<line x1="${brkX2}" y1="${topY}" x2="${brkX2}" y2="${botY}" stroke="#176E5C" stroke-width="1.6"/>`;
  svg += `<line x1="${brkX2}" y1="${midY}" x2="${brkX2 + 10}" y2="${midY}" stroke="#176E5C" stroke-width="1.6"/>`;
  svg += `<text x="${brkX2 + 30}" y="${midY + 5.5}" font-family="sans-serif" font-size="15.5" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${escE401A(joinText)}</text>`;
  svg += drawBlankBoxE401A(brkX2 + 52, midY - 17, 94, 34, blank);
  svg += `</svg>`;
  return svg;
}

/**
 * drawPairPillE401A(input) : 두 둥근 상자를 가로 또는 세로 선으로 연결한 그림 (수 쓰기·읽기 짝)
 * 필드: { dir?: 'h'|'v', first: string, second: string, firstBlank?: boolean, secondBlank?: boolean, fontSize?: number }
 * 예시: { "dir": "h", "first": "43125", "second": "□", "secondBlank": true }
 */
function drawPairPillE401A(input) {
  const dir = input.dir || 'h';
  const first = input.first !== undefined ? String(input.first) : '';
  const second = input.second !== undefined ? String(input.second) : '';
  const fb = !!input.firstBlank;
  const sb = !!input.secondBlank;
  const fs = input.fontSize || 15.5;

  if (dir === 'h') {
    const W = 336, H = 64;
    const w1 = fb ? 96 : Math.min(115, Math.max(88, first.length * 12 + 24));
    const x1 = 10, y = 13, h = 38;
    const x2 = x1 + w1 + 18;
    const w2 = W - x2 - 10;
    let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<line x1="${x1 + w1}" y1="${y + h / 2}" x2="${x2}" y2="${y + h / 2}" stroke="#ED764B" stroke-width="2.2"/>`;
    if (fb) {
      svg += drawBlankBoxE401A(x1, y, w1, h, first);
    } else {
      svg += `<rect x="${x1}" y="${y}" width="${w1}" height="${h}" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
      svg += `<text x="${x1 + w1 / 2}" y="${y + h / 2 + 5.5}" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${escE401A(first)}</text>`;
    }
    if (sb) {
      svg += drawBlankBoxE401A(x2, y, w2, h, second);
    } else {
      svg += `<rect x="${x2}" y="${y}" width="${w2}" height="${h}" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
      svg += `<text x="${x2 + w2 / 2}" y="${y + h / 2 + 5.5}" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${escE401A(second)}</text>`;
    }
    svg += `</svg>`;
    return svg;
  } else {
    const W = 336, H = 106;
    const h = 36;
    const w1 = input.wideTop ? 316 : 168;
    const w2 = 316;
    const x1 = (W - w1) / 2, y1 = 10;
    const x2 = (W - w2) / 2, y2 = 58;
    let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<line x1="${W / 2}" y1="${y1 + h}" x2="${W / 2}" y2="${y2}" stroke="#ED764B" stroke-width="2.2"/>`;
    if (fb) {
      svg += drawBlankBoxE401A(x1, y1, w1, h, first);
    } else {
      svg += `<rect x="${x1}" y="${y1}" width="${w1}" height="${h}" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
      svg += `<text x="${W / 2}" y="${y1 + h / 2 + 5.5}" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${escE401A(first)}</text>`;
    }
    if (sb) {
      svg += drawBlankBoxE401A(x2, y2, w2, h, second);
    } else {
      svg += `<rect x="${x2}" y="${y2}" width="${w2}" height="${h}" rx="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
      svg += `<text x="${W / 2}" y="${y2 + h / 2 + 5.5}" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${escE401A(second)}</text>`;
    }
    svg += `</svg>`;
    return svg;
  }
}

/**
 * drawWriteReadCardE401A(input) : 위쪽 조건/수 상자와 아래쪽 쓰기( ) / 읽기( ) 빈칸 줄을 그리는 도구
 * 필드: { title: string, rows: [{ label: string, blank: string }] }
 * 예시: { "title": "만이 7921개인 수", "rows": [{ "label": "쓰기", "blank": "㉠" }, { "label": "읽기", "blank": "㉡" }] }
 */
function drawWriteReadCardE401A(input) {
  const title = input.title || '';
  const rows = input.rows || [];
  const W = 336;
  const H = 56 + rows.length * 38;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<rect x="12" y="10" width="${W - 24}" height="36" rx="6" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>`;
  const tFs = title.length > 22 ? 14.5 : 15.5;
  svg += `<text x="${W / 2}" y="33.5" font-family="sans-serif" font-size="${tFs}" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${escE401A(title)}</text>`;

  for (let i = 0; i < rows.length; i++) {
    const y = 54 + i * 38;
    const r = rows[i];
    svg += `<text x="34" y="${y + 22}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">${escE401A(r.label)} (</text>`;
    svg += drawBlankBoxE401A(92, y + 2, 200, 30, r.blank || '□');
    svg += `<text x="302" y="${y + 22}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">)</text>`;
  }
  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawPlaceBracketE401A: function (input) { return drawPlaceBracketE401A(input); },
  drawPairPillE401A: function (input) { return drawPairPillE401A(input); },
  drawWriteReadCardE401A: function (input) { return drawWriteReadCardE401A(input); }
};

REGISTER((function (H) {
  const T = [];
  const DIG_KOR = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];

  function read4(n) {
    const d3 = Math.floor(n / 1000) % 10;
    const d2 = Math.floor(n / 100) % 10;
    const d1 = Math.floor(n / 10) % 10;
    const d0 = n % 10;
    let s = '';
    if (d3 > 0) s += (d3 === 1 ? '' : DIG_KOR[d3]) + '천';
    if (d2 > 0) s += (d2 === 1 ? '' : DIG_KOR[d2]) + '백';
    if (d1 > 0) s += (d1 === 1 ? '' : DIG_KOR[d1]) + '십';
    if (d0 > 0) s += DIG_KOR[d0];
    return s;
  }

  function read5(n, keepIlMan) {
    const m = Math.floor(n / 10000);
    const r = n % 10000;
    const mStr = (m === 1 && !keepIlMan ? '' : DIG_KOR[m]) + '만';
    const rStr = read4(r);
    return rStr ? mStr + ' ' + rStr : mStr;
  }

  function read8(mPart, uPart) {
    const mStr = read4(mPart) + '만';
    const uStr = read4(uPart);
    return uStr ? mStr + ' ' + uStr : mStr;
  }

  function readJoEokManIl(jo, eok, man, il) {
    const parts = [];
    if (jo > 0) parts.push(read4(jo) + '조');
    if (eok > 0) parts.push(read4(eok) + '억');
    if (man > 0) parts.push(read4(man) + '만');
    if (il > 0) parts.push(read4(il));
    return parts.join(' ');
  }

  function pad4(n) {
    return String(n).padStart(4, '0');
  }

  // 1. p.1: 다섯 자리 수 - 자릿값 개수로 나타낸 수 쓰기
  T.push({
    id: 'e401a01',
    name: '다섯 자리 수 - 자릿값 개수로 나타낸 수 쓰기',
    pages: [1],
    level: 1,
    gen(R) {
      const d4 = R.int(1, 9);
      const hasZero = R.int(0, 3) === 0;
      const zeroPos = hasZero ? R.int(1, 3) : -1;
      const d3 = zeroPos === 3 ? 0 : R.int(1, 9);
      const d2 = zeroPos === 2 ? 0 : R.int(1, 9);
      const d1 = zeroPos === 1 ? 0 : R.int(1, 9);
      const d0 = R.int(1, 9);
      const ans = d4 * 10000 + d3 * 1000 + d2 * 100 + d1 * 10 + d0;

      const lines = [
        `10000이 ${d4}개`,
        `1000이 ${d3}개`,
        `100이 ${d2}개`,
        `10이 ${d1}개`,
        `1이 ${d0}개`
      ];

      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawPlaceBracketE401A',
          input: { lines, joinText: '이면', blank: '□' }
        },
        answer: ans,
        solution: `$10000$이 $${d4}$개, $1000$이 $${d3}$개, $100$이 $${d2}$개, $10$이 $${d1}$개, $1$이 $${d0}$개이면 $${ans}$이다.`
      };
    }
  });

  // 2. p.2 좌측: 다섯 자리 수 읽기
  T.push({
    id: 'e401a02',
    name: '다섯 자리 수 읽기',
    pages: [2],
    level: 1,
    gen(R) {
      const d4 = R.int(1, 9);
      const hasZero = R.int(0, 2) === 0;
      const zIdx = hasZero ? R.int(1, 3) : -1;
      const d3 = zIdx === 3 ? 0 : R.int(1, 9);
      const d2 = zIdx === 2 ? 0 : R.int(1, 9);
      const d1 = zIdx === 1 ? 0 : R.int(1, 9);
      const d0 = R.int(2, 9);
      const num = d4 * 10000 + d3 * 1000 + d2 * 100 + d1 * 10 + d0;
      const correct = read5(num, false);

      const w1 = read5(d4 * 10000 + d2 * 1000 + d3 * 100 + d1 * 10 + d0, false);
      const w2 = read5(d4 * 10000 + d3 * 1000 + d1 * 100 + d2 * 10 + d0, false);
      const w3 = read5(d4 * 10000 + d3 * 1000 + d2 * 100 + d0 * 10 + d1, false);
      const w4 = read5(((d4 % 9) + 1) * 10000 + d3 * 1000 + d2 * 100 + d1 * 10 + d0, false);
      const w5 = read5(d4 * 10000 + ((d3 + 1) % 9 + 1) * 1000 + d2 * 100 + d1 * 10 + d0, false);
      const w6 = read5(d4 * 10000 + d3 * 1000 + ((d2 + 2) % 9 + 1) * 100 + d1 * 10 + d0, false);

      const ch = H.choices(R, correct, [w1, w2, w3, w4, w5, w6]);
      return {
        question: '빈칸 ㉠에 알맞은 말을 고르세요.',
        figure: {
          tool: 'drawPairPillE401A',
          input: { dir: 'h', first: String(num), second: '㉠', secondBlank: true }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${num}$${H.josa(num, '은는')} ${correct}${H.josa(correct, '으로')} 읽는다.`
      };
    }
  });

  // 3. p.2 우측: 다섯 자리 수 쓰기
  T.push({
    id: 'e401a03',
    name: '다섯 자리 수 쓰기',
    pages: [2],
    level: 1,
    gen(R) {
      const d4 = R.int(1, 9);
      const hasZero = R.int(0, 2) === 0;
      const zIdx = hasZero ? R.int(1, 3) : -1;
      const d3 = zIdx === 3 ? 0 : R.int(1, 9);
      const d2 = zIdx === 2 ? 0 : R.int(1, 9);
      const d1 = zIdx === 1 ? 0 : R.int(1, 9);
      const d0 = R.int(1, 9);
      const num = d4 * 10000 + d3 * 1000 + d2 * 100 + d1 * 10 + d0;
      const kor = read5(num, false);

      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawPairPillE401A',
          input: { dir: 'h', first: '□', second: kor, firstBlank: true }
        },
        answer: num,
        solution: `${kor}${H.josa(kor, '은는')} $${num}$${H.josa(num, '으로')} 쓴다.`
      };
    }
  });

  // 4. p.3: 십만, 백만, 천만 - 만이 몇 개인 수 쓰고 읽기
  T.push({
    id: 'e401a04',
    name: '십만, 백만, 천만 - 만이 몇 개인 수 쓰고 읽기',
    pages: [3],
    level: 2,
    gen(R) {
      const d3 = R.int(1, 9);
      const hasZero = R.int(0, 2) === 0;
      const d2 = hasZero ? 0 : R.int(1, 9);
      const d1 = R.int(1, 9);
      const d0 = R.int(1, 9);
      const mCount = d3 * 1000 + d2 * 100 + d1 * 10 + d0;

      const writeStr = `${mCount}0000(또는 ${mCount}만)`;
      const readStr = `${read4(mCount)}만`;
      const correct = `㉠ ${writeStr}, ㉡ ${readStr}`;

      const alt1 = d3 * 1000 + d1 * 100 + d2 * 10 + d0;
      const alt2 = d3 * 1000 + d2 * 100 + d0 * 10 + d1;
      const wrongs = [
        `㉠ ${mCount}000(또는 ${mCount}천), ㉡ ${readStr}`,
        `㉠ ${writeStr}, ㉡ ${read4(alt1)}만`,
        `㉠ ${alt1}0000(또는 ${alt1}만), ㉡ ${read4(alt1)}만`,
        `㉠ ${writeStr}, ㉡ ${read4(alt2)}만`,
        `㉠ ${mCount}00000(또는 ${mCount}십만), ㉡ ${readStr}`
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수나 말을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawWriteReadCardE401A',
          input: {
            title: `만이 ${mCount}개인 수`,
            rows: [
              { label: '쓰기', blank: '㉠' },
              { label: '읽기', blank: '㉡' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$10000$이 $${mCount}$개이면 $${mCount}0000$ 또는 $${mCount}$만이라 쓰고, ${readStr}이라고 읽는다.`
      };
    }
  });

  // 5. p.4 좌측: 여덟 자리 수 읽기
  T.push({
    id: 'e401a05',
    name: '여덟 자리 수 읽기',
    pages: [4],
    level: 2,
    gen(R) {
      const m3 = R.int(1, 9);
      const m2 = R.int(0, 3) === 0 ? 0 : R.int(1, 9);
      const m1 = R.int(1, 9);
      const m0 = R.int(1, 9);
      const u3 = R.int(0, 3) === 0 ? 0 : R.int(1, 9);
      const u2 = R.int(1, 9);
      const u1 = R.int(1, 9);
      const u0 = R.int(1, 9);

      const mPart = m3 * 1000 + m2 * 100 + m1 * 10 + m0;
      const uPart = u3 * 1000 + u2 * 100 + u1 * 10 + u0;
      const numStr = `${mPart}${pad4(uPart)}`;
      const correct = read8(mPart, uPart);

      const mSwap = m3 * 1000 + m2 * 100 + m0 * 10 + m1;
      const uSwap = u3 * 1000 + u2 * 100 + u0 * 10 + u1;
      const uSwap2 = u3 * 1000 + u1 * 100 + u2 * 10 + u0;
      const mAlt = m3 * 1000 + ((m2 + 1) % 9 + 1) * 100 + m1 * 10 + m0;
      const uAlt = ((u3 + 1) % 9 + 1) * 1000 + u2 * 100 + u1 * 10 + u0;

      const wrongs = [
        read8(mSwap, uPart),
        read8(mPart, uSwap),
        read8(mPart, uSwap2),
        read8(mAlt, uPart),
        read8(mPart, uAlt),
        read8(mPart + 1, uPart),
        read8(mPart, uPart + 1),
        read8(mPart + 10, uPart)
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠에 알맞은 말을 고르세요.',
        figure: {
          tool: 'drawPairPillE401A',
          input: { dir: 'v', first: numStr, second: '㉠', secondBlank: true }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${numStr}$${H.josa(numStr, '은는')} 만의 자리까지 끊어 읽으면 ${correct}이다.`
      };
    }
  });

  // 6. p.4 우측: 여덟 자리 수 쓰기
  T.push({
    id: 'e401a06',
    name: '여덟 자리 수 쓰기',
    pages: [4],
    level: 2,
    gen(R) {
      const m3 = R.int(1, 9);
      const m2 = R.int(0, 2) === 0 ? 0 : R.int(1, 9);
      const m1 = m2 !== 0 && R.int(0, 2) === 0 ? 0 : R.int(1, 9);
      const m0 = R.int(1, 9);
      const u3 = R.int(1, 9);
      const u2 = R.int(0, 3) === 0 ? 0 : R.int(1, 9);
      const u1 = R.int(1, 9);
      const u0 = R.int(1, 9);

      const mPart = m3 * 1000 + m2 * 100 + m1 * 10 + m0;
      const uPart = u3 * 1000 + u2 * 100 + u1 * 10 + u0;
      const ans = mPart * 10000 + uPart;
      const kor = read8(mPart, uPart);

      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawPairPillE401A',
          input: { dir: 'v', first: '□', second: kor, firstBlank: true }
        },
        answer: ans,
        solution: `${kor}${H.josa(kor, '은는')} 만이 $${mPart}$개, 일이 $${uPart}$개인 수이므로 $${ans}$이다.`
      };
    }
  });

  // 7. p.5: 억, 조 (1) - 억, 조 단위의 큰 수 읽기
  T.push({
    id: 'e401a07',
    name: '억, 조 (1) - 억, 조 단위의 큰 수 읽기',
    pages: [5],
    level: 2,
    gen(R) {
      const joLen = R.pick([0, 1, 2, 3, 4]);
      let jo = 0;
      if (joLen === 1) jo = R.int(2, 9);
      else if (joLen === 2) jo = R.int(1, 9) * 10 + R.int(1, 9);
      else if (joLen === 3) jo = R.int(1, 9) * 100 + R.int(0, 9) * 10 + R.int(1, 9);
      else if (joLen === 4) jo = R.int(1, 9) * 1000 + R.int(0, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9);

      const e3 = R.int(1, 9);
      const e2 = R.int(1, 9);
      const e1 = R.int(1, 9);
      const e0 = R.int(0, 2) === 0 ? 0 : R.int(1, 9);
      const eok = e3 * 1000 + e2 * 100 + e1 * 10 + e0;

      const numStr = (jo > 0 ? String(jo) + pad4(eok) : String(eok)) + '00000000';
      const correct = readJoEokManIl(jo, eok, 0, 0);

      const eSwap1 = e3 * 1000 + e1 * 100 + e2 * 10 + e0;
      const eSwap2 = e2 * 1000 + e3 * 100 + e1 * 10 + e0;
      const wrongs = [
        readJoEokManIl(jo, eSwap1, 0, 0),
        readJoEokManIl(jo, eSwap2, 0, 0),
        jo > 0 ? readJoEokManIl(jo * 10 <= 9999 ? jo * 10 : Math.floor(jo / 10), eok, 0, 0) : readJoEokManIl(e3, (e2 * 100 + e1 * 10 + e0) * 10, 0, 0),
        jo > 0 ? `${read4(jo)}억 ${read4(eok)}만` : `${read4(eok)}만`,
        readJoEokManIl(jo, e3 * 1000 + ((e2 + 1) % 9 + 1) * 100 + e1 * 10 + e0, 0, 0)
      ];

      wrongs.push(readJoEokManIl(jo, eok + 1, 0, 0), readJoEokManIl(jo, eok + 10, 0, 0), readJoEokManIl(jo + 1, eok, 0, 0));
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠에 알맞은 말을 고르세요.',
        figure: {
          tool: 'drawWriteReadCardE401A',
          input: {
            title: numStr,
            rows: [{ label: '읽기', blank: '㉠' }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${numStr}$${H.josa(numStr, '은는')} ${jo > 0 ? `조가 $${jo}$개, ` : ''}억이 $${eok}$개인 수이므로 ${correct}이라고 읽는다.`
      };
    }
  });

  // 8. p.6: 억, 조 (1) - 억, 조 단위의 큰 수 쓰기
  T.push({
    id: 'e401a08',
    name: '억, 조 (1) - 억, 조 단위의 큰 수 쓰기',
    pages: [6],
    level: 2,
    gen(R) {
      const joType = R.pick([2, 3, 4]);
      let jo = 0;
      if (joType === 2) jo = R.int(1, 9) * 10 + R.int(1, 9);
      else if (joType === 3) jo = R.int(1, 9) * 100 + (R.int(0, 2) === 0 ? 0 : R.int(1, 9)) * 10 + R.int(1, 9);
      else jo = R.int(1, 9) * 1000 + (R.int(0, 2) === 0 ? 0 : R.int(1, 9)) * 100 + R.int(1, 9) * 10 + R.int(1, 9);

      const eHasZero = R.int(0, 1) === 0;
      const e3 = eHasZero && R.int(0, 2) === 0 ? 0 : R.int(1, 9);
      const e2 = e3 > 0 && eHasZero ? 0 : R.int(1, 9);
      const e1 = R.int(1, 9);
      const e0 = R.int(1, 9);
      const eok = e3 * 1000 + e2 * 100 + e1 * 10 + e0;

      const kor = readJoEokManIl(jo, eok, 0, 0);
      const useUnitStyle = R.int(0, 1) === 0;

      const fullNum = `${jo}${pad4(eok)}00000000`;
      const unitNum = `${jo}조 ${eok}억`;
      const correct = useUnitStyle ? unitNum : fullNum;

      const eSwap = e3 * 1000 + e1 * 100 + e2 * 10 + e0;
      const jSwap = jo >= 100 ? jo + 10 : jo + 1;
      const wrongs = useUnitStyle
        ? [
            `${jo}조 ${eSwap}억`,
            `${jSwap}조 ${eok}억`,
            `${jo}억 ${eok}만`,
            `${eok}조 ${jo}억`,
            `${jo}조 ${e3 * 1000 + e2 * 100 + e0 * 10 + e1}억`
          ]
        : [
            `${jo}${pad4(eSwap)}00000000`,
            `${jo}${eok}000000000`.slice(0, fullNum.length),
            `${jo}${pad4(eok)}0000000`,
            `${jSwap}${pad4(eok)}00000000`,
            `${jo}${pad4(e3 * 1000 + e2 * 100 + e0 * 10 + e1)}00000000`
          ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠에 알맞은 수를 고르세요.',
        figure: {
          tool: 'drawWriteReadCardE401A',
          input: {
            title: kor,
            rows: [{ label: '쓰기', blank: '㉠' }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${kor}${H.josa(kor, '은는')} $${fullNum}$ 또는 $${jo}$조 $${eok}$억이라 쓴다.`
      };
    }
  });

  // 9. p.7: 억, 조 (2) - 조, 억, 만이 몇 개인 수 쓰고 읽기
  T.push({
    id: 'e401a09',
    name: '억, 조 (2) - 조, 억, 만이 몇 개인 수 쓰고 읽기',
    pages: [7],
    level: 3,
    gen(R) {
      const jo = R.pick([
        R.int(2, 9) * 10 + R.int(1, 9),
        R.int(1, 9) * 100 + R.int(0, 9) * 10 + R.int(1, 9),
        R.int(1, 9) * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9)
      ]);
      const eok = R.pick([
        R.int(2, 9) * 10 + R.int(1, 9),
        R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9),
        R.int(1, 9) * 1000 + R.int(0, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9)
      ]);
      const man = R.pick([
        R.int(2, 9) * 10 + R.int(1, 9),
        R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9),
        R.int(1, 9) * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9)
      ]);

      const fullNum = `${jo}${pad4(eok)}${pad4(man)}0000`;
      const unitNum = `${jo}조 ${eok}억 ${man}만`;
      const readStr = readJoEokManIl(jo, eok, man, 0);

      const useUnit = R.int(0, 1) === 0;
      const wStr = useUnit ? unitNum : fullNum;
      const correct = `㉠ ${wStr}, ㉡ ${readStr}`;

      const eokAlt = eok + 10;
      const manAlt = man + 10;
      const wrongs = [
        `㉠ ${useUnit ? `${jo}조 ${man}억 ${eok}만` : `${jo}${pad4(man)}${pad4(eok)}0000`}, ㉡ ${readStr}`,
        `㉠ ${wStr}, ㉡ ${readJoEokManIl(jo, man, eok, 0)}`,
        `㉠ ${wStr}, ㉡ ${readJoEokManIl(jo, eokAlt, man, 0)}`,
        `㉠ ${useUnit ? `${jo}조 ${eokAlt}억 ${man}만` : `${jo}${pad4(eokAlt)}${pad4(man)}0000`}, ㉡ ${readJoEokManIl(jo, eokAlt, man, 0)}`,
        `㉠ ${wStr}, ㉡ ${readJoEokManIl(jo, eok, manAlt, 0)}`
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수나 말을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawWriteReadCardE401A',
          input: {
            title: `조가 ${jo}개, 억이 ${eok}개, 만이 ${man}개인 수`,
            rows: [
              { label: '쓰기', blank: '㉠' },
              { label: '읽기', blank: '㉡' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `조가 $${jo}$개, 억이 $${eok}$개, 만이 $${man}$개인 수는 $${fullNum}$(또는 $${unitNum}$)이라 쓰고, ${readStr}이라고 읽는다.`
      };
    }
  });

  // 10. p.8 (1)~(4): 억, 조 (2) - 조 단위 수 읽기
  T.push({
    id: 'e401a10',
    name: '억, 조 (2) - 조 단위 수 읽기',
    pages: [8],
    level: 3,
    gen(R) {
      const jo = R.int(1, 9) * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9);
      const eok = R.int(1, 9) * 1000 + (R.int(0, 2) === 0 ? 0 : R.int(1, 9)) * 100 + R.int(1, 9) * 10 + R.int(1, 9);
      const man = R.int(1, 9) * 1000 + R.int(1, 9) * 100 + (R.int(0, 2) === 0 ? 0 : R.int(1, 9)) * 10 + R.int(1, 9);
      const il = R.int(1, 9) * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9);

      const numStr = `${jo}${pad4(eok)}${pad4(man)}${pad4(il)}`;
      const correct = readJoEokManIl(jo, eok, man, il);

      const wrongs = [
        readJoEokManIl(jo + 10, eok, man, il),
        readJoEokManIl(jo, eok + 10, man, il),
        readJoEokManIl(jo, eok, man + 10, il),
        readJoEokManIl(jo, eok, man, il + 10),
        readJoEokManIl(jo, man, eok, il)
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠에 알맞은 말을 고르세요.',
        figure: {
          tool: 'drawPairPillE401A',
          input: { dir: 'v', wideTop: true, first: numStr, second: '㉠', secondBlank: true, fontSize: 13.5 }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${numStr}$${H.josa(numStr, '은는')} ${correct}${H.josa(correct, '으로')} 읽는다.`
      };
    }
  });

  // 11. p.8 (5)~(7): 억, 조 (2) - 조 단위 수 쓰기
  T.push({
    id: 'e401a11',
    name: '억, 조 (2) - 조 단위 수 쓰기',
    pages: [8],
    level: 3,
    gen(R) {
      const jo = R.pick([
        R.int(2, 9) * 10 + R.int(1, 9),
        R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9),
        R.int(1, 9) * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9)
      ]);
      const skipEok = R.int(0, 3) === 0;
      const eok = skipEok ? 0 : R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9);
      const man = R.int(1, 9) * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9);
      const il = R.int(1, 9) * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9);

      const kor = readJoEokManIl(jo, eok, man, il);
      const fullNum = `${jo}${pad4(eok)}${pad4(man)}${pad4(il)}`;
      const unitNum = eok > 0 ? `${jo}조 ${eok}억 ${man}만 ${il}` : `${jo}조 ${man}만 ${il}`;

      const useUnit = R.int(0, 1) === 0;
      const correct = useUnit ? unitNum : fullNum;

      const wrongs = useUnit
        ? [
            eok > 0 ? `${jo}조 ${man}억 ${eok}만 ${il}` : `${jo}조 ${man}억 ${il}`,
            eok > 0 ? `${jo}조 ${eok + 10}억 ${man}만 ${il}` : `${jo + 10}조 ${man}만 ${il}`,
            eok > 0 ? `${jo}조 ${eok}억 ${man + 10}만 ${il}` : `${jo}조 ${man + 10}만 ${il}`,
            eok > 0 ? `${jo}조 ${eok}억 ${man}만 ${il + 10}` : `${jo}조 ${man}만 ${il + 10}`,
            eok > 0 ? `${jo + 10}조 ${eok}억 ${man}만 ${il}` : `${jo}조 ${il}만 ${man}`
          ]
        : [
            `${jo}${pad4(man)}${pad4(eok)}${pad4(il)}`,
            `${jo}${pad4(eok)}${pad4(man + 10)}${pad4(il)}`,
            `${jo}${pad4(eok)}${pad4(man)}${pad4(il + 10)}`,
            `${jo + 10}${pad4(eok)}${pad4(man)}${pad4(il)}`,
            `${jo}${pad4(eok + 10)}${pad4(man)}${pad4(il)}`
          ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠에 알맞은 수를 고르세요.',
        figure: {
          tool: 'drawPairPillE401A',
          input: { dir: 'v', wideTop: true, first: '㉠', second: kor, firstBlank: true, fontSize: 12.5 }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${kor}${H.josa(kor, '은는')} $${fullNum}$ 또는 $${unitNum}$${H.josa(unitNum, '으로')} 쓴다.`
      };
    }
  });

  // 12. p.9: 뛰어 세기 - 10배, 100배, 10000배씩 뛰어 세기
  T.push({
    id: 'e401a12',
    name: '뛰어 세기 - 10배, 100배, 10000배씩 뛰어 세기',
    pages: [9],
    level: 2,
    gen(R) {
      const UNITS_10 = [
        '1', '10', '100', '1000',
        '1만', '10만', '100만', '1000만',
        '1억', '10억', '100억', '1000억',
        '1조', '10조', '100조', '1000조'
      ];
      const stepPow = R.pick([1, 2, 4]);
      const stepLabel = stepPow === 1 ? '10배' : stepPow === 2 ? '100배' : '10000배';
      const maxStart = UNITS_10.length - 1 - 3 * stepPow;
      const startIdx = R.int(0, maxStart);
      const k = R.int(1, 9);

      function fmtVal(idx) {
        const u = UNITS_10[idx];
        return String(k) + u.slice(1);
      }

      const seq = [
        fmtVal(startIdx),
        fmtVal(startIdx + stepPow),
        fmtVal(startIdx + 2 * stepPow),
        fmtVal(startIdx + 3 * stepPow)
      ];

      const pairChoice = R.pick([[1, 2], [1, 3], [2, 3]]);
      const i1 = pairChoice[0], i2 = pairChoice[1];
      const items = seq.slice();
      items[i1] = '㉠';
      items[i2] = '㉡';

      const ans1 = seq[i1], ans2 = seq[i2];
      const correct = `㉠ ${ans1}, ㉡ ${ans2}`;

      const wIdx1 = Math.min(UNITS_10.length - 1, startIdx + i1 * stepPow + 1);
      const wIdx2 = Math.max(0, startIdx + i2 * stepPow - 1);
      const wIdx3 = Math.min(UNITS_10.length - 1, startIdx + i2 * stepPow + 1);

      const wrongs = [
        `㉠ ${ans2}, ㉡ ${ans1}`,
        `㉠ ${fmtVal(wIdx1)}, ㉡ ${ans2}`,
        `㉠ ${ans1}, ㉡ ${fmtVal(wIdx2)}`,
        `㉠ ${ans1}, ㉡ ${fmtVal(wIdx3)}`,
        `㉠ ${fmtVal(wIdx1)}, ㉡ ${fmtVal(wIdx3)}`
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawBigNumFlowE110H',
          input: { mode: 'ovalTop', items, stepLabel }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${seq[0]}$부터 차례로 $${stepPow === 1 ? 10 : stepPow === 2 ? 100 : 10000}$배씩 커지므로 ㉠은 ${ans1}, ㉡은 ${ans2}이다.`
      };
    }
  });

  // 13. p.10: 뛰어 세기 - 일정한 수만큼 뛰어 세기
  T.push({
    id: 'e401a13',
    name: '뛰어 세기 - 일정한 수만큼 뛰어 세기',
    pages: [10],
    level: 2,
    gen(R) {
      const style = R.int(0, 3);
      let seq = [];
      let ruleDesc = '';

      if (style === 0) {
        const step = R.pick([10000, 20000, 50000]);
        const base = R.int(11, 45) * 10000 + R.int(1, 9) * 1000;
        for (let i = 0; i < 6; i++) seq.push(String(base + i * step));
        ruleDesc = `$${step}$씩`;
      } else if (style === 1) {
        const unit = R.pick(['만', '억', '조']);
        const step = R.pick([5, 10, 50, 100]);
        const base = R.int(12, 80) * step + R.int(1, 9);
        for (let i = 0; i < 6; i++) seq.push(`${base + i * step}${unit}`);
        ruleDesc = `$${step}$${unit}씩`;
      } else if (style === 2) {
        const eok = R.int(12, 350);
        const step = R.pick([100, 1000]);
        const baseMan = R.int(11, 35) * 100 + R.int(11, 89);
        for (let i = 0; i < 6; i++) seq.push(`${eok}억 ${baseMan + i * step}만`);
        ruleDesc = `$${step}$만씩`;
      } else {
        const unit = R.pick(['억', '조']);
        const step = R.pick([30, 100]);
        const base = R.int(12, 50) * 100 + (step === 30 ? 5 : 0);
        for (let i = 0; i < 6; i++) seq.push(`${read4(base + i * step)}${unit}`);
        ruleDesc = `${read4(step)}${unit}씩`;
      }

      const blankPairs = R.pick([[1, 4], [2, 5], [0, 3], [1, 3], [2, 4]]);
      const b1 = blankPairs[0], b2 = blankPairs[1];
      const items = seq.slice();
      items[b1] = '㉠';
      items[b2] = '㉡';

      const ans1 = seq[b1], ans2 = seq[b2];
      const correct = `㉠ ${ans1}, ㉡ ${ans2}`;

      const other1 = seq[(b1 + 1) % 6];
      const other2 = seq[(b2 + 1) % 6];
      const wrongs = [
        `㉠ ${ans2}, ㉡ ${ans1}`,
        `㉠ ${other1}, ㉡ ${ans2}`,
        `㉠ ${ans1}, ㉡ ${other2}`,
        `㉠ ${other1}, ㉡ ${other2}`,
        `㉠ ${seq[(b1 + 2) % 6]}, ㉡ ${ans2}`
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '규칙에 따라 뛰어 세었을 때 ㉠, ㉡에 들어갈 수나 말을 차례로 바르게 짝 지은 보기를 고르세요.',
        figure: {
          tool: 'drawJumpChainE111H',
          input: { mode: 'chain', items, perRow: 3, color: '초록' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${ruleDesc} 뛰어 세는 규칙이므로 ㉠은 ${ans1}, ㉡은 ${ans2}이다.`
      };
    }
  });

  // 14. p.11: 수의 크기 비교 - 두 수의 크기 비교
  T.push({
    id: 'e401a14',
    name: '수의 크기 비교 - 두 수의 크기 비교',
    pages: [11],
    level: 2,
    gen(R) {
      const subType = R.int(0, 2);
      let leftStr = '', rightStr = '', isLeftBigger = true;

      if (subType === 0) {
        const len = R.pick([5, 6, 7, 8]);
        const head = R.int(10, 95);
        const dA = R.int(1, 8);
        let dB = R.int(1, 9);
        if (dB === dA) dB = dA + 1;
        let tailA = '', tailB = '';
        for (let i = 0; i < len - 3; i++) {
          tailA += String(R.int(1, 9));
          tailB += String(R.int(1, 9));
        }
        leftStr = `${head}${dA}${tailA}`;
        rightStr = `${head}${dB}${tailB}`;
        isLeftBigger = dA > dB;
      } else if (subType === 1) {
        const len1 = R.pick([8, 9, 10]);
        const len2 = len1 + R.pick([-1, 1]);
        let s1 = String(R.int(2, 8)), s2 = String(R.int(2, 8));
        for (let i = 1; i < len1; i++) s1 += String(R.int(1, 9));
        for (let i = 1; i < len2; i++) s2 += String(R.int(1, 9));
        leftStr = s1;
        rightStr = s2;
        isLeftBigger = len1 > len2;
      } else {
        const eok = R.int(12, 850);
        const man1 = R.int(1200, 9800);
        let man2 = man1 + R.pick([-200, -50, 50, 200]);
        const il = R.int(1111, 9999);
        if (R.int(0, 1) === 0) {
          leftStr = `${eok}억 ${man1}만`;
          rightStr = `${eok}${pad4(man2)}${pad4(il)}`;
          isLeftBigger = man1 > man2;
        } else {
          leftStr = `${eok}${pad4(man1)}${pad4(il)}`;
          rightStr = `${eok}억 ${man2}만`;
          isLeftBigger = man1 > man2;
        }
      }

      const answer = isLeftBigger ? 1 : 2;
      return {
        question: '두 수의 크기를 비교하여 (㉠) 안에 알맞은 기호를 고르세요.',
        figure: {
          tool: 'drawTextBoxE112H',
          input: { mode: 'compare', expr: `${leftStr} (㉠) ${rightStr}` }
        },
        choices: ['$>$', '$<$', '$=$', '$\\ge$', '$\\le$'],
        answer,
        solution: `${leftStr}${H.josa(leftStr, '과와')} ${rightStr}의 크기를 비교하면 ${leftStr} ${isLeftBigger ? '$>$' : '$<$'} ${rightStr}이다.`
      };
    }
  });

  // 15. p.12: 수의 크기 비교 - 세 수의 크기를 비교하여 큰 수부터 차례로 쓰기
  T.push({
    id: 'e401a15',
    name: '수의 크기 비교 - 세 수의 크기를 비교하여 큰 수부터 차례로 쓰기',
    pages: [12],
    level: 3,
    gen(R) {
      const useJo = R.int(0, 1) === 0;
      const baseTop = R.int(15, 850);
      const midVals = R.sample([1234, 2468, 3579, 4682, 5791, 6824, 7913, 8426], 3);
      const topOffsets = R.pick([
        [0, 0, 1],
        [0, 1, 2],
        [0, 0, 0]
      ]);

      const vals = [0, 1, 2].map((i) => ({
        top: baseTop + topOffsets[i],
        mid: midVals[i],
        bot: R.int(1111, 9876)
      }));

      const perm = R.shuffle([0, 1, 2]);
      const vA = vals[perm[0]], vB = vals[perm[1]], vC = vals[perm[2]];

      let strA = '', strB = '', strC = '';
      if (!useJo) {
        strA = `${vA.top}${pad4(vA.mid)}${pad4(vA.bot)}`;
        strB = `${vB.top}억 ${vB.mid}만`;
        strC = `${read4(vC.top)}억 ${read4(vC.mid)}만`;
      } else {
        strA = `${vA.top}${pad4(vA.mid)}${pad4(vA.bot)}0000`;
        strB = `${vB.top}조 ${vB.mid}억`;
        strC = `${read4(vC.top)}조 ${read4(vC.mid)}억`;
      }

      const items = [
        { sym: '㉠', score: vA.top * 100000000 + vA.mid * 10000 + (useJo ? 0 : vA.bot) },
        { sym: '㉡', score: vB.top * 100000000 + vB.mid * 10000 },
        { sym: '㉢', score: vC.top * 100000000 + vC.mid * 10000 }
      ];
      items.sort((a, b) => b.score - a.score);

      const correct = `${items[0].sym}, ${items[1].sym}, ${items[2].sym}`;
      const allPerms = [
        '㉠, ㉡, ㉢',
        '㉠, ㉢, ㉡',
        '㉡, ㉠, ㉢',
        '㉡, ㉢, ㉠',
        '㉢, ㉠, ㉡',
        '㉢, ㉡, ㉠'
      ].filter((x) => x !== correct);

      const ch = H.choices(R, correct, allPerms);
      return {
        question: '수의 크기를 비교하여 큰 수부터 차례로 나열한 것을 고르세요.',
        figure: {
          tool: 'drawTextBoxE112H',
          input: {
            mode: 'labeled',
            items: [
              { label: '㉠', text: strA },
              { label: '㉡', text: strB },
              { label: '㉢', text: strC }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `세 수의 크기를 비교하면 ${items[0].sym} $>$ ${items[1].sym} $>$ ${items[2].sym}이므로 큰 수부터 차례로 쓰면 ${correct}이다.`
      };
    }
  });

    H.compare(T, ['e401a14'], (r) => r.figure.input.expr.split(' (㉠) '));
  // 로컬 보정: 아르곤 수리 도구(Fix2)로 바꿔 씀
  T.forEach(t => { if (!['e401a11', 'e401a12'].includes(t.id)) return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && ['drawAngleBasicE114HFix2', 'drawBigNumFlowE110HFix2', 'drawChuteDecE405DFix2', 'drawDecVertE143HFix2', 'drawDivBoxE160HFix2', 'drawDivMachineE120HFix2', 'drawFracBoxE134HFix2', 'drawFunnelMachinee202dFix2', 'drawGridAdd10e405aFix2', 'drawLadderE160HFix2', 'drawLongDivE94HFix2', 'drawPairPillE401AFix2', 'drawPlaceBlanksE505aFix2', 'drawStepEqe404aFix2', 'drawVertCalcE117HFix2'].includes(f.tool + 'Fix2')) f.tool += 'Fix2'; return r; }; });
  return {
    unit: 'e401a',
    types: T,
    make(typeId, seed) {
      const t = T.find((x) => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e401a',e)}}
