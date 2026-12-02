// ---- e202e
if(!CALLS['e202e']){CALLS['e202e']=1;try{
function escXe202e(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** drawWaveStripCalce202e(input) : 4칸 물결 띠 안에 시작 수, 두 연산, 결과 빈칸을 그린다 (2쪽)
 *  input: { cells:['59','+25','−36','□'] } */
function drawWaveStripCalce202e(input) {
  const cells = (input && input.cells) || ['59', '+25', '−36', '□'];
  const W = 280, H = 76;
  const x0 = 16, cw = 62;
  const x1 = x0 + cw, x2 = x0 + cw * 2, x3 = x0 + cw * 3, x4 = x0 + cw * 4;
  const yBaseTop = 18, h = 40;
  function yTop(x) {
    if (x === x0) return yBaseTop + 6;
    if (x === x1) return yBaseTop;
    if (x === x2) return yBaseTop + 3;
    if (x === x3) return yBaseTop + 8;
    return yBaseTop + 4;
  }
  function yBot(x) { return yTop(x) + h; }

  const seg0 = `M ${x0} ${yTop(x0)} Q ${(x0 + x1) / 2} ${yBaseTop - 2} ${x1} ${yTop(x1)} L ${x1} ${yBot(x1)} Q ${(x0 + x1) / 2} ${yBaseTop + h - 2} ${x0} ${yBot(x0)} Z`;
  const seg1 = `M ${x1} ${yTop(x1)} Q ${(x1 + x2) / 2} ${yBaseTop - 1} ${x2} ${yTop(x2)} L ${x2} ${yBot(x2)} Q ${(x1 + x2) / 2} ${yBaseTop + h - 1} ${x1} ${yBot(x1)} Z`;
  const seg2 = `M ${x2} ${yTop(x2)} Q ${(x2 + x3) / 2} ${yBaseTop + 8} ${x3} ${yTop(x3)} L ${x3} ${yBot(x3)} Q ${(x2 + x3) / 2} ${yBaseTop + h + 8} ${x2} ${yBot(x2)} Z`;
  const seg3 = `M ${x3} ${yTop(x3)} Q ${(x3 + x4) / 2} ${yBaseTop + 9} ${x4} ${yTop(x4)} L ${x4} ${yBot(x4)} Q ${(x3 + x4) / 2} ${yBaseTop + h + 9} ${x3} ${yBot(x3)} Z`;

  const cy = [yBaseTop + 2 + h / 2, yBaseTop + 1 + h / 2, yBaseTop + 6 + h / 2, yBaseTop + 7 + h / 2];
  const cx = [x0 + cw / 2, x1 + cw / 2, x2 + cw / 2, x3 + cw / 2];

  let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  out += `<path d="${seg0}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8" stroke-linejoin="round"/>`;
  out += `<path d="${seg1}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8" stroke-linejoin="round"/>`;
  out += `<path d="${seg2}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8" stroke-linejoin="round"/>`;
  out += `<path d="${seg3}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8" stroke-linejoin="round"/>`;

  for (let i = 0; i < 4; i++) {
    const t = String(cells[i] == null ? '' : cells[i]).replace(/-/g, '−');
    if (t === '□' || t === '') {
      const bx = cx[i] - 12, by = cy[i] - 12;
      out += `<rect x="${bx}" y="${by}" width="24" height="24" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.6"/>`;
    } else {
      out += `<text x="${cx[i]}" y="${cy[i] + 6}" text-anchor="middle" font-size="18" font-weight="700" fill="#1B3A5B" font-family="sans-serif">${escXe202e(t)}</text>`;
    }
  }
  out += `</svg>`;
  return out;
}

const NEW_TOOLS = {
  drawWaveStripCalce202e: drawWaveStripCalce202e
};

REGISTER((function (H) {
  const T = [];

  function makeThreeTerms(R) {
    const mode = R.pick(['-+', '+-', '++', '--']);
    for (let k = 0; k < 200; k++) {
      let a, b, c, s1, ans;
      if (mode === '-+') {
        a = R.int(31, 97);
        b = R.int(14, 56);
        if (a - b < 12) continue;
        if ((a % 10) >= (b % 10)) continue;
        s1 = a - b;
        c = R.int(12, 55);
        ans = s1 + c;
        if (ans > 98) continue;
        if ((s1 % 10) + (c % 10) < 10) continue;
      } else if (mode === '+-') {
        a = R.int(16, 58);
        b = R.int(19, 54);
        if ((a % 10) + (b % 10) < 10) continue;
        s1 = a + b;
        if (s1 > 96) continue;
        c = R.int(15, 67);
        if (s1 - c < 12) continue;
        if ((s1 % 10) >= (c % 10)) continue;
        ans = s1 - c;
      } else if (mode === '++') {
        a = R.int(22, 42);
        b = R.int(15, 46);
        if ((a % 10) + (b % 10) < 10) continue;
        s1 = a + b;
        c = R.int(15, 32);
        if ((s1 % 10) + (c % 10) < 10) continue;
        ans = s1 + c;
        if (ans > 98) continue;
      } else {
        a = R.int(72, 95);
        b = R.int(15, 32);
        if ((a % 10) >= (b % 10)) continue;
        s1 = a - b;
        c = R.int(16, 48);
        if (s1 - c < 15) continue;
        if ((s1 % 10) >= (c % 10)) continue;
        ans = s1 - c;
      }
      const op1 = (mode === '-+' || mode === '--') ? '-' : '+';
      const op2 = (mode === '+-' || mode === '--') ? '-' : '+';
      return { a, b, c, op1, op2, s1, ans };
    }
    return { a: 81, b: 56, c: 49, op1: '-', op2: '+', s1: 25, ans: 74 };
  }

  // 1쪽: 세 수의 혼합 계산 가로식 (72쪽)
  T.push({
    id: 'e202e01',
    name: '세 수의 혼합 계산 - 가로식',
    pages: [1],
    level: 2,
    gen(R) {
      const { a, b, c, op1, op2, s1, ans } = makeThreeTerms(R);
      const expr = `${a}${op1}${b}${op2}${c}`;
      return {
        question: `다음을 계산하여 □ 안에 알맞은 수를 쓰세요.\n$${expr}=$ □`,
        answer: ans,
        solution: `앞에서부터 차례로 계산하면 $${a}${op1}${b}=${s1}$이고, $${s1}${op2}${c}=${ans}$이다.`
      };
    }
  });

  // 2쪽: 세 수의 혼합 계산 물결 띠 빈칸 채우기 (73쪽)
  T.push({
    id: 'e202e02',
    name: '세 수의 혼합 계산 - 물결 띠',
    pages: [2],
    level: 2,
    gen(R) {
      const { a, b, c, op1, op2, s1, ans } = makeThreeTerms(R);
      const disp1 = (op1 === '-' ? '−' : '+') + b;
      const disp2 = (op2 === '-' ? '−' : '+') + c;
      return {
        question: `그림을 보고 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawWaveStripCalce202e',
          input: { cells: [String(a), disp1, disp2, '□'] }
        },
        answer: ans,
        solution: `$${a}${op1}${b}=${s1}$이고, $${s1}${op2}${c}=${ans}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  return {
    unit: 'e202e',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e202e',e)}}
