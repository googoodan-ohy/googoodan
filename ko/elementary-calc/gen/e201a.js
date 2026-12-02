// ---- e201a
if(!CALLS['e201a']){CALLS['e201a']=1;try{

/** drawDigitComparee201a(input) : 두 세 자리 수의 자릿값 비교 선과 위·아래 빈칸 동그라미를 그린다 (7쪽)
 *  input: { a:350, b:420, pos:0|1|2, topLabel:'㉠', botLabel:'㉡' } */
function drawDigitComparee201a(input) {
  const aStr = String(input.a || 350);
  const bStr = String(input.b || 420);
  const pos = input.pos != null ? input.pos : 0;
  const topLabel = input.topLabel || '㉠';
  const botLabel = input.botLabel || '㉡';
  const W = 250, H = 98;
  const ax = [46, 63, 80];
  const bx = [170, 187, 204];
  const da = aStr[pos];
  const db = bStr[pos];
  const x1 = ax[pos];
  const x2 = bx[pos];
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  for (let i = 0; i < 3; i++) {
    const colA = i === pos ? '#E2553A' : '#1B3A5B';
    const colB = i === pos ? '#E2553A' : '#1B3A5B';
    s += `<text x="${ax[i]}" y="34" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="${colA}">${aStr[i]}</text>`;
    s += `<text x="${bx[i]}" y="34" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="${colB}">${bStr[i]}</text>`;
  }
  s += `<circle cx="125" cy="26" r="16" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
  s += `<text x="125" y="32" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#E2553A">${topLabel}</text>`;

  s += `<line x1="${x1 - 7}" y1="40" x2="${x1 + 7}" y2="40" stroke="#ED764B" stroke-width="2"/>`;
  s += `<line x1="${x2 - 7}" y1="40" x2="${x2 + 7}" y2="40" stroke="#ED764B" stroke-width="2"/>`;
  s += `<polyline points="${x1},40 ${x1},74 96,74" fill="none" stroke="#ED764B" stroke-width="1.6"/>`;
  s += `<polyline points="${x2},40 ${x2},74 154,74" fill="none" stroke="#ED764B" stroke-width="1.6"/>`;

  s += `<text x="104" y="80" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">${da}</text>`;
  s += `<circle cx="125" cy="74" r="12" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
  s += `<text x="125" y="79" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#E2553A">${botLabel}</text>`;
  s += `<text x="146" y="80" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B">${db}</text>`;
  s += `</svg>`;
  return s;
}

/** drawTwoNumCircleComparee201a(input) : 두 수와 가운데 비교 동그라미 빈칸을 그린다 (8, 9, 11쪽)
 *  input: { a:246, b:249, blank:'□' } */
function drawTwoNumCircleComparee201a(input) {
  const a = input.a != null ? input.a : 246;
  const b = input.b != null ? input.b : 249;
  const blank = input.blank || '□';
  const W = 220, H = 56;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<text x="72" y="36" text-anchor="end" font-family="sans-serif" font-size="22" font-weight="bold" fill="#1B3A5B">${a}</text>`;
  s += `<circle cx="110" cy="28" r="17" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
  s += `<text x="110" y="34" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#E2553A">${blank}</text>`;
  s += `<text x="148" y="36" text-anchor="start" font-family="sans-serif" font-size="22" font-weight="bold" fill="#1B3A5B">${b}</text>`;
  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawDigitComparee201a,
  drawTwoNumCircleComparee201a
};

REGISTER((function (H) {
  const T = [];

  // 1쪽 상단: 100씩 뛰어서 세기 (가운데 수)
  T.push({
    id: 'e201a01',
    name: '100씩 뛰어서 세기 (가운데 수 찾기)',
    pages: [1],
    level: 1,
    gen(R) {
      const h = R.int(1, 7);
      const t = R.int(0, 9);
      const o = R.int(0, 9);
      const a = h * 100 + t * 10 + o;
      const b = a + 100;
      const c = a + 200;
      const color = R.pick(['민트', '노랑', '분홍', '하늘']);
      return {
        question: '$100$씩 뛰어서 셀 때 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawJumpSeqE32H',
          input: {
            mode: 'chain',
            color,
            sequences: [{ items: [a, '□', c], perRow: 3 }]
          }
        },
        answer: b,
        solution: `$${a}$에서 $100$씩 뛰어서 세면 백의 자리 숫자가 $1$씩 커지므로 □ 안에 알맞은 수는 $${b}$이다.`
      };
    }
  });

  // 1쪽 중단: 10씩 뛰어서 세기 (가운데 수)
  T.push({
    id: 'e201a02',
    name: '10씩 뛰어서 세기 (가운데 수 찾기)',
    pages: [1],
    level: 1,
    gen(R) {
      const h = R.int(1, 9);
      const t = R.int(0, 7);
      const o = R.int(0, 9);
      const a = h * 100 + t * 10 + o;
      const b = a + 10;
      const c = a + 20;
      const color = R.pick(['민트', '노랑', '분홍', '하늘']);
      return {
        question: '$10$씩 뛰어서 셀 때 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawJumpSeqE32H',
          input: {
            mode: 'chain',
            color,
            sequences: [{ items: [a, '□', c], perRow: 3 }]
          }
        },
        answer: b,
        solution: `$${a}$에서 $10$씩 뛰어서 세면 십의 자리 숫자가 $1$씩 커지므로 □ 안에 알맞은 수는 $${b}$이다.`
      };
    }
  });

  // 1쪽 하단: 1씩 뛰어서 세기 (가운데 수)
  T.push({
    id: 'e201a03',
    name: '1씩 뛰어서 세기 (가운데 수 찾기)',
    pages: [1],
    level: 1,
    gen(R) {
      const h = R.int(1, 9);
      const t = R.int(0, 8);
      const o = R.int(0, 8);
      const a = h * 100 + t * 10 + o;
      const b = a + 1;
      const c = a + 2;
      const color = R.pick(['민트', '노랑', '분홍', '하늘']);
      return {
        question: '$1$씩 뛰어서 셀 때 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawJumpSeqE32H',
          input: {
            mode: 'chain',
            color,
            sequences: [{ items: [a, '□', c], perRow: 3 }]
          }
        },
        answer: b,
        solution: `$${a}$에서 $1$씩 뛰어서 세면 $1$씩 커지므로 □ 안에 알맞은 수는 $${b}$이다.`
      };
    }
  });

  // 2, 3, 5쪽: 뛰어 세는 규칙을 찾아 빈 곳에 알맞은 수 넣기 (6칸 연결 상자)
  T.push({
    id: 'e201a04',
    name: '뛰어 세는 규칙을 찾아 빈칸 채우기',
    pages: [2, 3, 5],
    level: 2,
    gen(R) {
      const step = R.pick([1, 5, 10, 50, 100]);
      let start;
      if (step === 100) {
        start = R.int(1, 4) * 100 + R.int(0, 9) * 10 + R.int(0, 9);
      } else if (step === 50) {
        start = R.int(1, 6) * 100 + R.int(0, 4) * 10 + R.pick([0, 0, 4]);
      } else if (step === 10) {
        start = R.int(1, 8) * 100 + R.int(1, 4) * 10 + R.int(0, 9);
      } else if (step === 5) {
        start = R.int(1, 8) * 100 + R.int(2, 6) * 10 + R.int(1, 4);
      } else {
        start = R.int(1, 9) * 100 + R.int(0, 8) * 10 + R.int(1, 8);
      }
      const seq = [];
      for (let i = 0; i < 6; i++) seq.push(start + i * step);

      const patterns2 = [
        [2, 4],
        [1, 4],
        [3, 4],
        [1, 3],
        [2, 5]
      ];
      const patterns3 = [
        [2, 3, 5],
        [1, 2, 5],
        [1, 3, 5],
        [2, 4, 5],
        [3, 4, 5]
      ];
      const use3 = R.int(0, 1) === 1;
      const bIdxs = use3 ? R.pick(patterns3) : R.pick(patterns2);
      const labels = use3 ? ['㉠', '㉡', '㉢'] : ['㉠', '㉡'];
      const items = seq.slice();
      for (let i = 0; i < bIdxs.length; i++) {
        items[bIdxs[i]] = labels[i];
      }
      const ansVals = bIdxs.map(idx => seq[idx]);
      const correct = ansVals.map(v => `$${v}$`).join(', ');

      const wrongs = [];
      const deltas = [
        step === 10 ? 100 : 10,
        -step,
        step,
        step === 1 ? 10 : 1,
        step * 2
      ];
      for (const d of deltas) {
        const w1 = ansVals.map((v, i) => `$${v + (i === 0 ? d : 0)}$`).join(', ');
        const w2 = ansVals.map((v, i) => `$${v + (i === ansVals.length - 1 ? d : 0)}$`).join(', ');
        const w3 = ansVals.map(v => `$${v + d}$`).join(', ');
        wrongs.push(w1, w2, w3);
      }

      const ch = H.choices(R, correct, wrongs);
      const color = R.pick(['민트', '노랑', '분홍', '하늘']);
      const labelStr = labels.join(', ');
      return {
        question: `뛰어 세는 규칙을 찾아 ${labelStr}에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawJumpSeqE32H',
          input: {
            mode: 'chain',
            color,
            sequences: [{ items, perRow: 3 }]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${start}$부터 $${step}$씩 뛰어서 세는 규칙이므로 ${labels.map((l, i) => `${l} $=$ $${ansVals[i]}$`).join(', ')}이다.`
      };
    }
  });

  // 4, 6쪽: 수의 규칙을 찾아 빈칸과 규칙 완성하기
  T.push({
    id: 'e201a05',
    name: '수의 규칙을 찾아 다음 수와 규칙 쓰기',
    pages: [4, 6],
    level: 2,
    gen(R) {
      const ruleTypes = [
        { step: 100, dir: 'up' },
        { step: 10, dir: 'up' },
        { step: 50, dir: 'up' },
        { step: 1, dir: 'up' },
        { step: 11, dir: 'up' },
        { step: 101, dir: 'up' },
        { step: 1, dir: 'down' },
        { step: 10, dir: 'down' }
      ];
      const rt = R.pick(ruleTypes);
      const step = rt.step;
      const dir = rt.dir;
      let start;
      if (dir === 'up') {
        if (step === 100) start = R.int(1, 2) * 100 + R.pick([0, R.int(1, 9) * 10 + R.int(1, 9)]);
        else if (step === 101) start = R.int(1, 2) * 100 + R.int(1, 2);
        else if (step === 50) start = R.int(1, 5) * 100 + R.pick([0, 40, 50]);
        else if (step === 11) start = R.int(1, 8) * 100 + 11;
        else if (step === 10) start = R.int(1, 8) * 100 + R.int(0, 2) * 10 + R.int(1, 9);
        else start = R.int(1, 8) * 100 + R.int(1, 8) * 10 + R.int(0, 5);
      } else {
        if (step === 10) start = R.int(3, 9) * 100 + R.int(7, 9) * 10 + R.int(1, 9);
        else start = R.int(3, 9) * 100 + R.int(2, 8) * 10 + R.int(7, 9);
      }

      const sgn = dir === 'up' ? 1 : -1;
      const seq = [];
      for (let i = 0; i < 8; i++) seq.push(start + i * sgn * step);
      const given = seq.slice(0, 5);
      const a1 = seq[5], a2 = seq[6], a3 = seq[7];
      const correct = `$${a1}$, $${a2}$, $${a3}$, $${step}$`;

      const altStep = step === 10 ? 100 : step === 100 ? 10 : step === 1 ? 10 : 10;
      const wrongs = [
        `$${a1}$, $${a2}$, $${a3}$, $${altStep}$`,
        `$${a1 + sgn * step}$, $${a2 + sgn * step}$, $${a3 + sgn * step}$, $${step}$`,
        `$${given[4] + sgn * altStep}$, $${given[4] + 2 * sgn * altStep}$, $${given[4] + 3 * sgn * altStep}$, $${altStep}$`,
        `$${a1}$, $${a2 + sgn * 10}$, $${a3 + sgn * 10}$, $${step}$`,
        `$${a1 - sgn * step}$, $${a1}$, $${a2}$, $${step}$`
      ];

      const ch = H.choices(R, correct, wrongs);
      const dirWord = dir === 'up' ? '커지는' : '작아지는';
      return {
        question: '수의 규칙을 찾아 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawRuleBoxAndFlowe201a',
          input: {
            given,
            blanks: ['㉠', '㉡', '㉢'],
            ruleBlank: '㉣',
            dir
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${start}$부터 $${step}$씩 ${dirWord} 규칙이므로 ㉠ $=$ $${a1}$, ㉡ $=$ $${a2}$, ㉢ $=$ $${a3}$, ㉣ $=$ $${step}$이다.`
      };
    }
  });

  // 7쪽: 자리 숫자를 비교하여 두 세 자리 수의 크기 비교하기
  T.push({
    id: 'e201a06',
    name: '세 자리 수의 자리 숫자를 비교하여 크기 비교하기',
    pages: [7],
    level: 1,
    gen(R) {
      const pos = R.pick([0, 1, 2]);
      let h1 = R.int(1, 9), h2 = R.int(1, 9);
      let t1 = R.int(0, 9), t2 = R.int(0, 9);
      let o1 = R.int(0, 9), o2 = R.int(0, 9);

      if (pos === 0) {
        while (h1 === h2) h2 = R.int(1, 9);
      } else if (pos === 1) {
        h2 = h1;
        while (t1 === t2) t2 = R.int(0, 9);
      } else {
        h2 = h1;
        t2 = t1;
        while (o1 === o2) o2 = R.int(0, 9);
      }

      const a = h1 * 100 + t1 * 10 + o1;
      const b = h2 * 100 + t2 * 10 + o2;
      const sym = a > b ? '>' : '<';
      const rev = a > b ? '<' : '>';
      const placeNames = ['백', '십', '일'];
      const d1 = [h1, t1, o1][pos];
      const d2 = [h2, t2, o2][pos];

      const correct = `$${sym}$, $${sym}$`;
      const wrongs = [
        `$${rev}$, $${rev}$`,
        `$${sym}$, $${rev}$`,
        `$${rev}$, $${sym}$`,
        `$=$ , $${sym}$`,
        `$${sym}$, $=$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 수의 크기를 비교하여 ㉠, ㉡에 알맞은 기호를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDigitComparee201a',
          input: {
            a,
            b,
            pos,
            topLabel: '㉠',
            botLabel: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${placeNames[pos]}의 자리 숫자를 비교하면 $${d1} ${sym} ${d2}$이므로 $${a} ${sym} ${b}$이다.`
      };
    }
  });

  // 8, 9, 11쪽: 두 수의 크기 비교하기
  T.push({
    id: 'e201a07',
    name: '두 수의 크기 비교하기',
    pages: [8, 9, 11],
    level: 2,
    gen(R) {
      const mode = R.pick(['diffLen', 'hundreds', 'tens', 'ones', 'swapDigits']);
      let a, b;
      if (mode === 'diffLen') {
        const twoDigit = R.int(90, 99);
        const threeDigit = R.int(101, 145);
        if (R.int(0, 1) === 0) { a = twoDigit; b = threeDigit; }
        else { a = threeDigit; b = twoDigit; }
      } else if (mode === 'hundreds') {
        const h1 = R.int(1, 9);
        let h2 = R.int(1, 9);
        while (h1 === h2) h2 = R.int(1, 9);
        a = h1 * 100 + R.int(0, 9) * 10 + R.int(0, 9);
        b = h2 * 100 + R.int(0, 9) * 10 + R.int(0, 9);
      } else if (mode === 'tens') {
        const h = R.int(1, 9);
        const t1 = R.int(0, 9);
        let t2 = R.int(0, 9);
        while (t1 === t2) t2 = R.int(0, 9);
        a = h * 100 + t1 * 10 + R.int(0, 9);
        b = h * 100 + t2 * 10 + R.int(0, 9);
      } else if (mode === 'ones') {
        const h = R.int(1, 9);
        const t = R.int(0, 9);
        const o1 = R.int(0, 9);
        let o2 = R.int(0, 9);
        while (o1 === o2) o2 = R.int(0, 9);
        a = h * 100 + t * 10 + o1;
        b = h * 100 + t * 10 + o2;
      } else {
        const h = R.int(1, 9);
        const d1 = R.int(1, 9);
        let d2 = R.int(1, 9);
        while (d1 === d2) d2 = R.int(1, 9);
        a = h * 100 + d1 * 10 + d2;
        b = h * 100 + d2 * 10 + d1;
      }

      const askLarger = R.int(0, 1) === 0;
      const ans = askLarger ? Math.max(a, b) : Math.min(a, b);
      const word = askLarger ? '더 큰 수' : '더 작은 수';
      const sym = a > b ? '>' : '<';
      return {
        question: `두 수의 크기를 비교하여 ${word}를 쓰세요.`,
        figure: {
          tool: 'drawTwoNumCircleComparee201a',
          input: { a, b, blank: '○' }
        },
        answer: ans,
        solution: `$${a} ${sym} ${b}$이므로 ${word}는 $${ans}$이다.`
      };
    }
  });

  // 10쪽: 세 수의 크기를 비교하여 큰 수부터 차례로 쓰기
  T.push({
    id: 'e201a08',
    name: '세 수의 크기를 비교하여 큰 수부터 차례로 나열하기',
    pages: [10],
    level: 2,
    gen(R) {
      const style = R.pick(['mixH', 'sameH', 'withTwoDigit', 'closeH']);
      let nums = [];
      if (style === 'withTwoDigit') {
        const n1 = R.int(90, 99);
        const n2 = R.int(105, 149);
        let n3 = R.int(105, 149);
        while (n3 === n2) n3 = R.int(105, 149);
        nums = [n1, n2, n3];
      } else if (style === 'sameH') {
        const h = R.int(3, 8);
        const set = new Set();
        while (set.size < 3) {
          set.add(h * 100 + R.int(0, 9) * 10 + R.int(0, 9));
        }
        nums = Array.from(set);
      } else if (style === 'closeH') {
        const h = R.int(4, 8);
        const n1 = h * 100 + R.int(0, 2) * 10 + R.int(1, 9);
        const n2 = (h - 1) * 100 + R.int(7, 9) * 10 + R.int(1, 9);
        let n3 = (h - 1) * 100 + R.int(7, 9) * 10 + R.int(1, 9);
        while (n3 === n2) n3 = (h - 1) * 100 + R.int(7, 9) * 10 + R.int(1, 9);
        nums = [n1, n2, n3];
      } else {
        const set = new Set();
        while (set.size < 3) {
          set.add(R.int(200, 950));
        }
        nums = Array.from(set);
      }
      nums = R.shuffle(nums);
      const sorted = nums.slice().sort((x, y) => y - x);
      const [x, y, z] = sorted;
      const correct = `$${x}$, $${y}$, $${z}$`;
      const wrongs = [
        `$${x}$, $${z}$, $${y}$`,
        `$${y}$, $${x}$, $${z}$`,
        `$${y}$, $${z}$, $${x}$`,
        `$${z}$, $${y}$, $${x}$`,
        `$${z}$, $${x}$, $${y}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '큰 수부터 차례로 바르게 나열한 것을 고르세요.',
        figure: {
          tool: 'drawJumpSeqE32H',
          input: {
            mode: 'scattered',
            boxed: true,
            color: R.pick(['노랑', '민트', '분홍', '하늘']),
            items: nums
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${x} > ${y} > ${z}$이므로 큰 수부터 차례로 나열하면 $${x}$, $${y}$, $${z}$이다.`
      };
    }
  });

  // 12쪽: 세 수의 크기를 비교하여 작은 수부터 차례로 쓰기
  T.push({
    id: 'e201a09',
    name: '세 수의 크기를 비교하여 작은 수부터 차례로 나열하기',
    pages: [12],
    level: 2,
    gen(R) {
      const style = R.pick(['mixH', 'sameH', 'withTwoDigit', 'closeH']);
      let nums = [];
      if (style === 'withTwoDigit') {
        const n1 = R.int(90, 99);
        const n2 = R.int(105, 149);
        let n3 = R.int(105, 149);
        while (n3 === n2) n3 = R.int(105, 149);
        nums = [n1, n2, n3];
      } else if (style === 'sameH') {
        const h = R.int(3, 8);
        const set = new Set();
        while (set.size < 3) {
          set.add(h * 100 + R.int(0, 9) * 10 + R.int(0, 9));
        }
        nums = Array.from(set);
      } else if (style === 'closeH') {
        const h = R.int(2, 8);
        const n1 = (h + 1) * 100 + R.int(0, 2) * 10 + R.int(1, 9);
        const n2 = h * 100 + R.int(8, 9) * 10 + R.int(1, 9);
        let n3 = h * 100 + R.int(8, 9) * 10 + R.int(1, 9);
        while (n3 === n2) n3 = h * 100 + R.int(8, 9) * 10 + R.int(1, 9);
        nums = [n1, n2, n3];
      } else {
        const set = new Set();
        while (set.size < 3) {
          set.add(R.int(180, 950));
        }
        nums = Array.from(set);
      }
      nums = R.shuffle(nums);
      const sorted = nums.slice().sort((x, y) => x - y);
      const [x, y, z] = sorted;
      const correct = `$${x}$, $${y}$, $${z}$`;
      const wrongs = [
        `$${x}$, $${z}$, $${y}$`,
        `$${y}$, $${x}$, $${z}$`,
        `$${y}$, $${z}$, $${x}$`,
        `$${z}$, $${y}$, $${x}$`,
        `$${z}$, $${x}$, $${y}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '작은 수부터 차례로 바르게 나열한 것을 고르세요.',
        figure: {
          tool: 'drawJumpSeqE32H',
          input: {
            mode: 'scattered',
            boxed: true,
            color: R.pick(['노랑', '민트', '분홍', '하늘']),
            items: nums
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${x} < ${y} < ${z}$이므로 작은 수부터 차례로 나열하면 $${x}$, $${y}$, $${z}$이다.`
      };
    }
  });

  return {
    unit: 'e201a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e201a',e)}}
