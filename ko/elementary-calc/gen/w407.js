// ---- w407
if(!CALLS['w407']){CALLS['w407']=1;try{
/**
 * drawPizzaAnglesw407(input) : 피자 조각 각도와 <보기>, 합/차 빈칸 식을 그린다.
 * 필드: angles (숫자 배열 4개), exDeg (보기 각도), exEq (보기 식 문자열), sumDeg (합 각도), diffDeg (차 각도)
 * 예시: { angles: [120, 90, 60, 45], exDeg: 15, exEq: "60° − 45° = 15°", sumDeg: 150, diffDeg: 60 }
 */
function drawPizzaAnglesw407(input) {
  const angles = input.angles || [120, 90, 60, 45];
  const exDeg = input.exDeg;
  const exEq = input.exEq;
  const sumDeg = input.sumDeg;
  const diffDeg = input.diffDeg;
  const W = 340, H = 260;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  const centers = [52, 132, 210, 286];
  const cy = 62, r = 42;
  for (let i = 0; i < 4; i++) {
    const deg = angles[i];
    const cx = centers[i];
    const startDeg = deg > 100 ? (180 - deg) / 2 : 15;
    const endDeg = startDeg + deg;
    const rad1 = (startDeg * Math.PI) / 180;
    const rad2 = (endDeg * Math.PI) / 180;
    const x1 = (cx + r * Math.cos(rad1)).toFixed(1);
    const y1 = (cy - r * Math.sin(rad1)).toFixed(1);
    const x2 = (cx + r * Math.cos(rad2)).toFixed(1);
    const y2 = (cy - r * Math.sin(rad2)).toFixed(1);
    const rIn = r - 6;
    const ix1 = (cx + rIn * Math.cos(rad1)).toFixed(1);
    const iy1 = (cy - rIn * Math.sin(rad1)).toFixed(1);
    const ix2 = (cx + rIn * Math.cos(rad2)).toFixed(1);
    const iy2 = (cy - rIn * Math.sin(rad2)).toFixed(1);

    s += `<path d="M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 0 ${x2} ${y2} Z" fill="#ED764B" stroke="#176E5C" stroke-width="1.5"/>`;
    s += `<path d="M ${cx} ${cy} L ${ix1} ${iy1} A ${rIn} ${rIn} 0 0 0 ${ix2} ${iy2} Z" fill="#FDE68A" stroke="none"/>`;
    const midRad = (((startDeg + endDeg) / 2) * Math.PI) / 180;
    const px = (cx + r * 0.52 * Math.cos(midRad)).toFixed(1);
    const py = (cy - r * 0.52 * Math.sin(midRad)).toFixed(1);
    s += `<circle cx="${px}" cy="${py}" r="4.5" fill="#E2553A"/>`;
    s += `<path d="M ${x1} ${y1} L ${cx} ${cy} L ${x2} ${y2}" fill="none" stroke="#E2553A" stroke-width="2"/>`;
    s += `<text x="${cx}" y="86" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${deg}°</text>`;
  }

  s += `<rect x="14" y="98" width="312" height="58" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<text x="26" y="118" font-family="sans-serif" font-size="15" font-weight="bold" fill="#176E5C">&lt;보기&gt;</text>`;
  s += `<rect x="76" y="124" width="48" height="24" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1"/>`;
  s += `<text x="100" y="142" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${exDeg}°</text>`;
  s += `<text x="140" y="142" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">${exEq}</text>`;

  const drawBlankBox = (x, y, ch) => {
    let b = `<rect x="${x}" y="${y}" width="30" height="26" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
    b += `<text x="${x + 15}" y="${y + 19}" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${ch}</text>`;
    return b;
  };

  s += `<rect x="18" y="172" width="52" height="26" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1"/>`;
  s += `<text x="44" y="191" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${sumDeg}°</text>`;
  s += drawBlankBox(86, 172, "㉠");
  s += `<text x="119" y="191" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">° +</text>`;
  s += drawBlankBox(148, 172, "㉡");
  s += `<text x="181" y="191" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">° = ${sumDeg}°</text>`;

  s += `<rect x="18" y="214" width="52" height="26" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1"/>`;
  s += `<text x="44" y="233" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${diffDeg}°</text>`;
  s += drawBlankBox(86, 214, "㉢");
  s += `<text x="119" y="233" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">° −</text>`;
  s += drawBlankBox(148, 214, "㉣");
  s += `<text x="181" y="233" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">° = ${diffDeg}°</text>`;

  s += `</svg>`;
  return s;
}

/**
 * drawVertMulPairw407(input) : 세로셈 곱셈 두 개를 화살표로 나란히 그린다 ((세 자리 수)×(한 자리 수) → (세 자리 수)×(몇십)).
 * 필드: a (세 자리 수), b (한 자리 수), blank1 ('㉠'), blank2 ('㉡')
 * 예시: { a: 408, b: 7, blank1: "㉠", blank2: "㉡" }
 */
function drawVertMulPairw407(input) {
  const a = String(input.a);
  const b = String(input.b);
  const b1 = input.blank1 || "㉠";
  const b2 = input.blank2 || "㉡";
  const W = 320, H = 124;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  const xL = [58, 82, 106];
  for (let i = 0; i < 3; i++) {
    s += `<text x="${xL[i]}" y="32" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${a[i]}</text>`;
  }
  s += `<text x="34" y="58" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">×</text>`;
  s += `<text x="${xL[2]}" y="58" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${b}</text>`;
  s += `<line x1="22" y1="68" x2="122" y2="68" stroke="#1B3A5B" stroke-width="2"/>`;
  s += `<rect x="34" y="76" width="84" height="34" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<text x="76" y="99" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${b1}</text>`;

  s += `<path d="M 146 56 L 164 56 L 164 50 L 176 60 L 164 70 L 164 64 L 146 64 Z" fill="#ED764B"/>`;

  const xR = [226, 250, 274];
  for (let i = 0; i < 3; i++) {
    s += `<text x="${xR[i]}" y="32" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${a[i]}</text>`;
  }
  s += `<text x="202" y="58" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">×</text>`;
  s += `<text x="${xR[1]}" y="58" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${b}</text>`;
  s += `<text x="${xR[2]}" y="58" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">0</text>`;
  s += `<line x1="190" y1="68" x2="294" y2="68" stroke="#1B3A5B" stroke-width="2"/>`;
  s += `<rect x="198" y="76" width="92" height="34" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<text x="244" y="99" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${b2}</text>`;

  s += `</svg>`;
  return s;
}

/**
 * drawMulScaleBoxw407(input) : 곱하는 수가 몇 배가 될 때 곱도 몇 배가 되는 관계 도식을 그린다.
 * 필드: a (곱해지는 수), b1 (위 곱하는 수), b2 (아래 곱하는 수)
 * 예시: { a: 800, b1: 30, b2: 60 }
 */
function drawMulScaleBoxw407(input) {
  const a = input.a, b1 = input.b1, b2 = input.b2;
  const W = 320, H = 148;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  const box = (x, y, w, h, ch) => {
    let r = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
    r += `<text x="${x + w / 2}" y="${y + h / 2 + 6}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${ch}</text>`;
    return r;
  };

  s += `<text x="142" y="34" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="end">${a} × ${b1} =</text>`;
  s += box(152, 12, 110, 32, "㉠");

  s += box(38, 56, 36, 30, "㉡");
  s += `<text x="86" y="77" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">배</text>`;
  s += `<line x1="104" y1="48" x2="104" y2="90" stroke="#ED764B" stroke-width="2"/>`;
  s += `<polygon points="100,86 108,86 104,96" fill="#ED764B"/>`;

  s += `<line x1="206" y1="48" x2="206" y2="90" stroke="#ED764B" stroke-width="2"/>`;
  s += `<polygon points="202,86 210,86 206,96" fill="#ED764B"/>`;
  s += box(218, 56, 36, 30, "㉢");
  s += `<text x="266" y="77" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">배</text>`;

  s += `<text x="142" y="124" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="end">${a} × ${b2} =</text>`;
  s += box(152, 102, 110, 32, "㉣");

  s += `</svg>`;
  return s;
}

/**
 * drawMulTailBlankw407(input) : 60 × 300 = [ □ ]000 형태의 꼬리 0이 붙은 곱셈 빈칸 도식을 그린다.
 * 필드: a (첫째 수), b (둘째 수), zeros ('000'), blank ('□')
 * 예시: { a: 60, b: 300, zeros: "000", blank: "□" }
 */
function drawMulTailBlankw407(input) {
  const a = input.a, b = input.b;
  const zeros = input.zeros || "000";
  const blank = input.blank || "□";
  const W = 300, H = 68;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<text x="136" y="42" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B" text-anchor="end">${a} × ${b} =</text>`;
  s += `<rect x="146" y="16" width="64" height="36" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<text x="178" y="40" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${blank}</text>`;
  s += `<text x="214" y="42" font-family="sans-serif" font-size="19" font-weight="bold" fill="#1B3A5B">${zeros}</text>`;
  s += `</svg>`;
  return s;
}

/**
 * drawSemiCircleMulw407(input) : 위쪽 두 칸에 두 수가 적히고 아래쪽 반원 칸에 곱을 쓰는 도형을 그린다.
 * 필드: a (왼쪽 위 수), b (오른쪽 위 수), blank ('□')
 * 예시: { a: 327, b: 54, blank: "□" }
 */
function drawSemiCircleMulw407(input) {
  const a = input.a, b = input.b;
  const blank = input.blank !== undefined ? input.blank : "□";
  const W = 260, H = 148;
  const cx = 130, cy = 74, rx = 86, ry = 54;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<path d="M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 1 ${cx + rx} ${cy} Z" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>`;
  s += `<path d="M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cy} Z" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>`;
  s += `<line x1="${cx}" y1="${cy - ry}" x2="${cx}" y2="${cy}" stroke="#176E5C" stroke-width="2"/>`;
  s += `<text x="${cx - rx / 2}" y="${cy - 18}" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${a}</text>`;
  s += `<text x="${cx + rx / 2}" y="${cy - 18}" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${b}</text>`;
  if (blank) {
    s += `<text x="${cx}" y="${cy + 34}" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${blank}</text>`;
  }
  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawPizzaAnglesw407: function (input) { return drawPizzaAnglesw407(input); },
  drawVertMulPairw407: function (input) { return drawVertMulPairw407(input); },
  drawMulScaleBoxw407: function (input) { return drawMulScaleBoxw407(input); },
  drawMulTailBlankw407: function (input) { return drawMulTailBlankw407(input); },
  drawSemiCircleMulw407: function (input) { return drawSemiCircleMulw407(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2) - 3단계
  T.push({
    id: 'w40701',
    name: '피자 조각의 각도의 합과 차',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const sets = [
        [120, 90, 60, 45],
        [130, 100, 75, 40],
        [140, 95, 65, 35],
        [125, 90, 70, 35],
        [135, 105, 60, 45],
        [115, 85, 65, 40],
        [150, 110, 80, 45],
        [120, 95, 75, 50]
      ];
      const angles = R.pick(sets);
      const idxPairs = [
        [0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]
      ];
      const validConfigs = [];
      for (const exP of idxPairs) {
        for (const sumP of idxPairs) {
          for (const diffP of idxPairs) {
            if (exP[0] === diffP[0] && exP[1] === diffP[1]) continue;
            const sumVal = angles[sumP[0]] + angles[sumP[1]];
            const diffVal = angles[diffP[0]] - angles[diffP[1]];
            let uniqueSum = true, uniqueDiff = true;
            for (const p of idxPairs) {
              if ((p[0] !== sumP[0] || p[1] !== sumP[1]) && angles[p[0]] + angles[p[1]] === sumVal) uniqueSum = false;
              if ((p[0] !== diffP[0] || p[1] !== diffP[1]) && angles[p[0]] - angles[p[1]] === diffVal) uniqueDiff = false;
            }
            if (uniqueSum && uniqueDiff) {
              validConfigs.push({ exP, sumP, diffP });
            }
          }
        }
      }
      const cfg = R.pick(validConfigs);
      const exA = angles[cfg.exP[0]], exB = angles[cfg.exP[1]], exDeg = exA - exB;
      const g1 = angles[cfg.sumP[0]], g2 = angles[cfg.sumP[1]], sumDeg = g1 + g2;
      const d1 = angles[cfg.diffP[0]], d2 = angles[cfg.diffP[1]], diffDeg = d1 - d2;

      const correct = `$${g1}$, $${g2}$, $${d1}$, $${d2}$`;
      const wrongs = [];
      for (const p1 of idxPairs) {
        for (const p2 of idxPairs) {
          const s = `$${angles[p1[0]]}$, $${angles[p1[1]]}$, $${angles[p2[0]]}$, $${angles[p2[1]]}$`;
          if (s !== correct && wrongs.length < 8) wrongs.push(s);
        }
      }
      wrongs.unshift(`$${g2}$, $${g1}$, $${d1}$, $${d2}$`);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `각도가 각각 $${angles[0]}^\\circ$, $${angles[1]}^\\circ$, $${angles[2]}^\\circ$, $${angles[3]}^\\circ$인 $4$개의 피자 조각이 있습니다. <보기>와 같이 피자 조각을 겹치지 않게 이어 붙이거나 서로 겹쳐서 피자 조각의 각도를 합 또는 차로 나타내려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요. (단, ㉠$>$㉡입니다.)`,
        figure: {
          tool: 'drawPizzaAnglesw407',
          input: {
            angles,
            exDeg,
            exEq: `${exA}° − ${exB}° = ${exDeg}°`,
            sumDeg,
            diffDeg
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${g1}^\\circ + ${g2}^\\circ = ${sumDeg}^\\circ$이고 $${d1}^\\circ - ${d2}^\\circ = ${diffDeg}^\\circ$이므로 ㉠은 $${g1}$, ㉡은 $${g2}$, ㉢은 $${d1}$, ㉣은 $${d2}$이다.`
      };
    }
  });

  // 묶음 2 (번호 3, 4) - 3단계
  T.push({
    id: 'w40702',
    name: '(세 자리 수)×(한 자리 수)를 이용하여 (세 자리 수)×(몇십) 계산하기',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const a = R.int(2, 8) * 100 + R.int(0, 9) * 10 + R.int(2, 9);
      const b = R.int(3, 9);
      const p1 = a * b;
      const p2 = p1 * 10;
      const correct = `$${p1}$, $${p2}$`;
      const wrongs = [
        `$${p1}$, $${p1}$`,
        `$${p2}$, $${p1}$`,
        `$${p1 + b * 10}$, $${(p1 + b * 10) * 10}$`,
        `$${p1 - a}$, $${(p1 - a) * 10}$`,
        `$${p1}$, $${p2 * 10}$`,
        `$${p1 + 100}$, $${(p1 + 100) * 10}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawVertMulPairw407',
          input: { a, b, blank1: '㉠', blank2: '㉡' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\times ${b} = ${p1}$이므로 $${a} \\times ${b * 10} = ${p2}$이다.`
      };
    }
  });

  // 묶음 3 (번호 5) - 2단계
  T.push({
    id: 'w40703',
    name: '(몇백)×(몇십)의 세로셈',
    pages: [5],
    level: 2,
    gen(R) {
      const a1 = R.int(2, 9);
      const b1 = R.int(2, 9);
      const a = a1 * 100;
      const b = b1 * 10;
      const ans = a * b;
      return {
        question: `계산을 하세요.`,
        figure: {
          tool: 'drawVertCalcE117H',
          input: { mode: 'mul', a: [a1, 0, 0], b: [b1, 0] }
        },
        answer: ans,
        solution: `$${a1} \\times ${b1} = ${a1 * b1}$이므로 $${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 4 (번호 6) - 2단계
  T.push({
    id: 'w40704',
    name: '(몇십)×(몇백)의 세로셈',
    pages: [6],
    level: 2,
    gen(R) {
      const a1 = R.int(2, 9);
      const b1 = R.int(2, 9);
      const a = a1 * 10;
      const b = b1 * 100;
      const ans = a * b;
      return {
        question: `계산을 하세요.`,
        figure: {
          tool: 'drawVertCalcE117H',
          input: { mode: 'mul', a: [a1, 0], b: [b1, 0, 0] }
        },
        answer: ans,
        solution: `$${a1} \\times ${b1} = ${a1 * b1}$이므로 $${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 5 - 유형 A: (세 자리 수)×(몇십) (번호 7, 8, 9, 10, 13, 14) - 2단계
  T.push({
    id: 'w40705',
    name: '(세 자리 수)×(몇십)의 세로셈',
    pages: [7, 8, 9, 10, 13, 14],
    level: 2,
    gen(R) {
      const d1 = R.int(2, 8);
      const d2 = R.int(1, 9);
      const d3 = R.int(1, 9);
      const b1 = R.int(2, 9);
      const a = d1 * 100 + d2 * 10 + d3;
      const b = b1 * 10;
      const ans = a * b;
      return {
        question: `계산을 하세요.`,
        figure: {
          tool: 'drawVertCalcE117H',
          input: { mode: 'mul', a: [d1, d2, d3], b: [b1, 0] }
        },
        answer: ans,
        solution: `$${a} \\times ${b1} = ${a * b1}$이므로 $${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 5 - 유형 B: (세 자리 수)×(두 자리 수) (번호 11, 12) - 2단계
  T.push({
    id: 'w40706',
    name: '(세 자리 수)×(두 자리 수)의 세로셈 (2단계)',
    pages: [11, 12],
    level: 2,
    gen(R) {
      const d1 = R.int(2, 7);
      const d2 = R.int(1, 9);
      const d3 = R.int(2, 8);
      const b1 = R.int(2, 6);
      const b2 = R.int(2, 8);
      const a = d1 * 100 + d2 * 10 + d3;
      const b = b1 * 10 + b2;
      const ans = a * b;
      return {
        question: `계산을 하세요.`,
        figure: {
          tool: 'drawVertCalcE117H',
          input: { mode: 'mul', a: [d1, d2, d3], b: [b1, b2] }
        },
        answer: ans,
        solution: `$${a} \\times ${b2} = ${a * b2}$이고 $${a} \\times ${b1 * 10} = ${a * b1 * 10}$이므로 더하면 $${ans}$이다.`
      };
    }
  });

  // 묶음 6 (번호 15, 16) - 4단계
  T.push({
    id: 'w40707',
    name: '(몇백)×(몇십)의 문장제',
    pages: [15, 16],
    level: 4,
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const fruit = R.pick(['귤', '사과', '배', '복숭아', '자두', '참외']);
        const perBox = R.int(2, 9) * 10;
        const boxes = R.int(2, 9) * 100;
        const ans = perBox * boxes;
        return {
          question: `농장에서 ${fruit}${H.josa(fruit, '을를')} 한 상자에 $${perBox}$개씩 담았더니 모두 $${boxes}$상자가 되었습니다. 상자에 담긴 ${fruit}${H.josa(fruit, '은는')} 모두 몇 개인지 구하세요.`,
          answer: ans,
          solution: `(상자에 담긴 ${fruit} 수) $= ${perBox} \\times ${boxes} = ${ans}$(개)이다.`
        };
      } else if (mode === 1) {
        const speed = R.int(2, 8) * 100;
        const days = R.int(2, 9) * 10;
        const ans = speed * days;
        return {
          question: `하루에 $${speed}\\text{ km}$씩 달리는 기차가 있습니다. 이 기차가 $${days}$일 동안 달리면 모두 몇 $\\text{km}$를 달리게 되는지 구하세요.`,
          answer: ans,
          solution: `(기차가 달리는 거리) $= ${speed} \\times ${days} = ${ans}(\\text{km})$이다.`
        };
      } else {
        const item = R.pick(['공책', '색종이', '연필', '스티커']);
        const unit = item === '연필' ? '자루' : (item === '공책' ? '권' : '장');
        const perPack = R.int(2, 9) * 100;
        const packs = R.int(2, 9) * 10;
        const ans = perPack * packs;
        return {
          question: `한 상자에 $${perPack}$${unit}씩 들어 있는 ${item} 상자가 $${packs}$개 있습니다. ${item}${H.josa(item, '은는')} 모두 몇 ${unit}인지 구하세요.`,
          answer: ans,
          solution: `(전체 ${item} 수) $= ${perPack} \\times ${packs} = ${ans}$(${unit})이다.`
        };
      }
    }
  });

  // 묶음 7 (번호 17, 18) - 4단계
  T.push({
    id: 'w40708',
    name: '곱의 크기 비교하여 순서대로 나열하기',
    pages: [17, 18],
    level: 4,
    gen(R) {
      const asc = R.pick([true, false]);
      const pool = [];
      while (pool.length < 4) {
        const type = pool.length;
        let a, b;
        if (type === 0) {
          a = R.int(4, 9) * 100;
          b = R.int(4, 9) * 10;
        } else if (type === 1) {
          a = R.int(3, 8) * 100 + R.int(1, 9) * 10 + R.int(2, 9);
          b = R.int(4, 9) * 10;
        } else if (type === 2) {
          a = R.int(4, 9) * 10;
          b = R.int(5, 9) * 100;
        } else {
          a = R.int(3, 8) * 100 + R.int(1, 9) * 10 + R.int(2, 9);
          b = R.int(4, 9) * 10;
        }
        const prod = a * b;
        if (!pool.some(x => x.prod === prod)) {
          pool.push({ expr: `${a} × ${b}`, tex: `$${a} \\times ${b} = ${prod}$`, prod });
        }
      }
      const items = R.shuffle(pool);
      const labels = ['가', '나', '다', '라'];
      const lines = items.map((it, i) => `${labels[i]}. ${it.expr}`);
      const sorted = items.map((it, i) => ({ label: labels[i], prod: it.prod }))
        .sort((x, y) => asc ? x.prod - y.prod : y.prod - x.prod);
      const correct = sorted.map(x => x.label).join(', ');

      const perms = [
        [0, 1, 2, 3], [0, 1, 3, 2], [0, 2, 1, 3], [0, 3, 1, 2],
        [1, 0, 2, 3], [1, 2, 0, 3], [2, 0, 1, 3], [2, 1, 0, 3],
        [3, 2, 1, 0], [3, 1, 2, 0], [2, 3, 1, 0], [1, 3, 2, 0]
      ];
      const wrongs = [];
      for (const p of perms) {
        const s = p.map(idx => sorted[idx].label).join(', ');
        if (s !== correct) wrongs.push(s);
      }
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `곱이 ${asc ? '작은' : '큰'} 것부터 차례로 기호를 바르게 나열한 것을 고르세요.`,
        figure: {
          tool: 'drawMulBoxE116H',
          input: { mode: 'eqBox', boxed: true, cols: 2, lines }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `가: ${items[0].tex}, 나: ${items[1].tex}, 다: ${items[2].tex}, 라: ${items[3].tex}이므로 곱이 ${asc ? '작은' : '큰'} 것부터 차례로 나열하면 ${correct}이다.`
      };
    }
  });

  // 묶음 8 (번호 19, 20, 21, 22, 23, 24, 25, 26) - 4단계
  T.push({
    id: 'w40709',
    name: '(세 자리 수)×(몇십)의 문장제',
    pages: [19, 20, 21, 22, 23, 24, 25, 26],
    level: 4,
    gen(R) {
      const mode = R.int(0, 4);
      if (mode === 0) {
        const pages = R.int(15, 35) * 10 + R.int(2, 9);
        const books = R.int(2, 8) * 10;
        const ans = pages * books;
        return {
          question: `책장에 $${pages}$쪽인 동화책이 $${books}$권 꽂혀 있습니다. 책장에 꽂혀 있는 동화책은 모두 몇 쪽인지 구하세요.`,
          answer: ans,
          solution: `(전체 동화책 쪽수) $= ${pages} \\times ${books} = ${ans}$(쪽)이다.`
        };
      } else if (mode === 1) {
        const years = R.int(2, 8) * 10;
        const ans = 365 * years;
        return {
          question: `$1$년이 $365$일이라고 할 때, $${years}$년은 모두 며칠인지 구하세요.`,
          answer: ans,
          solution: `$365 \\times ${years} = ${ans}$이므로 모두 $${ans}$일이다.`
        };
      } else if (mode === 2) {
        const name = R.pick(['희연', '민준', '서연', '지호', '하은']);
        const dist = R.int(3, 8) * 100 + R.int(1, 9) * 10 + R.int(2, 8);
        const days = R.int(2, 7) * 10;
        const ans = dist * days;
        return {
          question: `${name}이는 매일 $${dist}\\text{ m}$씩 달리기를 합니다. ${name}이가 $${days}$일 동안 달린 거리는 모두 몇 $\\text{m}$인지 구하세요.`,
          answer: ans,
          solution: `(${name}이가 달린 거리) $= ${dist} \\times ${days} = ${ans}(\\text{m})$이다.`
        };
      } else if (mode === 3) {
        const name = R.pick(['은영', '도윤', '수아', '시우', '채원']);
        const jumps = R.int(1, 4) * 100 + R.int(2, 9) * 10 + R.int(2, 9);
        const days = R.int(2, 6) * 10;
        const ans = jumps * days;
        return {
          question: `${name}이는 하루에 줄넘기를 $${jumps}$회씩 합니다. 매일 줄넘기를 한다면, $${days}$일 동안 모두 몇 회 하는지 구하세요.`,
          answer: ans,
          solution: `(줄넘기를 한 횟수) $= ${jumps} \\times ${days} = ${ans}$(회)이다.`
        };
      } else {
        const fruit = R.pick(['귤', '사과', '자두', '키위', '토마토']);
        const perBox = R.int(1, 3) * 100 + R.int(2, 9) * 10 + R.int(2, 9);
        const boxes = R.int(3, 9) * 10;
        const ans = perBox * boxes;
        return {
          question: `${fruit}${H.josa(fruit, '이가')} 한 상자에 $${perBox}$개씩 들어 있습니다. $${boxes}$상자에 들어 있는 ${fruit}${H.josa(fruit, '은는')} 모두 몇 개인지 구하세요.`,
          answer: ans,
          solution: `(${fruit}의 수) $= ${perBox} \\times ${boxes} = ${ans}$(개)이다.`
        };
      }
    }
  });

  // 묶음 9 (번호 27, 28, 29, 30) - 3단계
  T.push({
    id: 'w40710',
    name: '(세 자리 수)×(두 자리 수)의 계산 원리 도식',
    pages: [27, 28, 29, 30],
    level: 3,
    gen(R) {
      const a = R.int(2, 6) * 100 + R.int(1, 8) * 10 + R.int(2, 9);
      const b1 = R.int(2, 7) * 10;
      const b2 = R.int(2, 9);
      const b = b1 + b2;
      g1 = a * b1; g2 = a * b2; g3 = g1 + g2;
      const correct = `$${g1}$, $${g2}$, $${g3}$`;
      const wrongs = [
        `$${g2}$, $${g1}$, $${g3}$`,
        `$${g1 / 10}$, $${g2}$, $${g1 / 10 + g2}$`,
        `$${g1}$, $${g2 * 10}$, $${g1 + g2 * 10}$`,
        `$${g1 + a}$, $${g2}$, $${g3 + a}$`,
        `$${g1}$, $${g2}$, $${g3 + 100}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawMulBoxE116H',
          input: { mode: 'splitArrow', sub: 'distAdd', p1: `${a} × ${b1}`, p2: `${a} × ${b2}`, eq1: `${a} × ${b} = ㉠ + ㉡`, eq2: `= ㉢` }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\times ${b1} = ${g1}$이고 $${a} \\times ${b2} = ${g2}$이므로 두 곱을 더하면 $${g1} + ${g2} = ${g3}$이다.`
      };
    }
  });

  // 묶음 10 (번호 31, 32) - 3단계
  T.push({
    id: 'w40711',
    name: '(세 자리 수)×(두 자리 수)의 계산 결과 짝 짓기',
    pages: [31, 32],
    level: 3,
    gen(R) {
      const pairs = [];
      while (pairs.length < 3) {
        const a = R.int(2, 7) * 100 + R.int(1, 9) * 10 + R.int(2, 9);
        const b = R.int(1, 7) * 10 + R.int(2, 9);
        const prod = a * b;
        if (!pairs.some(p => p.prod === prod)) {
          pairs.push({ expr: `${a} × ${b}`, tex: `$${a} \\times ${b} = ${prod}$`, prod });
        }
      }
      const askIdx = R.int(0, 2);
      const labels = ['가', '나', '다'];
      const lines = pairs.map((p, i) => `${labels[i]}. ${p.expr}`);
      const target = pairs[askIdx];

      const wrongs = [
        pairs[(askIdx + 1) % 3].prod,
        pairs[(askIdx + 2) % 3].prod,
        target.prod + 100,
        target.prod - 100,
        target.prod + 10,
        target.prod + 1000
      ];
      const ch = H.choices(R, target.prod, wrongs);

      return {
        question: `다음 중 ${labels[askIdx]}의 계산 결과로 알맞은 것을 고르세요.`,
        figure: {
          tool: 'drawMulBoxE116H',
          input: { mode: 'eqBox', boxed: true, lines }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${labels[askIdx]}의 계산은 ${target.tex}이다.`
      };
    }
  });

  // 묶음 11 (번호 33, 34, 35, 36) - 3단계
  T.push({
    id: 'w40712',
    name: '두 곱셈식의 크기 비교 (3단계)',
    pages: [33, 34, 35, 36],
    level: 3,
    gen(R) {
      const subType = R.int(0, 2);
      let a1, b1, a2, b2;
      if (subType === 0) {
        a1 = R.int(3, 9) * 100;
        b1 = R.int(2, 9) * 10;
        a2 = R.int(2, 9) * 10;
        b2 = R.int(3, 9) * 100;
      } else if (subType === 1) {
        a1 = R.int(4, 9) * 100;
        b1 = R.int(3, 9) * 10;
        a2 = R.int(4, 9) * 100 + R.int(1, 9) * 10;
        b2 = R.int(2, 8) * 10;
      } else {
        a1 = R.int(4, 8) * 100 + R.int(1, 9) * 10 + R.int(2, 8);
        b1 = R.int(3, 7) * 10 + R.int(2, 8);
        a2 = R.int(4, 8) * 100 + R.int(1, 9) * 10 + R.int(2, 8);
        b2 = R.int(3, 7) * 10 + R.int(2, 8);
        if (a1 === a2 && b1 === b2) a2 += 12;
      }
      const v1 = a1 * b1;
      const v2 = a2 * b2;
      const op = v1 > v2 ? '>' : (v1 < v2 ? '<' : '=');
      const wrongOp1 = op === '>' ? '<' : '>';
      const wrongOp2 = op === '=' ? '>' : '=';

      const correct = `$${a1} \\times ${b1} ${op} ${a2} \\times ${b2}$`;
      const wrongs = [
        `$${a1} \\times ${b1} ${wrongOp1} ${a2} \\times ${b2}$`,
        `$${a1} \\times ${b1} ${wrongOp2} ${a2} \\times ${b2}$`,
        `$${a2} \\times ${b2} ${op === '=' ? '>' : op} ${a1} \\times ${b1}$`,
        `$${a1} \\times ${b1} = ${v1 + 1000}$`,
        `$${a2} \\times ${b2} = ${v2 + 1000}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `두 값의 크기를 바르게 비교한 것을 고르세요.`,
        figure: {
          tool: 'drawMulBoxE116H',
          input: { mode: 'eqBox', boxed: true, lines: [`${a1} × ${b1}  ○  ${a2} × ${b2}`] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a1} \\times ${b1} = ${v1}$이고 $${a2} \\times ${b2} = ${v2}$이므로 $${a1} \\times ${b1} ${op} ${a2} \\times ${b2}$이다.`
      };
    }
  });

  // 묶음 12 (번호 37, 38, 39, 40) - 4단계
  T.push({
    id: 'w40713',
    name: '잘못 계산한 세로셈 찾아 바르게 계산하기',
    pages: [37, 38, 39, 40],
    level: 4,
    gen(R) {
      const d1 = R.int(3, 6);
      const d2 = R.int(0, 5);
      const d3 = R.int(2, 9);
      const b1 = R.int(3, 6);
      const b2 = R.int(2, 7);
      const a = d1 * 100 + d2 * 10 + d3;
      const b = b1 * 10 + b2;
      const p1 = a * b2;
      const p2 = a * b1;
      const wrongSum = p1 + p2;
      const ans = a * b;
      const cells = n => String(n).padStart(4, ' ').split('').map(c => c.trim());
      return {
        question: `계산한 부분이 잘못된 곳을 찾아 바르게 계산한 값을 구하세요.`,
        figure: {
          tool: 'drawMulVertE116H',
          input: {
            mode: 'wrongFix',
            a: [d1, d2, d3],
            b: [b1, b2],
            p1: cells(p1),
            p2: cells(p2),
            sum: cells(wrongSum)
          }
        },
        answer: ans,
        solution: `$${a} \\times ${b2} = ${p1}$이고 $${a} \\times ${b1 * 10} = ${p2 * 10}$이므로 바르게 더하면 $${p1} + ${p2 * 10} = ${ans}$이다.`
      };
    }
  });

  // 묶음 13 (번호 41, 42, 43, 44) - 4단계
  T.push({
    id: 'w40714',
    name: '(세 자리 수)×(두 자리 수)의 문장제',
    pages: [41, 42, 43, 44],
    level: 4,
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const dozens = R.int(2, 6) * 100 + R.int(1, 9) * 10 + R.int(2, 9);
        const ans = 12 * dozens;
        return {
          question: `연필 한 타는 $12$자루입니다. 연필 $${dozens}$타는 모두 몇 자루인지 구하세요.`,
          answer: ans,
          solution: `(연필의 수) $= 12 \\times ${dozens} = ${ans}$(자루)이다.`
        };
      } else if (mode === 1) {
        const snack = R.pick(['도넛', '마카롱', '쿠키', '초콜릿', '머핀']);
        const perBox = R.int(12, 28);
        const boxes = R.int(1, 4) * 100 + R.int(2, 8) * 10 + R.int(2, 9);
        const ans = perBox * boxes;
        return {
          question: `${snack}${H.josa(snack, '이가')} 한 상자에 $${perBox}$개씩 들어 있습니다. $${boxes}$상자에 들어 있는 ${snack}${H.josa(snack, '은는')} 모두 몇 개인지 구하세요.`,
          answer: ans,
          solution: `(전체 ${snack} 수) $= ${perBox} \\times ${boxes} = ${ans}$(개)이다.`
        };
      } else if (mode === 2) {
        const perPerson = R.int(2, 5) * 100 + R.int(1, 9) * 10;
        const workers = R.int(2, 6) * 10 + R.int(2, 9);
        const ans = perPerson * workers;
        return {
          question: `한 사람이 하루에 $${perPerson}$개의 물건을 만드는 공장에서 $${workers}$명이 일을 한다고 합니다. 하루 동안 만드는 물건은 모두 몇 개인지 구하세요.`,
          answer: ans,
          solution: `(하루 동안 만드는 물건의 수) $= ${perPerson} \\times ${workers} = ${ans}$(개)이다.`
        };
      } else {
        const price = R.int(3, 8) * 100 + R.int(1, 9) * 10 + R.int(2, 8);
        const count = R.int(2, 5) * 10 + R.int(2, 8);
        const ans = price * count;
        return {
          question: `한 개에 $${price}$원인 장난감을 $${count}$개 사려고 합니다. 모두 얼마를 내야 하는지 구하세요.`,
          answer: ans,
          solution: `(내야 하는 금액) $= ${price} \\times ${count} = ${ans}$(원)이다.`
        };
      }
    }
  });

  // 묶음 14 (번호 45, 46) - 3단계
  T.push({
    id: 'w40715',
    name: '곱하는 수가 몇 배가 될 때 곱의 변화',
    pages: [45, 46],
    level: 3,
    gen(R) {
      const a = R.int(2, 9) * 100;
      const b1 = R.int(1, 4) * 10;
      const k = R.pick([2, 3]);
      const b2 = b1 * k;
      const p1 = a * b1;
      const p2 = a * b2;

      const correct = `$${p1}$, $${k}$, $${k}$, $${p2}$`;
      const wrongs = [
        `$${p1}$, $${k * 10}$, $${k * 10}$, $${p2}$`,
        `$${p1 / 10}$, $${k}$, $${k}$, $${p2 / 10}$`,
        `$${p1}$, $${k + 1}$, $${k + 1}$, $${p2}$`,
        `$${p2}$, $${k}$, $${k}$, $${p1}$`,
        `$${p1}$, $${k}$, $${k}$, $${p1 * (k + 1)}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawMulScaleBoxw407',
          input: { a, b1, b2 }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\times ${b1} = ${p1}$이고 곱하는 수가 $${k}$배가 되면 곱도 $${k}$배가 되므로 $${a} \\times ${b2} = ${p2}$이다.`
      };
    }
  });

  // 묶음 15 (번호 47, 48) - 3단계
  T.push({
    id: 'w40716',
    name: '몇십과 몇백이 있는 곱셈의 계산 결과 짝 짓기',
    pages: [47, 48],
    level: 3,
    gen(R) {
      const pairs = [];
      while (pairs.length < 3) {
        let a, b;
        if (pairs.length === 0) {
          a = R.int(2, 9) * 10;
          b = R.int(2, 9) * 100;
        } else if (pairs.length === 1) {
          a = R.int(2, 8) * 100 + R.int(1, 9) * 10;
          b = R.int(3, 9) * 10;
        } else {
          a = R.int(1, 6) * 100 + R.int(2, 8) * 10 + R.int(2, 8);
          b = R.int(3, 9) * 10;
        }
        const prod = a * b;
        if (!pairs.some(p => p.prod === prod)) {
          pairs.push({ expr: `${a} × ${b}`, tex: `$${a} \\times ${b} = ${prod}$`, prod });
        }
      }
      const askIdx = R.int(0, 2);
      const labels = ['가', '나', '다'];
      const lines = pairs.map((p, i) => `${labels[i]}. ${p.expr}`);
      const target = pairs[askIdx];

      const wrongs = [
        pairs[(askIdx + 1) % 3].prod,
        pairs[(askIdx + 2) % 3].prod,
        target.prod / 10,
        target.prod + 1000,
        target.prod - 1000,
        target.prod + 200
      ];
      const ch = H.choices(R, target.prod, wrongs);

      return {
        question: `다음 중 ${labels[askIdx]}의 계산 결과로 알맞은 것을 고르세요.`,
        figure: {
          tool: 'drawMulBoxE116H',
          input: { mode: 'eqBox', boxed: true, lines }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${labels[askIdx]}의 계산은 ${target.tex}이다.`
      };
    }
  });

  // 묶음 16 (번호 49) - 3단계
  T.push({
    id: 'w40717',
    name: '<보기>와 같이 (몇십)×(몇백) 계산하기',
    pages: [49],
    level: 3,
    gen(R) {
      const exA = R.int(2, 5);
      const exB = R.int(3, 7);
      let a = R.int(2, 9);
      let b = R.int(2, 9);
      if (a === exA && b === exB) a = (a % 8) + 2;
      const prod = a * b;

      const correct = `$${a}$, $${b}$, $${prod}$`;
      const wrongs = [
        `$${a * 10}$, $${b * 100}$, $${prod * 1000}$`,
        `$${b}$, $${a}$, $${prod}$`,
        `$${a}$, $${b}$, $${prod * 10}$`,
        `$${a}$, $${b * 10}$, $${prod * 10}$`,
        `$${a + 1}$, $${b}$, $${(a + 1) * b}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `<보기>와 같이 계산할 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawMulDivBoxE117H',
          input: {
            mode: 'bracketCalc',
            ex: {
              eq: `${exA * 10} × ${exB * 100} = ${exA * exB * 1000}`,
              sub: `${exA} × ${exB} = ${exA * exB}`
            },
            items: [{
              left: `${a * 10} × ${b * 100}`,
              box: '',
              tail: '000',
              x1: 84,
              x2: 122,
              bot: ['㉠', '㉡', '㉢']
            }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\times ${b} = ${prod}$이므로 $${a * 10} \\times ${b * 100} = ${prod * 1000}$이다. 따라서 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${prod}$이다.`
      };
    }
  });

  // 묶음 17 (번호 50) - 2단계
  T.push({
    id: 'w40718',
    name: '(몇십)×(몇백)에서 0 앞의 수 구하기',
    pages: [50],
    level: 2,
    gen(R) {
      const a1 = R.int(2, 9);
      const b1 = R.int(2, 9);
      if (a1 * b1 % 10 === 0) {
        // 0이 더 붙지 않게 조정
      }
      const pairs = [];
      for (let i = 2; i <= 9; i++) {
        for (let j = 2; j <= 9; j++) {
          if ((i * j) % 10 !== 0) pairs.push([i, j]);
        }
      }
      const [x, y] = R.pick(pairs);
      const a = x * 10;
      const b = y * 100;
      const ans = x * y;
      return {
        question: `그림을 보고 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawMulTailBlankw407',
          input: { a, b, zeros: '000', blank: '□' }
        },
        answer: ans,
        solution: `$${x} \\times ${y} = ${ans}$이므로 $${a} \\times ${b} = ${ans * 1000}$이다. 따라서 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 묶음 18 (번호 51, 52) - 4단계
  T.push({
    id: 'w40719',
    name: '(세 자리 수)×(두 자리 수) 계산하기 (4단계)',
    pages: [51, 52],
    level: 4,
    gen(R) {
      const d1 = R.int(2, 8);
      const d2 = R.int(1, 9);
      const d3 = R.int(2, 9);
      const b1 = R.int(2, 8);
      const b2 = R.int(2, 9);
      const a = d1 * 100 + d2 * 10 + d3;
      const b = b1 * 10 + b2;
      const ans = a * b;
      const isVert = R.pick([true, false]);
      const figure = isVert
        ? { tool: 'drawVertCalcE117H', input: { mode: 'mul', a: [d1, d2, d3], b: [b1, b2] } }
        : { tool: 'drawMulBoxE116H', input: { mode: 'eqBox', boxed: true, lines: [`${a} × ${b}`] } };

      return {
        question: `계산을 하세요.`,
        figure,
        answer: ans,
        solution: `$${a} \\times ${b2} = ${a * b2}$이고 $${a} \\times ${b1 * 10} = ${a * b1 * 10}$이므로 더하면 $${ans}$이다.`
      };
    }
  });

  // 묶음 19 (번호 53, 54) - 4단계
  T.push({
    id: 'w40720',
    name: '원 도형의 빈 곳에 두 수의 곱 구하기',
    pages: [53, 54],
    level: 4,
    gen(R) {
      const a = R.int(2, 6) * 100 + R.int(1, 9) * 10 + R.int(2, 9);
      const b = R.int(2, 7) * 10 + R.int(2, 9);
      const ans = a * b;
      return {
        question: `빈 곳 □에 알맞은 두 수의 곱을 쓰세요.`,
        figure: {
          tool: 'drawSemiCircleMulw407',
          input: { a, b, blank: '□' }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 20 (번호 55, 56) - 4단계
  T.push({
    id: 'w40721',
    name: '두 곱셈식의 크기 비교 (4단계)',
    pages: [55, 56],
    level: 4,
    gen(R) {
      const isZeroTail = R.pick([true, false]);
      let a1, b1, a2, b2;
      if (isZeroTail) {
        a1 = R.int(2, 7) * 10 + R.int(2, 9);
        b1 = R.int(3, 8) * 100 + R.int(1, 9) * 10;
        a2 = R.int(2, 7) * 10 + R.int(2, 9);
        b2 = R.int(3, 8) * 100 + R.int(1, 9) * 10;
        if (a1 * b1 === a2 * b2) b2 += 20;
      } else {
        a1 = R.int(3, 8) * 100 + R.int(1, 9) * 10 + R.int(2, 9);
        b1 = R.int(3, 7) * 10 + R.int(2, 9);
        a2 = R.int(3, 8) * 100 + R.int(1, 9) * 10 + R.int(2, 9);
        b2 = R.int(3, 7) * 10 + R.int(2, 9);
        if (a1 * b1 === a2 * b2) a2 += 15;
      }
      const v1 = a1 * b1;
      const v2 = a2 * b2;
      const op = v1 > v2 ? '>' : '<';
      const revOp = op === '>' ? '<' : '>';

      const correct = `$${a1} \\times ${b1} ${op} ${a2} \\times ${b2}$`;
      const wrongs = [
        `$${a1} \\times ${b1} ${revOp} ${a2} \\times ${b2}$`,
        `$${a1} \\times ${b1} = ${a2} \\times ${b2}$`,
        `$${a2} \\times ${b2} ${op} ${a1} \\times ${b1}$`,
        `$${a1} \\times ${b1} = ${v1 + 500}$`,
        `$${a2} \\times ${b2} = ${v2 + 500}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `두 값의 크기를 바르게 비교한 것을 고르세요.`,
        figure: {
          tool: 'drawMulBoxE116H',
          input: { mode: 'eqBox', boxed: true, lines: [`${a1} × ${b1}  ○  ${a2} × ${b2}`] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a1} \\times ${b1} = ${v1}$이고 $${a2} \\times ${b2} = ${v2}$이므로 $${a1} \\times ${b1} ${op} ${a2} \\times ${b2}$이다.`
      };
    }
  });

  // 묶음 21 (번호 57, 58) - 3단계
  T.push({
    id: 'w40722',
    name: '(몇백몇십)÷(몇십)의 계산 원리 도식',
    pages: [57, 58],
    level: 3,
    gen(R) {
      const bSmall = R.int(2, 9);
      const q = R.int(2, 9);
      const aSmall = bSmall * q;
      const a = aSmall * 10;
      const b = bSmall * 10;

      const correct = `$${q}$, $${q}$`;
      const wrongs = [
        `$${q * 10}$, $${q}$`,
        `$${q}$, $${q * 10}$`,
        `$${q * 10}$, $${q * 10}$`,
        `$${q + 1}$, $${q + 1}$`,
        `$${q - 1 > 0 ? q - 1 : q + 2}$, $${q - 1 > 0 ? q - 1 : q + 2}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE118H',
          input: {
            mode: 'hintBracket',
            a,
            b,
            aSmall,
            bSmall,
            qBlank: '㉠',
            smallBlank: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aSmall} \\div ${bSmall} = ${q}$이므로 $${a} \\div ${b} = ${q}$이다. 따라서 ㉠과 ㉡은 모두 $${q}$이다.`
      };
    }
  });

  return {
    unit: 'w407',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w407',e)}}
