// ---- w206
if(!CALLS['w206']){CALLS['w206']=1;try{
/**
 * drawBrokenRulerw206(input)
 * 시작 눈금이 0이 아닌 끊어진 자 또는 어림 눈금 자 위의 물건을 그린다.
 * input: {
 *   kind: '막대과자'|'반창고'|'사탕'|'크레파스'|'가위'|'끈',
 *   rulerStart: number, // 자의 시작 눈금 (예: 0 또는 5)
 *   rulerEnd: number,   // 자의 끝 눈금 (예: 8 또는 12)
 *   objStart: number,   // 물건의 왼쪽 끝 눈금 (소수 가능, 예: 1.1)
 *   objEnd: number,     // 물건의 오른쪽 끝 눈금 (소수 가능, 예: 5.9)
 *   cutLeft?: boolean,  // 왼쪽 물결 절단선 여부
 *   cutRight?: boolean, // 오른쪽 물결 절단선 여부
 *   talks?: [{ name: string, text: string }] // 아래쪽 어린이 말풍선 2개 (선택)
 * }
 */
function drawBrokenRulerw206(input) {
  const kind = input.kind || '막대과자';
  const rStart = input.rulerStart !== undefined ? input.rulerStart : 0;
  const rEnd = input.rulerEnd !== undefined ? input.rulerEnd : 10;
  const oStart = input.objStart !== undefined ? input.objStart : 1;
  const oEnd = input.objEnd !== undefined ? input.objEnd : 6;
  const talks = input.talks || null;

  const W = 330;
  const H = talks ? 225 : 135;
  const span = Math.max(1, rEnd - rStart);
  const padX = 28;
  const usableW = W - padX * 2;
  const step = usableW / span;
  const xOf = (v) => padX + (v - rStart) * step;

  const rulerY = 72;
  const rulerH = 38;
  const ox1 = xOf(oStart);
  const ox2 = xOf(oEnd);
  const ow = Math.max(10, ox2 - ox1);
  const oy = 24;
  const oh = 34;

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // 물건 그리기
  if (kind === '막대과자') {
    svg += `<rect x="${ox1}" y="${oy + 4}" width="${ow}" height="${oh - 8}" rx="4" fill="#F7C6D0" stroke="#176E5C" stroke-width="1.5"/>`;
    svg += `<circle cx="${ox1 + 14}" cy="${oy + oh / 2}" r="6" fill="#E2553A"/>`;
    svg += `<circle cx="${ox2 - 14}" cy="${oy + oh / 2}" r="6" fill="#E2553A"/>`;
    svg += `<text x="${(ox1 + ox2) / 2}" y="${oy + oh / 2 + 5}" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B" text-anchor="middle">풍선껌</text>`;
  } else if (kind === '반창고') {
    svg += `<rect x="${ox1}" y="${oy + 4}" width="${ow}" height="${oh - 8}" rx="12" fill="#F3C89B" stroke="#176E5C" stroke-width="1.5"/>`;
    svg += `<rect x="${ox1 + ow * 0.35}" y="${oy + 7}" width="${ow * 0.3}" height="${oh - 14}" rx="3" fill="#FBE6CE" stroke="#176E5C" stroke-width="1"/>`;
  } else if (kind === '사탕') {
    const bodyX = ox1 + ow * 0.18;
    const bodyW = ow * 0.64;
    svg += `<polygon points="${ox1},${oy + 4} ${bodyX},${oy + oh / 2} ${ox1},${oy + oh - 4}" fill="#ED764B" stroke="#176E5C" stroke-width="1.5"/>`;
    svg += `<polygon points="${ox2},${oy + 4} ${ bodyX + bodyW},${oy + oh / 2} ${ox2},${oy + oh - 4}" fill="#ED764B" stroke="#176E5C" stroke-width="1.5"/>`;
    svg += `<ellipse cx="${(ox1 + ox2) / 2}" cy="${oy + oh / 2}" rx="${bodyW / 2}" ry="${oh / 2 - 2}" fill="#E2553A" stroke="#176E5C" stroke-width="1.5"/>`;
  } else if (kind === '크레파스') {
    const tip = Math.min(18, ow * 0.2);
    svg += `<rect x="${ox1}" y="${oy + 7}" width="${ow - tip}" height="${oh - 14}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>`;
    svg += `<polygon points="${ox2 - tip},${oy + 7} ${ox2},${oy + oh / 2} ${ox2 - tip},${oy + oh - 7}" fill="#176E5C" stroke="#176E5C" stroke-width="1.5"/>`;
    svg += `<rect x="${ox1 + 10}" y="${oy + 7}" width="${Math.max(10, ow - tip - 20)}" height="${oh - 14}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1"/>`;
  } else if (kind === '가위') {
    const midX = ox1 + ow * 0.38;
    svg += `<circle cx="${ox1 + 12}" cy="${oy + 10}" r="8" fill="none" stroke="#E2553A" stroke-width="4"/>`;
    svg += `<circle cx="${ox1 + 12}" cy="${oy + oh - 8}" r="8" fill="none" stroke="#E2553A" stroke-width="4"/>`;
    svg += `<polygon points="${midX},${oy + 12} ${ox2},${oy + oh / 2 - 2} ${midX},${oy + oh / 2 + 2}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
    svg += `<polygon points="${midX},${oy + oh - 10} ${ox2},${oy + oh / 2 + 2} ${midX},${oy + oh / 2 - 2}" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>`;
    svg += `<circle cx="${midX + 4}" cy="${oy + oh / 2}" r="2.5" fill="#1B3A5B"/>`;
  } else {
    svg += `<rect x="${ox1}" y="${oy + 11}" width="${ow}" height="12" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>`;
  }

  // 점선 보조선
  svg += `<line x1="${ox1}" y1="${oy + 2}" x2="${ox1}" y2="${rulerY}" stroke="#E2553A" stroke-width="1.5" stroke-dasharray="3,3"/>`;
  svg += `<line x1="${ox2}" y1="${oy + 2}" x2="${ox2}" y2="${rulerY}" stroke="#E2553A" stroke-width="1.5" stroke-dasharray="3,3"/>`;

  // 자 몸체
  svg += `<rect x="${padX - 14}" y="${rulerY}" width="${usableW + 28}" height="${rulerH}" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;

  // 눈금과 숫자
  for (let v = rStart; v <= rEnd; v++) {
    const tx = xOf(v);
    svg += `<line x1="${tx}" y1="${rulerY}" x2="${tx}" y2="${rulerY + 11}" stroke="#1B3A5B" stroke-width="1.8"/>`;
    svg += `<text x="${tx}" y="${rulerY + 29}" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">${v}</text>`;
  }

  // 말풍선 (묶음 19용)
  if (talks && talks.length === 2) {
    for (let i = 0; i < 2; i++) {
      const bx = i === 0 ? 18 : 174;
      const by = 124;
      const bw = 138;
      const bh = 46;
      svg += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="8" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
      svg += `<text x="${bx + bw / 2}" y="${by + 29}" font-size="16" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">${talks[i].text}</text>`;
      svg += `<circle cx="${bx + bw / 2}" cy="${by + bh + 18}" r="11" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>`;
      svg += `<text x="${bx + bw / 2}" y="${by + bh + 46}" font-size="15" font-family="sans-serif" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${talks[i].name}</text>`;
    }
  }

  svg += `</svg>`;
  return svg;
}

/**
 * drawTapeRulerComparew206(input)
 * 세 어린이가 자른 종이띠를 자 위에 나란히 놓은 그림을 그린다.
 * input: {
 *   maxCm: number,
 *   targetCm: number,
 *   items: [{ name: string, len: number, color: string }]
 * }
 */
function drawTapeRulerComparew206(input) {
  const maxCm = input.maxCm || 10;
  const items = input.items || [];
  const W = 330;
  const H = 175;
  const padL = 56;
  const padR = 20;
  const usableW = W - padL - padR;
  const step = usableW / maxCm;
  const xOf = (v) => padL + v * step;

  const rulerY = 122;
  const rulerH = 36;

  const COLOR_MAP = {
    '빨강': '#E2553A',
    '노랑': '#F4C542',
    '초록': '#2E9E6F',
    '파랑': '#3B82F6',
    '주황': '#ED764B',
    '보라': '#9B6DD7'
  };

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // 시작 기준선
  svg += `<line x1="${xOf(0)}" y1="14" x2="${xOf(0)}" y2="${rulerY}" stroke="#1B3A5B" stroke-width="1.2" stroke-dasharray="3,3"/>`;

  // 각 어린이의 종이띠
  items.forEach((it, idx) => {
    const ty = 16 + idx * 32;
    const th = 20;
    const tw = it.len * step;
    const fill = COLOR_MAP[it.color] || '#AEDDCF';
    svg += `<text x="${padL - 8}" y="${ty + 15}" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="end">${it.name}</text>`;
    svg += `<rect x="${xOf(0)}" y="${ty}" width="${tw}" height="${th}" fill="${fill}" stroke="#176E5C" stroke-width="1.5"/>`;
    svg += `<line x1="${xOf(it.len)}" y1="${ty + th}" x2="${xOf(it.len)}" y2="${rulerY}" stroke="#1B3A5B" stroke-width="1.2" stroke-dasharray="3,3"/>`;
  });

  // 자
  svg += `<rect x="${padL - 10}" y="${rulerY}" width="${usableW + 20}" height="${rulerH}" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
  for (let v = 0; v <= maxCm; v++) {
    const tx = xOf(v);
    svg += `<line x1="${tx}" y1="${rulerY}" x2="${tx}" y2="${rulerY + 10}" stroke="#1B3A5B" stroke-width="1.6"/>`;
    svg += `<text x="${tx}" y="${rulerY + 27}" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">${v}</text>`;
  }

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawBrokenRulerw206,
  drawTapeRulerComparew206
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (문항 1, 2) - 2단계
  T.push({
    id: 'w20601',
    name: '가로와 세로 길이 비교하는 방법 고르기',
    pages: [1, 2],
    level: 2,
    gen(R) {
      const kinds = ['액자', '텔레비전', '창문', '칠판', '거울'];
      const kind = R.pick(kinds);
      const medium = R.pick(['종이띠', '털실', '끈', '색 테이프', '막대']);
      const rightText = `${medium}${H.josa(medium, '을를')} 이용하여 비교하기`;
      const wrongs = [
        '한눈에 보고 어림하여 비교하기',
        '무게를 재어 비교하기',
        '색깔을 비교하기',
        '물건을 흔들어 비교하기',
        '두 물건의 넓이를 비교하기'
      ];
      const ch = H.choices(R, rightText, wrongs);
      return {
        question: `그림에서 ㉠과 ㉡의 길이를 비교하는 방법으로 가장 알맞은 것을 고르세요.`,
        figure: {
          tool: 'drawObjectCompareE38H',
          input: {
            mode: 'dimCompare',
            kind,
            topLabel: '㉠',
            rightLabel: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `움직이거나 구부릴 수 없는 물건의 가로와 세로는 ${medium}${H.josa(medium, '을를')} 이용하여 길이를 비교할 수 있다.`
      };
    }
  });

  // 묶음 2 (문항 3, 4) - 2단계
  T.push({
    id: 'w20602',
    name: '종이띠로 가로와 세로 길이 비교하기',
    pages: [3, 4],
    level: 2,
    gen(R) {
      const kinds = ['텔레비전', '창문', '액자', '칠판', '거울'];
      const kind = R.pick(kinds);
      const lenPairs = [
        [180, 110],
        [170, 120],
        [190, 115],
        [165, 105],
        [175, 130]
      ];
      const [longLen, shortLen] = R.pick(lenPairs);
      // 거울 그림은 세로로 긴 모양이라 ㉡(세로)이 더 길다. 그림과 막대 길이가 어긋나지 않게 한다.
      const topIsLong = kind !== '거울';
      const lenA = topIsLong ? longLen : shortLen;
      const lenB = topIsLong ? shortLen : longLen;
      const askTarget = R.pick(['㉠', '㉡']);
      const askLonger = (askTarget === '㉠' && lenA > lenB) || (askTarget === '㉡' && lenB > lenA);
      const color = R.pick(['분홍', '파랑', '초록', '노랑', '주황']);

      const correct = `${askTarget}의 길이가 더 ${askLonger ? '깁니다' : '짧습니다'}.`;
      const otherTarget = askTarget === '㉠' ? '㉡' : '㉠';
      const wrongs = [
        `${askTarget}의 길이가 더 ${askLonger ? '짧습니다' : '깁니다'}.`,
        `㉠과 ㉡의 길이가 같습니다.`,
        `${otherTarget}의 길이가 더 ${askLonger ? '깁니다' : '짧습니다'}.`,
        `두 종이띠의 길이는 비교할 수 없습니다.`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `종이띠로 ㉠과 ㉡의 길이를 비교했습니다. 바르게 말한 것을 고르세요.`,
        figure: {
          tool: 'drawObjectCompareE38H',
          input: {
            mode: 'dimCompare',
            kind,
            topLabel: '㉠',
            rightLabel: '㉡',
            bars: [
              { label: '㉠', len: lenA, color },
              { label: '㉡', len: lenB, color }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `한쪽 끝을 맞추어 비교했을 때 ${lenA > lenB ? '㉠' : '㉡'} 종이띠가 더 길므로 ${correct}`
      };
    }
  });

  // 묶음 3 (문항 5, 6) - 3단계
  T.push({
    id: 'w20603',
    name: '세 물건의 길이를 비교하여 차례로 나타내기',
    pages: [5, 6],
    level: 3,
    gen(R) {
      const kinds = ['연필', '크레파스', '막대', '빨대', '붓'];
      const kind = R.pick(kinds);
      const lenSets = [
        [170, 135, 100],
        [180, 140, 105],
        [165, 130, 95],
        [175, 145, 110]
      ];
      const lens = R.shuffle(R.pick(lenSets));
      const colors = R.sample(['빨강', '노랑', '초록', '파랑', '주황'], 3);
      const labels = ['가', '나', '다'];
      const items = labels.map((lb, i) => ({
        label: lb,
        len: lens[i],
        color: colors[i]
      }));

      const askLongFirst = R.int(0, 1) === 1;
      const sorted = items.slice().sort((a, b) => (askLongFirst ? b.len - a.len : a.len - b.len));
      const correct = sorted.map((x) => x.label).join(', ');
      const allPerms = [
        '가, 나, 다',
        '가, 다, 나',
        '나, 가, 다',
        '나, 다, 가',
        '다, 가, 나',
        '다, 나, 가'
      ].filter((p) => p !== correct);
      const ch = H.choices(R, correct, allPerms);

      return {
        question: `길이가 ${askLongFirst ? '긴' : '짧은'} 것부터 차례로 바르게 나열한 것을 고르세요.`,
        figure: {
          tool: 'drawObjectCompareE38H',
          input: {
            mode: 'tiltedItems',
            kind,
            items
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `세 물건의 길이를 비교하여 ${askLongFirst ? '긴' : '짧은'} 것부터 차례로 쓰면 ${correct}이다.`
      };
    }
  });

  // 묶음 4, 5 (문항 7, 8) - 2단계(7), 3단계(8) 분리
  T.push({
    id: 'w20604',
    name: '받침대 위의 두 건물 높이 비교하기',
    pages: [7],
    level: 2,
    gen(R) {
      const leftH = R.pick([90, 95, 100, 105, 110, 115]);
      const tallerIsGa = R.int(0, 1) === 1;
      const hGa = tallerIsGa ? leftH + 22 : leftH - 22;
      const hNa = tallerIsGa ? leftH - 20 : leftH + 20;
      const stepGa = tallerIsGa ? 16 : 32;
      const stepNa = tallerIsGa ? 32 : 16;
      const askTaller = R.int(0, 1) === 1;

      const items = [
        { label: '가', h: hGa, stepH: stepGa, color: '파랑' },
        { label: '나', h: hNa, stepH: stepNa, color: '주황' }
      ];
      const thirdTaller = R.int(0, 1) === 1;
      const correctLabel = askTaller ? (tallerIsGa ? '가' : '나') : (tallerIsGa ? '나' : '가');
      const correct = `${correctLabel} 건물`;
      const wrongs = [
        `${correctLabel === '가' ? '나' : '가'} 건물`,
        '두 건물의 높이가 같습니다.',
        '왼쪽 건물과 높이가 모두 같습니다.',
        '받침대가 높은 건물이 항상 더 높습니다.'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `왼쪽 건물보다 더 ${askTaller ? '높은' : '낮은'} 건물을 고르세요.`,
        figure: {
          tool: 'drawObjectCompareE38H',
          input: {
            mode: 'stepHeight',
            kind: '건물',
            leftH,
            items
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `받침대의 높이를 빼고 건물만의 높이를 비교하면 왼쪽 건물보다 더 ${askTaller ? '높은' : '낮은'} 건물은 ${correctLabel} 건물이다.`
      };
    }
  });

  T.push({
    id: 'w20605',
    name: '받침대 위의 두 책상 높이 비교하기',
    pages: [8],
    level: 3,
    gen(R) {
      const kind = R.pick(['책상', '의자']);
      const leftH = R.pick([75, 85, 95]);
      const tallerIsGa = R.int(0, 1) === 1;
      const hGa = tallerIsGa ? leftH + 18 : leftH - 18;
      const hNa = tallerIsGa ? leftH - 18 : leftH + 18;
      const stepGa = tallerIsGa ? 14 : 30;
      const stepNa = tallerIsGa ? 30 : 14;
      const askTaller = R.int(0, 1) === 1;

      const items = [
        { label: '가', h: hGa, stepH: stepGa },
        { label: '나', h: hNa, stepH: stepNa }
      ];
      const correctLabel = askTaller ? (tallerIsGa ? '가' : '나') : (tallerIsGa ? '나' : '가');
      const correct = `${correctLabel} ${kind}`;
      const wrongs = [
        `${correctLabel === '가' ? '나' : '가'} ${kind}`,
        `두 ${kind}의 높이가 같습니다.`,
        `왼쪽 ${kind}과 높이가 모두 같습니다.`,
        `받침대가 높은 ${kind}이 항상 더 높습니다.`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `왼쪽 ${kind}보다 더 ${askTaller ? '높은' : '낮은'} ${kind}${H.josa(kind, '을를')} 고르세요.`,
        figure: {
          tool: 'drawObjectCompareE38H',
          input: {
            mode: 'stepHeight',
            kind,
            leftH,
            items
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `받침대의 높이를 제외하고 비교하면 왼쪽 ${kind}보다 더 ${askTaller ? '높은' : '낮은'} ${kind}${H.josa(kind, '은는')} ${correctLabel} ${kind}이다.`
      };
    }
  });

  // 묶음 6 (문항 9, 10) - 2단계
  T.push({
    id: 'w20606',
    name: '몸의 일부나 물건을 단위로 하여 길이 재기 (눈금 표시)',
    pages: [9, 10],
    level: 2,
    gen(R) {
      const pairs = [
        { kind: '크레파스', unit: '엄지', unitName: '엄지손톱' },
        { kind: '연필', unit: '엄지', unitName: '엄지손톱' },
        { kind: '오이', unit: '엄지', unitName: '엄지손톱' },
        { kind: '빗자루', unit: '뼘', unitName: '뼘' },
        { kind: '책꽂이', unit: '뼘', unitName: '뼘' },
        { kind: '지팡이', unit: '손바닥', unitName: '손바닥' }
      ];
      const p = R.pick(pairs);
      const count = R.int(5, 9);
      return {
        question: `${p.kind}의 길이는 ${p.unitName}${H.josa(p.unitName, '으로')} 재면 몇 번인지 수를 쓰세요.`,
        figure: {
          tool: 'drawUnitMeasureE38H',
          input: {
            mode: 'measureTicks',
            kind: p.kind,
            unit: p.unit,
            count,
            showAll: false
          }
        },
        answer: count,
        solution: `눈금이 ${H.m(count)}칸이므로 ${p.kind}의 길이는 ${p.unitName}${H.josa(p.unitName, '으로')} ${H.m(count)}번이다.`
      };
    }
  });

  // 묶음 7 (문항 11, 12) - 4단계
  T.push({
    id: 'w20607',
    name: '가로와 세로를 임의 단위로 재어 차 구하기',
    pages: [11, 12],
    level: 4,
    gen(R) {
      const scenes = [
        { obj: '돗자리', unit: '발걸음', unitWord: '번', callUnit: '발' },
        { obj: '텔레비전', unit: '뼘', unitWord: '뼘', callUnit: '뼘' },
        { obj: '창문', unit: '뼘', unitWord: '뼘', callUnit: '뼘' },
        { obj: '액자', unit: '클립', unitWord: '번', callUnit: '클립' }
      ];
      const sc = R.pick(scenes);
      const shortCnt = R.int(3, 5);
      const diff = R.int(2, 4);
      const longCnt = shortCnt + diff;

      return {
        question: `${sc.callUnit}${H.josa(sc.callUnit, '으로')} ${sc.obj}의 길이를 재었을 때, 긴 쪽의 길이는 짧은 쪽의 길이보다 몇 ${sc.unitWord} 더 긴지 수를 쓰세요.`,
        figure: {
          tool: 'drawObjectCompareE38H',
          input: {
            mode: 'dimCompare',
            kind: sc.obj,
            topLabel: `${longCnt}${sc.unitWord}`,
            rightLabel: `${shortCnt}${sc.unitWord}`
          }
        },
        answer: diff,
        solution: `긴 쪽은 ${H.m(longCnt)}${sc.unitWord}이고 짧은 쪽은 ${H.m(shortCnt)}${sc.unitWord}이므로 $${longCnt}-${shortCnt}=${diff}$(${sc.unitWord}) 더 길다.`
      };
    }
  });

  // 묶음 8 (문항 13, 14) - 3단계
  T.push({
    id: 'w20608',
    name: '단위 길이에 따른 잰 횟수 비교하기',
    pages: [13, 14],
    level: 3,
    gen(R) {
      const name = R.pick(['지훈', '유진', '민준', '서연', '하은']);
      const target = R.pick(['현관문의 높이', '책상의 길이', '칠판의 가로 길이', '창문의 높이']);
      const pool = [
        { kind: '지우개', len: 42 },
        { kind: '클립', len: 36 },
        { kind: '풀', len: 62 },
        { kind: '크레파스', len: 78 },
        { kind: '연필', len: 105 },
        { kind: '빨대', len: 135 }
      ];
      const picked = R.sample(pool, 3);
      const labels = ['가', '나', '다'];
      const items = picked.map((it, i) => ({
        label: labels[i],
        kind: it.kind,
        len: it.len
      }));

      const askFewFirst = R.int(0, 1) === 1;
      // 잰 횟수가 적다 = 단위 길이가 길다
      const sorted = items.slice().sort((a, b) => (askFewFirst ? b.len - a.len : a.len - b.len));
      const correct = sorted.map((x) => x.label).join(', ');
      const allPerms = [
        '가, 나, 다',
        '가, 다, 나',
        '나, 가, 다',
        '나, 다, 가',
        '다, 가, 나',
        '다, 나, 가'
      ].filter((p) => p !== correct);
      const ch = H.choices(R, correct, allPerms);

      return {
        question: `${name}이는 다음 물건의 길이를 단위로 하여 ${target}를 재어 보았습니다. 잰 횟수가 ${askFewFirst ? '적은' : '많은'} 것부터 차례로 나열한 것을 고르세요.`,
        figure: {
          tool: 'drawUnitMeasureE38H',
          input: {
            mode: 'unitGallery',
            layout: 'vert',
            items
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `단위가 되는 물건의 길이가 ${askFewFirst ? '길수록' : '짧을수록'} 잰 횟수가 ${askFewFirst ? '적으므로' : '많으므로'} 차례로 나열하면 ${correct}이다.`
      };
    }
  });

  // 묶음 9 (문항 15, 16, 17) - 2단계
  T.push({
    id: 'w20609',
    name: '물건을 나란히 놓아 길이 재기',
    pages: [15, 16, 17],
    level: 2,
    gen(R) {
      const pairs = [
        { kind: '색테이프', kindName: '색 테이프', unit: '클립', unitName: '클립' },
        { kind: '리본', kindName: '리본', unit: '클립', unitName: '클립' },
        { kind: '연필', kindName: '연필', unit: '지우개', unitName: '지우개' },
        { kind: '크레파스', kindName: '크레파스', unit: '클립', unitName: '클립' },
        { kind: '빨대', kindName: '빨대', unit: '지우개', unitName: '지우개' },
        { kind: '허리띠', kindName: '허리띠', unit: '풀', unitName: '풀' }
      ];
      const p = R.pick(pairs);
      const count = R.int(4, 8);
      return {
        question: `${p.kindName}의 길이는 ${p.unitName}${H.josa(p.unitName, '으로')} 몇 번인지 수를 쓰세요.`,
        figure: {
          tool: 'drawUnitMeasureE38H',
          input: {
            mode: 'measureTicks',
            kind: p.kind,
            unit: p.unit,
            count,
            showAll: true
          }
        },
        answer: count,
        solution: `${p.kindName}의 길이만큼 ${p.unitName}${H.josa(p.unitName, '이가')} ${H.m(count)}개 놓여 있으므로 ${H.m(count)}번이다.`
      };
    }
  });

  // 묶음 10 (문항 18) - 3단계
  T.push({
    id: 'w20610',
    name: '한 물건의 길이를 두 가지 단위로 각각 재기',
    pages: [18],
    level: 3,
    gen(R) {
      const mainItems = [
        { kind: '빨대', name: '빨대' },
        { kind: '우산', name: '우산' },
        { kind: '빗자루', name: '빗자루' },
        { kind: '책꽂이', name: '책꽂이' }
      ];
      const unitPairs = [
        { top: '클립', bot: '지우개' },
        { top: '지우개', bot: '풀' },
        { top: '클립', bot: '크레파스' },
        { top: '옷핀', bot: '크레파스' }
      ];
      const m = R.pick(mainItems);
      const u = R.pick(unitPairs);
      const topCount = R.int(4, 7);
      let botCount = R.int(2, 5);
      if (botCount === topCount) botCount = topCount - 1;

      const correct = `${u.top} ${topCount}번, ${u.bot} ${botCount}번`;
      const wrongs = [
        `${u.top} ${botCount}번, ${u.bot} ${topCount}번`,
        `${u.top} ${topCount + 1}번, ${u.bot} ${botCount}번`,
        `${u.top} ${topCount}번, ${u.bot} ${botCount + 1}번`,
        `${u.top} ${topCount - 1}번, ${u.bot} ${botCount + 1}번`,
        `${u.top} ${topCount + 1}번, ${u.bot} ${botCount + 1}번`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${m.name}의 길이는 ${u.top}${H.josa(u.top, '과와')} ${u.bot}${H.josa(u.bot, '으로')} 각각 몇 번인지 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawUnitMeasureE38H',
          input: {
            mode: 'twoUnitsScene',
            kind: m.kind,
            topUnit: u.top,
            topCount,
            botUnit: u.bot,
            botCount
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `그림에서 ${m.name}의 길이는 ${u.top}${H.josa(u.top, '으로')} ${H.m(topCount)}번, ${u.bot}${H.josa(u.bot, '으로')} ${H.m(botCount)}번이다.`
      };
    }
  });

  // 묶음 11 (문항 19, 20) - 3단계
  T.push({
    id: 'w20611',
    name: '1 cm를 바르게 쓴 것 찾기',
    pages: [19, 20],
    level: 3,
    gen(R) {
      const kinds = ['개미', '클립'];
      const kind = R.pick(kinds);
      const labels = ['가', '나', '다', '라', '마'];
      const wrongTypes = R.shuffle(['tallM', 'short1', 'tallC', 'tallM']);
      const rightIdx = R.int(0, 4);
      const samples = [];
      let wPtr = 0;
      for (let i = 0; i < 5; i++) {
        if (i === rightIdx) {
          samples.push({ label: labels[i], type: 'same' });
        } else {
          samples.push({ label: labels[i], type: wrongTypes[wPtr++] });
        }
      }
      const correct = labels[rightIdx];
      const wrongs = labels.filter((l) => l !== correct);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${kind}의 길이를 바르게 쓴 것을 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawRulerMeasureE39H',
          input: {
            mode: 'writeCheck',
            kind,
            samples
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$1\\text{ cm}$를 쓸 때에는 숫자와 단위의 높이를 맞추어 바르게 쓴 ${correct}가 알맞다.`
      };
    }
  });

  // 묶음 12 (문항 21, 22) - 3단계
  T.push({
    id: 'w20612',
    name: '1 cm가 몇 번이면 몇 cm인지 알기',
    pages: [21, 22],
    level: 3,
    gen(R) {
      const a = R.int(2, 9);
      let b = R.int(2, 9);
      while (b === a) b = R.int(2, 9);
      const color = R.pick(['분홍', '파랑', '초록', '노랑', '주황']);

      const correct = `㉠ ${a}, ㉡ ${b}`;
      const wrongs = [
        `㉠ ${b}, ㉡ ${a}`,
        `㉠ ${a + 1}, ㉡ ${b}`,
        `㉠ ${a}, ㉡ ${b + 1}`,
        `㉠ ${Math.max(1, a - 1)}, ㉡ ${b + 1}`,
        `㉠ ${a + 1}, ㉡ ${Math.max(1, b - 1)}`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) $${a}\\text{ cm}$는 $1\\text{ cm}$가 ㉠번입니다.\n(2) $1\\text{ cm}$로 ㉡번이면 $${b}\\text{ cm}$입니다.`,
        figure: {
          tool: 'drawLengthCompareE39H',
          input: {
            mode: 'unitStrips',
            count: a,
            color
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a}\\text{ cm}$는 $1\\text{ cm}$가 ${H.m(a)}번이고, $1\\text{ cm}$로 ${H.m(b)}번이면 $${b}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 13 (문항 23, 24) - 3단계
  T.push({
    id: 'w20613',
    name: '자의 눈금과 막대의 길이 알아보기',
    pages: [23, 24],
    level: 3,
    gen(R) {
      const len = R.int(1, 7);
      const maxCm = R.pick([8, 10]);
      const color = R.pick(['분홍', '파랑', '초록', '노랑', '주황']);
      return {
        question: `그림에서 막대의 길이는 몇 $\\text{cm}$인지 수를 쓰세요.`,
        figure: {
          tool: 'drawRulerMeasureE39H',
          input: {
            mode: 'object',
            kind: '막대',
            start: 0,
            len,
            maxCm,
            color,
            dashed: true
          }
        },
        answer: len,
        solution: `막대의 한쪽 끝이 자의 눈금 $0$에 맞춰져 있고 다른 쪽 끝이 눈금 ${H.m(len)}에 있으므로 막대의 길이는 $${len}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 14 (문항 25, 26) - 4단계
  T.push({
    id: 'w20614',
    name: '모눈종이 위에서 지나간 길의 길이 구하기',
    pages: [25, 26],
    level: 4,
    gen(R) {
      const names = ['민우', '호진', '지호', '하준', '수아'];
      const name = R.pick(names);
      const goal = R.pick(['귤', '집']);
      const goalText = goal === '귤' ? '귤을 먹으러' : '집으로';

      const r1 = R.int(1, 3);
      const c1 = R.int(1, 3);
      const r2 = R.int(r1 + 1, 5);
      const c2 = R.int(c1 + 1, 5);
      const path = [
        [0, 0],
        [0, c1],
        [r1, c1],
        [r1, c2],
        [r2, c2]
      ];
      const totalLen = r2 + c2;

      return {
        question: `${name}이가 ${goalText} 가려고 합니다. 선을 따라갈 때 ${name}이가 지나간 길은 몇 $\\text{cm}$인지 수를 쓰세요. (단, 작은 사각형의 한 변의 길이는 $1\\text{ cm}$로 모두 같습니다.)`,
        figure: {
          tool: 'drawGridPathE39H',
          input: {
            cols: 6,
            rows: 5,
            start: [0, 0],
            end: [r2, c2],
            path,
            who: 'kid',
            name,
            goal
          }
        },
        answer: totalLen,
        solution: `작은 사각형 한 변의 길이가 $1\\text{ cm}$이고 지나간 길은 모두 ${H.m(totalLen)}칸이므로 $${totalLen}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 15 (문항 27, 28) - 2단계
  T.push({
    id: 'w20615',
    name: '눈금 0에 맞춘 물건의 길이 재기',
    pages: [27, 28],
    level: 2,
    gen(R) {
      const kinds = ['물감', '반창고', '크레파스', '초콜릿', '막대과자', '색연필', '붓'];
      const kind = R.pick(kinds);
      const len = R.int(3, 9);
      const maxCm = Math.max(len + 1, 10);

      return {
        question: `${kind}의 길이는 몇 $\\text{cm}$인지 수를 쓰세요.`,
        figure: {
          tool: 'drawRulerMeasureE39H',
          input: {
            mode: 'object',
            kind,
            start: 0,
            len,
            maxCm,
            dashed: true
          }
        },
        answer: len,
        solution: `${kind}의 한쪽 끝이 눈금 $0$에 있고 다른 쪽 끝이 눈금 ${H.m(len)}에 있으므로 길이는 $${len}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 16 (문항 29) - 3단계
  T.push({
    id: 'w20616',
    name: '눈금 0이 아닌 곳에서 시작한 물건의 길이 재기',
    pages: [29],
    level: 3,
    gen(R) {
      const kinds = ['개미', '클립', '옷핀', '머리핀', '나사못', '자석', '못'];
      const kind = R.pick(kinds);
      const start = R.int(1, 5);
      const len = R.int(2, 5);
      const end = start + len;

      return {
        question: `${kind}의 길이는 몇 $\\text{cm}$인지 수를 쓰세요.`,
        figure: {
          tool: 'drawRulerMeasureE39H',
          input: {
            mode: 'object',
            kind,
            start,
            len,
            maxCm: 10,
            dashed: true
          }
        },
        answer: len,
        solution: `자의 눈금 ${H.m(start)}부터 눈금 ${H.m(end)}까지의 길이이므로 $${end}-${start}=${len}\\text{ (cm)}$이다.`
      };
    }
  });

  // 묶음 17 (문항 30) - 4단계
  T.push({
    id: 'w20617',
    name: '끊어진 자로 물건의 길이 재기',
    pages: [30],
    level: 4,
    gen(R) {
      const items = [
        { kind: '막대과자', name: '막대과자' },
        { kind: '반창고', name: '반창고' },
        { kind: '크레파스', name: '크레파스' },
        { kind: '사탕', name: '사탕' }
      ];
      const it = R.pick(items);
      const rulerStart = R.int(3, 6);
      const objStart = rulerStart + 1;
      const len = R.int(4, 7);
      const objEnd = objStart + len;
      const rulerEnd = objEnd + 1;

      return {
        question: `${it.name}의 길이는 몇 $\\text{cm}$인지 수를 쓰세요.`,
        figure: {
          tool: 'drawBrokenRulerw206',
          input: {
            kind: it.kind,
            rulerStart,
            rulerEnd,
            objStart,
            objEnd
          }
        },
        answer: len,
        solution: `자의 눈금 ${H.m(objStart)}부터 눈금 ${H.m(objEnd)}까지이므로 ${it.name}의 길이는 $${objEnd}-${objStart}=${len}\\text{ (cm)}$이다.`
      };
    }
  });

  // 묶음 18 (문항 31, 32) - 4단계
  T.push({
    id: 'w20618',
    name: '자의 눈금 사이에 놓인 물건의 길이 어림하기',
    pages: [31, 32],
    level: 4,
    gen(R) {
      const items = [
        { kind: '끈', name: '끈' },
        { kind: '크레파스', name: '크레파스' },
        { kind: '반창고', name: '반창고' },
        { kind: '막대과자', name: '풍선껌' }
      ];
      const it = R.pick(items);
      const start = R.int(1, 3);
      const len = R.int(4, 7);
      const delta = R.pick([-0.15, 0.15]);
      const objEnd = start + len + delta;

      return {
        question: `${it.name}의 길이는 약 몇 $\\text{cm}$인지 □ 안에 알맞은 수를 쓰세요.\n약 □ $\\text{cm}$`,
        figure: {
          tool: 'drawBrokenRulerw206',
          input: {
            kind: it.kind,
            rulerStart: 0,
            rulerEnd: 11,
            objStart: start,
            objEnd
          }
        },
        answer: len,
        solution: `${it.name}의 왼쪽 끝이 눈금 ${H.m(start)}에 있고 오른쪽 끝이 눈금 ${H.m(start + len)}에 가까우므로 길이는 약 $${start + len}-${start}=${len}\\text{ (cm)}$이다.`
      };
    }
  });

  // 묶음 19 (문항 33, 34) - 4단계
  T.push({
    id: 'w20619',
    name: '물건의 길이를 잘못 말한 사람 찾기',
    pages: [33, 34],
    level: 4,
    gen(R) {
      const items = [
        { kind: '사탕', name: '사탕' },
        { kind: '크레파스', name: '크레파스' },
        { kind: '반창고', name: '반창고' }
      ];
      const it = R.pick(items);
      const namePool = R.sample(['인석', '연아', '준혁', '서우', '민재', '하린'], 2);
      const start = 1;
      const len = R.int(3, 6);
      const end = start + len;
      const objEnd = end + R.pick([-0.12, 0.12]);
      const rulerEnd = end + 2;

      const leftIsWrong = R.int(0, 1) === 1;
      const talks = [
        { name: namePool[0], text: `약 ${leftIsWrong ? end : len} cm야.` },
        { name: namePool[1], text: `약 ${leftIsWrong ? len : end} cm야.` }
      ];
      const wrongPerson = leftIsWrong ? namePool[0] : namePool[1];
      const rightPerson = leftIsWrong ? namePool[1] : namePool[0];

      const correct = wrongPerson;
      const wrongs = [
        rightPerson,
        '두 사람 모두 바르게 말했습니다.',
        '두 사람 모두 잘못 말했습니다.',
        '눈금의 처음부터 놓지 않아 알 수 없습니다.'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${it.name}의 길이를 잘못 말한 사람은 누구인지 고르세요.`,
        figure: {
          tool: 'drawBrokenRulerw206',
          input: {
            kind: it.kind,
            rulerStart: 0,
            rulerEnd,
            objStart: start,
            objEnd,
            talks
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${it.name}${H.josa(it.name, '은는')} 눈금 $1$부터 눈금 ${H.m(end)} 가까이까지 놓여 있으므로 길이는 약 $${end}-1=${len}\\text{ (cm)}$이다. 따라서 잘못 말한 사람은 ${wrongPerson}이다.`
      };
    }
  });

  // 묶음 20 (문항 35, 36) - 4단계
  T.push({
    id: 'w20620',
    name: '자의 눈금을 보고 길이를 잘 어림한 사람 찾기',
    pages: [35, 36],
    level: 4,
    gen(R) {
      const items = [
        { kind: '버스', name: '장난감 버스' },
        { kind: '초콜릿', name: '초콜릿' },
        { kind: '크레파스', name: '크레파스' },
        { kind: '반창고', name: '반창고' },
        { kind: '물감', name: '물감' }
      ];
      const it = R.pick(items);
      const names = R.sample(['혜나', '찬우', '예서', '준서', '다은', '시우'], 2);
      const baseLen = R.int(3, 7);
      const closerToNext = R.int(0, 1) === 1;
      const actualLen = closerToNext ? baseLen + 0.85 : baseLen + 0.15;
      const rightVal = closerToNext ? baseLen + 1 : baseLen;
      const wrongVal = closerToNext ? baseLen : baseLen + 1;

      const firstIsRight = R.int(0, 1) === 1;
      const val0 = firstIsRight ? rightVal : wrongVal;
      const val1 = firstIsRight ? wrongVal : rightVal;
      const rightPerson = firstIsRight ? names[0] : names[1];
      const wrongPerson = firstIsRight ? names[1] : names[0];

      const correct = rightPerson;
      const wrongs = [
        wrongPerson,
        '두 사람 모두 잘 어림했습니다.',
        '두 사람 모두 잘못 어림했습니다.',
        '자의 눈금으로 어림할 수 없습니다.'
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${it.name}의 길이를 재어 보고 ${names[0]}${H.josa(names[0], '은는')} 약 $${val0}\\text{ cm}$, ${names[1]}${H.josa(names[1], '은는')} 약 $${val1}\\text{ cm}$라고 하였습니다. ${it.name}의 길이를 잘 어림한 사람은 누구인지 고르세요.`,
        figure: {
          tool: 'drawRulerMeasureE39H',
          input: {
            mode: 'object',
            kind: it.kind,
            start: 0,
            len: actualLen,
            maxCm: Math.max(8, baseLen + 3),
            dashed: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${it.name}의 끝이 눈금 ${H.m(baseLen)}${H.josa(baseLen, '과와')} ${H.m(baseLen + 1)} 중에서 눈금 ${H.m(rightVal)}에 더 가까우므로 약 $${rightVal}\\text{ cm}$라고 한 ${rightPerson}${H.josa(rightPerson, '이가')} 잘 어림하였다.`
      };
    }
  });

  // 묶음 21 (문항 37, 38, 39, 40) - 2단계
  T.push({
    id: 'w20621',
    name: '기준 끈의 길이를 보고 다른 끈의 길이 어림하기',
    pages: [37, 38, 39, 40],
    level: 2,
    gen(R) {
      const cases = [
        { greenCm: 3, yellowRatio: 1.33, ans: 4, w: [2, 8, 10, 15] },
        { greenCm: 4, yellowRatio: 1.75, ans: 7, w: [3, 4, 12, 16] },
        { greenCm: 6, yellowRatio: 0.83, ans: 5, w: [2, 6, 9, 12] },
        { greenCm: 5, yellowRatio: 1.4, ans: 7, w: [3, 5, 11, 15] },
        { greenCm: 4, yellowRatio: 0.75, ans: 3, w: [1, 5, 8, 12] },
        { greenCm: 8, yellowRatio: 0.75, ans: 6, w: [2, 9, 12, 16] }
      ];
      const c = R.pick(cases);
      const correct = `약 $${c.ans}\\text{ cm}$`;
      const wrongs = R.shuffle([...c.w, c.ans + 11, c.ans + 17]).map((v) => `약 $${v}\\text{ cm}$`);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `초록색 끈의 길이가 $${c.greenCm}\\text{ cm}$일 때 노란색 끈의 길이를 가장 알맞게 어림한 것을 고르세요.`,
        figure: {
          tool: 'drawLengthCompareE39H',
          input: {
            mode: 'estimateStrings',
            greenCm: c.greenCm,
            yellowRatio: c.yellowRatio
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `초록색 끈($${c.greenCm}\\text{ cm}$)의 길이와 비교하면 노란색 끈의 길이는 약 $${c.ans}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 22, 23 (문항 41, 42는 2단계, 문항 43, 44는 3단계)
  T.push({
    id: 'w20622',
    name: '여러 가지 물건의 실제 길이 어림하기 (1)',
    pages: [41, 42],
    level: 2,
    gen(R) {
      const pool = [
        { kind: '운동화', name: '운동화', ans: 20, w: [1, 2, 4, 90] },
        { kind: '색연필', name: '색연필', ans: 13, w: [1, 2, 60, 130] },
        { kind: '우산', name: '우산', ans: 70, w: [2, 7, 15, 200] },
        { kind: '붓', name: '붓', ans: 18, w: [1, 3, 75, 180] },
        { kind: '시계', name: '손목시계', ans: 22, w: [1, 3, 85, 220] },
        { kind: '반창고', name: '반창고', ans: 7, w: [1, 35, 70, 120] }
      ];
      const it = R.pick(pool);
      const correct = `$${it.ans}\\text{ cm}$`;
      const wrongs = R.shuffle([...it.w, it.ans * 6, it.ans * 8]).map((v) => `$${v}\\text{ cm}$`);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${it.name}의 실제 길이에 가장 가까운 것을 고르세요.`,
        figure: {
          tool: 'drawLengthCompareE39H',
          input: {
            mode: 'realObjects',
            kind: it.kind,
            match: false
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${it.name}의 실제 길이는 약 $${it.ans}\\text{ cm}$이다.`
      };
    }
  });

  T.push({
    id: 'w20623',
    name: '여러 가지 물건의 실제 길이 어림하기 (2)',
    pages: [43, 44],
    level: 3,
    gen(R) {
      const pool = [
        { kind: '스마트폰', name: '스마트폰', ans: 15, w: [2, 4, 45, 95] },
        { kind: '발걸음', name: '어린이의 한 걸음', ans: 40, w: [2, 5, 12, 150] },
        { kind: '물감', name: '물감', ans: 16, w: [1, 3, 60, 160] },
        { kind: '클립', name: '클립', ans: 3, w: [15, 30, 60, 100] },
        { kind: '개미', name: '개미', ans: 1, w: [10, 20, 45, 90] },
        { kind: '머리핀', name: '머리핀', ans: 5, w: [1, 25, 50, 90] }
      ];
      const it = R.pick(pool);
      const correct = `$${it.ans}\\text{ cm}$`;
      const wrongs = R.shuffle([...it.w, it.ans * 6, it.ans * 8]).map((v) => `$${v}\\text{ cm}$`);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${it.name}의 실제 길이에 가장 가까운 것을 고르세요.`,
        figure: {
          tool: 'drawLengthCompareE39H',
          input: {
            mode: 'realObjects',
            kind: it.kind,
            match: false
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${it.name}의 실제 길이는 약 $${it.ans}\\text{ cm}$에 가장 가깝다.`
      };
    }
  });

  // 묶음 24 (문항 45, 46) - 4단계
  T.push({
    id: 'w20624',
    name: '정한 길이에 가깝게 어림한 사람부터 차례로 찾기',
    pages: [45, 46],
    level: 4,
    gen(R) {
      const namePool = ['가인', '은성', '교진', '성윤', '하진', '찬영', '지후', '서아'];
      const names = R.sample(namePool, 3);
      const targetCm = R.int(5, 7);
      const maxCm = targetCm + 3;

      // 차이를 서로 다르게: 0 cm, 1 cm, 2 cm
      const diffs = [
        { len: targetCm, diff: 0 },
        { len: targetCm - 1, diff: 1 },
        { len: targetCm + 2, diff: 2 }
      ];
      const shuffledDiffs = R.shuffle(diffs);
      const colors = R.sample(['빨강', '노랑', '초록', '파랑', '주황', '보라'], 3);

      const items = names.map((nm, idx) => ({
        name: nm,
        len: shuffledDiffs[idx].len,
        diff: shuffledDiffs[idx].diff,
        color: colors[idx]
      }));

      const sorted = items.slice().sort((a, b) => a.diff - b.diff);
      const correct = sorted.map((x) => x.name).join(', ');
      const [n0, n1, n2] = names;
      const allPerms = [
        `${n0}, ${n1}, ${n2}`,
        `${n0}, ${n2}, ${n1}`,
        `${n1}, ${n0}, ${n2}`,
        `${n1}, ${n2}, ${n0}`,
        `${n2}, ${n0}, ${n1}`,
        `${n2}, ${n1}, ${n0}`
      ].filter((p) => p !== correct);
      const ch = H.choices(R, correct, allPerms);

      return {
        question: `${names[0]}, ${names[1]}, ${names[2]}이는 약 $${targetCm}\\text{ cm}$를 어림하여 다음과 같이 종이를 잘랐습니다. $${targetCm}\\text{ cm}$에 가깝게 어림한 사람부터 차례로 이름을 쓴 것을 고르세요.`,
        figure: {
          tool: 'drawTapeRulerComparew206',
          input: {
            maxCm,
            targetCm,
            items
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `자른 종이의 길이는 ${items.map((x) => `${x.name} $${x.len}\\text{ cm}$`).join(', ')}이므로 $${targetCm}\\text{ cm}$에 가까운 사람부터 차례로 쓰면 ${correct}이다.`
      };
    }
  });

  return {
    unit: 'w206',
    types: T,
    make(typeId, seed) {
      const t = T.find((x) => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w206',e)}}
