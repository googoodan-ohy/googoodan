// ---- w628
if(!CALLS['w628']){CALLS['w628']=1;try{
/**
 * drawTreeMeasurew628(input) : 나무 줄기에 줄자를 둘러 둘레를 재는 그림과 지름 빈칸을 그린다.
 * 필드: circLabel(둘레 문자열, 예: '78.5 cm'), startTick(시작 눈금 정수, 예: 75), blank(빈칸 기호, 예: '□')
 * 예시: { circLabel: '78.5 cm', startTick: 75, blank: '□' }
 */
function drawTreeMeasurew628(input) {
  const circLabel = String(input.circLabel || '78.5 cm');
  const st = Number(input.startTick != null ? input.startTick : 75);
  const blank = String(input.blank || '□');
  const W = 320, H = 200;
  const cx = 236, cy = 86, r = 60;
  const rulerY = 94, rulerH = 28;

  const numMatch = /[-+]?\d+(?:\.\d+)?/.exec(circLabel);
  const circVal = numMatch ? Number(numMatch[0]) : (st + 3.5);
  const centerTick = Math.round(circVal);
  const tickStep = Math.max(1, Number(input.tickStep || 1));

  const maxDigits = Math.max(
    String(Math.floor(centerTick - 2 * tickStep)).length,
    String(Math.ceil(centerTick + 2 * tickStep)).length
  );
  const pxPerUnit = maxDigits <= 2 ? 22 : (maxDigits === 3 ? 26 : 28);
  const fs = Number(input.fontSize || (maxDigits <= 2 ? 10 : (maxDigits === 3 ? 9.5 : 8.8)));
  const estLabelW = maxDigits * fs * 0.62;
  const minGap = 6;
  const labelStep = Math.max(1, Number(input.labelStep || Math.ceil((estLabelW + minGap) / (pxPerUnit * tickStep))));
  const safeHalf = 47;

  const valToX = (v) => cx + (v - circVal) * pxPerUnit;
  const minV = Math.floor(circVal - (r + 12) / pxPerUnit) - tickStep;
  const maxV = Math.ceil(circVal + (r + 12) / pxPerUnit) + tickStep;

  let ticks = '';
  for (let v = minV; v <= maxV; v += tickStep) {
    const x = valToX(v);
    if (x >= cx - r - 4 && x <= cx + r + 4) {
      ticks += `<line x1="${x.toFixed(1)}" y1="${rulerY}" x2="${x.toFixed(1)}" y2="${rulerY + 9}" stroke="#1B3A5B" stroke-width="1.5"/>`;
      const showLabel = (((v - centerTick) / tickStep) % labelStep === 0);
      if (showLabel && x - estLabelW / 2 >= cx - safeHalf && x + estLabelW / 2 <= cx + safeHalf) {
        ticks += `<text x="${x.toFixed(1)}" y="${rulerY + 21}" font-size="${fs}" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${v}</text>`;
      }
    }
    const hx = valToX(v + tickStep / 2);
    if (hx >= cx - r - 4 && hx <= cx + r + 4) {
      ticks += `<line x1="${hx.toFixed(1)}" y1="${rulerY}" x2="${hx.toFixed(1)}" y2="${rulerY + 5.5}" stroke="#1B3A5B" stroke-width="1"/>`;
    }
  }

  const pointerX = valToX(circVal);
  const clipId = 'magClipw628_' + Math.abs(Math.round(circVal * 100));
  const blankSvg = blank === '□'
    ? `<rect x="218" y="156" width="44" height="28" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>`
    : `<rect x="218" y="156" width="44" height="28" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/><text x="240" y="176" font-size="16" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${blank}</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs><clipPath id="${clipId}"><circle cx="${cx}" cy="${cy}" r="${r - 1.5}"/></clipPath></defs>
    <ellipse cx="92" cy="182" rx="72" ry="10" fill="#AEDDCF"/>
    <path d="M 58 30 Q 63 100 43 180 L 141 180 Q 121 100 126 30 Z" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>
    <line x1="76" y1="45" x2="73" y2="165" stroke="#176E5C" stroke-width="1.2" opacity="0.5"/>
    <line x1="106" y1="40" x2="110" y2="170" stroke="#176E5C" stroke-width="1.2" opacity="0.5"/>
    <rect x="55" y="102" width="74" height="10" rx="2" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>
    <line x1="129" y1="107" x2="${cx - r}" y2="${cy + 4}" stroke="#ED764B" stroke-width="1.8" stroke-dasharray="4,3"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF" stroke="#176E5C" stroke-width="2.2"/>
    <g clip-path="url(#${clipId})">
      <rect x="${cx - r - 2}" y="${rulerY}" width="${r * 2 + 4}" height="${rulerH}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>
      ${ticks}
    </g>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#176E5C" stroke-width="2.2"/>
    <line x1="${pointerX.toFixed(1)}" y1="${rulerY - 10}" x2="${pointerX.toFixed(1)}" y2="${rulerY + 10}" stroke="#E2553A" stroke-width="2.2"/>
    <text x="${cx}" y="68" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">${circLabel}</text>
    <text x="196" y="176" font-size="16" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">지름</text>
    ${blankSvg}
    <text x="278" y="176" font-size="16" fill="#1B3A5B" text-anchor="middle" font-family="sans-serif">cm</text>
  </svg>`;
}

const NEW_TOOLS = {
  drawTreeMeasurew628: function (input) { return drawTreeMeasurew628(input); }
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

  // 묶음 1 (문항 1, 4단계): 비례식이 아닌 것 고르기 (소수·분수·자연수 혼합)
  T.push({
    id: 'w62801',
    name: '비례식이 아닌 것 찾기',
    pages: [1],
    level: 4,
    gen(R) {
      const pairs = [
        [1, 4], [2, 3], [3, 5], [2, 7], [3, 4], [4, 5], [2, 5], [3, 7], [5, 6], [4, 7], [5, 8], [3, 8]
      ];
      const picked = R.sample(pairs, 5);
      const makeTrue = (ab, style) => {
        const [a, b] = ab;
        const k = R.int(2, 5);
        if (style === 0) {
          return `$${a} : ${b} = ${a * k} : ${b * k}$`;
        } else if (style === 1) {
          const m = R.pick([2, 3, 4]);
          const da = (a * m / 10).toFixed(1);
          const db = (b * m / 10).toFixed(1);
          return `$${da} : ${db} = ${a * k} : ${b * k}$`;
        } else if (style === 2) {
          const den = R.pick([5, 7, 9, 11]);
          return `$\\frac{${a}}{${den}} : \\frac{${b}}{${den}} = ${a * k} : ${b * k}$`;
        } else {
          const da = (a / 10).toFixed(1);
          return `$${da} : ${b} = ${a * k} : ${b * 10 * k}$`;
        }
      };

      const wrongs = [];
      for (let i = 0; i < 4; i++) {
        wrongs.push(makeTrue(picked[i], i % 4));
      }

      const [fa, fb] = picked[4];
      const fk = R.int(2, 4);
      const falseMode = R.int(0, 2);
      let correct = '';
      let explain = '';
      if (falseMode === 0) {
        const dec = ((fb - 1) / 10).toFixed(1);
        const r1 = fa * fk;
        const r2 = fb * fk;
        correct = `$\\frac{${fa}}{${fb}} : ${dec} = ${r1} : ${r2}$`;
        explain = `$\\frac{${fa}}{${fb}} : ${dec}$에서 외항의 곱과 내항의 곱이 같지 않으므로 비례식이 아니다.`;
      } else if (falseMode === 1) {
        const r1 = fb * fk;
        const r2 = fa * fk;
        correct = `$${fa} : ${fb} = ${r1} : ${r2}$`;
        explain = `$${fa} : ${fb}$의 비율은 $\\frac{${fa}}{${fb}}$이고 $${r1} : ${r2}$의 비율은 $\\frac{${r1}}{${r2}}$이므로 두 비의 비율이 같지 않다.`;
      } else {
        const den = R.pick([5, 7, 9]);
        const r1 = fa * fk;
        const r2 = fb * fk + 1;
        correct = `$\\frac{${fa}}{${den}} : \\frac{${fb}}{${den}} = ${r1} : ${r2}$`;
        explain = `외항의 곱과 내항의 곱이 같지 않으므로 비례식이 아니다.`;
      }

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '비례식이 아닌 것을 고르세요.',
        choices,
        answer,
        solution: explain
      };
    }
  });

  // 묶음 2 (문항 2, 3, 4단계): 비례식을 이용하여 물건값 구하기
  T.push({
    id: 'w62802',
    name: '비례식을 이용하여 물건값 구하기',
    pages: [2, 3],
    level: 4,
    gen(R) {
      const items = [
        { name: '귤', unit: '개', prices: [300, 400, 500, 600, 700, 800] },
        { name: '사과', unit: '개', prices: [800, 900, 1000, 1200, 1500] },
        { name: '지우개', unit: '개', prices: [200, 300, 400, 500, 600] },
        { name: '연필', unit: '자루', prices: [400, 500, 600, 700, 800] },
        { name: '공책', unit: '권', prices: [700, 800, 900, 1000, 1200] },
        { name: '볼펜', unit: '자루', prices: [600, 700, 800, 900, 1000] },
        { name: '배', unit: '개', prices: [1500, 1800, 2000, 2500] },
        { name: '복숭아', unit: '개', prices: [1000, 1200, 1400, 1600] }
      ];
      const it = R.pick(items);
      const unitPrice = R.pick(it.prices);
      const cnts = R.sample([3, 4, 5, 6, 7, 8, 9], 2);
      const c1 = cnts[0], c2 = cnts[1];
      const p1 = c1 * unitPrice;
      const p2 = c2 * unitPrice;
      const form = R.int(0, 1);
      const question = form === 0
        ? `${it.name} $${c1}$${it.unit}의 값은 $${p1}$원입니다. 같은 ${it.name} $${c2}$${it.unit}의 값은 얼마인지 구하세요.`
        : `${it.name} $${c1}$${it.unit}는 $${p1}$원입니다. 같은 ${it.name} $${c2}$${it.unit}의 값은 얼마인지 구하세요.`;
      return {
        question,
        answer: p2,
        solution: `구하는 값을 □원이라 하면 $${c1} : ${p1} = ${c2} :$ □이다. 외항의 곱과 내항의 곱이 같으므로 $${c1} \\times$ □ $= ${p1} \\times ${c2}$, □ $= ${p2}$이다.`
      };
    }
  });

  // 묶음 3, 7 (문항 4, 5, 11, 12, 3단계): 원주와 지름의 관계 표에서 원주율 구하기
  T.push({
    id: 'w62803',
    name: '원주와 지름의 관계 표에서 원주율 구하기',
    pages: [4, 5, 11, 12],
    level: 3,
    gen(R) {
      const diams = R.sample([3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19], 2).sort((a, b) => a - b);
      const d1 = diams[0], d2 = diams[1];
      const pi = 3.14;
      const c1 = (d1 * pi).toFixed(2);
      const c2 = (d2 * pi).toFixed(2);
      const style = R.int(0, 1);
      const headers = style === 0
        ? ['원주', '지름', '원주율(원주÷지름)']
        : ['원주(cm)', '지름(cm)', '(원주)÷(지름)'];
      const rows = style === 0
        ? [[`${c1} cm`, `${d1} cm`, '㉠'], [`${c2} cm`, `${d2} cm`, '㉡']]
        : [[c1, d1, '㉠'], [c2, d2, '㉡']];
      const colors = ['초록', '파랑', '주황', '분홍'];
      const correct = '$3.14$, $3.14$';
      const wrongs = [
        '$3.1$, $3.14$',
        '$3.14$, $3.1$',
        '$3.1$, $3.1$',
        '$3$, $3$',
        '$6.28$, $6.28$'
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '원주와 지름의 관계를 나타낸 표입니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCircBoxTableE223H',
          input: {
            mode: 'table',
            headers,
            rows,
            headerColor: R.pick(colors)
          }
        },
        choices,
        answer,
        solution: `(원주) $\\div$ (지름)을 계산하면 ㉠ $${c1} \\div ${d1} = 3.14$, ㉡ $${c2} \\div ${d2} = 3.14$이다.`
      };
    }
  });

  // 묶음 4 (문항 6, 2단계): 원주율을 바르게 나타낸 식 고르기
  T.push({
    id: 'w62804',
    name: '원주율을 바르게 나타낸 식 고르기',
    pages: [6],
    level: 2,
    gen(R) {
      const termPairs = [
        ['원주', '지름', '반지름'],
        ['원주', '지름의 길이', '반지름의 길이'],
        ['원의 둘레', '지름', '반지름'],
        ['원의 둘레', '지름의 길이', '반지름의 길이']
      ];
      const [cName, dName, rName] = R.pick(termPairs);
      const kind = R.int(0, 2);
      if (kind > 0) {
        const pn = '원주율';
        let qq, correct, wrongs, sol;
        if (kind === 1) {
          qq = `${dName}${H.josa(dName, '을를')} 구하는 식으로 알맞은 것을 고르세요. (원주율을 이용합니다.)`;
          correct = `(${cName}) $\\div$ (${pn})`;
          wrongs = [`(${cName}) $\\times$ (${pn})`, `(${pn}) $\\div$ (${cName})`, `(${cName}) $\\div$ (${dName})`, `(${dName}) $\\times$ (${pn})`, `(${rName}) $\\times$ (${pn})`];
          sol = `(${cName}) $\\div$ (${dName}) $=$ (${pn})이므로 (${dName}) $=$ (${cName}) $\\div$ (${pn})이다.`;
        } else {
          qq = `${cName}${H.josa(cName, '을를')} 구하는 식으로 알맞은 것을 고르세요. (원주율을 이용합니다.)`;
          correct = `(${dName}) $\\times$ (${pn})`;
          wrongs = [`(${dName}) $\\div$ (${pn})`, `(${rName}) $\\times$ (${pn})`, `(${cName}) $\\div$ (${pn})`, `(${pn}) $\\div$ (${dName})`, `(${cName}) $\\div$ (${dName})`];
          sol = `(${cName}) $\\div$ (${dName}) $=$ (${pn})이므로 (${cName}) $=$ (${dName}) $\\times$ (${pn})이다.`;
        }
        const ch = H.choices(R, correct, wrongs);
        return { question: qq, choices: ch.choices, answer: ch.answer, solution: sol };
      }
      const qVariants = [
        '다음에서 원주율을 바르게 나타낸 것을 고르세요.',
        '원주율을 구하는 식으로 알맞은 것을 고르세요.',
        '원주율에 대한 설명으로 바른 것을 고르세요.'
      ];
      const correct = `(${cName}) $\\div$ (${dName})`;
      const wrongs = [
        `(${cName}) $\\times$ (${rName})`,
        `(${cName}) $\\div$ (${rName})`,
        `(${dName}) $\\times$ (${cName})`,
        `(${dName}) $\\div$ (${cName})`,
        `(${cName}) $\\times$ (${dName})`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: R.pick(qVariants),
        choices,
        answer,
        solution: `원주율은 원주를 지름으로 나눈 값으로, (원주율) $=$ (${cName}) $\\div$ (${dName})이다.`
      };
    }
  });

  // 묶음 5 (문항 7, 8, 4단계): 크기가 다른 두 고리의 (원주)÷(지름) 비교하기
  T.push({
    id: 'w62805',
    name: '두 원의 (원주)÷(지름) 비교하기',
    pages: [7, 8],
    level: 4,
    gen(R) {
      const pi = R.pick([3.1, 3.14]);
      const ds = R.sample([12, 14, 15, 16, 18, 19, 20, 22, 24, 25, 26, 28, 30], 2).sort((a, b) => a - b);
      const d1 = ds[0], d2 = ds[1];
      const c1 = Number((d1 * pi).toFixed(2));
      const c2 = Number((d2 * pi).toFixed(2));
      const colorPairs = [
        ['파랑', '초록'],
        ['주황', '분홍'],
        ['보라', '파랑'],
        ['초록', '주황']
      ];
      const [col1, col2] = R.pick(colorPairs);
      const correct = `$${c1} \\div ${d1} = ${c2} \\div ${d2}$`;
      const wrongs = [
        `$${c1} \\div ${d1} > ${c2} \\div ${d2}$`,
        `$${c1} \\div ${d1} < ${c2} \\div ${d2}$`,
        `$${c1} \\div ${d1} > ${pi}$`,
        `$${c2} \\div ${d2} < ${pi}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '크기가 다른 원 모양의 고리가 있습니다. 두 고리의 (원주) $\\div$ (지름)의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawCircGeoE223H',
          input: {
            mode: 'twoCompare',
            style: 'rings',
            left: { dimType: 'diam', dimLabel: `${d1} cm`, subText: `원주: ${c1} cm`, color: col1 },
            right: { dimType: 'diam', dimLabel: `${d2} cm`, subText: `원주: ${c2} cm`, color: col2 },
            showCircleOp: true
          }
        },
        choices,
        answer,
        solution: `왼쪽 고리의 (원주) $\\div$ (지름) $= ${c1} \\div ${d1} = ${pi}$이고, 오른쪽 고리의 (원주) $\\div$ (지름) $= ${c2} \\div ${d2} = ${pi}$이므로 두 값은 같다.`
      };
    }
  });

  // 묶음 6 (문항 9, 10, 2단계): 원에서 원주(또는 지름·반지름·원의 중심)를 나타내는 기호 찾기
  T.push({
    id: 'w62806',
    name: '원의 구성 요소 기호 찾기',
    pages: [9, 10],
    level: 2,
    gen(R) {
      const labelSets = [
        ['가', '나', '다', '라'],
        ['㉠', '㉡', '㉢', '㉣'],
        ['A', 'B', 'C', 'D']
      ];
      const base = R.pick(labelSets);
      const perm = R.shuffle(base);
      // drawCircGeoE223H mode:'parts' labels 순서: [원의 중심, 반지름, 지름, 원주]
      const targets = [
        { idx: 3, name: '원주', desc: '원의 둘레를 원주라고 하므로' },
        { idx: 2, name: '지름', desc: '원의 중심을 지나는 선분을 지름이라고 하므로' },
        { idx: 1, name: '반지름', desc: '원의 중심과 원 위의 한 점을 이은 선분을 반지름이라고 하므로' },
        { idx: 0, name: '원의 중심', desc: '원의 한가운데 점을 원의 중심이라고 하므로' }
      ];
      const t = R.pick(targets);
      const correct = perm[t.idx];
      return {
        question: `그림에서 ${t.name}${H.josa(t.name, '을를')} 나타내는 기호를 쓰세요.`,
        figure: {
          tool: 'drawCircGeoE223H',
          input: {
            mode: 'parts',
            labels: ['center', 'rad', 'diam', 'circ'].map((tg, i) => ({ target: tg, text: perm[i], box: true })),
            color: R.pick(['파랑', '초록', '주황', '분홍', '보라'])
          }
        },
        answer: correct,
        solution: `${t.desc} ${t.name}${H.josa(t.name, '을를')} 나타내는 기호는 ${correct}이다.`
      };
    }
  });

  // 묶음 8 (문항 13, 14, 4단계): 부채/물건의 원주율을 구하고 원주율의 성질 알기
  T.push({
    id: 'w62807',
    name: '원주율을 구하고 원주율의 성질 알기',
    pages: [13, 14],
    level: 4,
    gen(R) {
      const subMode = R.int(0, 1);
      if (subMode === 0) {
        const dSmall = R.pick([4, 5, 6, 7, 8]);
        const dBig = dSmall * R.pick([4, 5, 6]);
        const cSmall = Number((dSmall * 3.14 + R.pick([0.01, -0.01])).toFixed(2));
        const cBig = Number((dBig * 3.14 + R.pick([-0.02, 0.02, -0.03])).toFixed(2));
        const correct = '$3.14$, $3.14$, 일정합니다';
        const wrongs = [
          '$3.14$, $3.14$, 변합니다',
          '$3.1$, $3.14$, 일정합니다',
          '$3.14$, $3.1$, 변합니다',
          '$3.15$, $3.15$, 변합니다'
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `그림의 작은 원(지름 $${dSmall}\\text{ cm}$, 원주 $${cSmall}\\text{ cm}$)과 큰 원(지름 $${dBig}\\text{ cm}$, 원주 $${cBig}\\text{ cm}$)의 (원주) $\\div$ (지름)을 반올림하여 소수 둘째 자리까지 각각 구한 값과, 아래 문장의 ㉠에 들어갈 알맞은 말을 차례로 짝 지은 것을 고르세요.\n「원의 크기와 상관없이 (원주) $\\div$ (지름)의 값은 ㉠.」`,
          figure: {
            tool: 'drawCircSceneE223H',
            input: {
              mode: 'fan',
              bigDiam: `${dBig} cm`,
              smallDiam: `${dSmall} cm`
            }
          },
          choices,
          answer,
          solution: `작은 원은 $${cSmall} \\div ${dSmall} \\approx 3.14$, 큰 원은 $${cBig} \\div ${dBig} \\approx 3.14$이고, 원의 크기와 상관없이 (원주) $\\div$ (지름)의 값은 일정하다.`
        };
      } else {
        const objPairs = [
          ['시계', '징'],
          ['접시', '훌라후프'],
          ['동전', '수레바퀴'],
          ['냄비 뚜껑', '원형 탁자']
        ];
        const [o1, o2] = R.pick(objPairs);
        const d1 = R.pick([15, 20, 25, 30]);
        const d2 = R.pick([35, 40, 45, 50]);
        const c1 = Number((d1 * 3.14).toFixed(2));
        const c2 = Number((d2 * 3.14).toFixed(2));
        const correct = '$3.14$, $3.14$, 원주율';
        const wrongs = [
          '$3.14$, $3.14$, 지름',
          '$3.14$, $3.14$, 원주',
          '$3.1$, $3.1$, 반지름',
          '$6.28$, $6.28$, 원주율'
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `여러 가지 원 모양 물건의 원주와 지름을 재어 나타낸 표입니다. ㉠, ㉡에 알맞은 수와 아래 문장의 ㉢에 알맞은 말을 차례로 짝 지은 것을 고르세요.\n「원의 크기가 달라도 ㉢은 같습니다.」`,
          figure: {
            tool: 'drawCircBoxTableE223H',
            input: {
              mode: 'table',
              headers: ['물건', o1, o2],
              rows: [
                ['원주(cm)', c1, c2],
                ['지름(cm)', d1, d2],
                ['원주율', '㉠', '㉡']
              ],
              firstColShade: true,
              headerColor: R.pick(['초록', '파랑', '주황'])
            }
          },
          choices,
          answer,
          solution: `㉠ $${c1} \\div ${d1} = 3.14$, ㉡ $${c2} \\div ${d2} = 3.14$이고, 원의 크기가 달라도 원주율은 같다.`
        };
      }
    }
  });

  // 묶음 9, 10 (문항 15, 16, 3단계): 지름이 주어진 원의 원주 구하기
  T.push({
    id: 'w62808',
    name: '지름이 주어진 원의 원주 구하기',
    pages: [15, 16],
    level: 3,
    gen(R) {
      const d = R.int(3, 35);
      const pi = R.pick([3, 3.1, 3.14]);
      const ans = Number((d * pi).toFixed(2));
      const col = R.pick(['파랑', '초록', '주황', '분홍', '보라']);
      return {
        question: `원의 원주는 몇 $\\text{cm}$인지 구하세요. (원주율: $${pi}$)`,
        figure: {
          tool: 'drawCircGeoE223H',
          input: {
            mode: 'single',
            dimType: 'diam',
            dimLabel: `${d} cm`,
            color: col
          }
        },
        answer: ans,
        solution: `(원주) $=$ (지름) $\\times$ (원주율) $= ${d} \\times ${pi} = ${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 11, 12 (문항 17, 18, 4단계): 반지름이 주어진 원의 원주 구하기
  T.push({
    id: 'w62809',
    name: '반지름이 주어진 원의 원주 구하기',
    pages: [17, 18],
    level: 4,
    gen(R) {
      const r = R.int(3, 25);
      const pi = R.pick([3, 3.1, 3.14]);
      const ans = Number((r * 2 * pi).toFixed(2));
      const col = R.pick(['파랑', '초록', '주황', '분홍', '보라']);
      return {
        question: `원의 원주는 몇 $\\text{cm}$인지 구하세요. (원주율: $${pi}$)`,
        figure: {
          tool: 'drawCircGeoE223H',
          input: {
            mode: 'single',
            dimType: 'rad',
            dimLabel: `${r} cm`,
            color: col
          }
        },
        answer: ans,
        solution: `(원주) $=$ (반지름) $\\times 2 \\times$ (원주율) $= ${r} \\times 2 \\times ${pi} = ${ans}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 13, 14 (문항 19, 20, 3단계): 원주와 원주율이 주어졌을 때 지름 구하기
  T.push({
    id: 'w62810',
    name: '원주를 알 때 원의 지름 구하기',
    pages: [19, 20],
    level: 3,
    gen(R) {
      const d = R.int(6, 36);
      const pi = R.pick([3.1, 3.14]);
      const circ = Number((d * pi).toFixed(2));
      const col = R.pick(['파랑', '초록', '주황', '분홍', '보라']);
      return {
        question: `원의 지름은 몇 $\\text{cm}$인지 구하세요.`,
        figure: {
          tool: 'drawCircleBasicE226H',
          input: {
            mode: 'single',
            dimType: 'd',
            dLabel: '',
            color: col,
            infoBox: [`원주 : ${circ} cm`, `원주율 : ${pi}`]
          }
        },
        answer: d,
        solution: `(지름) $=$ (원주) $\\div$ (원주율) $= ${circ} \\div ${pi} = ${d}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 15, 16 (문항 21, 22, 4단계): 원주가 주어졌을 때 반지름 빈칸 구하기
  T.push({
    id: 'w62811',
    name: '원주를 알 때 원의 반지름 구하기',
    pages: [21, 22],
    level: 4,
    gen(R) {
      const r = R.int(4, 25);
      const pi = R.pick([3.1, 3.14]);
      const circ = Number((r * 2 * pi).toFixed(2));
      const col = R.pick(['파랑', '초록', '주황', '분홍', '보라']);
      return {
        question: `원주가 $${circ}\\text{ cm}$일 때 □ 안에 알맞은 수를 쓰세요. (원주율: $${pi}$)`,
        figure: {
          tool: 'drawCircGeoE223H',
          input: {
            mode: 'single',
            dimType: 'rad',
            dimLabel: '[□] cm',
            color: col
          }
        },
        answer: r,
        solution: `(반지름) $=$ (원주) $\\div$ (원주율) $\\div 2 = ${circ} \\div ${pi} \\div 2 = ${r}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 17 (문항 23, 3단계): 지름과 반지름이 섞여 있을 때 가장 큰(또는 가장 작은) 원 찾기
  T.push({
    id: 'w62812',
    name: '지름과 반지름을 비교하여 가장 큰 원 찾기',
    pages: [23],
    level: 3,
    gen(R) {
      const findMax = R.int(0, 1) === 0;
      const rads = R.sample([4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 11, 12], 5).sort((a, b) => a - b);
      const targetIdx = findMax ? 4 : 0;
      const makeLabel = (r, forceType) => {
        const useDiam = forceType !== undefined ? forceType : (R.int(0, 1) === 0 || !Number.isInteger(r));
        if (useDiam) {
          return `지름이 $${r * 2}\\text{ cm}$인 원`;
        } else {
          return `반지름이 $${r}\\text{ cm}$인 원`;
        }
      };
      const correct = makeLabel(rads[targetIdx]);
      const wrongs = [];
      for (let i = 0; i < 5; i++) {
        if (i === targetIdx) continue;
        wrongs.push(makeLabel(rads[i], i % 2 === 0));
      }
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `다음 중 가장 ${findMax ? '큰' : '작은'} 원을 고르세요.`,
        choices,
        answer,
        solution: `원의 크기를 비교하려면 모두 지름(또는 반지름)으로 바꾸어 비교한다. 지름이 가장 ${findMax ? '긴' : '짧은'} 원은 「${correct}」(지름 $${rads[targetIdx] * 2}\\text{ cm}$)이다.`
      };
    }
  });

  // 묶음 18 (문항 24, 2단계): 반지름이 주어졌을 때 가장 작은(또는 가장 큰) 원 찾기
  T.push({
    id: 'w62813',
    name: '반지름을 비교하여 가장 작은 원 찾기',
    pages: [24],
    level: 2,
    gen(R) {
      const findMin = R.int(0, 1) === 0;
      const rads = R.sample([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], 5).sort((a, b) => a - b);
      const targetR = findMin ? rads[0] : rads[4];
      const correct = `반지름이 $${targetR}\\text{ cm}$인 원`;
      const wrongs = rads.filter(r => r !== targetR).map(r => `반지름이 $${r}\\text{ cm}$인 원`);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `다음 중 가장 ${findMin ? '작은' : '큰'} 원을 고르세요.`,
        choices,
        answer,
        solution: `반지름이 가장 ${findMin ? '짧을수록' : '길수록'} ${findMin ? '작은' : '큰'} 원이므로 반지름이 $${targetR}\\text{ cm}$인 원이 가장 ${findMin ? '작다' : '크다'}.`
      };
    }
  });

  // 묶음 19 (문항 25, 26, 4단계): 바퀴를 여러 바퀴 굴렸을 때 움직인 거리 구하기
  T.push({
    id: 'w62814',
    name: '바퀴가 굴러간 거리 구하기',
    pages: [25, 26],
    level: 4,
    gen(R) {
      const wheelTypes = [
        { name: '자동차 바퀴', action: '움직인' },
        { name: '타이어', action: '굴러간' },
        { name: '자전거 바퀴', action: '나아간' },
        { name: '굴렁쇠', action: '굴러간' },
        { name: '바퀴 자', action: '움직인' }
      ];
      const wt = R.pick(wheelTypes);
      const mode = R.int(0, 1);
      let r, turns, pi, dist;
      if (mode === 0) {
        r = R.pick([22.5, 27.5, 32.5, 37.5, 42.5, 47.5, 15, 25, 35, 45]);
        turns = R.pick([5, 10, 20]);
        pi = 3.14;
        dist = Number((r * 2 * pi * turns).toFixed(2));
      } else {
        r = R.pick([20, 25, 30, 35, 40, 45, 50, 60, 70, 80]);
        turns = R.pick([2, 3, 4, 5, 6, 8]);
        pi = 3.14;
        dist = Number((r * 2 * pi * turns).toFixed(2));
      }
      return {
        question: `반지름이 $${r}\\text{ cm}$인 ${wt.name}${H.josa(wt.name, '을를')} 일직선으로 $${turns}$바퀴 굴렸습니다. ${wt.name}${H.josa(wt.name, '이가')} ${wt.action} 거리는 몇 $\\text{cm}$인지 구하세요. (원주율: $${pi}$)`,
        answer: dist,
        solution: `한 바퀴 굴러간 거리는 원주와 같으므로 $${r} \\times 2 \\times ${pi} = ${Number((r * 2 * pi).toFixed(2))}(\\text{cm})$이다. 따라서 $${turns}$바퀴 굴러간 거리는 $${Number((r * 2 * pi).toFixed(2))} \\times ${turns} = ${dist}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 20 (문항 27, 3단계): 나무의 둘레가 주어졌을 때 나무의 지름 구하기
  T.push({
    id: 'w62815',
    name: '나무의 둘레를 알 때 지름 구하기',
    pages: [27],
    level: 3,
    gen(R) {
      const objs = [
        { name: '나무', part: '둘레' },
        { name: '원기둥', part: '둘레' },
        { name: '원형 기둥', part: '둘레' },
        { name: '통나무', part: '둘레' }
      ];
      const ob = R.pick(objs);
      const d = R.int(12, 48);
      const pi = R.pick([3.1, 3.14]);
      const circ = Number((d * pi).toFixed(2));
      return {
        question: `${ob.name}의 ${ob.part}가 $${circ}\\text{ cm}$일 때 ${ob.name}의 지름은 몇 $\\text{cm}$인지 구하세요. (원주율: $${pi}$)`,
        answer: d,
        solution: `(${ob.name}의 지름) $=$ (둘레) $\\div$ (원주율) $= ${circ} \\div ${pi} = ${d}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 21 (문항 28, 4단계): 줄자로 잰 나무의 둘레 그림을 보고 지름 구하기
  T.push({
    id: 'w62816',
    name: '줄자로 잰 나무의 둘레 그림을 보고 지름 구하기',
    pages: [28],
    level: 4,
    gen(R) {
      const d = R.int(12, 50);
      const pi = 3.14;
      const circ = Number((d * pi).toFixed(2));
      const startTick = Math.max(10, Math.floor(circ) - 3);
      return {
        question: `나무의 둘레의 길이가 그림과 같을 때 나무의 지름을 구하여 □ 안에 알맞은 수를 쓰세요. (원주율: $3.14$)`,
        figure: {
          tool: 'drawTreeMeasurew628',
          input: {
            circLabel: `${circ} cm`,
            startTick,
            fontSize: 7,
            blank: '□'
          }
        },
        answer: d,
        solution: `(나무의 지름) $=$ (나무의 둘레) $\\div$ (원주율) $= ${circ} \\div 3.14 = ${d}(\\text{cm})$이다.`
      };
    }
  });

  // 묶음 22 (문항 29, 4단계): 정육각형·원주·정사각형의 둘레 비교로 원주 어림하기
  T.push({
    id: 'w62817',
    name: '정육각형과 정사각형의 둘레로 원주 어림하기',
    pages: [29],
    level: 4,
    gen(R) {
      const variant = R.int(0, 1);
      if (variant === 0) {
        const correct = '$3$, $4$';
        const wrongs = [
          '$2$, $4$',
          '$3$, $6$',
          '$4$, $6$',
          '$2$, $3$',
          '$4$, $3$'
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `원 안에 그린 정육각형의 둘레와 원 밖에 그린 정사각형의 둘레를 이용하여 원주를 어림하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n(원의 지름) $\\times$ ㉠ $<$ (원주) $<$ (원의 지름) $\\times$ ㉡`,
          figure: {
            tool: 'drawCircleBasicE226H',
            input: {
              mode: 'polyCompare',
              color: R.pick(['파랑', '초록', '주황'])
            }
          },
          choices,
          answer,
          solution: `정육각형의 둘레는 (원의 지름) $\\times 3$이고 정사각형의 둘레는 (원의 지름) $\\times 4$이므로 ㉠은 $3$, ㉡은 $4$이다.`
        };
      } else {
        const r = R.int(2, 12);
        const d = r * 2;
        const hexP = d * 3;
        const sqP = d * 4;
        const correct = `$${hexP}$, $${sqP}$`;
        const wrongs = [
          `$${r * 3}$, $${r * 4}$`,
          `$${d * 2}$, $${d * 4}$`,
          `$${d * 3}$, $${d * 6}$`,
          `$${sqP}$, $${hexP}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: `반지름이 $${r}\\text{ cm}$인 원이 있습니다. 그림을 보고 이 원의 원주 범위를 구할 때, ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n㉠ $\\text{cm} <$ (원주) $<$ ㉡ $\\text{cm}$`,
          figure: {
            tool: 'drawCircleBasicE226H',
            input: {
              mode: 'polyCompare',
              sideLabel: `${r} cm`,
              dLabel: `${d} cm`,
              color: R.pick(['파랑', '초록', '주황'])
            }
          },
          choices,
          answer,
          solution: `정육각형의 둘레는 $${r} \\times 6 = ${hexP}(\\text{cm})$이고 정사각형의 둘레는 $${d} \\times 4 = ${sqP}(\\text{cm})$이므로 ㉠은 $${hexP}$, ㉡은 $${sqP}$이다.`
        };
      }
    }
  });

  // 묶음 23 (문항 30, 31, 4단계): 원주와 가장 비슷한 길이의 선분 기호 찾기
  T.push({
    id: 'w62818',
    name: '원주와 가장 비슷한 길이의 선분 찾기',
    pages: [30, 31],
    level: 4,
    gen(R) {
      const d = R.pick([2, 3, 4]);
      const exactCells = Math.round(d * 3.14); // 6, 9, 13
      // 보기 가~마 다섯 선분 (정답 ±1 은 헷갈리므로 제외) (검증 병렬 B)
      const others = R.shuffle([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6].map(o => exactCells + o).filter(v => v >= 2)).slice(0, 4);
      const perm = R.shuffle([exactCells, ...others]);
      const labels = ['가', '나', '다', '라', '마'];
      const segs = labels.map((lb, idx) => ({ label: lb, cm: perm[idx] }));
      const ansIdx = perm.indexOf(exactCells);
      const correct = labels[ansIdx];
      const { choices, answer } = H.choices(R, correct, ['가', '나', '다', '라', '마'].filter(x => x !== correct));
      return {
        question: `지름이 $${d}\\text{ cm}$인 원의 원주와 가장 비슷한 길이를 찾아 기호를 고르세요.`,
        figure: {
          tool: 'drawCircRulerE223H',
          input: {
            mode: 'tickSegments',
            diam: d,
            segs,
            color: R.pick(['파랑', '초록', '주황', '분홍'])
          }
        },
        choices,
        answer,
        solution: `원의 원주는 지름의 약 $3$배보다 조금 더 길므로 $${d} \\times 3.14 = ${(d * 3.14).toFixed(2)}(\\text{cm})$와 가장 비슷한 $${exactCells}\\text{ cm}$ 길이인 ${correct}이다.`
      };
    }
  });

  // 묶음 24 (문항 32, 33, 4단계): 모든 동전이 들어가는 저금통 구멍의 길이 구하기
  T.push({
    id: 'w62819',
    name: '저금통 구멍의 최소 길이 구하기',
    pages: [32, 33],
    level: 4,
    gen(R) {
      const coinSets = [
        [
          { name: '500', d: 2.65 },
          { name: '100', d: 2.4 },
          { name: '50', d: 2.16 }
        ],
        [
          { name: '500', d: 2.65 },
          { name: '100', d: 2.4 },
          { name: '10', d: 1.8 }
        ],
        [
          { name: '500', d: 2.7 },
          { name: '100', d: 2.4 },
          { name: '50', d: 2.2 }
        ],
        [
          { name: '100', d: 2.4 },
          { name: '50', d: 2.16 },
          { name: '10', d: 1.8 }
        ]
      ];
      const DL = { '500': [2.6, 2.65, 2.7, 2.75], '100': [2.3, 2.35, 2.4, 2.45], '50': [2.1, 2.15, 2.2], '10': [1.7, 1.8, 1.9] };
      const allNames = ['500', '100', '50', '10'];
      const skip = R.int(0, 3);
      const set = allNames.filter((x, i) => i !== skip).map(nm => ({ name: nm, d: R.pick(DL[nm]) }));
      const pi = 3.14;
      const headers = set.map(c => `${c.name}원 동전`);
      const row = set.map(c => `${Number((c.d * pi).toFixed(4))} cm`);
      const maxCoin = set[0];
      const minCoin = set[2];
      const midCoin = set[1];
      const correct = `$${maxCoin.name}$, $${maxCoin.d}$`;
      const wrongs = [
        `$${midCoin.name}$, $${midCoin.d}$`,
        `$${minCoin.name}$, $${minCoin.d}$`,
        `$${maxCoin.name}$, $${midCoin.d}$`,
        `$${midCoin.name}$, $${maxCoin.d}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `우유갑 저금통에 표에 둘레가 나온 세 동전을 모두 넣을 수 있도록 구멍을 내려면 저금통 구멍의 길이는 몇 $\\text{cm}$보다 길어야 하는지 구하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요. (원주율: $3.14$)\n「저금통 구멍의 길이는 ㉠원짜리 동전의 지름 ㉡ $\\text{cm}$보다 길어야 합니다.」`,
        figure: {
          tool: 'drawCircBoxTableE223H',
          input: {
            mode: 'table',
            headers,
            rows: [row],
            headerColor: R.pick(['초록', '파랑', '주황', '분홍'])
          }
        },
        choices,
        answer,
        solution: `세 동전이 모두 들어가려면 둘레가 가장 긴 $${maxCoin.name}$원짜리 동전의 지름보다 길어야 한다. $${Number((maxCoin.d * pi).toFixed(4))} \\div 3.14 = ${maxCoin.d}(\\text{cm})$이므로 ㉠은 $${maxCoin.name}$, ㉡은 $${maxCoin.d}$이다.`
      };
    }
  });

  // 묶음 25 (문항 34, 1단계): 지름이 주어진 원의 원주 구하는 식의 빈칸 채우기
  T.push({
    id: 'w62820',
    name: '지름으로 원주를 구하는 식 완성하기',
    pages: [34],
    level: 1,
    gen(R) {
      const d = R.int(3, 25);
      const pi = R.pick([3.1, 3.14]);
      const circ = Number((d * pi).toFixed(2));
      const correct = `$${d}$, $${circ}$`;
      const wrongs = [
        `$${d * 2}$, $${Number((d * 2 * pi).toFixed(2))}$`,
        `$${d}$, $${Number((d * 3).toFixed(2))}$`,
        `$${d / 2}$, $${Number((d / 2 * pi).toFixed(2))}$`,
        `$${circ}$, $${d}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `원의 원주를 구하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요. (원주율: $${pi}$)\n(원주) $=$ (지름) $\\times$ (원주율) $=$ ㉠ $\\times ${pi} =$ ㉡ $(\\text{cm})$`,
        figure: {
          tool: 'drawCircGeoE223H',
          input: {
            mode: 'single',
            dimType: 'diam',
            dimLabel: `${d} cm`,
            color: R.pick(['파랑', '초록', '주황', '분홍'])
          }
        },
        choices,
        answer,
        solution: `원의 지름이 $${d}\\text{ cm}$이므로 ㉠은 $${d}$이고, ㉡은 $${d} \\times ${pi} = ${circ}$이다.`
      };
    }
  });

  // 묶음 26 (문항 35, 2단계): 지름 또는 반지름이 주어진 원의 원주 구하는 식 완성하기
  T.push({
    id: 'w62821',
    name: '지름 또는 반지름으로 원주를 구하는 식 완성하기',
    pages: [35],
    level: 2,
    gen(R) {
      const useRad = R.int(0, 1) === 1;
      const pi = R.pick([3.1, 3.14]);
      const val = R.int(3, 20);
      const circ = useRad ? Number((val * 2 * pi).toFixed(2)) : Number((val * pi).toFixed(2));
      const correct = `$${val}$, $${circ}$`;
      const wrongs = [
        `$${val * 2}$, $${Number((val * 2 * pi).toFixed(2)) === circ ? Number((val * pi).toFixed(2)) : Number((val * 2 * pi).toFixed(2))}$`,
        `$${val}$, $${Number((val * 3).toFixed(2))}$`,
        `$${circ}$, $${val}$`,
        `$${val + 1}$, $${Number(((val + 1) * (useRad ? 2 : 1) * pi).toFixed(2))}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      const eqLine = useRad
        ? `(원주) $=$ (반지름) $\\times 2 \\times$ (원주율) $=$ ㉠ $\\times 2 \\times ${pi} =$ ㉡ $(\\text{cm})$`
        : `(원주) $=$ (지름) $\\times$ (원주율) $=$ ㉠ $\\times ${pi} =$ ㉡ $(\\text{cm})$`;
      return {
        question: `원의 원주를 구하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요. (원주율: $${pi}$)\n${eqLine}`,
        figure: {
          tool: 'drawCircGeoE223H',
          input: {
            mode: 'single',
            dimType: useRad ? 'rad' : 'diam',
            dimLabel: `${val} cm`,
            color: R.pick(['파랑', '초록', '주황', '분홍', '보라'])
          }
        },
        choices,
        answer,
        solution: useRad
          ? `반지름이 $${val}\\text{ cm}$이므로 ㉠은 $${val}$이고, ㉡은 $${val} \\times 2 \\times ${pi} = ${circ}$이다.`
          : `지름이 $${val}\\text{ cm}$이므로 ㉠은 $${val}$이고, ㉡은 $${val} \\times ${pi} = ${circ}$이다.`
      };
    }
  });

  // 묶음 27 (문항 36, 37, 3단계): 원주가 주어졌을 때 지름을 구하는 식 완성하기
  T.push({
    id: 'w62822',
    name: '원주로 지름을 구하는 식 완성하기',
    pages: [36, 37],
    level: 3,
    gen(R) {
      const d = R.int(4, 28);
      const pi = R.pick([3.1, 3.14]);
      const circ = Number((d * pi).toFixed(2));
      const correct = `$${circ}$, $${d}$`;
      const wrongs = [
        `$${d}$, $${circ}$`,
        `$${circ}$, $${d / 2}$`,
        `$${circ}$, $${d * 2}$`,
        `$${Number((circ / 2).toFixed(2))}$, $${d}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `원주가 $${circ}\\text{ cm}$일 때 지름을 구하려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요. (원주율: $${pi}$)\n(지름) $=$ (원주) $\\div$ (원주율) $=$ ㉠ $\\div ${pi} =$ ㉡ $(\\text{cm})$`,
        figure: {
          tool: 'drawCircGeoE223H',
          input: {
            mode: 'single',
            dimType: 'diam',
            dimLabel: '[㉡] cm',
            subText: `원주 : ${circ} cm`,
            color: R.pick(['파랑', '초록', '주황', '분홍', '보라'])
          }
        },
        choices,
        answer,
        solution: `원주가 $${circ}\\text{ cm}$이므로 ㉠은 $${circ}$이고, ㉡은 $${circ} \\div ${pi} = ${d}$이다.`
      };
    }
  });

  return {
    unit: 'w628',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return FIXQ(H.norm(t.gen(H.rng(seed))));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w628',e)}}
