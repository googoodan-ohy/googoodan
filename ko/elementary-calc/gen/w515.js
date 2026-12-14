// ---- w515
if(!CALLS['w515']){CALLS['w515']=1;try{
REGISTER((function (H) {
  const T = [];

  function texF(n, d) {
    const g = H.gcd(n, d);
    n /= g; d /= g;
    if (d === 1) return String(n);
    const w = Math.floor(n / d), r = n % d;
    if (w === 0) return '\\frac{' + r + '}{' + d + '}';
    return w + '\\frac{' + r + '}{' + d + '}';
  }
  function texM(w, n, d) {
    return (w ? w : '') + '\\frac{' + n + '}{' + d + '}';
  }
  function toolF(n, d) {
    const g = H.gcd(n, d);
    n /= g; d /= g;
    if (d === 1) return String(n);
    const w = Math.floor(n / d), r = n % d;
    if (w === 0) return 'F(' + r + ',' + d + ')';
    return 'M(' + w + ',' + r + ',' + d + ')';
  }
  function fracChoices(R, ansN, ansD, extraPairs) {
    const g0 = H.gcd(ansN, ansD);
    const rn = ansN / g0, rd = ansD / g0;
    const correct = '$' + texF(rn, rd) + '$';
    const cands = [];
    for (const [n, d] of (extraPairs || [])) {
      if (n > 0 && d > 1) cands.push('$' + texF(n, d) + '$');
    }
    for (const dn of [-3, -2, -1, 1, 2, 3, 4, 5]) {
      if (rn + dn > 0) cands.push('$' + texF(rn + dn, rd) + '$');
    }
    for (const dd of [-2, -1, 1, 2, 3]) {
      if (rd + dd > 1 && rn > 0) cands.push('$' + texF(rn, rd + dd) + '$');
    }
    return H.choices(R, correct, cands);
  }

  const COPRIME_PAIRS = [
    [2, 3], [2, 5], [2, 7], [2, 9],
    [3, 4], [3, 5], [3, 7], [3, 8], [3, 10],
    [4, 5], [4, 7], [4, 9],
    [5, 6], [5, 7], [5, 8], [5, 9],
    [6, 7], [7, 8], [7, 9]
  ];
  const NONCOPRIME_PAIRS = [
    [4, 6], [4, 10], [6, 8], [6, 9], [6, 10],
    [8, 10], [8, 12], [9, 12], [10, 12], [10, 15], [12, 16]
  ];
  const MULT_PAIRS = [
    [2, 4], [2, 6], [2, 8], [2, 10], [2, 12],
    [3, 6], [3, 9], [3, 12], [3, 15],
    [4, 8], [4, 12], [4, 16], [5, 10], [5, 15],
    [6, 12], [6, 18], [7, 14], [8, 16], [9, 18]
  ];
  const ALL_DIFF_PAIRS = [...COPRIME_PAIRS, ...NONCOPRIME_PAIRS, ...MULT_PAIRS];

  function pickProperPair(R, pool) {
    const [a, b] = R.pick(pool || ALL_DIFF_PAIRS);
    const [d1, d2] = R.int(0, 1) ? [a, b] : [b, a];
    let n1 = R.int(1, d1 - 1), n2 = R.int(1, d2 - 1);
    let tries = 0;
    while ((H.gcd(n1, d1) > 1 || H.gcd(n2, d2) > 1) && tries++ < 20) {
      n1 = R.int(1, d1 - 1);
      n2 = R.int(1, d2 - 1);
    }
    return [n1, d1, n2, d2];
  }

  // 묶음 1 (번호 1, 2, 3, 4) - 4단계: 대분수의 뺄셈 문장제 (누가 얼마나 더 많이 사용했는지)
  T.push({
    id: 'w51501',
    name: '누가 얼마나 더 많이 사용했는지 구하기 (대분수의 뺄셈)',
    pages: [1, 2, 3, 4],
    level: 4,
    gen(R) {
      const items = [
        { subj: '실과 시간에 카네이션 만들기를 했습니다.', mat: '색종이', unit: '장' },
        { subj: '실과 시간에 부메랑 만들기를 했습니다.', mat: '도화지', unit: '장' },
        { subj: '미술 시간에 바람개비 만들기를 했습니다.', mat: '수수깡', unit: '개' },
        { subj: '미술 시간에 팔찌 만들기를 했습니다.', mat: '리본', unit: 'm' },
        { subj: '실과 시간에 주머니 만들기를 했습니다.', mat: '천', unit: 'm' },
        { subj: '미술 시간에 가면 만들기를 했습니다.', mat: '한지', unit: '장' }
      ];
      const names = ['주아', '선숙', '정수', '현철', '선영', '유현', '민준', '서연', '지호', '하은'];
      const [p1, p2] = R.sample(names, 2);
      const it = R.pick(items);

      let n1, d1, n2, d2;
      let tries = 0;
      do {
        [n1, d1, n2, d2] = pickProperPair(R, [...COPRIME_PAIRS, ...NONCOPRIME_PAIRS]);
      } while (n1 * d2 >= n2 * d1 && tries++ < 30);
      if (n1 * d2 >= n2 * d1) { d1 = 7; n1 = 2; d2 = 3; n2 = 2; }

      const wSmall = R.int(2, 6);
      const wBig = wSmall + 1;
      const L = H.lcm(d1, d2);
      const vBig = (wBig * d1 + n1) * (L / d1);
      const vSmall = (wSmall * d2 + n2) * (L / d2);
      const diffN = vBig - vSmall;
      const g = H.gcd(diffN, L);
      const ansTex = texF(diffN / g, L / g);
      const wrongDiffN = (L + (n2 * (L / d2) - n1 * (L / d1))) % L || 1;
      const g2 = H.gcd(wrongDiffN, L);
      const wrongTex1 = texF(wrongDiffN / g2, L / g2);
      const wrongTex2 = texF((diffN + L) / H.gcd(diffN + L, L), L / H.gcd(diffN + L, L));
      const wrongTex3 = texF(Math.max(1, diffN - 1) / H.gcd(Math.max(1, diffN - 1), L), L / H.gcd(Math.max(1, diffN - 1), L));

      const firstIsBig = R.int(0, 1) === 1;
      const f1 = firstIsBig ? texM(wBig, n1, d1) : texM(wSmall, n2, d2);
      const f2 = firstIsBig ? texM(wSmall, n2, d2) : texM(wBig, n1, d1);
      const winner = firstIsBig ? p1 : p2;
      const loser = firstIsBig ? p2 : p1;

      const u = it.unit;
      const correct = winner + ', $' + ansTex + '$ ' + u;
      const wrongs = [
        loser + ', $' + ansTex + '$ ' + u,
        winner + ', $' + wrongTex1 + '$ ' + u,
        loser + ', $' + wrongTex1 + '$ ' + u,
        winner + ', $' + wrongTex2 + '$ ' + u,
        winner + ', $' + wrongTex3 + '$ ' + u,
        loser + ', $' + wrongTex2 + '$ ' + u
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const fBig = texM(wBig, n1, d1);
      const fSmall = texM(wSmall, n2, d2);

      return {
        question: `${it.subj} ${it.mat}${H.josa(it.mat, '을를')} ${p1}${H.josa(p1, '은는')} $${f1}$${u} 사용했고, ${p2}${H.josa(p2, '은는')} $${f2}$${u} 사용했습니다. 누가 ${it.mat}${H.josa(it.mat, '을를')} 더 많이 사용했는지, 두 사람이 사용한 양의 차이는 얼마인지 바르게 짝 지은 것을 고르세요.`,
        choices,
        answer,
        solution: `$${fBig} > ${fSmall}$이므로 ${winner}${H.josa(winner, '이가')} $${fBig} - ${fSmall} = ${ansTex}$(${u}) 더 많이 사용했다.`
      };
    }
  });

  // 묶음 2 (번호 5, 6) - 3단계: 상자 표에 두 진분수의 합 구하기 (합 < 1)
  T.push({
    id: 'w51502',
    name: '상자에서 두 진분수의 합 구하기',
    pages: [5, 6],
    level: 3,
    gen(R) {
      let n1, d1, n2, d2, L, sumN;
      let tries = 0;
      do {
        [n1, d1, n2, d2] = pickProperPair(R, [...MULT_PAIRS, ...NONCOPRIME_PAIRS]);
        L = H.lcm(d1, d2);
        sumN = n1 * (L / d1) + n2 * (L / d2);
      } while (sumN >= L && tries++ < 40);
      if (sumN >= L) { n1 = 1; d1 = 4; n2 = 3; d2 = 8; L = 8; sumN = 5; }

      const useDiagram = R.int(0, 1) === 0;
      const figure = useDiagram
        ? { tool: 'drawFracDiagramE168H', input: { mode: 'sumBox', top: [`F(${n1},${d1})`, `F(${n2},${d2})`], bot: '㉠', shape: 'rect', color: R.pick(['초록', '노랑', '보라']) } }
        : { tool: 'drawFracBoxE169H', input: { mode: 'table', sub: 'row3', cells: [`F(${n1},${d1})`, `F(${n2},${d2})`, '[㉠]'] } };

      const { choices, answer } = fracChoices(R, sumN, L, [
        [n1 + n2, d1 + d2],
        [n1 + n2, L],
        [Math.abs(n1 * (L / d1) - n2 * (L / d2)) || 1, L]
      ]);

      return {
        question: '빈칸 ㉠에 두 분수의 합으로 알맞은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$\\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}} = \\frac{${n1 * (L / d1)}}{${L}} + \\frac{${n2 * (L / d2)}}{${L}} = ${texF(sumN, L)}$이다.`
      };
    }
  });

  // 묶음 3 - 덧셈 (번호 7, 8, 11) - 4단계: 두 진분수의 덧셈식 크기 비교
  T.push({
    id: 'w51503',
    name: '진분수의 덧셈식 계산 결과 크기 비교',
    pages: [7, 8, 11],
    level: 4,
    gen(R) {
      let n1, d1, n2, d2, n3, d3, n4, d4;
      let tries = 0;
      do {
        [n1, d1, n2, d2] = pickProperPair(R, ALL_DIFF_PAIRS);
        [n3, d3, n4, d4] = pickProperPair(R, ALL_DIFF_PAIRS);
      } while ((d1 === d3 && d2 === d4 && n1 === n3 && n2 === n4) && tries++ < 20);

      const L1 = H.lcm(d1, d2), s1 = n1 * (L1 / d1) + n2 * (L1 / d2);
      const L2 = H.lcm(d3, d4), s2 = n3 * (L2 / d3) + n4 * (L2 / d4);
      const lhs = s1 * L2, rhs = s2 * L1;
      const sign = lhs > rhs ? '>' : lhs < rhs ? '<' : '=';

      const figure = {
        tool: 'drawFracBoxE168H',
        input: {
          mode: 'compare',
          left: `F(${n1},${d1}) + F(${n2},${d2})`,
          right: `F(${n3},${d3}) + F(${n4},${d4})`
        }
      };

      const e1 = `\\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}}`;
      const e2 = `\\frac{${n3}}{${d3}} + \\frac{${n4}}{${d4}}`;
      const correct = `$${e1} ${sign} ${e2}$`;
      const otherSigns = ['>', '=', '<'].filter(x => x !== sign);
      const wrongs = [
        `$${e1} ${otherSigns[0]} ${e2}$`,
        `$${e1} ${otherSigns[1]} ${e2}$`,
        `$\\frac{${n1}}{${d1}} - \\frac{${n2}}{${d2}} > ${e2}$`,
        `$${e1} < \\frac{${n3}}{${d3}} - \\frac{${n4}}{${d4}}$`,
        `$\\frac{${n1}}{${d1}} + \\frac{${n3}}{${d3}} = \\frac{${n2}}{${d2}} + \\frac{${n4}}{${d4}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '계산 결과의 크기를 바르게 비교한 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${e1} = ${texF(s1, L1)}$, $${e2} = ${texF(s2, L2)}$이므로 $${e1} ${sign} ${e2}$이다.`
      };
    }
  });

  // 묶음 3 - 뺄셈 (번호 9, 10) - 4단계: 진분수의 뺄셈과 덧셈/뺄셈 계산 결과 크기 비교
  T.push({
    id: 'w51504',
    name: '진분수의 뺄셈이 포함된 식의 계산 결과 크기 비교',
    pages: [9, 10],
    level: 4,
    gen(R) {
      let n1, d1, n2, d2, n3, d3, n4, d4;
      let tries = 0;
      do {
        [n1, d1, n2, d2] = pickProperPair(R, ALL_DIFF_PAIRS);
      } while (n1 * d2 <= n2 * d1 && tries++ < 30);
      if (n1 * d2 <= n2 * d1) { n1 = 7; d1 = 8; n2 = 1; d2 = 3; }

      const rightIsSub = R.int(0, 1) === 0;
      tries = 0;
      do {
        [n3, d3, n4, d4] = pickProperPair(R, ALL_DIFF_PAIRS);
      } while (rightIsSub && n3 * d4 <= n4 * d3 && tries++ < 30);
      if (rightIsSub && n3 * d4 <= n4 * d3) { n3 = 4; d3 = 5; n4 = 2; d4 = 3; }

      const L1 = H.lcm(d1, d2), s1 = n1 * (L1 / d1) - n2 * (L1 / d2);
      const L2 = H.lcm(d3, d4);
      const s2 = rightIsSub ? (n3 * (L2 / d3) - n4 * (L2 / d4)) : (n3 * (L2 / d3) + n4 * (L2 / d4));
      const lhs = s1 * L2, rhs = s2 * L1;
      const sign = lhs > rhs ? '>' : lhs < rhs ? '<' : '=';
      const op2 = rightIsSub ? '-' : '+';

      const figure = {
        tool: 'drawFracBoxE168H',
        input: {
          mode: 'compare',
          left: `F(${n1},${d1}) - F(${n2},${d2})`,
          right: `F(${n3},${d3}) ${op2} F(${n4},${d4})`
        }
      };

      const e1 = `\\frac{${n1}}{${d1}} - \\frac{${n2}}{${d2}}`;
      const e2 = `\\frac{${n3}}{${d3}} ${op2} \\frac{${n4}}{${d4}}`;
      const correct = `$${e1} ${sign} ${e2}$`;
      const otherSigns = ['>', '=', '<'].filter(x => x !== sign);
      const wrongs = [
        `$${e1} ${otherSigns[0]} ${e2}$`,
        `$${e1} ${otherSigns[1]} ${e2}$`,
        `$\\frac{${n2}}{${d2}} - \\frac{${n1}}{${d1}} > ${e2}$`,
        `$${e1} = \\frac{${n3}}{${d3}} + \\frac{${n4}}{${d4}} + 1$`,
        `$\\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}} < \\frac{${n3}}{${d3}} - \\frac{${n4}}{${d4}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '계산 결과의 크기를 바르게 비교한 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${e1} = ${texF(s1, L1)}$, $${e2} = ${texF(s2, L2)}$이므로 $${e1} ${sign} ${e2}$이다.`
      };
    }
  });

  // 묶음 4 - 문장제 (번호 12, 14) - 4단계: 진분수의 덧셈 실생활 문장제
  T.push({
    id: 'w51505',
    name: '진분수의 덧셈 문장제 (무게의 합)',
    pages: [12, 14],
    level: 4,
    gen(R) {
      const names = ['윤아', '지민', '태호', '서준', '하린', '도윤', '수아', '민서'];
      const name = R.pick(names);
      const scenes = [
        { intro: '송편은 멥쌀가루를 반죽하여 소를 넣고 반달 모양으로 빚어서 찐 떡입니다.', a: '깨 송편', b: '밤 송편', verb: '빚었습니다', q: '빚은 송편은 모두 몇 $\\text{kg}$인지' },
        { intro: '만두는 밀가루 반죽을 얇게 밀어 소를 넣고 빚은 음식입니다.', a: '고기만두', b: '김치만두', verb: '만들었습니다', q: '만든 만두는 모두 몇 $\\text{kg}$인지' },
        { intro: '주말에 가족과 함께 과일 농장에 가서 과일을 땄습니다.', a: '딸기', b: '방울토마토', verb: '땄습니다', q: '딴 과일은 모두 몇 $\\text{kg}$인지' },
        { intro: '제과점에서 빵을 만들려고 재료를 준비했습니다.', a: '밀가루', b: '설탕', verb: '사용했습니다', q: '사용한 재료는 모두 몇 $\\text{kg}$인지' }
      ];
      const sc = R.pick(scenes);

      let n1, d1, n2, d2, L, sumN;
      let tries = 0;
      do {
        [n1, d1, n2, d2] = pickProperPair(R, [...MULT_PAIRS, ...NONCOPRIME_PAIRS]);
        L = H.lcm(d1, d2);
        sumN = n1 * (L / d1) + n2 * (L / d2);
      } while (sumN >= L && tries++ < 30);
      if (sumN >= L) { n1 = 4; d1 = 7; n2 = 3; d2 = 14; L = 14; sumN = 11; }

      const { choices, answer } = fracChoices(R, sumN, L, [
        [n1 + n2, d1 + d2],
        [n1 + n2, L],
        [Math.abs(n1 * (L / d1) - n2 * (L / d2)) || 1, L]
      ]);

      return {
        question: `${sc.intro} ${name}${H.josa(name, '은는')} ${sc.a} $\\frac{${n1}}{${d1}}\\text{ kg}$과 ${sc.b} $\\frac{${n2}}{${d2}}\\text{ kg}$을 ${sc.verb}. ${name}${H.josa(name, '이가')} ${sc.q} 기약분수로 바르게 나타낸 것을 고르세요.`,
        choices,
        answer,
        solution: `$\\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}} = \\frac{${n1 * (L / d1)}}{${L}} + \\frac{${n2 * (L / d2)}}{${L}} = ${texF(sumN, L)}$($\\text{kg}$)이다.`
      };
    }
  });

  // 묶음 4 - 거리 지도 (번호 13, 15) - 4단계: 세 장소를 거치는 거리 합 구하기
  T.push({
    id: 'w51506',
    name: '세 장소를 거치는 거리 구하기 (진분수의 덧셈)',
    pages: [13, 15],
    level: 4,
    gen(R) {
      const placeSets = [
        [{ name: '집', icon: 'house' }, { name: '식당', icon: 'store' }, { name: '은행', icon: 'bank' }],
        [{ name: '학교', icon: 'school' }, { name: '경찰서', icon: 'police' }, { name: '공원', icon: 'park' }],
        [{ name: '도서관', icon: 'school' }, { name: '문구점', icon: 'store' }, { name: '우체국', icon: 'bank' }],
        [{ name: '집', icon: 'house' }, { name: '학교', icon: 'school' }, { name: '공원', icon: 'park' }]
      ];
      const places = R.pick(placeSets);

      let n1, d1, n2, d2, L, sumN;
      let tries = 0;
      do {
        [n1, d1, n2, d2] = pickProperPair(R, [...NONCOPRIME_PAIRS, ...COPRIME_PAIRS]);
        L = H.lcm(d1, d2);
        sumN = n1 * (L / d1) + n2 * (L / d2);
      } while (sumN >= L && tries++ < 30);
      if (sumN >= L) { n1 = 5; d1 = 12; n2 = 4; d2 = 15; L = 60; sumN = 41; }

      const figure = {
        tool: 'drawFracFlowMapE170H',
        input: {
          mode: 'lineRoute',
          places,
          dists: [`${n1}/${d1} km`, `${n2}/${d2} km`]
        }
      };

      const { choices, answer } = fracChoices(R, sumN, L, [
        [n1 + n2, d1 + d2],
        [n1 + n2, L],
        [Math.abs(n1 * (L / d1) - n2 * (L / d2)) || 1, L]
      ]);

      const p0 = places[0].name, p1 = places[1].name, p2 = places[2].name;
      return {
        question: `${p0}에서 ${p1}${H.josa(p1, '을를')} 거쳐 ${p2}까지 가는 거리는 몇 $\\text{km}$인지 고르세요.`,
        figure,
        choices,
        answer,
        solution: `$\\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}} = \\frac{${n1 * (L / d1)}}{${L}} + \\frac{${n2 * (L / d2)}}{${L}} = ${texF(sumN, L)}$($\\text{km}$)이다.`
      };
    }
  });

  // 묶음 5 (번호 16, 17) - 3단계: 사각형 격자 모형을 보고 진분수의 덧셈 빈칸 채우기
  T.push({
    id: 'w51507',
    name: '사각형 격자 모형을 보고 진분수의 덧셈하기',
    pages: [16, 17],
    level: 3,
    gen(R) {
      const smallPairs = [
        [2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7]
      ];
      const [a, b] = R.pick(smallPairs);
      const [d1, d2] = R.int(0, 1) ? [a, b] : [b, a];
      let n1 = R.int(1, d1 - 1), n2 = R.int(1, d2 - 1);
      if (n1 * d2 + n2 * d1 <= d1 * d2) {
        n1 = d1 - 1;
        n2 = d2 - 1;
      }
      const L = d1 * d2;
      const c1 = n1 * d2;
      const c2 = n2 * d1;
      const sumN = c1 + c2;
      const rem = sumN - L;
      const color = R.pick(['파랑', '초록', '보라', '노랑']);

      const figure = {
        tool: 'drawFracVisualE169H',
        input: {
          mode: 'gridAdd',
          rows: d1,
          cols: d2,
          g1: { count: c1, dir: 'h', color },
          g2: { count: c2, dir: 'v', color },
          resGrids: [{ c1, c2: L - c1 }, { c1: 0, c2: rem }],
          eqLines: [`F(${n1},${d1}) + F(${n2},${d2}) = F([㉠],${L}) + F([㉡],${L}) = M(1,[㉢],${L})`]
        }
      };

      const correct = `㉠ $${c1}$, ㉡ $${c2}$, ㉢ $${rem}$`;
      const wrongs = [
        `㉠ $${c2}$, ㉡ $${c1}$, ㉢ $${rem}$`,
        `㉠ $${n1}$, ㉡ $${n2}$, ㉢ $${n1 + n2}$`,
        `㉠ $${c1}$, ㉡ $${c2}$, ㉢ $${sumN}$`,
        `㉠ $${c1}$, ㉡ $${c2}$, ㉢ $${rem + 1}$`,
        `㉠ $${c1 + 1}$, ㉡ $${c2}$, ㉢ $${rem + 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$\\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}} = \\frac{${c1}}{${L}} + \\frac{${c2}}{${L}} = \\frac{${sumN}}{${L}} = 1\\frac{${rem}}{${L}}$이므로 ㉠은 $${c1}$, ㉡은 $${c2}$, ㉢은 $${rem}$이다.`
      };
    }
  });

  // 묶음 6 (번호 18) - 4단계: 가로 화살표 덧셈 표에서 빈칸 채우기
  T.push({
    id: 'w51508',
    name: '화살표 덧셈 표에서 두 분수의 합 구하기',
    pages: [18],
    level: 4,
    gen(R) {
      const pairs1 = [[10, 3], [8, 3], [6, 5], [9, 4], [12, 5]];
      const pairs2 = [[8, 6], [9, 6], [10, 4], [12, 8], [15, 6]];
      const [d1, d2] = R.pick(pairs1);
      const [d3, d4] = R.pick(pairs2);
      const n1 = R.int(d1 - 3, d1 - 1);
      const n2 = R.int(1, d2 - 1);
      const n3 = d3 + R.int(1, d3 - 1);
      const n4 = d4 + R.int(1, d4 - 1);

      const L1 = H.lcm(d1, d2), s1 = n1 * (L1 / d1) + n2 * (L1 / d2);
      const L2 = H.lcm(d3, d4), s2 = n3 * (L2 / d3) + n4 * (L2 / d4);

      const figure = {
        tool: 'drawFracTableMatchE170H',
        input: {
          mode: 'opGrid',
          style: 'arrows',
          top: ['+'],
          left: [],
          cells: [
            [`${n1}/${d1}`, `${n2}/${d2}`, '[㉠]'],
            [`${n3}/${d3}`, `${n4}/${d4}`, '[㉡]']
          ]
        }
      };

      const t1 = texF(s1, L1), t2 = texF(s2, L2);
      const w1a = texF(s1 + 1, L1), w1b = texF(Math.max(1, s1 - 1), L1);
      const w2a = texF(s2 + 1, L2), w2b = texF(Math.max(1, s2 - 1), L2);

      const correct = `㉠ $${t1}$, ㉡ $${t2}$`;
      const wrongs = [
        `㉠ $${t1}$, ㉡ $${w2a}$`,
        `㉠ $${w1a}$, ㉡ $${t2}$`,
        `㉠ $${w1b}$, ㉡ $${w2b}$`,
        `㉠ $${t2}$, ㉡ $${t1}$`,
        `㉠ $${w1a}$, ㉡ $${w2b}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '빈칸 ㉠, ㉡에 알맞은 분수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `㉠ $\\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}} = ${t1}$, ㉡ $\\frac{${n3}}{${d3}} + \\frac{${n4}}{${d4}} = ${t2}$이다.`
      };
    }
  });

  // 묶음 7 (번호 19) - 3단계: 받아올림이 없는 대분수의 덧셈 (한 분모가 다른 분모의 배수)
  T.push({
    id: 'w51509',
    name: '받아올림이 없는 대분수의 덧셈',
    pages: [19],
    level: 3,
    gen(R) {
      let n1, d1, n2, d2, L, sumN;
      let tries = 0;
      do {
        [n1, d1, n2, d2] = pickProperPair(R, MULT_PAIRS);
        L = H.lcm(d1, d2);
        sumN = n1 * (L / d1) + n2 * (L / d2);
      } while (sumN >= L && tries++ < 40);
      if (sumN >= L) { n1 = 2; d1 = 3; n2 = 1; d2 = 15; L = 15; sumN = 11; }

      const w1 = R.int(1, 5), w2 = R.int(1, 5);
      const totalN = (w1 + w2) * L + sumN;

      const figure = {
        tool: 'drawFracBoxE171H',
        input: {
          mode: 'box',
          lines: [`M(${w1},${n1},${d1}) + M(${w2},${n2},${d2})`],
          boxed: true
        }
      };

      const { choices, answer } = fracChoices(R, totalN, L, [
        [(w1 + w2) * L + n1 + n2, L],
        [(w1 + w2 + 1) * L + sumN, L]
      ]);

      return {
        question: '다음 식을 계산한 값을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${w1}\\frac{${n1}}{${d1}} + ${w2}\\frac{${n2}}{${d2}} = ${w1}\\frac{${n1 * (L / d1)}}{${L}} + ${w2}\\frac{${n2 * (L / d2)}}{${L}} = ${texF(totalN, L)}$이다.`
      };
    }
  });

  // 묶음 8 (번호 20) - 3단계: 단위가 있는 대분수의 덧셈 (받아올림 있음)
  T.push({
    id: 'w51510',
    name: '단위가 있는 대분수의 덧셈',
    pages: [20],
    level: 3,
    gen(R) {
      let n1, d1, n2, d2, L, sumN;
      let tries = 0;
      do {
        [n1, d1, n2, d2] = pickProperPair(R, [...NONCOPRIME_PAIRS, ...COPRIME_PAIRS]);
        L = H.lcm(d1, d2);
        sumN = n1 * (L / d1) + n2 * (L / d2);
      } while (sumN <= L && tries++ < 40);
      if (sumN <= L) { n1 = 3; d1 = 4; n2 = 5; d2 = 6; L = 12; sumN = 19; }

      const w1 = R.int(1, 4), w2 = R.int(1, 4);
      const unit = R.pick(['kg', 'm', 'L']);
      const totalN = (w1 + w2) * L + sumN;

      const figure = {
        tool: 'drawFracBoxE171H',
        input: {
          mode: 'box',
          lines: [`M(${w1},${n1},${d1}) ${unit} + M(${w2},${n2},${d2}) ${unit}`],
          boxed: true
        }
      };

      const g0 = H.gcd(totalN, L);
      const ansTex = texF(totalN / g0, L / g0);
      const wTex1 = texF((totalN - L) / H.gcd(totalN - L, L), L / H.gcd(totalN - L, L));
      const wTex2 = texF((totalN + 1) / H.gcd(totalN + 1, L), L / H.gcd(totalN + 1, L));
      const wTex3 = texF(Math.max(1, totalN - 1) / H.gcd(Math.max(1, totalN - 1), L), L / H.gcd(Math.max(1, totalN - 1), L));
      const wTex4 = texF((totalN + L) / H.gcd(totalN + L, L), L / H.gcd(totalN + L, L));

      const correct = `$${ansTex}\\text{ ${unit}}$`;
      const wrongs = [
        `$${wTex1}\\text{ ${unit}}$`,
        `$${wTex2}\\text{ ${unit}}$`,
        `$${wTex3}\\text{ ${unit}}$`,
        `$${wTex4}\\text{ ${unit}}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '단위에 맞게 계산하여 기약분수로 나타낸 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${w1}\\frac{${n1}}{${d1}} + ${w2}\\frac{${n2}}{${d2}} = ${w1}\\frac{${n1 * (L / d1)}}{${L}} + ${w2}\\frac{${n2 * (L / d2)}}{${L}} = ${ansTex}$($\\text{${unit}}$)이다.`
      };
    }
  });

  // 묶음 9 (번호 21, 22) - 3단계: 연산 기계 / 화살표 도형에서 대분수의 덧셈
  T.push({
    id: 'w51511',
    name: '연산 상자에서 대분수의 덧셈하기',
    pages: [21, 22],
    level: 3,
    gen(R) {
      let n1, d1, n2, d2, L, sumN;
      let tries = 0;
      do {
        [n1, d1, n2, d2] = pickProperPair(R, MULT_PAIRS);
        L = H.lcm(d1, d2);
        sumN = n1 * (L / d1) + n2 * (L / d2);
      } while (sumN <= L && tries++ < 40);
      if (sumN <= L) { n1 = 4; d1 = 5; n2 = 7; d2 = 20; L = 20; sumN = 23; }

      const w1 = R.int(1, 3), w2 = R.int(1, 3);
      const totalN = (w1 + w2) * L + sumN;
      const useMachine = R.int(0, 1) === 0;
      const figure = useMachine
        ? {
            tool: 'drawFracFlowMapE170H',
            input: {
              mode: 'machineFlow',
              top: `${w1} ${n1}/${d1}`,
              op: `+ ${w2} ${n2}/${d2}`,
              bot: '㉠'
            }
          }
        : {
            tool: 'drawFracDiagramE169H',
            input: {
              mode: 'flow',
              start: `M(${w1},${n1},${d1})`,
              op: `+ M(${w2},${n2},${d2})`,
              out: '[㉠]',
              color: R.pick(['초록', '노랑', '보라'])
            }
          };

      const { choices, answer } = fracChoices(R, totalN, L, [
        [(w1 + w2) * L + sumN - L, L],
        [(w1 + w2) * L + n1 + n2, L]
      ]);

      return {
        question: '빈칸 ㉠에 알맞은 수를 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${w1}\\frac{${n1}}{${d1}} + ${w2}\\frac{${n2}}{${d2}} = ${w1}\\frac{${n1 * (L / d1)}}{${L}} + ${w2}\\frac{${n2 * (L / d2)}}{${L}} = ${texF(totalN, L)}$이다.`
      };
    }
  });

  // 묶음 10 (번호 23, 24) - 4단계: 분수의 덧셈식과 계산 결과 짝 짓기 (선 잇기 변형)
  T.push({
    id: 'w51512',
    name: '분수의 덧셈식과 값이 같은 것 짝 짓기',
    pages: [23, 24],
    level: 4,
    gen(R) {
      let [n1, d1, n2, d2] = pickProperPair(R, [...NONCOPRIME_PAIRS, ...COPRIME_PAIRS]);
      const w1 = R.int(0, 1), w2 = R.int(0, 1);
      const L = H.lcm(d1, d2);
      const totalN = (w1 + w2) * L + n1 * (L / d1) + n2 * (L / d2);

      const f1 = w1 ? `M(${w1},${n1},${d1})` : `F(${n1},${d1})`;
      const f2 = w2 ? `M(${w2},${n2},${d2})` : `F(${n2},${d2})`;
      const t1 = w1 ? `${w1}\\frac{${n1}}{${d1}}` : `\\frac{${n1}}{${d1}}`;
      const t2 = w2 ? `${w2}\\frac{${n2}}{${d2}}` : `\\frac{${n2}}{${d2}}`;

      const figure = {
        tool: 'drawFracBoxE171H',
        input: {
          mode: 'box',
          lines: [`${f1} + ${f2}`],
          boxed: true
        }
      };

      const { choices, answer } = fracChoices(R, totalN, L, [
        [(w1 + w2) * L + n1 + n2, L],
        [Math.max(1, totalN - L), L]
      ]);

      return {
        question: '다음 식과 계산 결과가 같은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${t1} + ${t2} = ${texF(totalN, L)}$이다.`
      };
    }
  });

  // 묶음 11 (번호 25, 26) - 4단계: 대분수의 덧셈 실생활 문장제
  T.push({
    id: 'w51513',
    name: '대분수의 덧셈 실생활 문장제',
    pages: [25, 26],
    level: 4,
    gen(R) {
      const names = ['미진', '승준', '현우', '지아', '도현', '수빈', '예린', '건우'];
      const name = R.pick(names);
      const scenes = [
        { t1: '오전에', t2: '오후에', item: '감자를 오늘', unit: 'kg', verb: '캤고', verb2: '캤습니다', q: '오늘 오전과 오후에 캔 감자는 모두 몇 $\\text{kg}$인지' },
        { t1: '아침에', t2: '저녁에', item: '탁구를', unit: '시간', verb: '동안 쳤고', verb2: '동안 쳤습니다', q: '오늘 하루 탁구를 친 시간은 모두 몇 시간인지' },
        { t1: '오전에', t2: '오후에', item: '자전거를', unit: 'km', verb: '타고 달렸고', verb2: '타고 달렸습니다', q: '오늘 오전과 오후에 자전거를 타고 달린 거리는 모두 몇 $\\text{km}$인지' },
        { t1: '어제', t2: '오늘', item: '고구마를', unit: 'kg', verb: '캤고', verb2: '캤습니다', q: '어제와 오늘 캔 고구마는 모두 몇 $\\text{kg}$인지' }
      ];
      const sc = R.pick(scenes);

      let n1, d1, n2, d2;
      [n1, d1, n2, d2] = pickProperPair(R, [...COPRIME_PAIRS, ...NONCOPRIME_PAIRS]);
      const w1 = R.int(1, 4), w2 = R.int(1, 4);
      const L = H.lcm(d1, d2);
      const totalN = (w1 + w2) * L + n1 * (L / d1) + n2 * (L / d2);

      const { choices, answer } = fracChoices(R, totalN, L, [
        [(w1 + w2) * L + n1 + n2, L],
        [Math.max(1, totalN - L), L]
      ]);

      const uIn = sc.unit === '시간' ? '' : `\\text{ ${sc.unit}}`, uOut = sc.unit === '시간' ? '시간' : '';
      return {
        question: `${name}이는 ${sc.item} ${sc.t1} $${w1}\\frac{${n1}}{${d1}}${uIn}$${uOut} ${sc.verb}, ${sc.t2} $${w2}\\frac{${n2}}{${d2}}${uIn}$${uOut} ${sc.verb2}. ${name}이가 ${sc.q} 고르세요.`,
        choices,
        answer,
        solution: `$${w1}\\frac{${n1}}{${d1}} + ${w2}\\frac{${n2}}{${d2}} = ${w1}\\frac{${n1 * (L / d1)}}{${L}} + ${w2}\\frac{${n2 * (L / d2)}}{${L}} = ${texF(totalN, L)}$(${sc.unit})이다.`
      };
    }
  });

  // 묶음 12 (번호 27, 28) - 3단계: 상자 표에서 두 진분수의 차 구하기
  T.push({
    id: 'w51514',
    name: '상자에서 두 진분수의 차 구하기',
    pages: [27, 28],
    level: 3,
    gen(R) {
      let n1, d1, n2, d2, L, diffN;
      let tries = 0;
      do {
        [n1, d1, n2, d2] = pickProperPair(R, [...COPRIME_PAIRS, ...NONCOPRIME_PAIRS]);
        L = H.lcm(d1, d2);
        diffN = Math.abs(n1 * (L / d1) - n2 * (L / d2));
      } while (diffN === 0 && tries++ < 30);
      if (diffN === 0) { n1 = 2; d1 = 9; n2 = 5; d2 = 6; L = 18; diffN = 11; }

      const useVert = R.int(0, 1) === 0;
      const figure = useVert
        ? {
            tool: 'drawFracBoxE171H',
            input: {
              mode: 'diffBox',
              top: `F(${n1},${d1})`,
              bot: `F(${n2},${d2})`,
              blank: '㉠',
              color: R.pick(['보라', '노랑', '초록'])
            }
          }
        : {
            tool: 'drawFracDiagramE168H',
            input: {
              mode: 'sumBox',
              top: [`F(${n1},${d1})`, `F(${n2},${d2})`],
              bot: '㉠',
              shape: 'rect',
              color: '노랑'
            }
          };

      const { choices, answer } = fracChoices(R, diffN, L, [
        [n1 * (L / d1) + n2 * (L / d2), L],
        [Math.abs(n1 - n2) || 1, Math.abs(d1 - d2) || 2]
      ]);

      const v1 = n1 * (L / d1), v2 = n2 * (L / d2);
      const bigT = v1 >= v2 ? `\\frac{${n1}}{${d1}}` : `\\frac{${n2}}{${d2}}`;
      const smallT = v1 >= v2 ? `\\frac{${n2}}{${d2}}` : `\\frac{${n1}}{${d1}}`;

      return {
        question: '빈칸 ㉠에 두 분수의 차로 알맞은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${bigT} - ${smallT} = ${texF(diffN, L)}$이다.`
      };
    }
  });

  // 묶음 13 (번호 29, 30) - 4단계: 진분수의 뺄셈 실생활 문장제
  T.push({
    id: 'w51515',
    name: '진분수의 뺄셈 실생활 문장제',
    pages: [29, 30],
    level: 4,
    gen(R) {
      const names = ['현선', '보람', '지훈', '서연', '민규', '채원', '예준', '하윤'];
      const name = R.pick(names);

      let n1, d1, n2, d2, L, diffN;
      let tries = 0;
      do {
        [n1, d1, n2, d2] = pickProperPair(R, [...MULT_PAIRS, ...NONCOPRIME_PAIRS, ...COPRIME_PAIRS]);
        L = H.lcm(d1, d2);
        diffN = n1 * (L / d1) - n2 * (L / d2);
      } while (diffN <= 0 && tries++ < 40);
      if (diffN <= 0) { n1 = 17; d1 = 20; n2 = 2; d2 = 5; L = 20; diffN = 9; }

      const mode = R.int(0, 2);
      let question;
      if (mode === 0) {
        const bev = R.pick(['물', '우유', '오렌지주스', '보리차']);
        question = `${name}이는 $\\frac{${n1}}{${d1}}\\text{ L}$의 ${bev} 중에서 $\\frac{${n2}}{${d2}}\\text{ L}$의 ${bev}${H.josa(bev, '을를')} 마셨습니다. 남은 ${bev}${H.josa(bev, '은는')} 몇 $\\text{L}$인지 고르세요.`;
      } else if (mode === 1) {
        question = `${name}이는 사전의 무게를 재어 보았습니다. 국어사전의 무게는 $\\frac{${n1}}{${d1}}\\text{ kg}$이었고, 영어 사전의 무게는 $\\frac{${n2}}{${d2}}\\text{ kg}$이었습니다. 두 사전의 무게의 차는 몇 $\\text{kg}$인지 고르세요.`;
      } else {
        question = `${name}이는 길이가 $\\frac{${n1}}{${d1}}\\text{ m}$인 색 테이프 중에서 $\\frac{${n2}}{${d2}}\\text{ m}$를 사용했습니다. 남은 색 테이프의 길이는 몇 $\\text{m}$인지 고르세요.`;
      }

      const { choices, answer } = fracChoices(R, diffN, L, [
        [n1 * (L / d1) + n2 * (L / d2), L],
        [Math.abs(n1 - n2) || 1, L]
      ]);

      return {
        question,
        choices,
        answer,
        solution: `$\\frac{${n1}}{${d1}} - \\frac{${n2}}{${d2}} = \\frac{${n1 * (L / d1)}}{${L}} - \\frac{${n2 * (L / d2)}}{${L}} = ${texF(diffN, L)}$이다.`
      };
    }
  });

  // 묶음 14 (번호 31, 32) - 4단계: 두 테이프 길이 비교 그림에서 짧은 테이프의 길이 구하기
  T.push({
    id: 'w51516',
    name: '그림을 보고 가 테이프의 길이 구하기 (대분수의 뺄셈)',
    pages: [31, 32],
    level: 4,
    gen(R) {
      let n1, d1, n2, d2, L;
      [n1, d1, n2, d2] = pickProperPair(R, [...NONCOPRIME_PAIRS, ...COPRIME_PAIRS]);
      L = H.lcm(d1, d2);
      const w2 = R.int(1, 3);
      const w1 = w2 + R.int(3, 6);
      const v1 = (w1 * d1 + n1) * (L / d1);
      const v2 = (w2 * d2 + n2) * (L / d2);
      const diffN = v1 - v2;

      const figure = {
        tool: 'drawFracGeoMapE168H',
        input: {
          mode: 'ropes',
          items: [
            { label: '가', ratio: Number((((w1 + n1 / d1) - (w2 + n2 / d2)) / (w1 + n1 / d1)).toFixed(3)), color: '파랑' },
            { label: '나', ratio: 1, color: '주황' }
          ]
        }
      };

      const { choices, answer } = fracChoices(R, diffN, L, [
        [v1 + v2, L],
        [Math.max(1, diffN - L), L]
      ]);

      return {
        question: `나 테이프의 길이는 $${w1}\\frac{${n1}}{${d1}}\\text{ m}$이고, 가 테이프는 나 테이프보다 $${w2}\\frac{${n2}}{${d2}}\\text{ m}$ 더 짧습니다. 가 테이프의 길이는 몇 $\\text{m}$인지 고르세요.`,
        figure,
        choices,
        answer,
        solution: `(가 테이프의 길이) $= ${w1}\\frac{${n1}}{${d1}} - ${w2}\\frac{${n2}}{${d2}} = ${texF(diffN, L)}$($\\text{m}$)이다.`
      };
    }
  });

  // 묶음 15 (번호 33) - 4단계: 대분수의 뺄셈 실생활 문장제 (남은 무게)
  T.push({
    id: 'w51517',
    name: '대분수의 뺄셈 실생활 문장제 (남은 양 구하기)',
    pages: [33],
    level: 4,
    gen(R) {
      const items = [
        { name: '감자', act: '음식을 만드는 데 사용했습니다', unit: 'kg' },
        { name: '쌀', act: '떡을 만드는 데 사용했습니다', unit: 'kg' },
        { name: '밀가루', act: '빵을 구우면서 사용했습니다', unit: 'kg' },
        { name: '고구마', act: '이웃에게 나누어 주었습니다', unit: 'kg' },
        { name: '사과', act: '주스를 만드는 데 사용했습니다', unit: 'kg' }
      ];
      const it = R.pick(items);

      let [n1, d1, n2, d2] = pickProperPair(R, [...COPRIME_PAIRS, ...NONCOPRIME_PAIRS]);
      const L = H.lcm(d1, d2);
      const w2 = R.int(1, 3);
      const w1 = w2 + R.int(2, 5);
      const v1 = (w1 * d1 + n1) * (L / d1);
      const v2 = (w2 * d2 + n2) * (L / d2);
      const diffN = v1 - v2;

      const { choices, answer } = fracChoices(R, diffN, L, [
        [v1 + v2, L],
        [Math.max(1, diffN - L), L]
      ]);

      return {
        question: `${it.name} $${w1}\\frac{${n1}}{${d1}}\\text{ ${it.unit}}$ 중에서 $${w2}\\frac{${n2}}{${d2}}\\text{ ${it.unit}}$을 ${it.act}. 남은 ${it.name}${H.josa(it.name, '은는')} 몇 $\\text{${it.unit}}$인지 고르세요.`,
        choices,
        answer,
        solution: `$${w1}\\frac{${n1}}{${d1}} - ${w2}\\frac{${n2}}{${d2}} = ${texF(diffN, L)}$($\\text{${it.unit}}$)이다.`
      };
    }
  });

  // 묶음 16 (번호 34) - 4단계: 받아내림이 있는 대분수의 뺄셈 두 가지 방법 빈칸 채우기 (서로소 분모)
  T.push({
    id: 'w51518',
    name: '대분수의 뺄셈을 두 가지 방법으로 계산하기 (1)',
    pages: [34],
    level: 4,
    gen(R) {
      let n1, d1, n2, d2;
      let tries = 0;
      do {
        [n1, d1, n2, d2] = pickProperPair(R, COPRIME_PAIRS);
      } while (n1 * d2 >= n2 * d1 && tries++ < 30);
      if (n1 * d2 >= n2 * d1) { n1 = 2; d1 = 5; n2 = 1; d2 = 2; }

      const L = d1 * d2;
      const w2 = R.int(1, 3);
      const w1 = w2 + 2;
      const c1 = n1 * d2;
      const c2 = n2 * d1;
      const borrowN = L + c1;
      const diffFracN = borrowN - c2;
      const imp1 = w1 * d1 + n1;
      const imp2 = w2 * d2 + n2;
      const imp1L = imp1 * d2;
      const imp2L = imp2 * d1;
      const totalDiffN = imp1L - imp2L;

      const askFirst = R.int(0, 1) === 0;
      if (askFirst) {
        const figure = {
          tool: 'drawFracBoxE171H',
          input: {
            mode: 'box',
            align: 'left',
            boxed: true,
            lines: [
              `M(${w1},${n1},${d1}) - M(${w2},${n2},${d2}) = M(${w1},${c1},${L}) - M(${w2},[㉠],${L}) = M(${w1 - 1},[㉡],${L}) - M(${w2},${c2},${L})`,
              `= ( ${w1 - 1} - ${w2} ) + ( F([㉡],${L}) - F(${c2},${L}) ) = M(1,[㉢],${L})`
            ]
          }
        };
        const correct = `㉠ $${c2}$, ㉡ $${borrowN}$, ㉢ $${diffFracN}$`;
        const wrongs = [
          `㉠ $${c2}$, ㉡ $${c1}$, ㉢ $${diffFracN}$`,
          `㉠ $${c1}$, ㉡ $${borrowN}$, ㉢ $${diffFracN}$`,
          `㉠ $${c2}$, ㉡ $${borrowN}$, ㉢ $${c2 - c1}$`,
          `㉠ $${n2}$, ㉡ $${borrowN}$, ㉢ $${diffFracN}$`,
          `㉠ $${c2}$, ㉡ $${borrowN - 1}$, ㉢ $${diffFracN - 1}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '다음 계산 과정에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure,
          choices,
          answer,
          solution: `$\\frac{${n2}}{${d2}} = \\frac{${c2}}{${L}}$이므로 ㉠은 $${c2}$이고, $1$을 받아내림하면 ㉡은 $${L} + ${c1} = ${borrowN}$, ㉢은 $${borrowN} - ${c2} = ${diffFracN}$이다.`
        };
      } else {
        const figure = {
          tool: 'drawFracBoxE171H',
          input: {
            mode: 'box',
            align: 'left',
            boxed: true,
            lines: [
              `M(${w1},${n1},${d1}) - M(${w2},${n2},${d2}) = F([㉠],${d1}) - F(${imp2},${d2}) = F([㉡],${L}) - F(${imp2L},${L})`,
              `= F([㉢],${L}) = M(1,${diffFracN},${L})`
            ]
          }
        };
        const correct = `㉠ $${imp1}$, ㉡ $${imp1L}$, ㉢ $${totalDiffN}$`;
        const wrongs = [
          `㉠ $${imp1}$, ㉡ $${imp1L}$, ㉢ $${diffFracN}$`,
          `㉠ $${w1 * d1}$, ㉡ $${imp1L}$, ㉢ $${totalDiffN}$`,
          `㉠ $${imp1}$, ㉡ $${imp2L}$, ㉢ $${totalDiffN}$`,
          `㉠ $${imp1 + 1}$, ㉡ $${imp1L}$, ㉢ $${totalDiffN + 1}$`,
          `㉠ $${imp1}$, ㉡ $${imp1L - d2}$, ㉢ $${totalDiffN - d2}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '대분수를 가분수로 나타내어 계산하는 과정에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure,
          choices,
          answer,
          solution: `$${w1}\\frac{${n1}}{${d1}} = \\frac{${imp1}}{${d1}} = \\frac{${imp1L}}{${L}}$이므로 ㉠은 $${imp1}$, ㉡은 $${imp1L}$이고, ㉢은 $${imp1L} - ${imp2L} = ${totalDiffN}$이다.`
        };
      }
    }
  });

  // 묶음 17 (번호 35) - 3단계: 받아내림이 있는 대분수의 뺄셈 두 가지 방법 (공약수가 있는 분모)
  T.push({
    id: 'w51519',
    name: '대분수의 뺄셈을 두 가지 방법으로 계산하기 (2)',
    pages: [35],
    level: 3,
    gen(R) {
      let n1, d1, n2, d2, L;
      let tries = 0;
      do {
        [n1, d1, n2, d2] = pickProperPair(R, NONCOPRIME_PAIRS);
        L = H.lcm(d1, d2);
      } while (n1 * (L / d1) >= n2 * (L / d2) && tries++ < 30);
      if (n1 * (L / d1) >= n2 * (L / d2)) { n1 = 3; d1 = 8; n2 = 11; d2 = 12; L = 24; }

      const w2 = R.int(1, 3);
      const w1 = w2 + 2;
      const c1 = n1 * (L / d1);
      const c2 = n2 * (L / d2);
      const borrowN = L + c1;
      const diffFracN = borrowN - c2;

      const figure = {
        tool: 'drawFracBoxE171H',
        input: {
          mode: 'box',
          align: 'left',
          boxed: true,
          lines: [
            `M(${w1},${n1},${d1}) - M(${w2},${n2},${d2}) = M(${w1},[㉠],${L}) - M(${w2},${c2},${L}) = M(${w1 - 1},[㉡],${L}) - M(${w2},${c2},${L})`,
            `= ( ${w1 - 1} - ${w2} ) + ( F([㉡],${L}) - F(${c2},${L}) ) = M(1,[㉢],${L})`
          ]
        }
      };

      const correct = `㉠ $${c1}$, ㉡ $${borrowN}$, ㉢ $${diffFracN}$`;
      const wrongs = [
        `㉠ $${c1}$, ㉡ $${borrowN}$, ㉢ $${c2 - c1}$`,
        `㉠ $${n1}$, ㉡ $${borrowN}$, ㉢ $${diffFracN}$`,
        `㉠ $${c1}$, ㉡ $${c2}$, ㉢ $${diffFracN}$`,
        `㉠ $${c1 + 1}$, ㉡ $${borrowN + 1}$, ㉢ $${diffFracN}$`,
        `㉠ $${c1}$, ㉡ $${borrowN - L}$, ㉢ $${diffFracN}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '자연수는 자연수끼리, 분수는 분수끼리 계산하는 과정에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$\\frac{${n1}}{${d1}} = \\frac{${c1}}{${L}}$이므로 ㉠은 $${c1}$이고, $1$을 받아내림하면 ㉡은 $${L} + ${c1} = ${borrowN}$, ㉢은 $${borrowN} - ${c2} = ${diffFracN}$이다.`
      };
    }
  });

  // 묶음 18 (번호 36) - 3단계: 세로 연산 표에서 같은 대분수 빼기
  T.push({
    id: 'w51520',
    name: '연산 표에서 대분수 빼기',
    pages: [36],
    level: 3,
    gen(R) {
      const subPool = [
        { w: 1, n: 5, d: 9, rows: [[2, 4, 5], [3, 1, 3], [4, 7, 15]] },
        { w: 1, n: 3, d: 8, rows: [[2, 3, 4], [3, 1, 2], [4, 5, 12]] },
        { w: 1, n: 2, d: 9, rows: [[2, 2, 3], [3, 1, 6], [4, 5, 12]] },
        { w: 2, n: 1, d: 6, rows: [[3, 3, 4], [4, 2, 9], [5, 1, 8]] }
      ];
      const cfg = R.pick(subPool);
      const dw = R.int(0, 2);
      const subW = cfg.w, subN = cfg.n, subD = cfg.d;
      const rows = cfg.rows.map(([w, n, d]) => [w + dw, n, d]);

      const calcRow = ([w, n, d]) => {
        const L = H.lcm(d, subD);
        const v1 = (w * d + n) * (L / d);
        const v2 = (subW * subD + subN) * (L / subD);
        return texF(v1 - v2, L);
      };
      const a1 = calcRow(rows[0]);
      const a2 = calcRow(rows[1]);
      const a3 = calcRow(rows[2]);

      const figure = {
        tool: 'drawFracDiagramE169H',
        input: {
          mode: 'opTable',
          op: `- M(${subW},${subN},${subD})`,
          dir: 'col',
          color: R.pick(['초록', '노랑', '보라']),
          items: [
            { in: `M(${rows[0][0]},${rows[0][1]},${rows[0][2]})`, out: '[㉠]' },
            { in: `M(${rows[1][0]},${rows[1][1]},${rows[1][2]})`, out: '[㉡]' },
            { in: `M(${rows[2][0]},${rows[2][1]},${rows[2][2]})`, out: '[㉢]' }
          ]
        }
      };

      const L0 = H.lcm(rows[0][2], subD);
      const v0 = (rows[0][0] * rows[0][2] + rows[0][1]) * (L0 / rows[0][2]) - (subW * subD + subN) * (L0 / subD);
      const w1 = texF(v0 + 1, L0);
      const w2 = texF(Math.max(1, v0 - 1), L0);

      const correct = `㉠ $${a1}$, ㉡ $${a2}$, ㉢ $${a3}$`;
      const wrongs = [
        `㉠ $${w1}$, ㉡ $${a2}$, ㉢ $${a3}$`,
        `㉠ $${w2}$, ㉡ $${a2}$, ㉢ $${a3}$`,
        `㉠ $${a2}$, ㉡ $${a1}$, ㉢ $${a3}$`,
        `㉠ $${a1}$, ㉡ $${a3}$, ㉢ $${a2}$`,
        `㉠ $${w1}$, ㉡ $${a3}$, ㉢ $${a2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '빈칸 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `각각 $${subW}\\frac{${subN}}{${subD}}$을 빼면 ㉠은 $${a1}$, ㉡은 $${a2}$, ㉢은 $${a3}$이다.`
      };
    }
  });

  // 묶음 19 (번호 37) - 4단계: 가로·세로 2x2 뺄셈 표에서 빈칸 구하기
  T.push({
    id: 'w51521',
    name: '가로와 세로 뺄셈 표에서 빈칸 구하기',
    pages: [37],
    level: 4,
    gen(R) {
      const configs = [
        { a: [6, 3, 7], b: [2, 1, 4], c: [3, 8, 21], d: [0, 5, 6] },
        { a: [5, 2, 3], b: [1, 1, 4], c: [2, 1, 6], d: [0, 3, 8] },
        { a: [6, 4, 5], b: [2, 1, 3], c: [3, 3, 10], d: [0, 1, 2] },
        { a: [7, 3, 4], b: [2, 2, 5], c: [3, 1, 8], d: [1, 1, 10] },
        { a: [5, 5, 6], b: [1, 3, 4], c: [2, 2, 9], d: [0, 7, 12] }
      ];
      const cfg = R.pick(configs);
      const dw = R.int(0, 2);
      const A = [cfg.a[0] + dw, cfg.a[1], cfg.a[2]];
      const B = [cfg.b[0], cfg.b[1], cfg.b[2]];
      const C = [cfg.c[0], cfg.c[1], cfg.c[2]];
      const D = [cfg.d[0], cfg.d[1], cfg.d[2]];

      const fmtTool = ([w, n, d]) => w ? `${w} ${n}/${d}` : `${n}/${d}`;
      const addPair = ([w1, n1, d1], [w2, n2, d2]) => {
        const L = H.lcm(d1, d2);
        const v1 = (w1 * d1 + n1) * (L / d1);
        const v2 = (w2 * d2 + n2) * (L / d2);
        return [v1 + v2, L];
      };
      const subPair = ([w1, n1, d1], [w2, n2, d2]) => {
        const L = H.lcm(d1, d2);
        const v1 = (w1 * d1 + n1) * (L / d1);
        const v2 = (w2 * d2 + n2) * (L / d2);
        return [v1 - v2, L];
      };

      const [r1N, r1D] = addPair(A, B);
      const [r2N, r2D] = addPair(C, D);
      const [c1N, c1D] = subPair(A, C);
      const [c2N, c2D] = subPair(B, D);

      const figure = {
        tool: 'drawFracTableMatchE170H',
        input: {
          mode: 'opGrid',
          style: 'arrows',
          top: [fmtTool(A), fmtTool(B), '[㉠]'],
          left: [fmtTool(C), fmtTool(D), '[㉡]'],
          cells: [['[㉢]', '[㉣]', '']]
        }
      };

      const t1 = texF(r1N, r1D), t2 = texF(r2N, r2D), t3 = texF(c1N, c1D), t4 = texF(c2N, c2D);
      const askHorizontal = R.int(0, 1) === 0;
      if (askHorizontal) {
        const w1 = texF(r1N + 1, r1D), w2 = texF(r2N + 1, r2D);
        const correct = `㉠ $${t1}$, ㉡ $${t2}$`;
        const wrongs = [
          `㉠ $${t1}$, ㉡ $${w2}$`,
          `㉠ $${w1}$, ㉡ $${t2}$`,
          `㉠ $${t3}$, ㉡ $${t4}$`,
          `㉠ $${t2}$, ㉡ $${t1}$`,
          `㉠ $${w1}$, ㉡ $${w2}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '가로 방향으로 더할 때 빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure,
          choices,
          answer,
          solution: `가로 방향으로 더하면 ㉠은 $${t1}$, ㉡은 $${t2}$이다.`
        };
      } else {
        const w3 = texF(c1N + 1, c1D), w4 = texF(c2N + 1, c2D);
        const correct = `㉢ $${t3}$, ㉣ $${t4}$`;
        const wrongs = [
          `㉢ $${t3}$, ㉣ $${w4}$`,
          `㉢ $${w3}$, ㉣ $${t4}$`,
          `㉢ $${t1}$, ㉣ $${t2}$`,
          `㉢ $${t4}$, ㉣ $${t3}$`,
          `㉢ $${w3}$, ㉣ $${w4}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '세로 방향으로 뺄 때 빈칸 ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure,
          choices,
          answer,
          solution: `세로 방향으로 빼면 ㉢은 $${t3}$, ㉣은 $${t4}$이다.`
        };
      }
    }
  });

  // 묶음 20 (번호 38) - 3단계: 합이 1보다 큰 진분수의 덧셈 (기약분수로 나타내기)
  T.push({
    id: 'w51522',
    name: '합이 1보다 큰 진분수의 덧셈',
    pages: [38],
    level: 3,
    gen(R) {
      let n1, d1, n2, d2, L, sumN;
      let tries = 0;
      do {
        [n1, d1, n2, d2] = pickProperPair(R, [...MULT_PAIRS, ...NONCOPRIME_PAIRS]);
        L = H.lcm(d1, d2);
        sumN = n1 * (L / d1) + n2 * (L / d2);
      } while (sumN <= L && tries++ < 40);
      if (sumN <= L) { n1 = 5; d1 = 12; n2 = 3; d2 = 4; L = 12; sumN = 14; }

      const figure = {
        tool: 'drawFracBoxE171H',
        input: {
          mode: 'box',
          lines: [`F(${n1},${d1}) + F(${n2},${d2})`],
          boxed: true
        }
      };

      const { choices, answer } = fracChoices(R, sumN, L, [
        [n1 + n2, d1 + d2],
        [sumN - L, L]
      ]);

      return {
        question: '다음 식을 계산하여 기약분수로 나타낸 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$\\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}} = \\frac{${n1 * (L / d1)}}{${L}} + \\frac{${n2 * (L / d2)}}{${L}} = ${texF(sumN, L)}$이다.`
      };
    }
  });

  // 묶음 21 (번호 39) - 4단계: 받아올림이 있는 대분수의 덧셈
  T.push({
    id: 'w51523',
    name: '받아올림이 있는 대분수의 덧셈',
    pages: [39],
    level: 4,
    gen(R) {
      let n1, d1, n2, d2, L, sumN;
      let tries = 0;
      do {
        [n1, d1, n2, d2] = pickProperPair(R, NONCOPRIME_PAIRS);
        L = H.lcm(d1, d2);
        sumN = n1 * (L / d1) + n2 * (L / d2);
      } while (sumN <= L && tries++ < 40);
      if (sumN <= L) { n1 = 3; d1 = 4; n2 = 3; d2 = 10; L = 20; sumN = 21; }

      const w1 = R.int(1, 4), w2 = R.int(1, 4);
      const totalN = (w1 + w2) * L + sumN;

      const figure = {
        tool: 'drawFracBoxE171H',
        input: {
          mode: 'box',
          lines: [`M(${w1},${n1},${d1}) + M(${w2},${n2},${d2})`],
          boxed: true
        }
      };

      const { choices, answer } = fracChoices(R, totalN, L, [
        [totalN - L, L],
        [(w1 + w2) * L + n1 + n2, L]
      ]);

      return {
        question: '다음 식을 계산한 값을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${w1}\\frac{${n1}}{${d1}} + ${w2}\\frac{${n2}}{${d2}} = ${w1}\\frac{${n1 * (L / d1)}}{${L}} + ${w2}\\frac{${n2 * (L / d2)}}{${L}} = ${texF(totalN, L)}$이다.`
      };
    }
  });

  // 묶음 22 (번호 40) - 4단계: 받아내림이 있는 대분수의 뺄셈 (공약수가 있는 분모)
  T.push({
    id: 'w51524',
    name: '받아내림이 있는 대분수의 뺄셈 (1)',
    pages: [40],
    level: 4,
    gen(R) {
      let n1, d1, n2, d2, L;
      let tries = 0;
      do {
        [n1, d1, n2, d2] = pickProperPair(R, NONCOPRIME_PAIRS);
        L = H.lcm(d1, d2);
      } while (n1 * (L / d1) >= n2 * (L / d2) && tries++ < 40);
      if (n1 * (L / d1) >= n2 * (L / d2)) { n1 = 5; d1 = 9; n2 = 7; d2 = 12; L = 36; }

      const w2 = R.int(1, 4);
      const w1 = w2 + R.int(2, 4);
      const v1 = (w1 * d1 + n1) * (L / d1);
      const v2 = (w2 * d2 + n2) * (L / d2);
      const diffN = v1 - v2;

      const figure = {
        tool: 'drawFracBoxE171H',
        input: {
          mode: 'box',
          lines: [`M(${w1},${n1},${d1}) - M(${w2},${n2},${d2})`],
          boxed: true
        }
      };

      const { choices, answer } = fracChoices(R, diffN, L, [
        [diffN + L, L],
        [(w1 - w2) * L + Math.abs(n1 * (L / d1) - n2 * (L / d2)), L]
      ]);

      return {
        question: '다음 식을 계산한 값을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${w1}\\frac{${n1}}{${d1}} - ${w2}\\frac{${n2}}{${d2}} = ${w1}\\frac{${n1 * (L / d1)}}{${L}} - ${w2}\\frac{${n2 * (L / d2)}}{${L}} = ${texF(diffN, L)}$이다.`
      };
    }
  });

  // 묶음 23 (번호 41) - 4단계: 받아내림이 있는 대분수의 뺄셈 (서로소인 분모)
  T.push({
    id: 'w51525',
    name: '받아내림이 있는 대분수의 뺄셈 (2)',
    pages: [41],
    level: 4,
    gen(R) {
      let n1, d1, n2, d2, L;
      let tries = 0;
      do {
        [n1, d1, n2, d2] = pickProperPair(R, COPRIME_PAIRS);
        L = d1 * d2;
      } while (n1 * d2 >= n2 * d1 && tries++ < 40);
      if (n1 * d2 >= n2 * d1) { n1 = 1; d1 = 3; n2 = 3; d2 = 4; L = 12; }

      const w2 = R.int(1, 4);
      const w1 = w2 + R.int(2, 4);
      const v1 = (w1 * d1 + n1) * (L / d1);
      const v2 = (w2 * d2 + n2) * (L / d2);
      const diffN = v1 - v2;

      const figure = {
        tool: 'drawFracBoxE171H',
        input: {
          mode: 'box',
          lines: [`M(${w1},${n1},${d1}) - M(${w2},${n2},${d2})`],
          boxed: true
        }
      };

      const { choices, answer } = fracChoices(R, diffN, L, [
        [diffN + L, L],
        [(w1 - w2) * L + Math.abs(n1 * d2 - n2 * d1), L]
      ]);

      return {
        question: '다음 식을 계산한 값을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${w1}\\frac{${n1}}{${d1}} - ${w2}\\frac{${n2}}{${d2}} = ${w1}\\frac{${n1 * d2}}{${L}} - ${w2}\\frac{${n2 * d1}}{${L}} = ${texF(diffN, L)}$이다.`
      };
    }
  });

  // 묶음 24 (번호 42, 43) - 4단계: 2단계 화살표 연산 (진분수 빼고 더하기)
  T.push({
    id: 'w51526',
    name: '화살표 연산에서 진분수의 뺄셈과 덧셈 차례로 하기',
    pages: [42, 43],
    level: 4,
    gen(R) {
      let n1, d1, n2, d2, n3, d3, L1, midN;
      let tries = 0;
      do {
        [n1, d1, n2, d2] = pickProperPair(R, [...MULT_PAIRS, ...COPRIME_PAIRS]);
        L1 = H.lcm(d1, d2);
        midN = n1 * (L1 / d1) - n2 * (L1 / d2);
      } while (midN <= 0 && tries++ < 40);
      if (midN <= 0) { n1 = 7; d1 = 9; n2 = 2; d2 = 3; L1 = 9; midN = 1; }

      const g1 = H.gcd(midN, L1);
      const mN = midN / g1, mD = L1 / g1;

      const d3Pool = [3, 4, 5, 6, 8, 9].filter(x => x !== d1 && x !== d2);
      d3 = R.pick(d3Pool);
      n3 = R.int(1, d3 - 1);
      while (H.gcd(n3, d3) > 1) n3 = R.int(1, d3 - 1);

      const L2 = H.lcm(mD, d3);
      const endN = mN * (L2 / mD) + n3 * (L2 / d3);

      const figure = {
        tool: 'drawFracFlowE171H',
        input: {
          mode: 'arcFlow',
          start: `F(${n1},${d1})`,
          ops: [`- F(${n2},${d2})`, `+ F(${n3},${d3})`],
          boxColor: R.pick(['초록', '노랑', '회색']),
          ovalColor: R.pick(['보라', '노랑'])
        }
      };

      const tMid = texF(mN, mD);
      const tEnd = texF(endN, L2);
      const wMid1 = texF(mN + 1, mD);
      const wMid2 = texF(n1 * (L1 / d1) + n2 * (L1 / d2), L1);
      const wEnd1 = texF(endN + 1, L2);
      const wEnd2 = texF(Math.max(1, endN - 1), L2);

      const correct = `㉠ $${tMid}$, ㉡ $${tEnd}$`;
      const wrongs = [
        `㉠ $${tMid}$, ㉡ $${wEnd1}$`,
        `㉠ $${wMid1}$, ㉡ $${tEnd}$`,
        `㉠ $${wMid2}$, ㉡ $${wEnd1}$`,
        `㉠ $${tMid}$, ㉡ $${wEnd2}$`,
        `㉠ $${wMid1}$, ㉡ $${wEnd2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `㉠ $\\frac{${n1}}{${d1}} - \\frac{${n2}}{${d2}} = ${tMid}$, ㉡ $${tMid} + \\frac{${n3}}{${d3}} = ${tEnd}$이다.`
      };
    }
  });

  // 묶음 25 (번호 44) - 4단계: 분모가 배수 관계인 진분수의 덧셈식 크기 비교
  T.push({
    id: 'w51527',
    name: '분모가 배수 관계인 진분수의 덧셈식 크기 비교',
    pages: [44],
    level: 4,
    gen(R) {
      const [n1, d1, n2, d2] = pickProperPair(R, MULT_PAIRS);
      const [n3, d3, n4, d4] = pickProperPair(R, MULT_PAIRS);

      const L1 = H.lcm(d1, d2), s1 = n1 * (L1 / d1) + n2 * (L1 / d2);
      const L2 = H.lcm(d3, d4), s2 = n3 * (L2 / d3) + n4 * (L2 / d4);
      const lhs = s1 * L2, rhs = s2 * L1;
      const sign = lhs > rhs ? '>' : lhs < rhs ? '<' : '=';

      const figure = {
        tool: 'drawFracBoxE168H',
        input: {
          mode: 'compare',
          left: `F(${n1},${d1}) + F(${n2},${d2})`,
          right: `F(${n3},${d3}) + F(${n4},${d4})`
        }
      };

      const e1 = `\\frac{${n1}}{${d1}} + \\frac{${n2}}{${d2}}`;
      const e2 = `\\frac{${n3}}{${d3}} + \\frac{${n4}}{${d4}}`;
      const correct = `$${e1} ${sign} ${e2}$`;
      const otherSigns = ['>', '=', '<'].filter(x => x !== sign);
      const wrongs = [
        `$${e1} ${otherSigns[0]} ${e2}$`,
        `$${e1} ${otherSigns[1]} ${e2}$`,
        `$\\frac{${n1}}{${d1}} - \\frac{${n2}}{${d2}} > ${e2}$`,
        `$${e1} < \\frac{${n3}}{${d3}} - \\frac{${n4}}{${d4}}$`,
        `$\\frac{${n1}}{${d1}} + \\frac{${n3}}{${d3}} = ${e2} + 1$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '계산 결과를 바르게 비교한 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${e1} = ${texF(s1, L1)}$, $${e2} = ${texF(s2, L2)}$이므로 $${e1} ${sign} ${e2}$이다.`
      };
    }
  });

  // 묶음 26 (번호 45) - 4단계: 대분수의 뺄셈식 두 개의 계산 결과 크기 비교 (받아내림 없음 vs 있음)
  T.push({
    id: 'w51528',
    name: '두 대분수의 뺄셈식 계산 결과 크기 비교 (1)',
    pages: [45],
    level: 4,
    gen(R) {
      let n1, d1, n2, d2, n3, d3, n4, d4;
      let tries = 0;
      do {
        [n1, d1, n2, d2] = pickProperPair(R, MULT_PAIRS);
      } while (n1 * d2 <= n2 * d1 && tries++ < 30);
      if (n1 * d2 <= n2 * d1) { n1 = 5; d1 = 8; n2 = 1; d2 = 4; }

      tries = 0;
      do {
        [n3, d3, n4, d4] = pickProperPair(R, NONCOPRIME_PAIRS);
      } while (n3 * d4 >= n4 * d3 && tries++ < 30);
      if (n3 * d4 >= n4 * d3) { n3 = 1; d3 = 10; n4 = 5; d4 = 6; }

      const w2 = R.int(1, 3), w1 = w2 + R.int(2, 4);
      const w4 = R.int(2, 4), w3 = w4 + R.int(2, 4);

      const L1 = H.lcm(d1, d2);
      const s1 = (w1 * d1 + n1) * (L1 / d1) - (w2 * d2 + n2) * (L1 / d2);
      const L2 = H.lcm(d3, d4);
      const s2 = (w3 * d3 + n3) * (L2 / d3) - (w4 * d4 + n4) * (L2 / d4);

      const lhs = s1 * L2, rhs = s2 * L1;
      const sign = lhs > rhs ? '>' : lhs < rhs ? '<' : '=';

      const figure = {
        tool: 'drawFracBoxE168H',
        input: {
          mode: 'compare',
          left: `M(${w1},${n1},${d1}) - M(${w2},${n2},${d2})`,
          right: `M(${w3},${n3},${d3}) - M(${w4},${n4},${d4})`
        }
      };

      const e1 = `${w1}\\frac{${n1}}{${d1}} - ${w2}\\frac{${n2}}{${d2}}`;
      const e2 = `${w3}\\frac{${n3}}{${d3}} - ${w4}\\frac{${n4}}{${d4}}`;
      const correct = `$${e1} ${sign} ${e2}$`;
      const otherSigns = ['>', '=', '<'].filter(x => x !== sign);
      const wrongs = [
        `$${e1} ${otherSigns[0]} ${e2}$`,
        `$${e1} ${otherSigns[1]} ${e2}$`,
        `$${w2}\\frac{${n2}}{${d2}} - ${w1}\\frac{${n1}}{${d1}} > ${e2}$`,
        `$${e1} > ${w3}\\frac{${n3}}{${d3}} + ${w4}\\frac{${n4}}{${d4}}$`,
        `$${w1}\\frac{${n1}}{${d1}} + ${w2}\\frac{${n2}}{${d2}} < ${e2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '두 계산 결과를 바르게 비교한 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${e1} = ${texF(s1, L1)}$, $${e2} = ${texF(s2, L2)}$이므로 $${e1} ${sign} ${e2}$이다.`
      };
    }
  });

  // 묶음 27 (번호 46) - 4단계: 대분수의 뺄셈식 두 개의 계산 결과 크기 비교 (공약수 분모 vs 서로소 분모)
  T.push({
    id: 'w51529',
    name: '두 대분수의 뺄셈식 계산 결과 크기 비교 (2)',
    pages: [46],
    level: 4,
    gen(R) {
      let [n1, d1, n2, d2] = pickProperPair(R, NONCOPRIME_PAIRS);
      let [n3, d3, n4, d4] = pickProperPair(R, COPRIME_PAIRS);

      const w2 = R.int(1, 3), w1 = w2 + R.int(2, 3);
      const w4 = R.int(1, 3), w3 = w4 + R.int(2, 3);

      const L1 = H.lcm(d1, d2);
      const s1 = (w1 * d1 + n1) * (L1 / d1) - (w2 * d2 + n2) * (L1 / d2);
      const L2 = H.lcm(d3, d4);
      const s2 = (w3 * d3 + n3) * (L2 / d3) - (w4 * d4 + n4) * (L2 / d4);

      const lhs = s1 * L2, rhs = s2 * L1;
      const sign = lhs > rhs ? '>' : lhs < rhs ? '<' : '=';

      const figure = {
        tool: 'drawFracBoxE168H',
        input: {
          mode: 'compare',
          left: `M(${w1},${n1},${d1}) - M(${w2},${n2},${d2})`,
          right: `M(${w3},${n3},${d3}) - M(${w4},${n4},${d4})`
        }
      };

      const e1 = `${w1}\\frac{${n1}}{${d1}} - ${w2}\\frac{${n2}}{${d2}}`;
      const e2 = `${w3}\\frac{${n3}}{${d3}} - ${w4}\\frac{${n4}}{${d4}}`;
      const correct = `$${e1} ${sign} ${e2}$`;
      const otherSigns = ['>', '=', '<'].filter(x => x !== sign);
      const wrongs = [
        `$${e1} ${otherSigns[0]} ${e2}$`,
        `$${e1} ${otherSigns[1]} ${e2}$`,
        `$${w2}\\frac{${n2}}{${d2}} - ${w1}\\frac{${n1}}{${d1}} > ${e2}$`,
        `$${e1} > ${w3}\\frac{${n3}}{${d3}} + ${w4}\\frac{${n4}}{${d4}}$`,
        `$${w1}\\frac{${n1}}{${d1}} + ${w2}\\frac{${n2}}{${d2}} < ${e2}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '계산 결과를 바르게 비교한 것을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${e1} = ${texF(s1, L1)}$, $${e2} = ${texF(s2, L2)}$이므로 $${e1} ${sign} ${e2}$이다.`
      };
    }
  });

  return {
    unit: 'w515',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      const r = H.norm(t.gen(H.rng(seed)));
      const NO = new RegExp('(주아|정수|지호|윤아|태호|서준|수아|민서|현우|지아|건우|민규)이(?=는|가|의|와|도|에게|네)', 'g');
      const fx = (x) => typeof x === 'string' ? x.replace(NO, '$1') : x;
      r.question = fx(r.question); r.solution = fx(r.solution); if (r.choices) r.choices = r.choices.map(fx);
      if (typeId === 'w51526' && r.figure && r.figure.input && r.figure.input.mode === 'arcFlow') {
        const ops = r.figure.input.ops || [];
        r.figure.input.ops = ops.map((op, i) => `${op} = [㉠㉡]`.replace('㉠㉡', i === 0 ? '㉠' : '㉡'));
      }
      return r;
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w515',e)}}
