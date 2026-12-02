// ---- e103a
if(!CALLS['e103a']){CALLS['e103a']=1;try{
REGISTER((function (H) {
  const T = [];

  const SINO10 = { 10: '십', 20: '이십', 30: '삼십', 40: '사십', 50: '오십' };
  const NATIVE10 = { 10: '열', 20: '스물', 30: '서른', 40: '마흔', 50: '쉰' };
  const SINO1 = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  const NATIVE1 = ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'];

  function readSino(n) {
    const t = Math.floor(n / 10) * 10, o = n % 10;
    return (t ? SINO10[t] : '') + SINO1[o];
  }
  function readNative(n) {
    const t = Math.floor(n / 10) * 10, o = n % 10;
    return (t ? NATIVE10[t] : '') + NATIVE1[o];
  }

  // Page 1 top: 10 세어 쓰기
  T.push({
    id: 'e103a01',
    name: '10 알아보기 - 그림 세어 수 쓰기',
    pages: [1],
    level: 1,
    gen(R) {
      const kinds = ['달걀', '구슬', '사과', '귤', '딸기', '토마토', '사탕', '쿠키', '공', '야구공', '참외', '나비'];
      const colors = ['빨강', '주황', '노랑', '초록', '파랑', '보라', '분홍'];
      const kind = R.pick(kinds);
      const color = R.pick(colors);
      const useBasket = R.int(0, 1) === 0;
      const figure = useBasket
        ? { tool: 'drawObjectBoxE08H', input: { mode: 'basketTenFrame', kind, color, count: 10 } }
        : { tool: 'drawObjectBoxE08H', input: { mode: 'countBox', kind, color, count: 10, cols: 5, bottomBlank: true } };
      return {
        question: `그림을 보고 ${kind}의 수를 써 보세요.`,
        figure,
        answer: 10,
        solution: `${kind}${H.josa(kind, '이가')} $10$개 있으므로 알맞은 수는 $10$이다.`
      };
    }
  });

  // Page 1 bottom: 10을 읽는 방법 (십 / 열)
  T.push({
    id: 'e103a02',
    name: '10 알아보기 - 십과 열 구분하기',
    pages: [1],
    level: 2,
    gen(R) {
      const sinoPool = [
        '내 사물함 번호는 10번이야!',
        '우리 어머니의 생신은 7월 10일이야!',
        '우리 집은 10층에 있습니다.',
        '이 버스는 10번 버스입니다.',
        '수학책 10쪽을 펴세요.',
        '오늘은 5월 10일입니다.',
        '내 출석 번호는 10번입니다.',
        '시계의 긴바늘이 10을 가리킵니다.',
        '10번 출구로 나오세요.',
        '축구 선수의 등 번호가 10번입니다.'
      ];
      const nativePool = [
        '필통에 연필이 10자루 있습니다.',
        '지원이는 우리 반에서 키가 10번째로 커!',
        '바구니에 사과가 10개 있습니다.',
        '공원에서 강아지 10마리를 보았습니다.',
        '달리기 시합에서 10번째로 들어왔어!',
        '내 동생은 올해 10살입니다.',
        '꽃병에 장미가 10송이 꽂혀 있습니다.',
        '접시에 쿠키가 10개 놓여 있습니다.',
        '줄을 서서 10번째로 버스에 탔습니다.',
        '책꽂이에 동화책이 10권 있습니다.'
      ];
      const s1 = R.pick(sinoPool);
      const s2 = R.pick(nativePool);
      const swap = R.int(0, 1) === 1;
      const lineA = swap ? s2 : s1;
      const lineB = swap ? s1 : s2;
      const ansA = swap ? '열' : '십';
      const ansB = swap ? '십' : '열';
      const sameExtra = R.int(0, 1) === 0;
      const lineC = sameExtra ? R.pick(sinoPool.filter(x => x !== s1)) : R.pick(nativePool.filter(x => x !== s2));
      const ansC = sameExtra ? '십' : '열';

      const correct = `㉠ ${ansA}, ㉡ ${ansB}, ㉢ ${ansC}`;
      const allCombos = [
        ['십', '십', '십'], ['십', '십', '열'], ['십', '열', '십'], ['십', '열', '열'],
        ['열', '십', '십'], ['열', '십', '열'], ['열', '열', '십'], ['열', '열', '열']
      ].map(a => `㉠ ${a[0]}, ㉡ ${a[1]}, ㉢ ${a[2]}`).filter(x => x !== correct);
      const ch = H.choices(R, correct, R.shuffle(allCombos));

      return {
        question: '문장에서 $10$을 어떻게 읽어야 하는지 ㉠, ㉡, ㉢에 알맞은 말을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawNumberDiagramE08H',
          input: {
            mode: 'textBox',
            lines: [
              `㉠ ${lineA}`,
              `㉡ ${lineB}`,
              `㉢ ${lineC}`
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `㉠은 '${ansA}', ㉡은 '${ansB}', ㉢은 '${ansC}'${H.josa(ansC, '으로')} 읽는다.`
      };
    }
  });

  // Page 2: 10이 되도록 만들고 "10은 k보다 □ 큰 수입니다."
  T.push({
    id: 'e103a03',
    name: '10 알아보기 - 10은 몇보다 몇 큰 수',
    pages: [2],
    level: 1,
    gen(R) {
      const k = R.int(1, 9);
      const diff = 10 - k;
      const colors = ['빨강', '주황', '노랑', '초록', '파랑', '보라', '분홍'];
      const color = R.pick(colors);
      const useBundle = true;
      const figure = useBundle
        ? {
            tool: 'drawObjectBundleE09H',
            input: {
              mode: 'tenBox',
              count: k,
              color,
              lines: [`10은 ${k}보다 □ 큰 수입니다.`]
            }
          }
        : {
            tool: 'drawObjectBoxE08H',
            input: {
              mode: 'makeTenBox',
              kind: R.pick(['구슬', '사과', '딸기', '사탕', '동그라미']),
              color,
              count: k,
              lines: [`10은 ${k}보다 □ 큰 수입니다.`]
            }
          };
      return {
        question: '그림을 보고 □ 안에 알맞은 수를 써 보세요.',
        figure,
        answer: diff,
        solution: `$${k}$에 $${diff}$만큼 더 그리면 $10$이 되므로 $10$은 $${k}$보다 $${diff}$ 큰 수이다.`
      };
    }
  });

  // Page 3: 10개씩 묶음 몇 개이므로 몇십입니다
  T.push({
    id: 'e103a04',
    name: '몇십 알아보기 - 10개씩 묶음 세기',
    pages: [3],
    level: 1,
    gen(R) {
      const tens = R.int(2, 5);
      const num = tens * 10;
      const kinds = ['딸기', '달걀', '구슬', '사과', '귤', '딸기'];
      const colors = ['빨강', '주황', '노랑', '초록', '파랑', '보라', '분홍'];
      const kind = R.pick(kinds);
      const color = R.pick(colors);
      const style = R.pick(['items', 'cubes']);
      const figure = {
        tool: 'drawObjectBundleE09H',
        input: {
          mode: 'tensOnes',
          style,
          kind,
          color,
          tens,
          ones: 0,
          bundleBorder: true
        }
      };
      const correct = `㉠ ${tens}, ㉡ ${num}`;
      const wrongs = [
        `㉠ ${tens}, ㉡ ${tens}`,
        `㉠ ${num}, ㉡ ${tens}`,
        `㉠ ${tens + 1}, ㉡ ${(tens + 1) * 10}`,
        `㉠ ${tens - 1}, ㉡ ${(tens - 1) * 10}`,
        `㉠ $10$, ㉡ ${num}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n\n$10$개씩 묶음 ㉠개이므로 ㉡입니다.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$10$개씩 묶음 $${tens}$개이므로 $${num}$이다. 따라서 ㉠은 $${tens}$, ㉡은 $${num}$이다.`
      };
    }
  });

  // Page 4: 몇십과 읽기 관계있는 것끼리 잇기
  T.push({
    id: 'e103a05',
    name: '몇십 알아보기 - 그림의 수를 바르게 읽은 말 고르기',
    pages: [4],
    level: 2,
    gen(R) {
      const S = { 2: '이십', 3: '삼십', 4: '사십', 5: '오십' }, N = { 2: '스물', 3: '서른', 4: '마흔', 5: '쉰' }, L = [2, 3, 4, 5];
      const t = R.pick(L), v = t * 10;
      const kind = R.pick(['구슬', '사과', '딸기', '귤']), color = R.pick(['파랑', '분홍', '초록', '보라', '주황', '빨강']);
      const word = (() => { const A = R.pick([S, N]); return u => A[u]; })();
      const others = L.filter(u => u !== t);
      const wrongs = others.map(word).concat(others.map(u => (word(t) === S[t] ? N : S)[u]));
      const ch = H.choices(R, word(t), R.shuffle(wrongs));
      return {
        question: '그림의 ' + kind + ' 수를 바르게 읽은 것을 고르세요.',
        figure: { tool: 'drawCountGroupE10H', input: { mode: 'grid', kind: kind, color: color, count: v, cols: 10 } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '10개씩 묶음 $' + t + '$개이므로 $' + v + '$이고, ' + S[t] + ' 또는 ' + N[t] + '(이)라고 읽는다.'
      };
    }
  });

  // Page 5: 구슬의 수를 세어 수를 쓰고 두 가지로 읽기
  T.push({
    id: 'e103a06',
    name: '몇십 알아보기 - 구슬을 세어 쓰고 두 가지로 읽기',
    pages: [5],
    level: 2,
    gen(R) {
      const tens = R.int(2, 5);
      const num = tens * 10;
      const colors = ['파랑', '분홍', '초록', '보라', '주황', '빨강'];
      const color = R.pick(colors);
      const kinds = ['구슬', '사과', '딸기', '귤'];
      const kind = R.pick(kinds);
      const figure = {
        tool: 'drawCountGroupE10H',
        input: {
          mode: 'grid',
          kind,
          color,
          count: num,
          cols: 10
        }
      };
      const correct = `${num} (${SINO10[num]}, ${NATIVE10[num]})`;
      const otherTens = [20, 30, 40, 50].filter(n => n !== num);
      const wrongs = [
        `${otherTens[0]} (${SINO10[otherTens[0]]}, ${NATIVE10[otherTens[0]]})`,
        `${otherTens[1]} (${SINO10[otherTens[1]]}, ${NATIVE10[otherTens[1]]})`,
        `${otherTens[2]} (${SINO10[otherTens[2]]}, ${NATIVE10[otherTens[2]]})`,
        `${num} (${SINO10[num]}, ${NATIVE10[otherTens[0]]})`,
        `${ tens } (${SINO10[num]}, ${NATIVE10[num]})`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `그림의 ${kind} 수를 세어 알맞은 수와 두 가지 읽기를 바르게 짝 지은 것을 고르세요.`,
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$10$개씩 $${tens}$묶음이므로 $${num}$이고, '${SINO10[num]}' 또는 '${NATIVE10[num]}'이라고 읽는다.`
      };
    }
  });

  // Page 6: 10개씩 묶음 k개는 □입니다 / □은 10개씩 묶음 k개입니다 (몇십 구하기)
  T.push({
    id: 'e103a07',
    name: '몇십 알아보기 - 묶음 수로 몇십 구하기',
    pages: [6],
    level: 1,
    gen(R) {
      const tens = R.int(2, 5);
      const num = tens * 10;
      const form = R.int(0, 1);
      const line = form === 0
        ? `10개씩 묶음 ${tens}개는 □입니다.`
        : `□은 10개씩 묶음 ${tens}개입니다.`;
      return {
        question: '□ 안에 알맞은 수를 써 보세요.',
        figure: {
          tool: 'drawCardLayoutE09H',
          input: { mode: 'textBox', lines: [line] }
        },
        answer: num,
        solution: `$10$개씩 묶음 $${tens}$개는 $${num}$이다.`
      };
    }
  });

  // Page 6: 몇십은 10개씩 묶음 □개입니다 / 10개씩 묶음 □개는 몇십입니다 (묶음 수 구하기)
  T.push({
    id: 'e103a08',
    name: '몇십 알아보기 - 몇십에서 10개씩 묶음 수 구하기',
    pages: [6],
    level: 1,
    gen(R) {
      const tens = R.int(2, 5);
      const num = tens * 10;
      const form = R.int(0, 1);
      const line = form === 0
        ? `${num}은 10개씩 묶음 □개입니다.`
        : `10개씩 묶음 □개는 ${num}입니다.`;
      return {
        question: '□ 안에 알맞은 수를 써 보세요.',
        figure: {
          tool: 'drawCardLayoutE09H',
          input: { mode: 'textBox', lines: [line] }
        },
        answer: tens,
        solution: `$${num}$은 $10$개씩 묶음 $${tens}$개이다.`
      };
    }
  });

  // Page 7: 그림을 보고 "10개씩 묶음 a개와 낱개 b개이므로 □입니다."
  T.push({
    id: 'e103a09',
    name: '몇십몇 알아보기 - 묶음과 낱개로 몇십몇 쓰기',
    pages: [7],
    level: 1,
    gen(R) {
      const tens = R.int(1, 4);
      const ones = R.int(1, 9);
      const num = tens * 10 + ones;
      const kinds = ['딸기', '구슬', '사과', '귤', '딸기'];
      const colors = ['초록', '분홍', '파랑', '주황', '빨강'];
      const kind = R.pick(kinds);
      const color = R.pick(colors);
      return {
        question: `그림을 보고 □ 안에 알맞은 수를 써 보세요.\n\n$10$개씩 묶음 $${tens}$개와 낱개 $${ones}$개이므로 □입니다.`,
        figure: {
          tool: 'drawObjectBundleE09H',
          input: {
            mode: 'tensOnes',
            style: 'items',
            kind,
            color,
            tens,
            ones,
            bundleBorder: false
          }
        },
        answer: num,
        solution: `$10$개씩 묶음 $${tens}$개와 낱개 $${ones}$개이므로 $${num}$이다.`
      };
    }
  });

  // Page 8: 모형 그림을 보고 "10개씩 묶음 ㉠개와 낱개 ㉡개이므로 ㉢입니다."
  T.push({
    id: 'e103a10',
    name: '몇십몇 알아보기 - 모형의 묶음과 낱개 세어 수 나타내기',
    pages: [8],
    level: 2,
    gen(R) {
      const tens = R.int(1, 4);
      const ones = R.int(1, 9);
      const num = tens * 10 + ones;
      const figure = {
        tool: 'drawObjectBundleE09H',
        input: {
          mode: 'tensOnes',
          style: 'cubes',
          tens,
          ones,
          bundleBorder: true
        }
      };
      const correct = `㉠ ${tens}, ㉡ ${ones}, ㉢ ${num}`;
      const wrongs = [
        `㉠ ${ones}, ㉡ ${tens}, ㉢ ${ones * 10 + tens}`,
        `㉠ ${tens}, ㉡ ${ones}, ㉢ ${tens + ones}`,
        `㉠ ${tens * 10}, ㉡ ${ones}, ㉢ ${num}`,
        `㉠ ${tens + 1}, ㉡ ${ones}, ㉢ ${(tens + 1) * 10 + ones}`,
        `㉠ ${tens}, ㉡ ${ones === 9 ? 8 : ones + 1}, ㉢ ${tens * 10 + (ones === 9 ? 8 : ones + 1)}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n\n$10$개씩 묶음 ㉠개와 낱개 ㉡개이므로 ㉢입니다.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$10$개씩 묶음 $${tens}$개와 낱개 $${ones}$개이므로 $${num}$이다. 따라서 ㉠은 $${tens}$, ㉡은 $${ones}$, ㉢은 $${num}$이다.`
      };
    }
  });

  // Pages 9, 11, 13: 그림과 덧셈식 (10+k=□, 20+k=□, 30+k=□)
  T.push({
    id: 'e103a11',
    name: '몇십몇 알아보기 - 묶음과 낱개 그림으로 덧셈하기',
    pages: [9, 11, 13],
    level: 1,
    gen(R) {
      const tens = R.int(1, 3);
      const base = tens * 10;
      const add = R.int(1, 10);
      const ans = base + add;
      const styleType = R.pick(['items', 'cubes', 'skewers']);
      const figure = {
        tool: 'drawObjectBundleE09H',
        input: {
          mode: 'tensOnes',
          style: styleType === 'cubes' ? 'cubes' : 'items',
          kind: styleType === 'skewers' ? '사탕' : R.pick(['딸기', '구슬', '사과']),
          color: R.pick(['초록', '파랑', '주황', '분홍']),
          tens: add === 10 ? tens + 1 : tens,
          ones: add === 10 ? 0 : add,
          skewers: styleType === 'skewers',
          bundleBorder: true
        }
      };
      return {
        question: `그림을 보고 □ 안에 알맞은 수를 써 보세요.\n\n$${base} + ${add} =$ □`,
        figure,
        answer: ans,
        solution: `$10$개씩 묶음 $${tens}$개인 $${base}$에 $${add}$만큼 더하면 $${ans}$이다.`
      };
    }
  });

  // Pages 10, 12, 14 top: 다음 수를 두 가지로 읽어 보시오 (11~40)
  T.push({
    id: 'e103a12',
    name: '몇십몇 알아보기 - 수를 두 가지로 읽기',
    pages: [10, 12, 14],
    level: 2,
    gen(R) {
      const num = R.int(11, 40);
      const sino = readSino(num);
      const native = readNative(num);
      const correct = `${sino}, ${native}`;

      const t = Math.floor(num / 10) * 10;
      const o = num % 10;
      const altT = t === 30 ? 20 : t + 10;
      const altO = o === 9 ? 8 : (o === 0 ? 1 : o + 1);
      const n1 = altT + o;
      const n2 = t + altO;
      const rev = o > 0 && o <= 4 ? o * 10 + Math.floor(num / 10) : (num === 40 ? 20 : num + 1);

      const wrongs = [
        `${readSino(n1)}, ${readNative(n1)}`,
        `${readSino(n2)}, ${readNative(n2)}`,
        `${sino}, ${readNative(n1)}`,
        `${readSino(n2)}, ${native}`,
        `${readSino(rev)}, ${readNative(rev)}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 수를 두 가지로 바르게 읽은 것을 고르세요.',
        figure: {
          tool: 'drawCardLayoutE09H',
          input: {
            mode: 'cardsRow',
            cards: [num],
            tinted: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${num}$${H.josa(num, '은는')} '${sino}' 또는 '${native}'${H.josa(native, '으로')} 읽는다.`
      };
    }
  });

  // Pages 10, 12, 14 bottom: 몇십몇은 10개씩 묶음 ㉠개와 낱개 ㉡개입니다
  T.push({
    id: 'e103a13',
    name: '몇십몇 알아보기 - 몇십몇을 10개씩 묶음과 낱개로 나타내기',
    pages: [10, 12, 14],
    level: 2,
    gen(R) {
      const tens = R.int(1, 3);
      const ones = R.int(1, 9);
      const num = tens * 10 + ones;
      const correct = `㉠ ${tens}, ㉡ ${ones}`;
      const wrongs = [
        `㉠ ${ones}, ㉡ ${tens}`,
        `㉠ ${tens * 10}, ㉡ ${ones}`,
        `㉠ ${tens}, ㉡ ${ones * 10}`,
        `㉠ ${tens + 1}, ㉡ ${ones}`,
        `㉠ ${tens}, ㉡ ${ones === 9 ? 8 : ones + 1}`
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCardLayoutE09H',
          input: {
            mode: 'textBox',
            lines: [`${num}${H.josa(num, '은는')} 10개씩 묶음 ㉠개와 낱개 ㉡개입니다.`]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${num}$${H.josa(num, '은는')} $10$개씩 묶음 $${tens}$개와 낱개 $${ones}$개이므로 ㉠은 $${tens}$, ㉡은 $${ones}$이다.`
      };
    }
  });

  return {
    unit: 'e103a',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e103a',e)}}
