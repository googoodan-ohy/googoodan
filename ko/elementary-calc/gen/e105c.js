// ---- e105c
if(!CALLS['e105c']){CALLS['e105c']=1;try{
/** drawNumberBoxAndParense105c(input) : 수 상자와 옆의 괄호 빈칸을 그린다 (1쪽)
 *  input: { num:62, blank:'㉠' } */
function drawNumberBoxAndParense105c(input) {
  const num = input && input.num != null ? String(input.num) : '62';
  const blank = input && input.blank != null ? String(input.blank) : '';
  const W = 230, H = 56;
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="16" y="10" width="56" height="36" rx="8" fill="#d9ead3" stroke="#93c47d" stroke-width="1.5"/>' +
    '<text x="44" y="34" font-family="sans-serif" font-size="18" font-weight="bold" fill="#222" text-anchor="middle">' + num + '</text>' +
    '<text x="100" y="34" font-family="sans-serif" font-size="18" fill="#555" text-anchor="middle">(</text>' +
    '<text x="150" y="34" font-family="sans-serif" font-size="17" fill="#333" text-anchor="middle">' + blank + '</text>' +
    '<text x="200" y="34" font-family="sans-serif" font-size="18" fill="#555" text-anchor="middle">)</text>' +
    '</svg>';
}

/** drawCircledNumberGride105c(input) : 5×10 수 배열표와 동그라미 표시된 칸을 그린다 (2쪽)
 *  input: { start:51, circled:[51,53,55] } */
function drawCircledNumberGride105c(input) {
  const start = (input && input.start != null) ? Number(input.start) : 51;
  const circledSet = new Set((input && input.circled) ? input.circled.map(Number) : []);
  const cols = 10, rows = 5;
  const cw = 32, ch = 28;
  const x0 = 10, y0 = 10;
  const W = x0 * 2 + cols * cw;
  const H = y0 * 2 + rows * ch;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + (cols * cw) + '" height="' + (rows * ch) + '" fill="#fff" stroke="#888" stroke-width="1.2"/>';
  for (let r = 1; r < rows; r++) {
    const y = y0 + r * ch;
    s += '<line x1="' + x0 + '" y1="' + y + '" x2="' + (x0 + cols * cw) + '" y2="' + y + '" stroke="#aaa" stroke-width="1"/>';
  }
  for (let c = 1; c < cols; c++) {
    const x = x0 + c * cw;
    s += '<line x1="' + x + '" y1="' + y0 + '" x2="' + x + '" y2="' + (y0 + rows * ch) + '" stroke="#aaa" stroke-width="1"/>';
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const val = start + r * 10 + c;
      const cx = x0 + c * cw + cw / 2;
      const cy = y0 + r * ch + ch / 2;
      s += '<text x="' + cx + '" y="' + (cy + 5) + '" font-family="sans-serif" font-size="15" fill="#222" text-anchor="middle">' + val + '</text>';
      if (circledSet.has(val)) {
        s += '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="none" stroke="#c23b78" stroke-width="1.8"/>';
      }
    }
  }
  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawNumberBoxAndParense105c: drawNumberBoxAndParense105c,
  drawCircledNumberGride105c: drawCircledNumberGride105c
};

REGISTER((function (H) {
  const T = [];

  // 1쪽: 짝수이면 '짝', 홀수이면 '홀' 고르기
  T.push({
    id: 'e105c01',
    name: '100까지의 수에서 짝수와 홀수 구분하기',
    pages: [1],
    level: 1,
    gen(R) {
      const a = R.int(51, 100);
      let b = R.int(51, 100);
      while (b === a) b = R.int(51, 100);
      let c = R.int(51, 100);
      while (c === a || c === b) c = R.int(51, 100);

      const tag = (n) => (n % 2 === 0 ? '짝' : '홀');
      const ansA = tag(a), ansB = tag(b), ansC = tag(c);
      const correct = '㉠ ' + ansA + ', ㉡ ' + ansB + ', ㉢ ' + ansC;

      const allCombos = [];
      for (const x of ['짝', '홀']) {
        for (const y of ['짝', '홀']) {
          for (const z of ['짝', '홀']) {
            const s = '㉠ ' + x + ', ㉡ ' + y + ', ㉢ ' + z;
            if (s !== correct) allCombos.push(s);
          }
        }
      }
      const { choices, answer } = H.choices(R, correct, R.shuffle(allCombos));
      const figure = {
        tool: 'drawTableWS',
        input: {
          rows: [
            [String(a), String(b), String(c)],
            ['( ㉠ )', '( ㉡ )', '( ㉢ )']
          ],
          header: 'row',
          cellWidth: 80
        }
      };
      const question = '수가 짝수이면 ‘짝’, 홀수이면 ‘홀’을 쓰려고 합니다. ㉠, ㉡, ㉢에 알맞은 말을 차례로 짝 지은 것을 고르세요.';
      const solution = '$' + a + '$' + H.josa(a, '은는') + ' ' + ansA + '수, $' + b + '$' + H.josa(b, '은는') + ' ' + ansB + '수, $' + c + '$' + H.josa(c, '은는') + ' ' + ansC + '수이므로 차례로 ' + ansA + ', ' + ansB + ', ' + ansC + '이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 2쪽 (1), (3): 수 배열표에서 ○표 한 수들이 짝수인지 홀수인지와 이어서 ○표 할 수 고르기
  T.push({
    id: 'e105c02',
    name: '수 배열표에서 ○표 한 수들의 규칙(짝수·홀수) 알기',
    pages: [2],
    level: 2,
    gen(R) {
      const startDec = 5;
      const start = startDec * 10 + 1;
      const end = start + 49;
      const filledRows = R.pick([2, 3]);
      const filledEnd = start + filledRows * 10 - 1;
      const nextRowStart = filledEnd + 1;
      const nextRowEnd = nextRowStart + 9;
      const isEven = R.int(0, 1) === 0;

      const circled = [];
      for (let n = start; n <= filledEnd; n++) {
        if ((n % 2 === 0) === isEven) circled.push(n);
      }

      const kindWord = isEven ? '짝수' : '홀수';
      const otherWord = isEven ? '홀수' : '짝수';

      const nextRowMatches = [];
      const nextRowNonMatches = [];
      for (let n = nextRowStart; n <= nextRowEnd; n++) {
        if ((n % 2 === 0) === isEven) nextRowMatches.push(n);
        else nextRowNonMatches.push(n);
      }
      const targetNum = R.pick(nextRowMatches);
      const wrongNums = R.sample(nextRowNonMatches, 3);

      const correct = '㉠ ' + kindWord + ', ㉡ ' + targetNum;
      const wrongs = [
        '㉠ ' + otherWord + ', ㉡ ' + targetNum,
        '㉠ ' + kindWord + ', ㉡ ' + wrongNums[0],
        '㉠ ' + otherWord + ', ㉡ ' + wrongNums[0],
        '㉠ ' + kindWord + ', ㉡ ' + wrongNums[1],
        '㉠ ' + otherWord + ', ㉡ ' + wrongNums[2]
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      const figure = {
        tool: 'drawCircledNumberGride105c',
        input: { start, circled }
      };
      const question = '표를 보고 $' + start + '$부터 $' + filledEnd + '$까지의 수 중에서 ○표 한 수들은 어떤 수인지(㉠)와, 같은 규칙에 따라 $' + nextRowStart + '$부터 $' + end + '$까지의 수 중에서 ○표 해야 하는 수(㉡)를 바르게 짝 지은 것을 고르세요.';
      const tailDigits = isEven ? '$2, 4, 6, 8, 0$' : '$1, 3, 5, 7, 9$';
      const solution = '○표 한 수들은 낱개의 수가 ' + tailDigits + '이므로 ' + kindWord + '이고, 같은 규칙으로 ○표 해야 하는 ' + kindWord + '는 $' + targetNum + '$이다.';
      return { question, figure, choices, answer, solution };
    }
  });

  // 2쪽 (2), (4): 수 배열표의 규칙에 따라 빈 줄에서 ○표 해야 하는 수 모두 찾기
  T.push({
    id: 'e105c03',
    name: '수 배열표의 규칙에 따라 ○표 할 수 찾기',
    pages: [2],
    level: 2,
    gen(R) {
      const start = 51;
      const filledRows = R.pick([2, 3]);
      const filledEnd = start + filledRows * 10 - 1;
      const askRowIdx = R.int(filledRows, 4);
      const askStart = start + askRowIdx * 10;
      const askEnd = askStart + 9;
      const isEven = R.int(0, 1) === 0;

      const circled = [];
      for (let n = start; n <= filledEnd; n++) {
        if ((n % 2 === 0) === isEven) circled.push(n);
      }

      const correctList = [];
      const oppositeList = [];
      for (let n = askStart; n <= askEnd; n++) {
        if ((n % 2 === 0) === isEven) correctList.push(n);
        else oppositeList.push(n);
      }

      const fmt = (arr) => arr.map(x => '$' + x + '$').join(', ');
      const correct = fmt(correctList);

      const mix1 = correctList.slice();
      mix1[4] = oppositeList[4];
      const mix2 = correctList.slice();
      mix2[0] = oppositeList[0];
      const mix3 = [askStart, askStart + 1, askStart + 2, askStart + 3, askStart + 4];
      const mix4 = [askStart + 5, askStart + 6, askStart + 7, askStart + 8, askStart + 9];

      const wrongs = [
        fmt(oppositeList),
        fmt(mix1),
        fmt(mix2),
        fmt(mix3),
        fmt(mix4)
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      const figure = {
        tool: 'drawCircledNumberGride105c',
        input: { start, circled }
      };
      const kindWord = isEven ? '짝수' : '홀수';
      const question = '표의 규칙에 따라 $' + askStart + '$부터 $' + askEnd + '$까지의 수 중에서 ○표 해야 하는 수를 모두 찾은 것을 고르세요.';
      const solution = '표에 ○표 한 수들은 ' + kindWord + '이므로 $' + askStart + '$부터 $' + askEnd + '$까지의 수 중 ' + kindWord + '인 ' + correct + '에 ○표 해야 한다.';
      return { question, figure, choices, answer, solution };
    }
  });

  return {
    unit: 'e105c',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e105c',e)}}
