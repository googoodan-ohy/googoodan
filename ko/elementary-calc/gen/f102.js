// ---- f102
if(!CALLS['f102']){CALLS['f102']=1;try{
/** drawNumberLineJumpf102(input) : 0~10 수직선 위에서 시작 수부터 앞으로(+) 또는 뒤로(−) 뛰어 센 화살표를 그린다
 *  input: { start: 3, change: 4, op: '+'|'−', blankAtEnd: false } */
function drawNumberLineJumpf102(input) {
  const start = Number(input.start);
  const change = Number(input.change);
  const op = input.op === '-' || input.op === '−' ? '−' : '+';
  const end = op === '+' ? start + change : start - change;
  const blankAtEnd = Boolean(input.blankAtEnd);

  const W = 340, H = 116;
  const x0 = 25, x10 = 315, step = (x10 - x0) / 10, yLine = 74;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  svg += `<line x1="${x0 - 10}" y1="${yLine}" x2="${x10 + 10}" y2="${yLine}" stroke="#1B3A5B" stroke-width="2"/>`;
  for (let i = 0; i <= 10; i++) {
    const x = x0 + i * step;
    svg += `<line x1="${x}" y1="${yLine - 6}" x2="${x}" y2="${yLine + 6}" stroke="#1B3A5B" stroke-width="1.8"/>`;
    if (blankAtEnd && i === end) {
      svg += `<rect x="${x - 12}" y="${yLine + 10}" width="24" height="24" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.8"/>`;
      svg += `<text x="${x}" y="${yLine + 27}" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="700" fill="#1B3A5B">□</text>`;
    } else {
      svg += `<text x="${x}" y="${yLine + 25}" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="600" fill="#1B3A5B">${i}</text>`;
    }
  }

  const xs = x0 + start * step;
  const xe = x0 + end * step;
  const xm = (xs + xe) / 2;
  const hArc = Math.min(44, 22 + change * 3.5);
  const ctrlY = yLine - hArc * 1.55;

  svg += `<circle cx="${xs}" cy="${yLine}" r="4.2" fill="#176E5C"/>`;
  svg += `<path d="M ${xs} ${yLine - 4} Q ${xm} ${ctrlY.toFixed(1)} ${xe} ${yLine - 5}" fill="none" stroke="#ED764B" stroke-width="2.4"/>`;

  const dir = op === '+' ? 1 : -1;
  svg += `<polygon points="${xe},${yLine - 3} ${xe - dir * 8},${yLine - 10} ${xe - dir * 2},${yLine - 13}" fill="#ED764B"/>`;

  const badgeY = yLine - hArc - 8;
  svg += `<rect x="${xm - 22}" y="${badgeY - 12}" width="44" height="22" rx="11" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>`;
  svg += `<text x="${xm}" y="${badgeY + 4}" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="700" fill="#1B3A5B">${op} ${change}</text>`;

  svg += `</svg>`;
  return svg;
}

/** drawCalcCardsf102(input) : 5장의 계산 카드(윗줄 3장, 아랫줄 2장) 또는 기준 상자를 그린다
 *  input: { cards: ['3 + 2 = 5', ...], topTitle: '' } */
function drawCalcCardsf102(input) {
  const cards = input.cards || [];
  const W = 340, H = 142;
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">`;

  const cw = 98, ch = 46;
  const pos = [
    [13, 14], [121, 14], [229, 14],
    [67, 78], [175, 78]
  ];
  for (let i = 0; i < Math.min(5, cards.length); i++) {
    const [x, y] = pos[i];
    const fill = i % 2 === 0 ? '#D9F0E9' : '#AEDDCF';
    svg += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="8" fill="${fill}" stroke="#176E5C" stroke-width="2"/>`;
    svg += `<rect x="${x + 5}" y="${y + 5}" width="${cw - 10}" height="${ch - 10}" rx="5" fill="#FFFFFF" stroke="#176E5C" stroke-width="1"/>`;
    svg += `<text x="${x + cw / 2}" y="${y + ch / 2 + 6}" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="700" fill="#1B3A5B">${cards[i]}</text>`;
  }

  svg += `</svg>`;
  return svg;
}

const NEW_TOOLS = {
  drawNumberLineJumpf102,
  drawCalcCardsf102
};

REGISTER((function (H) {
  const T = [];

  // f10201: 계산 기계 (level 1, 단답)
  T.push({
    id: 'f10201',
    name: '계산 기계 - 나오는 수 구하기',
    pages: [],
    level: 1,
    gen(R) {
      const isAdd = R.int(0, 1) === 0;
      let start, b, ans, opStr, opTex;
      if (isAdd) {
        start = R.int(1, 8);
        b = R.int(1, 9 - start);
        ans = start + b;
        opStr = `+ ${b}`;
        opTex = `${start}+${b}=${ans}`;
      } else {
        start = R.int(2, 9);
        b = R.int(1, start - 1);
        ans = start - b;
        opStr = `− ${b}`;
        opTex = `${start}-${b}=${ans}`;
      }

      const style = R.int(0, 2);
      let figure;
      if (style === 0) {
        figure = { tool: 'drawSubDiagramE62H', input: { mode: 'machine', start, opText: opStr, blank: '□' } };
      } else if (style === 1) {
        figure = { tool: 'drawDivDiagramE90H', input: { mode: 'machine', inp: start, op: opStr, out: '□' } };
      } else if (style === 2) {
        figure = { tool: 'drawSubDiagramE36H', input: { mode: 'flow', start, steps: [{ op: opStr, val: '□' }] } };
      } else {
        figure = { tool: 'drawMulDiagramE48H', input: { mode: 'flowOp', start: String(start), op: opStr, end: '□' } };
      }

      const qTemplates = [
        '계산 기계를 보고 □ 안에 알맞은 수를 쓰세요.',
        '그림을 보고 계산해서 나오는 수를 구해 □ 안에 알맞은 수를 쓰세요.',
        '화살표를 따라 계산하여 □ 안에 알맞은 수를 쓰세요.'
      ];
      const question = R.pick(qTemplates);
      const solution = `$${opTex}$이므로 □ 안에 알맞은 수는 $${ans}$이다.`;

      return { question, figure, answer: ans, solution };
    }
  });

  // f10202: 수 피라미드 (level 2, 단답)
  T.push({
    id: 'f10202',
    name: '수 피라미드 - 빈칸 채우기',
    pages: [],
    level: 2,
    gen(R) {
      // b0 + 2*b1 + b2 <= 9 (b0, b1, b2 >= 1)
      const triples = [];
      for (let b0 = 1; b0 <= 6; b0++) {
        for (let b1 = 1; b1 <= 4; b1++) {
          for (let b2 = 1; b2 <= 6; b2++) {
            if (b0 + 2 * b1 + b2 <= 9) triples.push([b0, b1, b2]);
          }
        }
      }
      const [b0, b1, b2] = R.pick(triples);
      const m0 = b0 + b1;
      const m1 = b1 + b2;
      const top = m0 + m1;

      const blankPos = R.pick(['top', 'm0', 'm1']);
      let ans, sol;
      const rTop = blankPos === 'top' ? '□' : top;
      const rM0 = blankPos === 'm0' ? '□' : m0;
      const rM1 = blankPos === 'm1' ? '□' : m1;

      if (blankPos === 'top') {
        ans = top;
        sol = `위 칸의 수는 이웃한 아래 두 수의 합이므로 $${m0}+${m1}=${top}$이다.`;
      } else if (blankPos === 'm0') {
        ans = m0;
        sol = `빈칸의 수는 바로 아래 이웃한 두 수 $${b0}$${H.josa(b0, '과와')} $${b1}$의 합이므로 $${b0}+${b1}=${m0}$이다.`;
      } else {
        ans = m1;
        sol = `빈칸의 수는 바로 아래 이웃한 두 수 $${b1}$${H.josa(b1, '과와')} $${b2}$의 합이므로 $${b1}+${b2}=${m1}$이다.`;
      }

      const useBrick = R.int(0, 1) === 0;
      let figure, question;
      if (useBrick) {
        figure = {
          tool: 'drawCalcDiagramE63H',
          input: {
            mode: 'pyramid',
            rows: [
              [rTop],
              [rM0, rM1],
              [b0, b1, b2]
            ]
          }
        };
        question = '이웃한 아래 두 칸의 수를 더하여 위 칸에 쓰는 규칙입니다. □ 안에 알맞은 수를 쓰세요.';
      } else {
        figure = {
          tool: 'drawSplitMergeE05H',
          input: {
            mode: 'pyramid',
            top: [b0, b1, b2],
            mid: [rM0, rM1],
            bot: rTop
          }
        };
        question = '화살표 방향을 따라 이웃한 두 수를 더하여 빈칸에 쓰는 규칙입니다. □ 안에 알맞은 수를 쓰세요.';
      }

      return { question, figure, answer: ans, solution: sol };
    }
  });

  // f10203: 수직선 (level 1, 단답)
  T.push({
    id: 'f10203',
    name: '수직선 위에서 뛰어 세기',
    pages: [],
    level: 1,
    gen(R) {
      const isAdd = R.int(0, 1) === 0;
      let start, change, ans, op;
      if (isAdd) {
        start = R.int(1, 8);
        change = R.int(1, 9 - start);
        ans = start + change;
        op = '+';
      } else {
        start = R.int(2, 9);
        change = R.int(1, start - 1);
        ans = start - change;
        op = '−';
      }

      const blankAtEnd = R.int(0, 1) === 0;
      const figure = {
        tool: 'drawNumberLineJumpf102',
        input: { start, change, op, blankAtEnd }
      };

      let question;
      if (blankAtEnd) {
        question = isAdd
          ? `수직선의 $${start}$에서 오른쪽으로 $${change}$칸 뛰어 센 곳의 수를 구해 □ 안에 알맞은 수를 쓰세요.`
          : `수직선의 $${start}$에서 왼쪽으로 $${change}$칸 뛰어 센 곳의 수를 구해 □ 안에 알맞은 수를 쓰세요.`;
      } else {
        question = isAdd
          ? `수직선 그림을 보고 화살표가 도착한 수를 쓰세요.\n$${start}+${change}=$ □`
          : `수직선 그림을 보고 화살표가 도착한 수를 쓰세요.\n$${start}-${change}=$ □`;
      }

      const solution = isAdd
        ? `$${start}$에서 앞으로 $${change}$만큼 더 가면 $${start}+${change}=${ans}$이다.`
        : `$${start}$에서 뒤로 $${change}$만큼 되돌아가면 $${start}-${change}=${ans}$이다.`;

      return { question, figure, answer: ans, solution };
    }
  });

  // f10204: 그림 이야기 (level 2, 단답)
  T.push({
    id: 'f10204',
    name: '장면 그림 이야기 문제',
    pages: [],
    level: 2,
    gen(R) {
      const sceneType = R.int(0, 4);
      const qKind = R.pick(['sum', 'diff']);
      let a, b;
      if (qKind === 'sum') {
        a = R.int(1, 8);
        b = R.int(1, 9 - a);
      } else {
        a = R.int(2, 9);
        b = R.int(1, a - 1);
      }

      let figure, story, ans, solution;
      if (sceneType === 0) {
        figure = { tool: 'drawSceneStoryE05H', input: { mode: 'meadowButterflies', sitting: a, flying: b } };
        if (qKind === 'sum') {
          ans = a + b;
          story = `꽃에 앉아 있는 나비가 $${a}$마리 있고, 날아오는 나비가 $${b}$마리 있습니다. 나비는 모두 몇 마리인가요?`;
          solution = `나비는 모두 $${a}+${b}=${ans}$(마리)이다.`;
        } else {
          ans = a - b;
          story = `꽃에 앉아 있는 나비는 $${a}$마리이고, 날고 있는 나비는 $${b}$마리입니다. 꽃에 앉아 있는 나비는 날고 있는 나비보다 몇 마리 더 많은가요?`;
          solution = `$${a}-${b}=${ans}$이므로 $${ans}$마리 더 많다.`;
        }
      } else if (sceneType === 1) {
        figure = { tool: 'drawSceneE07H', input: { mode: 'peacocks', open: a, folded: b } };
        if (qKind === 'sum') {
          ans = a + b;
          story = `날개를 펼친 공작새가 $${a}$마리, 날개를 접은 공작새가 $${b}$마리 있습니다. 공작새는 모두 몇 마리인가요?`;
          solution = `공작새는 모두 $${a}+${b}=${ans}$(마리)이다.`;
        } else {
          ans = a - b;
          story = `날개를 펼친 공작새가 $${a}$마리, 날개를 접은 공작새가 $${b}$마리 있습니다. 날개를 펼친 공작새는 날개를 접은 공작새보다 몇 마리 더 많은가요?`;
          solution = `$${a}-${b}=${ans}$이므로 $${ans}$마리 더 많다.`;
        }
      } else if (sceneType === 2) {
        figure = { tool: 'drawSceneE02H', input: { mode: 'coop', inside: a, outside: b, expr: '' } };
        if (qKind === 'sum') {
          ans = a + b;
          story = `닭장 안에 병아리가 $${a}$마리 있고, 닭장 밖에 $${b}$마리 있습니다. 병아리는 모두 몇 마리인가요?`;
          solution = `병아리는 모두 $${a}+${b}=${ans}$(마리)이다.`;
        } else {
          ans = a - b;
          story = `병아리가 닭장 안에 $${a}$마리, 닭장 밖에 $${b}$마리 있습니다. 닭장 안에 있는 병아리는 밖에 있는 병아리보다 몇 마리 더 많은가요?`;
          solution = `$${a}-${b}=${ans}$이므로 $${ans}$마리 더 많다.`;
        }
      } else if (sceneType === 3) {
        const fruit = R.pick([
          { kind: '사과', color: '빨강' },
          { kind: '귤', color: '주황' },
          { kind: '딸기', color: '빨강' }
        ]);
        figure = { tool: 'drawSceneStoryE05H', input: { mode: 'twoPlates', kind: fruit.kind, color: fruit.color, left: a, right: b } };
        const fn = fruit.kind;
        if (qKind === 'sum') {
          ans = a + b;
          story = `왼쪽 접시에 ${fn}${H.josa(fn, '이가')} $${a}$개, 오른쪽 접시에 $${b}$개 있습니다. 두 접시에 있는 ${fn}${H.josa(fn, '은는')} 모두 몇 개인가요?`;
          solution = `두 접시에 있는 ${fn}${H.josa(fn, '은는')} 모두 $${a}+${b}=${ans}$(개)이다.`;
        } else {
          ans = a - b;
          story = `왼쪽 접시에 ${fn}${H.josa(fn, '이가')} $${a}$개, 오른쪽 접시에 $${b}$개 있습니다. 왼쪽 접시의 ${fn}${H.josa(fn, '은는')} 오른쪽 접시보다 몇 개 더 많은가요?`;
          solution = `$${a}-${b}=${ans}$이므로 $${ans}$개 더 많다.`;
        }
      } else {
        figure = { tool: 'drawItemsSceneE26H', input: { mode: 'twoBoxes', kind1: '주황공', count1: a, kind2: '야구공', count2: b } };
        if (qKind === 'sum') {
          ans = a + b;
          story = `왼쪽 상자에 주황색 공이 $${a}$개, 오른쪽 상자에 야구공이 $${b}$개 들어 있습니다. 두 상자에 들어 있는 공은 모두 몇 개인가요?`;
          solution = `공은 모두 $${a}+${b}=${ans}$(개)이다.`;
        } else {
          ans = a - b;
          story = `상자에 주황색 공이 $${a}$개, 야구공이 $${b}$개 들어 있습니다. 주황색 공은 야구공보다 몇 개 더 많은가요?`;
          solution = `$${a}-${b}=${ans}$이므로 $${ans}$개 더 많다.`;
        }
      }

      const question = `그림을 보고 물음에 답하세요.\n${story}`;
      return { question, figure, answer: ans, solution };
    }
  });

  // f10205: 틀린 것 찾기 (level 2, 5지선다)
  T.push({
    id: 'f10205',
    name: '계산이 틀린 카드 찾기',
    pages: [],
    level: 2,
    gen(R) {
      const pool = [];
      for (let a = 1; a <= 8; a++) {
        for (let b = 1; b <= 9 - a; b++) {
          pool.push({ a, b, op: '+', val: a + b });
        }
      }
      for (let a = 2; a <= 9; a++) {
        for (let b = 1; b <= a - 1; b++) {
          pool.push({ a, b, op: '-', val: a - b });
        }
      }

      const picked = R.sample(pool, 6);
      const wrongItem = picked[0];
      const rightItems = picked.slice(1, 5);

      const deltaCandidates = [-2, -1, 1, 2].filter(d => {
        const w = wrongItem.val + d;
        return w >= 1 && w <= 9;
      });
      const wrongVal = wrongItem.val + R.pick(deltaCandidates);

      const fmtCard = (it, v) => `${it.a} ${it.op === '+' ? '+' : '−'} ${it.b} = ${v}`;
      const fmtTex = (it, v) => `$${it.a}${it.op}${it.b}=${v}$`;

      const correctChoice = fmtTex(wrongItem, wrongVal);
      const wrongChoices = rightItems.map(it => fmtTex(it, it.val));
      const extraRight = fmtTex(picked[5], picked[5].val);

      const cardTexts = R.shuffle([
        fmtCard(wrongItem, wrongVal),
        ...rightItems.map(it => fmtCard(it, it.val))
      ]);

      const useCards = R.int(0, 1) === 0;
      const figure = useCards
        ? { tool: 'drawCalcCardsf102', input: { cards: cardTexts } }
        : { tool: 'drawBoxDiagramE35H', input: { mode: 'exprBox', cols: 2, items: cardTexts } };

      const { choices, answer } = H.choices(R, correctChoice, [...wrongChoices, extraRight]);
      const question = '다음 계산 카드 중에서 계산이 틀린 것을 고르세요.';
      const solution = `$${wrongItem.a}${wrongItem.op}${wrongItem.b}=${wrongItem.val}$이므로 ${correctChoice}${H.josa(wrongVal, '은는')} 계산이 틀렸다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // f10206: 같은 값 찾기 (level 2, 5지선다)
  T.push({
    id: 'f10206',
    name: '계산 결과가 같은 식 고르기',
    pages: [],
    level: 2,
    gen(R) {
      const targetVal = R.int(3, 8);

      const samePool = [];
      const diffPool = [];
      for (let a = 1; a <= 8; a++) {
        for (let b = 1; b <= 9 - a; b++) {
          const item = { a, b, op: '+', val: a + b, tex: `$${a}+${b}$`, str: `${a} + ${b}` };
          if (a + b === targetVal) samePool.push(item);
          else diffPool.push(item);
        }
      }
      for (let a = 2; a <= 9; a++) {
        for (let b = 1; b <= a - 1; b++) {
          const item = { a, b, op: '-', val: a - b, tex: `$${a}-${b}$`, str: `${a} − ${b}` };
          if (a - b === targetVal) samePool.push(item);
          else diffPool.push(item);
        }
      }

      const mode = R.int(0, 2);
      let figure, question, correctItem, baseDesc;

      if (mode === 0) {
        // 공 모음 그림과 같은 값
        const a1 = R.int(1, targetVal - 1);
        const a2 = targetVal - a1;
        const pair = R.pick([
          ['축구공', '농구공'],
          ['야구공', '축구공'],
          ['농구공', '야구공']
        ]);
        figure = {
          tool: 'drawItemsE23H',
          input: {
            mode: 'multiCluster',
            groups: [
              { kind: pair[0], count: a1 },
              { kind: pair[1], count: a2 }
            ]
          }
        };
        const candidates = samePool.filter(x => !(x.op === '+' && x.a === a1 && x.b === a2));
        correctItem = R.pick(candidates.length > 0 ? candidates : samePool);
        question = `그림에 있는 공의 전체 개수와 계산 결과가 같은 식을 고르세요.`;
        baseDesc = `그림의 공은 $${a1}+${a2}=${targetVal}$(개)이다.`;
      } else if (mode === 1) {
        // 기준 식 상자와 같은 값
        const pickedSame = R.sample(samePool, 2);
        const baseEq = pickedSame[0];
        correctItem = pickedSame[1];
        figure = {
          tool: 'drawBoxDiagramE35H',
          input: { mode: 'exprBox', cols: 1, items: [baseEq.str] }
        };
        question = `상자 안의 식과 계산 결과가 같은 식을 고르세요.`;
        baseDesc = `${baseEq.tex}의 계산 결과는 $${targetVal}$이다.`;
      } else {
        // 두 상자 공 그림과 같은 값
        const a1 = R.int(1, targetVal - 1);
        const a2 = targetVal - a1;
        figure = {
          tool: 'drawItemsSceneE26H',
          input: { mode: 'twoBoxes', kind1: '주황공', count1: a1, kind2: '야구공', count2: a2 }
        };
        const candidates = samePool.filter(x => !(x.op === '+' && x.a === a1 && x.b === a2));
        correctItem = R.pick(candidates.length > 0 ? candidates : samePool);
        question = `두 상자에 들어 있는 공의 전체 개수와 계산 결과가 같은 식을 고르세요.`;
        baseDesc = `두 상자의 공은 모두 $${a1}+${a2}=${targetVal}$(개)이다.`;
      }

      const seenV = new Set(); const wrongItems = R.shuffle(diffPool).filter(x => !seenV.has(x.val) && seenV.add(x.val)).slice(0, 6).map(x => x.tex);
      const { choices, answer } = H.choices(R, correctItem.tex, wrongItems);
      const solution = `${baseDesc} $${correctItem.a}${correctItem.op}${correctItem.b}=${targetVal}$이므로 계산 결과가 같다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // f10207: 수 카드 (level 3, 단답)
  T.push({
    id: 'f10207',
    name: '수 카드 두 장을 골라 가장 큰 합 또는 차 구하기',
    pages: [],
    level: 3,
    gen(R) {
      const askType = R.pick(['maxSum', 'maxDiff']);
      let cards, ans, solution, question;

      if (askType === 'maxSum') {
        // 가장 큰 두 수의 합이 9 이하가 되도록 4장 선택
        const allSets = [];
        for (let a = 1; a <= 4; a++) {
          for (let b = a + 1; b <= 5; b++) {
            for (let c = b + 1; c <= 6; c++) {
              for (let d = c + 1; d <= 9 - c; d++) {
                allSets.push([a, b, c, d]);
              }
            }
          }
        }
        const sorted = R.pick(allSets);
        const max1 = sorted[3], max2 = sorted[2];
        ans = max1 + max2;
        cards = R.shuffle(sorted);
        question = '4장의 수 카드 중에서 2장을 골라 더하려고 합니다. 합이 가장 클 때의 합을 구하세요.';
        solution = `합이 가장 크려면 가장 큰 두 수 $${max1}$${H.josa(max1, '과와')} $${max2}$${H.josa(max2, '을를')} 더해야 하므로 $${max1}+${max2}=${ans}$이다.`;
      } else {
        const sorted = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4).sort((x, y) => x - y);
        const maxV = sorted[3], minV = sorted[0];
        ans = maxV - minV;
        cards = R.shuffle(sorted);
        question = '4장의 수 카드 중에서 2장을 골라 큰 수에서 작은 수를 빼려고 합니다. 차가 가장 클 때의 차를 구하세요.';
        solution = `차가 가장 크려면 가장 큰 수 $${maxV}$에서 가장 작은 수 $${minV}$${H.josa(minV, '을를')} 빼야 하므로 $${maxV}-${minV}=${ans}$이다.`;
      }

      const colorPool = ['초록', '보라', '노랑', '분홍', '파랑'];
      const colors = R.sample(colorPool, 4);
      const toolIdx = R.int(0, 2);
      let figure;
      if (toolIdx === 0) {
        figure = { tool: 'drawNumberCardsE10H', input: { mode: 'cards', numbers: cards, colors } };
      } else if (toolIdx === 1) {
        figure = { tool: 'drawMathDiagramE05H', input: { mode: 'cards', numbers: cards, colors } };
      } else {
        figure = { tool: 'drawBoxDiagramE35H', input: { mode: 'numListBox', numbers: cards } };
      }

      return { question, figure, answer: ans, solution };
    }
  });

  // f10208: 가르기·모으기 (level 1, 단답)
  T.push({
    id: 'f10208',
    name: '가르기와 모으기 도식',
    pages: [],
    level: 1,
    gen(R) {
      const total = R.int(2, 9);
      const a = R.int(1, total - 1);
      const b = total - a;

      const isMerge = R.int(0, 1) === 0;
      const blankWhich = isMerge ? R.pick(['total', 'a', 'b']) : R.pick(['a', 'b', 'total']);

      const vTotal = blankWhich === 'total' ? '□' : total;
      const vA = blankWhich === 'a' ? '□' : a;
      const vB = blankWhich === 'b' ? '□' : b;

      let ans, solution;
      if (blankWhich === 'total') {
        ans = total;
        solution = `$${a}$${H.josa(a, '과와')} $${b}$${H.josa(b, '을를')} 모으면 $${a}+${b}=${total}$이다.`;
      } else if (blankWhich === 'a') {
        ans = a;
        solution = `$${total}$${H.josa(total, '을를')} 가르거나 모으면 $${total}-${b}=${a}$이므로 빈칸에 알맞은 수는 $${a}$이다.`;
      } else {
        ans = b;
        solution = `$${total}$${H.josa(total, '을를')} 가르거나 모으면 $${total}-${a}=${b}$이므로 빈칸에 알맞은 수는 $${b}$이다.`;
      }

      const style = R.int(0, 2);
      let figure, question;
      if (style === 0) {
        figure = {
          tool: 'drawSplitMergeE13H',
          input: {
            mode: 'numBond',
            dir: isMerge ? 'mergeH' : 'splitV',
            a: vA,
            b: vB,
            total: vTotal
          }
        };
        question = isMerge
          ? '모으기를 보고 □ 안에 알맞은 수를 쓰세요.'
          : '가르기를 보고 □ 안에 알맞은 수를 쓰세요.';
      } else if (style === 1) {
        figure = {
          tool: 'drawSplitMergeE05H',
          input: {
            mode: 'numSplit',
            dir: isMerge ? 'merge' : 'split',
            top: vTotal,
            left: vA,
            right: vB
          }
        };
        question = isMerge
          ? '그림의 모으기를 보고 □ 안에 알맞은 수를 쓰세요.'
          : '그림의 가르기를 보고 □ 안에 알맞은 수를 쓰세요.';
      } else {
        figure = {
          tool: 'drawSplitMergeE05H',
          input: {
            mode: 'triCircle',
            top: vTotal,
            left: vA,
            right: vB
          }
        };
        question = '가르기와 모으기를 보고 □ 안에 알맞은 수를 쓰세요.';
      }

      return { question, figure, answer: ans, solution };
    }
  });

  return {
    unit: 'f102',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('f102',e)}}
