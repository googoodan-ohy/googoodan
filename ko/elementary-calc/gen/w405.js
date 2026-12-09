// ---- w405
if(!CALLS['w405']){CALLS['w405']=1;try{
/**
 * drawUnitAngleW405(input) : <보기>의 단위 각이 가, 나에 각각 몇 번 들어가는지 비교하는 그림을 그린다.
 * 필드: unitDeg(단위 각도), gaCount(가 칸 수), naCount(나 칸 수), showUnit(단위각 보기 표시 여부, 기본 true)
 * 예시: { unitDeg: 20, gaCount: 3, naCount: 4, showUnit: true }
 */
function drawUnitAngleW405(input) {
  const unitDeg = input.unitDeg || 20;
  const gaCount = input.gaCount || 3;
  const naCount = input.naCount || 4;
  const showUnit = input.showUnit !== false;
  const W = 340, H = 135;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  function drawFan(ox, oy, r, count, deg, showBase) {
    let g = '';
    const rad0 = 0;
    const totalDeg = count * deg;
    const radMax = (totalDeg * Math.PI) / 180;
    const x1 = ox + r * Math.cos(rad0);
    const y1 = oy - r * Math.sin(rad0);
    const x2 = ox + r * Math.cos(radMax);
    const y2 = oy - r * Math.sin(radMax);

    for (let i = 1; i < count; i++) {
      const rMid = (i * deg * Math.PI) / 180;
      const xm = ox + r * Math.cos(rMid);
      const ym = oy - r * Math.sin(rMid);
      g += `<line x1="${ox}" y1="${oy}" x2="${xm.toFixed(1)}" y2="${ym.toFixed(1)}" stroke="#E2553A" stroke-width="1.5" stroke-dasharray="3,2"/>`;
    }
    if (showBase && count > 1) {
      const maxC = Math.max(count, 5);
      for (let i = 1; i <= maxC; i++) {
        const rMid = (i * deg * Math.PI) / 180;
        const xm = ox + r * Math.cos(rMid);
        const ym = oy - r * Math.sin(rMid);
        g += `<line x1="${ox}" y1="${oy}" x2="${xm.toFixed(1)}" y2="${ym.toFixed(1)}" stroke="#1B3A5B" stroke-width="1.2"/>`;
      }
      const rx2 = ox + r * Math.cos((maxC * deg * Math.PI) / 180);
      const ry2 = oy - r * Math.sin((maxC * deg * Math.PI) / 180);
      g += `<line x1="${ox}" y1="${oy}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#1B3A5B" stroke-width="1.5"/>`;
      g += `<line x1="${ox}" y1="${oy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#E2553A" stroke-width="2.5"/>`;
      g += `<line x1="${ox}" y1="${oy}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#E2553A" stroke-width="2.5"/>`;
    } else {
      g += `<line x1="${ox}" y1="${oy}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#1B3A5B" stroke-width="2"/>`;
      g += `<line x1="${ox}" y1="${oy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#1B3A5B" stroke-width="2"/>`;
    }
    const ar = 16;
    const ax1 = ox + ar;
    const ay1 = oy;
    const ax2 = ox + ar * Math.cos(radMax);
    const ay2 = oy - ar * Math.sin(radMax);
    g += `<path d="M ${ax1} ${ay1} A ${ar} ${ar} 0 0 0 ${ax2.toFixed(1)} ${ay2.toFixed(1)}" fill="none" stroke="#ED764B" stroke-width="1.5"/>`;
    return g;
  }

  if (showUnit) {
    s += `<rect x="10" y="25" width="90" height="85" rx="6" fill="none" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<rect x="18" y="15" width="44" height="20" rx="4" fill="#176E5C"/>`;
    s += `<text x="40" y="30" font-size="13" fill="#FFFFFF" text-anchor="middle" font-family="sans-serif">보기</text>`;
    s += drawFan(25, 90, 55, 1, unitDeg, false);

    s += `<text x="120" y="25" font-size="16" fill="#1B3A5B" font-weight="bold" font-family="sans-serif">가</text>`;
    s += drawFan(130, 105, 70, gaCount, unitDeg, false);

    s += `<text x="235" y="25" font-size="16" fill="#1B3A5B" font-weight="bold" font-family="sans-serif">나</text>`;
    s += drawFan(245, 105, 70, naCount, unitDeg, false);
  } else {
    s += `<text x="95" y="128" font-size="16" fill="#1B3A5B" font-weight="bold" text-anchor="middle" font-family="sans-serif">가</text>`;
    s += drawFan(55, 100, 75, gaCount, unitDeg, true);

    s += `<text x="245" y="128" font-size="16" fill="#1B3A5B" font-weight="bold" text-anchor="middle" font-family="sans-serif">나</text>`;
    s += drawFan(205, 100, 75, naCount, unitDeg, true);
  }

  s += `</svg>`;
  return s;
}

/**
 * drawProtractorRaysW405(input) : 각도기 위에 중심이 ㅇ이고 밑변이 ㅂ-ㅇ-ㄷ인 반직선들을 그린다.
 * 필드: rays ([{deg: 각도(오른쪽 0도 기준), label: 점이름}]), showArc(호 표시할 두 점 [점1, 점2])
 * 예시: { rays: [{deg: 50, label: 'ㄹ'}, {deg: 145, label: 'ㅁ'}], baseLabels: ['ㅂ','ㅇ','ㄷ'] }
 */
function drawProtractorRaysW405(input) {
  const W = 340, H = 190;
  const cx = 170, cy = 155, R = 125;
  const baseLabels = input.baseLabels || ['ㅂ', 'ㅇ', 'ㄷ'];
  const rays = input.rays || [];
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // 반원 각도기 배경
  s += `<path d="M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy} Z" fill="#D9F0E9" fill-opacity="0.45" stroke="#176E5C" stroke-width="1.5"/>`;
  const rInner = 40;
  s += `<path d="M ${cx - rInner} ${cy} A ${rInner} ${rInner} 0 0 1 ${cx + rInner} ${cy} Z" fill="#FFFFFF" stroke="#176E5C" stroke-width="1"/>`;

  // 눈금
  for (let d = 0; d <= 180; d += 1) {
    const rad = (d * Math.PI) / 180;
    const is10 = d % 10 === 0;
    const is5 = d % 5 === 0;
    const len = is10 ? 12 : is5 ? 8 : 4;
    const x1 = cx + R * Math.cos(rad);
    const y1 = cy - R * Math.sin(rad);
    const x2 = cx + (R - len) * Math.cos(rad);
    const y2 = cy - (R - len) * Math.sin(rad);
    s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#176E5C" stroke-width="${is10 ? 1.2 : 0.6}"/>`;

    if (is10) {
      const xm = cx + rInner * Math.cos(rad);
      const ym = cy - rInner * Math.sin(rad);
      s += `<line x1="${xm.toFixed(1)}" y1="${ym.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#176E5C" stroke-width="0.4" stroke-opacity="0.5"/>`;

      // 바깥 눈금 숫자 (왼쪽 0 -> 오른쪽 180)
      const outVal = 180 - d;
      const rOutTxt = R - 20;
      const tx1 = cx + rOutTxt * Math.cos(rad);
      const ty1 = cy - rOutTxt * Math.sin(rad);
      s += `<text x="${tx1.toFixed(1)}" y="${(ty1 + 3).toFixed(1)}" font-size="8.5" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${outVal}</text>`;

      // 안쪽 눈금 숫자 (오른쪽 0 -> 왼쪽 180)
      const inVal = d;
      const rInTxt = R - 32;
      const tx2 = cx + rInTxt * Math.cos(rad);
      const ty2 = cy - rInTxt * Math.sin(rad);
      s += `<text x="${tx2.toFixed(1)}" y="${(ty2 + 3).toFixed(1)}" font-size="8.5" fill="#176E5C" text-anchor="middle" font-family="sans-serif">${inVal}</text>`;
    }
  }

  // 밑변 반직선
  s += `<line x1="${cx - R - 18}" y1="${cy}" x2="${cx + R + 18}" y2="${cy}" stroke="#1B3A5B" stroke-width="2"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="2.5" fill="#1B3A5B"/>`;
  s += `<text x="${cx - R - 26}" y="${cy + 5}" font-size="15" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${baseLabels[0]}</text>`;
  s += `<text x="${cx}" y="${cy + 18}" font-size="15" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${baseLabels[1]}</text>`;
  s += `<text x="${cx + R + 26}" y="${cy + 5}" font-size="15" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${baseLabels[2]}</text>`;

  // 추가 반직선
  for (const r of rays) {
    const rad = (r.deg * Math.PI) / 180;
    const xEnd = cx + (R + 12) * Math.cos(rad);
    const yEnd = cy - (R + 12) * Math.sin(rad);
    const xLbl = cx + (R + 24) * Math.cos(rad);
    const yLbl = cy - (R + 24) * Math.sin(rad);
    s += `<line x1="${cx}" y1="${cy}" x2="${xEnd.toFixed(1)}" y2="${yEnd.toFixed(1)}" stroke="#E2553A" stroke-width="2"/>`;
    s += `<text x="${xLbl.toFixed(1)}" y="${(yLbl + 5).toFixed(1)}" font-size="15" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${r.label}</text>`;
  }

  s += `</svg>`;
  return s;
}

/**
 * drawEstimateAngleW405(input) : 각도 어림하기 그림 (양쪽 기준각 비교, 삼각자 비교, 어림 방법 설명 비교)을 그린다.
 * 필드: mode ('between' | 'setSquare' | 'wrongMethod')
 * 예시: { mode: 'between', leftDeg: 70, midDeg: 80, rightDeg: 90, showMidLabel: false }
 */
function drawEstimateAngleW405(input) {
  const mode = input.mode || 'between';
  const W = 340, H = mode === 'wrongMethod' ? 175 : 130;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  function drawSimpleAngle(ox, oy, len, deg, label, showRight) {
    let g = '';
    const rad = (deg * Math.PI) / 180;
    const x1 = ox + len;
    const y1 = oy;
    const x2 = ox + len * Math.cos(rad);
    const y2 = oy - len * Math.sin(rad);
    g += `<line x1="${ox}" y1="${oy}" x2="${x1}" y2="${y1}" stroke="#1B3A5B" stroke-width="2"/>`;
    g += `<line x1="${ox}" y1="${oy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#1B3A5B" stroke-width="2"/>`;
    if (showRight && deg === 90) {
      g += `<polyline points="${ox + 12},${oy} ${ox + 12},${oy - 12} ${ox},${oy - 12}" fill="none" stroke="#ED764B" stroke-width="1.5"/>`;
    } else if (label !== null) {
      const ar = 16;
      const ax1 = ox + ar;
      const ay1 = oy;
      const ax2 = ox + ar * Math.cos(rad);
      const ay2 = oy - ar * Math.sin(rad);
      g += `<path d="M ${ax1} ${ay1} A ${ar} ${ar} 0 0 0 ${ax2.toFixed(1)} ${ay2.toFixed(1)}" fill="none" stroke="#ED764B" stroke-width="1.5"/>`;
      if (label) {
        const midRad = rad / 2;
        const tx = ox + (ar + 16) * Math.cos(midRad);
        const ty = oy - (ar + 16) * Math.sin(midRad);
        g += `<text x="${tx.toFixed(1)}" y="${(ty + 5).toFixed(1)}" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${label}</text>`;
      }
    }
    return g;
  }

  if (mode === 'between') {
    const d1 = input.leftDeg || 70;
    const d2 = input.midDeg || 80;
    const d3 = input.rightDeg || 90;
    const midLabel = input.midLabel || '';
    s += drawSimpleAngle(20, 105, 72, d1, d1 === 90 ? '' : `${d1}°`, d1 === 90);
    s += drawSimpleAngle(135, 105, 72, d2, midLabel ? midLabel : null, false);
    s += drawSimpleAngle(245, 105, 72, d3, d3 === 90 ? '' : `${d3}°`, d3 === 90);
  } else if (mode === 'setSquare') {
    const sqType = input.sqType || '30-60'; // '30-60' or '45-45'
    const targetDeg = input.targetDeg || 40;
    // 왼쪽에 직각삼각자 그리기
    const ox = 45, oy = 110;
    if (sqType === '30-60') {
      const h = 85;
      const w = h * Math.tan((30 * Math.PI) / 180);
      s += `<polygon points="${ox},${oy} ${ox},${oy - h} ${(ox + w).toFixed(1)},${oy - h}" fill="#AEDDCF" fill-opacity="0.7" stroke="#176E5C" stroke-width="2"/>`;
      s += `<polyline points="${ox},${oy - h + 10} ${ox + 10},${oy - h + 10} ${ox + 10},${oy - h}" fill="none" stroke="#176E5C" stroke-width="1.2"/>`;
      s += `<circle cx="${ox + 16}" cy="${oy - h + 28}" r="7" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.2"/>`;
      s += `<text x="${ox + 11}" y="${oy - 22}" font-size="13" fill="#1B3A5B" font-family="sans-serif">30°</text>`;
      s += `<text x="${(ox + w - 26).toFixed(1)}" y="${oy - h + 18}" font-size="13" fill="#1B3A5B" font-family="sans-serif">60°</text>`;
    } else {
      const h = 75;
      s += `<polygon points="${ox},${oy} ${ox},${oy - h} ${ox + h},${oy - h}" fill="#AEDDCF" fill-opacity="0.7" stroke="#176E5C" stroke-width="2"/>`;
      s += `<polyline points="${ox},${oy - h + 10} ${ox + 10},${oy - h + 10} ${ox + 10},${oy - h}" fill="none" stroke="#176E5C" stroke-width="1.2"/>`;
      s += `<circle cx="${ox + 22}" cy="${oy - h + 24}" r="7" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.2"/>`;
      s += `<text x="${ox + 8}" y="${oy - 16}" font-size="13" fill="#1B3A5B" font-family="sans-serif">45°</text>`;
      s += `<text x="${ox + h - 32}" y="${oy - h + 18}" font-size="13" fill="#1B3A5B" font-family="sans-serif">45°</text>`;
    }
    // 오른쪽에 어림할 각 그리기 (살짝 회전된 V자 형태)
    const vx = 215, vy = 110, len = 80;
    const rot = 65;
    const r1 = (rot * Math.PI) / 180;
    const r2 = ((rot + targetDeg) * Math.PI) / 180;
    const x1 = vx + len * Math.cos(r1);
    const y1 = vy - len * Math.sin(r1);
    const x2 = vx + len * Math.cos(r2);
    const y2 = vy - len * Math.sin(r2);
    s += `<line x1="${vx}" y1="${vy}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#1B3A5B" stroke-width="2"/>`;
    s += `<line x1="${vx}" y1="${vy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#1B3A5B" stroke-width="2"/>`;
    const ar = 18;
    const ax1 = vx + ar * Math.cos(r1);
    const ay1 = vy - ar * Math.sin(r1);
    const ax2 = vx + ar * Math.cos(r2);
    const ay2 = vy - ar * Math.sin(r2);
    s += `<path d="M ${ax1.toFixed(1)} ${ay1.toFixed(1)} A ${ar} ${ar} 0 0 0 ${ax2.toFixed(1)} ${ay2.toFixed(1)}" fill="none" stroke="#ED764B" stroke-width="1.8"/>`;
  } else if (mode === 'wrongMethod') {
    const items = input.items || [];
    s += `<rect x="6" y="6" width="160" height="162" fill="none" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<rect x="174" y="6" width="160" height="162" fill="none" stroke="#176E5C" stroke-width="1.5"/>`;
    items.forEach((it, idx) => {
      const bx = idx === 0 ? 6 : 174;
      s += `<text x="${bx + 14}" y="28" font-size="16" fill="#1B3A5B" font-weight="bold" font-family="sans-serif">${it.label}</text>`;
      const ox = bx + (it.fromRight ? 130 : 35);
      const oy = 96;
      const len = 68;
      if (!it.fromRight) {
        // 왼쪽 꼭짓점 기준 (예: 90도 기준선 점선 + 실제 각 실선)
        s += `<line x1="${ox}" y1="${oy}" x2="${ox + len}" y2="${oy}" stroke="#1B3A5B" stroke-width="2"/>`;
        const bRad = (it.baseDeg * Math.PI) / 180;
        const bx2 = ox + len * Math.cos(bRad);
        const by2 = oy - len * Math.sin(bRad);
        s += `<line x1="${ox}" y1="${oy}" x2="${bx2.toFixed(1)}" y2="${by2.toFixed(1)}" stroke="#176E5C" stroke-width="1.5" stroke-dasharray="3,3"/>`;
        if (it.baseDeg === 90) {
          s += `<polyline points="${ox + 10},${oy} ${ox + 10},${oy - 10} ${ox},${oy - 10}" fill="none" stroke="#ED764B" stroke-width="1.2"/>`;
        }
        const aRad = (it.actualDeg * Math.PI) / 180;
        const ax2 = ox + len * Math.cos(aRad);
        const ay2 = oy - len * Math.sin(aRad);
        s += `<line x1="${ox}" y1="${oy}" x2="${ax2.toFixed(1)}" y2="${ay2.toFixed(1)}" stroke="#1B3A5B" stroke-width="2"/>`;
      } else {
        // 오른쪽 꼭짓점 기준 (왼쪽으로 벌어진 각)
        s += `<line x1="${ox}" y1="${oy}" x2="${ox - len}" y2="${oy}" stroke="#1B3A5B" stroke-width="2"/>`;
        const bRad = ((180 - it.baseDeg) * Math.PI) / 180;
        const bx2 = ox + len * Math.cos(bRad);
        const by2 = oy - len * Math.sin(bRad);
        s += `<line x1="${ox}" y1="${oy}" x2="${bx2.toFixed(1)}" y2="${by2.toFixed(1)}" stroke="#176E5C" stroke-width="1.5" stroke-dasharray="3,3"/>`;
        const ar = 18;
        const arcX = ox + ar * Math.cos(bRad);
        const arcY = oy - ar * Math.sin(bRad);
        s += `<path d="M ${ox - ar} ${oy} A ${ar} ${ar} 0 0 1 ${arcX.toFixed(1)} ${arcY.toFixed(1)}" fill="none" stroke="#ED764B" stroke-width="1.2"/>`;
        s += `<text x="${ox - 34}" y="${oy - 4}" font-size="13" fill="#1B3A5B" font-family="sans-serif">${it.baseDeg}°</text>`;

        const aRad = ((180 - it.actualDeg) * Math.PI) / 180;
        const ax2 = ox + len * Math.cos(aRad);
        const ay2 = oy - len * Math.sin(aRad);
        s += `<line x1="${ox}" y1="${oy}" x2="${ax2.toFixed(1)}" y2="${ay2.toFixed(1)}" stroke="#1B3A5B" stroke-width="2"/>`;
      }
      s += `<text x="${bx + 14}" y="122" font-size="13.5" fill="#1B3A5B" font-family="sans-serif">${it.line1}</text>`;
      s += `<text x="${bx + 14}" y="141" font-size="13.5" fill="#1B3A5B" font-family="sans-serif">${it.line2}</text>`;
      s += `<text x="${bx + 14}" y="160" font-size="13.5" fill="#1B3A5B" font-family="sans-serif">${it.line3}</text>`;
    });
  }

  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawUnitAngleW405: function (input) { return drawUnitAngleW405(input); },
  drawProtractorRaysW405: function (input) { return drawProtractorRaysW405(input); },
  drawEstimateAngleW405: function (input) { return drawEstimateAngleW405(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (문항 1~8, 2단계): 두 각의 크기 비교
  T.push({
    id: 'w40501',
    name: '두 각의 크기 비교하기',
    pages: [1, 2, 3, 4, 5, 6, 7, 8],
    level: 2,
    gen(R) {
      const useNames = R.int(0, 1) === 1;
      const namePool = ['진우', '영미', '민수', '수진', '서연', '지호', '하은', '도윤'];
      const labels = useNames ? R.sample(namePool, 5) : ['가', '나', '다', '라', '마'];
      const askBig = R.int(0, 1) === 1;
      const degs = R.sample([30, 50, 70, 90, 110, 130, 150], 5);
      const best = askBig ? Math.max(...degs) : Math.min(...degs);
      const ansLabel = labels[degs.indexOf(best)];
      const figure = {
        tool: 'drawAngleProtractorE113H',
        input: {
          mode: 'compare',
          cols: 3,
          items: labels.map((x, k) => ({ label: x, deg: degs[k], rot: R.pick([0, 10, 20]) }))
        }
      };
      const word = askBig ? '가장 큰 각' : '가장 작은 각';
      const question = useNames
        ? `다섯 사람이 그린 각 중에서 ${word}을 그린 사람은 누구인지 고르세요.`
        : `다음 각 중에서 ${word}은 어느 것인지 고르세요.`;
      const { choices, answer } = H.choices(R, ansLabel, labels.filter(x => x !== ansLabel));
      const solution = `각의 변이 벌어진 정도를 비교하면 ${word}은 ${ansLabel}의 각이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 2 (문항 9~10, 2단계): 피자/와플 조각 각의 크기 비교
  T.push({
    id: 'w40502',
    name: '조각 수로 각의 크기 비교하기',
    pages: [9, 10],
    level: 2,
    gen(R) {
      const food = R.pick(['피자', '케이크']);
      const baseDeg = R.pick([30, 36, 40, 45]);
      const c1 = R.int(1, 5);
      let c2 = R.int(1, 5);
      while (c1 === c2) c2 = R.int(1, 5);
      const askBig = R.int(0, 1) === 1;
      const word = askBig ? '더 큰 각' : '더 작은 각';
      const ansLabel = askBig ? (c1 > c2 ? '가' : '나') : (c1 < c2 ? '가' : '나');

      const figure = {
        tool: 'drawAngleE102H',
        input: {
          mode: 'pizzaAngles',
          sliceDeg: 28,
          gaSlices: c1,
          naSlices: c2
        }
      };

      const diff = Math.abs(c1 - c2);
      const question = `${food} 한 조각의 각의 크기가 일정합니다. 더 ${askBig ? '큰' : '작은'} 각의 기호와 두 각의 크기 차이를 바르게 짝 지은 것을 고르세요.`;
      const other = ansLabel === '가' ? '나' : '가';
      const wrongs = [`${other}, ${diff}조각`, `${ansLabel}, ${diff + 1}조각`, `${other}, ${diff + 1}조각`, `${ansLabel}, ${diff + 2}조각`, `${other}, ${diff + 2}조각`];
      const { choices, answer } = H.choices(R, `${ansLabel}, ${diff}조각`, wrongs);
      const solution = `${food} 조각은 가가 $${c1}$조각, 나가 $${c2}$조각이므로 ${word}은 ${ansLabel}이고 차이는 $${diff}$조각이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 3, 12 (문항 11~16, 38, 3단계): 세 각의 크기 비교하기
  T.push({
    id: 'w40503',
    name: '세 각의 크기 비교하기',
    pages: [11, 12, 13, 14, 15, 16, 38],
    level: 3,
    gen(R) {
      const pool = [25, 35, 50, 65, 80, 90, 110, 130, 145];
      const picked = R.sample(pool, 3);
      const labels = ['가', '나', '다'];
      const items = [0, 1, 2].map(i => ({
        label: labels[i],
        kind: 'rays',
        base: 'open',
        start: R.pick([0, 10, 20]),
        angles: [{ v: picked[i], show: '' }]
      }));

      const figure = {
        tool: 'drawAngleExact',
        input: {
          kind: 'group',
          cols: 3,
          items
        }
      };

      const qType = R.pick(['orderBig', 'orderSmall', 'pickSmall', 'pickBig']);
      const sortedBig = [0, 1, 2].slice().sort((a, b) => picked[b] - picked[a]).map(i => labels[i]);
      const sortedSmall = sortedBig.slice().reverse();

      if (qType === 'orderBig' || qType === 'orderSmall') {
        const isBig = qType === 'orderBig';
        const correct = (isBig ? sortedBig : sortedSmall).join(', ');
        const perms = [
          '가, 나, 다', '가, 다, 나', '나, 가, 다',
          '나, 다, 가', '다, 가, 나', '다, 나, 가'
        ].filter(x => x !== correct);
        const question = `각의 크기가 ${isBig ? '큰' : '작은'} 것부터 차례로 바르게 나열한 것을 고르세요.`;
        const { choices, answer } = H.choices(R, correct, perms);
        const solution = `벌어진 정도를 비교하면 각의 크기가 ${isBig ? '큰' : '작은'} 순서는 ${correct}이다.`;
        return { question, figure, choices, answer, solution };
      } else {
        const isBig = qType === 'pickBig';
        const correct = isBig ? sortedBig[0] : sortedSmall[0];
        const question = `다섯 각 중에서 크기가 가장 ${isBig ? '큰' : '작은'} 각을 찾아 기호를 고르세요.`;
        const five = ['가', '나', '다', '라', '마'];
        const ds = R.sample(pool, 5);
        const best = isBig ? Math.max(...ds) : Math.min(...ds);
        const ans5 = five[ds.indexOf(best)];
        figure.input.items = five.map((x, k) => ({ label: x, kind: 'rays', base: 'open', start: R.pick([0, 10, 20]), angles: [{ v: ds[k], show: '' }] }));
        const { choices, answer } = H.choices(R, ans5, five.filter(x => x !== ans5));
        const solution = `다섯 각 중 변이 가장 ${isBig ? '많이' : '적게'} 벌어진 각은 ${ans5}이다.`;
        return { question, figure, choices, answer, solution };
      }
    }
  });

  // 묶음 4 (문항 17~18, 4단계): 세 사람이 그린 각의 크기 비교 대화
  T.push({
    id: 'w40504',
    name: '각의 크기를 바르게 비교한 사람 찾기',
    pages: [17, 18],
    level: 4,
    gen(R) {
      const nameSets = [
        ['명수', '선미', '재호'],
        ['진주', '영호', '민수'],
        ['지훈', '서연', '하준'],
        ['수아', '도윤', '예은']
      ];
      const names = R.pick(nameSets);
      const degPool = [35, 55, 75, 95, 115];
      const degs = R.sample(degPool, 3);
      const maxIdx = degs.indexOf(Math.max(...degs));
      const minIdx = degs.indexOf(Math.min(...degs));
      const midIdx = [0, 1, 2].find(i => i !== maxIdx && i !== minIdx);

      const correctSpeakerIdx = R.int(0, 2);
      const correctName = names[correctSpeakerIdx];

      const speeches = [0, 1, 2].map(i => {
        if (i === correctSpeakerIdx) {
          return R.int(0, 1) === 0
            ? `${names[maxIdx]}${H.josa(names[maxIdx], '이가')} 그린 각의 크기가 가장 커요.`
            : `${names[minIdx]}${H.josa(names[minIdx], '이가')} 그린 각의 크기가 가장 작아요.`;
        } else if (i === (correctSpeakerIdx + 1) % 3) {
          return `${names[midIdx]}${H.josa(names[midIdx], '이가')} 그린 각의 크기가 가장 커요.`;
        } else {
          return `${names[0]}${H.josa(names[0], '과와')} ${names[1]}${H.josa(names[1], '이가')} 그린 각의 크기는 같아요.`;
        }
      });

      const lines = [], arcs = [], marks = [];
      [0, 1, 2].forEach(i => {
        const rad = (degs[i] * Math.PI) / 180, ox = 45 + i * 120, oy = 85, len = 52;
        const p1 = [ox + len, oy], p2 = [+(ox + len * Math.cos(rad)).toFixed(1), +(oy - len * Math.sin(rad)).toFixed(1)];
        lines.push({ a: [ox, oy], b: p1 }, { a: [ox, oy], b: p2 });
        arcs.push({ v: [ox, oy], p1, p2, r: 14, label: '' });
        marks.push({ x: ox + 10, y: 110, text: names[i] });
      });
      const figure = {
        tool: 'drawTriTextBoxE122H',
        input: {
          mode: 'geoAndBox',
          geo: { w: 360, h: 128, lines, arcs, labels: marks },
          lines: [0, 1, 2].map(i => `${names[i]}: ${speeches[i]}`)
        }
      };

      const question = `${names[0]}, ${names[1]}, ${names[2]}${H.josa(names[2], '이가')} 각각 각을 그렸습니다. 각의 크기를 바르게 비교한 사람은 누구인지 고르세요.`;
      const { choices, answer } = H.choices(R, correctName, [...names.filter(n => n !== correctName), '세 사람 모두', '아무도 없음']);
      const solution = `그린 각의 크기가 가장 큰 사람은 ${names[maxIdx]}이고, 가장 작은 사람은 ${names[minIdx]}이므로 바르게 말한 사람은 ${correctName}이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 5 (문항 19~22, 3단계): 각도기를 바르게 사용한 것 찾기
  T.push({
    id: 'w40505',
    name: '각도기로 각도를 바르게 잰 것 찾기',
    pages: [19, 20, 21, 22],
    level: 3,
    gen(R) {
      const deg = R.pick([40, 50, 60, 70, 80, 110, 120, 130]);
      const correctIdx = R.int(0, 3);
      const labels = ['가', '나', '다', '라'];
      const wrongTypes = R.shuffle([
        { dx: 18, dy: 0, tilt: 0 },
        { dx: -18, dy: 0, tilt: 0 },
        { dx: 0, dy: -14, tilt: 0 },
        { dx: 0, dy: 0, tilt: 15 }
      ]);

      let wPtr = 0;
      const items = [0, 1, 2, 3].map(i => {
        if (i === correctIdx) {
          return { label: labels[i], deg: Math.min(deg, 120) };
        }
        const w = wrongTypes[wPtr++];
        return { label: labels[i], deg: Math.min(deg, 120), err: w.dx ? 'center' : 'baseline' };
      });

      const figure = {
        tool: 'drawProtractorE102H',
        input: {
          mode: 'fourCheck',
          items
        }
      };

      const correctLabel = labels[correctIdx];
      const question = `다음 중 각도기를 이용하여 각도를 재는 방법이 옳은 것의 기호를 고르세요.`;
      const { choices, answer } = H.choices(R, correctLabel, ['가', '나', '다', '라', '모두 틀림'].filter(x => x !== correctLabel));
      const solution = `각도기의 중심을 각의 꼭짓점에 맞추고, 각도기의 밑금을 각의 한 변에 정확히 맞춘 것은 ${correctLabel}이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 6 (문항 23~26, 2단계): 각도기 눈금 읽기
  T.push({
    id: 'w40506',
    name: '각도기를 보고 각도 읽기',
    pages: [23, 24, 25, 26],
    level: 2,
    gen(R) {
      const deg = R.int(2, 16) * 10;
      const fromLeft = R.int(0, 1) === 1;
      const color = R.pick(['파랑', '초록', '보라', '분홍', '주황']);

      const figure = {
        tool: 'drawProtractorE102H',
        input: {
          mode: 'single',
          deg,
          fromLeft,
          color
        }
      };

      const question = `각도기를 보고 각도가 몇 도($^\\circ$)인지 수를 쓰세요.`;
      const answer = deg;
      const solution = `각의 한 변이 맞닿은 $0^\\circ$ 눈금에서부터 시작하여 다른 한 변이 가리키는 눈금을 읽으면 $${deg}^\\circ$이다.`;

      return { question, figure, answer, solution };
    }
  });

  // 묶음 10, 16, 17 (문항 33~34, 43, 44, 2~3단계 -> 문항별 단계 2단계: 33,34,44 / 3단계: 43 분리)
  T.push({
    id: 'w40507',
    name: '각도기의 눈금을 잘못 읽은 각도 바로잡기 (2단계)',
    pages: [33, 34, 44],
    level: 2,
    gen(R) {
      const deg = R.pick([30, 40, 50, 60, 70, 110, 120, 130, 140, 150]);
      const wrongDeg = 180 - deg;
      const fromLeft = R.int(0, 1) === 1;
      const name = R.pick(['민서', '경민', '태종', '은영', '지호', '수아']);

      const figure = {
        tool: 'drawProtractorE102H',
        input: {
          mode: 'kidWrong',
          deg,
          fromLeft,
          name,
          speech: `각도는 ${wrongDeg}°야.`
        }
      };

      const question = `${name}${H.josa(name, '은는')} 각도기의 눈금을 잘못 읽었습니다. 각도를 바르게 구하면 몇 도($^\\circ$)인지 수를 쓰세요.`;
      const answer = deg;
      const solution = `각의 밑변이 맞춰진 $0^\\circ$ 눈금부터 읽어야 하므로 바른 각도는 $${deg}^\\circ$이다.`;

      return { question, figure, answer, solution };
    }
  });

  // 문항 43 (3단계): 각도기 눈금을 잘못 읽은 각도 바로잡기 (3단계)
  T.push({
    id: 'w40508',
    name: '각도기의 눈금을 잘못 읽은 각도 바로잡기 (3단계)',
    pages: [43],
    level: 3,
    gen(R) {
      const deg = R.pick([35, 40, 55, 65, 70, 110, 115, 125, 140, 145]);
      const wrongDeg = 180 - deg;
      const fromLeft = R.int(0, 1) === 1;
      const name = R.pick(['민서', '현우', '서연', '도윤', '하은']);

      const figure = {
        tool: 'drawProtractorE102H',
        input: {
          mode: 'kidWrong',
          deg,
          fromLeft,
          name,
          speech: `각도는 ${wrongDeg}°야.`
        }
      };

      const question = `${name}${H.josa(name, '은는')} 각도를 잘못 읽었습니다. 각도를 바르게 읽으면 몇 도($^\\circ$)인지 수를 쓰세요.`;
      const answer = deg;
      const solution = `$0^\\circ$에서 시작하는 쪽의 눈금을 읽어야 하므로 바르게 읽은 각도는 $${deg}^\\circ$이다.`;

      return { question, figure, answer, solution };
    }
  });

  // 묶음 11 (문항 35~36, 4단계): 단위 각으로 각의 크기 비교하기
  T.push({
    id: 'w40509',
    name: '단위 각의 개수로 두 각의 크기 비교하기',
    pages: [35, 36],
    level: 4,
    gen(R) {
      const unitDeg = R.pick([15, 18, 20]);
      const gaCount = R.int(2, 6);
      let naCount = R.int(2, 6);
      while (gaCount === naCount) naCount = R.int(2, 6);

      const isSubType1 = R.int(0, 1) === 0;
      if (isSubType1) {
        const figure = {
          tool: 'drawUnitAngleW405',
          input: {
            unitDeg,
            gaCount,
            naCount,
            showUnit: true
          }
        };
        const bigger = gaCount > naCount ? '가' : '나';
        const correct = `㉠ ${naCount}, ㉡ ${bigger}`;
        const wrongs = [
          `㉠ ${naCount}, ㉡ ${bigger === '가' ? '나' : '가'}`,
          `㉠ ${gaCount}, ㉡ ${bigger}`,
          `㉠ ${gaCount}, ㉡ ${bigger === '가' ? '나' : '가'}`,
          `㉠ ${naCount + 1}, ㉡ ${bigger}`,
          `㉠ ${naCount + 1}, ㉡ ${bigger === '가' ? '나' : '가'}`
        ];
        const question = `<보기>의 각이 가에는 $${gaCount}$번, 나에는 ㉠번 들어갑니다. 가와 나 중에서 더 큰 각은 ㉡입니다. ㉠, ㉡에 알맞은 수나 기호를 차례로 짝 지은 것을 고르세요.`;
        const { choices, answer } = H.choices(R, correct, wrongs);
        const solution = `<보기>의 각이 나에는 $${naCount}$번 들어가고, 단위 각이 더 많이 들어간 ${bigger}가 더 큰 각이다.`;
        return { question, figure, choices, answer, solution };
      } else {
        const bigC = Math.max(gaCount, naCount);
        const smallC = Math.min(gaCount, naCount);
        const diff = bigC - smallC;
        const figure = {
          tool: 'drawUnitAngleW405',
          input: {
            unitDeg,
            gaCount: bigC,
            naCount: smallC,
            showUnit: false
          }
        };
        const question = `눈금이 일정한 도구에 가와 나를 겹쳐 보았습니다. 가가 나보다 눈금 □칸만큼 더 큽니다. □ 안에 알맞은 수를 쓰세요.`;
        const answer = diff;
        const solution = `가는 눈금 $${bigC}$칸이고 나는 눈금 $${smallC}$칸이므로 가는 나보다 $${bigC}-${smallC}=${diff}$(칸)만큼 더 크다.`;
        return { question, figure, answer, solution };
      }
    }
  });

  // 묶음 12 (문항 37, 3단계): 가장 많이 벌어진 가위와 가장 적게 벌어진 가위 찾기
  T.push({
    id: 'w40510',
    name: '벌어진 정도가 가장 큰 각과 가장 작은 각 찾기',
    pages: [37],
    level: 3,
    gen(R) {
      const pool = [25, 40, 55, 75, 95, 115, 135];
      const degs = R.sample(pool, 3);
      const labels = ['가', '나', '다'];
      const maxIdx = degs.indexOf(Math.max(...degs));
      const minIdx = degs.indexOf(Math.min(...degs));

      const items = [0, 1, 2].map(i => ({
        label: labels[i],
        kind: 'rays',
        base: 'open',
        start: R.pick([5, 15, 25]),
        angles: [{ v: degs[i], show: '' }]
      }));

      const figure = {
        tool: 'drawAngleExact',
        input: {
          kind: 'group',
          cols: 3,
          items
        }
      };

      const correct = `${labels[maxIdx]}, ${labels[minIdx]}`;
      const allPairs = [
        '가, 나', '가, 다', '나, 가', '나, 다', '다, 가', '다, 나'
      ].filter(x => x !== correct);

      const question = `가장 많이 벌어진 각과 가장 적게 벌어진 각의 기호를 차례로 바르게 짝 지은 것을 고르세요.`;
      const { choices, answer } = H.choices(R, correct, allPairs);
      const solution = `가장 많이 벌어진 각은 ${labels[maxIdx]}이고, 가장 적게 벌어진 각은 ${labels[minIdx]}이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 13 (문항 39~40, 3단계): 각도기 위의 여러 반직선으로 이루어진 각도 읽기
  T.push({
    id: 'w40511',
    name: '각도기에서 반직선이 이루는 각도 읽기',
    pages: [39, 40],
    level: 3,
    gen(R) {
      const isTwoRays = R.int(0, 1) === 0;
      if (isTwoRays) {
        const d1 = R.pick([30, 40, 50, 60, 70]);
        const d2 = R.pick([120, 130, 140, 145, 150]);
        const figure = {
          tool: 'drawProtractorRaysW405',
          input: {
            baseLabels: ['ㅂ', 'ㅇ', 'ㄷ'],
            rays: [
              { deg: d1, label: 'ㄹ' },
              { deg: d2, label: 'ㅁ' }
            ]
          }
        };
        const askFirst = R.int(0, 1) === 0;
        const targetName = askFirst ? '각 ㄷㅇㄹ' : '각 ㅂㅇㅁ';
        const ans = askFirst ? d1 : 180 - d2;
        const question = `그림을 보고 ${targetName}의 각도는 몇 도($^\\circ$)인지 수를 쓰세요.`;
        const solution = `${targetName}의 한 변이 가리키는 $0^\\circ$부터 다른 변이 가리키는 눈금까지 읽으면 $${ans}^\\circ$이다.`;
        return { question, figure, answer: ans, solution };
      } else {
        const deg = R.pick([50, 60, 70, 110, 120, 130, 140]);
        const askRight = R.int(0, 1) === 0;
        const figure = {
          tool: 'drawProtractorRaysW405',
          input: {
            baseLabels: ['ㄱ', 'ㅇ', 'ㄷ'],
            rays: [{ deg, label: 'ㄴ' }]
          }
        };
        const targetName = askRight ? '각 ㄴㅇㄷ' : '각 ㄱㅇㄴ';
        const ans = askRight ? deg : 180 - deg;
        const question = `그림을 보고 ${targetName}의 각도를 읽어 몇 도($^\\circ$)인지 수를 쓰세요.`;
        const solution = `${targetName}의 각도를 각도기의 눈금에서 읽으면 $${ans}^\\circ$이다.`;
        return { question, figure, answer: ans, solution };
      }
    }
  });

  // 묶음 18 (문항 45, 3단계): 부채 4개 중 둔각/예각인 것 모두 찾기
  T.push({
    id: 'w40512',
    name: '부채가 이루는 각 중에서 둔각 또는 예각 찾기',
    pages: [45],
    level: 3,
    gen(R) {
      const acutePool = [35, 45, 60, 70, 80];
      const obtusePool = [105, 115, 130, 140, 150];
      const acutes = R.sample(acutePool, 2);
      const obtuses = R.sample(obtusePool, 2);
      const indices = R.shuffle([0, 1, 2, 3]);
      const angles = [0, 0, 0, 0];
      angles[indices[0]] = acutes[0];
      angles[indices[1]] = acutes[1];
      angles[indices[2]] = obtuses[0];
      angles[indices[3]] = obtuses[1];

      const labels = ['가', '나', '다', '라'];
      const askObtuse = R.int(0, 1) === 0;
      const targetWord = askObtuse ? '둔각' : '예각';

      const ansLabels = [0, 1, 2, 3]
        .filter(i => (askObtuse ? angles[i] > 90 : angles[i] < 90))
        .map(i => labels[i]);
      const correct = ansLabels.join(', ');

      const allPairs = [
        '가, 나', '가, 다', '가, 라', '나, 다', '나, 라', '다, 라'
      ].filter(x => x !== correct);

      const figure = {
        tool: 'drawAngleSceneE113H',
        input: {
          mode: 'fans',
          angles
        }
      };

      const question = `부채 갓대가 이루는 각도가 ${targetWord}인 것을 모두 찾아 기호를 바르게 짝 지은 것을 고르세요.`;
      const { choices, answer } = H.choices(R, correct, allPairs);
      const solution = `${targetWord}은 ${askObtuse ? '직각($90^\\circ$)보다 크고 $180^\\circ$보다 작은' : '$0^\\circ$보다 크고 직각($90^\\circ$)보다 작은'} 각이므로 ${correct}이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 19 (문항 46, 2단계): 세 각 중에서 예각/직각/둔각 고르기
  T.push({
    id: 'w40513',
    name: '그림에서 예각, 직각, 둔각 찾기',
    pages: [46],
    level: 2,
    gen(R) {
      const acuteDeg = R.pick([40, 50, 60, 70]);
      const obtuseDeg = R.pick([115, 125, 135, 145]);
      const order = R.shuffle([
        { type: '예각', deg: acuteDeg },
        { type: '둔각', deg: obtuseDeg },
        { type: '직각', deg: 90 }
      ]);
      const labels = ['가', '나', '다'];
      const items = order.map((it, idx) => ({
        label: labels[idx],
        kind: 'rays',
        base: 'open',
        start: 0,
        angles: [it.deg === 90 ? 90 : { v: it.deg, show: '' }]
      }));

      const figure = {
        tool: 'drawAngleExact',
        input: {
          kind: 'group',
          cols: 3,
          items
        }
      };

      const askType = R.pick(['예각', '둔각']);
      const five = ['가', '나', '다', '라', '마'];
      const poolBy = { '예각': [30, 45, 65, 75], '직각': [90], '둔각': [105, 120, 140, 155] };
      const others = ['예각', '직각', '둔각'].filter(x => x !== askType);
      const target = { type: askType, deg: R.pick(poolBy[askType]) };
      const rest = [0, 1, 2, 3].map(k => { const ty = others[k % 2]; return { type: ty, deg: R.pick(poolBy[ty]) }; });
      const all = R.shuffle([target, ...rest]);
      figure.input.items = all.map((it, idx) => ({ label: five[idx], kind: 'rays', base: 'open', start: R.pick([0, 15]), angles: [it.deg === 90 ? 90 : { v: it.deg, show: '' }] }));
      const correct = five[all.indexOf(target)];

      const question = `다음 중 ${askType}으로 알맞은 것의 기호를 고르세요.`;
      const { choices, answer } = H.choices(R, correct, ['가', '나', '다', '라', '마'].filter(x => x !== correct));
      const solution = `직각($90^\\circ$)과 비교하면 ${askType}인 것은 ${correct}이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 20 (문항 47~48, 3단계): 둔각 또는 예각이 되도록 이을 점 고르기
  T.push({
    id: 'w40514',
    name: '조건에 맞는 각이 되도록 점 이어 그리기',
    pages: [47, 48],
    level: 3,
    gen(R) {
      const isTopSeg = R.int(0, 1) === 0;
      const askObtuse = R.int(0, 1) === 0;
      const targetWord = askObtuse ? '둔각' : '예각';

      let seg, dots, correct;
      if (isTopSeg) {
        // 선분 ㄱㄴ이 위쪽: ㄱ(70,35), ㄴ(150,35). ㄴ에서 아래 점 ㄷ을 이을 때
        // x < 150 이면 예각, x === 150 이면 직각, x > 150 이면 둔각
        seg = { a: { x: 70, y: 35, label: 'ㄱ' }, b: { x: 150, y: 35, label: 'ㄴ' } };
        dots = [
          { num: '①', x: 70, y: 110, label: 'ㄷ' },
          { num: '②', x: 150, y: 110, label: 'ㄷ' },
          { num: '③', x: 205, y: 110, label: 'ㄷ' },
          { num: '④', x: 260, y: 110, label: 'ㄷ' },
          { num: '⑤', x: 315, y: 110, label: 'ㄷ' }
        ];
        correct = askObtuse ? '③, ④, ⑤' : '①';
      } else {
        // 선분 ㄴㄷ이 아래쪽: ㄴ(65,120), ㄷ(145,120). ㄴ에서 위쪽 점 ㄱ을 이을 때
        // x > 65 이면 예각, x === 65 이면 직각, x < 65 이면 둔각
        seg = { a: { x: 145, y: 120, label: 'ㄴ' }, b: { x: 225, y: 120, label: 'ㄷ' } };
        dots = [
          { num: '①', x: 35, y: 40, label: 'ㄱ' },
          { num: '②', x: 90, y: 40, label: 'ㄱ' },
          { num: '③', x: 145, y: 40, label: 'ㄱ' },
          { num: '④', x: 215, y: 40, label: 'ㄱ' },
          { num: '⑤', x: 285, y: 40, label: 'ㄱ' }
        ];
        correct = askObtuse ? '①, ②' : '④, ⑤';
      }

      const figure = {
        tool: 'drawRayGeoE113H',
        input: {
          mode: 'dotChoice',
          seg,
          dots
        }
      };

      const wrongPool = [
        '①', '②', '③', '①, ②', '②, ③', '③, ④', '④, ⑤', '①, ②, ③', '③, ④, ⑤'
      ].filter(x => x !== correct);

      const question = `각 ㄱㄴㄷ이 ${targetWord}이 되려면 점 ㄴ과 어느 점을 이어야 하는지 모두 고른 것을 찾으세요.`;
      const { choices, answer } = H.choices(R, correct, wrongPool);
      const solution = `점 ㄴ에서 직각이 되는 점을 기준으로 직각보다 ${askObtuse ? '더 많이' : '더 적게'} 벌어지는 점을 모두 찾으면 ${correct}이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 21 (문항 49~52, 2단계): 주어진 각도 목록에서 예각 또는 둔각의 개수 구하기
  T.push({
    id: 'w40515',
    name: '주어진 각도 중에서 예각과 둔각의 개수 찾기',
    pages: [49, 50, 51, 52],
    level: 2,
    gen(R) {
      const acutePool = [15, 20, 25, 30, 35, 40, 55, 60, 70, 75, 80, 85];
      const obtusePool = [91, 95, 100, 105, 115, 120, 125, 130, 145, 160, 175];
      const nAcute = R.int(2, 4);
      const nObtuse = 5 - nAcute;
      const list = R.shuffle([
        ...R.sample(acutePool, nAcute),
        90,
        ...R.sample(obtusePool, nObtuse)
      ]);

      const askObtuse = R.int(0, 1) === 0;
      const targetWord = askObtuse ? '둔각' : '예각';
      const ans = askObtuse ? nObtuse : nAcute;

      const figure = {
        tool: 'drawAngleBoxE114H',
        input: {
          mode: 'expr',
          lines: [list.map(d => `${d}°`).join(',   ')]
        }
      };

      const question = `다음 각도 중에서 ${targetWord}은 모두 몇 개인지 수를 쓰세요.`;
      const answer = ans;
      const solution = `${targetWord}은 ${askObtuse ? '$90^\\circ$보다 크고 $180^\\circ$보다 작은' : '$0^\\circ$보다 크고 $90^\\circ$보다 작은'} 각이므로 모두 $${ans}$개이다.`;

      return { question, figure, answer, solution };
    }
  });

  // 묶음 22 (문항 53~54, 3단계): 다각형 도형 안에서 예각 또는 둔각의 개수 구하기
  T.push({
    id: 'w40516',
    name: '도형 안에서 예각과 둔각의 개수 찾기',
    pages: [53, 54],
    level: 3,
    gen(R) {
      // 여러 다각형 모양 템플릿 (내각 중 예각, 직각, 둔각 개수가 명확한 도형)
      const shapes = [
        {
          // 문항 53/54 화살표/리본 모양 (꼭짓점 10개: 예각 3개, 직각 4개, 둔각 3개)
          pts: [[70, 60], [140, 60], [140, 25], [200, 25], [200, 60], [290, 60], [250, 105], [290, 150], [70, 150], [35, 105]],
          acute: 3,
          obtuse: 3
        },
        {
          // 집 모양 오각형 (위 꼭짓점 둔각 1, 양옆 둔각 2, 바닥 직각 2 -> 둔각 3, 예각 0) 대신 뾰족 지붕 오각형 (위 예각 1, 양옆 둔각 2, 바닥 직각 2)
          pts: [[170, 20], [250, 90], [250, 155], [90, 155], [90, 90]],
          acute: 1,
          obtuse: 2
        },
        {
          // 사다리꼴 (위 둔각 2, 아래 예각 2)
          pts: [[110, 40], [230, 40], [280, 150], [60, 150]],
          acute: 2,
          obtuse: 2
        },
        {
          // 육각형 (양끝 뾰족 예각 2, 위아래 둔각 4)
          pts: [[100, 40], [240, 40], [300, 95], [240, 150], [100, 150], [40, 95]],
          acute: 2,
          obtuse: 4
        },
        {
          // 직각 사다리꼴 + 뾰족 돌출 (예각 2, 둔각 2, 직각 2)
          pts: [[70, 40], [230, 40], [290, 95], [230, 150], [70, 150]],
          acute: 1,
          obtuse: 2
        }
      ];

      const sh = R.pick(shapes);
      const askObtuse = R.int(0, 1) === 0;
      const targetWord = askObtuse ? '둔각' : '예각';
      const ans = askObtuse ? sh.obtuse : sh.acute;

      const figure = {
        tool: 'drawRayGeoE113H',
        input: {
          mode: 'polygon',
          pts: sh.pts
        }
      };

      const question = `다음 도형 안의 각 중에서 ${targetWord}은 모두 몇 개인지 수를 쓰세요.`;
      const answer = ans;
      const solution = `도형 안의 각을 직각($90^\\circ$)과 비교해 보면 ${targetWord}은 모두 $${ans}$개이다.`;

      return { question, figure, answer, solution };
    }
  });

  // 묶음 23 (문항 55, 2단계): 시계의 시침과 분침이 이루는 각 분류하기
  T.push({
    id: 'w40517',
    name: '시침과 분침이 이루는 각 구분하기 (정각)',
    pages: [55],
    level: 2,
    gen(R) {
      const h1 = R.pick([1, 2, 3, 4, 5, 7, 8, 9, 10, 11]);
      let h2 = R.pick([1, 2, 3, 4, 5, 7, 8, 9, 10, 11]);
      const getType = (h) => {
        const d = Math.min(h * 30, 360 - h * 30);
        return d < 90 ? '예각' : d === 90 ? '직각' : '둔각';
      };
      while (getType(h1) === getType(h2)) {
        h2 = R.pick([1, 2, 3, 4, 5, 7, 8, 9, 10, 11]);
      }

      const t1 = getType(h1);
      const t2 = getType(h2);
      const correct = `(1) ${t1}, (2) ${t2}`;

      const types = ['예각', '직각', '둔각'];
      const wrongPool = [];
      for (const a of types) {
        for (const b of types) {
          const s = `(1) ${a}, (2) ${b}`;
          if (s !== correct) wrongPool.push(s);
        }
      }

      const figure = {
        tool: 'drawClockE24H',
        input: {
          mode: 'multi',
          clocks: [
            { hour: h1, min: 0, label: '(1)' },
            { hour: h2, min: 0, label: '(2)' }
          ]
        }
      };

      const question = `시계에서 시침과 분침이 이루는 작은 쪽의 각을 예각, 직각, 둔각으로 바르게 구분한 것을 고르세요.`;
      const { choices, answer } = H.choices(R, correct, wrongPool);
      const solution = `(1) $${h1}$시는 ${t1}이고, (2) $${h2}$시는 ${t2}이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 24 (문항 56, 4단계): 주어진 시각(몇 시 30분 또는 정각)에 시침과 분침이 이루는 각 찾기
  T.push({
    id: 'w40518',
    name: '주어진 시각에서 시침과 분침이 이루는 각 구별하기',
    pages: [56],
    level: 4,
    gen(R) {
      const cases = [
        { hour: 8, min: 30, type: '예각', deg: 75 },
        { hour: 3, min: 30, type: '예각', deg: 75 },
        { hour: 4, min: 30, type: '예각', deg: 45 },
        { hour: 7, min: 30, type: '예각', deg: 45 },
        { hour: 1, min: 30, type: '둔각', deg: 135 },
        { hour: 2, min: 30, type: '둔각', deg: 105 },
        { hour: 9, min: 30, type: '둔각', deg: 105 },
        { hour: 10, min: 30, type: '둔각', deg: 135 },
        { hour: 3, min: 0, type: '직각', deg: 90 },
        { hour: 9, min: 0, type: '직각', deg: 90 }
      ];
      const c = R.pick(cases);
      const timeStr = c.min === 0 ? `${c.hour}시` : `${c.hour}시 ${c.min}분`;

      const figure = {
        tool: 'drawClockE24H',
        input: {
          mode: 'single',
          hour: c.hour,
          min: c.min,
          exactHourHand: true
        }
      };

      const correct = c.type;
      const wrongs = ['예각', '직각', '둔각', '평각', '모두 아님'].filter(x => x !== correct);
      const question = `시계가 나타내는 시각(${timeStr})에 긴바늘과 짧은바늘이 이루는 작은 쪽의 각은 예각, 직각, 둔각 중 어느 것인지 고르세요.`;
      const { choices, answer } = H.choices(R, correct, wrongs);
      const solution = `${timeStr}에 시침과 분침이 이루는 작은 쪽의 각은 $${c.deg}^\\circ$이므로 ${c.type}이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 25 (문항 57~58, 3단계): 여러 각을 예각, 직각, 둔각으로 분류하기
  T.push({
    id: 'w40519',
    name: '여러 각을 예각, 직각, 둔각으로 분류하기',
    pages: [57, 58],
    level: 3,
    gen(R) {
      const acutePool = [35, 45, 55, 65, 75];
      const obtusePool = [105, 115, 125, 135, 145];
      const acutes = R.sample(acutePool, 2).map(d => ({ type: '예각', deg: d }));
      const obtuses = R.sample(obtusePool, 2).map(d => ({ type: '둔각', deg: d }));
      const rights = [{ type: '직각', deg: 90 }, { type: '직각', deg: 90 }];

      const all = R.shuffle([...acutes, ...obtuses, ...rights]);
      const labels = ['가', '나', '다', '라', '마', '바'];

      const items = all.map((it, idx) => ({
        label: labels[idx],
        kind: 'rays',
        base: 'open',
        start: R.pick([0, 15, 30]),
        angles: [it.deg === 90 ? 90 : { v: it.deg, show: '' }]
      }));

      const figure = {
        tool: 'drawAngleExact',
        input: {
          kind: 'group',
          cols: 3,
          items
        }
      };

      const askType = R.pick(['예각', '둔각']);
      const ansLabels = all
        .map((it, idx) => (it.type === askType ? labels[idx] : null))
        .filter(Boolean);
      const correct = ansLabels.join(', ');

      const pairs = [];
      for (let i = 0; i < 6; i++) {
        for (let j = i + 1; j < 6; j++) {
          const p = `${labels[i]}, ${labels[j]}`;
          if (p !== correct) pairs.push(p);
        }
      }

      const question = `주어진 각 중에서 ${askType}을 모두 찾아 기호를 바르게 짝 지은 것을 고르세요.`;
      const { choices, answer } = H.choices(R, correct, R.sample(pairs, 6));
      const solution = `직각($90^\\circ$)을 기준으로 비교하면 ${askType}인 것은 ${correct}이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 26 (문항 59, 3단계): 직선 위의 한 점에서 그은 반직선이 이루는 두 각을 예각, 둔각으로 구분하기
  T.push({
    id: 'w40520',
    name: '일직선 위의 두 각을 예각과 둔각으로 구분하기',
    pages: [59],
    level: 3,
    gen(R) {
      const acuteDeg = R.pick([50, 55, 60, 65, 70, 75, 80]);
      const obtuseDeg = 180 - acuteDeg;
      const leftIsObtuse = R.int(0, 1) === 0;
      const rightDeg = leftIsObtuse ? acuteDeg : obtuseDeg;
      const leftDeg = 180 - rightDeg;

      const figure = {
        tool: 'drawAngleExact',
        input: {
          kind: 'rays',
          base: 'line',
          angles: [
            { v: rightDeg, show: '㉡' },
            { v: leftDeg, show: '㉠' }
          ]
        }
      };

      const t1 = leftDeg < 90 ? '예각' : '둔각';
      const t2 = rightDeg < 90 ? '예각' : '둔각';
      const correct = `㉠ ${t1}, ㉡ ${t2}`;
      const wrongPool = [
        `㉠ ${t2}, ㉡ ${t1}`,
        `㉠ 예각, ㉡ 예각`,
        `㉠ 둔각, ㉡ 둔각`,
        `㉠ 직각, ㉡ ${t2}`,
        `㉠ ${t1}, ㉡ 직각`
      ].filter(x => x !== correct);

      const question = `각을 보고 ㉠, ㉡이 예각, 직각, 둔각 중 어느 것인지 차례로 바르게 짝 지은 것을 고르세요.`;
      const { choices, answer } = H.choices(R, correct, wrongPool);
      const solution = `직각($90^\\circ$)과 비교하면 ㉠은 ${t1}이고, ㉡은 ${t2}이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 27 (문항 60~67, 3단계): 기준 각 또는 직각삼각자를 이용하여 각도 어림하기
  T.push({
    id: 'w40521',
    name: '기준 각이나 삼각자를 이용하여 각도 어림하기',
    pages: [60, 61, 62, 63, 64, 65, 66, 67],
    level: 3,
    gen(R) {
      const subMode = R.pick(['between', 'setSquare']);
      if (subMode === 'between') {
        const cases = [
          { d1: 70, d2: 80, d3: 90, w1: 65, w2: 100 },
          { d1: 60, d2: 70, d3: 80, w1: 50, w2: 85 },
          { d1: 50, d2: 60, d3: 70, w1: 45, w2: 75 },
          { d1: 90, d2: 120, d3: 140, w1: 90, w2: 150 },
          { d1: 90, d2: 110, d3: 130, w1: 85, w2: 140 },
          { d1: 100, d2: 115, d3: 130, w1: 95, w2: 140 }
        ];
        const c = R.pick(cases);
        const figure = {
          tool: 'drawEstimateAngleW405',
          input: {
            mode: 'between',
            leftDeg: c.d1,
            midDeg: c.d2,
            rightDeg: c.d3,
            midLabel: '㉠'
          }
        };
        const correct = `약 $${c.d2}^\\circ$`;
        const wrongs = [
          `약 $${c.w1}^\\circ$`,
          `약 $${c.w2}^\\circ$`,
          `약 $${c.d1 - 10}^\\circ$`,
          `약 $${c.d3 + 15}^\\circ$`,
          `약 $${c.d3 + 25}^\\circ$`
        ];
        const question = `양쪽에 있는 두 각의 크기를 보고 가운데 있는 ㉠의 각도를 바르게 어림한 것을 고르세요.`;
        const { choices, answer } = H.choices(R, correct, wrongs);
        const solution = `가운데 각은 $${c.d1}^\\circ$와 $${c.d3}^\\circ$ 사이의 크기이므로 약 $${c.d2}^\\circ$이다.`;
        return { question, figure, choices, answer, solution };
      } else {
        const cases = [
          { sqType: '30-60', targetDeg: 40, baseStr: '30^\\circ', w: [20, 25, 70, 85] },
          { sqType: '30-60', targetDeg: 50, baseStr: '60^\\circ', w: [25, 30, 75, 90] },
          { sqType: '30-60', targetDeg: 70, baseStr: '60^\\circ', w: [30, 45, 95, 110] },
          { sqType: '45-45', targetDeg: 35, baseStr: '45^\\circ', w: [15, 55, 70, 90] },
          { sqType: '45-45', targetDeg: 55, baseStr: '45^\\circ', w: [25, 35, 80, 95] }
        ];
        const c = R.pick(cases);
        const figure = {
          tool: 'drawEstimateAngleW405',
          input: {
            mode: 'setSquare',
            sqType: c.sqType,
            targetDeg: c.targetDeg
          }
        };
        const correct = `약 $${c.targetDeg}^\\circ$`;
        const wrongs = c.w.map(v => `약 $${v}^\\circ$`);
        const question = `직각삼각자의 각도를 이용하여 오른쪽 각도를 바르게 어림한 것을 고르세요.`;
        const { choices, answer } = H.choices(R, correct, wrongs);
        const solution = `직각삼각자의 각($${c.baseStr}$)과 비교하여 어림하면 약 $${c.targetDeg}^\\circ$이다.`;
        return { question, figure, choices, answer, solution };
      }
    }
  });

  // 묶음 28 (문항 68~69, 2단계): 직각에 가장 가까운 각 찾기
  T.push({
    id: 'w40522',
    name: '직각에 가장 가까운 각 찾기',
    pages: [68, 69],
    level: 2,
    gen(R) {
      const nearDeg = R.pick([85, 86, 94, 95]);
      const smallDeg = R.pick([35, 40, 45, 50]);
      const bigDeg = R.pick([125, 130, 135, 140]);
      const order = R.shuffle([
        { isNear: true, deg: nearDeg },
        { isNear: false, deg: smallDeg },
        { isNear: false, deg: bigDeg }
      ]);
      const labels = ['가', '나', '다'];
      const ansIdx = order.findIndex(x => x.isNear);
      const correct = labels[ansIdx];

      const items = order.map((it, idx) => ({
        label: labels[idx],
        kind: 'rays',
        base: 'open',
        start: 0,
        angles: [{ v: it.deg, show: '' }]
      }));

      const figure = {
        tool: 'drawAngleExact',
        input: {
          kind: 'group',
          cols: 3,
          items
        }
      };

      const question = `다섯 각 중에서 각도가 직각($90^\\circ$)에 가장 가까운 것의 기호를 고르세요.`;
      const five = ['가', '나', '다', '라', '마'];
      const degs5 = R.shuffle([nearDeg, ...R.sample([25, 35, 45, 55], 2), ...R.sample([125, 135, 145, 155], 2)]);
      const ans5 = five[degs5.indexOf(nearDeg)];
      figure.input.items = degs5.map((d, k) => ({ label: five[k], kind: 'rays', base: 'open', start: 0, angles: [{ v: d, show: '' }] }));
      const { choices, answer } = H.choices(R, ans5, five.filter(x => x !== ans5));
      const solution = `변이 벌어진 정도가 직각($90^\\circ$)과 가장 비슷한 것은 ${ans5}이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 29 (문항 70~71, 3단계): 각도를 어림하는 방법으로 옳지 않은 것 찾기
  T.push({
    id: 'w40523',
    name: '각도를 어림하는 방법이 잘못된 것 찾기',
    pages: [70, 71],
    level: 3,
    gen(R) {
      const gaWrong = R.int(0, 1) === 0;
      const rightDeg = R.pick([30, 45, 60]);
      const rightActual = rightDeg + 10;

      const gaItem = gaWrong
        ? {
            label: '가',
            fromRight: false,
            baseDeg: 90,
            actualDeg: 82,
            line1: '➡ 90°보다 약간 작아',
            line2: '보이므로 약 100°입',
            line3: '니다.'
          }
        : {
            label: '가',
            fromRight: false,
            baseDeg: 90,
            actualDeg: 85,
            line1: '➡ 90°보다 약간 작아',
            line2: '보이므로 약 85°입',
            line3: '니다.'
          };

      const naItem = !gaWrong
        ? {
            label: '나',
            fromRight: true,
            baseDeg: rightDeg,
            actualDeg: rightActual,
            line1: `➡ ${rightDeg}°보다 약간 커`,
            line2: `보이므로 약 ${rightDeg - 5}°입`,
            line3: '니다.'
          }
        : {
            label: '나',
            fromRight: true,
            baseDeg: rightDeg,
            actualDeg: rightActual,
            line1: `➡ ${rightDeg}°보다 약간 커`,
            line2: `보이므로 약 ${rightActual}°입`,
            line3: '니다.'
          };

      const figure = {
        tool: 'drawEstimateAngleW405',
        input: {
          mode: 'wrongMethod',
          items: [gaItem, naItem]
        }
      };

      const correct = gaWrong ? '가' : '나';
      const question = `각도를 어림하는 방법으로 옳지 않은 것을 찾아 기호를 고르세요.`;
      const { choices, answer } = H.choices(R, correct, ['가', '나', '다', '라', '마'].filter(x => x !== correct));
      const solution = gaWrong
        ? `$90^\\circ$보다 작아 보이는 각은 $90^\\circ$보다 작은 각도로 어림해야 하므로 옳지 않은 것은 가이다.`
        : `$${rightDeg}^\\circ$보다 커 보이는 각은 $${rightDeg}^\\circ$보다 큰 각도로 어림해야 하므로 옳지 않은 것은 나이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  return {
    unit: 'w405',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w405',e)}}
