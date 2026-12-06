// ---- w629
if(!CALLS['w629']){CALLS['w629']=1;try{
/**
 * drawTapeTableW629(input) : 색 테이프 3개와 이를 이어 붙여 만든 원 3개, 그리고 원주·지름 표를 그린다.
 * 필드:
 *   tapes: string[] (길이 3, 예: ['15.7', '31.4', '47.1'])
 *   circs: string[] (길이 3, 예: ['15.7', '31.4', '47.1'] 또는 ['㉠', '㉡', '㉢'])
 *   diams: string[] (길이 3, 예: ['㉠', '㉡', '㉢'] 또는 ['5', '10', '15'])
 */
function drawTapeTableW629(input) {
  const tapes = input.tapes || ['15.7', '31.4', '47.1'];
  const circs = input.circs || ['15.7', '31.4', '47.1'];
  const diams = input.diams || ['㉠', '㉡', '㉢'];
  const W = 330, H = 195;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">`;

  // 상단: 색 테이프 3개 (오른쪽 정렬)
  const rx = 140;
  const lens = [40, 75, 110];
  for (let i = 0; i < 3; i++) {
    const w = lens[i];
    const y = 12 + i * 18;
    s += `<rect x="${rx - w}" y="${y}" width="${w}" height="12" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
  }

  // 화살표
  s += `<path d="M 155 36 L 172 36 L 172 32 L 180 39 L 172 46 L 172 42 L 155 42 Z" fill="#ED764B"/>`;

  // 원 3개 (고리 모양)
  const cxs = [202, 238, 288];
  const rs = [10, 17, 24];
  for (let i = 0; i < 3; i++) {
    s += `<circle cx="${cxs[i]}" cy="39" r="${rs[i]}" fill="none" stroke="#176E5C" stroke-width="4"/>`;
    s += `<circle cx="${cxs[i]}" cy="39" r="${rs[i]}" fill="none" stroke="#D9F0E9" stroke-width="2"/>`;
  }

  // 하단: 표
  const tx = 10, ty = 78, tw = 310, rh = 34;
  const c0 = 136, cw = (tw - c0) / 3;
  const rows = [
    ['색 테이프의 길이(cm)', tapes[0], tapes[1], tapes[2]],
    ['원주(cm)', circs[0], circs[1], circs[2]],
    ['지름(cm)', diams[0], diams[1], diams[2]]
  ];

  for (let r = 0; r < 3; r++) {
    const y = ty + r * rh;
    s += `<rect x="${tx}" y="${y}" width="${c0}" height="${rh}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="${tx + c0 / 2}" y="${y + 22}" font-size="14" fill="#1B3A5B" text-anchor="middle" font-weight="bold">${rows[r][0]}</text>`;
    for (let c = 0; c < 3; c++) {
      const x = tx + c0 + c * cw;
      s += `<rect x="${x}" y="${y}" width="${cw}" height="${rh}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
      const val = String(rows[r][c + 1]);
      const isSym = /^[㉠㉡㉢㉣㉤㉥□]$/.test(val);
      s += `<text x="${x + cw / 2}" y="${y + 23}" font-size="${isSym ? 16 : 15}" fill="${isSym ? '#E2553A' : '#1B3A5B'}" text-anchor="middle" font-weight="${isSym ? 'bold' : 'normal'}">${val}</text>`;
    }
  }

  s += `</svg>`;
  return s;
}

/**
 * drawButtonTableW629(input) : 3가지 색 단추와 원주 표를 그린다.
 * 필드:
 *   circs: (string|number)[] (길이 3, 각 단추의 원주)
 *   unit?: string (기본 'cm')
 */
function drawButtonTableW629(input) {
  const circs = input.circs || [4.743, 5.735, 6.594];
  const unit = input.unit || 'cm';
  const W = 320, H = 145;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">`;

  const tx = 10, ty = 10, c0 = 64, cw = 78, h1 = 68, h2 = 54;
  // 표 배경
  s += `<rect x="${tx}" y="${ty}" width="${c0}" height="${h1}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<text x="${tx + c0 / 2}" y="${ty + 40}" font-size="15" fill="#1B3A5B" text-anchor="middle" font-weight="bold">단추</text>`;

  s += `<rect x="${tx}" y="${ty + h1}" width="${c0}" height="${h2}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<text x="${tx + c0 / 2}" y="${ty + h1 + 23}" font-size="15" fill="#1B3A5B" text-anchor="middle" font-weight="bold">원주</text>`;
  s += `<text x="${tx + c0 / 2}" y="${ty + h1 + 43}" font-size="14" fill="#1B3A5B" text-anchor="middle" font-weight="bold">(${unit})</text>`;

  const fills = ['#F6C445', '#68B7E8', '#98D46B'];
  const strokes = ['#C9971A', '#2F80B5', '#5EA032'];
  const rs = [19, 22, 25];

  for (let i = 0; i < 3; i++) {
    const x = tx + c0 + i * cw;
    s += `<rect x="${x}" y="${ty}" width="${cw}" height="${h1}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
    const cx = x + cw / 2, cy = ty + h1 / 2, r = rs[i];
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fills[i]}" stroke="${strokes[i]}" stroke-width="2"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${r - 4}" fill="none" stroke="${strokes[i]}" stroke-width="1.2"/>`;
    // 단추 구멍 (4개, 4개, 2개)
    if (i < 2) {
      for (const dx of [-4, 4]) {
        for (const dy of [-4, 4]) {
          s += `<circle cx="${cx + dx}" cy="${cy + dy}" r="2" fill="#FFFFFF" stroke="${strokes[i]}" stroke-width="1"/>`;
        }
      }
    } else {
      for (const dx of [-5, 5]) {
        s += `<circle cx="${cx + dx}" cy="${cy}" r="2.3" fill="#FFFFFF" stroke="${strokes[i]}" stroke-width="1"/>`;
      }
    }

    s += `<rect x="${x}" y="${ty + h1}" width="${cw}" height="${h2}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<text x="${cx}" y="${ty + h1 + 33}" font-size="15" fill="#1B3A5B" text-anchor="middle">${circs[i]}</text>`;
  }

  s += `</svg>`;
  return s;
}

/**
 * drawCircleRectFormulaW629(input) : 원을 잘라 이어 붙인 직사각형과 <보기> 상자를 그린다.
 * 필드:
 *   topLabel?: string (직사각형 가로 기호, 기본 '㉠')
 *   rightLabel?: string (직사각형 세로 기호, 기본 '㉡')
 *   showBogi?: boolean (상단 <보기> 표시 여부, 기본 true)
 */
function drawCircleRectFormulaW629(input) {
  const topL = input.topLabel || '㉠';
  const rightL = input.rightLabel || '㉡';
  const showBogi = input.showBogi !== false;
  const W = 330, H = showBogi ? 175 : 115;
  const dy = showBogi ? 60 : 0;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">`;

  if (showBogi) {
    s += `<rect x="12" y="14" width="306" height="40" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<rect x="24" y="4" width="54" height="18" fill="#FFFFFF"/>`;
    s += `<text x="51" y="18" font-size="14" fill="#176E5C" text-anchor="middle" font-weight="bold">&lt;보기&gt;</text>`;
    s += `<text x="165" y="40" font-size="14" fill="#1B3A5B" text-anchor="middle">① 지름   ② 원주   ③ 반지름   ④ 원주율</text>`;
  }

  // 왼쪽 원
  const cx = 46, cy = 62 + dy, r = 32;
  s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="2.5" fill="#E2553A"/>`;

  // 화살표
  s += `<line x1="84" y1="${cy}" x2="104" y2="${cy}" stroke="#1B3A5B" stroke-width="2"/>`;
  s += `<polygon points="109,${cy} 101,${cy - 4} 101,${cy + 4}" fill="#1B3A5B"/>`;

  // 오른쪽 직사각형
  const rx = 114, ry = 44 + dy, rw = 118, rh = 36;
  s += `<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>`;

  // 위쪽 가로 치수선: ( ㉠ ) × 1/2
  s += `<path d="M ${rx} ${ry - 3} L ${rx} ${ry - 9} L ${rx + rw} ${ry - 9} L ${rx + rw} ${ry - 3}" fill="none" stroke="#ED764B" stroke-width="1.3" stroke-dasharray="3,2"/>`;
  const bx = rx + 26, by = ry - 32;
  s += `<text x="${bx - 6}" y="${by + 16}" font-size="15" fill="#1B3A5B">(</text>`;
  s += `<rect x="${bx + 2}" y="${by}" width="24" height="22" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<text x="${bx + 14}" y="${by + 17}" font-size="15" fill="#E2553A" text-anchor="middle" font-weight="bold">${topL}</text>`;
  s += `<text x="${bx + 30}" y="${by + 16}" font-size="15" fill="#1B3A5B">) ×</text>`;
  // 세로 분수 1/2
  const fx = bx + 62;
  s += `<text x="${fx}" y="${by + 7}" font-size="13" fill="#1B3A5B" text-anchor="middle">1</text>`;
  s += `<line x1="${fx - 6}" y1="${by + 11}" x2="${fx + 6}" y2="${by + 11}" stroke="#1B3A5B" stroke-width="1.3"/>`;
  s += `<text x="${fx}" y="${by + 23}" font-size="13" fill="#1B3A5B" text-anchor="middle">2</text>`;

  // 오른쪽 세로 치수: 원의 [ ㉡ ]
  s += `<path d="M ${rx + rw + 2} ${ry} L ${rx + rw + 7} ${ry} L ${rx + rw + 7} ${ry + rh} L ${rx + rw + 2} ${ry + rh}" fill="none" stroke="#ED764B" stroke-width="1.3" stroke-dasharray="3,2"/>`;
  s += `<text x="${rx + rw + 12}" y="${cy + 5}" font-size="15" fill="#1B3A5B">원의</text>`;
  s += `<rect x="${rx + rw + 45}" y="${cy - 11}" width="24" height="22" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<text x="${rx + rw + 57}" y="${cy + 6}" font-size="15" fill="#E2553A" text-anchor="middle" font-weight="bold">${rightL}</text>`;

  s += `</svg>`;
  return s;
}

/**
 * drawSquareCirclePairW629(input) : 정사각형과 원을 나란히 그린다.
 * 필드:
 *   sideLabel: string (정사각형 한 변 치수, 예: '8 cm')
 *   circleDimType: 'd' | 'r' (원의 치수 종류, 기본 'd')
 *   circleLabel: string (원의 지름 또는 반지름 치수, 예: '8 cm')
 */
function drawSquareCirclePairW629(input) {
  const sideLabel = input.sideLabel || '8 cm';
  const dimType = input.circleDimType || 'd';
  const circleLabel = input.circleLabel || '8 cm';
  const W = 310, H = 140;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">`;

  // 왼쪽 정사각형
  const sx = 18, sy = 32, sw = 92;
  s += `<rect x="${sx}" y="${sy}" width="${sw}" height="${sw}" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>`;
  // 위쪽 치수
  s += `<path d="M ${sx} ${sy - 4} Q ${sx + sw / 2} ${sy - 16} ${sx + sw} ${sy - 4}" fill="none" stroke="#ED764B" stroke-width="1.3" stroke-dasharray="3,2"/>`;
  s += `<text x="${sx + sw / 2}" y="${sy - 12}" font-size="15" fill="#1B3A5B" text-anchor="middle">${sideLabel}</text>`;
  // 오른쪽 치수
  s += `<path d="M ${sx + sw + 4} ${sy} Q ${sx + sw + 16} ${sy + sw / 2} ${sx + sw + 4} ${sy + sw}" fill="none" stroke="#ED764B" stroke-width="1.3" stroke-dasharray="3,2"/>`;
  s += `<text x="${sx + sw + 12}" y="${sy + sw / 2 + 5}" font-size="15" fill="#1B3A5B">${sideLabel}</text>`;

  // 오른쪽 원
  const cx = 235, cy = 78, r = 46;
  s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#AEDDCF" stroke="#176E5C" stroke-width="2"/>`;
  if (dimType === 'd') {
    const dx = r * Math.cos(Math.PI / 4), dy = r * Math.sin(Math.PI / 4);
    s += `<line x1="${cx - dx}" y1="${cy + dy}" x2="${cx + dx}" y2="${cy - dy}" stroke="#1B3A5B" stroke-width="1.5"/>`;
    s += `<path d="M ${cx - dx} ${cy + dy} Q ${cx - 14} ${cy - 14} ${cx + dx} ${cy - dy}" fill="none" stroke="#ED764B" stroke-width="1.3" stroke-dasharray="3,2"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="2.5" fill="#E2553A"/>`;
    s += `<text x="${cx - 16}" y="${cy - 8}" font-size="15" fill="#1B3A5B" text-anchor="middle">${circleLabel}</text>`;
  } else {
    s += `<line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="#1B3A5B" stroke-width="1.5"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="2.5" fill="#E2553A"/>`;
    s += `<text x="${cx + r / 2}" y="${cy - 8}" font-size="15" fill="#1B3A5B" text-anchor="middle">${circleLabel}</text>`;
  }

  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawTapeTableW629: function (input) { return drawTapeTableW629(input); },
  drawButtonTableW629: function (input) { return drawButtonTableW629(input); },
  drawCircleRectFormulaW629: function (input) { return drawCircleRectFormulaW629(input); },
  drawSquareCirclePairW629: function (input) { return drawSquareCirclePairW629(input); }
};

REGISTER((function (H) {
  // FIXQ: 수식 밖 분수·\, 간격·=$ 꼴 보정 (검증 병렬 B)
  function FIXQ(q) {
    const fx = s => {
      if (typeof s !== 'string') return s;
      s = s.replace(/\\,\\text\{ ?/g, '\\text{ ').replace(/\\,/g, ' ').replace(/\\;/g, ' ').replace(/\\!/g, '');
      s = s.replace(/=\$ (\d*(?:\\frac\{\d+\}\{\d+\})?)/g, '= $1$');
      const p = s.split('$');
      if (p.length % 2 === 1) for (let i = 0; i < p.length; i += 2) p[i] = p[i].replace(/(\d*\\frac\{\d+\}\{\d+\})/g, '$$$1$$');
      return p.join('$');
    };
    q.question = fx(q.question); q.solution = fx(q.solution);
    if (q.choices) q.choices = q.choices.map(fx);
    return q;
  }

  const T = [];

  // 묶음 1 (문항 1, 2) - 4단계
  T.push({
    id: 'w62901',
    name: '컴퍼스를 벌려 그린 원의 원주 구하기',
    pages: [1, 2],
    level: 4,
    gen(R) {
      const r = R.int(3, 25);
      const pi = R.pick([3.14, 3.1, 3]);
      const ans = Number((2 * r * pi).toFixed(2));
      const color = R.pick(['파랑', '초록', '보라', '노랑', '분홍']);
      const mode = R.pick(['원주', '둘레']);
      return {
        question: `컴퍼스의 침과 연필심 사이의 거리를 $${r}\\text{ cm}$만큼 벌려서 원을 그렸습니다. 그린 원의 ${mode}는 몇 $\\text{cm}$인지 쓰세요. (원주율: $${pi}$)`,
        figure: {
          tool: 'drawCircleBasicE226H',
          input: { mode: 'single', dimType: 'r', rLabel: `${r} cm`, color }
        },
        answer: ans,
        solution: `컴퍼스의 침과 연필심 사이의 거리는 원의 반지름이므로 반지름이 $${r}\\text{ cm}$이다. 따라서 $($원주$)=${r}\\times 2\\times ${pi}=${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 2 (문항 3, 4) - 2단계
  T.push({
    id: 'w62902',
    name: '반지름과 지름을 비교하여 가장 큰(작은) 원 찾기',
    pages: [3, 4],
    level: 2,
    gen(R) {
      const askMax = R.int(0, 1) === 0;
      const ds = R.sample([6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 24, 26], 5).sort((a, b) => a - b);
      const targetD = askMax ? ds[4] : ds[0];
      const others = askMax ? ds.slice(0, 4) : ds.slice(1);

      const makeText = (d, forceType) => {
        const useR = forceType === 'r' ? true : (forceType === 'd' ? false : (d % 2 === 0 && R.int(0, 1) === 0));
        if (useR && d % 2 === 0) {
          return `반지름이 $${d / 2}\\text{ cm}$인 원`;
        }
        return `지름이 $${d}\\text{ cm}$인 원`;
      };

      const targetType = (targetD % 2 === 0 && R.int(0, 1) === 0) ? 'r' : 'd';
      const correctStr = makeText(targetD, targetType);
      const wrongs = others.map((d, idx) => makeText(d, idx % 2 === 0 && d % 2 === 0 ? 'r' : 'd'));
      const ch = H.choices(R, correctStr, wrongs);

      return {
        question: `다음 중 가장 ${askMax ? '큰' : '작은'} 원은 어느 것인지 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `원의 크기를 비교하려면 모두 지름으로 바꾸어 비교한다. 지름이 가장 ${askMax ? '긴' : '짧은'} 원은 지름이 $${targetD}\\text{ cm}$인 「${correctStr}」이다.`
      };
    }
  });

  // 묶음 3 (문항 5, 6) - 4단계
  T.push({
    id: 'w62903',
    name: '색 테이프로 만든 원의 원주와 지름의 관계',
    pages: [5, 6],
    level: 4,
    gen(R) {
      const d1 = R.int(2, 9);
      const multPair = R.pick([[2, 3], [2, 4], [3, 4], [2, 5], [3, 5]]);
      const m1 = multPair[0], m2 = multPair[1];
      const ds = [d1, d1 * m1, d1 * m2];
      const pi = 3.14;
      const cs = ds.map(d => Number((d * pi).toFixed(2)));
      const tapes = cs.map(c => String(c));

      const askType = R.int(0, 2);
      if (askType === 0) {
        // 지름 ㉠, ㉡, ㉢ 묻기
        const correct = `㉠ $${ds[0]}$, ㉡ $${ds[1]}$, ㉢ $${ds[2]}$`;
        const wrongs = [
          `㉠ $${ds[0] * 2}$, ㉡ $${ds[1] * 2}$, ㉢ $${ds[2] * 2}$`,
          `㉠ $${ds[0]}$, ㉡ $${ds[0] + m1}$, ㉢ $${ds[0] + m2}$`,
          `㉠ $${ds[0] + 1}$, ㉡ $${ds[1] + 1}$, ㉢ $${ds[2] + 1}$`,
          `㉠ $${ds[0] - 1}$, ㉡ $${ds[1] - 1}$, ㉢ $${ds[2] - 1}$`,
          `㉠ $${ds[1]}$, ㉡ $${ds[2]}$, ㉢ $${ds[0] * (m2 + 1)}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `길이가 $${tapes[0]}\\text{ cm}$, $${tapes[1]}\\text{ cm}$, $${tapes[2]}\\text{ cm}$인 색 테이프를 각각 겹치지 않게 이어 붙여 원을 만들었을 때, 표의 ㉠, ㉡, ㉢에 알맞은 지름을 차례로 짝 지은 것을 고르세요. (원주율: $3.14$)`,
          figure: {
            tool: 'drawTapeTableW629',
            input: { tapes, circs: tapes, diams: ['㉠', '㉡', '㉢'] }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `색 테이프의 길이는 원주와 같고 $($지름$)=($원주$)\\div 3.14$이므로 ㉠은 $${ds[0]}$, ㉡은 $${ds[1]}$, ㉢은 $${ds[2]}$이다.`
        };
      } else if (askType === 1) {
        // 지름 한 칸 □와 배수 관계 묻기 (객관식 ㉠, ㉡)
        const correct = `㉠ $${ds[2]}$, ㉡ $${m2}$`;
        const wrongs = [
          `㉠ $${ds[2]}$, ㉡ $${m1}$`,
          `㉠ $${ds[1] * 2}$, ㉡ $${m2}$`,
          `㉠ $${ds[2] * 2}$, ㉡ $${m2 * 2}$`,
          `㉠ $${ds[0] * (m2 + 1)}$, ㉡ $${m2 + 1}$`,
          `㉠ $${ds[2] + 2}$, ㉡ $${m1 + 1}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `길이가 $${tapes[0]}\\text{ cm}$, $${tapes[1]}\\text{ cm}$, $${tapes[2]}\\text{ cm}$인 색 테이프를 각각 겹치지 않게 이어 붙여 원을 만들었습니다. 원주가 $${m1}$배, $${m2}$배가 되면 지름도 $${m1}$배, ㉡배가 됩니다. ㉠과 ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요. (원주율: $3.14$)`,
          figure: {
            tool: 'drawTapeTableW629',
            input: { tapes, circs: tapes, diams: [String(ds[0]), String(ds[1]), '㉠'] }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$($지름$)=($원주$)\\div 3.14$이므로 ㉠은 $${tapes[2]}\\div 3.14=${ds[2]}$이고, 원주가 $${m1}$배, $${m2}$배가 되면 지름도 $${m1}$배, $${m2}$배가 되므로 ㉡은 $${m2}$이다.`
        };
      } else {
        // 단답형: 지름 한 칸 □ 묻기
        const idx = R.int(0, 2);
        const diams = ds.map((d, i) => (i === idx ? '□' : String(d)));
        return {
          question: `길이가 $${tapes[0]}\\text{ cm}$, $${tapes[1]}\\text{ cm}$, $${tapes[2]}\\text{ cm}$인 색 테이프를 각각 겹치지 않게 이어 붙여 원을 만들었습니다. 표의 □ 안에 알맞은 수를 쓰세요. (원주율: $3.14$)`,
          figure: {
            tool: 'drawTapeTableW629',
            input: { tapes, circs: tapes, diams }
          },
          answer: ds[idx],
          solution: `색 테이프의 길이가 원주이므로 $($지름$)=($원주$)\\div 3.14=${tapes[idx]}\\div 3.14=${ds[idx]}(\\text{cm})$이다.`
        };
      }
    }
  });

  // 묶음 4 (문항 7) - 4단계
  T.push({
    id: 'w62904',
    name: '원 모양의 단추를 넣을 수 있는 상자 구멍의 최소 길이',
    pages: [7],
    level: 4,
    gen(R) {
      const pi = R.pick([3.14, 3.1]);
      const base = R.int(12, 32); // 1.2 ~ 3.2 cm
      const step1 = R.int(2, 5);
      const step2 = R.int(2, 5);
      const d1 = Number((base / 10).toFixed(1));
      const d2 = Number(((base + step1) / 10).toFixed(1));
      const d3 = Number(((base + step1 + step2) / 10).toFixed(1));
      const ds = [d1, d2, d3];
      const cs = ds.map(d => Number((d * pi).toFixed(3)));

      return {
        question: `여러 가지 원 모양의 단추가 있습니다. 상자에 단추를 모두 넣을 수 있도록 구멍을 내려면 상자 구멍의 길이는 최소 몇 $\\text{cm}$이어야 하는지 쓰세요. (원주율: $${pi}$)`,
        figure: {
          tool: 'drawButtonTableW629',
          input: { circs: cs, unit: 'cm' }
        },
        answer: d3,
        solution: `모든 단추를 넣으려면 가장 큰 단추의 지름만큼 구멍을 내야 한다. 원주가 가장 긴 단추의 지름은 $${cs[2]}\\div ${pi}=${d3}(\\text{cm})$이므로 구멍의 길이는 최소 $${d3}\\text{ cm}$이어야 한다.`
      };
    }
  });

  // 묶음 5 (문항 8, 9) - 4단계
  T.push({
    id: 'w62905',
    name: '원 모양 물건을 굴려 나아간 거리로 굴린 바퀴 수 구하기',
    pages: [8, 9],
    level: 4,
    gen(R) {
      const item = R.pick([
        { name: '굴렁쇠', color: '초록' },
        { name: '훌라후프', color: '파랑' },
        { name: '바퀴', color: '노랑' },
        { name: '원판', color: '보라' }
      ]);
      const d = R.pick([15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80]);
      const turns = R.int(2, 9);
      const pi = R.pick([3.14, 3.1, 3]);
      const circ = Number((d * pi).toFixed(2));
      const dist = Number((circ * turns).toFixed(2));

      return {
        question: `지름이 $${d}\\text{ cm}$인 원 모양의 ${item.name}${H.josa(item.name, '을를')} 몇 바퀴 굴렸더니 앞으로 $${dist}\\text{ cm}$만큼 나아갔습니다. ${item.name}${H.josa(item.name, '을를')} 몇 바퀴 굴린 것인지 쓰세요. (원주율: $${pi}$)`,
        figure: {
          tool: 'drawCircSceneE223H',
          input: { mode: 'hulaHoop', diamLabel: `${d} cm`, color: item.color }
        },
        answer: turns,
        solution: `${item.name}의 원주는 $${d}\\times ${pi}=${circ}(\\text{cm})$이다. 따라서 굴린 바퀴 수는 $${dist}\\div ${circ}=${turns}$(바퀴)이다.`
      };
    }
  });

  // 묶음 6 (문항 10, 11, 12, 13) - 4단계
  T.push({
    id: 'w62906',
    name: '정사각형 4개의 넓이를 이용하여 원의 넓이 어림하기',
    pages: [10, 11, 12, 13],
    level: 4,
    gen(R) {
      const r = R.int(3, 20);
      const sq1 = r * r;
      const sq2 = sq1 * 2;
      const sq4 = sq1 * 4;
      const subType = R.int(0, 2);

      if (subType === 0) {
        return {
          question: `한 변의 길이가 $${r}\\text{ cm}$인 정사각형의 넓이를 이용하여 반지름이 $${r}\\text{ cm}$인 원의 넓이를 어림해 보려고 합니다. 한 변의 길이가 $${r}\\text{ cm}$인 정사각형 $2$개의 넓이는 몇 $\\text{cm}^2$인지 쓰세요.`,
          figure: {
            tool: 'drawCircleAreaEstE226H',
            input: { mode: 'fourSquares', sideLabel: `${r} cm` }
          },
          answer: sq2,
          solution: `한 변의 길이가 $${r}\\text{ cm}$인 정사각형 $1$개의 넓이가 $${r}\\times ${r}=${sq1}(\\text{cm}^2)$이므로 정사각형 $2$개의 넓이는 $${sq1}\\times 2=${sq2}(\\text{cm}^2)$이다.`
        };
      } else if (subType === 1) {
        return {
          question: `한 변의 길이가 $${r}\\text{ cm}$인 정사각형의 넓이를 이용하여 반지름이 $${r}\\text{ cm}$인 원의 넓이를 어림해 보려고 합니다. 한 변의 길이가 $${r}\\text{ cm}$인 정사각형 $4$개의 넓이는 몇 $\\text{cm}^2$인지 쓰세요.`,
          figure: {
            tool: 'drawCircleAreaEstE226H',
            input: { mode: 'fourSquares', sideLabel: `${r} cm` }
          },
          answer: sq4,
          solution: `한 변의 길이가 $${r}\\text{ cm}$인 정사각형 $1$개의 넓이가 $${r}\\times ${r}=${sq1}(\\text{cm}^2)$이므로 정사각형 $4$개의 넓이는 $${sq1}\\times 4=${sq4}(\\text{cm}^2)$이다.`
        };
      } else {
        const correct = `㉠ $${sq2}$, ㉡ $${sq4}$`;
        const wrongs = [
          `㉠ $${sq1}$, ㉡ $${sq2}$`,
          `㉠ $${sq1}$, ㉡ $${sq4}$`,
          `㉠ $${r * 2}$, ㉡ $${r * 4}$`,
          `㉠ $${sq2}$, ㉡ $${sq1 * 3}$`,
          `㉠ $${sq1 * 3}$, ㉡ $${sq4}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `한 변의 길이가 $${r}\\text{ cm}$인 정사각형의 넓이를 이용하여 반지름이 $${r}\\text{ cm}$인 원의 넓이를 어림한 식입니다. ㉠과 ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$$㉠\\text{ cm}^2 < (\\text{원의 넓이}) < ㉡\\text{ cm}^2$$`,
          figure: {
            tool: 'drawCircleAreaEstE226H',
            input: { mode: 'fourSquares', sideLabel: `${r} cm` }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `원의 넓이는 한 변의 길이가 $${r}\\text{ cm}$인 정사각형 $2$개의 넓이인 $${sq2}\\text{ cm}^2$보다 크고, 정사각형 $4$개의 넓이인 $${sq4}\\text{ cm}^2$보다 작다.`
        };
      }
    }
  });

  // 묶음 7 (문항 14, 15, 16, 17) - 4단계
  T.push({
    id: 'w62907',
    name: '원 안의 마름모와 원 밖의 정사각형으로 원의 넓이 어림하기',
    pages: [14, 15, 16, 17],
    level: 4,
    gen(R) {
      const r = R.int(3, 20);
      const d = r * 2;
      const innerA = 2 * r * r;
      const outerA = 4 * r * r;
      const useOuterSide = R.int(0, 1) === 0;

      const fig = useOuterSide
        ? { tool: 'drawCircleAreaEstE226H', input: { mode: 'approxSquares', sideLabel: `${d} cm` } }
        : { tool: 'drawCircleEstE229H', input: { mode: 'inOutSquare', rLabel: `${r} cm`, split: false } };

      const correct = `㉠ $${innerA}$, ㉡ $${outerA}$`;
      const wrongs = [
        `㉠ $${r * r}$, ㉡ $${innerA}$`,
        `㉠ $${r * r}$, ㉡ $${outerA}$`,
        `㉠ $${d * 2}$, ㉡ $${d * 4}$`,
        `㉠ $${innerA}$, ㉡ $${3 * r * r}$`,
        `㉠ $${3 * r * r}$, ㉡ $${outerA}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `원 안의 마름모의 넓이와 원 밖의 정사각형의 넓이를 구하여 원의 넓이가 얼마인지 어림하려고 합니다. ㉠과 ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$$㉠\\text{ cm}^2 < (\\text{원의 넓이}) < ㉡\\text{ cm}^2$$`,
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: `원 안의 마름모의 넓이는 $${d}\\times ${d}\\div 2=${innerA}(\\text{cm}^2)$이고, 원 밖의 정사각형의 넓이는 $${d}\\times ${d}=${outerA}(\\text{cm}^2)$이므로 ㉠은 $${innerA}$, ㉡은 $${outerA}$이다.`
      };
    }
  });

  // 묶음 8 (문항 18, 19) - 3단계
  T.push({
    id: 'w62908',
    name: '원을 한없이 잘라 이어 붙인 직사각형의 가로와 세로 구하기',
    pages: [18, 19],
    level: 3,
    gen(R) {
      const r = R.int(2, 18);
      const pi = R.pick([3.14, 3.1, 3]);
      const halfCirc = Number((r * pi).toFixed(2));
      const orderTopFirst = R.int(0, 1) === 0;

      const topBox = orderTopFirst ? '㉠' : '㉡';
      const rightBox = orderTopFirst ? '㉡' : '㉠';
      const val1 = orderTopFirst ? halfCirc : r;
      const val2 = orderTopFirst ? r : halfCirc;

      const correct = `㉠ $${val1}$, ㉡ $${val2}$`;
      const wrongs = [
        `㉠ $${val2}$, ㉡ $${val1}$`,
        `㉠ $${Number((2 * r * pi).toFixed(2))}$, ㉡ $${r}$`,
        `㉠ $${r}$, ㉡ $${Number((2 * r * pi).toFixed(2))}$`,
        `㉠ $${Number((halfCirc + r).toFixed(2))}$, ㉡ $${r * 2}$`,
        `㉠ $${r * 2}$, ㉡ $${halfCirc}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `원을 한없이 잘라 이어 붙여서 직사각형을 만들었습니다. 직사각형의 가로를 ${topBox} $\\text{cm}$, 세로를 ${rightBox} $\\text{cm}$라 할 때, ㉠과 ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요. (원주율: $${pi}$)`,
        figure: {
          tool: 'drawCircleAreaEstE226H',
          input: { mode: 'rectCut', rLabel: `${r} cm` }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `이어 붙인 직사각형의 가로는 원주의 $\\frac{1}{2}$이므로 $${r}\\times 2\\times ${pi}\\times \\frac{1}{2}=${halfCirc}(\\text{cm})$이고, 세로는 원의 반지름인 $${r}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 9 (문항 20, 21) - 2단계
  T.push({
    id: 'w62909',
    name: '원의 넓이를 구하는 식에 알맞은 수 찾기',
    pages: [20, 21],
    level: 2,
    gen(R) {
      const r = R.int(2, 20);
      const pi = R.pick([3.14, 3.1, 3]);
      const area = Number((r * r * pi).toFixed(2));
      const color = R.pick(['보라', '분홍', '파랑', '초록', '노랑']);

      const correct = `㉠ $${r}$, ㉡ $${r}$, ㉢ $${area}$`;
      const wrongs = [
        `㉠ $${r}$, ㉡ $${2}$, ㉢ $${Number((2 * r * pi).toFixed(2))}$`,
        `㉠ $${r * 2}$, ㉡ $${r * 2}$, ㉢ $${Number((4 * r * r * pi).toFixed(2))}$`,
        `㉠ $${r}$, ㉡ $${r}$, ㉢ $${Number((2 * r * pi).toFixed(2))}$`,
        `㉠ $${r * 2}$, ㉡ $${2}$, ㉢ $${area}$`,
        `㉠ $${r}$, ㉡ $${r + 1}$, ㉢ $${Number((r * (r + 1) * pi).toFixed(2))}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `원의 넓이를 구하는 식을 보고 원의 넓이를 구하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요. (원주율: $${pi}$)\n$$(\\text{원의 넓이})=(\\text{반지름})\\times(\\text{반지름})\\times(\\text{원주율})$$\n$$=㉠\\times ㉡\\times ${pi}=㉢(\\text{cm}^2)$$`,
        figure: {
          tool: 'drawCircleBasicE229H',
          input: { mode: 'singleCircle', dimType: 'r', label: `${r} cm`, color }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `반지름이 $${r}\\text{ cm}$이므로 $($원의 넓이$)=${r}\\times ${r}\\times ${pi}=${area}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 10, 11, 12, 13 (문항 22, 23, 24, 25, 26, 27) - 3단계
  T.push({
    id: 'w62910',
    name: '반지름 또는 지름이 주어진 원의 넓이 구하기',
    pages: [22, 23, 24, 25, 26, 27],
    level: 3,
    gen(R) {
      const giveDiam = R.int(0, 1) === 0;
      const r = R.int(2, 20);
      const d = r * 2;
      const pi = R.pick([3.14, 3.1, 3]);
      const area = Number((r * r * pi).toFixed(2));
      const color = R.pick(['노랑', '파랑', '초록', '보라', '분홍']);

      return {
        question: `그림을 보고 원의 넓이는 몇 $\\text{cm}^2$인지 구하세요. (원주율: $${pi}$)`,
        figure: {
          tool: 'drawCircleBasicE229H',
          input: {
            mode: 'singleCircle',
            dimType: giveDiam ? 'd' : 'r',
            label: `${giveDiam ? d : r} cm`,
            color
          }
        },
        answer: area,
        solution: giveDiam
          ? `지름이 $${d}\\text{ cm}$이므로 반지름은 $${d}\\div 2=${r}(\\text{cm})$이다. 따라서 $($원의 넓이$)=${r}\\times ${r}\\times ${pi}=${area}(\\text{cm}^2)$이다.`
          : `반지름이 $${r}\\text{ cm}$이므로 $($원의 넓이$)=${r}\\times ${r}\\times ${pi}=${area}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 14 (문항 28, 29) - 4단계
  T.push({
    id: 'w62911',
    name: '원을 잘라 이어 붙인 직사각형으로 원의 넓이 구하는 과정 알기',
    pages: [28, 29],
    level: 4,
    gen(R) {
      const variant = R.int(0, 3);
      let eqText = '';
      let correct = '';
      let wrongs = [];
      let sol = '';

      if (variant === 0) {
        eqText = `$$(\\text{원의 넓이})=(㉢)\\times \\frac{1}{2}\\times (\\text{반지름})$$\n$$=(\\text{원주율})\\times (\\text{지름})\\times \\frac{1}{2}\\times (㉣)$$\n$$=(\\text{원주율})\\times (㉤)\\times (\\text{반지름})$$`;
        correct = `㉠ ②, ㉡ ③, ㉢ ②, ㉣ ③, ㉤ ③`;
        wrongs = [
          `㉠ ②, ㉡ ③, ㉢ ①, ㉣ ③, ㉤ ③`,
          `㉠ ①, ㉡ ③, ㉢ ②, ㉣ ①, ㉤ ③`,
          `㉠ ②, ㉡ ①, ㉢ ②, ㉣ ③, ㉤ ①`,
          `㉠ ④, ㉡ ③, ㉢ ④, ㉣ ③, ㉤ ③`,
          `㉠ ②, ㉡ ③, ㉢ ②, ㉣ ④, ㉤ ①`
        ];
        sol = `직사각형의 가로는 $($원주$)\\times \\frac{1}{2}$이고 세로는 원의 $($반지름$)$이다. $($지름$)\\times \\frac{1}{2}=($반지름$)$이므로 $($원의 넓이$)=($원주율$)\\times($반지름$)\\times($반지름$)$이다.`;
      } else if (variant === 1) {
        eqText = `$$(\\text{원의 넓이})=(㉢)\\times \\frac{1}{2}\\times (\\text{반지름})$$\n$$=(\\text{원주율})\\times (㉣)\\times \\frac{1}{2}\\times (\\text{반지름})$$\n$$=(\\text{원주율})\\times (㉤)\\times (\\text{반지름})$$`;
        correct = `㉠ ②, ㉡ ③, ㉢ ②, ㉣ ①, ㉤ ③`;
        wrongs = [
          `㉠ ②, ㉡ ③, ㉢ ②, ㉣ ③, ㉤ ③`,
          `㉠ ①, ㉡ ③, ㉢ ①, ㉣ ②, ㉤ ③`,
          `㉠ ②, ㉡ ①, ㉢ ②, ㉣ ①, ㉤ ①`,
          `㉠ ②, ㉡ ③, ㉢ ④, ㉣ ①, ㉤ ③`,
          `㉠ ③, ㉡ ②, ㉢ ③, ㉣ ①, ㉤ ②`
        ];
        sol = `$($원주$)=($원주율$)\\times($지름$)$이고 $($지름$)\\times \\frac{1}{2}=($반지름$)$이므로 ㉠ ②, ㉡ ③, ㉢ ②, ㉣ ①, ㉤ ③이다.`;
      } else if (variant === 2) {
        eqText = `$$(\\text{원의 넓이})=(\\text{원주})\\times \\frac{1}{2}\\times (㉡)$$\n$$=(㉢)\\times (\\text{지름})\\times \\frac{1}{2}\\times (\\text{반지름})$$\n$$=(\\text{원주율})\\times (㉣)\\times (\\text{반지름})$$`;
        correct = `㉠ 원주, ㉡ 반지름, ㉢ 원주율, ㉣ 반지름`;
        wrongs = [
          `㉠ 원주, ㉡ 지름, ㉢ 원주율, ㉣ 반지름`,
          `㉠ 지름, ㉡ 반지름, ㉢ 원주, ㉣ 반지름`,
          `㉠ 원주, ㉡ 반지름, ㉢ 반지름, ㉣ 지름`,
          `㉠ 원주율, ㉡ 반지름, ㉢ 원주, ㉣ 지름`,
          `㉠ 원주, ㉡ 반지름, ㉢ 지름, ㉣ 원주율`
        ];
        sol = `직사각형의 가로는 $($원주$)\\times \\frac{1}{2}$, 세로는 $($반지름$)$이고, $($원주$)=($원주율$)\\times($지름$)$, $($지름$)\\times \\frac{1}{2}=($반지름$)$이다.`;
      } else {
        eqText = `$$(\\text{원의 넓이})=(㉠)\\times \\frac{1}{2}\\times (㉡)$$\n$$=(\\text{원주율})\\times (㉢)\\times \\frac{1}{2}\\times (\\text{반지름})$$\n$$=(㉣)\\times (\\text{반지름})\\times (\\text{반지름})$$`;
        correct = `㉠ 원주, ㉡ 반지름, ㉢ 지름, ㉣ 원주율`;
        wrongs = [
          `㉠ 원주, ㉡ 반지름, ㉢ 반지름, ㉣ 원주율`,
          `㉠ 지름, ㉡ 반지름, ㉢ 원주, ㉣ 원주율`,
          `㉠ 원주, ㉡ 지름, ㉢ 반지름, ㉣ 원주율`,
          `㉠ 원주, ㉡ 반지름, ㉢ 지름, ㉣ 원주`,
          `㉠ 원주율, ㉡ 반지름, ㉢ 지름, ㉣ 원주`
        ];
        sol = `직사각형의 가로는 $($원주$)\\times \\frac{1}{2}$, 세로는 $($반지름$)$이므로 $($원의 넓이$)=($원주율$)\\times($반지름$)\\times($반지름$)$이다.`;
      }

      const ch = H.choices(R, correct, wrongs);
      return {
        question: `원을 한없이 잘라 이어 붙이면 점점 직사각형에 가까워지는 도형이 됩니다. <보기>에서 알맞은 말을 골라 빈칸에 넣을 때, 차례로 바르게 짝 지은 것을 고르세요.\n${eqText}`,
        figure: {
          tool: 'drawCircleRectFormulaW629',
          input: { topLabel: '㉠', rightLabel: '㉡', showBogi: true }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 15 (문항 30, 31) - 4단계
  T.push({
    id: 'w62912',
    name: '정사각형과 원의 넓이의 차 구하기',
    pages: [30, 31],
    level: 4,
    gen(R) {
      const r = R.int(2, 16);
      const d = r * 2;
      const pi = R.pick([3.14, 3.1]);
      const sqArea = d * d;
      const cArea = Number((r * r * pi).toFixed(2));
      const diff = Number((sqArea - cArea).toFixed(2));
      const giveDiam = R.int(0, 1) === 0;

      return {
        question: `정사각형과 원의 넓이의 차는 몇 $\\text{cm}^2$인지 구하세요. (원주율: $${pi}$)`,
        figure: {
          tool: 'drawSquareCirclePairW629',
          input: {
            sideLabel: `${d} cm`,
            circleDimType: giveDiam ? 'd' : 'r',
            circleLabel: `${giveDiam ? d : r} cm`
          }
        },
        answer: diff,
        solution: `정사각형의 넓이는 $${d}\\times ${d}=${sqArea}(\\text{cm}^2)$이고, 원의 넓이는 $${r}\\times ${r}\\times ${pi}=${cArea}(\\text{cm}^2)$이다. 따라서 두 도형의 넓이의 차는 $${sqArea}-${cArea}=${diff}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 16 (문항 32) - 4단계
  T.push({
    id: 'w62913',
    name: '정사각형에서 원 또는 부채꼴을 뺀 색칠한 부분의 넓이 구하기',
    pages: [32],
    level: 4,
    gen(R) {
      const r = R.int(2, 18);
      const d = r * 2;
      const pi = R.pick([3.14, 3.1]);
      const sqArea = d * d;
      const cArea = Number((r * r * pi).toFixed(2));
      const diff = Number((sqArea - cArea).toFixed(2));
      const figMode = 'fourCorners';

      const fig = figMode === 'squareInCircle'
        ? { tool: 'drawCircleShadedE229H', input: { mode: 'squareInCircle', sideLabel: `${d} cm` } }
        : { tool: 'drawCircleShadedE226H', input: { mode: 'fourCorners', sideLabel: `${d} cm`, color: R.pick(['초록', '파랑', '보라']) } };

      return {
        question: `그림에서 색칠한 부분의 넓이는 몇 $\\text{cm}^2$인지 구하세요. (원주율: $${pi}$)`,
        figure: fig,
        answer: diff,
        solution: `색칠한 부분의 넓이는 한 변이 $${d}\\text{ cm}$인 정사각형의 넓이에서 반지름이 $${r}\\text{ cm}$인 원의 넓이를 뺀 것과 같다. 따라서 $${d}\\times ${d}-${r}\\times ${r}\\times ${pi}=${sqArea}-${cArea}=${diff}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 17 (문항 33, 34) - 4단계
  T.push({
    id: 'w62914',
    name: '원 모양의 음식을 똑같이 나누어 먹고 남은 부분의 넓이 구하기',
    pages: [33, 34],
    level: 4,
    gen(R) {
      const person = R.pick(['지원이', '유진이', '민준이', '서연이', '하준이', '지우', '도윤이', '수아']);
      const food = R.pick(['빵', '피자', '케이크', '부침개', '파이', '호떡']);
      const r = R.pick([4, 6, 8, 10, 12, 14, 16, 18, 20]);
      const eat = R.pick([1, 2, 3]);
      const remain = 4 - eat;
      const pi = R.pick([3.14, 3.1, 3]);
      const totalArea = Number((r * r * pi).toFixed(2));
      const ans = Number(((r * r * pi * remain) / 4).toFixed(2));
      const startDeg = eat === 1 ? 0 : (eat === 2 ? 90 : 180);

      return {
        question: `${person}는 반지름이 $${r}\\text{ cm}$인 원 모양의 ${food}${H.josa(food, '을를')} 똑같이 $8$조각으로 나누어 그중 $${eat * 2}$조각을 먹었습니다. 남은 부분의 넓이는 몇 $\\text{cm}^2$인지 구하세요. (원주율: $${pi}$)`,
        figure: {
          tool: 'drawCircleShadedE229H',
          input: { mode: 'sectorCircle', rLabel: `${r} cm`, startDeg, endDeg: 270 }
        },
        answer: ans,
        solution: `전체 원의 넓이는 $${r}\\times ${r}\\times ${pi}=${totalArea}(\\text{cm}^2)$이고, $8$조각 중 $${eat * 2}$조각을 먹었으므로 남은 부분은 전체의 $\\frac{${remain * 2}}{8}$이다. 따라서 남은 부분의 넓이는 $${totalArea}\\times \\frac{${remain * 2}}{8}=${ans}(\\text{cm}^2)$이다.`
      };
    }
  });

  // 묶음 18 (문항 35, 36) - 3단계
  T.push({
    id: 'w62915',
    name: '정사각형 안의 원과 사분원의 넓이 구하여 비교하기',
    pages: [35, 36],
    level: 3,
    gen(R) {
      const r = R.int(3, 18);
      const d = r * 2;
      const pi = R.pick([3.14, 3.1, 3]);
      const area = Number((r * r * pi).toFixed(2));

      const correct = `㉠ $=$, ㉡ $${area}$, ㉢ $${area}$`;
      const wrongs = [
        `㉠ $>$, ㉡ $${area}$, ㉢ $${Number((area / 2).toFixed(2))}$`,
        `㉠ $<$, ㉡ $${Number((area / 2).toFixed(2))}$, ㉢ $${area}$`,
        `㉠ $=$, ㉡ $${Number((d * d * pi).toFixed(2))}$, ㉢ $${Number((d * d * pi).toFixed(2))}$`,
        `㉠ $>$, ㉡ $${Number((d * pi).toFixed(2))}$, ㉢ $${Number((r * pi).toFixed(2))}$`,
        `㉠ $<$, ㉡ $${area}$, ㉢ $${Number((area * 2).toFixed(2))}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `두 도형에서 색칠한 부분의 넓이 ㉡, ㉢을 각각 구하고, 두 넓이를 비교하여 ㉠ 안에 알맞은 기호($>$, $=$, $<$)를 차례로 짝 지은 것을 고르세요. (원주율: $${pi}$)`,
        figure: {
          tool: 'drawCircleShadedE226H',
          input: {
            mode: 'compareSqQuarter',
            sideLabel: `${d} cm`,
            leftBox: '㉡',
            rightBox: '㉢',
            midCircle: '㉠',
            color: R.pick(['초록', '노랑', '분홍', '파랑'])
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `왼쪽 원의 반지름은 $${d}\\div 2=${r}(\\text{cm})$이므로 넓이 ㉡은 $${r}\\times ${r}\\times ${pi}=${area}(\\text{cm}^2)$이다. 오른쪽 색칠한 부분은 반지름이 $${d}\\text{ cm}$인 원의 넓이의 $\\frac{1}{4}$이므로 넓이 ㉢은 $${d}\\times ${d}\\times ${pi}\\div 4=${area}(\\text{cm}^2)$이다. 따라서 두 넓이는 같다($=$).`
      };
    }
  });

  return {
    unit: 'w629',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return FIXQ(H.norm(t.gen(H.rng(seed))));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w629',e)}}
