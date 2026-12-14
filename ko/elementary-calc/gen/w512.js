// ---- w512
if(!CALLS['w512']){CALLS['w512']=1;try{
function escW512(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function drawFracTextW512(x, y, str, size) {
  size = size || 15;
  const s = String(str).trim();
  const m = s.match(/^(?:(\d+)\s+)?(\d+)\/(\d+)\s*(.*)$/);
  if (!m) {
    return `<text x="${x}" y="${y + 5}" font-size="${size}" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif" font-weight="600">${escW512(s)}</text>`;
  }
  const whole = m[1], num = m[2], den = m[3], unit = m[4] || '';
  let curX = x - (whole ? 10 : 0) - (unit ? 12 : 0);
  let out = '';
  if (whole) {
    out += `<text x="${curX - 10}" y="${y + 5}" font-size="${size}" fill="#1B3A5B" text-anchor="end" font-family="sans-serif" font-weight="600">${escW512(whole)}</text>`;
  }
  out += `<text x="${curX}" y="${y - 4}" font-size="${size - 2}" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif" font-weight="600">${escW512(num)}</text>`;
  out += `<line x1="${curX - 10}" y1="${y}" x2="${curX + 10}" y2="${y}" stroke="#1B3A5B" stroke-width="1.5"/>`;
  out += `<text x="${curX}" y="${y + 14}" font-size="${size - 2}" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif" font-weight="600">${escW512(den)}</text>`;
  if (unit) {
    out += `<text x="${curX + 14}" y="${y + 5}" font-size="${size}" fill="#1B3A5B" text-anchor="start" font-family="sans-serif" font-weight="600">${escW512(unit)}</text>`;
  }
  return out;
}

/**
 * drawThreePathsW512(input) : 두 장소 사이의 세 갈래 길(가, 나, 다)과 거리를 그린다.
 * 필드: { leftName: string, rightName: string, paths: [{ label: string, dist: string }] }
 * 예시: { leftName: "선미네 집", rightName: "학교", paths: [{ label: "가", dist: "1 4/8 km" }, { label: "나", dist: "1.54 km" }, { label: "다", dist: "1 13/25 km" }] }
 */
function drawThreePathsW512(input) {
  const W = 330, H = 145;
  const leftName = input.leftName || '집';
  const rightName = input.rightName || '학교';
  const paths = input.paths || [];
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // Left house
  svg += `<text x="42" y="22" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif" font-weight="700">${escW512(leftName)}</text>`;
  svg += `<polygon points="22,52 42,34 62,52" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>`;
  svg += `<rect x="26" y="52" width="32" height="26" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
  svg += `<rect x="38" y="62" width="8" height="16" fill="#176E5C"/>`;

  // Right building
  svg += `<text x="288" y="22" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif" font-weight="700">${escW512(rightName)}</text>`;
  svg += `<polygon points="264,48 288,32 312,48" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>`;
  svg += `<rect x="268" y="48" width="40" height="30" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
  for (let wx of [274, 285, 296]) {
    svg += `<rect x="${wx}" y="54" width="6" height="6" fill="#176E5C"/>`;
    svg += `<rect x="${wx}" y="65" width="6" height="6" fill="#176E5C"/>`;
  }

  // Three curved paths
  svg += `<path d="M 65 65 Q 165 5 265 65" fill="none" stroke="#ED764B" stroke-width="2.2"/>`;
  svg += `<path d="M 65 65 Q 165 65 265 65" fill="none" stroke="#176E5C" stroke-width="2.2"/>`;
  svg += `<path d="M 65 65 Q 165 130 265 65" fill="none" stroke="#ED764B" stroke-width="2.2"/>`;
  svg += `<circle cx="65" cy="65" r="3.5" fill="#1B3A5B"/>`;
  svg += `<circle cx="265" cy="65" r="3.5" fill="#1B3A5B"/>`;

  const ys = [18, 54, 118];
  for (let i = 0; i < Math.min(3, paths.length); i++) {
    const p = paths[i];
    const y = ys[i];
    const labelX = i === 0 ? 86 : 128;
    const distX = i === 0 ? 106 : 172;
    svg += `<text x="${labelX}" y="${y + 5}" font-size="14" fill="#E2553A" text-anchor="end" font-family="sans-serif" font-weight="700">${escW512(p.label)}</text>`;
    svg += drawFracTextW512(distX, y, p.dist, 14);
  }

  svg += `</svg>`;
  return svg;
}

/**
 * drawTwoPlacesW512(input) : 가운데 집에서 양쪽 두 장소까지의 거리를 나타낸 그림을 그린다.
 * 필드: { centerName: string, leftName: string, rightName: string, leftDist: string, rightDist: string }
 * 예시: { centerName: "은성이네 집", leftName: "병원", rightName: "우체국", leftDist: "1 9/14 km", rightDist: "1 7/10 km" }
 */
function drawTwoPlacesW512(input) {
  const W = 330, H = 135;
  const cName = input.centerName || '집';
  const lName = input.leftName || '병원';
  const rName = input.rightName || '우체국';
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // Left place
  svg += `<text x="45" y="22" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif" font-weight="700">${escW512(lName)}</text>`;
  svg += `<rect x="23" y="32" width="44" height="34" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
  svg += `<line x1="45" y1="38" x2="45" y2="50" stroke="#E2553A" stroke-width="2.5"/>`;
  svg += `<line x1="39" y1="44" x2="51" y2="44" stroke="#E2553A" stroke-width="2.5"/>`;

  // Center house
  svg += `<text x="165" y="20" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif" font-weight="700">${escW512(cName)}</text>`;
  svg += `<polygon points="145,44 165,28 185,44" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>`;
  svg += `<rect x="149" y="44" width="32" height="22" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;

  // Right place
  svg += `<text x="285" y="22" font-size="14" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif" font-weight="700">${escW512(rName)}</text>`;
  svg += `<rect x="263" y="32" width="44" height="34" rx="3" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>`;
  svg += `<rect x="273" y="42" width="24" height="14" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>`;

  // Dashed distance lines
  svg += `<path d="M 45 72 Q 105 112 162 72" fill="none" stroke="#ED764B" stroke-width="2" stroke-dasharray="4,3"/>`;
  svg += `<path d="M 168 72 Q 225 112 285 72" fill="none" stroke="#ED764B" stroke-width="2" stroke-dasharray="4,3"/>`;

  svg += `<rect x="65" y="88" width="80" height="36" rx="6" fill="#FFFFFF" opacity="0.9"/>`;
  svg += `<rect x="185" y="88" width="80" height="36" rx="6" fill="#FFFFFF" opacity="0.9"/>`;
  svg += drawFracTextW512(105, 105, input.leftDist || '', 15);
  svg += drawFracTextW512(225, 105, input.rightDist || '', 15);

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawThreePathsW512: drawThreePathsW512,
  drawTwoPlacesW512: drawTwoPlacesW512
};

REGISTER((function (H) {
  const fixEq = (x) => x.replace(/(\[[^\]]+\]|\d+)\/(\[[^\]]+\]|\d+)/g, (m, a, b) => (a[0] === '[' || b[0] === '[') ? `F(${a}, ${b})` : m);
  const rawChoices = (R, correct, wrongs) => {
    const seen = new Set([String(correct)]), w = [];
    for (const x of wrongs) { const t = String(x); if (!seen.has(t)) { seen.add(t); w.push(t); } if (w.length === 4) break; }
    if (w.length < 4) throw new Error('오답 부족');
    const at = R.int(0, 4), c = R.shuffle(w); c.splice(at, 0, String(correct));
    return { choices: c, answer: at + 1 };
  };
  const T = [];

  // 묶음 1 (문항 1~6, 3단계): 대분수와 소수의 크기 비교
  T.push({
    id: 'w51201',
    name: '대분수와 소수의 크기 비교',
    pages: [1, 2, 3, 4, 5, 6],
    level: 3,
    gen(R) {
      const w = R.int(1, 4);
      const den = R.pick([4, 5, 8, 20, 25, 40, 50]);
      const nums = [];
      for (let i = 1; i < den; i++) if (H.gcd(i, den) === 1) nums.push(i);
      const num = R.pick(nums);
      const fVal = w + num / den;
      const mode = R.pick(['<', '>', '=']);
      let dVal;
      if (mode === '=') {
        dVal = fVal;
      } else {
        const step = (den === 8 || den === 40) ? 0.05 : 0.02;
        const delta = R.pick([1, 2, 3]) * step;
        dVal = mode === '<' ? fVal - delta : fVal + delta;
        if (dVal <= w || dVal >= w + 1) dVal = fVal + (mode === '<' ? -0.01 : 0.01);
      }
      const dStr = Number(dVal.toFixed(3)).toString();
      const fTex = `${w}\\frac{${num}}{${den}}`;
      const fFig = `${w} ${num}/${den}`;
      const decLeft = R.int(0, 1) === 0;
      const leftTex = decLeft ? dStr : fTex;
      const rightTex = decLeft ? fTex : dStr;
      const leftFig = decLeft ? dStr : fFig;
      const rightFig = decLeft ? fFig : dStr;

      const realValL = decLeft ? Number(dStr) : fVal;
      const realValR = decLeft ? fVal : Number(dStr);
      const sign = Math.abs(realValL - realValR) < 1e-9 ? '=' : (realValL > realValR ? '>' : '<');

      const correct = `$${leftTex} ${sign} ${rightTex}$`;
      const wrongs = ['>', '=', '<'].filter(s => s !== sign).map(s => `$${leftTex} ${s} ${rightTex}$`);
      if (sign !== '=') wrongs.push(`$${rightTex} = ${leftTex}$`);
      wrongs.push(`$${leftTex} > ${leftTex}$`, `$${rightTex} < ${rightTex}$`);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `두 수의 크기를 바르게 비교한 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${fTex} = ${Number(fVal.toFixed(3))}$이므로 $${leftTex} ${sign} ${rightTex}$이다.`
      };
    }
  });

  // 묶음 2 (문항 7~10, 4단계): 분수와 소수의 크기 비교 문장제 (둘 중 비교)
  T.push({
    id: 'w51202',
    name: '분수와 소수의 크기 비교 문장제',
    pages: [7, 8, 9, 10],
    level: 4,
    gen(R) {
      const sc = R.pick(['milk', 'bag', 'place']);
      const den = R.pick([8, 20, 25, 40, 50]);
      const coprimes = [];
      for (let i = 1; i < den; i++) if (H.gcd(i, den) === 1) coprimes.push(i);
      const num = R.pick(coprimes);
      const w = sc === 'milk' ? 0 : R.int(1, 3);
      const fVal = w + num / den;
      const diff = R.pick([-0.035, -0.02, -0.015, 0.015, 0.02, 0.035]);
      let dVal = Number((fVal + diff).toFixed(3));
      if (dVal <= w) dVal = Number((fVal + 0.025).toFixed(3));
      const fTex = w > 0 ? `${w}\\frac{${num}}{${den}}` : `\\frac{${num}}{${den}}`;
      const fFig = w > 0 ? `${w} ${num}/${den}` : `${num}/${den}`;
      const dStr = dVal.toString();
      const firstIsDec = R.int(0, 1) === 0;
      const v1Tex = firstIsDec ? dStr : fTex;
      const v2Tex = firstIsDec ? fTex : dStr;
      const v1Fig = firstIsDec ? dStr : fFig;
      const v2Fig = firstIsDec ? fFig : dStr;
      const val1 = firstIsDec ? dVal : fVal;
      const val2 = firstIsDec ? fVal : dVal;

      if (sc === 'milk') {
        const names = R.sample(['종수', '희주', '민호', '서연', '지훈', '수아', '태민', '하은'], 2);
        const bev = R.pick(['우유', '오렌지주스', '보리차', '포도주스']);
        const ansIdx = val1 > val2 ? 1 : 2;
        return {
          question: `${names[0]}${H.josa(names[0], '은는')} 매일 $${v1Tex}\\text{ L}$의 ${bev}${H.josa(bev, '을를')} 마시고, ${names[1]}${H.josa(names[1], '은는')} $${v2Tex}\\text{ L}$의 ${bev}${H.josa(bev, '을를')} 마십니다. 하루에 마시는 ${bev}의 양은 누가 더 많은지 고르세요.\n① ${names[0]}   ② ${names[1]}`,
          figure: {
            tool: 'drawFracDiagramE167H',
            input: { mode: 'twoGrid', items: [`${names[0]}: ${v1Fig} L`, `${names[1]}: ${v2Fig} L`], rounded: true }
          },
          answer: ansIdx,
          solution: `$${fTex} = ${Number(fVal.toFixed(3))}$이므로 하루에 마시는 ${bev}의 양이 더 많은 사람은 ${names[ansIdx - 1]}이다.`
        };
      } else if (sc === 'bag') {
        const names = R.sample(['민정', '가희', '현우', '유진', '도윤', '지아', '준서', '채원'], 2);
        const item = R.pick(['가방', '상자', '수박', '소포']);
        const ansIdx = val1 > val2 ? 1 : 2;
        return {
          question: `${names[0]}이의 ${item} 무게는 $${v1Tex}\\text{ kg}$이고, ${names[1]}이의 ${item} 무게는 $${v2Tex}\\text{ kg}$입니다. 누구의 ${item}이 더 무거운지 고르세요.\n① ${names[0]}   ② ${names[1]}`,
          figure: {
            tool: 'drawFracDiagramE167H',
            input: { mode: 'twoGrid', items: [`${names[0]}: ${v1Fig} kg`, `${names[1]}: ${v2Fig} kg`], rounded: true }
          },
          answer: ansIdx,
          solution: `$${fTex} = ${Number(fVal.toFixed(3))}$이므로 ${names[ansIdx - 1]}이의 ${item}이 더 무겁다.`
        };
      } else {
        const places = R.sample(['병원', '우체국', '도서관', '박물관', '소방서', '주민센터'], 2);
        const ansIdx = val1 > val2 ? 1 : 2;
        return {
          question: `집에서 ${places[0]}까지의 거리는 $${v1Tex}\\text{ km}$이고, 집에서 ${places[1]}까지의 거리는 $${v2Tex}\\text{ km}$입니다. ${places[0]}${H.josa(places[0], '과와')} ${places[1]} 중 집에서 더 먼 곳은 어디인지 고르세요.\n① ${places[0]}   ② ${places[1]}`,
          figure: {
            tool: 'drawFracDiagramE167H',
            input: { mode: 'twoGrid', items: [`${places[0]}: ${v1Fig} km`, `${places[1]}: ${v2Fig} km`], rounded: true }
          },
          answer: ansIdx,
          solution: `$${fTex} = ${Number(fVal.toFixed(3))}$이므로 집에서 더 먼 곳은 ${places[ansIdx - 1]}이다.`
        };
      }
    }
  });

  // 묶음 3-A / 묶음 19-A (문항 11, 40, 4단계): 세 갈래 길 중 가장 가까운 길 찾기
  T.push({
    id: 'w51203',
    name: '세 갈래 길 중 가장 가까운 길 찾기',
    pages: [11, 40],
    level: 4,
    gen(R) {
      const person = R.pick(['선미', '민수', '지호', '수빈', '하윤', '도현']);
      const dest = R.pick(['학교', '도서관', '공원', '수영장']);
      const w = R.int(1, 2);
      const cands = [
        { d: 8, n: 4, v: 0.5 }, { d: 8, n: 5, v: 0.625 }, { d: 8, n: 3, v: 0.375 },
        { d: 20, n: 9, v: 0.45 }, { d: 20, n: 11, v: 0.55 }, { d: 20, n: 13, v: 0.65 },
        { d: 25, n: 12, v: 0.48 }, { d: 25, n: 13, v: 0.52 }, { d: 25, n: 14, v: 0.56 }, { d: 25, n: 16, v: 0.64 },
        { d: 50, n: 27, v: 0.54 }, { d: 50, n: 29, v: 0.58 }
      ];
      let f1, f2;
      while (true) {
        const pair = R.sample(cands, 2);
        if (Math.abs(pair[0].v - pair[1].v) > 0.015) {
          f1 = pair[0]; f2 = pair[1]; break;
        }
      }
      let decPart = Number((R.int(35, 68) / 100).toFixed(2));
      while (Math.abs(decPart - f1.v) < 0.015 || Math.abs(decPart - f2.v) < 0.015) {
        decPart = Number((decPart + 0.03).toFixed(2));
      }
      const items = R.shuffle([
        { fig: `${w} ${f1.n}/${f1.d} km`, tex: `${w}\\frac{${f1.n}}{${f1.d}}`, val: w + f1.v },
        { fig: `${(w + decPart).toFixed(2)} km`, tex: `${(w + decPart).toFixed(2)}`, val: w + decPart },
        { fig: `${w} ${f2.n}/${f2.d} km`, tex: `${w}\\frac{${f2.n}}{${f2.d}}`, val: w + f2.v }
      ]);
      const labels = ['가', '나', '다'];
      let minIdx = 0;
      for (let i = 1; i < 3; i++) if (items[i].val < items[minIdx].val) minIdx = i;

      return {
        question: `${person}네 집에서 ${dest}까지 가는 길을 나타낸 그림입니다. 어느 길로 가는 것이 가장 가까운지 고르세요.\n① 가   ② 나   ③ 다`,
        figure: {
          tool: 'drawThreePathsW512',
          input: {
            leftName: `${person}네 집`,
            rightName: dest,
            paths: [
              { label: '가', dist: items[0].fig },
              { label: '나', dist: items[1].fig },
              { label: '다', dist: items[2].fig }
            ]
          }
        },
        answer: minIdx + 1,
        solution: `세 길의 거리를 소수로 나타내면 가: $${Number(items[0].val.toFixed(3))}\\text{ km}$, 나: $${Number(items[1].val.toFixed(3))}\\text{ km}$, 다: $${Number(items[2].val.toFixed(3))}\\text{ km}$이므로 ${labels[minIdx]} 길로 가는 것이 가장 가깝다.`
      };
    }
  });

  // 묶음 3-B / 묶음 19-B (문항 12, 41, 4단계): 세 사람의 양을 비교하여 큰 순서대로 나열하기
  T.push({
    id: 'w51204',
    name: '세 수의 크기를 비교하여 차례로 나열하기 (문장제)',
    pages: [12, 41],
    level: 4,
    gen(R) {
      const sc = R.pick(['paper', 'ribbon']);
      const names = R.sample(['여진', '정은', '지현', '진수', '상우', '은규', '도윤', '서아', '하준'], 3);
      const w = sc === 'paper' ? R.int(2, 4) : 0;
      const pool = [
        { d: 5, n: 4, v: 0.8 }, { d: 5, n: 3, v: 0.6 },
        { d: 8, n: 7, v: 0.875 }, { d: 8, n: 5, v: 0.625 },
        { d: 20, n: 17, v: 0.85 }, { d: 20, n: 13, v: 0.65 },
        { d: 25, n: 22, v: 0.88 }, { d: 25, n: 19, v: 0.76 }, { d: 25, n: 7, v: 0.28 }, { d: 25, n: 18, v: 0.72 }
      ];
      let f1, f2;
      while (true) {
        const p = R.sample(pool, 2);
        if (p[0].d !== p[1].d && Math.abs(p[0].v - p[1].v) > 0.01) {
          f1 = p[0]; f2 = p[1]; break;
        }
      }
      let decPart = R.pick([0.6, 0.7, 0.75, 0.8, 0.82, 0.9]);
      while (Math.abs(decPart - f1.v) < 0.01 || Math.abs(decPart - f2.v) < 0.01) {
        decPart = Number((decPart + 0.03).toFixed(2));
      }
      const makeFracTex = (f) => w > 0 ? `${w}\\frac{${f.n}}{${f.d}}` : `\\frac{${f.n}}{${f.d}}`;
      const makeFracFig = (f) => w > 0 ? `${w} ${f.n}/${f.d}` : `${f.n}/${f.d}`;
      const decStr = Number((w + decPart).toFixed(2)).toString();

      const rawVals = R.shuffle([
        { tex: makeFracTex(f1), fig: makeFracFig(f1), val: w + f1.v },
        { tex: decStr, fig: decStr, val: w + decPart },
        { tex: makeFracTex(f2), fig: makeFracFig(f2), val: w + f2.v }
      ]);
      const people = [0, 1, 2].map(i => ({ name: names[i], ...rawVals[i] }));
      const sorted = people.slice().sort((a, b) => b.val - a.val);
      const correct = `${sorted[0].name}, ${sorted[1].name}, ${sorted[2].name}`;

      const perms = [
        [0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]
      ].map(p => `${people[p[0]].name}, ${people[p[1]].name}, ${people[p[2]].name}`);
      const wrongs = perms.filter(s => s !== correct);
      const ch = H.choices(R, correct, wrongs);

      const unit = sc === 'paper' ? 'kg' : 'm';
      const qText = sc === 'paper'
        ? `헌 종이를 ${people[0].name}이는 $${people[0].tex}\\text{ kg}$, ${people[1].name}이는 $${people[1].tex}\\text{ kg}$, ${people[2].name}이는 $${people[2].tex}\\text{ kg}$ 모았습니다. 많이 모은 사람부터 차례로 이름을 바르게 나열한 것을 고르세요.`
        : `${people[0].name}${H.josa(people[0].name, '은는')} 끈을 $${people[0].tex}\\text{ m}$, ${people[1].name}${H.josa(people[1].name, '은는')} 끈을 $${people[1].tex}\\text{ m}$, ${people[2].name}${H.josa(people[2].name, '은는')} 끈을 $${people[2].tex}\\text{ m}$ 가지고 있습니다. 가지고 있는 끈의 길이가 긴 사람부터 차례로 이름을 바르게 나열한 것을 고르세요.`;

      return {
        question: qText,
        figure: {
          tool: 'drawFracDiagramE167H',
          input: {
            mode: 'box',
            boxed: true,
            rounded: true,
            cols: 3,
            lines: people.map(p => `${p.name}: ${p.fig} ${unit}`)
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `소수로 나타내면 ${people[0].name}: $${Number(people[0].val.toFixed(3))}\\text{ ${unit}}$, ${people[1].name}: $${Number(people[1].val.toFixed(3))}\\text{ ${unit}}$, ${people[2].name}: $${Number(people[2].val.toFixed(3))}\\text{ ${unit}}$이므로 큰 순서대로 나열하면 ${correct}이다.`
      };
    }
  });

  // 묶음 4 (문항 13, 14, 4단계): 부등식을 만족하는 가장 작은/큰 소수 구하기
  T.push({
    id: 'w51205',
    name: '부등식을 만족하는 가장 작은 또는 가장 큰 소수 구하기',
    pages: [13, 14],
    level: 4,
    gen(R) {
      const isTwoPlace = R.int(0, 1) === 0;
      if (isTwoPlace) {
        const w = R.int(1, 5);
        const den = R.pick([4, 20, 25, 50]);
        const validNums = [];
        for (let i = 1; i < den; i++) {
          if (H.gcd(i, den) === 1 && (i * 100) % den === 0 && (i * 10) % den !== 0) validNums.push(i);
        }
        const num = R.pick(validNums);
        const fVal = Number((w + num / den).toFixed(2));
        const isGreater = R.int(0, 1) === 0;
        const ans = Number((isGreater ? fVal + 0.01 : fVal - 0.01).toFixed(2));
        const eqStr = isGreater ? `${w} ${num}/${den} < [□]` : `[□] < ${w} ${num}/${den}`;
        const askStr = isGreater ? '가장 작은 소수 두 자리 수' : '가장 큰 소수 두 자리 수';

        return {
          question: `□ 안에 들어갈 수 있는 수 중에서 ${askStr}를 구하세요.`,
          figure: {
            tool: 'drawFracDiagramE167H',
            input: { mode: 'box', boxed: true, rounded: true, lines: [eqStr] }
          },
          answer: ans,
          solution: `$${w}\\frac{${num}}{${den}} = ${fVal}$이므로 □ 안에 들어갈 수 있는 수 중에서 ${askStr}는 $${ans}$이다.`
        };
      } else {
        const den = R.pick([8, 40, 125, 250]);
        const validNums = [];
        for (let i = 1; i < den; i++) {
          if (H.gcd(i, den) === 1 && (i * 1000) % den === 0 && (i * 100) % den !== 0) validNums.push(i);
        }
        const num = R.pick(validNums);
        const fVal = Number((num / den).toFixed(3));
        const isLess = R.int(0, 1) === 0;
        const ans = Number((isLess ? fVal - 0.001 : fVal + 0.001).toFixed(3));
        const eqStr = isLess ? `[□] < ${num}/${den}` : `${num}/${den} < [□]`;
        const askStr = isLess ? '가장 큰 소수 세 자리 수' : '가장 작은 소수 세 자리 수';

        return {
          question: `□ 안에 들어갈 수 있는 수 중에서 ${askStr}를 구하세요.`,
          figure: {
            tool: 'drawFracDiagramE167H',
            input: { mode: 'box', boxed: true, rounded: true, lines: [eqStr] }
          },
          answer: ans,
          solution: `$\\frac{${num}}{${den}} = ${fVal}$이므로 □ 안에 들어갈 수 있는 수 중에서 ${askStr}는 $${ans}$이다.`
        };
      }
    }
  });

  // 묶음 5 (문항 15, 16, 4단계): 크기가 같은 분수 찾기
  T.push({
    id: 'w51206',
    name: '크기가 같은 분수 찾기',
    pages: [15, 16],
    level: 4,
    gen(R) {
      const basePool = [
        [1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5],
        [5, 6], [3, 7], [3, 8], [5, 8], [7, 8], [4, 9], [5, 9], [7, 10], [5, 11]
      ];
      const picked = R.sample(basePool, 3);
      const m1 = R.sample([2, 3, 4, 5, 6, 7, 8, 9, 11, 12], 3);
      const m2 = m1.map(m => {
        const pool = [2, 3, 4, 5, 6, 7, 8, 9, 11, 12].filter(x => x !== m);
        return R.pick(pool);
      });

      const leftList = picked.map((p, i) => ({
        n: p[0] * (R.int(0, 1) === 0 ? 1 : m1[i]),
        d: p[1] * 1
      }));
      // Ensure left fractions use either base or multiplied
      for (let i = 0; i < 3; i++) {
        const useMul = R.int(0, 1) === 0;
        leftList[i] = {
          n: picked[i][0] * (useMul ? m1[i] : 1),
          d: picked[i][1] * (useMul ? m1[i] : 1)
        };
      }
      const rightRaw = [0, 1, 2].map(i => ({
        origIdx: i,
        n: picked[i][0] * m2[i],
        d: picked[i][1] * m2[i]
      }));
      const rightList = R.shuffle(rightRaw);
      const korLabels = ['가', '나', '다'];

      const ansMap = [0, 1, 2].map(i => {
        const rIdx = rightList.findIndex(r => r.origIdx === i);
        return `(1) ${korLabels[0]} (2) ${korLabels[1]} (3) ${korLabels[2]}`;
      });
      const rFor0 = korLabels[rightList.findIndex(r => r.origIdx === 0)];
      const rFor1 = korLabels[rightList.findIndex(r => r.origIdx === 1)];
      const rFor2 = korLabels[rightList.findIndex(r => r.origIdx === 2)];
      const correct = `(1) ${rFor0}, (2) ${rFor1}, (3) ${rFor2}`;

      const perms = [
        ['가', '나', '다'], ['가', '다', '나'], ['나', '가', '다'],
        ['나', '다', '가'], ['다', '가', '나'], ['다', '나', '가']
      ].map(p => `(1) ${p[0]}, (2) ${p[1]}, (3) ${p[2]}`);
      const wrongs = perms.filter(s => s !== correct);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `(1), (2), (3)의 분수와 크기가 같은 분수를 가, 나, 다에서 찾아 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracDiagramE167H',
          input: {
            mode: 'twoBoxes',
            topCols: 3,
            topLines: [0, 1, 2].map(i => `(${i + 1}) ${leftList[i].n}/${leftList[i].d}`),
            botLines: [0, 1, 2].map(i => `${korLabels[i]}: ${rightList[i].n}/${rightList[i].d}`)
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `기약분수로 나타내어 비교하면 (1)은 ${rFor0}, (2)는 ${rFor1}, (3)은 ${rFor2}와 크기가 같다.`
      };
    }
  });

  // 묶음 6 (문항 17, 18, 3단계): 약분하여 나타낼 수 있는 분수 / 없는 분수
  T.push({
    id: 'w51207',
    name: '약분하여 나타낼 수 있는 분수 찾기',
    pages: [17, 18],
    level: 3,
    gen(R) {
      const bases = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 7], [5, 6]];
      const [bn, bd] = R.pick(bases);
      const multSet = R.pick([
        [2, 3, 4, 6, 12],
        [2, 3, 6, 9, 18],
        [2, 4, 5, 10, 20],
        [2, 3, 5, 6, 15],
        [2, 4, 6, 8, 24]
      ]);
      const M = multSet[4];
      const subMs = [1, multSet[0], multSet[1], multSet[2], multSet[3]];
      const origN = bn * M, origD = bd * M;

      const isFindNot = R.int(0, 1) === 0;
      if (isFindNot) {
        const pickedMs = R.sample(subMs, 4);
        const wrongs = pickedMs.map(m => `$\\frac{${bn * m}}{${bd * m}}$`);
        const badM = R.pick([5, 7, 8, 9, 10, 11].filter(x => M % x !== 0));
        const badN = bn * badM + R.pick([-1, 1]);
        const badD = bd * badM;
        const correct = `$\\frac{${badN}}{${badD}}$`;

        const extraM = subMs.find(m => !pickedMs.includes(m));
        wrongs.push(`$\\frac{${bn * extraM}}{${bd * extraM}}$`);
        const ch = rawChoices(R, correct, wrongs);

        return {
          question: `$\\frac{${origN}}{${origD}}$${H.josa(origN, '을를')} 약분하여 나타낼 수 있는 분수가 아닌 것을 고르세요.`,
          figure: {
            tool: 'drawFracBoxE166H',
            input: { mode: 'fracList', items: [`${origN}/${origD}`] }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\frac{${origN}}{${origD}}$의 기약분수는 $\\frac{${bn}}{${bd}}$이므로 크기가 다른 분수는 ${correct}이다.`
        };
      } else {
        const m = R.pick(subMs);
        const correct = `$\\frac{${bn * m}}{${bd * m}}$`;
        const wrongs = [];
        for (const [wn, wd] of [[bn + 1, bd + 2], [bn * 2 + 1, bd * 3], [bn * 3 - 1, bd * 4], [bn + 2, bd * 2 + 1], [bn * 4 + 1, bd * 5], [bn + 3, bd + 4], [bn + 1, bd + 1], [bn, bd + 1], [bn * 2, bd * 2 + 1], [bn * 3, bd * 3 + 1], [bn * 2 - 1, bd * 2]]) {
          if (wn * bd !== wd * bn && wn > 0 && wn < wd) {
            wrongs.push(`$\\frac{${wn}}{${wd}}$`);
          }
        }
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `$\\frac{${origN}}{${origD}}$${H.josa(origN, '을를')} 약분하여 나타낼 수 있는 분수를 고르세요.`,
          figure: {
            tool: 'drawFracBoxE166H',
            input: { mode: 'fracList', items: [`${origN}/${origD}`] }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\frac{${origN}}{${origD}}$의 분자와 분모를 공약수 $${M / m}$${H.josa(M / m, '으로')} 나누면 ${correct}이 된다.`
        };
      }
    }
  });

  // 묶음 7 (문항 19, 20, 3단계): 기약분수 찾기 / 기약분수가 아닌 것 찾기
  T.push({
    id: 'w51208',
    name: '기약분수 찾기',
    pages: [19, 20],
    level: 3,
    gen(R) {
      const irredPool = [
        [3, 8], [5, 12], [7, 15], [8, 35], [17, 23], [7, 9], [14, 17], [13, 30],
        [11, 24], [9, 16], [13, 20], [5, 18], [7, 22], [11, 19], [4, 15]
      ];
      const redPool = [
        [21, 28], [16, 36], [15, 50], [6, 8], [10, 14], [12, 18], [14, 21],
        [9, 27], [15, 25], [18, 24], [20, 35], [12, 30], [16, 20], [24, 32]
      ];
      const findIrred = R.int(0, 1) === 0;
      if (findIrred) {
        const [cn, cd] = R.pick(irredPool);
        const correct = `$\\frac{${cn}}{${cd}}$`;
        const wrongs = R.sample(redPool, 9).map(p => `$\\frac{${p[0]}}{${p[1]}}$`);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 중 기약분수를 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `분자와 분모의 공약수가 $1$뿐인 분수는 ${correct}이다.`
        };
      } else {
        const [cn, cd] = R.pick(redPool);
        const correct = `$\\frac{${cn}}{${cd}}$`;
        const wrongs = R.sample(irredPool, 9).map(p => `$\\frac{${p[0]}}{${p[1]}}$`);
        const ch = H.choices(R, correct, wrongs);
        const g = H.gcd(cn, cd);
        return {
          question: `다음 중 기약분수가 아닌 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${correct}은 분자와 분모를 공약수 $${g}$${H.josa(g, '으로')} 더 약분할 수 있으므로 기약분수가 아니다.`
        };
      }
    }
  });

  // 묶음 8 (문항 21, 22, 3단계): 분모의 곱을 공통분모로 하여 통분하기
  T.push({
    id: 'w51209',
    name: '분모의 곱을 공통분모로 하여 통분하기',
    pages: [21, 22],
    level: 3,
    gen(R) {
      const denPairs = [[3, 7], [4, 7], [5, 8], [6, 7], [7, 9], [9, 10], [4, 9], [5, 7], [8, 9], [7, 11]];
      const [d1, d2] = R.pick(denPairs);
      const n1s = [], n2s = [];
      for (let i = 1; i < d1; i++) if (H.gcd(i, d1) === 1) n1s.push(i);
      for (let i = 1; i < d2; i++) if (H.gcd(i, d2) === 1) n2s.push(i);
      const n1 = R.pick(n1s);
      const n2 = R.pick(n2s);

      const commonD = d1 * d2;
      const newN1 = n1 * d2;
      const newN2 = n2 * d1;
      const correct = `㉠ $${newN1}$, ㉡ $${commonD}$`;
      const wrongs = [
        `㉠ $${newN2}$, ㉡ $${commonD}$`,
        `㉠ $${n1 * d1}$, ㉡ $${commonD}$`,
        `㉠ $${newN1}$, ㉡ $${d1 + d2}$`,
        `㉠ $${n1 + d2}$, ㉡ $${commonD}$`,
        `㉠ $${newN1 + d1}$, ㉡ $${commonD}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `분모의 곱을 공통분모로 하여 통분한 것입니다. ㉠과 ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracCalcE166H',
          input: {
            mode: 'commonPair',
            rows: [{ left: [n1, d1, n2, d2], right: ['[㉠]', commonD, newN2, '[㉡]'] }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `공통분모는 $${d1} \\times ${d2} = ${commonD}$이므로 ㉠은 $${n1} \\times ${d2} = ${newN1}$, ㉡은 $${commonD}$이다.`
      };
    }
  });

  // 묶음 9 (문항 23, 24, 4단계): 전체에 대한 부분의 비율을 기약분수로 나타내기
  T.push({
    id: 'w51210',
    name: '전체에 대한 부분의 분수를 기약분수로 나타내기',
    pages: [23, 24],
    level: 4,
    gen(R) {
      const name = R.pick(['봉덕', '지민', '현수', '서윤', '민재', '하은', '도윤', '수아']);
      const act = R.pick([
        { notDone: '안경을 쓰지 않은', done: '안경을 쓴', short: '안 쓴' },
        { notDone: '일기를 쓰지 않은', done: '일기를 쓴', short: '안 쓴' },
        { notDone: '자전거를 타지 않는', done: '자전거를 타는', short: '안 타는' },
        { notDone: '우유를 마시지 않은', done: '우유를 마신', short: '안 마신' }
      ]);
      const basePool = [[1, 3], [2, 3], [2, 5], [3, 5], [4, 5], [3, 7], [4, 7], [5, 7], [3, 8], [5, 8], [5, 6]];
      const [bn, bd] = R.pick(basePool);
      const mult = R.int(4, 9);
      const total = bd * mult;
      const doneCnt = bn * mult;
      const notDoneCnt = total - doneCnt;

      const correct = `$\\frac{${bn}}{${bd}}$`;
      const wrongs = [
        `$\\frac{${bd - bn}}{${bd}}$`,
        `$\\frac{${doneCnt}}{${total}}$`,
        `$\\frac{${notDoneCnt}}{${total}}$`,
        `$\\frac{${bn}}{${bd + 1}}$`,
        `$\\frac{${bn + 1}}{${bd + 2}}$`,
        `$\\frac{${Math.max(1, bn - 1)}}{${bd + 1}}$`,
        `$\\frac{${bn + 1}}{${bd + 1}}$`,
        `$\\frac{${bn}}{${bd + 2}}$`,
        `$\\frac{${bn + 2}}{${bd + 1}}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${name}${H.josa(name, '이') === '이' ? '이' : ''}네 반 학생 $${total}$명 중 ${act.notDone} 학생은 $${notDoneCnt}$명입니다. ${name}${H.josa(name, '이') === '이' ? '이' : ''}네 반에서 ${act.done} 학생은 전체 학생의 몇 분의 몇인지 기약분수로 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawFracDiagramE167H',
          input: {
            mode: 'twoGrid',
            items: [`전체: ${total}명`, `${act.short}: ${notDoneCnt}명`],
            rounded: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${act.done} 학생은 $${total} - ${notDoneCnt} = ${doneCnt}$(명)이므로 전체의 $\\frac{${doneCnt}}{${total}} = \\frac{${bn}}{${bd}}$이다.`
      };
    }
  });

  // 묶음 10 (문항 25, 26, 27, 4단계): 분모가 다른 두 분수의 크기 비교 문장제
  T.push({
    id: 'w51211',
    name: '분모가 다른 두 분수의 크기 비교 문장제',
    pages: [25, 26, 27],
    level: 4,
    gen(R) {
      const sc = R.pick(['study', 'fruit']);
      const denPairs = [[6, 15], [8, 9], [6, 8], [4, 6], [8, 12], [9, 12], [10, 15], [5, 7], [7, 9]];
      const [d1, d2] = R.pick(denPairs);
      let n1, n2;
      while (true) {
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) === 1 && H.gcd(n2, d2) === 1 && n1 * d2 !== n2 * d1) break;
      }
      const L = H.lcm(d1, d2);
      const c1 = n1 * (L / d1), c2 = n2 * (L / d2);

      if (sc === 'study') {
        const person = R.pick(['정민', '현우', '수아', '민서', '지훈', '채원']);
        const subjs = R.sample(['수학', '영어', '국어', '과학', '사회'], 2);
        const w = R.int(1, 2);
        const ansIdx = c1 > c2 ? 1 : 2;
        return {
          question: `${person}이는 ${subjs[0]} 공부를 $${w}\\frac{${n1}}{${d1}}$시간 하였고, ${subjs[1]} 공부를 $${w}\\frac{${n2}}{${d2}}$시간 하였습니다. ${subjs[0]}${H.josa(subjs[0], '과와')} ${subjs[1]} 중에서 공부를 더 많이 한 과목을 고르세요.\n① ${subjs[0]}   ② ${subjs[1]}`,
          figure: {
            tool: 'drawFracDiagramE167H',
            input: { mode: 'twoGrid', items: [`${subjs[0]}: ${w} ${n1}/${d1} 시간`, `${subjs[1]}: ${w} ${n2}/${d2} 시간`], rounded: true }
          },
          answer: ansIdx,
          solution: `$${w}\\frac{${n1}}{${d1}} = ${w}\\frac{${c1}}{${L}}$, $${w}\\frac{${n2}}{${d2}} = ${w}\\frac{${c2}}{${L}}$이므로 공부를 더 많이 한 것은 ${subjs[ansIdx - 1]}이다.`
        };
      } else {
        const fruits = R.sample(['사과', '복숭아', '배', '참외', '토마토', '감'], 2);
        const ansIdx = c1 > c2 ? 1 : 2;
        return {
          question: `${fruits[0]}의 무게는 $\\frac{${n1}}{${d1}}\\text{ kg}$이고, ${fruits[1]}의 무게는 $\\frac{${n2}}{${d2}}\\text{ kg}$입니다. ${fruits[0]}${H.josa(fruits[0], '과와')} ${fruits[1]} 중에서 어느 것이 더 무거운지 고르세요.\n① ${fruits[0]}   ② ${fruits[1]}`,
          figure: {
            tool: 'drawFracDiagramE167H',
            input: { mode: 'twoGrid', items: [`${fruits[0]}: ${n1}/${d1} kg`, `${fruits[1]}: ${n2}/${d2} kg`], rounded: true }
          },
          answer: ansIdx,
          solution: `$\\frac{${n1}}{${d1}} = \\frac{${c1}}{${L}}$, $\\frac{${n2}}{${d2}} = \\frac{${c2}}{${L}}$이므로 더 무거운 것은 ${fruits[ansIdx - 1]}이다.`
        };
      }
    }
  });

  // 묶음 11 (문항 28, 3단계): 그림을 보고 집에서 더 가까운 곳 찾기
  T.push({
    id: 'w51212',
    name: '집에서 더 가까운 곳 찾기',
    pages: [28],
    level: 3,
    gen(R) {
      const person = R.pick(['은성', '민우', '서현', '지민', '도현', '수진']);
      const places = R.sample(['병원', '우체국', '도서관', '소방서', '약국', '문구점'], 2);
      const denPairs = [[14, 10], [6, 8], [8, 12], [9, 12], [10, 15], [6, 9], [12, 16]];
      const [d1, d2] = R.pick(denPairs);
      const w = R.int(1, 3);
      let n1, n2;
      while (true) {
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) === 1 && H.gcd(n2, d2) === 1 && n1 * d2 !== n2 * d1) break;
      }
      const L = H.lcm(d1, d2);
      const c1 = n1 * (L / d1), c2 = n2 * (L / d2);
      const ansIdx = c1 < c2 ? 1 : 2;

      return {
        question: `${places[0]}${H.josa(places[0], '과와')} ${places[1]} 중 ${person}${H.josa(person, '이') === '이' ? '이' : ''}네 집에서 더 가까운 곳은 어디인지 고르세요.\n① ${places[0]}   ② ${places[1]}`,
        figure: {
          tool: 'drawTwoPlacesW512',
          input: {
            centerName: `${person}${H.josa(person, '이') === '이' ? '이' : ''}네 집`,
            leftName: places[0],
            rightName: places[1],
            leftDist: `${w} ${n1}/${d1} km`,
            rightDist: `${w} ${n2}/${d2} km`
          }
        },
        answer: ansIdx,
        solution: `$${w}\\frac{${n1}}{${d1}} = ${w}\\frac{${c1}}{${L}}$, $${w}\\frac{${n2}}{${d2}} = ${w}\\frac{${c2}}{${L}}$이므로 집에서 더 가까운 곳은 ${places[ansIdx - 1]}이다.`
      };
    }
  });

  // 묶음 12 (문항 29, 30, 4단계): 통분한 결과를 보고 원래 분수의 빈칸 구하기
  T.push({
    id: 'w51213',
    name: '통분한 결과에서 원래 분수의 분자와 분모 구하기',
    pages: [29, 30],
    level: 4,
    gen(R) {
      const denPairs = [
        [4, 6], [4, 10], [6, 8], [6, 9], [8, 12], [9, 12],
        [6, 15], [10, 15], [8, 10], [12, 16]
      ];
      const [d1, d2] = R.pick(denPairs);
      const L = H.lcm(d1, d2);
      const n1s = [], n2s = [];
      for (let i = 1; i < d1; i++) if (H.gcd(i, d1) === 1) n1s.push(i);
      for (let i = 1; i < d2; i++) if (H.gcd(i, d2) === 1) n2s.push(i);
      const n1 = R.pick(n1s);
      const n2 = R.pick(n2s);
      const c1 = n1 * (L / d1);
      const c2 = n2 * (L / d2);

      const correct = `㉠ $${n1}$, ㉡ $${d2}$`;
      const wrongs = [
        `㉠ $${n2}$, ㉡ $${d1}$`,
        `㉠ $${n1 + 1}$, ㉡ $${d2}$`,
        `㉠ $${n1}$, ㉡ $${d2 + 2}$`,
        `㉠ $${c1}$, ㉡ $${L}$`,
        `㉠ $${n1 + 2}$, ㉡ $${d2 + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `어떤 두 분수를 통분한 것입니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracCalcE166H',
          input: {
            mode: 'commonPair',
            rows: [{ left: ['[㉠]', d1, n2, '[㉡]'], right: [c1, L, c2, L] }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{㉠}{${d1}} = \\frac{${c1}}{${L}}$에서 ㉠$= ${n1}$이고, $\\frac{${n2}}{㉡} = \\frac{${c2}}{${L}}$에서 ㉡$= ${d2}$이다.`
      };
    }
  });

  // 묶음 13 (문항 31, 4단계): 5장의 숫자 카드 중 2장으로 만들 수 있는 가장 작은 진분수
  T.push({
    id: 'w51214',
    name: '5장의 숫자 카드로 만들 수 있는 가장 작은 진분수',
    pages: [31],
    level: 4,
    gen(R) {
      const askSmallest = R.int(0, 1) === 0;
      let cards, ansN, ansD;
      for (;;) {
        cards = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 5);
        const all = [];
        for (const x of cards) for (const y of cards) if (x < y) all.push([x, y]);
        all.sort((u, v) => u[0] / u[1] - v[0] / v[1]);
        const best = askSmallest ? all[0] : all[all.length - 1];
        if (all.filter(u => u[0] * best[1] === u[1] * best[0]).length === 1) { ansN = best[0]; ansD = best[1]; break; }
      }
      const sorted = cards.slice().sort((a, b) => a - b);
      const g = H.gcd(ansN, ansD);
      const correct = `$\\frac{${ansN}}{${ansD}}$`;

      const candWrongs = [];
      for (let i = 0; i < 5; i++) {
        for (let j = i + 1; j < 5; j++) {
          const n = sorted[i], d = sorted[j];
          if (n * ansD !== d * ansN) {
            candWrongs.push(`$\\frac{${n}}{${d}}$`);
          }
        }
      }
      const ch = H.choices(R, correct, candWrongs);
      const askWord = askSmallest ? '가장 작은' : '가장 큰';
      const explain = askSmallest
        ? `진분수가 가장 작으려면 분모는 가장 크고 분자는 가장 작아야 하므로`
        : `만들 수 있는 진분수를 모두 비교하면`;

      return {
        question: `$5$장의 숫자 카드 중에서 $2$장을 뽑아 만들 수 있는 진분수 중에서 ${askWord} 수를 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: { mode: 'cards', cards: cards }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${explain} ${askWord} 진분수는 ${correct}이다.`
      };
    }
  });

  // 묶음 14 (문항 32, 3단계): 3장의 숫자 카드 중 2장으로 만들 수 있는 가장 큰 진분수
  T.push({
    id: 'w51215',
    name: '3장의 숫자 카드로 만들 수 있는 가장 큰 진분수',
    pages: [32],
    level: 3,
    gen(R) {
      let cards;
      while (true) {
        cards = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 3).sort((a, b) => a - b);
        if (H.gcd(cards[0], cards[1]) === 1 && H.gcd(cards[1], cards[2]) === 1 && H.gcd(cards[0], cards[2]) === 1) break;
      }
      const askLargest = R.int(0, 1) === 0;
      const cand15 = [[cards[0], cards[1]], [cards[0], cards[2]], [cards[1], cards[2]]].sort((u, v) => u[0] / u[1] - v[0] / v[1]);
      const best15 = askLargest ? cand15[2] : cand15[0];
      const ansN = best15[0];
      const ansD = best15[1];
      const correct = `$\\frac{${ansN}}{${ansD}}$`;

      const wrongs = [
        `$\\frac{${cards[0]}}{${cards[1]}}$`,
        `$\\frac{${cards[0]}}{${cards[2]}}$`,
        `$\\frac{${cards[1]}}{${cards[2]}}$`,
        `$\\frac{${cards[2]}}{${cards[1]}}$`,
        `$\\frac{${cards[2]}}{${cards[0]}}$`,
        `$\\frac{${cards[1]}}{${cards[0]}}$`
      ].filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);
      const askWord = askLargest ? '가장 큰' : '가장 작은';

      return {
        question: `숫자 카드 $3$장 중에서 $2$장을 사용하여 만들 수 있는 진분수 중에서 ${askWord} 분수를 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: { mode: 'cards', cards: R.shuffle(cards) }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `만들 수 있는 진분수는 $\\frac{${cards[0]}}{${cards[1]}}$, $\\frac{${cards[0]}}{${cards[2]}}$, $\\frac{${cards[1]}}{${cards[2]}}$이고, 크기를 비교하면 ${askWord} 분수는 ${correct}이다.`
      };
    }
  });

  // 묶음 15 (문항 33, 34, 3단계): 분모를 10 또는 100으로 만들어 분수를 소수로 나타내기
  T.push({
    id: 'w51216',
    name: '분수를 소수로 나타내기 (빈칸 채우기)',
    pages: [33, 34],
    level: 3,
    gen(R) {
      const isMul = R.int(0, 1) === 0;
      if (isMul) {
        const cands = [
          { n: 1, d: 2, m: 5, t: 10 }, { n: 1, d: 5, m: 2, t: 10 }, { n: 2, d: 5, m: 2, t: 10 },
          { n: 3, d: 5, m: 2, t: 10 }, { n: 4, d: 5, m: 2, t: 10 },
          { n: 1, d: 4, m: 25, t: 100 }, { n: 3, d: 4, m: 25, t: 100 },
          { n: 3, d: 20, m: 5, t: 100 }, { n: 7, d: 20, m: 5, t: 100 }, { n: 9, d: 20, m: 5, t: 100 },
          { n: 6, d: 25, m: 4, t: 100 }, { n: 8, d: 25, m: 4, t: 100 }, { n: 11, d: 25, m: 4, t: 100 }
        ];
        const c = R.pick(cands);
        const a1 = c.m;
        const a2 = c.n * c.m;
        const a3 = (a2 / c.t).toString();
        const correct = `㉠ $${a1}$, ㉡ $${a2}$, ㉢ $${a3}$`;
        const wrongs = [
          `㉠ $${a1}$, ㉡ $${a2}$, ㉢ $${(a2 / (c.t * 10)).toString()}$`,
          `㉠ $${c.d}$, ㉡ $${c.n * c.d}$, ㉢ $${a3}$`,
          `㉠ $${a1}$, ㉡ $${c.n + a1}$, ㉢ $${((c.n + a1) / c.t).toString()}$`,
          `㉠ $${a1 + 1}$, ㉡ $${c.n * (a1 + 1)}$, ㉢ $${a3}$`,
          `㉠ $${a2}$, ㉡ $${a1}$, ㉢ $${a3}$`
        ];
        const ch = H.choices(R, correct, wrongs);

        return {
          question: `분수를 소수로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawFracBoxE166H',
            input: {
              mode: 'eqLines',
              lines: [`${c.n}/${c.d} = F(${c.n} × [㉠], ${c.d} × ${c.m}) = [㉡]/${c.t} = [㉢]`]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `분모와 분자에 $${a1}$${H.josa(a1, '을를')} 곱하면 $\\frac{${a2}}{${c.t}} = ${a3}$이므로 ㉠$= ${a1}$, ㉡$= ${a2}$, ㉢$= ${a3}$이다.`
        };
      } else {
        const base = R.pick([1, 2, 3, 4, 6, 7, 8, 9]);
        const div = R.pick([2, 3, 4, 5, 6, 7, 8, 9]);
        const origN = base * div;
        const origD = 10 * div;
        const a1 = div;
        const a2 = base;
        const a3 = (base / 10).toString();
        const correct = `㉠ $${a1}$, ㉡ $${a2}$, ㉢ $${a3}$`;
        const wrongs = [
          `㉠ $${a1}$, ㉡ $${a2}$, ㉢ $${(base / 100).toString()}$`,
          `㉠ $${10}$, ㉡ $${a2}$, ㉢ $${a3}$`,
          `㉠ $${a1}$, ㉡ $${a1}$, ㉢ $${(a1 / 10).toString()}$`,
          `㉠ $${a1 + 1}$, ㉡ $${a2}$, ㉢ $${a3}$`,
          `㉠ $${a2}$, ㉡ $${a1}$, ㉢ $${a3}$`
        ];
        const ch = H.choices(R, correct, wrongs);

        return {
          question: `분수를 소수로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawFracBoxE166H',
            input: {
              mode: 'eqLines',
              lines: [`${origN}/${origD} = F(${origN} ÷ [㉠], ${origD} ÷ ${div}) = [㉡]/10 = [㉢]`]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `분모와 분자를 $${a1}$${H.josa(a1, '으로')} 나누면 $\\frac{${a2}}{10} = ${a3}$이므로 ㉠$= ${a1}$, ㉡$= ${a2}$, ㉢$= ${a3}$이다.`
        };
      }
    }
  });

  // 묶음 16 (문항 35, 36, 4단계): 주어진 분수 또는 소수보다 큰 수 찾기
  T.push({
    id: 'w51217',
    name: '주어진 수보다 큰 수 찾기',
    pages: [35, 36],
    level: 4,
    gen(R) {
      const targetIsFrac = R.int(0, 1) === 0;
      const targets = [
        { tex: '\\frac{4}{5}', val: 0.8 },
        { tex: '\\frac{3}{5}', val: 0.6 },
        { tex: '\\frac{3}{4}', val: 0.75 },
        { tex: '0.6', val: 0.6 },
        { tex: '0.7', val: 0.7 },
        { tex: '0.75', val: 0.75 },
        { tex: '0.8', val: 0.8 }
      ];
      const t = R.pick(targetIsFrac ? targets.slice(0, 3) : targets.slice(3));

      const allFracs = [
        [1, 6], [2, 5], [4, 9], [11, 20], [5, 8], [3, 5], [13, 20], [7, 10],
        [3, 4], [19, 25], [7, 9], [4, 5], [21, 25], [5, 6], [7, 8], [9, 10], [23, 25]
      ];
      const bigger = allFracs.filter(p => p[0] / p[1] > t.val + 0.005);
      const smaller = allFracs.filter(p => p[0] / p[1] < t.val - 0.005);

      const cPair = R.pick(bigger);
      const correct = `$\\frac{${cPair[0]}}{${cPair[1]}}$`;
      const wrongs = R.sample(smaller, 4).map(p => `$\\frac{${p[0]}}{${p[1]}}$`);
      const decWrong = Number((t.val - R.pick([0.04, 0.07, 0.11])).toFixed(2));
      wrongs.push(`$${decWrong}$`);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `다음 수 중에서 $${t.tex}$보다 큰 수는 어느 것인지 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${t.tex} = ${Number(t.val.toFixed(3))}$이고 각 수를 소수나 통분한 분수로 나타내어 비교하면 $${t.tex}$보다 큰 수는 ${correct}이다.`
      };
    }
  });

  // 묶음 17 (문항 37, 4단계): 분수와 소수의 크기 비교 (두 쌍)
  T.push({
    id: 'w51218',
    name: '분수와 소수의 크기 비교 (두 식)',
    pages: [37],
    level: 4,
    gen(R) {
      const pairs1 = [
        { d: '1.4', fTex: '1\\frac{1}{2}', fFig: '1 1/2', dv: 1.4, fv: 1.5 },
        { d: '1.6', fTex: '1\\frac{2}{5}', fFig: '1 2/5', dv: 1.6, fv: 1.4 },
        { d: '2.3', fTex: '2\\frac{1}{4}', fFig: '2 1/4', dv: 2.3, fv: 2.25 },
        { d: '2.5', fTex: '2\\frac{3}{5}', fFig: '2 3/5', dv: 2.5, fv: 2.6 },
        { d: '1.75', fTex: '1\\frac{3}{4}', fFig: '1 3/4', dv: 1.75, fv: 1.75 },
        { d: '3.2', fTex: '3\\frac{1}{5}', fFig: '3 1/5', dv: 3.2, fv: 3.2 }
      ];
      const pairs2 = [
        { fTex: '\\frac{3}{4}', fFig: '3/4', d: '0.7', fv: 0.75, dv: 0.7 },
        { fTex: '\\frac{2}{5}', fFig: '2/5', d: '0.45', fv: 0.4, dv: 0.45 },
        { fTex: '\\frac{5}{8}', fFig: '5/8', d: '0.6', fv: 0.625, dv: 0.6 },
        { fTex: '\\frac{7}{20}', fFig: '7/20', d: '0.38', fv: 0.35, dv: 0.38 },
        { fTex: '\\frac{4}{5}', fFig: '4/5', d: '0.8', fv: 0.8, dv: 0.8 },
        { fTex: '\\frac{9}{25}', fFig: '9/25', d: '0.35', fv: 0.36, dv: 0.35 }
      ];
      const p1 = R.pick(pairs1);
      const p2 = R.pick(pairs2);
      const s1 = p1.dv === p1.fv ? '=' : (p1.dv > p1.fv ? '>' : '<');
      const s2 = p2.fv === p2.dv ? '=' : (p2.fv > p2.dv ? '>' : '<');

      const correct = `㉠ $${s1}$, ㉡ $${s2}$`;
      const allCombs = [];
      for (const a of ['>', '=', '<']) {
        for (const b of ['>', '=', '<']) {
          const str = `㉠ $${a}$, ㉡ $${b}$`;
          if (str !== correct) allCombs.push(str);
        }
      }
      const ch = H.choices(R, correct, allCombs);

      return {
        question: `두 수의 크기를 비교하여 ㉠, ㉡ 안에 들어갈 기호를 차례로 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracDiagramE167H',
          input: {
            mode: 'box',
            boxed: true,
            rounded: true,
            align: 'left',
            lines: [
              `(1) ${p1.d} (㉠) ${p1.fFig}`,
              `(2) ${p2.fFig} (㉡) ${p2.d}`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) $${p1.fTex} = ${p1.fv}$이므로 $${p1.d} ${s1} ${p1.fTex}$이고, (2) $${p2.fTex} = ${p2.fv}$이므로 $${p2.fTex} ${s2} ${p2.d}$이다.`
      };
    }
  });

  // 묶음 18 (문항 38, 39, 3단계): 세 분수의 크기를 비교하여 큰 수부터 차례로 나열하기
  T.push({
    id: 'w51219',
    name: '세 분수의 크기를 비교하여 큰 수부터 나열하기',
    pages: [38, 39],
    level: 3,
    gen(R) {
      const sets = [
        [[7, 18], [5, 12], [1, 4]],
        [[2, 3], [4, 5], [7, 10]],
        [[3, 4], [5, 6], [7, 12]],
        [[2, 5], [1, 2], [7, 15]],
        [[5, 8], [3, 4], [11, 16]],
        [[4, 9], [1, 3], [7, 18]],
        [[3, 5], [2, 3], [8, 15]],
        [[5, 6], [7, 9], [13, 18]],
        [[3, 8], [1, 2], [5, 12]],
        [[3, 10], [2, 5], [1, 2]]
      ];
      const raw = R.shuffle(R.pick(sets));
      const sorted = raw.slice().sort((a, b) => (b[0] / b[1]) - (a[0] / a[1]));
      const fmt = (arr) => arr.map(p => `$\\frac{${p[0]}}{${p[1]}}$`).join(', ');
      const correct = fmt(sorted);

      const perms = [
        [0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]
      ].map(idx => fmt([raw[idx[0]], raw[idx[1]], raw[idx[2]]]));
      const wrongs = perms.filter(s => s !== correct);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `세 분수의 크기를 비교하여 큰 수부터 차례로 바르게 나열한 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: { mode: 'fracList', items: raw.map(p => `${p[0]}/${p[1]}`) }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `세 분수를 통분하여 크기를 비교하면 큰 수부터 차례로 ${correct}이다.`
      };
    }
  });

  // 묶음 20 (문항 42, 43, 3단계): 등분 원 그림을 보고 크기가 같은 두 분수 찾기
  T.push({
    id: 'w51220',
    name: '원 그림을 보고 크기가 같은 분수 찾기',
    pages: [42, 43],
    level: 3,
    gen(R) {
      const sets = [
        { eq1: [1, 2], eq2: [3, 6], diff: [2, 5] },
        { eq1: [1, 3], eq2: [2, 6], diff: [3, 5] },
        { eq1: [2, 3], eq2: [6, 9], diff: [4, 5] },
        { eq1: [2, 3], eq2: [4, 6], diff: [3, 4] },
        { eq1: [1, 4], eq2: [2, 8], diff: [2, 5] },
        { eq1: [3, 4], eq2: [6, 8], diff: [3, 5] },
        { eq1: [2, 5], eq2: [4, 10], diff: [3, 5] },
        { eq1: [3, 5], eq2: [6, 10], diff: [4, 10] },
        { eq1: [4, 5], eq2: [8, 10], diff: [5, 8] }
      ];
      const s = R.pick(sets);
      const colors = ['분홍', '파랑', '초록', '주황'];
      const col = R.pick(colors);
      const itemsRaw = R.shuffle([s.eq1, s.diff, s.eq2]);
      const circleItems = itemsRaw.map(p => ({
        parts: p[1],
        shaded: p[0],
        labelFrac: `${p[0]}/${p[1]}`,
        fracPos: 'below',
        color: col
      }));

      const correct = `㉠ $\\frac{${s.eq1[0]}}{${s.eq1[1]}}$, ㉡ $\\frac{${s.eq2[0]}}{${s.eq2[1]}}$`;
      const allPairs = [
        [s.eq1, s.diff], [s.diff, s.eq1], [s.diff, s.eq2],
        [s.eq2, s.diff], [s.eq2, s.eq1]
      ].map(pair => `㉠ $\\frac{${pair[0][0]}}{${pair[0][1]}}$, ㉡ $\\frac{${pair[1][0]}}{${pair[1][1]}}$`);
      const ch = H.choices(R, correct, allPairs);

      return {
        question: `그림을 보고 크기가 같은 두 분수를 찾아 ㉠, ㉡에 알맞은 분수를 차례로 짝 지은 것을 고르세요. (단, 분자가 작은 분수를 ㉠에 씁니다.)`,
        figure: {
          tool: 'drawFracVisualE164H',
          input: { mode: 'circles', items: circleItems }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `색칠한 부분의 크기를 비교하면 $\\frac{${s.eq1[0]}}{${s.eq1[1]}}$과 $\\frac{${s.eq2[0]}}{${s.eq2[1]}}$의 크기가 같다.`
      };
    }
  });

  // 묶음 21-A (문항 44, 4단계): 왼쪽의 분수와 크기가 같은 분수를 모두 고르기
  T.push({
    id: 'w51221',
    name: '주어진 분수와 크기가 같은 분수 모두 고르기',
    pages: [44],
    level: 4,
    gen(R) {
      const bases = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7], [5, 8]];
      const [bn, bd] = R.pick(bases);
      const eqMults = R.sample([2, 3, 4, 5, 6, 7], 2);
      const neqMults = R.sample([2, 3, 4, 5, 6, 7].filter(m => !eqMults.includes(m)), 2);

      const eq1 = [bn * eqMults[0], bd * eqMults[0]];
      const eq2 = [bn * eqMults[1], bd * eqMults[1]];
      const neq1 = [bn * neqMults[0] + 1, bd * neqMults[0]];
      const neq2 = [bn * neqMults[1], bd * neqMults[1] + 2];

      const pool = R.shuffle([
        { p: eq1, isEq: true },
        { p: eq2, isEq: true },
        { p: neq1, isEq: false },
        { p: neq2, isEq: false }
      ]);

      const eqInOrder = pool.filter(x => x.isEq).map(x => x.p);
      const fmtPair = (a, b) => `$\\frac{${a[0]}}{${a[1]}}$, $\\frac{${b[0]}}{${b[1]}}$`;
      const correct = fmtPair(eqInOrder[0], eqInOrder[1]);

      const wrongs = [];
      for (let i = 0; i < 4; i++) {
        for (let j = i + 1; j < 4; j++) {
          const str = fmtPair(pool[i].p, pool[j].p);
          if (str !== correct) wrongs.push(str);
        }
      }
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `왼쪽의 분수와 크기가 같은 분수를 모두 고른 것은 어느 것인지 고르세요.`,
        figure: {
          tool: 'drawFracDiagramE164H',
          input: {
            mode: 'box',
            splitBoxes: {
              left: `${bn}/${bd}`,
              right: pool.map(x => `${x.p[0]}/${x.p[1]}`),
              arrow: true,
              leftShaded: true
            }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${bn}}{${bd}}$의 분자와 분모에 같은 수를 곱하여 만들 수 있는 분수는 ${correct}이다.`
      };
    }
  });

  // 묶음 21-B (문항 45, 4단계): 주어진 분수와 크기가 다른 분수 찾기
  T.push({
    id: 'w51222',
    name: '주어진 분수와 크기가 다른 분수 찾기',
    pages: [45],
    level: 4,
    gen(R) {
      const bases = [[2, 7], [3, 7], [4, 9], [5, 9], [3, 11], [5, 11], [7, 11], [5, 12], [7, 12], [4, 13]];
      const [bn, bd] = R.pick(bases);
      const mults = R.sample([2, 3, 4, 5, 6, 7, 8, 9, 10], 6);
      const wrongM = mults[0];
      const badN = bn * wrongM;
      const badD = bd * (wrongM + 1);
      const correct = `$\\frac{${badN}}{${badD}}$`;
      const wrongs = mults.slice(1).map(m => `$\\frac{${bn * m}}{${bd * m}}$`);
      const ch = rawChoices(R, correct, wrongs);

      return {
        question: `$\\frac{${bn}}{${bd}}$${H.josa(bn, '과와')} 크기가 다른 분수는 어느 것인지 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${bn}}{${bd}}$의 분자와 분모에 $${wrongM}$${H.josa(wrongM, '을를')} 곱하면 $\\frac{${bn * wrongM}}{${bd * wrongM}}$이므로 ${correct}은 크기가 다르다.`
      };
    }
  });

  // 묶음 22 (문항 46, 2단계): 두 자리 수 분수를 기약분수로 나타내기
  T.push({
    id: 'w51223',
    name: '기약분수로 나타내기 (2단계)',
    pages: [46],
    level: 2,
    gen(R) {
      const bases = [[1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [2, 7], [3, 7], [4, 7], [5, 7], [3, 8], [5, 8], [4, 9]];
      const [bn, bd] = R.pick(bases);
      const g = R.int(3, 9);
      const origN = bn * g, origD = bd * g;
      const correct = `$\\frac{${bn}}{${bd}}$`;
      const wrongs = [
        `$\\frac{${bn + 1}}{${bd + 1}}$`,
        `$\\frac{${bn}}{${bd + 1}}$`,
        `$\\frac{${Math.max(1, bn - 1)}}{${bd}}$`,
        `$\\frac{${bn + 1}}{${bd + 2}}$`,
        `$\\frac{${bn + 2}}{${bd + 3}}$`,
        `$\\frac{${bd - bn}}{${bd + 1}}$`,
        `$\\frac{${bn + 2}}{${bd + 1}}$`,
        `$\\frac{${bn}}{${bd + 3}}$`,
        `$\\frac{${bn + 1}}{${bd}}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `$\\frac{${origN}}{${origD}}$${H.josa(origN, '을를')} 기약분수로 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: { mode: 'fracList', items: [`${origN}/${origD}`] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `분자와 분모를 최대공약수 $${g}$${H.josa(g, '으로')} 나누면 $\\frac{${origN}}{${origD}} = \\frac{${bn}}{${bd}}$이다.`
      };
    }
  });

  // 묶음 23 (문항 47, 3단계): 큰 수의 분수를 기약분수로 나타내기
  T.push({
    id: 'w51224',
    name: '기약분수로 나타내기 (3단계)',
    pages: [47],
    level: 3,
    gen(R) {
      const bases = [[5, 12], [7, 12], [11, 12], [5, 14], [9, 14], [7, 15], [8, 15], [7, 16], [9, 16], [7, 18], [11, 18]];
      const [bn, bd] = R.pick(bases);
      const g = R.int(11, 16);
      const origN = bn * g, origD = bd * g;
      const correct = `$\\frac{${bn}}{${bd}}$`;
      const wrongs = [
        `$\\frac{${bn + 1}}{${bd}}$`,
        `$\\frac{${bn - 1}}{${bd}}$`,
        `$\\frac{${bn}}{${bd + 2}}$`,
        `$\\frac{${bn + 1}}{${bd + 2}}$`,
        `$\\frac{${bn + 2}}{${bd + 3}}$`,
        `$\\frac{${bd - bn}}{${bd}}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `$\\frac{${origN}}{${origD}}$${H.josa(origN, '을를')} 기약분수로 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: { mode: 'fracList', items: [`${origN}/${origD}`] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `분자와 분모를 최대공약수 $${g}$${H.josa(g, '으로')} 나누면 $\\frac{${origN}}{${origD}} = \\frac{${bn}}{${bd}}$이다.`
      };
    }
  });

  // 묶음 24 (문항 48, 3단계): 두 진분수의 크기 비교
  T.push({
    id: 'w51225',
    name: '두 진분수의 크기 비교',
    pages: [48],
    level: 3,
    gen(R) {
      const denPairs = [[3, 5], [4, 7], [5, 8], [6, 9], [4, 6], [6, 8], [8, 12], [5, 7], [7, 9], [6, 10]];
      const [d1, d2] = R.pick(denPairs);
      let n1, n2;
      while (true) {
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) === 1 && H.gcd(n2, d2) === 1) break;
      }
      const L = H.lcm(d1, d2);
      const c1 = n1 * (L / d1), c2 = n2 * (L / d2);
      const sign = c1 === c2 ? '=' : (c1 > c2 ? '>' : '<');

      const leftTex = `\\frac{${n1}}{${d1}}`, rightTex = `\\frac{${n2}}{${d2}}`;
      const correct = `$${leftTex} ${sign} ${rightTex}$`;
      const wrongs = ['>', '=', '<'].filter(s => s !== sign).map(s => `$${leftTex} ${s} ${rightTex}$`);
      if (sign !== '=') wrongs.push(`$${rightTex} = ${leftTex}$`);
      wrongs.push(`$${leftTex} > ${leftTex}$`, `$${rightTex} < ${rightTex}$`);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `두 분수의 크기를 바르게 비교한 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${n1}}{${d1}} = \\frac{${c1}}{${L}}$, $\\frac{${n2}}{${d2}} = \\frac{${c2}}{${L}}$이므로 $${leftTex} ${sign} ${rightTex}$이다.`
      };
    }
  });

  // 묶음 25 (문항 49, 3단계): 두 대분수의 크기 비교
  T.push({
    id: 'w51226',
    name: '두 대분수의 크기 비교',
    pages: [49],
    level: 3,
    gen(R) {
      const w = R.int(1, 4);
      const denPairs = [[15, 9], [6, 8], [8, 12], [9, 12], [10, 15], [6, 15], [12, 16], [8, 10]];
      const [d1, d2] = R.pick(denPairs);
      let n1, n2;
      while (true) {
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) === 1 && H.gcd(n2, d2) === 1) break;
      }
      const L = H.lcm(d1, d2);
      const c1 = n1 * (L / d1), c2 = n2 * (L / d2);
      const sign = c1 === c2 ? '=' : (c1 > c2 ? '>' : '<');

      const leftTex = `${w}\\frac{${n1}}{${d1}}`, rightTex = `${w}\\frac{${n2}}{${d2}}`;
      const correct = `$${leftTex} ${sign} ${rightTex}$`;
      const wrongs = ['>', '=', '<'].filter(s => s !== sign).map(s => `$${leftTex} ${s} ${rightTex}$`);
      if (sign !== '=') wrongs.push(`$${rightTex} = ${leftTex}$`);
      wrongs.push(`$${leftTex} > ${leftTex}$`, `$${rightTex} < ${rightTex}$`);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `두 분수의 크기를 바르게 비교한 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${leftTex} = ${w}\\frac{${c1}}{${L}}$, $${rightTex} = ${w}\\frac{${c2}}{${L}}$이므로 $${leftTex} ${sign} ${rightTex}$이다.`
      };
    }
  });

  // 묶음 26 (문항 50, 3단계): 진분수와 소수의 크기 비교
  T.push({
    id: 'w51227',
    name: '진분수와 소수의 크기 비교',
    pages: [50],
    level: 3,
    gen(R) {
      const den = R.pick([4, 5, 8, 20, 25, 50]);
      const nums = [];
      for (let i = 1; i < den; i++) if (H.gcd(i, den) === 1) nums.push(i);
      const num = R.pick(nums);
      const fVal = num / den;
      const mode = R.pick(['<', '>', '=']);
      let dVal;
      if (mode === '=') {
        dVal = fVal;
      } else {
        const delta = R.pick([0.01, 0.02, 0.03]);
        dVal = mode === '<' ? fVal + delta : fVal - delta;
        if (dVal <= 0 || dVal >= 1) dVal = fVal + (mode === '<' ? 0.01 : -0.01);
      }
      const dStr = Number(dVal.toFixed(3)).toString();
      const fTex = `\\frac{${num}}{${den}}`;
      const fFig = `${num}/${den}`;
      const sign = Math.abs(fVal - Number(dStr)) < 1e-9 ? '=' : (fVal > Number(dStr) ? '>' : '<');

      const correct = `$${fTex} ${sign} ${dStr}$`;
      const wrongs = ['>', '=', '<'].filter(s => s !== sign).map(s => `$${fTex} ${s} ${dStr}$`);
      if (sign !== '=') wrongs.push(`$${dStr} = ${fTex}$`);
      wrongs.push(`$${fTex} > ${fTex}$`, `$${dStr} < ${dStr}$`);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `두 수의 크기를 바르게 비교한 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${fTex} = ${Number(fVal.toFixed(3))}$이므로 $${fTex} ${sign} ${dStr}$이다.`
      };
    }
  });

  return {
    unit: 'w512',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      const r = H.norm(t.gen(H.rng(seed)));
      if (r.figure && r.figure.tool === 'drawFracBoxE166H' && r.figure.input && r.figure.input.lines) r.figure.input.lines = r.figure.input.lines.map(fixEq);
      return r;
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w512',e)}}
