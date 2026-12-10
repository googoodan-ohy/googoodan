// ---- e606b
if(!CALLS['e606b']){CALLS['e606b']=1;try{
/**
 * drawGearPairE606b(input) : 맞물려 돌아가는 두 톱니바퀴 ㉮, ㉯를 그린다.
 * - 필드: leftLabel?(기본 '㉮'), rightLabel?(기본 '㉯')
 * - 예시: { "leftLabel": "㉮", "rightLabel": "㉯" }
 */
function drawGearPairE606b(input) {
  const L = (input && input.leftLabel) || '㉮';
  const R = (input && input.rightLabel) || '㉯';
  function gearPath(cx, cy, rOuter, rInner, teeth, rotDeg) {
    const step = (Math.PI * 2) / teeth;
    const d = [];
    for (let i = 0; i < teeth; i++) {
      const a0 = (rotDeg * Math.PI) / 180 + i * step;
      const a1 = a0 + step * 0.18;
      const a2 = a0 + step * 0.42;
      const a3 = a0 + step * 0.60;
      const a4 = a0 + step;
      const pts = [
        [cx + rInner * Math.cos(a0), cy + rInner * Math.sin(a0)],
        [cx + rOuter * Math.cos(a1), cy + rOuter * Math.sin(a1)],
        [cx + rOuter * Math.cos(a2), cy + rOuter * Math.sin(a2)],
        [cx + rInner * Math.cos(a3), cy + rInner * Math.sin(a3)],
        [cx + rInner * Math.cos(a4), cy + rInner * Math.sin(a4)]
      ];
      for (let j = 0; j < pts.length; j++) {
        d.push((i === 0 && j === 0 ? 'M' : 'L') + pts[j][0].toFixed(1) + ' ' + pts[j][1].toFixed(1));
      }
    }
    return d.join(' ') + ' Z';
  }
  const g1 = gearPath(100, 74, 56, 46, 16, 0);
  const g2 = gearPath(192, 86, 40, 32, 12, 14);
  return (
    '<svg viewBox="0 0 260 150" width="260" height="150" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="' + g1 + '" fill="#AEDDCF" stroke="#176E5C" stroke-width="2" stroke-linejoin="round"/>' +
    '<circle cx="100" cy="74" r="36" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>' +
    '<circle cx="100" cy="74" r="14" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.5"/>' +
    '<text x="100" y="80" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">' + L + '</text>' +
    '<path d="' + g2 + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="2" stroke-linejoin="round"/>' +
    '<circle cx="192" cy="86" r="24" fill="#AEDDCF" stroke="#176E5C" stroke-width="1.8"/>' +
    '<circle cx="192" cy="86" r="10" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>' +
    '<text x="192" y="92" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">' + R + '</text>' +
    '</svg>'
  );
}

const NEW_TOOLS = {
  drawGearPairE606b: drawGearPairE606b
};

REGISTER((function (H) {
  const T = [];

  // 1. p1: 외항의 곱과 내항의 곱을 구하고 비례식 판별하기
  T.push({
    id: 'e606b01',
    name: '외항의 곱과 내항의 곱을 구해 비례식 판별하기',
    pages: [1],
    level: 1,
    gen(R) {
      const isProp = R.int(0, 1) === 1;
      const a0 = R.int(1, 9);
      let b0 = R.int(1, 9);
      while (b0 === a0) b0 = R.int(1, 9);
      const k = R.int(2, 5);
      const reverseDir = R.int(0, 1) === 1;
      let a, b, c, d;
      if (isProp) {
        if (!reverseDir) {
          a = a0; b = b0; c = a0 * k; d = b0 * k;
        } else {
          a = a0 * k; b = b0 * k; c = a0; d = b0;
        }
      } else {
        a = a0; b = b0;
        c = a0 * k + R.pick([-1, 1, 2]);
        if (c < 1) c = 2;
        d = b0 * k + R.pick([-2, -1, 1]);
        if (d < 1) d = 3;
        if (a * d === b * c) d += 1;
      }
      const outProd = a * d;
      const inProd = b * c;
      const ox = outProd === inProd ? '○' : '×';
      const wrongOx = ox === '○' ? '×' : '○';

      const correct = `$${outProd}$, $${inProd}$, ${ox}`;
      const wrongs = [
        `$${outProd}$, $${inProd}$, ${wrongOx}`,
        `$${inProd}$, $${outProd}$, ${ox}`,
        `$${inProd}$, $${outProd}$, ${wrongOx}`,
        `$${a * c}$, $${b * d}$, ${ox}`,
        `$${a * c}$, $${b * d}$, ${wrongOx}`,
        `$${outProd + a}$, $${inProd}$, ${wrongOx}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '그림의 ㉠, ㉡에 알맞은 수와 비례식이면 ○, 비례식이 아니면 ×를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPropLinkE225H',
          input: { mode: 'outerInnerCheck', a, b, c, d, b1: '㉠', b2: '㉡' }
        },
        choices,
        answer,
        solution: `외항의 곱은 $${a} \\times ${d} = ${outProd}$이고, 내항의 곱은 $${b} \\times ${c} = ${inProd}$이다. 외항의 곱과 내항의 곱이 ${outProd === inProd ? '같으므로 비례식이다(○)' : '같지 않으므로 비례식이 아니다(×)'}.`
      };
    }
  });

  // 2. p2: 비례식인지 아닌지 판별하기 (5지선다: 비례식인 것 고르기)
  T.push({
    id: 'e606b02',
    name: '비례식인지 판별하기',
    pages: [2],
    level: 1,
    gen(R) {
      const makeProp = () => {
        const a0 = R.int(1, 13);
        let b0 = R.int(2, 14);
        while (b0 === a0) b0 = R.int(2, 14);
        const k = R.int(2, 6);
        return R.int(0, 1) === 0
          ? { a: a0, b: b0, c: a0 * k, d: b0 * k }
          : { a: a0 * k, b: b0 * k, c: a0, d: b0 };
      };
      const makeNonProp = () => {
        const a = R.int(2, 20);
        let b = R.int(2, 20);
        while (b === a) b = R.int(2, 20);
        const mode = R.int(0, 2);
        let c, d;
        if (mode === 0) {
          c = b; d = a;
        } else if (mode === 1) {
          const diff = R.int(2, 8);
          c = a + diff; d = b + diff;
        } else {
          const k1 = R.int(2, 4);
          const k2 = k1 + R.pick([1, 2]);
          c = a * k1; d = b * k2;
        }
        if (a * d === b * c) d += 1;
        return { a, b, c, d };
      };

      const p = makeProp();
      const correct = `$${p.a} : ${p.b} = ${p.c} : ${p.d}$`;
      const wrongs = [];
      while (wrongs.length < 6) {
        const np = makeNonProp();
        const s = `$${np.a} : ${np.b} = ${np.c} : ${np.d}$`;
        if (s !== correct && !wrongs.includes(s)) wrongs.push(s);
      }
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '다음 중 비례식인 것을 고르세요.',
        choices,
        answer,
        solution: `${correct}에서 외항의 곱은 $${p.a} \\times ${p.d} = ${p.a * p.d}$이고, 내항의 곱은 $${p.b} \\times ${p.c} = ${p.b * p.c}$으로 같으므로 비례식이다.`
      };
    }
  });

  // 3. p3: 비례식의 성질 단계별 빈칸 채우기
  T.push({
    id: 'e606b03',
    name: '비례식의 성질을 이용하여 단계별로 값 구하기',
    pages: [3],
    level: 2,
    gen(R) {
      const a0 = R.int(1, 8);
      let b0 = R.int(2, 9);
      while (b0 === a0) b0 = R.int(2, 9);
      const k1 = R.int(1, 3);
      const k2 = R.int(2, 6);
      const A = a0 * k1, B = b0 * k1;
      const C = a0 * k2, D = b0 * k2;
      const pos = R.int(1, 4); // 1: d가 ■, 2: c가 ■, 3: b가 ■, 4: a가 ■
      let a, b, c, d, kKnown, m1, m2, ansVal;
      if (pos === 1) {
        a = A; b = B; c = C; d = '■';
        kKnown = A; m1 = B; m2 = C; ansVal = D;
      } else if (pos === 2) {
        a = A; b = B; c = '■'; d = D;
        kKnown = B; m1 = A; m2 = D; ansVal = C;
      } else if (pos === 3) {
        a = A; b = '■'; c = C; d = D;
        kKnown = C; m1 = A; m2 = D; ansVal = B;
      } else {
        a = '■'; b = B; c = C; d = D;
        kKnown = D; m1 = B; m2 = C; ansVal = A;
      }
      const prod = m1 * m2;
      const correct = `$${m2}$, $${prod}$, $${ansVal}$`;
      const wrongs = [
        `$${m2}$, $${prod}$, $${ansVal + k1}$`,
        `$${kKnown}$, $${kKnown * m1}$, $${ansVal}$`,
        `$${m2}$, $${prod + m1}$, $${ansVal}$`,
        `$${m1}$, $${m1 * m1}$, $${ansVal}$`,
        `$${m2}$, $${prod}$, $${m2}$`,
        `$${m2 + 1}$, $${(m2 + 1) * m1}$, $${ansVal + 1}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '비례식의 성질을 이용하여 ■의 값을 구하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPropLinkE225H',
          input: {
            mode: 'solveProp',
            a: kKnown,
            b: m1,
            c: m2,
            sym: '■',
            b1: '㉠',
            b2: '㉡',
            b3: '㉡',
            b4: '㉢',
            useDiv: true
          }
        },
        choices,
        answer,
        solution: `비례식에서 외항의 곱과 내항의 곱이 같으므로 $${kKnown} \\times \\text{■} = ${m1} \\times ${m2}$에서 ㉠은 $${m2}$, ㉡은 $${prod}$이고, $\\text{■} = ${prod} \\div ${kKnown} = ${ansVal}$이므로 ㉢은 $${ansVal}$이다.`
      };
    }
  });

  // 4. p4(1~16), p6(1,2,3,5,6,10,11,13,14,16,18,19): 자연수 비례식에서 □ 구하기
  T.push({
    id: 'e606b04',
    name: '자연수 비례식에서 □의 값 구하기',
    pages: [4, 6],
    level: 1,
    gen(R) {
      const g = H.gcd;
      let p = R.int(1, 13);
      let q = R.int(2, 11);
      while (q === p || g(p, q) > 1) q = R.int(2, 11);
      const k1 = R.int(1, 6);
      let k2 = R.int(2, 8);
      while (k2 === k1) k2 = R.int(2, 8);
      const A = p * k1, B = q * k1, C = p * k2, D = q * k2;
      const pos = R.int(1, 4);
      let eqStr, ans, expStr;
      if (pos === 1) {
        eqStr = `${A} : ${B} = ${C} : [□]`;
        ans = D;
        expStr = `$${A} \\times □ = ${B} \\times ${C} = ${B * C}$이므로 $□ = ${B * C} \\div ${A} = ${D}$`;
      } else if (pos === 2) {
        eqStr = `${A} : ${B} = [□] : ${D}`;
        ans = C;
        expStr = `$${B} \\times □ = ${A} \\times ${D} = ${A * D}$이므로 $□ = ${A * D} \\div ${B} = ${C}$`;
      } else if (pos === 3) {
        eqStr = `${A} : [□] = ${C} : ${D}`;
        ans = B;
        expStr = `$□ \\times ${C} = ${A} \\times ${D} = ${A * D}$이므로 $□ = ${A * D} \\div ${C} = ${B}$`;
      } else {
        eqStr = `[□] : ${B} = ${C} : ${D}`;
        ans = A;
        expStr = `$□ \\times ${D} = ${B} \\times ${C} = ${B * C}$이므로 $□ = ${B * C} \\div ${D} = ${A}$`;
      }
      const colors = ['초록', '파랑', '주황', '분홍'];
      return {
        question: '비례식의 성질을 이용하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawPropBoxE225H',
          input: { mode: 'box', lines: [eqStr], borderColor: R.pick(colors), rounded: true }
        },
        answer: ans,
        solution: `외항의 곱과 내항의 곱이 같으므로 ${expStr}이다.`
      };
    }
  });

  // 5. p4(17~20), p6(4,7,8,9,12,15,17,20): 소수·분수가 있는 비례식에서 □ 구하기
  T.push({
    id: 'e606b05',
    name: '소수나 분수가 있는 비례식에서 □의 값 구하기',
    pages: [4, 6],
    level: 3,
    gen(R) {
      const subType = R.int(0, 2); // 0: 소수, 1: 진분수, 2: 대분수
      let eqTex, figLine, ans, solTex;
      if (subType === 0) {
        let p = R.int(2, 9);
        let q = R.int(2, 9);
        while (q === p || (p % 5 === 0 && q % 2 === 0)) q = R.int(2, 9);
        const mult = R.pick([2, 3, 4, 5, 6]) * 10;
        const aDec = (p / 10).toFixed(1);
        const bDec = (q / 10).toFixed(1);
        const C = (p * mult) / 10;
        const D = (q * mult) / 10;
        const pos = R.int(0, 3);
        if (pos === 0) {
          eqTex = `$${aDec} : ${bDec} = ${C} :$ □`;
          figLine = `${aDec} : ${bDec} = ${C} : [□]`;
          ans = D;
          solTex = `$${aDec} \\times □ = ${bDec} \\times ${C} = ${(q * C) / 10}$이므로 $□ = ${D}$`;
        } else if (pos === 1) {
          eqTex = `$${aDec} : ${bDec} = $ □ $ : ${D}$`;
          figLine = `${aDec} : ${bDec} = [□] : ${D}`;
          ans = C;
          solTex = `$${bDec} \\times □ = ${aDec} \\times ${D} = ${(p * D) / 10}$이므로 $□ = ${C}$`;
        } else if (pos === 2) {
          eqTex = `□ $ : ${bDec} = ${C} : ${D}$`;
          figLine = `[□] : ${bDec} = ${C} : ${D}`;
          ans = p;
          figLine = `[□] : ${(q * 2 / 10).toFixed(1)} = ${p * 5} : ${q}`;
          ans = p;
          solTex = `$□ \\times ${q} = ${(q * 2 / 10).toFixed(1)} \\times ${p * 5} = ${p * q}$이므로 $□ = ${p}$`;
        } else {
          const m = R.pick([2, 4, 5]);
          const aVal = ((p * 2) / 10).toFixed(1);
          const ansB = (q * 2) / 10;
          if (Number.isInteger(ansB)) {
            figLine = `${aVal} : [□] = ${p * m} : ${q * m}`;
            ans = ansB;
            solTex = `$□ \\times ${p * m} = ${aVal} \\times ${q * m}$이므로 $□ = ${ansB}$`;
          } else {
            figLine = `${aDec} : ${bDec} = ${C} : [□]`;
            ans = D;
            solTex = `$${aDec} \\times □ = ${bDec} \\times ${C} = ${(q * C) / 10}$이므로 $□ = ${D}$`;
          }
        }
      } else if (subType === 1) {
        const dens = [3, 4, 5, 6, 7, 8, 9];
        const d1 = R.pick(dens);
        let d2 = R.pick(dens);
        while (d2 === d1) d2 = R.pick(dens);
        const n1 = R.int(1, d1 - 1);
        const n2 = R.int(1, d2 - 1);
        const p = n1 * d2;
        const q = n2 * d1;
        const g = H.gcd(p, q);
        const p0 = p / g, q0 = q / g;
        const k = R.int(1, 3);
        const C = p0 * k, D = q0 * k;
        if (R.int(0, 1) === 0) {
          figLine = `F(${n1},${d1}) : F(${n2},${d2}) = [□] : ${D}`;
          ans = C;
          solTex = `$\\frac{${n2}}{${d2}} \\times □ = \\frac{${n1}}{${d1}} \\times ${D} = ${ H.frac(n1 * D, d1) }$이므로 $□ = ${C}$`;
        } else {
          figLine = `F(${n1},${d1}) : F(${n2},${d2}) = ${C} : [□]`;
          ans = D;
          solTex = `$\\frac{${n1}}{${d1}} \\times □ = \\frac{${n2}}{${d2}} \\times ${C} = ${ H.frac(n2 * C, d2) }$이므로 $□ = ${D}$`;
        }
      } else {
        const items = [
          { fLine: '[□] : 5 = 1F(3,5) : F(4,7)', ans: 14, sol: '$□ \\times \\frac{4}{7} = 5 \\times 1\\frac{3}{5} = 8$이므로 $□ = 14$' },
          { fLine: '1F(4,5) : F(6,7) = [□] : 10', ans: 21, sol: '$\\frac{6}{7} \\times □ = 1\\frac{4}{5} \\times 10 = 18$이므로 $□ = 21$' },
          { fLine: '3 : [□] = 2F(3,4) : 3F(2,3)', ans: 4, sol: '$□ \\times 2\\frac{3}{4} = 3 \\times 3\\frac{2}{3} = 11$이므로 $□ = 4$' },
          { fLine: '1F(1,2) : F(3,4) = [□] : 5', ans: 10, sol: '$\\frac{3}{4} \\times □ = 1\\frac{1}{2} \\times 5 = \\frac{15}{2}$이므로 $□ = 10$' },
          { fLine: '[□] : 6 = 1F(1,3) : F(2,5)', ans: 20, sol: '$□ \\times \\frac{2}{5} = 6 \\times 1\\frac{1}{3} = 8$이므로 $□ = 20$' },
          { fLine: '1F(2,3) : F(5,6) = 12 : [□]', ans: 6, sol: '$1\\frac{2}{3} \\times □ = \\frac{5}{6} \\times 12 = 10$이므로 $□ = 6$' },
          { fLine: '2 : [□] = 1F(1,4) : 3F(3,4)', ans: 6, sol: '$□ \\times 1\\frac{1}{4} = 2 \\times 3\\frac{3}{4} = \\frac{15}{2}$이므로 $□ = 6$' }
        ];
        const pick = R.pick(items);
        figLine = pick.fLine;
        ans = pick.ans;
        solTex = pick.sol;
      }

      const eqLinesLine = figLine
        .replace(/1F\((\d+),(\d+)\)/g, '1 $1/$2')
        .replace(/2F\((\d+),(\d+)\)/g, '2 $1/$2')
        .replace(/3F\((\d+),(\d+)\)/g, '3 $1/$2')
        .replace(/F\((\d+),(\d+)\)/g, '$1/$2');

      return {
        question: '비례식의 성질을 이용하여 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawFracBoxE166H',
          input: { mode: 'eqLines', lines: [eqLinesLine], boxed: true, align: 'center' }
        },
        answer: ans,
        solution: `외항의 곱과 내항의 곱이 같으므로 ${solTex}이다.`
      };
    }
  });

  // 6. p5: 비례식인 것을 모두 찾아 기호 고르기
  T.push({
    id: 'e606b06',
    name: '비례식인 것 모두 찾기',
    pages: [5],
    level: 2,
    gen(R) {
      const makeT = (useFrac) => {
        if (useFrac && R.int(0, 1) === 0) {
          const d = R.pick([3, 4, 5, 7]);
          const a = R.int(1, d - 1);
          let b = R.int(1, d - 1);
          while (b === a) b = R.int(1, d - 1);
          const k = R.int(1, 3);
          return `${a}/${d} : ${b}/${d} = ${a * k} : ${b * k}`;
        }
        const a0 = R.int(1, 9);
        let b0 = R.int(2, 9);
        while (b0 === a0) b0 = R.int(2, 9);
        const k = R.int(2, 6);
        return R.int(0, 1) === 0
          ? `${a0} : ${b0} = ${a0 * k} : ${b0 * k}`
          : `${a0 * k} : ${b0 * k} = ${a0} : ${b0}`;
      };
      const makeF = () => {
        const a = R.int(2, 12);
        let b = R.int(2, 12);
        while (b === a) b = R.int(2, 12);
        const k1 = R.int(2, 4);
        const k2 = k1 + R.pick([1, 2]);
        const c = a * k1;
        let d = b * k2;
        if (a * d === b * c) d += 1;
        return `${a} : ${b} = ${c} : ${d}`;
      };

      const pairs = [
        [0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]
      ];
      const chosen = R.pick(pairs);
      const syms = ['㉠', '㉡', '㉢', '㉣'];
      const lines = [];
      for (let i = 0; i < 4; i++) {
        const expr = chosen.includes(i) ? makeT(i >= 2) : makeF();
        lines.push(`${syms[i]} ${expr}`);
      }
      const correct = `${syms[chosen[0]]}, ${syms[chosen[1]]}`;
      const wrongs = pairs
        .filter(p => !(p[0] === chosen[0] && p[1] === chosen[1]))
        .map(p => `${syms[p[0]]}, ${syms[p[1]]}`);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '비례식인 것을 모두 찾아 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE166H',
          input: { mode: 'eqLines', lines, boxed: true, align: 'left' }
        },
        choices,
        answer,
        solution: `외항의 곱과 내항의 곱이 같은 식을 찾으면 ${correct}이다.`
      };
    }
  });

  // 7. p7: 맞물려 돌아가는 두 톱니바퀴 단계별 문제 해결하기
  T.push({
    id: 'e606b07',
    name: '비례식을 세워 단계별로 문제 해결하기 (톱니바퀴)',
    pages: [7],
    level: 2,
    gen(R) {
      const a = R.int(2, 7);
      let b = R.int(3, 9);
      while (b === a || H.gcd(a, b) > 1) b = R.int(3, 9);
      const k = R.int(4, 12);
      const c = a * k;
      const prod = b * c;
      const ansVal = b * k;

      const correct = `$${b}$, $${prod}$, $${ansVal}$`;
      const wrongs = [
        `$${b}$, $${prod}$, $${ansVal + a}$`,
        `$${a}$, $${a * c}$, $${ansVal}$`,
        `$${b}$, $${a * c}$, $${c}$`,
        `$${b}$, $${prod + c}$, $${ansVal + 1}$`,
        `$${a}$, $${prod}$, $${ansVal}$`,
        `$${b}$, $${prod}$, $${b + c}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `맞물려 돌아가는 두 톱니바퀴가 있습니다. 톱니바퀴 ㉮가 $${a}$바퀴 도는 동안에 톱니바퀴 ㉯는 $${b}$바퀴 돕니다. 톱니바퀴 ㉮가 $${c}$바퀴 도는 동안에 톱니바퀴 ㉯가 도는 수를 ■바퀴라 하여 비례식을 세우고 풀 때, ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(1) 비례식: $${a} :$ ㉠ $= ${c} : \\text{■}$\n(2) $${a} \\times \\text{■} =$ ㉠ $\\times ${c} =$ ㉡, $\\text{■} =$ ㉡ $\\div ${a} =$ ㉢`,
        figure: {
          tool: 'drawGearPairE606b',
          input: { leftLabel: '㉮', rightLabel: '㉯' }
        },
        choices,
        answer,
        solution: `비례식을 세우면 $${a} : ${b} = ${c} : \\text{■}$이므로 ㉠은 $${b}$이다. 외항의 곱과 내항의 곱이 같으므로 $${a} \\times \\text{■} = ${b} \\times ${c} = ${prod}$에서 ㉡은 $${prod}$이고, $\\text{■} = ${prod} \\div ${a} = ${ansVal}$이므로 ㉢은 $${ansVal}$이다.`
      };
    }
  });

  // 8. p8(1,2,4,5): 두 양의 비가 주어질 때 비례식으로 값 구하기
  T.push({
    id: 'e606b08',
    name: '두 양의 비를 이용하여 문제 해결하기',
    pages: [8],
    level: 2,
    gen(R) {
      const tpl = R.int(0, 3);
      let question, answer, solution;
      if (tpl === 0) {
        const grains = R.pick([
          ['쌀', '보리쌀'],
          ['찹쌀', '현미'],
          ['백미', '흑미'],
          ['밀가루', '옥수수가루']
        ]);
        const a = R.int(4, 9);
        const b = R.int(2, a - 1);
        const mult = R.int(4, 12) * 10;
        const totalA = a * mult;
        const totalB = b * mult;
        question = `${grains[0]}${H.josa(grains[0], '과와')} ${grains[1]}${H.josa(grains[1], '을를')} $${a} : ${b}$의 비로 섞으려고 합니다. ${grains[0]}${H.josa(grains[0], '을를')} $${totalA}\\text{ g}$ 넣으면 ${grains[1]}${H.josa(grains[1], '은는')} 몇 $\\text{g}$ 넣어야 하나요?`;
        answer = totalB;
        solution = `넣어야 하는 ${grains[1]}의 양을 $□\\text{ g}$이라 하면 $${a} : ${b} = ${totalA} : □$이다. $${a} \\times □ = ${b} \\times ${totalA} = ${b * totalA}$이므로 $□ = ${totalB}$이다.`;
      } else if (tpl === 1) {
        const place = R.pick(['박물관', '미술관', '과학관', '수목원', '전시관']);
        const a = R.int(2, 5);
        const b = R.int(a + 1, 8);
        const unit = R.int(3, 9) * 100;
        const costA = a * unit;
        const costB = b * unit;
        question = `초등학생과 어른의 ${place} 입장료의 비는 $${a} : ${b}$입니다. 초등학생의 입장료가 $${costA}$원일 때 어른의 입장료는 몇 원인가요?`;
        answer = costB;
        solution = `어른의 입장료를 $□$원이라 하면 $${a} : ${b} = ${costA} : □$이다. $${a} \\times □ = ${b} \\times ${costA} = ${b * costA}$이므로 $□ = ${costB}$이다.`;
      } else if (tpl === 2) {
        const k = R.pick([15, 20, 25, 30]);
        const s1 = R.int(3, 6) * 4;
        const w1 = s1 * k;
        let s2 = R.int(2, 7) * 3;
        while (s2 === s1) s2 = R.int(2, 7) * 3;
        const w2 = s2 * k;
        question = `소금 $${s1}\\text{ kg}$을 얻으려면 바닷물 $${w1}\\text{ L}$가 필요합니다. 소금 $${s2}\\text{ kg}$을 얻으려면 바닷물은 몇 $\\text{L}$가 필요한가요?`;
        answer = w2;
        solution = `필요한 바닷물의 양을 $□\\text{ L}$라 하면 $${s1} : ${w1} = ${s2} : □$이다. $${s1} \\times □ = ${w1} \\times ${s2} = ${w1 * s2}$이므로 $□ = ${w2}$이다.`;
      } else {
        const t1 = R.int(2, 5);
        const w1 = R.int(3, 8) * 5;
        const mult = R.int(4, 10);
        const w2 = w1 * mult;
        const t2 = t1 * mult;
        question = `$${t1}$분 동안에 $${w1}\\text{ L}$의 물이 나오는 수도로 $${w2}\\text{ L}$ 들이의 욕조에 물을 가득 채우려고 합니다. 몇 분 동안 물을 받아야 하나요?`;
        answer = t2;
        solution = `물을 받아야 하는 시간을 $□$분이라 하면 $${t1} : ${w1} = □ : ${w2}$이다. $${w1} \\times □ = ${t1} \\times ${w2} = ${t1 * w2}$이므로 $□ = ${t2}$이다.`;
      }
      return { question, answer, solution };
    }
  });

  // 9. p8(3,6): 도형의 가로·세로 비와 그림자 길이 비례식 문제
  T.push({
    id: 'e606b09',
    name: '가로와 세로의 비 또는 그림자 길이로 문제 해결하기',
    pages: [8],
    level: 2,
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const place = '밭';
        const a = R.int(4, 9);
        let b = R.int(3, 8);
        while (b === a) b = R.int(3, 8);
        const mult = R.int(3, 9);
        const wVal = a * mult;
        const hVal = b * mult;
        const askH = R.int(0, 1) === 0;
        return {
          question: askH
            ? `가로와 세로의 비가 $${a} : ${b}$인 직사각형 모양의 ${place}이 있습니다. 이 ${place}의 가로가 $${wVal}\\text{ m}$일 때, 세로는 몇 $\\text{m}$인가요?`
            : `가로와 세로의 비가 $${a} : ${b}$인 직사각형 모양의 ${place}이 있습니다. 이 ${place}의 세로가 $${hVal}\\text{ m}$일 때, 가로는 몇 $\\text{m}$인가요?`,
          figure: {
            tool: 'drawGeoAreaE174H',
            input: {
              w: 320,
              h: 170,
              polys: [{ pts: [[70, 25], [250, 25], [250, 125], [70, 125]], fill: '초록' }],
              dims: [
                { p1: [70, 125], p2: [250, 125], label: askH ? `${wVal} m` : '[□] m', bulge: 24 },
                { p1: [250, 25], p2: [250, 125], label: askH ? '[□] m' : `${hVal} m`, bulge: -28 }
              ]
            }
          },
          answer: askH ? hVal : wVal,
          solution: askH
            ? `세로를 $□\\text{ m}$라 하면 $${a} : ${b} = ${wVal} : □$이다. $${a} \\times □ = ${b} \\times ${wVal} = ${b * wVal}$이므로 $□ = ${hVal}$이다.`
            : `가로를 $□\\text{ m}$라 하면 $${a} : ${b} = □ : ${hVal}$이다. $${b} \\times □ = ${a} \\times ${hVal} = ${a * hVal}$이므로 $□ = ${wVal}$이다.`
        };
      } else {
        const obj1 = R.pick(['탑', '나무', '가로등', '기둥']);
        const h1 = R.int(4, 10);
        let s1 = R.int(2, 6);
        while (s1 === h1) s1 = R.int(2, 6);
        const mult = R.int(2, 5);
        const s2 = s1 * mult;
        const h2 = h1 * mult;
        return {
          question: `높이가 $${h1}\\text{ m}$인 ${obj1}의 그림자 길이가 $${s1}\\text{ m}$입니다. 같은 시각에 생긴 건물의 그림자 길이가 $${s2}\\text{ m}$라면 건물의 높이는 몇 $\\text{m}$인가요?`,
          answer: h2,
          solution: `건물의 높이를 $□\\text{ m}$라 하면 $${h1} : ${s1} = □ : ${s2}$이다. $${s1} \\times □ = ${h1} \\times ${s2} = ${h1 * s2}$이므로 $□ = ${h2}$이다.`
        };
      }
    }
  });

  // 10. p8(7): 맞물려 돌아가는 두 톱니바퀴 회전수 구하기 (단답)
  T.push({
    id: 'e606b10',
    name: '맞물려 돌아가는 두 톱니바퀴의 회전수 구하기',
    pages: [8],
    level: 2,
    gen(R) {
      const a = R.int(2, 7);
      let b = R.int(3, 9);
      while (b === a || H.gcd(a, b) > 1) b = R.int(3, 9);
      const k = R.int(6, 18);
      const totalA = a * k;
      const totalB = b * k;

      return {
        question: `맞물려 돌아가는 두 톱니바퀴가 있습니다. 톱니바퀴 ㉮가 $${a}$바퀴 도는 동안에 톱니바퀴 ㉯는 $${b}$바퀴 돕니다. 톱니바퀴 ㉮가 $${totalA}$바퀴 도는 동안에 톱니바퀴 ㉯는 몇 바퀴 돌게 되나요?`,
        figure: {
          tool: 'drawGearPairE606b',
          input: { leftLabel: '㉮', rightLabel: '㉯' }
        },
        answer: totalB,
        solution: `톱니바퀴 ㉯가 도는 수를 $□$바퀴라 하면 $${a} : ${b} = ${totalA} : □$이다. $${a} \\times □ = ${b} \\times ${totalA} = ${b * totalA}$이므로 $□ = ${totalB}$이다.`
      };
    }
  });

  // 11. p9: 실생활 문장을 보고 비례식을 세우고 답 구하기 (객관식)
  T.push({
    id: 'e606b11',
    name: '문장을 보고 비례식을 세워 문제 해결하기',
    pages: [9],
    level: 2,
    gen(R) {
      const tpl = R.int(0, 2);
      let question, correct, wrongs, solution;
      if (tpl === 0) {
        const t1 = 10;
        const h1 = R.int(2, 4);
        const mult = R.int(10, 30);
        const t2 = t1 * mult;
        const h2 = h1 * mult;
        question = `어느 야구 선수가 $${t1}$타수마다 안타를 $${h1}$번씩 친다고 합니다. 이 선수가 $${t2}$타수 중 칠 수 있는 안타의 수를 □번이라 하여 세운 비례식과 □의 값을 차례로 짝 지은 것을 고르세요.`;
        correct = `$${t1} : ${h1} = ${t2} :$ □, $${h2}$`;
        wrongs = [
          `$${t1} : ${h1} = $ □ $ : ${t2}$, $${h2}$`,
          `$${t1} : ${h1} = ${t2} :$ □, $${h2 + 10}$`,
          `$${h1} : ${t1} = ${t2} :$ □, $${h2}$`,
          `$${t1} : ${t2} = $ □ $ : ${h1}$, $${h2}$`,
          `$${t1} : ${h1} = ${t2} :$ □, $${mult}$`
        ];
        solution = `(타수) : (안타의 수)의 비가 일정하므로 비례식을 세우면 $${t1} : ${h1} = ${t2} : □$이고, $${t1} \\times □ = ${h1 * t2}$이므로 $□ = ${h2}$이다.`;
      } else if (tpl === 1) {
        const d1 = R.int(4, 8);
        const unitPay = R.int(4, 9);
        const p1 = d1 * unitPay;
        let d2 = R.int(2, 9);
        while (d2 === d1) d2 = R.int(2, 9);
        const p2 = d2 * unitPay;
        question = `어떤 사람이 $${d1}$일 동안 일을 하고 $${p1}$만 원을 받았습니다. 이 사람이 $${d2}$일 동안 일을 하면 받을 수 있는 금액을 □만 원이라 하여 세운 비례식과 □의 값을 차례로 짝 지은 것을 고르세요.`;
        correct = `$${d1} : ${p1} = ${d2} :$ □, $${p2}$`;
        wrongs = [
          `$${d1} : ${p1} = $ □ $ : ${d2}$, $${p2}$`,
          `$${d1} : ${p1} = ${d2} :$ □, $${p2 + unitPay}$`,
          `$${p1} : ${d1} = ${d2} :$ □, $${p2}$`,
          `$${d1} : ${d2} = $ □ $ : ${p1}$, $${p2}$`,
          `$${d1} : ${p1} = ${d2} :$ □, $${unitPay}$`
        ];
        solution = `(일한 날수) : (받는 금액)의 비가 일정하므로 비례식을 세우면 $${d1} : ${p1} = ${d2} : □$이고, $${d1} \\times □ = ${p1 * d2}$이므로 $□ = ${p2}$이다.`;
      } else {
        const name = R.pick(['윤재', '민서', '준호', '서연', '지훈']);
        const season = R.pick(['봄', '여름', '가을', '겨울']);
        const pct = R.pick([20, 25, 40]);
        const total = pct === 25 ? R.pick([20, 24, 28, 32]) : R.pick([20, 25, 30, 35]);
        const part = (total * pct) / 100;
        question = `${name}네 반 학생의 $${pct}\\%$는 ${season}에 태어났습니다. ${season}에 태어난 ${name}네 반 학생이 $${part}$명일 때, 전체 학생 수를 □명이라 하여 세운 비례식과 □의 값을 차례로 짝 지은 것을 고르세요.`;
        correct = `$${pct} : 100 = ${part} :$ □, $${total}$`;
        wrongs = [
          `$${pct} : 100 = $ □ $ : ${part}$, $${total}$`,
          `$${pct} : 100 = ${part} :$ □, $${total + 5}$`,
          `$100 : ${pct} = ${part} :$ □, $${total}$`,
          `$${pct} : ${part} = $ □ $ : 100$, $${total}$`,
          `$${pct} : 100 = ${part} :$ □, $${part * 2}$`
        ];
        solution = `전체 학생 수를 $□$명이라 하면 $${pct} : 100 = ${part} : □$이고, $${pct} \\times □ = ${part * 100}$이므로 $□ = ${total}$이다.`;
      }
      const { choices, answer } = H.choices(R, correct, wrongs);
      return { question, choices, answer, solution };
    }
  });

  // 12. p10(1~3,7): 물건값·일당·타수·빠르기 비례식 문장제 (단답)
  T.push({
    id: 'e606b12',
    name: '비례식을 이용하여 실생활 문제 해결하기',
    pages: [10],
    level: 2,
    gen(R) {
      const tpl = R.int(0, 3);
      if (tpl === 0) {
        const fruit = R.pick(['사과', '배', '복숭아', '오렌지', '참외']);
        const c1 = R.int(3, 7);
        const unitCost = R.int(6, 12) * 100;
        const p1 = c1 * unitCost;
        let c2 = R.int(8, 15);
        while (c2 === c1) c2 = R.int(8, 15);
        const p2 = c2 * unitCost;
        return {
          question: `과일 가게에서 ${fruit} $${c1}$개를 $${p1}$원에 팔고 있습니다. ${fruit} $${c2}$개를 사려면 몇 원을 내야 하나요?`,
          answer: p2,
          solution: `내야 하는 금액을 $□$원이라 하면 $${c1} : ${p1} = ${c2} : □$이다. $${c1} \\times □ = ${p1} \\times ${c2} = ${p1 * c2}$이므로 $□ = ${p2}$이다.`
        };
      } else if (tpl === 1) {
        const d1 = R.int(5, 9);
        const unit = R.int(5, 9);
        const p1 = d1 * unit;
        const d2 = R.int(2, d1 - 1);
        const p2 = d2 * unit;
        return {
          question: `어떤 사람이 $${d1}$일 동안 일을 하고 $${p1}$만 원을 받았습니다. 이 사람이 $${d2}$일 동안 일을 하면 몇 만 원을 받을 수 있나요?`,
          answer: p2,
          solution: `받을 수 있는 금액을 $□$만 원이라 하면 $${d1} : ${p1} = ${d2} : □$이다. $${d1} \\times □ = ${p1} \\times ${d2} = ${p1 * d2}$이므로 $□ = ${p2}$이다.`
        };
      } else if (tpl === 2) {
        const t1 = 10;
        const h1 = R.int(2, 4);
        const mult = R.int(15, 35);
        const t2 = t1 * mult;
        const h2 = h1 * mult;
        return {
          question: `어느 야구 선수가 $${t1}$타수마다 안타를 $${h1}$번씩 친다고 합니다. 이 선수는 $${t2}$타수 중에서 안타를 몇 번 칠 것으로 예상되나요?`,
          answer: h2,
          solution: `예상되는 안타의 수를 $□$번이라 하면 $${t1} : ${h1} = ${t2} : □$이다. $${t1} \\times □ = ${h1} \\times ${t2} = ${h1 * t2}$이므로 $□ = ${h2}$이다.`
        };
      } else {
        const d1 = R.int(4, 9);
        const m1 = R.int(2, 6);
        const mult = R.int(8, 25);
        const d2 = d1 * mult;
        const m2 = m1 * mult;
        return {
          question: `자동차가 일정한 빠르기로 $${d1}\\text{ km}$를 가는 데 $${m1}$분이 걸렸습니다. 같은 빠르기로 $${d2}\\text{ km}$를 달린다면 몇 분이 걸리나요?`,
          answer: m2,
          solution: `걸리는 시간을 $□$분이라 하면 $${d1} : ${m1} = ${d2} : □$이다. $${d1} \\times □ = ${m1} \\times ${d2} = ${m1 * d2}$이므로 $□ = ${m2}$이다.`
        };
      }
    }
  });

  // 13. p10(4~6): 백분율이 주어진 비례식 문장제 (전체 양 구하기)
  T.push({
    id: 'e606b13',
    name: '백분율과 비례식을 이용하여 전체 양 구하기',
    pages: [10],
    level: 3,
    gen(R) {
      const tpl = R.int(0, 2);
      if (tpl === 0) {
        const name = R.pick(['상엽', '민준', '서윤', '하은', '도윤']);
        const hobby = R.pick(['축구', '농구', '피구', '줄넘기', '수영']);
        const pct = R.pick([20, 25, 40]);
        const total = pct === 25 ? R.pick([20, 24, 28, 32, 36]) : R.pick([20, 25, 30, 35, 40]);
        const part = (total * pct) / 100;
        return {
          question: `${name}${H.josa(name, '이') === '이' ? '이' : ''}네 반 학생의 $${pct}\\%$가 ${hobby}${H.josa(hobby, '을를')} 좋아합니다. ${hobby}${H.josa(hobby, '을를')} 좋아하는 ${name}${H.josa(name, '이') === '이' ? '이' : ''}네 반 학생이 $${part}$명이라면 ${name}${H.josa(name, '이') === '이' ? '이' : ''}네 반 전체 학생은 몇 명인가요?`,
          answer: total,
          solution: `전체 학생 수를 $□$명이라 하면 $${pct} : 100 = ${part} : □$이다. $${pct} \\times □ = ${part * 100}$이므로 $□ = ${total}$이다.`
        };
      } else if (tpl === 1) {
        const name = R.pick(['지민', '현우', '수빈', '예준', '채원']);
        const pct = R.pick([20, 30, 40]);
        const total = R.pick([20, 30, 40]);
        const part = (total * pct) / 100;
        return {
          question: `${name}${H.josa(name, '이') === '이' ? '이' : ''}네 반 학생의 $${pct}\\%$는 안경을 쓰고 있습니다. 안경을 쓴 ${name}${H.josa(name, '이') === '이' ? '이' : ''}네 반 학생이 $${part}$명이라면 ${name}${H.josa(name, '이') === '이' ? '이' : ''}네 반 전체 학생은 몇 명인가요?`,
          answer: total,
          solution: `전체 학생 수를 $□$명이라 하면 $${pct} : 100 = ${part} : □$이다. $${pct} \\times □ = ${part * 100}$이므로 $□ = ${total}$이다.`
        };
      } else {
        const crop = R.pick(['쌀', '감자', '고구마', '사과', '양파']);
        const pct = R.pick([60, 75, 80]);
        const unit = pct === 75 ? R.int(2, 6) * 400 : R.int(3, 9) * 200;
        const total = unit;
        const part = (total * pct) / 100;
        return {
          question: `어느 농장에서 ${crop}${H.josa(crop, '을를')} 수확하여 전체의 $${pct}\\%$를 팔았습니다. 판 ${crop}${H.josa(crop, '이가')} $${part}\\text{ kg}$이라면 전체 ${crop} 수확량은 몇 $\\text{kg}$인가요?`,
          answer: total,
          solution: `전체 수확량을 $□\\text{ kg}$이라 하면 $${pct} : 100 = ${part} : □$이다. $${pct} \\times □ = ${part * 100}$이므로 $□ = ${total}$이다.`
        };
      }
    }
  });

  // 14. p11, p13: 분수의 비로 고쳐서 비례배분하는 과정 빈칸 채우기
  T.push({
    id: 'e606b14',
    name: '주어진 비로 비례배분하는 과정 알아보기',
    pages: [11, 13],
    level: 2,
    gen(R) {
      const a = R.int(1, 9);
      let b = R.int(1, 9);
      while (b === a || H.gcd(a, b) > 1) b = R.int(1, 9);
      const sum = a + b;
      const mult = R.int(3, 25);
      const total = sum * mult;
      const resA = a * mult;
      const resB = b * mult;

      const correct = `$${sum}$, $${resA}$, $${resB}$`;
      const wrongs = [
        `$${sum}$, $${resB}$, $${resA}$`,
        `$${a * b}$, $${resA}$, $${resB}$`,
        `$${sum}$, $${resA + a}$, $${resB - a}$`,
        `$${sum}$, $${resA + mult}$, $${resB}$`,
        `$${sum + 1}$, $${resA}$, $${resB}$`,
        `$${sum}$, $${a}$, $${b}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `${H.m(total, '을를')} $${a} : ${b}$${H.josa(b, '으로')} 비례배분하는 과정입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPropDiagramE228H',
          input: {
            mode: 'divSteps',
            total,
            boxed: true,
            sumDen: '[㉠]',
            rows: [
              { num: a, denA: a, denB: b, resNum: a, res: '[㉡]' },
              { num: b, denA: a, denB: b, resNum: b, res: '[㉢]' }
            ]
          }
        },
        choices,
        answer,
        solution: `전항과 후항의 합은 $${a} + ${b} = ${sum}$이므로 ㉠은 $${sum}$이다. $${total} \\times \\frac{${a}}{${sum}} = ${resA}$, $${total} \\times \\frac{${b}}{${sum}} = ${resB}$이므로 ㉡은 $${resA}$, ㉢은 $${resB}$이다.`
      };
    }
  });

  // 15. p12, p14: 수를 주어진 비로 비례배분하기
  T.push({
    id: 'e606b15',
    name: '수를 주어진 비로 비례배분하기',
    pages: [12, 14],
    level: 2,
    gen(R) {
      const a = R.int(1, 8);
      let b = R.int(1, 8);
      while (b === a) b = R.int(1, 8);
      const sum = a + b;
      const mult = R.int(2, 30);
      const total = sum * mult;
      const resA = a * mult;
      const resB = b * mult;

      const correct = `$${resA}$, $${resB}$`;
      const wrongs = [
        `$${resB}$, $${resA}$`,
        `$${resA + a}$, $${resB - a > 0 ? resB - a : resB + a}$`,
        `$${resA + mult}$, $${resB - mult > 0 ? resB - mult : resB + mult}$`,
        `$${a}$, $${b}$`,
        `$${resA - 1 > 0 ? resA - 1 : resA + 2}$, $${resB + 1}$`,
        `$${resA}$, $${resB + mult}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '그림의 수를 주어진 비로 비례배분할 때, ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPropDiagramE228H',
          input: {
            mode: 'splitPair',
            val: total,
            ratio: `${a} : ${b}`,
            pink: R.int(0, 1) === 1,
            blanks: ['㉠', '㉡']
          }
        },
        choices,
        answer,
        solution: `$${total} \\times \\frac{${a}}{${a} + ${b}} = ${total} \\times \\frac{${a}}{${sum}} = ${resA}$이므로 ㉠은 $${resA}$이고, $${total} \\times \\frac{${b}}{${a} + ${b}} = ${total} \\times \\frac{${b}}{${sum}} = ${resB}$이므로 ㉡은 $${resB}$이다.`
      };
    }
  });

  // 로컬 보정(발문만): 묻는 말끝을 「…구하세요.」 로
  T.forEach(t => { const g = t.gen; t.gen = R => { const r = g(R); r.question = r.question.replace(/필요한가요?$/, '필요한지 구하세요.').replace(/(리)나요?$/, '$1는지 구하세요.').replace(/인가요\?$/, '인지 구하세요.').replace(/일까요\?$/, '인지 구하세요.').replace(/(있|되|하)나요\?$/, '$1는지 구하세요.').replace(/(할|될|일|릴)까요\?$/, (m, a) => ({ 할: '하는지', 될: '되는지', 일: '인지', 릴: '리는지' })[a] + ' 구하세요.'); return r; }; });
  // 로컬 보정(발문만)
  T.forEach(t => { const g = t.gen; t.gen = R => { const r = g(R); r.question = r.question.split('필요한가요?').join('필요한지 구하세요.').split('걸리나요?').join('걸리는지 구하세요.'); return r; }; });
  // 로컬 보정: 아르곤 수리 도구(Fix3)로 바꿔 씀
  T.forEach(t => { if (t.id !== 'e606b03') return; const g = t.gen; t.gen = R => { const r = g(R), f = r.figure; if (f && f.tool === 'drawPropLinkE225H') f.tool = 'drawPropLinkE225HFix3'; return r; }; });
  return {
    unit: 'e606b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e606b',e)}}
