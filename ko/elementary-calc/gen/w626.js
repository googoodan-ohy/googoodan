// ---- w626
if(!CALLS['w626']){CALLS['w626']=1;try{
/**
 * drawFracDecFloww626(input) : 분수와 소수의 비를 간단한 자연수의 비로 나타내는 화살표 흐름 도식을 그린다.
 * 필드:
 *   - num1: 왼쪽 분수의 분자 (예: 3)
 *   - den1: 왼쪽 분수의 분모 (예: 5)
 *   - dec2: 왼쪽 소수 문자열 (예: '1.3')
 *   - den2: 가운데 분수의 분모 (예: 10 또는 100)
 *   - b1: 위쪽 곱하기 빈칸 기호 (예: '㉠')
 *   - b2: 가운데 분수의 분자 빈칸 기호 (예: '㉡')
 *   - b3: 오른쪽 비의 전항 빈칸 기호 (예: '㉢')
 *   - b4: 오른쪽 비의 후항 빈칸 기호 (예: '㉣')
 * 예시: { num1: 3, den1: 5, dec2: '1.3', den2: 10, b1: '㉠', b2: '㉡', b3: '㉢', b4: '㉣' }
 */
function drawFracDecFloww626(input) {
  const num1 = input.num1, den1 = input.den1, dec2 = input.dec2, den2 = input.den2;
  const b1 = input.b1 || '㉠', b2 = input.b2 || '㉡', b3 = input.b3 || '㉢', b4 = input.b4 || '㉣';
  const W = 336, H = 176;
  const box = (x, y, w, h, txt) => {
    const isB = /^[㉠-㉭□]$/.test(String(txt));
    const fill = isB ? '#D9F0E9' : '#FFFFFF';
    const label = String(txt) === '□' ? '' : String(txt);
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}" stroke="#176E5C" stroke-width="1.6"/>` +
      (label ? `<text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-size="15" font-weight="bold" fill="#1B3A5B">${label}</text>` : '');
  };
  const frac = (cx, cy, n, d) =>
    `<text x="${cx}" y="${cy - 8}" text-anchor="middle" font-size="16" fill="#1B3A5B">${n}</text>` +
    `<line x1="${cx - 14}" y1="${cy - 2}" x2="${cx + 14}" y2="${cy - 2}" stroke="#1B3A5B" stroke-width="1.6"/>` +
    `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="16" fill="#1B3A5B">${d}</text>`;

  const x1 = 26, xColon1 = 44, xDec = 68, xArr = 100;
  const x2 = 132, xColon2 = 152, xFrac2 = 182;
  const xBox3 = 232, xColon3 = 278, xBox4 = 286;
  const cy = 92;

  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<defs><marker id="arr626" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#ED764B"/></marker></defs>`;
  s += frac(x1, cy, num1, den1);
  s += `<text x="${xColon1}" y="${cy + 5}" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">:</text>`;
  s += `<text x="${xDec}" y="${cy + 5}" text-anchor="middle" font-size="16" fill="#1B3A5B">${dec2}</text>`;

  s += `<line x1="${xArr - 8}" y1="${cy}" x2="${xArr + 10}" y2="${cy}" stroke="#176E5C" stroke-width="2.5"/>`;
  s += `<polygon points="${xArr + 8},${cy - 5} ${xArr + 17},${cy} ${xArr + 8},${cy + 5}" fill="#176E5C"/>`;

  s += frac(x2, cy, num1, den1);
  s += `<text x="${xColon2}" y="${cy + 5}" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">:</text>`;

  s += box(xFrac2 - 20, cy - 32, 40, 26, b2);
  s += `<line x1="${xFrac2 - 22}" y1="${cy - 2}" x2="${xFrac2 + 22}" y2="${cy - 2}" stroke="#1B3A5B" stroke-width="1.6"/>`;
  s += `<text x="${xFrac2}" y="${cy + 16}" text-anchor="middle" font-size="16" fill="#1B3A5B">${den2}</text>`;

  s += box(xBox3, cy - 14, 38, 28, b3);
  s += `<text x="${xColon3}" y="${cy + 5}" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">:</text>`;
  s += box(xBox4, cy - 14, 38, 28, b4);

  const topY = 26;
  s += `<polyline points="${x2},${cy - 26} ${x2},${topY} ${xBox3 + 19},${topY} ${xBox3 + 19},${cy - 18}" fill="none" stroke="#ED764B" stroke-width="1.6" marker-end="url(#arr626)"/>`;
  s += `<rect x="${(x2 + xBox3 + 19) / 2 - 32}" y="${topY - 14}" width="64" height="28" fill="#FFFFFF"/>`;
  s += `<text x="${(x2 + xBox3 + 19) / 2 - 18}" y="${topY + 5}" text-anchor="middle" font-size="15" fill="#1B3A5B">×</text>`;
  s += box((x2 + xBox3 + 19) / 2 - 8, topY - 13, 36, 26, b1);

  const botY = 152;
  s += `<polyline points="${xFrac2},${cy + 22} ${xFrac2},${botY} ${xBox4 + 19},${botY} ${xBox4 + 19},${cy + 18}" fill="none" stroke="#ED764B" stroke-width="1.6" marker-end="url(#arr626)"/>`;
  s += `<rect x="${(xFrac2 + xBox4 + 19) / 2 - 28}" y="${botY - 12}" width="56" height="24" fill="#FFFFFF"/>`;
  s += `<text x="${(xFrac2 + xBox4 + 19) / 2}" y="${botY + 5}" text-anchor="middle" font-size="15" fill="#1B3A5B">×${den2}</text>`;

  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawFracDecFloww626: function (input) { return drawFracDecFloww626(input); }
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
    id: 'w62601',
    name: '분수와 소수의 비를 간단한 자연수의 비로 나타내기 (화살표 도식)',
    pages: [1, 2],
    level: 4,
    gen(R) {
      const mode = R.pick([10, 100]);
      let den1, num1, n2, dec2;
      if (mode === 10) {
        den1 = R.pick([2, 5]);
        num1 = R.int(1, den1 * 2 - 1);
        if (num1 % den1 === 0) num1++;
        n2 = R.int(11, 49);
        if (n2 % 10 === 0) n2 += 3;
        while (H.gcd(num1 * (10 / den1), n2) !== 1) {
          n2++;
          if (n2 % 10 === 0) n2++;
        }
        dec2 = (n2 / 10).toFixed(1);
      } else {
        den1 = R.pick([4, 20, 25, 50]);
        num1 = R.int(1, den1 - 1);
        while (H.gcd(num1, den1) !== 1) num1++;
        n2 = R.int(101, 399);
        if (n2 % 10 === 0) n2 += 7;
        while (H.gcd(num1 * (100 / den1), n2) !== 1) {
          n2++;
          if (n2 % 10 === 0) n2++;
        }
        dec2 = (n2 / 100).toFixed(2);
      }
      const ans1 = mode;
      const ans2 = n2;
      const ans3 = num1 * (mode / den1);
      const ans4 = n2;

      const correct = `$${ans1}$, $${ans2}$, $${ans3}$, $${ans4}$`;
      const wrongs = [
        `$${ans1}$, $${ans2}$, $${num1}$, $${ans4}$`,
        `$${den1}$, $${ans2}$, $${ans3}$, $${ans4}$`,
        `$${ans1}$, $${ans3}$, $${ans2}$, $${ans4}$`,
        `$${ans1 * 10}$, $${ans2}$, $${ans3 * 10}$, $${ans4}$`,
        `$${ans1}$, $${ans2}$, $${ans3 + den1}$, $${ans4}$`,
        `$${ans1}$, $${ans2 + 10}$, $${ans3}$, $${ans4 + 10}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `간단한 자연수의 비로 나타내려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracDecFloww626',
          input: { num1, den1, dec2, den2: mode, b1: '㉠', b2: '㉡', b3: '㉢', b4: '㉣' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${dec2} = \\frac{${n2}}{${mode}}$이므로 비의 전항과 후항에 $${mode}$을 곱하면 $${ans3} : ${ans4}$가 된다. 따라서 ㉠ $${ans1}$, ㉡ $${ans2}$, ㉢ $${ans3}$, ㉣ $${ans4}$이다.`
      };
    }
  });

  // 묶음 2 (문항 3) - 2단계
  T.push({
    id: 'w62602',
    name: '자연수의 비를 가장 간단한 자연수의 비로 나타내기',
    pages: [3],
    level: 2,
    gen(R) {
      const pairs = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7], [4, 7], [5, 7], [7, 2], [7, 3], [8, 3], [9, 4], [5, 8], [7, 4]];
      const [a, b] = R.pick(pairs);
      const k = R.int(6, 16);
      const A = a * k, B = b * k;
      const correct = `$${a} : ${b}$`;
      const wrongs = [
        `$${b} : ${a}$`,
        `$${a * 2} : ${b * 2}$`,
        `$${a + 1} : ${b}$`,
        `$${a} : ${b + 1}$`,
        `$${a * 3} : ${b * 3}$`,
        `$${Math.max(1, a - 1)} : ${b + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음 비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawRatioBoxE222H',
          input: { mode: 'box', lines: [`${A} : ${B}`] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `전항과 후항을 최대공약수인 $${k}$${H.josa(k, '으로')} 나누면 $(${A} \\div ${k}) : (${B} \\div ${k}) = ${a} : ${b}$이다.`
      };
    }
  });

  // 묶음 3 (문항 4) - 3단계
  T.push({
    id: 'w62603',
    name: '소수의 비를 가장 간단한 자연수의 비로 나타내기',
    pages: [4],
    level: 3,
    gen(R) {
      const pairs = [[2, 3], [3, 5], [4, 7], [3, 4], [2, 5], [5, 7], [3, 8], [5, 6], [7, 9], [4, 9], [5, 8], [7, 4], [8, 5]];
      const [a, b] = R.pick(pairs);
      const k = R.int(3, 9);
      const A = a * k, B = b * k;
      const sA = (A / 100).toFixed(2), sB = (B / 100).toFixed(2);
      const correct = `$${a} : ${b}$`;
      const wrongCandidates = [
        `$${b} : ${a}$`,
        `$${A} : ${B}$`,
        `$${a * 2} : ${b * 2}$`,
        `$${a + 1} : ${b}$`,
        `$${a} : ${b + 1}$`,
        `$${a + 2} : ${b + 1}$`,
        `$${a + 1} : ${b + 2}$`
      ];
      const seenRatios = new Set([`${a}/${b}`]);
      const wrongs = [];
      const addWrong = (x, y) => {
        if (x * b === y * a) return;
        const g = H.gcd(x, y);
        const key = `${x / g}/${y / g}`;
        if (seenRatios.has(key)) return;
        seenRatios.add(key);
        wrongs.push(`$${x} : ${y}$`);
      };
      for (const choice of wrongCandidates) {
        const match = choice.match(/\$(\d+) : (\d+)\$/);
        addWrong(Number(match[1]), Number(match[2]));
      }
      for (let x = 1; wrongs.length < 5; x++) {
        for (let y = 1; y <= Math.max(a, b) + 5 && wrongs.length < 5; y++) addWrong(x, y);
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음 비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawRatioBoxE222H',
          input: { mode: 'box', lines: [`${sA} : ${sB}`] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `전항과 후항에 $100$을 곱하면 $${A} : ${B}$이고, 이를 $${k}$${H.josa(k, '으로')} 나누면 $${a} : ${b}$이다.`
      };
    }
  });

  // 묶음 4 (문항 5) - 3단계
  T.push({
    id: 'w62604',
    name: '분수의 비를 가장 간단한 자연수의 비로 나타내기',
    pages: [5],
    level: 3,
    gen(R) {
      const denoms = [[2, 3], [3, 4], [3, 5], [4, 5], [2, 5], [3, 7], [4, 7], [5, 6], [5, 8], [4, 9], [2, 7], [5, 7]];
      const [d1, d2] = R.pick(denoms);
      const n1 = R.int(1, d1 - 1);
      const n2 = R.int(1, d2 - 1);
      const A = n1 * d2, B = n2 * d1;
      const g = H.gcd(A, B);
      const a = A / g, b = B / g;
      const correct = `$${a} : ${b}$`;
      const wrongs = [
        `$${b} : ${a}$`,
        `$${n1} : ${n2}$`,
        `$${d1} : ${d2}$`,
        `$${a * 2} : ${b * 2}$`,
        `$${n1 * d1} : ${n2 * d2}$`,
        `$${a + 1} : ${b + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `비 $\\frac{${n1}}{${d1}} : \\frac{${n2}}{${d2}}$을 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: { mode: 'eqLines', lines: [`${n1}/${d1} : ${n2}/${d2}`], boxed: true, align: 'center' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `두 분모의 최소공배수인 $${d1 * d2}$${H.josa(d1 * d2, '을를')} 전항과 후항에 곱하면 $${A} : ${B}$이고, 간단한 자연수의 비로 나타내면 $${a} : ${b}$이다.`
      };
    }
  });

  // 묶음 5 (문항 6, 7) - 4단계
  T.push({
    id: 'w62605',
    name: '실생활 소수의 비를 가장 간단한 자연수의 비로 나타내기',
    pages: [6, 7],
    level: 4,
    gen(R) {
      const pairs = [[8, 7], [4, 3], [5, 4], [6, 5], [7, 5], [7, 6], [9, 7], [9, 8], [5, 3], [8, 5], [7, 4]];
      const [a, b] = R.pick(pairs);
      const k = R.int(2, 6);
      const A = a * k, B = b * k;
      const sA = (A / 10).toFixed(1), sB = (B / 10).toFixed(1);
      const scene = R.pick(['jump', 'fridge', 'ribbon']);
      let qText, fig;
      if (scene === 'jump') {
        const n1 = R.pick(['태주', '민호', '준서', '현우', '지호']);
        const n2 = R.pick(['유리', '서연', '민지', '수아', '하은']);
        qText = `${n1}의 멀리뛰기 기록은 $${sA}\\text{ m}$이고 ${n2}의 멀리뛰기 기록은 $${sB}\\text{ m}$입니다. ${n1}의 멀리뛰기 기록과 ${n2}의 멀리뛰기 기록의 비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`;
        fig = { tool: 'drawRatioGeoSceneE222H', input: { mode: 'longJump', name1: n1, name2: n2 } };
      } else if (scene === 'fridge') {
        const item1 = R.pick(['물', '오렌지주스', '보리차']);
        const item2 = R.pick(['우유', '사과주스', '포도주스']);
        qText = `냉장고에 ${item1}${H.josa(item1, '이가')} $${sA}\\text{ L}$, ${item2}${H.josa(item2, '이가')} $${sB}\\text{ L}$ 있습니다. 냉장고에 있는 ${item1}${H.josa(item1, '과와')} ${item2}의 양의 비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`;
        fig = { tool: 'drawRatioBoxE222H', input: { mode: 'box', lines: [`${item1} : ${sA} L`, `${item2} : ${sB} L`] } };
      } else {
        const c1 = R.pick(['빨간색', '파란색', '노란색']);
        const c2 = R.pick(['초록색', '보라색', '하얀색']);
        qText = `${c1} 테이프의 길이는 $${sA}\\text{ m}$이고 ${c2} 테이프의 길이는 $${sB}\\text{ m}$입니다. ${c1} 테이프와 ${c2} 테이프의 길이의 비를 가장 간단한 자연수의 비로 나타낸 것을 고르세요.`;
        fig = { tool: 'drawRatioBoxE222H', input: { mode: 'box', lines: [`${c1} 테이프 : ${sA} m`, `${c2} 테이프 : ${sB} m`] } };
      }
      const correct = `$${a} : ${b}$`;
      const wrongs = [
        `$${b} : ${a}$`,
        `$${A} : ${B}$`,
        `$${a * 2} : ${b * 2}$`,
        `$${a + 1} : ${b}$`,
        `$${a} : ${b + 1}$`,
        `$${a + 2} : ${b + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: qText,
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${sA} : ${sB}$의 전항과 후항에 $10$을 곱하면 $${A} : ${B}$이고, 이를 $${k}$${H.josa(k, '으로')} 나누면 $${a} : ${b}$이다.`
      };
    }
  });

  // 묶음 6 (문항 8, 9) - 3단계
  T.push({
    id: 'w62606',
    name: '대분수와 소수의 비를 간단한 자연수의 비로 나타내는 과정',
    pages: [8, 9],
    level: 3,
    gen(R) {
      const order = R.int(0, 1); // 0: 대분수 : 소수, 1: 소수 : 대분수
      const cases = [
        { w: 1, n: 3, d: 5, decN: 36, lcm: 10 },
        { w: 1, n: 1, d: 4, decN: 25, lcm: 20 },
        { w: 2, n: 1, d: 4, decN: 36, lcm: 20 },
        { w: 1, n: 1, d: 2, decN: 24, lcm: 10 },
        { w: 2, n: 2, d: 5, decN: 16, lcm: 10 },
        { w: 1, n: 3, d: 4, decN: 35, lcm: 20 },
        { w: 2, n: 1, d: 2, decN: 15, lcm: 10 },
        { w: 1, n: 2, d: 5, decN: 28, lcm: 10 },
        { w: 2, n: 3, d: 4, decN: 22, lcm: 20 },
        { w: 1, n: 4, d: 5, decN: 27, lcm: 10 }
      ];
      const c = R.pick(cases);
      const impN = c.w * c.d + c.n;
      const decStr = (c.decN / 10).toFixed(1);
      const vFrac = impN * (c.lcm / c.d);
      const vDec = c.decN * (c.lcm / 10);
      const g = H.gcd(vFrac, vDec);
      const sFrac = vFrac / g, sDec = vDec / g;

      let lines, ans1, ans2, ans3, ans4, ans5, ans6, titleRatio;
      if (order === 0) {
        titleRatio = `$${c.w}\\frac{${c.n}}{${c.d}} : ${decStr}$`;
        ans1 = c.lcm;
        ans2 = vDec;
        ans3 = vDec;
        ans4 = g;
        ans5 = sFrac;
        ans6 = sDec;
        lines = [
          `${c.w} ${c.n}/${c.d} : ${decStr} = ${impN}/${c.d} : ${c.decN}/10`,
          `= ( ${impN}/${c.d} × ${c.lcm} ) : ( ${c.decN}/10 × [㉠] )`,
          `= ${vFrac} : [㉡]`,
          `= ( ${vFrac} ÷ ${g} ) : ( [㉢] ÷ [㉣] )`,
          `= [㉤] : [㉥]`
        ];
      } else {
        titleRatio = `$${decStr} : ${c.w}\\frac{${c.n}}{${c.d}}$`;
        ans1 = c.lcm;
        ans2 = vDec;
        ans3 = vDec;
        ans4 = g;
        ans5 = sDec;
        ans6 = sFrac;
        lines = [
          `${decStr} : ${c.w} ${c.n}/${c.d} = ${c.decN}/10 : ${impN}/${c.d}`,
          `= ( ${c.decN}/10 × ${c.lcm} ) : ( ${impN}/${c.d} × [㉠] )`,
          `= [㉡] : ${vFrac}`,
          `= ( [㉢] ÷ ${g} ) : ( ${vFrac} ÷ [㉣] )`,
          `= [㉤] : [㉥]`
        ];
      }
      const correct = `$${ans1}$, $${ans2}$, $${ans3}$, $${ans4}$, $${ans5}$, $${ans6}$`;
      const wrongs = [
        `$${ans1}$, $${ans2}$, $${ans3}$, $${ans4}$, $${ans6}$, $${ans5}$`,
        `$${c.d}$, $${ans2}$, $${ans3}$, $${ans4}$, $${ans5}$, $${ans6}$`,
        `$${ans1}$, $${vFrac}$, $${vFrac}$, $${ans4}$, $${ans5}$, $${ans6}$`,
        `$${ans1}$, $${ans2}$, $${ans3}$, $${ans1}$, $${ans5}$, $${ans6}$`,
        `$${ans1}$, $${ans2}$, $${ans3}$, $${ans4}$, $${ans5 + 1}$, $${ans6}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${titleRatio}을 간단한 자연수의 비로 나타내려고 합니다. ㉠~㉥에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawFracBoxE166H',
          input: { mode: 'eqLines', lines, boxed: true, align: 'left' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `두 분모의 최소공배수인 $${c.lcm}$${H.josa(c.lcm, '을를')} 곱한 뒤 최대공약수인 $${g}$${H.josa(g, '으로')} 나누면 $${ans5} : ${ans6}$이 된다.`
      };
    }
  });

  // 묶음 7a (문항 10, 12) - 2단계
  T.push({
    id: 'w62607',
    name: '비례식에서 외항 또는 내항 찾기',
    pages: [10, 12],
    level: 2,
    gen(R) {
      const pairs = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [3, 7], [4, 7], [5, 6], [5, 8], [7, 9]];
      const [a, b] = R.pick(pairs);
      const k = R.int(2, 5);
      const c = a * k, d = b * k;
      const askOuter = R.int(0, 1) === 0;
      const termName = askOuter ? '외항' : '내항';
      const correct = askOuter ? `$${a}$, $${d}$` : `$${b}$, $${c}$`;
      const wrongs = [
        askOuter ? `$${b}$, $${c}$` : `$${a}$, $${d}$`,
        `$${a}$, $${b}$`,
        `$${c}$, $${d}$`,
        `$${a}$, $${c}$`,
        `$${b}$, $${d}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음 비례식에서 ${termName}을 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawPropBoxE225H',
          input: { mode: 'box', lines: [`${a} : ${b} = ${c} : ${d}`], borderColor: '초록' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `비례식 $${a} : ${b} = ${c} : ${d}$에서 바깥쪽에 있는 두 항 $${a}$, $${d}$는 외항이고, 안쪽에 있는 두 항 $${b}$, $${c}$는 내항이다.`
      };
    }
  });

  // 묶음 7b (문항 11, 13) - 2단계
  T.push({
    id: 'w62608',
    name: '비례식에서 외항과 내항을 각각 찾아 쓰기',
    pages: [11, 13],
    level: 2,
    gen(R) {
      const pairs = [[2, 9], [7, 3], [3, 8], [5, 4], [4, 9], [6, 5], [7, 2], [8, 3], [5, 7], [9, 2]];
      const [a, b] = R.pick(pairs);
      const k = R.int(2, 5);
      const c = a * k, d = b * k;
      const outers = [a, d].sort((x, y) => x - y);
      const inners = [b, c].sort((x, y) => x - y);
      const correct = `㉠ $${outers[0]}$, $${outers[1]}$; ㉡ $${inners[0]}$, $${inners[1]}$`;
      const wrongs = [
        `㉠ $${inners[0]}$, $${inners[1]}$; ㉡ $${outers[0]}$, $${outers[1]}$`,
        `㉠ $${a}$, $${b}$; ㉡ $${c}$, $${d}$`,
        `㉠ $${a}$, $${c}$; ㉡ $${b}$, $${d}$`,
        `㉠ $${b}$, $${d}$; ㉡ $${a}$, $${c}$`,
        `㉠ $${c}$, $${d}$; ㉡ $${a}$, $${b}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `비례식에서 외항과 내항을 작은 수부터 차례로 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 바르게 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawRatioBoxE222H',
          input: { mode: 'box', lines: [`${a} : ${b} = ${c} : ${d}`], footer: `외항 ( [㉠] ) , 내항 ( [㉡] )` }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `외항은 바깥쪽에 있는 $${outers[0]}$, $${outers[1]}$이고, 내항은 안쪽에 있는 $${inners[0]}$, $${inners[1]}$이다.`
      };
    }
  });

  // 묶음 8 (문항 14) - 3단계
  T.push({
    id: 'w62609',
    name: '비율이 같은 두 비와 비례식의 뜻 알기',
    pages: [14],
    level: 3,
    gen(R) {
      const pairs = [[1, 3], [1, 4], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [1, 2], [3, 7], [2, 7]];
      const [a, b] = R.pick(pairs);
      const k = R.int(2, 6);
      const c = a * k, d = b * k;
      const correct = `㉠ 비율, ㉡ 비례식`;
      const wrongs = [
        `㉠ 비례식, ㉡ 비율`,
        `㉠ 기준량, ㉡ 비례식`,
        `㉠ 비교하는 양, ㉡ 비의 성질`,
        `㉠ 전항, ㉡ 후항`,
        `㉠ 외항, ㉡ 내항`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `<보기>를 보고 ㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.\n<보기>에서 $${a} : ${b}$${H.josa(b, '과와')} $${c} : ${d}$${H.josa(d, '은는')} ㉠이 같습니다. 이처럼 「㉠이 같은 두 비를 등식으로 나타낸 식」을 ㉡(이)라고 합니다.`,
        figure: {
          tool: 'drawPropBoxE225H',
          input: {
            mode: 'box',
            align: 'left',
            lines: [
              `<보기>`,
              `• ${a} : ${b} → F(${a},${b})`,
              `• ${c} : ${d} → F(${c},${d}) = F(${a},${b})`,
              `⇒ ${a} : ${b} = ${c} : ${d}`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} : ${b}$${H.josa(b, '과와')} $${c} : ${d}$${H.josa(d, '은는')} 비율이 $\\frac{${a}}{${b}}$로 같고, 비율이 같은 두 비를 등식으로 나타낸 식을 비례식이라고 한다.`
      };
    }
  });

  // 묶음 9 (문항 15, 16) - 3단계
  T.push({
    id: 'w62610',
    name: '비례식이 옳지 않은 것 찾기',
    pages: [15, 16],
    level: 3,
    gen(R) {
      const pool = [[1, 4], [9, 4], [3, 7], [2, 5], [7, 3], [4, 9], [5, 6], [3, 8], [5, 2], [6, 7], [8, 3], [4, 5]];
      const picked = R.sample(pool, 5);
      const wrongIdx = R.int(0, 4);
      const choices = [];
      let wrongExplain = '';
      for (let i = 0; i < 5; i++) {
        const [a, b] = picked[i];
        const k = R.int(3, 6);
        const c = a * k;
        let d = b * k;
        if (i === wrongIdx) {
          d = b * (k + R.pick([1, -1]));
          wrongExplain = `$${a} : ${b} = ${c} : ${d}$에서 외항의 곱은 $${a * d}$이고 내항의 곱은 $${b * c}$이므로 비례식이 옳지 않다.`;
        }
        choices.push(`$${a} : ${b} = ${c} : ${d}$`);
      }
      return {
        question: `다음 중 비례식이 옳지 않은 것을 고르세요.`,
        choices,
        answer: wrongIdx + 1,
        solution: wrongExplain
      };
    }
  });

  // 묶음 10, 11 (문항 17, 18) - 2단계, 3단계 분리 (묶음 10: 3단계, 묶음 11: 2단계)
  T.push({
    id: 'w62611',
    name: '비율이 같은 비를 찾아 비례식으로 나타내기 (3단계)',
    pages: [17],
    level: 3,
    gen(R) {
      const pairs = [[5, 3], [4, 3], [3, 5], [7, 4], [5, 6], [4, 7], [7, 5], [8, 3], [5, 8], [9, 4]];
      const [a, b] = R.pick(pairs);
      const k = R.int(2, 5);
      const c = a * k, d = b * k;
      const w1 = `${b} : ${a}`;
      const w2 = `${a * 2} : ${b * 2 + 2}`;
      const w3 = `${a * 4} : ${b * 3}`;
      const items = R.shuffle([`${c} : ${d}`, w1, w2, w3]);

      const correct = `㉠ $${c}$, ㉡ $${d}$`;
      const wrongs = [
        `㉠ $${b}$, ㉡ $${a}$`,
        `㉠ $${a * 2}$, ㉡ $${b * 2 + 2}$`,
        `㉠ $${a * 4}$, ㉡ $${b * 3}$`,
        `㉠ $${d}$, ㉡ $${c}$`,
        `㉠ $${a * k}$, ㉡ $${b * (k + 1)}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `비 $${a} : ${b}$${H.josa(b, '과와')} 비율이 같은 것을 찾아 비례식으로 나타내려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPropBoxE225H',
          input: {
            mode: 'box',
            lines: [items.join(',      ')],
            borderColor: '보라',
            rounded: true,
            below: [`${a} : ${b} = [㉠] : [㉡]`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} : ${b}$의 전항과 후항에 $${k}$${H.josa(k, '을를')} 곱하면 $${c} : ${d}$이므로 ㉠ $${c}$, ㉡ $${d}$이다.`
      };
    }
  });

  // 묶음 11 (문항 18) - 2단계
  T.push({
    id: 'w62612',
    name: '비율이 같은 비를 찾아 비례식 만들기 (2단계)',
    pages: [18],
    level: 2,
    gen(R) {
      const pairs = [[7, 5], [3, 4], [5, 2], [4, 5], [7, 3], [6, 5], [8, 5], [9, 5], [3, 7], [5, 4]];
      const [a, b] = R.pick(pairs);
      const k = R.int(2, 5);
      const c = a * k, d = b * k;
      const w1 = `${a + 2} : ${b + 6}`;
      const w2 = `${a * 2} : ${b * 3}`;
      const items = R.shuffle([`${c} : ${d}`, w1, w2]);

      const correct = `㉠ $${c}$, ㉡ $${d}$`;
      const wrongs = [
        `㉠ $${a + 2}$, ㉡ $${b + 6}$`,
        `㉠ $${a * 2}$, ㉡ $${b * 3}$`,
        `㉠ $${d}$, ㉡ $${c}$`,
        `㉠ $${b + 6}$, ㉡ $${a + 2}$`,
        `㉠ $${b * 3}$, ㉡ $${a * 2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `$${a} : ${b}$${H.josa(b, '과와')} 비율이 같은 비를 찾아 비례식을 만들려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPropBoxE225H',
          input: {
            mode: 'box',
            lines: [items.join(',      ')],
            below: [`${a} : ${b} = (㉠) : (㉡)`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} : ${b}$의 비율은 $\\frac{${a}}{${b}}$이고, $${c} : ${d}$의 비율도 $\\frac{${c}}{${d}} = \\frac{${a}}{${b}}$이므로 ㉠ $${c}$, ㉡ $${d}$이다.`
      };
    }
  });

  // 묶음 12 (문항 19, 20) - 4단계
  T.push({
    id: 'w62613',
    name: '조건에 맞게 비례식 완성하기',
    pages: [19, 20],
    level: 4,
    gen(R) {
      const type = R.int(0, 1); // 0: 문항 19 꼴 (외항의 곱), 1: 문항 20 꼴 (내항의 곱)
      const ratios = [[4, 5], [5, 8], [3, 4], [2, 3], [3, 5], [4, 7], [5, 6], [3, 7], [2, 5], [5, 7]];
      const [a, b] = R.pick(ratios);
      const k = R.int(2, 4);
      if (type === 0) {
        // A : [㉠] = [㉡] : [㉢], A = a*k, 비율 a/b, 외항의 곱 P = A * b * m
        const m = R.int(1, 3);
        const A = a * k;
        const ans1 = b * k;
        const ans2 = a * m;
        const ans3 = b * m;
        const P = A * ans3;
        const correct = `㉠ $${ans1}$, ㉡ $${ans2}$, ㉢ $${ans3}$`;
        const wrongs = [
          `㉠ $${ans1}$, ㉡ $${ans3}$, ㉢ $${ans2}$`,
          `㉠ $${a * k}$, ㉡ $${ans2}$, ㉢ $${ans3}$`,
          `㉠ $${ans1}$, ㉡ $${ans2 + 1}$, ㉢ $${ans3}$`,
          `㉠ $${ans1 + k}$, ㉡ $${ans2}$, ㉢ $${ans3}$`,
          `㉠ $${ans3}$, ㉡ $${ans2}$, ㉢ $${ans1}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `<보기>의 조건에 맞게 비례식을 완성하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawPropBoxE225H',
            input: {
              mode: 'box',
              align: 'left',
              lines: [
                `<보기>`,
                `• 비율은 F(${a},${b}) 입니다.`,
                `• 외항의 곱은 ${P}입니다.`
              ],
              below: [`${A} : [㉠] = [㉡] : [㉢]`]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `비율이 $\\frac{${a}}{${b}}$이므로 $${A} : \\text{㉠}$에서 $\\text{㉠} = ${ans1}$이다. 외항의 곱이 $${P}$이므로 $${A} \\times \\text{㉢} = ${P}$에서 $\\text{㉢} = ${ans3}$이고, $\\text{㉡} : ${ans3}$의 비율이 $\\frac{${a}}{${b}}$이므로 $\\text{㉡} = ${ans2}$이다.`
        };
      } else {
        // (㉠) : (㉡) = C : (㉢), C = a*k, 비율 a/b, 내항의 곱 P = ans2 * C
        const m = R.int(1, 3);
        const C = a * k;
        const ans1 = a * m;
        const ans2 = b * m;
        const ans3 = b * k;
        const P = ans2 * C;
        const correct = `㉠ $${ans1}$, ㉡ $${ans2}$, ㉢ $${ans3}$`;
        const wrongs = [
          `㉠ $${ans2}$, ㉡ $${ans1}$, ㉢ $${ans3}$`,
          `㉠ $${ans1}$, ㉡ $${ans2}$, ㉢ $${a * k}$`,
          `㉠ $${ans1}$, ㉡ $${ans3}$, ㉢ $${ans2}$`,
          `㉠ $${ans1 + 1}$, ㉡ $${ans2}$, ㉢ $${ans3}$`,
          `㉠ $${ans3}$, ㉡ $${ans2}$, ㉢ $${ans1}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `<조건>에 맞게 비례식을 만들려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawPropBoxE225H',
            input: {
              mode: 'box',
              align: 'left',
              rounded: true,
              lines: [
                `<조건>`,
                `• 비율은 F(${a},${b}) 입니다.`,
                `• 내항의 곱은 ${P}입니다.`
              ],
              below: [`(㉠) : (㉡) = ${C} : (㉢)`]
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `내항의 곱이 $${P}$이므로 $\\text{㉡} \\times ${C} = ${P}$에서 $\\text{㉡} = ${ans2}$이다. 비율이 $\\frac{${a}}{${b}}$이므로 $\\text{㉠} : ${ans2}$에서 $\\text{㉠} = ${ans1}$이고, $${C} : \\text{㉢}$에서 $\\text{㉢} = ${ans3}$이다.`
        };
      }
    }
  });

  // 묶음 13 (문항 21, 22) - 3단계
  T.push({
    id: 'w62614',
    name: '비례식의 외항과 내항에 대한 대화에서 바르게 고치기',
    pages: [21, 22],
    level: 3,
    gen(R) {
      const pairs = [[2, 7], [5, 2], [3, 8], [4, 7], [5, 3], [7, 4], [3, 5], [8, 3], [4, 9], [7, 2]];
      const [a, b] = R.pick(pairs);
      const k = R.int(2, 4);
      const c = a * k, d = b * k;
      const boyNames = ['유호', '동호', '준서', '민준', '지호'];
      const girlNames = ['현아', '민채', '서연', '수아', '지우'];
      const boy = R.pick(boyNames);
      const girl = R.pick(girlNames);

      const correct = `${girl}, 외항은 $${a}$${H.josa(a, '과와')} $${d}$, 내항은 $${b}$${H.josa(b, '과와')} $${c}$`;
      const wrongs = [
        `${girl}, 외항은 $${a}$${H.josa(a, '과와')} $${c}$, 내항은 $${b}$${H.josa(b, '과와')} $${d}$`,
        `${girl}, 외항은 $${b}$${H.josa(b, '과와')} $${d}$, 내항은 $${a}$${H.josa(a, '과와')} $${c}$`,
        `${boy}, 비례식 $${a} : ${b} = ${d} : ${c}$${H.josa(c, '으로')} 나타내야 함`,
        `${boy}, 외항은 $${b}$${H.josa(b, '과와')} $${c}$, 내항은 $${a}$${H.josa(a, '과와')} $${d}$`,
        `${girl}, 외항은 $${a}$${H.josa(a, '과와')} $${b}$, 내항은 $${c}$${H.josa(c, '과와')} $${d}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${boy}${H.josa(boy, '과와')} ${girl}${H.josa(girl, '이가')} 비례식 $${a} : ${b} = ${c} : ${d}$${H.josa(d, '을를')} 보고 나눈 대화입니다. 잘못 말한 친구의 이름과 바르게 고친 내용을 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPropSceneE225H',
          input: {
            mode: 'kidsTalk',
            kids: [
              { name: boy, role: 'boy', text: `두 비의 비율이 같으니\n비례식 ${a} : ${b} = ${c} : ${d}${H.josa(d, '으로')}\n나타낼 수 있어.` },
              { name: girl, role: 'girl', text: `비례식 ${a} : ${b} = ${c} : ${d}에서\n내항은 ${a}${H.josa(a, '과와')} ${c}이고,\n외항은 ${b}${H.josa(b, '과와')} ${d}이야.` }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `비례식 $${a} : ${b} = ${c} : ${d}$에서 외항은 바깥쪽에 있는 $${a}$${H.josa(a, '과와')} $${d}$이고, 내항은 안쪽에 있는 $${b}$${H.josa(b, '과와')} $${c}$이므로 잘못 말한 친구는 ${girl}이다.`
      };
    }
  });

  // 묶음 14 (문항 23, 24, 25, 26) - 4단계
  T.push({
    id: 'w62615',
    name: '비례식이 아닌 것 찾기 (분수·소수 포함)',
    pages: [23, 24, 25, 26],
    level: 4,
    gen(R) {
      const k1 = R.int(2, 5), a1 = R.int(1, 5), b1 = a1 + R.int(1, 4);
      const eq1 = `$${a1} : ${b1} = ${a1 * k1} : ${b1 * k1}$`;

      const a2 = R.pick([3, 5, 7, 9]), b2 = R.pick([2, 4, 8]);
      const eq2 = `$0.${a2} : 0.${b2} = ${a2 * 2} : ${b2 * 2}$`;

      const d3 = R.pick([5, 7, 9, 11]), a3 = R.int(2, 4), b3 = a3 + R.int(1, 3), k3 = R.int(2, 4);
      const eq3 = `$\\frac{${a3}}{${d3}} : \\frac{${b3}}{${d3}} = ${a3 * k3} : ${b3 * k3}$`;

      const b4 = R.int(2, 6), k4 = R.int(2, 4);
      const eq4 = `$0.5 : ${b4} = ${k4} : ${b4 * 2 * k4}$`;

      const d5 = R.pick([3, 7, 9]), n5 = R.int(1, d5 - 1);
      const dec5 = R.pick([2, 4, 6, 8]);
      const wLeft = R.int(1, 4), wRight = wLeft + R.int(1, 4);
      const eq5 = `$\\frac{${n5}}{${d5}} : 0.${dec5} = ${wLeft} : ${wRight}$`;

      const ch = H.choices(R, eq5, [eq1, eq2, eq3, eq4]);
      return {
        question: `다음 중 비례식이 아닌 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${n5}}{${d5}} : 0.${dec5}$에서 전항과 후항의 비율은 $${wLeft} : ${wRight}$의 비율과 같지 않으므로 비례식이 아니다.`
      };
    }
  });

  // 묶음 15a (문항 27, 29, 30) - 3단계
  T.push({
    id: 'w62616',
    name: '비례식의 성질을 이용하여 □ 안에 알맞은 자연수 구하기',
    pages: [27, 29, 30],
    level: 3,
    gen(R) {
      const pairs = [[2, 3], [3, 4], [4, 7], [3, 5], [5, 6], [2, 5], [5, 8], [3, 7], [4, 9], [7, 5]];
      const [a, b] = R.pick(pairs);
      const k1 = R.int(2, 4);
      let k2 = R.int(2, 5);
      if (k1 === k2) k2++;
      const A = a * k1, B = b * k1, C = a * k2, D = b * k2;
      const pos = R.int(0, 3);
      let line, ans, sol;
      if (pos === 0) {
        line = `[□] : ${B} = ${C} : ${D}`;
        ans = A;
        sol = `외항의 곱과 내항의 곱이 같으므로 $\\square \\times ${D} = ${B} \\times ${C} = ${B * C}$, $\\square = ${A}$이다.`;
      } else if (pos === 1) {
        line = `${A} : [□] = ${C} : ${D}`;
        ans = B;
        sol = `외항의 곱과 내항의 곱이 같으므로 $${A} \\times ${D} = \\square \\times ${C}$, $\\square = ${A * D} \\div ${C} = ${B}$이다.`;
      } else if (pos === 2) {
        line = `${A} : ${B} = [□] : ${D}`;
        ans = C;
        sol = `외항의 곱과 내항의 곱이 같으므로 $${A} \\times ${D} = ${B} \\times \\square$, $\\square = ${A * D} \\div ${B} = ${C}$이다.`;
      } else {
        line = `${A} : ${B} = ${C} : [□]`;
        ans = D;
        sol = `외항의 곱과 내항의 곱이 같으므로 $${A} \\times \\square = ${B} \\times ${C}$, $\\square = ${B * C} \\div ${A} = ${D}$이다.`;
      }
      return {
        question: `비례식이 성립하도록 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawPropBoxE225H',
          input: { mode: 'box', lines: [line] }
        },
        answer: ans,
        solution: sol
      };
    }
  });

  // 묶음 15b (문항 28) - 3단계
  T.push({
    id: 'w62617',
    name: '비례식의 성질을 이용하여 ●에 알맞은 분수 구하기',
    pages: [28],
    level: 3,
    gen(R) {
      const a = R.pick([2, 3, 4]);
      const b = R.pick([5, 7, 9, 11]);
      const d = R.pick([3, 5, 7]);
      const n = R.int(1, d - 1);
      // a : b = n/d : ●  =>  a * ● = b * n / d  =>  ● = (b*n) / (a*d)
      const num = b * n;
      const den = a * d;
      const g = H.gcd(num, den);
      const rNum = num / g, rDen = den / g;
      const fmtMixed = (nn, dd) => {
        const gg = H.gcd(nn, dd);
        nn /= gg; dd /= gg;
        if (dd === 1) return `$${nn}$`;
        if (nn > dd) {
          const w = Math.floor(nn / dd);
          const rem = nn % dd;
          return `$${w}\\frac{${rem}}{${dd}}$`;
        }
        return `$\\frac{${nn}}{${dd}}$`;
      };
      const correct = fmtMixed(rNum, rDen);
      const wrongs = [
        fmtMixed(rNum + 1, rDen),
        fmtMixed(rNum + rDen, rDen),
        fmtMixed(a * n, b * d),
        fmtMixed(b * d, a * n),
        fmtMixed(Math.max(1, rNum - 1), rDen),
        fmtMixed(rNum + 2, rDen)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `비례식에서 ●에 알맞은 분수를 고르세요.`,
        figure: {
          tool: 'drawPropBoxE225H',
          input: { mode: 'box', lines: [`${a} : ${b} = F(${n},${d}) : ●`] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `외항의 곱과 내항의 곱이 같으므로 $${a} \\times ● = ${b} \\times \\frac{${n}}{${d}} = \\frac{${b * n}}{${d}}$에서 $● = \\frac{${b * n}}{${a * d}}$이다.`
      };
    }
  });

  // 묶음 16 (문항 31, 32, 33, 34) - 4단계
  T.push({
    id: 'w62618',
    name: '내항의 곱 또는 외항의 곱이 주어졌을 때 비례식 완성하기',
    pages: [31, 32, 33, 34],
    level: 4,
    gen(R) {
      const style = R.int(0, 2); // 0: 문항 31/33, 1: 문항 32, 2: 문항 34
      const pairs = [[4, 3], [5, 2], [3, 4], [5, 3], [2, 3], [4, 5], [7, 3], [3, 5], [5, 4], [7, 4]];
      const [a, b] = R.pick(pairs);
      const k1 = R.int(2, 5);
      let k2 = R.int(2, 5);
      if (k1 === k2) k2++;
      const A = a * k1, B = b * k1, C = a * k2, D = b * k2;
      const prod = A * D;

      let qText, fig, ans1, ans2, sol;
      if (style === 0) {
        // A : [㉠] = C : [㉡], 내항의 곱 prod
        ans1 = B; ans2 = D;
        qText = `비례식에서 내항의 곱이 $${prod}$일 때, ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
        fig = { tool: 'drawPropBoxE225H', input: { mode: 'box', lines: [`${A} : [㉠] = ${C} : [㉡]`] } };
        sol = `내항의 곱이 $${prod}$이므로 $\\text{㉠} \\times ${C} = ${prod}$에서 $\\text{㉠} = ${B}$이다. 외항의 곱도 $${prod}$이므로 $${A} \\times \\text{㉡} = ${prod}$에서 $\\text{㉡} = ${D}$이다.`;
      } else if (style === 1) {
        // (㉠) : B = (㉡) : D, 내항의 곱 prod
        ans1 = A; ans2 = C;
        qText = `비례식에서 내항의 곱이 $${prod}$일 때, ㉠과 ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
        fig = { tool: 'drawPropBoxE225H', input: { mode: 'box', lines: [`(㉠) : ${B} = (㉡) : ${D}`] } };
        sol = `내항의 곱이 $${prod}$이므로 $${B} \\times \\text{㉡} = ${prod}$에서 $\\text{㉡} = ${C}$이다. 외항의 곱도 $${prod}$이므로 $\\text{㉠} \\times ${D} = ${prod}$에서 $\\text{㉠} = ${A}$이다.`;
      } else {
        // A : (㉠) = C : (㉡), 외항의 곱 prod
        ans1 = B; ans2 = D;
        qText = `비례식에서 외항의 곱이 $${prod}$일 때, ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
        fig = { tool: 'drawPropBoxE225H', input: { mode: 'box', lines: [`${A} : (㉠) = ${C} : (㉡)`], borderColor: '초록', rounded: true } };
        sol = `외항의 곱이 $${prod}$이므로 $${A} \\times \\text{㉡} = ${prod}$에서 $\\text{㉡} = ${D}$이다. 내항의 곱도 $${prod}$이므로 $\\text{㉠} \\times ${C} = ${prod}$에서 $\\text{㉠} = ${B}$이다.`;
      }
      const correct = `㉠ $${ans1}$, ㉡ $${ans2}$`;
      const wrongs = [
        `㉠ $${ans2}$, ㉡ $${ans1}$`,
        `㉠ $${ans1 + 2}$, ㉡ $${ans2}$`,
        `㉠ $${ans1}$, ㉡ $${ans2 + 2}$`,
        `㉠ $${ans1 * 2}$, ㉡ $${ans2 * 2}$`,
        `㉠ $${ans1 + 1}$, ㉡ $${ans2 + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: qText,
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  // 묶음 17 (문항 35) - 3단계
  T.push({
    id: 'w62619',
    name: '비례식에 대한 설명으로 틀린 것 찾기',
    pages: [35],
    level: 3,
    gen(R) {
      const pairs = [[3, 2], [4, 3], [5, 2], [5, 3], [4, 5], [7, 3], [5, 4], [7, 2], [8, 3], [6, 5]];
      const [c, d] = R.pick(pairs);
      const k = R.int(3, 7);
      const a = c * k, b = d * k;
      const prod = a * d;

      const wrongType = R.int(0, 2);
      let wrongStmt;
      if (wrongType === 0) {
        wrongStmt = `외항의 곱과 내항의 곱은 다릅니다.`;
      } else if (wrongType === 1) {
        wrongStmt = `$${a}$${H.josa(a, '과와')} $${c}$${H.josa(c, '은는')} 외항입니다.`;
      } else {
        wrongStmt = `외항의 곱은 $${prod + b}$입니다.`;
      }
      const rights = [
        `내항의 곱은 $${prod}$입니다.`,
        `$${a}$${H.josa(a, '과와')} $${d}$${H.josa(d, '은는')} 외항입니다.`,
        `외항의 곱은 $${prod}$입니다.`,
        `내항은 $${b}$${H.josa(b, '과와')} $${c}$입니다.`
      ];
      const ch = H.choices(R, wrongStmt, rights);
      return {
        question: `비례식 $${a} : ${b} = ${c} : ${d}$에 대한 설명으로 틀린 것을 고르세요.`,
        figure: {
          tool: 'drawPropBoxE225H',
          input: { mode: 'box', lines: [`${a} : ${b} = ${c} : ${d}`] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `비례식 $${a} : ${b} = ${c} : ${d}$에서 외항은 $${a}$${H.josa(a, '과와')} $${d}$, 내항은 $${b}$${H.josa(b, '과와')} $${c}$이며 외항의 곱과 내항의 곱은 $${prod}$${H.josa(prod, '으로')} 같다.`
      };
    }
  });

  // 묶음 18 (문항 36) - 2단계
  T.push({
    id: 'w62620',
    name: '비례식이 성립하지 않는 것 찾기 (2단계)',
    pages: [36],
    level: 2,
    gen(R) {
      const pool = [[3, 2], [5, 12], [2, 3], [4, 5], [3, 7], [5, 4], [7, 2], [3, 8], [4, 9], [5, 6]];
      const picked = R.sample(pool, 5);
      const wrongIdx = R.int(0, 4);
      const choices = [];
      let sol = '';
      for (let i = 0; i < 5; i++) {
        const [a, b] = picked[i];
        const k = R.int(3, 9);
        const c = a * k;
        let d = b * k;
        if (i === wrongIdx) {
          d = b * (k - 1);
          sol = `$${a} : ${b} = ${c} : ${d}$에서 외항의 곱은 $${a} \\times ${d} = ${a * d}$이고, 내항의 곱은 $${b} \\times ${c} = ${b * c}$이므로 비례식이 성립하지 않는다.`;
        }
        choices.push(`$${a} : ${b} = ${c} : ${d}$`);
      }
      return {
        question: `다음 중 비례식이 성립하지 않는 것을 고르세요.`,
        choices,
        answer: wrongIdx + 1,
        solution: sol
      };
    }
  });

  // 묶음 19a (문항 37, 38, 39, 41, 43) - 4단계
  T.push({
    id: 'w62621',
    name: '비례식을 세워 과자 만드는 개수 구하기',
    pages: [37, 38, 39, 41, 43],
    level: 4,
    gen(R) {
      const items = ['쿠키', '비스킷', '마들렌', '머핀', '도넛'];
      const snack = R.pick(items);
      const pairs = [[2, 5], [2, 3], [3, 5], [4, 7], [3, 7], [5, 8], [2, 7], [3, 8]];
      const [m1, m2] = R.pick(pairs);
      const unitFlour = R.int(3, 8) * 10;
      const unitCount = R.int(3, 7);
      const f1 = unitFlour * m1;
      const c1 = unitCount * m1;
      const f2 = unitFlour * m2;
      const c2 = unitCount * m2;

      const correct = `㉠ $${c1}$, ▲ $${c2}$`;
      const wrongs = [
        `㉠ $${c2}$, ▲ $${c1}$`,
        `㉠ $${c1}$, ▲ $${c2 + unitCount}$`,
        `㉠ $${f1}$, ▲ $${c2}$`,
        `㉠ $${c1}$, ▲ $${c2 - unitCount}$`,
        `㉠ $${c1 + 2}$, ▲ $${c2 + 2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `밀가루 $${f1}\\text{ g}$으로 똑같은 모양의 ${snack}${H.josa(snack, '을를')} $${c1}$개 만들 수 있습니다. 밀가루 $${f2}\\text{ g}$으로 만들 수 있는 ${snack}의 수를 ▲개라 하고 비례식을 세웠을 때, ㉠과 ▲에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPropBoxE225H',
          input: { mode: 'box', lines: [`${f1} : [㉠] = ${f2} : ▲`] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `(밀가루의 양) : (${snack}의 수)로 비례식을 세우면 $${f1} : ${c1} = ${f2} : ▲$이므로 $\\text{㉠} = ${c1}$이다. 비례식의 성질에 의해 $${f1} \\times ▲ = ${c1} \\times ${f2}$이므로 $▲ = ${c2}$이다.`
      };
    }
  });

  // 묶음 19b (문항 40, 42, 44) - 4단계
  T.push({
    id: 'w62622',
    name: '실생활 문제를 비례식으로 나타내고 답 구하기 (수도·음료수)',
    pages: [40, 42, 44],
    level: 4,
    gen(R) {
      const scene = R.int(0, 2); // 0: 문항 40(수도), 1: 문항 42(음료수), 2: 문항 44(수조)
      if (scene === 0) {
        const t1 = R.int(2, 6);
        const rate = R.int(4, 9);
        const w1 = t1 * rate;
        const mult = R.int(3, 7);
        const w2 = w1 * mult;
        const t2 = t1 * mult;
        const correct = `㉠ $${w1}$, ㉡ $${w2}$, □ $${t2}$`;
        const wrongs = [
          `㉠ $${w2}$, ㉡ $${w1}$, □ $${t2}$`,
          `㉠ $${w1}$, ㉡ $${w2}$, □ $${t2 + t1}$`,
          `㉠ $${t1}$, ㉡ $${w2}$, □ $${t2}$`,
          `㉠ $${w1}$, ㉡ $${t2}$, □ $${w2}$`,
          `㉠ $${w1}$, ㉡ $${w2}$, □ $${t2 - t1}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `$${t1}$분 동안 $${w1}\\text{ L}$의 물이 나오는 수도가 있습니다. 이 수도로 욕조에 $${w2}\\text{ L}$의 물을 받으려면 몇 분 동안 받아야 하는지 구하려고 합니다. 물을 받아야 하는 시간을 □분이라 하고 비례식을 세울 때, ㉠, ㉡, □에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawPropBoxE225H',
            input: { mode: 'box', lines: [`${t1} : [㉠] = [□] : [㉡]`] }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `(시간) : (물의 양)으로 비례식을 세우면 $${t1} : ${w1} = \\square : ${w2}$이므로 ㉠ $${w1}$, ㉡ $${w2}$이다. 외항의 곱과 내항의 곱이 같으므로 $\\square = ${t2}$이다.`
        };
      } else if (scene === 1) {
        const cap = R.pick([250, 300, 500]);
        const b1 = R.int(2, 5);
        const unitPrice = R.int(8, 15) * 100;
        const p1 = b1 * unitPrice;
        const mult = R.int(2, 5);
        const b2 = b1 * mult;
        const p2 = p1 * mult;
        const correct = `㉠ $${b1}$, ㉡ $${b2}$, □ $${p2}$`;
        const wrongs = [
          `㉠ $${b2}$, ㉡ $${b1}$, □ $${p2}$`,
          `㉠ $${b1}$, ㉡ $${b2}$, □ $${p2 + p1}$`,
          `㉠ $${cap}$, ㉡ $${b2}$, □ $${p2}$`,
          `㉠ $${b1}$, ㉡ $${p2}$, □ $${b2}$`,
          `㉠ $${b1}$, ㉡ $${b2}$, □ $${p2 - unitPrice}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `$${cap}\\text{ mL}$ 음료수 $${b1}$병은 $${p1}$원입니다. 음료수 $${b2}$병을 사는 데 필요한 금액을 □원이라 하고 비례식을 세울 때, ㉠, ㉡, □에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawPropBoxE225H',
            input: { mode: 'box', lines: [`[㉠] : ${p1} = [㉡] : [□]`] }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `(음료수 수) : (금액)으로 비례식을 세우면 $${b1} : ${p1} = ${b2} : \\square$이므로 ㉠ $${b1}$, ㉡ $${b2}$이고, $\\square = ${p2}$이다.`
        };
      } else {
        const t1 = R.int(3, 7);
        const rate = R.int(5, 9);
        const w1 = t1 * rate;
        const mult = R.int(4, 9);
        const w2 = w1 * mult;
        const t2 = t1 * mult;
        const correct = `㉠ $${t1}$, ㉡ $${w2}$, □ $${t2}$`;
        const wrongs = [
          `㉠ $${w1}$, ㉡ $${w2}$, □ $${t2}$`,
          `㉠ $${t1}$, ㉡ $${t2}$, □ $${w2}$`,
          `㉠ $${t1}$, ㉡ $${w2}$, □ $${t2 + t1}$`,
          `㉠ $${t1}$, ㉡ $${w1}$, □ $${t2}$`,
          `㉠ $${t1}$, ㉡ $${w2}$, □ $${t2 - t1}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `$${t1}$분 동안 $${w1}\\text{ L}$의 물이 일정하게 나오는 수도로 들이가 $${w2}\\text{ L}$인 수조를 가득 채우려고 합니다. 수조를 가득 채우는 데 걸리는 시간을 □분이라 하고 비례식을 세울 때, ㉠, ㉡, □에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawPropBoxE225H',
            input: { mode: 'box', lines: [`[㉠] : ${w1} = [□] : [㉡]`] }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `(시간) : (물의 양)으로 비례식을 세우면 $${t1} : ${w1} = \\square : ${w2}$이므로 ㉠ $${t1}$, ㉡ $${w2}$이고, $\\square = ${t2}$이다.`
        };
      }
    }
  });

  // 묶음 20a (문항 45, 47, 49) - 4단계
  T.push({
    id: 'w62623',
    name: '비례식의 성질을 이용하여 직사각형 널빤지의 세로 구하기 (단계형)',
    pages: [45, 47, 49],
    level: 4,
    gen(R) {
      const pairs = [[4, 3], [5, 3], [5, 4], [3, 2], [7, 4], [7, 5], [8, 5], [6, 5]];
      const [a, b] = R.pick(pairs);
      const k = R.int(3, 8);
      const W = a * k;
      const H_val = b * k;
      const prod = b * W;

      const correct = `㉠ $${W}$, ㉡ $${W}$, ㉢ $${prod}$, ㉣ $${H_val}$`;
      const wrongs = [
        `㉠ $${W}$, ㉡ $${b}$, ㉢ $${prod}$, ㉣ $${H_val}$`,
        `㉠ $${W}$, ㉡ $${W}$, ㉢ $${a * W}$, ㉣ $${H_val}$`,
        `㉠ $${H_val}$, ㉡ $${H_val}$, ㉢ $${prod}$, ㉣ $${W}$`,
        `㉠ $${W}$, ㉡ $${W}$, ㉢ $${prod}$, ㉣ $${H_val + a}$`,
        `㉠ $${W}$, ㉡ $${W}$, ㉢ $${prod + b}$, ㉣ $${H_val}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `직사각형 모양의 널빤지가 있습니다. 널빤지의 가로와 세로의 비는 $${a} : ${b}$입니다. 널빤지의 가로가 $${W}\\text{ cm}$일 때 세로를 ■$\\text{ cm}$라 하고 비례식의 성질을 이용하여 구하려고 합니다. $${a} : ${b} = ㉠ : \\square$, $${a} \\times \\square = ${b} \\times ㉡$, $${a} \\times \\square = ㉢$, $\\square = ㉣$.㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPropSceneE225H',
          input: {
            mode: 'board',
            wLabel: `${W} cm`,
            hSym: '■',
            a, b, c: '㉠',
            b1: '㉡', b2: '㉢', b3: '㉣'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `비례식 $${a} : ${b} = ${W} : ■$에서 외항의 곱과 내항의 곱이 같으므로 $${a} \\times ■ = ${b} \\times ${W} = ${prod}$, $■ = ${H_val}$이다.`
      };
    }
  });

  // 묶음 20b (문항 46, 48) - 4단계
  T.push({
    id: 'w62624',
    name: '가로와 세로의 비가 주어진 직사각형의 가로의 길이 구하기',
    pages: [46, 48],
    level: 4,
    gen(R) {
      const pairs = [[3, 4], [5, 7], [2, 3], [4, 5], [3, 5], [4, 7], [5, 6], [5, 8], [7, 9]];
      const [a, b] = R.pick(pairs);
      const k = R.int(4, 11);
      const wVal = a * k;
      const hVal = b * k;
      const isBook = R.int(0, 1) === 0;
      let qText, labels;
      if (isBook) {
        const bookKind = R.pick(['동화책', '위인전', '그림책', '백과사전', '만화책']);
        qText = `직사각형 모양의 ${bookKind}이 있습니다. ${bookKind}의 가로와 세로의 비는 $${a} : ${b}$입니다. ${bookKind}의 세로가 $${hVal}\\text{ cm}$라면 가로는 몇 $\\text{cm}$인지 구하세요.`;
        labels = [{ x: 155, y: 58, text: bookKind, fontSize: 16 }];
      } else {
        qText = `가로와 세로의 비가 $${a} : ${b}$인 직사각형이 있습니다. 이 직사각형의 세로가 $${hVal}\\text{ cm}$일 때 직사각형의 가로는 몇 $\\text{cm}$인지 구하세요.`;
        labels = [];
      }
      return {
        question: qText,
        figure: {
          tool: 'drawGeoAreaE174H',
          input: {
            w: 320,
            h: 190,
            polys: [{ pts: [[100, 25], [210, 25], [210, 165], [100, 165]], fill: isBook ? '노랑' : '하늘' }],
            dims: [{ p1: [210, 25], p2: [210, 165], label: `${hVal} cm`, bulge: 26 }],
            labels
          }
        },
        answer: wVal,
        solution: `직사각형의 가로를 $\\square\\text{ cm}$라 하면 $${a} : ${b} = \\square : ${hVal}$이다. $${b} \\times \\square = ${a} \\times ${hVal} = ${a * hVal}$이므로 $\\square = ${wVal}$이다.`
      };
    }
  });

  // 묶음 20c (문항 50) - 4단계
  T.push({
    id: 'w62625',
    name: '비례식의 성질을 이용하여 입장료 구하기 (단계형)',
    pages: [50],
    level: 4,
    gen(R) {
      const places = ['미술관', '박물관', '과학관', '수목원', '전시관'];
      const place = R.pick(places);
      const pairs = [[3, 5], [2, 5], [3, 4], [2, 3], [4, 7], [3, 7], [5, 8]];
      const [a, b] = R.pick(pairs);
      const unit = R.int(4, 12) * 100;
      const pChild = a * unit;
      const pAdult = b * unit;
      const prod = b * pChild;

      const correct = `㉠ $${pChild}$, ㉡ $${pChild}$, ㉢ $${prod}$, ㉣ $${pAdult}$`;
      const wrongs = [
        `㉠ $${pChild}$, ㉡ $${b}$, ㉢ $${prod}$, ㉣ $${pAdult}$`,
        `㉠ $${pChild}$, ㉡ $${pChild}$, ㉢ $${a * pChild}$, ㉣ $${pAdult}$`,
        `㉠ $${pAdult}$, ㉡ $${pAdult}$, ㉢ $${prod}$, ㉣ $${pChild}$`,
        `㉠ $${pChild}$, ㉡ $${pChild}$, ㉢ $${prod}$, ㉣ $${pAdult + unit}$`,
        `㉠ $${pChild}$, ㉡ $${pChild}$, ㉢ $${prod + 1000}$, ㉣ $${pAdult}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `초등학생과 어른의 ${place} 입장료의 비는 $${a} : ${b}$입니다. 초등학생의 입장료가 $${pChild}$원일 때, 어른의 입장료를 ■원이라 하고 비례식을 세워 구하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPropBoxE225H',
          input: {
            mode: 'box',
            align: 'left',
            lines: [
              `${a} : ${b} = (㉠) : ■`,
              `⇒ ${a} × ■ = ${b} × (㉡)`,
              `${a} × ■ = (㉢)`,
              `■ = (㉣)`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `비례식 $${a} : ${b} = ${pChild} : ■$에서 외항의 곱과 내항의 곱이 같으므로 $${a} \\times ■ = ${b} \\times ${pChild} = ${prod}$이고, $■ = ${pAdult}$이다.`
      };
    }
  });

  // 묶음 21 (문항 51, 52, 53, 54) - 4단계
  T.push({
    id: 'w62626',
    name: '비례식을 이용하여 소금의 양 구하기',
    pages: [51, 52, 53, 54],
    level: 4,
    gen(R) {
      const w1 = R.int(2, 7);
      const unitSalt = R.int(15, 45);
      const s1 = w1 * unitSalt;
      let w2 = R.int(8, 18);
      if (w2 === w1) w2 += 3;
      const s2 = w2 * unitSalt;
      const mode = R.int(0, 2);
      let qText;
      if (mode === 0) {
        qText = `바닷물 $${w1}\\text{ L}$를 증발시키면 $${s1}\\text{ g}$의 소금을 얻습니다. 바닷물 $${w2}\\text{ L}$를 증발시키면 몇 $\\text{g}$의 소금을 얻을 수 있는지 구하세요.`;
      } else if (mode === 1) {
        qText = `소금물 $${w1}\\text{ L}$에는 $${s1}\\text{ g}$의 소금이 녹아 있습니다. 같은 농도의 소금물 $${w2}\\text{ L}$에는 몇 $\\text{g}$의 소금이 녹아 있는지 구하세요.`;
      } else {
        qText = `어느 지역의 염전에서 바닷물 $${w1}\\text{ L}$를 증발시키면 $${s1}\\text{ g}$의 소금을 얻을 수 있습니다. 이 염전에서 바닷물 $${w2}\\text{ L}$를 증발시키면 몇 $\\text{g}$의 소금을 얻을 수 있는지 구하세요.`;
      }
      return {
        question: qText,
        figure: {
          tool: 'drawTableE163H',
          input: {
            layout: 'rowHeader',
            rows: [
              [mode === 1 ? '소금물의 양(L)' : '바닷물의 양(L)', w1, w2],
              ['소금의 양(g)', s1, '□']
            ]
          }
        },
        answer: s2,
        solution: `얻을 수 있는 소금의 양을 $\\square\\text{ g}$이라 하면 $${w1} : ${s1} = ${w2} : \\square$이다. $${w1} \\times \\square = ${s1} \\times ${w2} = ${s1 * w2}$이므로 $\\square = ${s2}$이다.`
      };
    }
  });

  // 묶음 22 (문항 55, 56) - 4단계
  T.push({
    id: 'w62627',
    name: '비례식을 이용하여 예금 이자 구하기',
    pages: [55, 56],
    level: 4,
    gen(R) {
      const style = R.int(0, 1);
      if (style === 0) {
        const d1 = R.pick([1000, 2000, 5000]);
        const ratePer1000 = R.int(25, 60);
        const i1 = (d1 / 1000) * ratePer1000;
        const d2Man = R.int(3, 12) * 10; // 만 원 단위 (30~120만 원)
        const ans = (d2Man * 10000 / d1) * i1;
        return {
          question: `어느 은행은 $${d1}$원을 $1$년 동안 예금하면 이자가 $${i1}$원입니다. 이 은행에 $${d2Man}$만 원을 $1$년 동안 예금했을 때의 이자는 얼마인지 구하세요.`,
          figure: {
            tool: 'drawTableE163H',
            input: {
              layout: 'rowHeader',
              rows: [
                ['예금액', `${d1}원`, `${d2Man}만 원`],
                ['이자(원)', i1, '□']
              ]
            }
          },
          answer: ans,
          solution: `$${d2Man}$만 원은 $${d2Man * 10000}$원이다. 이자를 $\\square$원이라 하면 $${d1} : ${i1} = ${d2Man * 10000} : \\square$에서 $\\square = ${ans}$이다.`
        };
      } else {
        const d1Man = R.pick([2, 4, 5, 10]);
        const unitInterest = R.int(35, 65);
        const i1 = d1Man * unitInterest;
        const mult = R.int(12, 30);
        const d2Man = d1Man * mult;
        const ans = i1 * mult;
        return {
          question: `어느 은행은 $${d1Man}$만 원을 $1$년 동안 예금하면 이자가 $${i1}$원입니다. 이 은행에 $${d2Man}$만 원을 $1$년 동안 예금했을 때의 이자는 얼마인지 구하세요.`,
          figure: {
            tool: 'drawTableE163H',
            input: {
              layout: 'rowHeader',
              rows: [
                ['예금액(만 원)', d1Man, d2Man],
                ['이자(원)', i1, '□']
              ]
            }
          },
          answer: ans,
          solution: `$${d2Man}$만 원을 $1$년 동안 예금했을 때의 이자를 $\\square$원이라 하면 $${d1Man} : ${i1} = ${d2Man} : \\square$이다. $${d1Man} \\times \\square = ${i1} \\times ${d2Man}$이므로 $\\square = ${ans}$이다.`
        };
      }
    }
  });

  // 묶음 23 (문항 57) - 3단계
  T.push({
    id: 'w62628',
    name: '비의 전항과 후항에 같은 수를 곱하여 비율이 같은 비 만들기 (3단계)',
    pages: [57],
    level: 3,
    gen(R) {
      const pairs = [[4, 3], [3, 5], [2, 7], [5, 4], [3, 8], [7, 2], [5, 6], [4, 9], [7, 3], [6, 5]];
      const [a, b] = R.pick(pairs);
      const k = R.int(2, 9);
      const ans1 = k, ans2 = a * k, ans3 = b * k;
      const correct = `㉠ $${ans1}$, ㉡ $${ans2}$, ㉢ $${ans3}$`;
      const wrongs = [
        `㉠ $${ans1}$, ㉡ $${ans3}$, ㉢ $${ans2}$`,
        `㉠ $${a}$, ㉡ $${ans2}$, ㉢ $${b * a}$`,
        `㉠ $${b}$, ㉡ $${ans2}$, ㉢ $${b * b}$`,
        `㉠ $${ans1}$, ㉡ $${a + k}$, ㉢ $${b + k}$`,
        `㉠ $${ans1 + 1}$, ㉡ $${ans2}$, ㉢ $${ans3}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `비 $${a} : ${b}$${H.josa(b, '과와')} 비율이 같은 비를 만들려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPropBoxE225H',
          input: {
            mode: 'box',
            lines: [`${a} : ${b} = ( ${a} × ${k} ) : ( ${b} × [㉠] ) = [㉡] : [㉢]`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `비의 전항과 후항에 $0$이 아닌 같은 수를 곱해도 비율은 같으므로 ㉠ $${ans1}$, ㉡ $${ans2}$, ㉢ $${ans3}$이다.`
      };
    }
  });

  // 묶음 24 (문항 58) - 4단계
  T.push({
    id: 'w62629',
    name: '비의 성질을 이용하여 빈칸에 알맞은 수 구하기 (4단계)',
    pages: [58],
    level: 4,
    gen(R) {
      const pairs = [[7, 4], [5, 3], [3, 8], [4, 9], [6, 5], [7, 2], [8, 3], [9, 4], [5, 7], [4, 7]];
      const [a, b] = R.pick(pairs);
      const k = R.int(2, 9);
      const c = a * k, d = b * k;
      const correct = `㉠ $${k}$, ㉡ $${k}$, ㉢ $${d}$`;
      const wrongs = [
        `㉠ $${k}$, ㉡ $${k}$, ㉢ $${c}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${d}$`,
        `㉠ $${k}$, ㉡ $${b}$, ㉢ $${b * b}$`,
        `㉠ $${k + 1}$, ㉡ $${k + 1}$, ㉢ $${b * (k + 1)}$`,
        `㉠ $${k}$, ㉡ $${k}$, ㉢ $${d + b}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `비의 성질을 이용하여 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPropBoxE225H',
          input: {
            mode: 'box',
            lines: [
              `${a} : ${b} = ( ${a} × [㉠] ) : ( ${b} × [㉡] )`,
              `= ${c} : [㉢]`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `전항 $${a}$에 $${k}$${H.josa(k, '을를')} 곱하여 $${c}$${H.josa(c, '이가')} 되었으므로 후항 $${b}$에도 $${k}$${H.josa(k, '을를')} 곱하면 $${b} \\times ${k} = ${d}$이다.`
      };
    }
  });

  // 묶음 25, 26 (문항 59, 60) - 단계가 다름 (묶음 25: 3단계, 묶음 26: 2단계)
  T.push({
    id: 'w62630',
    name: '비의 전항과 후항을 같은 수로 나누어 간단한 자연수의 비로 나타내기',
    pages: [59],
    level: 3,
    gen(R) {
      const pairs = [[3, 2], [4, 3], [5, 2], [5, 3], [3, 4], [7, 3], [5, 4], [4, 7], [3, 5], [7, 4]];
      const [a, b] = R.pick(pairs);
      const k = R.int(6, 18);
      const A = a * k, B = b * k;
      const blankLeft = R.int(0, 1) === 0;
      const line1 = blankLeft
        ? `${A} : ${B} = ( ${A} ÷ [㉠] ) : ( ${B} ÷ ${k} )`
        : `${A} : ${B} = ( ${A} ÷ ${k} ) : ( ${B} ÷ [㉠] )`;
      const correct = `㉠ $${k}$, ㉡ $${a}$, ㉢ $${b}$`;
      const wrongs = [
        `㉠ $${k}$, ㉡ $${b}$, ㉢ $${a}$`,
        `㉠ $${a}$, ㉡ $${k}$, ㉢ $${b}$`,
        `㉠ $${k}$, ㉡ $${a + 1}$, ㉢ $${b}$`,
        `㉠ $${k}$, ㉡ $${a}$, ㉢ $${b + 1}$`,
        `㉠ $${b}$, ㉡ $${a}$, ㉢ $${k}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `비의 성질을 이용하여 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPropBoxE225H',
          input: {
            mode: 'box',
            lines: [line1, `= [㉡] : [㉢]`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `전항과 후항을 같은 수 $${k}$${H.josa(k, '으로')} 나누면 $(${A} \\div ${k}) : (${B} \\div ${k}) = ${a} : ${b}$이므로 ㉠ $${k}$, ㉡ $${a}$, ㉢ $${b}$이다.`
      };
    }
  });

  return {
    unit: 'w626',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return FIXQ(H.norm(t.gen(H.rng(seed))));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w626',e)}}
