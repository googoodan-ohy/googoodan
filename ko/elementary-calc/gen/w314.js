// ---- w314
if(!CALLS['w314']){CALLS['w314']=1;try{
/**
 * drawCakeSlicew314(input) : 직육면체 케이크를 n조각으로 나누어 남은 조각과 먹은(투명) 조각을 그린다.
 * 필드: { total: number(6~10), left: number(1~total-1) }
 * 예시: { total: 8, left: 6 }
 */
function drawCakeSlicew314(input) {
  const total = input.total || 8;
  const left = input.left || 6;
  const cols = total / 2;
  const W = 260, H = 180;
  const sw = 24, sh = 38, dx = 10, dy = -10;
  const startX = (W - (cols * sw + 2 * dx)) / 2;
  const startY = 48;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  function drawPiece(x, y, isLeft) {
    const op = isLeft ? '1' : '0.22';
    const topFill = isLeft ? '#D9F0E9' : '#EBF7F3';
    const frontFill = isLeft ? '#AEDDCF' : '#EBF7F3';
    const sideFill = isLeft ? '#8ACBB7' : '#D9F0E9';
    const stroke = '#176E5C';
    let g = `<g opacity="${op}">`;
    // front
    g += `<rect x="${x}" y="${y}" width="${sw}" height="${sh}" fill="${frontFill}" stroke="${stroke}" stroke-width="1.3"/>`;
    // layers on front
    g += `<line x1="${x}" y1="${y + sh * 0.33}" x2="${x + sw}" y2="${y + sh * 0.33}" stroke="${stroke}" stroke-width="0.9"/>`;
    g += `<line x1="${x}" y1="${y + sh * 0.66}" x2="${x + sw}" y2="${y + sh * 0.66}" stroke="${stroke}" stroke-width="0.9"/>`;
    // top
    g += `<polygon points="${x},${y} ${x + dx},${y + dy} ${x + sw + dx},${y + dy} ${x + sw},${y}" fill="${topFill}" stroke="${stroke}" stroke-width="1.3"/>`;
    // right side
    g += `<polygon points="${x + sw},${y} ${x + sw + dx},${y + dy} ${x + sw + dx},${y + sh + dy} ${x + sw},${y + sh}" fill="${sideFill}" stroke="${stroke}" stroke-width="1.3"/>`;
    g += `</g>`;
    return g;
  }

  // back row (row 0), front row (row 1)
  let idx = 0;
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < cols; c++) {
      const px = startX + c * (sw + 3) + (1 - r) * (dx + 2);
      const py = startY + r * 22 - (1 - r) * dy;
      const isLeft = idx < left;
      svg += drawPiece(px, py, isLeft);
      idx++;
    }
  }

  // bottom bracket and text
  const by = 128;
  svg += `<path d="M 38 ${by} L 26 ${by} L 26 ${by + 30} L 38 ${by + 30}" fill="none" stroke="#1B3A5B" stroke-width="1.4"/>`;
  svg += `<text x="42" y="${by + 5}" font-size="15" fill="#1B3A5B" font-family="sans-serif">남은 부분은 전체의</text>`;
  svg += `<rect x="172" y="${by - 12}" width="24" height="22" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>`;
  svg += `<text x="184" y="${by + 4}" font-size="15" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">㉠</text>`;
  svg += `<text x="202" y="${by + 5}" font-size="15" fill="#1B3A5B" font-family="sans-serif">입니다.</text>`;

  svg += `<text x="42" y="${by + 35}" font-size="15" fill="#1B3A5B" font-family="sans-serif">먹은 부분은 전체의</text>`;
  svg += `<rect x="172" y="${by + 18}" width="24" height="22" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>`;
  svg += `<text x="184" y="${by + 34}" font-size="15" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">㉡</text>`;
  svg += `<text x="202" y="${by + 35}" font-size="15" fill="#1B3A5B" font-family="sans-serif">입니다.</text>`;

  svg += `</svg>`;
  return svg;
}

/**
 * drawUnitWholeFindw314(input) : 단위분수 또는 진분수 조각(정삼각형 또는 정사각형 격자)과 가, 나 두 후보 도형을 그린다.
 * 필드: { kind: 'tri'|'grid', num: number, den: number, gaCount: number, naCount: number, gaShape?: string, naShape?: string }
 */
function drawUnitWholeFindw314(input) {
  const kind = input.kind || 'tri';
  const num = input.num || 1;
  const den = input.den || 9;
  const gaCount = input.gaCount || 8;
  const naCount = input.naCount || 9;
  const W = 330, H = 150;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // Left prompt box
  svg += `<rect x="10" y="12" width="76" height="124" rx="4" fill="none" stroke="#176E5C" stroke-width="1.4"/>`;
  if (kind === 'tri') {
    const s = 26, h = s * Math.sqrt(3) / 2;
    const cx = 48, cy = 44;
    svg += `<polygon points="${cx},${cy - h / 2} ${cx - s / 2},${cy + h / 2} ${cx + s / 2},${cy + h / 2}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.4"/>`;
  } else {
    const s = 18;
    const sx = 48 - (num * s) / 2, sy = 34;
    for (let i = 0; i < num; i++) {
      svg += `<rect x="${sx + i * s}" y="${sy}" width="${s}" height="${s}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.4"/>`;
    }
  }
  // fraction num/den
  svg += `<text x="48" y="92" font-size="16" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${num}</text>`;
  svg += `<line x1="36" y1="98" x2="60" y2="98" stroke="#1B3A5B" stroke-width="1.4"/>`;
  svg += `<text x="48" y="116" font-size="16" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${den}</text>`;

  function drawTriGrid(ox, oy, count) {
    const s = 24, h = s * Math.sqrt(3) / 2;
    let g = '';
    if (count === 9) {
      // 3-row pyramid (1, 3, 5)
      for (let r = 0; r < 3; r++) {
        const y0 = oy + r * h;
        const xStart = ox - (r * s) / 2;
        for (let k = 0; k <= 2 * r; k++) {
          const x = xStart + (k * s) / 2;
          const up = k % 2 === 0;
          const pts = up
            ? `${x},${y0} ${x - s / 2},${y0 + h} ${x + s / 2},${y0 + h}`
            : `${x - s / 2},${y0} ${x + s / 2},${y0} ${x},${y0 + h}`;
          g += `<polygon points="${pts}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.2" stroke-dasharray="2,2"/>`;
        }
      }
      g += `<polygon points="${ox},${oy} ${ox - 1.5 * s},${oy + 3 * h} ${ox + 1.5 * s},${oy + 3 * h}" fill="none" stroke="#176E5C" stroke-width="1.6"/>`;
    } else if (count === 4) {
      // 2-row pyramid (1, 3)
      for (let r = 0; r < 2; r++) {
        const y0 = oy + 12 + r * h;
        const xStart = ox - (r * s) / 2;
        for (let k = 0; k <= 2 * r; k++) {
          const x = xStart + (k * s) / 2;
          const up = k % 2 === 0;
          const pts = up
            ? `${x},${y0} ${x - s / 2},${y0 + h} ${x + s / 2},${y0 + h}`
            : `${x - s / 2},${y0} ${x + s / 2},${y0} ${x},${y0 + h}`;
          g += `<polygon points="${pts}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.2" stroke-dasharray="2,2"/>`;
        }
      }
      g += `<polygon points="${ox},${oy + 12} ${ox - s},${oy + 12 + 2 * h} ${ox + s},${oy + 12 + 2 * h}" fill="none" stroke="#176E5C" stroke-width="1.6"/>`;
    } else if (count === 6) {
      // hexagon of 6 triangles
      const cy = oy + 32;
      for (let i = 0; i < 6; i++) {
        const a1 = (i * 60) * Math.PI / 180;
        const a2 = ((i + 1) * 60) * Math.PI / 180;
        const x1 = (ox + s * Math.cos(a1)).toFixed(1), y1 = (cy + s * Math.sin(a1)).toFixed(1);
        const x2 = (ox + s * Math.cos(a2)).toFixed(1), y2 = (cy + s * Math.sin(a2)).toFixed(1);
        g += `<polygon points="${ox},${cy} ${x1},${y1} ${x2},${y2}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.3"/>`;
      }
    } else {
      // 8 triangles (2 rows of 4: trapezoid/hexagon-like)
      const y0 = oy + 12;
      for (let k = 0; k < 5; k++) {
        const x = ox - s + (k * s) / 2;
        const up = k % 2 === 0;
        const pts = up
          ? `${x},${y0} ${x - s / 2},${y0 + h} ${x + s / 2},${y0 + h}`
          : `${x - s / 2},${y0} ${x + s / 2},${y0} ${x},${y0 + h}`;
        g += `<polygon points="${pts}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.3"/>`;
      }
      for (let k = 1; k < 4; k++) {
        const x = ox - s + (k * s) / 2;
        const up = k % 2 === 1;
        const pts = up
          ? `${x},${y0 + h} ${x - s / 2},${y0 + 2 * h} ${x + s / 2},${y0 + 2 * h}`
          : `${x - s / 2},${y0 + h} ${x + s / 2},${y0 + h} ${x},${y0 + 2 * h}`;
        g += `<polygon points="${pts}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.3"/>`;
      }
    }
    return g;
  }

  function drawSquareGrid(ox, oy, cols, rows) {
    const s = 18;
    const sx = ox - (cols * s) / 2;
    const sy = oy - (rows * s) / 2;
    let g = '';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        g += `<rect x="${sx + c * s}" y="${sy + r * s}" width="${s}" height="${s}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.2" stroke-dasharray="2,2"/>`;
      }
    }
    g += `<rect x="${sx}" y="${sy}" width="${cols * s}" height="${rows * s}" fill="none" stroke="#176E5C" stroke-width="1.6"/>`;
    return g;
  }

  svg += `<text x="104" y="30" font-size="15" fill="#1B3A5B" font-family="sans-serif">가</text>`;
  svg += `<text x="218" y="30" font-size="15" fill="#1B3A5B" font-family="sans-serif">나</text>`;

  if (kind === 'tri') {
    svg += drawTriGrid(155, 42, gaCount);
    svg += drawTriGrid(272, 42, naCount);
  } else {
    const gaDims = input.gaDims || [2, 4];
    const naDims = input.naDims || [3, 3];
    svg += drawSquareGrid(155, 78, gaDims[0], gaDims[1]);
    svg += drawSquareGrid(272, 78, naDims[0], naDims[1]);
  }

  svg += `</svg>`;
  return svg;
}

