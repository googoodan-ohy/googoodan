// ---- w402
if(!CALLS['w402']){CALLS['w402']=1;try{
REGISTER((function (H) {
  const T = [];

  const KR = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  function read4(n) {
    const d3 = Math.floor(n / 1000) % 10;
    const d2 = Math.floor(n / 100) % 10;
    const d1 = Math.floor(n / 10) % 10;
    const d0 = n % 10;
    let s = '';
    if (d3) s += (d3 === 1 ? '' : KR[d3]) + '천';
    if (d2) s += (d2 === 1 ? '' : KR[d2]) + '백';
    if (d1) s += (d1 === 1 ? '' : KR[d1]) + '십';
    if (d0) s += KR[d0];
    return s;
  }

  // 묶음 1 (번호 1) - 2단계
  T.push({
    id: 'w40201',
    name: '1 다섯 자리 수 읽기',
    pages: [1],
    level: 2,
    gen(R) {
      const d4 = R.int(2, 9);
      const d3 = R.int(2, 9);
      const d2 = R.int(2, 9);
      const d1 = R.int(2, 9);
      const d0 = R.int(2, 9);
      const num = d4 * 10000 + d3 * 1000 + d2 * 100 + d1 * 10 + d0;
      const tail = num % 10000;
      const ans = KR[d4] + '만 ' + read4(tail);
      const w1 = KR[d4] + '만 ' + read4(d2 * 1000 + d3 * 100 + d1 * 10 + d0);
      const w2 = KR[d4] + '만 ' + read4(d3 * 1000 + d2 * 100 + d0 * 10 + d1);
      const w3 = KR[d3] + '만 ' + read4(d4 * 1000 + d2 * 100 + d1 * 10 + d0);
      const w4 = KR[d4] + '천' + read4(tail);
      const w5 = KR[d4] + '만 ' + read4(d3 * 1000 + d1 * 100 + d2 * 10 + d0);
      const { choices, answer } = H.choices(R, ans, [w1, w2, w3, w4, w5, KR[d4 % 8 + 2] + '만 ' + read4(tail), KR[d4] + '만 ' + read4(tail + (d2 < 9 ? 100 : -100)), KR[d4] + '만 ' + read4(tail + (d1 < 9 ? 10 : -10))]);
      return {
        question: '수를 바르게 읽은 것을 고르세요.',
        figure: { tool: 'drawNumCardBoxE109H', input: { mode: 'textBox', lines: [String(num)] } },
        choices,
        answer,
        solution: `$${num}$은 ${ans}이라고 읽는다.`
      };
    }
  });

  // 묶음 2 (번호 2) - 3단계
  T.push({
    id: 'w40202',
    name: '2 여덟 자리 수 읽기',
    pages: [2],
    level: 3,
    gen(R) {
      const m3 = R.int(2, 9), m2 = R.int(2, 9), m1 = R.int(2, 9), m0 = R.int(1, 9);
      const u3 = 0, u2 = R.int(2, 9), u1 = R.int(2, 9), u0 = R.int(1, 9);
      const man = m3 * 1000 + m2 * 100 + m1 * 10 + m0;
      const il = u3 * 1000 + u2 * 100 + u1 * 10 + u0;
      const numStr = String(man) + String(il).padStart(4, '0');
      const ans = read4(man) + '만 ' + read4(il);
      const w1 = read4(man) + '만 ' + read4(u2 * 1000 + u1 * 10 + u0);
      const w2 = read4(m3 * 1000 + m1 * 100 + m2 * 10 + m0) + '만 ' + read4(il);
      const w3 = read4(man) + '만 ' + read4(u2 * 100 + u0 * 10 + u1);
      const w4 = read4(m3 * 1000 + m2 * 100 + m0 * 10 + m1) + '만 ' + read4(il);
      const w5 = read4(man) + '억 ' + read4(il);
      const { choices, answer } = H.choices(R, ans, [w1, w2, w3, w4, w5, read4(man + (m2 < 9 ? 100 : -100)) + '만 ' + read4(il), read4(man) + '만 ' + read4(il + (u1 < 9 ? 10 : -10)), read4(man) + '만 ' + read4(il + (u2 < 9 ? 100 : -100))]);
      return {
        question: '수를 바르게 읽은 것을 고르세요.',
        figure: { tool: 'drawNumCardBoxE109H', input: { mode: 'textBox', lines: [numStr] } },
        choices,
        answer,
        solution: `$${numStr}$은 ${ans}이라고 읽는다.`
      };
    }
  });

  // 묶음 3 (번호 3, 4) - 2단계
  T.push({
    id: 'w40203',
    name: '3 만의 자리 10배씩 뛰어 세기',
    pages: [3, 4],
    level: 2,
    gen(R) {
      const d = R.int(1, 9);
      const base = d * 10;
      const ans = `${base * 10}만, ${base * 100}만`;
      const wrongs = [
        `${base}만, ${base * 10}만`,
        `${base * 100}만, ${base * 1000}만`,
        `${d}억, ${d * 10}억`,
        `${base * 10}만, ${d}억`,
        `${base * 100}만, ${d * 10}억`
      ];
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPlaceDiagE109H',
          input: { mode: 'chain10x', items: [`${base}만`, '㉠', '㉡'], stepLabel: '10배' }
        },
        choices,
        answer,
        solution: `${base}만의 $10$배는 ${base * 10}만이고, ${base * 10}만의 $10$배는 ${base * 100}만이다.`
      };
    }
  });

  // 묶음 4 (번호 5, 6) - 3단계
  T.push({
    id: 'w40204',
    name: '4 천만 자리 수의 자릿값 표와 합',
    pages: [5, 6],
    level: 3,
    gen(R) {
      const digits = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 4);
      const [a, b, c, d] = digits;
      const numStr = `${a}${b}${c}${d}0000`;
      const mode = R.int(0, 1);
      let tableDigits, eqLines, ans, wrongs, sol;
      if (mode === 0) {
        tableDigits = [a, '㉠', c, '㉡', 0, 0, 0, 0];
        eqLines = [
          `${numStr} = [㉢] + ${b}000000`,
          `+ [㉣] + ${d}0000`
        ];
        ans = `${b}, ${d}, ${a}0000000, ${c}00000`;
        wrongs = [
          `${d}, ${b}, ${a}0000000, ${c}00000`,
          `${b}, ${d}, ${a}000000, ${c}0000`,
          `${b}, ${d}, ${c}00000, ${a}0000000`,
          `${c}, ${d}, ${a}0000000, ${b}000000`,
          `${b}, ${c}, ${a}0000000, ${d}0000`
        ];
        sol = `백만의 자리 숫자는 $${b}$, 만의 자리 숫자는 $${d}$이고, $${a}$는 $${a}0000000$, $${c}$는 $${c}00000$을 나타낸다.`;
      } else {
        tableDigits = [a, b, '㉠', '㉡', 0, 0, 0, 0];
        eqLines = [
          `${numStr} = [㉢] + ${b}000000`,
          `+ [㉣] + ${d}0000`
        ];
        ans = `${c}, ${d}, ${a}0000000, ${c}00000`;
        wrongs = [
          `${d}, ${c}, ${a}0000000, ${c}00000`,
          `${c}, ${d}, ${a}000000, ${c}0000`,
          `${c}, ${d}, ${c}00000, ${a}0000000`,
          `${b}, ${d}, ${a}0000000, ${c}00000`,
          `${c}, ${d}, ${a}0000000, ${d}00000`
        ];
        sol = `십만의 자리 숫자는 $${c}$, 만의 자리 숫자는 $${d}$이고, $${a}$는 $${a}0000000$, $${c}$는 $${c}00000$을 나타낸다.`;
      }
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: `$${numStr}$을 표로 나타낸 것입니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPlaceDiagE109H',
          input: { mode: 'placeTable', digits: tableDigits, eqLines }
        },
        choices,
        answer,
        solution: sol
      };
    }
  });

  // 묶음 5 (번호 7, 8) - 3단계
  T.push({
    id: 'w40205',
    name: '5 100만, 10만, 1만의 개수로 수 나타내기',
    pages: [7, 8],
    level: 3,
    gen(R) {
      const a = R.int(12, 89);
      const b = R.int(1, 9);
      const c = R.int(1, 9);
      const totalMan = a * 100 + b * 10 + c;
      const ans = `${totalMan}만`;
      const wrongs = [
        `${a * 100 + c * 10 + b}만`,
        `${a * 10 + b * 10 + c}만`,
        `${a}${b}${c}0만`,
        `${totalMan}억`,
        `${(a + 1) * 100 + b * 10 + c}만`
      ];
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: '설명하는 수가 얼마인지 고르세요.',
        figure: {
          tool: 'drawNumCardBoxE109H',
          input: { mode: 'textBox', lines: [`100만이 ${a}개, 10만이 ${b}개, 1만이 ${c}개인 수`] }
        },
        choices,
        answer,
        solution: `$100$만이 $${a}$개이면 $${a * 100}$만이므로 모두 $${totalMan}$만이다.`
      };
    }
  });

  // 묶음 6 (번호 9) - 4단계
  T.push({
    id: 'w40206',
    name: '6 밑줄 친 숫자가 나타내는 수가 가장 큰 것',
    pages: [9],
    level: 4,
    gen(R) {
      const targetDigit = R.int(6, 9);
      // 5 numbers with underlined digit at different places:
      // places: 100만(10^6), 10만(10^5), 1만(10^4), 1000(10^3)
      // We want the 100만 place to be the largest.
      const makeNum = (len, uPosFromRight, uDig) => {
        const arr = [];
        for (let i = 0; i < len; i++) {
          arr.push(R.int(1, 9));
        }
        const uIdx = len - 1 - uPosFromRight;
        arr[uIdx] = uDig;
        return { text: arr.join(''), uIdx };
      };
      // Winner: uPosFromRight = 6 (백만의 자리)
      const winItem = makeNum(8, 6, targetDigit);
      const lose1 = makeNum(7, 5, R.int(7, 9)); // 십만의 자리
      const lose2 = makeNum(8, 5, R.int(6, 9)); // 십만의 자리
      const lose3 = makeNum(10, 4, R.int(7, 9)); // 만의 자리
      const lose4 = makeNum(7, 4, R.int(7, 9)); // 만의 자리

      const pool = [
        { item: winItem, isAns: true },
        { item: lose1, isAns: false },
        { item: lose2, isAns: false },
        { item: lose3, isAns: false },
        { item: lose4, isAns: false }
      ];
      const shuffled = R.shuffle(pool);
      const ansIdx = shuffled.findIndex(x => x.isAns) + 1;
      return {
        question: '밑줄 친 숫자가 나타내는 수가 가장 큰 것은 어느 것인지 고르세요.',
        figure: {
          tool: 'drawUnderlineNumE109H',
          input: { mode: 'choices5', items: shuffled.map(x => x.item) }
        },
        choices: ['①', '②', '③', '④', '⑤'],
        answer: ansIdx,
        solution: `${['①', '②', '③', '④', '⑤'][ansIdx - 1]}의 밑줄 친 숫자 $${targetDigit}$은 백만의 자리 숫자이므로 $${targetDigit}000000$을 나타내어 가장 크다.`
      };
    }
  });

  // 묶음 7 (번호 10) - 3단계
  T.push({
    id: 'w40207',
    name: '7 특정 숫자가 나타내는 값이 가장 큰 수',
    pages: [10],
    level: 3,
    gen(R) {
      const target = R.int(4, 8);
      const others = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== target);
      const makeWithPos = (len, posFromRight) => {
        const arr = [];
        for (let i = 0; i < len; i++) arr.push(R.pick(others));
        arr[len - 1 - posFromRight] = target;
        return '$' + arr.join('') + '$';
      };
      const correct = makeWithPos(8, 6); // 백만의 자리
      const w1 = makeWithPos(7, 4); // 만의 자리
      const w2 = makeWithPos(8, 3); // 천의 자리
      const w3 = makeWithPos(8, 5); // 십만의 자리
      const w4 = makeWithPos(8, 2); // 백의 자리
      const w5 = makeWithPos(7, 1); // 십의 자리
      const { choices, answer } = H.choices(R, correct, [w1, w2, w3, w4, w5]);
      return {
        question: `숫자 $${target}$${H.josa(target, '이가')} 나타내는 수가 가장 큰 것을 고르세요.`,
        choices,
        answer,
        solution: `${correct}에서 숫자 $${target}$은 백만의 자리 숫자이므로 $${target}000000$을 나타내어 가장 크다.`
      };
    }
  });

  // 묶음 8 (번호 11, 12) - 3단계
  T.push({
    id: 'w40208',
    name: '8 숫자 카드로 가장 작은 여섯 자리 수 만들기',
    pages: [11, 12],
    level: 3,
    gen(R) {
      const hasZero = R.int(0, 1) === 0;
      let cards;
      if (hasZero) {
        const picked = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 5);
        cards = R.shuffle([0, ...picked]);
      } else {
        cards = R.shuffle(R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 6));
      }
      const sorted = cards.slice().sort((a, b) => a - b);
      if (sorted[0] === 0) {
        sorted[0] = sorted[1];
        sorted[1] = 0;
      }
      const answer = Number(sorted.join(''));
      return {
        question: '숫자 카드를 한 번씩 사용하여 만들 수 있는 여섯 자리 수 중에서 가장 작은 수를 구하세요.',
        figure: {
          tool: 'drawNumCardBoxE109H',
          input: { mode: 'cards', cards }
        },
        answer,
        solution: `작은 숫자부터 높은 자리에 놓되 십만의 자리에는 $0$이 올 수 없으므로 가장 작은 수는 $${answer}$이다.`
      };
    }
  });

  // 묶음 9 (번호 13, 14) - 3단계
  T.push({
    id: 'w40209',
    name: '9 나타내는 수가 다른 하나 찾기 (만 단위)',
    pages: [13, 14],
    level: 3,
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(1, 9);
      const manCount = R.pick([a * 100 + b * 10, a * 1000 + b]);
      const korStr = read4(manCount) + '만';
      const trueNum = String(manCount) + '0000';
      const fakeNum = String(manCount) + '000';
      const items = [
        { text: `만이 ${manCount}개인 수`, isFake: false },
        { text: korStr, isFake: false },
        { text: fakeNum, isFake: true },
        { text: trueNum, isFake: false },
        { text: `10000이 ${manCount}개인 수`, isFake: false }
      ];
      const three = [items[0], items[1], items[2]];
      const labels = ['가', '나', '다'];
      const lines = three.map((it, i) => `${labels[i]}. ${it.text}`);
      const { choices, answer } = H.choices(R, '다', ['가', '나', '가, 나', '나, 다']);
      return {
        question: '나타내는 수가 다른 하나를 찾아 기호를 고르세요.',
        figure: {
          tool: 'drawNumCardBoxE109H',
          input: { mode: 'textBox', lines }
        },
        choices,
        answer,
        solution: `가와 나는 $${trueNum}$(${korStr})을 나타내고, 다는 $${fakeNum}$을 나타낸다.`
      };
    }
  });

  // 묶음 10 (번호 15, 16, 17) - 2단계
  T.push({
    id: 'w40210',
    name: '10 만·억 단위 10배씩 3단계 뛰어 세기',
    pages: [15, 16, 17],
    level: 2,
    gen(R) {
      const cases = [
        { start: '10만', a: '100만', b: '1000만', c: '1억', w1: '100만, 1000만, 100억', w2: '10만, 100만, 1000만', w3: '1000만, 1억, 10억', w4: '100만, 1억, 10억', w5: '100만, 1000만, 10억' },
        { start: '1억', a: '10억', b: '100억', c: '1000억', w1: '10억, 100억, 1조', w2: '100억, 1000억, 1조', w3: '1000만, 1억, 10억', w4: '10억, 1000억, 1조', w5: '1억, 10억, 100억' },
        { start: '20만', a: '200만', b: '2000만', c: '2억', w1: '200만, 2000만, 20억', w2: '20만, 200만, 2000만', w3: '2000만, 2억, 20억', w4: '200만, 2억, 20억', w5: '200만, 2000만, 2조' },
        { start: '30만', a: '300만', b: '3000만', c: '3억', w1: '300만, 3000만, 30억', w2: '30만, 300만, 3000만', w3: '3000만, 3억, 30억', w4: '300만, 3억, 30억', w5: '300만, 3000만, 3조' },
        { start: '40만', a: '400만', b: '4000만', c: '4억', w1: '400만, 4000만, 40억', w2: '40만, 400만, 4000만', w3: '4000만, 4억, 40억', w4: '400만, 4억, 40억', w5: '400만, 4000만, 4조' },
        { start: '50만', a: '500만', b: '5000만', c: '5억', w1: '500만, 5000만, 50억', w2: '50만, 500만, 5000만', w3: '5000만, 5억, 50억', w4: '500만, 5억, 50억', w5: '500만, 5000만, 5조' },
        { start: '2억', a: '20억', b: '200억', c: '2000억', w1: '20억, 200억, 2조', w2: '200억, 2000억, 2조', w3: '2000만, 2억, 20억', w4: '20억, 2000억, 2조', w5: '2억, 20억, 200억' },
        { start: '3억', a: '30억', b: '300억', c: '3000억', w1: '30억, 300억, 3조', w2: '300억, 3000억, 3조', w3: '3000만, 3억, 30억', w4: '30억, 3000억, 3조', w5: '3억, 30억, 300억' },
        { start: '4억', a: '40억', b: '400억', c: '4000억', w1: '40억, 400억, 4조', w2: '400억, 4000억, 4조', w3: '4000만, 4억, 40억', w4: '40억, 4000억, 4조', w5: '4억, 40억, 400억' },
        { start: '5억', a: '50억', b: '500억', c: '5000억', w1: '50억, 500억, 5조', w2: '500억, 5000억, 5조', w3: '5000만, 5억, 50억', w4: '50억, 5000억, 5조', w5: '5억, 50억, 500억' },
        { start: '60만', a: '600만', b: '6000만', c: '6억', w1: '600만, 6000만, 60억', w2: '60만, 600만, 6000만', w3: '6000만, 6억, 60억', w4: '600만, 6억, 60억', w5: '600만, 6000만, 6조' },
        { start: '70만', a: '700만', b: '7000만', c: '7억', w1: '700만, 7000만, 70억', w2: '70만, 700만, 7000만', w3: '7000만, 7억, 70억', w4: '700만, 7억, 70억', w5: '700만, 7000만, 7조' },
        { start: '80만', a: '800만', b: '8000만', c: '8억', w1: '800만, 8000만, 80억', w2: '80만, 800만, 8000만', w3: '8000만, 8억, 80억', w4: '800만, 8억, 80억', w5: '800만, 8000만, 8조' },
        { start: '90만', a: '900만', b: '9000만', c: '9억', w1: '900만, 9000만, 90억', w2: '90만, 900만, 9000만', w3: '9000만, 9억, 90억', w4: '900만, 9억, 90억', w5: '900만, 9000만, 9조' },
        { start: '6억', a: '60억', b: '600억', c: '6000억', w1: '60억, 600억, 6조', w2: '600억, 6000억, 6조', w3: '6000만, 6억, 60억', w4: '60억, 6000억, 6조', w5: '6억, 60억, 600억' },
        { start: '7억', a: '70억', b: '700억', c: '7000억', w1: '70억, 700억, 7조', w2: '700억, 7000억, 7조', w3: '7000만, 7억, 70억', w4: '70억, 7000억, 7조', w5: '7억, 70억, 700억' },
        { start: '8억', a: '80억', b: '800억', c: '8000억', w1: '80억, 800억, 8조', w2: '800억, 8000억, 8조', w3: '8000만, 8억, 80억', w4: '80억, 8000억, 8조', w5: '8억, 80억, 800억' },
        { start: '9억', a: '90억', b: '900억', c: '9000억', w1: '90억, 900억, 9조', w2: '900억, 9000억, 9조', w3: '9000만, 9억, 90억', w4: '90억, 9000억, 9조', w5: '9억, 90억, 900억' },
        { start: '1만', a: '10만', b: '100만', c: '1000만', w1: '10만, 100만, 1억', w2: '100만, 1000만, 1억', w3: '1만, 10만, 100만', w4: '10만, 1000만, 1억', w5: '1000, 1만, 10만' },
        { start: '2만', a: '20만', b: '200만', c: '2000만', w1: '20만, 200만, 2억', w2: '200만, 2000만, 2억', w3: '2만, 20만, 200만', w4: '20만, 2000만, 2억', w5: '2000, 2만, 20만' }
      ];
      const item = R.pick(cases);
      const ans = `${item.a}, ${item.b}, ${item.c}`;
      const { choices, answer } = H.choices(R, ans, [item.w1, item.w2, item.w3, item.w4, item.w5]);
      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawBigNumFlowE110H',
          input: { mode: 'arcTop', items: [item.start, '㉠', '㉡', '㉢'], stepLabel: '10배' }
        },
        choices,
        answer,
        solution: `${item.start}부터 $10$배씩 커지므로 차례로 ${item.a}, ${item.b}, ${item.c}이다.`
      };
    }
  });

  // 묶음 11 (번호 18, 19) - 4단계
  T.push({
    id: 'w40211',
    name: '11 천억 자리 수의 자릿값 표와 합',
    pages: [18, 19],
    level: 4,
    gen(R) {
      const [a, b, c, d] = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 4);
      const numStr = `${a}${b}${c}${d}00000000`;
      const vA = `${a}00000000000`;
      const vB = `${b}0000000000`;
      const vC = `${c}000000000`;
      const vD = `${d}00000000`;
      const ans = `${vA}, ${vB}`;
      const wrongs = [
        `${vB}, ${vA}`,
        `${a}0000000000, ${b}000000000`,
        `${a}000000000000, ${b}00000000000`,
        `${vA}, ${vC}`,
        `${vB}, ${vC}`
      ];
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: `$${numStr}$은 얼마만큼의 수인지 알아보려고 합니다. ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요. (단, 큰 수부터 차례로 씁니다.)`,
        figure: {
          tool: 'drawPlaceTableE110H',
          input: {
            mode: 'placeGrid',
            digits: numStr,
            footerEq: `${numStr} = [㉠] + [㉡] + ${vC} + ${vD}`
          }
        },
        choices,
        answer,
        solution: `천억의 자리 숫자 $${a}$는 $${vA}$을 나타내고, 백억의 자리 숫자 $${b}$는 $${vB}$을 나타낸다.`
      };
    }
  });

  // 묶음 12 (번호 20, 21) - 3단계
  T.push({
    id: 'w40212',
    name: '12 억 단위 수를 각 자리 숫자가 나타내는 값의 합으로 나타내기',
    pages: [20, 21],
    level: 3,
    gen(R) {
      const [a, b, c, d] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4);
      const numStr = `${a}${b}${c}${d}00000000`;
      const vA = `${a}00000000000`;
      const vB = `${b}0000000000`;
      const vC = `${c}000000000`;
      const vD = `${d}00000000`;
      const ans = `${vA}, ${vB}, ${vC}, ${vD}`;
      const wrongs = [
        `${a}0000000000, ${b}000000000, ${c}00000000, ${d}0000000`,
        `${vD}, ${vC}, ${vB}, ${vA}`,
        `${vA}, ${vC}, ${vB}, ${vD}`,
        `${a}000000000000, ${vB}, ${vC}, ${vD}`,
        `${vA}, ${vB}, ${c}0000000, ${d}000000`
      ];
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: `$${numStr}$을 각 자리의 숫자가 나타내는 값의 합으로 나타내려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요. (단, 큰 수부터 차례로 씁니다.)`,
        figure: {
          tool: 'drawBigNumBoxE110H',
          input: {
            mode: 'textBox',
            lines: [
              `${numStr}`,
              `= [㉠] + [㉡] + [㉢] + [㉣]`
            ]
          }
        },
        choices,
        answer,
        solution: `$${numStr} = ${vA} + ${vB} + ${vC} + ${vD}$이다.`
      };
    }
  });

  // 묶음 13 (번호 22) - 3단계
  T.push({
    id: 'w40213',
    name: '13 12자리 수에서 밑줄 친 두 숫자가 나타내는 값',
    pages: [22],
    level: 3,
    gen(R) {
      const sameDig = R.int(2, 8);
      const others = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== sameDig);
      const arr = [];
      for (let i = 0; i < 12; i++) arr.push(R.pick(others));
      // idx 1 (백억: 10^10) and idx 5 (백만: 10^6)
      arr[1] = sameDig;
      arr[5] = sameDig;
      const numStr = arr.join('');
      const v1 = `${sameDig}0000000000`;
      const v2 = `${sameDig}000000`;
      const ans = `${v1}, ${v2}`;
      const wrongs = [
        `${v2}, ${v1}`,
        `${sameDig}00000000000, ${sameDig}0000000`,
        `${sameDig}000000000, ${sameDig}00000`,
        `${v1}, ${sameDig}0000000`,
        `${sameDig}000000000, ${v2}`
      ];
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: '㉠과 ㉡이 나타내는 수는 각각 얼마인지 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDigitMarkE110H',
          input: {
            mode: 'singleMarks',
            num: numStr,
            marks: [{ idx: 1, label: '㉠' }, { idx: 5, label: '㉡' }]
          }
        },
        choices,
        answer,
        solution: `㉠은 백억의 자리 숫자이므로 $${v1}$을 나타내고, ㉡은 백만의 자리 숫자이므로 $${v2}$을 나타낸다.`
      };
    }
  });

  // 묶음 14 (번호 23) - 2단계
  T.push({
    id: 'w40214',
    name: '14 천억의 자리와 백만의 자리 숫자가 나타내는 값',
    pages: [23],
    level: 2,
    gen(R) {
      const sameDig = R.int(2, 9);
      const others = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== sameDig);
      const arr = [];
      for (let i = 0; i < 9; i++) arr.push(R.pick(others));
      arr.push(0, 0, 0);
      arr[0] = sameDig; // 천억: 10^11
      arr[5] = sameDig; // 백만: 10^6
      const numStr = arr.join('');
      const v1 = `${sameDig}00000000000`;
      const v2 = `${sameDig}000000`;
      const ans = `${v1}, ${v2}`;
      const wrongs = [
        `${v2}, ${v1}`,
        `${sameDig}0000000000, ${sameDig}000000`,
        `${sameDig}00000000000, ${sameDig}0000000`,
        `${sameDig}000000000000, ${sameDig}000000`,
        `${sameDig}0000000000, ${sameDig}00000`
      ];
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: '㉠과 ㉡이 나타내는 수는 각각 얼마인지 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDigitMarkE110H',
          input: {
            mode: 'singleMarks',
            num: numStr,
            marks: [{ idx: 0, label: '㉠' }, { idx: 5, label: '㉡' }]
          }
        },
        choices,
        answer,
        solution: `㉠은 천억의 자리 숫자이므로 $${v1}$을 나타내고, ㉡은 백만의 자리 숫자이므로 $${v2}$을 나타낸다.`
      };
    }
  });

  // 묶음 15 (번호 24, 25) - 4단계
  T.push({
    id: 'w40215',
    name: '15 나타내는 수가 나머지 넷과 다른 하나 찾기 (억 단위)',
    pages: [24, 25],
    level: 4,
    gen(R) {
      const d = R.int(2, 9);
      const type = R.int(0, 2);
      let c1, c2, c3, c4, wrong, sol;
      if (type === 0) {
        // d * 10억 (예: 90억 = 9000000000)
        c1 = `$${d}000000000$`;
        c2 = `십억이 $${d}$개인 수`;
        c3 = `${KR[d]}십억`;
        c4 = `$10$이 $${d}00000000$개인 수`;
        wrong = `$100$억보다 $10$ 작은 수`;
        sol = `나머지 넷은 모두 $${d}0$억($${d}000000000$)을 나타내지만, $100$억보다 $10$ 작은 수는 $9999999990$이다.`;
      } else if (type === 1) {
        // d * 100억 (예: 800억 = 80000000000)
        c1 = `$${d}0000000000$`;
        c2 = `$100000$이 $${d}00000$개인 수`;
        c3 = `$900$억보다 $${9 - d}0000000000$만큼 더 작은 수`;
        if (d === 9) c3 = `$1000$억보다 $10000000000$만큼 더 작은 수`;
        c4 = `${KR[d]}백억`;
        wrong = `$100$의 $${d}000000000$배인 수`;
        sol = `나머지 넷은 모두 $${d}00$억($${d}0000000000$)을 나타내지만, $100$의 $${d}000000000$배인 수는 $${d}000$억이다.`;
      } else {
        // d * 1억 (예: 5억 = 500000000)
        c1 = `$${d}00000000$`;
        c2 = `억이 $${d}$개인 수`;
        c3 = `${KR[d]}억`;
        c4 = `$10000$이 $${d}0000$개인 수`;
        wrong = `$10$억보다 $${10 - d}0000000$ 작은 수`;
        sol = `나머지 넷은 모두 $${d}$억($${d}00000000$)을 나타내지만, $10$억보다 $${10 - d}0000000$ 작은 수는 $${100 - (10 - d)}0000000$이다.`;
      }
      const wExtra = `$${d}0000000$`;
      const pool = [c1, c2, c3, c4];
      const idx = R.int(0, 4);
      const ch = R.shuffle(pool);
      ch.splice(idx, 0, wrong);
      return {
        question: '나타내는 수가 나머지 넷과 다른 하나는 어느 것인지 고르세요.',
        choices: ch,
        answer: idx + 1,
        solution: sol
      };
    }
  });

  // 묶음 16 (번호 26) - 3단계
  T.push({
    id: 'w40216',
    name: '16 억, 만, 일의 개수로 주어진 수를 숫자로 나타내기 (3단계)',
    pages: [26],
    level: 3,
    gen(R) {
      const eok = R.int(100, 999);
      const man = R.int(11, 99);
      const il = R.int(100, 999);
      const ans = `${eok}00${man}0${il}`;
      const wrongs = [
        `${eok}${man}${il}`,
        `${eok}0${man}00${il}`,
        `${eok}00${man}${il}`,
        `${eok}0${man}0${il}`,
        `${eok}000${man}0${il}`
      ];
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: '다음을 숫자로 바르게 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawBigNumBoxE110H',
          input: { mode: 'textBox', lines: [`억이 ${eok}개, 만이 ${man}개, 1이 ${il}개인 수`] }
        },
        choices,
        answer,
        solution: `억이 $${eok}$개이면 $${eok}$억, 만이 $${man}$개이면 $${man}$만, $1$이 $${il}$개이면 $${il}$이므로 $${ans}$이다.`
      };
    }
  });

  // 묶음 17 (번호 27) - 4단계
  T.push({
    id: 'w40217',
    name: '17 억, 만, 일의 개수로 주어진 수를 숫자로 나타내기 (4단계)',
    pages: [27],
    level: 4,
    gen(R) {
      const eok = R.int(1, 9) * 1000 + R.int(1, 9) * 10 + R.int(1, 9); // 예: 3021
      const man = R.int(1, 9) * 1000 + R.int(1, 9); // 예: 5003
      const il = R.int(100, 999); // 예: 281
      const ans = `${eok}${man}0${il}`;
      const wrongs = [
        `${eok}${man}${il}`,
        `${eok}0${man}${il}`,
        `${eok}${man}${il}0`,
        `${eok}0${man}0${il}`,
        `${Math.floor(eok / 1000)}${eok % 100}${man}0${il}`
      ];
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: '㉠ 안에 알맞은 수를 고르세요.',
        figure: {
          tool: 'drawBigNumBoxE110H',
          input: {
            mode: 'textBox',
            lines: [
              `억이 ${eok}개, 만이 ${man}개,`,
              `일이 ${il}개인 수는 [㉠]입니다.`
            ]
          }
        },
        choices,
        answer,
        solution: `억이 $${eok}$개, 만이 $${man}$개, 일이 $${il}$개인 수는 $${ans}$이다.`
      };
    }
  });

  // 묶음 18 (번호 28, 29) - 4단계
  T.push({
    id: 'w40218',
    name: '18 일기에서 밑줄 친 큰 수를 쓰고 읽기',
    pages: [28, 29],
    level: 4,
    gen(R) {
      const sceneType = R.int(0, 1);
      const eok = R.int(1, 19);
      const manH = R.int(2, 9);
      const manT = R.int(1, 9);
      const man = manH * 1000 + manT * 100; // 예: 8400
      const uText = `${eok}억 ${man}만`;
      const numStr = `${eok}${man}0000`;
      const korStr = `${read4(eok)}억 ${read4(man)}만`;

      let lines;
      if (sceneType === 0) {
        lines = [
          '부모님과 함께 천문대에 갔다.',
          '그곳에서 행성에 대해 알아보았다.',
          '천체 망원경으로 행성을 보았는데 행성의',
          `지름은 약 ${R.int(5, 15)}만 km이고, 지구에서 행성`,
          `까지의 거리는 ${uText} km라고 한다.`,
          '우주 여행을 하고 싶다.'
        ];
      } else {
        lines = [
          '부모님과 함께 자연사 박물관에 갔다.',
          '그곳에서 공룡 만들기 체험을 하였다.',
          `이 공룡은 ${uText} 년 전부터 1억`,
          '1500만 년 전까지 살았다고 한다. 크기가',
          '약 4~5m이고 체중이 1000~1500kg이었',
          '다고 한다.'
        ];
      }

      const ans = `쓰기: ${numStr}, 읽기: ${korStr}`;
      const wrongs = [
        `쓰기: ${eok}${man}000, 읽기: ${korStr}`,
        `쓰기: ${eok}0${man}0000, 읽기: ${korStr}`,
        `쓰기: ${numStr}, 읽기: ${read4(eok)}억 ${KR[manH]}백${KR[manT]}십만`,
        `쓰기: ${eok}${manH}${manT}00000, 읽기: ${read4(eok)}억 ${KR[manH]}백${KR[manT]}십만`,
        `쓰기: ${numStr}, 읽기: ${read4(eok)}만 ${read4(man)}`
      ];
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: '일기에서 밑줄 친 부분을 수로 쓰고 읽은 것으로 바른 것을 고르세요.',
        figure: {
          tool: 'drawBigNumSceneE110H',
          input: {
            mode: 'diary',
            date: '○월 ○일 ○요일',
            weather: 'sun',
            underline: uText,
            lines
          }
        },
        choices,
        answer,
        solution: `${uText}은 $${numStr}$이라 쓰고 ${korStr}이라고 읽는다.`
      };
    }
  });

  // 묶음 19 (번호 30, 31, 32, 33) - 2단계
  T.push({
    id: 'w40219',
    name: '19 억과 조 단위 10배씩 뛰어 세기',
    pages: [30, 31, 32, 33],
    level: 2,
    gen(R) {
      const mode = R.int(0, 1);
      const d = R.int(1, 9);
      if (mode === 0) {
        // 10억 -> 100억 -> ㉠ -> ㉡ (또는 d*10억)
        const s1 = `${d * 10}억`;
        const s2 = `${d * 100}억`;
        const a = `${d * 1000}억`;
        const b = `${d}조`;
        const ans = `${a}, ${b}`;
        const wrongs = [
          `${d * 100}억, ${d * 1000}억`,
          `${d}조, ${d * 10}조`,
          `${a}, ${d * 10000}억`,
          `${d * 1000}만, ${d}억`,
          `${a}, ${d * 10}조`
        ];
        const { choices, answer } = H.choices(R, ans, wrongs);
        return {
          question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawBigNumFlowE110H',
            input: { mode: 'arcTop', items: [s1, s2, '㉠', '㉡'], stepLabel: '10배' }
          },
          choices,
          answer,
          solution: `${s2}의 $10$배는 ${a}이고, ${a}의 $10$배는 ${b}이다.`
        };
      } else {
        // 1조 -> ㉠ -> ㉡ -> ㉢ (또는 d조)
        const s1 = `${d}조`;
        const a = `${d * 10}조`;
        const b = `${d * 100}조`;
        const c = `${d * 1000}조`;
        const ans = `${a}, ${b}, ${c}`;
        const wrongs = [
          `${d}조, ${a}, ${b}`,
          `${b}, ${c}, ${d * 10000}조`,
          `${d * 10}억, ${d * 100}억, ${d * 1000}억`,
          `${a}, ${b}, ${d}경`,
          `${a}, ${c}, ${d * 10000}조`
        ];
        const { choices, answer } = H.choices(R, ans, wrongs);
        return {
          question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawBigNumFlowE110H',
            input: { mode: 'arcTop', items: [s1, '㉠', '㉡', '㉢'], stepLabel: '10배' }
          },
          choices,
          answer,
          solution: `${s1}부터 $10$배씩 커지므로 차례로 ${a}, ${b}, ${c}이다.`
        };
      }
    }
  });

  // 묶음 20 (번호 34, 35) - 3단계
  T.push({
    id: 'w40220',
    name: '20 한글로 적힌 조 단위 수를 조, 억, 만, 일 단위로 나타내기',
    pages: [34, 35],
    level: 3,
    gen(R) {
      const jo = R.pick([R.int(2, 9), R.int(1, 9) * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10]);
      const eok = R.pick([R.int(1, 9) * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9), R.int(1, 9) * 100 + R.int(1, 9)]);
      const man = R.pick([R.int(1, 9) * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9), R.int(1, 9) * 1000 + R.int(1, 9) * 100 + R.int(1, 9)]);
      const il = R.int(2, 9) * 1000;
      const korText = `${read4(jo)}조 ${read4(eok)}억 ${read4(man)}만 ${read4(il)}`;
      const ans = `${jo}, ${eok}, ${man}, ${il}`;
      const wrongs = [
        `${jo}, ${eok}, ${man}, ${il / 10}`,
        `${jo}, ${man}, ${eok}, ${il}`,
        `${eok}, ${jo}, ${man}, ${il}`,
        `${jo}, ${eok + 10}, ${man}, ${il}`,
        `${jo}, ${eok}, ${man + 10}, ${il}`
      ];
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawBigNumBoxE110H',
          input: {
            mode: 'textBox',
            lines: [
              korText,
              '= [㉠]조 [㉡]억 [㉢]만 [㉣]'
            ]
          }
        },
        choices,
        answer,
        solution: `${korText}은 $${jo}$조 $${eok}$억 $${man}$만 $${il}$이다.`
      };
    }
  });

  // 묶음 21 (번호 36, 37) - 3단계
  T.push({
    id: 'w40221',
    name: '21 조 단위 수에서 밑줄 친 두 숫자가 나타내는 값',
    pages: [36, 37],
    level: 3,
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        // 14자리 수 (십조 ~ 일): idx 1 (조: 10^12), idx 6 (천만: 10^7)
        const d1 = R.int(1, 9);
        const d2 = R.int(2, 9);
        const arr = [R.int(2, 9), d1, R.int(1, 9), R.int(1, 9), R.int(1, 9), R.int(1, 9), d2, 0, 0, 0, 0, 0, 0, 0];
        const numStr = arr.join('');
        const v1 = `${d1}000000000000`;
        const v2 = `${d2}0000000`;
        const ans = `${v1}, ${v2}`;
        const wrongs = [
          `${v2}, ${v1}`,
          `${d1}00000000000, ${d2}000000`,
          `${d1}0000000000000, ${d2}00000000`,
          `${v1}, ${d2}000000`,
          `${d1}00000000000, ${v2}`
        ];
        const { choices, answer } = H.choices(R, ans, wrongs);
        return {
          question: '㉠과 ㉡이 나타내는 값은 각각 얼마인지 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawDigitMarkE110H',
            input: {
              mode: 'singleMarks',
              num: numStr,
              marks: [{ idx: 1, label: '㉠' }, { idx: 6, label: '㉡' }]
            }
          },
          choices,
          answer,
          solution: `㉠은 조의 자리 숫자이므로 $${v1}$을 나타내고, ㉡은 천만의 자리 숫자이므로 $${v2}$을 나타낸다.`
        };
      } else {
        // 15자리 수 (백조 ~ 일): idx 0 (백조: 10^14), idx 3 (천억: 10^11)
        const d1 = R.int(2, 9);
        const d2 = R.int(2, 9);
        const arr = [d1, R.int(1, 9), R.int(1, 9), d2, R.int(1, 9), R.int(1, 9), R.int(1, 9), R.int(1, 9), 0, 0, 0, 0, 0, 0, 0];
        const numStr = arr.join('');
        const v1 = `${d1}00000000000000`;
        const v2 = `${d2}00000000000`;
        const ans = `${v1}, ${v2}`;
        const wrongs = [
          `${v2}, ${v1}`,
          `${d1}0000000000000, ${d2}0000000000`,
          `${d1}000000000000000, ${d2}000000000000`,
          `${v1}, ${d2}0000000000`,
          `${d1}0000000000000, ${v2}`
        ];
        const { choices, answer } = H.choices(R, ans, wrongs);
        return {
          question: '㉠과 ㉡이 나타내는 값은 각각 얼마인지 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawDigitMarkE110H',
            input: {
              mode: 'singleMarks',
              num: numStr,
              marks: [{ idx: 0, label: '㉠' }, { idx: 3, label: '㉡' }]
            }
          },
          choices,
          answer,
          solution: `㉠은 백조의 자리 숫자이므로 $${v1}$을 나타내고, ㉡은 천억의 자리 숫자이므로 $${v2}$을 나타낸다.`
        };
      }
    }
  });

  // 묶음 22 (번호 38, 39) - 4단계
  T.push({
    id: 'w40222',
    name: '22 1조, 1억, 1만, 1의 개수로 주어진 수를 숫자로 나타내기',
    pages: [38, 39],
    level: 4,
    gen(R) {
      const rand4 = () => R.int(1, 9) * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9);
      const rand3 = () => R.int(1, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9);
      const jo = rand3();
      const eok = rand4();
      const man = rand4();
      const il = rand4();
      const ans = `${jo}${eok}${man}${il}`;
      const wrongs = [
        `${jo}${man}${eok}${il}`,
        `${jo}${eok}${il}${man}`,
        `${eok}${jo}${man}${il}`,
        `${jo}0${eok}${man}${il}`,
        `${jo}${eok}0${man}${il}`
      ];
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: '다음을 숫자로 바르게 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawBigNumBoxE110H',
          input: {
            mode: 'textBox',
            lines: [
              `1조가 ${jo}개, 1억이 ${eok}개, 1만이 ${man}개,`,
              `1이 ${il}개인 수`
            ]
          }
        },
        choices,
        answer,
        solution: `$1$조가 $${jo}$개, $1$억이 $${eok}$개, $1$만이 $${man}$개, $1$이 $${il}$개인 수는 $${ans}$이다.`
      };
    }
  });

  // 묶음 23 (번호 40) - 2단계
  T.push({
    id: 'w40223',
    name: '23 천조 단위 한글 수를 숫자로 나타내기',
    pages: [40],
    level: 2,
    gen(R) {
      const d3 = R.int(2, 9);
      const d2 = R.int(2, 9);
      const d1 = R.int(2, 9);
      const joVal = d3 * 1000 + d2 * 100 + d1 * 10;
      const korStr = `${read4(joVal)}조`;
      const ans = `${joVal}000000000000`;
      const wrongs = [
        `${joVal}00000000000`,
        `${joVal}0000000000000`,
        `${joVal}00000000`,
        `${d3}${d2}0${d1}000000000000`,
        `${d3}0${d2}${d1}000000000000`
      ];
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: '다음을 숫자로 바르게 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawBigNumBoxE110H',
          input: { mode: 'textBox', lines: [korStr] }
        },
        choices,
        answer,
        solution: `${korStr}는 숫자로 $${ans}$이다.`
      };
    }
  });

  // 묶음 24 (번호 41, 42) - 4단계
  T.push({
    id: 'w40224',
    name: '24 표에서 조와 억 단위 금액을 여러 가지 방법으로 나타내기',
    pages: [41, 42],
    level: 4,
    gen(R) {
      const lJo = R.int(1, 4);
      const lEok = R.pick([R.int(2, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9), R.int(2, 9) * 1000 + R.int(1, 9) * 10 + R.int(1, 9)]);
      const rJo = R.int(1, 4);
      const rEok = R.pick([R.int(2, 9) * 10 + R.int(1, 9), R.int(2, 9) * 100 + R.int(1, 9) * 10]);

      const lNum = `${lJo}${String(lEok).padStart(4, '0')}00000000`;
      const lMix = `${lJo}조 ${lEok}억`;
      const lKor = `${read4(lJo)}조 ${read4(lEok)}억`;

      const rNum = `${rJo}${String(rEok).padStart(4, '0')}00000000`;
      const rMix = `${rJo}조 ${rEok}억`;
      const rKor = `${read4(rJo)}조 ${read4(rEok)}억`;

      const ans = `${rNum}, ${rMix}`;
      const wrongs = [
        `${rJo}${rEok}00000000, ${rMix}`,
        `${rJo}${String(rEok).padStart(3, '0')}00000000, ${rMix}`,
        `${rNum}, ${rJo}조 ${rEok * 10}억`,
        `${rJo}${String(rEok).padStart(4, '0')}0000000, ${rMix}`,
        `${rNum}, ${rJo * 10}조 ${rEok}억`
      ];
      const { choices, answer } = H.choices(R, ans, wrongs);
      const col1Name = R.pick(['생활 지원', '시설 지원', '문화 지원']);
      return {
        question: '어느 지역에서 한 해 동안 지원한 금액을 나타낸 표입니다. ㉠, ㉡에 알맞은 금액을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawPlaceTableE110H',
          input: {
            mode: 'readTable',
            headers: ['구분', col1Name, '교육 지원'],
            rows: [
              ['금액(원)', lNum, '㉠'],
              ['금액(원)', lMix, '㉡'],
              ['금액(원)', lKor, rKor]
            ]
          }
        },
        choices,
        answer,
        solution: `${rKor}은 숫자로 $${rNum}$이고, 조와 억 단위를 사용하여 나타내면 ${rMix}이다.`
      };
    }
  });

  // 묶음 25 (번호 43, 44) - 4단계
  T.push({
    id: 'w40225',
    name: '25 큰 수에 대해 잘못 말한 사람 찾기',
    pages: [43, 44],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1);
      const jo1 = R.int(2, 9) * 100 + R.int(1, 9) * 10 + R.int(1, 9);
      const eok2 = R.int(2, 9) * 1000 + R.int(1, 9) * 100 + R.int(1, 9) * 10;
      const jo3 = R.int(2, 9) * 1000 + R.int(2, 9) * 100 + R.int(1, 9);
      const eok3 = R.int(2, 9) * 10 + R.int(1, 9);

      let kids, correctName, sol;
      if (mode === 0) {
        // 지후가 틀림 (2496억을 24960000000이라 함 - 0이 7개 또는 9개)
        const fakeZeros = '0000000';
        kids = [
          { name: '나희', role: 'girl', side: 'left', lines: [`${jo1}조는 1조가 ${jo1}개인 수야.`] },
          { name: '지후', role: 'boy', side: 'right', lines: [`${eok2}억은`, `${eok2}${fakeZeros}이라고 써.`] },
          { name: '현석', role: 'boy', side: 'left', lines: [`${jo3}00${eok3}00000000은`, `${jo3}조 ${eok3}억이라고 쓸 수 있어.`] }
        ];
        correctName = '지후';
        sol = `$${eok2}$억은 $${eok2}00000000$이라고 써야 하므로 잘못 말한 사람은 지후이다.`;
      } else {
        // 현석이 틀림 (3205006900000000인데 0 하나 빠뜨린 수를 제시)
        const fakeNum = `${jo3}0${eok3}00000000`;
        kids = [
          { name: '지후', role: 'boy', side: 'right', lines: [`${eok2}억은`, `${eok2}00000000이라고 써.`] },
          { name: '현석', role: 'boy', side: 'left', lines: [`${fakeNum}은 ${jo3}조`, `${eok3}억이라고 쓸 수 있어.`] },
          { name: '미라', role: 'girl', side: 'right', lines: [`${jo1}조는 1조가 ${jo1}개인`, `수야.`] }
        ];
        correctName = '현석';
        sol = `$${jo3}$조 $${eok3}$억은 $${jo3}00${eok3}00000000$이므로 잘못 말한 사람은 현석이다.`;
      }
      const others = kids.map(k => k.name).filter(n => n !== correctName);
      const wrongs = [others[0], others[1], others.join(', '), others[0] + ', ' + correctName];
      const { choices, answer } = H.choices(R, correctName, wrongs);
      return {
        question: '잘못 말한 사람의 이름을 고르세요.',
        figure: {
          tool: 'drawBigNumSceneE110H',
          input: { mode: 'kidsTalk', kids }
        },
        choices,
        answer,
        solution: sol
      };
    }
  });

  // 묶음 26 (번호 45) - 3단계
  T.push({
    id: 'w40226',
    name: '26 억의 앞뒤 10배씩 뛰어 세기',
    pages: [45],
    level: 3,
    gen(R) {
      const cases = [
        { mid: '1억', a: '1000만', b: '10억', c: '100억', d: '1000억', w1: '100만, 10억, 100억, 1000억', w2: '1000만, 100억, 1000억, 1조', w3: '1000만, 10억, 100억, 1조', w4: '100만, 1000만, 10억, 100억', w5: '1000만, 1억, 10억, 100억' },
        { mid: '1조', a: '1000억', b: '10조', c: '100조', d: '1000조', w1: '100억, 10조, 100조, 1000조', w2: '1000억, 100조, 1000조, 1경', w3: '1000억, 10조, 100조, 1경', w4: '100억, 1000억, 10조, 100조', w5: '1000억, 1조, 10조, 100조' },
        { mid: '2억', a: '2000만', b: '20억', c: '200억', d: '2000억', w1: '200만, 20억, 200억, 2000억', w2: '2000만, 200억, 2000억, 2조', w3: '2000만, 20억, 200억, 2조', w4: '200만, 2000만, 20억, 200억', w5: '2000만, 2억, 20억, 200억' },
        { mid: '3억', a: '3000만', b: '30억', c: '300억', d: '3000억', w1: '300만, 30억, 300억, 3000억', w2: '3000만, 300억, 3000억, 3조', w3: '3000만, 30억, 300억, 3조', w4: '300만, 3000만, 30억, 300억', w5: '3000만, 3억, 30억, 300억' },
        { mid: '4억', a: '4000만', b: '40억', c: '400억', d: '4000억', w1: '400만, 40억, 400억, 4000억', w2: '4000만, 400억, 4000억, 4조', w3: '4000만, 40억, 400억, 4조', w4: '400만, 4000만, 40억, 400억', w5: '4000만, 4억, 40억, 400억' },
        { mid: '5억', a: '5000만', b: '50억', c: '500억', d: '5000억', w1: '500만, 50억, 500억, 5000억', w2: '5000만, 500억, 5000억, 5조', w3: '5000만, 50억, 500억, 5조', w4: '500만, 5000만, 50억, 500억', w5: '5000만, 5억, 50억, 500억' },
        { mid: '6억', a: '6000만', b: '60억', c: '600억', d: '6000억', w1: '600만, 60억, 600억, 6000억', w2: '6000만, 600억, 6000억, 6조', w3: '6000만, 60억, 600억, 6조', w4: '600만, 6000만, 60억, 600억', w5: '6000만, 6억, 60억, 600억' },
        { mid: '7억', a: '7000만', b: '70억', c: '700억', d: '7000억', w1: '700만, 70억, 700억, 7000억', w2: '7000만, 700억, 7000억, 7조', w3: '7000만, 70억, 700억, 7조', w4: '700만, 7000만, 70억, 700억', w5: '7000만, 7억, 70억, 700억' },
        { mid: '8억', a: '8000만', b: '80억', c: '800억', d: '8000억', w1: '800만, 80억, 800억, 8000억', w2: '8000만, 800억, 8000억, 8조', w3: '8000만, 80억, 800억, 8조', w4: '800만, 8000만, 80억, 800억', w5: '8000만, 8억, 80억, 800억' },
        { mid: '9억', a: '9000만', b: '90억', c: '900억', d: '9000억', w1: '900만, 90억, 900억, 9000억', w2: '9000만, 900억, 9000억, 9조', w3: '9000만, 90억, 900억, 9조', w4: '900만, 9000만, 90억, 900억', w5: '9000만, 9억, 90억, 900억' },
        { mid: '2조', a: '2000억', b: '20조', c: '200조', d: '2000조', w1: '200억, 20조, 200조, 2000조', w2: '2000억, 200조, 2000조, 2경', w3: '2000억, 20조, 200조, 2경', w4: '200억, 2000억, 20조, 200조', w5: '2000억, 2조, 20조, 200조' },
        { mid: '3조', a: '3000억', b: '30조', c: '300조', d: '3000조', w1: '300억, 30조, 300조, 3000조', w2: '3000억, 300조, 3000조, 3경', w3: '3000억, 30조, 300조, 3경', w4: '300억, 3000억, 30조, 300조', w5: '3000억, 3조, 30조, 300조' },
        { mid: '4조', a: '4000억', b: '40조', c: '400조', d: '4000조', w1: '400억, 40조, 400조, 4000조', w2: '4000억, 400조, 4000조, 4경', w3: '4000억, 40조, 400조, 4경', w4: '400억, 4000억, 40조, 400조', w5: '4000억, 4조, 40조, 400조' },
        { mid: '5조', a: '5000억', b: '50조', c: '500조', d: '5000조', w1: '500억, 50조, 500조, 5000조', w2: '5000억, 500조, 5000조, 5경', w3: '5000억, 50조, 500조, 5경', w4: '500억, 5000억, 50조, 500조', w5: '5000억, 5조, 50조, 500조' },
        { mid: '6조', a: '6000억', b: '60조', c: '600조', d: '6000조', w1: '600억, 60조, 600조, 6000조', w2: '6000억, 600조, 6000조, 6경', w3: '6000억, 60조, 600조, 6경', w4: '600억, 6000억, 60조, 600조', w5: '6000억, 6조, 60조, 600조' },
        { mid: '7조', a: '7000억', b: '70조', c: '700조', d: '7000조', w1: '700억, 70조, 700조, 7000조', w2: '7000억, 700조, 7000조, 7경', w3: '7000억, 70조, 700조, 7경', w4: '700억, 7000억, 70조, 700조', w5: '7000억, 7조, 70조, 700조' },
        { mid: '8조', a: '8000억', b: '80조', c: '800조', d: '8000조', w1: '800억, 80조, 800조, 8000조', w2: '8000억, 800조, 8000조, 8경', w3: '8000억, 80조, 800조, 8경', w4: '800억, 8000억, 80조, 800조', w5: '8000억, 8조, 80조, 800조' },
        { mid: '9조', a: '9000억', b: '90조', c: '900조', d: '9000조', w1: '900억, 90조, 900조, 9000조', w2: '9000억, 900조, 9000조, 9경', w3: '9000억, 90조, 900조, 9경', w4: '900억, 9000억, 90조, 900조', w5: '9000억, 9조, 90조, 900조' },
        { mid: '10억', a: '1억', b: '100억', c: '1000억', d: '1조', w1: '1000만, 100억, 1000억, 1조', w2: '1억, 1000억, 1조, 10조', w3: '1억, 100억, 1000억, 10조', w4: '1000만, 1억, 100억, 1000억', w5: '1억, 10억, 100억, 1000억' },
        { mid: '10조', a: '1조', b: '100조', c: '1000조', d: '10000조', w1: '1000억, 100조, 1000조, 10000조', w2: '1조, 1000조, 10000조, 100000조', w3: '1조, 100조, 1000조, 100억', w4: '1000억, 1조, 100조, 1000조', w5: '1조, 10조, 100조, 1000조' }
      ];
      const item = R.pick(cases);
      const ans = `${item.a}, ${item.b}, ${item.c}, ${item.d}`;
      const { choices, answer } = H.choices(R, ans, [item.w1, item.w2, item.w3, item.w4, item.w5]);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawBigNumFlowE110H',
          input: { mode: 'step2row', items: ['㉠', item.mid, '㉡', '㉢', '㉣'], stepLabel: '10배' }
        },
        choices,
        answer,
        solution: `${item.a}의 $10$배가 ${item.mid}이고, ${item.mid}부터 $10$배씩 커지면 차례로 ${item.b}, ${item.c}, ${item.d}이다.`
      };
    }
  });

  // 묶음 27 (번호 46) - 3단계
  T.push({
    id: 'w40227',
    name: '27 10배씩 3번 뛰어 세어 조가 되는 처음 수 구하기',
    pages: [46],
    level: 3,
    gen(R) {
      const n = R.int(11, 89);
      const ans = `${n * 10}억`;
      const wrongs = [
        `${n}억`,
        `${n * 100}억`,
        `${n * 1000}억`,
        `${n * 10}만`,
        `${n * 100}만`
      ];
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: '㉠에 알맞은 수를 고르세요.',
        figure: {
          tool: 'drawBigNumFlowE110H',
          input: { mode: 'arcTop', items: ['㉠', '', '', `${n}조`], stepLabel: '10배' }
        },
        choices,
        answer,
        solution: `㉠을 $10$배씩 $3$번 하면 $1000$배가 되어 $${n}$조(${n * 10000}억)가 되므로 ㉠은 ${ans}이다.`
      };
    }
  });

  // 묶음 28 (번호 47) - 3단계
  T.push({
    id: 'w40228',
    name: '28 백억 단위에서 10배씩 3단계 뛰어 세기',
    pages: [47],
    level: 3,
    gen(R) {
      const d = R.int(1, 9);
      const start = `${d * 100}억`;
      const a = `${d * 1000}억`;
      const b = `${d}조`;
      const c = `${d * 10}조`;
      const ans = `${a}, ${b}, ${c}`;
      const wrongs = [
        `${d * 10}억, ${d * 100}억, ${d * 1000}억`,
        `${b}, ${c}, ${d * 100}조`,
        `${a}, ${d * 10}조, ${d * 100}조`,
        `${d * 1000}만, ${d}억, ${d * 10}억`,
        `${a}, ${b}, ${d * 100}조`
      ];
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawBigNumFlowE110H',
          input: { mode: 'arcTop', items: [start, '㉠', '㉡', '㉢'], stepLabel: '10배' }
        },
        choices,
        answer,
        solution: `${start}부터 $10$배씩 커지므로 차례로 ${a}, ${b}, ${c}이다.`
      };
    }
  });

  // 묶음 29 (번호 48) - 4단계
  T.push({
    id: 'w40229',
    name: '29 천조 자리 수의 자릿값 표와 합',
    pages: [48],
    level: 4,
    gen(R) {
      const [a, b, c, d] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4);
      const numStr = `${a}${b}${c}${d}000000000000`;
      const vA = `${a}000000000000000`;
      const vB = `${b}00000000000000`;
      const vC = `${c}0000000000000`;
      const vD = `${d}000000000000`;
      const ans = `${vA}, ${vC}`;
      const wrongs = [
        `${vC}, ${vA}`,
        `${a}00000000000000, ${c}000000000000`,
        `${vA}, ${vB}`,
        `${vB}, ${vC}`,
        `${a}0000000000000000, ${c}00000000000000`
      ];
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: `$${numStr}$은 얼마만큼의 수인지 알아보려고 합니다. $${numStr}$ = ㉠ + $${vB}$ + ㉡ + $${vD}$일 때 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure: {
          tool: 'drawPlaceTableE110H',
          input: {
            mode: 'placeGrid',
            digits: numStr
          }
        },
        choices,
        answer,
        solution: `천조의 자리 숫자 $${a}$는 $${vA}$을 나타내고, 십조의 자리 숫자 $${c}$는 $${vC}$을 나타낸다.`
      };
    }
  });

  // 묶음 30 (번호 49) - 3단계
  T.push({
    id: 'w40230',
    name: '30 조 단위 자릿값 표를 보고 수 읽기',
    pages: [49],
    level: 3,
    gen(R) {
      const jo = R.int(1, 9) * 10 + R.int(2, 9);
      const eok = R.int(2, 9) * 1000 + R.int(2, 9) * 100 + R.int(2, 9) * 10 + R.int(2, 9);
      const manH = R.int(2, 9);
      const manT = R.int(1, 9);
      const man = manH * 1000 + manT * 100;
      const numStr = `${jo}${eok}${man}0000`;
      const ans = `${read4(jo)}조 ${read4(eok)}억 ${read4(man)}만`;
      const wrongs = [
        `${read4(jo)}조 ${read4(eok)}억 ${KR[manH]}백${KR[manT]}십만`,
        `${read4(jo * 10)}조 ${read4(eok)}억 ${read4(man)}만`,
        `${read4(jo)}억 ${read4(eok)}만 ${read4(man)}`,
        `${read4(jo)}조 ${read4(eok - 90)}억 ${read4(man)}만`,
        `${read4(jo)}조 ${read4(eok)}만 ${read4(man)}`
      ];
      const { choices, answer } = H.choices(R, ans, wrongs);
      return {
        question: '자릿값 표에 나타낸 수를 바르게 읽은 것을 고르세요.',
        figure: {
          tool: 'drawPlaceTableE110H',
          input: {
            mode: 'placeGrid',
            digits: numStr
          }
        },
        choices,
        answer,
        solution: `$${numStr}$은 조의 자리가 $${jo}$, 억의 자리가 $${eok}$, 만의 자리가 $${man}$이므로 ${ans}이라고 읽는다.`
      };
    }
  });

  return {
    unit: 'w402',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w402',e)}}
