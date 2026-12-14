// ---- w102
if(!CALLS['w102']){CALLS['w102']=1;try{
/**
 * drawStoryItemsw102(input) : 두 상태의 물건이나 차량 묶음과 설명 보기 상자를 그린다.
 * input: {
 *   mode: 'parking' | 'twoItemsBox' | 'twoGroupChoice',
 *   // parking: { stay: number, leave: number, color1?: string, color2?: string }
 *   // twoItemsBox: { kind1: '우유'|'주스'|'버스'|'트럭', count1: number, kind2: string, count2: number, ga: string, na: string }
 *   // twoGroupChoice: { topKind: '딸기'|'케이크'|'사과'|'도넛', a: number, b: number, arrowAdd?: boolean, choices: [{label:string, c1:number, c2:number}] }
 * }
 */
function drawStoryItemsw102(input) {
  const mode = input.mode || 'parking';
  const C_BORDER = '#176E5C', C_FILL = '#D9F0E9', C_DARK = '#AEDDCF', C_ACC = '#ED764B', C_EMP = '#E2553A', C_TXT = '#1B3A5B';

  function drawCar(x, y, col, dir) {
    const g = [];
    g.push(`<g transform="translate(${x},${y})${dir === 'out' ? ' rotate(-15)' : ''}">`);
    g.push(`<rect x="-20" y="-8" width="40" height="16" rx="5" fill="${col}" stroke="${C_TXT}" stroke-width="1.5"/>`);
    g.push(`<path d="M-12,-8 L-6,-16 L10,-16 L15,-8 Z" fill="${col}" stroke="${C_TXT}" stroke-width="1.5"/>`);
    g.push(`<rect x="-5" y="-14" width="6" height="5" fill="#E8F6F3"/>`);
    g.push(`<rect x="3" y="-14" width="6" height="5" fill="#E8F6F3"/>`);
    g.push(`<circle cx="-11" cy="8" r="4" fill="#333"/><circle cx="-11" cy="8" r="1.8" fill="#ddd"/>`);
    g.push(`<circle cx="11" cy="8" r="4" fill="#333"/><circle cx="11" cy="8" r="1.8" fill="#ddd"/>`);
    g.push(`</g>`);
    return g.join('');
  }

  function drawMiniItem(kind, x, y) {
    if (kind === '우유') {
      return `<g transform="translate(${x},${y})">
        <rect x="-13" y="-12" width="26" height="28" rx="2" fill="#fff" stroke="${C_BORDER}" stroke-width="1.5"/>
        <polygon points="-13,-12 0,-22 13,-12" fill="${C_DARK}" stroke="${C_BORDER}" stroke-width="1.5"/>
        <rect x="-10" y="-4" width="20" height="14" fill="${C_FILL}"/>
        <text x="0" y="7" font-size="11" font-family="sans-serif" font-weight="bold" fill="${C_TXT}" text-anchor="middle">우유</text>
      </g>`;
    }
    if (kind === '주스') {
      return `<g transform="translate(${x},${y})">
        <rect x="-11" y="-14" width="22" height="30" rx="4" fill="#FFB347" stroke="#C87A19" stroke-width="1.5"/>
        <ellipse cx="0" cy="-14" rx="11" ry="3" fill="#FFD99B" stroke="#C87A19" stroke-width="1.2"/>
        <text x="0" y="5" font-size="10" font-family="sans-serif" font-weight="bold" fill="#783F04" text-anchor="middle">주스</text>
      </g>`;
    }
    if (kind === '버스') {
      return `<g transform="translate(${x},${y})">
        <rect x="-22" y="-14" width="44" height="24" rx="4" fill="#88D49E" stroke="${C_TXT}" stroke-width="1.5"/>
        <rect x="-18" y="-10" width="10" height="8" fill="#E8F8F5" stroke="${C_TXT}" stroke-width="1"/>
        <rect x="-5" y="-10" width="10" height="8" fill="#E8F8F5" stroke="${C_TXT}" stroke-width="1"/>
        <rect x="8" y="-10" width="10" height="8" fill="#E8F8F5" stroke="${C_TXT}" stroke-width="1"/>
        <circle cx="-12" cy="11" r="4" fill="#333"/><circle cx="12" cy="11" r="4" fill="#333"/>
      </g>`;
    }
    if (kind === '트럭') {
      return `<g transform="translate(${x},${y})">
        <rect x="-22" y="-12" width="26" height="22" rx="2" fill="#5DADE2" stroke="${C_TXT}" stroke-width="1.5"/>
        <path d="M4,-6 L16,-6 L21,2 L21,10 L4,10 Z" fill="#AED6F1" stroke="${C_TXT}" stroke-width="1.5"/>
        <rect x="7" y="-3" width="8" height="6" fill="#fff"/>
        <circle cx="-12" cy="11" r="4" fill="#333"/><circle cx="12" cy="11" r="4" fill="#333"/>
      </g>`;
    }
    if (kind === '딸기') {
      return `<g transform="translate(${x},${y})">
        <path d="M0,-9 C7,-9 10,-2 8,5 C6,10 3,12 0,12 C-3,12 -6,10 -8,5 C-10,-2 -7,-9 0,-9 Z" fill="#E74C3C" stroke="#922B21" stroke-width="1.2"/>
        <path d="M-5,-9 Q0,-5 5,-9 L2,-12 L0,-9 L-2,-12 Z" fill="#27AE60"/>
        <circle cx="-3" cy="-2" r="0.9" fill="#FADBD8"/><circle cx="3" cy="-1" r="0.9" fill="#FADBD8"/><circle cx="0" cy="4" r="0.9" fill="#FADBD8"/>
      </g>`;
    }
    if (kind === '도넛') {
      return `<g transform="translate(${x},${y})">
        <circle cx="0" cy="0" r="10" fill="#D35400" stroke="#873600" stroke-width="1.2"/>
        <circle cx="0" cy="0" r="8" fill="#7E5109"/>
        <circle cx="0" cy="0" r="3.5" fill="#fff" stroke="#873600" stroke-width="1"/>
      </g>`;
    }
    if (kind === '케이크') {
      return `<g transform="translate(${x},${y})">
        <polygon points="-10,6 10,6 10,-4 -4,-10" fill="#F5CBA7" stroke="#A04000" stroke-width="1.2"/>
        <line x1="-10" y1="2" x2="10" y2="2" stroke="#E74C3C" stroke-width="1.5"/>
        <circle cx="2" cy="-7" r="2.5" fill="#E74C3C"/>
      </g>`;
    }
    return `<g transform="translate(${x},${y})">
      <circle cx="0" cy="1" r="9" fill="#E74C3C" stroke="#922B21" stroke-width="1.2"/>
      <path d="M0,-8 Q3,-13 6,-10" stroke="#27AE60" stroke-width="2" fill="none"/>
    </g>`;
  }

  if (mode === 'parking') {
    const stay = input.stay || 4, leave = input.leave || 1;
    const total = stay + leave;
    const W = 320, H = 136;
    const cols = ['#5DADE2', '#58D68D', '#F4D03F', '#AF7AC5', '#EB984E', '#EC7063', '#48C9B0'];
    const out = [`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`];
    out.push(`<rect x="10" y="10" width="300" height="116" rx="10" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="2"/>`);
    const slotW = 36;
    for (let i = 0; i < Math.max(total, 5); i++) {
      const sx = 24 + i * (slotW + 4);
      out.push(`<rect x="${sx}" y="20" width="${slotW}" height="52" rx="4" fill="#fff" stroke="${C_BORDER}" stroke-width="1.5" stroke-dasharray="4,2"/>`);
    }
    for (let i = 0; i < stay; i++) {
      const sx = 24 + i * (slotW + 4) + slotW / 2;
      out.push(drawCar(sx, 48, cols[i % cols.length], 'stay'));
    }
    for (let i = 0; i < leave; i++) {
      const idx = stay + i;
      const sx = 24 + idx * (slotW + 4) + slotW / 2;
      out.push(`<path d="M${sx},46 L${sx + 10},88" stroke="${C_ACC}" stroke-width="2.5" stroke-dasharray="3,2"/>`);
      out.push(`<polygon points="${sx + 10},93 ${sx + 5},85 ${sx + 15},85" fill="${C_ACC}"/>`);
      out.push(drawCar(sx + 14, 102, cols[(idx + 2) % cols.length], 'out'));
    }
    out.push(`</svg>`);
    return out.join('');
  }

  if (mode === 'twoItemsBox') {
    const k1 = input.kind1 || '우유', c1 = input.count1 || 4;
    const k2 = input.kind2 || '주스', c2 = input.count2 || 2;
    const ga = input.ga || '', na = input.na || '';
    const W = 336, H = 228;
    const out = [`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`];
    out.push(`<rect x="12" y="10" width="312" height="96" rx="8" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="2"/>`);
    out.push(`<line x1="12" y1="58" x2="324" y2="58" stroke="${C_BORDER}" stroke-width="1.5"/>`);
    const step1 = Math.min(48, 260 / Math.max(c1, 1));
    const start1 = 168 - ((c1 - 1) * step1) / 2;
    for (let i = 0; i < c1; i++) out.push(drawMiniItem(k1, start1 + i * step1, 35));
    const step2 = Math.min(48, 260 / Math.max(c2, 1));
    const start2 = 168 - ((c2 - 1) * step2) / 2;
    for (let i = 0; i < c2; i++) out.push(drawMiniItem(k2, start2 + i * step2, 83));

    out.push(`<rect x="12" y="116" width="312" height="102" rx="8" fill="#fff" stroke="${C_BORDER}" stroke-width="1.8"/>`);
    const wrapText = (label, txt, y0) => {
      const maxLen = 21;
      const l1 = txt.slice(0, maxLen);
      const l2 = txt.slice(maxLen);
      let s = `<text x="24" y="${y0}" font-size="15" font-family="sans-serif" font-weight="bold" fill="${C_EMP}">${label}.</text>`;
      s += `<text x="48" y="${y0}" font-size="15" font-family="sans-serif" fill="${C_TXT}">${l1}</text>`;
      if (l2) s += `<text x="48" y="${y0 + 20}" font-size="15" font-family="sans-serif" fill="${C_TXT}">${l2}</text>`;
      return s;
    };
    out.push(wrapText('가', ga, 142));
    out.push(wrapText('나', na, 186));
    out.push(`</svg>`);
    return out.join('');
  }

  if (mode === 'twoGroupChoice') {
    const topKind = input.topKind || '딸기';
    const a = input.a || 4, b = input.b || 2;
    const arrowAdd = !!input.arrowAdd;
    const choices = input.choices || [
      { label: '가', c1: a, c2: b },
      { label: '나', c1: a + 1, c2: b }
    ];
    const W = 330, H = 195;
    const out = [`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`];
    out.push(`<rect x="20" y="10" width="290" height="78" rx="10" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="2"/>`);
    if (!arrowAdd) {
      out.push(`<rect x="34" y="16" width="262" height="30" rx="6" fill="#fff" stroke="${C_BORDER}" stroke-width="1.3"/>`);
      out.push(`<rect x="34" y="52" width="262" height="30" rx="6" fill="#fff" stroke="${C_BORDER}" stroke-width="1.3"/>`);
      const s1 = 165 - ((a - 1) * 32) / 2;
      for (let i = 0; i < a; i++) out.push(drawMiniItem(topKind, s1 + i * 32, 31));
      const s2 = 165 - ((b - 1) * 32) / 2;
      for (let i = 0; i < b; i++) out.push(drawMiniItem(topKind, s2 + i * 32, 67));
    } else {
      out.push(`<rect x="190" y="16" width="104" height="28" rx="6" fill="#fff" stroke="${C_BORDER}" stroke-width="1.3"/>`);
      const s2 = 242 - ((b - 1) * 26) / 2;
      for (let i = 0; i < b; i++) out.push(drawMiniItem(topKind, s2 + i * 26, 30));
      out.push(`<path d="M190,30 Q155,32 152,52" fill="none" stroke="${C_ACC}" stroke-width="2.2"/>`);
      out.push(`<polygon points="152,56 147,48 157,48" fill="${C_ACC}"/>`);
      const s1 = 155 - ((a - 1) * 28) / 2;
      for (let i = 0; i < a; i++) out.push(drawMiniItem(topKind, s1 + i * 28, 68));
    }

    choices.forEach((ch, idx) => {
      const bx = idx === 0 ? 18 : 174;
      const by = 104;
      out.push(`<text x="${bx + 12}" y="${by + 45}" font-size="16" font-family="sans-serif" font-weight="bold" fill="${C_TXT}" text-anchor="middle">${ch.label}</text>`);
      out.push(`<rect x="${bx + 26}" y="${by}" width="118" height="78" rx="8" fill="#fff" stroke="${C_BORDER}" stroke-width="1.8"/>`);
      const sA = bx + 85 - ((ch.c1 - 1) * 20) / 2;
      for (let i = 0; i < ch.c1; i++) {
        out.push(`<circle cx="${sA + i * 20}" cy="${by + 25}" r="8" fill="#5DADE2" stroke="#2874A6" stroke-width="1.3"/>`);
        out.push(`<circle cx="${sA + i * 20 - 2.5}" cy="${by + 22.5}" r="2" fill="#D6EAF8"/>`);
      }
      const sB = bx + 85 - ((ch.c2 - 1) * 20) / 2;
      for (let i = 0; i < ch.c2; i++) {
        out.push(`<circle cx="${sB + i * 20}" cy="${by + 55}" r="8" fill="#82E0AA" stroke="#239B56" stroke-width="1.3"/>`);
        out.push(`<circle cx="${sB + i * 20 - 2.5}" cy="${by + 52.5}" r="2" fill="#E8F8F5"/>`);
      }
    });

    out.push(`</svg>`);
    return out.join('');
  }

  return `<svg viewBox="0 0 100 40" width="100" height="40" xmlns="http://www.w3.org/2000/svg"></svg>`;
}

/**
 * drawSplitDotTablew102(input) : 동그라미 색칠 가르기 표를 그린다.
 * input: {
 *   total: number,
 *   rows: [{ a: number, leftText: number|string, rightText: number|string }]
 * }
 */
function drawSplitDotTablew102(input) {
  const total = input.total || 7;
  const rows = input.rows || [];
  const C_BORDER = '#176E5C', C_FILL = '#D9F0E9', C_DARK = '#AEDDCF', C_ACC = '#ED764B', C_TXT = '#1B3A5B';
  const W = 310, rowH = 36, headH = 44;
  const H = headH + rows.length * rowH + 20;
  const out = [`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`];

  const x0 = 15, wDots = 176, wCol = 52;
  out.push(`<path d="M${x0},${headH + 10} A${wDots / 2},${headH - 6} 0 0,1 ${x0 + wDots},${headH + 10} Z" fill="${C_DARK}" stroke="${C_BORDER}" stroke-width="1.8"/>`);
  out.push(`<path d="M${x0 + wDots},${headH + 10} A${wCol},${headH - 6} 0 0,1 ${x0 + wDots + wCol * 2},${headH + 10} Z" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1.8"/>`);
  out.push(`<text x="${x0 + wDots / 2}" y="${headH - 4}" font-size="22" font-family="sans-serif" font-weight="bold" fill="${C_TXT}" text-anchor="middle">${total}</text>`);
  out.push(`<text x="${x0 + wDots + wCol}" y="${headH - 4}" font-size="22" font-family="sans-serif" font-weight="bold" fill="${C_TXT}" text-anchor="middle">${total}</text>`);

  rows.forEach((r, idx) => {
    const y = headH + 10 + idx * rowH;
    out.push(`<rect x="${x0}" y="${y}" width="${wDots}" height="${rowH}" fill="#fff" stroke="${C_BORDER}" stroke-width="1.5"/>`);
    out.push(`<rect x="${x0 + wDots}" y="${y}" width="${wCol}" height="${rowH}" fill="#fff" stroke="${C_BORDER}" stroke-width="1.5"/>`);
    out.push(`<rect x="${x0 + wDots + wCol}" y="${y}" width="${wCol}" height="${rowH}" fill="#fff" stroke="${C_BORDER}" stroke-width="1.5"/>`);

    const step = Math.min(18, (wDots - 20) / Math.max(total, 1));
    const startX = x0 + wDots / 2 - ((total - 1) * step) / 2;
    for (let i = 0; i < total; i++) {
      const cx = startX + i * step;
      const filled = i < r.a;
      out.push(`<circle cx="${cx}" cy="${y + rowH / 2}" r="6.5" fill="${filled ? C_ACC : '#fff'}" stroke="${C_BORDER}" stroke-width="1.4"/>`);
    }

    const drawCellVal = (val, cx) => {
      const isSym = /[□㉠㉡㉢㉣]/.test(String(val));
      if (isSym) {
        out.push(`<rect x="${cx - 14}" y="${y + 5}" width="28" height="${rowH - 10}" rx="4" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1.4"/>`);
      }
      if (String(val) !== '□') {
        out.push(`<text x="${cx}" y="${y + rowH / 2 + 6}" font-size="16" font-family="sans-serif" font-weight="bold" fill="${C_TXT}" text-anchor="middle">${val}</text>`);
      }
    };
    drawCellVal(r.leftText, x0 + wDots + wCol / 2);
    drawCellVal(r.rightText, x0 + wDots + wCol * 1.5);
  });

  out.push(`</svg>`);
  return out.join('');
}

function drawBeadsAndMergeW102(input) {
  const W = 420, H = 175;
  const esc = v => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += '<rect x="20" y="34" width="205" height="106" rx="10" fill="#fff" stroke="#b0b4be" stroke-width="2"/>';
  const maxC = Math.max(input.count1, input.count2);
  const step = Math.min(42, 170 / Math.max(1, maxC - 1));
  for (let i = 0; i < input.count1; i++) s += `<circle cx="${44 + i * step}" cy="64" r="13" fill="#56a7df" stroke="#245d88" stroke-width="1.5"/>`;
  for (let i = 0; i < input.count2; i++) s += `<circle cx="${44 + i * step}" cy="110" r="13" fill="#ef8fa5" stroke="#91495b" stroke-width="1.5"/>`;
  const box = (x, y, v) => `<rect x="${x}" y="${y}" width="50" height="50" rx="5" fill="#f4b5c4" stroke="#1b3a5b" stroke-width="1.5"/><text x="${x + 25}" y="${y + 33}" text-anchor="middle" font-size="23" font-weight="bold" fill="#1b3a5b">${esc(v)}</text>`;
  s += box(300, 18, input.top) + box(260, 108, input.left) + box(340, 108, input.right);
  s += '<defs><marker id="mergeArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1b3a5b"/></marker></defs>';
  s += '<line x1="285" y1="105" x2="315" y2="73" stroke="#1b3a5b" stroke-width="2" marker-end="url(#mergeArrow)"/><line x1="365" y1="105" x2="335" y2="73" stroke="#1b3a5b" stroke-width="2" marker-end="url(#mergeArrow)"/>';
  return s + '</svg>';
}

const NEW_TOOLS = {
  drawStoryItemsw102: function (input) { return drawStoryItemsw102(input); },
  drawSplitDotTablew102: function (input) { return drawSplitDotTablew102(input); },
  drawBeadsAndMergeW102: function (input) { return drawBeadsAndMergeW102(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1, 3 (번호 1, 2, 7, 8) · 1단계: 그림과 가르기·모으기 틀로 모으기 (단답)
  T.push({
    id: 'w10201',
    name: '그림을 보고 모으기 하기 (1)',
    pages: [1, 2, 7, 8],
    level: 1,
    gen(R) {
      const kinds = [
        { kind: '사과', color: '빨강' },
        { kind: '귤', color: '주황' },
        { kind: '딸기', color: '빨강' },
        { kind: '수박', color: '초록' },
        { kind: '배', color: '노랑' },
        { kind: '레몬', color: '노랑' },
        { kind: '큐브', color: '파랑' }
      ];
      const item = R.pick(kinds);
      const total = R.int(3, 9);
      const a = R.int(1, total - 1);
      const b = total - a;
      return {
        question: '그림을 보고 모으기를 하려고 합니다. □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawSplitMergeE13H',
          input: {
            mode: 'sideBySide',
            dir: 'merge',
            kind: item.kind,
            color: item.color,
            a,
            b,
            total,
            numA: a,
            numB: b,
            numTotal: '□'
          }
        },
        answer: total,
        solution: `${H.m(a, '과와')} ${H.m(b, '을를')} 모으면 ${H.m(total, '이가')} 된다.`
      };
    }
  });

  // 묶음 2-A (번호 3, 5) · 2단계: 그림을 보고 가르기 (빈칸 1개 단답)
  T.push({
    id: 'w10202',
    name: '그림을 보고 가르기 하기 (단답)',
    pages: [3, 5],
    level: 2,
    gen(R) {
      const kinds = [
        { kind: '나비', color: '노랑' },
        { kind: '사과', color: '빨강' },
        { kind: '딸기', color: '빨강' },
        { kind: '귤', color: '주황' },
        { kind: '사탕', color: '분홍' },
        { kind: '쿠키', color: '노랑' },
        { kind: '구슬', color: '파랑' },
        { kind: '꽃', color: '분홍' }
      ];
      const item = R.pick(kinds);
      const total = R.int(3, 9);
      const a = R.int(1, total - 1);
      const b = total - a;
      const askRight = R.int(0, 1) === 1;
      const ans = askRight ? b : a;
      return {
        question: '그림을 보고 가르기를 하려고 합니다. □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawSplitMergeE13H',
          input: {
            mode: 'sideBySide',
            dir: 'split',
            kind: item.kind,
            color: item.color,
            a,
            b,
            total,
            numA: askRight ? a : '□',
            numB: askRight ? '□' : b,
            numTotal: total
          }
        },
        answer: ans,
        solution: `${H.m(total, '을를')} ${H.m(askRight ? a : b, '과와')} ${H.m(ans, '으로')} 가르기 할 수 있다.`
      };
    }
  });

  // 묶음 2-B (번호 4, 6) · 2단계: 그림을 보고 가르기 (㉠, ㉡ 두 빈칸 객관식)
  T.push({
    id: 'w10203',
    name: '그림을 보고 가르기 하기 (㉠, ㉡)',
    pages: [4, 6],
    level: 2,
    gen(R) {
      const kinds = [
        { kind: '사과', color: '빨강' },
        { kind: '딸기', color: '빨강' },
        { kind: '귤', color: '주황' },
        { kind: '수박', color: '초록' },
        { kind: '배', color: '노랑' },
        { kind: '레몬', color: '노랑' },
        { kind: '큐브', color: '초록' }
      ];
      const item = R.pick(kinds);
      const total = R.int(4, 9);
      const a = R.int(1, total - 1);
      const b = total - a;
      const correct = `$${a}$, $${b}$`;
      const wrongs = [];
      for (const [x, y] of [
        [b, a],
        [a + 1, Math.max(1, b - 1)],
        [Math.max(1, a - 1), b + 1],
        [a, b + 1],
        [a + 1, b],
        [total, a],
        [b, total]
      ]) {
        if (x > 0 && y > 0 && !(x === a && y === b)) {
          wrongs.push(`$${x}$, $${y}$`);
        }
      }
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 가르기를 하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSplitMergeE13H',
          input: {
            mode: 'sideBySide',
            dir: 'split',
            kind: item.kind,
            color: item.color,
            a,
            b,
            total,
            numA: '㉠',
            numB: '㉡',
            numTotal: total
          }
        },
        choices,
        answer,
        solution: `${item.kind} $${total}$개를 $${a}$개와 $${b}$개로 가르기 했으므로 ㉠은 $${a}$, ㉡은 $${b}$이다.`
      };
    }
  });

  // 묶음 4, 6 (번호 9, 11) · 3단계: 큐브 줄 그림을 보고 여러 가지 방법으로 가르기 (3단계)
  T.push({
    id: 'w10204',
    name: '그림을 보고 여러 가지로 가르기 (3단계)',
    pages: [9, 11],
    level: 3,
    gen(R) {
      const total = R.int(4, 8);
      const startA = R.int(1, total - 3);
      const a1 = startA, b1 = total - a1;
      const a2 = startA + 1, b2 = total - a2;
      const a3 = startA + 2, b3 = total - a3;
      const colorPairs = [
        ['초록', '주황'],
        ['파랑', '분홍'],
        ['초록', '노랑'],
        ['보라', '주황']
      ];
      const [c1, c2] = R.pick(colorPairs);
      const correct = `$${b1}$, $${b2}$, $${b3}$`;
      const wrongs = [
        `$${b3}$, $${b2}$, $${b1}$`,
        `$${a1}$, $${a2}$, $${a3}$`,
        `$${b1 + 1}$, $${b2}$, $${b3}$`,
        `$${b1}$, $${b2 + 1}$, $${b3}$`,
        `$${Math.max(1, b1 - 1)}$, $${b2}$, $${b3 + 1}$`,
        `$${b2}$, $${b1}$, $${b3}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 ${H.m(total, '을를')} 가르기 하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n${H.m(total, '은는')} ${H.m(a1, '과와')} ㉠, ${H.m(a2, '과와')} ㉡, ${H.m(a3, '과와')} ㉢${H.josa(b3, '으로')} 가르기 할 수 있습니다.`,
        figure: {
          tool: 'drawSplitMergeE13H',
          input: {
            mode: 'cubeSplitRows',
            total,
            color1: c1,
            color2: c2,
            rows: [
              [a1, b1],
              [a2, b2],
              [a3, b3]
            ]
          }
        },
        choices,
        answer,
        solution: `${H.m(total, '은는')} $${a1}$과 $${b1}$, $${a2}$와 $${b2}$, $${a3}$과 $${b3}$${H.josa(b3, '으로')} 가르기 할 수 있으므로 ㉠은 $${b1}$, ㉡은 $${b2}$, ㉢은 $${b3}$이다.`
      };
    }
  });

  // 묶음 5 (번호 10) · 2단계: 동그라미 색칠 표를 보고 가르기
  T.push({
    id: 'w10205',
    name: '색칠한 동그라미 표를 보고 가르기',
    pages: [10],
    level: 2,
    gen(R) {
      const total = R.int(5, 9);
      const cand = [];
      for (let i = 1; i < total; i++) cand.push(i);
      const picked = R.sample(cand, 3).sort((x, y) => x - y);
      const [a1, a2, a3] = picked;
      const b1 = total - a1, b2 = total - a2, b3 = total - a3;
      const mode = R.int(0, 1);
      const ans1 = mode === 0 ? b2 : a2;
      const ans2 = b3;
      const correct = `$${ans1}$, $${ans2}$`;
      const wrongs = [
        `$${ans2}$, $${ans1}$`,
        `$${ans1 + 1}$, $${ans2}$`,
        `$${ans1}$, $${ans2 + 1}$`,
        `$${Math.max(1, ans1 - 1)}$, $${ans2 + 1}$`,
        `$${a2}$, $${a3}$`,
        `$${b1}$, $${b2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${H.m(total, '을를')} 가르기 하려고 합니다. 색칠한 것을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawSplitDotTablew102',
          input: {
            total,
            rows: [
              { a: a1, leftText: a1, rightText: b1 },
              { a: a2, leftText: mode === 0 ? a2 : '㉠', rightText: mode === 0 ? '㉠' : b2 },
              { a: a3, leftText: a3, rightText: '㉡' }
            ]
          }
        },
        choices,
        answer,
        solution: `${H.m(total, '을를')} $${a2}$와 $${b2}$, $${a3}$과 $${b3}$${H.josa(b3, '으로')} 가르기 할 수 있으므로 ㉠은 $${ans1}$, ㉡은 $${ans2}$이다.`
      };
    }
  });

  // 묶음 7 (번호 12) · 2단계: 구슬 줄 그림을 보고 여러 가지 방법으로 가르기 (2단계)
  T.push({
    id: 'w10206',
    name: '구슬 그림을 보고 여러 가지로 가르기 (2단계)',
    pages: [12],
    level: 2,
    gen(R) {
      const total = R.int(4, 8);
      const startA = R.int(1, total - 3);
      const a1 = startA, b1 = total - a1;
      const a2 = startA + 1, b2 = total - a2;
      const a3 = startA + 2, b3 = total - a3;
      const colorPairs = [
        ['보라', '초록'],
        ['파랑', '노랑'],
        ['분홍', '초록'],
        ['주황', '파랑']
      ];
      const [c1, c2] = R.pick(colorPairs);
      const correct = `$${a1}$, $${b2}$, $${a3}$`;
      const wrongs = [
        `$${b1}$, $${a2}$, $${b3}$`,
        `$${a3}$, $${b2}$, $${a1}$`,
        `$${a1 + 1}$, $${b2}$, $${a3}$`,
        `$${a1}$, $${b2 + 1}$, $${a3}$`,
        `$${a1}$, $${b2}$, $${Math.max(1, a3 - 1)}$`,
        `$${b1}$, $${b2}$, $${b3}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 ${H.m(total, '을를')} 가르기 하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n${H.m(total, '은는')} ㉠${H.josa(a1, '과와')} $${b1}$, ${H.m(a2, '과와')} ㉡, ㉢${H.josa(a3, '과와')} ${H.m(b3, '으로')} 가르기 할 수 있습니다.`,
        figure: {
          tool: 'drawSplitMergeE05H',
          input: {
            mode: 'beadRows',
            total,
            color1: c1,
            color2: c2,
            rows: [a1, a2, a3]
          }
        },
        choices,
        answer,
        solution: `${H.m(total, '은는')} $${a1}$과 $${b1}$, $${a2}$와 $${b2}$, $${a3}$과 $${b3}$${H.josa(b3, '으로')} 가르기 할 수 있으므로 ㉠은 $${a1}$, ㉡은 $${b2}$, ㉢은 $${a3}$이다.`
      };
    }
  });

  // 묶음 8 (번호 13) · 2단계: 구슬 상자와 모으기 (2단계)
  T.push({
    id: 'w10207',
    name: '구슬 그림을 보고 모으기 하기 (2단계)',
    pages: [13],
    level: 2,
    gen(R) {
      const total = R.int(3, 9);
      const a = R.int(1, total - 1);
      const b = total - a;
      const colorPairs = [
        ['초록', '주황'],
        ['파랑', '노랑'],
        ['분홍', '파랑'],
        ['보라', '노랑']
      ];
      const [c1, c2] = R.pick(colorPairs);
      const correct = `$${b}$, $${total}$`;
      const wrongs = [
        `$${total}$, $${b}$`,
        `$${a}$, $${total}$`,
        `$${b + 1}$, $${total + 1}$`,
        `$${Math.max(1, b - 1)}$, $${total}$`,
        `$${b}$, $${Math.max(2, total - 1)}$`,
        `$${a}$, $${b}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 모으기를 하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawBeadsAndMergeW102',
          input: {
            mode: 'beadsAndSplit',
            color1: c1,
            count1: a,
            color2: c2,
            count2: b,
            top: '㉡',
            left: a,
            right: '㉠'
          }
        },
        choices,
        answer,
        solution: `왼쪽 구슬 $${a}$개와 오른쪽 구슬 $${b}$개를 모으면 $${total}$개가 되므로 ㉠은 $${b}$, ㉡은 $${total}$이다.`
      };
    }
  });

  // 묶음 9 (번호 14) · 1단계: 구슬 상자와 모으기 (1단계)
  T.push({
    id: 'w10208',
    name: '구슬 그림을 보고 모으기 하기 (1단계)',
    pages: [14],
    level: 1,
    gen(R) {
      const total = R.int(4, 9);
      const a = R.int(1, total - 1);
      const b = total - a;
      const colorPairs = [
        ['파랑', '노랑'],
        ['초록', '분홍'],
        ['보라', '주황'],
        ['파랑', '주황']
      ];
      const [c1, c2] = R.pick(colorPairs);
      const correct = `$${b}$, $${total}$`;
      const wrongs = [
        `$${total}$, $${b}$`,
        `$${a}$, $${total}$`,
        `$${b + 1}$, $${total + 1}$`,
        `$${Math.max(1, b - 1)}$, $${total}$`,
        `$${b}$, $${Math.max(2, total - 1)}$`,
        `$${a}$, $${b}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 모으기를 해 보세요. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawBeadsAndMergeW102',
          input: {
            mode: 'beadsAndSplit',
            color1: c1,
            count1: a,
            color2: c2,
            count2: b,
            top: '㉡',
            left: a,
            right: '㉠'
          }
        },
        choices,
        answer,
        solution: `${H.m(a, '과와')} ${H.m(b, '을를')} 모으면 ${H.m(total, '이가')} 되므로 ㉠은 $${b}$, ㉡은 $${total}$이다.`
      };
    }
  });

  // 묶음 10 (번호 15, 16) · 2단계: 구슬 그림을 보고 가르기 (단답)
  T.push({
    id: 'w10209',
    name: '구슬 그림을 보고 가르기 하기',
    pages: [15, 16],
    level: 2,
    gen(R) {
      const total = R.int(4, 9);
      const a = R.int(1, total - 1);
      const b = total - a;
      const colorPairs = [
        ['초록', '분홍'],
        ['주황', '파랑'],
        ['노랑', '보라'],
        ['빨강', '초록']
      ];
      const [c1, c2] = R.pick(colorPairs);
      return {
        question: '그림을 보고 가르기를 해 보세요. □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawSplitMergeE05H',
          input: {
            mode: 'beadsAndSplit',
            color1: c1,
            count1: a,
            color2: c2,
            count2: b,
            top: total,
            left: a,
            right: '□'
          }
        },
        answer: b,
        solution: `${H.m(total, '을를')} ${H.m(a, '과와')} ${H.m(b, '으로')} 가르기 할 수 있으므로 □ 안에 알맞은 수는 $${b}$이다.`
      };
    }
  });

  // 묶음 11 (번호 17, 18, 19) · 3단계: 수 모으기·가르기 도식에서 부분 구하기
  T.push({
    id: 'w10210',
    name: '모으기와 가르기에서 빈칸의 수 구하기',
    pages: [17, 18, 19],
    level: 3,
    gen(R) {
      const total = R.int(4, 9);
      const a = R.int(1, total - 1);
      const b = total - a;
      const style = R.int(0, 2);
      if (style === 0) {
        return {
          question: '모으기를 보고 □ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawSplitMergeE13H',
            input: {
              mode: 'numBond',
              dir: 'mergeH',
              a,
              b: '□',
              total
            }
          },
          answer: b,
          solution: `${H.m(a, '과와')} ${H.m(b, '을를')} 모으면 ${H.m(total, '이가')} 되므로 □ 안에 알맞은 수는 $${b}$이다.`
        };
      }
      const askLeft = style === 1;
      const ans = askLeft ? a : b;
      return {
        question: '가르기를 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawSplitMergeE05H',
          input: {
            mode: 'numSplit',
            dir: 'split',
            top: total,
            left: askLeft ? '□' : a,
            right: askLeft ? b : '□'
          }
        },
        answer: ans,
        solution: `${H.m(total, '을를')} ${H.m(a, '과와')} ${H.m(b, '으로')} 가르기 할 수 있으므로 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 묶음 12 (번호 20) · 1단계: 수 모으기 도식에서 합 구하기
  T.push({
    id: 'w10211',
    name: '두 수를 모으기 하기',
    pages: [20],
    level: 1,
    gen(R) {
      const total = R.int(3, 9);
      const a = R.int(1, total - 1);
      const b = total - a;
      return {
        question: '모으기를 해 보세요. □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawSplitMergeE05H',
          input: {
            mode: 'numSplit',
            dir: 'merge',
            top: '□',
            left: a,
            right: b
          }
        },
        answer: total,
        solution: `${H.m(a, '과와')} ${H.m(b, '을를')} 모으면 ${H.m(total, '이가')} 된다.`
      };
    }
  });

  // 묶음 13 (번호 21, 22) · 3단계: 모으기하여 주어진 수가 되는 두 수 짝 짓기
  T.push({
    id: 'w10212',
    name: '모으기하여 주어진 수가 되는 두 수 찾기',
    pages: [21, 22],
    level: 3,
    gen(R) {
      const target = R.int(6, 9);
      const pool = [];
      for (let i = 1; i < target; i++) pool.push(i);
      const leftVals = R.sample(pool, 3);
      const compVals = leftVals.map(v => target - v);
      const rightOrder = R.shuffle([0, 1, 2]);
      const labels = ['가', '나', '다'];
      const right = rightOrder.map((idx, i) => ({ label: labels[i], val: compVals[idx] }));
      const ansLabels = [0, 1, 2].map(i => labels[rightOrder.indexOf(i)]);
      const correct = `(1) ${ansLabels[0]}, (2) ${ansLabels[1]}, (3) ${ansLabels[2]}`;
      const perms = [
        [0, 1, 2],
        [0, 2, 1],
        [1, 0, 2],
        [1, 2, 0],
        [2, 0, 1],
        [2, 1, 0]
      ];
      const wrongs = perms
        .map(p => `(1) ${labels[p[0]]}, (2) ${labels[p[1]]}, (3) ${labels[p[2]]}`)
        .filter(s => s !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `모으기하여 ${H.m(target, '이가')} 되는 두 수를 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawMathBoxE13H',
          input: {
            mode: 'matchNumbers',
            left: [
              { label: '(1)', val: leftVals[0] },
              { label: '(2)', val: leftVals[1] },
              { label: '(3)', val: leftVals[2] }
            ],
            right
          }
        },
        choices,
        answer,
        solution: `모으기하여 ${H.m(target, '이가')} 되는 두 수는 (${leftVals[0]}, ${compVals[0]}), (${leftVals[1]}, ${compVals[1]}), (${leftVals[2]}, ${compVals[2]})이므로 ${correct}이다.`
      };
    }
  });

  // 묶음 14 (번호 23, 24) · 3단계: 그림을 보고 덧셈 이야기 완성하기
  T.push({
    id: 'w10213',
    name: '그림을 보고 덧셈 이야기 하기',
    pages: [23, 24],
    level: 3,
    gen(R) {
      const sceneType = R.int(0, 2);
      if (sceneType === 0) {
        const sitting = R.int(2, 6);
        const flying = R.int(1, 9 - sitting);
        const total = sitting + flying;
        const correct = `$${flying}$, $${total}$`;
        const wrongs = [
          `$${total}$, $${flying}$`,
          `$${sitting}$, $${total}$`,
          `$${flying + 1}$, $${total + 1}$`,
          `$${flying}$, $${total + 1}$`,
          `$${Math.max(1, sitting - flying)}$, $${total}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `그림을 보고 덧셈 이야기를 해 보세요. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n꽃밭에 나비 $${sitting}$마리가 있었는데 ㉠마리가 더 날아와서 나비는 모두 ㉡마리가 되었습니다.`,
          figure: {
            tool: 'drawSceneStoryE05H',
            input: {
              mode: 'meadowButterflies',
              sitting,
              flying
            }
          },
          choices,
          answer,
          solution: `나비 $${sitting}$마리에 $${flying}$마리가 더 날아왔으므로 모두 $${total}$마리가 된다. 따라서 ㉠은 $${flying}$, ㉡은 $${total}$이다.`
        };
      }
      if (sceneType === 1) {
        const running = R.int(2, 5);
        const sitting = R.int(2, 9 - running);
        const total = running + sitting;
        const correct = `$${running}$, $${sitting}$, $${total}$`;
        const wrongs = [
          `$${sitting}$, $${running}$, $${total}$`,
          `$${running}$, $${total}$, $${sitting}$`,
          `$${running + 1}$, $${sitting}$, $${total + 1}$`,
          `$${running}$, $${sitting + 1}$, $${total + 1}$`,
          `$${total}$, $${running}$, $${sitting}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `그림을 보고 덧셈 이야기를 하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n달리는 학생 ㉠명과 서 있는 학생 ㉡명을 합하면 학생은 모두 ㉢명입니다.`,
          figure: {
            tool: 'drawSceneE07H',
            input: {
              mode: 'trackKids',
              running,
              sitting
            }
          },
          choices,
          answer,
          solution: `달리는 학생 $${running}$명과 서 있는 학생 $${sitting}$명을 합하면 모두 $${total}$명이므로 ㉠은 $${running}$, ㉡은 $${sitting}$, ㉢은 $${total}$이다.`
        };
      }
      const hatKids = R.int(2, 5);
      const noHat = R.int(2, 9 - hatKids);
      const total = hatKids + noHat;
      const correct = `$${hatKids}$, $${noHat}$, $${total}$`;
      const wrongs = [
        `$${noHat}$, $${hatKids}$, $${total}$`,
        `$${hatKids}$, $${total}$, $${noHat}$`,
        `$${hatKids + 1}$, $${noHat}$, $${total + 1}$`,
        `$${hatKids}$, $${noHat + 1}$, $${total + 1}$`,
        `$${total}$, $${hatKids}$, $${noHat}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 덧셈 이야기를 하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n모자를 쓴 어린이 ㉠명과 모자를 쓰지 않은 어린이 ㉡명을 합하면 어린이는 모두 ㉢명입니다.`,
        figure: {
          tool: 'drawSceneE03H',
          input: {
            mode: 'playground',
            totalKids: total,
            hatKids
          }
        },
        choices,
        answer,
        solution: `모자를 쓴 어린이 $${hatKids}$명과 모자를 쓰지 않은 어린이 $${noHat}$명을 합하면 모두 $${total}$명이므로 ㉠은 $${hatKids}$, ㉡은 $${noHat}$, ㉢은 $${total}$이다.`
      };
    }
  });

  // 묶음 15 (번호 25, 26) · 4단계: 그림을 보고 뺄셈 이야기 완성하기
  T.push({
    id: 'w10214',
    name: '그림을 보고 뺄셈 이야기 하기',
    pages: [25, 26],
    level: 4,
    gen(R) {
      const sceneType = R.int(0, 1);
      if (sceneType === 0) {
        const kinds = ['바나나'];
        const kind = R.pick(kinds);
        const total = R.int(4, 9);
        const eaten = R.int(1, total - 1);
        const left = total - eaten;
        const correct = `$${eaten}$, $${left}$`;
        const wrongs = [
          `$${left}$, $${eaten}$`,
          `$${total}$, $${left}$`,
          `$${eaten + 1}$, $${Math.max(1, left - 1)}$`,
          `$${eaten}$, $${left + 1}$`,
          `$${Math.max(1, eaten - 1)}$, $${left + 1}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `그림을 보고 뺄셈 이야기를 해 보세요. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n${kind}${H.josa(kind, '이가')} $${total}$개 있었는데 ㉠개를 먹었으므로 ${kind}${H.josa(kind, '은는')} ㉡개가 남았습니다.`,
          figure: {
            tool: 'drawSceneStoryE05H',
            input: {
              mode: 'tableKid',
              kind,
              left,
              eaten
            }
          },
          choices,
          answer,
          solution: `$${total}$개 중에서 $${eaten}$개를 먹었으므로 $${left}$개가 남는다. 따라서 ㉠은 $${eaten}$, ㉡은 $${left}$이다.`
        };
      }
      const total = R.int(4, 7);
      const leave = R.int(1, Math.min(2, total - 1));
      const stay = total - leave;
      const correct = `$${total}$, $${leave}$, $${stay}$`;
      const wrongs = [
        `$${stay}$, $${leave}$, $${total}$`,
        `$${total}$, $${stay}$, $${leave}$`,
        `$${total + 1}$, $${leave}$, $${stay + 1}$`,
        `$${total}$, $${leave + 1}$, $${Math.max(1, stay - 1)}$`,
        `$${stay}$, $${total}$, $${leave}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 빼는 상황의 이야기를 만들려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n주차된 자동차가 ㉠대였는데 ㉡대가 나가려고 움직이므로 남은 자동차는 ㉢대가 됩니다.`,
        figure: {
          tool: 'drawStoryItemsw102',
          input: {
            mode: 'parking',
            stay,
            leave
          }
        },
        choices,
        answer,
        solution: `자동차 $${total}$대 중에서 $${leave}$대가 나가면 남은 자동차는 $${stay}$대이므로 ㉠은 $${total}$, ㉡은 $${leave}$, ㉢은 $${stay}$이다.`
      };
    }
  });

  // 묶음 16 (번호 27, 28) · 4단계: 그림을 보고 두 수를 비교하는 뺄셈 이야기 완성하기
  T.push({
    id: 'w10215',
    name: '그림을 보고 비교하는 이야기 하기',
    pages: [27, 28],
    level: 4,
    gen(R) {
      const sceneType = R.int(0, 1);
      const a = R.int(4, 6);
      const b = R.int(1, a - 1);
      const diff = a - b;
      const correct = `$${a}$, $${b}$, $${diff}$`;
      const wrongs = [
        `$${b}$, $${a}$, $${diff}$`,
        `$${a}$, $${b}$, $${a + b}$`,
        `$${a}$, $${diff}$, $${b}$`,
        `$${a + 1}$, $${b}$, $${diff + 1}$`,
        `$${a}$, $${b + 1}$, $${Math.max(1, diff - 1)}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      if (sceneType === 0) {
        return {
          question: `그림을 보고 이야기해 보려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n달리는 학생은 ㉠명이고 서 있는 학생은 ㉡명이므로 두 수를 비교하면 달리는 학생이 ㉢명 더 많습니다.`,
          figure: {
            tool: 'drawSceneE07H',
            input: {
              mode: 'trackKids',
              running: a,
              sitting: b
            }
          },
          choices,
          answer,
          solution: `달리는 학생은 $${a}$명이고 서 있는 학생은 $${b}$명이므로 $${a}-${b}=${diff}$명 더 많다. 따라서 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${diff}$이다.`
        };
      }
      return {
        question: `그림을 보고 이야기해 보려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n꽃밭에 앉아 있는 나비는 ㉠마리이고 날고 있는 나비는 ㉡마리이므로 두 수를 비교하면 앉아 있는 나비가 ㉢마리 더 많습니다.`,
        figure: {
          tool: 'drawSceneStoryE05H',
          input: {
            mode: 'meadowButterflies',
            sitting: a,
            flying: b
          }
        },
        choices,
        answer,
        solution: `앉아 있는 나비는 $${a}$마리이고 날고 있는 나비는 $${b}$마리이므로 $${a}-${b}=${diff}$마리 더 많다. 따라서 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${diff}$이다.`
      };
    }
  });

  // 묶음 17 (번호 29, 30) · 3단계: 그림을 보고 이야기를 잘못한 것 찾기
  T.push({
    id: 'w10216',
    name: '그림을 보고 이야기를 잘못한 것 찾기',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const theme = R.pick([
        { k1: '우유', k2: '주스', place: '냉장고에', unit: '개', totalWord: '음료는' },
        { k1: '버스', k2: '트럭', place: '주차장에', unit: '대', totalWord: '주차된 차는' }
      ]);
      let c1 = R.int(2, 5);
      let c2 = R.int(2, 5);
      while (c1 === c2 || c1 + c2 > 9) {
        c1 = R.int(2, 5);
        c2 = R.int(2, 5);
      }
      const sum = c1 + c2;
      const diff = Math.abs(c1 - c2);
      const moreKind = c1 > c2 ? theme.k1 : theme.k2;
      const lessKind = c1 > c2 ? theme.k2 : theme.k1;
      const wrongIsGa = R.int(0, 1) === 0;
      const wrongSum = sum + R.pick([1, -1]);
      const wrongDiff = diff + 1;

      const ga = `${theme.place} ${theme.k1}${H.josa(theme.k1, '이가')} ${c1}${theme.unit}, ${theme.k2}${H.josa(theme.k2, '이가')} ${c2}${theme.unit} 있으므로 ${theme.totalWord} 모두 ${wrongIsGa ? wrongSum : sum}${theme.unit}입니다.`;
      const na = `${theme.place} ${theme.k1}${H.josa(theme.k1, '이가')} ${c1}${theme.unit}, ${theme.k2}${H.josa(theme.k2, '이가')} ${c2}${theme.unit} 있으므로 ${moreKind}${H.josa(moreKind, '은는')} ${lessKind}보다 ${wrongIsGa ? diff : wrongDiff}${theme.unit} 더 많습니다.`;

      const correct = wrongIsGa
        ? `가 (모두 $${sum}$${theme.unit})`
        : `나 ($${diff}$${theme.unit} 더 많음)`;
      const wrongs = [
        wrongIsGa ? `나 ($${diff}$${theme.unit} 더 많음)` : `가 (모두 $${sum}$${theme.unit})`,
        `가 (모두 $${wrongSum + 1}$${theme.unit})`,
        `나 ($${wrongDiff + 1}$${theme.unit} 더 많음)`,
        `가 (모두 $${Math.max(2, sum - 2)}$${theme.unit})`,
        `나 ($${diff + 2}$${theme.unit} 더 많음)`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 이야기를 잘못한 것의 기호와 바르게 고친 내용을 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStoryItemsw102',
          input: {
            mode: 'twoItemsBox',
            kind1: theme.k1,
            count1: c1,
            kind2: theme.k2,
            count2: c2,
            ga,
            na
          }
        },
        choices,
        answer,
        solution: wrongIsGa
          ? `${theme.k1} $${c1}$${theme.unit}와 ${theme.k2} $${c2}$${theme.unit}를 합하면 모두 $${sum}$${theme.unit}이므로 잘못 말한 것은 가이다.`
          : `${moreKind}${H.josa(moreKind, '은는')} ${lessKind}보다 $${diff}$${theme.unit} 더 많으므로 잘못 말한 것은 나이다.`
      };
    }
  });

  // 묶음 18 (번호 31, 32) · 3단계: 물건 묶음 그림과 알맞은 덧셈식 짝 짓기
  T.push({
    id: 'w10217',
    name: '그림에 알맞은 덧셈식 짝 짓기',
    pages: [31, 32],
    level: 3,
    gen(R) {
      const pairs = [];
      const usedSums = new Set();
      while (pairs.length < 4) {
        const a = R.int(1, 6);
        const b = R.int(1, 9 - a);
        const key = `${a}+${b}`;
        if (!usedSums.has(key)) {
          usedSums.add(key);
          pairs.push([a, b]);
        }
      }
      const kinds = R.sample(['강아지', '고양이', '토끼', '병아리', '사과', '딸기'], 3);
      const top = [0, 1, 2].map(i => ({
        label: `(${i + 1})`,
        bgColor: ['#d8f3ff', '#dff7d8', '#ffe6f0'][i],
        type: 'split',
        kind1: kinds[i],
        c1: pairs[i][0],
        c2: pairs[i][1]
      }));
      const order = R.shuffle([0, 1, 2, 3]);
      const botLabels = ['가', '나', '다', '라'];
      const bot = order.map((idx, i) => ({
        label: botLabels[i],
        text: `${pairs[idx][0]}+${pairs[idx][1]}=${pairs[idx][0] + pairs[idx][1]}`
      }));
      const ans = [0, 1, 2].map(i => botLabels[order.indexOf(i)]);
      const correct = `(1) ${ans[0]}, (2) ${ans[1]}, (3) ${ans[2]}`;
      const wrongs = [];
      for (const p of [
        [0, 1, 2],
        [1, 0, 2],
        [2, 1, 0],
        [0, 2, 3],
        [3, 1, 0],
        [1, 3, 2],
        [2, 3, 1]
      ]) {
        const s = `(1) ${botLabels[p[0]]}, (2) ${botLabels[p[1]]}, (3) ${botLabels[p[2]]}`;
        if (s !== correct) wrongs.push(s);
      }
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림에 알맞은 덧셈식을 찾아 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMatchAndCountE233H',
          input: {
            mode: 'matchGroups',
            top,
            bot
          }
        },
        choices,
        answer,
        solution: `(1)은 $${pairs[0][0]}+${pairs[0][1]}=${pairs[0][0] + pairs[0][1]}$, (2)는 $${pairs[1][0]}+${pairs[1][1]}=${pairs[1][0] + pairs[1][1]}$, (3)은 $${pairs[2][0]}+${pairs[2][1]}=${pairs[2][0] + pairs[2][1]}$이므로 ${correct}이다.`
      };
    }
  });

  // 묶음 19 (번호 33, 34) · 1단계: 주사위 눈 그림을 보고 덧셈식 쓰기
  T.push({
    id: 'w10218',
    name: '주사위 그림을 보고 덧셈식 완성하기',
    pages: [33, 34],
    level: 1,
    gen(R) {
      const a = R.int(1, 5);
      const b = R.int(1, Math.min(6, 9 - a));
      const sum = a + b;
      const color = R.pick(['파랑', '초록', '분홍', '주황', '보라']);
      const correct = `$${b}$, $${sum}$`;
      const wrongs = [
        `$${sum}$, $${b}$`,
        `$${a}$, $${sum}$`,
        `$${b + 1}$, $${sum + 1}$`,
        `$${Math.max(1, b - 1)}$, $${sum}$`,
        `$${b}$, $${sum + 1}$`,
        `$${a}$, $${b}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 덧셈식을 쓰려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$${a}+$ ㉠ $=$ ㉡`,
        figure: {
          tool: 'drawItemsE23H',
          input: {
            mode: 'diceRow',
            dice: [a, b],
            color
          }
        },
        choices,
        answer,
        solution: `주사위 눈이 $${a}$와 $${b}$이므로 $${a}+${b}=${sum}$이다. 따라서 ㉠은 $${b}$, ㉡은 $${sum}$이다.`
      };
    }
  });

  // 묶음 20 (번호 35, 36, 37, 38) · 3단계: 그림에 알맞은 덧셈식을 쓰고 읽기
  T.push({
    id: 'w10219',
    name: '그림에 알맞은 덧셈식을 쓰고 읽기',
    pages: [35, 36, 37, 38],
    level: 3,
    gen(R) {
      const a = R.int(1, 6);
      const b = R.int(1, 9 - a);
      const sum = a + b;
      const sceneType = R.int(0, 1);
      let figure;
      if (sceneType === 0) {
        figure = {
          tool: 'drawSceneE13H',
          input: {
            mode: 'tableCups',
            green: a,
            pink: b,
            eq: [String(a), '+', '㉠', '=', '㉡']
          }
        };
      } else if (sceneType === 1) {
        const kind = R.pick(['빵', '사과', '바나나', '딸기', '쿠키']);
        figure = {
          tool: 'drawSceneStoryE05H',
          input: {
            mode: 'twoPlates',
            kind,
            left: a,
            right: b
          }
        };
      } else {
        figure = {
          tool: 'drawObjectSceneE11H',
          input: {
            mode: 'pond',
            kind: '물고기',
            inside: a,
            outside: b
          }
        };
      }
      const askForm = R.int(0, 1);
      if (askForm === 0) {
        const correct = `$${b}$, $${sum}$, 더하기, 합`;
        const wrongs = [
          `$${sum}$, $${b}$, 더하기, 합`,
          `$${b}$, $${sum}$, 빼기, 차`,
          `$${b}$, $${sum}$, 더하기, 차`,
          `$${a}$, $${sum}$, 더하기, 합`,
          `$${b + 1}$, $${sum + 1}$, 더하기, 합`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `그림에 알맞은 덧셈식을 쓰고 읽으려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수나 말을 차례로 짝 지은 것을 고르세요.\n[쓰기] $${a}+$ ㉠ $=$ ㉡\n[읽기] · $${a}$ ㉢ $${b}$${H.josa(b, '은는')} ㉡${H.josa(sum, '과와')} 같습니다.\n· ${H.m(a, '과와')} $${b}$의 ㉣은 ㉡입니다.`,
          figure,
          choices,
          answer,
          solution: `덧셈식은 $${a}+${b}=${sum}$이고, '$${a}$ 더하기 $${b}$${H.josa(b, '은는')} $${sum}$${H.josa(sum, '과와')} 같습니다.' 또는 '$${a}$${H.josa(a, '과와')} $${b}$의 합은 $${sum}$입니다.'라고 읽는다.`
        };
      }
      const correct = `$${b}$, $${sum}$, 더하기, $${b}$`;
      const wrongs = [
        `$${sum}$, $${b}$, 더하기, $${sum}$`,
        `$${b}$, $${sum}$, 빼기, $${b}$`,
        `$${b}$, $${sum}$, 더하기, $${a}$`,
        `$${a}$, $${sum}$, 더하기, $${a}$`,
        `$${b + 1}$, $${sum + 1}$, 더하기, $${b + 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `그림에 알맞은 덧셈식을 쓰고 읽으려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수나 말을 차례로 짝 지은 것을 고르세요.\n[쓰기] $${a}+$ ㉠ $=$ ㉡\n[읽기] · $${a}$ ㉢ $${b}$${H.josa(b, '은는')} ㉡${H.josa(sum, '과와')} 같습니다.\n· ${H.m(a, '과와')} ㉣의 합은 ㉡입니다.`,
        figure,
        choices,
        answer,
        solution: `덧셈식은 $${a}+${b}=${sum}$이고, '$${a}$ 더하기 $${b}$${H.josa(b, '은는')} $${sum}$${H.josa(sum, '과와')} 같습니다.', '$${a}$${H.josa(a, '과와')} $${b}$의 합은 $${sum}$입니다.'라고 읽는다.`
      };
    }
  });

  // 묶음 21 (번호 39) · 2단계: 10칸 배열판을 보고 1 더하기 덧셈식 쓰기 (2단계)
  T.push({
    id: 'w10220',
    name: '배열판을 보고 덧셈식 쓰기 (2단계)',
    pages: [39],
    level: 2,
    gen(R) {
      const a = R.int(3, 8);
      const b = 1;
      const sum = a + b;
      const correct = `$${a}$, $${sum}$`;
      const wrongs = [
        `$${sum}$, $${a}$`,
        `$${a + 1}$, $${sum + 1}$`,
        `$${a - 1}$, $${sum}$`,
        `$${a}$, $${sum + 1}$`,
        `$${b}$, $${sum}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 덧셈식을 쓰려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMathDiagramE05H',
          input: {
            mode: 'tenframe',
            count: sum,
            color: R.pick(['파랑', '초록', '주황', '보라']),
            expr: '㉠ + 1 = ㉡'
          }
        },
        choices,
        answer,
        solution: `$${a}$개와 $1$개를 더하면 $${sum}$개이므로 $${a}+1=${sum}$이다. 따라서 ㉠은 $${a}$, ㉡은 $${sum}$이다.`
      };
    }
  });

  // 묶음 22 (번호 40) · 3단계: 두 색의 10칸 배열판을 보고 덧셈식 쓰기
  T.push({
    id: 'w10221',
    name: '두 색 동그라미 배열판을 보고 덧셈식 쓰기',
    pages: [40],
    level: 3,
    gen(R) {
      const a = R.int(1, 5);
      const b = R.int(1, Math.min(5, 9 - a));
      const sum = a + b;
      const correct = `$${b}$, $${sum}$`;
      const wrongs = [
        `$${sum}$, $${b}$`,
        `$${a}$, $${sum}$`,
        `$${b + 1}$, $${sum + 1}$`,
        `$${Math.max(1, b - 1)}$, $${sum}$`,
        `$${b}$, $${sum + 1}$`,
        `$${a}$, $${b}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 덧셈식을 쓰려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$${a}+$ ㉠ $=$ ㉡`,
        figure: {
          tool: 'drawEquationE07H',
          input: {
            mode: 'tenFrameAdd',
            a,
            b
          }
        },
        choices,
        answer,
        solution: `주황색 동그라미 $${a}$개와 초록색 동그라미 $${b}$개를 합하면 $${sum}$개이므로 $${a}+${b}=${sum}$이다. 따라서 ㉠은 $${b}$, ㉡은 $${sum}$이다.`
      };
    }
  });

  // 묶음 23 (번호 41, 42) · 3단계: 10칸 배열판을 보고 덧셈식 쓰기 (3단계)
  T.push({
    id: 'w10222',
    name: '배열판을 보고 덧셈식 쓰기 (3단계)',
    pages: [41, 42],
    level: 3,
    gen(R) {
      const style = R.int(0, 1);
      if (style === 0) {
        const a = 5;
        const b = R.int(1, 4);
        const sum = a + b;
        const correct = `$${a}$, $${sum}$`;
        const wrongs = [
          `$${sum}$, $${a}$`,
          `$${b}$, $${sum}$`,
          `$${a + 1}$, $${sum + 1}$`,
          `$${a - 1}$, $${sum}$`,
          `$${a}$, $${sum + 1}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '그림을 보고 덧셈식을 쓰려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawMathDiagramE05H',
            input: {
              mode: 'tenframe',
              count: sum,
              color: R.pick(['초록', '파랑', '보라', '주황']),
              expr: `㉠ + ${b} = ㉡`
            }
          },
          choices,
          answer,
          solution: `윗줄 $${a}$개와 아랫줄 $${b}$개를 더하면 $${sum}$개이므로 $${a}+${b}=${sum}$이다. 따라서 ㉠은 $${a}$, ㉡은 $${sum}$이다.`
        };
      }
      const b = 5;
      const a = R.int(1, 4);
      const sum = a + b;
      const correct = `$${b}$, $${sum}$`;
      const wrongs = [
        `$${sum}$, $${b}$`,
        `$${a}$, $${sum}$`,
        `$${b + 1}$, $${sum + 1}$`,
        `$${b - 1}$, $${sum}$`,
        `$${b}$, $${sum + 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 덧셈식을 쓰려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMathDiagramE05H',
          input: {
            mode: 'tenframe',
            count: sum,
            color: R.pick(['초록', '파랑', '보라', '주황']),
            expr: `${a} + ㉠ = ㉡`
          }
        },
        choices,
        answer,
        solution: `$${a}$개와 $${b}$개를 더하면 $${sum}$개이므로 $${a}+${b}=${sum}$이다. 따라서 ㉠은 $${b}$, ㉡은 $${sum}$이다.`
      };
    }
  });

  // 묶음 24 (번호 43, 44) · 3단계: 물건 묶음 그림과 구슬 모형을 알맞게 짝 짓기
  T.push({
    id: 'w10223',
    name: '그림과 개수가 같은 구슬 그림 찾기',
    pages: [43, 44],
    level: 3,
    gen(R) {
      const topKind = R.pick(['딸기', '도넛', '케이크', '사과']);
      const a = R.int(3, 5);
      const b = R.int(2, 4);
      const arrowAdd = R.int(0, 1) === 1;
      const gaIsCorrect = R.int(0, 1) === 0;
      const wrongA = a === 5 ? 4 : a + 1;
      const choicesFig = gaIsCorrect
        ? [
            { label: '가', c1: a, c2: b },
            { label: '나', c1: wrongA, c2: b }
          ]
        : [
            { label: '가', c1: wrongA, c2: b },
            { label: '나', c1: a, c2: b }
          ];
      const ansLabel = gaIsCorrect ? '가' : '나';
      const sum = a + b;
      const correct = `${ansLabel} ($${a}+${b}=${sum}$)`;
      const otherLabel = gaIsCorrect ? '나' : '가';
      const wrongs = [
        `${otherLabel} ($${wrongA}+${b}=${wrongA + b}$)`,
        `${otherLabel} ($${a}+${b}=${sum}$)`,
        `${ansLabel} ($${wrongA}+${b}=${wrongA + b}$)`,
        `${ansLabel} ($${a}+${b + 1}=${sum + 1}$)`,
        `${otherLabel} ($${a}+${b + 1}=${sum + 1}$)`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '위쪽 그림을 바르게 나타낸 구슬 그림의 기호와 덧셈식을 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawStoryItemsw102',
          input: {
            mode: 'twoGroupChoice',
            topKind,
            a,
            b,
            arrowAdd,
            choices: choicesFig
          }
        },
        choices,
        answer,
        solution: `${topKind} $${a}$개와 $${b}$개를 나타내므로 파란 구슬 $${a}$개와 초록 구슬 $${b}$개가 있는 ${ansLabel}이고, 덧셈식은 $${a}+${b}=${sum}$이다.`
      };
    }
  });

    T.forEach(t => { const g = t.gen; t.gen = R => { const q = g(R); const f = q.figure;
    if (f && f.tool === 'drawSplitMergeE13H' && !['사과', '딸기', '귤', '수박', '배', '레몬', '큐브'].includes(f.input.kind)) f.input.kind = ['사과', '딸기', '귤', '수박', '배', '레몬'][(f.input.total || 0) % 6];
    return q; }; });
  return {
    unit: 'w102',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w102',e)}}