/**
 * drawCmToMmw314(input) : 1 cm를 똑같이 10으로 나눈 수직선과 분수 빈칸 상자를 그린다.
 * 필드: { mm: number(1~9), mode: 'singleBox'|'fracBox', box1?: string, box2?: string }
 */
function drawCmToMmw314(input) {
  const mm = input.mm || 6;
  const mode = input.mode || 'singleBox';
  const W = 310, H = 105;
  const x0 = 24, x1 = 284, yLine = 38;
  const step = (x1 - x0) / 10;
  const xm = x0 + mm * step;

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  // top dashed arc for 1 cm
  svg += `<path d="M ${x0} ${yLine - 8} Q ${(x0 + x1) / 2} 4 ${x1} ${yLine - 8}" fill="none" stroke="#1B3A5B" stroke-width="1.2" stroke-dasharray="3,3"/>`;
  svg += `<rect x="${(x0 + x1) / 2 - 22}" y="6" width="44" height="18" fill="#FFFFFF"/>`;
  svg += `<text x="${(x0 + x1) / 2}" y="20" font-size="15" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">1 cm</text>`;

  // highlighted segment for mm
  svg += `<line x1="${x0}" y1="${yLine}" x2="${xm}" y2="${yLine}" stroke="#ED764B" stroke-width="4.5"/>`;
  svg += `<line x1="${xm}" y1="${yLine}" x2="${x1}" y2="${yLine}" stroke="#1B3A5B" stroke-width="1.8"/>`;

  for (let i = 0; i <= 10; i++) {
    const x = x0 + i * step;
    const h = (i === 0 || i === 10) ? 7 : 5;
    svg += `<line x1="${x}" y1="${yLine - h}" x2="${x}" y2="${yLine + h}" stroke="#1B3A5B" stroke-width="1.5"/>`;
  }

  // bottom arc for mm
  const bx = (x0 + xm) / 2;
  svg += `<path d="M ${x0} ${yLine + 6} Q ${bx} ${yLine + 20} ${xm} ${yLine + 6}" fill="none" stroke="#ED764B" stroke-width="1.3"/>`;

  if (mode === 'singleBox') {
    const label = input.box1 || '□';
    svg += `<rect x="${bx - 18}" y="${yLine + 16}" width="36" height="36" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>`;
    svg += `<text x="${bx}" y="${yLine + 40}" font-size="16" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${label}</text>`;
  } else {
    const b1 = input.box1 || '㉠';
    const b2 = input.box2 || '㉡';
    svg += `<rect x="${bx - 15}" y="${yLine + 14}" width="30" height="20" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.3"/>`;
    svg += `<text x="${bx}" y="${yLine + 29}" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${b1}</text>`;
    svg += `<line x1="${bx - 18}" y1="${yLine + 37}" x2="${bx + 18}" y2="${yLine + 37}" stroke="#1B3A5B" stroke-width="1.4"/>`;
    svg += `<rect x="${bx - 15}" y="${yLine + 40}" width="30" height="20" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.3"/>`;
    svg += `<text x="${bx}" y="${yLine + 55}" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${b2}</text>`;
  }

  svg += `</svg>`;
  return svg;
}

/**
 * drawMultiUnitDecw314(input) : 자연수와 소수(예: 2.9, 2.7)를 나타내는 다중 띠 모형 또는 2x5 격자 모형을 그린다.
 * 필드: { mode: 'strip'|'grids', maxUnit: number(2~4), tenths: number(1~29) }
 */
function drawMultiUnitDecw314(input) {
  const mode = input.mode || 'strip';
  const maxUnit = input.maxUnit || 3;
  const tenths = input.tenths || 27;

  if (mode === 'strip') {
    const W = 330, H = 75;
    const x0 = 18, x1 = 312, y0 = 16, h = 24;
    const totalSub = maxUnit * 10;
    const subW = (x1 - x0) / totalSub;
    let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    for (let i = 0; i < totalSub; i++) {
      const fill = i < tenths ? '#AEDDCF' : '#FFFFFF';
      svg += `<rect x="${x0 + i * subW}" y="${y0}" width="${subW}" height="${h}" fill="${fill}" stroke="#176E5C" stroke-width="0.8" stroke-dasharray="2,2"/>`;
    }
    for (let u = 0; u <= maxUnit; u++) {
      const xu = x0 + u * 10 * subW;
      svg += `<line x1="${xu}" y1="${y0}" x2="${xu}" y2="${y0 + h}" stroke="#176E5C" stroke-width="1.8"/>`;
      svg += `<text x="${xu}" y="${y0 + h + 20}" font-size="15" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${u}</text>`;
    }
    svg += `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${h}" fill="none" stroke="#176E5C" stroke-width="1.8"/>`;
    svg += `</svg>`;
    return svg;
  } else {
    const W = 320, H = 115;
    const cw = 30, ch = 16;
    const boxW = cw * 2, boxH = ch * 5;
    const gap = 22;
    const totalW = maxUnit * boxW + (maxUnit - 1) * gap;
    const startX = (W - totalW) / 2, startY = 16;
    let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
    let count = 0;
    for (let u = 0; u < maxUnit; u++) {
      const bx = startX + u * (boxW + gap);
      for (let c = 0; c < 2; c++) {
        for (let r = 0; r < 5; r++) {
          const isFilled = count < tenths;
          count++;
          const fill = isFilled ? '#AEDDCF' : '#FFFFFF';
          svg += `<rect x="${bx + c * cw}" y="${startY + (4 - r) * ch}" width="${cw}" height="${ch}" fill="${fill}" stroke="#176E5C" stroke-width="0.9" stroke-dasharray="2,2"/>`;
        }
      }
      svg += `<rect x="${bx}" y="${startY}" width="${boxW}" height="${boxH}" fill="none" stroke="#176E5C" stroke-width="1.6"/>`;
    }
    svg += `</svg>`;
    return svg;
  }
}

const NEW_TOOLS = {
  drawCakeSlicew314,
  drawUnitWholeFindw314,
  drawCmToMmw314,
  drawMultiUnitDecw314
};

