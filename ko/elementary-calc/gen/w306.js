// ---- w306
if(!CALLS['w306']){CALLS['w306']=1;try{
/**
 * drawHouseMulDivw306(input) : 지붕에 곱(total)과 × ÷ 기호가 있고 몸통에 곱셈식 2개, 나눗셈식 2개가 적힌 집 모양 도식을 그린다.
 * 필드: { total: number, eqs: string[] } (eqs 안의 [□], [㉠] 등은 빈칸 상자로 그린다)
 * 예시: { total: 54, eqs: ["[㉠] × 6 = 54", "6 × [㉡] = 54", "54 ÷ 6 = [㉢]", "54 ÷ [㉣] = 6"] }
 */
function drawHouseMulDivw306(input) {
  const total = input.total;
  const eqs = input.eqs || [];
  const W = 240, H = 250;
  const cx = 120;
  function renderEq(str, y) {
    const parts = String(str).split(/(\[[^\]]+\])/g).filter(Boolean);
    const tokens = [];
    for (const p of parts) {
      if (p.startsWith('[') && p.endsWith(']')) {
        tokens.push({ type: 'box', val: p.slice(1, -1), w: 32 });
      } else {
        const sub = p.trim().split(/\s+/).filter(Boolean);
        for (const s of sub) {
          tokens.push({ type: 'text', val: s, w: s.length * 11 + 8 });
        }
      }
    }
    const totalW = tokens.reduce((acc, t) => acc + t.w, 0) + (tokens.length - 1) * 6;
    let curX = cx - totalW / 2;
    let out = '';
    for (const t of tokens) {
      const midX = curX + t.w / 2;
      if (t.type === 'box') {
        const label = t.val === '□' ? '' : t.val;
        out += `<rect x="${curX}" y="${y - 15}" width="${t.w}" height="28" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
        if (label) {
          out += `<text x="${midX}" y="${y + 5}" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${label}</text>`;
        }
      } else {
        out += `<text x="${midX}" y="${y + 5}" font-family="sans-serif" font-size="18" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${t.val}</text>`;
      }
      curX += t.w + 6;
    }
    return out;
  }

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<polygon points="${cx},12 36,82 204,82" fill="#AEDDCF" stroke="#176E5C" stroke-width="2" stroke-linejoin="round"/>`;
  svg += `<text x="${cx}" y="46" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1B3A5B" text-anchor="middle">${total}</text>`;
  svg += `<circle cx="${cx - 16}" cy="65" r="11" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
  svg += `<text x="${cx - 16}" y="71" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">×</text>`;
  svg += `<circle cx="${cx + 16}" cy="65" r="11" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>`;
  svg += `<text x="${cx + 16}" y="71" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1B3A5B" text-anchor="middle">÷</text>`;
  svg += `<rect x="44" y="82" width="152" height="156" fill="#D9F0E9" stroke="#176E5C" stroke-width="2"/>`;
  for (let i = 0; i < eqs.length; i++) {
    svg += renderEq(eqs[i], 108 + i * 36);
  }
  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawHouseMulDivw306: function (input) { return drawHouseMulDivw306(input); }
};

REGISTER((function (H) {
  const T = [];

  // 묶음 1 (번호 1~4, 단계 2): 나눗셈식에서 나누어지는 수, 나누는 수, 몫 구분하기
  T.push({
    id: 'w30601',
    name: '나눗셈식의 나누어지는 수, 나누는 수, 몫',
    pages: [1, 2, 3, 4],
    level: 2,
    gen(R) {
      let b = R.int(2, 9);
      let c = R.int(2, 9);
      while (b === c) c = R.int(2, 9);
      const a = b * c;
      const roles = [
        { name: '나누어지는 수', val: a },
        { name: '나누는 수', val: b },
        { name: '몫', val: c }
      ];
      const askType = R.int(0, 1);
      if (askType === 0) {
        const picked = R.pick(roles);
        return {
          question: `나눗셈식을 보고 ${picked.name}${H.josa(picked.name, '을를')} 구하세요.`,
          figure: {
            tool: 'drawDivBoxE68H',
            input: { mode: 'eqOnly', line: `${a} ÷ ${b} = ${c}` }
          },
          answer: picked.val,
          solution: `$${a} \\div ${b} = ${c}$에서 나누어지는 수는 $${a}$, 나누는 수는 $${b}$, 몫은 $${c}$이다. 따라서 ${picked.name}${H.josa(picked.name, '은는')} $${picked.val}$이다.`
        };
      } else {
        const correct = `나누어지는 수: $${a}$, 나누는 수: $${b}$, 몫: $${c}$`;
        const wrongs = [
          `나누어지는 수: $${b}$, 나누는 수: $${a}$, 몫: $${c}$`,
          `나누어지는 수: $${a}$, 나누는 수: $${c}$, 몫: $${b}$`,
          `나누어지는 수: $${c}$, 나누는 수: $${b}$, 몫: $${a}$`,
          `나누어지는 수: $${b}$, 나누는 수: $${c}$, 몫: $${a}$`,
          `나누어지는 수: $${c}$, 나누는 수: $${a}$, 몫: $${b}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `나눗셈식을 보고 나누어지는 수, 나누는 수, 몫을 바르게 짝 지은 것을 고르세요.`,
          figure: {
            tool: 'drawDivBoxE68H',
            input: { mode: 'eqOnly', line: `${a} ÷ ${b} = ${c}` }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${a} \\div ${b} = ${c}$에서 나누어지는 수는 $${a}$, 나누는 수는 $${b}$, 몫은 $${c}$이다.`
        };
      }
    }
  });

  // 묶음 2 (번호 5~8, 단계 3): 똑같이 나누어 담기 (빈칸 줄 그림)
  T.push({
    id: 'w30602',
    name: '똑같이 나누어 담기 (빈칸 띠)',
    pages: [5, 6, 7, 8],
    level: 3,
    gen(R) {
      const items = [
        { kind: '사과', color: '빨강', container: '바구니' },
        { kind: '딸기', color: '빨강', container: '접시' },
        { kind: '복숭아', color: '분홍', container: '바구니' },
        { kind: '구슬', color: '파랑', container: '상자' },
        { kind: '도넛', color: '주황', container: '상자' },
        { kind: '사탕', color: '초록', container: '봉투' },
        { kind: '초콜릿', color: '갈색', container: '상자' }
      ];
      const item = R.pick(items);
      const groups = R.int(2, 5);
      const perGroup = R.int(4, 9);
      const total = groups * perGroup;
      return {
        question: `${item.kind} $${total}$개를 ${item.container} $${groups}$개에 똑같이 나누어 담으려고 합니다. ${item.container} $1$개에 ${item.kind}${H.josa(item.kind, '을를')} 몇 개씩 담을 수 있는지 □ 안에 알맞은 수를 쓰세요.\n${item.container} $1$개에 ${item.kind}${H.josa(item.kind, '을를')} □개씩 담을 수 있습니다.`,
        figure: {
          tool: 'drawDivItemsE68H',
          input: {
            mode: 'itemsAndTrays',
            kind: item.kind,
            color: item.color,
            total: total,
            rows: 2,
            cols: total / 2,
            groups: groups,
            trays: Array.from({ length: groups }, () => ({ label: item.container, rows: 1, cols: total / groups }))
          }
        },
        answer: perGroup,
        solution: `${item.kind} $${total}$개를 ${item.container} $${groups}$개에 똑같이 나누어 담으면 ${item.container} $1$개에 $${total} \\div ${groups} = ${perGroup}$(개)씩 담을 수 있다.`
      };
    }
  });

  // 묶음 3 (번호 9, 10, 단계 4): 똑같이 나누기 (상자 그림과 나눗셈식)
  T.push({
    id: 'w30603',
    name: '똑같이 나누어 나눗셈식으로 나타내기 (4단계)',
    pages: [9, 10],
    level: 4,
    gen(R) {
      const items = [
        { kind: '딱지', color: '파랑', unit: '장', container: '상자', cUnit: '개', verb: '넣으려고' },
        { kind: '스티커', color: '노랑', unit: '장', container: '도화지', cUnit: '장', verb: '붙이려고' },
        { kind: '쿠키', color: '주황', unit: '개', container: '접시', cUnit: '개', verb: '담으려고' },
        { kind: '별', color: '노랑', unit: '개', container: '상자', cUnit: '개', verb: '넣으려고' },
        { kind: '사과', color: '빨강', unit: '개', container: '바구니', cUnit: '개', verb: '담으려고' },
        { kind: '구슬', color: '초록', unit: '개', container: '상자', cUnit: '개', verb: '넣으려고' }
      ];
      const item = R.pick(items);
      const groups = R.int(3, 5);
      const perGroup = R.int(3, 7);
      const total = groups * perGroup;
      const correct = `㉠ $${groups}$, ㉡ $${perGroup}$`;
      const wrongs = [
        `㉠ $${perGroup}$, ㉡ $${groups}$`,
        `㉠ $${groups}$, ㉡ $${perGroup + 1}$`,
        `㉠ $${groups}$, ㉡ $${perGroup - 1}$`,
        `㉠ $${groups + 1}$, ㉡ $${perGroup}$`,
        `㉠ $${total}$, ㉡ $${perGroup}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${item.kind} $${total}$${item.unit}${item.unit === '장' ? '을' : '를'} $${groups}$${item.cUnit}의 ${item.container}에 똑같이 나누어 ${item.verb} 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivItemsE69H',
          input: {
            mode: 'itemsAndBoxes',
            kind: item.kind,
            color: item.color,
            total: total,
            rows: [2, 3, 4, 5].find(k => total % k === 0 && total / k <= 8) || groups,
            cols: total / ([2, 3, 4, 5].find(k => total % k === 0 && total / k <= 8) || groups),
            groups: groups,
            prefill: 1,
            arrows: true,
            eq: `${total} ÷ [㉠] = [㉡] (${item.unit})`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${item.kind} $${total}$${item.unit}${item.unit === '장' ? '을' : '를'} $${groups}$곳에 똑같이 나누면 $${total} \\div ${groups} = ${perGroup}$(${item.unit})이므로 ㉠은 $${groups}$, ㉡은 $${perGroup}$이다.`
      };
    }
  });

  // 묶음 4 (번호 11, 단계 3): 상자에 똑같이 나누어 담기
  T.push({
    id: 'w30604',
    name: '상자에 똑같이 나누어 담기',
    pages: [11],
    level: 3,
    gen(R) {
      const items = [
        { kind: '사과', color: '빨강' },
                        { kind: '구슬', color: '파랑' },
        { kind: '사탕', color: '초록' },
        { kind: '초콜릿', color: '갈색' },
        { kind: '지우개', color: '노랑' }
      ];
      const item = R.pick(items);
      const groups = R.int(2, 4);
      const perGroup = R.int(3, 6);
      const total = groups * perGroup;
      return {
        question: `${item.kind} $${total}$개를 $${groups}$상자에 똑같이 나누어 담으려고 합니다. □ 안에 알맞은 수를 쓰세요.\n한 상자에 ${item.kind}${H.josa(item.kind, '을를')} □개씩 담을 수 있습니다.`,
        figure: {
          tool: 'drawDivItemsE68H',
          input: {
            mode: 'itemsAndBins', bins: groups,
            kind: item.kind,
            color: item.color,
            total: total,
            rows: groups,
            cols: perGroup,
            groups: groups
          }
        },
        answer: perGroup,
        solution: `${item.kind} $${total}$개를 $${groups}$상자에 똑같이 나누어 담으면 한 상자에 $${total} \\div ${groups} = ${perGroup}$(개)씩 담을 수 있다.`
      };
    }
  });

  // 묶음 5, 18 (번호 12, 13, 35, 36, 단계 4): 그릇의 수에 따라 똑같이 나누어 담기
  T.push({
    id: 'w30605',
    name: '그릇의 수에 따라 똑같이 나누어 담기',
    pages: [12, 13, 35, 36],
    level: 4,
    gen(R) {
      const totals = [
        { total: 12, r: 3, c: 4, pairs: [[2, 3], [2, 4], [3, 4], [4, 6]] },
        { total: 15, r: 3, c: 5, pairs: [[3, 5]] },
        { total: 16, r: 4, c: 4, pairs: [[2, 4], [4, 8]] },
        { total: 18, r: 3, c: 6, pairs: [[2, 3], [3, 6], [2, 6], [6, 9]] },
        { total: 20, r: 4, c: 5, pairs: [[2, 4], [4, 5], [2, 5], [5, 10]] },
        { total: 24, r: 4, c: 6, pairs: [[2, 3], [3, 4], [4, 6], [6, 8]] }
      ];
      const items = [
        { kind: '공깃돌', color: '빨강', container: '상자', unit: '개' },
        { kind: '구슬', color: '주황', container: '봉투', unit: '개' },
        { kind: '딸기', color: '빨강', container: '접시', unit: '개' },
        { kind: '쿠키', color: '갈색', container: '봉투', unit: '개' },
        { kind: '사과', color: '빨강', container: '바구니', unit: '개' },
        { kind: '귤', color: '주황', container: '접시', unit: '개' },
        { kind: '바둑돌', color: '파랑', container: '상자', unit: '개' }
      ];
      const tInfo = R.pick(totals);
      const pair = R.pick(tInfo.pairs);
      const g1 = pair[0], g2 = pair[1];
      const q1 = tInfo.total / g1, q2 = tInfo.total / g2;
      const item = R.pick(items);

      const correct = `㉠ $${q1}$, ㉡ $${q2}$`;
      const wrongs = [
        `㉠ $${q2}$, ㉡ $${q1}$`,
        `㉠ $${g1}$, ㉡ $${g2}$`,
        `㉠ $${q1 + 1}$, ㉡ $${q2}$`,
        `㉠ $${q1}$, ㉡ $${q2 + 1}$`,
        `㉠ $${q1 - 1}$, ㉡ $${q2 + 1}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${item.kind}${H.josa(item.kind, '을를')} ${item.container}에 똑같이 나누어 넣으려고 합니다. ${item.container}의 수에 따라 넣을 수 있는 ${item.kind}의 수를 구해 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivItemsE69H',
          input: {
            mode: 'grid',
            kind: item.kind,
            color: item.color,
            rows: tInfo.r,
            cols: tInfo.c,
            trayBg: true,
            bullets: [
              `${item.container} ${g1}개에 넣을 때 : 한 ${item.container}에 [㉠]개`,
              `${item.container} ${g2}개에 넣을 때 : 한 ${item.container}에 [㉡]개`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${item.kind}은 모두 $${tInfo.total}$개이다. ${item.container} $${g1}$개에 넣으면 한 ${item.container}에 $${tInfo.total} \\div ${g1} = ${q1}$(개)이고, ${item.container} $${g2}$개에 넣으면 한 ${item.container}에 $${tInfo.total} \\div ${g2} = ${q2}$(개)이다.`
      };
    }
  });

  // 묶음 6 (번호 14~17, 단계 3): 한 줄에 몇 개씩 놓을 때 줄 수 구하기
  T.push({
    id: 'w30606',
    name: '한 줄에 놓는 수로 줄 수 구하기',
    pages: [14, 15, 16, 17],
    level: 3,
    gen(R) {
      const items = [
        { kind: '쿠키', color: '갈색', unit: '개' },
        { kind: '당근', color: '주황', unit: '개' },
        { kind: '구슬', color: '파랑', unit: '개' },
        { kind: '사과', color: '빨강', unit: '개' },
        { kind: '별', color: '노랑', unit: '개' },
        { kind: '딸기', color: '빨강', unit: '개' },
        { kind: '귤', color: '주황', unit: '개' }
      ];
      const names = ['지우', '지웅', '민주', '서연', '준호', '하은'];
      const item = R.pick(items);
      const name = R.pick(names);
      const rows = R.int(3, 4);
      const cols = R.int(4, 7);
      const total = rows * cols;
      const perLine = R.pick([rows, cols]);
      const ans = total / perLine;

      return {
        question: `그림을 보고 □ 안에 알맞은 수를 구하세요.\n${name}: ${item.kind} $${total}$${item.unit}를 한 줄에 $${perLine}$${item.unit}씩 놓으려면 □줄로 놓으면 돼.`,
        figure: {
          tool: 'drawDivItemsE69H',
          input: {
            mode: 'grid',
            kind: item.kind,
            color: item.color,
            rows: rows,
            cols: cols,
            boxed: true,
            
          }
        },
        answer: ans,
        solution: `${item.kind} $${total}$${item.unit}를 한 줄에 $${perLine}$${item.unit}씩 놓으면 $${total} \\div ${perLine} = ${ans}$(줄)이 된다.`
      };
    }
  });

  // 묶음 7 (번호 18, 19, 단계 3): 뺄셈식을 보고 나눗셈식으로 나타내기
  T.push({
    id: 'w30607',
    name: '뺄셈식을 보고 나눗셈식으로 나타내기',
    pages: [18, 19],
    level: 3,
    gen(R) {
      const step = R.int(2, 9);
      const count = R.int(3, 6);
      const total = step * count;
      const subParts = [String(total)];
      for (let i = 0; i < count; i++) subParts.push(String(step));
      const subText = subParts.join(' − ') + ' = 0';

      const blankType = R.int(0, 1);
      let divLine, a1, a2;
      if (blankType === 0) {
        divLine = `[㉠] ÷ ${step} = [㉡]`;
        a1 = total;
        a2 = count;
      } else {
        divLine = `${total} ÷ [㉠] = [㉡]`;
        a1 = step;
        a2 = count;
      }
      const correct = `㉠ $${a1}$, ㉡ $${a2}$`;
      const wrongs = [
        blankType === 0 ? `㉠ $${a2}$, ㉡ $${a1}$` : `㉠ $${a1 + 1}$, ㉡ $${a2}$`,
        `㉠ $${a1}$, ㉡ $${a2 + 1}$`,
        `㉠ $${a1}$, ㉡ $${a2 - 1}$`,
        `㉠ $${blankType === 0 ? step : total}$, ㉡ $${count}$`,
        `㉠ $${a1 + step}$, ㉡ $${a2}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `뺄셈식을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE68H',
          input: {
            mode: 'subToDiv',
            subText: subText,
            divLine: divLine
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${total}$에서 $${step}$을 $${count}$번 빼면 $0$이 되므로 나눗셈식으로 나타내면 $${total} \\div ${step} = ${count}$이다. 따라서 ㉠은 $${a1}$, ㉡은 $${a2}$이다.`
      };
    }
  });

  // 묶음 8 (번호 20, 21, 단계 3): 묶음 그림을 보고 몇 명에게 나누어 줄 수 있는지 구하기
  T.push({
    id: 'w30608',
    name: '묶음 그림으로 나누어 줄 수 있는 사람 수 구하기',
    pages: [20, 21],
    level: 3,
    gen(R) {
      const items = [
        { kind: '별', label: '별 모양 사탕', color: '노랑', unit: '개' },
        { kind: '사과', label: '사과', color: '빨강', unit: '개' },
        { kind: '딸기', label: '딸기', color: '빨강', unit: '개' },
        { kind: '쿠키', label: '쿠키', color: '갈색', unit: '개' },
        { kind: '구슬', label: '구슬', color: '파랑', unit: '개' },
        { kind: '연필', label: '연필', color: '초록', unit: '자루' }
      ];
      const item = R.pick(items);
      const perGroup = R.int(2, 4);
      const groupCols = R.int(2, 3);
      const groupRows = R.int(2, 3);
      const groups = groupCols * groupRows;
      const total = groups * perGroup;

      return {
        question: `${item.label} $${total}$${item.unit}를 한 사람에게 $${perGroup}$${item.unit}씩 나누어 주려고 합니다. 모두 몇 명에게 나누어 줄 수 있는지 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawDivItemsE69H',
          input: {
            mode: 'grid',
            kind: item.kind,
            color: item.color,
            rows: groupRows,
            cols: groupCols * perGroup,
            subRows: 1,
            subCols: perGroup,
            groupCols: groupCols,
            eq: `${total} ÷ ${perGroup} = [□] (명)`
          }
        },
        answer: groups,
        solution: `${item.label} $${total}$${item.unit}를 $${perGroup}$${item.unit}씩 묶으면 $${groups}$묶음이므로 $${total} \\div ${perGroup} = ${groups}$(명)에게 나누어 줄 수 있다.`
      };
    }
  });

  // 묶음 9 (번호 22, 23, 단계 3): 같은 수만큼 덜어 내는 뺄셈식과 나눗셈식
  T.push({
    id: 'w30609',
    name: '같은 수만큼 빼는 뺄셈식과 나눗셈식',
    pages: [22, 23],
    level: 3,
    gen(R) {
      const items = [
        { kind: '연필', color: '초록', unit: '자루', personUnit: '명' },
        { kind: '빵', color: '노랑', unit: '개', personUnit: '명' },
        { kind: '구슬', color: '파랑', unit: '개', personUnit: '명' },
        { kind: '딸기', color: '빨강', unit: '개', personUnit: '명' },
        { kind: '귤', color: '주황', unit: '개', personUnit: '명' }
      ];
      const item = R.pick(items);
      const step = R.int(2, 8);
      const count = 4;
      const total = step * count;
      const rows = total > 16 ? 2 : 1;
      const cols = total / rows;

      const correct = `㉠ $${step}$, ㉡ $${step}$, ㉢ $${count}$`;
      const wrongs = [
        `㉠ $${step}$, ㉡ $${count}$, ㉢ $${step}$`,
        `㉠ $${count}$, ㉡ $${count}$, ㉢ $${step}$`,
        `㉠ $${step}$, ㉡ $${step}$, ㉢ $${count + 1}$`,
        `㉠ $${step}$, ㉡ $${step}$, ㉢ $${count - 1}$`,
        `㉠ $${step + 1}$, ㉡ $${step + 1}$, ㉢ $${count}$`
      ];
      const ch = H.choices(R, correct, wrongs);

      return {
        question: `${item.kind} $${total}$${item.unit}를 학생들에게 $${step}$${item.unit}씩 나누어 주려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivItemsE69H',
          input: {
            mode: 'grid',
            kind: item.kind,
            color: item.color,
            rows: rows,
            cols: cols,
            boxed: true,
            eqs: [
              `${total} − ${step} − ${step} − [㉠] − ${step} = 0`,
              `⇒ ${total} ÷ [㉡] = [㉢] (${item.personUnit})`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${total}$에서 $${step}$을 $4$번 빼면 $0$이 되므로 $${total} - ${step} - ${step} - ${step} - ${step} = 0$이고, 나눗셈식으로 나타내면 $${total} \\div ${step} = ${count}$이다.`
      };
    }
  });

  // 묶음 10, 11 (번호 24, 25, 단계 3): 몇 개씩 묶어 그릇의 수 구하기 (나눗셈식 빈칸 2개)
  T.push({
    id: 'w30610',
    name: '몇 개씩 담아 필요한 그릇 수와 나눗셈식 구하기',
    pages: [24, 25],
    level: 3,
    gen(R) {
      const items = [
        { kind: '사과', color: '빨강', container: '한 접시', cName: '접시', unit: '접시' },
        { kind: '사과', color: '빨강', container: '한 바구니', cName: '바구니', unit: '개' },
        { kind: '귤', color: '주황', container: '한 봉지', cName: '봉지', unit: '개' },
        { kind: '딸기', color: '빨강', container: '한 접시', cName: '접시', unit: '개' },
        { kind: '빵', color: '주황', container: '한 상자', cName: '상자', unit: '개' },
        { kind: '구슬', color: '파랑', container: '한 주머니', cName: '주머니', unit: '개' }
      ];
      const item = R.pick(items);
      const rows = R.int(2, 4);
      const cols = R.int(5, 8);
      const total = rows * cols;
      const perGroup = R.pick([rows, cols]);
      const groups = total / perGroup;

      const correct = `㉠ $${perGroup}$, ㉡ $${groups}$`;
      const wrongs = [
        `㉠ $${groups}$, ㉡ $${perGroup}$`,
        `㉠ $${perGroup}$, ㉡ $${groups + 1}$`,
        `㉠ $${perGroup}$, ㉡ $${groups - 1}$`,
        `㉠ $${perGroup + 1}$, ㉡ $${groups}$`,
        `㉠ $${total}$, ㉡ $${groups}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${item.kind} $${total}$개를 ${item.container}에 $${perGroup}$개씩 나누어 담으려고 합니다. 필요한 ${item.cName} 수와 나눗셈식의 빈칸 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivItemsE69H',
          input: {
            mode: 'grid',
            kind: item.kind,
            color: item.color,
            rows: rows,
            cols: cols,
            boxed: true,
            eq: `${total} ÷ [㉠] = [㉡] (${item.unit})`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${item.kind} $${total}$개를 $${perGroup}$개씩 나누어 담으면 $${total} \\div ${perGroup} = ${groups}$(${item.unit})가 필요하므로 ㉠은 $${perGroup}$, ㉡은 $${groups}$이다.`
      };
    }
  });

  // 묶음 12, 13 (번호 26, 27, 단계 3): 나눗셈식을 알맞은 문장으로 나타내기
  T.push({
    id: 'w30611',
    name: '나눗셈식을 알맞은 문장으로 나타내기',
    pages: [26, 27],
    level: 3,
    gen(R) {
      const items = [
        { kind: '초콜릿', unit: '개', container: '봉지', cUnit: '장' },
        { kind: '색종이', unit: '장', container: '봉지', cUnit: '개' },
        { kind: '사탕', unit: '개', container: '상자', cUnit: '개' },
        { kind: '연필', unit: '자루', container: '필통', cUnit: '개' },
        { kind: '귤', unit: '개', container: '바구니', cUnit: '개' },
        { kind: '쿠키', unit: '개', container: '접시', cUnit: '개' }
      ];
      const item = R.pick(items);
      const b = R.int(3, 9);
      const c = R.int(3, 9);
      const a = b * c;

      const correct = `㉠ $${a}$, ㉡ $${c}$`;
      const wrongs = [
        `㉠ $${a}$, ㉡ $${b}$`,
        `㉠ $${c}$, ㉡ $${a}$`,
        `㉠ $${b}$, ㉡ $${c}$`,
        `㉠ $${a}$, ㉡ $${c + 1}$`,
        `㉠ $${a + b}$, ㉡ $${c}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `나눗셈식 $${a} \\div ${b} = ${c}$${H.josa(c, '을를')} 나타낸 것입니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE68H',
          input: {
            mode: 'sentenceBlanks',
            lines: [
              `${item.kind} [㉠]${item.unit}${H.josa(item.unit, '을를')} 한 ${item.container}에 ${b}${item.unit}씩 담으려`,
              `면 ${item.container}${H.josa(item.container, '이가')} 모두 [㉡]${item.cUnit} 필요합니다.`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${a} \\div ${b} = ${c}$은 ${item.kind} $${a}$${item.unit}${H.josa(item.unit, '을를')} 한 ${item.container}에 $${b}$${item.unit}씩 담으면 ${item.container}가 $${c}$${item.cUnit} 필요하다는 뜻이므로 ㉠은 $${a}$, ㉡은 $${c}$이다.`
      };
    }
  });

  // 묶음 14 (번호 28, 29, 단계 3): 그림을 보고 똑같이 묶어 몫 구하기
  T.push({
    id: 'w30612',
    name: '그림을 보고 몇 개씩 묶어 몫 구하기',
    pages: [28, 29],
    level: 3,
    gen(R) {
      const items = [
        { kind: '도넛', color: '갈색', target: '한 접시', qWord: '몇 접시가 됩니까', unit: '접시', tool: 'E68' },
        { kind: '사탕', color: '파랑', target: '한 사람', qWord: '모두 몇 명에게 줄 수 있습니까', unit: '명', tool: 'E68' },
        { kind: '사과', color: '빨강', target: '한 바구니', qWord: '몇 바구니가 됩니까', unit: '바구니', tool: 'E69' },
        { kind: '귤', color: '주황', target: '한 봉지', qWord: '몇 봉지가 됩니까', unit: '봉지', tool: 'E69' },
        { kind: '쿠키', color: '노랑', target: '한 사람', qWord: '모두 몇 명에게 줄 수 있습니까', unit: '명', tool: 'E69' },
        { kind: '구슬', color: '초록', target: '한 상자', qWord: '몇 상자가 됩니까', unit: '상자', tool: 'E69' }
      ];
      const item = R.pick(items);
      const rows = R.int(2, 3);
      const cols = R.int(6, 10);
      const total = rows * cols;
      const divs = [];
      for (let d = 2; d <= 9; d++) {
        if (total % d === 0 && total / d >= 2 && total / d <= 9) divs.push(d);
      }
      const perGroup = R.pick(divs);
      const ans = total / perGroup;

      const fig = item.tool === 'E68'
        ? { tool: 'drawDivItemsE68H', input: { mode: 'gridAndEq', kind: item.kind, color: item.color, rows: rows, cols: cols } }
        : { tool: 'drawDivItemsE69H', input: { mode: 'grid', kind: item.kind, color: item.color, rows: rows, cols: cols, boxed: true } };

      return {
        question: `${item.kind} $${total}$개를 ${item.target}에 $${perGroup}$개씩 나누어 주려고 합니다. ${item.unit === '명' ? `모두 몇 명에게 나누어 줄 수 있는지` : `필요한 ${item.unit} 수가 몇인지`} 구하세요.`,
        figure: fig,
        answer: ans,
        solution: `${item.kind} $${total}$개를 $${perGroup}$개씩 나누면 $${total} \\div ${perGroup} = ${ans}$(${item.unit})이 된다.`
      };
    }
  });

  // 묶음 15 (번호 30, 31, 단계 2): 읽는 말을 보고 나눗셈식으로 나타내기
  T.push({
    id: 'w30613',
    name: '나눗셈을 읽은 문장을 나눗셈식으로 나타내기',
    pages: [30, 31],
    level: 2,
    gen(R) {
      const b = R.int(2, 9);
      const c = R.int(2, 9);
      const a = b * c;
      const sentence = `${a} 나누기 ${b}${H.josa(b, '은는')} ${c}${H.josa(c, '과와')} 같습니다.`;

      const correct = `㉠ $${a}$, ㉡ $${b}$, ㉢ $${c}$`;
      const wrongs = [
        `㉠ $${a}$, ㉡ $${c}$, ㉢ $${b}$`,
        `㉠ $${b}$, ㉡ $${a}$, ㉢ $${c}$`,
        `㉠ $${c}$, ㉡ $${b}$, ㉢ $${a}$`,
        `㉠ $${b}$, ㉡ $${c}$, ㉢ $${a}$`,
        `㉠ $${c}$, ㉡ $${a}$, ㉢ $${b}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음을 나눗셈식으로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE68H',
          input: {
            mode: 'readWrite',
            topLine: sentence,
            botLine: `[㉠] ÷ [㉡] = [㉢]`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `「${sentence}」를 나눗셈식으로 나타내면 $${a} \\div ${b} = ${c}$이므로 ㉠은 $${a}$, ㉡은 $${b}$, ㉢은 $${c}$이다.`
      };
    }
  });

  // 묶음 16 (번호 32, 33, 단계 3): 나눗셈의 몫의 뜻과 나눗셈식
  T.push({
    id: 'w30614',
    name: '몫의 뜻과 나눗셈식으로 나타내기',
    pages: [32, 33],
    level: 3,
    gen(R) {
      const items = ['구슬', '사과', '귤', '사탕', '딸기', '쿠키', '도넛', '밤'];
      const item = R.pick(items);
      let b = R.int(2, 9);
      let c = R.int(2, 9);
      while (b === c) c = R.int(2, 9);
      const a = b * c;

      const topBox = `${item} ${a}개를 ${b}곳에 똑같이 나누면 한 곳에 ${c}개씩입니다.`;
      const line1 = `→ [㉠]은 ${a}${H.josa(a, '을를')} [㉡]으로 나눈 몫입니다.`;
      const line2 = `→ ${a} ÷ ${b} = [㉢]`;

      const correct = `㉠ $${c}$, ㉡ $${b}$, ㉢ $${c}$`;
      const wrongs = [
        `㉠ $${b}$, ㉡ $${c}$, ㉢ $${c}$`,
        `㉠ $${c}$, ㉡ $${b}$, ㉢ $${b}$`,
        `㉠ $${b}$, ㉡ $${c}$, ㉢ $${b}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${c}$`,
        `㉠ $${c}$, ㉡ $${a}$, ㉢ $${b}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivDiagramE69H',
          input: {
            mode: 'boxAndEqs',
            topText: topBox,
            lines: [line1, line2]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${c}$${H.josa(c, '은는')} $${a}$${H.josa(a, '을를')} $${b}$${H.josa(b, '으로')} 나눈 몫이고, 나눗셈식으로 나타내면 $${a} \\div ${b} = ${c}$이다.`
      };
    }
  });

  // 묶음 17 (번호 34, 단계 3): 똑같이 나누어 주기 (상자 그림과 나눗셈식, 3단계)
  T.push({
    id: 'w30615',
    name: '똑같이 나누어 나눗셈식으로 나타내기 (3단계)',
    pages: [34],
    level: 3,
    gen(R) {
      const items = [
        { kind: '연필', color: '빨강', unit: '자루' },
        { kind: '당근', color: '주황', unit: '개' },
        { kind: '오이', color: '초록', unit: '개' },
        { kind: '아이스크림', color: '분홍', unit: '개' },
        { kind: '쿠키', color: '갈색', unit: '개' },
        { kind: '사과', color: '빨강', unit: '개' }
      ];
      const item = R.pick(items);
      const groups = R.int(2, 4);
      const perGroup = R.int(4, 8);
      const total = groups * perGroup;

      const correct = `㉠ $${groups}$, ㉡ $${perGroup}$`;
      const wrongs = [
        `㉠ $${perGroup}$, ㉡ $${groups}$`,
        `㉠ $${groups}$, ㉡ $${perGroup + 1}$`,
        `㉠ $${groups}$, ㉡ $${perGroup - 1}$`,
        `㉠ $${groups + 1}$, ㉡ $${perGroup}$`,
        `㉠ $${total}$, ㉡ $${perGroup}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${item.kind} $${total}$${item.unit}를 $${groups}$명에게 똑같이 나누어 주려고 합니다. 한 사람이 몇 ${item.unit}씩 가지게 되는지 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivItemsE69H',
          input: {
            mode: 'itemsAndBoxes',
            kind: item.kind,
            color: item.color,
            total: total,
            rows: groups,
            cols: perGroup,
            groups: groups,
            prefill: 1,
            arrows: true,
            eq: `${total} ÷ [㉠] = [㉡] (${item.unit})`
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${item.kind} $${total}$${item.unit}를 $${groups}$명에게 똑같이 나누어 주면 한 사람이 $${total} \\div ${groups} = ${perGroup}$(${item.unit})씩 가지게 되므로 ㉠은 $${groups}$, ㉡은 $${perGroup}$이다.`
      };
    }
  });

  // 묶음 19 (번호 37, 38, 단계 3): 집 모양 곱셈과 나눗셈의 관계
  T.push({
    id: 'w30616',
    name: '곱셈과 나눗셈의 관계 (집 모양 도식)',
    pages: [37, 38],
    level: 3,
    gen(R) {
      let a = R.int(2, 9);
      let b = R.int(2, 9);
      while (a === b) b = R.int(2, 9);
      const total = a * b;

      return {
        question: `그림을 보고 ㉠, ㉡, ㉢, ㉣에 공통으로 들어갈 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawHouseMulDivw306',
          input: {
            total: total,
            eqs: [
              `[㉠] × ${b} = ${total}`,
              `${b} × [㉡] = ${total}`,
              `${total} ÷ ${b} = [㉢]`,
              `${total} ÷ [㉣] = ${b}`
            ]
          }
        },
        answer: a,
        solution: `$${a} \\times ${b} = ${total}$, $${b} \\times ${a} = ${total}$, $${total} \\div ${b} = ${a}$, $${total} \\div ${a} = ${b}$이므로 ㉠, ㉡, ㉢, ㉣에 공통으로 들어갈 수는 $${a}$이다.`
      };
    }
  });

  // 묶음 20 (번호 39~42, 단계 3): 분기 화살표로 알아보는 나눗셈과 곱셈의 관계
  T.push({
    id: 'w30617',
    name: '곱셈구구로 나눗셈의 몫 구하기 (화살표 도식)',
    pages: [39, 40, 41, 42],
    level: 3,
    gen(R) {
      const b = R.int(2, 9);
      const c = R.int(2, 9);
      const a = b * c;
      return {
        question: `그림을 보고 ㉠, ㉡, ㉢에 공통으로 들어갈 알맞은 수를 구하세요.`,
        figure: {
          tool: 'drawDivDiagramE69H',
          input: {
            mode: 'branch',
            biDir: true,
            left: `${a} ÷ ${b} = [㉠]`,
            right: [
              `[㉡] × ${b} = ${a}`,
              `${b} × [㉢] = ${a}`
            ]
          }
        },
        answer: c,
        solution: `$${c} \\times ${b} = ${a}$, $${b} \\times ${c} = ${a}$이므로 $${a} \\div ${b} = ${c}$이다. 따라서 ㉠, ㉡, ㉢에 공통으로 들어갈 수는 $${c}$이다.`
      };
    }
  });

  // 묶음 21 (번호 43, 44, 단계 3): 나눗셈식과 관계있는 곱셈식 찾기
  T.push({
    id: 'w30618',
    name: '나눗셈식과 관계있는 곱셈식 찾기',
    pages: [43, 44],
    level: 3,
    gen(R) {
      let b = R.int(2, 9);
      let c = R.int(2, 9);
      while (b === c) c = R.int(2, 9);
      const a = b * c;

      const form = R.int(0, 1);
      const correct = form === 0 ? `$${b} \\times ${c} = ${a}$` : `$${c} \\times ${b} = ${a}$`;
      const wrongs = [];
      for (const [x, y] of [[b, c + 1], [b, c - 1], [b + 1, c], [b - 1, c], [b + 1, c + 1], [c, c]]) {
        if (x >= 2 && y >= 2 && x * y !== a) {
          wrongs.push(`$${x} \\times ${y} = ${x * y}$`);
        }
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `다음 나눗셈식과 관계있는 곱셈식을 고르세요.`,
        figure: {
          tool: 'drawDivBoxE68H',
          input: { mode: 'eqOnly', line: `${a} ÷ ${b} = ${c}` }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `나눗셈식 $${a} \\div ${b} = ${c}$은 곱셈식 $${b} \\times ${c} = ${a}$ 또는 $${c} \\times ${b} = ${a}$와 관계가 있다.`
      };
    }
  });

  // 묶음 22-A (번호 45, 47, 48, 단계 3): 묶음 그림을 보고 곱셈식 1개와 나눗셈식 2개 나타내기
  T.push({
    id: 'w30619',
    name: '묶음 그림을 보고 곱셈식과 나눗셈식으로 나타내기',
    pages: [45, 47, 48],
    level: 3,
    gen(R) {
      const items = [
        { kind: '빵', color: '주황', dir: 'h' },
        { kind: '구슬', color: '파랑', dir: 'v' },
        { kind: '사과', color: '빨강', dir: 'h' },
        { kind: '귤', color: '주황', dir: 'v' },
        { kind: '쿠키', color: '갈색', dir: 'h' },
        { kind: '딸기', color: '빨강', dir: 'v' }
      ];
      const item = R.pick(items);
      let rows = R.int(3, 6);
      let cols = R.int(4, 8);
      while (rows === cols) cols = R.int(4, 8);
      const total = rows * cols;
      const first = item.dir === 'h' ? cols : rows;
      const second = item.dir === 'h' ? rows : cols;

      const correct = `㉠ $${second}$, ㉡ $${total}$, ㉢ $${first}$`;
      const wrongs = [
        `㉠ $${first}$, ㉡ $${total}$, ㉢ $${second}$`,
        `㉠ $${second}$, ㉡ $${total}$, ㉢ $${second}$`,
        `㉠ $${total}$, ㉡ $${second}$, ㉢ $${first}$`,
        `㉠ $${second + 1}$, ㉡ $${total + first}$, ㉢ $${first}$`,
        `㉠ $${second}$, ㉡ $${total - first}$, ㉢ $${first}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 곱셈식과 나눗셈식을 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivItemsE69H',
          input: {
            mode: 'grid',
            kind: item.kind,
            color: item.color,
            rows: rows,
            cols: cols,
            boxed: true,
            groupDir: item.dir,
            eqs: [
              `곱셈식 : ${first} × [㉠] = [㉡]`,
              `나눗셈식 : [㉡] ÷ ${first} = [㉠],  [㉡] ÷ [㉠] = [㉢]`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${first}$개씩 $${second}$묶음이므로 곱셈식은 $${first} \\times ${second} = ${total}$이고, 나눗셈식은 $${total} \\div ${first} = ${second}$, $${total} \\div ${second} = ${first}$이다. 따라서 ㉠은 $${second}$, ㉡은 $${total}$, ㉢은 $${first}$이다.`
      };
    }
  });

  // 묶음 22-B (번호 46, 단계 3): 배열 그림을 보고 곱셈식 2개와 나눗셈식 2개 나타내기
  T.push({
    id: 'w30620',
    name: '배열 그림을 보고 곱셈식 2개와 나눗셈식 2개로 나타내기',
    pages: [46],
    level: 3,
    gen(R) {
      const items = [
        { kind: '꽃', color: '보라' },
        { kind: '구슬', color: '파랑' },
        { kind: '꽃', color: '분홍' },
        { kind: '구슬', color: '초록' }
      ];
      const item = R.pick(items);
      const rows = R.int(2, 4);
      const cols = R.int(5, 9);
      const total = rows * cols;

      const correct = `㉠ $${cols}$, ㉡ $${total}$, ㉢ $${rows}$`;
      const wrongs = [
        `㉠ $${rows}$, ㉡ $${total}$, ㉢ $${cols}$`,
        `㉠ $${cols}$, ㉡ $${total}$, ㉢ $${cols}$`,
        `㉠ $${total}$, ㉡ $${cols}$, ㉢ $${rows}$`,
        `㉠ $${cols + 1}$, ㉡ $${total + rows}$, ㉢ $${rows}$`,
        `㉠ $${cols}$, ㉡ $${total - rows}$, ㉢ $${rows}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `그림을 보고 곱셈식과 나눗셈식으로 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivVisualE70H',
          input: {
            mode: 'itemGridEqs',
            kind: item.kind,
            color: item.color,
            rows: rows,
            cols: cols,
            eqs: [
              `곱셈식   ${rows} × [㉠] = ${total},  [㉠] × ${rows} = ${total}`,
              `나눗셈식   [㉡] ÷ ${rows} = ${cols},  ${total} ÷ ${cols} = [㉢]`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${rows}$줄씩 $${cols}$열이므로 곱셈식은 $${rows} \\times ${cols} = ${total}$, $${cols} \\times ${rows} = ${total}$이고, 나눗셈식은 $${total} \\div ${rows} = ${cols}$, $${total} \\div ${cols} = ${rows}$이다. 따라서 ㉠은 $${cols}$, ㉡은 $${total}$, ㉢은 $${rows}$이다.`
      };
    }
  });

  // 묶음 23 (번호 49, 50, 단계 4): 수 카드 3장을 사용하여 곱셈식 2개와 나눗셈식 2개 만들기
  T.push({
    id: 'w30621',
    name: '수 카드로 곱셈식 2개와 나눗셈식 2개 만들기',
    pages: [49, 50],
    level: 4,
    gen(R) {
      let a = R.int(2, 9);
      let b = R.int(2, 9);
      while (a === b) b = R.int(2, 9);
      if (a > b) { const t = a; a = b; b = t; }
      const total = a * b;
      const colorPool = R.sample(['노랑', '초록', '파랑', '분홍'], 3);

      const correct = `㉠ $${a}$, ㉡ $${total}$, ㉢ $${b}$`;
      const wrongs = [
        `㉠ $${b}$, ㉡ $${total}$, ㉢ $${a}$`,
        `㉠ $${a}$, ㉡ $${b}$, ㉢ $${total}$`,
        `㉠ $${total}$, ㉡ $${a}$, ㉢ $${b}$`,
        `㉠ $${b}$, ㉡ $${a}$, ㉢ $${total}$`,
        `㉠ $${a}$, ㉡ $${total}$, ㉢ $${a}$`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `수 카드를 한 번씩만 사용하여 곱셈식 $2$개와 나눗셈식 $2$개를 나타내려고 합니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawDivDiagramE69H',
          input: {
            mode: 'cardsEqs',
            cards: [a, b, total],
            colors: colorPool,
            eqs: [
              `곱셈식 : [㉠] × ${b} = [㉡],  [㉢] × ${a} = ${total}`,
              `나눗셈식 : [㉡] ÷ ${a} = [㉢],  ${total} ÷ [㉢] = ${a}`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `수 카드 $${a}$, $${b}$, $${total}$을 사용하면 곱셈식은 $${a} \\times ${b} = ${total}$, $${b} \\times ${a} = ${total}$이고, 나눗셈식은 $${total} \\div ${a} = ${b}$, $${total} \\div ${b} = ${a}$이다. 따라서 ㉠은 $${a}$, ㉡은 $${total}$, ㉢은 $${b}$이다.`
      };
    }
  });

  return {
    unit: 'w306',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w306',e)}}
