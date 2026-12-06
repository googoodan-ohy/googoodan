// ---- w201
if(!CALLS['w201']){CALLS['w201']=1;try{
function escXmlw201(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function blankBoxw201(x, y, w, h, val) {
  const txt = val === '□' || val === '' ? '' : escXmlw201(val);
  let out = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>';
  if (txt) {
    out += '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 5.5) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + txt + '</text>';
  }
  return out;
}

function hundredFlatw201(x, y, size) {
  const step = size / 10;
  let out = '<rect x="' + x + '" y="' + y + '" width="' + size + '" height="' + size + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.3"/>';
  for (let i = 1; i < 10; i++) {
    const p = +(x + i * step).toFixed(1);
    const q = +(y + i * step).toFixed(1);
    out += '<line x1="' + p + '" y1="' + y + '" x2="' + p + '" y2="' + (y + size) + '" stroke="#176E5C" stroke-width="0.5"/>';
    out += '<line x1="' + x + '" y1="' + q + '" x2="' + (x + size) + '" y2="' + q + '" stroke="#176E5C" stroke-width="0.5"/>';
  }
  return out;
}

function tenRodw201(x, y, w, h) {
  const step = h / 10;
  let out = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.2"/>';
  for (let i = 1; i < 10; i++) {
    const q = +(y + i * step).toFixed(1);
    out += '<line x1="' + x + '" y1="' + q + '" x2="' + (x + w) + '" y2="' + q + '" stroke="#176E5C" stroke-width="0.6"/>';
  }
  return out;
}

/** drawPlaceSentBlocksw201(input) : 백·십·일 수 모형과 하단 자릿값 빈칸 문장을 그린다. 필드: hundreds(1~9), tens?(0~3), blanks(길이 4 배열, 예: ['㉠','㉡','㉢','㉣']) */
function drawPlaceSentBlocksw201(input) {
  const h = input.hundreds || 1;
  const t = input.tens || 0;
  const b = input.blanks || ['㉠', '㉡', '㉢', '㉣'];
  const W = 336;
  const size = 40;
  const twoRows = h > 6;
  const blockAreaH = twoRows ? 96 : 48;
  const H = blockAreaH + 98;
  let body = '';
  if (!twoRows) {
    const hW = h * size + (h - 1) * 6;
    const tW = t > 0 ? 10 + t * 7 + (t - 1) * 5 : 0;
    let sx = Math.round((W - (hW + tW)) / 2);
    for (let i = 0; i < h; i++) {
      body += hundredFlatw201(sx + i * (size + 6), 12, size);
    }
    sx += hW + 10;
    for (let j = 0; j < t; j++) {
      body += tenRodw201(sx + j * 12, 12, 7, size);
    }
  } else {
    const r1 = 5, r2 = h - 5;
    const w1 = r1 * size + (r1 - 1) * 8;
    const w2 = r2 * size + (r2 - 1) * 8;
    const x1 = Math.round((W - w1) / 2);
    const x2 = Math.round((W - w2) / 2);
    for (let i = 0; i < r1; i++) body += hundredFlatw201(x1 + i * (size + 8), 12, size);
    for (let i = 0; i < r2; i++) body += hundredFlatw201(x2 + i * (size + 8), 60, size);
  }
  const y1 = blockAreaH + 22;
  const y2 = y1 + 38;
  body += '<text x="20" y="' + (y1 + 19) + '" font-size="15" fill="#1B3A5B">백 모형이</text>';
  body += blankBoxw201(90, y1, 38, 26, b[0]);
  body += '<text x="134" y="' + (y1 + 19) + '" font-size="15" fill="#1B3A5B">개, 십 모형이</text>';
  body += blankBoxw201(228, y1, 38, 26, b[1]);
  body += '<text x="272" y="' + (y1 + 19) + '" font-size="15" fill="#1B3A5B">개,</text>';
  body += '<text x="34" y="' + (y2 + 19) + '" font-size="15" fill="#1B3A5B">일 모형이</text>';
  body += blankBoxw201(104, y2, 38, 26, b[2]);
  body += '<text x="148" y="' + (y2 + 19) + '" font-size="15" fill="#1B3A5B">개이면</text>';
  body += blankBoxw201(198, y2, 54, 26, b[3]);
  body += '<text x="258" y="' + (y2 + 19) + '" font-size="15" fill="#1B3A5B">입니다.</text>';
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
}

/** drawDialogBoxw201(input) : 어린이들의 대화·설명 상자를 줄바꿈하여 그린다. 필드: items([{name:'윤서', text:'100이 5개인 수는 500이고 오백이라고 읽어요.'}]) */
function drawDialogBoxw201(input) {
  const items = input.items || [];
  const W = 336;
  function charW(ch) {
    const c = ch.charCodeAt(0);
    if (c === 32) return 5;
    return c > 127 ? 15.2 : 8.8;
  }
  function wrapLine(prefix, text) {
    const words = text.split(' ');
    const lines = [];
    let cur = prefix;
    let curW = 0;
    for (let i = 0; i < cur.length; i++) curW += charW(cur[i]);
    for (let w = 0; w < words.length; w++) {
      const wd = words[w];
      let ww = 0;
      for (let i = 0; i < wd.length; i++) ww += charW(wd[i]);
      const addW = (cur === prefix ? 0 : 5) + ww;
      const limit = lines.length === 0 ? 286 : 268;
      if (curW + addW > limit && cur !== prefix) {
        lines.push({ txt: cur, indent: lines.length > 0 });
        cur = wd;
        curW = ww;
      } else {
        cur += (cur === prefix ? '' : ' ') + wd;
        curW += addW;
      }
    }
    if (cur) lines.push({ txt: cur, indent: lines.length > 0 });
    return lines;
  }
  const blocks = items.map(it => wrapLine(it.name + ': ', it.text));
  let innerH = 16;
  for (let i = 0; i < blocks.length; i++) {
    innerH += blocks[i].length * 22 + (i < blocks.length - 1 ? 7 : 0);
  }
  const H = innerH + 20;
  let body = '<rect x="10" y="10" width="316" height="' + innerH + '" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>';
  let cy = 33;
  for (let i = 0; i < blocks.length; i++) {
    for (let j = 0; j < blocks[i].length; j++) {
      const x = blocks[i][j].indent ? 42 : 24;
      body += '<text x="' + x + '" y="' + cy + '" font-size="15" fill="#1B3A5B">' + escXmlw201(blocks[i][j].txt) + '</text>';
      cy += 22;
    }
    cy += 7;
  }
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
}

/** drawWriteReadBoxw201(input) : 세 자리 수 설명 상자와 하단 쓰기·읽기 빈칸을 그린다. 필드: prompt('100이 6개, 10이 2개, 1이 5개인 수'), writeLabel('㉠'), readLabel('㉡') */
function drawWriteReadBoxw201(input) {
  const W = 324, H = 136;
  let body = '<rect x="12" y="10" width="300" height="42" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>';
  body += '<text x="162" y="37" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + escXmlw201(input.prompt || '') + '</text>';
  body += '<text x="76" y="79" font-size="16" fill="#1B3A5B">쓰기 (</text>';
  body += blankBoxw201(124, 59, 104, 28, input.writeLabel || '㉠');
  body += '<text x="236" y="79" font-size="16" fill="#1B3A5B">)</text>';
  body += '<text x="76" y="115" font-size="16" fill="#1B3A5B">읽기 (</text>';
  body += blankBoxw201(124, 95, 104, 28, input.readLabel || '㉡');
  body += '<text x="236" y="115" font-size="16" fill="#1B3A5B">)</text>';
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
}

/** drawRegroupBlocksw201(input) : 10개 이상인 십·일 모형이 포함된 수 모형 상자를 그린다. 필드: hundreds(1~5), tens(10~15), ones(11~18) */
function drawRegroupBlocksw201(input) {
  const h = input.hundreds || 1;
  const t = input.tens || 11;
  const o = input.ones || 15;
  const W = 336;
  const hRows = Math.ceil(h / 2);
  const tRows = Math.ceil(t / 8);
  const oRows = Math.ceil(o / 5);
  const contentH = Math.max(hRows * 50 - 6, tRows * 56 - 8, oRows * 15 - 5);
  const boxH = contentH + 28;
  const H = boxH + 20;
  let body = '<rect x="10" y="10" width="316" height="' + boxH + '" rx="8" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
  for (let i = 0; i < h; i++) {
    const col = i % 2, row = Math.floor(i / 2);
    body += hundredFlatw201(22 + col * 48, 24 + row * 50, 42);
  }
  for (let j = 0; j < t; j++) {
    const col = j % 8, row = Math.floor(j / 8);
    body += tenRodw201(126 + col * 13, 24 + row * 56, 8, 48);
  }
  for (let k = 0; k < o; k++) {
    const col = k % 5, row = Math.floor(k / 5);
    body += '<rect x="' + (242 + col * 14) + '" y="' + (24 + row * 15) + '" width="9" height="9" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.1"/>';
  }
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
}

/** drawExpandTablew201(input) : 세 자리 수의 자릿값 표와 덧셈식 분해를 그린다. 필드: num(896), showArrow(boolean), headers(길이 3), cells(길이 3), eqBlanks(길이 3) */
function drawExpandTablew201(input) {
  const num = input.num || 896;
  const arrow = !!input.showArrow;
  const headers = input.headers || ['100이 8개', '10이 9개', '1이 6개'];
  const cells = input.cells || ['800', '㉠', '㉡'];
  const eq = input.eqBlanks || ['㉢', '㉣', '㉤'];
  const W = 328;
  const tblY = arrow ? 72 : 56;
  const eqY = tblY + 94;
  const H = eqY + 42;
  let body = '<rect x="114" y="10" width="100" height="36" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>';
  body += '<text x="164" y="34" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">' + escXmlw201(num) + '</text>';
  if (arrow) {
    body += '<line x1="164" y1="50" x2="164" y2="63" stroke="#ED764B" stroke-width="2.2"/>';
    body += '<polygon points="158,61 170,61 164,68" fill="#ED764B"/>';
  }
  body += '<rect x="14" y="' + tblY + '" width="300" height="80" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
  body += '<path d="M14,' + (tblY + 36) + ' H314 V' + (tblY + 6) + ' Q314,' + tblY + ' 308,' + tblY + ' H20 Q14,' + tblY + ' 14,' + (tblY + 6) + ' Z" fill="#AEDDCF"/>';
  body += '<line x1="14" y1="' + (tblY + 36) + '" x2="314" y2="' + (tblY + 36) + '" stroke="#176E5C" stroke-width="1.5"/>';
  body += '<line x1="114" y1="' + tblY + '" x2="114" y2="' + (tblY + 80) + '" stroke="#176E5C" stroke-width="1.5"/>';
  body += '<line x1="214" y1="' + tblY + '" x2="214" y2="' + (tblY + 80) + '" stroke="#176E5C" stroke-width="1.5"/>';
  for (let i = 0; i < 3; i++) {
    const cx = 64 + i * 100;
    body += '<text x="' + cx + '" y="' + (tblY + 24) + '" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">' + escXmlw201(headers[i]) + '</text>';
    const v = String(cells[i]);
    if (/^[□㉠㉡㉢㉣㉤]$/.test(v)) {
      body += blankBoxw201(cx - 32, tblY + 44, 64, 28, v);
    } else {
      body += '<text x="' + cx + '" y="' + (tblY + 64) + '" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + escXmlw201(v) + '</text>';
    }
  }
  body += '<text x="48" y="' + (eqY + 21) + '" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">' + escXmlw201(num) + ' =</text>';
  body += blankBoxw201(84, eqY, 58, 30, eq[0]);
  body += '<text x="153" y="' + (eqY + 21) + '" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">+</text>';
  body += blankBoxw201(164, eqY, 58, 30, eq[1]);
  body += '<text x="233" y="' + (eqY + 21) + '" text-anchor="middle" font-size="17" font-weight="bold" fill="#1B3A5B">+</text>';
  body += blankBoxw201(244, eqY, 58, 30, eq[2]);
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
}

/** drawDigitExplainw201(input) : 세 자리 수의 각 자리 숫자가 나타내는 값 표를 그린다. 필드: num(304), rows([{digit:3, josa:'은', blank:'㉠'}, ...]) */
function drawDigitExplainw201(input) {
  const num = input.num || 304;
  const rows = input.rows || [];
  const W = 324;
  const tblH = 38 + rows.length * 44;
  const H = tblH + 20;
  let body = '<rect x="12" y="10" width="300" height="' + tblH + '" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>';
  body += '<path d="M12,48 H312 V16 Q312,10 306,10 H18 Q12,10 12,16 Z" fill="#AEDDCF"/>';
  body += '<line x1="12" y1="48" x2="312" y2="48" stroke="#176E5C" stroke-width="1.5"/>';
  body += '<text x="162" y="35" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">' + escXmlw201(num) + '</text>';
  for (let i = 0; i < rows.length; i++) {
    const ry = 48 + i * 44;
    if (i > 0) body += '<line x1="12" y1="' + ry + '" x2="312" y2="' + ry + '" stroke="#176E5C" stroke-width="1.2"/>';
    body += '<text x="72" y="' + (ry + 28) + '" text-anchor="end" font-size="16" fill="#1B3A5B">' + escXmlw201(rows[i].digit + rows[i].josa) + '</text>';
    body += blankBoxw201(82, ry + 8, 66, 28, rows[i].blank);
    body += '<text x="156" y="' + (ry + 28) + '" font-size="16" fill="#1B3A5B">을/를 나타냅니다.</text>';
  }
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
}

const NEW_TOOLS = {
  drawPlaceSentBlocksw201: drawPlaceSentBlocksw201,
  drawDialogBoxw201: drawDialogBoxw201,
  drawWriteReadBoxw201: drawWriteReadBoxw201,
  drawRegroupBlocksw201: drawRegroupBlocksw201,
  drawExpandTablew201: drawExpandTablew201,
  drawDigitExplainw201: drawDigitExplainw201
};

REGISTER((function (H) {
  const T = [];
  const DIG_KOR = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  const COLORS = ['초록', '분홍'];
  const NAMES = ['지희', '윤서', '영주', '혜미', '민준', '서연', '하준', '수아', '도윤', '하은'];

  function readKor(n) {
    const h = Math.floor(n / 100);
    const t = Math.floor((n % 100) / 10);
    const o = n % 10;
    let s = '';
    if (h === 1) s += '백';
    else if (h >= 2) s += DIG_KOR[h] + '백';
    if (t === 1) s += '십';
    else if (t >= 2) s += DIG_KOR[t] + '십';
    if (o >= 1) s += DIG_KOR[o];
    return s;
  }

  function hasBatchim(w) {
    const c = w.charCodeAt(w.length - 1);
    return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 !== 0;
  }

  function rago(w) {
    return w + (hasBatchim(w) ? '이라고' : '라고');
  }

  // 묶음 1 (문항 1) - 3단계
  T.push({
    id: 'w20101',
    name: '십 모형으로 백과 몇십 알아보기',
    pages: [1],
    level: 3,
    gen(R) {
      const t = R.int(6, 10);
      const bot = t * 10;
      const color = R.pick(COLORS);
      const mode = R.int(0, 2);
      let leftVal = String(t), rightVal = '0', bottomVal = String(bot);
      let correct, wrongs, sol;
      if (mode === 0) {
        leftVal = '㉠';
        rightVal = '㉡';
        correct = '$' + t + '$, $0$';
        wrongs = [
          '$' + (t - 1) + '$, $10$',
          '$' + t + '$, $1$',
          '$1$, $0$',
          '$' + t + '$, $10$',
          '$' + (t - 1) + '$, $0$',
          '$' + (t === 10 ? 8 : t + 1) + '$, $0$'
        ];
        sol = '십 모형이 ' + H.m(t) + '개이고 일 모형은 없으므로 ㉠은 ' + H.m(t) + ', ㉡은 ' + H.m(0, '이다') + '.';
      } else if (mode === 1) {
        leftVal = '㉠';
        bottomVal = '㉡';
        correct = '$' + t + '$, $' + bot + '$';
        wrongs = [
          '$' + (t - 1) + '$, $' + bot + '$',
          '$' + t + '$, $' + (bot - 10) + '$',
          '$' + (t === 10 ? 8 : t + 1) + '$, $' + bot + '$',
          '$1$, $' + bot + '$',
          '$' + bot + '$, $' + t + '$',
          '$' + (t - 1) + '$, $' + (bot - 10) + '$'
        ];
        sol = '십 모형이 ' + H.m(t) + '개이면 ' + H.m(bot, '이다') + '. 따라서 ㉠은 ' + H.m(t) + ', ㉡은 ' + H.m(bot, '이다') + '.';
      } else {
        rightVal = '㉠';
        bottomVal = '㉡';
        correct = '$0$, $' + bot + '$';
        wrongs = [
          '$10$, $' + bot + '$',
          '$1$, $' + bot + '$',
          '$0$, $' + (bot - 10) + '$',
          '$2$, $' + bot + '$',
          '$0$, $' + t + '$',
          '$10$, $' + (bot - 10) + '$'
        ];
        sol = '일 모형은 ' + H.m(0) + '개이고 십 모형 ' + H.m(t) + '개는 ' + H.m(bot) + '이므로 ㉠은 ' + H.m(0) + ', ㉡은 ' + H.m(bot, '이다') + '.';
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수 모형을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawBlocksCountE31H',
          input: { mode: 'tensToHundred', tens: t, color: color, leftVal: leftVal, rightVal: rightVal, bottomVal: bottomVal }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 1 (문항 2) - 3단계
  T.push({
    id: 'w20102',
    name: '수 모형을 보고 백·십·일 모형 개수와 수 알아보기',
    pages: [2],
    level: 3,
    gen(R) {
      let h, t;
      if (R.int(0, 1) === 0) {
        h = R.int(1, 9);
        t = 0;
      } else {
        h = R.int(1, 5);
        t = R.int(1, 3);
      }
      const total = h * 100 + t * 10;
      const correct = '$' + h + '$, $' + t + '$, $0$, $' + total + '$';
      const wrongs = [
        '$' + h + '$, $' + t + '$, $1$, $' + total + '$',
        '$' + h + '$, $' + (t + 1) + '$, $0$, $' + total + '$',
        '$' + h + '$, $' + t + '$, $0$, $' + (h * 10 + t) + '$',
        '$' + (h * 100) + '$, $' + (t * 10) + '$, $0$, $' + total + '$',
        '$' + (h === 9 ? 8 : h + 1) + '$, $' + t + '$, $0$, $' + ((h === 9 ? 8 : h + 1) * 100 + t * 10) + '$',
        '$' + h + '$, $10$, $0$, $' + total + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수 모형을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPlaceSentBlocksw201',
          input: { hundreds: h, tens: t, blanks: ['㉠', '㉡', '㉢', '㉣'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '백 모형이 ' + H.m(h) + '개, 십 모형이 ' + H.m(t) + '개, 일 모형이 ' + H.m(0) + '개이면 ' + H.m(total, '이다') + '.'
      };
    }
  });

  // 묶음 2 (문항 3) - 2단계
  T.push({
    id: 'w20103',
    name: '수직선에서 몇만큼 더 큰 수 알아보기 (2칸)',
    pages: [3],
    level: 2,
    gen(R) {
      const start = R.int(93, 94);
      const end = 100;
      const target = R.int(96, 100);
      const k = R.int(1, 2 + target - 96 > 3 ? 3 : 2 + target - 96);
      const base = target - k;
      const labels = [];
      for (let v = start; v <= end; v++) {
        labels.push({ value: v, text: v === target ? '㉠' : String(v) });
      }
      const correct = '$' + target + '$, $' + target + '$';
      const wrongs = [
        '$' + (target - 1) + '$, $' + (target - 1) + '$',
        '$' + target + '$, $' + (target - 1) + '$',
        '$' + (target - 1) + '$, $' + target + '$',
        '$' + (k === 1 ? target - 2 : base) + '$, $' + target + '$',
        '$' + (target + 1) + '$, $' + (target + 1) + '$',
        '$' + (target - 2) + '$, $' + (target - 2) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수직선을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawNumberLineE31H',
          input: {
            start: start,
            end: end,
            step: 1,
            majorStep: 1,
            labels: labels,
            sentence: base + '보다 ' + k + '만큼 더 큰 수는 ㉡입니다.'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: H.m(base) + '보다 ' + H.m(k) + '만큼 더 큰 수는 ' + H.m(target) + '이므로 ㉠, ㉡은 모두 ' + H.m(target, '이다') + '.'
      };
    }
  });

  // 묶음 3 (문항 4) - 1단계
  T.push({
    id: 'w20104',
    name: '수직선을 보고 몇만큼 더 큰 수 구하기',
    pages: [4],
    level: 1,
    gen(R) {
      const start = R.int(92, 95);
      const end = 100;
      const target = R.int(97, 100);
      const k = R.int(1, Math.min(3, target - start));
      const base = target - k;
      const labels = [];
      for (let v = start; v <= end; v++) {
        labels.push({ value: v, text: String(v) });
      }
      return {
        question: '수직선을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawNumberLineE31H',
          input: {
            start: start,
            end: end,
            step: 1,
            majorStep: 1,
            labels: labels,
            sentence: base + '보다 ' + k + '만큼 더 큰 수는 □입니다.'
          }
        },
        answer: target,
        solution: '수직선에서 ' + H.m(base) + '에서 오른쪽으로 ' + H.m(k) + '칸 가면 ' + H.m(target, '이다') + '.'
      };
    }
  });

  // 묶음 4 (문항 5) - 2단계
  T.push({
    id: 'w20105',
    name: '10 또는 100이 몇 개인 수 알아보기',
    pages: [5],
    level: 2,
    gen(R) {
      const pairs = [
        [60, 10, 6], [70, 10, 7], [80, 10, 8], [90, 10, 9], [100, 10, 10],
        [100, 100, 1], [200, 100, 2], [300, 100, 3], [400, 100, 4],
        [500, 100, 5], [600, 100, 6], [700, 100, 7], [800, 100, 8], [900, 100, 9]
      ];
      const [N, u, k] = R.pick(pairs);
      const askCount = R.int(0, 1) === 0;
      const line = askCount
        ? N + H.josa(N, '은는') + ' ' + u + '이 □개인 수입니다.'
        : u + '이 ' + k + '개인 수는 □입니다.';
      const ans = askCount ? k : N;
      return {
        question: '상자를 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawInfoBoxE34H',
          input: { lines: [line] }
        },
        answer: ans,
        solution: H.m(N, '은는') + ' ' + H.m(u, '이가') + ' ' + H.m(k) + '개인 수이므로 알맞은 수는 ' + H.m(ans, '이다') + '.'
      };
    }
  });

  // 묶음 4 (문항 6) - 2단계
  T.push({
    id: 'w20106',
    name: '100과 몇백이 얼마만큼 더 큰 수인지 알아보기',
    pages: [6],
    level: 2,
    gen(R) {
      const kind = R.int(0, 2);
      let b, a, d, line, ans;
      if (kind === 0) {
        b = 100;
        a = R.pick([50, 60, 70, 80, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99]);
        d = b - a;
        line = b + '은 ' + a + '보다 □만큼 더 큰 수입니다.';
        ans = d;
      } else if (kind === 1) {
        b = 100;
        a = R.pick([50, 60, 70, 80, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99]);
        d = b - a;
        line = a + '보다 ' + d + '만큼 더 큰 수는 □입니다.';
        ans = b;
      } else {
        const h = R.int(2, 9);
        b = h * 100;
        d = R.pick(h >= 3 ? [100, 200] : [100]);
        a = b - d;
        line = b + '은 ' + a + '보다 □만큼 더 큰 수입니다.';
        ans = d;
      }
      return {
        question: '상자를 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawInfoBoxE34H',
          input: { lines: [line] }
        },
        answer: ans,
        solution: H.m(a) + '보다 ' + H.m(d) + '만큼 더 큰 수가 ' + H.m(b) + '이므로 알맞은 수는 ' + H.m(ans, '이다') + '.'
      };
    }
  });

  // 묶음 5 (문항 7, 8) - 2단계
  T.push({
    id: 'w20107',
    name: '백 모형으로 몇백 알아보기',
    pages: [7, 8],
    level: 2,
    gen(R) {
      const h = R.int(2, 9);
      const n = h * 100;
      const color = R.pick(COLORS);
      const boxed = R.int(0, 1) === 1;
      const correct = '$' + h + '$, $' + n + '$';
      const wrongs = [
        '$' + h + '$, $' + (h * 10) + '$',
        '$' + n + '$, $' + h + '$',
        '$' + (h - 1) + '$, $' + ((h - 1) * 100) + '$',
        '$' + (h === 9 ? 7 : h + 1) + '$, $' + ((h === 9 ? 7 : h + 1) * 100) + '$',
        '$' + h + '$, $' + ((h - 1) * 100) + '$',
        '$' + (h * 10) + '$, $' + n + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수 모형을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawBlocksCountE31H',
          input: {
            mode: 'hundredsRow',
            hundreds: h,
            color: color,
            boxed: boxed,
            bottomText: '백 모형이 ㉠개이면 ㉡입니다.'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '백 모형이 ' + H.m(h) + '개이면 ' + H.m(n) + '이므로 ㉠은 ' + H.m(h) + ', ㉡은 ' + H.m(n, '이다') + '.'
      };
    }
  });

  // 묶음 6 (문항 9) - 2단계
  T.push({
    id: 'w20108',
    name: '몇백을 쓰고 읽기 (수 설명과 짝 짓기)',
    pages: [9],
    level: 2,
    gen(R) {
      const k = R.int(1, 9);
      const n = k * 100;
      const kor = readKor(n);
      const phrase = R.pick([
        '100이 ' + k + '개인 수',
        '백 모형이 ' + k + '개인 수',
        '100씩 ' + k + '묶음인 수'
      ]);
      const alt1 = k < 9 ? (k + 1) * 100 : 800;
      const alt2 = k > 1 ? (k - 1) * 100 : 200;
      const correct = '$' + n + '$, ' + kor;
      const wrongs = [
        '$' + (k * 10) + '$, ' + (k === 1 ? '십' : DIG_KOR[k] + '십'),
        '$' + n + '$, ' + DIG_KOR[k] + '공공',
        '$' + n + '$, ' + (k === 1 ? '일백' : DIG_KOR[k] + '영영'),
        '$' + alt1 + '$, ' + readKor(alt1),
        '$' + alt2 + '$, ' + readKor(alt2),
        '$' + k + '$, ' + kor
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '상자 안의 설명이 나타내는 수와 읽기를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawInfoBoxE34H',
          input: { lines: [phrase] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: H.m(100, '이가') + ' ' + H.m(k) + '개인 수는 ' + H.m(n, '이고') + ' ' + rago(kor) + ' 읽는다.'
      };
    }
  });

  // 묶음 7 (문항 10) - 3단계
  T.push({
    id: 'w20109',
    name: '보기에서 몇백의 쓰기와 읽기 기호 찾기',
    pages: [10],
    level: 3,
    gen(R) {
      const ks = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
      const targetK = R.pick(ks);
      const targetN = targetK * 100;
      const targetKor = readKor(targetN);
      const midNums = R.shuffle(ks.map(x => x * 100));
      const rightKors = R.shuffle(ks.map(x => readKor(x * 100)));
      const midLabels = ['가', '나', '다'];
      const rightLabels = ['ㄱ', 'ㄴ', 'ㄷ'];
      const mIdx = midNums.indexOf(targetN);
      const rIdx = rightKors.indexOf(targetKor);
      const correct = midLabels[mIdx] + ', ' + rightLabels[rIdx];
      const wrongs = [];
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          if (i !== mIdx || j !== rIdx) wrongs.push(midLabels[i] + ', ' + rightLabels[j]);
        }
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '상자의 기호 중에서 ' + H.m(100, '이가') + ' ' + H.m(targetK) + '개인 수를 바르게 쓰고 읽은 것을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawInfoBoxE34H',
          input: {
            lines: [
              '가. ' + midNums[0] + '  나. ' + midNums[1] + '  다. ' + midNums[2],
              'ㄱ. ' + rightKors[0] + '    ㄴ. ' + rightKors[1] + '    ㄷ. ' + rightKors[2]
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: H.m(100, '이가') + ' ' + H.m(targetK) + '개인 수는 ' + H.m(targetN) + '(' + midLabels[mIdx] + ')이고 ' + targetKor + '(' + rightLabels[rIdx] + ')' + (hasBatchim(targetKor) ? '이라고' : '라고') + ' 읽는다.'
      };
    }
  });

  // 묶음 8 (문항 11, 12) - 4단계
  T.push({
    id: 'w20110',
    name: '수직선이 가리키는 몇백을 동전·수 모형으로 나타내기',
    pages: [11, 12],
    level: 4,
    gen(R) {
      const startH = R.int(1, 6);
      const start = startH * 100;
      const end = start + 300;
      const targetH = startH + R.int(1, 2);
      const target = targetH * 100;
      const ctx = R.int(0, 2);
      let qText, unitSol;
      if (ctx === 0) {
        qText = '㉠이 가리키는 수를 동전으로 나타내려면 ' + H.m(100) + '원짜리 동전은 몇 개 필요한지 쓰세요.';
        unitSol = H.m(100) + '원짜리 동전은 ' + H.m(targetH) + '개 필요하다.';
      } else if (ctx === 1) {
        qText = '㉠이 가리키는 수를 수막대로 나타내려면 ' + H.m(100, '을를') + ' 나타내는 수막대는 몇 개 필요한지 쓰세요.';
        unitSol = H.m(100, '을를') + ' 나타내는 수막대는 ' + H.m(targetH) + '개 필요하다.';
      } else {
        qText = '㉠이 가리키는 수를 수 모형으로 나타내려면 백 모형은 몇 개 필요한지 쓰세요.';
        unitSol = '백 모형은 ' + H.m(targetH) + '개 필요하다.';
      }
      return {
        question: qText,
        figure: {
          tool: 'drawNumberLineE31H',
          input: {
            start: start,
            end: end,
            step: 10,
            majorStep: 100,
            arrows: [{ value: target, label: '㉠' }]
          }
        },
        answer: targetH,
        solution: '수직선에서 ㉠이 가리키는 수는 ' + H.m(target) + '이므로 ' + unitSol
      };
    }
  });

  // 묶음 9 (문항 13) - 3단계
  T.push({
    id: 'w20111',
    name: '두 수 중에서 주어진 몇백에 더 가까운 수 찾기',
    pages: [13],
    level: 3,
    gen(R) {
      const th = R.int(2, 8);
      const dNear = R.int(1, 2);
      const nearOpts = [];
      if (th - dNear >= 1) nearOpts.push(th - dNear);
      if (th + dNear <= 9) nearOpts.push(th + dNear);
      const nh = R.pick(nearOpts);
      const farOpts = [];
      for (let x = 1; x <= 9; x++) {
        if (x !== th && Math.abs(x - th) > dNear + 1) farOpts.push(x);
      }
      const fh = R.pick(farOpts);
      const pair = R.shuffle([nh * 100, fh * 100]);
      const target = th * 100;
      const ans = nh * 100;
      return {
        question: H.m(target, '은는') + ' ' + H.m(pair[0], '과와') + ' ' + H.m(pair[1]) + ' 중에서 어떤 수에 더 가까운지 쓰세요.',
        figure: {
          tool: 'drawCompareMathE32H',
          input: { mode: 'cards', cards: pair }
        },
        answer: ans,
        solution: H.m(target, '은는') + ' ' + H.m(fh * 100) + '보다 ' + H.m(ans) + '에 더 가깝다.'
      };
    }
  });

  // 묶음 9 (문항 14) - 3단계
  T.push({
    id: 'w20112',
    name: '세 수 중에서 주어진 몇백에 가장 가까운 수 찾기',
    pages: [14],
    level: 3,
    gen(R) {
      const th = R.int(3, 7);
      const nh = th + R.pick([-1, 1]);
      const others = [];
      for (let x = 1; x <= 9; x++) {
        if (x !== th && Math.abs(x - th) >= 3) others.push(x);
      }
      const picked = R.sample(others, 2);
      const nums = [nh * 100, picked[0] * 100, picked[1] * 100].sort((a, b) => a - b);
      const target = th * 100;
      const ans = nh * 100;
      return {
        question: H.m(target, '은는') + ' 상자 안의 수 중에서 어떤 수에 가장 가까운지 쓰세요.',
        figure: {
          tool: 'drawInfoBoxE34H',
          input: { lines: [nums[0] + '      ' + nums[1] + '      ' + nums[2]] }
        },
        answer: ans,
        solution: H.m(target, '과와') + ' 차가 ' + H.m(100) + '으로 가장 작은 수는 ' + H.m(ans, '이다') + '.'
      };
    }
  });

  // 묶음 10 (문항 15, 16) - 3단계
  T.push({
    id: 'w20113',
    name: '몇백을 바르게 설명한 어린이 찾기',
    pages: [15, 16],
    level: 3,
    gen(R) {
      const kids = R.sample(NAMES, 5);
      const ks = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 5);
      const ck = ks[0];
      const cn = ck * 100;
      const ckor = readKor(cn);
      const correctStmt = R.int(0, 1) === 0
        ? '100이 ' + ck + '개인 수는 ' + cn + '이고 ' + rago(ckor) + ' 읽어.'
        : cn + '은 100이 ' + ck + '개인 수이고 ' + rago(ckor) + ' 읽어.';
      const w1k = ks[1], w1n = w1k * 100;
      const wrong1 = w1n + '은 100이 ' + w1k + '개인 수이고 ' + DIG_KOR[w1k] + '공공이라고 읽어.';
      const w2k = ks[2];
      const wrong2 = w2k === 1
        ? '100이 1개인 수는 100이고 일백이라고 읽어.'
        : (w2k * 100) + '은 100이 ' + w2k + '개인 수이고 ' + rago(DIG_KOR[w2k] + '십') + ' 읽어.';
      const w3k = ks[3], w3alt = w3k === 9 ? 8 : w3k + 1;
      const wrong3 = (w3k * 100) + '은 100이 ' + w3alt + '개인 수이고 ' + rago(readKor(w3k * 100)) + ' 읽어.';
      const w4k = ks[4];
      const wrong4 = '100이 ' + w4k + '개인 수는 ' + (w4k * 10) + '이고 ' + rago(readKor(w4k * 100)) + ' 읽어.';

      const raw = [
        { name: kids[0], text: correctStmt, ok: true },
        { name: kids[1], text: wrong1, ok: false },
        { name: kids[2], text: wrong2, ok: false },
        { name: kids[3], text: wrong3, ok: false },
        { name: kids[4], text: wrong4, ok: false }
      ];
      const ordered = R.shuffle(raw);
      const ch = H.choices(R, kids[0], [kids[1], kids[2], kids[3], kids[4]]);
      return {
        question: '세 자리 수를 바르게 말한 어린이를 고르세요.',
        figure: {
          tool: 'drawDialogBoxw201',
          input: { items: ordered.map(x => ({ name: x.name, text: x.text })) }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: H.m(100, '이가') + ' ' + H.m(ck) + '개인 수는 ' + H.m(cn, '이고') + ' ' + rago(ckor) + ' 읽으므로 바르게 말한 어린이는 ' + kids[0] + H.josa(kids[0], '이다') + '.'
      };
    }
  });

  // 묶음 11 (문항 17, 18) - 3단계
  T.push({
    id: 'w20114',
    name: '세 자리 수를 쓰고 읽기',
    pages: [17, 18],
    level: 3,
    gen(R) {
      const h = R.int(1, 9);
      const t = R.int(1, 9);
      const o = R.int(1, 9);
      const n = h * 100 + t * 10 + o;
      const kor = readKor(n);
      const correct = '$' + n + '$, ' + kor;
      const swapNO = t !== o ? h * 100 + o * 10 + t : h * 100 + t * 10 + (o < 9 ? o + 1 : 8);
      const swapHT = h !== t ? t * 100 + h * 10 + o : (h < 9 ? h + 1 : 8) * 100 + t * 10 + o;
      const nearN = n + (o < 9 ? 1 : -1);
      const wrongs = [];
      if (h === 1 || t === 1) {
        wrongs.push('$' + n + '$, ' + (h === 1 ? '일백' : DIG_KOR[h] + '백') + (t === 1 ? '일십' : DIG_KOR[t] + '십') + DIG_KOR[o]);
      }
      wrongs.push('$' + n + '$, ' + DIG_KOR[h] + DIG_KOR[t] + DIG_KOR[o]);
      wrongs.push('$' + n + '$, ' + (h === 1 ? '백' : DIG_KOR[h] + '백') + DIG_KOR[t] + DIG_KOR[o]);
      wrongs.push('$' + swapNO + '$, ' + kor);
      wrongs.push('$' + swapHT + '$, ' + readKor(swapHT));
      wrongs.push('$' + nearN + '$, ' + readKor(nearN));
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수와 읽기를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawWriteReadBoxw201',
          input: {
            prompt: '100이 ' + h + '개, 10이 ' + t + '개, 1이 ' + o + '개인 수',
            writeLabel: '㉠',
            readLabel: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: H.m(100, '이가') + ' ' + H.m(h) + '개, ' + H.m(10, '이가') + ' ' + H.m(t) + '개, ' + H.m(1, '이가') + ' ' + H.m(o) + '개인 수는 ' + H.m(n) + '이라 쓰고 ' + rago(kor) + ' 읽는다.'
      };
    }
  });

  // 묶음 12 (문항 19, 20) - 3단계
  T.push({
    id: 'w20115',
    name: '세 자리 수를 잘못 읽은 것 찾기',
    pages: [19, 20],
    level: 3,
    gen(R) {
      const used = new Set();
      function pickNum(fn) {
        for (let k = 0; k < 50; k++) {
          const v = fn();
          if (!used.has(v)) { used.add(v); return v; }
        }
        return 234;
      }
      const errType = R.int(0, 2);
      let badN, badRead;
      if (errType <= 1) {
        const bh = R.int(2, 9), bo = R.int(2, 9);
        badN = pickNum(() => bh * 100 + bo);
        badRead = DIG_KOR[bh] + '백' + (errType === 0 ? '영' : '영십') + DIG_KOR[bo];
      } else {
        const bh = R.int(2, 9), bt = R.int(2, 9);
        badN = pickNum(() => bh * 100 + bt * 10);
        badRead = DIG_KOR[bh] + '백' + DIG_KOR[bt] + '십영';
      }
      const g1 = pickNum(() => R.int(2, 9) * 100 + R.int(2, 9) * 10 + R.int(2, 9));
      const g2 = pickNum(() => R.int(2, 9) * 100 + R.int(2, 9));
      const g3 = pickNum(() => R.int(2, 9) * 100 + R.int(2, 9) * 10);
      const g4 = pickNum(() => R.int(1, 9) * 100 + 10 + R.int(2, 9));
      const goods = [g1, g2, g3, g4].map(v => ({ n: v, r: readKor(v) }));
      const wrongIdx = R.int(0, 4);
      const list = goods.slice();
      list.splice(wrongIdx, 0, { n: badN, r: badRead });
      const labels = ['가', '나', '다', '라', '마'];
      const lines = list.map((it, idx) => labels[idx] + '. ' + it.n + ' − ' + it.r);
      const rightKor = readKor(badN);
      return {
        question: '세 자리 수를 읽은 것입니다. 잘못 읽은 것의 기호를 고르세요.',
        figure: {
          tool: 'drawInfoBoxE34H',
          input: { lines: lines }
        },
        choices: labels,
        answer: wrongIdx + 1,
        solution: H.m(badN, '은는') + ' ' + rago(rightKor) + ' 읽어야 하므로 잘못 읽은 것은 ' + labels[wrongIdx] + '이다.'
      };
    }
  });

  // 묶음 13, 14 (문항 21, 22, 23) - 4단계
  T.push({
    id: 'w20116',
    name: '동전이 모두 얼마인지 구하기 (받아올림 있는 묶음)',
    pages: [21, 22, 23],
    level: 4,
    gen(R) {
      const c100 = R.int(2, 5);
      const c10 = R.int(8, 11);
      const c1 = R.int(11, 17);
      const ans = c100 * 100 + c10 * 10 + c1;
      return {
        question: '그림의 동전은 모두 몇 원인지 쓰세요.',
        figure: {
          tool: 'drawBundleItemsE31H',
          input: { mode: 'coins', c100: c100, c10: c10, c1: c1 }
        },
        answer: ans,
        solution: H.m(100) + '원짜리 ' + H.m(c100) + '개는 ' + H.m(c100 * 100) + '원, ' + H.m(10) + '원짜리 ' + H.m(c10) + '개는 ' + H.m(c10 * 10) + '원, ' + H.m(1) + '원짜리 ' + H.m(c1) + '개는 ' + H.m(c1) + '원이므로 모두 ' + H.m(ans) + '원이다.'
      };
    }
  });

  // 묶음 14 (문항 24) - 4단계
  T.push({
    id: 'w20117',
    name: '십·일 모형이 10개 이상인 수 모형이 나타내는 수 구하기',
    pages: [24],
    level: 4,
    gen(R) {
      const h = R.int(1, 5);
      let t = R.int(10, 15);
      const o = R.pick([11, 12, 13, 14, 15, 16, 17, 18]);
      if ((t + Math.floor(o / 10)) % 10 === 0) t += 1;
      const ans = h * 100 + t * 10 + o;
      return {
        question: '수 모형이 나타내는 수를 쓰세요.',
        figure: {
          tool: 'drawRegroupBlocksw201',
          input: { hundreds: h, tens: t, ones: o }
        },
        answer: ans,
        solution: '백 모형 ' + H.m(h) + '개는 ' + H.m(h * 100) + ', 십 모형 ' + H.m(t) + '개는 ' + H.m(t * 10) + ', 일 모형 ' + H.m(o) + '개는 ' + H.m(o) + '이므로 나타내는 수는 ' + H.m(ans, '이다') + '.'
      };
    }
  });

  // 묶음 15 (문항 25, 26) - 2단계
  T.push({
    id: 'w20118',
    name: '세 자리 수의 자릿값과 덧셈식으로 나타내기',
    pages: [25, 26],
    level: 2,
    gen(R) {
      const h = R.int(1, 9);
      const t = R.int(1, 9);
      const o = R.int(1, 9);
      const n = h * 100 + t * 10 + o;
      const hv = h * 100, tv = t * 10;
      const showArrow = R.int(0, 1) === 1;
      const correct = '$' + tv + '$, $' + o + '$, $' + hv + '$, $' + tv + '$, $' + o + '$';
      const wrongs = [
        '$' + t + '$, $' + o + '$, $' + hv + '$, $' + t + '$, $' + o + '$',
        '$' + tv + '$, $' + o + '$, $' + h + '$, $' + t + '$, $' + o + '$',
        '$' + t + '$, $' + o + '$, $' + h + '$, $' + t + '$, $' + o + '$',
        '$' + tv + '$, $' + (o * 10) + '$, $' + hv + '$, $' + tv + '$, $' + (o * 10) + '$',
        '$' + (t * 100) + '$, $' + o + '$, $' + hv + '$, $' + (t * 100) + '$, $' + o + '$',
        '$' + o + '$, $' + tv + '$, $' + hv + '$, $' + o + '$, $' + tv + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawExpandTablew201',
          input: {
            num: n,
            showArrow: showArrow,
            headers: ['100이 ' + h + '개', '10이 ' + t + '개', '1이 ' + o + '개'],
            cells: [String(hv), '㉠', '㉡'],
            eqBlanks: ['㉢', '㉣', '㉤']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: H.m(10, '이가') + ' ' + H.m(t) + '개이면 ' + H.m(tv) + ', ' + H.m(1, '이가') + ' ' + H.m(o) + '개이면 ' + H.m(o, '이고') + ' $' + n + ' = ' + hv + ' + ' + tv + ' + ' + o + '$이다.'
      };
    }
  });

  // 묶음 16 (문항 27) - 3단계
  T.push({
    id: 'w20119',
    name: '세 자리 수의 각 자리 숫자가 나타내는 값 알아보기',
    pages: [27],
    level: 3,
    gen(R) {
      const zeroAtTens = R.int(0, 1) === 0;
      const h = R.int(1, 9);
      let d2, t, o;
      const pool = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== h);
      d2 = R.pick(pool);
      if (zeroAtTens) {
        t = 0;
        o = d2;
      } else {
        t = d2;
        o = 0;
      }
      const n = h * 100 + t * 10 + o;
      const hv = h * 100, tv = t * 10, ov = o;
      const correct = '$' + hv + '$, $' + tv + '$, $' + ov + '$';
      const wrongs = zeroAtTens
        ? [
            '$' + hv + '$, $10$, $' + ov + '$',
            '$' + h + '$, $0$, $' + ov + '$',
            '$' + hv + '$, $0$, $' + (ov * 10) + '$',
            '$' + (h * 10) + '$, $0$, $' + ov + '$',
            '$' + hv + '$, $1$, $' + ov + '$'
          ]
        : [
            '$' + hv + '$, $' + tv + '$, $1$',
            '$' + h + '$, $' + t + '$, $0$',
            '$' + hv + '$, $' + t + '$, $0$',
            '$' + (h * 10) + '$, $' + tv + '$, $0$',
            '$' + hv + '$, $' + tv + '$, $10$'
          ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '표를 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDigitExplainw201',
          input: {
            num: n,
            rows: [
              { digit: h, josa: H.josa(h, '은는'), blank: '㉠' },
              { digit: t, josa: H.josa(t, '은는'), blank: '㉡' },
              { digit: o, josa: H.josa(o, '은는'), blank: '㉢' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: H.m(n) + '에서 백의 자리 숫자 ' + H.m(h, '은는') + ' ' + H.m(hv) + ', 십의 자리 숫자 ' + H.m(t, '은는') + ' ' + H.m(tv) + ', 일의 자리 숫자 ' + H.m(o, '은는') + ' ' + H.m(ov, '을를') + ' 나타낸다.'
      };
    }
  });

  return {
    unit: 'w201',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w201',e)}}
