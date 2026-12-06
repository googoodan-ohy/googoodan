// ---- w533
if(!CALLS['w533']){CALLS['w533']=1;try{
/**
 * drawPlaceGridVertw533(input) : <보기>와 문제로 이루어진 소수의 곱셈 모눈 세로셈 그림을 그린다.
 * 필드:
 *   - ex: { a: number, b: number } (<보기>의 자연수 a와 소수 한 자리 수 b, 예: 4와 0.3)
 *   - prob: { a: number, b: number } (문제의 자연수 a와 소수 한 자리 수 b, 예: 7과 0.6)
 * 예시: { "ex": { "a": 4, "b": 0.3 }, "prob": { "a": 7, "b": 0.6 } }
 */
function drawPlaceGridVertw533(input) {
  const ex = input.ex || { a: 4, b: 0.3 };
  const prob = input.prob || { a: 7, b: 0.6 };
  const W = 336, H = 204;
  const C_BORDER = '#176E5C', C_FILL = '#D9F0E9', C_DARK = '#AEDDCF', C_TEXT = '#1B3A5B', C_ACC = '#E2553A';

  function drawGrid(x0, y0, r0, r1, r2, dot1, dot2) {
    const cw = 36, ch = 34;
    let s = '';
    s += `<rect x="${x0}" y="${y0}" width="${cw * 3}" height="${ch * 3}" fill="#FFFFFF" stroke="${C_BORDER}" stroke-width="1.6"/>`;
    for (let c = 1; c < 3; c++) {
      s += `<line x1="${x0 + c * cw}" y1="${y0}" x2="${x0 + c * cw}" y2="${y0 + ch * 3}" stroke="${C_BORDER}" stroke-width="1.1" stroke-dasharray="3,2"/>`;
    }
    s += `<line x1="${x0}" y1="${y0 + ch}" x2="${x0 + cw * 3}" y2="${y0 + ch}" stroke="${C_BORDER}" stroke-width="1.1" stroke-dasharray="3,2"/>`;
    s += `<line x1="${x0}" y1="${y0 + ch * 2}" x2="${x0 + cw * 3}" y2="${y0 + ch * 2}" stroke="${C_TEXT}" stroke-width="1.8"/>`;

    const rows = [r0, r1, r2];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const val = rows[r][c];
        if (!val) continue;
        const cx = x0 + c * cw + cw / 2;
        const cy = y0 + r * ch + ch / 2 + 6;
        if (/^[㉠-㉤□]$/.test(val)) {
          s += `<rect x="${cx - 12}" y="${cy - 18}" width="24" height="24" rx="4" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1.4"/>`;
          if (val !== '□') {
            s += `<text x="${cx}" y="${cy - 1}" font-size="15" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">${val}</text>`;
          }
        } else {
          s += `<text x="${cx}" y="${cy}" font-size="18" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">${val}</text>`;
        }
      }
    }
    if (dot1) {
      s += `<circle cx="${x0 + cw * 2}" cy="${y0 + ch * 2 - 6}" r="2.4" fill="${C_ACC}"/>`;
    }
    if (dot2) {
      s += `<circle cx="${x0 + cw * 2}" cy="${y0 + ch * 3 - 6}" r="2.4" fill="${C_ACC}"/>`;
    }
    return s;
  }

  const exBStr = ex.b.toFixed(1);
  const exResStr = (ex.a * ex.b).toFixed(1);
  const exBParts = exBStr.split('.');
  const exResParts = exResStr.split('.');

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<rect x="10" y="16" width="150" height="178" rx="8" fill="#FFFFFF" stroke="${C_BORDER}" stroke-width="1.6"/>`;
  svg += `<rect x="22" y="6" width="48" height="22" rx="5" fill="${C_DARK}" stroke="${C_BORDER}" stroke-width="1.4"/>`;
  svg += `<text x="46" y="22" font-size="15" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">보기</text>`;

  svg += `<text x="85" y="52" font-size="18" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">${ex.a} × ${exBStr}</text>`;
  svg += drawGrid(31, 68, ['', '', String(ex.a)], ['×', exBParts[0], exBParts[1]], ['', exResParts[0], exResParts[1]], true, true);

  const probBStr = prob.b.toFixed(1);
  svg += `<text x="252" y="52" font-size="18" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">${prob.a} × ${probBStr}</text>`;
  svg += drawGrid(198, 68, ['', '', '㉠'], ['×', '㉡', '㉢'], ['', '㉣', '㉤'], true, true);

  svg += `</svg>`;
  return svg;
}

/**
 * drawStepVertProcessw533(input) : 자연수의 곱셈을 이용하여 (자연수)×(소수 두 자리 수)를 세로셈으로 계산하는 3단계 과정을 그린다.
 * 필드:
 *   - a: number (두 자리 자연수, 예: 52)
 *   - b: string (소수 두 자리 수 문자열, 예: "1.64")
 *   - intB: number (자연수로 바꾼 수, 예: 164)
 * 예시: { "a": 52, "b": "1.64", "intB": 164 }
 */
