// ---- w209
if(!CALLS['w209']){CALLS['w209']=1;try{
REGISTER((function (H) {
  const T = [];

  const KOR_DIGIT = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  function read4D(n) {
    const th = Math.floor(n / 1000);
    const hu = Math.floor((n % 1000) / 100);
    const te = Math.floor((n % 100) / 10);
    const on = n % 10;
    let s = '';
    if (th > 0) s += (th === 1 ? '' : KOR_DIGIT[th]) + '천';
    if (hu > 0) s += (hu === 1 ? '' : KOR_DIGIT[hu]) + '백';
    if (te > 0) s += (te === 1 ? '' : KOR_DIGIT[te]) + '십';
    if (on > 0) s += KOR_DIGIT[on];
    return s;
  }

  // 묶음 1 (문항 1)
  T.push({
    id: 'w20901',
    name: '백 모형으로 천 알아보기',
    pages: [1],
    level: 3,
    gen(R) {
      const k = R.int(1, 5);
      const hCnt = k * 10;
      const val = k * 1000;
      const askType = R.int(1, 3);
      let subText, subText2, question, cor, wrongs, solution;
      if (askType === 1) {
        subText = '100이 ㉠개';
        subText2 = `1000이 ㉡개 → ${val}`;
        question = `수 모형을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
        cor = `$${hCnt}$, $${k}$`;
        wrongs = [
          `$${k}$, $${hCnt}$`,
          `$${hCnt}$, $${val}$`,
          `$10$, $${k + 1}$`,
          `$${hCnt + 10}$, $${k}$`,
          `$${k * 100}$, $${k}$`
        ];
        solution = `백 모형 $${hCnt}$개는 천 모형 $${k}$개와 같으므로 ㉠은 $${hCnt}$, ㉡은 $${k}$이다.`;
      } else if (askType === 2) {
        subText = `100이 ${hCnt}개`;
        subText2 = '1000이 ㉠개 → ㉡';
        question = `수 모형을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
        cor = `$${k}$, $${val}$`;
        wrongs = [
          `$${hCnt}$, $${val}$`,
          `$${k}$, $${k * 100}$`,
          `$${k + 1}$, $${(k + 1) * 1000}$`,
          `$10$, $${val}$`,
          `$${k}$, $${hCnt}$`
        ];
        solution = `$100$이 $${hCnt}$개이면 $1000$이 $${k}$개이므로 나타내는 수는 $${val}$이다.`;
      } else {
        subText = '100이 ㉠개';
        subText2 = `1000이 ${k}개 → ㉡`;
        question = `수 모형을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
        cor = `$${hCnt}$, $${val}$`;
        wrongs = [
          `$${k}$, $${val}$`,
          `$${hCnt}$, $${k * 100}$`,
          `$${k}$, $${k * 100}$`,
          `$${hCnt + 10}$, $${val}$`,
          `$100$, $${val}$`
        ];
        solution = `$100$이 $${hCnt}$개이면 $1000$이 $${k}$개이므로 ㉠은 $${hCnt}$, ㉡은 $${val}$이다.`;
      }
      const { choices, answer } = H.choices(R, cor, wrongs);
      return {
        question,
        figure: {
          tool: 'drawBaseTenAndCoinsE43H',
          input: {
            mode: 'hundredsToThousand',
            count: 10,
            count2: 1,
            subText,
            subText2
          }
        },
        choices,
        answer,
        solution
      };
    }
  });

  // 묶음 2 (문항 2)
  T.push({
    id: 'w20902',
    name: '999보다 1만큼 더 큰 수와 수직선',
    pages: [2],
    level: 2,
    gen(R) {
      const step = R.pick([1, 10, 100]);
      const start = 1000 - 10 * step;
      const ticks = [];
      for (let i = 0; i < 10; i++) ticks.push(start + i * step);
      ticks.push('□');
      const prev = 1000 - step;
      const question = `수직선을 보고 ${H.m(prev)}보다 ${H.m(step)}만큼 더 큰 수를 구해 □ 안에 알맞은 수를 쓰세요.`;
      const answer = 1000;
      const solution = `$${prev}$보다 $${step}$만큼 더 큰 수는 $1000$이다.`;
      return {
        question,
        figure: {
          tool: 'drawNumberLineAndMatchE43H',
          input: { mode: 'numberLine', ticks }
        },
        answer,
        solution
      };
    }
  });

  // 묶음 3 (문항 3, 4)
  T.push({
    id: 'w20903',
    name: '수직선에서 1000까지의 수 찾기',
    pages: [3, 4],
    level: 2,
    gen(R) {
      const step = R.pick([1, 10, 100]);
      const len = R.pick([5, 6]);
      const start = 1000 - len * step;
      const blankIdx = R.int(1, len - 2);
      const ticks = [];
      for (let i = 0; i <= len; i++) {
        if (i === blankIdx) ticks.push('㉠');
        else if (i === len) ticks.push('㉡');
        else ticks.push(start + i * step);
      }
      const valA = start + blankIdx * step;
      const valB = 1000;
      const cor = `$${valA}$, $${valB}$`;
      const wrongs = [
        `$${valA - step}$, $${valB}$`,
        `$${valA + step}$, $${valB}$`,
        `$${valA}$, $${valB - step}$`,
        `$${valB}$, $${valA}$`,
        `$${valA + 2 * step}$, $${valB}$`
      ];
      const { choices, answer } = H.choices(R, cor, wrongs);
      return {
        question: `수직선을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawNumberLineAndMatchE43H',
          input: { mode: 'numberLine', ticks }
        },
        choices,
        answer,
        solution: `수직선의 눈금 한 칸은 $${step}$이므로 ㉠은 $${valA}$, ㉡은 $${valB}$이다.`
      };
    }
  });

  // 묶음 4 (문항 5, 6)
  T.push({
    id: 'w20904',
    name: '1000이 되는 수 찾기',
    pages: [5, 6],
    level: 3,
    gen(R) {
      const a = R.pick([100, 200, 300, 400, 500, 600, 700, 800, 900, 910, 920, 930, 940, 950, 960, 970, 980, 990]);
      const ans = 1000 - a;
      const color = R.pick(['분홍', '초록', '노랑', '파랑']);
      return {
        question: `□ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawDiagramBoxE31H',
          input: {
            mode: 'textBox',
            color,
            lines: [`${a}보다 □만큼 더 큰 수는 1000입니다.`]
          }
        },
        answer: ans,
        solution: `$${a}$보다 $${ans}$만큼 더 큰 수는 $1000$이다.`
      };
    }
  });

  // 묶음 5 (문항 7, 8)
  T.push({
    id: 'w20905',
    name: '그림을 보고 1000 만들기',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const cnt = R.int(1, 9);
      const useCoins = R.int(0, 1) === 1;
      const ans = (10 - cnt) * 100;
      const figure = useCoins
        ? {
            tool: 'drawBaseTenAndCoinsE43H',
            input: { mode: 'coins', c100: cnt, c10: 0 }
          }
        : {
            tool: 'drawBlocksCountE31H',
            input: {
              mode: 'hundredsRow',
              hundreds: cnt,
              color: R.pick(['파랑', '초록', '분홍'])
            }
          };
      return {
        question: `그림이 나타내는 수보다 얼마만큼 더 큰 수가 $1000$인지 구하세요.`,
        figure,
        answer: ans,
        solution: `그림이 나타내는 수는 $${cnt * 100}$이므로 $1000$이 되려면 $${ans}$만큼 더 커야 한다.`
      };
    }
  });

  // 묶음 6 (문항 9)
  T.push({
    id: 'w20906',
    name: '천 모형으로 몇천 알아보기 (1)',
    pages: [9],
    level: 2,
    gen(R) {
      const k = R.int(2, 9);
      const val = k * 1000;
      const cor = `$${k}$, $${val}$`;
      const wrongs = [
        `$${k}$, $${k * 100}$`,
        `$${val}$, $${k}$`,
        `$${k + 1 === 10 ? k - 1 : k + 1}$, $${val}$`,
        `$${k}$, $${(k === 9 ? 8 : k + 1) * 1000}$`,
        `$${k * 10}$, $${val}$`
      ];
      const { choices, answer } = H.choices(R, cor, wrongs);
      return {
        question: `수 모형을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawBaseTenAndCoinsE43H',
          input: {
            mode: 'thousandModels',
            count: k,
            boxed: true,
            subText: '1000이 ㉠개',
            bottomText: '수 모형이 나타내는 수는 ㉡입니다.'
          }
        },
        choices,
        answer,
        solution: `천 모형이 $${k}$개이므로 $1000$이 $${k}$개이고, 나타내는 수는 $${val}$이다.`
      };
    }
  });

  // 묶음 7 (문항 10)
  T.push({
    id: 'w20907',
    name: '천 모형으로 몇천 알아보기 (2)',
    pages: [10],
    level: 3,
    gen(R) {
      const k = R.int(2, 9);
      const val = k * 1000;
      const askCount = R.int(0, 1) === 0;
      const bottomText = askCount
        ? `1000이 □개이면 ${val}입니다.`
        : `1000이 ${k}개이면 □입니다.`;
      const answer = askCount ? k : val;
      return {
        question: `수 모형을 보고 □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawBaseTenAndCoinsE43H',
          input: {
            mode: 'thousandModels',
            count: k,
            boxed: false,
            bottomText
          }
        },
        answer,
        solution: `$1000$이 $${k}$개이면 $${val}$이다.`
      };
    }
  });

  // 묶음 8 (문항 11, 12)
  T.push({
    id: 'w20908',
    name: '1000의 개수로 몇천 알아보기',
    pages: [11, 12],
    level: 2,
    gen(R) {
      const k = R.int(2, 9);
      const val = k * 1000;
      const askCount = R.int(0, 1) === 0;
      const text = askCount
        ? `1000이 □개이면 ${val}입니다.`
        : `1000이 ${k}개이면 □입니다.`;
      const answer = askCount ? k : val;
      return {
        question: `□ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawDiagramBoxE31H',
          input: {
            mode: 'textBox',
            color: R.pick(['초록', '파랑', '노랑', '분홍']),
            lines: [text]
          }
        },
        answer,
        solution: `$1000$이 $${k}$개이면 $${val}$이다.`
      };
    }
  });

  // 묶음 9 (문항 13, 14)
  T.push({
    id: 'w20909',
    name: '몇천은 100이 몇 개인지 알아보기',
    pages: [13, 14],
    level: 3,
    gen(R) {
      const k = R.int(2, 9);
      const val = k * 1000;
      const totalH = k * 10;
      const drawn = R.int(5, Math.min(25, totalH - 4));
      return {
        question: `$100$원짜리 동전으로 ${H.m(val, '을를')} 나타내려고 합니다. ${H.m(val, '은는')} $100$이 몇 개인 수인지 구하세요.`,
        figure: {
          tool: 'drawBaseTenAndCoinsE43H',
          input: { mode: 'coins', c100: drawn, c10: 0 }
        },
        answer: totalH,
        solution: `$1000$은 $100$이 $10$개인 수이므로 $${val}$은 $100$이 $${totalH}$개인 수이다.`
      };
    }
  });

  // 묶음 10-1 (문항 15)
  T.push({
    id: 'w20910',
    name: '수 모형 표를 보고 네 자리 수 알아보기',
    pages: [15],
    level: 3,
    gen(R) {
      const th = R.int(1, 9);
      const hu = R.int(1, 9);
      const te = R.int(1, 9);
      const on = R.int(1, 9);
      const num = th * 1000 + hu * 100 + te * 10 + on;
      const askIdx = R.int(0, 4);
      const vals = [th, hu, te, on, num];
      const labels = ['천 모형의 개수', '백 모형의 개수', '십 모형의 개수', '일 모형의 개수', '수 모형이 나타내는 수'];
      const blankTokens = ['㉠', '㉡', '㉢', '㉣'];
      return {
        question: askIdx < 4
          ? `수 모형을 보고 ${blankTokens[askIdx]}에 알맞은 수를 쓰세요.`
          : `수 모형이 나타내는 수를 쓰세요.`,
        figure: {
          tool: 'drawPlaceBlocksE44H',
          input: {
            mode: 'table',
            thousands: th,
            hundreds: hu,
            tens: te,
            ones: on,
            ...(askIdx < 4 ? { askBlank: blankTokens[askIdx] } : {})
          }
        },
        answer: vals[askIdx],
        solution: `$1000$이 $${th}$개, $100$이 $${hu}$개, $10$이 $${te}$개, $1$이 $${on}$개이므로 나타내는 수는 $${num}$이다. 따라서 구하는 값은 $${vals[askIdx]}$이다.`
      };
    }
  });

  // 묶음 10-2 (문항 16)
  T.push({
    id: 'w20911',
    name: '수 구슬이 나타내는 네 자리 수 쓰기',
    pages: [16],
    level: 3,
    gen(R) {
      const th = R.int(1, 8);
      const hu = R.int(1, 8);
      const te = R.int(1, 8);
      const on = R.int(1, 8);
      const num = th * 1000 + hu * 100 + te * 10 + on;
      return {
        question: `그림이 나타내는 수를 쓰세요.`,
        figure: {
          tool: 'drawMoneyCoinsE44H',
          input: {
            mode: 'tokenBox',
            c1000: th,
            c100: hu,
            c10: te,
            c1: on
          }
        },
        answer: num,
        solution: `$1000$이 $${th}$개, $100$이 $${hu}$개, $10$이 $${te}$개, $1$이 $${on}$개이므로 나타내는 수는 $${num}$이다.`
      };
    }
  });

  // 묶음 11 (문항 17, 18)
  T.push({
    id: 'w20912',
    name: '네 자리 수를 수 구슬로 나타낸 것 찾기',
    pages: [17, 18],
    level: 2,
    gen(R) {
      const th = R.int(1, 6);
      const hu = R.int(1, 5);
      const te = R.int(1, 5);
      const on = R.int(1, 5);
      const num = th * 1000 + hu * 100 + te * 10 + on;
      const corObj = { c1000: th, c100: hu, c10: te, c1: on };
      const cand = [
        { c1000: th === 6 ? 5 : th + 1, c100: hu, c10: te, c1: on },
        { c1000: th, c100: hu === 5 ? 4 : hu + 1, c10: te, c1: on },
        { c1000: th, c100: hu, c10: te === 5 ? 4 : te + 1, c1: on },
        { c1000: th, c100: hu, c10: te, c1: on === 5 ? 4 : on + 1 },
        { c1000: th === 1 ? 2 : th - 1, c100: hu === 5 ? 4 : hu + 1, c10: te, c1: on },
        { c1000: th, c100: te, c10: hu, c1: on }
      ];
      const seen = new Set([`${th},${hu},${te},${on}`]);
      const wrongs = [];
      for (const x of cand) {
        const key = `${x.c1000},${x.c100},${x.c10},${x.c1}`;
        if (!seen.has(key)) {
          seen.add(key);
          wrongs.push(x);
        }
        if (wrongs.length === 4) break;
      }
      const ansIdx = R.int(0, 4);
      const list = R.shuffle(wrongs);
      list.splice(ansIdx, 0, corObj);
      return {
        question: `수 구슬 $1000$, $100$, $10$, $1$을 사용하여 ${H.m(num, '을를')} 바르게 나타낸 것을 고르세요.`,
        figure: {
          tool: 'drawMoneyCoinsE44H',
          input: { mode: 'tokenChoices', choices: list }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx + 1,
        solution: `$${num}$은 $1000$이 $${th}$개, $100$이 $${hu}$개, $10$이 $${te}$개, $1$이 $${on}$개인 수이므로 바르게 나타낸 것은 ${['①', '②', '③', '④', '⑤'][ansIdx]}이다.`
      };
    }
  });

  // 묶음 12 (문항 19, 20)
  T.push({
    id: 'w20913',
    name: '0이 있는 네 자리 수 바르게 읽기',
    pages: [19, 20],
    level: 2,
    gen(R) {
      const th = R.int(2, 9);
      const d1 = R.int(2, 9);
      let d2 = R.int(2, 9);
      while (d2 === d1) d2 = R.int(2, 9);
      const zeroPos = R.pick(['hu', 'te']);
      const hu = zeroPos === 'hu' ? 0 : d1;
      const te = zeroPos === 'te' ? 0 : d1;
      const on = d2;
      const num = th * 1000 + hu * 100 + te * 10 + on;
      const corRead = read4D(num);
      const w1 = zeroPos === 'hu'
        ? `${KOR_DIGIT[th]}천${KOR_DIGIT[d1]}백${KOR_DIGIT[on]}`
        : `${KOR_DIGIT[th]}천${KOR_DIGIT[d1]}십${KOR_DIGIT[on]}`;
      const w2 = zeroPos === 'hu'
        ? `${KOR_DIGIT[th]}천영백${KOR_DIGIT[d1]}십${KOR_DIGIT[on]}`
        : `${KOR_DIGIT[th]}천${KOR_DIGIT[d1]}백영${KOR_DIGIT[on]}`;
      const w3 = `${KOR_DIGIT[th]}천${KOR_DIGIT[d1]}백${KOR_DIGIT[on]}십`;
      const w4 = `${KOR_DIGIT[th]}백${KOR_DIGIT[d1]}십${KOR_DIGIT[on]}`;
      const w5 = `${KOR_DIGIT[d1]}천${KOR_DIGIT[th]}십${KOR_DIGIT[on]}`;

      const useKids = R.int(0, 1) === 0;
      if (useKids) {
        const names = R.sample(['준하', '수아', '동운', '지민', '하은', '민호', '서연'], 5);
        const texts = [w1, w2, w3, w4];
        const ansIdx = R.int(0, 4);
        const sp = R.shuffle(texts);
        sp.splice(ansIdx, 0, corRead);
        const kids = names.map((name, i) => ({ name, text: sp[i] }));
        return {
          question: `${H.m(num, '을를')} 바르게 읽은 사람을 고르세요.`,
          figure: {
            tool: 'drawKidsSpeechE44H',
            input: { kids }
          },
          choices: names,
          answer: ansIdx + 1,
          solution: `$${num}$은 '${corRead}'${H.josa(corRead, '으로')} 읽으므로 바르게 읽은 사람은 ${names[ansIdx]}이다.`
        };
      } else {
        const { choices, answer } = H.choices(R, corRead, [w1, w2, w3, w4, w5]);
        return {
          question: `${H.m(num, '을를')} 바르게 읽은 것을 고르세요.`,
          figure: {
            tool: 'drawDiagramBoxE31H',
            input: {
              mode: 'card',
              text: String(num),
              color: R.pick(['분홍', '초록', '노랑', '파랑'])
            }
          },
          choices,
          answer,
          solution: `$${num}$은 '${corRead}'${H.josa(corRead, '으로')} 읽는다.`
        };
      }
    }
  });

  // 묶음 13 (문항 21, 22)
  T.push({
    id: 'w20914',
    name: '지폐와 동전의 금액 세기',
    pages: [21, 22],
    level: 4,
    gen(R) {
      const b1000 = R.int(2, 6);
      const c100 = R.int(11, 18);
      const c10 = R.int(3, 9);
      const total = b1000 * 1000 + c100 * 100 + c10 * 10;
      const person = R.pick(['세윤', '성현', '지민', '도윤', '서아', '하준']);
      const place = R.pick([
        ['문구점', '학용품'],
        ['제과점', '빵'],
        ['서점', '동화책'],
        ['과일 가게', '과일']
      ]);
      return {
        question: `${person}${H.josa(person, '이가')} ${place[0]}에서 ${place[1]}${H.josa(place[1], '을를')} 사고 낸 돈입니다. ${person}${H.josa(person, '이가')} 낸 돈은 모두 얼마인지 쓰세요.`,
        figure: {
          tool: 'drawMoneyCoinsE44H',
          input: {
            mode: 'moneyBox',
            c1000: b1000,
            c100,
            c10,
            c1: 0
          }
        },
        answer: total,
        solution: `$1000$원짜리 지폐 $${b1000}$장은 $${b1000 * 1000}$원, $100$원짜리 동전 $${c100}$개는 $${c100 * 100}$원, $10$원짜리 동전 $${c10}$개는 $${c10 * 10}$원이므로 모두 합하면 $${total}$원이다.`
      };
    }
  });

  // 묶음 14 (문항 23)
  T.push({
    id: 'w20915',
    name: '네 자리 수의 각 자리의 숫자가 나타내는 값',
    pages: [23],
    level: 3,
    gen(R) {
      const digits = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4);
      const [th, hu, te, on] = digits;
      const num = th * 1000 + hu * 100 + te * 10 + on;
      const askPair = R.pick([
        ['㉠', '㉡', th * 1000, hu * 100],
        ['㉠', '㉢', th * 1000, te * 10],
        ['㉡', '㉢', hu * 100, te * 10],
        ['㉢', '㉣', te * 10, on]
      ]);
      const [l1, l2, v1, v2] = askPair;
      const cor = `$${v1}$, $${v2}$`;
      const wrongs = [
        `$${v2}$, $${v1}$`,
        `$${v1 / 10}$, $${v2}$`,
        `$${v1}$, $${v2 * 10}$`,
        `$${th}$, $${hu}$`,
        `$${v1 + 100}$, $${v2}$`
      ];
      const { choices, answer } = H.choices(R, cor, wrongs);
      return {
        question: `${H.m(num)}에서 각 자리의 숫자가 얼마를 나타내는지 ${l1}, ${l2}에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPlaceDiagramE44H',
          input: { mode: 'arrowPlace', num }
        },
        choices,
        answer,
        solution: `$${num}$에서 천의 자리 숫자는 $${th * 1000}$, 백의 자리 숫자는 $${hu * 100}$, 십의 자리 숫자는 $${te * 10}$, 일의 자리 숫자는 $${on}$${H.josa(on, '을를')} 나타내므로 ${l1}은 $${v1}$, ${l2}는 $${v2}$이다.`
      };
    }
  });

  // 묶음 15 (문항 24)
  T.push({
    id: 'w20916',
    name: '자릿값 표 완성하기',
    pages: [24],
    level: 4,
    gen(R) {
      const digits = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4);
      const [th, hu, te, on] = digits;
      const num = th * 1000 + hu * 100 + te * 10 + on;
      const askMode = R.pick([1, 2]);
      const ask = R.sample([0, 1, 2, 3], 2).sort();
      const val = [th * 1000, hu * 100, te * 10, on], mark = ['㉠', '㉡', '㉢', '㉣'], P = (a, b) => `$${a}$, $${b}$`;
      const [x, y] = ask, d = [th, hu, te, on];
      const question = `수를 보고 빈칸 ${mark[x]}, ${mark[y]}에 알맞은 수를 차례로 짝 지은 것을 고르세요.`;
      const cor = P(val[x], val[y]);
      const wrongs = [P(d[x], d[y]), P(val[y], val[x]), P(val[x] * 10, val[y]), P(val[x], val[y] * 10), P(val[x] * 10, val[y] * 10), P(d[y], d[x])];
      const solution = `$${num}$에서 ${mark[x]}에 알맞은 수는 $${val[x]}$, ${mark[y]}에 알맞은 수는 $${val[y]}$이다.`;
      const { choices, answer } = H.choices(R, cor, wrongs);
      return {
        question,
        figure: {
          tool: 'drawPlaceDiagramE44H',
          input: { mode: 'tableBracket', num }
        },
        choices,
        answer,
        solution
      };
    }
  });

  // 묶음 16 (문항 25, 26)
  T.push({
    id: 'w20917',
    name: '숫자가 나타내는 값 구하기',
    pages: [25, 26],
    level: 2,
    gen(R) {
      const digits = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4);
      const [th, hu, te, on] = digits;
      const num = th * 1000 + hu * 100 + te * 10 + on;
      const pos = R.int(0, 3);
      const d = digits[pos];
      const mult = [1000, 100, 10, 1][pos];
      const val = d * mult;
      const placeName = ['천', '백', '십', '일'][pos];
      return {
        question: `다음 수에서 숫자 ${H.m(d, '이가')} 얼마를 나타내는지 쓰세요.`,
        figure: {
          tool: 'drawPlaceDiagramE44H',
          input: {
            mode: 'underlineNums',
            items: [{ num: String(num), uIdx: pos }]
          }
        },
        answer: val,
        solution: `$${num}$에서 숫자 $${d}$${H.josa(d, '은는')} ${placeName}의 자리 숫자이므로 $${val}$${H.josa(val, '을를')} 나타낸다.`
      };
    }
  });

  // 묶음 17 (문항 27, 28)
  T.push({
    id: 'w20918',
    name: '숫자가 나타내는 값이 주어진 수 찾기',
    pages: [27, 28],
    level: 2,
    gen(R) {
      const d = R.int(2, 9);
      const targetPos = R.int(0, 3);
      const mult = [1000, 100, 10, 1][targetPos];
      const targetVal = d * mult;
      const placeName = ['천', '백', '십', '일'][targetPos];

      const makeNumWithDAt = (pos) => {
        const pool = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== d);
        const others = R.sample(pool, 3);
        const arr = [];
        let j = 0;
        for (let i = 0; i < 4; i++) {
          arr.push(i === pos ? d : others[j++]);
        }
        return arr.join('');
      };

      const items = [];
      for (let p = 0; p < 4; p++) {
        items.push({ num: makeNumWithDAt(p), uIdx: p });
      }
      const shuffled = R.shuffle(items);
      const answer = Number(shuffled.find(x => x.uIdx === targetPos).num);

      return {
        question: `숫자 ${H.m(d, '이가')} ${H.m(targetVal, '을를')} 나타내는 수는 어느 것인지 찾아 쓰세요.`,
        figure: {
          tool: 'drawPlaceDiagramE44H',
          input: { mode: 'underlineNums', items: shuffled }
        },
        answer,
        solution: `숫자 $${d}$${H.josa(d, '이가')} $${targetVal}$${H.josa(targetVal, '을를')} 나타내려면 ${placeName}의 자리 숫자가 $${d}$이어야 하므로 $${answer}$이다.`
      };
    }
  });

  // 묶음 18 (문항 29, 30)
  T.push({
    id: 'w20919',
    name: '네 자리 수를 두 가지 방법으로 덧셈식으로 나타내기',
    pages: [29, 30],
    level: 3,
    gen(R) {
      const th = R.int(2, 9);
      const hu = R.int(1, 9);
      const te = R.int(1, 9);
      const on = R.int(1, 9);
      const num = th * 1000 + hu * 100 + te * 10 + on;
      const v1 = hu * 100;
      const v2 = 1000 + hu * 100;
      const cor = `$${v1}$, $${v2}$`;
      const wrongs = [
        `$${hu}$, $${v2}$`,
        `$${v1}$, $${v1}$`,
        `$${v2}$, $${v1}$`,
        `$${v1}$, $${hu + 10}$`,
        `$${v1 + 100}$, $${v2 + 100}$`
      ];
      const { choices, answer } = H.choices(R, cor, wrongs);
      return {
        question: `식을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPlaceDiagramE44H',
          input: {
            mode: 'eqBlanks',
            eqs: [
              `${num} = ${th * 1000} + ㉠ + ${te * 10} + ${on}`,
              `${num} = ${(th - 1) * 1000} + ㉡ + ${te * 10} + ${on}`
            ]
          }
        },
        choices,
        answer,
        solution: `$${num} = ${th * 1000} + ${v1} + ${te * 10} + ${on}$이고, $${th * 1000}$에서 $1000$을 백의 자리 값과 합하면 $${(th - 1) * 1000} + ${v2} + ${te * 10} + ${on}$이므로 ㉠은 $${v1}$, ㉡은 $${v2}$이다.`
      };
    }
  });

  // 묶음 19 (문항 31, 32)
  T.push({
    id: 'w20920',
    name: '1000씩 또는 100씩 뛰어 세기',
    pages: [31, 32],
    level: 2,
    gen(R) {
      const step = R.pick([100, 1000]);
      let start;
      if (step === 1000) {
        start = R.int(1, 4) * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9);
      } else {
        start = R.int(1, 8) * 1000 + R.int(1, 4) * 100 + R.pick([0, R.int(1, 9) * 10 + R.int(1, 9)]);
      }
      const seq = [];
      for (let i = 0; i < 6; i++) seq.push(start + i * step);

      const useTrain = R.int(0, 1) === 0;
      const blankIdx = R.int(3, 5);
      const disp = seq.map((v, i) => (i === blankIdx ? '□' : v));
      const figure = useTrain
        ? {
            tool: 'drawJumpLineE44H',
            input: { mode: 'train', values: disp }
          }
        : {
            tool: 'drawJumpSeqE32H',
            input: {
              mode: 'chain',
              color: R.pick(['파랑', '초록', '분홍']),
              sequences: [{ items: disp, perRow: 3 }]
            }
          };

      return {
        question: `${H.m(step)}씩 뛰어 세어 □ 안에 알맞은 수를 쓰세요.`,
        figure,
        answer: seq[blankIdx],
        solution: `$${start}$부터 $${step}$씩 뛰어 세면 차례로 ${seq.map(x => `$${x}$`).join(', ')}이므로 □ 안에 알맞은 수는 $${seq[blankIdx]}$이다.`
      };
    }
  });

  // 묶음 20 (문항 33, 34)
  T.push({
    id: 'w20921',
    name: '대화를 읽고 규칙에 따라 뛰어 세기',
    pages: [33, 34],
    level: 3,
    gen(R) {
      const names = R.sample(['민지', '하니', '윤하', '민주', '서준', '지아'], 2);
      const [n1, n2] = names;
      const start = R.int(2, 8) * 1000 + R.int(4, 9) * 100 + R.int(1, 6) * 10;
      const step1 = R.pick([10, 100]);
      const step2 = step1 === 10 ? 100 : 10;
      const askSecond = R.int(0, 1) === 1;

      const activeName = askSecond ? n2 : n1;
      const activeStep = askSecond ? -step2 : step1;
      const v1 = start + activeStep;
      const v2 = start + 2 * activeStep;
      const v3 = start + 3 * activeStep;

      const cor = `$${v1}$, $${v2}$, $${v3}$`;
      const o1 = start + (askSecond ? step2 : -step1);
      const o2 = start + 2 * (askSecond ? step2 : -step1);
      const o3 = start + 3 * (askSecond ? step2 : -step1);
      const wStep = activeStep === 10 ? 100 : activeStep === -10 ? -100 : activeStep === 100 ? 10 : -10;
      const wrongs = [
        `$${o1}$, $${o2}$, $${o3}$`,
        `$${start + wStep}$, $${start + 2 * wStep}$, $${start + 3 * wStep}$`,
        `$${v1}$, $${v2}$, $${v2 + activeStep * 2}$`,
        `$${v2}$, $${v3}$, $${v3 + activeStep}$`,
        `$${v1 + 10}$, $${v2 + 10}$, $${v3 + 10}$`
      ];
      const { choices, answer } = H.choices(R, cor, wrongs);

      return {
        question: `두 사람의 대화를 읽고 ${activeName}의 방법으로 뛰어 셀 때 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawJumpSeqE32H',
          input: {
            mode: 'chain',
            color: R.pick(['분홍', '초록', '파랑']),
            dialogue: [
              { name: n1, text: `${start}에서 출발하여 ${step1}씩 뛰어 세었어.` },
              { name: n2, text: `${start}에서 출발하여 ${step2}씩 거꾸로 뛰어 세었어.` }
            ],
            sequences: [
              { items: [start, '㉠', '㉡', '㉢'], perRow: 4 }
            ]
          }
        },
        choices,
        answer,
        solution: `${activeName}${H.josa(activeName, '은는')} $${start}$에서 출발하여 $${Math.abs(activeStep)}$씩 ${activeStep < 0 ? '거꾸로 ' : ''}뛰어 세었으므로 차례로 $${v1}$, $${v2}$, $${v3}$이다.`
      };
    }
  });

  // 묶음 21 (문항 35, 36)
  T.push({
    id: 'w20922',
    name: '흩어진 수 카드에서 규칙 찾아 빈칸 채우기',
    pages: [35, 36],
    level: 3,
    gen(R) {
      const step = R.pick([10, 100, 1000]);
      let start;
      if (step === 1000) {
        start = R.int(1, 3) * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9);
      } else if (step === 100) {
        start = R.int(1, 8) * 1000 + R.int(1, 3) * 100 + R.int(1, 9) * 10 + R.pick([0, R.int(1, 9)]);
      } else {
        start = R.int(1, 8) * 1000 + R.int(1, 9) * 100 + R.int(1, 3) * 10 + R.pick([0, R.int(1, 9)]);
      }
      const len = 6;
      const blankIdx = R.int(1, len - 2);
      const seq = [];
      for (let i = 0; i < len; i++) {
        seq.push(i === blankIdx ? '□' : start + i * step);
      }
      const ans = start + blankIdx * step;
      return {
        question: `${H.m(start)}부터 ${H.m(step)}씩 커지는 수 카드입니다. □ 안에 알맞은 수를 쓰세요.`,
        figure: {
          tool: 'drawJumpSeqE32H',
          input: {
            mode: 'scattered',
            items: seq,
            boxed: true,
            color: R.pick(['초록', '파랑', '노랑', '분홍'])
          }
        },
        answer: ans,
        solution: `$${start}$부터 $${step}$씩 커지는 수 카드이므로 빠진 수는 $${ans}$이다.`
      };
    }
  });

  // 묶음 22 (문항 37, 38)
  T.push({
    id: 'w20923',
    name: '뛰어 세기로 숨겨진 낱말 찾기',
    pages: [37, 38],
    level: 3,
    gen(R) {
      const WORDS = [
        { word: '하모니카', chars: ['터', '하', '이', '카', '모', '자', '늘', '니'], idxs: [1, 4, 7, 3] },
        { word: '바이올린', chars: ['남', '이', '동', '바', '올', '벌', '사', '린'], idxs: [3, 1, 4, 7] },
        { word: '피아노', chars: ['마', '피', '소', '리', '아', '구', '노', '라'], idxs: [1, 4, 6] },
        { word: '실로폰', chars: ['가', '실', '나', '폰', '다', '로', '바', '사'], idxs: [1, 5, 3] },
        { word: '탬버린', chars: ['탬', '고', '물', '린', '하', '버', '수', '박'], idxs: [0, 5, 3] },
        { word: '소나기', chars: ['무', '소', '구', '기', '름', '나', '하', '늘'], idxs: [1, 5, 3] }
      ];
      const picked = R.pick(WORDS);
      const step1 = R.pick([100, 1000]);
      const step2 = 10;
      const s1 = step1 === 1000
        ? R.int(1, 3) * 1000 + R.int(1, 8) * 100 + R.int(1, 8) * 10
        : R.int(1, 8) * 1000 + R.int(1, 3) * 100 + R.int(1, 8) * 10;
      const s2 = R.int(1, 8) * 1000 + R.int(1, 8) * 100 + R.int(1, 3) * 10 + 5;

      const vals = [
        s1 + 2 * step1,
        s1 + 3 * step1,
        s1 + 4 * step1,
        s1 + 5 * step1,
        s2 + 2 * step2,
        s2 + 3 * step2,
        s2 + 4 * step2,
        s2 + 5 * step2
      ];
      const query = picked.idxs.map(idx => vals[idx]);
      const allWords = WORDS.map(x => x.word).filter(w => w !== picked.word);
      const { choices, answer } = H.choices(R, picked.word, allWords);

      return {
        question: `규칙에 따라 뛰어 세어 각 수에 해당하는 글자를 차례로 찾아 완성되는 낱말을 고르세요.`,
        figure: {
          tool: 'drawJumpItemsE45H',
          input: {
            mode: 'wordPuzzle',
            rows: [
              { label: `${step1}씩 뛰어 세기`, nums: [s1, s1 + step1], chars: picked.chars.slice(0, 4) },
              { label: `${step2}씩 뛰어 세기`, nums: [s2, s2 + step2], chars: picked.chars.slice(4, 8) }
            ],
            query
          }
        },
        choices,
        answer,
        solution: `첫째 줄은 $${step1}$씩 뛰어 세므로 빈칸은 차례로 $${vals[0]}$, $${vals[1]}$, $${vals[2]}$, $${vals[3]}$이고, 둘째 줄은 $${step2}$씩 뛰어 세므로 빈칸은 차례로 $${vals[4]}$, $${vals[5]}$, $${vals[6]}$, $${vals[7]}$이다. 각 수에 해당하는 글자를 찾으면 '${picked.word}'이다.`
      };
    }
  });

  // 묶음 23 (문항 39)
  T.push({
    id: 'w20924',
    name: '자릿값 표를 보고 두 네 자리 수의 크기 비교하기 (1)',
    pages: [39],
    level: 3,
    gen(R) {
      const th = R.int(2, 9);
      const hu1 = R.int(2, 8);
      let hu2 = R.int(2, 8);
      while (hu2 === hu1) hu2 = R.int(2, 8);
      const te1 = R.int(1, 9), on1 = R.int(1, 9);
      const te2 = R.int(1, 9), on2 = R.int(1, 9);
      const n1 = th * 1000 + hu1 * 100 + te1 * 10 + on1;
      const n2 = th * 1000 + hu2 * 100 + te2 * 10 + on2;
      const sym = n1 > n2 ? '>' : '<';
      const wrongSym = n1 > n2 ? '<' : '>';

      const cor = `$${te1}$, $${hu2}$, $${on2}$, $${sym}$`;
      const wrongs = [
        `$${te1}$, $${hu2}$, $${on2}$, $${wrongSym}$`,
        `$${hu2}$, $${te1}$, $${on2}$, $${sym}$`,
        `$${te1}$, $${hu2}$, $${te2}$, $${sym}$`,
        `$${on1}$, $${hu2}$, $${on2}$, $${wrongSym}$`,
        `$${te1 * 10}$, $${hu2 * 100}$, $${on2}$, $${sym}$`
      ];
      const { choices, answer } = H.choices(R, cor, wrongs);

      return {
        question: `자릿값 표를 보고 ㉠, ㉡, ㉢에 알맞은 수와 ㉣에 알맞은 기호를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawNumberGridE32H',
          input: {
            mode: 'placeTable',
            rows: [
              { num: n1, cells: [th, hu1, '㉠', on1] },
              { num: n2, cells: [th, '㉡', te2, '㉢'] }
            ],
            compare: [n1, '㉣', n2]
          }
        },
        choices,
        answer,
        solution: `㉠은 $${te1}$, ㉡은 $${hu2}$, ㉢은 $${on2}$이다. 천의 자리 수가 같고 백의 자리 수를 비교하면 $${hu1} ${sym} ${hu2}$이므로 $${n1} ${sym} ${n2}$이다.`
      };
    }
  });

  // 묶음 24 (문항 40)
  T.push({
    id: 'w20925',
    name: '자릿값 표를 보고 두 네 자리 수의 크기 비교하기 (2)',
    pages: [40],
    level: 2,
    gen(R) {
      const th = R.int(2, 9);
      const hu1 = R.int(2, 8);
      let hu2 = R.int(2, 8);
      while (hu2 === hu1) hu2 = R.int(2, 8);
      const te1 = R.int(1, 9), on1 = R.int(1, 9);
      const te2 = R.int(1, 9), on2 = R.int(1, 9);
      const n1 = th * 1000 + hu1 * 100 + te1 * 10 + on1;
      const n2 = th * 1000 + hu2 * 100 + te2 * 10 + on2;
      const sym = n1 > n2 ? '>' : '<';
      const wrongSym = n1 > n2 ? '<' : '>';

      const cor = `$${hu2}$, $${te2}$, $${sym}$`;
      const wrongs = [
        `$${hu2}$, $${te2}$, $${wrongSym}$`,
        `$${te2}$, $${hu2}$, $${sym}$`,
        `$${hu2}$, $${on2}$, $${sym}$`,
        `$${hu1}$, $${te2}$, $${wrongSym}$`,
        `$${hu2 * 100}$, $${te2 * 10}$, $${sym}$`
      ];
      const { choices, answer } = H.choices(R, cor, wrongs);

      return {
        question: `${H.m(n1, '과와')} ${H.m(n2)} 중에서 어느 수가 더 큰지 비교하려고 합니다. ㉠, ㉡에 알맞은 수와 ㉢에 알맞은 기호를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawNumberGridE32H',
          input: {
            mode: 'placeTable',
            rows: [
              { num: n1, cells: [th, hu1, te1, on1] },
              { num: n2, cells: [th, '㉠', '㉡', on2] }
            ],
            compare: [n1, '㉢', n2]
          }
        },
        choices,
        answer,
        solution: `$${n2}$에서 백의 자리 수 ㉠은 $${hu2}$, 십의 자리 수 ㉡은 $${te2}$이다. 백의 자리 수를 비교하면 $${hu1} ${sym} ${hu2}$이므로 $${n1} ${sym} ${n2}$이다.`
      };
    }
  });

  // 묶음 25 (문항 41, 42)
  T.push({
    id: 'w20926',
    name: '세 수 중에서 가장 큰 수 또는 가장 작은 수 찾기',
    pages: [41, 42],
    level: 2,
    gen(R) {
      const th1 = R.int(2, 8);
      const th2 = th1 === 8 ? th1 - 1 : th1 + 1;
      const hu = R.int(1, 8);
      const te1 = R.int(1, 8);
      let te2 = R.int(1, 8);
      while (te2 === te1) te2 = R.int(1, 8);
      const n1 = th1 * 1000 + hu * 100 + te1 * 10 + R.int(1, 9);
      const n2 = th1 * 1000 + hu * 100 + te2 * 10 + R.int(1, 9);
      const n3 = th2 * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9);
      const nums = R.shuffle([n1, n2, n3]);
      const askMax = R.int(0, 1) === 0;
      const answer = askMax ? Math.max(...nums) : Math.min(...nums);

      return {
        question: `다음 수 중에서 가장 ${askMax ? '큰' : '작은'} 수를 찾아 쓰세요.`,
        figure: {
          tool: 'drawDiagramBoxE31H',
          input: {
            mode: 'textBox',
            color: R.pick(['초록', '파랑', '노랑', '분홍']),
            lines: [nums.join('      ')]
          }
        },
        answer,
        solution: `천의 자리 수부터 차례로 비교하면 가장 ${askMax ? '큰' : '작은'} 수는 $${answer}$이다.`
      };
    }
  });

  // 묶음 26 (문항 43)
  T.push({
    id: 'w20927',
    name: '수 카드 4장으로 네 자리 수 만들기 (1)',
    pages: [43],
    level: 3,
    gen(R) {
      const cards = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4);
      const sortedDesc = cards.slice().sort((a, b) => b - a);
      const sortedAsc = cards.slice().sort((a, b) => a - b);
      const maxNum = Number(sortedDesc.join(''));
      const minNum = Number(sortedAsc.join(''));
      const askMax = R.int(0, 1) === 0;
      const answer = askMax ? maxNum : minNum;

      return {
        question: `수 카드 $4$장을 한 번씩만 사용하여 만들 수 있는 가장 ${askMax ? '큰' : '작은'} 네 자리 수를 쓰세요.`,
        figure: {
          tool: 'drawCompareMathE32H',
          input: { mode: 'cards', cards }
        },
        answer,
        solution: askMax
          ? `가장 큰 네 자리 수를 만들려면 큰 수부터 차례로 높은 자리에 놓아야 하므로 $${maxNum}$이다.`
          : `가장 작은 네 자리 수를 만들려면 작은 수부터 차례로 높은 자리에 놓아야 하므로 $${minNum}$이다.`
      };
    }
  });

  // 묶음 27 (문항 44)
  T.push({
    id: 'w20928',
    name: '수 카드 4장으로 네 자리 수 만들기 (2)',
    pages: [44],
    level: 2,
    gen(R) {
      const cards = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4);
      const sortedDesc = cards.slice().sort((a, b) => b - a);
      const sortedAsc = cards.slice().sort((a, b) => a - b);
      const maxNum = Number(sortedDesc.join(''));
      const minNum = Number(sortedAsc.join(''));
      const askMin = R.int(0, 1) === 0;
      const answer = askMin ? minNum : maxNum;

      return {
        question: `수 카드 $4$장을 한 번씩만 사용하여 가장 ${askMin ? '작은' : '큰'} 네 자리 수를 만들어 쓰세요.`,
        figure: {
          tool: 'drawCompareMathE32H',
          input: { mode: 'cards', cards }
        },
        answer,
        solution: askMin
          ? `작은 수부터 차례로 천, 백, 십, 일의 자리에 놓으면 $${minNum}$이다.`
          : `큰 수부터 차례로 천, 백, 십, 일의 자리에 놓으면 $${maxNum}$이다.`
      };
    }
  });

  // 묶음 28-1 (문항 45)
  T.push({
    id: 'w20929',
    name: '크기 비교 식에서 □ 안에 들어갈 수 있는 수 고르기',
    pages: [45],
    level: 4,
    gen(R) {
      const th = R.int(2, 9);
      const askGreat = R.int(0, 1) === 0;
      let expr, ansDigit, wrongDigits, sol;
      if (askGreat) {
        const huR = 8;
        const teL = R.int(1, 5);
        const teR = R.int(teL + 1, 9);
        const onL = R.int(1, 9), onR = R.int(1, 9);
        expr = `${th}□${teL}${onL} > ${th}${huR}${teR}${onR}`;
        ansDigit = 9;
        wrongDigits = [4, 5, 6, 7, 8];
        sol = `십의 자리 수가 $${teL} < ${teR}$이므로 왼쪽 수가 더 크려면 백의 자리 수 □는 $${huR}$보다 큰 $9$이어야 한다.`;
      } else {
        const huR = 2;
        const teL = R.int(5, 9);
        const teR = R.int(1, teL - 1);
        const onL = R.int(1, 9), onR = R.int(1, 9);
        expr = `${th}□${teL}${onL} < ${th}${huR}${teR}${onR}`;
        ansDigit = 1;
        wrongDigits = [2, 3, 4, 5, 6];
        sol = `십의 자리 수가 $${teL} > ${teR}$이므로 왼쪽 수가 더 작으려면 백의 자리 수 □는 $${huR}$보다 작은 $1$이어야 한다.`;
      }
      const { choices, answer } = H.choices(
        R,
        `$${ansDigit}$`,
        wrongDigits.map(x => `$${x}$`)
      );

      return {
        question: `네 자리 수의 크기를 비교했습니다. $1$부터 $9$까지의 수 중에서 □ 안에 들어갈 수 있는 수를 고르세요.`,
        figure: {
          tool: 'drawCompareMathE32H',
          input: { mode: 'ineqBox', expr }
        },
        choices,
        answer,
        solution: sol
      };
    }
  });

  // 묶음 28-2 (문항 46)
  T.push({
    id: 'w20930',
    name: '크기 비교 식에서 □ 안에 들어갈 수 있는 수의 개수 구하기',
    pages: [46],
    level: 4,
    gen(R) {
      const th = R.int(2, 9);
      const hu = R.int(1, 9);
      const te = R.int(2, 8);
      const leftBiggerOn = R.int(0, 1) === 0;
      let onL, onR, expr, count, listStr;
      if (leftBiggerOn) {
        onL = R.int(3, 9);
        onR = R.int(1, onL - 1);
        expr = `${th}${hu}${te}${onL} > ${th}${hu}□${onR}`;
        count = te + 1;
        const arr = [];
        for (let i = 0; i <= te; i++) arr.push(i);
        listStr = arr.join(', ');
      } else {
        onL = R.int(1, 6);
        onR = R.int(onL + 1, 9);
        expr = `${th}${hu}${te}${onL} > ${th}${hu}□${onR}`;
        count = te;
        const arr = [];
        for (let i = 0; i < te; i++) arr.push(i);
        listStr = arr.join(', ');
      }
      return {
        question: `$0$부터 $9$까지의 수 중에서 □ 안에 들어갈 수 있는 수는 모두 몇 개인지 구하세요.`,
        figure: {
          tool: 'drawCompareMathE32H',
          input: { mode: 'ineqBox', expr }
        },
        answer: count,
        solution: `천의 자리와 백의 자리 수가 같고 일의 자리 수를 비교하면 $${onL} ${onL > onR ? '>' : '<'} ${onR}$이므로 □ 안에 들어갈 수 있는 수는 $${listStr}$${H.josa(listStr.split(', ').pop(), '으로')} 모두 $${count}$개이다.`
      };
    }
  });

  return {
    unit: 'w209',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w209',e)}}
