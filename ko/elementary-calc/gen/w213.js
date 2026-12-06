// ---- w213
if(!CALLS['w213']){CALLS['w213']=1;try{
/**
 * drawSubMethodw213(input) : 길이의 차를 막대(m, cm)와 가로식·세로식으로 알아보는 그림을 그린다.
 * input: { aM: number, aCm: number, bM: number, bCm: number }
 * 예시: { "aM": 2, "aCm": 50, "bM": 1, "bCm": 20 }
 */
function drawSubMethodw213(input) {
  const aM = input.aM, aCm = input.aCm, bM = input.bM, bCm = input.bCm;
  const W = 340, H = 215;
  const mUnit = Math.min(72, Math.floor(180 / Math.max(aM, 2)));
  const aMW = aM * mUnit, bMW = bM * mUnit;
  const cmUnit = Math.min(18, Math.floor(105 / Math.max(aCm / 10, 4)));
  const aCW = (aCm / 10) * cmUnit, bCW = (bCm / 10) * cmUnit;
  const xM = 16, xC = 218;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  // 위쪽 호 + 라벨 (aM m, aCm cm)
  s += `<path d="M ${xM} 24 Q ${xM + aMW / 2} 10 ${xM + aMW} 24" fill="none" stroke="#ED764B" stroke-width="1.3" stroke-dasharray="3,2"/>`;
  s += `<rect x="${xM + aMW / 2 - 22}" y="6" width="44" height="16" fill="#FFFFFF"/>`;
  s += `<text x="${xM + aMW / 2}" y="19" text-anchor="middle" font-size="15" fill="#1B3A5B" font-family="sans-serif">${aM} m</text>`;
  s += `<path d="M ${xC} 24 Q ${xC + aCW / 2} 10 ${xC + aCW} 24" fill="none" stroke="#ED764B" stroke-width="1.3" stroke-dasharray="3,2"/>`;
  s += `<rect x="${xC + aCW / 2 - 28}" y="6" width="56" height="16" fill="#FFFFFF"/>`;
  s += `<text x="${xC + aCW / 2}" y="19" text-anchor="middle" font-size="15" fill="#1B3A5B" font-family="sans-serif">${aCm} cm</text>`;
  // 첫째 줄 막대 (aM, aCm)
  for (let i = 0; i < aM; i++) {
    s += `<rect x="${xM + i * mUnit}" y="27" width="${mUnit}" height="15" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.3"/>`;
  }
  for (let i = 0; i < aCm / 10; i++) {
    s += `<rect x="${xC + i * cmUnit}" y="27" width="${cmUnit}" height="15" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.3"/>`;
  }
  // 둘째 줄 막대 (bM, bCm)
  for (let i = 0; i < bM; i++) {
    s += `<rect x="${xM + i * mUnit}" y="50" width="${mUnit}" height="15" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.3"/>`;
  }
  for (let i = 0; i < bCm / 10; i++) {
    s += `<rect x="${xC + i * cmUnit}" y="50" width="${cmUnit}" height="15" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.3"/>`;
  }
  // 점선 비교선
  s += `<line x1="${xM + bMW}" y1="27" x2="${xM + bMW}" y2="65" stroke="#E2553A" stroke-width="1.3" stroke-dasharray="3,2"/>`;
  s += `<line x1="${xC + bCW}" y1="27" x2="${xC + bCW}" y2="65" stroke="#E2553A" stroke-width="1.3" stroke-dasharray="3,2"/>`;
  // 아래쪽 호 + 라벨 (bM m, bCm cm)
  s += `<path d="M ${xM} 68 Q ${xM + bMW / 2} 82 ${xM + bMW} 68" fill="none" stroke="#ED764B" stroke-width="1.3" stroke-dasharray="3,2"/>`;
  s += `<rect x="${xM + bMW / 2 - 22}" y="72" width="44" height="16" fill="#FFFFFF"/>`;
  s += `<text x="${xM + bMW / 2}" y="86" text-anchor="middle" font-size="15" fill="#1B3A5B" font-family="sans-serif">${bM} m</text>`;
  s += `<path d="M ${xC} 68 Q ${xC + bCW / 2} 82 ${xC + bCW} 68" fill="none" stroke="#ED764B" stroke-width="1.3" stroke-dasharray="3,2"/>`;
  s += `<rect x="${xC + bCW / 2 - 28}" y="72" width="56" height="16" fill="#FFFFFF"/>`;
  s += `<text x="${xC + bCW / 2}" y="86" text-anchor="middle" font-size="15" fill="#1B3A5B" font-family="sans-serif">${bCm} cm</text>`;
  // (1) 가로식
  s += `<text x="12" y="114" font-size="15" fill="#1B3A5B" font-family="sans-serif">(1) ${aM} m ${aCm} cm − ${bM} m ${bCm} cm =</text>`;
  s += `<rect x="218" y="96" width="26" height="24" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>`;
  s += `<text x="231" y="114" text-anchor="middle" font-size="15" fill="#1B3A5B" font-family="sans-serif">㉠</text>`;
  s += `<text x="250" y="114" font-size="15" fill="#1B3A5B" font-family="sans-serif">m</text>`;
  s += `<rect x="268" y="96" width="28" height="24" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>`;
  s += `<text x="282" y="114" text-anchor="middle" font-size="15" fill="#1B3A5B" font-family="sans-serif">㉡</text>`;
  s += `<text x="302" y="114" font-size="15" fill="#1B3A5B" font-family="sans-serif">cm</text>`;
  // (2) 세로식
  s += `<text x="12" y="150" font-size="15" fill="#1B3A5B" font-family="sans-serif">(2)</text>`;
  s += `<line x1="68" y1="132" x2="68" y2="206" stroke="#ED764B" stroke-width="1.2" stroke-dasharray="3,2"/>`;
  s += `<line x1="126" y1="132" x2="126" y2="206" stroke="#ED764B" stroke-width="1.2" stroke-dasharray="3,2"/>`;
  s += `<line x1="196" y1="132" x2="196" y2="206" stroke="#ED764B" stroke-width="1.2" stroke-dasharray="3,2"/>`;
  s += `<text x="95" y="150" text-anchor="end" font-size="16" fill="#1B3A5B" font-family="sans-serif">${aM}</text>`;
  s += `<text x="105" y="150" font-size="16" fill="#1B3A5B" font-family="sans-serif">m</text>`;
  s += `<text x="160" y="150" text-anchor="end" font-size="16" fill="#1B3A5B" font-family="sans-serif">${aCm}</text>`;
  s += `<text x="168" y="150" font-size="16" fill="#1B3A5B" font-family="sans-serif">cm</text>`;
  s += `<text x="55" y="173" text-anchor="middle" font-size="16" fill="#1B3A5B" font-family="sans-serif">−</text>`;
  s += `<text x="95" y="173" text-anchor="end" font-size="16" fill="#1B3A5B" font-family="sans-serif">${bM}</text>`;
  s += `<text x="105" y="173" font-size="16" fill="#1B3A5B" font-family="sans-serif">m</text>`;
  s += `<text x="160" y="173" text-anchor="end" font-size="16" fill="#1B3A5B" font-family="sans-serif">${bCm}</text>`;
  s += `<text x="168" y="173" font-size="16" fill="#1B3A5B" font-family="sans-serif">cm</text>`;
  s += `<line x1="45" y1="180" x2="200" y2="180" stroke="#1B3A5B" stroke-width="1.5"/>`;
  s += `<rect x="74" y="184" width="24" height="22" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>`;
  s += `<text x="86" y="201" text-anchor="middle" font-size="15" fill="#1B3A5B" font-family="sans-serif">㉢</text>`;
  s += `<text x="105" y="201" font-size="16" fill="#1B3A5B" font-family="sans-serif">m</text>`;
  s += `<rect x="136" y="184" width="26" height="22" rx="3" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>`;
  s += `<text x="149" y="201" text-anchor="middle" font-size="15" fill="#1B3A5B" font-family="sans-serif">㉣</text>`;
  s += `<text x="168" y="201" font-size="16" fill="#1B3A5B" font-family="sans-serif">cm</text>`;
  s += `</svg>`;
  return s;
}

/**
 * drawSpanTvw213(input) : 뼘으로 물건(텔레비전, 모니터, 칠판)의 가로 길이를 잰 그림을 그린다.
 * input: { target: 'tv'|'monitor'|'board', count: number }
 * 예시: { "target": "tv", "count": 7 }
 */
function drawSpanTvw213(input) {
  const target = input.target || 'tv';
  const count = input.count || 7;
  const W = 320, H = 185;
  const x0 = 40, x1 = 280, spanW = (x1 - x0) / count;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  if (target === 'board') {
    s += `<rect x="${x0}" y="16" width="${x1 - x0}" height="100" rx="4" fill="#176E5C" stroke="#1B3A5B" stroke-width="4"/>`;
    s += `<rect x="${x0 + 6}" y="22" width="${x1 - x0 - 12}" height="88" fill="#176E5C" stroke="#AEDDCF" stroke-width="1.5"/>`;
    s += `<rect x="${x0 - 4}" y="114" width="${x1 - x0 + 8}" height="7" rx="2" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.5"/>`;
  } else {
    const frameFill = target === 'tv' ? '#1B3A5B' : '#176E5C';
    s += `<rect x="${x0}" y="14" width="${x1 - x0}" height="100" rx="6" fill="#FFFFFF" stroke="${frameFill}" stroke-width="3"/>`;
    s += `<rect x="${x0 + 6}" y="20" width="${x1 - x0 - 12}" height="88" rx="3" fill="${frameFill}"/>`;
    s += `<line x1="160" y1="114" x2="160" y2="126" stroke="#1B3A5B" stroke-width="4"/>`;
    s += `<line x1="138" y1="132" x2="160" y2="125" stroke="#1B3A5B" stroke-width="3.5" stroke-linecap="round"/>`;
    s += `<line x1="182" y1="132" x2="160" y2="125" stroke="#1B3A5B" stroke-width="3.5" stroke-linecap="round"/>`;
  }
  s += `<line x1="${x0}" y1="114" x2="${x0}" y2="168" stroke="#E2553A" stroke-width="1.3" stroke-dasharray="3,2"/>`;
  s += `<line x1="${x1}" y1="114" x2="${x1}" y2="168" stroke="#E2553A" stroke-width="1.3" stroke-dasharray="3,2"/>`;
  for (let i = 0; i < count; i++) {
    const sx = x0 + i * spanW;
    const ex = sx + spanW;
    const mx = (sx + ex) / 2;
    s += `<path d="M ${sx + 1} 162 L ${mx - 4} 145 L ${mx} 138 L ${mx + 4} 145 L ${ex - 1} 162 Q ${mx} 156 ${sx + 1} 162 Z" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/>`;
    s += `<line x1="${sx}" y1="158" x2="${sx}" y2="167" stroke="#ED764B" stroke-width="1.5"/>`;
  }
  s += `<line x1="${x1}" y1="158" x2="${x1}" y2="167" stroke="#ED764B" stroke-width="1.5"/>`;
  s += `</svg>`;
  return s;
}

/**
 * drawShelfKidw213(input) : 책꽂이(칸 수와 한 칸 높이 표시)와 옆에 선 어린이 그림을 그린다.
 * input: { tiers: number, unitCm: number, name: string }
 * 예시: { "tiers": 5, "unitCm": 30, "name": "준영" }
 */
function drawShelfKidw213(input) {
  const tiers = input.tiers || 5;
  const unitCm = input.unitCm || 30;
  const name = input.name || '준영';
  const W = 280, H = 200;
  const yBot = 180, tierH = Math.floor(140 / tiers), yTop = yBot - tiers * tierH;
  const sx = 86, sw = 72;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  // 책꽂이 몸체
  s += `<rect x="${sx}" y="${yTop}" width="${sw}" height="${tiers * tierH}" fill="#D9F0E9" stroke="#176E5C" stroke-width="2.2"/>`;
  for (let i = 0; i < tiers; i++) {
    const ty = yTop + i * tierH;
    if (i > 0) {
      s += `<line x1="${sx}" y1="${ty}" x2="${sx + sw}" y2="${ty}" stroke="#176E5C" stroke-width="2.2"/>`;
    }
    const midX = sx + sw / 2;
    s += `<line x1="${midX}" y1="${ty}" x2="${midX}" y2="${ty + tierH}" stroke="#176E5C" stroke-width="1.8"/>`;
    // 책 장식
    const bH = tierH - 6;
    if (i % 2 === 0) {
      s += `<rect x="${sx + 5}" y="${ty + 4}" width="8" height="${bH}" fill="#ED764B" stroke="#1B3A5B" stroke-width="1"/>`;
      s += `<rect x="${sx + 14}" y="${ty + 6}" width="8" height="${bH - 2}" fill="#AEDDCF" stroke="#1B3A5B" stroke-width="1"/>`;
      s += `<rect x="${midX + 6}" y="${ty + 5}" width="10" height="${bH - 1}" fill="#E2553A" stroke="#1B3A5B" stroke-width="1"/>`;
    } else {
      s += `<circle cx="${sx + 18}" cy="${ty + tierH / 2}" r="${Math.min(9, tierH / 2 - 4)}" fill="#AEDDCF" stroke="#1B3A5B" stroke-width="1.2"/>`;
      s += `<rect x="${midX + 5}" y="${ty + 4}" width="8" height="${bH}" fill="#176E5C" stroke="#1B3A5B" stroke-width="1"/>`;
      s += `<rect x="${midX + 14}" y="${ty + 5}" width="9" height="${bH - 1}" fill="#ED764B" stroke="#1B3A5B" stroke-width="1"/>`;
    }
  }
  // 맨 아래 칸 높이 치수선
  const y1 = yBot - tierH, y2 = yBot;
  s += `<line x1="${sx - 12}" y1="${y1}" x2="${sx}" y2="${y1}" stroke="#E2553A" stroke-width="1.2"/>`;
  s += `<line x1="${sx - 12}" y1="${y2}" x2="${sx}" y2="${y2}" stroke="#E2553A" stroke-width="1.2"/>`;
  s += `<line x1="${sx - 7}" y1="${y1 + 2}" x2="${sx - 7}" y2="${y2 - 2}" stroke="#E2553A" stroke-width="1.5"/>`;
  s += `<polygon points="${sx - 7},${y1} ${sx - 10},${y1 + 5} ${sx - 4},${y1 + 5}" fill="#E2553A"/>`;
  s += `<polygon points="${sx - 7},${y2} ${sx - 10},${y2 - 5} ${sx - 4},${y2 - 5}" fill="#E2553A"/>`;
  s += `<text x="${sx - 14}" y="${(y1 + y2) / 2 + 5}" text-anchor="end" font-size="15" fill="#1B3A5B" font-family="sans-serif">${unitCm} cm</text>`;
  // 어린이 (높이 yTop ~ yBot 맞춤)
  const kx = 196;
  const headR = 16;
  const headCy = yTop + headR + 2;
  const bodyTop = headCy + headR + 2;
  const bodyH = Math.round((yBot - bodyTop) * 0.46);
  const legTop = bodyTop + bodyH;
  const legH = yBot - legTop - 6;
  // 다리/신발
  s += `<rect x="${kx - 11}" y="${legTop}" width="10" height="${legH}" rx="3" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<rect x="${kx + 1}" y="${legTop}" width="10" height="${legH}" rx="3" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<ellipse cx="${kx - 7}" cy="${yBot - 3}" rx="8" ry="4" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.2"/>`;
  s += `<ellipse cx="${kx + 5}" cy="${yBot - 3}" rx="8" ry="4" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.2"/>`;
  // 몸통/팔
  s += `<rect x="${kx - 13}" y="${bodyTop}" width="26" height="${bodyH}" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.6"/>`;
  s += `<line x1="${kx - 13}" y1="${bodyTop + 12}" x2="${kx + 13}" y2="${bodyTop + 12}" stroke="#176E5C" stroke-width="1.3"/>`;
  s += `<line x1="${kx - 13}" y1="${bodyTop + 24}" x2="${kx + 13}" y2="${bodyTop + 24}" stroke="#176E5C" stroke-width="1.3"/>`;
  // 머리
  s += `<circle cx="${kx}" cy="${headCy}" r="${headR}" fill="#FFFFFF" stroke="#1B3A5B" stroke-width="1.6"/>`;
  s += `<path d="M ${kx - headR} ${headCy - 2} Q ${kx} ${headCy - headR - 8} ${kx + headR} ${headCy - 2} Q ${kx} ${headCy - 8} ${kx - headR} ${headCy - 2} Z" fill="#ED764B" stroke="#1B3A5B" stroke-width="1.3"/>`;
  s += `<circle cx="${kx - 5}" cy="${headCy + 2}" r="1.7" fill="#1B3A5B"/>`;
  s += `<circle cx="${kx + 5}" cy="${headCy + 2}" r="1.7" fill="#1B3A5B"/>`;
  s += `<path d="M ${kx - 4} ${headCy + 8} Q ${kx} ${headCy + 11} ${kx + 4} ${headCy + 8}" fill="none" stroke="#1B3A5B" stroke-width="1.4"/>`;
  // 이름 및 위쪽 보조선
  s += `<line x1="${sx}" y1="${yTop}" x2="${kx + 18}" y2="${yTop}" stroke="#ED764B" stroke-width="1.2" stroke-dasharray="3,2"/>`;
  s += `<text x="${kx + 24}" y="${yBot - 2}" font-size="15" fill="#1B3A5B" font-family="sans-serif">${name}</text>`;
  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawSubMethodw213: function (input) { return drawSubMethodw213(input); },
  drawSpanTvw213: function (input) { return drawSpanTvw213(input); },
  drawShelfKidw213: function (input) { return drawShelfKidw213(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (문항 1, 2) - 4단계: 굴렁쇠가 굴러간 거리 (받아올림 있는 m, cm 합)
  T.push({
    id: 'w21301',
    name: '굴렁쇠가 굴러간 전체 거리 구하기',
    pages: [1, 2],
    level: 4,
    gen(R) {
      const name = R.pick(['진형', '수진', '지훈', '서연', '태윤', '시현', '하은', '도윤']);
      const aM = R.int(18, 35);
      const bM = R.int(12, 24);
      const aCm = R.int(22, 58);
      const bCm = R.int(105 - aCm, 94);
      const sumCm = aCm + bCm;
      const ansM = aM + bM + Math.floor(sumCm / 100);
      const ansCm = sumCm % 100;

      const correct = `${ansM}, ${ansCm}`;
      const wrongs = [
        `${aM + bM}, ${ansCm}`,
        `${ansM}, ${ansCm + 10}`,
        `${ansM - 1}, ${sumCm}`,
        `${ansM + 1}, ${ansCm}`,
        `${ansM}, ${Math.abs(aCm - bCm)}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${name}이가 운동장에서 굴렁쇠 굴리기 연습을 하였습니다. 굴렁쇠가 굴러간 거리는 몇 $\\text{m}$ 몇 $\\text{cm}$인가요? ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n㉠ $\\text{m}$ ㉡ $\\text{cm}$`,
        figure: {
          tool: 'drawSceneMapE50H',
          input: {
            mode: 'hoopPath',
            d1: `${aM} m ${aCm} cm`,
            d2: `${bM} m ${bCm} cm`,
            name: name
          }
        },
        choices,
        answer,
        solution: `$${aM}\\text{ m }${aCm}\\text{ cm}+${bM}\\text{ m }${bCm}\\text{ cm}=${ansM}\\text{ m }${ansCm}\\text{ cm}$이므로 ㉠은 $${ansM}$, ㉡은 $${ansCm}$이다.`
      };
    }
  });

  // 묶음 2 (문항 3, 4) - 3단계: 그림을 보고 길이의 차 계산 방법 알아보기
  T.push({
    id: 'w21302',
    name: '그림으로 길이의 차 계산 방법 알아보기',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const aM = R.int(2, 4);
      const bM = R.int(1, aM - 1);
      const aCm = R.int(4, 9) * 10;
      const bCm = R.int(1, aCm / 10 - 1) * 10;
      const dM = aM - bM;
      const dCm = aCm - bCm;

      const correct = `${dM}, ${dCm}, ${dM}, ${dCm}`;
      const wrongs = [
        `${aM + bM}, ${dCm}, ${aM + bM}, ${dCm}`,
        `${dM}, ${aCm + bCm}, ${dM}, ${aCm + bCm}`,
        `${dM + 1}, ${dCm}, ${dM + 1}, ${dCm}`,
        `${dM}, ${dCm + 10}, ${dM}, ${dCm + 10}`,
        `${dM}, ${bCm}, ${dM}, ${bCm}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `$${aM}\\text{ m }${aCm}\\text{ cm}-${bM}\\text{ m }${bCm}\\text{ cm}$를 계산하는 방법을 알아보려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawSubMethodw213',
          input: { aM, aCm, bM, bCm }
        },
        choices,
        answer,
        solution: `$\\text{m}$는 $\\text{m}$끼리, $\\text{cm}$는 $\\text{cm}$끼리 빼면 $${aM}\\text{ m }${aCm}\\text{ cm}-${bM}\\text{ m }${bCm}\\text{ cm}=${dM}\\text{ m }${dCm}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 3 (문항 5) - 4단계: 길이의 차 세로셈
  T.push({
    id: 'w21303',
    name: '길이의 차 세로셈 (한 자리 m)',
    pages: [5],
    level: 4,
    gen(R) {
      const aM = R.int(3, 9);
      const bM = R.int(1, aM - 1);
      const aCm = R.int(35, 98);
      const bCm = R.int(1, aCm - 10);
      const dM = aM - bM;
      const dCm = aCm - bCm;

      const correct = `${dM}, ${dCm}`;
      const wrongs = [
        `${aM + bM}, ${dCm}`,
        `${dM}, ${dCm + 10}`,
        `${dM + 1}, ${dCm}`,
        `${dM}, ${Math.max(1, dCm - 10)}`,
        `${dM}, ${dCm + 1}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `길이의 차를 구하여 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawLengthMathE50H',
          input: {
            mode: 'vertical',
            items: [{ op: '-', aM, aCm, bM, bCm, resM: '㉠', resCm: '㉡' }]
          }
        },
        choices,
        answer,
        solution: `$${aM}\\text{ m}-${bM}\\text{ m}=${dM}\\text{ m}$이고, $${aCm}\\text{ cm}-${bCm}\\text{ cm}=${dCm}\\text{ cm}$이므로 차는 $${dM}\\text{ m }${dCm}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 4 (문항 6) - 3단계: 길이의 차 세로셈
  T.push({
    id: 'w21304',
    name: '길이의 차 세로셈 (두 자리 m 포함)',
    pages: [6],
    level: 3,
    gen(R) {
      const aM = R.int(6, 15);
      const bM = R.int(2, aM - 2);
      const aCm = R.int(45, 96);
      const bCm = R.int(12, aCm - 11);
      const dM = aM - bM;
      const dCm = aCm - bCm;

      const correct = `${dM}, ${dCm}`;
      const wrongs = [
        `${aM + bM}, ${dCm}`,
        `${dM}, ${dCm + 10}`,
        `${dM - 1}, ${dCm}`,
        `${dM + 1}, ${dCm}`,
        `${dM}, ${Math.max(1, dCm - 10)}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `길이의 차를 구하여 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawLengthMathE50H',
          input: {
            mode: 'vertical',
            items: [{ op: '-', aM, aCm, bM, bCm, resM: '㉠', resCm: '㉡' }]
          }
        },
        choices,
        answer,
        solution: `$${aM}\\text{ m }${aCm}\\text{ cm}-${bM}\\text{ m }${bCm}\\text{ cm}=${dM}\\text{ m }${dCm}\\text{ cm}$이므로 ㉠은 $${dM}$, ㉡은 $${dCm}$이다.`
      };
    }
  });

  // 묶음 5 (문항 7, 8) - 3단계: 테이프 그림을 보고 사용한 색 테이프의 길이 구하기
  T.push({
    id: 'w21305',
    name: '사용한 색 테이프의 길이 구하기 (띠 그림)',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const aM = R.int(4, 9);
      const aCm = R.int(35, 96);
      const bM = R.int(1, aM - 1);
      const hasBCm = R.pick([true, false]);
      const bCm = hasBCm ? R.int(10, aCm - 12) : 0;
      const dM = aM - bM;
      const dCm = aCm - bCm;

      const topText = `${aM} m ${aCm} cm`;
      const botText = hasBCm ? `${bM} m ${bCm} cm` : `${bM} m`;
      const eqStr = hasBCm
        ? `㉠ m ㉡ cm`
        : `${aM} m ${aCm} cm − ${bM} m = ㉠ m ㉡ cm`;

      const correct = `${dM}, ${dCm}`;
      const wrongs = [
        `${aM + bM}, ${dCm}`,
        `${dM}, ${aCm + (hasBCm ? bCm : 10)}`,
        `${dM + 1}, ${dCm}`,
        `${dM}, ${Math.max(1, dCm - 10)}`,
        `${dM}, ${dCm + 10}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `길이가 $${aM}\\text{ m }${aCm}\\text{ cm}$인 색 테이프를 얼마만큼 사용했더니 ${hasBCm ? `$${bM}\\text{ m }${bCm}\\text{ cm}$` : `$${bM}\\text{ m}$`}가 남았습니다. 사용한 색 테이프의 길이는 몇 $\\text{m}$ 몇 $\\text{cm}$인지 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n㉠ $\\text{m}$ ㉡ $\\text{cm}$`,
        choices,
        answer,
        solution: `(사용한 길이)$=$(처음 길이)$-$(남은 길이)이므로 $${aM}\\text{ m }${aCm}\\text{ cm}-${hasBCm ? `${bM}\\text{ m }${bCm}\\text{ cm}` : `${bM}\\text{ m}`}=${dM}\\text{ m }${dCm}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 6-1 (문항 9) - 4단계: 두 사람의 키의 차 구하기
  T.push({
    id: 'w21306',
    name: '두 사람의 키의 차 구하기',
    pages: [9],
    level: 4,
    gen(R) {
      const adult = R.pick(['삼촌', '아버지', '외삼촌', '이모부']);
      const kid = R.pick(['보원', '지훈', '서연', '시현', '하은', '도윤']);
      const aCm = R.int(65, 92);
      const bCm = R.int(15, 48);
      const diff = aCm - bCm;

      return {
        question: `${adult}의 키는 $1\\text{ m }${aCm}\\text{ cm}$이고, ${kid}이의 키는 $1\\text{ m }${bCm}\\text{ cm}$입니다. ${adult}${H.josa(adult, '은는')} ${kid}이보다 키가 몇 $\\text{cm}$ 더 큰지 구하세요.\n□ $\\text{cm}$`,
        figure: {
          tool: 'drawSceneMapE50H',
          input: {
            mode: 'twoPeople'
          }
        },
        answer: diff,
        solution: `$1\\text{ m }${aCm}\\text{ cm}-1\\text{ m }${bCm}\\text{ cm}=${diff}\\text{ cm}$이므로 ${adult}${H.josa(adult, '은는')} ${kid}이보다 키가 $${diff}\\text{ cm}$ 더 크다.`
      };
    }
  });

  // 묶음 6-2 (문항 10) - 4단계: 남은 물건의 길이 구하기 (문장제)
  T.push({
    id: 'w21307',
    name: '잘라 쓰고 남은 길이 구하기',
    pages: [10],
    level: 4,
    gen(R) {
      const name = R.pick(['현영', '준호', '수아', '민재', '서윤', '지안']);
      const item = R.pick(['철사', '리본', '색 테이프', '털실', '끈']);
      const aM = R.int(5, 9);
      const aCm = R.int(40, 95);
      const bM = R.int(1, aM - 2);
      const bCm = R.int(12, aCm - 11);
      const dM = aM - bM;
      const dCm = aCm - bCm;

      const correct = `${dM}, ${dCm}`;
      const wrongs = [
        `${aM + bM}, ${dCm}`,
        `${dM}, ${aCm + bCm}`,
        `${dM - 1}, ${dCm}`,
        `${dM + 1}, ${dCm}`,
        `${dM}, ${dCm + 10}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${name}이는 길이가 $${aM}\\text{ m }${aCm}\\text{ cm}$인 ${item} 중에서 $${bM}\\text{ m }${bCm}\\text{ cm}$를 잘라 사용했습니다. 남은 ${item}의 길이는 몇 $\\text{m}$ 몇 $\\text{cm}$인가요? ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n㉠ $\\text{m}$ ㉡ $\\text{cm}$`,
        figure: {
          tool: 'drawLengthMathE50H',
          input: {
            mode: 'textBox',
            sub: 'tinted',
            text: `처음 ${item}: ${aM} m ${aCm} cm`
          }
        },
        choices,
        answer,
        solution: `$${aM}\\text{ m }${aCm}\\text{ cm}-${bM}\\text{ m }${bCm}\\text{ cm}=${dM}\\text{ m }${dCm}\\text{ cm}$이므로 남은 ${item}의 길이는 $${dM}\\text{ m }${dCm}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 7 (문항 11, 12) - 3단계: 어린이의 키(1 m)로 나무의 높이 어림하기
  T.push({
    id: 'w21308',
    name: '어린이의 키를 기준으로 나무의 높이 어림하기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      const name = R.pick(['수혁', '준서', '민준', '서아', '지후', '하율']);
      const units = R.int(2, 5);
      const word = R.pick(['나무의 키', '나무의 높이']);

      return {
        question: `${name}이의 키가 $1\\text{ m}$일 때 ${word}는 약 몇 $\\text{m}$인지 □ 안에 알맞은 수를 쓰세요.\n약 □ $\\text{m}$`,
        figure: {
          tool: 'drawEstimateE51H',
          input: {
            mode: 'heightCompare',
            name: name,
            treeUnits: units
          }
        },
        answer: units,
        solution: `${word}는 ${name}이의 키($1\\text{ m}$)의 약 $${units}$배이므로 약 $${units}\\text{ m}$이다.`
      };
    }
  });

  // 묶음 8 (문항 13, 14) - 3단계: 두 걸음이 1 m일 때 걸음 수로 길이 어림하기
  T.push({
    id: 'w21309',
    name: '걸음으로 화단의 길이 어림하기',
    pages: [13, 14],
    level: 3,
    gen(R) {
      const name = R.pick(['진주', '진우', '하은이', '민호', '서준이', '유나']);
      const ansM = R.int(3, 8);
      const steps = ansM * 2;
      const target = R.pick(['garden', 'lockers']);
      const placeName = target === 'garden' ? '화단의 길이' : '사물함의 길이';
      const hasSpeech = R.pick([true, false]);

      return {
        question: hasSpeech
          ? `${name}의 두 걸음이 $1\\text{ m}$라면 ${placeName}는 약 몇 $\\text{m}$인지 구하세요.\n약 □ $\\text{m}$`
          : `${placeName}를 ${name}의 걸음으로 재었더니 약 $${steps}$걸음이었습니다. ${name}의 두 걸음이 $1\\text{ m}$일 때 ${placeName}는 약 몇 $\\text{m}$인지 구하세요.\n약 □ $\\text{m}$`,
        figure: {
          tool: 'drawPeopleMeasureE51H',
          input: {
            mode: 'walkScene',
            target: target,
            steps: steps,
            unitText: '1 m',
            ...(hasSpeech ? { speech: `${placeName}를 내 걸음으로 재었더니 약 ${steps}걸음이야.` } : {}),
            name: name
          }
        },
        answer: ansM,
        solution: `두 걸음이 $1\\text{ m}$이므로 $${steps}$걸음은 약 $${ansM}\\text{ m}$이다.`
      };
    }
  });

  // 묶음 9 (문항 15, 16, 17, 18) - 3단계: 주어진 길이(5 m / 10 m)보다 더 긴 것 모두 찾기
  T.push({
    id: 'w21310',
    name: '주어진 길이보다 더 긴 것 모두 고르기',
    pages: [15, 16, 17, 18],
    level: 3,
    gen(R) {
      const refM = R.pick([5, 10]);
      const shortPool = [
        '선생님의 키',
        '어린이 두 명이 양팔을 벌린 길이',
        '피아노의 높이',
        '교실 문의 높이',
        '책장 긴 쪽의 길이',
        '식탁의 긴 쪽 길이',
        '냉장고의 높이'
      ];
      const longPool = [
        '학교 운동장 짧은 쪽의 길이',
        '10층 아파트의 높이',
        '비행기의 길이',
        '축구장 긴 쪽의 길이',
        '축구 경기장의 긴 쪽의 길이',
        '한강 다리의 길이',
        '기차의 전체 길이'
      ];

      const shorts = R.sample(shortPool, 2);
      const longs = R.sample(longPool, 2);
      const items = R.shuffle([
        { text: shorts[0], isLong: false },
        { text: shorts[1], isLong: false },
        { text: longs[0], isLong: true },
        { text: longs[1], isLong: true }
      ]);

      const labels = ['가', '나', '다', '라'];
      const lines = items.map((it, idx) => `${labels[idx]}. ${it.text}`);
      const ansLabels = items
        .map((it, idx) => (it.isLong ? labels[idx] : null))
        .filter(Boolean);
      const correct = ansLabels.join(', ');

      const allPairs = ['가, 나', '가, 다', '가, 라', '나, 다', '나, 라', '다, 라'];
      const wrongs = allPairs.filter(p => p !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `길이가 $${refM}\\text{ m}$보다 더 긴 것을 모두 찾아 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawInfoBoxE34H',
          input: { lines }
        },
        choices,
        answer,
        solution: `길이가 $${refM}\\text{ m}$보다 더 긴 것은 ${ansLabels[0]}(${items[labels.indexOf(ansLabels[0])].text})와 ${ansLabels[1]}(${items[labels.indexOf(ansLabels[1])].text})이다.`
      };
    }
  });

  // 묶음 10 (문항 19, 20) - 3단계: 실제 길이에 가까운 것 알맞게 짝짓기
  T.push({
    id: 'w21311',
    name: '물건의 실제 길이에 가까운 것 짝짓기',
    pages: [19, 20],
    level: 3,
    gen(R) {
      const pool = [
        { text: '우산의 길이', len: '1 m' },
        { text: '방문 손잡이의 높이', len: '1 m' },
        { text: '책상의 높이', len: '1 m' },
        { text: '냉장고의 높이', len: '2 m' },
        { text: '교실 문의 높이', len: '2 m' },
        { text: '옷장의 높이', len: '2 m' },
        { text: '승용차의 길이', len: '5 m' },
        { text: '교실 칠판의 가로 길이', len: '5 m' },
        { text: '버스의 길이', len: '10 m' },
        { text: '3층 건물의 높이', len: '10 m' },
        { text: '전봇대의 높이', len: '10 m' }
      ];
      const lenSet = R.sample(['1 m', '2 m', '5 m', '10 m'], 3);
      const chosen = lenSet.map(l => R.pick(pool.filter(p => p.len === l)));
      const shuffledLens = R.shuffle(lenSet);
      const labels = ['가', '나', '다'];

      const lines = [
        `(1) ${chosen[0].text}`,
        `(2) ${chosen[1].text}`,
        `가. ${shuffledLens[0]}`,
        `나. ${shuffledLens[1]}`,
        `다. ${shuffledLens[2]}`
      ];

      const ans1 = labels[shuffledLens.indexOf(chosen[0].len)];
      const ans2 = labels[shuffledLens.indexOf(chosen[1].len)];
      const correct = `(1) ${ans1}, (2) ${ans2}`;

      const allPerms = [
        '(1) 가, (2) 나',
        '(1) 가, (2) 다',
        '(1) 나, (2) 가',
        '(1) 나, (2) 다',
        '(1) 다, (2) 가',
        '(1) 다, (2) 나'
      ];
      const wrongs = allPerms.filter(p => p !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `(1), (2)의 실제 길이에 가까운 것을 찾아 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawInfoBoxE34H',
          input: { lines }
        },
        choices,
        answer,
        solution: `${chosen[0].text}는 약 $${chosen[0].len}$이므로 ${ans1}이고, ${chosen[1].text}는 약 $${chosen[1].len}$이므로 ${ans2}이다.`
      };
    }
  });

  // 묶음 11 (문항 21, 22) - 3단계: 주어진 단위 길이로 털실이나 끈의 길이 어림하기
  T.push({
    id: 'w21312',
    name: '주어진 단위 길이로 털실이나 끈의 길이 어림하기',
    pages: [21, 22],
    level: 3,
    gen(R) {
      const style = R.pick(['yarn', 'rope']);
      const itemName = style === 'yarn' ? '털실' : '끈';
      const unitM = R.pick([2, 3, 4]);
      const segments = R.int(7, 12);
      const ans = unitM * segments;

      return {
        question: `주어진 길이로 ${itemName}의 길이를 어림하였습니다. 어림한 ${itemName}의 길이는 약 몇 $\\text{m}$인지 구하세요.\n약 □ $\\text{m}$`,
        figure: {
          tool: 'drawEstimateE51H',
          input: {
            mode: 'loopMeasure',
            unitText: `${unitM} m`,
            segments: segments,
            style: style
          }
        },
        answer: ans,
        solution: `$${unitM}\\text{ m}$씩 $${segments}$번이므로 어림한 ${itemName}의 길이는 약 $${ans}\\text{ m}$이다.`
      };
    }
  });

  // 묶음 12 (문항 23, 24) - 2단계: 알맞은 길이를 골라 문장 완성하기
  T.push({
    id: 'w21313',
    name: '알맞은 길이를 골라 문장 완성하기',
    pages: [23, 24],
    level: 2,
    gen(R) {
      const items = [
        { subject: '피아노의 높이는', ans: '120 cm', pool: ['40 cm', '10 m', '120 cm', '25 m', '5 cm'] },
        { subject: '학교 운동장 긴 쪽의 길이는', ans: '100 m', pool: ['1 m', '2 m', '5 m', '10 m', '100 m'] },
        { subject: '교실 문의 높이는', ans: '2 m', pool: ['20 cm', '2 m', '15 m', '50 m', '100 m'] },
        { subject: '필통의 긴 쪽 길이는', ans: '20 cm', pool: ['2 cm', '20 cm', '2 m', '10 m', '120 cm'] },
        { subject: '어린이의 키는', ans: '130 cm', pool: ['30 cm', '130 cm', '5 m', '13 m', '100 m'] },
        { subject: '교실 칠판의 가로 길이는', ans: '4 m', pool: ['40 cm', '4 m', '20 m', '50 m', '100 m'] },
        { subject: '식탁의 높이는', ans: '75 cm', pool: ['15 cm', '75 cm', '4 m', '10 m', '75 m'] },
        { subject: '시내버스의 길이는', ans: '11 m', pool: ['80 cm', '150 cm', '2 m', '11 m', '100 m'] }
      ];
      const picked = R.pick(items);
      const shuffled = R.shuffle(picked.pool);
      const labels = ['가', '나', '다', '라', '마'];
      const boxLine = shuffled.map((v, i) => `${labels[i]}. ${v}`).join('   ');
      const ansIdx = shuffled.indexOf(picked.ans);
      const ansLabel = labels[ansIdx];

      const choices = labels.map((l, i) => `${l} (${shuffled[i]})`);
      const answer = ansIdx + 1;

      return {
        question: `알맞은 길이를 골라 문장을 완성하려고 합니다. □ 안에 들어갈 알맞은 기호를 고르세요.\n${picked.subject} 약 □입니다.`,
        figure: {
          tool: 'drawInfoBoxE34H',
          input: {
            lines: shuffled.map((v, i) => `${labels[i]}. ${v}`)
          }
        },
        choices,
        answer,
        solution: `${picked.subject} 약 $${picked.ans}$이므로 알맞은 기호는 ${ansLabel}이다.`
      };
    }
  });

  // 묶음 13 (문항 25, 26) - 3단계: 축구 골대(또는 줄넘기)의 길이로 깃발 사이의 거리 어림하기
  T.push({
    id: 'w21314',
    name: '기준 길이로 깃발 사이의 거리 어림하기',
    pages: [25, 26],
    level: 3,
    gen(R) {
      const refKind = R.pick(['goal', 'jumprope']);
      const refName = refKind === 'goal' ? '축구 골대' : '줄넘기';
      const unitM = refKind === 'goal' ? R.pick([4, 5, 6]) : R.pick([2, 3]);
      const segments = R.int(3, 6);
      const ans = unitM * segments;

      return {
        question: `어림한 ${refName}의 길이는 $${unitM}\\text{ m}$입니다. ${refName}의 길이를 이용하여 깃발 사이의 거리를 어림하면 약 몇 $\\text{m}$인지 구하세요.\n약 □ $\\text{m}$`,
        figure: {
          tool: 'drawEstimateE51H',
          input: {
            mode: 'flagDistance',
            refKind: refKind,
            segments: segments
          }
        },
        answer: ans,
        solution: `깃발 사이의 거리는 ${refName}의 길이($${unitM}\\text{ m}$)의 약 $${segments}$배이므로 약 $${ans}\\text{ m}$이다.`
      };
    }
  });

  // 묶음 14 (문항 27) - 4단계: 한 뼘의 길이로 물건의 길이 어림하기 (m, cm 변환)
  T.push({
    id: 'w21315',
    name: '뼘으로 잰 물건의 길이를 몇 m 몇 cm로 나타내기',
    pages: [27],
    level: 4,
    gen(R) {
      const name = R.pick(['주원', '서준', '하윤', '민서', '지호', '도현']);
      const targets = [
        { key: 'tv', label: '텔레비전' },
        { key: 'monitor', label: '모니터' },
        { key: 'board', label: '게시판' }
      ];
      const t = R.pick(targets);
      const pairs = [
        [15, 7], [15, 8], [15, 9],
        [14, 8], [14, 9], [16, 7],
        [16, 8], [13, 8], [13, 9]
      ];
      const [spanCm, count] = R.pick(pairs);
      const totalCm = spanCm * count;
      const ansM = Math.floor(totalCm / 100);
      const ansCm = totalCm % 100;

      const correct = `${ansM}, ${ansCm}`;
      const wrongs = [
        `${ansM}, ${ansCm + 10}`,
        `${ansM + 1}, ${ansCm}`,
        `${ansM}, ${ansCm + spanCm}`,
        `${ansM}, ${Math.max(1, ansCm - 5)}`,
        `${ansM + 1}, ${ansCm + 5}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${name}이가 뼘으로 ${t.label}의 긴 쪽의 길이를 잰 것입니다. ${name}이의 한 뼘의 길이가 $${spanCm}\\text{ cm}$일 때 ${t.label} 긴 쪽의 길이는 약 몇 $\\text{m}$ 몇 $\\text{cm}$인가요? ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n약 ㉠ $\\text{m}$ ㉡ $\\text{cm}$`,
        figure: {
          tool: 'drawSpanTvw213',
          input: { target: t.key, count: count }
        },
        choices,
        answer,
        solution: `한 뼘이 $${spanCm}\\text{ cm}$이고 $${count}$뼘이므로 약 $${totalCm}\\text{ cm}$이고, $${totalCm}\\text{ cm}=${ansM}\\text{ m }${ansCm}\\text{ cm}$이다.`
      };
    }
  });

  // 묶음 15 (문항 28) - 4단계: 책꽂이 한 칸의 높이로 어린이의 키 어림하기 (m, cm 변환)
  T.push({
    id: 'w21316',
    name: '책꽂이 한 칸의 높이로 어린이의 키 어림하기',
    pages: [28],
    level: 4,
    gen(R) {
      const name = R.pick(['준영', '민규', '서연', '지민', '현우', '수빈']);
      const pairs = [
        [30, 5], [25, 5], [25, 6],
        [35, 4], [40, 3], [40, 4],
        [30, 4], [35, 5]
      ];
      const [unitCm, tiers] = R.pick(pairs);
      const totalCm = unitCm * tiers;
      const ansM = Math.floor(totalCm / 100);
      const ansCm = totalCm % 100;

      const correct = `${ansM}, ${ansCm}`;
      const wrongs = [
        `${ansM}, ${ansCm + 10}`,
        `${ansM + 1}, ${ansCm}`,
        `${ansM}, ${Math.max(5, ansCm - 10)}`,
        `${ansM}, ${(ansCm + unitCm) % 100 || 15}`,
        `${ansM + 1}, ${ansCm + 10}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `책꽂이 한 칸의 높이는 $${unitCm}\\text{ cm}$입니다. ${name}이의 키는 약 몇 $\\text{m}$ 몇 $\\text{cm}$인가요? ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n약 ㉠ $\\text{m}$ ㉡ $\\text{cm}$`,
        figure: {
          tool: 'drawShelfKidw213',
          input: { tiers: tiers, unitCm: unitCm, name: name }
        },
        choices,
        answer,
        solution: `책꽂이가 $${tiers}$칸이므로 ${name}이의 키는 약 $${totalCm}\\text{ cm}$이고, $${totalCm}\\text{ cm}=${ansM}\\text{ m }${ansCm}\\text{ cm}$이다.`
      };
    }
  });

  return {
    unit: 'w213',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w213',e)}}
