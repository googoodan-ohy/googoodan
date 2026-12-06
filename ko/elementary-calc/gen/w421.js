// ---- w421
if(!CALLS['w421']){CALLS['w421']=1;try{
/**
 * drawPlaceGridAddw421(input) : 0.1, 0.01, 0.001의 개수로 소수 세 자리 수 만들기 표를 그린다.
 * 필드: topText(상단 상자 문구), rows([{ label: '0.1이 2개', cells: ['0','㉠','',''] }, ...]), sumCells(['0','㉣','㉤','㉥'])
 * 예시: { topText: '0.1이 2개, 0.01이 4개, 0.001이 7개인 수', rows: [{ label: '0.1이 2개', cells: ['0','㉠','',''] }, { label: '0.01이 4개', cells: ['0','0','㉡',''] }, { label: '0.001이 7개', cells: ['0','0','0','㉢'] }], sumCells: ['0','㉣','㉤','㉥'] }
 */
function drawPlaceGridAddw421(input) {
  const topText = input.topText || '';
  const rows = input.rows || [];
  const sumCells = input.sumCells || ['0', '', '', ''];
  const nRows = rows.length;
  const W = 320;
  const rowH = 30;
  const topBoxH = 42;
  const gridStartY = 64;
  const H = gridStartY + (nRows + 1) * rowH + 18;
  const colX = [145, 185, 225, 265, 305];

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<rect x="12" y="10" width="${W - 24}" height="${topBoxH}" rx="6" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
  svg += `<text x="${W / 2}" y="${10 + topBoxH / 2 + 5}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${topText}</text>`;

  for (let c = 1; c <= 3; c++) {
    svg += `<line x1="${colX[c]}" y1="${gridStartY}" x2="${colX[c]}" y2="${gridStartY + (nRows + 1) * rowH}" stroke="#176E5C" stroke-width="1" stroke-dasharray="3,3"/>`;
  }

  const drawCellItem = (val, cx, cy, hasDotAfter) => {
    let s = '';
    if (val) {
      if (/^[㉠-㉥□]$/.test(val)) {
        s += `<rect x="${cx - 12}" y="${cy - 12}" width="24" height="24" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
        if (val !== '□') {
          s += `<text x="${cx}" y="${cy + 5}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="middle">${val}</text>`;
        }
      } else {
        s += `<text x="${cx}" y="${cy + 6}" font-family="sans-serif" font-size="16" fill="#1B3A5B" text-anchor="middle">${val}</text>`;
      }
    }
    if (hasDotAfter) {
      s += `<circle cx="${cx + 20}" cy="${cy + 7}" r="2" fill="#1B3A5B"/>`;
    }
    return s;
  };

  for (let r = 0; r < nRows; r++) {
    const cy = gridStartY + r * rowH + rowH / 2;
    const row = rows[r];
    svg += `<text x="112" y="${cy + 5}" font-family="sans-serif" font-size="15" fill="#1B3A5B" text-anchor="end">${row.label}</text>`;
    svg += `<path d="M 118 ${cy - 3} L 128 ${cy - 3} L 128 ${cy - 7} L 136 ${cy} L 128 ${cy + 7} L 128 ${cy + 3} L 118 ${cy + 3} Z" fill="#ED764B"/>`;
    for (let c = 0; c < 4; c++) {
      const cx = (colX[c] + colX[c + 1]) / 2;
      svg += drawCellItem(row.cells[c], cx, cy, c === 0);
    }
  }

  const lineY = gridStartY + nRows * rowH;
  svg += `<line x1="25" y1="${lineY}" x2="${colX[4]}" y2="${lineY}" stroke="#176E5C" stroke-width="1.5"/>`;

  const sumCy = lineY + rowH / 2 + 2;
  for (let c = 0; c < 4; c++) {
    const cx = (colX[c] + colX[c + 1]) / 2;
    svg += drawCellItem(sumCells[c], cx, sumCy, c === 0);
  }

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawPlaceGridAddw421: drawPlaceGridAddw421
};

REGISTER((function (H) {
  const T = [];
  const KOR_D = ['영', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];

  // 묶음 1 (번호 1, 2) - 1단계
  T.push({
    id: 'w42101',
    name: '0.01의 개수로 소수 나타내고 읽기',
    pages: [1, 2],
    level: 1,
    gen(R) {
      const a = R.int(1, 9);
      const b = R.int(0, 9);
      const c = R.int(1, 9);
      const cnt = a * 100 + b * 10 + c;
      const dec = `${a}.${b}${c}`;
      const read = `${KOR_D[a]} 점 ${KOR_D[b]}${KOR_D[c]}`;
      const readW1 = `${KOR_D[a]} 점 ${b > 0 ? KOR_D[b] + '십' : ''}${KOR_D[c]}`;
      const readW2 = `${KOR_D[a]}백${b > 0 ? KOR_D[b] + '십' : ''}${KOR_D[c]}`;
      const decW1 = `${a}${b}.${c}`;
      const decW2 = `0.${a}${b}${c}`;
      const decW3 = `${a}.${c}${b}`;
      const readW3 = `${KOR_D[a]} 점 ${KOR_D[c]}${KOR_D[b]}`;

      const correct = `$${dec}$, ${read}`;
      const wrongs = [
        `$${dec}$, ${readW1}`,
        `$${decW1}$, ${read}`,
        `$${decW2}$, 영 점 ${KOR_D[a]}${KOR_D[b]}${KOR_D[c]}`,
        `$${decW3}$, ${readW3}`,
        `$${dec}$, ${readW2}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '네모 안의 수를 소수로 나타내고 바르게 읽은 것을 고르세요.',
        figure: {
          tool: 'drawDecBoxDiagramE140H',
          input: { mode: 'box', lines: [`0.01이 ${cnt}개인 수`] }
        },
        choices,
        answer,
        solution: `$0.01$이 $${cnt}$개인 수는 $${dec}$이고, ${read}${H.josa(read, '으로')} 읽는다.`
      };
    }
  });

  // 묶음 2 (번호 3, 4) - 1단계
  T.push({
    id: 'w42102',
    name: '소수 두 자리 수의 자릿값',
    pages: [3, 4],
    level: 1,
    gen(R) {
      const digits = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
      const [d0, d1, d2] = digits;
      const numStr = `${d0}.${d1}${d2}`;
      const pos = R.int(0, 2);
      const target = digits[pos];
      const ans = pos === 0 ? d0 : pos === 1 ? Number(`0.${d1}`) : Number(`0.0${d2}`);
      const placeName = pos === 0 ? '일의 자리' : pos === 1 ? '소수 첫째 자리' : '소수 둘째 자리';

      return {
        question: `소수 $${numStr}$에서 숫자 ${H.m(target, '이가')} 나타내는 수를 쓰세요.`,
        figure: {
          tool: 'drawDecBoxDiagramE140H',
          input: { mode: 'box', lines: [numStr] }
        },
        answer: ans,
        solution: `$${numStr}$에서 숫자 $${target}$${H.josa(String(target), '은는')} ${placeName} 숫자이므로 $${ans}$${H.josa(String(ans), '을를')} 나타낸다.`
      };
    }
  });

  // 묶음 3 (번호 5, 6) - 3단계
  T.push({
    id: 'w42103',
    name: '수직선에서 소수 두 자리 수 찾기',
    pages: [5, 6],
    level: 3,
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const t1 = R.int(4, 9);
        const t2 = R.int(11, 19);
        const v1 = (t1 / 100).toFixed(2);
        const v2 = (t2 / 100).toFixed(2);
        const correct = `㉠ $${v1}$, ㉡ $${v2}$`;
        const wrongs = [
          `㉠ $${(t1 / 10).toFixed(1)}$, ㉡ $${(t2 / 10).toFixed(1)}$`,
          `㉠ $${((t1 + 1) / 100).toFixed(2)}$, ㉡ $${((t2 - 1) / 100).toFixed(2)}$`,
          `㉠ $${((t1 - 1) / 100).toFixed(2)}$, ㉡ $${((t2 + 1) / 100).toFixed(2)}$`,
          `㉠ $0.00${t1}$, ㉡ $0.0${t2}$`,
          `㉠ $${v2}$, ㉡ $${v1}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '수직선을 보고 ㉠, ㉡에 알맞은 소수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawDecNumberLineE140H',
            input: {
              lines: [{
                start: 0, end: 0.2, step: 0.01, majorStep: 0.1,
                topFracs: [
                  { tick: 5, text: '5/100' },
                  { tick: 10, text: '10/100' },
                  { tick: 15, text: '15/100' },
                  { tick: 20, text: '20/100' }
                ],
                botLabels: [
                  { tick: 0, text: '0' },
                  { tick: 2, text: '0.02' },
                  { tick: 10, text: '0.1' },
                  { tick: 20, text: '0.2' }
                ],
                arrows: [
                  { tick: t1, label: '㉠', boxed: true },
                  { tick: t2, label: '㉡', boxed: true }
                ]
              }]
            }
          },
          choices,
          answer,
          solution: `작은 눈금 한 칸은 $0.01$이므로 ㉠은 $${v1}$, ㉡은 $${v2}$이다.`
        };
      } else {
        const base = R.int(1, 7);
        const start = Number((base * 0.1).toFixed(1));
        const mid = Number(((base + 1) * 0.1).toFixed(1));
        const end = Number(((base + 2) * 0.1).toFixed(1));
        const t1 = R.int(2, 9);
        const t2 = R.int(11, 18);
        const v1 = (start + t1 * 0.01).toFixed(2);
        const v2 = (start + t2 * 0.01).toFixed(2);
        const correct = `㉠ $${v1}$, ㉡ $${v2}$`;
        const wrongs = [
          `㉠ $${(start + (t1 - 1) * 0.01).toFixed(2)}$, ㉡ $${(start + (t2 + 1) * 0.01).toFixed(2)}$`,
          `㉠ $${(start + (t1 + 1) * 0.01).toFixed(2)}$, ㉡ $${(start + (t2 - 1) * 0.01).toFixed(2)}$`,
          `㉠ $${base}.${t1}$, ㉡ $${base + 1}.${t2 - 10}$`,
          `㉠ $0.0${t1}$, ㉡ $0.${t2}$`,
          `㉠ $${v2}$, ㉡ $${v1}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '수직선을 보고 ㉠, ㉡에 알맞은 소수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawDecNumberLineE140H',
            input: {
              lines: [{
                start, end, step: 0.01, majorStep: 0.1,
                botLabels: [
                  { tick: 0, text: String(start) },
                  { tick: 10, text: String(mid) },
                  { tick: 20, text: String(end) }
                ],
                arrows: [
                  { tick: t1, label: '㉠', boxed: true },
                  { tick: t2, label: '㉡', boxed: true }
                ]
              }]
            }
          },
          choices,
          answer,
          solution: `작은 눈금 한 칸은 $0.01$이므로 ㉠은 $${v1}$, ㉡은 $${v2}$이다.`
        };
      }
    }
  });

  // 묶음 4 (번호 7, 8) - 2단계
  T.push({
    id: 'w42104',
    name: '크기가 같은 소수 찾기',
    pages: [7, 8],
    level: 2,
    gen(R) {
      const a = R.int(1, 9);
      let b = R.int(1, 9);
      if (b === a) b = (b % 9) + 1;
      const target = `${a}.${b}`;
      const correct = `$${a}.${b}0$`;
      const wrongs = [
        `$${a}0.${b}$`,
        `$${a}.0${b}$`,
        `$${a}${b}.0$`,
        `$${b}.${a}$`,
        `$0.${a}${b}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `${H.m(target, '과와')} 크기가 같은 소수를 고르세요.`,
        figure: {
          tool: 'drawDecBoxDiagramE140H',
          input: { mode: 'box', lines: [target] }
        },
        choices,
        answer,
        solution: `소수의 오른쪽 끝자리에 있는 $0$은 생략해도 크기가 같으므로 $${target}$${H.josa(target, '과와')} $${a}.${b}0$은 크기가 같다.`
      };
    }
  });

  // 묶음 5 (번호 9, 10) - 2단계
  T.push({
    id: 'w42105',
    name: 'm를 km로 나타내기',
    pages: [9, 10],
    level: 2,
    gen(R) {
      const places = [
        ['학교', '우체국'],
        ['지수네 집', '정우네 집'],
        ['도서관', '박물관'],
        ['집', '공원'],
        ['시청', '소방서']
      ];
      const [p1, p2] = R.pick(places);
      const sub = R.int(0, 1);
      let mVal, kmVal;
      if (sub === 0) {
        const tens = R.int(1, 9);
        const ones = R.int(1, 9);
        mVal = tens * 10 + ones;
        kmVal = Number((mVal / 1000).toFixed(3));
      } else {
        const th = R.int(1, 4);
        const hu = R.int(1, 9);
        const te = R.int(1, 9);
        mVal = th * 1000 + hu * 100 + te * 10;
        kmVal = Number((mVal / 1000).toFixed(2));
      }
      return {
        question: `${p1}에서 ${p2}까지의 거리는 $${mVal}\\text{ m}$입니다. ${p1}에서 ${p2}까지의 거리는 몇 $\\text{km}$인지 소수로 쓰세요.`,
        answer: kmVal,
        solution: `$1\\text{ m} = 0.001\\text{ km}$이므로 $${mVal}\\text{ m} = ${kmVal}\\text{ km}$이다.`
      };
    }
  });

  // 묶음 6 (번호 11, 12) - 2단계
  T.push({
    id: 'w42106',
    name: '소수 세 자리 수 읽기와 연결하기',
    pages: [11, 12],
    level: 2,
    gen(R) {
      const d = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 5);
      const n1 = `0.0${d[0]}${d[1]}`;
      const r1 = `영 점 영${KOR_D[d[0]]}${KOR_D[d[1]]}`;
      const n2 = `${d[2]}.${d[3]}${d[0]}${d[4]}`;
      const r2 = `${KOR_D[d[2]]} 점 ${KOR_D[d[3]]}${KOR_D[d[0]]}${KOR_D[d[4]]}`;
      const n3 = `0.${d[0]}${d[4]}${d[1]}`;
      const r3 = `영 점 ${KOR_D[d[0]]}${KOR_D[d[4]]}${KOR_D[d[1]]}`;

      const items = [
        { num: n1, read: r1 },
        { num: n2, read: r2 },
        { num: n3, read: r3 }
      ];
      const perm = R.shuffle([0, 1, 2]);
      const korLabels = ['가', '나', '다'];
      const ans0 = korLabels[perm.indexOf(0)];
      const ans1 = korLabels[perm.indexOf(1)];
      const ans2 = korLabels[perm.indexOf(2)];

      const allPerms = [
        ['가', '나', '다'],
        ['가', '다', '나'],
        ['나', '가', '다'],
        ['나', '다', '가'],
        ['다', '가', '나'],
        ['다', '나', '가']
      ];
      const correct = `(1) ${ans0}, (2) ${ans1}, (3) ${ans2}`;
      const wrongs = allPerms
        .map(p => `(1) ${p[0]}, (2) ${p[1]}, (3) ${p[2]}`)
        .filter(s => s !== correct);

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '(1), (2), (3)의 소수와 그 읽기를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: {
            mode: 'table',
            headers: ['소수', '읽기'],
            rows: [
              [`(1) ${items[0].num}`, `가. ${items[perm[0]].read}`],
              [`(2) ${items[1].num}`, `나. ${items[perm[1]].read}`],
              [`(3) ${items[2].num}`, `다. ${items[perm[2]].read}`]
            ]
          }
        },
        choices,
        answer,
        solution: `$${items[0].num}$은 ${items[0].read}이므로 ${ans0}, $${items[1].num}$은 ${items[1].read}이므로 ${ans1}, $${items[2].num}$은 ${items[2].read}이므로 ${ans2}와 짝 짓는다.`
      };
    }
  });

  // 묶음 7 (번호 13) - 3단계
  T.push({
    id: 'w42107',
    name: '소수 세 자리 수의 각 자리 숫자와 자릿값',
    pages: [13],
    level: 3,
    gen(R) {
      const [a, b, c, d] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4);
      const numStr = `${a}.${b}${c}${d}`;
      const correct = `㉠ $${a}$, ㉡ $0.${b}$, ㉢ $0.0${c}$, ㉣ $0.00${d}$`;
      const wrongs = [
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${c}$, ㉣ $${d}$`,
        `㉠ $0.${a}$, ㉡ $0.0${b}$, ㉢ $0.00${c}$, ㉣ $0.000${d}$`,
        `㉠ $${a}$, ㉡ $0.0${b}$, ㉢ $0.${c}$, ㉣ $0.00${d}$`,
        `㉠ $${a}$, ㉡ $0.${b}$, ㉢ $0.00${c}$, ㉣ $0.0${d}$`,
        `㉠ $${a}000$, ㉡ $${b}00$, ㉢ $${c}0$, ㉣ $${d}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecBoxCardsE141H',
          input: {
            mode: 'box',
            lines: [
              `${numStr}에서`,
              `${a}은/는 일의 자리 숫자이고 [㉠]을/를 나타냅니다.`,
              `${b}은/는 소수 첫째 자리 숫자이고 [㉡]을/를 나타냅니다.`,
              `${c}은/는 소수 둘째 자리 숫자이고 [㉢]을/를 나타냅니다.`,
              `${d}은/는 소수 셋째 자리 숫자이고 [㉣]을/를 나타냅니다.`
            ]
          }
        },
        choices,
        answer,
        solution: `$${numStr}$에서 $${a}$${H.josa(String(a), '은는')} $${a}$, $${b}$${H.josa(String(b), '은는')} $0.${b}$, $${c}$${H.josa(String(c), '은는')} $0.0${c}$, $${d}$${H.josa(String(d), '은는')} $0.00${d}$${H.josa(String(d), '을를')} 나타낸다.`
      };
    }
  });

  // 묶음 8 (번호 14) - 2단계
  T.push({
    id: 'w42108',
    name: '소수 세 자리 수의 자리와 자릿값 고르기',
    pages: [14],
    level: 2,
    gen(R) {
      const [a, b, c, d] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4);
      const numStr = `${a}.${b}${c}${d}`;
      const pos = R.int(1, 3);
      const target = [a, b, c, d][pos];
      const placeNames = ['', '첫째', '둘째', '셋째'];
      const pName = placeNames[pos];
      const valStr = pos === 1 ? `0.${target}` : pos === 2 ? `0.0${target}` : `0.00${target}`;

      const correct = `${pName}, $${valStr}$`;
      const wrongs = [
        `첫째, $0.${target}$`,
        `첫째, $0.0${target}$`,
        `둘째, $0.${target}$`,
        `둘째, $0.0${target}$`,
        `둘째, $0.00${target}$`,
        `셋째, $0.0${target}$`,
        `셋째, $0.00${target}$`,
        `셋째, $0.${target}$`
      ].filter(x => x !== correct);

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 말이나 수를 차례로 쓴 것을 고르세요.',
        figure: {
          tool: 'drawDecBoxCardsE141H',
          input: {
            mode: 'box',
            lines: [
              `${numStr}에서 ${target}은/는 소수 [㉠] 자리 숫자이고,`,
              `[㉡]을/를 나타냅니다.`
            ]
          }
        },
        choices,
        answer,
        solution: `$${numStr}$에서 $${target}$${H.josa(String(target), '은는')} 소수 ${pName} 자리 숫자이고 $${valStr}$${H.josa(valStr, '을를')} 나타낸다.`
      };
    }
  });

  // 묶음 9 (번호 15, 16) - 1단계
  T.push({
    id: 'w42109',
    name: '소수에서 숫자가 나타내는 수 쓰기',
    pages: [15, 16],
    level: 1,
    gen(R) {
      const isThree = R.int(0, 1) === 1;
      const digits = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4);
      const [a, b, c, d] = digits;
      const numStr = isThree ? `${a}.${b}${c}${d}` : `${a}.${b}${c}`;
      const pos = isThree ? R.int(1, 3) : R.int(1, 2);
      const target = digits[pos];
      const ans = pos === 1 ? Number(`0.${target}`) : pos === 2 ? Number(`0.0${target}`) : Number(`0.00${target}`);
      const pName = pos === 1 ? '소수 첫째 자리' : pos === 2 ? '소수 둘째 자리' : '소수 셋째 자리';

      return {
        question: `다음 소수에서 숫자 ${H.m(target, '이가')} 나타내는 수를 쓰세요.`,
        figure: {
          tool: 'drawDecBoxDiagramE140H',
          input: { mode: 'box', lines: [numStr] }
        },
        answer: ans,
        solution: `$${numStr}$에서 숫자 $${target}$${H.josa(String(target), '은는')} ${pName} 숫자이므로 $${ans}$${H.josa(String(ans), '을를')} 나타낸다.`
      };
    }
  });

  // 묶음 10 (번호 17, 18) - 3단계
  T.push({
    id: 'w42110',
    name: '자리 숫자가 주어진 소수 세 자리 수 구하기',
    pages: [17, 18],
    level: 3,
    gen(R) {
      const sub = R.int(0, 1);
      if (sub === 0) {
        const [d1, d2, d4, d5] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4);
        const ans = Number(`${d1}${d2}.0${d4}${d5}`);
        return {
          question: `십의 자리 숫자가 $${d1}$, 일의 자리 숫자가 $${d2}$, 소수 첫째 자리 숫자가 $0$, 소수 둘째 자리 숫자가 $${d4}$, 소수 셋째 자리 숫자가 $${d5}$인 수를 쓰세요.`,
          answer: ans,
          solution: `주어진 각 자리 숫자를 자리에 맞게 쓰면 $${ans}$이다.`
        };
      } else {
        const [d1, d2, d3, d4, d5] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 5);
        const ans = Number(`${d1}0${d2}.${d3}${d4}${d5}`);
        return {
          question: `백의 자리 숫자가 $${d1}$, 일의 자리 숫자가 $${d2}$, $0.1$의 자리 숫자가 $${d3}$, $0.01$의 자리 숫자가 $${d4}$, $0.001$의 자리 숫자가 $${d5}$인 수는 얼마인지 쓰세요.`,
          answer: ans,
          solution: `십의 자리 숫자는 $0$이므로 각 자리 숫자를 자리에 맞게 쓰면 $${ans}$이다.`
        };
      }
    }
  });

  // 묶음 11 (번호 19) - 2단계
  T.push({
    id: 'w42111',
    name: '0.1, 0.01, 0.001의 개수로 소수 만들기 (표)',
    pages: [19],
    level: 2,
    gen(R) {
      const [a, b, c] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
      const correct = `㉠ $${a}$, ㉡ $${b}$, ㉢ $${c}$, ㉣ $${a}$, ㉤ $${b}$, ㉥ $${c}$`;
      const wrongs = [
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${c}$, ㉣ $${c}$, ㉤ $${b}$, ㉥ $${a}$`,
        `㉠ $${b}$, ㉡ $${a}$, ㉢ $${c}$, ㉣ $${b}$, ㉤ $${a}$, ㉥ $${c}$`,
        `㉠ $${a}$, ㉡ $0$, ㉢ $${b}$, ㉣ $${a}$, ㉤ $${c}$, ㉥ $${b}$`,
        `㉠ $${c}$, ㉡ $${b}$, ㉢ $${a}$, ㉣ $${a}$, ㉤ $${b}$, ㉥ $${c}$`,
        `㉠ $${a}$, ㉡ $${c}$, ㉢ $${b}$, ㉣ $${a}$, ㉤ $${c}$, ㉥ $${b}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡, ㉢, ㉣, ㉤, ㉥에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPlaceGridAddw421',
          input: {
            topText: `0.1이 ${a}개, 0.01이 ${b}개, 0.001이 ${c}개인 수`,
            rows: [
              { label: `0.1이 ${a}개`, cells: ['0', '㉠', '', ''] },
              { label: `0.01이 ${b}개`, cells: ['0', '0', '㉡', ''] },
              { label: `0.001이 ${c}개`, cells: ['0', '0', '0', '㉢'] }
            ],
            sumCells: ['0', '㉣', '㉤', '㉥']
          }
        },
        choices,
        answer,
        solution: `$0.1$이 $${a}$개이면 $0.${a}$, $0.01$이 $${b}$개이면 $0.0${b}$, $0.001$이 $${c}$개이면 $0.00${c}$이므로 합하면 $0.${a}${b}${c}$이다.`
      };
    }
  });

  // 묶음 12 (번호 20) - 3단계
  T.push({
    id: 'w42112',
    name: '0.01, 0.001의 개수로 소수 만들기 (표)',
    pages: [20],
    level: 3,
    gen(R) {
      const [a, b] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
      const correct = `㉠ $${a}$, ㉡ $0$, ㉢ $${b}$, ㉣ $0$, ㉤ $${a}$, ㉥ $${b}$`;
      const wrongs = [
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $0$, ㉣ $${a}$, ㉤ $${b}$, ㉥ $0$`,
        `㉠ $${a}$, ㉡ $0$, ㉢ $${b}$, ㉣ $${a}$, ㉤ $0$, ㉥ $${b}$`,
        `㉠ $0$, ㉡ $${a}$, ㉢ $${b}$, ㉣ $0$, ㉤ $${a}$, ㉥ $${b}$`,
        `㉠ $${b}$, ㉡ $0$, ㉢ $${a}$, ㉣ $0$, ㉤ $${b}$, ㉥ $${a}$`,
        `㉠ $${a}$, ㉡ $0$, ㉢ $${b}$, ㉣ $0$, ㉤ $${b}$, ㉥ $${a}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡, ㉢, ㉣, ㉤, ㉥에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPlaceGridAddw421',
          input: {
            topText: `0.01이 ${a}개, 0.001이 ${b}개인 수`,
            rows: [
              { label: `0.01이 ${a}개`, cells: ['0', '0', '㉠', ''] },
              { label: `0.001이 ${b}개`, cells: ['0', '0', '㉡', '㉢'] }
            ],
            sumCells: ['0', '㉣', '㉤', '㉥']
          }
        },
        choices,
        answer,
        solution: `$0.01$이 $${a}$개이면 $0.0${a}$, $0.001$이 $${b}$개이면 $0.00${b}$이므로 $0.0${a}${b}$이다.`
      };
    }
  });

  // 묶음 13 (번호 21, 22) - 4단계
  T.push({
    id: 'w42113',
    name: '다른 소수를 설명한 사람 찾기',
    pages: [21, 22],
    level: 4,
    gen(R) {
      const names = R.sample(['민지', '주형', '수빈', '은주', '정희', '민혁', '서연', '도윤', '하은', '시우'], 5);
      const [a, b, c] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
      const trueVal = `0.${a}${b}${c}`;

      const descGood1 = `$0.1$이 $${a}$개, $0.01$이 $${b}$개, $0.001$이 $${c}$개인 수야.`;
      const descGood2 = `$\\frac{1}{10}$이 $${a}$개, $\\frac{1}{100}$이 $${b}$개, $\\frac{1}{1000}$이 $${c}$개인 수야.`;
      const descGood3 = `$0.01$이 $${a}${b}$개, $0.001$이 $${c}$개인 수야.`;
      const descGood4 = `$0.1$이 $${a}$개, $0.001$이 $${b}${c}$개인 수야.`;

      const wrongType = R.int(0, 1);
      const descBad = wrongType === 0
        ? `$\\frac{1}{10}$이 $${a}$개, $\\frac{1}{100}$이 $1${b}$개, $\\frac{1}{1000}$이 $${c}$개인 수야.`
        : `$0.1$이 $${a}${b}$개, $0.001$이 $${c}$개인 수야.`;
      const badVal = wrongType === 0
        ? (a * 0.1 + (10 + b) * 0.01 + c * 0.001).toFixed(3)
        : (a * 1 + b * 0.1 + c * 0.001).toFixed(3);

      const goods = R.shuffle([descGood1, descGood2, descGood3, descGood4]);
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const descs = order.map((o, i) => ({ name: names[i], text: o === 0 ? descBad : goods[o - 1] }));
      const badIdx = order.indexOf(0);
      const correct = names[badIdx];
      const wrongs = names.filter(n => n !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: `다섯 친구 중에서 나머지 친구들과 다른 수를 설명한 친구를 고르세요.\n\n${descs.map(x => `· ${x.name}: ${x.text}`).join('\n')}`,
        choices,
        answer,
        solution: `나머지 친구들이 설명한 수는 $${trueVal}$이고, ${correct}${H.josa(correct, '이가')} 설명한 수는 $${badVal}$이다.`
      };
    }
  });

  // 묶음 14 (번호 23, 24) - 2단계
  T.push({
    id: 'w42114',
    name: '소수의 1/10배 연속으로 구하기',
    pages: [23, 24],
    level: 2,
    gen(R) {
      const d = R.int(1, 9);
      const start = `0.${d}`;
      const v1 = `0.0${d}`;
      const v2 = `0.00${d}`;
      const correct = `㉠ $${v1}$, ㉡ $${v2}$`;
      const wrongs = [
        `㉠ $${d}$, ㉡ $${d}0$`,
        `㉠ $${v2}$, ㉡ $${v1}$`,
        `㉠ $${v1}$, ㉡ $0.000${d}$`,
        `㉠ $0.${d}0$, ㉡ $0.${d}00$`,
        `㉠ $${d}.0$, ㉡ $0.0${d}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠과 ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecLineFlowE142H',
          input: {
            mode: 'stepArc',
            items: [start, '[㉠]', '[㉡]'],
            ops: ['F(1,10)', 'F(1,10)']
          }
        },
        choices,
        answer,
        solution: `$${start}$의 $\\frac{1}{10}$은 $${v1}$이고, $${v1}$의 $\\frac{1}{10}$은 $${v2}$이다.`
      };
    }
  });

  // 묶음 15 (번호 25) - 1단계
  T.push({
    id: 'w42115',
    name: '소수 세 자리 수의 10배 구하기',
    pages: [25],
    level: 1,
    gen(R) {
      const [a, b] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
      const numStr = `0.0${a}${b}`;
      const ans = Number(`0.${a}${b}`);
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDecBoxCardsE141H',
          input: { mode: 'box', lines: [`${numStr}의 10배는 [□]입니다.`] }
        },
        answer: ans,
        solution: `$${numStr}$의 $10$배는 소수점이 오른쪽으로 $1$칸 이동하므로 $${ans}$이다.`
      };
    }
  });

  // 묶음 16 (번호 26) - 2단계
  T.push({
    id: 'w42116',
    name: '소수 세 자리 수의 10배와 100배 구하기',
    pages: [26],
    level: 2,
    gen(R) {
      const [a, b, c] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
      const numStr = `0.${a}${b}${c}`;
      const v1 = `${a}.${b}${c}`;
      const v2 = `${a}${b}.${c}`;
      const correct = `㉠ $${v1}$, ㉡ $${v2}$`;
      const wrongs = [
        `㉠ $${v2}$, ㉡ $${v1}$`,
        `㉠ $${v1}$, ㉡ $${a}${b}${c}$`,
        `㉠ $0.0${a}${b}${c}$, ㉡ $${v1}$`,
        `㉠ $${v2}$, ㉡ $${a}${b}${c}$`,
        `㉠ $${a}.${b}$, ㉡ $${a}${b}.${c}$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecBoxCardsE141H',
          input: {
            mode: 'box',
            lines: [
              `${numStr}의 10배는 [㉠]이고,`,
              `100배는 [㉡]입니다.`
            ]
          }
        },
        choices,
        answer,
        solution: `$${numStr}$의 $10$배는 $${v1}$이고, $100$배는 $${v2}$이다.`
      };
    }
  });

  // 묶음 17 (번호 27, 28) - 3단계
  T.push({
    id: 'w42117',
    name: '소수의 10배, 100배, 1/10, 1/100 중 다른 수 찾기',
    pages: [27, 28],
    level: 3,
    gen(R) {
      const sub = R.int(0, 1);
      let items, oddIdx, commonVal, oddVal;
      if (sub === 0) {
        const [a, b, c, d] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4);
        commonVal = `${a}${b}.${c}${d}`;
        oddVal = `${a}.${b}${c}${d}`;
        const list = [
          { text: `$${a}${b}.${c}${d}$의 $\\frac{1}{10}$`, isOdd: true },
          { text: `$${a}${b}${c}${d}$의 $\\frac{1}{100}$`, isOdd: false },
          { text: `$${a}${b}${c}.${d}$의 $\\frac{1}{10}$`, isOdd: false },
          { text: `$${a}.${b}${c}${d}$의 $10$배`, isOdd: false },
          { text: `$0.${a}${b}${c}${d}$의 $100$배`, isOdd: false }
        ];
        items = R.shuffle(list);
        oddIdx = items.findIndex(x => x.isOdd);
      } else {
        const [a, b] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
        commonVal = `0.${a}${b}`;
        oddVal = `${a}${b}`;
        const list = [
          { text: `$${a}.${b}$의 $\\frac{1}{10}$`, isOdd: false },
          { text: `$0.${a}${b}$의 $100$배`, isOdd: true },
          { text: `$0.0${a}${b}$의 $10$배`, isOdd: false },
          { text: `$${a}${b}0$의 $\\frac{1}{1000}$`, isOdd: false },
          { text: `$${a}${b}$의 $\\frac{1}{100}$`, isOdd: false }
        ];
        items = R.shuffle(list);
        oddIdx = items.findIndex(x => x.isOdd);
      }
      const choices = items.map(x => x.text);
      const answer = oddIdx + 1;
      return {
        question: '나타내는 수가 다른 하나를 고르세요.',
        choices,
        answer,
        solution: `나머지는 모두 $${commonVal}$${H.josa(commonVal, '을를')} 나타내고, ${choices[oddIdx]}만 $${oddVal}$${H.josa(oddVal, '을를')} 나타낸다.`
      };
    }
  });

  // 묶음 18 (번호 29) - 2단계
  T.push({
    id: 'w42118',
    name: '소수 사이의 몇 배 관계 고르기',
    pages: [29],
    level: 2,
    gen(R) {
      const [a, b] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
      const shift = R.pick([1, 2, 3]);
      let small, big, multStr;
      if (shift === 1) {
        small = `0.${a}${b}`;
        big = `${a}.${b}`;
        multStr = '$10$';
      } else if (shift === 2) {
        small = `0.0${a}${b}`;
        big = `${a}.${b}`;
        multStr = '$100$';
      } else {
        small = `0.0${a}${b}`;
        big = `${a}${b}`;
        multStr = '$1000$';
      }
      const allChoices = ['$10$', '$100$', '$1000$', '$\\frac{1}{10}$', '$\\frac{1}{100}$'];
      const wrongs = allChoices.filter(x => x !== multStr);
      const { choices, answer } = H.choices(R, multStr, wrongs);
      return {
        question: '□ 안에 알맞은 수를 고르세요.',
        figure: {
          tool: 'drawDecBoxCardsE141H',
          input: { mode: 'box', lines: [`${big}은/는 ${small}의 [□]배입니다.`] }
        },
        choices,
        answer,
        solution: `$${small}$에서 소수점을 오른쪽으로 $${shift}$칸 옮기면 $${big}$이므로 ${multStr}배이다.`
      };
    }
  });

  // 묶음 19 (번호 30) - 1단계
  T.push({
    id: 'w42119',
    name: '소수 사이의 몇 배 관계 쓰기',
    pages: [30],
    level: 1,
    gen(R) {
      const [a, b] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
      const shift = R.pick([1, 2]);
      const small = shift === 1 ? `0.${a}${b}` : `0.0${a}${b}`;
      const big = `${a}.${b}`;
      const ans = shift === 1 ? 10 : 100;
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDecBoxCardsE141H',
          input: { mode: 'box', lines: [`${big}은/는 ${small}의 [□]배입니다.`] }
        },
        answer: ans,
        solution: `$${small}$의 $${ans}$배는 $${big}$이다.`
      };
    }
  });

  // 묶음 20 (번호 31) - 2단계
  T.push({
    id: 'w42120',
    name: '소수는 자연수의 몇분의 1배인지 구하기',
    pages: [31],
    level: 2,
    gen(R) {
      const [a, b, c] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
      const shift = R.pick([2, 3]);
      const nat = `${a}${b}${c}`;
      const dec = shift === 3 ? `0.${a}${b}${c}` : `${a}.${b}${c}`;
      const ans = shift === 3 ? 1000 : 100;
      return {
        question: `□ 안에 알맞은 수를 쓰세요.\n\n$${dec}$은/는 $${nat}$의 $\\frac{1}{\\text{□}}$배입니다.`,
        answer: ans,
        solution: `$${nat}$에서 소수점이 왼쪽으로 $${shift}$칸 이동하면 $${dec}$이므로 $\\frac{1}{${ans}}$배이다.`
      };
    }
  });

  // 묶음 21 (번호 32) - 2단계
  T.push({
    id: 'w42121',
    name: '소수의 배수와 분수 배 관계 함께 구하기',
    pages: [32],
    level: 2,
    gen(R) {
      const [a, b, c] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
      const sh1 = R.pick([2, 3]);
      const small1 = `0.0${a}${b}`;
      const big1 = sh1 === 2 ? `${a}.${b}` : `${a}${b}`;
      const ans1 = sh1 === 2 ? 100 : 1000;

      const sh2 = R.pick([2, 3]);
      const nat2 = `${a}${b}${c}`;
      const dec2 = sh2 === 3 ? `0.${a}${b}${c}` : `${a}.${b}${c}`;
      const ans2 = sh2 === 3 ? 1000 : 100;

      const correct = `(1) $${ans1}$, (2) $${ans2}$`;
      const wrongs = [
        `(1) $10$, (2) $${ans2}$`,
        `(1) $${ans1}$, (2) $10$`,
        `(1) $${ans1 === 100 ? 1000 : 100}$, (2) $${ans2}$`,
        `(1) $${ans1}$, (2) $${ans2 === 1000 ? 100 : 1000}$`,
        `(1) $10$, (2) $100$`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '(1), (2)의 □ 안에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n\n(1) $' + big1 + '$은/는 $' + small1 + '$의 □배입니다.\n(2) $' + dec2 + '$은/는 $' + nat2 + '$의 $\\frac{1}{\\text{□}}$배입니다.',
        choices,
        answer,
        solution: `(1) $${big1}$은/는 $${small1}$의 $${ans1}$배이고, (2) $${dec2}$은/는 $${nat2}$의 $\\frac{1}{${ans2}}$배이다.`
      };
    }
  });

  // 묶음 22 (번호 33, 34, 35, 36) - 4단계
  T.push({
    id: 'w42122',
    name: '같은 숫자가 나타내는 값의 배수 관계',
    pages: [33, 34, 35, 36],
    level: 4,
    gen(R) {
      const [d, x, y] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
      const pat = R.int(0, 2);
      let numStr, marks, ans, v1, v2;
      if (pat === 0) {
        numStr = `${d}.${x}0${d}`;
        marks = [{ idx: 0, label: '㉠' }, { idx: 4, label: '㉡' }];
        v1 = `${d}`;
        v2 = `0.00${d}`;
        ans = 1000;
      } else if (pat === 1) {
        numStr = `${x}.${d}${y}${d}`;
        marks = [{ idx: 2, label: '㉠' }, { idx: 4, label: '㉡' }];
        v1 = `0.${d}`;
        v2 = `0.00${d}`;
        ans = 100;
      } else {
        numStr = `1${x}.${d}${y}${d}`;
        marks = [{ idx: 3, label: '㉠' }, { idx: 5, label: '㉡' }];
        v1 = `0.${d}`;
        v2 = `0.00${d}`;
        ans = 100;
      }
      return {
        question: '㉠이 나타내는 수는 ㉡이 나타내는 수의 몇 배인지 구하세요.',
        figure: {
          tool: 'drawDecBoxCardsE141H',
          input: {
            mode: 'digitMarks',
            items: [{ num: numStr, marks }]
          }
        },
        answer: ans,
        solution: `㉠은 $${v1}$${H.josa(v1, '을를')} 나타내고, ㉡은 $${v2}$${H.josa(v2, '을를')} 나타내므로 ㉠은 ㉡의 $${ans}$배이다.`
      };
    }
  });

  // 묶음 23 (번호 37, 38) - 4단계
  T.push({
    id: 'w42123',
    name: '조건을 만족하는 어떤 수 구하기',
    pages: [37, 38],
    level: 4,
    gen(R) {
      const sub = R.int(0, 1);
      if (sub === 0) {
        const a = R.int(1, 9) * 10;
        const b = R.int(1, 9);
        const c = R.int(1, 9);
        const bc = b * 10 + c;
        const baseVal = Number((a + bc / 1000).toFixed(3));
        const ans = Number((baseVal * 100).toFixed(1));
        return {
          question: `어떤 수의 $\\frac{1}{100}$인 수는 $1$이 $${a}$개, $0.001$이 $${bc}$개인 수와 같습니다. 어떤 수를 구하세요.`,
          answer: ans,
          solution: `$1$이 $${a}$개, $0.001$이 $${bc}$개인 수는 $${baseVal}$이다. 어떤 수의 $\\frac{1}{100}$이 $${baseVal}$이므로 어떤 수는 $${baseVal}$의 $100$배인 $${ans}$이다.`
        };
      } else {
        const a = R.int(1, 9);
        const b = R.int(1, 9);
        const c = R.int(1, 9);
        const b0c = b * 100 + c;
        const baseVal = Number((a + b0c / 1000).toFixed(3));
        const ans = Number((baseVal * 10).toFixed(2));
        return {
          question: `어떤 수의 $\\frac{1}{10}$인 수는 $1$이 $${a}$개, $0.001$이 $${b0c}$개인 수와 같습니다. 어떤 수를 구하세요.`,
          answer: ans,
          solution: `$1$이 $${a}$개, $0.001$이 $${b0c}$개인 수는 $${baseVal}$이다. 어떤 수의 $\\frac{1}{10}$이 $${baseVal}$이므로 어떤 수는 $${baseVal}$의 $10$배인 $${ans}$이다.`
        };
      }
    }
  });

  // 묶음 24 (번호 39, 40, 41, 42) - 2단계
  T.push({
    id: 'w42124',
    name: '분수와 소수가 함께 있는 수직선에서 소수 찾기',
    pages: [39, 40, 41, 42],
    level: 2,
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const t = R.int(2, 9);
        const ans = Number((t / 100).toFixed(2));
        return {
          question: '수직선을 보고 □ 안에 알맞은 소수를 쓰세요.',
          figure: {
            tool: 'drawDecNumberLineE140H',
            input: {
              lines: [{
                start: 0, end: 0.1, step: 0.01, majorStep: 0.1,
                topFracs: [
                  { tick: 1, text: '1/100' },
                  { tick: 2, text: '2/100' },
                  { tick: 3, text: '3/100' },
                  { tick: 4, text: '4/100' },
                  { tick: 5, text: '5/100' },
                  { tick: 6, text: '6/100' },
                  { tick: 7, text: '7/100' },
                  { tick: 8, text: '8/100' },
                  { tick: 9, text: '9/100' },
                  { tick: 10, text: '10/100' }
                ],
                botLabels: [
                  { tick: 0, text: '0' },
                  { tick: 10, text: '0.1' }
                ],
                arrows: [{ tick: t, label: '□', boxed: true }]
              }]
            }
          },
          answer: ans,
          solution: `$\\frac{${t}}{100}$를 소수로 나타내면 $${ans}$이다.`
        };
      } else {
        const t1 = R.int(4, 9);
        const t2 = R.int(11, 19);
        const v1 = (t1 / 100).toFixed(2);
        const v2 = (t2 / 100).toFixed(2);
        const correct = `㉠ $${v1}$, ㉡ $${v2}$`;
        const wrongs = [
          `㉠ $${(t1 / 10).toFixed(1)}$, ㉡ $${(t2 / 10).toFixed(1)}$`,
          `㉠ $${((t1 + 1) / 100).toFixed(2)}$, ㉡ $${((t2 - 1) / 100).toFixed(2)}$`,
          `㉠ $${((t1 - 1) / 100).toFixed(2)}$, ㉡ $${((t2 + 1) / 100).toFixed(2)}$`,
          `㉠ $0.00${t1}$, ㉡ $0.0${t2}$`,
          `㉠ $${v2}$, ㉡ $${v1}$`
        ];
        const { choices, answer } = H.choices(R, correct, wrongs);
        return {
          question: '수직선을 보고 ㉠, ㉡에 알맞은 소수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawDecNumberLineE140H',
            input: {
              lines: [{
                start: 0, end: 0.2, step: 0.01, majorStep: 0.1,
                topFracs: [
                  { tick: 5, text: '5/100' },
                  { tick: 10, text: '10/100' },
                  { tick: 15, text: '15/100' },
                  { tick: 20, text: '20/100' }
                ],
                botLabels: [
                  { tick: 0, text: '0' },
                  { tick: 2, text: '0.02' },
                  { tick: 10, text: '0.1' },
                  { tick: 20, text: '0.2' }
                ],
                arrows: [
                  { tick: t1, label: '㉠', boxed: true },
                  { tick: t2, label: '㉡', boxed: true }
                ]
              }]
            }
          },
          choices,
          answer,
          solution: `작은 눈금 한 칸은 $0.01$이므로 ㉠은 $${v1}$, ㉡은 $${v2}$이다.`
        };
      }
    }
  });

  // 묶음 25 (번호 43, 44) - 2단계
  T.push({
    id: 'w42125',
    name: '소수 두 자리 수 읽기와 연결하기',
    pages: [43, 44],
    level: 2,
    gen(R) {
      const d = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 5);
      const n1 = `0.0${d[0]}`;
      const r1 = `영 점 영${KOR_D[d[0]]}`;
      const n2 = `${d[1]}.${d[2]}${d[3]}`;
      const r2 = `${KOR_D[d[1]]} 점 ${KOR_D[d[2]]}${KOR_D[d[3]]}`;
      const n3 = `0.${d[4]}${d[0]}`;
      const r3 = `영 점 ${KOR_D[d[4]]}${KOR_D[d[0]]}`;

      const items = [
        { num: n1, read: r1 },
        { num: n2, read: r2 },
        { num: n3, read: r3 }
      ];
      const perm = R.shuffle([0, 1, 2]);
      const korLabels = ['가', '나', '다'];
      const ans0 = korLabels[perm.indexOf(0)];
      const ans1 = korLabels[perm.indexOf(1)];
      const ans2 = korLabels[perm.indexOf(2)];

      const allPerms = [
        ['가', '나', '다'],
        ['가', '다', '나'],
        ['나', '가', '다'],
        ['나', '다', '가'],
        ['다', '가', '나'],
        ['다', '나', '가']
      ];
      const correct = `(1) ${ans0}, (2) ${ans1}, (3) ${ans2}`;
      const wrongs = allPerms
        .map(p => `(1) ${p[0]}, (2) ${p[1]}, (3) ${p[2]}`)
        .filter(s => s !== correct);

      const { choices, answer } = H.choices(R, correct, wrongs);
      return {
        question: '(1), (2), (3)의 소수와 그 읽기를 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: {
            mode: 'table',
            headers: ['소수', '읽기'],
            rows: [
              [`(1) ${items[0].num}`, `가. ${items[perm[0]].read}`],
              [`(2) ${items[1].num}`, `나. ${items[perm[1]].read}`],
              [`(3) ${items[2].num}`, `다. ${items[perm[2]].read}`]
            ]
          }
        },
        choices,
        answer,
        solution: `$${items[0].num}$은 ${items[0].read}이므로 ${ans0}, $${items[1].num}$은 ${items[1].read}이므로 ${ans1}, $${items[2].num}$은 ${items[2].read}이므로 ${ans2}와 짝 짓는다.`
      };
    }
  });

  // 묶음 26 (번호 45) - 3단계
  T.push({
    id: 'w42126',
    name: '1, 0.1, 0.01의 개수로 소수 두 자리 수 구하기',
    pages: [45],
    level: 3,
    gen(R) {
      const [a, b, c] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
      const ans = Number(`${a}.${b}${c}`);
      return {
        question: '□ 안에 알맞은 소수를 쓰세요.',
        figure: {
          tool: 'drawDecBoxCardsE141H',
          input: {
            mode: 'box',
            lines: [
              `1이 ${a}개, 0.1이 ${b}개, 0.01이 ${c}개인 수는`,
              `[□]입니다.`
            ]
          }
        },
        answer: ans,
        solution: `$1$이 $${a}$개, $0.1$이 $${b}$개, $0.01$이 $${c}$개인 수는 $${ans}$이다.`
      };
    }
  });

  // 묶음 27 (번호 46) - 3단계
  T.push({
    id: 'w42127',
    name: '0.1, 0.01의 개수로 소수 두 자리 수 구하기',
    pages: [46],
    level: 3,
    gen(R) {
      const [a, b] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
      const ans = Number(`0.${a}${b}`);
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDecBoxCardsE141H',
          input: {
            mode: 'box',
            lines: [`0.1이 ${a}개, 0.01이 ${b}개인 수는`, `[□]입니다.`]
          }
        },
        answer: ans,
        solution: `$0.1$이 $${a}$개이면 $0.${a}$, $0.01$이 $${b}$개이면 $0.0${b}$이므로 $${ans}$이다.`
      };
    }
  });

  // 묶음 28 (번호 47, 48) - 2단계
  T.push({
    id: 'w42128',
    name: '0.01의 개수를 소수로 나타내기',
    pages: [47, 48],
    level: 2,
    gen(R) {
      const [a, b, c] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
      const cnt = a * 100 + b * 10 + c;
      const ans = Number(`${a}.${b}${c}`);
      return {
        question: '네모 안의 수를 소수로 나타내세요.',
        figure: {
          tool: 'drawDecBoxDiagramE140H',
          input: { mode: 'box', lines: [`0.01이 ${cnt}개인 수`] }
        },
        answer: ans,
        solution: `$0.01$이 $${cnt}$개인 수는 $${ans}$이다.`
      };
    }
  });

  // 묶음 29 (번호 49, 50) - 3단계
  T.push({
    id: 'w42129',
    name: '숫자가 나타내는 값이 0.0□인 소수 모두 찾기',
    pages: [49, 50],
    level: 3,
    gen(R) {
      const [k, a, b, c, d, e, f] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 7);
      const targetVal = `0.0${k}`;

      const good1 = `${a}.${b}${k}`;
      const good2 = `${c}.${d}${k}`;
      const bad1 = `${k}.${a}${b}`;
      const bad2 = `${e}.${k}${f}`;

      const list = [
        { num: good1, isGood: true },
        { num: good2, isGood: true },
        { num: bad1, isGood: false },
        { num: bad2, isGood: false }
      ];
      const shuffled = R.shuffle(list);
      const korLabels = ['가', '나', '다', '라'];
      const goodLabels = [];
      shuffled.forEach((item, idx) => {
        if (item.isGood) goodLabels.push(korLabels[idx]);
      });

      const correct = `${goodLabels[0]}, ${goodLabels[1]}`;
      const allPairs = ['가, 나', '가, 다', '가, 라', '나, 다', '나, 라', '다, 라'];
      const wrongs = allPairs.filter(p => p !== correct);
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: `숫자 ${H.m(k, '이가')} 나타내는 수가 $${targetVal}$인 것을 모두 찾아 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDecBoxCardsE141H',
          input: {
            mode: 'box',
            lines: [
              `가. ${shuffled[0].num}     나. ${shuffled[1].num}`,
              `다. ${shuffled[2].num}     라. ${shuffled[3].num}`
            ]
          }
        },
        choices,
        answer,
        solution: `숫자 $${k}$${H.josa(String(k), '이가')} $${targetVal}$${H.josa(targetVal, '을를')} 나타내려면 소수 둘째 자리 숫자여야 하므로 ${correct}이다.`
      };
    }
  });

  // 묶음 30 (번호 51, 52, 53, 54) - 2단계
  T.push({
    id: 'w42130',
    name: '저울의 무게(g)를 kg으로 나타내기',
    pages: [51, 52, 53, 54],
    level: 2,
    gen(R) {
      const kind = R.pick(['멜론', '수박', '가방', '포도', '사과']);
      const a = R.int(1, 4);
      const b = R.int(0, 9);
      const c = R.int(1, 9);
      const d = R.int(1, 9);
      const gVal = a * 1000 + b * 100 + c * 10 + d;
      const ans = Number((gVal / 1000).toFixed(3));

      return {
        question: `${kind}의 무게는 몇 $\\text{kg}$인지 소수로 나타내세요.`,
        figure: {
          tool: 'drawDecScaleSceneE140H',
          input: {
            mode: 'digital',
            kind,
            leftVal: String(gVal),
            leftUnit: 'g',
            rightUnit: 'kg'
          }
        },
        answer: ans,
        solution: `$1\\text{ g} = 0.001\\text{ kg}$이므로 $${gVal}\\text{ g} = ${ans}\\text{ kg}$이다.`
      };
    }
  });

  return {
    unit: 'w421',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      const fix = (x) => typeof x === 'string'
        ? x.replace(/([0-9㉠-㉭])(\$?\]?)(은\/는|을\/를|이\/가|과\/와)/g, (m, d, t, j) => {
          const pair = j.replace('/', '');
          const word = /[0-9]/.test(d) ? d : '윽';
          return d + t + H.josa(word, pair === '와과' ? '과와' : pair);
        })
        : Array.isArray(x) ? x.map(fix)
          : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, fix(v)])) : x;
      return fix(H.norm(t.gen(H.rng(seed))));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w421',e)}}