function drawStepVertProcessw533(input) {
  const a = String(input.a || 52);
  const b = String(input.b || '1.64');
  const intB = String(input.intB || 164);
  const W = 340, H = 228;
  const C_BORDER = '#176E5C', C_FILL = '#D9F0E9', C_ARROW = '#ED764B', C_TEXT = '#1B3A5B';

  function drawBox(x, y, w, h, label) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${C_FILL}" stroke="${C_BORDER}" stroke-width="1.4"/>` +
           `<text x="${x + w / 2}" y="${y + h / 2 + 5}" font-size="15" font-weight="bold" fill="${C_TEXT}" text-anchor="middle">${label}</text>`;
  }

  function drawArrow(x, y) {
    return `<path d="M ${x} ${y - 4} L ${x + 10} ${y - 4} L ${x + 10} ${y - 8} L ${x + 18} ${y} L ${x + 10} ${y + 8} L ${x + 10} ${y + 4} L ${x} ${y + 4} Z" fill="${C_ARROW}"/>`;
  }

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  // 1단계: a × b
  svg += `<text x="86" y="28" font-size="17" font-weight="bold" fill="${C_TEXT}" text-anchor="end">${a}</text>`;
  svg += `<text x="20" y="54" font-size="17" font-weight="bold" fill="${C_TEXT}">×</text>`;
  svg += `<text x="86" y="54" font-size="17" font-weight="bold" fill="${C_TEXT}" text-anchor="end">${b}</text>`;
  svg += `<line x1="14" y1="64" x2="92" y2="64" stroke="${C_TEXT}" stroke-width="1.8"/>`;

  svg += drawArrow(102, 42);

  // 2단계: a × intB (부분곱 ㉠, ㉡, ㉢, 합 ㉣)
  svg += `<text x="202" y="28" font-size="17" font-weight="bold" fill="${C_TEXT}" text-anchor="end">${a}</text>`;
  svg += `<text x="136" y="54" font-size="17" font-weight="bold" fill="${C_TEXT}">×</text>`;
  svg += `<text x="202" y="54" font-size="17" font-weight="bold" fill="${C_TEXT}" text-anchor="end">${intB}</text>`;
  svg += `<line x1="130" y1="64" x2="210" y2="64" stroke="${C_TEXT}" stroke-width="1.8"/>`;

  svg += drawBox(152, 70, 56, 26, '㉠');
  svg += drawBox(140, 102, 56, 26, '㉡');
  svg += drawBox(128, 134, 56, 26, '㉢');
  svg += `<line x1="126" y1="168" x2="210" y2="168" stroke="${C_TEXT}" stroke-width="1.8"/>`;
  svg += drawBox(134, 176, 74, 28, '㉣');

  svg += drawArrow(220, 42);

  // 3단계: a × b = ㉤
  svg += `<text x="318" y="28" font-size="17" font-weight="bold" fill="${C_TEXT}" text-anchor="end">${a}</text>`;
  svg += `<text x="252" y="54" font-size="17" font-weight="bold" fill="${C_TEXT}">×</text>`;
  svg += `<text x="318" y="54" font-size="17" font-weight="bold" fill="${C_TEXT}" text-anchor="end">${b}</text>`;
  svg += `<line x1="246" y1="64" x2="326" y2="64" stroke="${C_TEXT}" stroke-width="1.8"/>`;
  svg += drawBox(250, 72, 74, 28, '㉤');

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawPlaceGridVertw533: function (input) { return drawPlaceGridVertw533(input); },
  drawStepVertProcessw533: function (input) { return drawStepVertProcessw533(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (문항 1, 2) - 4단계
  T.push({
    id: 'w53301',
    name: '0.01이 몇 개인 수와 자연수의 곱',
    pages: [1, 2],
    level: 4,
    gen(R) {
      const unitKind = R.pick(['0.01', '0.1']);
      let count, decStr, decVal, nat, prodVal;
      if (unitKind === '0.01') {
        count = R.int(12, 89);
        if (count % 10 === 0) count += R.int(1, 9);
        decVal = count / 100;
        decStr = decVal.toFixed(2);
        nat = R.int(21, 89);
        if (nat % 10 === 0) nat += 3;
        prodVal = Number((nat * count / 100).toFixed(2));
      } else {
        count = R.int(12, 49);
        if (count % 10 === 0) count += R.int(1, 9);
        decVal = count / 10;
        decStr = decVal.toFixed(1);
        nat = R.int(21, 79);
        if (nat % 10 === 0) nat += 3;
        prodVal = Number((nat * count / 10).toFixed(1));
      }
      return {
        question: `나타내는 수와 ${H.m(nat, '의')} 곱을 구하세요.`,
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: {
            mode: 'box',
            align: 'center',
            lines: [`${unitKind}이 ${count}개인 수`]
          }
        },
        answer: prodVal,
        solution: `$${unitKind}$이 $${count}$개인 수는 $${decStr}$이므로 $${decStr} \\times ${nat} = ${prodVal}$이다.`
      };
    }
  });

  // 묶음 2-A (문항 3, 5, 6) - 3단계: ㉠, ㉡, ㉢ 3칸 분수 변환
  T.push({
    id: 'w53302',
    name: '(자연수)×(소수)를 분수로 고쳐서 계산하기 (3칸)',
    pages: [3, 5, 6],
    level: 3,
    gen(R) {
      const isHund = R.int(0, 1) === 1;
      const a = R.int(12, 49);
      let bNum, den, bStr, ansStr;
      if (!isHund) {
        bNum = R.int(11, 39);
        if (bNum % 10 === 0) bNum += 3;
        den = 10;
        bStr = (bNum / 10).toFixed(1);
        ansStr = String(Number((a * bNum / 10).toFixed(1)));
      } else {
        bNum = R.int(102, 249);
        if (bNum % 10 === 0) bNum += 2;
        den = 100;
        bStr = (bNum / 100).toFixed(2);
        ansStr = String(Number((a * bNum / 100).toFixed(2)));
      }
      const prod = a * bNum;
      const correct = `$${bNum}$, $${prod}$, $${ansStr}$`;
      const wrongs = [
        `$${bNum}$, $${prod}$, $${(a * bNum / (den * 10)).toFixed(isHund ? 3 : 2)}$`,
        `$${bNum}$, $${prod + a}$, $${Number(((prod + a) / den).toFixed(2))}$`,
        `$${bNum + 10}$, $${prod}$, $${ansStr}$`,
        `$${bNum}$, $${prod - bNum}$, $${Number(((prod - bNum) / den).toFixed(2))}$`,
        `$${bStr}$, $${prod}$, $${ansStr}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecMulStepE189H',
          input: {
            mode: 'fracEq',
            lines: [`${a} × ${bStr} = ${a} × F([㉠],${den}) = F([㉡],${den}) = [㉢]`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\times ${bStr} = ${a} \\times \\frac{${bNum}}{${den}} = \\frac{${prod}}{${den}} = ${ansStr}$이므로 ㉠은 $${bNum}$, ㉡은 $${prod}$, ㉢은 $${ansStr}$이다.`
      };
    }
  });

  // 묶음 2-B & 묶음 7-B (문항 4, 16, 18) - 3단계: ㉠, ㉡, ㉢, ㉣ 4칸 분수 변환
  T.push({
    id: 'w53303',
    name: '(자연수)×(소수)를 분수로 고쳐서 계산하기 (4칸)',
    pages: [4, 16, 18],
    level: 3,
    gen(R) {
      const denType = R.pick([10, 100, 1000]);
      let a, bNum, bStr, ansStr;
      if (denType === 10) {
        a = R.int(6, 19);
        bNum = R.int(2, 29);
        if (bNum % 10 === 0) bNum += 2;
        bStr = (bNum / 10).toFixed(1);
        ansStr = String(Number((a * bNum / 10).toFixed(1)));
      } else if (denType === 100) {
        a = R.int(11, 35);
        bNum = R.int(3, 49);
        if (bNum % 10 === 0) bNum += 3;
        bStr = (bNum / 100).toFixed(2);
        ansStr = String(Number((a * bNum / 100).toFixed(2)));
      } else {
        a = R.int(12, 55);
        bNum = R.int(15, 95);
        if (bNum % 10 === 0) bNum += 5;
        bStr = (bNum / 1000).toFixed(3);
        ansStr = String(Number((a * bNum / 1000).toFixed(3)));
      }
      const prod = a * bNum;
      const correct = `$${bNum}$, $${bNum}$, $${prod}$, $${ansStr}$`;
      const wrongs = [
        `$${bNum}$, $${a}$, $${prod}$, $${ansStr}$`,
        `$${bNum}$, $${bNum}$, $${prod}$, $${Number((prod / (denType / 10)).toFixed(2))}$`,
        `$${bNum}$, $${bNum}$, $${prod + a}$, $${Number(((prod + a) / denType).toFixed(3))}$`,
        `$${a}$, $${bNum}$, $${prod}$, $${ansStr}$`,
        `$${bNum}$, $${bNum}$, $${prod - a}$, $${ansStr}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `소수를 분수로 고쳐서 계산하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecMulStepE189H',
          input: {
            mode: 'fracEq',
            lines: [
              `${a} × ${bStr} = ${a} × F([㉠],${denType}) = F(${a} × [㉡],${denType})`,
              `= F([㉢],${denType}) = [㉣]`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\times ${bStr} = ${a} \\times \\frac{${bNum}}{${denType}} = \\frac{${a} \\times ${bNum}}{${denType}} = \\frac{${prod}}{${denType}} = ${ansStr}$이다.`
      };
    }
  });

  // 묶음 3 (문항 7, 8) - 3단계: 1/10배 화살표 도식
  T.push({
    id: 'w53304',
    name: '자연수의 곱셈을 이용하여 (소수)×(자연수) 계산하기 (화살표)',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const isHund = R.int(0, 1) === 1;
      const scale = isHund ? 100 : 10;
      let a = isHund ? R.int(112, 489) : R.int(12, 98);
      if (a % 10 === 0) a += 3;
      const b = R.int(2, 9);
      const prod = a * b;
      const rdv = x => String(Number(x.toFixed(4)));
      const decA = rdv(a / scale);
      const decProd = rdv(prod / scale);
      const correct = `$${prod}$, $${decProd}$`;
      const wrongs = [
        `$${prod}$, $${rdv(prod / (scale * 10))}$`,
        `$${prod}$, $${prod}$`,
        `$${prod + b}$, $${rdv((prod + b) / scale)}$`,
        `$${prod - b}$, $${rdv((prod - b) / scale)}$`,
        `$${decProd}$, $${prod}$`,
        `$${prod}$, $${rdv(prod / (scale / 10))}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecCalcE188H',
          input: {
            mode: 'scaleDown',
            a: String(a),
            b: String(b),
            decA: decA,
            scale: '1/' + scale,
            b1: '㉠',
            b2: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\times ${b} = ${prod}$이고, 곱해지는 수가 $\\frac{1}{${scale}}$배가 되면 계산 결과도 $\\frac{1}{${scale}}$배가 되므로 $${decA} \\times ${b} = ${decProd}$이다. 따라서 ㉠은 $${prod}$, ㉡은 $${decProd}$이다.`
      };
    }
  });

  // 묶음 4 (문항 9, 10) - 2단계: <보기>와 같이 세로셈으로 계산하기
  T.push({
    id: 'w53305',
    name: '<보기>와 같이 세로셈으로 계산하기 (2단계)',
    pages: [9, 10],
    level: 2,
    gen(R) {
      const exA = R.int(2, 5);
      const exB = R.int(3, 5);
      let a = R.int(3, 9);
      let b = R.int(2, 9);
      while (a * b < 12 || (a === exA && b === exB) || (a * b) % 10 === 0) {
        a = R.int(3, 9);
        b = R.int(2, 9);
      }
      const prod = a * b;
      const d1 = Math.floor(prod / 10);
      const d2 = prod % 10;

      const correct = `$${a}$, $0$, $${b}$, $${d1}$, $${d2}$`;
      const wrongs = [
        `$${a}$, $0$, $${b}$, $${d2}$, $${d1}$`,
        `$${b}$, $0$, $${a}$, $${d1}$, $${d2}$`,
        `$${a}$, $1$, $${b}$, $${d1}$, $${d2}$`,
        `$${a}$, $0$, $${b}$, $0$, $${prod}$`,
        `$${a}$, $${b}$, $0$, $${d1}$, $${d2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `<보기>와 같이 세로셈으로 계산할 때 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPlaceGridVertw533',
          input: {
            ex: { a: exA, b: exB / 10 },
            prob: { a: a, b: b / 10 }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\times 0.${b} = ${d1}.${d2}$이므로 ㉠은 $${a}$, ㉡은 $0$, ㉢은 $${b}$, ㉣은 $${d1}$, ㉤은 $${d2}$이다.`
      };
    }
  });

  // 묶음 5 (문항 11, 12) - 3단계: 계산 결과가 같은 식 찾기
  T.push({
    id: 'w53306',
    name: '계산 결과가 같은 곱셈식 찾기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      const pairs = [
        { a1: 8, b1: 26, a2: 4, b2: 52, a3: 16, b3: 13 },
        { a1: 8, b1: 54, a2: 6, b2: 72, a3: 9, b3: 48 },
        { a1: 6, b1: 36, a2: 4, b2: 54, a3: 9, b3: 24 },
        { a1: 12, b1: 15, a2: 5, b2: 36, a3: 4, b3: 45 },
        { a1: 6, b1: 28, a2: 4, b2: 42, a3: 7, b3: 24 },
        { a1: 9, b1: 16, a2: 4, b2: 36, a3: 6, b3: 24 },
        { a1: 12, b1: 14, a2: 7, b2: 24, a3: 6, b3: 28 },
        { a1: 8, b1: 18, a2: 6, b2: 24, a3: 4, b3: 36 },
        { a1: 14, b1: 15, a2: 6, b2: 35, a3: 5, b3: 42 },
        { a1: 9, b1: 28, a2: 7, b2: 36, a3: 6, b3: 42 }
      ];
      const p = R.pick(pairs);
      const scale = R.pick([10, 100]);
      const fmt = (n) => String(Number((n / scale).toFixed(2)));
      const useSecond = R.int(0, 1) === 1;
      const ansA = useSecond ? p.a2 : p.a3;
      const ansB = useSecond ? p.b2 : p.b3;

      const targetVal = Number((p.a1 * p.b1 / scale).toFixed(2));
      const correct = `$${ansA} \\times ${fmt(ansB)}$`;

      const wrongs = [];
      const offsets = [[2, -4], [-2, 6], [1, 3], [3, -5], [-1, 7], [2, 5]];
      for (const [da, db] of offsets) {
        const wa = Math.max(2, ansA + da);
        const wb = Math.max(11, ansB + db);
        if (wa * wb !== p.a1 * p.b1 && wb % 10 !== 0) {
          wrongs.push(`$${wa} \\times ${fmt(wb)}$`);
        }
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `계산 결과가 $${p.a1} \\times ${fmt(p.b1)}$${H.josa(fmt(p.b1), '과와')} 같은 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${p.a1} \\times ${fmt(p.b1)} = ${targetVal}$이고, $${ansA} \\times ${fmt(ansB)} = ${targetVal}$이므로 계산 결과가 같다.`
      };
    }
  });

  // 묶음 6 (문항 13, 14) - 3단계: 곱하는 수의 크기와 곱의 순서 바꾸기
  T.push({
    id: 'w53307',
    name: '곱의 크기 어림과 곱하는 순서 바꾸어 계산하기',
    pages: [13, 14],
    level: 3,
    gen(R) {
      const a = R.int(3, 12);
      const isGreater = R.int(0, 1) === 1;
      const bNum = isGreater ? R.pick([12, 13, 14, 15, 16, 18, 22, 24]) : R.pick([2, 3, 4, 6, 7, 8, 9]);
      const bStr = (bNum / 10).toFixed(1);
      const resStr = String(Number((a * bNum / 10).toFixed(1)));
      const word = isGreater ? '클 것' : '작을 것';
      const wrongWord = isGreater ? '작을 것' : '클 것';
      const wrongRes = String(Number(((a * bNum + 10) / 10).toFixed(1)));
      const wrongRes2 = String(Number((a * bNum).toFixed(0)));

      const correct = `${word}, $${resStr}$, $${resStr}$`;
      const wrongs = [
        `${wrongWord}, $${resStr}$, $${resStr}$`,
        `${word}, $${wrongRes}$, $${wrongRes}$`,
        `${wrongWord}, $${wrongRes}$, $${wrongRes}$`,
        `${word}, $${wrongRes2}$, $${wrongRes2}$`,
        `${wrongWord}, $${wrongRes2}$, $${resStr}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `$${a} \\times ${bStr}$${H.josa(bStr, '은는')} 얼마인지 알아보려고 합니다. ㉠, ㉡, ㉢에 알맞은 말이나 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: {
            mode: 'box',
            align: 'left',
            lines: [
              `• ${a} × ${bStr}을 계산하면 그 결과가 ${a}보다 ( ㉠ ) 같습니다.`,
              `• ${bStr} × ${a} = [㉡]이고 곱해지는 수와 곱하는 수의`,
              `  순서를 바꾸어도 그 결과가 같으므로`,
              `  ${a} × ${bStr}도 결과가 [㉢]입니다.`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${bStr}$${H.josa(bStr, '이가')} $1$보다 ${isGreater ? '크므로' : '작으므로'} 계산 결과는 $${a}$보다 ${isGreater ? '크고' : '작고'}, $${bStr} \\times ${a} = ${a} \\times ${bStr} = ${resStr}$이다.`
      };
    }
  });

  // 묶음 7-A (문항 15, 17) - 3단계: (자연수)×(0.0x) 분수 변환 3칸
  T.push({
    id: 'w53308',
    name: '(자연수)×(소수 두 자리 수) 분수 변환하기',
    pages: [15, 17],
    level: 3,
    gen(R) {
      const a = R.int(21, 89);
      const bNum = R.int(2, 9);
      const bStr = (bNum / 100).toFixed(2);
      const prod = a * bNum;
      const ansStr = String(Number((prod / 100).toFixed(2)));

      const correct = `$${bNum}$, $${prod}$, $${ansStr}$`;
      const wrongs = [
        `$${bNum}$, $${prod}$, $${Number((prod / 10).toFixed(1))}$`,
        `$${bNum * 10}$, $${prod * 10}$, $${Number((prod / 10).toFixed(1))}$`,
        `$${bNum}$, $${prod + a}$, $${Number(((prod + a) / 100).toFixed(2))}$`,
        `$${bNum}$, $${prod}$, $${Number((prod / 1000).toFixed(3))}$`,
        `$${bNum + 1}$, $${prod + a}$, $${ansStr}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecMulStepE189H',
          input: {
            mode: 'fracEq',
            lines: [`${a} × ${bStr} = ${a} × F([㉠],100) = F([㉡],100) = [㉢]`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\times ${bStr} = ${a} \\times \\frac{${bNum}}{100} = \\frac{${prod}}{100} = ${ansStr}$이므로 ㉠은 $${bNum}$, ㉡은 $${prod}$, ㉢은 $${ansStr}$이다.`
      };
    }
  });

  // 묶음 8 (문항 19, 20) - 3단계: 자연수의 곱셈을 이용한 3단계 세로셈 과정
  T.push({
    id: 'w53309',
    name: '자연수의 곱셈을 이용하여 세로셈 계산하기',
    pages: [19, 20],
    level: 3,
    gen(R) {
      const a = R.int(21, 79);
      const d1 = R.int(1, 3);
      const d2 = R.int(2, 8);
      const d3 = R.int(2, 8);
      const intB = d1 * 100 + d2 * 10 + d3;
      const bStr = `${d1}.${d2}${d3}`;

      const p1 = a * d3;
      const p2 = a * d2;
      const p3 = a * d1;
      const totalInt = a * intB;
      const finalDec = String(Number((totalInt / 100).toFixed(2)));

      const correct = `$${p1}$, $${p2}$, $${p3}$, $${totalInt}$, $${finalDec}$`;
      const wrongs = [
        `$${p1}$, $${p2}$, $${p3}$, $${totalInt}$, $${Number((totalInt / 10).toFixed(1))}$`,
        `$${p3}$, $${p2}$, $${p1}$, $${totalInt}$, $${finalDec}$`,
        `$${p1}$, $${p2 * 10}$, $${p3 * 100}$, $${totalInt}$, $${Number((totalInt / 10).toFixed(1))}$`,
        `$${p1}$, $${p2}$, $${p3}$, $${totalInt + 100}$, $${Number(((totalInt + 100) / 100).toFixed(2))}$`,
        `$${p1 + a}$, $${p2}$, $${p3}$, $${totalInt + a}$, $${finalDec}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `자연수의 곱셈을 이용하여 계산하려고 합니다. ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawStepVertProcessw533',
          input: { a: a, b: bStr, intB: intB }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\times ${intB} = ${totalInt}$이고, 곱하는 수가 $\\frac{1}{100}$배이므로 $${a} \\times ${bStr} = ${finalDec}$이다.`
      };
    }
  });

  // 묶음 9 & 묶음 11 (문항 21, 22, 23, 25) - 2단계: (세 자리 자연수)×(소수 두 자리 수) 세로셈
  T.push({
    id: 'w53310',
    name: '(세 자리 수)×(소수 두 자리 수) 세로셈',
    pages: [21, 22, 23, 25],
    level: 2,
    gen(R) {
      let a = R.int(112, 439);
      if (a % 10 === 0) a += 3;
      let bInt = R.int(112, 389);
      if (bInt % 10 === 0) bInt += 7;
      const bStr = (bInt / 100).toFixed(2);
      const ans = Number((a * bInt / 100).toFixed(2));
      return {
        question: `계산을 하세요.`,
        figure: {
          tool: 'drawDecVertMulE190H',
          input: {
            mode: 'single',
            a: String(a),
            b: bStr
          }
        },
        answer: ans,
        solution: `$${a} \\times ${bInt} = ${a * bInt}$이므로 소수점을 찍으면 $${a} \\times ${bStr} = ${ans}$이다.`
      };
    }
  });

  // 묶음 10 (문항 24) - 2단계: (세 자리 자연수)×(소수 한 자리 수) 세로셈
  T.push({
    id: 'w53311',
    name: '(세 자리 수)×(소수 한 자리 수) 세로셈',
    pages: [24],
    level: 2,
    gen(R) {
      let a = R.int(123, 649);
      if (a % 10 === 0) a += 7;
      let bInt = R.int(12, 49);
      if (bInt % 10 === 0) bInt += 4;
      const bStr = (bInt / 10).toFixed(1);
      const ans = Number((a * bInt / 10).toFixed(1));
      return {
        question: `계산해 보세요.`,
        figure: {
          tool: 'drawDecVertMulE190H',
          input: {
            mode: 'single',
            a: String(a),
            b: bStr
          }
        },
        answer: ans,
        solution: `$${a} \\times ${bInt} = ${a * bInt}$이므로 $${a} \\times ${bStr} = ${ans}$이다.`
      };
    }
  });

  // 묶음 12 & 묶음 24 (문항 26, 51) - 2단계: (두 자리 자연수)×(소수 두 자리 수) 세로셈
  T.push({
    id: 'w53312',
    name: '(두 자리 수)×(소수 두 자리 수) 세로셈',
    pages: [26, 51],
    level: 2,
    gen(R) {
      let a = R.int(14, 68);
      if (a % 10 === 0) a += 4;
      let bInt = R.int(115, 485);
      if (bInt % 10 === 0) bInt += 5;
      const bStr = (bInt / 100).toFixed(2);
      const ans = Number((a * bInt / 100).toFixed(2));
      return {
        question: `계산을 하세요.`,
        figure: {
          tool: 'drawDecVertMulE190H',
          input: {
            mode: 'single',
            a: String(a),
            b: bStr
          }
        },
        answer: ans,
        solution: `$${a} \\times ${bInt} = ${a * bInt}$이므로 $${a} \\times ${bStr} = ${ans}$이다.`
      };
    }
  });

  // 묶음 13 (문항 27, 28, 29) - 3단계: <보기>와 같은 방법으로 (한 자리 수)×(소수 두 자리 수) 계산
  T.push({
    id: 'w53313',
    name: '<보기>와 같은 방법으로 (한 자리 수)×(소수 두 자리 수) 계산하기 (3단계)',
    pages: [27, 28, 29],
    level: 3,
    gen(R) {
      const a = R.int(3, 9);
      let bInt = R.int(102, 239);
      if (bInt % 10 === 0) bInt += 3;
      const bStr = (bInt / 100).toFixed(2);
      const ans = Number((a * bInt / 100).toFixed(2));
      return {
        question: `<보기>와 같은 방법으로 계산해 보세요.`,
        figure: {
          tool: 'drawDecMulStepE189H',
          input: {
            mode: 'fracEq',
            example: [
              '8 × 1.2 = 8 × F(12,10) = F(8 × 12,10)',
              '= F(96,10) = 9.6'
            ],
            lines: [`${a} × ${bStr}`],
            boxed: true
          }
        },
        answer: ans,
        solution: `$${a} \\times ${bStr} = ${a} \\times \\frac{${bInt}}{100} = \\frac{${a * bInt}}{100} = ${ans}$이다.`
      };
    }
  });

  // 묶음 14 (문항 30, 31, 32, 33) - 3단계: <보기>와 같은 방법으로 (두 자리 수)×(소수 두 자리 수) 계산
  T.push({
    id: 'w53314',
    name: '<보기>와 같은 방법으로 (두 자리 수)×(소수 두 자리 수) 계산하기',
    pages: [30, 31, 32, 33],
    level: 3,
    gen(R) {
      let a = R.int(12, 48);
      if (a % 10 === 0) a += 2;
      let bInt = R.int(112, 265);
      if (bInt % 10 === 0) bInt += 3;
      const bStr = (bInt / 100).toFixed(2);
      const ans = Number((a * bInt / 100).toFixed(2));
      const ex = R.pick([
        ['5 × 2.4 = 5 × F(24,10) = F(5 × 24,10) = F(120,10) = 12'],
        ['7 × 1.2 = 7 × F(12,10) = F(7 × 12,10) = F(84,10) = 8.4'],
        ['6 × 1.4 = 6 × F(14,10) = F(6 × 14,10) = F(84,10) = 8.4']
      ]);
      return {
        question: `<보기>와 같은 방법으로 계산해 보세요.`,
        figure: {
          tool: 'drawDecMulStepE189H',
          input: {
            mode: 'fracEq',
            example: ex,
            lines: [`${a} × ${bStr}`],
            boxed: true
          }
        },
        answer: ans,
        solution: `$${a} \\times ${bStr} = ${a} \\times \\frac{${bInt}}{100} = \\frac{${a * bInt}}{100} = ${ans}$이다.`
      };
    }
  });

  // 묶음 15 (문항 34, 35) - 2단계: 곱셈 화살표 표 ㉠, ㉡ 채우기
  T.push({
    id: 'w53315',
    name: '곱셈 표에서 빈칸 채우기 (2단계)',
    pages: [34, 35],
    level: 2,
    gen(R) {
      const a1 = R.int(7, 25);
      const b1Int = R.int(3, 9);
      const b1Str = (b1Int / 10).toFixed(1);
      const ans1 = String(Number((a1 * b1Int / 10).toFixed(1)));

      const a2 = R.int(12, 29);
      const isHund = R.int(0, 1) === 1;
      const b2Int = isHund ? R.int(12, 64) : R.int(3, 9);
      const b2Str = isHund ? (b2Int / 100).toFixed(2) : (b2Int / 10).toFixed(1);
      const ans2 = String(Number((a2 * b2Int / (isHund ? 100 : 10)).toFixed(2)));

      const correct = `$${ans1}$, $${ans2}$`;
      const wrongs = [
        `$${ans2}$, $${ans1}$`,
        `$${Number((a1 * b1Int).toFixed(0))}$, $${ans2}$`,
        `$${ans1}$, $${Number((a2 * b2Int / (isHund ? 10 : 1)).toFixed(1))}$`,
        `$${Number((a1 * b1Int / 10 + 1).toFixed(1))}$, $${ans2}$`,
        `$${ans1}$, $${Number((a2 * b2Int / (isHund ? 100 : 10) + 1).toFixed(2))}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecTableReasonE191H',
          input: {
            mode: 'mulTable',
            rows: [
              [String(a1), b1Str, '㉠'],
              [String(a2), b2Str, '㉡']
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `㉠은 $${a1} \\times ${b1Str} = ${ans1}$이고, ㉡은 $${a2} \\times ${b2Str} = ${ans2}$이다.`
      };
    }
  });

  // 묶음 16 (문항 36, 37) - 4단계: 외국 화폐 환전 실생활 문제
  T.push({
    id: 'w53316',
    name: '외국 돈을 우리나라 돈으로 환전하기',
    pages: [36, 37],
    level: 4,
    gen(R) {
      const name = R.pick(['승기', '재석이', '민준이', '서윤이', '하은이', '도윤이']);
      const currencies = [
        { country: '필리핀', unit: '페소(PHP)', rateInt: R.int(21, 28) * 100 + R.int(11, 89), amount: R.pick([1500, 2000, 2500, 3500, 4500]), denoms: ['20', '50', '100', '500'], color: '주황' },
        { country: '말레이시아', unit: '링기트(MYR)', rateInt: R.int(260, 295) * 100 + R.int(12, 96), amount: R.pick([300, 400, 600, 800, 900]), denoms: ['1', '5', '10', '50'], color: '파랑' },
        { country: '태국', unit: '바트(THB)', rateInt: R.int(35, 42) * 100 + R.int(12, 88), amount: R.pick([1200, 1500, 2500, 3000, 3500]), denoms: ['20', '50', '100', '500'], color: '초록' },
        { country: '대만', unit: '달러(TWD)', rateInt: R.int(41, 46) * 100 + R.int(12, 88), amount: R.pick([1500, 2000, 2500, 3500, 4000]), denoms: ['100', '200', '500', '1000'], color: '분홍' }
      ];
      const cur = R.pick(currencies);
      const rateStr = (cur.rateInt / 100).toFixed(2);
      const ans = Math.round(cur.amount * cur.rateInt / 100);
      const shortUnit = cur.unit.split('(')[0];
      return {
        question: `${name}의 아버지께서 ${cur.country}${H.josa(cur.country, '으로')} 가족 여행을 가기 위해 환전하려고 합니다. 바꾸는 날의 환율은 $1$${cur.unit}${H.josa(shortUnit, '이가')} $${rateStr}$원일 때 ${cur.country} 돈 $${cur.amount}$${cur.unit}만큼 환전하려면 우리나라 돈으로 얼마를 내야 하는지 구하세요.`,
        figure: {
          tool: 'drawDecMulModelE189H',
          input: {
            mode: 'bills',
            caption: `${cur.country} ${shortUnit}`,
            denoms: cur.denoms,
            color: cur.color
          }
        },
        answer: ans,
        solution: `$1$${shortUnit}가 $${rateStr}$원이므로 $${cur.amount}$${shortUnit}를 환전하려면 $${cur.amount} \\times ${rateStr} = ${ans}$(원)을 내야 한다.`
      };
    }
  });

  // 묶음 17 (문항 38, 39) - 3단계: <보기>와 같이 세로셈으로 계산하기
  T.push({
    id: 'w53317',
    name: '<보기>와 같이 세로셈으로 계산하기 (3단계)',
    pages: [38, 39],
    level: 3,
    gen(R) {
      const exA = 4, exB = 3;
      let a = R.int(4, 9);
      let b = R.int(3, 9);
      while (a * b < 14 || (a === exA && b === exB) || (a * b) % 10 === 0) {
        a = R.int(4, 9);
        b = R.int(3, 9);
      }
      const prod = a * b;
      const d1 = Math.floor(prod / 10);
      const d2 = prod % 10;

      const correct = `$${a}$, $0$, $${b}$, $${d1}$, $${d2}$`;
      const wrongs = [
        `$${a}$, $0$, $${b}$, $${d2}$, $${d1}$`,
        `$${b}$, $0$, $${a}$, $${d1}$, $${d2}$`,
        `$${a}$, $1$, $${b}$, $${d1}$, $${d2}$`,
        `$${a}$, $0$, $${b}$, $0$, $${prod}$`,
        `$${a}$, $${b}$, $0$, $${d1}$, $${d2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `<보기>와 같이 세로셈으로 계산할 때 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPlaceGridVertw533',
          input: {
            ex: { a: exA, b: exB / 10 },
            prob: { a: a, b: b / 10 }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\times 0.${b} = ${d1}.${d2}$이므로 ㉠은 $${a}$, ㉡은 $0$, ㉢은 $${b}$, ㉣은 $${d1}$, ㉤은 $${d2}$이다.`
      };
    }
  });

  // 묶음 18 & 묶음 22 (문항 40, 48, 49) - 2단계: 곡선 화살표 연산 흐름 (자연수)×(0.x)
  T.push({
    id: 'w53318',
    name: '(자연수)×(0.몇) 연산 흐름 계산하기',
    pages: [40, 48, 49],
    level: 2,
    gen(R) {
      const a = R.int(3, 25);
      const bInt = R.int(2, 9);
      const bStr = (bInt / 10).toFixed(1);
      const ans = Number((a * bInt / 10).toFixed(1));
      const color = R.pick(['주황', '초록', '보라', '파랑', '분홍']);
      return {
        question: `빈칸에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawDecFlowCalcE190H',
          input: {
            mode: 'flow',
            style: 'arc',
            start: String(a),
            steps: [{ op: `× ${bStr}`, out: '□' }],
            color: color
          }
        },
        answer: ans,
        solution: `$${a} \\times ${bStr} = ${ans}$이다.`
      };
    }
  });

  // 묶음 19 (문항 41) - 3단계: 직선 화살표 연산 흐름 (두 자리 자연수)×(몇.몇)
  T.push({
    id: 'w53319',
    name: '(두 자리 수)×(소수 한 자리 수) 연산 흐름 계산하기',
    pages: [41],
    level: 3,
    gen(R) {
      let a = R.int(23, 89);
      if (a % 10 === 0) a += 4;
      let bInt = R.int(12, 48);
      if (bInt % 10 === 0) bInt += 3;
      const bStr = (bInt / 10).toFixed(1);
      const ans = Number((a * bInt / 10).toFixed(1));
      const color = R.pick(['노랑', '주황', '초록', '파랑']);
      return {
        question: `빈칸에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawDecFlowCalcE190H',
          input: {
            mode: 'flow',
            style: 'box',
            start: String(a),
            steps: [{ op: `× ${bStr}`, out: '□' }],
            color: color
          }
        },
        answer: ans,
        solution: `$${a} \\times ${bStr} = ${ans}$이다.`
      };
    }
  });

  // 묶음 20 (문항 42, 43) - 2단계: 자연수와 (자연수)×(소수)의 크기 비교
  T.push({
    id: 'w53320',
    name: '곱하는 수에 따른 곱의 크기 비교하기',
    pages: [42, 43],
    level: 2,
    gen(R) {
      const a = R.int(3, 19);
      const isLess = R.int(0, 1) === 1;
      let bInt = isLess ? R.int(2, 9) : R.int(11, 24);
      if (bInt === 10 || bInt === 20) bInt += 2;
      const bStr = (bInt / 10).toFixed(1);
      const sym = isLess ? '>' : '<';

      const correct = `$${a} ${sym} ${a} \\times ${bStr}$`;
      const wrongs = [
        `$${a} ${isLess ? '<' : '>'} ${a} \\times ${bStr}$`,
        `$${a} = ${a} \\times ${bStr}$`,
        `$${a + 2} < ${a + 2} \\times 0.${R.int(3, 8)}$`,
        `$${a + 3} > ${a + 3} \\times 1.${R.int(2, 8)}$`,
        `$${a + 1} = ${a + 1} \\times ${bStr}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `두 값의 크기를 바르게 비교한 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'compare',
            left: String(a),
            right: `${a} × ${bStr}`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${bStr}$${H.josa(bStr, '이가')} $1$보다 ${isLess ? '작으므로' : '크므로'} $${a} \\times ${bStr}$${H.josa(bStr, '은는')} $${a}$보다 ${isLess ? '작다' : '크다'}.`
      };
    }
  });

  // 묶음 21 (문항 44, 45, 46, 47) - 4단계: 몇 배인 길이·무게 구하기 문장제
  T.push({
    id: 'w53321',
    name: '소수 배만큼인 길이와 무게 구하기',
    pages: [44, 45, 46, 47],
    level: 4,
    gen(R) {
      const type = R.int(0, 2);
      if (type === 0) {
        const name = R.pick(['유민', '서진', '도윤', '하린', '지훈']);
        const item = R.pick(['휴지', '리본', '색테이프', '노끈']);
        const base = R.int(4, 15);
        let multInt = R.int(12, 38);
        if (multInt % 10 === 0) multInt += 4;
        const multStr = (multInt / 10).toFixed(1);
        const ans = Number((base * multInt / 10).toFixed(1));
        return {
          question: `${name}이네 가족이 오늘 사용한 ${item}의 길이는 $${base}\\text{ m}$입니다. 어제 사용한 ${item}의 길이는 오늘 사용한 ${item}의 길이의 $${multStr}$배만큼이라면 어제 사용한 ${item}${H.josa(item, '은는')} 몇 $\\text{m}$인지 구하세요.`,
          answer: ans,
          solution: `(어제 사용한 ${item}의 길이) $= ${base} \\times ${multStr} = ${ans}(\\text{m})$이다.`
        };
      } else if (type === 1) {
        const pair = R.pick([
          ['의자', '책상'],
          ['화분', '책장'],
          ['가방', '여행용 가방'],
          ['강아지', '송아지']
        ]);
        const base = R.int(4, 12);
        let multInt = R.int(105, 395);
        if (multInt % 10 === 0) multInt += 5;
        const multStr = (multInt / 100).toFixed(2);
        const ans = Number((base * multInt / 100).toFixed(2));
        return {
          question: `${pair[0]}의 무게는 $${base}\\text{ kg}$입니다. ${pair[1]}의 무게는 ${pair[0]}의 무게의 $${multStr}$배입니다. ${pair[1]}의 무게는 몇 $\\text{kg}$인지 구하세요.`,
          answer: ans,
          solution: `(${pair[1]}의 무게) $= ${base} \\times ${multStr} = ${ans}(\\text{kg})$이다.`
        };
      } else {
        const pair = R.pick([
          ['사과 한 봉지', '배 한 봉지'],
          ['귤 한 상자', '수박 한 통'],
          ['감자 한 봉지', '고구마 한 상자'],
          ['토마토 한 상자', '참외 한 상자']
        ]);
        const base = R.int(3, 9);
        let multInt = R.int(12, 28);
        if (multInt % 10 === 0) multInt += 6;
        const multStr = (multInt / 10).toFixed(1);
        const ans = Number((base * multInt / 10).toFixed(1));
        return {
          question: `${pair[0]}의 무게는 $${base}\\text{ kg}$이고 ${pair[1]}의 무게는 ${pair[0]}의 무게의 $${multStr}$배입니다. ${pair[1]}의 무게는 몇 $\\text{kg}$인지 구하세요.`,
          answer: ans,
          solution: `(${pair[1]}의 무게) $= ${base} \\times ${multStr} = ${ans}(\\text{kg})$이다.`
        };
      }
    }
  });

  // 묶음 23 (문항 50) - 2단계: (두 자리 자연수)×(소수 한 자리 수) 세로셈
  T.push({
    id: 'w53322',
    name: '(두 자리 수)×(소수 한 자리 수) 세로셈',
    pages: [50],
    level: 2,
    gen(R) {
      let a = R.int(13, 79);
      if (a % 10 === 0) a += 2;
      let bInt = R.int(12, 58);
      if (bInt % 10 === 0) bInt += 7;
      const bStr = (bInt / 10).toFixed(1);
      const ans = Number((a * bInt / 10).toFixed(1));
      return {
        question: `계산해 보세요.`,
        figure: {
          tool: 'drawDecVertMulE190H',
          input: {
            mode: 'single',
            a: String(a),
            b: bStr
          }
        },
        answer: ans,
        solution: `$${a} \\times ${bInt} = ${a * bInt}$이므로 $${a} \\times ${bStr} = ${ans}$이다.`
      };
    }
  });

  // 묶음 25 (문항 52) - 2단계: <보기>와 같은 방법으로 (한 자리 수)×(소수 두 자리 수) 계산
  T.push({
    id: 'w53323',
    name: '<보기>와 같은 방법으로 (한 자리 수)×(소수 두 자리 수) 계산하기 (2단계)',
    pages: [52],
    level: 2,
    gen(R) {
      const a = R.int(2, 9);
      let bInt = R.int(102, 239);
      if (bInt % 10 === 0) bInt += 3;
      const bStr = (bInt / 100).toFixed(2);
      const ans = Number((a * bInt / 100).toFixed(2));
      return {
        question: `<보기>와 같은 방법으로 계산해 보세요.`,
        figure: {
          tool: 'drawDecMulStepE189H',
          input: {
            mode: 'fracEq',
            example: [
              '8 × 1.2 = 8 × F(12,10) = F(8 × 12,10)',
              '= F(96,10) = 9.6'
            ],
            lines: [`${a} × ${bStr}`],
            boxed: true
          }
        },
        answer: ans,
        solution: `$${a} \\times ${bStr} = ${a} \\times \\frac{${bInt}}{100} = \\frac{${a * bInt}}{100} = ${ans}$이다.`
      };
    }
  });

  // 묶음 26 (문항 53, 54) - 3단계: 곱셈 화살표 표 ㉠, ㉡ 채우기 (3단계)
  T.push({
    id: 'w53324',
    name: '곱셈 표에서 빈칸 채우기 (3단계)',
    pages: [53, 54],
    level: 3,
    gen(R) {
      const a1 = R.int(12, 29);
      const b1Int = R.int(3, 9);
      const b1Str = (b1Int / 10).toFixed(1);
      const ans1 = String(Number((a1 * b1Int / 10).toFixed(1)));

      let a2 = R.int(14, 39);
      if (a2 % 10 === 0) a2 += 1;
      let b2Int = R.int(23, 87);
      if (b2Int % 10 === 0) b2Int += 4;
      const b2Str = (b2Int / 100).toFixed(2);
      const ans2 = String(Number((a2 * b2Int / 100).toFixed(2)));

      const correct = `$${ans1}$, $${ans2}$`;
      const wrongs = [
        `$${ans2}$, $${ans1}$`,
        `$${Number((a1 * b1Int).toFixed(0))}$, $${ans2}$`,
        `$${ans1}$, $${Number((a2 * b2Int / 10).toFixed(1))}$`,
        `$${Number((a1 * b1Int / 10 + 1).toFixed(1))}$, $${ans2}$`,
        `$${ans1}$, $${Number((a2 * b2Int / 100 + 1).toFixed(2))}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecTableReasonE191H',
          input: {
            mode: 'mulTable',
            rows: [
              [String(a1), b1Str, '㉠'],
              [String(a2), b2Str, '㉡']
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `㉠은 $${a1} \\times ${b1Str} = ${ans1}$이고, ㉡은 $${a2} \\times ${b2Str} = ${ans2}$이다.`
      };
    }
  });

  // 묶음 27 (문항 55, 56) - 4단계: 계산 결과가 가장 큰/작은 곱셈식 찾기
  T.push({
    id: 'w53325',
    name: '계산 결과가 가장 큰 것 또는 가장 작은 것 찾기',
    pages: [55, 56],
    level: 4,
    gen(R) {
      const findMax = R.int(0, 1) === 1;
      const items = [];
      const usedVals = new Set();
      while (items.length < 5) {
        const a = R.int(7, 59);
        const isHund = R.int(0, 2) === 0;
        let bInt = isHund ? R.int(24, 95) : R.int(6, 28);
        if (bInt % 10 === 0) bInt += 3;
        const scale = isHund ? 100 : 10;
        const bStr = isHund ? (bInt / 100).toFixed(2) : (bInt / 10).toFixed(1);
        const val = Number((a * bInt / scale).toFixed(2));
        if (!usedVals.has(val) && val >= 8 && val <= 65) {
          usedVals.add(val);
          const swap = R.int(0, 3) === 0;
          const expr = swap ? `$${bStr} \\times ${a}$` : `$${a} \\times ${bStr}$`;
          items.push({ expr, val });
        }
      }
      items.sort((x, y) => (findMax ? y.val - x.val : x.val - y.val));
      const correctItem = items[0];
      const wrongExprs = items.slice(1).map((x) => x.expr);
      const ch = H.choices(R, correctItem.expr, wrongExprs);
      const solList = items.map((x) => `${x.expr.slice(0, -1)} = ${x.val}$`).join(', ');
      return {
        question: `다음 중 계산 결과가 가장 ${findMax ? '큰' : '작은'} 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${solList}이므로 계산 결과가 가장 ${findMax ? '큰' : '작은'} 것은 ${correctItem.expr}이다.`
      };
    }
  });

  // 묶음 28 (문항 57, 58) - 2단계: 어림하여 알맞은 곱 고르기
  T.push({
    id: 'w53326',
    name: '(자연수)×(소수)의 값을 어림하여 구하기',
    pages: [57, 58],
    level: 2,
    gen(R) {
      const a = R.pick([28, 39, 48, 49, 58, 59, 68, 79]);
      const approxA = Math.round(a / 10) * 10;
      const isMilli = R.int(0, 1) === 1;
      let bInt, scale, bStr, approxBStr, approxProd;
      if (!isMilli) {
        bInt = R.pick([61, 69, 71, 79, 81, 89, 91]);
        scale = 100;
        bStr = (bInt / 100).toFixed(2);
        const approxB = Math.round(bInt / 10) / 10;
        approxBStr = approxB.toFixed(1);
        approxProd = Number((approxA * approxB).toFixed(1));
      } else {
        bInt = R.pick([62, 71, 78, 82, 89, 91, 92]);
        scale = 1000;
        bStr = (bInt / 1000).toFixed(3);
        const approxB = Math.round(bInt / 10) / 100;
        approxBStr = approxB.toFixed(2);
        approxProd = Number((approxA * approxB).toFixed(1));
      }
      const prodInt = a * bInt;
      const v1 = Number((prodInt / 1000).toFixed(3));
      const v2 = Number((prodInt / 100).toFixed(2));
      const v3 = Number((prodInt / 10).toFixed(1));
      const ans = Number((prodInt / scale).toFixed(3));

      return {
        question: `$${a} \\times ${bStr}$의 값이 얼마인지 어림하여 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: {
            mode: 'box',
            align: 'center',
            lines: [`${v1}     ${v2}     ${v3}`]
          }
        },
        answer: ans,
        solution: `$${a}$${H.josa(a, '을를')} $${approxA}$으로, $${bStr}$${H.josa(bStr, '을를')} $${approxBStr}$${H.josa(approxBStr, '으로')} 어림하면 $${approxA} \\times ${approxBStr} = ${approxProd}$이므로 $${a} \\times ${bStr} = ${ans}$이다.`
      };
    }
  });

  // 묶음 29 (문항 59, 60) - 4단계: 늘어난 후의 고무줄 길이 구하기
  T.push({
    id: 'w53327',
    name: '늘어난 후의 고무줄의 길이 구하기',
    pages: [59, 60],
    level: 4,
    gen(R) {
      const len = R.pick([30, 40, 50, 60, 70, 80, 90, 110, 120]);
      let ratioInt = R.int(15, 65);
      if (ratioInt % 10 === 0) ratioInt += 5;
      const ratioStr = (ratioInt / 100).toFixed(2);
      const added = Number((len * ratioInt / 100).toFixed(2));
      const total = Number((len + added).toFixed(2));
      const item = R.pick(['고무줄', '용수철', '고무 밴드']);
      return {
        question: `길이가 $${len}\\text{ cm}$인 ${item}${H.josa(item, '을를')} 양쪽으로 잡아당겼더니 원래 길이의 $${ratioStr}$만큼이 늘어났습니다. 늘어난 후 ${item}의 길이는 몇 $\\text{cm}$인지 구하세요.`,
        answer: total,
        solution: `늘어난 길이는 $${len} \\times ${ratioStr} = ${added}(\\text{cm})$이므로 늘어난 후 ${item}의 길이는 $${len} + ${added} = ${total}(\\text{cm})$이다.`
      };
    }
  });

  return {
    unit: 'w533',
    types: T,
    make(typeId, seed) {
      const t = T.find((x) => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w533',e)}}
