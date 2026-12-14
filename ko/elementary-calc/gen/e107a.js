// ---- e107a
if(!CALLS['e107a']){CALLS['e107a']=1;try{
/** drawMergeSplit10e107a(input) : 10을 이용한 모으기와 가르기 도식(선택적으로 왼쪽에 10칸 배열판 2쌍 포함)을 그린다 (1, 2, 3, 4쪽)
 *  input: { a:7, b:4, labels:['㉠','㉡','㉢'], showFrames:true } */
function drawMergeSplit10e107a(input) {
  const a = Number(input.a), b = Number(input.b);
  const labels = input.labels || ['㉠', '㉡', '㉢'];
  const showFrames = !!input.showFrames;
  const W = showFrames ? 340 : 210;
  const H = 120;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  function frame(x, y, c1, c2, hi) {
    let g = '';
    if (hi) {
      g += `<rect x="${x - 3}" y="${y - 3}" width="76" height="34" rx="4" fill="#AEDDCF" opacity="0.5"/>`;
    }
    g += `<rect x="${x}" y="${y}" width="70" height="28" fill="#FFFFFF" stroke="#176E5C" stroke-width="1"/>`;
    for (let i = 1; i < 5; i++) {
      g += `<line x1="${x + i * 14}" y1="${y}" x2="${x + i * 14}" y2="${y + 28}" stroke="#176E5C" stroke-width="0.8"/>`;
    }
    g += `<line x1="${x}" y1="${y + 14}" x2="${x + 70}" y2="${y + 14}" stroke="#176E5C" stroke-width="0.8"/>`;
    for (let i = 0; i < 10; i++) {
      const cx = x + (i % 5) * 14 + 7;
      const cy = y + Math.floor(i / 5) * 14 + 7;
      if (i < c1) {
        g += `<circle cx="${cx}" cy="${cy}" r="4.5" fill="#E2553A" stroke="#1B3A5B" stroke-width="0.8"/>`;
      } else if (i < c1 + c2) {
        g += `<circle cx="${cx}" cy="${cy}" r="4.5" fill="#ED764B" stroke="#1B3A5B" stroke-width="0.8"/>`;
      }
    }
    return g;
  }

  if (showFrames) {
    s += frame(10, 14, a, 0, false);
    s += frame(88, 14, 0, b, false);
    s += `<path d="M 84 46 L 84 56 M 80 52 L 84 56 L 88 52" fill="none" stroke="#ED764B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += frame(10, 64, a, 10 - a, true);
    s += frame(88, 64, 0, a + b - 10, false);
  }

  const dx = showFrames ? 174 : 20;
  function box(x, y, txt, isBlank) {
    const fill = isBlank ? '#FFFFFF' : '#D9F0E9';
    const col = isBlank ? '#E2553A' : '#1B3A5B';
    return `<rect x="${x}" y="${y}" width="34" height="28" rx="5" fill="${fill}" stroke="#176E5C" stroke-width="1.5"/>` +
           `<text x="${x + 17}" y="${y + 20}" font-family="sans-serif" font-size="16" font-weight="bold" fill="${col}" text-anchor="middle">${txt}</text>`;
  }
  function arrow(x1, y1, x2, y2) {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const h1x = (x2 - 5 * Math.cos(ang - 0.5)).toFixed(1), h1y = (y2 - 5 * Math.sin(ang - 0.5)).toFixed(1);
    const h2x = (x2 - 5 * Math.cos(ang + 0.5)).toFixed(1), h2y = (y2 - 5 * Math.sin(ang + 0.5)).toFixed(1);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#176E5C" stroke-width="1.3"/>` +
           `<path d="M ${h1x} ${h1y} L ${x2} ${y2} L ${h2x} ${h2y}" fill="none" stroke="#176E5C" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  s += box(dx, 14, String(a), false);
  s += box(dx + 44, 14, String(b), false);
  s += arrow(dx + 17, 42, dx + 34, 62);
  s += arrow(dx + 61, 42, dx + 44, 62);
  s += box(dx + 22, 64, labels[0], true);

  s += `<path d="M ${dx + 56} 78 C ${dx + 82} 78, ${dx + 72} 28, ${dx + 100} 28" fill="none" stroke="#ED764B" stroke-width="1.6"/>`;
  s += `<path d="M ${dx + 96} 24 L ${dx + 101} 28 L ${dx + 96} 32" fill="none" stroke="#ED764B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`;

  s += box(dx + 104, 14, labels[1], true);
  s += arrow(dx + 121, 42, dx + 104, 62);
  s += arrow(dx + 121, 42, dx + 138, 62);
  s += box(dx + 82, 64, '10', false);
  s += box(dx + 126, 64, labels[2], true);

  s += `</svg>`;
  return s;
}

/** drawAddMake10Stepse107a(input) : 10을 만들어 더하는 위아래 묶음 그림과 가르기 덧셈식을 그린다 (5, 7쪽)
 *  input: { a:7, b:6, split:'right'|'left', kind:'spade'|'ball'|'star'|'heart', blank:'□' } */
function drawAddMake10Stepse107a(input) {
  const a = Number(input.a), b = Number(input.b);
  const split = input.split || 'right';
  const kind = input.kind || 'ball';
  const blank = input.blank || '□';
  const W = 280, H = 195;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  function icon(cx, cy, c) {
    const fill = c === 1 ? '#176E5C' : '#ED764B';
    if (kind === 'star') {
      const pts = [];
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 6.5 : 3;
        const ang = -Math.PI / 2 + (i * Math.PI) / 5;
        pts.push(`${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`);
      }
      return `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="#1B3A5B" stroke-width="0.7"/>`;
    }
    if (kind === 'heart') {
      return `<path d="M ${cx} ${cy + 5.5} C ${cx - 8} ${cy + 1}, ${cx - 7} ${cy - 6}, ${cx} ${cy - 2} C ${cx + 7} ${cy - 6}, ${cx + 8} ${cy + 1}, ${cx} ${cy + 5.5} Z" fill="${fill}" stroke="#1B3A5B" stroke-width="0.7"/>`;
    }
    if (kind === 'spade') {
      return `<path d="M ${cx} ${cy - 6} C ${cx - 7} ${cy - 1}, ${cx - 6} ${cy + 4}, ${cx - 1.5} ${cy + 3} L ${cx - 3} ${cy + 6} L ${cx + 3} ${cy + 6} L ${cx + 1.5} ${cy + 3} C ${cx + 6} ${cy + 4}, ${cx + 7} ${cy - 1}, ${cx} ${cy - 6} Z" fill="${fill}" stroke="#1B3A5B" stroke-width="0.7"/>`;
    }
    return `<circle cx="${cx}" cy="${cy}" r="5.8" fill="${fill}" stroke="#1B3A5B" stroke-width="0.8"/>`;
  }

  function rowBox(y, leftItems, rightItems) {
    let g = `<rect x="12" y="${y}" width="256" height="32" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.3"/>`;
    const total = leftItems.length + rightItems.length;
    const step = 16;
    const w1 = leftItems.length * step + 10;
    const w2 = rightItems.length * step + 10;
    const gap = 8;
    const startX = 140 - (w1 + w2 + gap) / 2;
    g += `<rect x="${startX}" y="${y + 4}" width="${w1}" height="24" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1"/>`;
    for (let i = 0; i < leftItems.length; i++) {
      g += icon(startX + 5 + i * step + step / 2, y + 16, leftItems[i]);
    }
    const x2 = startX + w1 + gap;
    g += `<rect x="${x2}" y="${y + 4}" width="${w2}" height="24" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1"/>`;
    for (let i = 0; i < rightItems.length; i++) {
      g += icon(x2 + 5 + i * step + step / 2, y + 16, rightItems[i]);
    }
    return g;
  }

  const top1 = Array(a).fill(1);
  const top2 = Array(b).fill(2);
  let bot1, bot2;
  if (split === 'right') {
    const need = 10 - a;
    bot1 = Array(a).fill(1).concat(Array(need).fill(2));
    bot2 = Array(b - need).fill(2);
  } else {
    const need = 10 - b;
    bot1 = Array(a - need).fill(1);
    bot2 = Array(need).fill(1).concat(Array(b).fill(2));
  }

  s += rowBox(10, top1, top2);
  s += `<path d="M 140 45 L 140 55 M 136 51 L 140 55 L 144 51" fill="none" stroke="#ED764B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += rowBox(58, bot1, bot2);

  if (split === 'right') {
    const s1 = 10 - a, s2 = b - s1;
    s += `<text x="100" y="114" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${a}</text>`;
    s += `<text x="120" y="114" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">+</text>`;
    s += `<text x="140" y="114" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${b}</text>`;

    s += `<line x1="140" y1="119" x2="125" y2="144" stroke="#176E5C" stroke-width="1.3"/>`;
    s += `<line x1="140" y1="119" x2="160" y2="144" stroke="#176E5C" stroke-width="1.3"/>`;

    s += `<rect x="73" y="145" width="62" height="24" rx="10" fill="#AEDDCF" stroke="#ED764B" stroke-width="1.3"/>`;
    s += `<text x="85" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${a}</text>`;
    s += `<text x="104" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">+</text>`;
    s += `<text x="123" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${s1}</text>`;
    s += `<text x="144" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">+</text>`;
    s += `<text x="162" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${s2}</text>`;
    s += `<text x="180" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">=</text>`;
    s += `<rect x="192" y="141" width="34" height="30" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="209" y="162" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${blank}</text>`;
  } else {
    const s2 = 10 - b, s1 = a - s2;
    s += `<text x="95" y="114" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${a}</text>`;
    s += `<text x="118" y="114" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">+</text>`;
    s += `<text x="141" y="114" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${b}</text>`;

    s += `<line x1="95" y1="119" x2="77" y2="144" stroke="#176E5C" stroke-width="1.3"/>`;
    s += `<line x1="95" y1="119" x2="113" y2="144" stroke="#176E5C" stroke-width="1.3"/>`;

    s += `<rect x="103" y="145" width="62" height="24" rx="10" fill="#AEDDCF" stroke="#ED764B" stroke-width="1.3"/>`;
    s += `<text x="75" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${s1}</text>`;
    s += `<text x="94" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">+</text>`;
    s += `<text x="115" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${s2}</text>`;
    s += `<text x="134" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">+</text>`;
    s += `<text x="153" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${b}</text>`;
    s += `<text x="176" y="163" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">=</text>`;
    s += `<rect x="188" y="141" width="34" height="30" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="205" y="162" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${blank}</text>`;
  }

  s += `</svg>`;
  return s;
}

/** drawSubMake10Stepse107a(input) : 10을 이용한 두 가지 뺄셈(덜어내기/지우기) 그림과 가르기 뺄셈식을 그린다 (11, 13쪽)
 *  input: { a:12, b:5, method:'subSplit'|'minuendSplit', style:'box'|'row', kind:'ball'|'heart'|'star', labels:['㉠','㉡'] } */
function drawSubMake10Stepse107a(input) {
  const a = Number(input.a), b = Number(input.b);
  const ones = a - 10;
  const method = input.method || 'subSplit';
  const style = input.style || 'box';
  const kind = input.kind || 'ball';
  const labels = input.labels || ['㉠', '㉡'];
  const W = 280, H = 225;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  function icon(cx, cy, crossed) {
    let g = '';
    if (kind === 'star') {
      const pts = [];
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 6 : 2.8;
        const ang = -Math.PI / 2 + (i * Math.PI) / 5;
        pts.push(`${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`);
      }
      g += `<polygon points="${pts.join(' ')}" fill="#ED764B" stroke="#1B3A5B" stroke-width="0.7"/>`;
    } else if (kind === 'heart') {
      g += `<path d="M ${cx} ${cy + 5} C ${cx - 7.5} ${cy + 1}, ${cx - 6.5} ${cy - 5.5}, ${cx} ${cy - 2} C ${cx + 6.5} ${cy - 5.5}, ${cx + 7.5} ${cy + 1}, ${cx} ${cy + 5} Z" fill="#ED764B" stroke="#1B3A5B" stroke-width="0.7"/>`;
    } else {
      g += `<circle cx="${cx}" cy="${cy}" r="5.2" fill="#ED764B" stroke="#1B3A5B" stroke-width="0.8"/>`;
    }
    if (crossed) {
      g += `<line x1="${cx - 6}" y1="${cy + 6}" x2="${cx + 6}" y2="${cy - 6}" stroke="#E2553A" stroke-width="1.8"/>`;
    }
    return g;
  }

  if (style === 'box') {
    if (method === 'subSplit') {
      const rem2 = b - ones;
      s += `<rect x="46" y="14" width="96" height="38" rx="5" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.2"/>`;
      for (let i = 0; i < 10; i++) {
        const cx = 57 + (i % 5) * 18;
        const cy = 24 + Math.floor(i / 5) * 17;
        s += icon(cx, cy, false);
      }
      const wRight = Math.max(2, Math.ceil(ones / 2)) * 18 + 10;
      s += `<rect x="152" y="14" width="${wRight}" height="38" rx="5" fill="#FFFFFF" stroke="#E2553A" stroke-width="1.3"/>`;
      for (let i = 0; i < ones; i++) {
        const cx = 163 + Math.floor(i / 2) * 18;
        const cy = 24 + (i % 2) * 17;
        s += icon(cx, cy, false);
      }
      s += `<path d="M ${152 + wRight / 2} 14 Q ${162 + wRight / 2} 4, ${176 + wRight / 2} 7" fill="none" stroke="#1B3A5B" stroke-width="1.4"/>`;
      s += `<path d="M ${172 + wRight / 2} 4 L ${177 + wRight / 2} 7 L ${172 + wRight / 2} 10" fill="none" stroke="#1B3A5B" stroke-width="1.4"/>`;

      s += `<rect x="46" y="62" width="96" height="38" rx="5" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.2"/>`;
      for (let i = 0; i < 10; i++) {
        const col = Math.floor(i / 2);
        const row = i % 2;
        const cx = 57 + col * 18;
        const cy = 72 + row * 17;
        s += icon(cx, cy, false);
      }
      if (rem2 > 0) {
        const selected = [];
        for (let i = 10 - rem2; i < 10; i++) {
          const cx = 57 + Math.floor(i / 2) * 18;
          const cy = 72 + (i % 2) * 17;
          selected.push(cx);
          s += `<rect x="${cx - 8}" y="${cy - 8}" width="16" height="16" rx="4" fill="none" stroke="#E2553A" stroke-width="1.4"/>`;
        }
        const groupCx = selected.reduce((sum, x) => sum + x, 0) / selected.length;
        s += `<path d="M ${groupCx} 65 Q ${groupCx + 10} 54, ${groupCx + 22} 57" fill="none" stroke="#1B3A5B" stroke-width="1.4"/>`;
        s += `<path d="M ${groupCx + 18} 54 L ${groupCx + 23} 57 L ${groupCx + 18} 60" fill="none" stroke="#1B3A5B" stroke-width="1.4"/>`;
      }
    } else {
      const remFrom10 = 10 - b;
      s += `<rect x="46" y="14" width="96" height="38" rx="5" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.2"/>`;
      for (let i = 0; i < 10; i++) {
        const cx = 57 + (i % 5) * 18;
        const cy = 24 + Math.floor(i / 5) * 17;
        s += icon(cx, cy, false);
      }
      s += `<rect x="49" y="17" width="74" height="32" rx="4" fill="none" stroke="#E2553A" stroke-width="1.4"/>`;
      s += `<path d="M 86 17 Q 96 5, 112 8" fill="none" stroke="#1B3A5B" stroke-width="1.4"/>`;
      s += `<path d="M 108 5 L 113 8 L 108 11" fill="none" stroke="#1B3A5B" stroke-width="1.4"/>`;
      for (let i = 0; i < ones; i++) {
        const cx = 160 + Math.floor(i / 2) * 18;
        const cy = 24 + (i % 2) * 17;
        s += icon(cx, cy, false);
      }

      s += `<rect x="46" y="62" width="96" height="38" rx="5" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.2"/>`;
      for (let i = 0; i < remFrom10; i++) {
        const cx = 129 - Math.floor(i / 2) * 18;
        const cy = 89 - (i % 2) * 17;
        s += icon(cx, cy, false);
      }
      for (let i = 0; i < ones; i++) {
        const cx = 160 + Math.floor(i / 2) * 18;
        const cy = 72 + (i % 2) * 17;
        s += icon(cx, cy, false);
      }
    }
  } else {
    const step = 15.5;
    s += `<rect x="12" y="12" width="256" height="30" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.2"/>`;
    for (let i = 0; i < 10; i++) {
      const crossed = method === 'minuendSplit' ? (i >= 10 - b) : false;
      s += icon(25 + i * step, 27, crossed);
    }
    for (let i = 0; i < ones; i++) {
      const crossed = method === 'subSplit' ? true : false;
      s += icon(192 + i * step, 27, crossed);
    }
    s += `<path d="M 140 45 L 140 55 M 136 51 L 140 55 L 144 51" fill="none" stroke="#ED764B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<rect x="12" y="58" width="256" height="30" rx="6" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.2"/>`;
    if (method === 'subSplit') {
      const rem2 = b - ones;
      for (let i = 0; i < 10; i++) {
        s += icon(25 + i * step, 73, i >= 10 - rem2);
      }
    } else {
      const rem10 = 10 - b;
      for (let i = 0; i < rem10; i++) {
        s += icon(25 + i * step, 73, false);
      }
      for (let i = 0; i < ones; i++) {
        s += icon(192 + i * step, 73, false);
      }
    }
  }

  if (method === 'subSplit') {
    const s1 = ones, s2 = b - ones;
    s += `<text x="115" y="120" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${a}</text>`;
    s += `<text x="137" y="120" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">−</text>`;
    s += `<text x="155" y="120" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${b}</text>`;

    s += `<line x1="155" y1="124" x2="140" y2="143" stroke="#176E5C" stroke-width="1.3"/>`;
    s += `<line x1="155" y1="124" x2="173" y2="143" stroke="#176E5C" stroke-width="1.3"/>`;

    s += `<text x="98" y="160" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${a}</text>`;
    s += `<text x="119" y="160" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">−</text>`;
    s += `<text x="138" y="160" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${s1}</text>`;
    s += `<text x="156" y="160" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">−</text>`;
    s += `<text x="174" y="160" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${s2}</text>`;

    s += `<line x1="100" y1="165" x2="118" y2="184" stroke="#176E5C" stroke-width="1.3"/>`;
    s += `<line x1="136" y1="165" x2="118" y2="184" stroke="#176E5C" stroke-width="1.3"/>`;

    s += `<rect x="101" y="186" width="34" height="30" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="118" y="207" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${labels[0]}</text>`;
    s += `<text x="148" y="207" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">−</text>`;
    s += `<text x="166" y="207" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${s2}</text>`;
    s += `<text x="184" y="207" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">=</text>`;
    s += `<rect x="196" y="186" width="34" height="30" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="213" y="207" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${labels[1]}</text>`;
  } else {
    s += `<text x="118" y="120" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${a}</text>`;
    s += `<text x="140" y="120" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">−</text>`;
    s += `<text x="158" y="120" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${b}</text>`;

    s += `<line x1="118" y1="124" x2="98" y2="143" stroke="#176E5C" stroke-width="1.3"/>`;
    s += `<line x1="118" y1="124" x2="173" y2="143" stroke="#176E5C" stroke-width="1.3"/>`;

    s += `<text x="98" y="160" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">10</text>`;
    s += `<text x="119" y="160" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">−</text>`;
    s += `<text x="138" y="160" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${b}</text>`;
    s += `<text x="156" y="160" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">+</text>`;
    s += `<text x="174" y="160" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${ones}</text>`;

    s += `<line x1="100" y1="165" x2="118" y2="184" stroke="#176E5C" stroke-width="1.3"/>`;
    s += `<line x1="136" y1="165" x2="118" y2="184" stroke="#176E5C" stroke-width="1.3"/>`;

    s += `<rect x="101" y="186" width="34" height="30" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="118" y="207" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${labels[0]}</text>`;
    s += `<text x="148" y="207" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">+</text>`;
    s += `<text x="166" y="207" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${ones}</text>`;
    s += `<text x="184" y="207" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">=</text>`;
    s += `<rect x="196" y="186" width="34" height="30" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="213" y="207" font-family="sans-serif" font-size="17" font-weight="bold" fill="#E2553A" text-anchor="middle">${labels[1]}</text>`;
  }

  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawMergeSplit10e107a,
  drawAddMake10Stepse107a,
  drawSubMake10Stepse107a
};

