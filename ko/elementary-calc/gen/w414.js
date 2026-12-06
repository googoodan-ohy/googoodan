// ---- w414
if(!CALLS['w414']){CALLS['w414']=1;try{
/**
 * drawCloudChainw414(input) : 구름 모양 연결 수열과 규칙 문장을 그린다.
 * 필드: values(배열, 마지막 빈칸은 '㉢'), ruleText(문장 배열, [㉠], [㉡] 포함), color('초록'|'파랑'|'분홍')
 * 예시: { values: [4, 12, 36, 108, 324, '㉢'], ruleText: ['[㉠]에서 시작하여 [㉡]씩 곱한 수가 오른쪽에 있습니다.'], color: '초록' }
 */
function drawCloudChainw414(input) {
  const vals = input.values || [];
  const rules = input.ruleText || [];
  const col = input.color || '초록';
  const fillMap = { '초록': '#D9F0E9', '파랑': '#D9EAF7', '분홍': '#FADCE4' };
  const strokeMap = { '초록': '#176E5C', '파랑': '#1B5E91', '분홍': '#B84A6A' };
  const fill = fillMap[col] || '#D9F0E9';
  const stroke = strokeMap[col] || '#176E5C';

  const W = 340;
  const n = vals.length;
  const cy = 32;
  const step = (W - 36) / Math.max(1, n - 1);
  const rx = 24, ry = 16;

  function boxToken(tok, x, y) {
    const bw = 26, bh = 24;
    return `<rect x="${x}" y="${y - bh + 5}" width="${bw}" height="${bh}" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>` +
           `<text x="${x + bw / 2}" y="${y}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${tok}</text>`;
  }

  let ruleSvg = '';
  let curY = 82;
  for (let i = 0; i < rules.length; i++) {
    const line = rules[i];
    const parts = line.split(/(\[[㉠㉡㉢□]\])/g).filter(Boolean);
    let totalW = 0;
    const widths = parts.map(p => /^\[[㉠㉡㉢□]\]$/.test(p) ? 30 : p.length * 13.5);
    totalW = widths.reduce((a, b) => a + b, 0);
    let curX = Math.max(10, (W - totalW) / 2);
    for (let j = 0; j < parts.length; j++) {
      const p = parts[j];
      if (/^\[([㉠㉡㉢□])\]$/.test(p)) {
        const tok = p.slice(1, -1);
        ruleSvg += boxToken(tok, curX + 2, curY);
        curX += 30;
      } else {
        ruleSvg += `<text x="${curX}" y="${curY}" font-family="sans-serif" font-size="14.5" fill="#1B3A5B">${p}</text>`;
        curX += widths[j];
      }
    }
    curY += 30;
  }

  const H = Math.max(64, rules.length ? curY - 8 : 64);
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  if (n > 1) {
    const x1 = 18, x2 = 18 + (n - 1) * step;
    svg += `<line x1="${x1}" y1="${cy}" x2="${x2}" y2="${cy}" stroke="#ED764B" stroke-width="3"/>`;
  }

  for (let i = 0; i < n; i++) {
    const cx = 18 + i * step;
    const v = String(vals[i]);
    const isBlank = (v === '□' || v === '㉠' || v === '㉡' || v === '㉢' || v === '');
    const cFill = isBlank ? '#FFFFFF' : fill;
    svg += `<path d="M ${cx - rx + 6} ${cy + ry - 4}
      C ${cx - rx - 4} ${cy + ry - 4}, ${cx - rx - 4} ${cy - 4}, ${cx - rx + 4} ${cy - 6}
      C ${cx - rx + 2} ${cy - ry - 2}, ${cx - 4} ${cy - ry - 4}, ${cx} ${cy - ry + 1}
      C ${cx + 4} ${cy - ry - 4}, ${cx + rx - 2} ${cy - ry - 2}, ${cx + rx - 4} ${cy - 6}
      C ${cx + rx + 4} ${cy - 4}, ${cx + rx + 4} ${cy + ry - 4}, ${cx + rx - 6} ${cy + ry - 4}
      Z" fill="${cFill}" stroke="${stroke}" stroke-width="1.8"/>`;
    if (v) {
      const fs = v.length >= 4 ? 13 : 15;
      svg += `<text x="${cx}" y="${cy + 5}" font-family="sans-serif" font-size="${fs}" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${v}</text>`;
    }
  }

  svg += ruleSvg;
  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawCloudChainw414: function (input) { return drawCloudChainw414(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (문항 1, 2단계): 옳은 식 고르기
  T.push({
    id: 'w41401',
    name: '등호가 성립하는 옳은 식 고르기',
    pages: [1],
    level: 2,
    gen(R) {
      const mode = R.int(1, 3);
      let correct = '';
      if (mode === 1) {
        const a = R.int(25, 65);
        const b = R.int(12, 35);
        const b1 = R.int(3, b - 3);
        const b2 = b - b1;
        correct = `$${a}+${b}=${a}+${b1}+${b2}$`;
      } else if (mode === 2) {
        const a = R.int(45, 85);
        const b = R.int(12, 28);
        const d = R.int(2, 9);
        correct = `$${a}-${b}=${a + d}-${b + d}$`;
      } else {
        const a = R.int(2, 6);
        const b = R.int(2, 4);
        const c = a * b;
        const m = R.int(2, 4);
        correct = `$${c}\\times${m}=${a}\\times${b * m}$`;
      }

      const d1 = R.int(2, 5);
      const n1 = R.int(3, 9) * d1 * 2;
      const w1 = `$${n1}\\div${d1}=${n1 / 2}\\div${d1}$`;

      const p1 = R.int(3, 8), p2 = R.int(4, 9);
      const w2 = `$${p1 * 4}=${p1}\\times${p2 === 4 ? 5 : p2}$`;

      const s1 = R.int(30, 60), s2 = R.int(11, 25), sd = R.int(2, 6);
      const w3 = `$${s1}-${s2}=${s1 + sd}-${s2 - sd}$`;

      const a1 = R.int(20, 50), a2 = R.int(12, 28), ad = R.int(2, 5);
      const w4 = `$${a1}+${a2}=${a1 + ad}+${a2 + ad}$`;

      const m1 = R.int(3, 7), m2 = R.int(3, 7);
      const w5 = `$${m1}\\times${m2}=${m1 + 1}\\times${m2 - 1}$`;

      const ch = H.choices(R, correct, [w1, w2, w3, w4, w5]);
      return {
        question: '다음 중 옳은 식을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: `등호($=$) 양쪽의 계산 결과가 같은 식은 ${correct}이다.`
      };
    }
  });

  // 묶음 2 (문항 2, 3단계): 상자에서 옳은 식 모두 찾기 (가~라)
  T.push({
    id: 'w41402',
    name: '상자에서 옳은 식 모두 찾기',
    pages: [2],
    level: 3,
    gen(R) {
      const a1 = R.int(12, 35), b1 = R.int(13, 38);
      const eqT1 = `${a1} + ${b1} = ${b1} + ${a1}`;

      const m1 = R.int(2, 5), m2 = R.int(3, 6);
      const prod = m1 * m2;
      const divK = R.int(2, 5);
      const eqT2 = `${m1} × ${m2} = ${prod * divK} ÷ ${divK}`;

      const c2 = R.int(2, 5), c1 = c2 + R.int(1, 4);
      const eqF1 = `${c1} × ${c2} = ${c2} × ${c2}`;

      const d1 = R.int(21, 45), d2 = R.int(6, 15), diff = R.int(2, 5);
      const eqF2 = `${d1} + ${d2} = ${d1 + diff} + ${d2 + diff}`;

      const pool = R.shuffle([
        { eq: eqT1, ok: true },
        { eq: eqT2, ok: true },
        { eq: eqF1, ok: false },
        { eq: eqF2, ok: false }
      ]);

      const labels = ['가', '나', '다', '라'];
      const lines = pool.map((item, idx) => `${labels[idx]}. ${item.eq}`);
      const ansLabels = pool.map((item, idx) => item.ok ? labels[idx] : null).filter(Boolean);
      const correct = `${ansLabels[0]}, ${ansLabels[1]}`;

      const allPairs = ['가, 나', '가, 다', '가, 라', '나, 다', '나, 라', '다, 라'];
      const wrongs = allPairs.filter(p => p !== correct);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '옳은 식을 모두 찾아 기호를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCalcLayoutE129H',
          input: { mode: 'eqRows', boxed: true, align: 'left', lines }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `등호 양쪽의 크기가 같은 식은 ${correct}이다.`
      };
    }
  });

  // 묶음 3 (문항 3, 4, 3단계): 주어진 등식을 보고 옳은/옳지 않은 식 고르기
  T.push({
    id: 'w41403',
    name: '주어진 등식을 이용하여 옳은 식 고르기',
    pages: [3, 4],
    level: 3,
    gen(R) {
      const half = R.int(12, 45);
      const total = half * 2;
      const askTrue = R.int(0, 1) === 1;
      const k1 = R.int(3, 9);
      const k2 = R.int(3, 9);
      const k3 = R.int(3, 9);
      const k4 = R.int(3, 9);
      const k5 = R.int(3, 9);

      if (askTrue) {
        const isAdd = R.int(0, 1) === 1;
        const correct = isAdd
          ? `$${total}+${k1}=${half}+${half}+${k1}$`
          : `$${total}-${k1}=${half}+${half}-${k1}$`;
        const w1 = `$${total}-${k2}=${half}+${half}-${k2 + 2}$`;
        const w2 = `$${total}+${k3}=${half}+${half}-${k3}$`;
        const w3 = `$${total}-${k4}=${half}+${half}+${k4}$`;
        const w4 = `$${total}+${k5}=${half}+${half}+${k5 + 3}$`;
        const w5 = `$${total}-${k1}=${half}-${k1}+${half}-${k1}$`;
        const ch = H.choices(R, correct, [w1, w2, w3, w4, w5]);
        return {
          question: `'$${total}=${half}+${half}$'${H.josa(String(half), '은는')} 옳은 식입니다. 다음 중 옳은 식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `등호의 양쪽에 같은 수를 더하거나 빼어도 등식은 성립하므로 ${correct}이 옳은 식이다.`
        };
      } else {
        const correct = `$${total}-${k1}=${half}+${half}-${k1 + 3}$`;
        const w1 = `$${total}+${k2}=${half}+${half}+${k2}$`;
        const w2 = `$${total}-${k3}=${half}+${half}-${k3}$`;
        const w3 = `$${total}+${k4}=${half}+${k4}+${half}$`;
        const w4 = `$${total}-${k5}=${half}-${k5}+${half}$`;
        const w5 = `$${total}+${k1}=${half}+${half}+${k1}$`;
        const ch = H.choices(R, correct, [w1, w2, w3, w4, w5]);
        return {
          question: `'$${total}=${half}+${half}$'${H.josa(String(half), '은는')} 옳은 식입니다. 다음 중 옳지 않은 식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `등호의 왼쪽에서는 $${k1}$만큼 빼고 오른쪽에서는 $${k1 + 3}$만큼 빼었으므로 ${correct}은 옳지 않다.`
        };
      }
    }
  });

  // 묶음 4 (문항 5, 6, 2단계): 양팔저울을 보고 등호 식 완성하기
  T.push({
    id: 'w41404',
    name: '양팔저울을 보고 등식 나타내기',
    pages: [5, 6],
    level: 2,
    gen(R) {
      const rightVal = R.int(12, 48);
      const leftVal = rightVal * 2;
      const withEqSign = R.int(0, 1) === 1;

      if (!withEqSign) {
        const eq = `[㉠] = ${rightVal} + [㉡]`;
        const correct = `㉠ $${leftVal}$, ㉡ $${rightVal}$`;
        const wrongs = [
          `㉠ $${rightVal}$, ㉡ $${leftVal}$`,
          `㉠ $${leftVal}$, ㉡ $${leftVal}$`,
          `㉠ $${rightVal}$, ㉡ $${rightVal}$`,
          `㉠ $${leftVal + rightVal}$, ㉡ $${rightVal}$`,
          `㉠ $${leftVal}$, ㉡ $${rightVal * 2}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '저울의 양쪽 무게가 같을 때, ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawScaleEqE129H',
            input: { mode: 'numberScale', left: leftVal, right: [rightVal, rightVal], eq }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `저울의 왼쪽 무게는 $${leftVal}$이고 오른쪽 무게는 $${rightVal}+${rightVal}$이므로 ㉠은 $${leftVal}$, ㉡은 $${rightVal}$이다.`
        };
      } else {
        const eq = `[㉠] [㉡] ${rightVal} + [㉢]`;
        const correct = `㉠ $${leftVal}$, ㉡ $=$, ㉢ $${rightVal}$`;
        const wrongs = [
          `㉠ $${rightVal}$, ㉡ $=$, ㉢ $${leftVal}$`,
          `㉠ $${leftVal}$, ㉡ $+$, ㉢ $${rightVal}$`,
          `㉠ $${leftVal}$, ㉡ $=$, ㉢ $${leftVal}$`,
          `㉠ $${rightVal}$, ㉡ $+$, ㉢ $${rightVal}$`,
          `㉠ $${leftVal + rightVal}$, ㉡ $=$, ㉢ $${rightVal}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '저울의 양쪽 무게가 같을 때, ㉠, ㉡, ㉢에 알맞은 수나 기호를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawScaleEqE129H',
            input: { mode: 'numberScale', left: leftVal, right: [rightVal, rightVal], eq }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `양쪽 무게가 같으므로 등호($=$)를 사용하여 나타내면 $${leftVal}=${rightVal}+${rightVal}$이다.`
        };
      }
    }
  });

  // 묶음 5 (문항 7, 3단계): 곱셈 등식에서 빈칸 구하기
  T.push({
    id: 'w41405',
    name: '곱셈 등식에서 □ 안에 알맞은 수 구하기',
    pages: [7],
    level: 3,
    gen(R) {
      const pairs = [
        [2, 4], [2, 6], [2, 8], [3, 6], [3, 9], [4, 8], [2, 10], [5, 10], [3, 12], [4, 12]
      ];
      const [b, d] = R.pick(pairs);
      const ratio = d / b;
      const c = R.int(3, 15);
      const a = c * ratio;
      const swap = R.int(0, 1) === 1;
      const line = swap ? `${c} × ${d} = □ × ${b}` : `□ × ${b} = ${c} × ${d}`;

      return {
        question: '□ 안에 알맞은 수를 써넣어 옳은 식을 만들어 보세요.',
        figure: {
          tool: 'drawCalcLayoutE129H',
          input: { mode: 'eqRows', boxed: true, lines: [line] }
        },
        answer: a,
        solution: `$${c}\\times${d}=${c * d}$이고 $${a}\\times${b}=${c * d}$이므로 □ 안에 알맞은 수는 $${a}$이다.`
      };
    }
  });

  // 묶음 6 (문항 8, 4단계): 덧셈과 뺄셈 등식에서 빈칸 구하기
  T.push({
    id: 'w41406',
    name: '덧셈과 뺄셈 등식에서 빈칸 구하기',
    pages: [8],
    level: 4,
    gen(R) {
      const askAdd = R.int(0, 1) === 1;
      if (askAdd) {
        const a = R.int(12, 48);
        let b = R.int(12, 48);
        while (b === a) b = R.int(12, 48);
        const pos = R.int(0, 1);
        const line = pos === 0 ? `□ + ${a} = ${a} + ${b}` : `${a} + □ = ${b} + ${a}`;
        return {
          question: '□ 안에 알맞은 수를 써넣어 옳은 식을 만들어 보세요.',
          figure: {
            tool: 'drawCalcLayoutE129H',
            input: { mode: 'eqRows', boxed: true, lines: [line] }
          },
          answer: b,
          solution: `더하는 두 수의 순서를 바꾸어도 합은 같으므로 □ 안에 알맞은 수는 $${b}$이다.`
        };
      } else {
        const m = R.int(40, 90);
        const s = R.int(10, 28);
        const s1 = R.int(3, s - 3);
        const s2 = s - s1;
        const line = `${m} − ${s} = ${m} − ${s1} − □`;
        return {
          question: '□ 안에 알맞은 수를 써넣어 옳은 식을 만들어 보세요.',
          figure: {
            tool: 'drawCalcLayoutE129H',
            input: { mode: 'eqRows', boxed: true, lines: [line] }
          },
          answer: s2,
          solution: `$${s}$만큼 빼는 것은 $${s1}$만큼 빼고 이어서 $${s2}$만큼 더 빼는 것과 같으므로 □ 안에 알맞은 수는 $${s2}$이다.`
        };
      }
    }
  });

  // 묶음 7 (문항 9, 10, 4단계): 빈칸에 알맞은 수를 바르게 구한 사람 고르기
  T.push({
    id: 'w41407',
    name: '□ 안에 알맞은 수를 바르게 구한 사람 찾기',
    pages: [9, 10],
    level: 4,
    gen(R) {
      const nameSets = [
        ['윤상', '현우', '민서', '지아', '도윤'],
        ['진우', '재준', '정서', '서연', '하준'],
        ['민준', '서윤', '예준', '지호', '수아'],
        ['시우', '하은', '주원', '지유', '건우']
      ];
      const names = R.pick(nameSets);
      const c = R.pick([5, 10, 15, 20, 25]);
      const ans = R.int(3, 12);
      const sum = c * ans;
      let b = R.int(10, sum - 15);
      if (b === c) b += 5;
      const a = sum - b;
      const diff = Math.abs(b - c);
      const compWord = c < b ? `${diff}만큼 더 작은 수` : `${diff}만큼 더 큰 수`;
      const wrongCompWord = c < b ? `${diff}만큼 더 큰 수` : `${diff}만큼 더 작은 수`;
      const wrongVal = c < b ? a + diff : Math.max(1, a - diff);

      const p1 = `${names[0]}: $${a}+${b}=${sum}$이므로 □ 안에 알맞은 수는 $${sum}$야.`;
      const p2 = `${names[1]}: $${a}+${b}=${sum}$이고 $${sum}$${H.josa(String(sum), '과와')} □$\\times${c}$의 크기가 같으므로 □ 안에 알맞은 수는 $${ans}$야.`;
      const p3 = `${names[2]}: $${c}$${H.josa(String(c), '은는')} $${b}$보다 ${compWord}이므로 □ 안에 알맞은 수는 $${a}$보다 ${wrongCompWord}인 $${wrongVal}$야.`;
      const p4 = `${names[3]}: 등호 양쪽에 $${c}$${H.josa(String(c), '이가')} 있으므로 □ 안에 알맞은 수는 $${a}$야.`;
      const p5 = `${names[4]}: $${a}+${b}=${sum}$이므로 □ 안에 알맞은 수는 $${sum}+${c}=${sum + c}$야.`;

      const ch = H.choices(R, p2, [p1, p3, p4, p5]);

      return {
        question: '□ 안에 알맞은 수를 바르게 설명한 사람을 고르세요.',
        figure: {
          tool: 'drawCalcLayoutE129H',
          input: { mode: 'eqRows', boxed: true, lines: [`${a} + ${b} = □ × ${c}`] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a}+${b}=${sum}$이고 $${ans}\\times${c}=${sum}$이므로 □ 안에 알맞은 수를 바르게 구한 사람은 ${names[1]}이다.`
      };
    }
  });

  // 묶음 8 (문항 11, 2단계): 보기에서 크기가 같은 두 양을 찾아 등식으로 나타내기
  T.push({
    id: 'w41408',
    name: '크기가 같은 두 양을 찾아 등식으로 나타내기',
    pages: [11],
    level: 2,
    gen(R) {
      const m1 = R.int(6, 12), m2 = R.int(3, 5);
      const prod = m1 * m2; // 18~60
      const a1 = R.int(34, 55), a2 = R.int(30, 45);
      const sum = a1 + a2;
      const sub2 = R.int(15, 35);
      let gap = R.int(5, 15);
      while (prod + gap === sum || prod + gap === prod) gap++;
      const sub1 = prod + sub2 + gap;
      const a1_p1 = R.int(10, a1 - 8);
      const a1_p2 = a1 - a1_p1;
      const div1 = prod;
      const div2 = m2;

      const e1 = `${m1} × ${m2}`;
      const e2 = `${a1} + ${a2}`;
      const e3 = `${sub1} − ${sub2}`;
      const e4 = `${a1_p1} + ${a1_p2} + ${a2}`;
      const e5 = `${div1} ÷ ${div2}`;

      const t1 = `${m1}\\times${m2}`;
      const t2 = `${a1}+${a2}`;
      const t3 = `${sub1}-${sub2}`;
      const t4 = `${a1_p1}+${a1_p2}+${a2}`;
      const t5 = `${div1}\\div${div2}`;

      const correct = `$${t2}=${t4}$`;
      const wrongs = [
        `$${t1}=${t5}$`,
        `$${t2}=${t3}$`,
        `$${t1}=${t3}$`,
        `$${t3}=${t4}$`,
        `$${t4}=${t5}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '<보기>에서 크기가 같은 두 양을 찾아 등호를 사용하여 식으로 나타내려고 합니다. 바르게 나타낸 식을 고르세요.',
        figure: {
          tool: 'drawCalcLayoutE129H',
          input: {
            mode: 'eqRows',
            title: '<보기>',
            boxed: true,
            cols: 2,
            lines: [e1, e2, e3, e4, e5]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${t2}=${sum}$이고 $${t4}=${sum}$이므로 크기가 같은 두 양을 등호로 나타내면 ${correct}이다.`
      };
    }
  });

  // 묶음 9 (문항 12, 3단계): 보기(가~마)에서 크기가 같은 두 양의 기호 찾기
  T.push({
    id: 'w41409',
    name: '보기에서 크기가 같은 두 양의 기호 고르기',
    pages: [12],
    level: 3,
    gen(R) {
      const a1 = R.int(24, 48), a2 = R.int(25, 49);
      const d = R.int(2, 7);
      const b1 = a1 - d, b2 = a2 + d;
      const c1 = a1, c2 = a2 + R.int(2, 6);

      let m1 = R.int(8, 15);
      const m2 = R.int(3, 5);
      while ([a1 + a2, c1 + c2].includes(m1 * m2)) m1++;
      const d2 = R.int(6, 9), d1 = d2 * R.int(6, 9);

      const items = R.shuffle([
        { expr: `${a1} + ${a2}`, match: true },
        { expr: `${b1} + ${b2}`, match: true },
        { expr: `${c1} + ${c2}`, match: false },
        { expr: `${m1} × ${m2}`, match: false },
        { expr: `${d1} ÷ ${d2}`, match: false }
      ]);

      const labels = ['가', '나', '다', '라', '마'];
      const lines = items.map((it, idx) => `${labels[idx]}. ${it.expr}`);
      const matched = items.map((it, idx) => it.match ? labels[idx] : null).filter(Boolean);
      const correct = `${matched[0]}, ${matched[1]}`;

      const allPairs = [
        '가, 나', '가, 다', '가, 라', '가, 마',
        '나, 다', '나, 라', '나, 마',
        '다, 라', '다, 마', '라, 마'
      ];
      const wrongs = allPairs.filter(p => p !== correct);
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '<보기>에서 크기가 같은 두 양을 찾아 등호를 사용하여 식으로 나타내려고 합니다. 알맞은 기호를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCalcLayoutE129H',
          input: {
            mode: 'eqRows',
            title: '<보기>',
            boxed: true,
            cols: 2,
            align: 'left',
            lines
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a1}+${a2}=${a1 + a2}$이고 $${b1}+${b2}=${b1 + b2}$이므로 크기가 같은 두 양은 ${correct}이다.`
      };
    }
  });

  // 묶음 10 (문항 13, 14, 3단계): 수 배열표에서 가로줄과 세로줄 규칙 찾기
  T.push({
    id: 'w41410',
    name: '수 배열표에서 가로줄과 세로줄의 규칙 찾기',
    pages: [13, 14],
    level: 3,
    gen(R) {
      const colStep = R.pick([10, 20, 30, 50]);
      const rowStep = R.pick([100, 200]);
      const base = R.int(1, 3) * 100 + R.int(1, 9);
      const rows = [];
      for (let r = 0; r < 5; r++) {
        const row = [];
        const rBase = base + (4 - r) * rowStep;
        for (let c = 0; c < 5; c++) {
          row.push(rBase + c * colStep);
        }
        rows.push(row);
      }

      const sampleRowStart = rows[1][0];
      const sampleColStart = rows[0][3];

      const botEqs = [
        `[가로줄] ${sampleRowStart}부터 시작하여 오른쪽으로 [㉠]씩 커집니다.`,
        `[세로줄] ${sampleColStart}부터 시작하여 아래쪽으로 [㉡]씩 작아집니다.`
      ];

      const correct = `㉠ $${colStep}$, ㉡ $${rowStep}$`;
      const wrongs = [
        `㉠ $${rowStep}$, ㉡ $${colStep}$`,
        `㉠ $${colStep}$, ㉡ $${colStep}$`,
        `㉠ $${rowStep}$, ㉡ $${rowStep}$`,
        `㉠ $${colStep * 2}$, ㉡ $${rowStep}$`,
        `㉠ $${colStep}$, ㉡ $${rowStep / 2}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '수 배열표를 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTableE128H',
          input: { mode: 'grid', rows, botEqs }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `가로줄은 오른쪽으로 $${colStep}$씩 커지고, 세로줄은 아래쪽으로 $${rowStep}$씩 작아진다.`
      };
    }
  });

  // 묶음 11 (문항 15, 2단계): 수 배열표에서 세로줄(아래쪽으로 커지는) 규칙 찾기
  T.push({
    id: 'w41411',
    name: '수 배열표에서 세로줄의 증가 규칙 찾기',
    pages: [15],
    level: 2,
    gen(R) {
      const rowStep = R.pick([500, 1000, 2000]);
      const colStep = R.pick([100, 200]);
      const base = R.int(1, 3) * 1000 + R.int(1, 9) * 10;
      const rows = [];
      for (let r = 0; r < 4; r++) {
        const row = [];
        for (let c = 0; c < 4; c++) {
          row.push(base + r * rowStep + c * colStep);
        }
        rows.push(row);
      }

      const startVal = rows[0][0];
      const botEqs = [
        `[규칙] ${startVal}부터 시작하여 아래쪽으로 [□]씩 커집니다.`
      ];

      return {
        question: '수 배열표를 보고 세로줄에서 규칙을 찾아 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawTableE128H',
          input: { mode: 'grid', rows, botEqs }
        },
        answer: rowStep,
        solution: `세로줄의 수는 $${startVal}$부터 시작하여 아래쪽으로 $${rowStep}$씩 커진다.`
      };
    }
  });

  // 묶음 12 (문항 16, 3단계): 수 배열표에서 ㉠, ㉡에 알맞은 수 구하기
  T.push({
    id: 'w41412',
    name: '수 배열표에서 빈칸 ㉠, ㉡에 알맞은 수 구하기',
    pages: [16],
    level: 3,
    gen(R) {
      const rowStep = R.pick([1000, 2000]);
      const colStep = R.pick([100, 200]);
      const base = R.int(1, 3) * 1000 + R.int(1, 9);
      const r1 = R.int(1, 2), c1 = R.int(2, 3);
      let r2 = R.int(3, 4), c2 = R.int(3, 4);
      if (r1 === r2 && c1 === c2) r2 = 4;

      const rows = [];
      let ans1 = 0, ans2 = 0;
      for (let r = 0; r < 5; r++) {
        const row = [];
        for (let c = 0; c < 5; c++) {
          const val = base + r * rowStep + c * colStep;
          if (r === r1 && c === c1) {
            ans1 = val;
            row.push('㉠');
          } else if (r === r2 && c === c2) {
            ans2 = val;
            row.push('㉡');
          } else {
            row.push(val);
          }
        }
        rows.push(row);
      }

      const correct = `㉠ $${ans1}$, ㉡ $${ans2}$`;
      const wrongs = [
        `㉠ $${ans2}$, ㉡ $${ans1}$`,
        `㉠ $${ans1 + colStep}$, ㉡ $${ans2}$`,
        `㉠ $${ans1}$, ㉡ $${ans2 + colStep}$`,
        `㉠ $${ans1 - colStep}$, ㉡ $${ans2 - colStep}$`,
        `㉠ $${ans1 + rowStep}$, ㉡ $${ans2 - rowStep}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '수 배열표를 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawTableE128H',
          input: { mode: 'grid', rows }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `오른쪽으로 $${colStep}$씩 커지고 아래쪽으로 $${rowStep}$씩 커지므로 ㉠은 $${ans1}$, ㉡은 $${ans2}$이다.`
      };
    }
  });

  // 묶음 13 (문항 17, 4단계): 수 배열에서 ㉠, ㉡에 알맞은 수 각각 구하기
  T.push({
    id: 'w41413',
    name: '수 배열에서 규칙을 찾아 ㉠, ㉡ 구하기',
    pages: [17],
    level: 4,
    gen(R) {
      const step = R.pick([250, 350, 450, 550]);
      const start = R.int(3, 9) * 100 + 50;
      const seq = [];
      for (let i = 0; i < 7; i++) seq.push(start + i * step);

      const i1 = R.int(2, 3);
      const i2 = R.int(5, 6);
      const ans1 = seq[i1];
      const ans2 = seq[i2];

      const items = seq.map((v, idx) => idx === i1 ? '㉠' : (idx === i2 ? '㉡' : v));
      const correct = `㉠ $${ans1}$, ㉡ $${ans2}$`;
      const wrongs = [
        `㉠ $${ans1 + 100}$, ㉡ $${ans2}$`,
        `㉠ $${ans1}$, ㉡ $${ans2 + 100}$`,
        `㉠ $${ans1 - 100}$, ㉡ $${ans2 - 100}$`,
        `㉠ $${ans2}$, ㉡ $${ans1}$`,
        `㉠ $${ans1 + step}$, ㉡ $${ans2 - step}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: '수 배열의 규칙을 찾아 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawSeqE128H',
          input: { mode: 'row', items }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${start}$부터 시작하여 오른쪽으로 $${step}$씩 커지는 규칙이므로 ㉠은 $${ans1}$, ㉡은 $${ans2}$이다.`
      };
    }
  });

  // 묶음 14 (문항 18, 19, 3단계): 2줄 연결 상자에서 나눗셈/곱셈 규칙으로 빈칸 구하기
  T.push({
    id: 'w41414',
    name: '수 배열의 규칙에 맞게 빈칸에 알맞은 수 쓰기',
    pages: [18, 19],
    level: 3,
    gen(R) {
      const ratio = R.pick([2, 3, 4]);
      const maxLast = ratio === 4 ? 6 : (ratio === 3 ? 12 : 40);
      const last = R.int(2, maxLast);
      const vals = new Array(6);
      vals[5] = last;
      for (let i = 4; i >= 0; i--) {
        vals[i] = vals[i + 1] * ratio;
      }

      const blankIdx = R.int(1, 4);
      const ans = vals[blankIdx];
      const displayVals = vals.map((v, idx) => idx === blankIdx ? '□' : v);
      const col = R.pick(['초록', '파랑', '분홍']);

      return {
        question: '수 배열의 규칙에 맞게 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawSeqBoxE127H',
          input: { mode: 'chain', values: displayVals, perRow: 3, color: col }
        },
        answer: ans,
        solution: `$${vals[0]}$부터 시작하여 $${ratio}$씩 나눈 몫이 다음 칸에 있으므로 □ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  // 묶음 15 (문항 20, 2단계): 수 배열표에서 세로줄(위쪽으로 작아지는) 규칙 찾기
  T.push({
    id: 'w41415',
    name: '수 배열표에서 세로줄의 감소 규칙 찾기',
    pages: [20],
    level: 2,
    gen(R) {
      const rowStep = R.pick([100, 200, 300]);
      const colStep = R.pick([10, 20]);
      const base = R.int(1, 3) * 100 + R.int(1, 6) * 10;
      const rows = [];
      for (let r = 0; r < 4; r++) {
        const row = [];
        for (let c = 0; c < 4; c++) {
          row.push(base + r * rowStep + c * colStep);
        }
        rows.push(row);
      }

      const botVal = rows[3][0];
      const botEqs = [
        `[규칙] ${botVal}부터 시작하여 위쪽으로 [□]씩 작아집니다.`
      ];

      return {
        question: '수 배열표를 보고 세로줄에 나타난 규칙을 찾아 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawTableE128H',
          input: { mode: 'grid', rows, botEqs }
        },
        answer: rowStep,
        solution: `세로줄의 수는 $${botVal}$부터 시작하여 위쪽으로 $${rowStep}$씩 작아진다.`
      };
    }
  });

  // 묶음 16 (문항 21, 22, 3단계): 구름 모양 수 배열에서 곱셈/나눗셈 규칙과 빈칸 찾기
  T.push({
    id: 'w41416',
    name: '수 배열에서 규칙과 빈칸에 알맞은 수 찾기',
    pages: [21, 22],
    level: 3,
    gen(R) {
      const isMul = R.int(0, 1) === 1;
      const col = R.pick(['초록', '파랑', '분홍']);

      if (isMul) {
        const k = R.pick([2, 3]);
        const maxStart = k === 3 ? 7 : 25;
        const start = R.int(2, maxStart);
        const vals = [start];
        for (let i = 1; i < 6; i++) vals.push(vals[i - 1] * k);
        const lastVal = vals[5];
        const disp = [vals[0], vals[1], vals[2], vals[3], vals[4], '㉢'];

        const correct = `㉠ $${start}$, ㉡ $${k}$, ㉢ $${lastVal}$`;
        const wrongs = [
          `㉠ $${start}$, ㉡ $${k + 1}$, ㉢ $${lastVal}$`,
          `㉠ $${start}$, ㉡ $${k}$, ㉢ $${vals[4] * (k + 1)}$`,
          `㉠ $${k}$, ㉡ $${start}$, ㉢ $${lastVal}$`,
          `㉠ $${start}$, ㉡ $${k}$, ㉢ $${vals[4] + k}$`,
          `㉠ $${ vals[1] }$, ㉡ $${k}$, ㉢ $${lastVal}$`
        ];
        const ch = H.choices(R, correct, wrongs);

        return {
          question: '수 배열을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawSeqBoxE127H',
            input: {
              values: disp,
              mode: 'cells',
              footer: '㉠에서 시작하여 ㉡씩 곱한 수가 오른쪽에 있습니다.'
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${start}$에서 시작하여 $${k}$씩 곱한 수가 오른쪽에 있으므로 ㉠은 $${start}$, ㉡은 $${k}$, ㉢은 $${vals[4]}\\times${k}=${lastVal}$이다.`
        };
      } else {
        const k = R.pick([2, 3]);
        const maxLast = k === 3 ? 9 : 25;
        const lastVal = R.int(3, maxLast);
        const vals = new Array(6);
        vals[5] = lastVal;
        for (let i = 4; i >= 0; i--) vals[i] = vals[i + 1] * k;
        const start = vals[0];
        const disp = [vals[0], vals[1], vals[2], vals[3], vals[4], '㉢'];

        const correct = `㉠ $${start}$, ㉡ $${k}$, ㉢ $${lastVal}$`;
        const wrongs = [
          `㉠ $${start}$, ㉡ $${k + 1}$, ㉢ $${lastVal}$`,
          `㉠ $${start}$, ㉡ $${k}$, ㉢ $${vals[4] - k}$`,
          `㉠ $${k}$, ㉡ $${start}$, ㉢ $${lastVal}$`,
          `㉠ $${start}$, ㉡ $${k}$, ㉢ $${lastVal * k}$`,
          `㉠ $${vals[1]}$, ㉡ $${k}$, ㉢ $${lastVal}$`
        ];
        const ch = H.choices(R, correct, wrongs);

        return {
          question: '수 배열을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawSeqBoxE127H',
            input: {
              values: disp,
              mode: 'cells',
              footer: '㉠에서 시작하여 ㉡씩 나눈 몫이 오른쪽에 있습니다.'
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${start}$에서 시작하여 $${k}$씩 나눈 몫이 오른쪽에 있으므로 ㉠은 $${start}$, ㉡은 $${k}$, ㉢은 $${vals[4]}\\div${k}=${lastVal}$이다.`
        };
      }
    }
  });

  return {
    unit: 'w414',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w414',e)}}
