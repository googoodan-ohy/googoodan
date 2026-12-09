// ---- w622
if(!CALLS['w622']){CALLS['w622']=1;try{
/**
 * drawRhombusw622(input)
 * 한 대각선의 길이가 표시된 마름모를 그린다.
 * 필드: diag1(위쪽 반대각선·전체 대각선 길이 문자열, 예: "7.2 cm")
 * 예시: { "diag1": "7.2 cm" }
 */
function drawRhombusw622(input) {
  const label = String((input && input.diag1) || '7.2 cm');
  const W = 260, H = 175;
  const cx = 135, cy = 92, rx = 74, ry = 54;
  const topY = cy - ry, botY = cy + ry, leftX = cx - rx, rightX = cx + rx;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return [
    '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">',
    '<polygon points="' + cx + ',' + topY + ' ' + rightX + ',' + cy + ' ' + cx + ',' + botY + ' ' + leftX + ',' + cy + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="2.2" stroke-linejoin="round"/>',
    '<line x1="' + cx + '" y1="' + topY + '" x2="' + cx + '" y2="' + botY + '" stroke="#1B3A5B" stroke-width="1.5" stroke-dasharray="4 3"/>',
    '<line x1="' + leftX + '" y1="' + cy + '" x2="' + rightX + '" y2="' + cy + '" stroke="#1B3A5B" stroke-width="1.5" stroke-dasharray="4 3"/>',
    '<polyline points="' + (cx - 10) + ',' + cy + ' ' + (cx - 10) + ',' + (cy - 10) + ' ' + cx + ',' + (cy - 10) + '" fill="none" stroke="#176E5C" stroke-width="1.4"/>',
    '<path d="M ' + cx + ' ' + topY + ' Q ' + (cx - 24) + ' ' + ((topY + botY) / 2) + ' ' + cx + ' ' + botY + '" fill="none" stroke="#ED764B" stroke-width="1.6" stroke-dasharray="3 3"/>',
    '<text x="' + (cx - 26) + '" y="' + (topY - 6) + '" font-family="sans-serif" font-size="16" font-weight="600" fill="#1B3A5B" text-anchor="end">' + esc(label) + '</text>',
    '</svg>'
  ].join('');
}

const NEW_TOOLS = {
  drawRhombusw622: drawRhombusw622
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
  const f1 = (n) => (n / 10).toFixed(1).replace(/\.0$/, '');
  const f2 = (n) => (n / 100).toFixed(2).replace(/0$/, '').replace(/\.$/, '');
  const f1s = (n) => (n / 10).toFixed(1);
  const f2s = (n) => (n / 100).toFixed(2);

  // 묶음 1 (문항 1, 4단계): 시간과 분을 소수로 고쳐 1시간 동안 이동한 거리 구하기
  T.push({
    id: 'w62201',
    name: '1시간 동안 달린 거리 구하기 (시간·분 → 소수)',
    pages: [1],
    level: 4,
    gen(R) {
      const vehicles = ['자동차', '기차', '버스', '고속버스', '오토바이', '자전거'];
      const v = R.pick(vehicles);
      const timePairs = [
        [1, 12, 12], [1, 15, 12.5], [1, 24, 14], [1, 30, 15], [1, 36, 16], [1, 45, 17.5], [1, 48, 18],
        [2, 12, 22], [2, 15, 22.5], [2, 24, 24], [2, 30, 25], [2, 36, 26], [2, 48, 28],
        [3, 12, 32], [3, 24, 34], [3, 30, 35], [3, 36, 36]
      ];
      let hr, min, t10, speed, dist;
      while (true) {
        const p = R.pick(timePairs);
        hr = p[0]; min = p[1]; t10 = p[2];
        speed = R.int(16, 88);
        const prod = speed * t10;
        if (prod % 10 === 0) {
          dist = prod / 10;
          break;
        }
      }
      const tStr = f2(Math.round(t10 * 10));
      const question = `${v}${H.josa(v, '이가')} $${hr}$시간 $${min}$분 동안 $${dist}\\text{ km}$를 달렸습니다. 이 ${v}${H.josa(v, '이가')} 일정한 빠르기로 달렸다면 $1$시간 동안 달린 거리는 몇 $\\text{km}$인지 구하세요.`;
      const solution = `$${hr}$시간 $${min}$분은 $${tStr}$시간이므로 $1$시간 동안 달린 거리는 $${dist} \\div ${tStr} = ${speed}(\\text{km})$이다.`;
      return { question, answer: speed, solution };
    }
  });

  // 묶음 2 (문항 2, 4단계): 양초가 타는 데 걸리는 시간 (cm와 mm 단위 변환 + 소수의 나눗셈)
  T.push({
    id: 'w62202',
    name: '양초가 타서 일정한 길이가 되는 시간 구하기',
    pages: [2],
    level: 4,
    gen(R) {
      const rateMm = R.int(12, 48); // 1.2 mm ~ 4.8 mm
      const mins = R.int(15, 65);
      const burnedMm = rateMm * mins; // 0.1mm 단위
      if (burnedMm % 10 !== 0) {
        // 1mm 단위가 되도록 조정
      }
      let r10, m, b100;
      while (true) {
        r10 = R.int(12, 45);
        if (r10 % 10 === 0) continue;
        m = R.int(15, 65);
        b100 = r10 * m; // 0.01 cm 단위
        if (b100 % 10 === 0) break;
      }
      const burnedCm10 = b100 / 10; // 0.1 cm 단위
      const remCm10 = R.int(62, 185);
      const initCm10 = remCm10 + burnedCm10;
      const initStr = f1s(initCm10);
      const remStr = f1s(remCm10);
      const rateMmStr = f1s(r10);
      const rateCmStr = f2s(r10);
      const burnedCmStr = f1s(burnedCm10);

      const question = `길이가 $${initStr}\\text{ cm}$인 양초가 있습니다. 이 양초는 일정한 빠르기로 $1$분에 $${rateMmStr}\\text{ mm}$가 탑니다. 이 양초에 불을 붙인 지 몇 분 후에 양초의 길이가 $${remStr}\\text{ cm}$가 되는지 구하세요.`;
      const solution = `타야 하는 양초의 길이는 $${initStr} - ${remStr} = ${burnedCmStr}(\\text{cm})$이고 $${rateMmStr}\\text{ mm} = ${rateCmStr}\\text{ cm}$이므로 $${burnedCmStr} \\div ${rateCmStr} = ${m}$(분) 후이다.`;
      return { question, answer: m, solution };
    }
  });

  // 묶음 3 (문항 3, 1단계): 호 화살표 소수의 나눗셈 (소수 한 자리 수 ÷ 소수 한 자리 수 = 자연수)
  T.push({
    id: 'w62203',
    name: '화살표 소수의 나눗셈 - (소수 한 자리 수)÷(소수 한 자리 수)',
    pages: [3],
    level: 1,
    gen(R) {
      let d10, q, a10;
      while (true) {
        d10 = R.int(2, 9);
        q = R.int(3, 19);
        a10 = d10 * q;
        if (a10 % 10 !== 0) break;
      }
      const aStr = f1s(a10);
      const dStr = f1s(d10);
      const color = R.pick(['초록', '주황', '파랑', '보라']);
      const figure = {
        tool: 'drawDecFlowE218H',
        input: {
          mode: 'arc',
          nodes: [aStr, '□'],
          ops: ['÷ ' + dStr],
          color
        }
      };
      const question = `빈칸에 알맞은 수를 쓰세요.`;
      const solution = `$${aStr} \\div ${dStr} = ${a10} \\div ${d10} = ${q}$이다.`;
      return { question, figure, answer: q, solution };
    }
  });

  // 묶음 4, 5, 26 (문항 4, 5, 38, 1단계): 세로셈 (소수 두 자리 수) ÷ (소수 두 자리 수) = 자연수
  T.push({
    id: 'w62204',
    name: '세로셈 - (소수 두 자리 수)÷(소수 두 자리 수)=자연수',
    pages: [4, 5, 38],
    level: 1,
    gen(R) {
      let d100, q, a100;
      while (true) {
        d100 = R.int(12, 395);
        if (d100 % 10 === 0) continue;
        q = R.int(4, 24);
        a100 = d100 * q;
        if (a100 % 10 !== 0 && a100 < 9900) break;
      }
      const dStr = f2s(d100);
      const aStr = f2s(a100);
      const boxed = R.int(0, 1) === 1;
      const figure = {
        tool: 'drawDecLongDivE218H',
        input: { mode: 'simple', d: dStr, dividend: aStr, boxed }
      };
      const question = `나눗셈의 몫을 구하세요.`;
      const solution = `나누는 수와 나누어지는 수의 소수점을 오른쪽으로 두 자리씩 옮겨 계산하면 $${aStr} \\div ${dStr} = ${a100} \\div ${d100} = ${q}$이다.`;
      return { question, figure, answer: q, solution };
    }
  });

  // 묶음 6, 7 (문항 6, 7, 2단계) & 묶음 25 (문항 36, 37, 1단계):
  // 단계가 다르므로 분리한다. 먼저 2단계 (문항 6, 7): 세로셈 (소수 두 자리 수) ÷ (소수 한 자리 수) = 소수 한 자리 수
  T.push({
    id: 'w62205',
    name: '세로셈 - (소수 두 자리 수)÷(소수 한 자리 수)=소수 한 자리 수',
    pages: [6, 7],
    level: 2,
    gen(R) {
      let d10, q10, a100;
      while (true) {
        d10 = R.int(12, 68);
        if (d10 % 10 === 0) continue;
        q10 = R.int(21, 98);
        if (q10 % 10 === 0) continue;
        a100 = d10 * q10;
        if (a100 % 10 !== 0) break;
      }
      const dStr = f1s(d10);
      const aStr = f2s(a100);
      const qVal = Number(f1s(q10));
      const figure = {
        tool: 'drawDecLongDivE215H',
        input: { mode: 'simple', d: dStr, dividend: aStr }
      };
      const question = `나눗셈의 몫을 구하세요.`;
      const solution = `소수점을 오른쪽으로 한 자리씩 옮겨 계산하면 $${aStr} \\div ${dStr} = ${f1s(a100)} \\div ${d10} = ${qVal}$이다.`;
      return { question, figure, answer: qVal, solution };
    }
  });

  // 묶음 8 (문항 8, 9, 3단계): 두 나눗셈의 몫의 크기 비교 (상자 안 몫이 자연수 또는 소수 한 자리 수)
  T.push({
    id: 'w62206',
    name: '소수의 나눗셈 계산 결과 비교하기 (1)',
    pages: [8, 9],
    level: 3,
    gen(R) {
      const mode = R.int(0, 1); // 0: (소수 두 자리)÷(소수 두 자리)=자연수, 1: (소수 두 자리)÷(소수 한 자리)=소수 한 자리
      let lhsExpr, rhsExpr, qLStr, qRStr, qL, qR;
      if (mode === 0) {
        let d1, d2, n1, n2;
        while (true) {
          d1 = R.int(12, 48);
          d2 = R.int(12, 48);
          if (d1 % 10 === 0 || d2 % 10 === 0 || d1 === d2) continue;
          qL = R.int(11, 25);
          qR = qL + R.pick([-3, -2, -1, 1, 2, 3]);
          n1 = d1 * qL;
          n2 = d2 * qR;
          if (n1 % 10 !== 0 && n2 % 10 !== 0) break;
        }
        lhsExpr = `${f2s(n1)} \\div ${f2s(d1)}`;
        rhsExpr = `${f2s(n2)} \\div ${f2s(d2)}`;
        qLStr = String(qL);
        qRStr = String(qR);
      } else {
        let d1, d2, n1, n2;
        while (true) {
          d1 = R.int(2, 9);
          d2 = R.int(2, 9);
          if (d1 === d2) continue;
          qL = R.int(31, 89);
          qR = qL + R.pick([-6, -5, -2, 2, 5, 6]);
          if (qL % 10 === 0 || qR % 10 === 0) continue;
          n1 = d1 * qL;
          n2 = d2 * qR;
          if (n1 % 10 !== 0 && n2 % 10 !== 0) break;
        }
        lhsExpr = `${f2s(n1)} \\div ${f1s(d1)}`;
        rhsExpr = `${f2s(n2)} \\div ${f1s(d2)}`;
        qLStr = f1s(qL);
        qRStr = f1s(qR);
      }
      const sign = qL > qR ? '>' : qL < qR ? '<' : '=';
      const lhsPlain = lhsExpr.replace(/\\div/g, '÷');
      const rhsPlain = rhsExpr.replace(/\\div/g, '÷');
      const figure = {
        tool: 'drawDecDivBoxE199H',
        input: { mode: 'compare', left: lhsPlain, right: rhsPlain, circleLabel: ' ' }
      };
      const correct = `$${lhsExpr} ${sign} ${rhsExpr}$`;
      const otherSigns = ['>', '=', '<'].filter((s) => s !== sign);
      const wrongs = [
        `$${lhsExpr} ${otherSigns[0]} ${rhsExpr}$`,
        `$${lhsExpr} ${otherSigns[1]} ${rhsExpr}$`,
        `$${lhsExpr} = ${qRStr}$`,
        `$${rhsExpr} = ${qLStr}$`,
        `$${lhsExpr} > ${qLStr}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      const question = `계산 결과를 비교하여 두 식의 크기를 바르게 비교한 것을 고르세요.`;
      const solution = `$${lhsExpr} = ${qLStr}$, $${rhsExpr} = ${qRStr}$이므로 $${lhsExpr} ${sign} ${rhsExpr}$이다.`;
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 9 (문항 10, 3단계): 두 나눗셈의 몫의 크기 비교 (자릿수가 다른 소수의 나눗셈, 몫이 두 자리 자연수)
  T.push({
    id: 'w62207',
    name: '소수의 나눗셈 계산 결과 비교하기 (2)',
    pages: [10],
    level: 3,
    gen(R) {
      let d1, d2, q1, q2, n1, n2;
      while (true) {
        d1 = R.int(112, 249);
        d2 = R.int(125, 345);
        if (d1 % 10 === 0 || d2 % 10 === 0) continue;
        q1 = R.int(12, 26);
        q2 = q1 + R.pick([-4, -3, -2, -1, 1, 2, 3, 4]);
        n1 = d1 * q1;
        n2 = d2 * q2;
        if (n1 % 10 !== 0 && n2 % 10 !== 0) break;
      }
      const lhsPlain = `${f1s(n1)} ÷ ${f1s(d1)}`;
      const rhsPlain = `${f2s(n2)} ÷ ${f2s(d2)}`;
      const lhsTex = `${f1s(n1)} \\div ${f1s(d1)}`;
      const rhsTex = `${f2s(n2)} \\div ${f2s(d2)}`;
      const sign = q1 > q2 ? '>' : '<';
      const otherSigns = ['>', '=', '<'].filter((s) => s !== sign);
      const figure = {
        tool: 'drawDecDivBoxE199H',
        input: { mode: 'compare', left: lhsPlain, right: rhsPlain, circleLabel: ' ' }
      };
      const correct = `$${lhsTex} ${sign} ${rhsTex}$`;
      const wrongs = [
        `$${lhsTex} ${otherSigns[0]} ${rhsTex}$`,
        `$${lhsTex} ${otherSigns[1]} ${rhsTex}$`,
        `$${lhsTex} = ${q2}$`,
        `$${rhsTex} = ${q1}$`,
        `$${lhsTex} > ${q1 + q2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      const question = `계산 결과를 비교하여 두 식의 크기를 바르게 비교한 것을 고르세요.`;
      const solution = `$${lhsTex} = ${q1}$, $${rhsTex} = ${q2}$이므로 $${lhsTex} ${sign} ${rhsTex}$이다.`;
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 10 (문항 11, 3단계): (소수 두 자리 수) ÷ (소수 한 자리 수) 몫의 크기 비교
  T.push({
    id: 'w62208',
    name: '(소수 두 자리 수)÷(소수 한 자리 수) 몫의 크기 비교',
    pages: [11],
    level: 3,
    gen(R) {
      let d1, d2, q1, q2, n1, n2;
      while (true) {
        d1 = R.int(15, 65);
        d2 = R.int(15, 65);
        if (d1 % 10 === 0 || d2 % 10 === 0 || d1 === d2) continue;
        q1 = R.int(14, 39);
        q2 = q1 + R.pick([-4, -3, -2, -1, 1, 2, 3, 4]);
        if (q1 % 10 === 0 || q2 % 10 === 0) continue;
        n1 = d1 * q1;
        n2 = d2 * q2;
        if (n1 % 10 !== 0 && n2 % 10 !== 0) break;
      }
      const lhsPlain = `${f2s(n1)} ÷ ${f1s(d1)}`;
      const rhsPlain = `${f2s(n2)} ÷ ${f1s(d2)}`;
      const lhsTex = `${f2s(n1)} \\div ${f1s(d1)}`;
      const rhsTex = `${f2s(n2)} \\div ${f1s(d2)}`;
      const sign = q1 > q2 ? '>' : '<';
      const otherSigns = ['>', '=', '<'].filter((s) => s !== sign);
      const figure = {
        tool: 'drawDecDivBoxE199H',
        input: { mode: 'compare', left: lhsPlain, right: rhsPlain, circleLabel: ' ' }
      };
      const correct = `$${lhsTex} ${sign} ${rhsTex}$`;
      const wrongs = [
        `$${lhsTex} ${otherSigns[0]} ${rhsTex}$`,
        `$${lhsTex} ${otherSigns[1]} ${rhsTex}$`,
        `$${lhsTex} = ${f1s(q2)}$`,
        `$${rhsTex} = ${f1s(q1)}$`,
        `$${lhsTex} < ${f1s(Math.min(q1, q2) - 5)}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      const question = `나눗셈의 몫의 크기를 바르게 비교한 것을 고르세요.`;
      const solution = `$${lhsTex} = ${f1s(q1)}$, $${rhsTex} = ${f1s(q2)}$이므로 $${lhsTex} ${sign} ${rhsTex}$이다.`;
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 11 (문항 12, 13, 2단계): 호 화살표 (자연수) ÷ (소수 한 자리 수) = 자연수
  T.push({
    id: 'w62209',
    name: '화살표 소수의 나눗셈 - (자연수)÷(소수 한 자리 수)',
    pages: [12, 13],
    level: 2,
    gen(R) {
      let d10, q, nat;
      while (true) {
        d10 = R.int(12, 85);
        if (d10 % 10 === 0) continue;
        q = R.int(11, 45);
        const prod = d10 * q;
        if (prod % 10 === 0) {
          nat = prod / 10;
          break;
        }
      }
      const dStr = f1s(d10);
      const color = R.pick(['보라', '노랑', '초록', '파랑']);
      const figure = {
        tool: 'drawDecFlowE218H',
        input: {
          mode: 'arc',
          nodes: [String(nat), '□'],
          ops: ['÷ ' + dStr],
          color
        }
      };
      const question = `빈칸에 알맞은 수를 쓰세요.`;
      const solution = `$${nat} \\div ${dStr} = ${nat * 10} \\div ${d10} = ${q}$이다.`;
      return { question, figure, answer: q, solution };
    }
  });

  // 묶음 12-1 (문항 14, 4단계): 삼각형의 넓이와 밑변으로 높이 구하기
  T.push({
    id: 'w62210',
    name: '삼각형의 넓이와 밑변의 길이로 높이 구하기',
    pages: [14],
    level: 4,
    gen(R) {
      let base10, height10, area100;
      while (true) {
        base10 = R.int(112, 298);
        if (base10 % 20 === 0 || base10 % 10 === 0) continue;
        // base10 * height10 이 짝수이고 끝자리가 0이 아니게
        height10 = R.int(111, 249);
        if (height10 % 10 === 0) continue;
        const prod = base10 * height10;
        if (prod % 2 === 0 && (prod / 2) % 10 !== 0) {
          area100 = prod / 2;
          break;
        }
      }
      const baseStr = f1s(base10);
      const heightVal = Number(f1s(height10));
      const areaStr = f2s(area100);
      const color = R.pick(['초록', '주황', '파랑', '보라']);
      const figure = {
        tool: 'drawDecSceneE218H',
        input: {
          mode: 'triangle',
          area: areaStr + ' cm²',
          base: baseStr + ' cm',
          color
        }
      };
      const question = `삼각형의 넓이가 $${areaStr}\\text{ cm}^2$이고 밑변의 길이가 $${baseStr}\\text{ cm}$일 때, 이 삼각형의 높이는 몇 $\\text{cm}$인지 구하세요.`;
      const solution = `(삼각형의 높이) $= (\\text{넓이}) \\times 2 \\div (\\text{밑변}) = ${areaStr} \\times 2 \\div ${baseStr} = ${f2s(area100 * 2)} \\div ${baseStr} = ${heightVal}(\\text{cm})$이다.`;
      return { question, figure, answer: heightVal, solution };
    }
  });

  // 묶음 12-2 (문항 15, 4단계): 마름모의 넓이와 한 대각선의 길이로 다른 대각선의 길이 구하기
  T.push({
    id: 'w62211',
    name: '마름모의 넓이로 다른 대각선의 길이 구하기',
    pages: [15],
    level: 4,
    gen(R) {
      let d1_10, d2_10, area100;
      while (true) {
        d1_10 = R.int(42, 168);
        if (d1_10 % 10 === 0) continue;
        d2_10 = R.int(52, 188);
        if (d2_10 % 10 === 0 || d1_10 === d2_10) continue;
        const prod = d1_10 * d2_10;
        if (prod % 2 === 0 && (prod / 2) % 10 !== 0) {
          area100 = prod / 2;
          break;
        }
      }
      const d1Str = f1s(d1_10);
      const d2Val = Number(f1s(d2_10));
      const areaStr = f2s(area100);
      const figure = {
        tool: 'drawRhombusw622',
        input: { diag1: d1Str + ' cm' }
      };
      const question = `한 대각선의 길이가 $${d1Str}\\text{ cm}$인 마름모의 넓이가 $${areaStr}\\text{ cm}^2$입니다. 이 마름모의 다른 대각선의 길이는 몇 $\\text{cm}$인지 구하세요.`;
      const solution = `(다른 대각선의 길이) $= (\\text{마름모의 넓이}) \\times 2 \\div (\\text{한 대각선의 길이}) = ${areaStr} \\times 2 \\div ${d1Str} = ${d2Val}(\\text{cm})$이다.`;
      return { question, figure, answer: d2Val, solution };
    }
  });

  // 묶음 13-1 (문항 16, 3단계): 무게가 몇 배인지 반올림하여 소수 첫째 자리까지 나타내기
  T.push({
    id: 'w62212',
    name: '무게가 몇 배인지 반올림하여 소수 첫째 자리까지 구하기',
    pages: [16],
    level: 3,
    gen(R) {
      const pairs = [
        ['필통', '연필'], ['사전', '지우개'], ['수통', '종이컵'], ['동화책', '색연필'], ['필통', '볼펜']
      ];
      const [bigItem, smallItem] = R.pick(pairs);
      let s10, b10, q100;
      while (true) {
        s10 = R.int(112, 248);
        if (s10 % 10 === 0) continue;
        b10 = R.int(3500, 8900);
        if (b10 % 10 === 0 || b10 % s10 === 0) continue;
        // 소수 둘째 자리 숫자가 0이나 5 근처에서 애매하지 않게 확인
        const rem1000 = Math.floor((b10 * 1000) / s10);
        const d2 = Math.floor(rem1000 / 10) % 10;
        const d3 = rem1000 % 10;
        if (d2 !== 0 && !(d2 === 4 && d3 >= 8) && !(d2 === 5 && d3 === 0)) {
          q100 = Math.round((b10 * 10) / s10);
          if (q100 % 10 !== 0) break;
        }
      }
      const bStr = f1s(b10);
      const sStr = f1s(s10);
      const ansVal = Number(f1s(q100));
      const raw2 = ((b10 / s10)).toFixed(2);
      const question = `${bigItem}의 무게는 $${bStr}\\text{ g}$이고, ${smallItem}의 무게는 $${sStr}\\text{ g}$입니다. ${bigItem}의 무게는 ${smallItem}의 무게의 몇 배인지 반올림하여 소수 첫째 자리까지 나타내세요.`;
      const solution = `$${bStr} \\div ${sStr} = ${raw2}\\cdots$이므로 반올림하여 소수 첫째 자리까지 나타내면 $${ansVal}$배이다.`;
      return { question, answer: ansVal, solution };
    }
  });

  // 묶음 13-2 (문항 17, 3단계): 휘발유 1L로 갈 수 있는 거리를 반올림하여 소수 둘째 자리까지 나타내기
  T.push({
    id: 'w62213',
    name: '몫을 반올림하여 소수 둘째 자리까지 구하기 (문장제)',
    pages: [17],
    level: 3,
    gen(R) {
      let fuel10, dist10, q100;
      while (true) {
        fuel10 = R.int(16, 48);
        if (fuel10 % 10 === 0) continue;
        dist10 = R.int(321, 989);
        if (dist10 % 10 === 0 || dist10 % fuel10 === 0) continue;
        const rem10000 = Math.floor((dist10 * 10000) / fuel10);
        const d3 = Math.floor(rem10000 / 10) % 10;
        const d4 = rem10000 % 10;
        if (d3 !== 0 && !(d3 === 4 && d4 >= 8)) {
          q100 = Math.round((dist10 * 100) / fuel10);
          if (q100 % 10 !== 0) break;
        }
      }
      const fuelStr = f1s(fuel10);
      const distStr = f1s(dist10);
      const ansVal = Number(f2s(q100));
      const raw3 = (dist10 / fuel10).toFixed(3);
      const question = `어느 자동차가 휘발유 $${fuelStr}\\text{ L}$로 $${distStr}\\text{ km}$를 갈 수 있습니다. 휘발유 $1\\text{ L}$로는 몇 $\\text{km}$를 갈 수 있는지 반올림하여 소수 둘째 자리까지 나타내세요.`;
      const solution = `$${distStr} \\div ${fuelStr} = ${raw3}\\cdots$이므로 소수 셋째 자리에서 반올림하여 소수 둘째 자리까지 나타내면 $${ansVal}\\text{ km}$이다.`;
      return { question, answer: ansVal, solution };
    }
  });

  // 묶음 14 (문항 18, 19, 4단계): 나누어 담고 남는 양 구하기 (몫은 자연수, 나머지는 소수)
  T.push({
    id: 'w62214',
    name: '몫을 자연수까지 구하고 남는 양 구하기',
    pages: [18, 19],
    level: 4,
    gen(R) {
      const contexts = [
        { item: '설탕', unit: 'kg', pack: '봉지', verb: '담으려고 합니다. 설탕은 몇 봉지가 되고, 몇 $\\text{kg}$이 남는지' },
        { item: '쌀', unit: 'kg', pack: '자루', verb: '담으려고 합니다. 쌀은 몇 자루가 되고, 몇 $\\text{kg}$이 남는지' },
        { item: '밀가루', unit: 'kg', pack: '봉지', verb: '담으려고 합니다. 밀가루는 몇 봉지가 되고, 몇 $\\text{kg}$이 남는지' },
        { item: '리본', unit: 'm', pack: '상자', verb: '상자를 묶으려고 합니다. 묶을 수 있는 상자 수와 남는 리본은 몇 $\\text{m}$인지' },
        { item: '노끈', unit: 'm', pack: '상자', verb: '상자를 묶으려고 합니다. 묶을 수 있는 상자 수와 남는 노끈은 몇 $\\text{m}$인지' },
        { item: '주스', unit: 'L', pack: '병', verb: '나누어 담으려고 합니다. 가득 채울 수 있는 병의 수와 남는 주스는 몇 $\\text{L}$인지' }
      ];
      const ctx = R.pick(contexts);
      let d, q, rem10, total10;
      while (true) {
        d = R.int(3, 12);
        q = R.int(5, 19);
        rem10 = R.int(4, d * 10 - 3);
        if (rem10 % 10 === 0) continue;
        total10 = d * q * 10 + rem10;
        break;
      }
      const totalStr = f1s(total10);
      const remStr = f1s(rem10);
      const exact1 = ((total10 / 10) / d).toFixed(1);

      let prefix;
      if (ctx.unit === 'm') {
        prefix = `${ctx.item} $${d}\\text{ m}$로 상자 하나를 묶을 수 있습니다. ${ctx.item} $${totalStr}\\text{ m}$로 똑같은 모양의 ${ctx.verb} 차례로 바르게 짝 지은 것을 고르세요.`;
      } else {
        prefix = `$${totalStr}\\text{ ${ctx.unit}}$의 ${ctx.item}${H.josa(ctx.item, '이가')} 있습니다. 이 ${ctx.item}${H.josa(ctx.item, '을를')} 한 ${ctx.pack}에 $${d}\\text{ ${ctx.unit}}$씩 ${ctx.verb} 차례로 바르게 짝 지은 것을 고르세요.`;
      }

      const correct = `$${q}$${ctx.pack}, $${remStr}\\text{ ${ctx.unit}}$`;
      const wrongCandidates = [
        `$${q}$${ctx.pack}, $${rem10}\\text{ ${ctx.unit}}$`,
        `$${q + 1}$${ctx.pack}, $${remStr}\\text{ ${ctx.unit}}$`,
        `$${q}$${ctx.pack}, $${f1s(rem10 + 2)}\\text{ ${ctx.unit}}$`,
        `$${exact1}$${ctx.pack}, $${remStr}\\text{ ${ctx.unit}}$`,
        `$${q - 1}$${ctx.pack}, $${f1s(rem10 + 1)}\\text{ ${ctx.unit}}$`
      ];
      const seenChoices = new Set([correct]);
      const wrongs = wrongCandidates.filter((choice) => {
        if (seenChoices.has(choice)) return false;
        seenChoices.add(choice);
        return true;
      });
      for (let offset = 2; wrongs.length < 5; offset++) {
        const choice = `$${q + offset}$${ctx.pack}, $${remStr}\\text{ ${ctx.unit}}$`;
        if (!seenChoices.has(choice)) {
          seenChoices.add(choice);
          wrongs.push(choice);
        }
      }
      const ch = H.choices(R, correct, wrongs);
      const solution = `$${totalStr} - ${d} \\times ${q} = ${remStr}$이므로 $${q}$${ctx.pack}가 되고 $${remStr}\\text{ ${ctx.unit}}$가 남는다.`;
      return { question: prefix, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 15 (문항 20, 21, 22, 23, 4단계): 세로 나눗셈을 보고 반올림하는 자리와 몫 고르기
  T.push({
    id: 'w62215',
    name: '세로 나눗셈을 보고 반올림하는 자리와 몫 구하기',
    pages: [20, 21, 22, 23],
    level: 4,
    gen(R) {
      const divisors = [7, 11, 13, 17, 19, 23];
      let d, a, q0, d1, d2, d3, r1, r2, r3;
      while (true) {
        d = R.pick(divisors);
        a = R.int(2, d * 2 - 1);
        if (a % d === 0) continue;
        q0 = Math.floor(a / d);
        r1 = a % d;
        d1 = Math.floor((r1 * 10) / d);
        r2 = (r1 * 10) % d;
        d2 = Math.floor((r2 * 10) / d);
        r3 = (r2 * 10) % d;
        d3 = Math.floor((r3 * 10) / d);
        if (d1 > 0 && d2 > 0 && d3 > 0 && d2 !== 5 && d3 !== 5) break;
      }
      const targetPlace = R.int(1, 2); // 1: 소수 첫째 자리까지, 2: 소수 둘째 자리까지
      const digitsStr = (s) => String(s).split('');
      const rows = [];
      let curCol = 0;
      if (q0 > 0) {
        const sub0 = q0 * d;
        rows.push({ tokens: digitsStr(sub0), colStart: 0, line: true });
        rows.push({ tokens: digitsStr(r1 * 10), colStart: 0 });
      } else {
        curCol = 0;
      }
      const sub1 = d1 * d;
      rows.push({ tokens: digitsStr(sub1), colStart: curCol, line: true });
      rows.push({ tokens: digitsStr(r2 * 10), colStart: curCol + 1 });
      const sub2 = d2 * d;
      rows.push({ tokens: digitsStr(sub2), colStart: curCol + 1, line: true });
      rows.push({ tokens: digitsStr(r3 * 10), colStart: curCol + 2 });
      const sub3 = d3 * d;
      rows.push({ tokens: digitsStr(sub3), colStart: curCol + 2, line: true });
      const remFinal = (r3 * 10) % d;
      rows.push({ tokens: digitsStr(remFinal), colStart: curCol + 3 });

      let roundPlaceWord, roundedValStr, wrongRoundedStr, otherPlaceWord;
      if (targetPlace === 1) {
        roundPlaceWord = '둘째';
        otherPlaceWord = '첫째';
        const up = d2 >= 5 ? 1 : 0;
        const alt = d2 >= 5 ? 0 : 1;
        roundedValStr = ((q0 * 10 + d1 + up) / 10).toFixed(1);
        wrongRoundedStr = ((q0 * 10 + d1 + alt) / 10).toFixed(1);
      } else {
        roundPlaceWord = '셋째';
        otherPlaceWord = '둘째';
        const up = d3 >= 5 ? 1 : 0;
        const alt = d3 >= 5 ? 0 : 1;
        roundedValStr = ((q0 * 100 + d1 * 10 + d2 + up) / 100).toFixed(2);
        wrongRoundedStr = ((q0 * 100 + d1 * 10 + d2 + alt) / 100).toFixed(2);
      }
      const targetWord = targetPlace === 1 ? '첫째' : '둘째';
      const thirdPlaceWord = targetPlace === 1 ? '셋째' : '첫째';

      const figure = {
        tool: 'drawLongDivRoundE221H',
        input: {
          d: String(d),
          dividend: a + '.',
          q: [String(q0), '.', String(d1), String(d2), String(d3), '……'],
          rows,
          dotArrow: true,
          frame: R.pick(['pink', 'rect']),
          bottomBox: {
            lines: [
              `${a} ÷ ${d}의 몫을 반올림하여 소수 ${targetWord} 자리까지`,
              `나타내려면 소수 [㉠] 자리에서 반올림해야`,
              `하므로 몫은 [㉡]입니다.`
            ]
          }
        }
      };

      const correct = `${roundPlaceWord}, $${roundedValStr}$`;
      const wrongs = [
        `${roundPlaceWord}, $${wrongRoundedStr}$`,
        `${otherPlaceWord}, $${roundedValStr}$`,
        `${otherPlaceWord}, $${wrongRoundedStr}$`,
        `${thirdPlaceWord}, $${roundedValStr}$`,
        `${thirdPlaceWord}, $${wrongRoundedStr}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      const question = `$${a} \\div ${d}$의 몫을 반올림하여 나타내려고 합니다. 나눗셈을 보고 ㉠, ㉡에 알맞은 말과 수를 차례로 짝 지은 것을 고르세요.`;
      const solution = `몫을 반올림하여 소수 ${targetWord} 자리까지 나타내려면 소수 ${roundPlaceWord} 자리에서 반올림해야 하므로 몫은 $${roundedValStr}$이다.`;
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 16 (문항 24, 25, 4단계): 몫을 반올림하여 나타낸 설명 중 바른 것 고르기
  T.push({
    id: 'w62216',
    name: '몫을 반올림하여 바르게 나타낸 설명 고르기',
    pages: [24, 25],
    level: 4,
    gen(R) {
      const divs = [3, 6, 7, 9, 11];
      let d, a100, q;
      while (true) {
        d = R.pick(divs);
        a100 = R.int(410, 4950);
        if (a100 % 10 === 0 || a100 % (d % 2 === 0 ? d / 2 : d) === 0) continue;
        q = (a100 / 100) / d;
        const d1 = Math.floor(q * 10) % 10;
        const d2 = Math.floor(q * 100) % 10;
        const d3 = Math.floor(q * 1000) % 10;
        if (d1 >= 2 && d1 <= 8 && d1 !== 5 && d2 >= 2 && d2 <= 8 && d2 !== 5 && d3 >= 2 && d3 <= 8 && d3 !== 5) break;
      }
      const aStr = f2(a100);
      const r0 = Math.round(q);
      const w0 = d1Floor(q) === r0 ? r0 + 1 : d1Floor(q);
      function d1Floor(v) { return Math.floor(v); }
      const r1 = q.toFixed(1);
      const w1 = ((Math.floor(q * 10) + (r1 === (Math.floor(q * 10) / 10).toFixed(1) ? 1 : 0)) / 10).toFixed(1);
      const r2 = q.toFixed(2);
      const w2 = ((Math.floor(q * 100) + (r2 === (Math.floor(q * 100) / 100).toFixed(2) ? 1 : 0)) / 100).toFixed(2);
      const r3 = q.toFixed(3);
      const w3 = ((Math.floor(q * 1000) + (r3 === (Math.floor(q * 1000) / 1000).toFixed(3) ? 1 : 0)) / 1000).toFixed(3);

      const targetType = R.int(0, 2); // 0: 자연수, 1: 소수 첫째 자리, 2: 소수 둘째 자리
      let correct, wrongs;
      const expr = `${aStr} \\div ${d}`;
      if (targetType === 0) {
        correct = `$${expr}$의 몫을 반올림하여 자연수로 나타내면 $${r0}$입니다.`;
        wrongs = [
          `$${expr}$의 몫을 반올림하여 자연수로 나타내면 $${w0}$입니다.`,
          `$${expr}$의 몫을 반올림하여 소수 첫째 자리까지 나타내면 $${w1}$입니다.`,
          `$${expr}$의 몫을 반올림하여 소수 둘째 자리까지 나타내면 $${w2}$입니다.`,
          `$${expr}$의 몫을 반올림하여 소수 셋째 자리까지 나타내면 $${w3}$입니다.`
        ];
      } else if (targetType === 1) {
        correct = `$${expr}$의 몫을 반올림하여 소수 첫째 자리까지 나타내면 $${r1}$입니다.`;
        wrongs = [
          `$${expr}$의 몫을 반올림하여 자연수로 나타내면 $${w0}$입니다.`,
          `$${expr}$의 몫을 반올림하여 소수 첫째 자리까지 나타내면 $${w1}$입니다.`,
          `$${expr}$의 몫을 반올림하여 소수 둘째 자리까지 나타내면 $${w2}$입니다.`,
          `$${expr}$의 몫을 반올림하여 소수 셋째 자리까지 나타내면 $${w3}$입니다.`
        ];
      } else {
        correct = `$${expr}$의 몫을 반올림하여 소수 둘째 자리까지 나타내면 $${r2}$입니다.`;
        wrongs = [
          `$${expr}$의 몫을 반올림하여 자연수로 나타내면 $${w0}$입니다.`,
          `$${expr}$의 몫을 반올림하여 소수 첫째 자리까지 나타내면 $${w1}$입니다.`,
          `$${expr}$의 몫을 반올림하여 소수 둘째 자리까지 나타내면 $${w2}$입니다.`,
          `$${expr}$의 몫을 반올림하여 소수 셋째 자리까지 나타내면 $${w3}$입니다.`
        ];
      }
      const ch = H.choices(R, correct, wrongs);
      const question = `$${expr}$의 몫을 반올림하여 나타내려고 합니다. 바르게 나타낸 것을 고르세요.`;
      const solution = `$${expr} = ${q.toFixed(3)}\\cdots$이므로 반올림하여 자연수로 나타내면 $${r0}$, 소수 첫째 자리까지 나타내면 $${r1}$, 소수 둘째 자리까지 나타내면 $${r2}$이다.`;
      return { question, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 17 (문항 26, 27, 3단계): 세로셈의 몫을 반올림하여 자연수로 나타내기
  T.push({
    id: 'w62217',
    name: '세로 나눗셈의 몫을 반올림하여 자연수로 나타내기',
    pages: [26, 27],
    level: 3,
    gen(R) {
      let d, a, d1;
      while (true) {
        d = R.int(3, 14);
        a = R.int(d + 2, d * 12 - 1);
        if (a % d === 0) continue;
        d1 = Math.floor(((a % d) * 10) / d);
        if (d1 !== 0) break;
      }
      const ans = Math.round(a / d);
      const q1 = (a / d).toFixed(1);
      const figure = {
        tool: 'drawDecLongDivE218H',
        input: { mode: 'simple', d: String(d), dividend: String(a), boxed: true }
      };
      const question = `몫을 반올림하여 자연수로 나타내세요.`;
      const solution = `$${a} \\div ${d} = ${q1}\\cdots$이므로 소수 첫째 자리에서 반올림하여 자연수로 나타내면 $${ans}$이다.`;
      return { question, figure, answer: ans, solution };
    }
  });

  // 묶음 18 (문항 28, 4단계): 무게가 몇 배인지 반올림하여 소수 첫째 자리까지 나타내기 (4단계)
  T.push({
    id: 'w62218',
    name: '두 물건의 무게를 비교하여 몇 배인지 반올림하기',
    pages: [28],
    level: 4,
    gen(R) {
      const pairs = [
        ['수박', '참외'], ['가방', '필통'], ['사전', '공책'], ['노트북', '마우스'], ['주전자', '찻잔']
      ];
      const [bigItem, smallItem] = R.pick(pairs);
      let s10, b10, q100;
      while (true) {
        s10 = R.int(125, 295);
        if (s10 % 10 === 0) continue;
        b10 = R.int(3800, 9600);
        if (b10 % 10 === 0 || b10 % s10 === 0) continue;
        const rem1000 = Math.floor((b10 * 1000) / s10);
        const d2 = Math.floor(rem1000 / 10) % 10;
        const d3 = rem1000 % 10;
        if (d2 !== 0 && !(d2 === 4 && d3 >= 8) && !(d2 === 5 && d3 === 0)) {
          q100 = Math.round((b10 * 10) / s10);
          if (q100 % 10 !== 0) break;
        }
      }
      const bStr = f1s(b10);
      const sStr = f1s(s10);
      const ansVal = Number(f1s(q100));
      const raw2 = (b10 / s10).toFixed(2);
      const question = `${bigItem}의 무게는 $${bStr}\\text{ g}$이고, ${smallItem}의 무게는 $${sStr}\\text{ g}$입니다. ${bigItem}의 무게는 ${smallItem}의 무게의 몇 배인지 반올림하여 소수 첫째 자리까지 나타내세요.`;
      const solution = `$${bStr} \\div ${sStr} = ${raw2}\\cdots$이므로 소수 둘째 자리에서 반올림하여 소수 첫째 자리까지 나타내면 $${ansVal}$배이다.`;
      return { question, answer: ansVal, solution };
    }
  });

  // 묶음 19 (문항 29, 30, 3단계): 자연수의 나눗셈을 이용하여 소수의 나눗셈 계산하기
  T.push({
    id: 'w62219',
    name: '자연수의 나눗셈을 이용하여 소수의 나눗셈 몫 구하기',
    pages: [29, 30],
    level: 3,
    gen(R) {
      let d, q, n;
      while (true) {
        d = R.int(12, 49);
        if (d % 10 === 0) continue;
        q = R.int(11, 34);
        n = d * q;
        if (n >= 100 && n < 1000 && n % 10 !== 0) break;
      }
      const n1 = f1s(n);
      const d1 = f1s(d);
      const n2 = f2s(n);
      const d2 = f2s(d);
      const figure = {
        tool: 'drawDecDivBoxE215H',
        input: {
          mode: 'box',
          lines: [
            `${n} ÷ ${d} = [㉠]`,
            `${n1} ÷ ${d1} = [㉡]`,
            `${n2} ÷ ${d2} = [㉢]`
          ],
          rounded: true
        }
      };
      const correct = `$${q}$, $${q}$, $${q}$`;
      const wrongs = [
        `$${q}$, $${f1s(q)}$, $${f2s(q)}$`,
        `$${q}$, $${q * 10}$, $${q * 100}$`,
        `$${f1s(q)}$, $${q}$, $${q * 10}$`,
        `$${q + 1}$, $${q + 1}$, $${q + 1}$`,
        `$${q}$, $${f1s(q)}$, $${q}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      const question = `자연수의 나눗셈을 이용하여 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const solution = `나누어지는 수와 나누는 수에 똑같이 $\\frac{1}{10}$배, $\\frac{1}{100}$배를 해도 몫은 같으므로 ㉠, ㉡, ㉢은 모두 $${q}$이다.`;
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 20 (문항 31, 3단계): 분모가 10인 분수의 나눗셈으로 고쳐서 계산하기 (분자 두 개 빈칸)
  T.push({
    id: 'w62220',
    name: '분모가 10인 분수의 나눗셈으로 고쳐 계산하기 (1)',
    pages: [31],
    level: 3,
    gen(R) {
      let d10, q, n10;
      while (true) {
        d10 = R.int(12, 48);
        if (d10 % 10 === 0) continue;
        q = R.int(11, 29);
        n10 = d10 * q;
        if (n10 % 10 !== 0) break;
      }
      const nStr = f1s(n10);
      const dStr = f1s(d10);
      const figure = {
        tool: 'drawDecDivBoxE215H',
        input: {
          mode: 'fracConvert',
          lhs: `${nStr} ÷ ${dStr}`,
          num1: '[㉠]',
          den1: 10,
          num2: '[㉡]',
          den2: 10,
          a: n10,
          b: '[㉢]',
          res: '[㉣]'
        }
      };
      const correct = `$${n10}$, $${d10}$, $${d10}$, $${q}$`;
      const wrongs = [
        `$${n10}$, $${d10}$, $${d10}$, $${f1s(q)}$`,
        `$${nStr}$, $${dStr}$, $${d10}$, $${q}$`,
        `$${n10 * 10}$, $${d10 * 10}$, $${d10}$, $${q}$`,
        `$${n10}$, $${d10}$, $${n10}$, $${q}$`,
        `$${n10}$, $${d10}$, $${d10}$, $${q + 2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      const question = `소수의 나눗셈을 분수의 나눗셈으로 고쳐서 계산하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const solution = `$${nStr} \\div ${dStr} = \\frac{${n10}}{10} \\div \\frac{${d10}}{10} = ${n10} \\div ${d10} = ${q}$이므로 ㉠ $= ${n10}$, ㉡ $= ${d10}$, ㉢ $= ${d10}$, ㉣ $= ${q}$이다.`;
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 21 (문항 32, 3단계): 분모가 10인 분수의 나눗셈으로 고쳐서 계산하기 (첫 분자 제시)
  T.push({
    id: 'w62221',
    name: '분모가 10인 분수의 나눗셈으로 고쳐 계산하기 (2)',
    pages: [32],
    level: 3,
    gen(R) {
      let d10, q, n10;
      while (true) {
        d10 = R.int(12, 48);
        if (d10 % 10 === 0) continue;
        q = R.int(12, 46);
        n10 = d10 * q;
        if (n10 % 10 !== 0) break;
      }
      const nStr = f1s(n10);
      const dStr = f1s(d10);
      const figure = {
        tool: 'drawDecDivBoxE215H',
        input: {
          mode: 'fracConvert',
          lhs: `${nStr} ÷ ${dStr}`,
          num1: n10,
          den1: 10,
          num2: '[㉠]',
          den2: 10,
          a: '[㉡]',
          b: '[㉢]',
          res: '[㉣]'
        }
      };
      const correct = `$${d10}$, $${n10}$, $${d10}$, $${q}$`;
      const wrongs = [
        `$${d10}$, $${n10}$, $${d10}$, $${f1s(q)}$`,
        `$${dStr}$, $${n10}$, $${d10}$, $${q}$`,
        `$${d10}$, $${d10}$, $${n10}$, $${q}$`,
        `$${d10 * 10}$, $${n10}$, $${d10 * 10}$, $${q}$`,
        `$${d10}$, $${n10}$, $${d10}$, $${q + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      const question = `소수의 나눗셈을 분수의 나눗셈으로 고쳐서 계산하려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const solution = `$${nStr} \\div ${dStr} = \\frac{${n10}}{10} \\div \\frac{${d10}}{10} = ${n10} \\div ${d10} = ${q}$이므로 ㉠ $= ${d10}$, ㉡ $= ${n10}$, ㉢ $= ${d10}$, ㉣ $= ${q}$이다.`;
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 22, 23 (문항 33, 34, 3단계): 분모가 100인 분수의 나눗셈으로 고쳐서 계산하기
  T.push({
    id: 'w62222',
    name: '분모가 100인 분수의 나눗셈으로 고쳐 계산하기',
    pages: [33, 34],
    level: 3,
    gen(R) {
      let d100, q, n100;
      while (true) {
        d100 = R.int(12, 245);
        if (d100 % 10 === 0) continue;
        q = R.int(3, 135);
        n100 = d100 * q;
        if (n100 % 10 !== 0 && n100 < 9950) break;
      }
      const nStr = f2s(n100);
      const dStr = f2s(d100);
      const figure = {
        tool: 'drawDecDivBoxE215H',
        input: {
          mode: 'fracConvert',
          lhs: `${nStr} ÷ ${dStr}`,
          num1: '[㉠]',
          den1: 100,
          num2: '[㉡]',
          den2: 100,
          a: '[㉢]',
          b: '[㉣]',
          res: '[㉤]'
        }
      };
      const correct = `$${n100}$, $${d100}$, $${n100}$, $${d100}$, $${q}$`;
      const wrongs = [
        `$${n100}$, $${d100}$, $${n100}$, $${d100}$, $${f1s(q)}$`,
        `$${nStr}$, $${dStr}$, $${n100}$, $${d100}$, $${q}$`,
        `$${n100}$, $${d100}$, $${d100}$, $${n100}$, $${q}$`,
        `$${n100 * 10}$, $${d100 * 10}$, $${n100}$, $${d100}$, $${q}$`,
        `$${n100}$, $${d100}$, $${n100}$, $${d100}$, $${q + 2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      const question = `소수의 나눗셈을 분수의 나눗셈으로 고쳐서 계산하려고 합니다. ㉠~㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const solution = `$${nStr} \\div ${dStr} = \\frac{${n100}}{100} \\div \\frac{${d100}}{100} = ${n100} \\div ${d100} = ${q}$이므로 차례로 $${n100}$, $${d100}$, $${n100}$, $${d100}$, $${q}$이다.`;
      return { question, figure, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 24 (문항 35, 1단계): 가로셈 (소수 한 자리 수) ÷ (소수 한 자리 수) = 자연수
  T.push({
    id: 'w62223',
    name: '가로셈 - (소수 한 자리 수)÷(소수 한 자리 수)=자연수',
    pages: [35],
    level: 1,
    gen(R) {
      let d10, q, n10;
      while (true) {
        d10 = R.int(12, 89);
        if (d10 % 10 === 0) continue;
        q = R.int(3, 18);
        n10 = d10 * q;
        if (n10 % 10 !== 0) break;
      }
      const nStr = f1s(n10);
      const dStr = f1s(d10);
      const figure = {
        tool: 'drawDecDivBoxE215H',
        input: {
          mode: 'box',
          lines: [`${nStr} ÷ ${dStr}`],
          rounded: true
        }
      };
      const question = `나눗셈의 몫을 구하세요.`;
      const solution = `$${nStr} \\div ${dStr} = ${n10} \\div ${d10} = ${q}$이다.`;
      return { question, figure, answer: q, solution };
    }
  });

  // 묶음 25 (문항 36, 37, 1단계): 세로셈 나누는 수가 소수 한 자리 수인 나눗셈 (1단계)
  T.push({
    id: 'w62224',
    name: '세로셈 - 나누는 수가 소수 한 자리 수인 나눗셈',
    pages: [36, 37],
    level: 1,
    gen(R) {
      const subMode = R.int(0, 1); // 0: 몫이 자연수(문항 36), 1: 몫이 소수 한 자리 수(문항 37)
      let dStr, aStr, ansVal, sol;
      if (subMode === 0) {
        let d10, q, a10;
        while (true) {
          d10 = R.int(12, 48);
          if (d10 % 10 === 0) continue;
          q = R.int(12, 49);
          a10 = d10 * q;
          if (a10 % 10 !== 0) break;
        }
        dStr = f1s(d10);
        aStr = f1s(a10);
        ansVal = q;
        sol = `소수점을 오른쪽으로 한 자리씩 옮겨 계산하면 $${aStr} \\div ${dStr} = ${a10} \\div ${d10} = ${q}$이다.`;
      } else {
        let d10, q10, a100;
        while (true) {
          d10 = R.int(12, 48);
          if (d10 % 10 === 0) continue;
          q10 = R.int(21, 98);
          if (q10 % 10 === 0) continue;
          a100 = d10 * q10;
          if (a100 % 10 !== 0) break;
        }
        dStr = f1s(d10);
        aStr = f2s(a100);
        ansVal = Number(f1s(q10));
        sol = `소수점을 오른쪽으로 한 자리씩 옮겨 계산하면 $${aStr} \\div ${dStr} = ${f1s(a100)} \\div ${d10} = ${ansVal}$이다.`;
      }
      const figure = {
        tool: 'drawDecLongDivE215H',
        input: { mode: 'simple', d: dStr, dividend: aStr }
      };
      const question = `나눗셈의 몫을 구하세요.`;
      return { question, figure, answer: ansVal, solution: sol };
    }
  });

  // 묶음 27 (문항 39, 1단계): 세로셈 (세 자리 소수 두 자리 수) ÷ (소수 두 자리 수) = 두 자리 자연수
  T.push({
    id: 'w62225',
    name: '세로셈 - (소수 두 자리 수)÷(소수 두 자리 수)=두 자리 자연수',
    pages: [39],
    level: 1,
    gen(R) {
      let d100, q, a100;
      while (true) {
        d100 = R.int(112, 489);
        if (d100 % 10 === 0) continue;
        q = R.int(21, 89);
        a100 = d100 * q;
        if (a100 >= 10000 && a100 < 99000 && a100 % 10 !== 0) break;
      }
      const dStr = f2s(d100);
      const aStr = f2s(a100);
      const figure = {
        tool: 'drawDecLongDivE215H',
        input: { mode: 'simple', d: dStr, dividend: aStr }
      };
      const question = `나눗셈의 몫을 구하세요.`;
      const solution = `소수점을 오른쪽으로 두 자리씩 옮겨 계산하면 $${aStr} \\div ${dStr} = ${a100} \\div ${d100} = ${q}$이다.`;
      return { question, figure, answer: q, solution };
    }
  });

  // 묶음 28 (문항 40, 1단계): 가로셈 (소수 두 자리 수) ÷ (소수 한 자리 수) = 소수 한 자리 수
  T.push({
    id: 'w62226',
    name: '가로셈 - (소수 두 자리 수)÷(소수 한 자리 수)=소수 한 자리 수',
    pages: [40],
    level: 1,
    gen(R) {
      let d10, q10, a100;
      while (true) {
        d10 = R.int(12, 58);
        if (d10 % 10 === 0) continue;
        q10 = R.int(21, 98);
        if (q10 % 10 === 0) continue;
        a100 = d10 * q10;
        if (a100 % 10 !== 0) break;
      }
      const dStr = f1s(d10);
      const aStr = f2s(a100);
      const ansVal = Number(f1s(q10));
      const figure = {
        tool: 'drawDecDivBoxE215H',
        input: {
          mode: 'box',
          lines: [`${aStr} ÷ ${dStr}`]
        }
      };
      const question = `나눗셈의 몫을 구하세요.`;
      const solution = `$${aStr} \\div ${dStr} = ${f1s(a100)} \\div ${d10} = ${ansVal}$이다.`;
      return { question, figure, answer: ansVal, solution };
    }
  });

  // 묶음 29, 30 (문항 41, 42, 1단계): 호 화살표 (자연수) ÷ (소수 두 자리 수) = 자연수
  T.push({
    id: 'w62227',
    name: '화살표 소수의 나눗셈 - (자연수)÷(소수 두 자리 수)',
    pages: [41, 42],
    level: 1,
    gen(R) {
      const qs = [20, 25, 40, 50, 75];
      let d100, q, nat;
      while (true) {
        q = R.pick(qs);
        nat = R.int(15, 95);
        if ((nat * 100) % q !== 0) continue;
        d100 = (nat * 100) / q;
        if (d100 > 100 && d100 % 10 !== 0) break;
      }
      const dStr = f2s(d100);
      const color = R.pick(['보라', '주황', '초록', '파랑']);
      const figure = {
        tool: 'drawDecFlowE218H',
        input: {
          mode: 'arc',
          nodes: [String(nat), '□'],
          ops: ['÷ ' + dStr],
          color
        }
      };
      const question = `빈칸에 알맞은 수를 쓰세요.`;
      const solution = `$${nat} \\div ${dStr} = ${nat * 100} \\div ${d100} = ${q}$이다.`;
      return { question, figure, answer: q, solution };
    }
  });

  return {
    unit: 'w622',
    types: T,
    make(typeId, seed) {
      const t = T.find((x) => x.id === typeId);
      return FIXQ(H.norm(t.gen(H.rng(seed))));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w622',e)}}
