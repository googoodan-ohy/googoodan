// ---- w309
if(!CALLS['w309']){CALLS['w309']=1;try{
/**
 * drawOpTablew309(input) : 위쪽에 연산 타원이 있고 아래쪽에 입력/출력 2열 표(또는 두 기둥)가 있는 도식을 그린다.
 * 필드:
 *   - op: string (예: '× 2')
 *   - rows: [number|string, number|string][] (예: [[74, '㉠'], [82, '㉡'], [93, '㉢']])
 *   - split?: boolean (true면 좌우 기둥을 떨어뜨려 그림, 기본 false)
 * 예시: { "op": "× 2", "rows": [[74, "㉠"], [82, "㉡"], [93, "㉢"]], "split": false }
 */
function drawOpTablew309(input) {
  const op = input.op || '× 2';
  const rows = input.rows || [];
  const split = !!input.split;
  const n = rows.length;
  const W = 260;
  const rowH = 38;
  const topY = 66;
  const H = topY + n * rowH + 14;
  const cellW = split ? 76 : 86;
  const gap = split ? 36 : 0;
  const leftX = (W - (cellW * 2 + gap)) / 2;
  const rightX = leftX + cellW + gap;
  const lc = leftX + cellW / 2;
  const rc = rightX + cellW / 2;

  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  // 화살표 곡선: 왼쪽 기둥 위 -> 연산 타원 -> 오른쪽 기둥 위
  s += `<path d="M ${lc} ${topY} Q ${lc} 26 ${W / 2 - 34} 26" fill="none" stroke="#ED764B" stroke-width="2.2"/>`;
  s += `<path d="M ${W / 2 + 34} 26 Q ${rc} 26 ${rc} ${topY - 4}" fill="none" stroke="#ED764B" stroke-width="2.2"/>`;
  s += `<polygon points="${rc},${topY} ${rc - 5},${topY - 8} ${rc + 5},${topY - 8}" fill="#ED764B"/>`;

  // 연산 타원
  s += `<ellipse cx="${W / 2}" cy="26" rx="34" ry="16" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>`;
  s += `<text x="${W / 2}" y="32" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">${op}</text>`;

  for (let i = 0; i < n; i++) {
    const y = topY + i * rowH;
    const v1 = String(rows[i][0]);
    const v2 = String(rows[i][1]);
    s += `<rect x="${leftX}" y="${y}" width="${cellW}" height="${rowH}" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>`;
    s += `<text x="${lc}" y="${y + 25}" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">${v1}</text>`;

    s += `<rect x="${rightX}" y="${y}" width="${cellW}" height="${rowH}" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
    const isBlank = /^[㉠㉡㉢㉣□]$/.test(v2);
    if (isBlank) {
      s += `<rect x="${rc - 16}" y="${y + 7}" width="32" height="24" rx="3" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
      if (v2 !== '□') {
        s += `<text x="${rc}" y="${y + 24}" text-anchor="middle" font-size="15" font-weight="bold" fill="#E2553A">${v2}</text>`;
      }
    } else {
      s += `<text x="${rc}" y="${y + 25}" text-anchor="middle" font-size="16" font-weight="bold" fill="#1B3A5B">${v2}</text>`;
    }
  }
  s += `</svg>`;
  return s;
}

const NEW_TOOLS = {
  drawOpTablew309: function (input) { return drawOpTablew309(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1, 2) - 3단계
  T.push({
    id: 'w30901',
    name: '가장 큰 수와 가장 작은 수의 곱',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const min = R.int(2, 5);
      const max = R.int(12, 29);
      const m1 = R.int(min + 1, Math.min(min + 6, max - 2));
      const m2 = R.int(m1 + 1, max - 1);
      const nums = R.shuffle([min, m1, m2, max]);
      const ans = max * min;
      const wrongs = [
        max * m1,
        m2 * min,
        m1 * min,
        max + min,
        ans + min,
        ans - min
      ].filter(x => x > 0 && x !== ans);
      const ch = H.choices(R, '$' + ans + '$', wrongs.map(x => '$' + x + '$'));
      return {
        question: '가장 큰 수와 가장 작은 수의 곱은 어느 것인지 고르세요.',
        figure: { tool: 'drawBoxDiagramE35H', input: { mode: 'numListBox', numbers: nums } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `가장 큰 수는 $${max}$이고 가장 작은 수는 $${min}$이므로 두 수의 곱은 $${max} \\times ${min} = ${ans}$이다.`
      };
    }
  });

  // 묶음 2-1 (번호 3) - 3단계
  T.push({
    id: 'w30902',
    name: '곱이 가장 큰 식 고르기 (5지선다)',
    pages: [3],
    level: 3,
    gen(R) {
      const pool = [
        [20, 4], [21, 5], [40, 3], [32, 2], [23, 4],
        [30, 3], [12, 4], [41, 2], [31, 3], [50, 2],
        [22, 3], [14, 2], [33, 3], [42, 2], [24, 2],
        [60, 2], [30, 4], [50, 3], [70, 2], [21, 4]
      ];
      let picked = [];
      let prods = [];
      for (let t = 0; t < 30; t++) {
        const cand = R.sample(pool, 5);
        const ps = cand.map(([a, b]) => a * b);
        const mx = Math.max(...ps);
        if (ps.filter(v => v === mx).length === 1 && new Set(ps).size === 5) {
          picked = cand;
          prods = ps;
          break;
        }
      }
      const maxVal = Math.max(...prods);
      const maxIdx = prods.indexOf(maxVal);
      const correctStr = `$${picked[maxIdx][0]} \\times ${picked[maxIdx][1]}$`;
      const wrongStrs = picked.filter((_, i) => i !== maxIdx).map(([a, b]) => `$${a} \\times ${b}$`);
      const ch = H.choices(R, correctStr, wrongStrs);
      const solParts = picked.map(([a, b]) => `$${a} \\times ${b} = ${a * b}$`).join(', ');
      return {
        question: '곱이 가장 큰 것은 어느 것인지 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${solParts}이므로 곱이 가장 큰 것은 ${correctStr}이다.`
      };
    }
  });

  // 묶음 2-2 (번호 4) - 3단계
  T.push({
    id: 'w30903',
    name: '상자 안에서 곱이 가장 큰 식 찾기',
    pages: [4],
    level: 3,
    gen(R) {
      const pool = [
        [13, 7], [23, 4], [60, 4], [71, 3],
        [15, 6], [32, 3], [50, 5], [81, 3],
        [14, 7], [24, 4], [70, 3], [62, 3],
        [16, 5], [43, 2], [80, 3], [52, 4],
        [18, 5], [34, 3], [60, 3], [72, 3]
      ];
      let picked = [];
      let prods = [];
      for (let t = 0; t < 40; t++) {
        const cand = R.sample(pool, 4);
        const ps = cand.map(([a, b]) => a * b);
        const mx = Math.max(...ps);
        if (ps.filter(v => v === mx).length === 1 && new Set(ps).size === 4) {
          picked = cand;
          prods = ps;
          break;
        }
      }
      const labels = ['가', '나', '다', '라'];
      const lines = picked.map(([a, b], i) => `${labels[i]}. ${a} × ${b}`);
      const maxVal = Math.max(...prods);
      const maxIdx = prods.indexOf(maxVal);
      const solParts = picked.map(([a, b], i) => `${labels[i]}. $${a} \\times ${b} = ${a * b}$`).join(', ');
      return {
        question: '곱이 가장 큰 것을 찾아 기호를 고르세요.',
        figure: { tool: 'drawDivDiagramE70H', input: { mode: 'textBox', cols: 2, lines } },
        choices: ['가', '나', '다', '라', '모두 같다'],
        answer: maxIdx + 1,
        solution: `${solParts}이므로 곱이 가장 큰 것은 ${labels[maxIdx]}이다.`
      };
    }
  });

  // 묶음 3 (번호 5, 6, 7, 8, 9, 10, 11, 12) - 4단계
  T.push({
    id: 'w30904',
    name: '(몇십몇)×(몇) 문장제 (십의 자리 또는 일의 자리 올림)',
    pages: [5, 6, 7, 8, 9, 10, 11, 12],
    level: 4,
    gen(R) {
      const pairs = [
        [24, 3], [15, 6], [28, 3], [18, 5], [16, 4], [25, 3], [14, 5],
        [26, 3], [17, 4], [23, 4], [19, 3], [13, 6], [27, 3], [15, 5]
      ];
      const [a, b] = R.pick(pairs);
      const ans = a * b;
      const name = R.pick(['상우', '민서', '지훈', '서연', '하준']);
      const tpl = R.int(0, 4);
      let question = '';
      let solution = '';
      if (tpl === 0) {
        question = `${name}${H.josa(name, '은는')} 책꽂이 한 칸에 책을 $${a}$권씩 $${b}$칸에 꽂았습니다. ${name}${H.josa(name, '이가')} 꽂은 책은 모두 몇 권인지 구하세요.`;
        solution = `한 칸에 $${a}$권씩 $${b}$칸이므로 모두 $${a} \\times ${b} = ${ans}$(권)이다.`;
      } else if (tpl === 1) {
        const fruit = R.pick(['멜론', '참외', '사과', '배']);
        question = `어느 농장에서 오늘 수확한 ${fruit}${H.josa(fruit, '을를')} 한 상자에 $${b}$개씩 $${a}$상자에 담았습니다. 상자에 담은 ${fruit}${H.josa(fruit, '은는')} 모두 몇 개인지 구하세요.`;
        solution = `$${b}$개씩 $${a}$상자이므로 담은 ${fruit}${H.josa(fruit, '은는')} 모두 $${a} \\times ${b} = ${ans}$(개)이다.`;
      } else if (tpl === 2) {
        const vName = b === 3 ? '세발자전거' : b === 4 ? '자동차' : '의자';
        const legName = b === 3 || b === 4 ? '바퀴' : '다리';
        const unit = b === 3 || b === 4 ? '대' : '개';
        question = `${legName}가 $${b}$개인 ${vName}가 $${a}$${unit} 있습니다. ${vName}의 ${legName}는 모두 몇 개인지 구하세요.`;
        solution = `$${a} \\times ${b} = ${ans}$이므로 ${legName}는 모두 $${ans}$개이다.`;
      } else if (tpl === 3) {
        question = `길이가 $${a}\\text{ m}$인 밧줄이 $${b}$개 있습니다. 이 밧줄을 겹치지 않게 한 줄로 길게 이었다면 이은 밧줄의 전체 길이는 몇 $\\text{m}$인지 구하세요.`;
        solution = `$${a}\\text{ m}$인 밧줄 $${b}$개를 이었으므로 전체 길이는 $${a} \\times ${b} = ${ans}(\\text{m})$이다.`;
      } else {
        question = `운동장에 3학년 학생들이 $${b}$명씩 $${a}$줄로 서 있습니다. 운동장에 서 있는 3학년 학생은 모두 몇 명인지 구하세요.`;
        solution = `$${b}$명씩 $${a}$줄이므로 모두 $${a} \\times ${b} = ${ans}$(명)이다.`;
      }
      return { question, answer: ans, solution };
    }
  });

  // 묶음 4 (번호 13, 14, 15, 16) - 2단계
  T.push({
    id: 'w30905',
    name: '세로셈 - 두 번 올림이 있는 (몇십몇)×(몇)',
    pages: [13, 14, 15, 16],
    level: 2,
    gen(R) {
      const cands = [];
      for (let t = 2; t <= 9; t++) {
        for (let o = 2; o <= 9; o++) {
          for (let b = 2; b <= 9; b++) {
            if (o * b >= 10 && t * b + Math.floor((o * b) / 10) >= 10) {
              cands.push([t, o, b]);
            }
          }
        }
      }
      const [t, o, b] = R.pick(cands);
      const a = t * 10 + o;
      const ans = a * b;
      return {
        question: '곱셈을 하세요.',
        figure: { tool: 'drawMulVertE72H', input: { mode: 'single', a: [t, o], b } },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 5 (번호 17, 18, 19) - 2단계
  T.push({
    id: 'w30906',
    name: '세로셈 - 일의 자리에서 올림이 있는 (몇십몇)×(몇)',
    pages: [17, 18, 19],
    level: 2,
    gen(R) {
      const cands = [];
      for (let t = 1; t <= 8; t++) {
        for (let o = 2; o <= 9; o++) {
          for (let b = 2; b <= 9; b++) {
            if (o * b >= 10 && (t * 10 + o) * b >= 100 && (t * 10 + o) * b < 300) {
              cands.push([t, o, b]);
            }
          }
        }
      }
      const [t, o, b] = R.pick(cands);
      const a = t * 10 + o;
      const ans = a * b;
      return {
        question: '곱셈을 하세요.',
        figure: { tool: 'drawMulVertE72H', input: { mode: 'single', a: [t, o], b } },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 6 (번호 20) - 3단계
  T.push({
    id: 'w30907',
    name: '곱셈식과 계산 결과 알맞게 짝 짓기',
    pages: [20],
    level: 3,
    gen(R) {
      const pool1 = [[16, 8], [15, 7], [18, 6], [24, 4], [26, 3], [14, 8]];
      const pool2 = [[40, 3], [30, 4], [50, 3], [20, 6], [60, 2], [40, 4]];
      const pool3 = [[22, 4], [32, 3], [21, 4], [43, 2], [31, 3], [23, 3]];
      let e1, e2, e3, p1, p2, p3;
      for (let t = 0; t < 30; t++) {
        e1 = R.pick(pool1);
        e2 = R.pick(pool2);
        e3 = R.pick(pool3);
        p1 = e1[0] * e1[1];
        p2 = e2[0] * e2[1];
        p3 = e3[0] * e3[1];
        if (new Set([p1, p2, p3]).size === 3) break;
      }
      const exprs = [e1, e2, e3];
      const prods = [p1, p2, p3];
      const perm = R.shuffle([0, 1, 2]); // right side order
      const labels = ['가', '나', '다'];
      const left = exprs.map(([a, b], i) => ({ label: `(${i + 1})`, text: `${a} × ${b}` }));
      const right = perm.map((idx, j) => ({ label: labels[j], text: String(prods[idx]) }));

      const ansLabels = [0, 1, 2].map(i => labels[perm.indexOf(i)]);
      const correct = `(1) ${ansLabels[0]}, (2) ${ansLabels[1]}, (3) ${ansLabels[2]}`;
      const allPerms = [
        ['가', '나', '다'], ['가', '다', '나'], ['나', '가', '다'],
        ['나', '다', '가'], ['다', '가', '나'], ['다', '나', '가']
      ].map(p => `(1) ${p[0]}, (2) ${p[1]}, (3) ${p[2]}`).filter(s => s !== correct);
      const ch = H.choices(R, correct, allPerms);
      return {
        question: '계산 결과가 같은 것끼리 알맞게 짝 지은 것을 고르세요.',
        figure: { tool: 'drawMatchGridE22H', input: { mode: 'match2', left, right } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) $${e1[0]} \\times ${e1[1]} = ${p1}$ (${ansLabels[0]}), (2) $${e2[0]} \\times ${e2[1]} = ${p2}$ (${ansLabels[1]}), (3) $${e3[0]} \\times ${e3[1]} = ${p3}$ (${ansLabels[2]})이다.`
      };
    }
  });

  // 묶음 7 (번호 21) - 4단계
  T.push({
    id: 'w30908',
    name: '계산 결과가 같은 곱셈식끼리 짝 짓기',
    pages: [21],
    level: 4,
    gen(R) {
      const pairPool = [
        [[36, 7], [42, 6]],
        [[24, 9], [36, 6]],
        [[75, 2], [25, 6]],
        [[18, 8], [24, 6]],
        [[28, 6], [24, 7]],
        [[45, 4], [36, 5]],
        [[32, 6], [24, 8]],
        [[27, 6], [18, 9]],
        [[35, 6], [42, 5]]
      ];
      let picked = [];
      for (let t = 0; t < 30; t++) {
        const cand = R.sample(pairPool, 3);
        const vals = cand.map(p => p[0][0] * p[0][1]);
        if (new Set(vals).size === 3) {
          picked = cand;
          break;
        }
      }
      const perm = R.shuffle([0, 1, 2]);
      const labels = ['가', '나', '다'];
      const left = picked.map((p, i) => ({ label: `(${i + 1})`, text: `${p[0][0]} × ${p[0][1]}` }));
      const right = perm.map((idx, j) => ({ label: labels[j], text: `${picked[idx][1][0]} × ${picked[idx][1][1]}` }));
      const ansLabels = [0, 1, 2].map(i => labels[perm.indexOf(i)]);
      const correct = `(1) ${ansLabels[0]}, (2) ${ansLabels[1]}, (3) ${ansLabels[2]}`;
      const allPerms = [
        ['가', '나', '다'], ['가', '다', '나'], ['나', '가', '다'],
        ['나', '다', '가'], ['다', '가', '나'], ['다', '나', '가']
      ].map(p => `(1) ${p[0]}, (2) ${p[1]}, (3) ${p[2]}`).filter(s => s !== correct);
      const ch = H.choices(R, correct, allPerms);
      const solParts = picked.map((p, i) => `(${i + 1}) $${p[0][0]} \\times ${p[0][1]} = ${p[1][0]} \\times ${p[1][1]} = ${p[0][0] * p[0][1]}$ (${ansLabels[i]})`).join(', ');
      return {
        question: '계산 결과가 같은 것끼리 알맞게 짝 지은 것을 고르세요.',
        figure: { tool: 'drawMatchGridE22H', input: { mode: 'match2', left, right } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${solParts}이다.`
      };
    }
  });

  // 묶음 8 (번호 22, 23) - 3단계
  T.push({
    id: 'w30909',
    name: '계산 결과가 기준 수보다 큰 식 고르기',
    pages: [22, 23],
    level: 3,
    gen(R) {
      const target = R.pick([100, 200, 300]);
      let over = [], under = [];
      if (target === 100) {
        over = [[24, 5], [51, 2], [26, 4], [35, 3], [23, 5], [18, 6]];
        under = [[14, 7], [33, 3], [43, 2], [19, 5], [24, 4], [16, 6], [32, 3], [48, 2]];
      } else if (target === 200) {
        over = [[42, 5], [71, 3], [53, 4], [36, 6], [27, 8], [68, 3]];
        under = [[38, 5], [64, 3], [48, 4], [96, 2], [32, 6], [28, 7], [65, 3], [49, 4]];
      } else {
        over = [[67, 5], [56, 6], [78, 4], [45, 7], [82, 4], [63, 5]];
        under = [[85, 3], [76, 3], [94, 3], [58, 5], [48, 6], [73, 4], [37, 8], [98, 3]];
      }
      const win = R.pick(over);
      const loses = R.sample(under, 4);
      const correct = `$${win[0]} \\times ${win[1]}$`;
      const wrongs = loses.map(([a, b]) => `$${a} \\times ${b}$`);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `계산 결과가 $${target}$보다 큰 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${win[0]} \\times ${win[1]} = ${win[0] * win[1]}$이므로 계산 결과가 $${target}$보다 크다.`
      };
    }
  });

  // 묶음 9 (번호 24, 25, 26, 27) - 4단계
  T.push({
    id: 'w30910',
    name: '일주일 동안 읽은 책 쪽수 / 공책 나누어 주기 문장제',
    pages: [24, 25, 26, 27],
    level: 4,
    gen(R) {
      const name = R.pick(['은주', '주현', '규민', '서진', '태호', '수빈']);
      const mode = R.int(0, 2);
      if (mode === 0 || mode === 1) {
        const pages = R.int(15, 48);
        const ans = pages * 7;
        const book = R.pick(['동화책', '위인전', '과학책', '역사책']);
        const question = mode === 0
          ? `${name}${H.josa(name, '은는')} 매일 ${book}${H.josa(book, '을를')} $${pages}$쪽씩 읽었습니다. 일주일 동안 ${name}${H.josa(name, '이가')} 읽은 ${book}${H.josa(book, '은는')} 모두 몇 쪽인지 구하세요.`
          : `${name}${H.josa(name, '은는') === '은' ? '이는' : '는'} ${book}${H.josa(book, '을를')} 하루에 $${pages}$쪽씩 읽고 있습니다. 일주일 동안에는 몇 쪽을 읽게 되는지 구하세요.`;
        return {
          question,
          answer: ans,
          solution: `일주일은 $7$일이므로 일주일 동안 읽은 ${book}${H.josa(book, '은는')} $${pages} \\times 7 = ${ans}$(쪽)이다.`
        };
      } else {
        const stu = R.int(24, 38);
        const per = R.int(3, 6);
        const ans = stu * per;
        const item = R.pick(['공책', '색연필', '스케치북']);
        const unit = item === '색연필' ? '자루' : '권';
        return {
          question: `${name}${H.josa(name, '은는') === '은' ? '이네' : '네'} 반 학생은 $${stu}$명입니다. 학생들에게 ${item}${H.josa(item, '을를')} $${per}$${unit}씩 나누어 주려고 합니다. 필요한 ${item}${H.josa(item, '은는')} 모두 몇 ${unit}인지 구하세요.`,
          answer: ans,
          solution: `$${stu}$명에게 $${per}$${unit}씩 나누어 주므로 필요한 ${item}${H.josa(item, '은는')} $${stu} \\times ${per} = ${ans}$(${unit})이다.`
        };
      }
    }
  });

  // 묶음 10 (번호 28, 29) - 2단계
  T.push({
    id: 'w30911',
    name: '계산이 잘못된 세로셈 바르게 계산하기 (일의 자리 올림 누락)',
    pages: [28, 29],
    level: 2,
    gen(R) {
      const cands = [];
      for (let t = 1; t <= 4; t++) {
        for (let o = 3; o <= 9; o++) {
          for (let b = 2; b <= 6; b++) {
            const prod = (t * 10 + o) * b;
            const carry = Math.floor((o * b) / 10);
            const wrong = (t * b) * 10 + ((o * b) % 10);
            if (carry >= 1 && prod >= 100 && wrong !== prod) {
              cands.push([t * 10 + o, b, wrong, prod]);
            }
          }
        }
      }
      const [a, b, wrong, ans] = R.pick(cands);
      return {
        question: '잘못 계산한 곱셈을 바르게 계산하여 오른쪽 빈칸에 쓰세요.',
        figure: { tool: 'drawMulVertE72H', input: { mode: 'wrongFix', a, b, wrong, style: 'emptyBox' } },
        answer: ans,
        solution: `일의 자리 계산에서 올림한 수를 십의 자리 계산에 더해야 하므로 바르게 계산하면 $${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 11 (번호 30, 31) - 3단계
  T.push({
    id: 'w30912',
    name: '수 모형으로 (몇십)×(몇)의 계산 과정 알아보기',
    pages: [30, 31],
    level: 3,
    gen(R) {
      const pairs = [
        [2, 2], [2, 3], [2, 4], [3, 2], [3, 3], [4, 2],
        [2, 5], [3, 4], [4, 3], [5, 2], [3, 5], [4, 4]
      ];
      const [tens, groups] = R.pick(pairs);
      const a = tens * 10;
      const totTens = tens * groups;
      const ans = a * groups;
      const variant = R.int(0, 1);
      let eqText = '';
      let correct = '';
      let wrongs = [];
      if (variant === 0) {
        eqText = `[㉠] × ${groups} = [㉡],  ${a} × ${groups} = [㉢]`;
        correct = `㉠ ${tens}, ㉡ ${totTens}, ㉢ ${ans}`;
        wrongs = [
          `㉠ ${a}, ㉡ ${totTens}, ㉢ ${ans}`,
          `㉠ ${tens}, ㉡ ${ans}, ㉢ ${totTens}`,
          `㉠ ${groups}, ㉡ ${totTens}, ㉢ ${ans}`,
          `㉠ ${tens}, ㉡ ${tens + groups}, ㉢ ${(tens + groups) * 10}`,
          `㉠ ${tens}, ㉡ ${totTens}, ㉢ ${totTens}`
        ];
      } else {
        eqText = `십 모형 [㉠]개,  ${a} × [㉡] = [㉢]`;
        correct = `㉠ ${totTens}, ㉡ ${groups}, ㉢ ${ans}`;
        wrongs = [
          `㉠ ${ans}, ㉡ ${groups}, ㉢ ${ans}`,
          `㉠ ${totTens}, ㉡ ${tens}, ㉢ ${ans}`,
          `㉠ ${ans}, ㉡ ${groups}, ㉢ ${totTens}`,
          `㉠ ${totTens}, ㉡ ${tens}, ㉢ ${totTens}`,
          `㉠ ${ans + 10}, ㉡ ${groups}, ㉢ ${ans + 10}`
        ];
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `수 모형으로 $${a} \\times ${groups}$의 계산 과정을 나타낸 그림입니다.${variant === 0 ? ' 첫 번째 식은 십 모형의 수를 구하는 식입니다.' : ''} ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawMulModelsE74H',
          input: { mode: 'blocks', groups, tens, ones: 0, eq: eqText }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `십 모형이 $${tens}$개씩 $${groups}$묶음이므로 십 모형은 $${tens} \\times ${groups} = ${totTens}$(개)이다. 따라서 $${a} \\times ${groups} = ${ans}$이다.`
      };
    }
  });

  // 묶음 12 (번호 32, 33) - 2단계
  T.push({
    id: 'w30913',
    name: '세로셈 - (몇십)×(몇)',
    pages: [32, 33],
    level: 2,
    gen(R) {
      const t = R.int(2, 9);
      const b = R.int(2, 9);
      const a = t * 10;
      const ans = a * b;
      return {
        question: '곱셈을 하세요.',
        figure: { tool: 'drawMulVertE72H', input: { mode: 'single', a: [t, 0], b } },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 13-1 (번호 34) - 3단계
  T.push({
    id: 'w30914',
    name: '계산 결과가 다른 곱셈식 찾기 (5지선다)',
    pages: [34],
    level: 3,
    gen(R) {
      const groups = [
        { val: 120, eqs: [[20, 6], [6, 20], [30, 4], [4, 30], [40, 3], [60, 2]] },
        { val: 180, eqs: [[20, 9], [9, 20], [30, 6], [6, 30], [60, 3], [90, 2]] },
        { val: 240, eqs: [[30, 8], [8, 30], [40, 6], [6, 40], [60, 4], [80, 3]] },
        { val: 360, eqs: [[40, 9], [9, 40], [60, 6], [90, 4], [4, 90]] }
      ];
      const g = R.pick(groups);
      const same4 = R.sample(g.eqs, 4);
      let oddA = R.int(2, 9) * 10;
      let oddB = R.int(2, 9);
      while (oddA * oddB === g.val) {
        oddA = R.int(2, 9) * 10;
        oddB = R.int(2, 9);
      }
      const correct = `$${oddA} \\times ${oddB}$`;
      const wrongs = same4.map(([a, b]) => `$${a} \\times ${b}$`);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산 결과가 다른 것은 어느 것인지 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: `나머지는 모두 계산 결과가 $${g.val}$이지만, $${oddA} \\times ${oddB} = ${oddA * oddB}$이다.`
      };
    }
  });

  // 묶음 13-2 (번호 35) - 3단계
  T.push({
    id: 'w30915',
    name: '상자 안에서 계산 결과가 다른 하나 찾기',
    pages: [35],
    level: 3,
    gen(R) {
      const groups = [
        { val: 120, eqs: [[20, 6], [60, 2], [40, 3], [30, 4]] },
        { val: 180, eqs: [[20, 9], [90, 2], [30, 6], [60, 3]] },
        { val: 240, eqs: [[30, 8], [80, 3], [40, 6], [60, 4]] },
        { val: 160, eqs: [[20, 8], [80, 2], [40, 4], [4, 40]] },
        { val: 360, eqs: [[40, 9], [90, 4], [60, 6], [6, 60]] }
      ];
      const g = R.pick(groups);
      const same3 = R.sample(g.eqs, 3);
      let oddA = R.int(2, 9) * 10;
      let oddB = R.int(2, 8);
      while (oddA * oddB === g.val) {
        oddA = R.int(2, 9) * 10;
        oddB = R.int(2, 8);
      }
      const oddIdx = R.int(0, 3);
      const items = same3.slice();
      items.splice(oddIdx, 0, [oddA, oddB]);
      const labels = ['가', '나', '다', '라'];
      const lines = items.map(([a, b], i) => `${labels[i]}. ${a} × ${b}`);
      return {
        question: '계산 결과가 다른 하나를 찾아 기호를 고르세요.',
        figure: { tool: 'drawDivDiagramE70H', input: { mode: 'textBox', cols: 2, lines } },
        choices: ['가', '나', '다', '라', '모두 같다'],
        answer: oddIdx + 1,
        solution: `나머지는 모두 계산 결과가 $${g.val}$이지만, ${labels[oddIdx]}는 $${oddA} \\times ${oddB} = ${oddA * oddB}$이다.`
      };
    }
  });

  // 묶음 14 (번호 36, 37, 38, 39) - 4단계
  T.push({
    id: 'w30916',
    name: '(몇십)×(몇) 문장제',
    pages: [36, 37, 38, 39],
    level: 4,
    gen(R) {
      const t = R.int(2, 8);
      const a = t * 10;
      const b = R.int(3, 9);
      const ans = a * b;
      const tpl = R.int(0, 2);
      if (tpl === 0) {
        const snack = R.pick(['사탕', '초콜릿', '젤리', '쿠키']);
        return {
          question: `한 봉지에 ${snack}${H.josa(snack, '이가')} $${a}$개씩 들어 있습니다. $${b}$봉지에는 ${snack}${H.josa(snack, '이가')} 모두 몇 개 들어 있는지 구하세요.`,
          answer: ans,
          solution: `한 봉지에 $${a}$개씩 $${b}$봉지이므로 $${a} \\times ${b} = ${ans}$(개) 들어 있다.`
        };
      } else if (tpl === 1) {
        return {
          question: `버스 한 대에는 $${a}$명이 탈 수 있습니다. 버스 $${b}$대에 탈 수 있는 사람은 모두 몇 명인지 구하세요.`,
          answer: ans,
          solution: `한 대에 $${a}$명씩 $${b}$대이므로 모두 $${a} \\times ${b} = ${ans}$(명)이 탈 수 있다.`
        };
      } else {
        const name = R.pick(['민수', '지유', '도윤', '하은']);
        return {
          question: `${name}${H.josa(name, '은는') === '은' ? '이는' : '는'} 아침 운동을 하루에 $${a}$분씩 합니다. $${b}$일 동안 아침 운동을 한 시간은 모두 몇 분인지 구하세요.`,
          answer: ans,
          solution: `하루에 $${a}$분씩 $${b}$일 동안 운동했으므로 모두 $${a} \\times ${b} = ${ans}$(분)이다.`
        };
      }
    }
  });

  // 묶음 15 (번호 40, 41) - 3단계
  T.push({
    id: 'w30917',
    name: '수 모형으로 올림이 없는 (몇십몇)×(몇)의 계산 과정 알아보기',
    pages: [40, 41],
    level: 3,
    gen(R) {
      const cands = [
        [1, 2, 2], [1, 2, 3], [1, 2, 4], [1, 3, 2], [1, 3, 3], [1, 4, 2],
        [2, 1, 2], [2, 1, 3], [2, 1, 4], [2, 2, 2], [2, 2, 3], [2, 3, 2], [2, 3, 3],
        [3, 1, 2], [3, 1, 3], [3, 2, 2], [3, 2, 3], [3, 3, 2],
        [4, 1, 2], [4, 2, 2]
      ];
      const [tens, ones, groups] = R.pick(cands);
      const a = tens * 10 + ones;
      const totOnes = ones * groups;
      const totTens = tens * groups;
      const ans = a * groups;
      const lines = [
        `(1) 일 모형의 개수: ${ones} × ${groups} = [㉠]`,
        `(2) 십 모형의 개수: ${tens} × ${groups} = [㉡]`,
        `(3) ${a} × ${groups} = [㉢]`
      ];
      const correct = `㉠ ${totOnes}, ㉡ ${totTens}, ㉢ ${ans}`;
      const wrongs = [
        `㉠ ${totOnes}, ㉡ ${totTens * 10}, ㉢ ${ans}`,
        `㉠ ${totTens}, ㉡ ${totOnes}, ㉢ ${ans}`,
        `㉠ ${totOnes}, ㉡ ${totTens}, ㉢ ${totOnes + totTens}`,
        `㉠ ${ones + groups}, ㉡ ${tens + groups}, ㉢ ${ans}`,
        `㉠ ${totOnes}, ㉡ ${totTens}, ㉢ ${totOnes * 10 + totTens}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `수 모형으로 $${a} \\times ${groups}$의 계산 과정을 나타낸 그림입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawMulVisualE72H',
          input: { mode: 'blocksMul', tens, ones, groups, lines }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `일 모형은 $${ones} \\times ${groups} = ${totOnes}$(개), 십 모형은 $${tens} \\times ${groups} = ${totTens}$(개)이므로 $${a} \\times ${groups} = ${ans}$이다.`
      };
    }
  });

  // 묶음 16 (번호 42) - 2단계
  T.push({
    id: 'w30918',
    name: '가로셈 - 올림이 없는 (십몇)×(몇)',
    pages: [42],
    level: 2,
    gen(R) {
      const cands = [
        [11, 2], [11, 3], [11, 4], [11, 5], [11, 6], [11, 7], [11, 8], [11, 9],
        [12, 2], [12, 3], [12, 4], [13, 2], [13, 3], [14, 2],
        [21, 2], [21, 3], [21, 4], [22, 2], [23, 2], [31, 2], [32, 2]
      ];
      const [a, b] = R.pick(cands);
      const ans = a * b;
      return {
        question: `다음을 계산하세요.\n$${a} \\times ${b}$`,
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 17 (번호 43) - 3단계
  T.push({
    id: 'w30919',
    name: '가로셈 - 올림이 없는 (몇십몇)×(몇)',
    pages: [43],
    level: 3,
    gen(R) {
      const cands = [];
      for (let t = 2; t <= 4; t++) {
        for (let o = 1; o <= 4; o++) {
          for (let b = 2; b <= 4; b++) {
            if (t * b <= 9 && o * b <= 9) {
              cands.push([t * 10 + o, b]);
            }
          }
        }
      }
      const [a, b] = R.pick(cands);
      const ans = a * b;
      return {
        question: `다음을 계산하세요.\n$${a} \\times ${b}$`,
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 18 (번호 44) - 2단계
  T.push({
    id: 'w30920',
    name: '세로셈 - 올림이 없는 (십몇)×(몇)',
    pages: [44],
    level: 2,
    gen(R) {
      const cands = [
        [1, 1, 2], [1, 1, 3], [1, 1, 4], [1, 1, 5], [1, 1, 6], [1, 1, 7], [1, 1, 8], [1, 1, 9],
        [1, 2, 2], [1, 2, 3], [1, 2, 4], [1, 3, 2], [1, 3, 3], [1, 4, 2],
        [2, 1, 2], [2, 1, 3], [2, 1, 4], [2, 2, 2], [2, 4, 2], [3, 1, 2]
      ];
      const [t, o, b] = R.pick(cands);
      const a = t * 10 + o;
      const ans = a * b;
      return {
        question: '계산을 하세요.',
        figure: { tool: 'drawMulVertE72H', input: { mode: 'single', a: [t, o], b } },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 19 (번호 45) - 2단계
  T.push({
    id: 'w30921',
    name: '세로셈 - 올림이 없는 (몇십몇)×(몇)',
    pages: [45],
    level: 2,
    gen(R) {
      const cands = [];
      for (let t = 2; t <= 4; t++) {
        for (let o = 1; o <= 4; o++) {
          for (let b = 2; b <= 4; b++) {
            if (t * b <= 9 && o * b <= 9) {
              cands.push([t, o, b]);
            }
          }
        }
      }
      const [t, o, b] = R.pick(cands);
      const a = t * 10 + o;
      const ans = a * b;
      return {
        question: '곱셈을 하세요.',
        figure: { tool: 'drawMulVertE72H', input: { mode: 'single', a: [t, o], b } },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 20 (번호 46, 47) - 2단계
  T.push({
    id: 'w30922',
    name: '두 곱셈식의 계산 결과가 같은 것끼리 짝 짓기 (올림 없음)',
    pages: [46, 47],
    level: 2,
    gen(R) {
      const pairPool = [
        [[40, 2], [10, 8]],
        [[33, 2], [22, 3]],
        [[24, 2], [12, 4]],
        [[44, 2], [22, 4]],
        [[30, 3], [10, 9]],
        [[20, 4], [10, 8]],
        [[42, 2], [21, 4]],
        [[30, 2], [20, 3]],
        [[12, 3], [18, 2]]
      ];
      let picked = [];
      for (let t = 0; t < 30; t++) {
        const cand = R.sample(pairPool, 2);
        const v1 = cand[0][0][0] * cand[0][0][1];
        const v2 = cand[1][0][0] * cand[1][0][1];
        if (v1 !== v2) {
          picked = cand;
          break;
        }
      }
      const swap = R.int(0, 1) === 1;
      const rOrder = swap ? [1, 0] : [0, 1];
      const labels = ['가', '나'];
      const left = picked.map((p, i) => ({ label: `(${i + 1})`, text: `${p[0][0]} × ${p[0][1]}` }));
      const right = rOrder.map((idx, j) => ({ label: labels[j], text: `${picked[idx][1][0]} × ${picked[idx][1][1]}` }));
      const ans1 = swap ? '나' : '가';
      const ans2 = swap ? '가' : '나';
      const correct = `(1) ${ans1}, (2) ${ans2}`;
      const wrongs = [
        `(1) ${ans2}, (2) ${ans1}`,
        `(1) 가, (2) 가`,
        `(1) 나, (2) 나`,
        `(1) ${ans1}, (2) 없음`
      ];
      const ch = H.choices(R, correct, wrongs);
      const p0 = picked[0], p1 = picked[1];
      return {
        question: '계산 결과가 같은 것끼리 알맞게 짝 지은 것을 고르세요.',
        figure: { tool: 'drawMatchGridE22H', input: { mode: 'match2', left, right } },
        choices: ch.choices,
        answer: ch.answer,
        solution: `(1) $${p0[0][0]} \\times ${p0[0][1]} = ${p0[1][0]} \\times ${p0[1][1]} = ${p0[0][0] * p0[0][1]}$ (${ans1}), (2) $${p1[0][0]} \\times ${p1[0][1]} = ${p1[1][0]} \\times ${p1[1][1]} = ${p1[0][0] * p1[0][1]}$ (${ans2})이다.`
      };
    }
  });

  // 묶음 21 (번호 48, 49) - 2단계
  T.push({
    id: 'w30923',
    name: '두 곱셈식의 곱의 크기 비교하기',
    pages: [48, 49],
    level: 2,
    gen(R) {
      const exprs = [
        [22, 4], [31, 3], [40, 2], [32, 3], [21, 4], [43, 2],
        [30, 3], [23, 3], [12, 4], [24, 2], [41, 2], [33, 2],
        [20, 4], [34, 2], [13, 3], [22, 3]
      ];
      const [e1, e2] = R.sample(exprs, 2);
      const v1 = e1[0] * e1[1];
      const v2 = e2[0] * e2[1];
      const sign = v1 > v2 ? '>' : v1 < v2 ? '<' : '=';
      const s1 = `${e1[0]} \\times ${e1[1]}`;
      const s2 = `${e2[0]} \\times ${e2[1]}`;
      const correct = `$${s1} ${sign} ${s2}$`;
      const otherSigns = ['>', '=', '<'].filter(op => op !== sign);
      const revSign = sign === '>' ? '<' : sign === '<' ? '>' : '=';
      const wrongs = [...new Set([
        `$${s1} ${otherSigns[0]} ${s2}$`,
        `$${s1} ${otherSigns[1]} ${s2}$`,
        `$${s2} ${sign === '=' ? '>' : sign} ${s1}$`,
        `$${s2} ${revSign === '=' ? '<' : '='} ${s1}$`
      ])].filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 값의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawMathBoxE36H',
          input: { mode: 'compareExpr', left: `${e1[0]} × ${e1[1]}`, right: `${e2[0]} × ${e2[1]}` }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${s1} = ${v1}$, $${s2} = ${v2}$이므로 $${s1} ${sign} ${s2}$이다.`
      };
    }
  });

  // 묶음 22-1 (번호 50) - 3단계
  T.push({
    id: 'w30924',
    name: '수 모형으로 십의 자리에서 올림이 있는 (몇십몇)×(몇) 알아보기',
    pages: [50],
    level: 3,
    gen(R) {
      const cands = [];
      for (let t = 3; t <= 9; t++) {
        for (let o = 1; o <= 4; o++) {
          for (let g = 2; g <= 5; g++) {
            if (o * g < 10 && t * g >= 10 && t <= 6 && t * g <= 20) {
              cands.push([t, o, g]);
            }
          }
        }
      }
      const [tens, ones, groups] = R.pick(cands);
      const a = tens * 10 + ones;
      const totOnes = ones * groups;
      const totTens = tens * groups;
      const tensVal = totTens * 10;
      const ans = a * groups;
      const lines = [
        `(1) 낱개 모형: ${ones} × ${groups} = [㉠](개)`,
        `(2) 십 모형: ${tens} × ${groups} = [㉡](개)`,
        `(3) ${a} × ${groups} = ${totOnes} + ${tensVal} = [㉢]`
      ];
      const correct = `㉠ ${totOnes}, ㉡ ${totTens}, ㉢ ${ans}`;
      const wrongs = [
        `㉠ ${totOnes}, ㉡ ${tensVal}, ㉢ ${ans}`,
        `㉠ ${totTens}, ㉡ ${totOnes}, ㉢ ${ans}`,
        `㉠ ${totOnes}, ㉡ ${totTens}, ㉢ ${totOnes + totTens}`,
        `㉠ ${ones + groups}, ㉡ ${tens + groups}, ㉢ ${ans}`,
        `㉠ ${totOnes}, ㉡ ${totTens}, ㉢ ${ans - 10}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음은 $${a} \\times ${groups}$의 계산을 나타낸 것입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawMulVisualE72H',
          input: { mode: 'blocksMul', tens, ones, groups, lines }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `낱개 모형은 $${ones} \\times ${groups} = ${totOnes}$(개), 십 모형은 $${tens} \\times ${groups} = ${totTens}$(개)이므로 $${a} \\times ${groups} = ${totOnes} + ${tensVal} = ${ans}$이다.`
      };
    }
  });

  // 묶음 22-2 (번호 51) - 3단계
  T.push({
    id: 'w30925',
    name: '수 모형을 보고 곱셈식 완성하기',
    pages: [51],
    level: 3,
    gen(R) {
      const cands = [];
      for (let t = 3; t <= 9; t++) {
        for (let o = 1; o <= 4; o++) {
          for (let g = 2; g <= 5; g++) {
            if (o * g < 10 && t * g >= 10 && t * g <= 18 && g <= 3) {
              cands.push([t, o, g]);
            }
          }
        }
      }
      const [tens, ones, groups] = R.pick(cands);
      const a = tens * 10 + ones;
      const ans = a * groups;
      const correct = `㉠ ${groups}, ㉡ ${ans}`;
      const wrongs = [
        `㉠ ${tens}, ㉡ ${ans}`,
        `㉠ ${groups}, ㉡ ${a * (groups + 1)}`,
        `㉠ ${groups}, ㉡ ${(tens * groups) + (ones * groups)}`,
        `㉠ ${ones}, ㉡ ${a * ones}`,
        `㉠ ${groups + 1}, ㉡ ${ans}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수 모형을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulModelsE75H',
          input: { mode: 'blocks', tens, ones, groups, eq: `${a} × [㉠] = [㉡]` }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a}$씩 $${groups}$묶음이므로 $${a} \\times ${groups} = ${ans}$이다.`
      };
    }
  });

  // 묶음 23 (번호 52) - 1단계
  T.push({
    id: 'w30926',
    name: '세로셈 - 십의 자리에서 올림이 있는 (몇십몇)×(몇)',
    pages: [52],
    level: 1,
    gen(R) {
      const cands = [];
      for (let t = 3; t <= 9; t++) {
        for (let o = 1; o <= 4; o++) {
          for (let b = 2; b <= 4; b++) {
            if (o * b < 10 && t * b >= 10) {
              cands.push([t, o, b]);
            }
          }
        }
      }
      const [t, o, b] = R.pick(cands);
      const a = t * 10 + o;
      const ans = a * b;
      return {
        question: '곱셈을 하세요.',
        figure: { tool: 'drawMulVertE72H', input: { mode: 'single', a: [t, o], b } },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 24 (번호 53, 54) - 2단계
  T.push({
    id: 'w30927',
    name: '화살표 곱셈표의 빈칸 채우기 (십의 자리 올림)',
    pages: [53, 54],
    level: 2,
    gen(R) {
      const b = R.int(2, 4);
      const cands = [];
      for (let t = 3; t <= 9; t++) {
        for (let o = 1; o <= 4; o++) {
          if (o * b < 10 && t * b >= 10) {
            cands.push(t * 10 + o);
          }
        }
      }
      const picked = R.sample(cands, 3).sort((x, y) => x - y);
      const [a1, a2, a3] = picked;
      const [p1, p2, p3] = [a1 * b, a2 * b, a3 * b];
      const correct = `㉠ ${p1}, ㉡ ${p2}, ㉢ ${p3}`;
      const wrongs = [
        `㉠ ${p1 + 10}, ㉡ ${p2}, ㉢ ${p3}`,
        `㉠ ${p1}, ㉡ ${p2 + 10}, ㉢ ${p3}`,
        `㉠ ${p1}, ㉡ ${p2}, ㉢ ${p3 - 10}`,
        `㉠ ${p2}, ㉡ ${p1}, ㉢ ${p3}`,
        `㉠ ${p1 - 10}, ㉡ ${p2 - 10}, ㉢ ${p3}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawOpTablew309',
          input: {
            op: `× ${b}`,
            rows: [[a1, '㉠'], [a2, '㉡'], [a3, '㉢']],
            split: false
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a1} \\times ${b} = ${p1}$, $${a2} \\times ${b} = ${p2}$, $${a3} \\times ${b} = ${p3}$이다.`
      };
    }
  });

  // 묶음 25 (번호 55) - 4단계
  T.push({
    id: 'w30928',
    name: '곱이 가장 큰 식 고르기 (올림 없는 곱셈과 몇십×몇 비교)',
    pages: [55],
    level: 4,
    gen(R) {
      const sets = [
        [[21, 3], [23, 3], [22, 4], [21, 4], [20, 5]],
        [[31, 2], [22, 3], [21, 4], [43, 2], [30, 3]],
        [[12, 3], [21, 2], [11, 4], [23, 2], [10, 5]],
        [[32, 2], [23, 3], [21, 3], [34, 2], [20, 4]],
        [[41, 2], [22, 4], [31, 3], [32, 3], [20, 5]]
      ];
      const base = R.pick(sets);
      // slight jitter or pick from expanded pool
      const pool = [
        [21, 3], [23, 3], [22, 4], [21, 4], [20, 5],
        [31, 2], [22, 3], [43, 2], [30, 3], [32, 3],
        [41, 2], [31, 3], [24, 2], [12, 4], [20, 4],
        [33, 3], [42, 2], [34, 2], [44, 2], [50, 2]
      ];
      let picked = base;
      for (let t = 0; t < 30; t++) {
        const cand = R.sample(pool, 5);
        const ps = cand.map(([a, b]) => a * b);
        const mx = Math.max(...ps);
        if (ps.filter(v => v === mx).length === 1 && new Set(ps).size === 5) {
          picked = cand;
          break;
        }
      }
      const prods = picked.map(([a, b]) => a * b);
      const maxVal = Math.max(...prods);
      const maxIdx = prods.indexOf(maxVal);
      const correct = `$${picked[maxIdx][0]} \\times ${picked[maxIdx][1]}$`;
      const wrongs = picked.filter((_, i) => i !== maxIdx).map(([a, b]) => `$${a} \\times ${b}$`);
      const ch = H.choices(R, correct, wrongs);
      const solParts = picked.map(([a, b]) => `$${a} \\times ${b} = ${a * b}$`).join(', ');
      return {
        question: '다음 중 곱이 가장 큰 것은 어느 것인지 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: `${solParts}이므로 곱이 가장 큰 것은 ${correct}이다.`
      };
    }
  });

  // 묶음 26 (번호 56, 57) - 3단계
  T.push({
    id: 'w30929',
    name: '정사각형·정삼각형 모양 물건의 둘레 구하기',
    pages: [56, 57],
    level: 3,
    gen(R) {
      const isSquare = R.int(0, 1) === 0;
      const tens = R.int(4, 8);
      const ones = R.int(1, 3);
      const side = tens * 10 + ones;
      if (isSquare) {
        const ans = side * 4;
        const color = R.pick(['분홍', '파랑', '초록', '노랑']);
        return {
          question: `한 변의 길이가 $${side}\\text{ cm}$인 정사각형 모양의 방석이 있습니다. 방석의 둘레는 몇 $\\text{cm}$인지 구하세요.`,
          figure: {
            tool: 'drawMulSceneE74H',
            input: { mode: 'squarePattern', sub: 'cushion', dimText: `${side} cm`, color }
          },
          answer: ans,
          solution: `정사각형은 네 변의 길이가 모두 같으므로 방석의 둘레는 $${side} \\times 4 = ${ans}(\\text{cm})$이다.`
        };
      } else {
        const ans = side * 3;
        return {
          question: `변의 길이가 모두 같은 삼각형 모양의 표지판이 있습니다. 표지판의 모든 변의 길이의 합은 몇 $\\text{cm}$인지 구하세요.`,
          figure: {
            tool: 'drawMulGeoE75H',
            input: { mode: 'signTri', sideText: `${side} cm` }
          },
          answer: ans,
          solution: `세 변의 길이가 모두 $${side}\\text{ cm}$이므로 모든 변의 길이의 합은 $${side} \\times 3 = ${ans}(\\text{cm})$이다.`
        };
      }
    }
  });

  // 묶음 27 (번호 58, 59) - 3단계
  T.push({
    id: 'w30930',
    name: '계산이 잘못된 세로셈 바르게 고치기 (백의 자리 올림 누락)',
    pages: [58, 59],
    level: 3,
    gen(R) {
      const cands = [];
      for (let t = 4; t <= 9; t++) {
        for (let o = 1; o <= 4; o++) {
          for (let b = 2; b <= 4; b++) {
            if (o * b < 10 && t * b >= 10) {
              const a = t * 10 + o;
              const prod = a * b;
              const wrong = prod % 100;
              if (wrong >= 10) {
                cands.push([a, b, wrong, prod]);
              }
            }
          }
        }
      }
      const [a, b, wrong, ans] = R.pick(cands);
      const style = R.pick(['emptyBox', 'blankRes']);
      return {
        question: '계산이 잘못된 곳을 찾아 바르게 계산한 값을 구하세요.',
        figure: {
          tool: 'drawMulVertE72H',
          input: { mode: 'wrongFix', a, b, wrong, style }
        },
        answer: ans,
        solution: `십의 자리 계산에서 올림한 수를 백의 자리에 써야 하므로 바르게 계산하면 $${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 28 (번호 60, 61) - 3단계
  T.push({
    id: 'w30931',
    name: '십의 자리와 일의 자리를 나누어 곱한 뒤 더하기',
    pages: [60, 61],
    level: 3,
    gen(R) {
      const cands = [];
      for (let t = 1; t <= 3; t++) {
        for (let o = 4; o <= 9; o++) {
          for (let b = 2; b <= 5; b++) {
            if (o * b >= 10 && (t * 10 + o) * b < 100) {
              cands.push([t * 10 + o, b]);
            }
          }
        }
      }
      const [a, b] = R.pick(cands);
      const tens = Math.floor(a / 10) * 10;
      const ones = a % 10;
      const pTens = tens * b;
      const pOnes = ones * b;
      const ans = a * b;
      const style = R.pick(['arrow', 'line']);
      // In drawMulDiagramE72H splitAdd:
      // style === 'arrow': top is a*b=[blanks[0]], mid is ones*b=[blanks[1]], bot is tens*b=[blanks[2]]
      // style === 'line': top-left is tens*b=[blanks[0]], bot-left is ones*b=[blanks[1]], right is [blanks[2]]
      let correct = '';
      let wrongs = [];
      if (style === 'arrow') {
        correct = `㉠ ${ans}, ㉡ ${pOnes}, ㉢ ${pTens}`;
        wrongs = [
          `㉠ ${ans}, ㉡ ${pTens}, ㉢ ${pOnes}`,
          `㉠ ${pOnes + tens}, ㉡ ${pOnes}, ㉢ ${pTens}`,
          `㉠ ${ans - 10}, ㉡ ${pOnes}, ㉢ ${pTens}`,
          `㉠ ${ans}, ㉡ ${pOnes}, ㉢ ${Math.floor(a / 10) * b}`,
          `㉠ ${ans + 10}, ㉡ ${pOnes}, ㉢ ${pTens}`
        ];
      } else {
        correct = `㉠ ${pOnes}, ㉡ ${pTens}, ㉢ ${ans}`;
        wrongs = [
          `㉠ ${pTens}, ㉡ ${pOnes}, ㉢ ${ans}`,
          `㉠ ${pOnes}, ㉡ ${Math.floor(a / 10) * b}, ㉢ ${Math.floor(a / 10) * b + pOnes}`,
          `㉠ ${pOnes}, ㉡ ${pTens}, ㉢ ${ans - 10}`,
          `㉠ ${pOnes}, ㉡ ${pTens}, ㉢ ${ans + 10}`,
          `㉠ ${pOnes}, ㉡ ${pTens + 10}, ㉢ ${ans + 10}`
        ];
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulDiagramE72H',
          input: { mode: 'splitAdd', style, a, b, blanks: ['㉠', '㉡', '㉢'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${tens} \\times ${b} = ${pTens}$, $${ones} \\times ${b} = ${pOnes}$이므로 $${a} \\times ${b} = ${pTens} + ${pOnes} = ${ans}$이다.`
      };
    }
  });

  // 묶음 29 (번호 62) - 1단계
  T.push({
    id: 'w30932',
    name: '세로셈 - 일의 자리에서 올림이 있는 (몇십몇)×(몇) (두 자리 결과)',
    pages: [62],
    level: 1,
    gen(R) {
      const cands = [];
      for (let t = 1; t <= 4; t++) {
        for (let o = 3; o <= 9; o++) {
          for (let b = 2; b <= 5; b++) {
            const prod = (t * 10 + o) * b;
            if (o * b >= 10 && prod < 100) {
              cands.push([t, o, b]);
            }
          }
        }
      }
      const [t, o, b] = R.pick(cands);
      const a = t * 10 + o;
      const ans = a * b;
      return {
        question: '곱셈을 하세요.',
        figure: { tool: 'drawMulVertE72H', input: { mode: 'single', a: [t, o], b } },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 묶음 30-1 (번호 63) - 2단계
  T.push({
    id: 'w30933',
    name: '2×2 곱셈 격자표 빈칸 채우기',
    pages: [63],
    level: 2,
    gen(R) {
      const colPairs = [[2, 3], [2, 4], [3, 4], [2, 5], [3, 5]];
      const cands = [];
      for (let a = 12; a <= 39; a++) {
        for (let b = 2; b <= 4; b++) {
          for (let c = 2; c <= 5; c++) {
            if (b !== c && a % 10 !== 0 && a * b < 100 && a * c < 100 && ((a % 10) * b >= 10 || (a % 10) * c >= 10)) cands.push([a, b, c]);
          }
        }
      }
      const [a, b, c] = R.pick(cands);
      const d = R.pick([2, 3, 4, 5, 6].filter(x => x !== b && x !== c));
      const v1 = a * b, v2 = c * d, v3 = a * c, v4 = b * d;
      const correct = `㉠ ${v1}, ㉡ ${v2}, ㉢ ${v3}, ㉣ ${v4}`;
      const wrongs = [
        `㉠ ${v1}, ㉡ ${v3}, ㉢ ${v2}, ㉣ ${v4}`,
        `㉠ ${v1 - 10}, ㉡ ${v2}, ㉢ ${v3}, ㉣ ${v4}`,
        `㉠ ${v1}, ㉡ ${v2 + 2}, ㉢ ${v3}, ㉣ ${v4}`,
        `㉠ ${v1}, ㉡ ${v2}, ㉢ ${v3 - 10}, ㉣ ${v4}`,
        `㉠ ${v1}, ㉡ ${v2}, ㉢ ${v3}, ㉣ ${v4 + 2}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠~㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulDiagramE72H',
          input: { mode: 'mulGrid', grid: [[a, b], [c, d]], blanks: ['㉠', '㉡', '㉢', '㉣'] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `가로 방향으로 ㉠ $${a} \\times ${b} = ${v1}$, ㉡ $${c} \\times ${d} = ${v2}$이고, 세로 방향으로 ㉢ $${a} \\times ${c} = ${v3}$, ㉣ $${b} \\times ${d} = ${v4}$이다.`
      };
    }
  });

  // 묶음 30-2 (번호 64) - 2단계
  T.push({
    id: 'w30934',
    name: '화살표 곱셈표의 빈칸 채우기 (일의 자리 올림)',
    pages: [64],
    level: 2,
    gen(R) {
      const b = R.int(2, 5);
      const cands = [];
      for (let t = 1; t <= 3; t++) {
        for (let o = 3; o <= 9; o++) {
          const a = t * 10 + o;
          if (o * b >= 10 && a * b < 100) {
            cands.push(a);
          }
        }
      }
      const [a1, a2] = R.sample(cands, 2).sort((x, y) => x - y);
      const p1 = a1 * b, p2 = a2 * b;
      const correct = `㉠ ${p1}, ㉡ ${p2}`;
      const wrongs = [
        `㉠ ${p2}, ㉡ ${p1}`,
        `㉠ ${p1 - 10}, ㉡ ${p2}`,
        `㉠ ${p1}, ㉡ ${p2 - 10}`,
        `㉠ ${p1 - 10}, ㉡ ${p2 - 10}`,
        `㉠ ${p1 + 10}, ㉡ ${p2}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawOpTablew309',
          input: {
            op: `× ${b}`,
            rows: [[a1, '㉠'], [a2, '㉡']],
            split: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `㉠ $${a1} \\times ${b} = ${p1}$, ㉡ $${a2} \\times ${b} = ${p2}$이다.`
      };
    }
  });

  return {
    unit: 'w309',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w309',e)}}
