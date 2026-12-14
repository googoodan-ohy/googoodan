// ---- w525
if(!CALLS['w525']){CALLS['w525']=1;try{
/**
 * drawFracModelCalcw525(input) : 대분수·단위분수·자연수 곱셈의 그림 모형과 단계별 계산식을 함께 그린다.
 * 필드:
 *   - mode: 'barParts'(21번 격자 모형) | 'pieParts'(22번 원 모형) | 'unitPies'(37,38번 단위분수 원 모형과 방법1·2) | 'combineRects'(43번 직사각형 합치기 모형) | 'groupItems'(48,49번 묶음 모형과 약분식)
 *   - 예시: { mode: 'combineRects', den: 5, num: 1, mult: 2 }
 */
function drawFracModelCalcw525(input) {
  const C_BORDER = '#176E5C', C_FILL = '#D9F0E9', C_DARK = '#AEDDCF', C_ACC = '#ED764B', C_EMP = '#E2553A', C_TXT = '#1B3A5B';
  const box = (x, y, w, h, lbl, fs = 15) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1.5"/>` +
    (lbl ? `<text x="${x + w / 2}" y="${y + h / 2 + fs * 0.35}" font-size="${fs}" font-family="sans-serif" font-weight="bold" fill="${C_TXT}" text-anchor="middle">${lbl}</text>` : '');
  const txt = (x, y, s, fs = 16, anchor = 'middle', col = C_TXT, bold = false) =>
    `<text x="${x}" y="${y}" font-size="${fs}" font-family="sans-serif" ${bold ? 'font-weight="bold"' : ''} fill="${col}" text-anchor="${anchor}">${s}</text>`;
  const frac = (cx, cy, n, d, w = 22, fs = 15) =>
    txt(cx, cy - 6, n, fs) +
    `<line x1="${cx - w / 2}" y1="${cy}" x2="${cx + w / 2}" y2="${cy}" stroke="${C_TXT}" stroke-width="1.5"/>` +
    txt(cx, cy + 16, d, fs);
  const mfrac = (cx, cy, wh, n, d) =>
    txt(cx - 14, cy + 5, wh, 16) + frac(cx + 4, cy, n, d, 20, 15);
  const pie = (cx, cy, r, den, shaded, startIdx = 0) => {
    let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF" stroke="${C_BORDER}" stroke-width="1.5"/>`;
    for (let i = 0; i < shaded; i++) {
      const idx = startIdx + i;
      const a1 = -Math.PI / 2 + (2 * Math.PI * idx) / den;
      const a2 = -Math.PI / 2 + (2 * Math.PI * (idx + 1)) / den;
      const x1 = (cx + r * Math.cos(a1)).toFixed(2), y1 = (cy + r * Math.sin(a1)).toFixed(2);
      const x2 = (cx + r * Math.cos(a2)).toFixed(2), y2 = (cy + r * Math.sin(a2)).toFixed(2);
      s += `<path d="M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z" fill="${C_DARK}" stroke="none"/>`;
    }
    for (let i = 0; i < den; i++) {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / den;
      const x2 = (cx + r * Math.cos(a)).toFixed(2), y2 = (cy + r * Math.sin(a)).toFixed(2);
      s += `<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="${C_BORDER}" stroke-width="1" stroke-dasharray="2,1"/>`;
    }
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C_BORDER}" stroke-width="1.5"/>`;
    return s;
  };

  const mode = input.mode;
  if (mode === 'barParts') {
    const { whole, num, den, mult, rDen } = input;
    const W = 336, H = 200;
    let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    const cols = den / 2, cw = 10, ch = 12;
    const gw = cols * cw * 2 + 4;
    const totalW = mult * gw + (mult - 1) * 8;
    let sx = (W - totalW) / 2;
    for (let m = 0; m < mult; m++) {
      for (let b = 0; b < 2; b++) {
        const bx = sx + m * (gw + 8) + b * (cols * cw + 4);
        const by = 14;
        for (let r = 0; r < 2; r++) {
          for (let c = 0; c < cols; c++) {
            const idx = r * cols + c;
            const filled = b === 0 || idx < num;
            out += `<rect x="${bx + c * cw}" y="${by + r * ch}" width="${cw}" height="${ch}" fill="${filled ? C_DARK : '#FFFFFF'}" stroke="${C_BORDER}" stroke-width="1"/>`;
          }
        }
      }
    }
    const y1 = 88;
    out += mfrac(26, y1, whole, num, den);
    out += txt(48, y1 + 5, `× ${mult} = (${whole} × ${mult}) + (`, 15, 'start');
    out += frac(174, y1, num, den, 18, 14);
    out += `<line x1="166" y1="${y1 + 16}" x2="182" y2="${y1 + 4}" stroke="${C_EMP}" stroke-width="1.5"/>`;
    out += box(163, y1 + 20, 22, 20, '㉠', 13);
    out += txt(193, y1 + 5, '×', 15);
    out += txt(208, y1 + 5, mult, 15);
    out += `<line x1="201" y1="${y1 + 10}" x2="215" y2="${y1 - 4}" stroke="${C_EMP}" stroke-width="1.5"/>`;
    out += box(197, y1 - 27, 22, 20, '㉡', 13);
    out += txt(223, y1 + 5, `) = ${whole * mult} +`, 15, 'start');
    out += box(284, y1 - 23, 24, 20, '㉢', 13);
    out += `<line x1="282" y1="${y1}" x2="310" y2="${y1}" stroke="${C_TXT}" stroke-width="1.5"/>`;
    out += txt(296, y1 + 16, rDen, 15);

    const y2 = 165;
    out += txt(95, y2 + 5, `= ${whole * mult} +`, 15, 'end');
    out += box(102, y2 - 10, 22, 22, '㉣', 13);
    out += frac(136, y2, 1, rDen, 18, 14);
    out += txt(156, y2 + 5, '=', 15);
    out += box(168, y2 - 10, 24, 22, '㉤', 13);
    out += frac(204, y2, 1, rDen, 18, 14);
    out += '</svg>';
    return out;
  }

  if (mode === 'pieParts') {
    const { whole, num, den, mult } = input;
    const W = 336, H = 205;
    let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    const r = 20;
    const totalPies = mult * (whole + 1);
    const gap = 10, step = r * 2 + gap;
    const sx = (W - (totalPies * r * 2 + (totalPies - 1) * gap)) / 2 + r;
    let pIdx = 0;
    for (let m = 0; m < mult; m++) {
      for (let w = 0; w < whole; w++) {
        out += pie(sx + pIdx * step, 30, r, den, den);
        pIdx++;
      }
      out += pie(sx + pIdx * step, 30, r, den, num);
      pIdx++;
    }
    const y1 = 92;
    out += mfrac(28, y1, whole, num, den);
    out += txt(50, y1 + 5, `× ${mult} = (${whole} × ${mult}) + (`, 15, 'start');
    out += box(172, y1 - 24, 22, 20, '㉠', 13);
    out += `<line x1="170" y1="${y1}" x2="196" y2="${y1}" stroke="${C_TXT}" stroke-width="1.5"/>`;
    out += txt(183, y1 + 16, den, 15);
    out += txt(203, y1 + 5, `× ${mult})`, 15, 'start');

    const y2 = 135;
    out += txt(85, y2 + 5, `= ${whole * mult} +`, 15, 'end');
    out += box(93, y2 - 24, 24, 20, '㉡', 13);
    out += `<line x1="91" y1="${y2}" x2="119" y2="${y2}" stroke="${C_TXT}" stroke-width="1.5"/>`;
    out += txt(105, y2 + 16, den, 15);
    out += txt(132, y2 + 5, '=', 15);
    out += box(144, y2 - 11, 22, 22, '㉢', 13);
    out += box(172, y2 - 24, 22, 20, '㉣', 13);
    out += `<line x1="170" y1="${y2}" x2="196" y2="${y2}" stroke="${C_TXT}" stroke-width="1.5"/>`;
    out += txt(183, y2 + 16, den, 15);

    const y3 = 182;
    out += mfrac(28, y3, whole, num, den);
    out += txt(50, y3 + 5, `× ${mult} =`, 15, 'start');
    out += box(93, y3 - 24, 24, 20, '㉤', 13);
    out += `<line x1="91" y1="${y3}" x2="119" y2="${y3}" stroke="${C_TXT}" stroke-width="1.5"/>`;
    out += txt(105, y3 + 16, den, 15);
    out += txt(124, y3 + 5, `× ${mult} =`, 15, 'start');
    out += box(168, y3 - 24, 26, 20, '㉥', 13);
    out += `<line x1="166" y1="${y3}" x2="196" y2="${y3}" stroke="${C_TXT}" stroke-width="1.5"/>`;
    out += txt(181, y3 + 16, den, 15);
    out += txt(207, y3 + 5, '=', 15);
    out += box(218, y3 - 11, 22, 22, '㉢', 13);
    out += box(246, y3 - 24, 22, 20, '㉣', 13);
    out += `<line x1="244" y1="${y3}" x2="270" y2="${y3}" stroke="${C_TXT}" stroke-width="1.5"/>`;
    out += txt(257, y3 + 16, den, 15);
    out += '</svg>';
    return out;
  }

  if (mode === 'unitPies') {
    const { den, mult, rNum, rDen } = input;
    const W = 336, H = 225;
    let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    const r = 17, cols = Math.ceil(mult / 2);
    for (let i = 0; i < mult; i++) {
      const row = i < cols ? 0 : 1;
      const col = i < cols ? i : i - cols;
      const cx = 28 + col * 40, cy = 24 + row * 40;
      out += pie(cx, cy, r, den, 1, i % den);
    }
    const ax = 28 + cols * 40 - 6;
    out += `<line x1="${ax}" y1="44" x2="${ax + 18}" y2="44" stroke="${C_ACC}" stroke-width="2.5"/>`;
    out += `<polygon points="${ax + 24},44 ${ax + 16},39 ${ax + 16},49" fill="${C_ACC}"/>`;
    out += pie(ax + 50, 44, 21, den, mult);

    const y1 = 104;
    out += `<rect x="10" y="${y1 - 14}" width="46" height="22" rx="4" fill="${C_DARK}" stroke="${C_BORDER}" stroke-width="1"/>`;
    out += txt(33, y1 + 2, '방법1', 13, 'middle', C_TXT, true);
    out += frac(72, y1, 1, den, 18, 13);
    out += txt(85, y1 + 5, `× ${mult} =`, 14, 'start');
    for (let i = 0; i < Math.min(mult, 6); i++) {
      const fx = 136 + i * 31;
      out += frac(fx, y1, 1, den, 16, 12);
      if (i < mult - 1) out += txt(fx + 16, y1 + 4, '+', 13);
    }
    if (mult > 6) {
      out += txt(320, y1 + 4, '···', 13);
    }
    const y2 = 148;
    out += txt(118, y2 + 5, '=', 15);
    out += box(130, y2 - 23, 24, 20, '㉠', 13);
    out += `<line x1="128" y1="${y2}" x2="156" y2="${y2}" stroke="${C_TXT}" stroke-width="1.5"/>`;
    out += txt(142, y2 + 16, den, 14);
    out += txt(168, y2 + 5, '=', 15);
    out += box(180, y2 - 23, 24, 20, '㉡', 13);
    out += `<line x1="178" y1="${y2}" x2="206" y2="${y2}" stroke="${C_TXT}" stroke-width="1.5"/>`;
    out += txt(192, y2 + 16, rDen, 14);

    const y3 = 196;
    out += `<rect x="10" y="${y3 - 14}" width="46" height="22" rx="4" fill="${C_DARK}" stroke="${C_BORDER}" stroke-width="1"/>`;
    out += txt(33, y3 + 2, '방법2', 13, 'middle', C_TXT, true);
    out += frac(72, y3, 1, den, 18, 13);
    out += `<line x1="64" y1="${y3 + 16}" x2="80" y2="${y3 + 4}" stroke="${C_EMP}" stroke-width="1.5"/>`;
    out += txt(72, y3 + 27, rDen, 12, 'middle', C_EMP, true);
    out += txt(92, y3 + 5, '×', 14);
    out += txt(108, y3 + 5, mult, 14);
    out += `<line x1="101" y1="${y3 + 10}" x2="115" y2="${y3 - 4}" stroke="${C_EMP}" stroke-width="1.5"/>`;
    out += txt(108, y3 - 9, rNum, 12, 'middle', C_EMP, true);
    out += txt(124, y3 + 5, '=', 15);
    out += txt(146, y3 - 6, '1 ×', 14);
    out += box(164, y3 - 23, 22, 20, '㉢', 13);
    out += `<line x1="134" y1="${y3}" x2="190" y2="${y3}" stroke="${C_TXT}" stroke-width="1.5"/>`;
    out += txt(162, y3 + 16, rDen, 14);
    out += txt(202, y3 + 5, '=', 15);
    out += box(214, y3 - 23, 24, 20, '㉣', 13);
    out += `<line x1="212" y1="${y3}" x2="240" y2="${y3}" stroke="${C_TXT}" stroke-width="1.5"/>`;
    out += txt(226, y3 + 16, rDen, 14);
    out += '</svg>';
    return out;
  }

  if (mode === 'combineRects') {
    const { den, num, mult } = input;
    const W = 320, H = 185;
    let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    const sq = 34;
    const drawSq = (x, y, shadedCols) => {
      let s = '';
      const cw = sq / den;
      for (let i = 0; i < den; i++) {
        s += `<rect x="${x + i * cw}" y="${y}" width="${cw}" height="${sq}" fill="${i < shadedCols ? C_DARK : '#FFFFFF'}" stroke="none"/>`;
        if (i > 0 && shadedCols < den) {
          s += `<line x1="${x + i * cw}" y1="${y}" x2="${x + i * cw}" y2="${y + sq}" stroke="${C_BORDER}" stroke-width="1" stroke-dasharray="2,2"/>`;
        }
      }
      s += `<rect x="${x}" y="${y}" width="${sq}" height="${sq}" fill="none" stroke="${C_BORDER}" stroke-width="1.5"/>`;
      return s;
    };
    const topGroups = mult;
    const gw = sq * 2 + 6, gGap = 16;
    const topW = topGroups * gw + (topGroups - 1) * gGap;
    let sx = (W - topW) / 2;
    for (let m = 0; m < topGroups; m++) {
      const gx = sx + m * (gw + gGap);
      out += drawSq(gx, 12, den);
      out += drawSq(gx + sq + 6, 12, num);
    }
    out += `<line x1="${W / 2}" y1="53" x2="${W / 2}" y2="70" stroke="${C_ACC}" stroke-width="2.5"/>`;
    out += `<polygon points="${W / 2},76 ${W / 2 - 5},68 ${W / 2 + 5},68" fill="${C_ACC}"/>`;

    const botCount = mult + 1;
    const botW = botCount * sq + (botCount - 1) * 8;
    let bx = (W - botW) / 2;
    for (let i = 0; i < mult; i++) {
      out += drawSq(bx + i * (sq + 8), 82, den);
    }
    out += drawSq(bx + mult * (sq + 8), 82, num * mult);

    const y = 155;
    out += mfrac(110, y, 1, num, den);
    out += txt(132, y + 5, `× ${mult} =`, 16, 'start');
    out += box(176, y - 11, 24, 22, '㉠', 14);
    out += box(206, y - 24, 24, 20, '㉡', 14);
    out += `<line x1="204" y1="${y}" x2="232" y2="${y}" stroke="${C_TXT}" stroke-width="1.5"/>`;
    out += txt(218, y + 16, den, 15);
    out += '</svg>';
    return out;
  }

  if (mode === 'groupItems') {
    const { total, num, den } = input;
    const perGroup = total / den;
    const W = 336, H = 155;
    let out = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    const gw = 44, gh = 42, gap = 6;
    const rowW = den * gw + (den - 1) * gap;
    const sx = (W - rowW) / 2;
    const shadeW = num * gw + (num - 1) * gap + 6;
    out += `<rect x="${sx - 3}" y="11" width="${shadeW}" height="${gh + 6}" rx="4" fill="${C_FILL}" stroke="${C_ACC}" stroke-width="1.5"/>`;
    for (let g = 0; g < den; g++) {
      const gx = sx + g * (gw + gap);
      out += `<rect x="${gx}" y="14" width="${gw}" height="${gh}" rx="3" fill="none" stroke="${C_BORDER}" stroke-width="1.5"/>`;
      const cols = Math.ceil(perGroup / 2);
      for (let k = 0; k < perGroup; k++) {
        const r = k < cols ? 0 : 1;
        const c = k < cols ? k : k - cols;
        const cx = gx + (gw / (cols + 1)) * (c + 1);
        const cy = 14 + (r === 0 ? 13 : 29);
        out += `<circle cx="${cx.toFixed(1)}" cy="${cy}" r="4.5" fill="${g < num ? C_ACC : C_DARK}" stroke="${C_BORDER}" stroke-width="1"/>`;
      }
    }
    const y = 115;
    out += txt(75, y + 5, `${total} ×`, 16, 'end');
    out += frac(92, y, num, den, 20, 15);
    out += txt(112, y + 5, '=', 16);
    out += box(132, y - 44, 24, 20, '㉠', 13);
    out += txt(144, y - 6, total, 15);
    out += `<line x1="134" y1="${y - 3}" x2="154" y2="${y - 17}" stroke="${C_EMP}" stroke-width="1.5"/>`;
    out += txt(163, y - 6, '×', 15);
    out += box(174, y - 24, 24, 20, '㉡', 13);
    out += `<line x1="128" y1="${y}" x2="202" y2="${y}" stroke="${C_TXT}" stroke-width="1.5"/>`;
    out += txt(165, y + 16, den, 15);
    out += `<line x1="157" y1="${y + 18}" x2="173" y2="${y + 4}" stroke="${C_EMP}" stroke-width="1.5"/>`;
    out += txt(165, y + 30, '1', 13, 'middle', C_EMP, true);
    out += txt(214, y + 5, '=', 16);
    out += box(226, y - 11, 28, 22, '㉢', 14);
    out += '</svg>';
    return out;
  }
  return '<svg viewBox="0 0 100 40" width="100" height="40" xmlns="http://www.w3.org/2000/svg"></svg>';
}

const NEW_TOOLS = {
  drawFracModelCalcw525: function (input) { return drawFracModelCalcw525(input); }
};

REGISTER((function (H) {
  const T = [];

  const mTex = (w, n, d) => (w ? w + '' : '') + '\\frac{' + n + '}{' + d + '}';
  const redTex = (num, den) => {
    const g = H.gcd(num, den);
    const n = num / g, d = den / g;
    if (d === 1) return String(n);
    const w = Math.floor(n / d), r = n % d;
    return w > 0 ? `${w}\\frac{${r}}{${d}}` : `\\frac{${r}}{${d}}`;
  };
  const redF = (num, den) => {
    const g = H.gcd(num, den);
    const n = num / g, d = den / g;
    if (d === 1) return String(n);
    const w = Math.floor(n / d), r = n % d;
    return w > 0 ? `M(${w},${r},${d})` : `F(${r},${d})`;
  };

  // 묶음 1 (문항 1, 2) - 2단계
  T.push({
    id: 'w52501',
    name: '(진분수)×(자연수) 계산 과정 빈칸 채우기',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const pairs = [
        [3, 5], [4, 5], [2, 7], [3, 7], [4, 7], [5, 7], [6, 7],
        [3, 8], [5, 8], [7, 8], [2, 9], [4, 9], [5, 9], [7, 9], [8, 9],
        [3, 11], [4, 11], [5, 11]
      ];
      let num, den, mult;
      while (true) {
        [num, den] = R.pick(pairs);
        mult = R.int(2, 9);
        if (H.gcd(den, mult) === 1 && num * mult > den) break;
      }
      const prod = num * mult;
      const ansTex = redTex(prod, den);
      const correct = `$${mult}$, $${prod}$, $${ansTex}$`;
      const wrongs = [
        `$${mult}$, $${num + mult}$, $${redTex(num + mult, den)}$`,
        `$${num}$, $${prod}$, $${ansTex}$`,
        `$${mult}$, $${prod}$, $${redTex(prod + 1, den)}$`,
        `$${mult}$, $${prod - num}$, $${redTex(prod - num, den)}$`,
        `$${den}$, $${den * mult}$, $${ansTex}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracCalcE182H',
          input: {
            mode: 'calc',
            tokens: [`F(${num},${den}) × ${mult} = BIGF(${num}_×_[㉠]|${den}) = F([㉡],${den}) = [㉢]`]
          }
        },
        choices,
        answer,
        solution: `$\\frac{${num}}{${den}} \\times ${mult} = \\frac{${num} \\times ${mult}}{${den}} = \\frac{${prod}}{${den}} = ${ansTex}$이므로 ㉠은 $${mult}$, ㉡은 $${prod}$, ㉢은 $${ansTex}$이다.`
      };
    }
  });

  // 묶음 2-1 (문항 3) - 3단계
  T.push({
    id: 'w52502',
    name: '<보기>와 같이 (진분수)×(자연수) 계산하기',
    pages: [3],
    level: 3,
    gen(R) {
      const cands = [];
      for (let d = 6; d <= 16; d++) {
        for (let m = 4; m <= 15; m++) {
          const g = H.gcd(d, m);
          if (g >= 2 && g < d && g < m) {
            for (let n = 1; n < d; n++) {
              if (H.gcd(n, d) === 1 && n * m > d) cands.push([n, d, m]);
            }
          }
        }
      }
      const [num, den, mult] = R.pick(cands);
      const ansTex = redTex(num * mult, den);
      const g = H.gcd(den, mult);
      const wrongs = [
        `$${redTex(num * mult + g, den)}$`,
        `$${redTex(Math.max(1, num * mult - g), den)}$`,
        `$${redTex(num * mult, den * 2)}$`,
        `$\\frac{${(num * mult) / g}}{${den / g}}$`,
        `$${redTex((num + 1) * mult, den)}$`
      ];
      const { choices, answer } = H.choices(R, `$${ansTex}$`, wrongs);
      return {
        question: '<보기>와 같이 계산했을 때 알맞은 값을 고르세요.',
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'exampleCalc',
            ex: 'F(7,12) × 10 = F(7 × S(10,5,u),S(12,6,d)) = F(35,6) = M(5,5,6)',
            prob: `F(${num},${den}) × ${mult}`
          }
        },
        choices,
        answer,
        solution: `분모 $${den}$과 자연수 $${mult}$을 최대공약수 $${g}$${H.josa(g, '으로')} 약분하여 계산하면 $\\frac{${num}}{${den}} \\times ${mult} = ${ansTex}$이다.`
      };
    }
  });

  // 묶음 2-2 (문항 4) - 3단계
  T.push({
    id: 'w52503',
    name: '친구와 같은 방법으로 (진분수)×(자연수) 계산하기',
    pages: [4],
    level: 3,
    gen(R) {
      const names = ['효석', '민수', '지민', '서연', '도윤', '하은'];
      const name = R.pick(names);
      const cands = [];
      for (let d = 8; d <= 20; d++) {
        for (let m = 4; m <= 18; m++) {
          const g = H.gcd(d, m);
          if (g >= 2 && g < d && g < m) {
            for (let n = 1; n < d; n++) {
              if (H.gcd(n, d) === 1 && n * m > d) cands.push([n, d, m]);
            }
          }
        }
      }
      const [num, den, mult] = R.pick(cands);
      const ansTex = redTex(num * mult, den);
      const g = H.gcd(den, mult);
      const wrongs = [
        `$${redTex(num * mult + g, den)}$`,
        `$${redTex(Math.max(1, num * mult - g), den)}$`,
        `$${redTex((num + 1) * mult, den)}$`,
        `$\\frac{${(num * mult) / g}}{${den / g}}$`,
        `$${redTex(num * (mult + 1), den)}$`
      ];
      const { choices, answer } = H.choices(R, `$${ansTex}$`, wrongs);
      return {
        question: `${name}${H.josa(name, '이가') === '이' ? '이' : ''}와 같은 방법으로 계산한 값을 고르세요.`,
        figure: {
          tool: 'drawFracSlashCalcE181H',
          input: {
            mode: 'kidSpeech',
            name,
            role: name === '서연' || name === '하은' ? 'girl' : 'boy',
            steps: [
              'F(3,20) × 16 =',
              { type: 'frac', n: '3 × 16', d: '20', nSlash: true, nSlashDx: 10, nTop: '4', nTopDx: 10, dSlash: true, dBot: '5' },
              '= F(12,5) = M(2,2,5) 로 계산했어.'
            ],
            prob: `F(${num},${den}) × ${mult}`
          }
        },
        choices,
        answer,
        solution: `$\\frac{${num}}{${den}} \\times ${mult} = \\frac{${num} \\times ${mult / g}}{${den / g}} = ${ansTex}$이다.`
      };
    }
  });

  // 묶음 3 (문항 5, 6, 7, 8) - 2단계
  T.push({
    id: 'w52504',
    name: '(진분수)×(자연수) 계산하기',
    pages: [5, 6, 7, 8],
    level: 2,
    gen(R) {
      const cands = [];
      for (let d = 4; d <= 15; d++) {
        for (let n = 1; n < d; n++) {
          if (H.gcd(n, d) !== 1) continue;
          for (let m = 2; m <= 12; m++) {
            if ((n * m) % d !== 0 && n * m > d) cands.push([n, d, m]);
          }
        }
      }
      const [num, den, mult] = R.pick(cands);
      const ansTex = redTex(num * mult, den);
      const g = H.gcd(den, mult);
      const wrongs = [
        `$${redTex(num * mult + g, den)}$`,
        `$${redTex(Math.max(1, num * mult - g), den)}$`,
        `$${redTex((num + 1) * mult, den)}$`,
        `$\\frac{${(num * mult) / g}}{${den / g}}$`,
        `$${redTex(num * mult, den + 1)}$`
      ];
      const { choices, answer } = H.choices(R, `$${ansTex}$`, wrongs);
      return {
        question: '다음을 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'box',
            lines: [`F(${num},${den}) × ${mult}`],
            align: 'center'
          }
        },
        choices,
        answer,
        solution: `$\\frac{${num}}{${den}} \\times ${mult} = ${ansTex}$이다.`
      };
    }
  });

  // 묶음 4 (문항 9, 10) - 3단계
  T.push({
    id: 'w52505',
    name: '계산 결과가 자연수인 식 찾기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const natPool = [];
      const nonNatPool = [];
      for (let d = 4; d <= 16; d++) {
        for (let n = 2; n < d; n++) {
          if (H.gcd(n, d) !== 1) continue;
          for (let m = 2; m <= 18; m++) {
            if (m % d === 0) natPool.push([n, d, m]);
            else if (H.gcd(d, m) >= 1) nonNatPool.push([n, d, m]);
          }
        }
      }
      const nat = R.pick(natPool);
      let nonNats, tries = 0;
      do { nonNats = R.sample(nonNatPool, 4); tries++; } while (tries < 50 && (new Set(nonNats.map(x => x[0] * x[2] + '/' + x[1]).map(k => { const [a, b] = k.split('/').map(Number); const g = H.gcd(a, b); return (a / g) + '/' + (b / g); })).size < 4));
      const all = [nat, ...nonNats];
      const correctStr = `$\\frac{${nat[0]}}{${nat[1]}} \\times ${nat[2]}$`;
      const wrongStrs = nonNats.map(x => `$\\frac{${x[0]}}{${x[1]}} \\times ${x[2]}$`);
      const { choices, answer } = H.choices(R, correctStr, wrongStrs);
      return {
        question: '계산 결과가 자연수인 것을 고르세요.',
        choices,
        answer,
        solution: `$\\frac{${nat[0]}}{${nat[1]}} \\times ${nat[2]} = ${nat[0] * (nat[2] / nat[1])}$이므로 계산 결과가 자연수이다.`
      };
    }
  });

  // 묶음 5 (문항 11) - 2단계
  T.push({
    id: 'w52506',
    name: '화살표 연산에서 (진분수)×(자연수) 계산하기',
    pages: [11],
    level: 2,
    gen(R) {
      const cands = [];
      for (let d = 4; d <= 14; d++) {
        for (let n = 2; n < d; n++) {
          if (H.gcd(n, d) !== 1) continue;
          for (let m = 2; m <= 9; m++) {
            if (H.gcd(d, m) >= 2 && (n * m) % d !== 0 && n * m > d) cands.push([n, d, m]);
          }
        }
      }
      const [num, den, mult] = R.pick(cands);
      const ansTex = redTex(num * mult, den);
      const g = H.gcd(den, mult);
      const wrongs = [
        `$${redTex(num * mult + g, den)}$`,
        `$${redTex(Math.max(1, num * mult - g), den)}$`,
        `$${redTex((num + 1) * mult, den)}$`,
        `$\\frac{${(num * mult) / g}}{${den / g}}$`,
        `$${redTex(num * (mult + 1), den)}$`
      ];
      const { choices, answer } = H.choices(R, `$${ansTex}$`, wrongs);
      const color = R.pick(['파랑', '분홍', '초록', '노랑', '보라']);
      return {
        question: '㉠에 알맞은 수를 고르세요.',
        figure: {
          tool: 'drawFracFlowWheelE181H',
          input: {
            mode: 'flow',
            start: `F(${num},${den})`,
            steps: [{ op: `× ${mult}`, out: '[㉠]' }],
            color
          }
        },
        choices,
        answer,
        solution: `$\\frac{${num}}{${den}} \\times ${mult} = ${ansTex}$이다.`
      };
    }
  });

  // 묶음 6 (문항 12) - 3단계
  T.push({
    id: 'w52507',
    name: '두 줄 화살표 연산에서 (진분수)×(자연수) 계산하기',
    pages: [12],
    level: 3,
    gen(R) {
      const mult = R.int(4, 10);
      const pairs = [];
      for (let d = 4; d <= 16; d++) {
        if (H.gcd(d, mult) >= 2 && mult % d !== 0) {
          for (let n = 1; n < d; n++) {
            if (H.gcd(n, d) === 1 && n * mult > d) pairs.push([n, d]);
          }
        }
      }
      const [[n1, d1], [n2, d2]] = R.sample(pairs, 2);
      const a1 = redTex(n1 * mult, d1);
      const a2 = redTex(n2 * mult, d2);
      const correct = `$${a1}$, $${a2}$`;
      const wrongs = [
        `$${a2}$, $${a1}$`,
        `$${redTex(n1 * mult + 1, d1)}$, $${a2}$`,
        `$${a1}$, $${redTex(n2 * mult + 1, d2)}$`,
        `$${redTex(n1 * mult - 1, d1)}$, $${redTex(n2 * mult - 1, d2)}$`,
        `$${redTex((n1 + 1) * mult, d1)}$, $${a2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracMulModelE180H',
          input: {
            mode: 'flow',
            style: 'machineV',
            op: `× ${mult}`,
            left: [`F(${n1},${d1})`, `F(${n2},${d2})`],
            right: ['[㉠]', '[㉡]'],
            colorL: R.pick(['초록', '파랑', '노랑']),
            colorR: '분홍'
          }
        },
        choices,
        answer,
        solution: `㉠ $\\frac{${n1}}{${d1}} \\times ${mult} = ${a1}$, ㉡ $\\frac{${n2}}{${d2}} \\times ${mult} = ${a2}$이다.`
      };
    }
  });

  // 묶음 7 (문항 13, 14, 15, 16) - 4단계
  T.push({
    id: 'w52508',
    name: '정다각형의 둘레 구하기',
    pages: [13, 14, 15, 16],
    level: 4,
    gen(R) {
      const isSquare = R.int(0, 1) === 1;
      const sides = isSquare ? 4 : 3;
      const shapeName = isSquare ? '정사각형' : '정삼각형';
      const cands = [];
      for (let d = 5; d <= 16; d++) {
        for (let n = 2; n < d; n++) {
          if (H.gcd(n, d) === 1 && (n * sides) % d !== 0 && n * sides > d) {
            cands.push([n, d]);
          }
        }
      }
      const [num, den] = R.pick(cands);
      const ansTex = redTex(num * sides, den);
      const g = H.gcd(den, sides);
      const wrongs = [
        `$${redTex(num * sides + g, den)}\\text{ cm}$`,
        `$${redTex(Math.max(1, num * sides - g), den)}\\text{ cm}$`,
        `$${redTex(num * (isSquare ? 3 : 4), den)}\\text{ cm}$`,
        `$${redTex(num * sides, den + 1)}\\text{ cm}$`,
        `$${redTex((num + 1) * sides, den)}\\text{ cm}$`
      ];
      const { choices, answer } = H.choices(R, `$${ansTex}\\text{ cm}$`, wrongs);
      return {
        question: `${shapeName}의 둘레는 몇 $\\text{cm}$인지 기약분수로 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawFracGeoE180H',
          input: {
            mode: isSquare ? 'square' : 'equiTri',
            dim: `F(${num},${den}) cm`
          }
        },
        choices,
        answer,
        solution: `${shapeName}${H.josa(shapeName, "은는")} ${sides}개의 변의 길이가 모두 같으므로 둘레는 $\\frac{${num}}{${den}} \\times ${sides} = ${ansTex}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 8 (문항 17, 18, 19, 20) - 4단계
  T.push({
    id: 'w52509',
    name: '(진분수)×(자연수) 문장제',
    pages: [17, 18, 19, 20],
    level: 4,
    gen(R) {
      const kind = R.int(0, 2);
      if (kind === 0) {
        // 결과가 자연수인 피자/케이크 문제 (단답형)
        const item = R.pick(['피자', '케이크', '파전', '호떡']);
        const unit = R.pick(['판', '개']);
        const pairs = [];
        for (let d = 3; d <= 9; d++) {
          for (let n = 1; n < d; n++) {
            if (H.gcd(n, d) !== 1) continue;
            for (let k = 2; k <= 5; k++) {
              pairs.push([n, d, d * k]);
            }
          }
        }
        const [num, den, people] = R.pick(pairs);
        const answer = (num * people) / den;
        return {
          question: `한 사람당 ${item} 한 ${unit}의 $\\frac{${num}}{${den}}$씩 나누어 주려고 합니다. $${people}$명에게 나누어 주려면 ${item}${H.josa(item, '은는')} 모두 몇 ${unit} 필요한지 구하세요.`,
          answer,
          solution: `$\\frac{${num}}{${den}} \\times ${people} = ${answer}$이므로 ${item}${H.josa(item, '은는')} $${answer}$${unit} 필요하다.`
        };
      } else if (kind === 1) {
        // 주스/우유 용량 문제 (객관식)
        const drink = R.pick(['주스', '우유', '식혜', '매실차', '오렌지주스']);
        const cands = [];
        for (let d = 6; d <= 16; d++) {
          for (let n = 2; n < d; n++) {
            if (H.gcd(n, d) !== 1) continue;
            for (let m = 4; m <= 15; m++) {
              if (H.gcd(d, m) >= 2 && (n * m) % d !== 0 && n * m > d) cands.push([n, d, m]);
            }
          }
        }
        const [num, den, cups] = R.pick(cands);
        const ansTex = redTex(num * cups, den);
        const g = H.gcd(den, cups);
        const wrongs = [
          `$${redTex(num * cups + g, den)}\\text{ L}$`,
          `$${redTex(Math.max(1, num * cups - g), den)}\\text{ L}$`,
          `$${redTex((num + 1) * cups, den)}\\text{ L}$`,
          `$${redTex(num * cups, den + 1)}\\text{ L}$`,
          `$${redTex(num * (cups + 1), den)}\\text{ L}$`
        ];
        const { choices, answer } = H.choices(R, `$${ansTex}\\text{ L}$`, wrongs);
        return {
          question: `${drink}${H.josa(drink, '을를')} $\\frac{${num}}{${den}}\\text{ L}$씩 $${cups}$개의 컵에 담았다면, ${drink}${H.josa(drink, '은는')} 모두 몇 $\\text{L}$인지 고르세요.`,
          choices,
          answer,
          solution: `$\\frac{${num}}{${den}} \\times ${cups} = ${ansTex}(\\text{L})$이다.`
        };
      } else {
        // 달리기 거리 문제 (객관식)
        const name = R.pick(['영빈', '민호', '수아', '지훈', '하린', '태민']);
        const months = [
          { m: 4, days: 30 }, { m: 6, days: 30 }, { m: 9, days: 30 }, { m: 11, days: 30 }
        ];
        const { m: month, days } = R.pick(months);
        const cands = [];
        for (const d of [4, 7, 8, 9, 12, 16, 18]) {
          for (let n = 2; n < d; n++) {
            if (H.gcd(n, d) === 1 && (n * days) % d !== 0) cands.push([n, d]);
          }
        }
        const [num, den] = R.pick(cands);
        const ansTex = redTex(num * days, den);
        const g = H.gcd(den, days);
        const wrongs = [
          `$${redTex(num * 31, den)}\\text{ km}$`,
          `$${redTex(num * days + g, den)}\\text{ km}$`,
          `$${redTex(Math.max(1, num * days - g), den)}\\text{ km}$`,
          `$${redTex((num + 1) * days, den)}\\text{ km}$`,
          `$${redTex(num * days, den + 1)}\\text{ km}$`
        ];
        const { choices, answer } = H.choices(R, `$${ansTex}\\text{ km}$`, wrongs);
        return {
          question: `${name}${H.josa(name, '은는')} 매일 아침 $\\frac{${num}}{${den}}\\text{ km}$씩 달립니다. ${name}${H.josa(name, '이가')} $${month}$월 한 달 동안 아침마다 달린 거리는 모두 몇 $\\text{km}$인지 고르세요.`,
          choices,
          answer,
          solution: `$${month}$월은 $${days}$일까지 있으므로 달린 거리는 $\\frac{${num}}{${den}} \\times ${days} = ${ansTex}(\\text{km})$이다.`
        };
      }
    }
  });

  // 묶음 9-1 (문항 21) - 4단계
  T.push({
    id: 'w52510',
    name: '격자 그림을 보고 (대분수)×(자연수) 빈칸 채우기',
    pages: [21],
    level: 4,
    gen(R) {
      const cands = [];
      for (const [den, mult] of [[4, 2], [4, 6], [6, 2], [6, 3], [6, 4], [8, 2], [8, 4], [10, 2], [10, 3]]) {
        const g = H.gcd(den, mult), rd = den / g, m1 = mult / g;
        for (let num = 1; num < den; num++) if ((num * m1) % rd === 1 % rd && rd > 1 && (num * m1) > rd && H.gcd(num, den) === 1) cands.push({ whole: 1, num, den, mult });
      }
      const { whole, num, den, mult } = R.pick(cands);
      const gg = H.gcd(den, mult);
      const rDen = den / gg, m1 = mult / gg;
      const a1 = rDen, a2 = m1, a3 = num * m1, a4 = Math.floor(a3 / rDen), a5 = whole * mult + a4;
      const correct = `$${a1}$, $${a2}$, $${a3}$, $${a4}$, $${a5}$`;
      const wrongs = [
        `$${den}$, $${a2}$, $${a3}$, $${a4}$, $${a5}$`,
        `$${a1}$, $${a2}$, $${num * mult}$, $${a4}$, $${a5}$`,
        `$${a1}$, $${a2}$, $${a3}$, $${a4}$, $${whole + a4}$`,
        `$${a1}$, $${a1 + 1}$, $${a3}$, $${a4 + 1}$, $${a5 + 1}$`,
        `$${a1}$, $${a2}$, $${a3}$, $${a3}$, $${whole * mult + a3}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracModelCalcw525',
          input: { mode: 'barParts', whole, num, den, mult, rDen }
        },
        choices,
        answer,
        solution: `$1\\frac{${num}}{${den}} \\times ${mult} = (1 \\times ${mult}) + (\\frac{${num}}{${den}} \\times ${mult}) = ${whole * mult} + \\frac{${a3}}{${rDen}} = ${whole * mult} + ${a4}\\frac{1}{${rDen}} = ${a5}\\frac{1}{${rDen}}$이므로 ㉠ $${a1}$, ㉡ $${a2}$, ㉢ $${a3}$, ㉣ $${a4}$, ㉤ $${a5}$이다.`
      };
    }
  });

  // 묶음 9-2 (문항 22) - 4단계
  T.push({
    id: 'w52511',
    name: '원 그림을 보고 두 가지 방법으로 (대분수)×(자연수) 계산하기',
    pages: [22],
    level: 4,
    gen(R) {
      const cands = [];
      for (let den = 3; den <= 9; den++) for (let num = 1; num < den; num++) for (const mult of [2, 3]) if (H.gcd(num, den) === 1 && (num * mult) % den !== 0) cands.push({ whole: 1, num, den, mult });
      const { whole, num, den, mult } = R.pick(cands);
      const a1 = num, a2 = num * mult, a3 = whole * mult + Math.floor((num * mult) / den), a4 = (num * mult) % den;
      const a5 = whole * den + num, a6 = a5 * mult;
      const correct = `$${a1}$, $${a2}$, $${a3}$, $${a4}$, $${a5}$, $${a6}$`;
      const wrongs = [
        `$${a1}$, $${a2}$, $${a3}$, $${a4}$, $${a5}$, $${a5 + mult}$`,
        `$${a2}$, $${a1}$, $${a3}$, $${a4}$, $${a5}$, $${a6}$`,
        `$${a1}$, $${a2}$, $${a3 + 1}$, $${a4}$, $${a5}$, $${a6}$`,
        `$${a1}$, $${a2}$, $${a3}$, $${a4}$, $${whole + num}$, $${(whole + num) * mult}$`,
        `$${a1}$, $${a2 + 1}$, $${a3}$, $${a4 + 1}$, $${a5}$, $${a6 + 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢, ㉣, ㉤, ㉥에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracModelCalcw525',
          input: { mode: 'pieParts', whole, num, den, mult }
        },
        choices,
        answer,
        solution: `$1\\frac{${num}}{${den}} \\times ${mult} = ${whole * mult} + \\frac{${a2}}{${den}} = ${a3}\\frac{${a4}}{${den}}$이므로 ㉠ $${a1}$, ㉡ $${a2}$, ㉢ $${a3}$, ㉣ $${a4}$이고, 가분수로 고쳐서 $\\frac{${a5}}{${den}} \\times ${mult} = \\frac{${a6}}{${den}} = ${a3}\\frac{${a4}}{${den}}$이므로 ㉤ $${a5}$, ㉥ $${a6}$이다.`
      };
    }
  });

  // 묶음 10 (문항 23, 24) - 2단계
  T.push({
    id: 'w52512',
    name: '상자 안의 (대분수)×(자연수) 계산하기 (2단계)',
    pages: [23, 24],
    level: 2,
    gen(R) {
      const cands = [];
      for (let d = 4; d <= 20; d++) {
        for (let m = 4; m <= 16; m++) {
          if (H.gcd(d, m) >= 2) {
            for (let w = 1; w <= 5; w++) {
              for (let n = 1; n < d; n++) {
                if (H.gcd(n, d) === 1) cands.push([w, n, d, m]);
              }
            }
          }
        }
      }
      const [w, n, d, m] = R.pick(cands);
      const imp = w * d + n;
      const ansTex = redTex(imp * m, d);
      const g = H.gcd(d, m);
      const wrongs = [
        `$${redTex(imp * m + g, d)}$`,
        `$${redTex(Math.max(1, imp * m - g), d)}$`,
        `$${redTex((w * d + n + 1) * m, d)}$`,
        `$${redTex(w * d + n * m, d)}$`,
        `$${redTex(imp * (m + 1), d)}$`
      ];
      const { choices, answer } = H.choices(R, `$${ansTex}$`, wrongs);
      return {
        question: '다음을 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'box',
            lines: [`M(${w},${n},${d}) × ${m}`],
            align: 'center'
          }
        },
        choices,
        answer,
        solution: `$${w}\\frac{${n}}{${d}} \\times ${m} = \\frac{${imp}}{${d}} \\times ${m} = ${ansTex}$이다.`
      };
    }
  });

  // 묶음 11 (문항 25, 26) - 2단계
  T.push({
    id: 'w52513',
    name: '(대분수)×(자연수) 계산한 값 찾기',
    pages: [25, 26],
    level: 2,
    gen(R) {
      const cands = [];
      for (let d = 4; d <= 18; d++) {
        for (let m = 2; m <= 6; m++) {
          for (let w = 1; w <= 3; w++) {
            for (let n = 1; n < d; n++) {
              if (H.gcd(n, d) === 1 && ((w * d + n) * m) % d !== 0) {
                cands.push([w, n, d, m]);
              }
            }
          }
        }
      }
      const [w, n, d, m] = R.pick(cands);
      const imp = w * d + n;
      const ansTex = redTex(imp * m, d);
      const g = H.gcd(d, m);
      const wrongs = [
        `$${redTex(imp * m + g, d)}$`,
        `$${redTex(Math.max(1, imp * m - g), d)}$`,
        `$${redTex(w * d + n * m, d)}$`,
        `$${redTex((imp + 1) * m, d)}$`,
        `$${redTex(imp * m, d + 1)}$`
      ];
      const { choices, answer } = H.choices(R, `$${ansTex}$`, wrongs);
      return {
        question: '계산한 값을 찾아 고르세요.',
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'box',
            lines: [`M(${w},${n},${d}) × ${m}`],
            align: 'center',
            rounded: true
          }
        },
        choices,
        answer,
        solution: `$${w}\\frac{${n}}{${d}} \\times ${m} = \\frac{${imp}}{${d}} \\times ${m} = ${ansTex}$이다.`
      };
    }
  });

  // 묶음 12 (문항 27, 28, 29, 30, 31, 32) - 4단계
  T.push({
    id: 'w52514',
    name: '(대분수)×(자연수) 실생활 문장제',
    pages: [27, 28, 29, 30, 31, 32],
    level: 4,
    gen(R) {
      const kind = R.int(0, 2);
      if (kind === 0) {
        // 결과가 자연수인 무게/들이 문제 (단답형)
        const scen = R.pick([
          { item: '색종이', countUnit: '장', unit: 'g' },
          { item: '초콜릿', countUnit: '개', unit: 'g' },
          { item: '벽돌', countUnit: '장', unit: 'kg' }
        ]);
        const pairs = [];
        for (let d = 3; d <= 8; d++) {
          for (let w = 1; w <= 3; w++) {
            for (let n = 1; n < d; n++) {
              if (H.gcd(n, d) !== 1) continue;
              for (let k = 2; k <= 4; k++) {
                pairs.push([w, n, d, d * k]);
              }
            }
          }
        }
        const [w, n, d, mult] = R.pick(pairs);
        const answer = ((w * d + n) * mult) / d;
        return {
          question: `${scen.item} 한 ${scen.countUnit}의 무게는 $${w}\\frac{${n}}{${d}}\\text{ ${scen.unit}}$입니다. ${scen.item} $${mult}$${scen.countUnit}의 무게는 모두 몇 $\\text{${scen.unit}}$인지 구하세요.`,
          answer,
          solution: `$${w}\\frac{${n}}{${d}} \\times ${mult} = \\frac{${w * d + n}}{${d}} \\times ${mult} = ${answer}(\\text{${scen.unit}})$이다.`
        };
      } else if (kind === 1) {
        // 상자 무게 (객관식 대분수 결과)
        const item = R.pick(['상자', '소포', '수박', '쌀자루']);
        const cands = [];
        for (let d = 4; d <= 10; d++) {
          for (let m = 4; m <= 12; m++) {
            if (H.gcd(d, m) >= 2 && m % d !== 0) {
              for (let w = 1; w <= 4; w++) {
                for (let n = 1; n < d; n++) {
                  if (H.gcd(n, d) === 1) cands.push([w, n, d, m]);
                }
              }
            }
          }
        }
        const [w, n, d, m] = R.pick(cands);
        const imp = w * d + n;
        const ansTex = redTex(imp * m, d);
        const g = H.gcd(d, m);
        const wrongs = [
          `$${redTex(imp * m + g, d)}\\text{ kg}$`,
          `$${redTex(Math.max(1, imp * m - g), d)}\\text{ kg}$`,
          `$${redTex(w * d + n * m, d)}\\text{ kg}$`,
          `$${redTex((imp + 1) * m, d)}\\text{ kg}$`,
          `$${redTex(imp * m, d + 1)}\\text{ kg}$`
        ];
        const { choices, answer } = H.choices(R, `$${ansTex}\\text{ kg}$`, wrongs);
        return {
          question: `$${w}\\frac{${n}}{${d}}\\text{ kg}$짜리 ${item}가 $${m}$개 있습니다. 이 ${item} $${m}$개의 무게는 모두 몇 $\\text{kg}$인지 고르세요.`,
          choices,
          answer,
          solution: `$${w}\\frac{${n}}{${d}} \\times ${m} = \\frac{${imp}}{${d}} \\times ${m} = ${ansTex}(\\text{kg})$이다.`
        };
      } else {
        // 수도 물의 양 (객관식)
        const cands = [];
        for (let d = 4; d <= 10; d++) {
          for (let m = 6; m <= 15; m++) {
            if (H.gcd(d, m) >= 2 && m % d !== 0) {
              for (let w = 2; w <= 5; w++) {
                for (let n = 1; n < d; n++) {
                  if (H.gcd(n, d) === 1) cands.push([w, n, d, m]);
                }
              }
            }
          }
        }
        const [w, n, d, m] = R.pick(cands);
        const imp = w * d + n;
        const ansTex = redTex(imp * m, d);
        const g = H.gcd(d, m);
        const wrongs = [
          `$${redTex(imp * m + g, d)}\\text{ L}$`,
          `$${redTex(Math.max(1, imp * m - g), d)}\\text{ L}$`,
          `$${redTex(w * d + n * m, d)}\\text{ L}$`,
          `$${redTex((imp + 1) * m, d)}\\text{ L}$`,
          `$${redTex(imp * m, d + 1)}\\text{ L}$`
        ];
        const { choices, answer } = H.choices(R, `$${ansTex}\\text{ L}$`, wrongs);
        return {
          question: `물이 $1$분에 $${w}\\frac{${n}}{${d}}\\text{ L}$ 나오는 수도가 있습니다. 이 수도에서 $${m}$분 동안 받을 수 있는 물의 양은 몇 $\\text{L}$인지 고르세요.`,
          choices,
          answer,
          solution: `$${w}\\frac{${n}}{${d}} \\times ${m} = \\frac{${imp}}{${d}} \\times ${m} = ${ansTex}(\\text{L})$이다.`
        };
      }
    }
  });

  // 묶음 13 (문항 33, 34) - 4단계
  T.push({
    id: 'w52515',
    name: '부등식을 만족하는 가장 작은 자연수 구하기',
    pages: [33, 34],
    level: 4,
    gen(R) {
      const cands = [];
      for (let d = 4; d <= 12; d++) {
        for (let m = 4; m <= 12; m++) {
          if (H.gcd(d, m) >= 2 && m % d !== 0) {
            for (let w = 2; w <= 6; w++) {
              for (let n = 1; n < d; n++) {
                if (H.gcd(n, d) === 1) cands.push([w, n, d, m]);
              }
            }
          }
        }
      }
      const [w, n, d, m] = R.pick(cands);
      const imp = w * d + n;
      const valTex = redTex(imp * m, d);
      const answer = Math.floor((imp * m) / d) + 1;
      return {
        question: '□ 안에 들어갈 수 있는 자연수 중에서 가장 작은 수를 구하세요.',
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'box',
            lines: [`M(${w},${n},${d}) × ${m} < [□]`],
            align: 'center',
            rounded: true
          }
        },
        answer,
        solution: `$${w}\\frac{${n}}{${d}} \\times ${m} = ${valTex}$이므로 $${valTex} < \\text{□}$를 만족하는 가장 작은 자연수는 $${answer}$이다.`
      };
    }
  });

  // 묶음 14 (문항 35) - 2단계
  T.push({
    id: 'w52516',
    name: '원 그림을 보고 (진분수)×(자연수)의 자연수 결과 구하기',
    pages: [35],
    level: 2,
    gen(R) {
      const pairs = [
        [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6]
      ];
      const [num, den] = R.pick(pairs);
      const mult = den;
      const answer = num;
      const color = R.pick(['노랑', '분홍', '파랑', '초록', '보라']);
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawFracMulModelE180H',
          input: {
            mode: 'circleMul',
            num,
            den,
            mult,
            color,
            eq: `F(${num},${den}) × ${mult} = [□]`
          }
        },
        answer,
        solution: `$\\frac{${num}}{${den}}$이 $${mult}$개이면 $\\frac{${num * mult}}{${den}} = ${answer}$이다.`
      };
    }
  });

  // 묶음 15 (문항 36) - 3단계
  T.push({
    id: 'w52517',
    name: '원 그림을 보고 (진분수)×(자연수)의 대분수 결과 구하기',
    pages: [36],
    level: 3,
    gen(R) {
      const cands = [
        [3, 8, 3], [5, 8, 2], [5, 8, 3], [3, 7, 3], [4, 7, 2], [3, 5, 2], [3, 5, 3], [2, 5, 3], [5, 6, 2]
      ];
      const [num, den, mult] = R.pick(cands);
      const ansTex = redTex(num * mult, den);
      const g = H.gcd(num * mult, den);
      const rNum = (num * mult) / g, rDen = den / g;
      const w = Math.floor(rNum / rDen), rem = rNum % rDen;
      const correct = `$${w}$, $${rem}$, $${rDen}$`;
      const wrongs = [
        `$${w}$, $${rem + 1}$, $${rDen}$`,
        `$${w + 1}$, $${rem}$, $${rDen}$`,
        `$${w}$, $${rDen}$, $${rem}$`,
        `$${rem}$, $${w}$, $${rDen}$`,
        `$${w}$, $${rem}$, $${rDen + 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const color = R.pick(['보라', '파랑', '분홍', '초록', '노랑']);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.(단, 기약분수로 나타냅니다.)',
        figure: {
          tool: 'drawFracMulModelE180H',
          input: {
            mode: 'circleMul',
            num,
            den,
            mult,
            color,
            eq: `F(${num},${den}) × ${mult} = M([㉠],[㉡],[㉢])`
          }
        },
        choices,
        answer,
        solution: `$\\frac{${num}}{${den}} \\times ${mult} = ${ansTex}$이므로 ㉠은 $${w}$, ㉡은 $${rem}$, ㉢은 $${rDen}$이다.`
      };
    }
  });

  // 묶음 16 (문항 37, 38) - 4단계
  T.push({
    id: 'w52518',
    name: '(단위분수)×(자연수)를 두 가지 방법으로 계산하기',
    pages: [37, 38],
    level: 4,
    gen(R) {
      const cands = [];
      for (let den = 4; den <= 15; den++) for (let mult = 2; mult <= 6; mult++) { const g = H.gcd(den, mult); if (g >= 2 && den / g >= 2 && mult < den) cands.push({ den, mult }); }
      const { den, mult } = R.pick(cands);
      const g = H.gcd(den, mult);
      const rNum = mult / g, rDen = den / g;
      const correct = `$${mult}$, $${rNum}$, $${rNum}$, $${rNum}$`;
      const wrongs = [
        `$${mult}$, $${rDen}$, $${rNum}$, $${rNum}$`,
        `$${rNum}$, $${mult}$, $${rNum}$, $${rNum}$`,
        `$${mult}$, $${rNum}$, $${mult}$, $${mult}$`,
        `$${den}$, $${rNum}$, $${rNum}$, $${rNum}$`,
        `$${mult}$, $${rNum + 1}$, $${rNum + 1}$, $${rNum + 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `다음은 $\\frac{1}{${den}} \\times ${mult}$${H.josa(mult, '을를')} 두 가지 방법으로 계산한 것입니다. 그림을 보고 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracModelCalcw525',
          input: { mode: 'unitPies', den, mult, rNum, rDen }
        },
        choices,
        answer,
        solution: `방법1에서 $\\frac{1}{${den}}$을 $${mult}$번 더하면 $\\frac{${mult}}{${den}} = \\frac{${rNum}}{${rDen}}$이고, 방법2에서 먼저 약분하여 계산해도 $\\frac{1 \\times ${rNum}}{${rDen}} = \\frac{${rNum}}{${rDen}}$이므로 ㉠ $${mult}$, ㉡ $${rNum}$, ㉢ $${rNum}$, ㉣ $${rNum}$이다.`
      };
    }
  });

  // 묶음 17 (문항 39, 40) - 2단계
  T.push({
    id: 'w52519',
    name: '상자 안의 두 수의 곱 구하기',
    pages: [39, 40],
    level: 2,
    gen(R) {
      const cands = [];
      for (let d = 5; d <= 15; d++) {
        for (let n = 2; n < d; n++) {
          if (H.gcd(n, d) !== 1) continue;
          for (let m = 2; m <= 9; m++) {
            if ((n * m) % d !== 0 && n * m > d) cands.push([n, d, m]);
          }
        }
      }
      const [num, den, mult] = R.pick(cands);
      const ansTex = redTex(num * mult, den);
      const g = H.gcd(den, mult);
      const wrongs = [
        `$${redTex(num * mult + g, den)}$`,
        `$${redTex(Math.max(1, num * mult - g), den)}$`,
        `$${redTex((num + 1) * mult, den)}$`,
        `$\\frac{${(num * mult) / g}}{${den / g}}$`,
        `$${redTex(num * (mult + 1), den)}$`
      ];
      const { choices, answer } = H.choices(R, `$${ansTex}$`, wrongs);
      return {
        question: '두 수의 곱을 고르세요.',
        figure: {
          tool: 'drawFracBoxE181H',
          input: {
            lines: [`F(${num},${den})`, `${mult}`],
            cols: 2,
            align: 'center'
          }
        },
        choices,
        answer,
        solution: `$\\frac{${num}}{${den}} \\times ${mult} = ${ansTex}$이다.`
      };
    }
  });

  // 묶음 18 (문항 41, 42) - 3단계
  T.push({
    id: 'w52520',
    name: '(진분수)×(자연수)와 계산 결과가 다른 것 찾기',
    pages: [41, 42],
    level: 3,
    gen(R) {
      const cands = [];
      for (let d = 5; d <= 12; d++) {
        for (let n = 2; n < d; n++) {
          if (H.gcd(n, d) !== 1) continue;
          for (let m = 2; m <= 5; m++) {
            if (n * m > d && (n * m) % d !== 0) cands.push([n, d, m]);
          }
        }
      }
      const [num, den, mult] = R.pick(cands);
      const sumExpr = Array(mult).fill(`\\frac{${num}}{${den}}`).join(' + ');
      const same1 = `$\\frac{${num * mult}}{${den}}$`;
      const same2 = `$${sumExpr}$`;
      const same3 = `$\\frac{${num} \\times ${mult}}{${den}}$`;
      const same4 = `$${redTex(num * mult, den)}$`;
      const diffKind = (num === 2 && mult === 2) ? 1 : R.int(0, 2);
      let diff;
      if (diffKind === 0) diff = `$\\frac{${num} + ${mult}}{${den}}$`;
      else if (diffKind === 1) diff = `$${mult}\\frac{${num}}{${den}}$`;
      else diff = `$\\frac{${num} \\times ${mult}}{${den} \\times ${mult}}$`;

      const sames = [...new Set([same1, same2, same3, same4, `$${mult} \\times \\frac{${num}}{${den}}$`])].slice(0, 4);
      const at = R.int(0, 4); const choices = R.shuffle(sames); choices.splice(at, 0, diff); const answer = at + 1;
      return {
        question: `$\\frac{${num}}{${den}} \\times ${mult}$${H.josa(mult, '과와')} 계산 결과가 다른 것은 어느 것인지 고르세요.`,
        choices,
        answer,
        solution: `$\\frac{${num}}{${den}} \\times ${mult} = ${sumExpr} = \\frac{${num} \\times ${mult}}{${den}} = \\frac{${num * mult}}{${den}} = ${redTex(num * mult, den)}$이므로 계산 결과가 다른 것은 ${diff}이다.`
      };
    }
  });

  // 묶음 19 (문항 43) - 3단계
  T.push({
    id: 'w52521',
    name: '직사각형 그림을 보고 (대분수)×(자연수) 계산하기',
    pages: [43],
    level: 3,
    gen(R) {
      const cands = [];
      for (let den = 3; den <= 12; den++) for (let num = 1; num < den; num++) for (const mult of [2, 3]) if (H.gcd(num, den) === 1 && num * mult < den) cands.push({ den, num, mult });
      const { den, num, mult } = R.pick(cands);
      const a1 = mult, a2 = num * mult;
      const correct = `$${a1}$, $${a2}$`;
      const wrongs = [
        `$${a2}$, $${a1}$`,
        `$${a1}$, $${num}$`,
        `$${a1 + 1}$, $${a2}$`,
        `$${a1}$, $${a2 + 1}$`,
        `$1$, $${a2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 색칠한 부분은 얼마인지 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracModelCalcw525',
          input: { mode: 'combineRects', den, num, mult }
        },
        choices,
        answer,
        solution: `$1\\frac{${num}}{${den}} \\times ${mult} = ${a1}\\frac{${a2}}{${den}}$이므로 ㉠은 $${a1}$, ㉡은 $${a2}$이다.`
      };
    }
  });

  // 묶음 20 (문항 44) - 4단계
  T.push({
    id: 'w52522',
    name: '상자 안의 (대분수)×(자연수) 계산하기 (4단계)',
    pages: [44],
    level: 4,
    gen(R) {
      const cands = [];
      for (let d = 4; d <= 12; d++) {
        for (let k = 2; k <= 4; k++) {
          const m = d * k;
          for (let w = 2; w <= 6; w++) {
            for (let n = 1; n < d; n++) {
              if (H.gcd(n, d) === 1) cands.push([w, n, d, m]);
            }
          }
        }
      }
      const [w, n, d, m] = R.pick(cands);
      const imp = w * d + n;
      const answer = (imp * m) / d;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'box',
            lines: [`M(${w},${n},${d}) × ${m}`],
            align: 'center'
          }
        },
        answer,
        solution: `$${w}\\frac{${n}}{${d}} \\times ${m} = \\frac{${imp}}{${d}} \\times ${m} = ${answer}$이다.`
      };
    }
  });

  // 묶음 21 (문항 45) - 3단계
  T.push({
    id: 'w52523',
    name: '(대분수)×(자연수) 계산하기 (3단계)',
    pages: [45],
    level: 3,
    gen(R) {
      const cands = [];
      for (let d = 4; d <= 12; d++) {
        for (let m = 3; m <= 9; m++) {
          if (H.gcd(d, m) === 1) {
            for (let w = 2; w <= 5; w++) {
              for (let n = 1; n < d; n++) {
                if (H.gcd(n, d) === 1) cands.push([w, n, d, m]);
              }
            }
          }
        }
      }
      const [w, n, d, m] = R.pick(cands);
      const imp = w * d + n;
      const ansTex = redTex(imp * m, d);
      const wrongs = [
        `$${redTex(imp * m + 1, d)}$`,
        `$${redTex(imp * m - 1, d)}$`,
        `$${redTex(w * d + n * m, d)}$`,
        `$${redTex((imp + 1) * m, d)}$`,
        `$${redTex(imp * (m + 1), d)}$`
      ];
      const { choices, answer } = H.choices(R, `$${ansTex}$`, wrongs);
      return {
        question: '다음을 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'box',
            lines: [`M(${w},${n},${d}) × ${m}`],
            align: 'center',
            noBorder: true
          }
        },
        choices,
        answer,
        solution: `$${w}\\frac{${n}}{${d}} \\times ${m} = \\frac{${imp}}{${d}} \\times ${m} = \\frac{${imp * m}}{${d}} = ${ansTex}$이다.`
      };
    }
  });

  // 묶음 22 (문항 46) - 3단계
  T.push({
    id: 'w52524',
    name: '물결 상자에서 (대분수)×(자연수) 계산하기',
    pages: [46],
    level: 3,
    gen(R) {
      const cands = [];
      for (let d = 4; d <= 15; d++) {
        for (let m = 3; m <= 12; m++) {
          if (H.gcd(d, m) >= 2 && m % d !== 0) {
            for (let w = 1; w <= 4; w++) {
              for (let n = 1; n < d; n++) {
                if (H.gcd(n, d) === 1) cands.push([w, n, d, m]);
              }
            }
          }
        }
      }
      const [w, n, d, m] = R.pick(cands);
      const imp = w * d + n;
      const ansTex = redTex(imp * m, d);
      const g = H.gcd(d, m);
      const wrongs = [
        `$${redTex(imp * m + g, d)}$`,
        `$${redTex(Math.max(1, imp * m - g), d)}$`,
        `$${redTex(w * d + n * m, d)}$`,
        `$${redTex((imp + 1) * m, d)}$`,
        `$\\frac{${(imp * m) / g}}{${d / g}}$`
      ];
      const { choices, answer } = H.choices(R, `$${ansTex}$`, wrongs);
      return {
        question: '㉠에 알맞은 수를 고르세요.',
        figure: {
          tool: 'drawFracMulModelE180H',
          input: {
            mode: 'flow',
            style: 'wave',
            left: `M(${w},${n},${d})`,
            op: `× ${m}`,
            right: '[㉠]',
            colorL: R.pick(['초록', '파랑', '분홍', '노랑'])
          }
        },
        choices,
        answer,
        solution: `$${w}\\frac{${n}}{${d}} \\times ${m} = \\frac{${imp}}{${d}} \\times ${m} = ${ansTex}$이다.`
      };
    }
  });

  // 묶음 23 (문항 47) - 2단계
  T.push({
    id: 'w52525',
    name: '화살표 연산에서 (대분수)×(자연수) 계산하기',
    pages: [47],
    level: 2,
    gen(R) {
      const cands = [];
      for (let d = 4; d <= 12; d++) {
        for (let m = 2; m <= 6; m++) {
          for (let w = 1; w <= 3; w++) {
            for (let n = 1; n < d; n++) {
              if (H.gcd(n, d) === 1 && ((w * d + n) * m) % d !== 0) {
                cands.push([w, n, d, m]);
              }
            }
          }
        }
      }
      const [w, n, d, m] = R.pick(cands);
      const imp = w * d + n;
      const ansTex = redTex(imp * m, d);
      const g = H.gcd(d, m);
      const wrongs = [
        `$${redTex(imp * m + g, d)}$`,
        `$${redTex(Math.max(1, imp * m - g), d)}$`,
        `$${redTex(w * d + n * m, d)}$`,
        `$${redTex((imp + 1) * m, d)}$`,
        `$\\frac{${(imp * m) / g}}{${d / g}}$`
      ];
      const { choices, answer } = H.choices(R, `$${ansTex}$`, wrongs);
      return {
        question: '㉠에 알맞은 수를 고르세요.',
        figure: {
          tool: 'drawFracMulModelE180H',
          input: {
            mode: 'flow',
            style: 'arc',
            left: `M(${w},${n},${d})`,
            op: `× ${m}`,
            right: '[㉠]',
            colorL: R.pick(['초록', '파랑', '분홍', '노랑'])
          }
        },
        choices,
        answer,
        solution: `$${w}\\frac{${n}}{${d}} \\times ${m} = \\frac{${imp}}{${d}} \\times ${m} = ${ansTex}$이다.`
      };
    }
  });

  // 묶음 24 (문항 48, 49) - 3단계
  T.push({
    id: 'w52526',
    name: '묶음 그림을 보고 (자연수)×(진분수) 빈칸 채우기',
    pages: [48, 49],
    level: 3,
    gen(R) {
      const cands = [];
      for (const den of [4, 5, 6]) {
        for (let per = 3; per <= 7; per++) {
          const total = den * per;
          for (let num = 2; num < den; num++) {
            if (H.gcd(num, den) === 1) cands.push({ total, num, den });
          }
        }
      }
      const { total, num, den } = R.pick(cands);
      const a1 = total / den, a2 = num, a3 = a1 * num;
      const correct = `$${a1}$, $${a2}$, $${a3}$`;
      const wrongs = [
        `$${a2}$, $${a1}$, $${a3}$`,
        `$${a1}$, $${den}$, $${a1 * den}$`,
        `$${a1 + 1}$, $${a2}$, $${(a1 + 1) * a2}$`,
        `$${a1}$, $${a2}$, $${a3 + a1}$`,
        `$${den}$, $${a2}$, $${den * a2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracModelCalcw525',
          input: { mode: 'groupItems', total, num, den }
        },
        choices,
        answer,
        solution: `$${total}$의 $\\frac{1}{${den}}$은 $${a1}$이므로 $${total} \\times \\frac{${num}}{${den}} = ${a1} \\times ${num} = ${a3}$이다. 따라서 ㉠은 $${a1}$, ㉡은 $${a2}$, ㉢은 $${a3}$이다.`
      };
    }
  });

  // 묶음 25 (문항 50, 51, 52, 53, 54, 55, 56, 57) - 2단계
  T.push({
    id: 'w52527',
    name: '(자연수)×(분수) 계산하기',
    pages: [50, 51, 52, 53, 54, 55, 56, 57],
    level: 2,
    gen(R) {
      const isMixed = R.int(0, 1) === 1;
      const cands = [];
      for (let d = 2; d <= 12; d++) {
        for (let m = 4; m <= 35; m++) {
          if (H.gcd(d, m) >= 2) {
            for (let n = 1; n < d; n++) {
              if (H.gcd(n, d) === 1) {
                const w = isMixed ? R.int(1, 3) : 0;
                cands.push([m, w, n, d]);
              }
            }
          }
        }
      }
      const [m, w, n, d] = R.pick(cands);
      const imp = w * d + n;
      const ansTex = redTex(m * imp, d);
      const g = H.gcd(d, m);
      const fStr = w > 0 ? `M(${w},${n},${d})` : `F(${n},${d})`;
      const fTex = w > 0 ? `${w}\\frac{${n}}{${d}}` : `\\frac{${n}}{${d}}`;
      const wrongs = [
        `$${redTex(m * imp + g, d)}$`,
        `$${redTex(Math.max(1, m * imp - g), d)}$`,
        `$${redTex(m * (imp + 1), d)}$`,
        `$${redTex((m + 1) * imp, d)}$`,
        `$${redTex(m * imp + d, d)}$`
      ];
      const { choices, answer } = H.choices(R, `$${ansTex}$`, wrongs);
      return {
        question: '다음을 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracMulEqE180H',
          input: {
            mode: 'box',
            lines: [`${m} × ${fStr}`],
            align: 'center',
            noBorder: true
          }
        },
        choices,
        answer,
        solution: w > 0 ? `$${m} \\times ${fTex} = ${m} \\times \\frac{${imp}}{${d}} = ${ansTex}$이다.` : `$${m} \\times ${fTex} = \\frac{${m} \\times ${n}}{${d}} = ${ansTex}$이다.`
      };
    }
  });

  return {
    unit: 'w525',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w525',e)}}