REGISTER((function (H) {
  const T = [];

  const KOR_DIGITS = ['영', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  const COLORS = ['분홍', '초록', '파랑', '주황', '노랑', '보라'];
  const BOYS = ['민준', '현수', '도윤', '진우', '성진', '태훈', '세창', '석희'];
  const GIRLS = ['수민', '혜교', '지우', '하늘', '승이', '현주', '은수', '윤주', '서현', '민정', '나영', '서연', '현지'];

  // 묶음 1 (번호 1, 2) - 3단계
  T.push({
    id: 'w31401',
    name: '분수 막대를 보고 단위분수의 개수 알기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const d = R.int(5, 10);
      const nums = R.sample(Array.from({ length: d - 2 }, (_, i) => i + 2), 2).sort((a, b) => a - b);
      const n1 = nums[0], n2 = nums[1];
      const color = R.pick(COLORS);
      const askWhich = R.int(0, 1);
      const target = askWhich === 0 ? n1 : n2;
      const fTarget = `\\frac{${target}}{${d}}`;
      const fUnit = `\\frac{1}{${d}}`;
      return {
        question: `그림을 보고 □ 안에 알맞은 수를 쓰세요.\n${H.m(fTarget, '은는')} ${H.m(fUnit, '이가')} □개입니다.`,
        figure: {
          tool: 'drawFracShapeE81H',
          input: {
            mode: 'bars',
            bars: [
              { frac: [1, d], total: d, filled: 1, color },
              { frac: [n1, d], total: d, filled: n1, color },
              { frac: [n2, d], total: d, filled: n2, color }
            ]
          }
        },
        answer: target,
        solution: `전체 $1$을 똑같이 $${d}$${H.josa(d, '으로')} 나눈 것 중의 $${target}$이므로 $${fTarget}$${H.josa(fTarget, '은는')} $${fUnit}$이 $${target}$개인 분수이다.`
      };
    }
  });

  // 묶음 2 (번호 3, 4) - 3단계
  T.push({
    id: 'w31402',
    name: '설명하는 분수가 다른 친구 찾기',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const d = R.int(4, 9);
      const n = R.int(1, d - 1);
      let wd = d, wn = n;
      if (R.int(0, 1) === 0 && [4, 5, 6, 7, 8, 9].some(x => x !== d && x > n)) {
        wd = R.pick([4, 5, 6, 7, 8, 9].filter(x => x !== d && x > n));
      } else {
        wn = R.pick(Array.from({ length: d - 1 }, (_, i) => i + 1).filter(x => x !== n));
      }
      const bNames = R.sample(BOYS, 2);
      const gNames = R.sample(GIRLS, 2);
      const names = R.shuffle([
        { name: bNames[0], role: 'boy' },
        { name: gNames[0], role: 'girl' },
        { name: gNames[1], role: 'girl' },
        { name: bNames[1], role: 'boy' }
      ]);
      const oddIdx = R.int(0, 3);
      const color = R.pick(COLORS);

      const types = R.shuffle([0, 1, 2, 3]);
      const kids = names.map((p, idx) => {
        const isOdd = idx === oddIdx;
        const cd = isOdd ? wd : d;
        const cn = isOdd ? wn : n;
        const t = types[idx];
        if (t === 0) {
          return {
            name: p.name,
            role: p.role,
            lines: ['전체를 똑같이', `${cd}${H.josa(cd, '으로')} 나눈 것 중의`, `${cn}${H.josa(cn, '이다') === '이다' ? '이야' : '야'}.`]
          };
        } else if (t === 1) {
          return {
            name: p.name,
            role: p.role,
            lines: [`분모가 ${cd}이고`, `분자가 ${cn}인`, '분수야.']
          };
        } else if (t === 2) {
          const shaded = Array.from({ length: cn }, (_, i) => i);
          return {
            name: p.name,
            role: p.role,
            shape: { type: 'circle', n: cd, shaded, color },
            lines: ['에서 색칠한', '부분을 분수로', '나타낸 거야.']
          };
        } else {
          return {
            name: p.name,
            role: p.role,
            lines: [`이 분수는 [${cn}/${cd}]${H.josa(cn, '이다') === '이다' ? '이야' : '야'}.`]
          };
        }
      });

      const correctName = names[oddIdx].name;
      const otherNames = names.filter((_, i) => i !== oddIdx).map(x => x.name);
      const extraName = R.pick([...BOYS, ...GIRLS].filter(x => !names.some(p => p.name === x)));
      const ch = H.choices(R, correctName, [...otherNames, extraName]);

      return {
        question: '설명하는 분수가 나머지 셋과 다른 친구의 이름을 고르세요.',
        figure: {
          tool: 'drawFracBoxE81H',
          input: { mode: 'kidsTalk', kids }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${otherNames.join(', ')}${H.josa(otherNames[2], '이가')} 설명하는 분수는 $${H.frac(n, d)}$이고, ${correctName}${H.josa(correctName, '이가')} 설명하는 분수는 $${H.frac(wn, wd)}$이다.`
      };
    }
  });

  // 묶음 3 (번호 5) - 2단계
  T.push({
    id: 'w31403',
    name: '전체에 대한 남은 부분과 먹은 부분을 분수로 나타내기 (평면)',
    pages: [5],
    level: 2,
    gen(R) {
      const gridSpecs = [
        { rows: 2, cols: 2, total: 4 },
        { rows: 2, cols: 3, total: 6 },
        { rows: 2, cols: 4, total: 8 },
        { rows: 3, cols: 3, total: 9 }
      ];
      const spec = R.pick(gridSpecs);
      const total = spec.total;
      const left = R.int(1, total - 1);
      const eaten = total - left;
      const color = R.pick(COLORS);
      const shaded = Array.from({ length: left }, (_, i) => i);

      const pair = (a, b) => `$\\frac{${a}}{${total}}$, $\\frac{${b}}{${total}}$`;
      const correct = pair(left, eaten);
      const wrongs = [
        pair(left + 1, eaten), pair(left, eaten + 1), pair(eaten, eaten),
        pair(eaten, left),
        pair(left, total),
        pair(eaten, total),
        `$\\frac{${left}}{${eaten}}$, $\\frac{${eaten}}{${total}}$`,
        `$\\frac{1}{${total}}$, $\\frac{${left}}{${total}}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '전체에 대한 남은 부분(색칠한 부분)과 먹은 부분(빈 부분)을 분수로 나타내려고 합니다. ㉠, ㉡에 알맞은 분수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracShapeE81H',
          input: {
            mode: 'single',
            shape: { type: 'rectGrid', rows: spec.rows, cols: spec.cols, shaded, color },
            footerLines: [
              '남은 부분은 전체의 [㉠]입니다.',
              '먹은 부분은 전체의 [㉡]입니다.'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `전체를 똑같이 $${total}$${H.josa(total, '으로')} 나눈 것 중 남은 부분은 $${left}$칸이므로 $\\frac{${left}}{${total}}$이고, 먹은 부분은 $${eaten}$칸이므로 $\\frac{${eaten}}{${total}}$이다.`
      };
    }
  });

  // 묶음 4 (번호 6) - 3단계
  T.push({
    id: 'w31404',
    name: '전체에 대한 남은 부분과 먹은 부분을 분수로 나타내기 (입체 케이크)',
    pages: [6],
    level: 3,
    gen(R) {
      const total = R.pick([4, 6, 8, 10, 12]);
      const left = R.int(1, total - 1);
      const eaten = total - left;

      const pair = (a, b) => `$\\frac{${a}}{${total}}$, $\\frac{${b}}{${total}}$`;
      const correct = pair(left, eaten);
      const wrongs = [
        pair(left + 1, eaten), pair(left, eaten + 1), pair(eaten, eaten),
        pair(eaten, left),
        pair(left, total),
        pair(eaten, total),
        `$\\frac{1}{${total}}$, $\\frac{${eaten}}{${total}}$`,
        `$\\frac{${left}}{${total - 1}}$, $\\frac{${eaten}}{${total - 1}}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '남은 부분과 먹은 부분을 분수로 나타내려고 합니다. ㉠, ㉡에 알맞은 분수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCakeSlicew314',
          input: { total, left }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `전체 $${total}$조각 중에서 남은 부분은 $${left}$조각이므로 $\\frac{${left}}{${total}}$이고, 먹은 부분은 $${eaten}$조각이므로 $\\frac{${eaten}}{${total}}$이다.`
      };
    }
  });

  // 묶음 5, 8 (번호 7, 11) - 4단계 (형식·묻는 것·수 범위·단계가 완전히 같으므로 합침)
  T.push({
    id: 'w31405',
    name: '부분을 보고 전체에 알맞은 도형 모두 찾기 (모눈 도형)',
    pages: [7, 11],
    level: 4,
    gen(R) {
      const den = R.pick([3, 4, 5]);
      const shapesPool = {
        3: [
          [[0, 0], [1, 0], [1, 1]],
          [[0, 0], [1, 0], [2, 0]],
          [[0, 1], [1, 0], [1, 1]],
          [[0, 0], [0, 1], [1, 0]]
        ],
        4: [
          [[0, 0], [1, 0], [2, 0], [2, 1]],
          [[0, 0], [0, 1], [1, 0], [1, 1]],
          [[0, 0], [1, 0], [1, 1], [2, 1]],
          [[0, 1], [1, 0], [1, 1], [1, 2]]
        ],
        5: [
          [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]],
          [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0]],
          [[0, 1], [1, 0], [1, 1], [1, 2], [2, 1]],
          [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2]]
        ]
      };
      const wrongDen = den === 3 ? 4 : den - 1;
      const wrongDen2 = den === 5 ? 3 : den + 1;

      const goodShapes = R.sample(shapesPool[den], 2);
      const badShape1 = R.pick(shapesPool[wrongDen]);
      const badShape2 = R.pick(shapesPool[wrongDen2]);

      const labels = ['가', '나', '다', '라'];
      const correctIndices = R.sample([0, 1, 2, 3], 2).sort((a, b) => a - b);
      let gIdx = 0, bIdx = 0;
      const badList = [badShape1, badShape2];
      const items = labels.map((lb, idx) => {
        const isGood = correctIndices.includes(idx);
        return {
          label: lb,
          cells: isGood ? goodShapes[gIdx++] : badList[bIdx++]
        };
      });

      const correctPair = `${labels[correctIndices[0]]}, ${labels[correctIndices[1]]}`;
      const allPairs = ['가, 나', '가, 다', '가, 라', '나, 다', '나, 라', '다, 라'];
      const wrongs = allPairs.filter(p => p !== correctPair);
      const ch = H.choices(R, correctPair, wrongs);
      const color = R.pick(COLORS);

      return {
        question: `전체의 $\\frac{1}{${den}}$이 나타내는 작은 정사각형 $1$칸을 보고 전체에 알맞은 도형을 모두 찾아 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracE93H',
          input: {
            mode: 'wholeFind',
            den,
            color,
            items
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `작은 정사각형 $1$칸이 전체의 $\\frac{1}{${den}}$이므로 전체는 작은 정사각형 $${den}$칸으로 이루어진 도형이다. 따라서 알맞은 도형은 ${correctPair}이다.`
      };
    }
  });

  // 묶음 6 (번호 8) - 3단계
  T.push({
    id: 'w31406',
    name: '단위분수가 나타내는 부분을 보고 전체 도형 찾기 (삼각형)',
    pages: [8],
    level: 3,
    gen(R) {
      const specs = [
        { den: 9, wrong: 6 },
        { den: 4, wrong: 8 }, { den: 4, wrong: 9 }, { den: 8, wrong: 4 }, { den: 8, wrong: 6 }, { den: 9, wrong: 4 }, { den: 6, wrong: 8 },
        { den: 9, wrong: 8 },
        { den: 4, wrong: 6 },
        { den: 6, wrong: 4 },
        { den: 6, wrong: 9 },
        { den: 8, wrong: 9 }
      ];
      const sp = R.pick(specs);
      const correctIsGa = R.int(0, 1) === 0;
      const gaCount = correctIsGa ? sp.den : sp.wrong;
      const naCount = correctIsGa ? sp.wrong : sp.den;
      const correctLabel = correctIsGa ? '가' : '나';
      const wrongLabel = correctIsGa ? '나' : '가';

      const ch = H.choices(R, `${correctLabel} ($${sp.den}$칸)`, [
        `${wrongLabel} ($${sp.wrong}$칸)`,
        `${correctLabel} ($${sp.wrong}$칸)`,
        `${wrongLabel} ($${sp.den}$칸)`,
        `가 ($${sp.den + 1}$칸)`
      ]);

      return {
        question: `전체의 $\\frac{1}{${sp.den}}$이 나타내는 부분을 보고 전체에 알맞은 도형의 기호와 삼각형 조각 수를 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawUnitWholeFindw314',
          input: {
            kind: 'tri',
            num: 1,
            den: sp.den,
            gaCount,
            naCount
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `삼각형 $1$개가 전체의 $\\frac{1}{${sp.den}}$이므로 전체는 삼각형 $${sp.den}$개로 이루어진 ${correctLabel}이다.`
      };
    }
  });

  // 묶음 7 (번호 9, 10) - 4단계
  T.push({
    id: 'w31407',
    name: '전체에서 남은 부분을 분수로 나타내기 (문장제)',
    pages: [9, 10],
    level: 4,
    gen(R) {
      const type = R.int(0, 2);
      const person = R.pick([...BOYS, ...GIRLS]);
      const d = R.int(5, 13);
      const n = R.int(1, d - 1);
      const left = d - n;
      const correct = `$\\frac{${left}}{${d}}$`;
      const wrongs = [
        `$\\frac{${n}}{${d}}$`,
        `$\\frac{${left}}{${d + 1}}$`,
        `$\\frac{${left + 1}}{${d}}$`,
        `$\\frac{1}{${d}}$`,
        `$\\frac{${n}}{${left}}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      let question = '';
      let solution = '';
      if (type === 0) {
        const place = R.pick(['학교', '도서관', '공원', '수영장']);
        question = `${person}${H.josa(person, '은는')} 집에서 ${place}까지 가는 데 전체의 $\\frac{${n}}{${d}}$${H.josa(n, '은는')} 걸어서 가고, 나머지는 뛰어서 갔습니다. 뛰어서 간 거리는 전체의 얼마인지 고르세요.`;
        solution = `전체 거리를 똑같이 $${d}$${H.josa(d, '으로')} 나눈 것 중 $${n}$만큼 걸었으므로 뛰어서 간 거리는 $${d}-${n}=${left}$칸인 $\\frac{${left}}{${d}}$이다.`;
      } else if (type === 1) {
        const fruit = R.pick(['참외', '사과', '수박', '오렌지', '피자']);
        question = `${person}${H.josa(person, '은는')} ${fruit}${H.josa(fruit, '을를')} 똑같이 $${d}$조각으로 나누어 $${n}$조각을 먹었습니다. ${person}${H.josa(person, '이가')} 먹고 남은 ${fruit}${H.josa(fruit, '은는')} 전체의 몇 분의 몇인지 고르세요.`;
        solution = `똑같이 $${d}$조각으로 나눈 것 중 $${n}$조각을 먹었으므로 남은 조각은 $${d}-${n}=${left}$조각이다. 따라서 전체의 $\\frac{${left}}{${d}}$이다.`;
      } else {
        const item = R.pick(['리본', '색종이', '철사', '털실']);
        question = `${person}${H.josa(person, '은는')} ${item} 전체의 $\\frac{${n}}{${d}}$${H.josa(n, '을를')} 사용했습니다. 사용하고 남은 ${item}${H.josa(item, '은는')} 전체의 얼마인지 고르세요.`;
        solution = `전체를 똑같이 $${d}$${H.josa(d, '으로')} 나눈 것 중 $${n}$만큼 사용했으므로 남은 부분은 전체의 $\\frac{${left}}{${d}}$이다.`;
      }

      return {
        question,
        choices: ch.choices,
        answer: ch.answer,
        solution
      };
    }
  });

  // 묶음 9 (번호 12) - 3단계
  T.push({
    id: 'w31408',
    name: '진분수가 나타내는 부분을 보고 전체 도형 찾기 (사각형 격자)',
    pages: [12],
    level: 3,
    gen(R) {
      const specs = [
        { num: 2, den: 10, cDims: [5, 2], wDims: [3, 3], wCount: 9 },
        { num: 3, den: 10, cDims: [5, 2], wDims: [4, 2], wCount: 8 },
        { num: 3, den: 6, cDims: [3, 2], wDims: [3, 3], wCount: 9 },
        { num: 4, den: 9, cDims: [3, 3], wDims: [4, 2], wCount: 8 },
        { num: 4, den: 8, cDims: [4, 2], wDims: [5, 2], wCount: 10 },
        { num: 2, den: 12, cDims: [4, 3], wDims: [5, 2], wCount: 10 },
        { num: 2, den: 9, cDims: [3, 3], wDims: [2, 4], wCount: 8 },
        { num: 2, den: 8, cDims: [2, 4], wDims: [3, 3], wCount: 9 },
        { num: 3, den: 8, cDims: [2, 4], wDims: [2, 3], wCount: 6 },
        { num: 2, den: 6, cDims: [2, 3], wDims: [2, 4], wCount: 8 },
        { num: 3, den: 9, cDims: [3, 3], wDims: [2, 3], wCount: 6 }
      ];
      const sp = R.pick(specs);
      const correctIsGa = R.int(0, 1) === 0;
      const gaDims = correctIsGa ? sp.cDims : sp.wDims;
      const naDims = correctIsGa ? sp.wDims : sp.cDims;
      const correctLabel = correctIsGa ? '가' : '나';
      const wrongLabel = correctIsGa ? '나' : '가';

      const ch = H.choices(R, `${correctLabel} ($${sp.den}$칸)`, [
        `${wrongLabel} ($${sp.wCount}$칸)`,
        `${correctLabel} ($${sp.wCount}$칸)`,
        `${wrongLabel} ($${sp.den}$칸)`,
        `가 ($${sp.den + 2}$칸)`
      ]);

      return {
        question: `전체의 $\\frac{${sp.num}}{${sp.den}}$${H.josa(sp.num, '이가')} 나타내는 부분을 보고 전체에 알맞은 도형의 기호와 전체 칸수를 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawUnitWholeFindw314',
          input: {
            kind: 'grid',
            num: sp.num,
            den: sp.den,
            gaDims,
            naDims
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `작은 정사각형 $${sp.num}$칸이 전체의 $\\frac{${sp.num}}{${sp.den}}$이므로 전체는 작은 정사각형 $${sp.den}$칸으로 이루어진 ${correctLabel}이다.`
      };
    }
  });

  // 묶음 10 (번호 13, 14, 15) - 2단계
  T.push({
    id: 'w31409',
    name: '그림을 보고 분수의 크기 비교하기',
    pages: [13, 14, 15],
    level: 2,
    gen(R) {
      const subType = R.int(0, 2);
      const color = R.pick(COLORS);
      let figure, f1, f2, op, sol;

      if (subType === 0) {
        const gridSpecs = [
          { rows: 2, cols: 2, d: 4 },
          { rows: 2, cols: 3, d: 6 },
          { rows: 3, cols: 3, d: 9 }
        ];
        const sp = R.pick(gridSpecs);
        const [a, b] = R.sample(Array.from({ length: sp.d - 1 }, (_, i) => i + 1), 2);
        f1 = `\\frac{${a}}{${sp.d}}`;
        f2 = `\\frac{${b}}{${sp.d}}`;
        op = a > b ? '>' : '<';
        figure = {
          tool: 'drawFracModelE82H',
          input: {
            mode: 'twoGrids',
            color,
            left: { rows: sp.rows, cols: sp.cols, filled: a },
            right: { rows: sp.rows, cols: sp.cols, filled: b },
            compare: [`${a}/${sp.d}`, `${b}/${sp.d}`]
          }
        };
        sol = `분모가 같은 분수는 분자가 클수록 더 크므로 $${f1} ${op} ${f2}$이다.`;
      } else if (subType === 1) {
        const d = R.pick([5, 6, 7, 8]);
        const [a, b] = R.sample(Array.from({ length: d - 1 }, (_, i) => i + 1), 2);
        f1 = `\\frac{${a}}{${d}}`;
        f2 = `\\frac{${b}}{${d}}`;
        op = a > b ? '>' : '<';
        figure = {
          tool: 'drawFracModelE82H',
          input: {
            mode: 'twoCircles',
            color,
            left: { divs: d, filled: a, label: `${a}/${d}` },
            right: { divs: d, filled: b, label: `${b}/${d}` },
            compare: [`${a}/${d}`, `${b}/${d}`]
          }
        };
        sol = `색칠한 부분을 비교하면 $${f1} ${op} ${f2}$이다.`;
      } else {
        const pairs = [[3, 6], [4, 8], [3, 4], [4, 6], [6, 8]];
        const [d1, d2] = R.shuffle(R.pick(pairs));
        f1 = `\\frac{1}{${d1}}`;
        f2 = `\\frac{1}{${d2}}`;
        op = d1 < d2 ? '>' : '<';
        figure = {
          tool: 'drawFracShapeE81H',
          input: {
            mode: 'twoCompare',
            left: { type: 'poly', n: d1, shaded: [0], color },
            right: { type: 'poly', n: d2, shaded: [0], color },
            compare: [`1/${d1}`, `1/${d2}`]
          }
        };
        sol = `단위분수는 분모가 작을수록 더 크므로 $${f1} ${op} ${f2}$이다.`;
      }

      const revOp = op === '>' ? '<' : '>';
      const correct = `$${f1} ${op} ${f2}$`;
      const wrongs = [
        `$${f1} ${revOp} ${f2}$`,
        `$${f1} = ${f2}$`,
        `$${f2} ${op} ${f1}$`,
        `$${f2} = ${f1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 두 분수의 크기를 바르게 비교한 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 11 (번호 16, 17, 18) - 2단계
  T.push({
    id: 'w31410',
    name: '그림(사각형·분수 막대)을 보고 단위분수의 크기 비교하기',
    pages: [16, 17, 18],
    level: 2,
    gen(R) {
      const useStrip = R.int(0, 1) === 0;
      const color = R.pick(COLORS);
      let d1, d2, figure;

      if (!useStrip) {
        const gridPool = [
          { rows: 2, cols: 2, d: 4 },
          { rows: 2, cols: 3, d: 6 },
          { rows: 2, cols: 4, d: 8 },
          { rows: 3, cols: 3, d: 9 }
        ];
        const [g1, g2] = R.sample(gridPool, 2);
        d1 = g1.d; d2 = g2.d;
        figure = {
          tool: 'drawFracModelE82H',
          input: {
            mode: 'twoGrids',
            color,
            left: { rows: g1.rows, cols: g1.cols, filled: 1 },
            right: { rows: g2.rows, cols: g2.cols, filled: 1 },
            compare: [`1/${d1}`, `1/${d2}`]
          }
        };
      } else {
        [d1, d2] = R.sample([3, 4, 5, 6, 7, 8, 9], 2);
        figure = {
          tool: 'drawFracModelE82H',
          input: {
            mode: 'strips',
            color,
            items: [
              { divs: d1, filled: 1, label: `1/${d1}` },
              { divs: d2, filled: 1, label: `1/${d2}` }
            ],
            compare: [`1/${d1}`, `1/${d2}`]
          }
        };
      }

      const f1 = `\\frac{1}{${d1}}`, f2 = `\\frac{1}{${d2}}`;
      const op = d1 < d2 ? '>' : '<';
      const revOp = op === '>' ? '<' : '>';
      const correct = `$${f1} ${op} ${f2}$`;
      const wrongs = [
        `$${f1} ${revOp} ${f2}$`,
        `$${f1} = ${f2}$`,
        `$${f2} ${op} ${f1}$`,
        `$${f2} = ${f1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 두 분수의 크기를 바르게 비교한 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `색칠한 부분의 크기를 비교하면 분모가 작은 단위분수가 더 크므로 $${f1} ${op} ${f2}$이다.`
      };
    }
  });

  // 묶음 12 (번호 19, 20, 21, 22, 23, 24, 25) - 2단계
  T.push({
    id: 'w31411',
    name: '분모가 같은 분수의 크기 비교하기',
    pages: [19, 20, 21, 22, 24, 25],
    level: 2,
    gen(R) {
      const d = R.int(5, 15);
      const [a, b] = R.sample(Array.from({ length: d - 1 }, (_, i) => i + 1), 2);
      const f1 = `\\frac{${a}}{${d}}`, f2 = `\\frac{${b}}{${d}}`;
      const op = a > b ? '>' : '<';
      const revOp = op === '>' ? '<' : '>';
      const correct = `$${f1} ${op} ${f2}$`;
      const wrongs = [
        `$${f1} ${revOp} ${f2}$`,
        `$${f1} = ${f2}$`,
        `$${f2} ${op} ${f1}$`,
        `$${f2} = ${f1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '두 분수의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE82H',
          input: {
            mode: 'compare',
            left: `${a}/${d}`,
            right: `${b}/${d}`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `분모가 $${d}$${H.josa(d, '으로')} 같으므로 분자를 비교하면 $${a} ${op} ${b}$이다. 따라서 $${f1} ${op} ${f2}$이다.`
      };
    }
  });

  // 묶음 13, 14 (번호 23, 26, 27, 28, 29, 30) - 2단계 (단위분수의 크기 비교하기)
  T.push({
    id: 'w31412',
    name: '단위분수의 크기 비교하기',
    pages: [23, 26, 27, 28, 29, 30],
    level: 2,
    gen(R) {
      const [d1, d2] = R.sample([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 2);
      const boxed = R.int(0, 1) === 1;
      const f1 = `\\frac{1}{${d1}}`, f2 = `\\frac{1}{${d2}}`;
      const op = d1 < d2 ? '>' : '<';
      const revOp = op === '>' ? '<' : '>';
      const correct = `$${f1} ${op} ${f2}$`;
      const wrongs = [
        `$${f1} ${revOp} ${f2}$`,
        `$${f1} = ${f2}$`,
        `$${f2} ${op} ${f1}$`,
        `$${f2} = ${f1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '두 분수의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE82H',
          input: {
            mode: 'compare',
            left: `1/${d1}`,
            right: `1/${d2}`,
            boxed
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `단위분수는 분모가 작을수록 더 크다. $${d1} ${d1 < d2 ? '<' : '>'} ${d2}$이므로 $${f1} ${op} ${f2}$이다.`
      };
    }
  });

  // 묶음 15 (번호 31, 32) - 3단계
  T.push({
    id: 'w31413',
    name: '분모가 같은 분수의 크기를 비교하여 순서 정하기 (문장제)',
    pages: [31, 32],
    level: 3,
    gen(R) {
      const d = R.int(7, 15);
      const nums = R.sample(Array.from({ length: d - 1 }, (_, i) => i + 1), 3);
      const pNames = R.sample([...BOYS, ...GIRLS], 3);
      const people = pNames.map((name, i) => ({ name, n: nums[i] }));
      const sortedDesc = [...people].sort((a, b) => b.n - a.n);

      const askOrder = R.int(0, 1) === 1;
      if (!askOrder) {
        const scenario = R.int(0, 1);
        const target = sortedDesc[0];
        const extraNames = R.sample([...BOYS, ...GIRLS].filter(x => !pNames.includes(x)), 2);
        const ch = H.choices(R, target.name, [sortedDesc[1].name, sortedDesc[2].name, ...extraNames]);
        const question = scenario === 0
          ? `컴퓨터를 ${people[0].name}${H.josa(people[0].name, '은는')} $\\frac{${people[0].n}}{${d}}$시간, ${people[1].name}${H.josa(people[1].name, '은는')} $\\frac{${people[1].n}}{${d}}$시간, ${people[2].name}${H.josa(people[2].name, '은는')} $\\frac{${people[2].n}}{${d}}$시간 동안 사용했습니다. 컴퓨터를 가장 오래 사용한 사람은 누구인지 고르세요.`
          : `우유를 ${people[0].name}${H.josa(people[0].name, '은는')} $\\frac{${people[0].n}}{${d}}\\text{ L}$, ${people[1].name}${H.josa(people[1].name, '은는')} $\\frac{${people[1].n}}{${d}}\\text{ L}$, ${people[2].name}${H.josa(people[2].name, '은는')} $\\frac{${people[2].n}}{${d}}\\text{ L}$ 마셨습니다. 우유를 가장 많이 마신 사람은 누구인지 고르세요.`;
        return {
          question,
          choices: ch.choices,
          answer: ch.answer,
          solution: `분모가 $${d}$${H.josa(d, '으로')} 같으므로 분자가 가장 큰 $\\frac{${target.n}}{${d}}$이 가장 크다. 따라서 ${target.name}이다.`
        };
      } else {
        const correct = sortedDesc.map(x => x.name).join(', ');
        const perms = [
          [sortedDesc[0], sortedDesc[2], sortedDesc[1]],
          [sortedDesc[1], sortedDesc[0], sortedDesc[2]],
          [sortedDesc[1], sortedDesc[2], sortedDesc[0]],
          [sortedDesc[2], sortedDesc[1], sortedDesc[0]],
          [sortedDesc[2], sortedDesc[0], sortedDesc[1]]
        ].map(arr => arr.map(x => x.name).join(', '));
        const ch = H.choices(R, correct, perms);
        return {
          question: `${people[0].name}, ${people[1].name}, ${people[2].name}${H.josa(people[2].name, '은는')} 같은 동화책을 읽고 있습니다. ${people[0].name}${H.josa(people[0].name, '은는')} 전체의 $\\frac{${people[0].n}}{${d}}$${H.josa(people[0].n, '을를')} 읽었고, ${people[1].name}${H.josa(people[1].name, '은는')} $\\frac{${people[1].n}}{${d}}$${H.josa(people[1].n, '을를')} 읽었고, ${people[2].name}${H.josa(people[2].name, '은는')} $\\frac{${people[2].n}}{${d}}$${H.josa(people[2].n, '을를')} 읽었습니다. 책을 가장 많이 읽은 사람부터 차례로 바르게 나열한 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\frac{${sortedDesc[0].n}}{${d}} > \\frac{${sortedDesc[1].n}}{${d}} > \\frac{${sortedDesc[2].n}}{${d}}$이므로 책을 가장 많이 읽은 사람부터 차례로 쓰면 ${correct}이다.`
        };
      }
    }
  });

  // 묶음 16 (번호 33, 34) - 4단계
  T.push({
    id: 'w31414',
    name: '단위분수의 크기 비교에서 조건에 맞는 분모 구하기',
    pages: [33, 34],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const d = R.int(4, 25);
        const ans = d - 1;
        return {
          question: '□ 안에 들어갈 수 있는 자연수 중에서 가장 큰 수는 얼마인지 쓰세요.',
          figure: {
            tool: 'drawFracBoxE81H',
            input: {
              mode: 'lines',
              lines: [`[1/□] > [1/${d}]`]
            }
          },
          answer: ans,
          solution: `단위분수는 분모가 작을수록 더 크므로 $\\text{□} < ${d}$이다. 따라서 □ 안에 들어갈 수 있는 가장 큰 자연수는 $${ans}$이다.`
        };
      } else {
        const d = R.int(4, 7);
        const valid = Array.from({ length: d - 2 }, (_, i) => i + 2);
        const correct = valid.map(x => `$${x}$`).join(', ');
        const wrongs = [
          Array.from({ length: d - 1 }, (_, i) => i + 2).map(x => `$${x}$`).join(', '),
          Array.from({ length: 9 - d }, (_, i) => d + 1 + i).map(x => `$${x}$`).join(', '),
          Array.from({ length: 10 - d }, (_, i) => d + i).map(x => `$${x}$`).join(', '),
          valid.slice(0, -1).concat([d]).map(x => `$${x}$`).join(', '),
          `$${d - 1}$, $${d + 1}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '$2$부터 $9$까지의 수 중에서 □ 안에 들어갈 수 있는 수를 모두 고르세요.',
          figure: {
            tool: 'drawFracBoxE81H',
            input: {
              mode: 'lines',
              lines: [`[1/${d}] < [1/□]`]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\frac{1}{${d}} < \\frac{1}{\\text{□}}$이려면 분모인 □가 $${d}$보다 작아야 한다. 따라서 $2$부터 $9$까지의 수 중에서 들어갈 수 있는 수는 ${correct}이다.`
        };
      }
    }
  });

  // 묶음 17 (번호 35, 36) - 2단계
  T.push({
    id: 'w31415',
    name: '수직선을 이용하여 분모가 같은 분수의 크기 비교하기',
    pages: [35, 36],
    level: 2,
    gen(R) {
      const d = R.int(6, 12);
      const [a, b] = R.sample(Array.from({ length: d - 1 }, (_, i) => i + 1), 2);
      const f1 = `\\frac{${a}}{${d}}`, f2 = `\\frac{${b}}{${d}}`;
      const op = a > b ? '>' : '<';
      const revOp = op === '>' ? '<' : '>';
      const correct = `$${f1} ${op} ${f2}$`;
      const wrongs = [
        `$${f1} ${revOp} ${f2}$`,
        `$${f1} = ${f2}$`,
        `$${f2} ${op} ${f1}$`,
        `$${f2} = ${f1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '수직선을 이용하여 두 분수의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawFracLineE82H',
          input: {
            mode: 'compare',
            lines: [{ divs: d, showFracs: false }],
            compare: [`${a}/${d}`, `${b}/${d}`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$0$에서 $1$까지를 똑같이 $${d}$칸으로 나눈 수직선에서 $${f1}$은 $${a}$칸, $${f2}$는 $${b}$칸이므로 $${f1} ${op} ${f2}$이다.`
      };
    }
  });

  // 묶음 18 (번호 37, 38) - 3단계
  T.push({
    id: 'w31416',
    name: '단위분수의 개수를 비교하여 분모가 같은 분수의 크기 비교하기',
    pages: [37, 38],
    level: 3,
    gen(R) {
      const d = R.int(6, 13);
      const [a, b] = R.sample(Array.from({ length: d - 1 }, (_, i) => i + 1), 2);
      const maxN = Math.max(a, b), minN = Math.min(a, b);
      const f1 = `\\frac{${a}}{${d}}`, f2 = `\\frac{${b}}{${d}}`;
      const mode = R.int(0, 1);

      if (mode === 0) {
        const fmt = (x, y, z) => `$${x}$, $${y}$, $\\frac{${z}}{${d}}$`;
        const correct = fmt(a, b, maxN);
        const wrongs = [
          fmt(a, b, minN),
          fmt(b, a, maxN),
          fmt(b, a, minN),
          fmt(a, d, maxN),
          fmt(d, b, maxN)
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `${H.m(f1, '과와')} ${H.m(f2)}의 크기를 비교하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수나 분수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawFracBoxE82H',
            input: {
              mode: 'listBox',
              items: [
                `${a}/${d}${H.josa(a, '은는')} 1/${d}이 [㉠]개이고, ${b}/${d}${H.josa(b, '은는')} 1/${d}이 [㉡]개이므로`,
                `${a}/${d}${H.josa(a, '과와')} ${b}/${d} 중에서 더 큰 분수는 [㉢]입니다.`
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\frac{${a}}{${d}}$는 $\\frac{1}{${d}}$이 $${a}$개이고, $\\frac{${b}}{${d}}$는 $\\frac{1}{${d}}$이 $${b}$개이므로 더 큰 분수는 $\\frac{${maxN}}{${d}}$이다.`
        };
      } else {
        const fmt = (x, y, z, w) => `$${x}$, $${y}$, $${z}$, $${w}$`;
        const correct = fmt(a, b, maxN, minN);
        const wrongs = [
          fmt(a, b, minN, maxN),
          fmt(b, a, maxN, minN),
          fmt(b, a, minN, maxN),
          fmt(a, d, maxN, minN),
          fmt(d, b, maxN, minN)
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `${H.m(f1, '과와')} ${H.m(f2)}의 크기를 비교하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawFracBoxE82H',
            input: {
              mode: 'listBox',
              items: [
                `${a}/${d}${H.josa(a, '은는')} 1/${d}이 [㉠]개이고,`,
                `${b}/${d}${H.josa(b, '은는')} 1/${d}이 [㉡]개입니다.`,
                `따라서 [㉢]/${d} > [㉣]/${d} 입니다.`
              ]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\frac{${a}}{${d}}$는 $\\frac{1}{${d}}$이 $${a}$개, $\\frac{${b}}{${d}}$는 $\\frac{1}{${d}}$이 $${b}$개이므로 $\\frac{${maxN}}{${d}} > \\frac{${minN}}{${d}}$이다.`
        };
      }
    }
  });

  // 묶음 19 (번호 39, 40) - 2단계
  T.push({
    id: 'w31417',
    name: '분모가 같은 분수 중에서 가장 큰(작은) 분수 찾기',
    pages: [39, 40],
    level: 2,
    gen(R) {
      const d = R.int(7, 15);
      const nums = R.sample(Array.from({ length: d - 1 }, (_, i) => i + 1), 4);
      const askMax = R.int(0, 1) === 1;
      const targetN = askMax ? Math.max(...nums) : Math.min(...nums);
      const extraN = R.pick(Array.from({ length: d - 1 }, (_, i) => i + 1).filter(x => !nums.includes(x)));

      const correct = `$\\frac{${targetN}}{${d}}$`;
      const wrongs = [...nums.filter(x => x !== targetN), extraN].map(x => `$\\frac{${x}}{${d}}$`);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `주어진 분수 중에서 가장 ${askMax ? '큰' : '작은'} 분수를 고르세요.`,
        figure: {
          tool: 'drawFracBoxE81H',
          input: {
            mode: 'fracList',
            items: nums.map(n => ({ frac: [n, d] }))
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `분모가 $${d}$${H.josa(d, '으로')} 같으므로 분자가 가장 ${askMax ? '큰' : '작은'} $\\frac{${targetN}}{${d}}$이 가장 ${askMax ? '큰' : '작은'} 분수이다.`
      };
    }
  });

  // 묶음 20 (번호 41, 42) - 2단계
  T.push({
    id: 'w31418',
    name: '수직선을 보고 단위분수의 크기 비교하기',
    pages: [41, 42],
    level: 2,
    gen(R) {
      const [d1, d2] = R.sample([3, 4, 5, 6, 7, 8, 9], 2);
      const f1 = `\\frac{1}{${d1}}`, f2 = `\\frac{1}{${d2}}`;
      const op = d1 < d2 ? '>' : '<';
      const revOp = op === '>' ? '<' : '>';
      const correct = `$${f1} ${op} ${f2}$`;
      const wrongs = [
        `$${f1} ${revOp} ${f2}$`,
        `$${f1} = ${f2}$`,
        `$${f2} ${op} ${f1}$`,
        `$${f2} = ${f1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '수직선을 보고 두 단위분수의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawFracLineE81H',
          input: {
            lines: [d1, d2],
            compare: [`1/${d1}`, `1/${d2}`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `수직선에서 $0$부터의 길이를 비교하면 분모가 작은 단위분수가 더 크므로 $${f1} ${op} ${f2}$이다.`
      };
    }
  });

  // 묶음 21 (번호 43) - 4단계
  T.push({
    id: 'w31419',
    name: '숫자 카드로 가장 큰 단위분수와 가장 작은 단위분수 만들기',
    pages: [43],
    level: 4,
    gen(R) {
      const nums = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 4);
      const colors = R.sample(COLORS, 4);
      const minD = Math.min(...nums);
      const maxD = Math.max(...nums);
      const sorted = [...nums].sort((a, b) => a - b);

      const pair = (a, b) => `$\\frac{1}{${a}}$, $\\frac{1}{${b}}$`;
      const correct = pair(minD, maxD);
      const wrongs = [
        pair(maxD, minD),
        pair(sorted[0], sorted[2]),
        pair(sorted[1], sorted[3]),
        pair(sorted[2], sorted[0]),
        pair(sorted[3], sorted[1])
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '숫자 카드 중에서 한 장을 분모로 사용하여 분자가 $1$인 분수를 만들려고 합니다. 만들 수 있는 가장 큰 분수와 가장 작은 분수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMathDiagramE05H',
          input: {
            mode: 'cards',
            numbers: nums,
            colors
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `분자가 $1$인 단위분수는 분모가 작을수록 크므로 가장 큰 분수는 $\\frac{1}{${minD}}$이고, 가장 작은 분수는 $\\frac{1}{${maxD}}$이다.`
      };
    }
  });

  // 묶음 22 (번호 44, 45) - 4단계
  T.push({
    id: 'w31420',
    name: '단위분수의 크기를 비교하여 더 많은 양을 가진 사람 찾기 (문장제)',
    pages: [44, 45],
    level: 4,
    gen(R) {
      const [d1, d2] = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 2);
      const names = R.sample([...BOYS, ...GIRLS], 3);
      const p1 = names[0], p2 = names[1], giver = names[2];
      const winner = d1 < d2 ? p1 : p2;
      const loser = d1 < d2 ? p2 : p1;
      const f1 = `\\frac{1}{${d1}}`, f2 = `\\frac{1}{${d2}}`;

      const ch = H.choices(R, `${winner} ($${d1 < d2 ? f1 : f2}$)`, [
        `${loser} ($${d1 < d2 ? f2 : f1}$)`,
        `${winner} ($${d1 < d2 ? f2 : f1}$)`,
        `${loser} ($${d1 < d2 ? f1 : f2}$)`,
        `같다 ($${f1} = ${f2}$)`
      ]);

      const mode = R.int(0, 1);
      const item = R.pick(['사탕', '초콜릿', '딸기', '밤']);
      const drink = R.pick(['주스', '우유', '식혜', '물']);
      const nm = x => H.josa(x, '이다') === '이다' ? x + '이' : x;
      const question = mode === 0
        ? `${nm(giver)}는 가지고 있는 ${item} 전체의 $${f1}$은 ${nm(p1)}에게 주고, 전체의 $${f2}$은 ${nm(p2)}에게 주었습니다. 더 많은 ${item}${H.josa(item, '을를')} 받은 사람과 그 분수를 바르게 짝 지은 것을 고르세요.`
        : `${drink} $1$병을 ${nm(p1)}는 전체의 $${f1}$만큼, ${nm(p2)}는 전체의 $${f2}$만큼 나누어 마셨습니다. 더 많이 마신 사람과 그 분수를 바르게 짝 지은 것을 고르세요.`;

      return {
        question,
        choices: ch.choices,
        answer: ch.answer,
        solution: `단위분수는 분모가 작을수록 더 크므로 $\\frac{1}{${Math.min(d1, d2)}} > \\frac{1}{${Math.max(d1, d2)}}$이다. 따라서 더 많은 양은 ${winner}이다.`
      };
    }
  });

  // 묶음 23 (번호 46) - 4단계
  T.push({
    id: 'w31421',
    name: '띠 모형을 보고 분수와 소수로 나타내고 읽기',
    pages: [46],
    level: 4,
    gen(R) {
      const n = R.int(1, 9);
      const read = `영 점 ${KOR_DIGITS[n]}`;
      const color = R.pick(COLORS);

      const fmt = (a, b, c, r) => `$\\frac{${a}}{${b}}$, $${c}$, ${r}`;
      const correct = fmt(n, 10, `0.${n}`, read);
      const otherN = n === 9 ? 8 : n + 1;
      const wrongs = [
        fmt(10 - n, 10, `0.${10 - n}`, `영 점 ${KOR_DIGITS[10 - n]}`),
        fmt(n, 10, `${n}.0`, `${KOR_DIGITS[n]} 점 영`),
        fmt(10, n, `0.${n}`, read),
        fmt(otherN, 10, `0.${otherN}`, `영 점 ${KOR_DIGITS[otherN]}`),
        fmt(n, 100, `0.${n}`, read)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 분수, 소수, 읽기를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecimalModelE83H',
          input: {
            mode: 'strip',
            units: 1,
            shaded: n,
            color,
            bottomText: [
              '색칠한 부분을 분수로 나타내면 [㉠]이고,',
              '소수로 나타내면 [㉡]이고,',
              '[㉢]이라고 읽습니다.'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `전체 $1$을 똑같이 $10$으로 나눈 것 중의 $${n}$이므로 분수로 나타내면 $\\frac{${n}}{10}$이고, 소수로 $0.${n}$이라 쓰고 ${read}${H.josa(KOR_DIGITS[n], '이다') === '이다' ? '이라고' : '라고'} 읽는다.`
      };
    }
  });

  // 묶음 24 (번호 47) - 3단계
  T.push({
    id: 'w31422',
    name: '띠 모형을 보고 분수와 소수로 나타내기',
    pages: [47],
    level: 3,
    gen(R) {
      const n = R.int(1, 9);
      const color = R.pick(COLORS);
      const fmt = (a, b, c) => `$\\frac{${a}}{${b}}$, $${c}$`;
      const correct = fmt(n, 10, `0.${n}`);
      const otherN = n === 9 ? 7 : n + 1;
      const wrongs = [
        fmt(10 - n, 10, `0.${10 - n}`),
        fmt(n, 10, `${n}.1`),
        fmt(10, n, `0.${n}`),
        fmt(otherN, 10, `0.${otherN}`),
        fmt(n, 9, `0.${n}`)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 분수와 소수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecimalModelE83H',
          input: {
            mode: 'strip',
            units: 1,
            shaded: n,
            color,
            bottomText: [
              '색칠한 부분을 분수로 나타내면 [㉠]이고,',
              '소수로 나타내면 [㉡]입니다.'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `전체 $1$을 똑같이 $10$으로 나눈 것 중의 $${n}$이므로 분수로 나타내면 $\\frac{${n}}{10}$이고, 소수로 나타내면 $0.${n}$이다.`
      };
    }
  });

  // 묶음 25 (번호 48, 49, 50) - 3단계
  T.push({
    id: 'w31423',
    name: '10등분한 원 모형을 보고 0.1의 개수 알기',
    pages: [48, 49, 50],
    level: 3,
    gen(R) {
      const n = R.int(1, 9);
      const color = R.pick(COLORS);
      const shaded = Array.from({ length: n }, (_, i) => i);

      return {
        question: `그림에서 색칠한 부분은 전체를 똑같이 $10$으로 나눈 것 중의 □이고, $0.1$이 □개인 수입니다. □ 안에 공통으로 들어갈 수를 쓰세요.`,
        figure: {
          tool: 'drawFracE93H',
          input: {
            mode: 'circle',
            n: 10,
            shaded,
            color
          }
        },
        answer: n,
        solution: `원을 똑같이 $10$으로 나눈 것 중 $${n}$칸이 색칠되어 있으므로 전체를 똑같이 $10$으로 나눈 것 중의 $${n}$이고, $0.1$이 $${n}$개인 수($0.${n}$)이다.`
      };
    }
  });

  // 묶음 26 (번호 51, 52) - 3단계
  T.push({
    id: 'w31424',
    name: '수직선에서 분수와 소수의 관계 알기',
    pages: [51, 52],
    level: 3,
    gen(R) {
      const indices = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 6).sort((a, b) => a - b);
      const [i1, i2, i3, i4, i5, i6] = indices;

      const topLabels = [
        { idx: i1, frac: [i1, 10] },
        { idx: i3, box: '㉠' },
        { idx: i4, frac: [i4, 10] },
        { idx: i6, box: '㉡' }
      ];
      const botLabels = [
        { idx: i1, text: `0.${i1}` },
        { idx: i2, box: '㉢', arrow: true },
        { idx: i4, text: `0.${i4}` },
        { idx: i5, box: '㉣', arrow: true }
      ];

      const fmt = (a, b, c, d) => `$\\frac{${a}}{10}$, $\\frac{${b}}{10}$, $0.${c}$, $0.${d}$`;
      const correct = fmt(i3, i6, i2, i5);
      const wrongs = [
        fmt(i2, i5, i3, i6),
        fmt(i3 + 1, i6, i2, i5),
        fmt(i3, i6 - 1, i2, i5),
        fmt(i3, i6, i2 + 1, i5),
        fmt(i6, i3, i5, i2)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '수직선을 보고 ㉠, ㉡에 알맞은 분수와 ㉢, ㉣에 알맞은 소수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecimalModelE83H',
          input: {
            mode: 'numberLine',
            start: 0,
            end: 1,
            topLabels,
            botLabels
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$0$에서 $1$까지를 똑같이 $10$으로 나눈 수직선이므로 ㉠은 $\\frac{${i3}}{10}$, ㉡은 $\\frac{${i6}}{10}$, ㉢은 $0.${i2}$, ㉣은 $0.${i5}$이다.`
      };
    }
  });

  // 묶음 27 (번호 53, 54) - 3단계
  T.push({
    id: 'w31425',
    name: 'mm 단위의 길이를 cm 단위의 분수와 소수로 나타내기',
    pages: [53, 54],
    level: 3,
    gen(R) {
      const mm = R.int(1, 9);
      const fmt = (a, b, c) => `$\\frac{${a}}{${b}}\\text{ cm}$, $${c}\\text{ cm}$`;
      const correct = fmt(mm, 10, `0.${mm}`);
      const other = mm === 9 ? 8 : mm + 1;
      const wrongs = [
        fmt(10 - mm, 10, `0.${10 - mm}`),
        fmt(mm, 10, `${mm}.0`),
        fmt(10, mm, `0.${mm}`),
        fmt(other, 10, `0.${other}`),
        fmt(mm, 100, `0.${mm}`)
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `$${mm}\\text{ mm}$는 몇 $\\text{cm}$인지 분수와 소수로 바르게 짝 지은 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1\\text{ cm}=10\\text{ mm}$이므로 $1\\text{ mm}=\\frac{1}{10}\\text{ cm}=0.1\\text{ cm}$이다. 따라서 $${mm}\\text{ mm}$는 $\\frac{${mm}}{10}\\text{ cm}$이고 소수로 $0.${mm}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 28 (번호 55, 56) - 3단계
  T.push({
    id: 'w31426',
    name: '1 cm 수직선을 이용하여 mm를 cm로 나타내기',
    pages: [55, 56],
    level: 3,
    gen(R) {
      const mm = R.int(2, 9);
      const mode = R.int(0, 1);

      if (mode === 0) {
        const fmt = (a, b, c, d) => `$\\frac{${a}}{${b}}$, $${c}$, $${d}$`;
        const correct = fmt(mm, 10, mm, `0.${mm}`);
        const other = mm === 9 ? 7 : mm + 1;
        const wrongs = [
          fmt(10 - mm, 10, 10 - mm, `0.${10 - mm}`),
          fmt(mm, 10, mm, `${mm}.0`),
          fmt(10, mm, mm, `0.${mm}`),
          fmt(other, 10, other, `0.${other}`),
          fmt(mm, 10, 10, `0.${mm}`)
        ];
        const ch = H.choices(R, correct, wrongs);

        return {
          question: `$${mm}\\text{ mm}$는 몇 $\\text{cm}$인지 알아보려고 합니다. 그림의 ㉠에 알맞은 분수와 아래 설명의 ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n• 분수 $\\frac{${mm}}{10}$${H.josa(mm, '은는')} $\\frac{1}{10}$이 $${mm}$개이므로 $0.1$이 ㉡개입니다.\n• $${mm}\\text{ mm}$를 $\\text{cm}$로 나타내면 ㉢$\\text{ cm}$입니다.`,
          figure: {
            tool: 'drawCmToMmw314',
            input: { mm, mode: 'singleBox', box1: '㉠' }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$1\\text{ cm}$를 똑같이 $10$으로 나눈 것 중 $${mm}$칸이므로 ㉠은 $\\frac{${mm}}{10}$이고, $0.1$이 $${mm}$개(㉡)이므로 소수로 나타내면 $0.${mm}\\text{ cm}$(㉢)이다.`
        };
      } else {
        const fmt = (a, b, c, d) => `$${a}$, $${b}$, $${c}$, $${d}$`;
        const correct = fmt(mm, 10, mm, `0.${mm}`);
        const other = mm === 9 ? 7 : mm + 1;
        const wrongs = [
          fmt(10, mm, mm, `0.${mm}`),
          fmt(10 - mm, 10, 10 - mm, `0.${10 - mm}`),
          fmt(mm, 10, mm, `${mm}.0`),
          fmt(other, 10, other, `0.${other}`),
          fmt(mm, 10, 10, `0.${mm}`)
        ];
        const ch = H.choices(R, correct, wrongs);

        return {
          question: `$${mm}\\text{ mm}$는 몇 $\\text{cm}$인지 알아보려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n• 분수 $\\frac{${mm}}{10}$${H.josa(mm, '은는')} $\\frac{1}{10}$이 $${mm}$개이므로 $0.1$이 ㉢개입니다.\n• $${mm}\\text{ mm}$를 $\\text{cm}$로 나타내면 ㉣$\\text{ cm}$입니다.`,
          figure: {
            tool: 'drawCmToMmw314',
            input: { mm, mode: 'fracBox', box1: '㉠', box2: '㉡' }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$1\\text{ cm}$를 똑같이 $10$으로 나눈 것 중 $${mm}$이므로 $\\frac{${mm}}{10}$(㉠: $${mm}$, ㉡: $10$)이다. $0.1$이 $${mm}$개(㉢)이므로 $0.${mm}\\text{ cm}$(㉣)이다.`
        };
      }
    }
  });

  // 묶음 29 (번호 57) - 2단계
  T.push({
    id: 'w31427',
    name: '자의 눈금을 읽고 소수로 나타내기',
    pages: [57],
    level: 2,
    gen(R) {
      const cm = R.int(1, 5);
      const mm = R.int(2, 8);
      const val = Number(`${cm}.${mm}`);

      return {
        question: '화살표가 가리키는 눈금을 보고 □ 안에 알맞은 소수를 쓰세요.',
        figure: {
          tool: 'drawDecimalVisualE84H',
          input: {
            mode: 'rulerArrow',
            maxCm: cm + 1,
            valMm: cm * 10 + mm,
            sym: '□'
          }
        },
        answer: val,
        solution: `$${cm}$에서 작은 눈금 $${mm}$칸만큼 더 간 곳이므로 $${cm}$와 $0.${mm}$만큼인 $${val}$이다.`
      };
    }
  });

  // 묶음 30 (번호 58, 59) - 3단계
  T.push({
    id: 'w31428',
    name: '1보다 큰 소수의 모형(띠·모눈)을 보고 소수로 나타내기',
    pages: [58, 59],
    level: 3,
    gen(R) {
      const mode = R.pick(['strip', 'grids']);
      const maxUnit = R.int(2, 4);
      const whole = maxUnit - 1;
      const fracPart = R.int(1, 9);
      const tenths = whole * 10 + fracPart;
      const ans = Number(`${whole}.${fracPart}`);

      return {
        question: '색칠한 부분을 소수로 나타내세요.',
        figure: {
          tool: 'drawMultiUnitDecw314',
          input: { mode, maxUnit, tenths }
        },
        answer: ans,
        solution: `색칠한 부분은 자연수 $${whole}$과 $0.1$이 $${fracPart}$개인 $0.${fracPart}$만큼이므로 소수로 나타내면 $${ans}$이다.`
      };
    }
  });

  return {
    unit: 'w314',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w314',e)}}