REGISTER((function (H) {
  const T = [];

  const ADD_PAIRS = [];
  for (let a = 2; a <= 9; a++) {
    for (let b = 2; b <= 9; b++) {
      if (a + b >= 11) ADD_PAIRS.push([a, b]);
    }
  }

  const SUB_PAIRS = [];
  for (let a = 11; a <= 18; a++) {
    for (let b = 2; b <= 9; b++) {
      if (a - b <= 9) SUB_PAIRS.push([a, b]);
    }
  }

  // 1~2쪽: 10을 이용하여 모으기와 가르기 (1) - 10칸 배열판 + 도식
  T.push({
    id: 'e107a01',
    name: '10을 이용하여 모으기와 가르기 (1) - 배열판과 도식',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const pairs = ADD_PAIRS.filter(([a, b]) => a >= 6 && b >= 4);
      const [a, b] = R.pick(pairs);
      const sum = a + b;
      const rem = sum - 10;
      const correct = `${sum}, ${sum}, ${rem}`;
      const wrongs = [
        `${sum}, ${sum}, ${sum - 9}`,
        `${sum}, 10, ${rem}`,
        `${sum + 1}, ${sum + 1}, ${rem + 1}`,
        `${sum - 1}, ${sum - 1}, ${Math.max(1, rem - 1)}`,
        `${sum}, ${rem}, ${sum}`,
        `${a * 10 + b}, ${sum}, ${rem}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMergeSplit10e107a',
          input: { a, b, labels: ['㉠', '㉡', '㉢'], showFrames: true }
        },
        choices,
        answer,
        solution: `$${a}$와 $${b}$를 모으면 $${sum}$이고, $${sum}$을 $10$과 $${rem}$${H.josa(rem, '으로')} 가르기 할 수 있으므로 ㉠은 $${sum}$, ㉡은 $${sum}$, ㉢은 $${rem}$${H.josa(rem, '이다')}.`
      };
    }
  });

  // 3~4쪽: 10을 이용하여 모으기와 가르기 (2) - 도식
  T.push({
    id: 'e107a02',
    name: '10을 이용하여 모으기와 가르기 (2) - 도식',
    pages: [3, 4],
    level: 2,
    gen(R) {
      const pairs = ADD_PAIRS.filter(([a, b]) => a >= 3 && b >= 3);
      const [a, b] = R.pick(pairs);
      const sum = a + b;
      const rem = sum - 10;
      const correct = `${sum}, ${sum}, ${rem}`;
      const wrongs = [
        `${sum}, ${sum}, ${sum - 9}`,
        `${sum}, 10, ${rem}`,
        `${sum + 1}, ${sum + 1}, ${rem + 1}`,
        `${sum - 1}, ${sum - 1}, ${Math.max(1, rem - 1)}`,
        `${sum}, ${rem}, ${sum}`,
        `${rem}, ${sum}, ${sum}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMergeSplit10e107a',
          input: { a, b, labels: ['㉠', '㉡', '㉢'], showFrames: false }
        },
        choices,
        answer,
        solution: `$${a}$와 $${b}$를 모으면 $${sum}$이고, $${sum}$을 $10$과 $${rem}$${H.josa(rem, '으로')} 가르기 할 수 있으므로 ㉠은 $${sum}$, ㉡은 $${sum}$, ㉢은 $${rem}$${H.josa(rem, '이다')}.`
      };
    }
  });

  // 5쪽: 더하는 수를 가르기 하여 (몇)+(몇)=(십몇) 계산하기 (그림)
  T.push({
    id: 'e107a03',
    name: '더하는 수를 가르기 하여 덧셈하기 - 그림',
    pages: [5],
    level: 1,
    gen(R) {
      const pairs = ADD_PAIRS.filter(([a, b]) => a >= 6 && b >= 2);
      const [a, b] = R.pick(pairs);
      const kind = R.pick(['spade', 'ball', 'star', 'heart']);
      const s1 = 10 - a;
      const s2 = b - s1;
      const answer = a + b;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawAddMake10Stepse107a',
          input: { a, b, split: 'right', kind, blank: '□' }
        },
        answer,
        solution: `$${b}$를 $${s1}$${H.josa(s1, '과와')} $${s2}$${H.josa(s2, '으로')} 가르기 하여 계산하면 $${a}+${s1}+${s2}=10+${s2}=${answer}$${H.josa(answer, '이다')}.`
      };
    }
  });

  // 7쪽: 더해지는 수를 가르기 하여 (몇)+(몇)=(십몇) 계산하기 (그림)
  T.push({
    id: 'e107a04',
    name: '더해지는 수를 가르기 하여 덧셈하기 - 그림',
    pages: [7],
    level: 1,
    gen(R) {
      const pairs = ADD_PAIRS.filter(([a, b]) => a >= 3 && b >= 7);
      const [a, b] = R.pick(pairs);
      const kind = R.pick(['spade', 'ball', 'star', 'heart']);
      const s2 = 10 - b;
      const s1 = a - s2;
      const answer = a + b;
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawAddMake10Stepse107a',
          input: { a, b, split: 'left', kind, blank: '□' }
        },
        answer,
        solution: `$${a}$를 $${s1}$${H.josa(s1, '과와')} $${s2}$${H.josa(s2, '으로')} 가르기 하여 계산하면 $${s1}+${s2}+${b}=${s1}+10=${answer}$${H.josa(answer, '이다')}.`
      };
    }
  });

  // 6, 8, 9쪽 (1)~(10): 받아올림이 있는 (몇)+(몇) 가로셈
  T.push({
    id: 'e107a05',
    name: '받아올림이 있는 (몇)+(몇) 가로셈',
    pages: [6, 8, 9],
    level: 1,
    gen(R) {
      const [a, b] = R.pick(ADD_PAIRS);
      const answer = a + b;
      const s1 = 10 - a;
      const s2 = b - s1;
      return {
        question: `다음을 계산하세요.\n$${a}+${b}=$ □`,
        answer,
        solution: `$${a}+${b}=${a}+${s1}+${s2}=10+${s2}=${answer}$${H.josa(answer, '이다')}.`
      };
    }
  });

  // 6, 8, 9쪽 (11)~(18): 받아올림이 있는 (몇)+(몇) 세로셈
  T.push({
    id: 'e107a06',
    name: '받아올림이 있는 (몇)+(몇) 세로셈',
    pages: [6, 8, 9],
    level: 1,
    gen(R) {
      const [a, b] = R.pick(ADD_PAIRS);
      const answer = a + b;
      return {
        question: '빈칸에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: String(a), bottom: String(b), op: '+', result: '□' }
        },
        answer,
        solution: `$${a}+${b}=${answer}$${H.josa(answer, '이다')}.`
      };
    }
  });

  // 10쪽: 화살표 덧셈 (몇)+(몇)
  T.push({
    id: 'e107a07',
    name: '화살표 덧셈 (몇)+(몇)',
    pages: [10],
    level: 1,
    gen(R) {
      const [a, b] = R.pick(ADD_PAIRS);
      const answer = a + b;
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawJumpArrowAddWS102a',
          input: { left: String(a), right: '□', top: '+' + b }
        },
        answer,
        solution: `$${a}$에 $${b}$를 더하면 $${a}+${b}=${answer}$${H.josa(answer, '이다')}.`
      };
    }
  });

  // 11쪽: 빼는 수를 가르기 하여 (십몇)-(몇)=(몇) 계산하기 (그림)
  T.push({
    id: 'e107a08',
    name: '빼는 수를 가르기 하여 뺄셈하기 - 그림',
    pages: [11],
    level: 2,
    gen(R) {
      const pairs = SUB_PAIRS.filter(([a, b]) => a <= 15);
      const [a, b] = R.pick(pairs);
      const style = R.pick(['box', 'row']);
      const kind = style === 'box' ? 'ball' : R.pick(['heart', 'star']);
      const s1 = a - 10;
      const s2 = b - s1;
      const res = a - b;
      const correct = `10, ${res}`;
      const wrongs = [
        `10, ${res + 1}`,
        `10, ${Math.max(1, res - 1)}`,
        `${a - s2}, ${res}`,
        `${s1}, ${res}`,
        `10, ${s2}`,
        `${res}, 10`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSubMake10Stepse107a',
          input: { a, b, method: 'subSplit', style, kind, labels: ['㉠', '㉡'] }
        },
        choices,
        answer,
        solution: `$${b}$를 $${s1}$${H.josa(s1, '과와')} $${s2}$${H.josa(s2, '으로')} 가르기 하여 $${a}-${s1}=10$, $10-${s2}=${res}$이므로 ㉠은 $10$, ㉡은 $${res}$${H.josa(res, '이다')}.`
      };
    }
  });

  // 13쪽: 빼지는 수를 가르기 하여 (십몇)-(몇)=(몇) 계산하기 (그림)
  T.push({
    id: 'e107a09',
    name: '빼지는 수를 가르기 하여 뺄셈하기 - 그림',
    pages: [13],
    level: 2,
    gen(R) {
      const pairs = SUB_PAIRS.filter(([a, b]) => a <= 15);
      const [a, b] = R.pick(pairs);
      const style = R.pick(['box', 'row']);
      const kind = style === 'box' ? 'ball' : R.pick(['heart', 'star']);
      const ones = a - 10;
      const rem10 = 10 - b;
      const res = a - b;
      const correct = `${rem10}, ${res}`;
      const wrongs = [
        `${rem10}, ${res + 1}`,
        `${rem10 + 1}, ${res}`,
        `10, ${res}`,
        `${ones}, ${res}`,
        `${rem10}, ${Math.max(1, res - 1)}`,
        `${res}, ${rem10}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSubMake10Stepse107a',
          input: { a, b, method: 'minuendSplit', style, kind, labels: ['㉠', '㉡'] }
        },
        choices,
        answer,
        solution: `$${a}$를 $10$과 $${ones}$${H.josa(ones, '으로')} 가르기 하여 $10-${b}=${rem10}$, $${rem10}+${ones}=${res}$이므로 ㉠은 $${rem10}$, ㉡은 $${res}$${H.josa(res, '이다')}.`
      };
    }
  });

  // 12, 14, 15쪽 (1)~(10): 받아내림이 있는 (십몇)-(몇) 가로셈
  T.push({
    id: 'e107a10',
    name: '받아내림이 있는 (십몇)−(몇) 가로셈',
    pages: [12, 14, 15],
    level: 1,
    gen(R) {
      const [a, b] = R.pick(SUB_PAIRS);
      const answer = a - b;
      const ones = a - 10;
      return {
        question: `다음을 계산하세요.\n$${a}-${b}=$ □`,
        answer,
        solution: `$10-${b}=${10 - b}$이고, 여기에 $${ones}$${H.josa(ones, '을를')} 더하면 $${answer}$${H.josa(answer, '이다')}.`
      };
    }
  });

  // 12, 14, 15쪽 (11)~(18): 받아내림이 있는 (십몇)-(몇) 세로셈
  T.push({
    id: 'e107a11',
    name: '받아내림이 있는 (십몇)−(몇) 세로셈',
    pages: [12, 14, 15],
    level: 1,
    gen(R) {
      const [a, b] = R.pick(SUB_PAIRS);
      const answer = a - b;
      return {
        question: '빈칸에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: String(a), bottom: String(b), op: '-', result: '□' }
        },
        answer,
        solution: `$${a}-${b}=${answer}$${H.josa(answer, '이다')}.`
      };
    }
  });

  // 16쪽: 화살표 뺄셈 (십몇)-(몇)
  T.push({
    id: 'e107a12',
    name: '화살표 뺄셈 (십몇)−(몇)',
    pages: [16],
    level: 1,
    gen(R) {
      const [a, b] = R.pick(SUB_PAIRS);
      const answer = a - b;
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawArcJumpBoxese102b',
          input: { left: String(a), right: '□', op: '−' + b }
        },
        answer,
        solution: `$${a}$에서 $${b}$를 빼면 $${a}-${b}=${answer}$${H.josa(answer, '이다')}.`
      };
    }
  });

  return {
    unit: 'e107a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e107a',e)}}
