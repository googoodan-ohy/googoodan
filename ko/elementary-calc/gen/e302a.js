// ---- e302a
if(!CALLS['e302a']){CALLS['e302a']=1;try{
/**
 * drawChuteOpE302a(input) : 위쪽 수에서 깔때기 모양 연산 상자(÷ 등)를 거쳐 아래쪽 빈칸으로 내려가는 세로 연산 도식을 그린다.
 * 필드: { top: number|string, op: string, bot?: number|string }
 * 예시: { "top": 14, "op": "÷ 2", "bot": "□" }
 */
function drawChuteOpE302a(input) {
  const top = input && input.top !== undefined ? String(input.top) : '';
  const op = input && input.op !== undefined ? String(input.op) : '';
  const bot = input && input.bot !== undefined ? String(input.bot) : '□';
  const W = 220, H = 176;
  const isBlank = bot === '□' || bot === '';
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  s += '<text x="74" y="25" text-anchor="middle" font-size="19" font-weight="bold" fill="#1B3A5B">' + top + '</text>';
  s += '<path d="M 60 32 L 64 46 L 44 46 Q 32 46 32 58 L 32 88 Q 32 100 44 100 L 132 100 L 128 114 L 164 114 L 160 100 L 176 100 Q 188 100 188 88 L 188 58 Q 188 46 176 46 L 84 46 L 88 32 Z" fill="#D9F0E9" stroke="none"/>';
  s += '<path d="M 60 32 L 64 46 L 44 46 Q 32 46 32 58 L 32 88 Q 32 100 44 100 L 132 100 L 128 114" fill="none" stroke="#176E5C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
  s += '<path d="M 164 114 L 160 100 L 176 100 Q 188 100 188 88 L 188 58 Q 188 46 176 46 L 84 46 L 88 32" fill="none" stroke="#176E5C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
  s += '<line x1="74" y1="30" x2="74" y2="42" stroke="#ED764B" stroke-width="3" stroke-linecap="round"/>';
  s += '<path d="M 68 37 L 74 44 L 80 37" fill="none" stroke="#ED764B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  s += '<text x="110" y="79" text-anchor="middle" font-size="20" font-weight="bold" fill="#1B3A5B">' + op + '</text>';
  s += '<line x1="146" y1="103" x2="146" y2="115" stroke="#ED764B" stroke-width="3" stroke-linecap="round"/>';
  s += '<path d="M 140 110 L 146 117 L 152 110" fill="none" stroke="#ED764B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  s += '<rect x="116" y="124" width="60" height="36" rx="5" fill="#FFFFFF" stroke="#176E5C" stroke-width="2.2"/>';
  if (!isBlank) {
    s += '<text x="146" y="148" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">' + bot + '</text>';
  }
  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawChuteOpE302a: drawChuteOpE302a
};

REGISTER((function (H) {
  const T = [];

  const ITEMS_69 = [
    ['사과', '빨강'], ['딸기', '빨강'], ['귤', '주황'], ['당근', '주황'],
    ['별', '노랑'], ['구슬', '파랑'], ['농구공', '주황'], ['빵', '노랑'],
    ['쿠키', '주황'], ['아이스크림', '분홍'], ['연필', '초록'], ['물고기', '파랑'],
    ['공깃돌', '보라'], ['송편', '초록'], ['떡', '분홍'], ['오이', '초록']
  ];

  function makeRelType(id, name, pages, dans) {
    T.push({
      id: id,
      name: name,
      pages: pages,
      level: 1,
      gen(R) {
        const d = R.pick(dans);
        const q = R.int(1, 9);
        const a = d * q;
        const askPair = R.int(0, 1) === 0;
        if (askPair) {
          const wrongs = [];
          for (const dq of [1, -1, 2, -2, 3, -3]) {
            const wq = q + dq;
            if (wq >= 1 && wq <= 9) wrongs.push('㉠ ' + wq + ', ㉡ ' + wq);
          }
          for (const [w1, w2] of [[q, d], [d, q], [q + 1 <= 9 ? q + 1 : q - 1, q], [q, q + 1 <= 9 ? q + 1 : q - 1], [a, q]]) {
            if (w1 !== q || w2 !== q) wrongs.push('㉠ ' + w1 + ', ㉡ ' + w2);
          }
          const ch = H.choices(R, '㉠ ' + q + ', ㉡ ' + q, wrongs);
          return {
            question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
            figure: {
              tool: 'drawDivDiagramE70H',
              input: {
                mode: 'eqLines',
                lines: [d + ' × [㉠] = ' + a + '  ↔  ' + a + ' ÷ ' + d + ' = [㉡]']
              }
            },
            choices: ch.choices,
            answer: ch.answer,
            solution: '$' + d + '$의 단 곱셈구구에서 $' + d + '\\times' + q + '=' + a + '$이므로 $' + a + '\\div' + d + '=' + q + '$이다. 따라서 ㉠과 ㉡에 알맞은 수는 모두 $' + q + '$이다.'
          };
        } else {
          return {
            question: '곱셈구구를 이용하여 □ 안에 공통으로 들어갈 수를 쓰세요.',
            figure: {
              tool: 'drawDivDiagramE70H',
              input: {
                mode: 'eqLines',
                lines: [d + ' × [□] = ' + a + '  ↔  ' + a + ' ÷ ' + d + ' = [□]']
              }
            },
            answer: q,
            solution: '$' + d + '\\times' + q + '=' + a + '$이므로 $' + a + '\\div' + d + '=' + q + '$이다. 따라서 □ 안에 공통으로 들어갈 수는 $' + q + '$이다.'
          };
        }
      }
    });
  }

  function makeChuteType(id, name, pages, dans) {
    T.push({
      id: id,
      name: name,
      pages: pages,
      level: 1,
      gen(R) {
        const d = R.pick(dans);
        const q = R.int(1, 9);
        const a = d * q;
        return {
          question: '그림을 보고 □ 안에 알맞은 수를 쓰세요.',
          figure: {
            tool: 'drawChuteOpE302a',
            input: {
              top: a,
              op: '÷ ' + d,
              bot: '□'
            }
          },
          answer: q,
          solution: '$' + d + '\\times' + q + '=' + a + '$이므로 $' + a + '\\div' + d + '=' + q + '$이다.'
        };
      }
    });
  }

  // 1. p1: 곱셈구구로 나눗셈의 몫 구하기 - 2의 단, 5의 단 (곱셈과 나눗셈의 관계)
  makeRelType('e302a01', '곱셈구구로 나눗셈의 몫 구하기 - 2의 단, 5의 단 (곱셈식과 나눗셈식)', [1], [2, 5]);

  // 2. p2: 곱셈구구로 나눗셈의 몫 구하기 - 2의 단, 5의 단 (연산 상자)
  makeChuteType('e302a02', '곱셈구구로 나눗셈의 몫 구하기 - 2의 단, 5의 단 (나눗셈 상자)', [2], [2, 5]);

  // 3. p3: 곱셈구구로 나눗셈의 몫 구하기 - 3의 단, 4의 단 (곱셈과 나눗셈의 관계)
  makeRelType('e302a03', '곱셈구구로 나눗셈의 몫 구하기 - 3의 단, 4의 단 (곱셈식과 나눗셈식)', [3], [3, 4]);

  // 4. p4: 곱셈구구로 나눗셈의 몫 구하기 - 3의 단, 4의 단 (연산 상자)
  makeChuteType('e302a04', '곱셈구구로 나눗셈의 몫 구하기 - 3의 단, 4의 단 (나눗셈 상자)', [4], [3, 4]);

  // 5. p5: 곱셈구구로 나눗셈의 몫 구하기 - 6의 단, 7의 단 (곱셈과 나눗셈의 관계)
  makeRelType('e302a05', '곱셈구구로 나눗셈의 몫 구하기 - 6의 단, 7의 단 (곱셈식과 나눗셈식)', [5], [6, 7]);

  // 6. p6: 곱셈구구로 나눗셈의 몫 구하기 - 6의 단, 7의 단 (연산 상자)
  makeChuteType('e302a06', '곱셈구구로 나눗셈의 몫 구하기 - 6의 단, 7의 단 (나눗셈 상자)', [6], [6, 7]);

  // 7. p7: 곱셈구구로 나눗셈의 몫 구하기 - 8의 단, 9의 단 (곱셈과 나눗셈의 관계)
  makeRelType('e302a07', '곱셈구구로 나눗셈의 몫 구하기 - 8의 단, 9의 단 (곱셈식과 나눗셈식)', [7], [8, 9]);

  // 8. p8: 곱셈구구로 나눗셈의 몫 구하기 - 8의 단, 9의 단 (연산 상자)
  makeChuteType('e302a08', '곱셈구구로 나눗셈의 몫 구하기 - 8의 단, 9의 단 (나눗셈 상자)', [8], [8, 9]);

  // 9. p9, p11: 곱셈구구로 나눗셈의 몫 구하기 종합 (나눗셈의 몫 구하기)
  T.push({
    id: 'e302a09',
    name: '곱셈구구로 나눗셈의 몫 구하기 종합 - 나눗셈의 몫 구하기',
    pages: [9, 11],
    level: 2,
    gen(R) {
      const d = R.int(2, 9);
      const q = R.int(2, 9);
      const a = d * q;
      const [kind, color] = R.pick(ITEMS_69);
      return {
        question: '나눗셈의 몫을 구하세요.\n$' + a + '\\div' + d + '$',
        figure: {
          tool: 'drawDivItemsE69H',
          input: {
            mode: 'grid',
            kind: kind,
            color: color,
            rows: 2,
            cols: Math.ceil(a / 2),
            total: a,
            boxed: true,
            eq: a + ' ÷ ' + d + ' = [□]'
          }
        },
        answer: q,
        solution: '$' + d + '\\times' + q + '=' + a + '$이므로 $' + a + '\\div' + d + '$의 몫은 $' + q + '$이다.'
      };
    }
  });

  // 10. p10: 곱셈구구로 나눗셈의 몫 구하기 종합 - 이어 나누기
  const CHAIN_POOL = [];
  for (let d1 = 2; d1 <= 9; d1++) {
    for (let d2 = 2; d2 <= 4; d2++) {
      for (let q2 = 2; q2 <= 4; q2++) {
        const q1 = d2 * q2;
        if (q1 <= 9) {
          const start = d1 * q1;
          if (start >= 16 && start <= 72) {
            CHAIN_POOL.push([start, d1, q1, d2, q2]);
          }
        }
      }
    }
  }

  T.push({
    id: 'e302a10',
    name: '곱셈구구로 나눗셈의 몫 구하기 종합 - 이어 나누기',
    pages: [10],
    level: 2,
    gen(R) {
      const [start, d1, q1, d2, q2] = R.pick(CHAIN_POOL);
      const wrongs = [
        '㉠ ' + q1 + ', ㉡ ' + (q2 + 1),
        '㉠ ' + q1 + ', ㉡ ' + (q2 > 1 ? q2 - 1 : q2 + 2),
        '㉠ ' + (q1 + 1) + ', ㉡ ' + q2,
        '㉠ ' + (q1 - 1) + ', ㉡ ' + q2,
        '㉠ ' + q2 + ', ㉡ ' + q1,
        '㉠ ' + (q1 + d2) + ', ㉡ ' + (q2 + 1)
      ];
      const ch = H.choices(R, '㉠ ' + q1 + ', ㉡ ' + q2, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDivFlowMatchE71H',
          input: {
            mode: 'arcFlow',
            start: start,
            steps: [
              { op: '÷ ' + d1, val: '㉠' },
              { op: '÷ ' + d2, val: '㉡' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + start + '\\div' + d1 + '=' + q1 + '$이므로 ㉠은 $' + q1 + '$이고, $' + q1 + '\\div' + d2 + '=' + q2 + '$이므로 ㉡은 $' + q2 + '$이다.'
      };
    }
  });

  // 11. p12: 곱셈구구로 나눗셈의 몫 구하기 종합 - 몫의 크기 비교
  T.push({
    id: 'e302a11',
    name: '곱셈구구로 나눗셈의 몫 구하기 종합 - 나눗셈의 몫의 크기 비교',
    pages: [12],
    level: 2,
    gen(R) {
      const rel = R.pick(['>', '=', '<']);
      let d1 = R.int(2, 9), d2 = R.int(2, 9);
      if (d1 === d2) d2 = d1 < 9 ? d1 + 1 : d1 - 1;
      let q1, q2;
      if (rel === '=') {
        q1 = R.int(2, 9);
        q2 = q1;
      } else if (rel === '>') {
        q1 = R.int(3, 9);
        q2 = R.int(2, q1 - 1);
      } else {
        q2 = R.int(3, 9);
        q1 = R.int(2, q2 - 1);
      }
      const a1 = d1 * q1;
      const a2 = d2 * q2;
      const correct = '㉠ ' + q1 + ', ㉡ ' + rel + ', ㉢ ' + q2;
      const otherSigns = ['>', '=', '<'].filter(s => s !== rel);
      const q1w = q1 < 9 ? q1 + 1 : q1 - 1;
      const q2w = q2 < 9 ? q2 + 1 : q2 - 1;
      const wrongs = [
        '㉠ ' + q1 + ', ㉡ ' + otherSigns[0] + ', ㉢ ' + q2,
        '㉠ ' + q1 + ', ㉡ ' + otherSigns[1] + ', ㉢ ' + q2,
        '㉠ ' + q1w + ', ㉡ ' + rel + ', ㉢ ' + q2,
        '㉠ ' + q1 + ', ㉡ ' + rel + ', ㉢ ' + q2w,
        '㉠ ' + q1w + ', ㉡ ' + otherSigns[0] + ', ㉢ ' + q2w
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 나눗셈의 몫 ㉠, ㉢과 두 몫을 비교하는 기호 ㉡을 차례로 바르게 짝 지은 것을 고르세요.\n$' + a1 + '\\div' + d1 + '=$ ㉠,   $' + a2 + '\\div' + d2 + '=$ ㉢',
        figure: {
          tool: 'drawMulDiagramE48H',
          input: {
            mode: 'compareCircle',
            left: a1 + ' ÷ ' + d1,
            right: a2 + ' ÷ ' + d2,
            blank: '㉡'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a1 + '\\div' + d1 + '=' + q1 + '$, $' + a2 + '\\div' + d2 + '=' + q2 + '$이므로 $' + q1 + rel + q2 + '$이다. 따라서 ㉠은 $' + q1 + '$, ㉡은 $' + rel + '$, ㉢은 $' + q2 + '$이다.'
      };
    }
  });

  return {
    unit: 'e302a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e302a',e)}}
