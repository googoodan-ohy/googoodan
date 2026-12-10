// ---- w410
if(!CALLS['w410']){CALLS['w410']=1;try{
/**
 * drawTriGluew410(input) : 합동인 삼각형(정삼각형 4개 또는 이등변삼각형 3개)을 이어 붙여 큰 정삼각형을 만드는 도식을 그린다.
 * 필드: mode ('eq4' | 'iso3')
 * 예시: { "mode": "eq4" }
 */
function drawTriGluew410(input) {
  const mode = input.mode || 'eq4';
  const W = 320, H = 220;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  const poly = (pts, fill) => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${fill || '#D9F0E9'}" stroke="#176E5C" stroke-width="2" stroke-linejoin="round"/>`;
  const line = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#176E5C" stroke-width="1.8"/>`;

  if (mode === 'eq4') {
    const u = 48, h = Math.round(u * 0.866);
    const xs = [26, 94, 162, 230];
    for (let i = 0; i < 4; i++) {
      const x = xs[i], y = 58;
      s += poly([[x + u / 2, y - h], [x, y], [x + u, y]], i % 2 === 0 ? '#D9F0E9' : '#AEDDCF');
    }
    s += `<path d="M160,68 L160,88 M153,81 L160,89 L167,81" fill="none" stroke="#ED764B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    const bx = 104, by = 204, bu = 56, bh = Math.round(bu * 0.866);
    const pTop = [bx + bu, by - 2 * bh];
    const pMidL = [bx + bu / 2, by - bh], pMidR = [bx + 1.5 * bu, by - bh];
    const pBotL = [bx, by], pBotM = [bx + bu, by], pBotR = [bx + 2 * bu, by];
    s += poly([pTop, pMidL, pMidR], '#D9F0E9');
    s += poly([pMidL, pMidR, pBotM], '#AEDDCF');
    s += poly([pMidL, pBotL, pBotM], '#D9F0E9');
    s += poly([pMidR, pBotM, pBotR], '#D9F0E9');
  } else {
    const w = 96, h = 28;
    const tops = [[160, 12], [68, 48], [252, 48]];
    for (let i = 0; i < 3; i++) {
      const [cx, ty] = tops[i];
      s += poly([[cx, ty], [cx - w / 2, ty + h], [cx + w / 2, ty + h]], i === 0 ? '#AEDDCF' : '#D9F0E9');
    }
    s += `<path d="M160,82 L160,100 M153,93 L160,101 L167,93" fill="none" stroke="#ED764B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    const cx = 160, ty = 108, by = 204, bw = 112;
    const pT = [cx, ty], pL = [cx - bw / 2, by], pR = [cx + bw / 2, by];
    const pC = [cx, Math.round((ty + by * 2) / 3)];
    s += poly([pT, pL, pC], '#D9F0E9');
    s += poly([pT, pC, pR], '#AEDDCF');
    s += poly([pC, pL, pR], '#D9F0E9');
    s += line(pT[0], pT[1], pC[0], pC[1]);
    s += line(pL[0], pL[1], pC[0], pC[1]);
    s += line(pR[0], pR[1], pC[0], pC[1]);
  }
  s += `</svg>`;
  return s;
}

/**
 * drawIsoTwoAngw410(input) : 두 이등변삼각형(ㄱ, ㄴ)의 세 각에 번호(①~⑥)를 매긴 그림을 그린다.
 * 필드: variant (1 | 2), rot1 (number), rot2 (number)
 * 예시: { "variant": 1, "rot1": 0, "rot2": 0 }
 */
function drawIsoTwoAngw410(input) {
  const variant = input.variant || 1;
  const W = 330, H = 140;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="8" fill="none" stroke="#176E5C" stroke-width="1.8"/>`;

  const badge = (x, y, ch) => `<circle cx="${x}" cy="${y}" r="11" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.4"/><text x="${x}" y="${y + 5}" font-size="14" font-family="sans-serif" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${ch}</text>`;
  s += badge(28, 28, 'ㄱ');
  s += badge(178, 28, 'ㄴ');

  function triWithArcs(pts, labels, arcR) {
    let out = `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="#D9F0E9" fill-opacity="0.45" stroke="#176E5C" stroke-width="2" stroke-linejoin="round"/>`;
    for (let i = 0; i < 3; i++) {
      const V = pts[i], A = pts[(i + 1) % 3], B = pts[(i + 2) % 3];
      const r = arcR[i] || 20;
      const a1 = Math.atan2(A[1] - V[1], A[0] - V[0]);
      const a2 = Math.atan2(B[1] - V[1], B[0] - V[0]);
      const p1 = [V[0] + r * Math.cos(a1), V[1] + r * Math.sin(a1)];
      const p2 = [V[0] + r * Math.cos(a2), V[1] + r * Math.sin(a2)];
      let diff = a2 - a1;
      while (diff <= -Math.PI) diff += 2 * Math.PI;
      while (diff > Math.PI) diff -= 2 * Math.PI;
      const sweep = diff > 0 ? 1 : 0;
      out += `<path d="M${p1[0].toFixed(1)},${p1[1].toFixed(1)} A${r},${r} 0 0,${sweep} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="none" stroke="#ED764B" stroke-width="1.6"/>`;
      const midA = a1 + diff / 2;
      const lr = r + 11;
      const lx = V[0] + lr * Math.cos(midA);
      const ly = V[1] + lr * Math.sin(midA) + 5;
      out += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" font-size="15" font-family="sans-serif" fill="#1B3A5B" text-anchor="middle">${labels[i]}</text>`;
    }
    return out;
  }

  if (variant === 1) {
    // ㄱ: 역이등변삼각형 (위 두 각 ①, ②가 밑각, 아래 ③이 꼭지각)
    const pts1 = [[64, 24], [136, 24], [100, 118]];
    s += triWithArcs(pts1, ['①', '②', '③'], [18, 18, 22]);
    // ㄴ: 일반 이등변삼각형 (위 ④가 꼭지각, 아래 ⑤, ⑥이 밑각)
    const pts2 = [[254, 26], [204, 114], [304, 114]];
    s += triWithArcs(pts2, ['④', '⑤', '⑥'], [18, 18, 18]);
  } else if (variant === 2) {
    // ㄱ: 직각이등변삼각형 (위 ①, 왼쪽아래 ②가 45도 밑각, 오른쪽아래 ③이 90도)
    const pts1 = [[138, 24], [54, 112], [138, 112]];
    s += triWithArcs(pts1, ['①', '②', '③'], [22, 22, 16]);
    // ㄴ: 둔각이등변삼각형 (위 ④가 둔각 꼭지각, 아래 ⑤, ⑥이 밑각)
    const pts2 = [[254, 46], [194, 112], [314, 112]];
    s += triWithArcs(pts2, ['④', '⑤', '⑥'], [16, 24, 24]);
  } else if (variant === 3) {
    // ㄱ: 왼쪽이 꼭지각(①), 오른쪽 위/아래가 밑각(②, ③)
    const pts1 = [[52, 70], [138, 24], [138, 116]];
    s += triWithArcs(pts1, ['①', '②', '③'], [22, 18, 18]);
    // ㄴ: 역이등변삼각형 (위 ④, ⑤가 밑각, 아래 ⑥이 꼭지각)
    const pts2 = [[206, 26], [298, 26], [252, 116]];
    s += triWithArcs(pts2, ['④', '⑤', '⑥'], [18, 18, 22]);
  } else {
    // ㄱ: 위 ①이 꼭지각, 아래 ②, ③이 밑각
    const pts1 = [[96, 24], [52, 114], [140, 114]];
    s += triWithArcs(pts1, ['①', '②', '③'], [18, 18, 18]);
    // ㄴ: 오른쪽이 꼭지각(⑤), 왼쪽 위/아래가 밑각(④, ⑥)
    const pts2 = [[206, 24], [302, 70], [206, 116]];
    s += triWithArcs(pts2, ['④', '⑤', '⑥'], [18, 22, 18]);
  }

  s += `</svg>`;
  return s;
}

/**
 * drawEqGlueAnglew410(input) : 정삼각형 2개 또는 3개를 이어 붙인 도형과 꼭짓점(ㄱ, ㄴ, ㄷ, ㄹ) 및 구하는 각의 호를 그린다.
 * 필드: count (2 | 3), labels ([string, string, string, string]), target ('top' | 'right' | 'bottom' | 'left')
 * 예시: { "count": 2, "labels": ["ㄱ", "ㄴ", "ㄷ", "ㄹ"], "target": "top" }
 */
function drawEqGlueAnglew410(input) {
  const count = input.count || 2;
  const labels = input.labels || ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
  const W = 300, H = 200;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  const poly = (pts, fill) => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${fill || '#D9F0E9'}" stroke="#176E5C" stroke-width="2" stroke-linejoin="round"/>`;
  const txt = (x, y, t) => `<text x="${x}" y="${y}" font-size="16" font-family="sans-serif" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${t}</text>`;

  if (count === 2) {
    // 마름모꼴: 위(ㄱ), 왼쪽(ㄴ), 아래(ㄷ), 오른쪽(ㄹ)
    const T = [150, 28], B = [150, 168], L = [30, 98], R = [270, 98];
    s += poly([T, L, B], '#D9F0E9');
    s += poly([T, B, R], '#AEDDCF');
    const target = input.target || 'top';
    if (target === 'top') {
      s += `<path d="M133,38 A20,20 0 0,0 167,38" fill="none" stroke="#E2553A" stroke-width="2.2"/>`;
    } else {
      s += `<path d="M133,158 A20,20 0 0,1 167,158" fill="none" stroke="#E2553A" stroke-width="2.2"/>`;
    }
    s += txt(150, 18, labels[0]);
    s += txt(16, 104, labels[1]);
    s += txt(150, 188, labels[2]);
    s += txt(284, 104, labels[3]);
  } else {
    // 정삼각형 3개: 위 꼭짓점 ㄱ(160, 22), 가운데 왼쪽 M(120, 92), 오른쪽 꼭짓점 ㄹ(200, 92), 왼쪽 아래 ㄴ(80, 162), 오른쪽 아래 ㄷ(160, 162)
    const G = [160, 22], M = [120, 92], R = [200, 92], N = [80, 162], D = [160, 162];
    s += poly([G, M, R], '#D9F0E9');
    s += poly([M, N, D], '#D9F0E9');
    s += poly([M, D, R], '#AEDDCF');
    s += `<path d="M190,75 A20,20 0 0,0 190,109" fill="none" stroke="#E2553A" stroke-width="2.2"/>`;
    s += txt(160, 15, labels[0]);
    s += txt(65, 168, labels[1]);
    s += txt(168, 180, labels[2]);
    s += txt(216, 97, labels[3]);
  }
  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawTriGluew410,
  drawIsoTwoAngw410,
  drawEqGlueAnglew410
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2) - 4단계
  T.push({
    id: 'w41001',
    name: '물건의 전체 무게와 기준 무게 비교하기',
    pages: [1, 2],
    level: 4,
    gen(R) {
      const items = [
        { name: '충전기', unit: '개', wRange: [180, 340] },
        { name: '보조 배터리', unit: '개', wRange: [210, 360] },
        { name: '동화책', unit: '권', wRange: [220, 380] },
        { name: '통조림', unit: '캔', wRange: [190, 350] },
        { name: '비누', unit: '개', wRange: [160, 290] }
      ];
      const item = R.pick(items);
      const limitKg = R.pick([8, 10, 12, 15]);
      const limitG = limitKg * 1000;
      const isOver = R.int(0, 1) === 1;
      let w, cnt, total;
      for (let tries = 0; tries < 50; tries++) {
        w = R.int(item.wRange[0], item.wRange[1]);
        if (w % 10 === 0) w += R.pick([2, 3, 4, 6, 7, 8]);
        cnt = R.int(24, 58);
        if (cnt % 10 === 0) cnt += R.pick([2, 3, 5, 7, 8]);
        total = w * cnt;
        if (isOver && total > limitG + 200 && total < limitG + 4000) break;
        if (!isOver && total < limitG - 200 && total > limitG - 4000) break;
      }
      const overNow = total > limitG;
      const correct = overNow
        ? `전체 무게가 $${total}\\text{ g}$이므로 추가 요금을 내야 합니다.`
        : `전체 무게가 $${total}\\text{ g}$이므로 추가 요금을 내지 않아도 됩니다.`;
      const w1 = overNow
        ? `전체 무게가 $${total}\\text{ g}$이므로 추가 요금을 내지 않아도 됩니다.`
        : `전체 무게가 $${total}\\text{ g}$이므로 추가 요금을 내야 합니다.`;
      const fake1 = total + w * 10;
      const fake2 = total - w * 2;
      const fake3 = total + 1000;
      const wrongs = [
        w1,
        `전체 무게가 $${fake1}\\text{ g}$이므로 추가 요금을 내야 합니다.`,
        `전체 무게가 $${fake2}\\text{ g}$이므로 추가 요금을 내지 않아도 됩니다.`,
        `전체 무게가 $${fake3}\\text{ g}$이므로 추가 요금을 내야 합니다.`,
        `전체 무게가 $${fake2}\\text{ g}$이므로 추가 요금을 내야 합니다.`
      ];
      const ch = H.choices(R, correct, wrongs);
      const question = `${item.name} $${cnt}$${item.unit}${H.josa(item.unit, '을를')} 택배 상자에 담아 보내려고 합니다. ${item.name} 한 ${item.unit}의 무게는 $${w}\\text{ g}$이고, 물건의 전체 무게가 $${limitKg}\\text{ kg}$을 넘으면 추가 요금을 내야 합니다. 바르게 설명한 것을 고르세요. (단, 상자의 무게는 생각하지 않습니다.)`;
      const solution = `${item.name} $${cnt}$${item.unit}의 무게는 $${w} \\times ${cnt} = ${total}\\text{ (g)}$이고, $${limitKg}\\text{ kg} = ${limitG}\\text{ g}$이므로 추가 요금을 ${overNow ? '내야 한다' : '내지 않아도 된다'}.`;
      return { question, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 2 (번호 3, 4) - 3단계
  T.push({
    id: 'w41002',
    name: '(세 자리 수)×(두 자리 수) 문장제',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const mode = R.int(1, 5);
      let a, b, question, solution, ans;
      if (mode === 1) {
        a = R.int(120, 890);
        if (a % 10 === 0) a += R.int(2, 8);
        b = 12;
        ans = a * b;
        const pen = R.pick(['연필', '색연필', '사인펜']);
        question = `${pen} 한 타는 $12$자루입니다. ${pen} $${a}$타는 모두 몇 자루인지 구하세요.`;
        solution = `(${pen} 수) $= ${a} \\times 12 = ${ans}$(자루)이다.`;
      } else {
        const names = ['지은', '민준', '서연', '도윤', '하은'];
        const fruits = [
          { name: '자두', unit: '개' },
          { name: '사과', unit: '개' },
          { name: '귤', unit: '개' },
          { name: '토마토', unit: '개' },
          { name: '배', unit: '개' }
        ];
        const person = R.pick(names);
        const fr = R.pick(fruits);
        a = R.int(125, 485);
        if (a % 10 === 0) a += R.int(2, 8);
        b = R.int(23, 86);
        if (b % 10 === 0) b += R.int(2, 8);
        ans = a * b;
        question = `${person}${H.josa(person, '이') === '이' ? '이' : ''}네 농장에서 딴 ${fr.name}${H.josa(fr.name, '을를')} 한 상자에 $${a}$${fr.unit}씩 $${b}$상자에 담았습니다. 포장한 ${fr.name}${H.josa(fr.name, '은는')} 모두 몇 ${fr.unit}인지 구하세요.`;
        solution = `(포장한 ${fr.name} 수) $= ${a} \\times ${b} = ${ans}$(${fr.unit})이다.`;
      }
      return { question, answer: ans, solution };
    }
  });

  // 묶음 3 (번호 5, 6) - 3단계
  T.push({
    id: 'w41003',
    name: '나눗셈의 몫 어림하기',
    pages: [5, 6],
    level: 3,
    gen(R) {
      const dRound = R.pick([20, 30, 40]);
      const d = dRound + R.pick([-2, -1, 1, 2]);
      const qEst = R.pick([20, 30, 40]);
      const aRound = dRound * qEst;
      const a = aRound + R.pick([-16, -12, -8, -6, 6, 8, 12, 14]);
      const qDigit = qEst / 10;
      const otherEst = qEst === 20 ? 30 : 20;
      const wrongs = [
        `$${qDigit}$`,
        `$${qDigit + 3}$`,
        `$${otherEst}$`,
        `$${qEst + 20}$`,
        `$10$`,
        `$${qDigit + 5}$`
      ];
      const ch = H.choices(R, `$${qEst}$`, wrongs);
      const figure = {
        tool: 'drawDivBoxE118H',
        input: {
          mode: 'box',
          lines: [`${a} ÷ ${d}`]
        }
      };
      const question = `어림한 나눗셈의 몫으로 가장 적절한 것을 고르세요.`;
      const solution = `$${a}$${H.josa(a, '을를')} $${aRound}$${H.josa(aRound, '으로')}, $${d}$${H.josa(d, '을를')} $${dRound}$으로 어림하면 $${aRound} \\div ${dRound} = ${qEst}$이므로 어림한 몫으로 가장 적절한 것은 $${qEst}$이다.`;
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 4 (번호 7) - 4단계
  T.push({
    id: 'w41004',
    name: '나머지가 있는 나눗셈의 활용 (모두 타는 데 필요한 승합차 수)',
    pages: [7],
    level: 4,
    gen(R) {
      const cap = R.int(12, 28);
      const q = R.int(11, 24);
      const rem = R.int(2, cap - 1);
      const total = cap * q + rem;
      const grade = R.pick([3, 4, 5, 6]);
      const ans = q + 1;
      const figure = {
        tool: 'drawDivSceneE118H',
        input: {
          mode: 'busBoard',
          count: 5,
          seed: `p${total}`
        }
      };
      const question = `어느 초등학교의 $${grade}$학년 학생 $${total}$명은 $${cap}$명까지 탈 수 있는 승합차를 타고 체험 학습을 가려고 합니다. 승합차는 적어도 몇 대 필요한지 구하세요.`;
      const solution = `$${total} \\div ${cap} = ${q} \\cdots ${rem}$이므로 남은 $${rem}$명도 타려면 승합차는 적어도 $${q} + 1 = ${ans}$(대) 필요하다.`;
      return { question, figure, answer: ans, solution };
    }
  });

  // 묶음 5 (번호 8, 9, 10, 11) - 2단계
  T.push({
    id: 'w41005',
    name: '이등변삼각형에서 변의 길이 구하기',
    pages: [8, 9, 10, 11],
    level: 2,
    gen(R) {
      const orient = R.pick(['up', 'flat', 'left']);
      let eqLen = R.int(8, 19);
      let baseLen = R.int(6, eqLen + 4);
      if (baseLen === eqLen) baseLen += 2;
      let polys, sides;
      if (orient === 'up') {
        const askLeft = R.int(0, 1) === 0;
        polys = [{ pts: [[180, 28], [85, 155], [275, 155]] }];
        sides = [
          { a: [180, 28], b: [85, 155], label: askLeft ? '□ cm' : `${eqLen} cm` },
          { a: [180, 28], b: [275, 155], label: askLeft ? `${eqLen} cm` : '□ cm' },
          { a: [85, 155], b: [275, 155], label: `${baseLen} cm` }
        ];
      } else if (orient === 'flat') {
        eqLen = R.int(7, 15);
        baseLen = eqLen + R.int(3, 5);
        polys = [{ pts: [[180, 48], [65, 148], [295, 148]] }];
        sides = [
          { a: [180, 48], b: [65, 148], label: '□ cm' },
          { a: [180, 48], b: [295, 148], label: `${eqLen} cm` },
          { a: [65, 148], b: [295, 148], label: `${baseLen} cm` }
        ];
      } else {
        eqLen = R.int(11, 18);
        baseLen = R.int(6, eqLen - 3);
        polys = [{ pts: [[65, 95], [275, 35], [275, 155]] }];
        sides = [
          { a: [65, 95], b: [275, 35], label: `${eqLen} cm` },
          { a: [65, 95], b: [275, 155], label: '□ cm' },
          { a: [275, 35], b: [275, 155], label: `${baseLen} cm` }
        ];
      }
      const figure = {
        tool: 'drawTriGeoE121H',
        input: {
          w: 340,
          h: 185,
          polys,
          sides
        }
      };
      const question = `도형은 이등변삼각형입니다. □ 안에 알맞은 수를 쓰세요.`;
      const solution = `이등변삼각형은 두 변의 길이가 같으므로 □ 안에 알맞은 수는 $${eqLen}$이다.`;
      return { question, figure, answer: eqLen, solution };
    }
  });

  // 묶음 6-A (번호 12, 14, 16) - 2단계
  T.push({
    id: 'w41006',
    name: '①~⑤ 보기에서 정삼각형 찾기',
    pages: [12, 14, 16],
    level: 2,
    gen(R) {
      const eqPool = [
        [[50, 16], [12, 82], [88, 82]],
        [[50, 84], [12, 18], [88, 18]],
        [[17, 50], [83, 12], [83, 88]],
        [[83, 50], [17, 12], [17, 88]]
      ];
      const nonEqPool = [
        [[50, 12], [28, 86], [72, 86]],
        [[85, 15], [15, 85], [85, 85]],
        [[18, 14], [18, 86], [58, 86]],
        [[26, 20], [84, 30], [16, 86]],
        [[15, 78], [88, 22], [72, 84]],
        [[14, 24], [88, 52], [32, 86]],
        [[50, 35], [10, 82], [90, 82]]
      ];
      const eqPts = R.pick(eqPool);
      const wrongPts = R.sample(nonEqPool, 4);
      const ansIdx = R.int(0, 4);
      const items = [];
      let wIdx = 0;
      for (let i = 0; i < 5; i++) {
        if (i === ansIdx) items.push({ pts: eqPts });
        else items.push({ pts: wrongPts[wIdx++] });
      }
      const figure = {
        tool: 'drawTriGridE121H',
        input: {
          mode: 'choices5',
          items
        }
      };
      const choices = ['①', '②', '③', '④', '⑤'];
      const question = `다음 중에서 정삼각형은 어느 것인지 고르세요.`;
      const solution = `세 변의 길이가 모두 같은 삼각형은 ${choices[ansIdx]}이다.`;
      return { question, figure, choices, answer: ansIdx + 1, solution };
    }
  });

  // 묶음 6-B (번호 13, 15) - 2단계
  T.push({
    id: 'w41007',
    name: '상자 안의 삼각형 중 정삼각형 찾기',
    pages: [13, 15],
    level: 2,
    gen(R) {
      const eqPool = [
        [[50, 16], [12, 82], [88, 82]],
        [[17, 50], [83, 12], [83, 88]],
        [[83, 50], [17, 12], [17, 88]],
        [[50, 84], [12, 18], [88, 18]]
      ];
      const nonEqPool = [
        [[82, 20], [14, 76], [82, 76]],
        [[50, 12], [26, 84], [74, 84]],
        [[86, 16], [18, 76], [68, 76]],
        [[64, 24], [14, 82], [84, 82]],
        [[50, 46], [12, 78], [88, 78]],
        [[18, 16], [18, 84], [62, 84]]
      ];
      const labels = ['가', '나', '다', '라', '마', '바'];
      const ansIdx = R.int(0, 4);
      const eqPts = R.pick(eqPool);
      const wrongPts = R.sample(nonEqPool, 5);
      const items = [];
      let wIdx = 0;
      for (let i = 0; i < 6; i++) {
        if (i === ansIdx) items.push({ label: labels[i], pts: eqPts });
        else items.push({ label: labels[i], pts: wrongPts[wIdx++] });
      }
      const figure = {
        tool: 'drawTriChoicesE123H',
        input: {
          mode: 'boxTris',
          items
        }
      };
      const choices = ['가', '나', '다', '라', '마'];
      const question = `삼각형을 보고 정삼각형은 어느 것인지 고르세요.`;
      const solution = `세 변의 길이가 모두 같은 정삼각형은 ${labels[ansIdx]}이다.`;
      return { question, figure, choices, answer: ansIdx + 1, solution };
    }
  });

  // 묶음 7 (번호 17, 18) - 2단계
  T.push({
    id: 'w41008',
    name: '세 변의 길이를 보고 어떤 삼각형인지 알기',
    pages: [17, 18],
    level: 2,
    gen(R) {
      const a = R.int(4, 15);
      let b = R.int(5, 16);
      let c = R.int(4, 2 * b - 2);
      if (c === b) c += 1;
      if (c >= 2 * b) c = 2 * b - 2;
      const swapOrder = R.int(0, 1) === 1;
      const line1 = swapOrder
        ? `(1) ${b} cm,  ${c} cm,  ${b} cm`
        : `(1) ${a} cm,  ${a} cm,  ${a} cm`;
      const line2 = swapOrder
        ? `(2) ${a} cm,  ${a} cm,  ${a} cm`
        : `(2) ${b} cm,  ${c} cm,  ${b} cm`;
      const correct = swapOrder
        ? '(1) 이등변삼각형, (2) 정삼각형'
        : '(1) 정삼각형, (2) 이등변삼각형';
      const wrongs = [
        swapOrder ? '(1) 정삼각형, (2) 이등변삼각형' : '(1) 이등변삼각형, (2) 정삼각형',
        '(1) 정삼각형, (2) 정사각형',
        '(1) 정사각형, (2) 이등변삼각형',
        '(1) 직각삼각형, (2) 정삼각형',
        '(1) 이등변삼각형, (2) 직사각형'
      ];
      const ch = H.choices(R, correct, wrongs);
      const figure = {
        tool: 'drawTriBoxE121H',
        input: {
          lines: [line1, line2],
          align: 'center'
        }
      };
      const question = `삼각형의 세 변의 길이가 다음과 같을 때 만들 수 있는 삼각형을 차례로 바르게 짝 지은 것을 고르세요.`;
      const solution = swapOrder
        ? `(1)은 두 변의 길이가 $${b}\\text{ cm}$로 같으므로 이등변삼각형이고, (2)는 세 변의 길이가 $${a}\\text{ cm}$로 모두 같으므로 정삼각형이다.`
        : `(1)은 세 변의 길이가 $${a}\\text{ cm}$로 모두 같으므로 정삼각형이고, (2)는 두 변의 길이가 $${b}\\text{ cm}$로 같으므로 이등변삼각형이다.`;
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 8 (번호 19, 20) - 3단계
  T.push({
    id: 'w41009',
    name: '크기가 같은 삼각형을 이어 붙여 만든 삼각형의 이름 알기',
    pages: [19, 20],
    level: 3,
    gen(R) {
      const mode = R.pick(['eq4', 'iso3']);
      const figure = {
        tool: 'drawTriGluew410',
        input: { mode }
      };
      const correct = '정삼각형';
      const wrongs = ['직각삼각형', '둔각삼각형', '정사각형', '직사각형'];
      const ch = H.choices(R, correct, wrongs);
      const desc = mode === 'eq4' ? '정삼각형 $4$개' : '이등변삼각형 $3$개';
      const question = `크기가 같은 ${desc}를 그림과 같이 이어 붙여 만든 삼각형의 이름을 고르세요.`;
      const solution = `이어 붙여 만든 큰 삼각형은 세 변의 길이가 모두 같으므로 정삼각형이다.`;
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 9 (번호 21, 22) - 3단계
  T.push({
    id: 'w41010',
    name: '정삼각형의 세 변의 길이의 합으로 한 변의 길이 구하기',
    pages: [21, 22],
    level: 3,
    gen(R) {
      const side = R.int(7, 35);
      const sum = side * 3;
      const question = `세 변의 길이의 합이 $${sum}\\text{ cm}$인 정삼각형이 있습니다. 이 정삼각형의 한 변의 길이는 몇 $\\text{cm}$인지 구하세요.`;
      const solution = `정삼각형은 세 변의 길이가 모두 같으므로 한 변의 길이는 $${sum} \\div 3 = ${side}\\text{ (cm)}$이다.`;
      return { question, answer: side, solution };
    }
  });

  // 묶음 10 (번호 23, 24) - 2단계
  T.push({
    id: 'w41011',
    name: '이등변삼각형에서 크기가 같은 두 각 찾기',
    pages: [23, 24],
    level: 2,
    gen(R) {
      const variant = R.int(1, 4);
      const figure = {
        tool: 'drawIsoTwoAngw410',
        input: { variant }
      };
      let correct, wrongs, solText;
      if (variant === 1 || variant === 2) {
        correct = 'ㄱ: ①, ② / ㄴ: ⑤, ⑥';
        wrongs = [
          'ㄱ: ①, ③ / ㄴ: ⑤, ⑥',
          'ㄱ: ②, ③ / ㄴ: ④, ⑤',
          'ㄱ: ①, ② / ㄴ: ④, ⑥',
          'ㄱ: ①, ③ / ㄴ: ④, ⑤',
          'ㄱ: ②, ③ / ㄴ: ⑤, ⑥'
        ];
        solText = '이등변삼각형에서 길이가 같은 두 변에 있는 두 각의 크기가 같으므로 ㄱ은 ①과 ②, ㄴ은 ⑤와 ⑥이다.';
      } else if (variant === 3) {
        correct = 'ㄱ: ②, ③ / ㄴ: ④, ⑤';
        wrongs = [
          'ㄱ: ①, ② / ㄴ: ④, ⑤',
          'ㄱ: ②, ③ / ㄴ: ⑤, ⑥',
          'ㄱ: ①, ③ / ㄴ: ④, ⑥',
          'ㄱ: ①, ② / ㄴ: ⑤, ⑥',
          'ㄱ: ②, ③ / ㄴ: ④, ⑥'
        ];
        solText = '이등변삼각형에서 길이가 같은 두 변에 있는 두 각의 크기가 같으므로 ㄱ은 ②와 ③, ㄴ은 ④와 ⑤이다.';
      } else {
        correct = 'ㄱ: ②, ③ / ㄴ: ④, ⑥';
        wrongs = [
          'ㄱ: ①, ② / ㄴ: ④, ⑥',
          'ㄱ: ②, ③ / ㄴ: ④, ⑤',
          'ㄱ: ②, ③ / ㄴ: ⑤, ⑥',
          'ㄱ: ①, ③ / ㄴ: ⑤, ⑥',
          'ㄱ: ①, ② / ㄴ: ⑤, ⑥'
        ];
        solText = '이등변삼각형에서 길이가 같은 두 변에 있는 두 각의 크기가 같으므로 ㄱ은 ②와 ③, ㄴ은 ④와 ⑥이다.';
      }
      const ch = H.choices(R, correct, wrongs);
      const question = `두 도형은 모두 이등변삼각형입니다. 크기가 같은 두 각을 각각 바르게 짝 지은 것을 고르세요.`;
      return { question, figure, choices: ch.choices, answer: ch.answer, solution: solText };
    }
  });

  // 묶음 11 (번호 25) - 2단계
  T.push({
    id: 'w41012',
    name: '이등변삼각형에서 두 변의 길이가 같을 때 밑각의 크기 구하기',
    pages: [25],
    level: 2,
    gen(R) {
      const side = R.int(7, 18);
      const baseAng = R.int(30, 75);
      const topAng = 180 - 2 * baseAng;
      const askRight = R.int(0, 1) === 0;
      const figure = {
        tool: 'drawAngleExact',
        input: {
          kind: 'build',
          steps: [{ seg: ['_b', '_c'], len: 100 }, { p: '_a', tri: ['_b', '_c'], angles: [baseAng, baseAng] }],
          polys: [{ pts: ['_a', '_b', '_c'] }],
          marks: [{ at: '_b', a: '_c', b: '_a', v: baseAng, show: askRight ? `${baseAng}°` : '□°' }, { at: '_c', a: '_a', b: '_b', v: baseAng, show: askRight ? '□°' : `${baseAng}°` }],
          sides: [{ a: '_a', b: '_b', text: `${side} cm` }, { a: '_a', b: '_c', text: `${side} cm` }]
        }
      };
      const question = `그림을 보고 □ 안에 알맞은 수를 쓰세요.`;
      const solution = `두 변의 길이가 $${side}\\text{ cm}$로 같은 이등변삼각형이므로 길이가 같은 두 변에 있는 두 각의 크기는 $${baseAng}^\\circ$로 같다.`;
      return { question, figure, answer: baseAng, solution };
    }
  });

  // 묶음 12 (번호 26) - 4단계
  T.push({
    id: 'w41013',
    name: '이등변삼각형에서 두 각이 주어졌을 때 나머지 한 각의 크기 구하기',
    pages: [26],
    level: 4,
    gen(R) {
      const baseAng = R.pick([35, 40, 42, 44, 46, 48, 50, 52, 54, 55, 56, 58, 62, 64, 65, 66, 68, 70, 72, 74, 75, 76, 78, 80]);
      const topAng = 180 - 2 * baseAng;
      const askRight = R.int(0, 1) === 0;
      const figure = {
        tool: 'drawAngleExact',
        input: {
          kind: 'triangle',
          angles: askRight
            ? [{ v: baseAng, show: `${baseAng}°` }, { v: topAng, show: `${topAng}°` }, { v: baseAng, show: '□°' }]
            : [{ v: baseAng, show: `${baseAng}°` }, { v: baseAng, show: '□°' }, { v: topAng, show: `${topAng}°` }]
        }
      };
      const question = `도형은 이등변삼각형입니다. □ 안에 알맞은 수를 쓰세요.`;
      const solution = `삼각형의 세 각의 크기의 합은 $180^\\circ$이므로 $180^\\circ - ${topAng}^\\circ - ${baseAng}^\\circ = ${baseAng}^\\circ$이다.`;
      return { question, figure, answer: baseAng, solution };
    }
  });

  // 묶음 13 (번호 27, 28, 29) - 2단계
  T.push({
    id: 'w41014',
    name: '모양을 보고 이등변삼각형 찾기',
    pages: [27, 28, 29],
    level: 2,
    gen(R) {
      const askNot = R.int(0, 1) === 0;
      const isoPool = [
        [[50, 14], [12, 82], [88, 82]],
        [[14, 50], [86, 18], [86, 82]],
        [[86, 50], [14, 18], [14, 82]],
        [[50, 86], [18, 16], [82, 16]],
        [[50, 26], [10, 82], [90, 82]],
        [[20, 20], [84, 20], [52, 84]]
      ];
      const scalenePool = [
        [[12, 14], [44, 84], [90, 84]],
        [[12, 60], [88, 22], [60, 86]],
        [[84, 14], [12, 84], [62, 84]],
        [[22, 16], [14, 84], [88, 68]],
        [[16, 78], [88, 18], [74, 84]],
        [[12, 18], [88, 82], [46, 82]]
      ];
      const ansIdx = R.int(0, 4);
      const items = [];
      if (askNot) {
        const isos = R.sample(isoPool, 4);
        const sc = R.pick(scalenePool);
        let idx = 0;
        for (let i = 0; i < 5; i++) {
          if (i === ansIdx) items.push({ pts: sc });
          else items.push({ pts: isos[idx++] });
        }
      } else {
        const scs = R.sample(scalenePool, 4);
        const iso = R.pick(isoPool);
        let idx = 0;
        for (let i = 0; i < 5; i++) {
          if (i === ansIdx) items.push({ pts: iso });
          else items.push({ pts: scs[idx++] });
        }
      }
      const figure = {
        tool: 'drawTriGridE121H',
        input: {
          mode: 'choices5',
          items
        }
      };
      const choices = ['①', '②', '③', '④', '⑤'];
      const question = askNot
        ? `다음 중에서 이등변삼각형이 아닌 것은 어느 것인지 고르세요.`
        : `다음 중에서 이등변삼각형은 어느 것인지 고르세요.`;
      const solution = askNot
        ? `두 변의 길이가 같은 삼각형이 아닌 것은 ${choices[ansIdx]}이다.`
        : `두 변의 길이가 같은 이등변삼각형은 ${choices[ansIdx]}이다.`;
      return { question, figure, choices, answer: ansIdx + 1, solution };
    }
  });

  // 묶음 14 (번호 30) - 3단계
  T.push({
    id: 'w41015',
    name: '상자 안에서 이등변삼각형의 개수 구하기',
    pages: [30],
    level: 3,
    gen(R) {
      const isoPool = [
        [[14, 18], [86, 18], [50, 74]],
        [[16, 22], [16, 82], [86, 52]],
        [[50, 14], [14, 84], [86, 84]],
        [[84, 22], [84, 82], [14, 52]],
        [[50, 28], [10, 82], [90, 82]]
      ];
      const scalenePool = [
        [[18, 12], [38, 84], [84, 84]],
        [[14, 20], [88, 20], [88, 72]],
        [[84, 14], [14, 84], [62, 84]],
        [[14, 78], [86, 18], [72, 84]]
      ];
      const isoCount = R.int(2, 4);
      const scCount = 5 - isoCount;
      const pickedIso = R.sample(isoPool, isoCount).map(pts => ({ pts, isIso: true }));
      const pickedSc = R.sample(scalenePool, scCount).map(pts => ({ pts, isIso: false }));
      const mixed = R.shuffle([...pickedIso, ...pickedSc]);
      const labels = ['가', '나', '다', '라', '마'];
      const items = mixed.map((it, i) => ({ label: labels[i], pts: it.pts }));
      const isoNames = mixed.map((it, i) => (it.isIso ? labels[i] : null)).filter(Boolean);
      const figure = {
        tool: 'drawTriChoicesE123H',
        input: {
          mode: 'boxTris',
          items
        }
      };
      const question = `다음 도형에서 이등변삼각형은 모두 몇 개인지 구하세요.`;
      const solution = `두 변의 길이가 같은 이등변삼각형은 ${isoNames.join(', ')}로 모두 $${isoCount}$개이다.`;
      return { question, figure, answer: isoCount, solution };
    }
  });

  // 묶음 15 (번호 31, 32) - 3단계
  T.push({
    id: 'w41016',
    name: '두 각의 크기가 같은 삼각형에서 변의 길이 구하기',
    pages: [31, 32],
    level: 3,
    gen(R) {
      const mode = R.pick(['horiz', 'fold']);
      const baseAng = R.int(25, 55);
      const topAng = 180 - 2 * baseAng;
      const eqLen = R.int(8, 22);
      const baseLen = Math.max(6, Math.round(2 * eqLen * Math.cos((baseAng * Math.PI) / 180)));
      let figure;
      if (mode === 'horiz') {
        const askRight = R.int(0, 1) === 0;
        figure = {
          tool: 'drawAngleExact',
          input: {
            kind: 'build',
          steps: [{ seg: ['_b', '_c'], len: 100 }, { p: '_a', tri: ['_b', '_c'], angles: [baseAng, baseAng] }],
          polys: [{ pts: ['_a', '_b', '_c'] }],
          marks: [{ at: '_b', a: '_c', b: '_a', v: baseAng, show: `${baseAng}°` }, { at: '_c', a: '_a', b: '_b', v: baseAng, show: `${baseAng}°` }],
          sides: [{ a: '_a', b: '_b', text: askRight ? `${eqLen} cm` : '□ cm' }, { a: '_a', b: '_c', text: askRight ? '□ cm' : `${eqLen} cm` }]
        }
        };
      } else {
        figure = {
          tool: 'drawTriGeoE123H',
          input: {
            mode: 'singleTri',
            pts: [[90, 20], [90, 170], [185, 95]],
            sides: [
              { a: 0, b: 2, label: '□ cm' },
              { a: 1, b: 2, label: `${eqLen} cm` }
            ],
            angles: [
              { v: 0, p: 1, q: 2, label: `${baseAng}°` },
              { v: 1, p: 2, q: 0, label: `${baseAng}°` }
            ]
          }
        };
      }
      const question = `그림을 보고 □ 안에 알맞은 수를 쓰세요.`;
      const solution = `두 각의 크기가 $${baseAng}^\\circ$로 같으므로 이등변삼각형이고, 두 변의 길이가 같으므로 □ 안에 알맞은 수는 $${eqLen}$이다.`;
      return { question, figure, answer: eqLen, solution };
    }
  });

  // 묶음 16 (번호 33, 34) - 4단계
  T.push({
    id: 'w41017',
    name: '이등변삼각형에서 꼭지각의 크기로 밑각의 크기 구하기',
    pages: [33, 34],
    level: 4,
    gen(R) {
      const baseAng = R.int(45, 78);
      const topAng = 180 - 2 * baseAng;
      const askLeft = R.int(0, 1) === 0;
      const figure = {
        tool: 'drawAngleExact',
        input: {
          kind: 'triangle',
          names: ['ㄱ', 'ㄴ', 'ㄷ'],
          angles: [
            { v: topAng, show: `${topAng}°` },
            askLeft ? { v: baseAng, show: '' } : null,
            askLeft ? null : { v: baseAng, show: '' }
          ]
        }
      };
      const targetAngleName = askLeft ? '각 ㄱㄴㄷ' : '각 ㄱㄷㄴ';
      const question = `삼각형 ㄱㄴㄷ은 변 ㄱㄴ과 변 ㄱㄷ의 길이가 같은 이등변삼각형입니다. ${targetAngleName}의 크기는 몇 도인지 구하세요.`;
      const solution = `(두 밑각의 크기의 합) $= 180^\\circ - ${topAng}^\\circ = ${180 - topAng}^\\circ$이므로 (${targetAngleName}) $= ${180 - topAng}^\\circ \\div 2 = ${baseAng}^\\circ$이다.`;
      return { question, figure, answer: baseAng, solution };
    }
  });

  // 묶음 17-A (번호 35) - 2단계
  T.push({
    id: 'w41018',
    name: '정삼각형에서 한 각의 크기 알기',
    pages: [35],
    level: 2,
    gen(R) {
      const hideIdx = R.int(0, 2);
      const angles = [0, 1, 2].map(i => (i === hideIdx ? { v: 60, show: '□°' } : { v: 60, show: '60°' }));
      const figure = {
        tool: 'drawAngleExact',
        input: {
          kind: 'triangle',
          angles
        }
      };
      const question = `도형은 정삼각형입니다. □ 안에 알맞은 수를 쓰세요.`;
      const solution = `정삼각형은 세 각의 크기가 모두 $60^\\circ$로 같으므로 □ 안에 알맞은 수는 $60$이다.`;
      return { question, figure, answer: 60, solution };
    }
  });

  // 묶음 17-B (번호 36) - 2단계
  T.push({
    id: 'w41019',
    name: '정삼각형에서 변의 길이와 각의 크기 구하기',
    pages: [36],
    level: 2,
    gen(R) {
      const side = R.int(4, 19);
      const namesPool = [
        ['ㄱ', 'ㄴ', 'ㄷ'],
        ['ㄴ', 'ㄷ', 'ㄹ'],
        ['ㄱ', 'ㄷ', 'ㄹ'],
        ['ㄷ', 'ㄹ', 'ㅁ']
      ];
      const [p0, p1, p2] = R.pick(namesPool);
      const askSide = R.pick([`변 ${p1}${p2}`, `변 ${p0}${p2}`]);
      const askAng = R.pick([`각 ${p1}${p0}${p2}`, `각 ${p0}${p1}${p2}`, `각 ${p0}${p2}${p1}`]);
      const figure = {
        tool: 'drawTriGeoE121H',
        input: {
          w: 320,
          h: 185,
          polys: [{ pts: [[160, 32], [88, 156], [232, 156]] }],
          sides: [{ a: [160, 32], b: [88, 156], label: `${side} cm` }],
          pts: [
            { x: 160, y: 18, label: p0 },
            { x: 72, y: 160, label: p1 },
            { x: 248, y: 160, label: p2 }
          ]
        }
      };
      const correct = `${askSide}: $${side}\\text{ cm}$, ${askAng}: $60^\\circ$`;
      const wrongs = [
        `${askSide}: $${side}\\text{ cm}$, ${askAng}: $90^\\circ$`,
        `${askSide}: $${side * 2}\\text{ cm}$, ${askAng}: $60^\\circ$`,
        `${askSide}: $${side * 3}\\text{ cm}$, ${askAng}: $60^\\circ$`,
        `${askSide}: $${side}\\text{ cm}$, ${askAng}: $45^\\circ$`,
        `${askSide}: $${side + 2}\\text{ cm}$, ${askAng}: $90^\\circ$`
      ];
      const ch = H.choices(R, correct, wrongs);
      const question = `삼각형 ${p0}${p1}${p2}은 정삼각형입니다. ${askSide}의 길이와 ${askAng}의 크기를 차례로 바르게 짝 지은 것을 고르세요.`;
      const solution = `정삼각형은 세 변의 길이가 모두 같고 세 각의 크기가 모두 $60^\\circ$이므로 ${askSide}의 길이는 $${side}\\text{ cm}$이고, ${askAng}의 크기는 $60^\\circ$이다.`;
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 18 (번호 37, 38) - 2단계
  T.push({
    id: 'w41020',
    name: '세 변의 길이가 같은 삼각형에서 각의 크기 구하기',
    pages: [37, 38],
    level: 2,
    gen(R) {
      const side = R.int(5, 19);
      const hideIdx = R.int(0, 2);
      const angles = [
        { v: 0, p: 1, q: 2, label: '□°' },
        { v: 1, p: 2, q: 0, label: '□°' },
        { v: 2, p: 0, q: 1, label: '□°' }
      ];
      const figure = {
        tool: 'drawTriGeoE123H',
        input: {
          mode: 'singleTri',
          pts: [[160, 28], [84, 160], [236, 160]],
          sides: [
            { a: 0, b: 1, label: `${side} cm` },
            { a: 0, b: 2, label: `${side} cm` },
            { a: 1, b: 2, label: `${side} cm` }
          ],
          angles: [angles[hideIdx]]
        }
      };
      const question = `그림을 보고 □ 안에 알맞은 수를 쓰세요.`;
      const solution = `세 변의 길이가 $${side}\\text{ cm}$로 모두 같으므로 정삼각형이고, 정삼각형의 한 각의 크기는 $60^\\circ$이다.`;
      return { question, figure, answer: 60, solution };
    }
  });

  // 묶음 19 (번호 39, 40) - 3단계
  T.push({
    id: 'w41021',
    name: '주어진 삼각형이 정삼각형이 아닌 이유 설명하기',
    pages: [39, 40],
    level: 3,
    gen(R) {
      const a1 = R.pick([64, 66, 68, 70, 72, 74, 75, 76]);
      const a2 = R.pick([46, 48, 50, 52, 54, 55, 56, 58]);
      const a3 = 180 - a1 - a2;
      const figure = {
        tool: 'drawAngleExact',
        input: {
          kind: 'triangle',
          angles: [
            { v: a1, show: `${a1}°` },
            { v: a2, show: `${a2}°` },
            null
          ]
        }
      };
      const correct = `㉠ $${a2}$, ㉡ $${a3}$, ㉢ $60$`;
      const wrongs = [...new Set([
        `㉠ $${a2}$, ㉡ $${a3 + 10}$, ㉢ $60$`,
        `㉠ $${a3}$, ㉡ $${a2}$, ㉢ $60$`,
        `㉠ $${a2}$, ㉡ $${a3}$, ㉢ $90$`,
        `㉠ $${a1}$, ㉡ $${a3}$, ㉢ $60$`,
        `㉠ $${a2}$, ㉡ $${a3 - 10}$, ㉢ $180$`
      ].filter(x => x !== correct))];
      const ch = H.choices(R, correct, wrongs);
      const question = `다음 도형이 정삼각형이 아닌 이유를 쓴 것입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n[이유] 나머지 한 각의 크기는 $180^\\circ - ${a1}^\\circ -$ ㉠$^\\circ =$ ㉡$^\\circ$입니다. 따라서 세 각의 크기가 모두 ㉢$^\\circ$가 아니므로 정삼각형이 아닙니다.`;
      const solution = `나머지 한 각의 크기는 $180^\\circ - ${a1}^\\circ - ${a2}^\\circ = ${a3}^\\circ$이고, 정삼각형은 세 각의 크기가 모두 $60^\\circ$여야 하므로 ㉠은 $${a2}$, ㉡은 $${a3}$, ㉢은 $60$이다.`;
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 20 (번호 41, 42) - 3단계
  T.push({
    id: 'w41022',
    name: '정삼각형 여러 개를 이어 붙인 도형에서 각의 크기 구하기',
    pages: [41, 42],
    level: 3,
    gen(R) {
      const count = R.pick([2, 3]);
      const labelSets = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'],
        ['ㄱ', 'ㄷ', 'ㄹ', 'ㅁ'],
        ['ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'],
        ['ㄷ', 'ㄹ', 'ㅁ', 'ㅂ']
      ];
      const labels = R.pick(labelSets);
      const target = count === 2 ? R.pick(['top', 'bottom']) : 'right';
      const figure = {
        tool: 'drawEqGlueAnglew410',
        input: { count, labels, target }
      };
      let angleName;
      if (count === 2) {
        angleName = target === 'top'
          ? `각 ${labels[1]}${labels[0]}${labels[3]}`
          : `각 ${labels[1]}${labels[2]}${labels[3]}`;
      } else {
        angleName = `각 ${labels[0]}${labels[3]}${labels[2]}`;
      }
      const question = `크기가 같은 정삼각형 $${count}$개를 겹치지 않게 이어 붙여 만든 도형입니다. ${angleName}의 크기는 몇 도인지 구하세요.`;
      const solution = `정삼각형의 한 각의 크기는 $60^\\circ$이고, ${angleName}은 정삼각형의 두 각이 모인 것이므로 $60^\\circ + 60^\\circ = 120^\\circ$이다.`;
      return { question, figure, answer: 120, solution };
    }
  });

  // 묶음 21 (번호 43, 44) - 3단계
  T.push({
    id: 'w41023',
    name: '삼각형을 예각삼각형, 직각삼각형, 둔각삼각형으로 분류하기',
    pages: [43, 44],
    level: 3,
    gen(R) {
      const acutePool = [
        [[50, 14], [18, 82], [82, 82]],
        [[50, 84], [16, 18], [84, 18]],
        [[34, 16], [14, 82], [62, 82]]
      ];
      const rightPool = [
        [[18, 16], [18, 82], [82, 82]],
        [[16, 20], [84, 20], [84, 82]]
      ];
      const obtusePool = [
        [[14, 18], [38, 80], [88, 80]],
        [[50, 50], [10, 82], [90, 82]],
        [[10, 50], [90, 50], [38, 80]]
      ];
      const ac = R.sample(acutePool, 2).map(pts => ({ pts, type: '예각삼각형' }));
      const ri = R.sample(rightPool, 2).map(pts => ({ pts, type: '직각삼각형' }));
      const ob = R.sample(obtusePool, 2).map(pts => ({ pts, type: '둔각삼각형' }));
      const mixed = R.shuffle([...ac, ...ri, ...ob]);
      const labels = ['가', '나', '다', '라', '마', '바'];
      const items = mixed.map((it, i) => ({ label: labels[i], pts: it.pts }));
      const askType = R.pick(['예각삼각형', '직각삼각형', '둔각삼각형']);
      const figure = {
        tool: 'drawTriChoicesE123H',
        input: {
          mode: 'boxTris',
          items
        }
      };
      const correctPair = mixed
        .map((it, i) => (it.type === askType ? labels[i] : null))
        .filter(Boolean)
        .join(', ');
      const allPairs = [];
      for (let i = 0; i < 6; i++) {
        for (let j = i + 1; j < 6; j++) {
          const p = `${labels[i]}, ${labels[j]}`;
          if (p !== correctPair) allPairs.push(p);
        }
      }
      const wrongs = R.sample(allPairs, 6);
      const ch = H.choices(R, correctPair, wrongs);
      const descMap = {
        예각삼각형: '세 각이 모두 예각인 예각삼각형',
        직각삼각형: '직각이 있는 직각삼각형',
        둔각삼각형: '둔각이 있는 둔각삼각형'
      };
      const question = `삼각형을 보고 ${askType}을 모두 찾아 바르게 짝 지은 것을 고르세요.`;
      const solution = `${descMap[askType]}은 ${correctPair}이다.`;
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 22 (번호 45) - 2단계
  T.push({
    id: 'w41024',
    name: '정삼각형에서 한 변의 길이로 다른 변의 길이 구하기',
    pages: [45],
    level: 2,
    gen(R) {
      const side = R.int(5, 24);
      const namesPool = [
        ['ㄱ', 'ㄴ', 'ㄷ'],
        ['ㄴ', 'ㄷ', 'ㄹ'],
        ['ㄱ', 'ㄷ', 'ㄹ'],
        ['ㄷ', 'ㄹ', 'ㅁ']
      ];
      const [p0, p1, p2] = R.pick(namesPool);
      const orient = R.pick(['left', 'right', 'up']);
      let polys, sides, pts;
      if (orient === 'left') {
        polys = [{ pts: [[230, 30], [110, 99], [230, 168]] }];
        sides = [{ a: [110, 99], b: [230, 168], label: `${side} cm` }];
        pts = [
          { x: 235, y: 18, label: p0 },
          { x: 94, y: 103, label: p1 },
          { x: 235, y: 186, label: p2 }
        ];
      } else if (orient === 'right') {
        polys = [{ pts: [[110, 30], [110, 168], [230, 99]] }];
        sides = [{ a: [110, 30], b: [230, 99], label: `${side} cm` }];
        pts = [
          { x: 105, y: 18, label: p0 },
          { x: 105, y: 186, label: p1 },
          { x: 246, y: 103, label: p2 }
        ];
      } else {
        polys = [{ pts: [[170, 30], [100, 152], [240, 152]] }];
        sides = [{ a: [100, 152], b: [240, 152], label: `${side} cm` }];
        pts = [
          { x: 170, y: 18, label: p0 },
          { x: 84, y: 156, label: p1 },
          { x: 256, y: 156, label: p2 }
        ];
      }
      const figure = {
        tool: 'drawTriGeoE121H',
        input: {
          w: 320,
          h: 195,
          polys,
          sides,
          pts
        }
      };
      const askSide = orient === 'up' ? `변 ${p0}${p1}` : `변 ${p0}${p2}`;
      const question = `다음 도형은 정삼각형입니다. ${askSide}의 길이는 몇 $\\text{cm}$인지 구하세요.`;
      const solution = `정삼각형은 세 변의 길이가 모두 같으므로 ${askSide}의 길이는 $${side}\\text{ cm}$이다.`;
      return { question, figure, answer: side, solution };
    }
  });

  return {
    unit: 'w410',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w410',e)}}
