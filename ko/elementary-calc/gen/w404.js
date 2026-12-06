// ---- w404
if(!CALLS['w404']){CALLS['w404']=1;try{
REGISTER((function (H) {
  const T = [];

  const D_KO = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  function read4(n) {
    let s = '';
    const d3 = Math.floor(n / 1000);
    const d2 = Math.floor((n % 1000) / 100);
    const d1 = Math.floor((n % 100) / 10);
    const d0 = n % 10;
    if (d3) s += (d3 === 1 ? '' : D_KO[d3]) + '천';
    if (d2) s += (d2 === 1 ? '' : D_KO[d2]) + '백';
    if (d1) s += (d1 === 1 ? '' : D_KO[d1]) + '십';
    if (d0) s += D_KO[d0];
    return s;
  }

  // 묶음 1: 번호 1, 2 (3단계) - 자릿값 계단 타일로 두 수 크기 비교하기
  T.push({
    id: 'w40401',
    name: '자릿값 타일을 보고 두 수의 크기 비교하기',
    pages: [1, 2],
    level: 3,
    gen(R) {
      const d5 = R.int(2, 9);
      const d4 = R.int(1, 9);
      const [l3, r3] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
      const l2 = R.int(1, 9);
      const r2 = R.pick([l2, R.int(1, 9)]);

      const leftVal = d5 * 100000 + d4 * 10000 + l3 * 1000 + l2 * 100;
      const rightVal = d5 * 100000 + d4 * 10000 + r3 * 1000 + r2 * 100;
      const sign = leftVal > rightVal ? '>' : '<';
      const oppSign = leftVal > rightVal ? '<' : '>';

      const leftTiles = [
        String(d5 * 100000),
        String(d4 * 10000),
        String(l3 * 1000),
        String(l2 * 100)
      ];
      const rightTiles = [
        String(d5 * 100000),
        String(d4 * 10000),
        String(r3 * 1000),
        String(r2 * 100)
      ];

      const figure = {
        tool: 'drawCompareBoxE111H',
        input: {
          mode: 'placeTiles',
          left: leftTiles,
          right: rightTiles,
          footer: ['[㉠]', '(㉡)', '[㉢]']
        }
      };

      const wrongL1 = d5 * 100000 + d4 * 10000 + l3 * 1000 + l2 * 10;
      const wrongR1 = d5 * 100000 + d4 * 10000 + r3 * 1000 + r2 * 10;
      const wrongL2 = d5 * 10000 + d4 * 1000 + l3 * 100 + l2 * 10;
      const wrongR2 = d5 * 10000 + d4 * 1000 + r3 * 100 + r2 * 10;

      const correct = `$${leftVal}$, $${sign}$, $${rightVal}$`;
      const wrongs = [
        `$${leftVal}$, $${oppSign}$, $${rightVal}$`,
        `$${rightVal}$, $${sign}$, $${leftVal}$`,
        `$${wrongL1}$, $${sign}$, $${wrongR1}$`,
        `$${wrongL1}$, $${oppSign}$, $${wrongR1}$`,
        `$${wrongL2}$, $${sign}$, $${wrongR2}$`
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '두 수의 크기를 비교하여 ㉠, ㉡, ㉢에 알맞은 수나 기호를 차례로 짝 지은 것을 고르세요.';
      const solution = `왼쪽 수는 $${leftVal}$이고 오른쪽 수는 $${rightVal}$이다. 천의 자리 숫자를 비교하면 $${l3} ${sign} ${r3}$이므로 $${leftVal} ${sign} ${rightVal}$이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 2: 번호 3, 4 (2단계) - 자리 수가 다른 두 큰 수의 크기 비교
  T.push({
    id: 'w40402',
    name: '자리 수가 다른 큰 수의 크기 비교하기',
    pages: [3, 4],
    level: 2,
    gen(R) {
      const lenSmall = R.pick([6, 7]);
      const lenLarge = lenSmall + 1;

      const makeNum = (len, firstMin, firstMax) => {
        let s = String(R.int(firstMin, firstMax));
        for (let i = 1; i < len; i++) {
          s += String(R.int(0, 9));
        }
        return Number(s);
      };

      const smallNum = makeNum(lenSmall, 5, 9);
      const largeNum = makeNum(lenLarge, 1, 4);

      const swap = R.int(0, 1) === 1;
      const A = swap ? largeNum : smallNum;
      const B = swap ? smallNum : largeNum;
      const sign = A > B ? '>' : '<';
      const oppSign = A > B ? '<' : '>';

      const figure = {
        tool: 'drawTextBoxE112H',
        input: {
          mode: 'compare',
          expr: `${A} (㉠) ${B}`
        }
      };

      const altSmall = smallNum + R.pick([100, 1000, 10000]);
      const altLarge = largeNum + R.pick([1000, 10000, 100000]);

      const correct = `$${A} ${sign} ${B}$`;
      const wrongs = [
        `$${A} ${oppSign} ${B}$`,
        `$${A} = ${B}$`,
        `$${B} ${sign} ${A}$`,
        `$${smallNum} > ${altLarge}$`,
        `$${altSmall} > ${largeNum}$`
      ];

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '두 수의 크기를 바르게 비교한 것을 고르세요.';
      const solution = `$${A}$${H.josa(A, '은는')} ${swap ? lenLarge : lenSmall}자리 수이고, $${B}$${H.josa(B, '은는')} ${swap ? lenSmall : lenLarge}자리 수이므로 자리 수가 더 많은 $${largeNum}$${H.josa(largeNum, '이가')} 더 크다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 3: 번호 5, 6 (3단계) - 세 큰 수의 크기를 비교하여 가장 큰(작은) 수 찾기
  T.push({
    id: 'w40403',
    name: '여러 큰 수의 크기 비교하기',
    pages: [5, 6],
    level: 3,
    gen(R) {
      const is11 = R.int(0, 1) === 0;
      const prefix = R.int(21, 89);
      const midA = R.int(1, 7);
      const midB = midA + 1;
      const sub1 = R.int(1, 4);
      const sub2 = R.int(5, 9);

      const tailLen = is11 ? 7 : 10;
      const makeTail = (len, endZero) => {
        let s = '';
        const fillLen = endZero ? len - 2 : len;
        for (let i = 0; i < fillLen; i++) s += String(R.int(1, 9));
        if (endZero) s += '00';
        return s;
      };

      let num1, num2, num3;
      const type = R.int(0, 1);
      if (type === 0) {
        // 높은 자리 하나만 더 크고, 나머지 하나는 자리 수가 한 자리 적음 (문항 5 스타일)
        num1 = `${prefix}0${sub2}${makeTail(tailLen, true)}`;
        num2 = `${prefix}${midA}0${makeTail(tailLen - 1, false)}`;
        num3 = `${prefix}0${sub1}${makeTail(tailLen, true)}`;
      } else {
        // 세 수의 자리 수가 모두 같음 (문항 6 스타일)
        num1 = `${prefix}${midA}${sub1}${makeTail(tailLen, false)}`;
        num2 = `${prefix}${midA}${sub2}${makeTail(tailLen, false)}`;
        num3 = `${prefix}${midB}${R.int(1, 9)}${makeTail(tailLen, false)}`;
      }

      const pool = R.shuffle([num1, num2, num3]);
      const labels = ['가', '나', '다', '라', '마'];
      const extra1 = `${prefix}${midB + 1}${R.int(1, 9)}${makeTail(tailLen - 1, false)}`;
      const extra2 = `${prefix}0${R.int(1, 9)}${makeTail(tailLen, false)}`;

      const askMax = R.int(0, 1) === 0;
      const items3 = [
        { label: '가.', text: pool[0] },
        { label: '나.', text: pool[1] },
        { label: '다.', text: pool[2] }
      ];

      const figure = {
        tool: 'drawTextBoxE112H',
        input: {
          mode: 'labeled',
          items: items3
        }
      };

      const bigIdx = pool.reduce((best, cur, i) => (BigInt(cur) > BigInt(pool[best]) ? i : best), 0);
      const smallIdx = pool.reduce((best, cur, i) => (BigInt(cur) < BigInt(pool[best]) ? i : best), 0);
      const ansIdx = askMax ? bigIdx : smallIdx;
      const ansNum = pool[ansIdx];

      const correct = `${labels[ansIdx]} ($${ansNum}$)`;
      const wrongs = [];
      for (let i = 0; i < 3; i++) {
        if (i !== ansIdx) wrongs.push(`${labels[i]} ($${pool[i]}$)`);
      }
      wrongs.push(`가 ($${extra1}$)`);
      wrongs.push(`나 ($${extra2}$)`);
      wrongs.push(`다 ($${extra1}$)`);

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = `세 수 중에서 가장 ${askMax ? '큰' : '작은'} 수를 고르세요.`;
      const solution = `세 수의 자리 수와 높은 자리의 숫자를 차례로 비교하면 가장 ${askMax ? '큰' : '작은'} 수는 ${labels[ansIdx]}인 $${ansNum}$이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 4: 번호 7, 8 (3단계) - 여러 가지로 나타낸 큰 수의 크기 순서 나열하기
  T.push({
    id: 'w40404',
    name: '여러 가지로 나타낸 큰 수의 크기 비교하기',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const modeJo = R.int(0, 1) === 1;
      const asc = R.int(0, 1) === 0;

      let textA, textB, textC, valA, valB, valC;

      if (!modeJo) {
        // 억 단위 (문항 7 스타일)
        const eokBase = R.int(5, 9) * 100;
        const eok1 = eokBase + R.int(21, 89); // 예: 743억
        const eok2 = R.int(1001, 1009); // 예: 1002억
        const eok3 = eokBase + R.int(11, 19); // 예: 718억
        const man1 = R.int(1000, 9999);
        const il1 = R.int(1000, 9999);
        const man2 = R.int(2, 9);
        const man3 = R.int(1000, 9999);

        const raw = [
          {
            val: BigInt(eok1) * 100000000n + BigInt(man1) * 10000n + BigInt(il1),
            text: `${eok1}${man1}${il1}`
          },
          {
            val: BigInt(eok2) * 100000000n + BigInt(man2) * 10000n,
            text: `${read4(eok2)}억 ${D_KO[man2]}만`
          },
          {
            val: BigInt(eok3) * 100000000n + BigInt(man3) * 10000n,
            text: `1억이 ${eok3}개, 1만이 ${man3}개`
          }
        ];
        valA = raw[0].val; textA = raw[0].text;
        valB = raw[1].val; textB = raw[1].text;
        valC = raw[2].val; textC = raw[2].text;
      } else {
        // 조 단위 (문항 8 스타일)
        const joBase = R.int(4, 8) * 100;
        const jo1 = joBase + R.int(11, 29); // 예: 821조
        const jo2 = joBase + R.int(31, 49); // 예: 836조
        const eok1 = R.int(1000, 9999);
        const eok2 = R.int(1, 8) * 100;
        const eok3 = eok2 + R.int(11, 99);

        const raw = [
          {
            val: BigInt(jo1) * 1000000000000n + BigInt(eok1) * 100000000n,
            text: `${jo1}${eok1}00000000`
          },
          {
            val: BigInt(jo2) * 1000000000000n + BigInt(eok2) * 100000000n,
            text: `${read4(jo2)}조 ${read4(eok2)}억`
          },
          {
            val: BigInt(jo2) * 1000000000000n + BigInt(eok3) * 100000000n,
            text: `1조가 ${jo2}개, 1억이 ${eok3}개인 수`
          }
        ];
        valA = raw[0].val; textA = raw[0].text;
        valB = raw[1].val; textB = raw[1].text;
        valC = raw[2].val; textC = raw[2].text;
      }

      const entries = R.shuffle([
        { val: valA, text: textA },
        { val: valB, text: textB },
        { val: valC, text: textC }
      ]);

      const syms = ['㉠', '㉡', '㉢'];
      const tagged = entries.map((e, i) => ({ sym: syms[i], val: e.val, text: e.text }));

      const figure = {
        tool: 'drawCompareBoxE111H',
        input: {
          mode: 'box',
          align: 'left',
          borderStyle: 'solid',
          lines: tagged.map(t => `${t.sym} ${t.text}`)
        }
      };

      const sorted = tagged.slice().sort((a, b) => {
        if (a.val === b.val) return 0;
        return asc ? (a.val < b.val ? -1 : 1) : (a.val > b.val ? -1 : 1);
      });

      const correct = `${sorted[0].sym}, ${sorted[1].sym}, ${sorted[2].sym}`;
      const allPerms = [
        '㉠, ㉡, ㉢',
        '㉠, ㉢, ㉡',
        '㉡, ㉠, ㉢',
        '㉡, ㉢, ㉠',
        '㉢, ㉠, ㉡',
        '㉢, ㉡, ㉠'
      ];
      const wrongs = allPerms.filter(p => p !== correct);

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = `${asc ? '작은' : '큰'} 수부터 차례로 기호를 나열한 것을 고르세요.`;
      const solution = `세 수를 숫자로 나타내어 비교하면 ${asc ? '작은' : '큰'} 수부터 차례로 ${correct}이다.`;

      return { question, figure, choices, answer, solution };
    }
  });

  // 묶음 5: 번호 9, 10 (2단계) - 실생활에서 큰 수의 크기 비교하기
  T.push({
    id: 'w40405',
    name: '실생활에서 두 수의 크기 비교하기',
    pages: [9, 10],
    level: 2,
    gen(R) {
      const mode = R.int(0, 1);

      if (mode === 0) {
        // 저금액 비교 (문항 9 스타일)
        const names = R.sample(['한별', '지혜', '민수', '수아', '도윤', '하은', '서준', '유진'], 2);
        const head = R.int(3, 9) * 10 + R.int(1, 9); // 31~99
        const [mid1, mid2] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
        const tail = R.int(1, 9) * 10;

        const val1 = head * 1000 + mid1 * 100 + tail;
        const val2 = head * 1000 + mid2 * 100 + tail;

        const askMore = R.int(0, 1) === 0;
        const figure = {
          tool: 'drawCompareBoxE111H',
          input: {
            mode: 'box',
            align: 'left',
            borderStyle: 'rounded',
            lines: [
              `• ${names[0]}: ${val1}원`,
              `• ${names[1]}: ${val2}원`
            ]
          }
        };

        const ansVal = askMore ? Math.max(val1, val2) : Math.min(val1, val2);
        const question = `${names[0]}${H.josa(names[0], '은는')} $${val1}$원을 저금하였고, ${names[1]}${H.josa(names[1], '은는')} $${val2}$원을 저금하였습니다. 더 ${askMore ? '많이' : '적게'} 저금한 금액은 얼마인지 쓰세요.`;
        const solution = `$${val1}$과 $${val2}$의 백의 자리 숫자를 비교하면 더 ${askMore ? '큰' : '작은'} 수는 $${ansVal}$이므로 더 ${askMore ? '많이' : '적게'} 저금한 금액은 $${ansVal}$원이다.`;

        return { question, figure, answer: ansVal, solution };
      } else {
        // 물건 가격 비교 (문항 10 스타일)
        const items = R.sample([
          '노트북', '에어컨', '냉장고', '텔레비전', '세탁기', '안마의자', '건조기', '컴퓨터'
        ], 2);
        const man1 = R.int(11, 29);
        let man2 = R.int(11, 29);
        while (man2 === man1) man2 = R.int(11, 29);

        const cheon1 = R.int(1, 9);
        const cheon2 = R.int(1, 9);
        const val1 = man1 * 100000 + cheon1 * 10000;
        const val2 = man2 * 100000 + cheon2 * 10000;

        const askExpensive = R.int(0, 1) === 0;
        const figure = {
          tool: 'drawCompareBoxE111H',
          input: {
            mode: 'box',
            align: 'left',
            borderStyle: 'rounded',
            lines: [
              `• ${items[0]}: ${val1}원`,
              `• ${items[1]}: ${val2}원`
            ]
          }
        };

        const ansVal = askExpensive ? Math.max(val1, val2) : Math.min(val1, val2);
        const question = `${items[0]}${H.josa(items[0], '과와')} ${items[1]}의 가격을 나타낸 것입니다. 값이 더 ${askExpensive ? '비싼' : '싼'} 물건의 가격은 얼마인지 쓰세요.`;
        const solution = `$${val1}$과 $${val2}$을 비교하면 더 ${askExpensive ? '큰' : '작은'} 수는 $${ansVal}$이므로 값이 더 ${askExpensive ? '비싼' : '싼'} 물건의 가격은 $${ansVal}$원이다.`;

        return { question, figure, answer: ansVal, solution };
      }
    }
  });

  return {
    unit: 'w404',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w404',e)}}
