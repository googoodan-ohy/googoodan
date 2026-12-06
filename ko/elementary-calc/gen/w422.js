// ---- w422
if(!CALLS['w422']){CALLS['w422']=1;try{
/**
 * drawPlaceShiftGridw422(input) : 자릿값 이동 격자와 화살표, 아래 배수 식을 그린다.
 * 필드: topCells:(string|number)[], botCells:(string|number)[], dotCol:number, arrowFrom:number, arrowTo:number, a:string, b:string, blank:string
 * 예시: { topCells:['0','5',''], botCells:['0','0','5'], dotCol:1, arrowFrom:1, arrowTo:2, a:'0.5', b:'0.05', blank:'□' }
 */
function drawPlaceShiftGridw422(input) {
  const top = input.topCells || ['0', '5', ''];
  const bot = input.botCells || ['0', '0', '5'];
  const cols = Math.max(top.length, bot.length);
  const cw = 42, ch = 38;
  const gw = cols * cw;
  const W = 320, H = 158;
  const gx = Math.round((W - gw) / 2), gy = 14;
  const dotCol = input.dotCol || 1;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<rect x="' + gx + '" y="' + gy + '" width="' + gw + '" height="' + (ch * 2) + '" rx="4" fill="#FFFFFF" stroke="#176E5C" stroke-width="2"/>';
  s += '<line x1="' + gx + '" y1="' + (gy + ch) + '" x2="' + (gx + gw) + '" y2="' + (gy + ch) + '" stroke="#176E5C" stroke-width="1.5" stroke-dasharray="4 3"/>';
  for (let c = 1; c < cols; c++) {
    const x = gx + c * cw;
    const solid = c === dotCol;
    s += '<line x1="' + x + '" y1="' + gy + '" x2="' + x + '" y2="' + (gy + ch * 2) + '" stroke="#176E5C" stroke-width="' + (solid ? '1.8' : '1.3') + '"' + (solid ? '' : ' stroke-dasharray="4 3"') + '/>';
  }
  const dotX = gx + dotCol * cw;
  s += '<circle cx="' + dotX + '" cy="' + (gy + ch - 6) + '" r="2.6" fill="#1B3A5B"/>';
  s += '<circle cx="' + dotX + '" cy="' + (gy + ch * 2 - 6) + '" r="2.6" fill="#1B3A5B"/>';
  for (let c = 0; c < cols; c++) {
    const cx = gx + c * cw + cw / 2;
    if (top[c] !== '' && top[c] !== undefined) {
      s += '<text x="' + cx + '" y="' + (gy + ch / 2 + 6) + '" text-anchor="middle" font-size="18" font-family="sans-serif" fill="#1B3A5B">' + top[c] + '</text>';
    }
    if (bot[c] !== '' && bot[c] !== undefined) {
      s += '<text x="' + cx + '" y="' + (gy + ch * 1.5 + 6) + '" text-anchor="middle" font-size="18" font-family="sans-serif" fill="#1B3A5B">' + bot[c] + '</text>';
    }
  }
  const x1 = gx + (input.arrowFrom + 0.5) * cw + 6;
  const y1 = gy + ch / 2 + 6;
  const x2 = gx + (input.arrowTo + 0.5) * cw - 6;
  const y2 = gy + ch * 1.5 - 6;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const ah = 8;
  const ax1 = (x2 - ah * Math.cos(ang - 0.45)).toFixed(1);
  const ay1 = (y2 - ah * Math.sin(ang - 0.45)).toFixed(1);
  const ax2 = (x2 - ah * Math.cos(ang + 0.45)).toFixed(1);
  const ay2 = (y2 - ah * Math.sin(ang + 0.45)).toFixed(1);
  s += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#E2553A" stroke-width="2.2"/>';
  s += '<polygon points="' + x2 + ',' + y2 + ' ' + ax1 + ',' + ay1 + ' ' + ax2 + ',' + ay2 + '" fill="#E2553A"/>';

  const by = gy + ch * 2 + 34;
  const josa = /[013678]$/.test(String(input.a)) ? '은' : '는';
  const label = '➡ ' + input.a + josa + ' ' + input.b + '의';
  s += '<text x="155" y="' + (by + 6) + '" text-anchor="end" font-size="16" font-family="sans-serif" fill="#1B3A5B">' + label + '</text>';
  s += '<rect x="163" y="' + (by - 16) + '" width="58" height="32" rx="4" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.8"/>';
  if (input.blank && input.blank !== '□') {
    s += '<text x="192" y="' + (by + 6) + '" text-anchor="middle" font-size="16" font-family="sans-serif" fill="#1B3A5B">' + input.blank + '</text>';
  }
  s += '<text x="228" y="' + (by + 6) + '" text-anchor="start" font-size="16" font-family="sans-serif" fill="#1B3A5B">배</text>';
  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawPlaceShiftGridw422: drawPlaceShiftGridw422
};

REGISTER((function (H) {
  const T = [];

  function readDigit(d) {
    return ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'][d];
  }
  function readDec3(a, b, c, d) {
    return (a === 0 ? '영' : readDigit(a)) + ' 점 ' + (b === 0 ? '영' : readDigit(b)) + (c === 0 ? '영' : readDigit(c)) + readDigit(d);
  }

  // 묶음 1 (번호 1, 2) - 3단계
  const nm = (n) => ((n.charCodeAt(n.length - 1) - 44032) % 28 ? n + '이' : n);
  T.push({
    id: 'w42201',
    name: '분모가 1000인 분수를 소수로 나타내고 읽기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const d1 = R.int(1, 9);
      const d2 = R.int(1, 9);
      const d3 = R.int(1, 9);
      const num = d1 * 100 + d2 * 10 + d3;
      const dec = '0.' + d1 + d2 + d3;
      const read = readDec3(0, d1, d2, d3);
      const readNoSpace = read.replace(/\s+/g, '');
      const readAlt1 = '영 점 ' + readDigit(d1) + '백' + readDigit(d2) + '십' + readDigit(d3);
      const readAlt2 = '영 점 ' + readDigit(d1) + readDigit(d3) + readDigit(d2);
      const decW1 = '0.' + d1 + d3 + d2;
      const decW2 = d1 + '.' + d2 + d3;
      const correct = '㉠ $' + dec + '$, ㉡ ' + read;
      const wrongs = [
        '㉠ $' + dec + '$, ㉡ ' + readAlt1,
        '㉠ $' + dec + '$, ㉡ ' + readAlt2,
        '㉠ $' + decW1 + '$, ㉡ ' + read,
        '㉠ $' + decW2 + '$, ㉡ ' + read,
        '㉠ $' + decW1 + '$, ㉡ ' + readAlt2
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 소수와 읽기를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecBoxCardsE141H',
          input: {
            mode: 'box',
            lines: [
              '분수 F(' + num + ',1000)' + H.josa(String(num), '을를') + ' 소수로',
              '나타내면 [㉠]이고',
              '[㉡]이라고 읽습니다.'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + num + '}{1000}=' + dec + '$이고, ' + read + '(' + readNoSpace + ')이라고 읽는다.'
      };
    }
  });

  // 묶음 2 - 문항 3 (소수 세 자리 수에 대한 설명으로 틀린 것) - 3단계
  T.push({
    id: 'w42202',
    name: '소수 세 자리 수에 대한 설명으로 틀린 것 찾기',
    pages: [3],
    level: 3,
    gen(R) {
      const d2 = R.int(1, 9);
      const d3 = R.pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== d2));
      const n2 = d2 * 10 + d3;
      const dec = '0.0' + d2 + d3;
      const read = '영 점 영' + readDigit(d2) + readDigit(d3);
      const correct = '$0.1$이 $' + d2 + '$, $0.01$이 $' + d3 + '$인 수';
      const wrongs = [
        '$\\frac{1}{1000}$이 $' + n2 + '$인 수',
        '$0.001$이 $' + n2 + '$인 수',
        read + '이라고 읽습니다.',
        '$\\frac{1}{100}$이 $' + d2 + '$, $\\frac{1}{1000}$이 $' + d3 + '$인 수',
        '소수 둘째 자리 숫자가 $' + d2 + '$인 수'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 중 $' + dec + '$에 대한 설명으로 틀린 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + dec + '$은 $0.01$이 $' + d2 + '$, $0.001$이 $' + d3 + '$인 수이다.'
      };
    }
  });

  // 묶음 2 - 문항 4 (소수를 바르게 설명한 사람 고르기) - 3단계
  T.push({
    id: 'w42203',
    name: '소수를 바르게 설명한 사람 고르기',
    pages: [4],
    level: 3,
    gen(R) {
      const names = R.sample(['민수', '성진', '준영', '인준', '지민', '서연', '도윤', '하은'], 4);
      const a = R.int(1, 9);
      const b = R.int(1, 9);
      const c = R.pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== b));
      const d = R.pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== b && x !== c));
      const dec = a + '.' + b + c + d;
      const wrongCount = a * 100 + b * 10 + d;
      const rightCount = a * 1000 + b * 100 + c * 10 + d;
      const read = readDec3(a, b, c, d);
      const says = R.shuffle([
        { ok: false, t: '0.001이 ' + wrongCount + '개인 수야.' },
        { ok: true, t: read + '이라고 읽어.' },
        { ok: true, t: d + H.josa(String(d), '은는') + ' 0.00' + d + H.josa(String(d), '을를') + ' 나타내.' },
        { ok: false, t: '소수 둘째 자리 숫자가 ' + d + (/[036178]/.test(String(d)) ? '이야.' : '야.') }
      ]);
      const pair = (i, j) => names[i] + ', ' + names[j];
      const all = [pair(0, 1), pair(0, 2), pair(0, 3), pair(1, 2), pair(1, 3), pair(2, 3)];
      const hit = says.map((x, i) => x.ok ? i : -1).filter(i => i >= 0);
      const correct = pair(hit[0], hit[1]);
      const wrongs = all.filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '소수를 바르게 설명한 사람을 모두 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecBoxCardsE141H',
          input: {
            mode: 'box',
            title: dec,
            align: 'left',
            lines: says.map((x, i) => '• ' + names[i] + ' : ' + x.t)
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + dec + '$은 $0.001$이 $' + rightCount + '$개인 수이고, 소수 둘째 자리 숫자는 $' + c + '$이다. 따라서 바르게 설명한 사람은 ' + correct + '이다.'
      };
    }
  });

  // 묶음 3 (번호 5, 6) - 2단계
  T.push({
    id: 'w42204',
    name: '수직선에서 화살표가 나타내는 소수 세 자리 수',
    pages: [5, 6],
    level: 2,
    gen(R) {
      const baseTenths = R.int(0, 8);
      const baseHunds = R.int(1, 8);
      const tick = R.int(2, 8);
      const startVal = (baseTenths * 10 + baseHunds) / 100;
      const endVal = (baseTenths * 10 + baseHunds + 1) / 100;
      const startStr = startVal.toFixed(2);
      const endStr = endVal.toFixed(2);
      const ansNum = Number((startVal + tick * 0.001).toFixed(3));
      return {
        question: '수직선에서 □ 안에 알맞은 소수를 쓰세요.',
        figure: {
          tool: 'drawDecLineE141H',
          input: {
            lines: [
              {
                start: startVal,
                end: endVal,
                step: 0.001,
                labels: [
                  { idx: 0, text: startStr },
                  { idx: 10, text: endStr }
                ],
                arrows: [
                  { idx: tick, text: '□', pos: 'bot' }
                ]
              }
            ]
          }
        },
        answer: ansNum,
        solution: '눈금 한 칸의 크기가 $0.001$이므로 $' + startStr + '$에서 오른쪽으로 $' + tick + '$칸 간 곳의 소수는 $' + ansNum + '$이다.'
      };
    }
  });

  // 묶음 4 (번호 7, 8) - 2단계
  T.push({
    id: 'w42205',
    name: '소수 둘째·셋째 자리 숫자가 주어진 수 찾기',
    pages: [7, 8],
    level: 2,
    gen(R) {
      const placeIdx = R.pick([2, 3]); // 2: 둘째 자리, 3: 셋째 자리
      const placeName = placeIdx === 2 ? '소수 둘째 자리' : '소수 셋째 자리';
      const target = R.int(1, 9);
      const others = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== target);

      function makeNum(hasTarget) {
        const intPart = R.int(1, 79);
        const d1 = R.pick(others);
        let d2, d3;
        if (placeIdx === 2) {
          d2 = hasTarget ? target : R.pick(others);
          d3 = hasTarget ? R.pick(others) : (R.int(0, 1) === 0 ? target : R.pick(others));
        } else {
          d2 = hasTarget ? R.pick(others) : (R.int(0, 1) === 0 ? target : R.pick(others));
          d3 = hasTarget ? target : R.pick(others);
        }
        return '$' + intPart + '.' + d1 + d2 + d3 + '$';
      }

      const correct = makeNum(true);
      const wrongs = [];
      while (wrongs.length < 6) {
        const w = makeNum(false);
        if (w !== correct && !wrongs.includes(w)) wrongs.push(w);
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: placeName + ' 숫자가 $' + target + '$인 수를 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: correct + '에서 ' + placeName + ' 숫자는 $' + target + '$이다.'
      };
    }
  });

  // 묶음 5 (번호 9, 10) - 3단계
  T.push({
    id: 'w42206',
    name: '숫자가 나타내는 값의 크기 비교하기',
    pages: [9, 10],
    level: 3,
    gen(R) {
      const target = R.int(2, 9);
      const others = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== target);
      const r = () => R.pick(others);
      // 4가지 자릿값: 일의 자리, 소수 첫째, 소수 둘째, 소수 셋째
      const n0 = target + '.' + r() + r();
      const n1 = r() + '.' + target + r();
      const n2 = r() + '.' + r() + target + r();
      const n3 = r() + '.' + r() + r() + target;
      const items = R.shuffle([
        { rank: 0, val: n0, placeVal: target },
        { rank: 1, val: n1, placeVal: '0.' + target },
        { rank: 2, val: n2, placeVal: '0.0' + target },
        { rank: 3, val: n3, placeVal: '0.00' + target }
      ]);
      const labels = ['가', '나', '다', '라'];
      items.forEach((it, idx) => { it.label = labels[idx]; });
      const ordered = items.slice().sort((a, b) => a.rank - b.rank).map(it => it.label);
      const correct = ordered.join(', ');
      const perms = [
        [ordered[0], ordered[1], ordered[3], ordered[2]].join(', '),
        [ordered[0], ordered[2], ordered[1], ordered[3]].join(', '),
        [ordered[1], ordered[0], ordered[2], ordered[3]].join(', '),
        [ordered[3], ordered[2], ordered[1], ordered[0]].join(', '),
        [ordered[2], ordered[1], ordered[0], ordered[3]].join(', ')
      ];
      const ch = H.choices(R, correct, perms);
      return {
        question: '$' + target + '$' + H.josa(String(target), '이가') + ' 나타내는 수가 큰 것부터 차례로 기호를 바르게 나열한 것을 고르세요.',
        figure: {
          tool: 'drawDecBoxCardsE141H',
          input: {
            mode: 'box',
            cols: 2,
            lines: items.map(it => it.label + '. ' + it.val)
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + target + '$' + H.josa(String(target), '이가') + ' 나타내는 수는 ' +
          items.map(it => it.label + ': $' + it.placeVal + '$').join(', ') + '이므로 큰 것부터 차례로 쓰면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 6 (번호 11, 12) - 3단계
  T.push({
    id: 'w42207',
    name: '소수의 10배, 100배 관계 표 완성하기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      const d = R.int(1, 9);
      const v1 = d;
      const v2 = '0.' + d;
      const v3 = '0.0' + d;
      const v4 = '0.00' + d;
      const correct = '㉠ $100$, ㉡ $' + v1 + '$, ㉢ $' + v2 + '$, ㉣ $' + v4 + '$';
      const wrongs = [
        '㉠ $10$, ㉡ $' + v1 + '$, ㉢ $' + v2 + '$, ㉣ $' + v4 + '$',
        '㉠ $1000$, ㉡ $' + v1 + '$, ㉢ $' + v2 + '$, ㉣ $' + v4 + '$',
        '㉠ $100$, ㉡ $' + (d * 10) + '$, ㉢ $' + v1 + '$, ㉣ $' + v4 + '$',
        '㉠ $100$, ㉡ $' + v2 + '$, ㉢ $' + v1 + '$, ㉣ $' + v4 + '$',
        '㉠ $10$, ㉡ $' + (d * 10) + '$, ㉢ $' + v2 + '$, ㉣ $' + v4 + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠~㉣에 들어갈 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecLineFlowE142H',
          input: {
            mode: 'chainLoop',
            items: ['[㉡]', '[㉢]', v3, '[㉣]'],
            topOp: '[㉠]배',
            botOp: '10배'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '오른쪽으로 갈수록 $\\frac{1}{10}$배, 왼쪽으로 갈수록 $10$배가 되므로 ㉠ $100$, ㉡ $' + v1 + '$, ㉢ $' + v2 + '$, ㉣ $' + v4 + '$이다.'
      };
    }
  });

  // 묶음 7 (번호 13) - 2단계
  T.push({
    id: 'w42208',
    name: '소수 한 자리 수와 소수 둘째 자리 수의 배수 관계 (10배)',
    pages: [13],
    level: 2,
    gen(R) {
      const d = R.int(1, 9);
      const mode = R.int(0, 1);
      let topCells, botCells, dotCol, arrowFrom, arrowTo, a, b;
      if (mode === 0) {
        topCells = ['0', String(d), ''];
        botCells = ['0', '0', String(d)];
        dotCol = 1; arrowFrom = 1; arrowTo = 2;
        a = '0.' + d; b = '0.0' + d;
      } else {
        topCells = [String(d), ''];
        botCells = ['0', String(d)];
        dotCol = 1; arrowFrom = 0; arrowTo = 1;
        a = String(d); b = '0.' + d;
      }
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawPlaceShiftGridw422',
          input: {
            topCells: topCells,
            botCells: botCells,
            dotCol: dotCol,
            arrowFrom: arrowFrom,
            arrowTo: arrowTo,
            a: a,
            b: b,
            blank: '□'
          }
        },
        answer: 10,
        solution: '$' + b + '$를 $10$배 하면 소수점이 오른쪽으로 $1$칸 이동하여 $' + a + '$' + H.josa(a, '이가') + ' 되므로 $' + a + '$' + H.josa(a, '은는') + ' $' + b + '$의 $10$배이다.'
      };
    }
  });

  // 묶음 8 (번호 14) - 3단계
  T.push({
    id: 'w42209',
    name: '소수의 자릿값 이동으로 본 배수 관계 (100배, 1000배)',
    pages: [14],
    level: 3,
    gen(R) {
      const d = R.int(1, 9);
      const shift = R.pick([2, 3]);
      let topCells, botCells, dotCol, arrowFrom, arrowTo, a, b, ans;
      if (shift === 3) {
        topCells = [String(d), '', '', ''];
        botCells = ['0', '0', '0', String(d)];
        dotCol = 1; arrowFrom = 0; arrowTo = 3;
        a = String(d); b = '0.00' + d; ans = 1000;
      } else {
        const sub = R.int(0, 1);
        if (sub === 0) {
          topCells = [String(d), '', ''];
          botCells = ['0', '0', String(d)];
          dotCol = 1; arrowFrom = 0; arrowTo = 2;
          a = String(d); b = '0.0' + d; ans = 100;
        } else {
          topCells = ['0', String(d), '', ''];
          botCells = ['0', '0', '0', String(d)];
          dotCol = 1; arrowFrom = 1; arrowTo = 3;
          a = '0.' + d; b = '0.00' + d; ans = 100;
        }
      }
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawPlaceShiftGridw422',
          input: {
            topCells: topCells,
            botCells: botCells,
            dotCol: dotCol,
            arrowFrom: arrowFrom,
            arrowTo: arrowTo,
            a: a,
            b: b,
            blank: '□'
          }
        },
        answer: ans,
        solution: '$' + a + '$' + H.josa(a, '은는') + ' $' + b + '$의 $' + ans + '$배이다.'
      };
    }
  });

  // 묶음 9 (번호 15) - 3단계
  T.push({
    id: 'w42210',
    name: '소수점 이동과 1/100배, 1/1000배 관계',
    pages: [15],
    level: 3,
    gen(R) {
      const d1 = R.int(1, 9);
      const d2 = R.int(1, 9);
      const d3 = R.int(1, 9);
      const shift = R.pick([2, 3]);
      const baseInt = d1 * 100 + d2 * 10 + d3;
      let aStr, bStr, ans;
      if (shift === 3) {
        aStr = '0.' + d1 + d2 + d3;
        bStr = String(baseInt);
        ans = 1000;
      } else {
        const sub = R.int(0, 1);
        if (sub === 0) {
          aStr = '0.' + d1 + d2 + d3;
          bStr = '' + d1 + d2 + '.' + d3;
          ans = 100;
        } else {
          aStr = d1 + '.' + d2 + d3;
          bStr = String(baseInt);
          ans = 100;
        }
      }
      return {
        question: '□ 안에 알맞은 수를 쓰세요.\n$' + aStr + '$' + H.josa(aStr, '은는') + ' $' + bStr + '$의 $\\frac{1}{\\text{□}}$배입니다.',
        answer: ans,
        solution: '$' + bStr + '$의 $\\frac{1}{' + ans + '}$배는 소수점이 왼쪽으로 $' + shift + '$칸 이동한 $' + aStr + '$이다.'
      };
    }
  });

  // 묶음 10 (번호 16) - 2단계
  T.push({
    id: 'w42211',
    name: '소수 한 자리 수와 자연수의 1/10배 관계',
    pages: [16],
    level: 2,
    gen(R) {
      const mode = R.int(0, 2);
      let aStr, bStr;
      if (mode === 0) {
        const d = R.int(1, 9);
        aStr = '0.' + d;
        bStr = String(d);
      } else if (mode === 1) {
        const d1 = R.int(1, 9), d2 = R.int(1, 9);
        aStr = d1 + '.' + d2;
        bStr = String(d1 * 10 + d2);
      } else {
        const d1 = R.int(1, 9), d2 = R.int(1, 9);
        aStr = '0.' + d1 + d2;
        bStr = d1 + '.' + d2;
      }
      return {
        question: '□ 안에 알맞은 수를 쓰세요.\n$' + aStr + '$' + H.josa(aStr, '은는') + ' $' + bStr + '$의 $\\frac{1}{\\text{□}}$배입니다.',
        answer: 10,
        solution: '$' + bStr + '$에서 소수점이 왼쪽으로 $1$칸 이동하면 $' + aStr + '$' + H.josa(aStr, '이가') + ' 되므로 $\\frac{1}{10}$배이다.'
      };
    }
  });

  // 묶음 11 (번호 17, 18) - 3단계
  T.push({
    id: 'w42212',
    name: '소수의 10배, 1/10배, 1/100배 값 짝 짓기',
    pages: [17, 18],
    level: 3,
    gen(R) {
      const d1 = R.int(1, 9);
      const d2 = R.int(1, 9);
      const d3 = R.int(1, 9);
      const v0 = '0.' + d1 + d2 + d3;
      const v1 = d1 + '.' + d2 + d3;
      const v2 = d1 + '' + d2 + '.' + d3;
      const v3 = '' + d1 + d2 + d3;

      const pattern = R.int(0, 1);
      let qList, rVals;
      if (pattern === 0) {
        qList = [
          { expr: v3 + '의 F(1,100)', ans: v1 },
          { expr: v1 + '의 10배', ans: v2 },
          { expr: v1 + '의 F(1,10)', ans: v0 }
        ];
        rVals = [v0, v2, v1];
      } else {
        qList = [
          { expr: v1 + '의 10배', ans: v2 },
          { expr: v3 + '의 F(1,100)', ans: v1 },
          { expr: v2 + '의 10배', ans: v3 }
        ];
        rVals = [v2, v3, v1];
      }
      const rLabels = ['ㄱ', 'ㄴ', 'ㄷ'];
      const rightBoxes = rVals.map((v, i) => rLabels[i] + '. ' + v);
      const ansSymbols = qList.map(q => rLabels[rVals.indexOf(q.ans)]);
      const correct = '(1) ' + ansSymbols[0] + ', (2) ' + ansSymbols[1] + ', (3) ' + ansSymbols[2];
      const allPerms = [
        ['ㄱ', 'ㄴ', 'ㄷ'], ['ㄱ', 'ㄷ', 'ㄴ'], ['ㄴ', 'ㄱ', 'ㄷ'],
        ['ㄴ', 'ㄷ', 'ㄱ'], ['ㄷ', 'ㄱ', 'ㄴ'], ['ㄷ', 'ㄴ', 'ㄱ']
      ].map(p => '(1) ' + p[0] + ', (2) ' + p[1] + ', (3) ' + p[2]).filter(s => s !== correct);
      const ch = H.choices(R, correct, allPerms);
      return {
        question: '(1), (2), (3)에 알맞은 수를 ㄱ, ㄴ, ㄷ에서 찾아 차례로 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecBoxCardsE141H',
          input: {
            mode: 'box',
            align: 'left',
            lines: [
              '(1) ' + qList[0].expr,
              '(2) ' + qList[1].expr,
              '(3) ' + qList[2].expr,
              rightBoxes.join('        ')
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '(1)은 $' + qList[0].ans + '$ (' + ansSymbols[0] + '), (2)는 $' + qList[1].ans + '$ (' + ansSymbols[1] + '), (3)은 $' + qList[2].ans + '$ (' + ansSymbols[2] + ')이다.'
      };
    }
  });

  // 묶음 12 (번호 19, 20, 21, 22) - 3단계
  T.push({
    id: 'w42213',
    name: '물건 10개, 100개의 무게 구하기',
    pages: [19, 20, 21, 22],
    level: 3,
    gen(R) {
      const items = [
        { name: '달걀', countUnit: '개', unit: 'kg', scale: 1000, min: 51, max: 69 },
        { name: '딸기', countUnit: '개', unit: 'kg', scale: 1000, min: 31, max: 59 },
        { name: '구슬', countUnit: '개', unit: 'g', scale: 100, min: 151, max: 289 },
        { name: '방울토마토', countUnit: '개', unit: 'kg', scale: 1000, min: 21, max: 49 },
        { name: '지우개', countUnit: '개', unit: 'g', scale: 100, min: 121, max: 249 }
      ];
      const it = R.pick(items);
      let raw = R.int(it.min, it.max);
      if (raw % 10 === 0) raw += 3;
      const w1 = raw / it.scale;
      const w10 = Number((w1 * 10).toFixed(3));
      const w100 = Number((w1 * 100).toFixed(3));
      const w1000 = Number((w1 * 1000).toFixed(3));
      const wDiv10 = Number((w1 / 10).toFixed(4));
      const u = '\\text{ ' + it.unit + '}';
      const correct = '(1) $' + w10 + u + '$, (2) $' + w100 + u + '$';
      const wrongs = [
        '(1) $' + w100 + u + '$, (2) $' + w1000 + u + '$',
        '(1) $' + w100 + u + '$, (2) $' + w10 + u + '$',
        '(1) $' + w1 + u + '$, (2) $' + w10 + u + '$',
        '(1) $' + w10 + u + '$, (2) $' + w1000 + u + '$',
        '(1) $' + wDiv10 + u + '$, (2) $' + w10 + u + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: it.name + ' $1$' + it.countUnit + '의 무게는 $' + w1 + u + '$입니다. (1) ' + it.name + ' $10$' + it.countUnit + '의 무게와 (2) ' + it.name + ' $100$' + it.countUnit + '의 무게를 차례로 구한 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: it.name + ' $10$' + it.countUnit + '의 무게는 $' + w1 + '$의 $10$배인 $' + w10 + u + '$이고, $100$' + it.countUnit + '의 무게는 $100$배인 $' + w100 + u + '$이다.'
      };
    }
  });

  // 묶음 13 (번호 23, 24) - 3단계
  T.push({
    id: 'w42214',
    name: '소수의 배수 관계로 사자성어 완성하기',
    pages: [23, 24],
    level: 3,
    gen(R) {
      const idioms = [
        { word: '용두사미', w1: ['사', '미', '두', '용'], w2: ['두', '용', '사', '미'], w3: ['용', '사', '미', '두'], w4: ['미', '두', '용', '사'] },
        { word: '살신성인', w1: ['성', '살', '인', '신'], w2: ['신', '성', '살', '인'], w3: ['인', '신', '성', '살'], w4: ['살', '인', '신', '성'] },
        { word: '일석이조', w1: ['석', '조', '일', '이'], w2: ['이', '석', '조', '일'], w3: ['조', '일', '이', '석'], w4: ['일', '이', '석', '조'] },
        { word: '동문서답', w1: ['문', '답', '동', '서'], w2: ['서', '동', '문', '답'], w3: ['답', '서', '동', '문'], w4: ['동', '답', '서', '문'] },
        { word: '금상첨화', w1: ['상', '화', '금', '첨'], w2: ['첨', '금', '상', '화'], w3: ['화', '첨', '금', '상'], w4: ['금', '화', '상', '첨'] }
      ];
      const idm = R.pick(idioms);
      const chars = idm.word.split('');
      const d1 = R.int(1, 9);
      const d2 = R.int(1, 9);
      const pattern = R.int(0, 1);
      let vals, exprs, tableOrder;
      if (pattern === 0) {
        // 0.0ab, 0.ab, a.b, ab
        const v0 = '0.0' + d1 + d2;
        const v1 = '0.' + d1 + d2;
        const v2 = d1 + '.' + d2;
        const v3 = '' + d1 + d2;
        vals = [v0, v1, v2, v3]; // ①, ②, ③, ④ 의 값
        exprs = [
          '① ' + v2 + '의 F(1,100)',
          '② ' + v2 + '의 F(1,10)',
          '③ ' + v1 + '의 10배',
          '④ ' + v0 + '의 1000배'
        ];
        tableOrder = [2, 3, 1, 0]; // 표에 놓을 인덱스 순서
      } else {
        // 0.abc, a.bc, ab.c, abc
        const d3 = R.int(1, 9);
        const v0 = '0.' + d1 + d2 + d3;
        const v1 = d1 + '.' + d2 + d3;
        const v2 = d1 + '' + d2 + '.' + d3;
        const v3 = '' + d1 + d2 + d3;
        vals = [v3, v2, v0, v1];
        exprs = [
          '① ' + v2 + '의 10배',
          '② ' + v0 + '의 100배',
          '③ ' + v1 + '의 F(1,10)',
          '④ ' + v2 + '의 F(1,10)'
        ];
        tableOrder = [2, 0, 3, 1];
      }
      const rowNums = ['수', vals[tableOrder[0]], vals[tableOrder[1]], vals[tableOrder[2]], vals[tableOrder[3]]];
      const rowChars = ['글자', chars[tableOrder[0]], chars[tableOrder[1]], chars[tableOrder[2]], chars[tableOrder[3]]];
      const correct = idm.word;
      const wrongs = [
        idm.w1.join(''),
        idm.w2.join(''),
        idm.w3.join(''),
        idm.w4.join(''),
        chars[1] + chars[0] + chars[2] + chars[3]
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '①, ②, ③, ④가 나타내는 수와 짝 지어진 글자를 차례로 찾아 완성되는 사자성어를 고르세요.',
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: {
            mode: 'table',
            headers: rowNums,
            rows: [
              rowChars,
              ['식', exprs[0], exprs[1], exprs[2], exprs[3]]
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '①은 $' + vals[0] + '$(' + chars[0] + '), ②는 $' + vals[1] + '$(' + chars[1] + '), ③은 $' + vals[2] + '$(' + chars[2] + '), ④는 $' + vals[3] + '$(' + chars[3] + ')이므로 완성되는 사자성어는 ' + correct + '이다.'
      };
    }
  });

  // 묶음 14 (번호 25, 26) - 3단계
  T.push({
    id: 'w42215',
    name: '0.01의 개수로 소수 크기 비교 대화 완성하기 (3단계)',
    pages: [25, 26],
    level: 3,
    gen(R) {
      const pairs = [
        ['민경', '성재'], ['지훈', '주영'], ['수빈', '현우'], ['예은', '도윤'], ['하린', '시우']
      ];
      const [n1, n2] = R.pick(pairs);
      const b = R.int(2, 9);
      const a1 = b - 1;
      const a2 = R.int(1, 9);
      const numA = a1 * 10 + a2;
      const decA = '0.' + numA;
      const decB = '0.' + b;
      const ans1 = numA;
      const ans2 = b * 10;
      const correct = '㉠ $' + ans1 + '$, ㉡ $' + ans2 + '$';
      const wrongs = [
        '㉠ $' + ans1 + '$, ㉡ $' + b + '$',
        '㉠ $' + ans2 + '$, ㉡ $' + ans1 + '$',
        '㉠ $' + (ans1 * 10) + '$, ㉡ $' + ans2 + '$',
        '㉠ $' + a1 + '$, ㉡ $' + b + '$',
        '㉠ $' + ans1 + '$, ㉡ $' + (b * 100) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: nm(n1) + H.josa(nm(n1), '과와') + ' ' + nm(n2) + '의 대화를 읽고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: {
            mode: 'dialogCompare',
            topLeft: decA,
            topRight: decB,
            speakers: [
              {
                name: n1,
                lines: [
                  numA + H.josa(String(numA), '이가') + ' ' + b + '보다 크니까 ' + decA + H.josa(decA, '이가') + ' ' + decB + '보다 큰 소수야.'
                ]
              },
              {
                name: n2,
                lines: [
                  '아니야. ' + decB + H.josa(decB, '이가') + ' ' + decA + '보다 더 큰 소수야.',
                  '왜냐하면 ' + decA + H.josa(decA, '은는') + ' 0.01이 [㉠]개인 수이고',
                  decB + H.josa(decB, '은는') + ' 0.01이 [㉡]개인 수이기 때문이야.'
                ]
              }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + decA + '$는 $0.01$이 $' + ans1 + '$개인 수이고, $' + decB + '=' + decB + '0$이므로 $0.01$이 $' + ans2 + '$개인 수이다.'
      };
    }
  });

  // 묶음 15 (번호 27, 28, 29, 30) - 2단계
  T.push({
    id: 'w42216',
    name: '소수 세 자리 수의 크기 비교',
    pages: [27, 28, 29, 30],
    level: 2,
    gen(R) {
      function makePair(wantGt) {
        const intP = R.int(0, 9);
        const d1 = R.int(1, 8);
        const diffAt = R.pick([2, 3]);
        let a2, a3, b2, b3;
        if (diffAt === 2) {
          const x = R.int(2, 8);
          const y = R.int(1, x - 1);
          a2 = wantGt ? x : y;
          b2 = wantGt ? y : x;
          a3 = R.int(1, 9);
          b3 = R.int(1, 9);
        } else {
          a2 = R.int(1, 9);
          b2 = a2;
          const x = R.int(2, 9);
          const y = R.int(1, x - 1);
          a3 = wantGt ? x : y;
          b3 = wantGt ? y : x;
        }
        return [intP + '.' + d1 + a2 + a3, intP + '.' + d1 + b2 + b3];
      }

      const gt = R.int(0, 1) === 0;
      const [cA, cB] = makePair(gt);
      const correct = '$' + cA + ' ' + (gt ? '>' : '<') + ' ' + cB + '$';
      const wrongs = [];
      wrongs.push('$' + cA + ' ' + (gt ? '<' : '>') + ' ' + cB + '$');
      wrongs.push('$' + cA + ' = ' + cB + '$');
      while (wrongs.length < 6) {
        const wGt = R.int(0, 1) === 0;
        const [wA, wB] = makePair(wGt);
        const wStr = '$' + wA + ' ' + (wGt ? '<' : '>') + ' ' + wB + '$';
        if (wStr !== correct && !wrongs.includes(wStr)) wrongs.push(wStr);
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 소수의 크기를 바르게 비교한 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '높은 자리부터 차례로 비교하면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 16 (번호 31, 32, 33, 34) - 4단계
  T.push({
    id: 'w42217',
    name: '실생활에서 소수의 크기 비교하기',
    pages: [31, 32, 33, 34],
    level: 4,
    gen(R) {
      const scenario = R.int(0, 2);
      if (scenario === 0) {
        // 거리 비교
        const places = R.sample(['도서관', '공원', '우체국', '박물관', '수영장'], 2);
        const intP = R.int(2, 6);
        const d1 = R.int(1, 8);
        const d2 = R.int(1, 8);
        const d3 = R.int(2, 9);
        const nearVal = intP + '.0' + d1 + d2;
        const farVal = intP + '.' + d1 + '0' + d3;
        const swap = R.int(0, 1) === 1;
        const distA = swap ? farVal : nearVal;
        const distB = swap ? nearVal : farVal;
        const askNear = R.int(0, 1) === 0;
        const ansPlace = askNear ? (swap ? places[1] : places[0]) : (swap ? places[0] : places[1]);
        const otherPlace = ansPlace === places[0] ? places[1] : places[0];
        const correct = ansPlace + ' ($' + nearVal + ' < ' + farVal + '$)';
        const wrongs = [
          otherPlace + ' ($' + nearVal + ' < ' + farVal + '$)',
          ansPlace + ' ($' + nearVal + ' > ' + farVal + '$)',
          otherPlace + ' ($' + nearVal + ' > ' + farVal + '$)',
          otherPlace + ' ($' + nearVal + ' = ' + farVal + '$)'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '병원에서 ' + places[0] + '까지의 거리는 $' + distA + '\\text{ km}$이고, 병원에서 ' + places[1] + '까지의 거리는 $' + distB + '\\text{ km}$입니다. 병원에서 더 ' + (askNear ? '가까운' : '먼') + ' 곳과 두 소수의 크기 비교를 바르게 짝 지은 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + nearVal + ' < ' + farVal + '$이므로 병원에서 더 ' + (askNear ? '가까운' : '먼') + ' 곳은 ' + ansPlace + '이다.'
        };
      } else if (scenario === 1) {
        // 찰흙 무게 비교
        const names = R.sample(['예림', '찬우', '지민', '현수', '서연', '민호'], 2);
        const d1 = R.int(3, 8);
        const d2 = R.int(2, 9);
        const d3 = R.int(1, 9);
        const bigVal = '0.' + d1 + d2;
        const smallVal = '0.' + d1 + (d2 - 1) + d3;
        const swap = R.int(0, 1) === 1;
        const wA = swap ? smallVal : bigVal;
        const wB = swap ? bigVal : smallVal;
        const ansName = swap ? names[1] : names[0];
        const otherName = swap ? names[0] : names[1];
        const correct = ansName + ' ($' + bigVal + ' > ' + smallVal + '$)';
        const wrongs = [
          otherName + ' ($' + bigVal + ' > ' + smallVal + '$)',
          ansName + ' ($' + bigVal + ' < ' + smallVal + '$)',
          otherName + ' ($' + bigVal + ' < ' + smallVal + '$)',
          otherName + ' ($' + bigVal + ' = ' + smallVal + '$)'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '도자기를 만드는 데 ' + nm(names[0]) + '가 사용한 찰흙의 무게는 $' + wA + '\\text{ kg}$이고 ' + nm(names[1]) + '가 사용한 찰흙의 무게는 $' + wB + '\\text{ kg}$입니다. 찰흙을 더 많이 사용한 사람과 두 소수의 크기 비교를 바르게 짝 지은 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + bigVal + ' > ' + smallVal + '$이므로 찰흙을 더 많이 사용한 사람은 ' + ansName + '이다.'
        };
      } else {
        // 100 m 달리기 기록 (작을수록 빠름)
        const names = R.sample(['은결', '대성', '시우', '하준', '유진', '수아'], 2);
        const sec = R.int(14, 18);
        const d1 = R.int(3, 8);
        const d2 = R.int(2, 8);
        const d3 = R.int(1, 9);
        const slowVal = sec + '.' + d1 + d2;
        const fastVal = sec + '.' + (d1 - 1) + (d2 + 1) + d3;
        const swap = R.int(0, 1) === 1;
        const tA = swap ? fastVal : slowVal;
        const tB = swap ? slowVal : fastVal;
        const ansName = swap ? names[0] : names[1];
        const otherName = swap ? names[1] : names[0];
        const correct = ansName + ' ($' + fastVal + ' < ' + slowVal + '$)';
        const wrongs = [
          otherName + ' ($' + fastVal + ' < ' + slowVal + '$)',
          ansName + ' ($' + fastVal + ' > ' + slowVal + '$)',
          otherName + ' ($' + fastVal + ' > ' + slowVal + '$)',
          otherName + ' ($' + fastVal + ' = ' + slowVal + '$)'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: nm(names[0]) + '의 $100\\text{ m}$ 달리기 기록은 $' + tA + '$초이고 ' + nm(names[1]) + '의 $100\\text{ m}$ 달리기 기록은 $' + tB + '$초입니다. $100\\text{ m}$를 더 빨리 달린 사람과 기록 비교를 바르게 짝 지은 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '달리기 기록은 걸린 시간이 짧을수록 빠르다. $' + fastVal + ' < ' + slowVal + '$이므로 더 빨리 달린 사람은 ' + ansName + '이다.'
        };
      }
    }
  });

  // 묶음 17 (번호 35, 36, 37, 38) - 3단계
  T.push({
    id: 'w42218',
    name: '세 소수의 크기를 비교하여 차례로 나열하기',
    pages: [35, 36, 37, 38],
    level: 3,
    gen(R) {
      const intP = R.int(2, 8);
      const d1 = R.int(2, 8);
      const d2 = R.int(2, 8);
      const d3 = R.int(2, 8);
      const vBig = intP + '.' + d1 + (d2 + 1);
      const vMid = intP + '.' + d1 + d2 + d3;
      const vSmall = intP + '.' + (d1 - 1) + (d2 + 1) + d3;
      const desc = R.int(0, 1) === 0;
      const sorted = desc ? [vBig, vMid, vSmall] : [vSmall, vMid, vBig];
      const shown = R.shuffle([vBig, vMid, vSmall]);
      const fmt = (arr) => arr.map(x => '$' + x + '$').join(', ');
      const correct = fmt(sorted);
      const perms = [
        [sorted[0], sorted[2], sorted[1]],
        [sorted[1], sorted[0], sorted[2]],
        [sorted[1], sorted[2], sorted[0]],
        [sorted[2], sorted[0], sorted[1]],
        [sorted[2], sorted[1], sorted[0]]
      ].map(fmt);
      const ch = H.choices(R, correct, perms);
      return {
        question: (desc ? '크기가 큰 소수부터' : '작은 소수부터') + ' 차례로 바르게 나열한 것을 고르세요.',
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: {
            mode: 'box',
            lines: [shown.join('      ')],
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '세 소수의 크기를 비교하면 $' + vBig + ' > ' + vMid + ' > ' + vSmall + '$이므로 ' + (desc ? '큰 소수부터' : '작은 소수부터') + ' 차례로 쓰면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 18 (번호 39) - 3단계
  T.push({
    id: 'w42219',
    name: '부등식을 만족하는 □ 안의 한 자리 숫자 구하기',
    pages: [39],
    level: 3,
    gen(R) {
      const mode = R.int(0, 1);
      const intP = R.int(1, 8);
      let expr, ans, sol;
      if (mode === 0) {
        // a.8c1 < a.□d2 (c1 >= d2 이므로 □ = 9)
        const c1 = R.int(5, 8);
        const c2 = R.int(2, 9);
        const d2 = R.int(1, c1 - 1);
        const d3 = R.int(1, 9);
        expr = intP + '.8' + c1 + c2 + ' < ' + intP + '.□' + d2 + d3;
        ans = 9;
        sol = '소수 둘째 자리 숫자를 비교하면 $' + c1 + ' > ' + d2 + '$이므로 소수 첫째 자리 숫자 □는 $8$보다 커야 한다. 따라서 □ 안에 들어갈 숫자는 $9$이다.';
      } else {
        // a.2c1 > a.□d2 (c1 <= d2, 1부터 9까지의 숫자 중 -> □ = 1)
        const c1 = R.int(1, 4);
        const c2 = R.int(1, 8);
        const d2 = R.int(c1 + 1, 9);
        const d3 = R.int(1, 9);
        expr = intP + '.2' + c1 + c2 + ' > ' + intP + '.□' + d2 + d3;
        ans = 1;
        sol = '소수 둘째 자리 숫자를 비교하면 $' + c1 + ' < ' + d2 + '$이므로 소수 첫째 자리 숫자 □는 $2$보다 작아야 한다. 따라서 $1$에서 $9$까지의 숫자 중 □ 안에 들어갈 숫자는 $1$이다.';
      }
      return {
        question: '$1$에서 $9$까지의 숫자 중에서 □ 안에 들어갈 수 있는 숫자를 구하세요.',
        figure: {
          tool: 'drawDecBoxCardsE141H',
          input: {
            mode: 'box',
            lines: [expr.replace('□', '[□]')]
          }
        },
        answer: ans,
        solution: sol
      };
    }
  });

  // 묶음 19 (번호 40) - 4단계
  T.push({
    id: 'w42220',
    name: '부등식을 만족하는 □ 안의 수를 모두 구하기',
    pages: [40],
    level: 4,
    gen(R) {
      const intP = R.int(1, 8);
      const d1 = R.int(1, 9);
      const d2 = R.int(5, 7);
      const leftStr = intP + '.' + d1 + d2;
      const rightStr = intP + '.' + d1 + '[□]';
      const valid = [];
      for (let k = d2 + 1; k <= 9; k++) valid.push(k);
      const fmt = (arr) => arr.map(x => '$' + x + '$').join(', ');
      const correct = fmt(valid);
      const w1 = []; for (let k = d2; k <= 9; k++) w1.push(k);
      const w2 = []; for (let k = d2 + 2; k <= 9; k++) w2.push(k);
      const w3 = []; for (let k = 1; k < d2; k++) w3.push(k);
      const w4 = []; for (let k = 1; k <= d2; k++) w4.push(k);
      const w5 = [d2, d2 + 1];
      const wrongs = [w1, w2, w3, w4, w5].map(fmt).filter(s => s !== correct);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '$1$부터 $9$까지의 수 중에서 □ 안에 들어갈 수 있는 수를 모두 구한 것을 고르세요.',
        figure: {
          tool: 'drawDecBoxCardsE141H',
          input: {
            mode: 'box',
            lines: [leftStr + ' < ' + rightStr]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '소수 둘째 자리 숫자가 $' + d2 + '$보다 커야 하므로 □ 안에 들어갈 수 있는 수는 ' + correct + '이다.'
      };
    }
  });

  // 묶음 20 (번호 41, 42) - 2단계
  T.push({
    id: 'w42221',
    name: '표를 보고 오존 농도가 가장 높은 지역 찾기',
    pages: [41, 42],
    level: 2,
    gen(R) {
      const allCities = ['서울', '대전', '대구', '강릉', '울산', '부산', '광주', '인천'];
      const cities = R.sample(allCities, 5);
      const shownCities = cities;
      const base = R.pick([0, 1]); // 0: 0.0xx, 1: 0.1xx
      const nums = R.sample([23, 38, 43, 52, 59, 64, 76, 85, 91], 5);
      const vals = nums.map(n => '0.' + base + n);
      const askMax = R.int(0, 1) === 0;
      let targetIdx = 0;
      for (let i = 1; i < 5; i++) {
        if (askMax ? nums[i] > nums[targetIdx] : nums[i] < nums[targetIdx]) targetIdx = i;
      }
      const correct = shownCities[targetIdx];
      const wrongs = cities.filter(c => c !== correct);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '어느 날 지역별 오존 농도를 나타낸 표입니다. 다섯 지역 중 오존 농도가 가장 ' + (askMax ? '높은' : '낮은') + ' 지역을 고르세요.',
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: {
            mode: 'table',
            headers: ['지역', '오존 농도'],
            rows: [
              [shownCities[0], vals[0]],
              [shownCities[1], vals[1]],
              [shownCities[2], vals[2]],
              [shownCities[3], vals[3]],
              [shownCities[4], vals[4]]
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '다섯 소수의 크기를 비교하면 오존 농도가 가장 ' + (askMax ? '높은' : '낮은') + ' 지역은 $' + vals[targetIdx] + '$인 ' + correct + '이다.'
      };
    }
  });

  // 묶음 21 (번호 43, 44) - 2단계
  T.push({
    id: 'w42222',
    name: '모눈종이를 보고 두 소수의 크기 비교하기',
    pages: [43, 44],
    level: 2,
    gen(R) {
      let cA = R.int(21, 88);
      while (cA % 10 === 0) cA = R.int(21, 88);
      let cB = R.int(21, 88);
      while (cB === cA || cB % 10 === 0) {
        cB = R.int(21, 88);
      }
      const decA = (cA / 100).toFixed(2);
      const decB = (cB / 100).toFixed(2);
      const gt = cA > cB;
      const correct = '$' + decA + ' ' + (gt ? '>' : '<') + ' ' + decB + '$';
      const revA = '0.' + (cA % 10) + Math.floor(cA / 10);
      const revB = '0.' + (cB % 10) + Math.floor(cB / 10);
      const wrongs = [
        '$' + decA + ' ' + (gt ? '<' : '>') + ' ' + decB + '$',
        '$' + decA + ' = ' + decB + '$',
        '$' + revA + (Number(revA) < Number(revB) ? ' > ' : ' < ') + revB + '$',
        '$' + revA + ' = ' + (Number(revB) + 0.01).toFixed(2) + (revA === (Number(revB) + 0.01).toFixed(2) ? '1' : '') + '$',
        '$' + decB + (gt ? ' > ' : ' < ') + decA + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      const colPair = R.pick([['초록', '보라'], ['파랑', '분홍'], ['노랑', '초록']]);
      return {
        question: '모눈종이 전체 크기를 $1$이라고 할 때, 두 소수 $' + decA + '$' + H.josa(decA, '과와') + ' $' + decB + '$의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawGridE141H',
          input: {
            mode: 'compare',
            left: { count: cA, color: colPair[0], label: decA },
            right: { count: cB, color: colPair[1], label: decB }
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '색칠한 칸 수가 $' + cA + '$칸과 $' + cB + '$칸이므로 ' + correct + '이다.'
      };
    }
  });

  // 묶음 22 (번호 45, 46) - 2단계
  T.push({
    id: 'w42223',
    name: '수직선을 보고 두 소수의 크기 비교하기',
    pages: [45, 46],
    level: 2,
    gen(R) {
      const startTenths = R.int(1, 6);
      const startVal = Number((startTenths * 0.1).toFixed(1));
      const midVal = Number(((startTenths + 1) * 0.1).toFixed(1));
      const endVal = Number(((startTenths + 2) * 0.1).toFixed(1));
      const idx1 = R.int(2, 9);
      const idx2 = R.int(12, 18);
      const v1 = (startVal + idx1 * 0.01).toFixed(2);
      const v2 = (startVal + idx2 * 0.01).toFixed(2);
      const swap = R.int(0, 1) === 1;
      const leftStr = swap ? v2 : v1;
      const rightStr = swap ? v1 : v2;
      const op = swap ? '>' : '<';
      const wrongOp = swap ? '<' : '>';
      const correct = '$' + leftStr + ' ' + op + ' ' + rightStr + '$';
      const wrongs = [
        '$' + leftStr + ' ' + wrongOp + ' ' + rightStr + '$',
        '$' + leftStr + ' = ' + rightStr + '$',
        '$' + v1 + ' > ' + v2 + '$',
        '$' + v2 + ' < ' + v1 + '$',
        '$' + v1 + ' = ' + v2 + '$',
        '$' + (Number(v1) + 0.1).toFixed(2) + ' < ' + v1 + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '수직선을 보고 두 소수의 크기를 바르게 비교한 것을 고르세요.',
        figure: {
          tool: 'drawDecLineFlowE142H',
          input: {
            mode: 'numberLine',
            divs: 20,
            labels: [
              { idx: 0, text: String(startVal) },
              { idx: 10, text: String(midVal) },
              { idx: 20, text: String(endVal) }
            ],
            arrows: [
              { idx: idx1, label: v1 },
              { idx: idx2, label: v2 }
            ],
            compare: [leftStr, rightStr]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '수직선에서 오른쪽에 있는 수가 더 크므로 ' + correct + '이다.'
      };
    }
  });

  // 묶음 23 (번호 47, 48) - 4단계
  T.push({
    id: 'w42224',
    name: '0.01의 개수로 소수 크기 비교 대화 완성하기 (4단계)',
    pages: [47, 48],
    level: 4,
    gen(R) {
      const pairs = [
        ['민경', '성재'], ['윤희', '형우'], ['다은', '준서'], ['하은', '태민'], ['소율', '건우']
      ];
      const [n1, n2] = R.pick(pairs);
      const b = R.int(3, 9);
      const a1 = R.int(1, b - 1);
      const a2 = R.int(1, 9);
      const numA = a1 * 10 + a2;
      const decA = '0.' + numA;
      const decB = '0.' + b;
      const ans1 = numA;
      const ans2 = b * 10;
      const correct = '㉠ $' + ans1 + '$, ㉡ $' + ans2 + '$';
      const wrongs = [
        '㉠ $' + ans1 + '$, ㉡ $' + b + '$',
        '㉠ $' + ans2 + '$, ㉡ $' + ans1 + '$',
        '㉠ $' + (ans1 * 10) + '$, ㉡ $' + ans2 + '$',
        '㉠ $' + a1 + '$, ㉡ $' + b + '$',
        '㉠ $' + ans1 + '$, ㉡ $' + (b * 100) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: nm(n1) + H.josa(nm(n1), '과와') + ' ' + nm(n2) + '의 대화를 읽고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecBoxTableE142H',
          input: {
            mode: 'dialogCompare',
            topLeft: decA,
            topRight: decB,
            speakers: [
              {
                name: n1,
                lines: [
                  numA + H.josa(String(numA), '이가') + ' ' + b + '보다 크니까 ' + decA + H.josa(decA, '이가') + ' ' + decB + '보다 큰 소수야.'
                ]
              },
              {
                name: n2,
                lines: [
                  '아니야. ' + decB + H.josa(decB, '이가') + ' ' + decA + '보다 더 큰 소수야.',
                  '왜냐하면 ' + decA + H.josa(decA, '은는') + ' 0.01이 [㉠]개인 수이고',
                  decB + H.josa(decB, '은는') + ' 0.01이 [㉡]개인 수이기 때문이야.'
                ]
              }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + decA + '$는 $0.01$이 $' + ans1 + '$개인 수이고, $' + decB + '=' + decB + '0$이므로 $0.01$이 $' + ans2 + '$개인 수이다.'
      };
    }
  });

  // 묶음 24 - 가로셈 (번호 49, 50, 51, 52) - 1단계
  T.push({
    id: 'w42225',
    name: '소수 한 자리 수의 덧셈 (가로셈)',
    pages: [49, 50, 51, 52],
    level: 1,
    gen(R) {
      const a = R.int(1, 8);
      const b = R.int(1, 9 - a);
      const aStr = '0.' + a;
      const bStr = '0.' + b;
      const ans = Number(((a + b) / 10).toFixed(1));
      return {
        question: '계산을 하세요.',
        figure: {
          tool: 'drawDecDiagramE144H',
          input: {
            mode: 'box',
            lines: [aStr + ' + ' + bStr]
          }
        },
        answer: ans,
        solution: '$' + aStr + ' + ' + bStr + ' = ' + ans + '$이다.'
      };
    }
  });

  // 묶음 24 - 세로셈 (번호 53, 54) - 1단계
  T.push({
    id: 'w42226',
    name: '소수 두 자리 수의 덧셈 (세로셈)',
    pages: [53, 54],
    level: 1,
    gen(R) {
      let a = R.int(12, 89);
      let b = R.int(12, 89);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      if ((a + b) % 10 === 0) b += 1;
      const aStr = (a / 100).toFixed(2);
      const bStr = (b / 100).toFixed(2);
      const ans = Number(((a + b) / 100).toFixed(2));
      return {
        question: '계산을 하세요.',
        figure: {
          tool: 'drawDecVertCalcE142H',
          input: {
            mode: 'vert',
            op: '+',
            a: aStr,
            b: bStr
          }
        },
        answer: ans,
        solution: '소수점의 자리를 맞추어 더하면 $' + aStr + ' + ' + bStr + ' = ' + ans + '$이다.'
      };
    }
  });

  return {
    unit: 'w422',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w422',e)}}
