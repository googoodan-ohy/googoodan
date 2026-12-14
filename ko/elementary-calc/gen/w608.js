// ---- w608
if(!CALLS['w608']){CALLS['w608']=1;try{
REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2) - 4단계: 잘못된 세로셈 고치기 (몫이 0.xx인데 x.x로 잘못 쓴 경우)
  T.push({
    id: 'w60801',
    name: '잘못된 세로셈 바르게 계산하기',
    pages: [1, 2],
    level: 4,
    gen(R) {
      let d, q1, q2, n;
      while (true) {
        d = R.int(3, 15);
        q1 = R.int(1, 9);
        q2 = R.int(1, 9);
        const q = q1 * 10 + q2;
        if (q >= 100) continue;
        n = d * q;
        if (n >= 100 && n < d * 100 && d * q1 >= 10) break;
      }
      const dividend = (n / 100).toFixed(2);
      const wrongQ = q1 + '.' + q2;
      const ans = Number(( (q1 * 10 + q2) / 100 ).toFixed(2));
      const p1 = d * q1;
      const rem1 = Math.floor(n / 10) - p1;
      const bring = rem1 * 10 + (n % 10);
      const p2 = d * q2;
      return {
        question: '계산이 잘못된 곳을 찾아 바르게 계산한 몫을 구하세요.',
        figure: {
          tool: 'drawDecDivCalcE205H',
          input: {
            mode: 'wrongFix',
            d: String(d),
            dividend: dividend,
            wrongQ: wrongQ,
            steps: [
              { text: String(p1), colEnd: 2, line: true },
              { text: String(bring), colEnd: 3 },
              { text: String(p2), colEnd: 3, line: true },
              { text: '0', colEnd: 3 }
            ]
          }
        },
        answer: ans,
        solution: `$${dividend} \\div ${d}$에서 $${Math.floor(n / 10)}$을 $${d}$${H.josa(d, '으로')} 나눌 수 없으므로 몫의 일의 자리에 $0$을 쓰고 소수점을 찍어야 한다. 바르게 계산하면 $${dividend} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 2 (번호 3, 4) - 4단계: 둘레가 같은 두 정다각형의 한 변의 길이
  T.push({
    id: 'w60802',
    name: '둘레가 같은 정다각형의 한 변의 길이',
    pages: [3, 4],
    level: 4,
    gen(R) {
      const shapes = [
        [3, '정삼각형'],
        [4, '정사각형'],
        [5, '정오각형'],
        [6, '정육각형'],
        [8, '정팔각형'],
        [9, '정구각형']
      ];
      let s1, s2, ansInt, periInt, side1Int;
      while (true) {
        const pair = R.sample(shapes, 2);
        s1 = pair[0];
        s2 = pair[1];
        ansInt = R.int(12, 95);
        if (ansInt % 10 === 0) continue;
        periInt = ansInt * s2[0];
        if (periInt % s1[0] === 0) {
          side1Int = periInt / s1[0];
          if (side1Int % 10 !== 0 && side1Int >= 15 && side1Int <= 250) break;
        }
      }
      const obj = R.pick(['액자', '거울', '쟁반', '표지판', '타일', '시계']);
      const unit = R.pick(['m', 'cm']);
      const side1 = Number((side1Int / 100).toFixed(2));
      const peri = Number((periInt / 100).toFixed(2));
      const ans = Number((ansInt / 100).toFixed(2));
      return {
        question: `둘레가 같은 ${s1[1]} 모양의 ${obj}${H.josa(obj, '과와')} ${s2[1]} 모양의 ${obj}${H.josa(obj, '이가')} 있습니다. ${s1[1]} 모양 ${obj}의 한 변의 길이가 $${side1}\\text{ ${unit}}$일 때, ${s2[1]} 모양 ${obj}의 한 변은 몇 $\\text{${unit}}$인지 구하세요.`,
        figure: {
          tool: 'drawPeriGeoE172H',
          input: {
            mode: 'regPoly',
            sides: s2[0],
            sideLabel: '[□] ' + unit,
            fill: R.pick(['초록', '노랑', '파랑', '보라', '분홍'])
          }
        },
        answer: ans,
        solution: `(${s1[1]} 모양 ${obj}의 둘레) $= ${side1} \\times ${s1[0]} = ${peri}(\\text{${unit}})$이므로 ${s2[1]} 모양 ${obj}의 한 변의 길이는 $${peri} \\div ${s2[0]} = ${ans}(\\text{${unit}})$이다.`
      };
    }
  });

  // 묶음 3 (번호 5, 6) - 3단계: <보기>와 같이 100분의 몇으로 고쳐 (소수 두 자리 수)÷(자연수) 계산
  T.push({
    id: 'w60803',
    name: '분수의 나눗셈으로 바꾸어 계산하기 (분모 100)',
    pages: [5, 6],
    level: 3,
    gen(R) {
      let d, qInt, nInt, exD, exQInt, exNInt;
      while (true) {
        d = R.int(2, 9);
        qInt = R.int(1, 4) * 100 + R.int(1, 9); // 101~409
        nInt = d * qInt;
        if (nInt < 1000 && nInt % 10 !== 0) break;
      }
      while (true) {
        exD = R.int(2, 9);
        if (exD === d) continue;
        exQInt = R.int(1, 3) * 100 + R.int(2, 8);
        exNInt = exD * exQInt;
        if (exNInt < 1000 && exNInt % 10 !== 0) break;
      }
      const aStr = (nInt / 100).toFixed(2);
      const qStr = (qInt / 100).toFixed(2);
      const exAStr = (exNInt / 100).toFixed(2);
      const exQStr = (exQInt / 100).toFixed(2);

      const correct = `㉠ $${nInt}$, ㉡ $${qInt}$, ㉢ $${qStr}$`;
      const wrongs = [
        `㉠ $${nInt}$, ㉡ $${qInt}$, ㉢ $${(qInt / 10).toFixed(1)}$`,
        `㉠ $${nInt * 10}$, ㉡ $${qInt}$, ㉢ $${qStr}$`,
        `㉠ $${nInt}$, ㉡ $${qInt * 10}$, ㉢ $${(qInt / 10).toFixed(1)}$`,
        `㉠ $${qInt}$, ㉡ $${nInt}$, ㉢ $${qStr}$`,
        `㉠ $${nInt}$, ㉡ $${qInt + 10}$, ㉢ $${((qInt + 10) / 100).toFixed(2)}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '<보기>와 같이 소수의 나눗셈을 분수의 나눗셈으로 바꾸어 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivBoxE202H',
          input: {
            mode: 'fracExample',
            ex: { a: exAStr, d: exD, den: 100, num: exNInt, q: exQInt, res: exQStr },
            prob: { a: aStr, d: d, den: 100, b1: '㉠', b2: '㉡', b3: '㉢' }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr} \\div ${d} = \\frac{${nInt}}{100} \\div ${d} = \\frac{${nInt} \\div ${d}}{100} = \\frac{${qInt}}{100} = ${qStr}$이므로 ㉠ $${nInt}$, ㉡ $${qInt}$, ㉢ $${qStr}$이다.`
      };
    }
  });

  // 묶음 4 (번호 7, 8) - 4단계: (소수 한 자리 수)÷(자연수) → 몫이 소수 두 자리 수인 문장제
  T.push({
    id: 'w60804',
    name: '소수 나누기 자연수 실생활 문장제',
    pages: [7, 8],
    level: 4,
    gen(R) {
      const templates = [
        { item: '철근', u1: 'm', u2: 'kg', qText: (a, b) => `굵기가 일정한 철근 $${b}\\text{ m}$의 무게가 $${a}\\text{ kg}$이었습니다. 이 철근 $1\\text{ m}$의 무게는 몇 $\\text{kg}$인지 구하세요.` },
        { item: '파이프', u1: 'm', u2: 'kg', qText: (a, b) => `굵기가 일정한 파이프 $${b}\\text{ m}$의 무게가 $${a}\\text{ kg}$입니다. 이 파이프 $1\\text{ m}$의 무게는 몇 $\\text{kg}$인지 구하세요.` },
        { item: '주스', u1: '개', u2: 'L', qText: (a, b) => `주스 $${a}\\text{ L}$를 병 $${b}$개에 똑같이 나누어 담으려고 합니다. 병 한 개에 담을 수 있는 주스는 몇 $\\text{L}$인지 구하세요.` },
        { item: '우유', u1: '개', u2: 'L', qText: (a, b) => `우유 $${a}\\text{ L}$를 컵 $${b}$개에 똑같이 나누어 담으려고 합니다. 컵 한 개에 담을 수 있는 우유는 몇 $\\text{L}$인지 구하세요.` },
        { item: '리본', u1: '명', u2: 'm', qText: (a, b) => `길이가 $${a}\\text{ m}$인 리본을 $${b}$명에게 똑같이 나누어 주려고 합니다. 한 명이 가질 수 있는 리본은 몇 $\\text{m}$인지 구하세요.` },
        { item: '밀가루', u1: '봉지', u2: 'kg', qText: (a, b) => `밀가루 $${a}\\text{ kg}$을 $${b}$봉지에 똑같이 나누어 담으려고 합니다. 한 봉지에 담을 수 있는 밀가루는 몇 $\\text{kg}$인지 구하세요.` }
      ];
      const tpl = R.pick(templates);
      const b = R.pick([4, 5, 6, 8, 12, 15, 20, 25]);
      let qInt, aInt;
      while (true) {
        qInt = R.int(105, 495);
        if (qInt % 10 === 0) continue;
        aInt = b * qInt;
        if (aInt % 10 === 0 && aInt % 100 !== 0) break;
      }
      const a = Number((aInt / 100).toFixed(1));
      const ans = Number((qInt / 100).toFixed(2));
      return {
        question: tpl.qText(a, b),
        figure: {
          tool: 'drawDecDivVisualE202H',
          input: {
            mode: 'tapeDiv',
            parts: Math.min(b, 8),
            totalLabel: `${a} ${tpl.u2}`,
            color: R.pick(['초록', '노랑', '파랑', '주황', '분홍'])
          }
        },
        answer: ans,
        solution: `$${a} \\div ${b} = ${ans}(\\text{${tpl.u2}})$이다.`
      };
    }
  });

  // 묶음 5 (번호 9, 10) - 3단계: 2단계 화살표 연속 나눗셈
  T.push({
    id: 'w60805',
    name: '연속 나눗셈 화살표 빈칸 채우기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      let d1, d2, q2Int, q1Int, startInt;
      while (true) {
        d1 = R.pick([2, 3, 4, 5, 6, 8, 9, 12, 13, 15]);
        d2 = R.pick([2, 3, 4, 5, 6]);
        if (d1 === d2 && d1 > 5) continue;
        q2Int = R.int(102, 598);
        if (q2Int % 10 === 0 || (q2Int % 100 >= 10 && q2Int % 100 < 20)) continue;
        q1Int = q2Int * d2;
        startInt = q1Int * d1;
        if (startInt % 100 !== 0 && startInt < 25000) break;
      }
      const startStr = Number((startInt / 100).toFixed(2)).toString();
      const q1 = Number((q1Int / 100).toFixed(2));
      const q2 = Number((q2Int / 100).toFixed(2));
      return {
        question: '계산 순서에 따라 나누었을 때 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDecDivFlowE199H',
          input: {
            mode: 'arcFlow',
            start: startStr,
            steps: [
              { op: '÷ ' + d1, val: String(q1) },
              { op: '÷ ' + d2, val: '□' }
            ],
            color: R.pick(['초록', '파랑', '보라', '주황'])
          }
        },
        answer: q2,
        solution: `$${startStr} \\div ${d1} = ${q1}$이고, $${q1} \\div ${d2} = ${q2}$이므로 □ 안에 알맞은 수는 $${q2}$이다.`
      };
    }
  });

  // 묶음 6, 18, 19 (번호 11, 12, 35, 36) - 3·4단계 분리:
  // 묶음 6, 18 (번호 11, 12, 35) - 4단계: 몫의 크기 비교
  T.push({
    id: 'w60806',
    name: '소수 나눗셈의 몫의 크기 비교 (4단계)',
    pages: [11, 12, 35],
    level: 4,
    gen(R) {
      let d1, d2, q1Int, q2Int;
      while (true) {
        d1 = R.pick([6, 8, 12, 15, 16, 24, 25, 32]);
        d2 = R.pick([5, 8, 12, 15, 17, 20, 25]);
        if (d1 === d2) continue;
        q1Int = R.int(305, 1495);
        if (q1Int % 10 === 0) continue;
        const diff = R.pick([-35, -20, -15, -10, -5, 5, 10, 15, 20, 35]);
        q2Int = q1Int + diff;
        if (q2Int % 10 === 0 || q2Int <= 100) continue;
        break;
      }
      const a1 = Number(((q1Int * d1) / 100).toFixed(2));
      const a2 = Number(((q2Int * d2) / 100).toFixed(2));
      const q1 = Number((q1Int / 100).toFixed(2));
      const q2 = Number((q2Int / 100).toFixed(2));
      const L = `${a1} \\div ${d1}`;
      const R_expr = `${a2} \\div ${d2}`;
      const sign = q1 > q2 ? '>' : '<';
      const wrongSign = q1 > q2 ? '<' : '>';

      const w1 = `${Number((a1 + 1).toFixed(2))} \\div ${d1}`;
      const w2 = `${Number((a2 + 1).toFixed(2))} \\div ${d2}`;
      const correct = `$${L} ${sign} ${R_expr}$`;
      const wrongs = [
        `$${L} ${wrongSign} ${R_expr}$`,
        `$${L} = ${R_expr}$`,
        `$${w1} = ${R_expr}$`,
        `$${L} = ${w2}$`,
        `$${R_expr} ${sign} ${L}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 나눗셈의 몫의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawDecDivBoxE199H',
          input: {
            mode: 'compare',
            left: `${a1} ÷ ${d1}`,
            right: `${a2} ÷ ${d2}`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${L} = ${q1}$, $${R_expr} = ${q2}$이므로 $${L} ${sign} ${R_expr}$이다.`
      };
    }
  });

  // 묶음 7 (번호 13, 14, 15, 16) - 3단계: (자연수)÷(자연수)를 분모가 10 또는 100인 분수로 고쳐 소수로 나타내기
  T.push({
    id: 'w60807',
    name: '(자연수)÷(자연수)를 분수로 고쳐 소수로 나타내기',
    pages: [13, 14, 15, 16],
    level: 3,
    gen(R) {
      const use10 = R.int(0, 1) === 0;
      let a, b, den, mult, num, dec;
      if (use10) {
        b = R.pick([2, 5]);
        den = 10;
        mult = 10 / b;
        a = R.int(1, 24);
        while (a % b === 0) a = R.int(1, 24);
        num = a * mult;
        dec = (num / 10).toFixed(1);
      } else {
        b = R.pick([4, 20, 25, 50]);
        den = 100;
        mult = 100 / b;
        a = R.int(1, b * 2 - 1);
        while (a % b === 0 || (a * mult) % 10 === 0) a = R.int(1, b * 2 - 1);
        num = a * mult;
        dec = (num / 100).toFixed(2);
      }
      const exA = b === 5 ? 4 : 3;
      const exB = 5;
      const correct = `㉠ $${a}$, ㉡ $${b}$, ㉢ $${num}$, ㉣ $${dec}$`;
      const wrongs = [
        `㉠ $${b}$, ㉡ $${a}$, ㉢ $${num}$, ㉣ $${dec}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${a * 10}$, ㉣ $${(a / 10).toFixed(1)}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${num}$, ㉣ $${(num / (den * 10)).toFixed(use10 ? 2 : 3)}$`,
        `㉠ $${a}$, ㉡ $${den}$, ㉢ $${num}$, ㉣ $${dec}$`,
        `㉠ $${b}$, ㉡ $${a}$, ㉢ $${b * mult}$, ㉣ $${dec}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '<보기>와 같은 방법으로 나눗셈의 몫을 소수로 나타내려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivEstE205H',
          input: {
            mode: 'natDivFrac',
            ex: { a: exA, b: exB, num10: exA * 2, den10: 10, dec: (exA * 0.2).toFixed(1) },
            prob: { a: a, b: b, den10: den }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\div ${b} = \\frac{${a}}{${b}} = \\frac{${num}}{${den}} = ${dec}$이므로 ㉠ $${a}$, ㉡ $${b}$, ㉢ $${num}$, ㉣ $${dec}$이다.`
      };
    }
  });

  // 묶음 8 (번호 17, 18) - 3단계: (자연수)÷(자연수) 세로셈 빈칸 채우기
  T.push({
    id: 'w60808',
    name: '(자연수)÷(자연수) 세로셈 빈칸 채우기',
    pages: [17, 18],
    level: 3,
    gen(R) {
      const pairs = [
        [4, 25], [8, 125], [5, 2], [25, 4], [20, 5]
      ];
      let d, a, qInt, p1, rem1, p2, rem2, p3;
      while (true) {
        d = R.pick([4, 5, 8, 20, 25]);
        a = R.int(3, d * 4 - 1);
        if (a % d === 0) continue;
        if ((a * 100) % d !== 0) continue;
        qInt = (a * 100) / d;
        if (qInt % 10 === 0) continue; // 소수 두 자리
        const q0 = Math.floor(a / d);
        if (q0 === 0) continue; // 정수 부분 1 이상 (18번 꼴)
        p1 = q0 * d;
        rem1 = (a - p1) * 10;
        const q1 = Math.floor(rem1 / d);
        if (q1 === 0) continue;
        p2 = q1 * d;
        rem2 = (rem1 - p2) * 10;
        p3 = rem2;
        if (rem2 > 0) break;
      }
      const qStr = (qInt / 100).toFixed(2);
      const aStr = String(a);
      const cLen = aStr.length;
      const correct = `㉠ $${qStr}$, ㉡ $${p1}$, ㉢ $${p2}$, ㉣ $${p3}$`;
      const wrongs = [
        `㉠ $${(qInt / 10).toFixed(1)}$, ㉡ $${p1}$, ㉢ $${p2}$, ㉣ $${p3}$`,
        `㉠ $${qStr}$, ㉡ $${p2}$, ㉢ $${p1}$, ㉣ $${p3}$`,
        `㉠ $${qStr}$, ㉡ $${p1}$, ㉢ $${rem1}$, ㉣ $${p2}$`,
        `㉠ $${(qInt / 1000).toFixed(3)}$, ㉡ $${p1}$, ㉢ $${p2}$, ㉣ $${p3}$`,
        `㉠ $${qStr}$, ㉡ $${p1 * 10}$, ㉢ $${p2}$, ㉣ $${p3}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세로셈의 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivCalcE205H',
          input: {
            mode: 'fillLongDiv',
            d: String(d),
            dividend: aStr,
            extraCols: 2,
            qBox: '㉠',
            rows: [
              { box: '㉡', colStart: 0, colSpan: cLen, line: true },
              { text: String(rem1), colEnd: cLen + 1 },
              { box: '㉢', colStart: cLen - 1, colSpan: 2, line: true },
              { text: String(rem2), colEnd: cLen + 2 },
              { box: '㉣', colStart: cLen, colSpan: 2, line: true },
              { text: '0', colEnd: cLen + 2 }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\div ${d} = ${qStr}$이므로 세로셈의 빈칸에 들어갈 수는 차례로 ㉠ $${qStr}$, ㉡ $${p1}$, ㉢ $${p2}$, ㉣ $${p3}$이다.`
      };
    }
  });

  // 묶음 9 (번호 19, 20) - 2단계: 1단계 화살표 (자연수)÷(자연수)=(소수 한 자리 수)
  T.push({
    id: 'w60809',
    name: '(자연수)÷(자연수)의 몫을 소수로 구하기 (화살표)',
    pages: [19, 20],
    level: 2,
    gen(R) {
      const d = R.pick([2, 4, 5, 8, 10, 15, 20, 25]);
      let a, q10;
      while (true) {
        q10 = R.int(12, 198);
        if (q10 % 10 === 0) continue;
        if ((q10 * d) % 10 === 0) {
          a = (q10 * d) / 10;
          if (a >= 3 && a <= 199) break;
        }
      }
      const ans = Number((q10 / 10).toFixed(1));
      return {
        question: '빈칸에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDecMulFlowE189H',
          input: {
            mode: 'flow',
            start: String(a),
            steps: [{ op: '÷ ' + d, val: '□' }],
            color: R.pick(['파랑', '보라', '초록', '주황']),
            rounded: true
          }
        },
        answer: ans,
        solution: `$${a} \\div ${d} = ${ans}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 묶음 10 (번호 21, 22, 23, 24) - 4단계: (자연수)÷(자연수) = (소수) 자동차 연비 문장제
  T.push({
    id: 'w60810',
    name: '자동차가 1 L 또는 1 kWh로 갈 수 있는 거리',
    pages: [21, 22, 23, 24],
    level: 4,
    gen(R) {
      const isElec = R.int(0, 1) === 0;
      const d = R.pick([2, 4, 5, 8, 12, 15, 16, 20, 25]);
      let a, qInt;
      while (true) {
        a = R.int(15, 290);
        if (a % d === 0) continue;
        if ((a * 100) % d === 0) {
          qInt = (a * 100) / d;
          if (qInt >= 250 && qInt <= 3500) break;
        }
      }
      const ans = Number((qInt / 100).toFixed(2));
      const qText = isElec
        ? `$${d}\\text{ kWh}$의 충전으로 $${a}\\text{ km}$를 가는 전기 자동차가 있습니다. 이 전기 자동차는 $1\\text{ kWh}$의 충전으로 몇 $\\text{km}$를 갈 수 있는지 구하세요.`
        : `휘발유 $${d}\\text{ L}$로 $${a}\\text{ km}$를 가는 자동차가 있습니다. 이 자동차가 휘발유 $1\\text{ L}$로 갈 수 있는 거리는 몇 $\\text{km}$인지 구하세요.`;
      return {
        question: qText,
        figure: {
          tool: 'drawDecDivSceneE202H',
          input: {
            mode: 'car',
            color: R.pick(['파랑', '초록', '노랑', '주황', '빨강'])
          }
        },
        answer: ans,
        solution: `$${a} \\div ${d} = ${ans}(\\text{km})$이다.`
      };
    }
  });

  // 묶음 11 (번호 25, 26) - 3단계: 나누어떨어지도록 (자연수)÷(자연수) 세로로 계산하여 몫 구하기
  T.push({
    id: 'w60811',
    name: '나누어떨어지도록 세로로 계산하여 몫 구하기',
    pages: [25, 26],
    level: 3,
    gen(R) {
      const d = R.pick([4, 8, 12, 16, 20, 24, 25, 40]);
      let a, qVal;
      while (true) {
        a = R.int(3, 95);
        if (a % d === 0) continue;
        if ((a * 1000) % d === 0 && (a * 10) % d !== 0) {
          qVal = a / d;
          break;
        }
      }
      const ans = Number(qVal.toFixed(3));
      return {
        question: '나누어떨어지도록 세로로 계산하여 몫을 소수로 구하세요.',
        figure: {
          tool: 'drawDecLongDivE202H',
          input: {
            mode: 'simple',
            d: d,
            dividend: String(a)
          }
        },
        answer: ans,
        solution: `$${a} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 12 (번호 27, 28) - 3단계: <보기>와 같이 분모가 10인 분수의 나눗셈으로 고쳐 계산하기
  T.push({
    id: 'w60812',
    name: '분수의 나눗셈으로 바꾸어 계산하기 (분모 10)',
    pages: [27, 28],
    level: 3,
    gen(R) {
      let d, qInt, nInt, exD, exQInt, exNInt;
      while (true) {
        d = R.int(2, 9);
        qInt = R.int(11, 49);
        if (qInt % 10 === 0) continue;
        nInt = d * qInt;
        if (nInt < 200) break;
      }
      while (true) {
        exD = R.int(2, 9);
        if (exD === d) continue;
        exQInt = R.int(12, 39);
        if (exQInt % 10 === 0) continue;
        exNInt = exD * exQInt;
        if (exNInt < 200) break;
      }
      const aStr = (nInt / 10).toFixed(1);
      const qStr = (qInt / 10).toFixed(1);
      const exAStr = (exNInt / 10).toFixed(1);
      const exQStr = (exQInt / 10).toFixed(1);

      const correct = `㉠ $${nInt}$, ㉡ $${qInt}$, ㉢ $${qStr}$`;
      const wrongs = [
        `㉠ $${nInt}$, ㉡ $${qInt}$, ㉢ $${(qInt / 100).toFixed(2)}$`,
        `㉠ $${nInt * 10}$, ㉡ $${qInt}$, ㉢ $${qStr}$`,
        `㉠ $${qInt}$, ㉡ $${nInt}$, ㉢ $${qStr}$`,
        `㉠ $${nInt}$, ㉡ $${qInt * 10}$, ㉢ $${qInt}$`,
        `㉠ $${nInt}$, ㉡ $${qInt + 2}$, ㉢ $${((qInt + 2) / 10).toFixed(1)}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '<보기>와 같은 방법으로 계산하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivBoxE202H',
          input: {
            mode: 'fracExample',
            ex: { a: exAStr, d: exD, den: 10, num: exNInt, q: exQInt, res: exQStr },
            prob: { a: aStr, d: d, den: 10, b1: '㉠', b2: '㉡', b3: '㉢' }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr} \\div ${d} = \\frac{${nInt}}{10} \\div ${d} = \\frac{${nInt} \\div ${d}}{10} = \\frac{${qInt}}{10} = ${qStr}$이므로 ㉠ $${nInt}$, ㉡ $${qInt}$, ㉢ $${qStr}$이다.`
      };
    }
  });

  // 묶음 13, 14 (번호 29, 30) - 2단계: 몫의 소수 첫째 자리에 0이 있는 (소수 한 자리 수)÷(자연수) 세로셈
  T.push({
    id: 'w60813',
    name: '몫의 소수 첫째 자리에 0이 있는 세로셈',
    pages: [29, 30],
    level: 2,
    gen(R) {
      let d, q0, q2, qInt, nInt;
      while (true) {
        d = R.pick([2, 4, 5, 6, 8, 12, 14, 15, 16, 18]);
        q0 = R.int(1, 9);
        q2 = R.pick([2, 4, 5, 6, 8]);
        qInt = q0 * 100 + q2; // x0y -> x.0y
        nInt = d * qInt;
        if (nInt % 10 === 0 && nInt % 100 !== 0) break;
      }
      const dividend = (nInt / 100).toFixed(1);
      const ans = Number((qInt / 100).toFixed(2));
      return {
        question: '나눗셈의 몫을 구하세요.',
        figure: {
          tool: 'drawDecLongDivE202H',
          input: {
            mode: 'simple',
            d: d,
            dividend: dividend
          }
        },
        answer: ans,
        solution: `$${dividend} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 15 (번호 31) - 2단계: 몫이 1보다 작은 (소수 두 자리 수)÷(자연수) 세로셈 (2단계)
  T.push({
    id: 'w60814',
    name: '몫이 1보다 작은 (소수 두 자리 수)÷(자연수) (2단계)',
    pages: [31],
    level: 2,
    gen(R) {
      let d, qInt, nInt;
      while (true) {
        d = R.int(3, 9);
        qInt = R.int(12, 89);
        if (qInt % 10 === 0) continue;
        nInt = d * qInt;
        if (nInt >= 100 && nInt < d * 100 && nInt % 10 !== 0) break;
      }
      const dividend = (nInt / 100).toFixed(2);
      const ans = Number((qInt / 100).toFixed(2));
      return {
        question: '나눗셈의 몫을 구하세요.',
        figure: {
          tool: 'drawDecLongDivE202H',
          input: {
            mode: 'simple',
            d: d,
            dividend: dividend
          }
        },
        answer: ans,
        solution: `$${dividend} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 16, 30 (번호 32, 57) - 2단계: (소수 한 자리 수)÷(한 자리 자연수) 세로셈
  T.push({
    id: 'w60815',
    name: '(소수 한 자리 수)÷(자연수) 세로셈 (2단계)',
    pages: [32, 57],
    level: 2,
    gen(R) {
      let d, qInt, nInt;
      while (true) {
        d = R.int(2, 9);
        qInt = R.int(2, 39);
        if (qInt % 10 === 0) continue;
        nInt = d * qInt;
        if (nInt >= 12 && nInt % 10 !== 0) break;
      }
      const dividend = (nInt / 10).toFixed(1);
      const ans = Number((qInt / 10).toFixed(1));
      return {
        question: '나눗셈의 몫을 구하세요.',
        figure: {
          tool: 'drawDecLongDivE202H',
          input: {
            mode: 'simple',
            d: d,
            dividend: dividend
          }
        },
        answer: ans,
        solution: `$${dividend} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 17 (번호 33, 34) - 3단계: 몫을 분수로 나타내어 소수로 고칠 때 잘못 계산한 식 찾기
  T.push({
    id: 'w60816',
    name: '몫을 분수로 나타내어 소수로 계산할 때 잘못된 식 찾기',
    pages: [33, 34],
    level: 3,
    gen(R) {
      const makeRight = () => {
        const b = R.pick([2, 4, 5, 20, 25, 50]);
        const den = (b === 2 || b === 5 || (b >= 20 && R.int(0, 1) === 0)) ? (b <= 5 ? 10 : 100) : 100;
        const mult = den / b;
        let a = R.int(1, b - 1);
        while ((a * mult) % 10 === 0 && den === 100) a = R.int(1, b - 1);
        const num = a * mult;
        const dec = den === 10 ? (num / 10).toFixed(1) : (num / 100).toFixed(2);
        return { key: `${a}_${b}`, tex: `$${a} \\div ${b} = \\frac{${a}}{${b}} = \\frac{${num}}{${den}} = ${dec}$`, box: `${a} ÷ ${b} = F(${a},${b}) = F(${num},${den}) = ${dec}`, a, b };
      };
      const rights = [];
      const seen = new Set();
      while (rights.length < 4) {
        const r = makeRight();
        if (!seen.has(r.key)) {
          seen.add(r.key);
          rights.push(r);
        }
      }
      // 잘못된 식: 분자와 분모를 바꾸어 계산한 식 (원본 33, 34번과 동일한 오류)
      const wPairs = [
        [1, 4, 10, 40, '4'],
        [2, 5, 10, 25, '2.5'],
        [1, 2, 10, 20, '2'],
        [3, 5, 10, 15, '1.5'],
        [2, 4, 10, 20, '2'],
        [4, 5, 10, 12, '1.2'],
        [1, 5, 10, 50, '5'],
        [3, 4, 100, 133, '1.33']
      ];
      const wp = R.pick(wPairs.slice(0, 7));
      const wa = wp[0], wb = wp[1], wden = wp[2], wnum = wp[3], wdec = wp[4];
      const wrongTex = `$${wa} \\div ${wb} = \\frac{${wb}}{${wa}} = \\frac{${wnum}}{${wden}} = ${wdec}$`;
      const wrongBox = `${wa} ÷ ${wb} = F(${wb},${wa}) = F(${wnum},${wden}) = ${wdec}`;
      const trueDec = Number((wa / wb).toFixed(2));

      const ch = H.choices(R, wrongTex, rights.map(x => x.tex));
      return {
        question: '나눗셈의 몫을 분수로 나타내어 소수로 계산한 식입니다. 잘못 계산한 것을 고르세요.',
        figure: {
          tool: 'drawPercentDiagE212H',
          input: {
            mode: 'methodBox',
            lines: [wrongBox, rights[0].box],
            boxed: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${wa} \\div ${wb}$를 분수로 나타내면 $\\frac{${wa}}{${wb}}$이므로 바르게 계산하면 $${wa} \\div ${wb} = \\frac{${wa}}{${wb}} = ${trueDec}$이다.`
      };
    }
  });

  // 묶음 19 (번호 36) - 3단계: 몫이 1보다 작은 두 나눗셈의 크기 비교
  T.push({
    id: 'w60817',
    name: '몫이 1보다 작은 소수 나눗셈의 크기 비교 (3단계)',
    pages: [36],
    level: 3,
    gen(R) {
      let d1, d2, q1Int, q2Int;
      while (true) {
        d1 = R.pick([5, 8, 12, 16, 20, 25]);
        d2 = R.pick([4, 5, 8, 10, 15, 20, 25]);
        if (d1 === d2) continue;
        q1Int = R.int(45, 96);
        if (q1Int % 10 === 0) continue;
        const diff = R.pick([-8, -5, -4, -2, -1, 1, 2, 4, 5, 8]);
        q2Int = q1Int + diff;
        if (q2Int % 10 === 0 || q2Int >= 100 || q2Int < 20) continue;
        if ((q1Int * d1) % 10 === 0 && (q2Int * d2) % 10 === 0) break;
      }
      const a1 = Number(((q1Int * d1) / 100).toFixed(1));
      const a2 = Number(((q2Int * d2) / 100).toFixed(1));
      const q1 = Number((q1Int / 100).toFixed(2));
      const q2 = Number((q2Int / 100).toFixed(2));
      const L = `${a1} \\div ${d1}`;
      const R_expr = `${a2} \\div ${d2}`;
      const sign = q1 > q2 ? '>' : '<';
      const wrongSign = q1 > q2 ? '<' : '>';

      const w1 = `${Number((a1 + 0.5).toFixed(1))} \\div ${d1}`;
      const w2 = `${Number((a2 + 0.5).toFixed(1))} \\div ${d2}`;
      const correct = `$${L} ${sign} ${R_expr}$`;
      const wrongs = [
        `$${L} ${wrongSign} ${R_expr}$`,
        `$${L} = ${R_expr}$`,
        `$${w1} = ${R_expr}$`,
        `$${L} = ${w2}$`,
        `$${R_expr} ${sign} ${L}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 나눗셈의 몫의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawDecDivBoxE199H',
          input: {
            mode: 'compare',
            left: `${a1} ÷ ${d1}`,
            right: `${a2} ÷ ${d2}`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${L} = ${q1}$, $${R_expr} = ${q2}$이므로 $${L} ${sign} ${R_expr}$이다.`
      };
    }
  });

  // 묶음 20, 25 (번호 37, 38, 48, 49) - 4단계: (자연수)÷(자연수) 4개의 몫이 큰 것부터 차례로 나열하기
  T.push({
    id: 'w60818',
    name: '(자연수)÷(자연수)의 몫의 크기 순서대로 나열하기',
    pages: [37, 38, 48, 49],
    level: 4,
    gen(R) {
      const pool = [
        { a: 12, b: 8, q: 1.5 },
        { a: 9, b: 6, q: 1.5 },
        { a: 3, b: 2, q: 1.5 },
        { a: 7, b: 5, q: 1.4 },
        { a: 14, b: 10, q: 1.4 },
        { a: 5, b: 2, q: 2.5 },
        { a: 20, b: 8, q: 2.5 },
        { a: 13, b: 5, q: 2.6 },
        { a: 11, b: 4, q: 2.75 },
        { a: 13, b: 4, q: 3.25 },
        { a: 21, b: 6, q: 3.5 },
        { a: 15, b: 4, q: 3.75 },
        { a: 18, b: 5, q: 3.6 },
        { a: 9, b: 4, q: 2.25 },
        { a: 17, b: 5, q: 3.4 },
        { a: 19, b: 4, q: 4.75 }
      ];
      let picked;
      while (true) {
        picked = R.sample(pool, 4);
        const qs = new Set(picked.map(x => x.q));
        if (qs.size === 4) break;
      }
      const labels = ['가', '나', '다', '라'];
      const items = picked.map((x, i) => ({ label: labels[i], a: x.a, b: x.b, q: x.q }));
      const sorted = items.slice().sort((u, v) => v.q - u.q);
      const ord = sorted.map(x => x.label);
      const correct = `${ord[0]}, ${ord[1]}, ${ord[2]}, ${ord[3]}`;
      const wrongs = [
        `${ord[0]}, ${ord[2]}, ${ord[1]}, ${ord[3]}`,
        `${ord[1]}, ${ord[0]}, ${ord[2]}, ${ord[3]}`,
        `${ord[0]}, ${ord[1]}, ${ord[3]}, ${ord[2]}`,
        `${ord[3]}, ${ord[2]}, ${ord[1]}, ${ord[0]}`,
        `${ord[1]}, ${ord[2]}, ${ord[0]}, ${ord[3]}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '나눗셈의 몫이 큰 것부터 차례로 기호를 바르게 나열한 것을 고르세요.',
        figure: {
          tool: 'drawDecDivBoxE202H',
          input: {
            mode: 'box',
            cols: 2,
            align: 'left',
            lines: items.map(x => `${x.label}. ${x.a} ÷ ${x.b}`)
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `가: $${items[0].a} \\div ${items[0].b} = ${items[0].q}$, 나: $${items[1].a} \\div ${items[1].b} = ${items[1].q}$, 다: $${items[2].a} \\div ${items[2].b} = ${items[2].q}$, 라: $${items[3].a} \\div ${items[3].b} = ${items[3].q}$이므로 몫이 큰 것부터 차례로 쓰면 ${correct}이다.`
      };
    }
  });

  // 묶음 21 (번호 39, 40) - 3단계: 직사각형을 똑같이 나누었을 때 색칠한 한 칸의 넓이
  T.push({
    id: 'w60819',
    name: '등분한 직사각형에서 색칠한 부분의 넓이 구하기',
    pages: [39, 40],
    level: 3,
    gen(R) {
      const parts = R.int(3, 8);
      let qInt, areaInt;
      while (true) {
        qInt = R.int(35, 195);
        if (qInt % 10 === 0) continue;
        areaInt = parts * qInt;
        if (areaInt >= 150 && areaInt < 1200) break;
      }
      const area = Number((areaInt / 100).toFixed(2));
      const ans = Number((qInt / 100).toFixed(2));
      const unit = R.pick(['m²', 'cm²']);
      const texUnit = unit === 'm²' ? '\\text{m}^2' : '\\text{cm}^2';
      return {
        question: `넓이가 $${area}${texUnit}$인 직사각형을 똑같이 $${parts}$등분 하였습니다. 색칠한 부분의 넓이는 몇 $${texUnit}$인지 구하세요.`,
        figure: {
          tool: 'drawDivVisualE197H',
          input: {
            mode: 'barDiv',
            den: parts,
            shaded: 1,
            eq: `${area} ÷ ${parts} = □`,
            endLabel: String(area),
            color: R.pick(['초록', '보라', '파랑', '주황', '분홍'])
          }
        },
        answer: ans,
        solution: `색칠한 부분의 넓이는 전체 넓이를 $${parts}$${H.josa(parts, '으로')} 나눈 것과 같으므로 $${area} \\div ${parts} = ${ans}(${texUnit})$이다.`
      };
    }
  });

  // 묶음 22, 27 (번호 41, 42, 52, 53) - 3단계: 자연수의 나눗셈을 이용하여 1/10배 또는 1/100배인 소수의 나눗셈 계산
  T.push({
    id: 'w60820',
    name: '자연수의 나눗셈을 이용하여 소수의 나눗셈 계산하기',
    pages: [41, 42, 52, 53],
    level: 3,
    gen(R) {
      const is100 = R.int(0, 1) === 0;
      const d = R.int(2, 9);
      let qNat, aNat;
      while (true) {
        qNat = R.int(121, 899);
        if (qNat % 10 === 0) continue;
        aNat = qNat * d;
        if (aNat >= 300 && aNat <= 6000) break;
      }
      const scale = is100 ? '1/100' : '1/10';
      const decA = is100 ? Number((aNat / 100).toFixed(2)) : Number((aNat / 10).toFixed(1));
      const ans = is100 ? Number((qNat / 100).toFixed(2)) : Number((qNat / 10).toFixed(1));
      const fracTex = is100 ? '\\frac{1}{100}' : '\\frac{1}{10}';
      return {
        question: `자연수의 나눗셈 $${aNat} \\div ${d} = ${qNat}$${H.josa(qNat, '을를')} 이용하여 $${decA} \\div ${d}$을 계산할 때, □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawDecDivCalcE205H',
          input: {
            mode: 'scaleDown',
            topEq: `${aNat} ÷ ${d} = ${qNat}`,
            botLhs: `${decA} ÷ ${d}`,
            botRhs: '□',
            scale: scale
          }
        },
        answer: ans,
        solution: `나누어지는 수가 $${fracTex}$배가 되면 몫도 $${fracTex}$배가 되므로 $${decA} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 23 (번호 43, 44) - 4단계: 3회 기록 표를 보고 소수 나눗셈으로 평균 구하기
  T.push({
    id: 'w60821',
    name: '표를 보고 기록의 평균 구하기',
    pages: [43, 44],
    level: 4,
    gen(R) {
      const name = R.pick(['민성', '태준', '서연', '지호', '하은', '도윤', '수아', '시우']);
      const avgInt = R.int(1120, 1680);
      const d1 = R.int(-65, -15);
      const d2 = R.int(15, 65);
      const d3 = -(d1 + d2);
      const r1Int = avgInt + d1;
      const r2Int = avgInt + d2;
      const r3Int = avgInt + d3;
      if (r1Int % 10 === 0 || r2Int % 10 === 0 || r3Int % 10 === 0 || avgInt % 10 === 0) {
        return this.gen(R);
      }
      const r1 = (r1Int / 100).toFixed(2);
      const r2 = (r2Int / 100).toFixed(2);
      const r3 = (r3Int / 100).toFixed(2);
      const sum = ((avgInt * 3) / 100).toFixed(2);
      const ans = Number((avgInt / 100).toFixed(2));
      const event = R.pick(['50 m 달리기', '100 m 달리기', '왕복달리기', '장애물 달리기']);
      return {
        question: `${name}이의 ${event} 기록을 조사한 표입니다. ${name}이의 ${event} 기록의 평균은 몇 초인지 구하세요.`,
        figure: {
          tool: 'drawDivBoxE160H',
          input: {
            mode: 'table',
            headers: ['회', '1회', '2회', '3회'],
            rows: [['기록(초)', r1, r2, r3]],
            headerColor: R.pick(['초록', '파랑', '노랑', '보라'])
          }
        },
        answer: ans,
        solution: `$3$회 기록의 합은 $${r1} + ${r2} + ${r3} = ${sum}$(초)이므로 평균은 $${sum} \\div 3 = ${ans}$(초)이다.`
      };
    }
  });

  // 묶음 24 (번호 45, 46) - 3단계: (자연수)÷(두 자리 자연수)의 몫을 소수로 구하기
  T.push({
    id: 'w60822',
    name: '(자연수)÷(두 자리 자연수)의 몫을 소수로 구하기',
    pages: [45, 46],
    level: 3,
    gen(R) {
      const d = R.pick([12, 15, 16, 20, 24, 25, 32, 40]);
      let a, qVal;
      while (true) {
        a = R.int(35, 380);
        if (a % d === 0) continue;
        if ((a * 100) % d === 0) {
          qVal = a / d;
          if (qVal >= 1.5 && qVal <= 15) break;
        }
      }
      const ans = Number(qVal.toFixed(2));
      return {
        question: '나눗셈의 몫을 소수로 구하세요.',
        figure: {
          tool: 'drawDecLongDivE202H',
          input: {
            mode: 'simple',
            d: d,
            dividend: String(a)
          }
        },
        answer: ans,
        solution: `$${a} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 24-2, 29 (번호 47, 56) - 3단계: 몫이 1보다 작은 (소수 두 자리 수)÷(자연수) 세로셈 (3단계)
  T.push({
    id: 'w60823',
    name: '몫이 1보다 작은 (소수 두 자리 수)÷(자연수) (3단계)',
    pages: [47, 56],
    level: 3,
    gen(R) {
      let d = R.int(4, 16); if (d === 10) d = 11;
      let qInt, nInt;
      while (true) {
        qInt = R.int(15, 89);
        if (qInt % 10 === 0) continue;
        nInt = d * qInt;
        if (nInt >= 100 && nInt < d * 100 && nInt % 10 !== 0) break;
      }
      const dividend = (nInt / 100).toFixed(2);
      const ans = Number((qInt / 100).toFixed(2));
      return {
        question: '나눗셈의 몫을 구하세요.',
        figure: {
          tool: 'drawDecLongDivE202H',
          input: {
            mode: 'simple',
            d: d,
            dividend: dividend
          }
        },
        answer: ans,
        solution: `$${dividend} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  // 묶음 26 (번호 50, 51) - 3단계: 어림셈한 몫을 구하고 소수점 위치를 바르게 나타낸 식 고르기
  T.push({
    id: 'w60824',
    name: '어림셈을 이용하여 몫의 소수점 위치 찾기',
    pages: [50, 51],
    level: 3,
    gen(R) {
      let d, estQ, qInt, nInt, estA;
      while (true) {
        d = R.int(3, 9);
        estQ = R.int(6, 18);
        estA = d * estQ;
        const offset = R.pick([-2, -1, 1, 2]);
        qInt = estQ * 100 + offset * 10 + R.pick([2, 4, 5, 6, 8]);
        nInt = d * qInt;
        if (nInt % 10 === 0 && nInt % 100 !== 0) {
          const realA = nInt / 100;
          if (Math.abs(realA - estA) <= 0.8) break;
        }
      }
      const aStr = (nInt / 100).toFixed(1);
      const trueQ = (qInt / 100).toFixed(2);
      const wrongQ = (qInt / 10).toFixed(1);
      const gaTrue = R.int(0, 1) === 0;
      const gaEq = `${aStr} ÷ ${d} = ${gaTrue ? trueQ : wrongQ}`;
      const naEq = `${aStr} ÷ ${d} = ${gaTrue ? wrongQ : trueQ}`;
      const ansSym = gaTrue ? '가' : '나';
      const wrongSym = gaTrue ? '나' : '가';

      const correct = `㉠ $${estQ}$, 기호 ${ansSym}`;
      const wrongs = [
        `㉠ $${estQ}$, 기호 ${wrongSym}`,
        `㉠ $${estQ * 10}$, 기호 ${ansSym}`,
        `㉠ $${estQ * 10}$, 기호 ${wrongSym}`,
        `㉠ $${estQ + 1}$, 기호 ${wrongSym}`,
        `㉠ $${estQ - 1}$, 기호 ${wrongSym}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '어림셈한 몫 ㉠과 몫의 소수점 위치를 바르게 나타낸 식의 기호를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecDivEstE205H',
          input: {
            mode: 'estAndChoices',
            expr: `${aStr} ÷ ${d}`,
            estExpr: `${estA} ÷ ${d}`,
            blank: '㉠',
            choices: [`가. ${gaEq}`, `나. ${naEq}`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${aStr}$을 $${estA}$${H.josa(estA, '으로')} 어림하면 $${estA} \\div ${d} = ${estQ}$이므로 몫은 $${estQ}$쯤이다. 따라서 $${aStr} \\div ${d} = ${trueQ}$(${ansSym})이다.`
      };
    }
  });

  // 묶음 28 (번호 54, 55) - 3단계: (소수 한 자리 수)÷(한 자리 자연수) 가로셈 (3단계)
  T.push({
    id: 'w60825',
    name: '(소수 한 자리 수)÷(자연수) 가로셈 (3단계)',
    pages: [54, 55],
    level: 3,
    gen(R) {
      let d, qInt, nInt;
      while (true) {
        d = R.int(3, 9);
        qInt = R.int(22, 98);
        if (qInt % 10 === 0) continue;
        nInt = d * qInt;
        if (nInt % 10 !== 0 && nInt >= 100) break;
      }
      const aStr = (nInt / 10).toFixed(1);
      const ans = Number((qInt / 10).toFixed(1));
      return {
        question: '나눗셈의 몫을 구하세요.',
        figure: {
          tool: 'drawDecDivBoxE202H',
          input: {
            mode: 'box',
            align: 'center',
            lines: [`${aStr} ÷ ${d}`]
          }
        },
        answer: ans,
        solution: `$${aStr} \\div ${d} = ${ans}$이다.`
      };
    }
  });

  return {
    unit: 'w608',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w608',e)}}
