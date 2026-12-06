// ---- w315
if(!CALLS['w315']){CALLS['w315']=1;try{
REGISTER((function (H) {
  const T = [];
  const COLORS = ['빨강', '주황', '노랑', '초록', '파랑', '보라', '분홍'];
  const NUM_KO = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  const dec1 = (a, b) => (a ? a + '.' + b : '0.' + b);

  // 묶음 1 (번호 1, 3단계): 여러 원 분할 모형 → 소수로 나타내기
  T.push({
    id: 'w31501',
    name: '원 분할 모형을 소수로 나타내기',
    pages: [1],
    level: 3,
    gen(R) {
      const count = R.int(2, 4);
      const rem = R.int(1, 9);
      const shaded = (count - 1) * 10 + rem;
      const color = R.pick(COLORS);
      const ans = '$' + dec1(count - 1, rem) + '$';
      const wrongs = [];
      for (const r of [1, 2, 3, 4, 5, 6, 7, 8, 9]) {
        if (r !== rem) wrongs.push('$' + dec1(count - 1, r) + '$');
      }
      wrongs.push('$' + dec1(count, rem) + '$');
      wrongs.push('$' + dec1(count - 1, 10 - rem) + '$');
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '색칠한 부분을 소수로 바르게 나타낸 것을 고르세요.',
        figure: { tool: 'drawDecimalModelE83H', input: { mode: 'circles', count, parts: 10, shaded, color } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '색칠한 부분은 $' + (count - 1) + '$과 $0.' + rem + '$만큼이므로 소수로 나타내면 $' + dec1(count - 1, rem) + '$이다.'
      };
    }
  });

  // 묶음 2 (번호 2, 3단계): 자로 물건의 길이 재어 소수(cm)로 나타내기
  T.push({
    id: 'w31502',
    name: '물건의 길이를 소수로 나타내기',
    pages: [2],
    level: 3,
    gen(R) {
      const kind = R.pick(['지우개', '크레파스']);
      const color = R.pick(COLORS);
      const cm = R.int(3, 6);
      const mm = R.int(1, 9);
      const lenMm = cm * 10 + mm;
      const ans = Number(cm + '.' + mm);
      return {
        question: kind + '의 길이는 몇 $\\text{cm}$인지 소수로 나타내세요.',
        figure: { tool: 'drawDecimalMeasureE83H', input: { mode: 'ruler', maxCm: 7, item: { kind, lenMm, color } } },
        answer: ans,
        solution: kind + '의 길이는 $' + cm + '\\text{ cm } ' + mm + '\\text{ mm}$이므로 $' + cm + '.' + mm + '\\text{ cm}$이다.'
      };
    }
  });

  // 묶음 3 (번호 3, 2단계): 자로 길이를 재어 소수(cm)로 나타내기 (10 cm 자)
  T.push({
    id: 'w31503',
    name: '자의 눈금을 읽어 소수로 나타내기',
    pages: [3],
    level: 2,
    gen(R) {
      const kind = R.pick(['크레파스', '지우개']);
      const color = R.pick(COLORS);
      const cm = R.int(4, 9);
      const mm = R.int(1, 9);
      const lenMm = cm * 10 + mm;
      const ans = Number(cm + '.' + mm);
      return {
        question: kind + '의 길이는 몇 $\\text{cm}$인지 소수로 나타내세요.',
        figure: { tool: 'drawDecimalMeasureE83H', input: { mode: 'ruler', maxCm: 10, item: { kind, lenMm, color } } },
        answer: ans,
        solution: '$1\\text{ mm}=0.1\\text{ cm}$이므로 $' + cm + '\\text{ cm } ' + mm + '\\text{ mm}$는 $' + cm + '.' + mm + '\\text{ cm}$이다.'
      };
    }
  });

  // 묶음 4 (번호 4, 5, 6, 2단계): 몇 점 몇은 자연수와 소수만큼
  T.push({
    id: 'w31504',
    name: '소수를 자연수와 소수 부분으로 가르기 (소수 부분)',
    pages: [4, 5, 6],
    level: 2,
    gen(R) {
      const a = R.int(1, 9);
      const b = R.int(1, 9);
      const d = a + '.' + b;
      const ans = Number('0.' + b);
      const line = d + H.josa(d, '은는') + ' ' + a + H.josa(a, '과와') + ' [□]만큼입니다.';
      return {
        question: '□ 안에 알맞은 소수를 쓰세요.',
        figure: { tool: 'drawDecimalDiagE83H', input: { mode: 'box', lines: [line] } },
        answer: ans,
        solution: '$' + d + '$' + H.josa(d, '은는') + ' $' + a + '$' + H.josa(a, '과와') + ' $0.' + b + '$만큼인 수이다.'
      };
    }
  });

  // 묶음 5 (번호 7, 2단계): 몇 점 몇은 자연수와 소수만큼 (자연수 부분)
  T.push({
    id: 'w31505',
    name: '소수를 자연수와 소수 부분으로 가르기 (자연수 부분)',
    pages: [7],
    level: 2,
    gen(R) {
      const a = R.int(1, 9);
      const b = R.int(1, 9);
      const d = a + '.' + b;
      const line = d + H.josa(d, '은는') + ' [□]만큼과 0.' + b + '만큼인 수입니다.';
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawDecimalDiagE83H', input: { mode: 'box', lines: [line] } },
        answer: a,
        solution: '$' + d + '$' + H.josa(d, '은는') + ' $' + a + '$' + H.josa(a, '과와') + ' $0.' + b + '$만큼인 수이다.'
      };
    }
  });

  // 묶음 6, 7 (번호 8, 9, 10, 12, 13, 2단계): 소수는 0.1이 몇 개인지 구하기
  T.push({
    id: 'w31506',
    name: '소수는 0.1이 몇 개인지 구하기',
    pages: [8, 9, 10, 12, 13],
    level: 2,
    gen(R) {
      const n = R.int(1, 99);
      if (n % 10 === 0) return this.gen(R);
      const a = Math.floor(n / 10);
      const b = n % 10;
      const d = dec1(a, b);
      const line = d + H.josa(d, '은는') + ' 0.1이 [□]개입니다.';
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawDecimalDiagE83H', input: { mode: 'box', lines: [line] } },
        answer: n,
        solution: '$' + d + '$' + H.josa(d, '은는') + ' $0.1$이 $' + n + '$개인 수이다.'
      };
    }
  });

  // 묶음 6-2, 22 (번호 11, 50, 2단계): 0.1이 몇 개이면 얼마인지 구하기 (2단계)
  T.push({
    id: 'w31507',
    name: '0.1의 개수로 소수 나타내기 (2단계)',
    pages: [11, 50],
    level: 2,
    gen(R) {
      const n = R.int(2, 49);
      if (n % 10 === 0) return this.gen(R);
      const a = Math.floor(n / 10);
      const b = n % 10;
      const d = dec1(a, b);
      const ans = Number(d);
      const line = '0.1이 ' + n + '개이면 [□]입니다.';
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawDecimalDiagE83H', input: { mode: 'box', lines: [line] } },
        answer: ans,
        solution: '$0.1$이 $' + n + '$개이면 $' + d + '$이다.'
      };
    }
  });

  // 묶음 8 (번호 14, 3단계): 0.1이 몇 개이면 얼마인지 구하기 (3단계)
  T.push({
    id: 'w31508',
    name: '0.1의 개수로 소수 나타내기 (3단계)',
    pages: [14],
    level: 3,
    gen(R) {
      const n = R.int(11, 89);
      if (n % 10 === 0) return this.gen(R);
      const a = Math.floor(n / 10);
      const b = n % 10;
      const d = dec1(a, b);
      const ans = Number(d);
      const line = '0.1이 ' + n + '개이면 [□]입니다.';
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: { tool: 'drawDecimalDiagE83H', input: { mode: 'box', lines: [line] } },
        answer: ans,
        solution: '$0.1$이 $10$개이면 $1$이므로 $0.1$이 $' + n + '$개이면 $' + d + '$이다.'
      };
    }
  });

  // 묶음 9 (번호 15, 16, 3단계): cm와 mm를 mm와 소수 cm로 나타내기 (선 잇기 → 객관식 전환)
  T.push({
    id: 'w31509',
    name: '길이를 mm와 소수(cm)로 나타내기',
    pages: [15, 16],
    level: 3,
    gen(R) {
      const cm = R.int(1, 9);
      const mm = R.int(1, 9);
      if (cm === mm) return this.gen(R);
      const totalMm = cm * 10 + mm;
      const decCm = cm + '.' + mm;
      const ans = '㉠ $' + totalMm + '\\text{ mm}$, ㉡ $' + decCm + '\\text{ cm}$';
      const wrongs = [
        '㉠ $' + (mm * 10 + cm) + '\\text{ mm}$, ㉡ $' + mm + '.' + cm + '\\text{ cm}$',
        '㉠ $' + totalMm + '\\text{ mm}$, ㉡ $' + mm + '.' + cm + '\\text{ cm}$',
        '㉠ $' + (mm * 10 + cm) + '\\text{ mm}$, ㉡ $' + decCm + '\\text{ cm}$',
        '㉠ $' + (cm * 100 + mm) + '\\text{ mm}$, ㉡ $' + decCm + '\\text{ cm}$',
        '㉠ $' + totalMm + '\\text{ mm}$, ㉡ $0.' + totalMm + '\\text{ cm}$'
      ];
      const ch = H.choices(R, ans, wrongs);
      const line = cm + ' cm ' + mm + ' mm = [㉠] mm = [㉡] cm';
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: { tool: 'drawDecimalDiagE83H', input: { mode: 'box', lines: [line] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$1\\text{ cm}=10\\text{ mm}$, $1\\text{ mm}=0.1\\text{ cm}$이므로 $' + cm + '\\text{ cm } ' + mm + '\\text{ mm} = ' + totalMm + '\\text{ mm} = ' + decCm + '\\text{ cm}$이다.'
      };
    }
  });

  // 묶음 10 (번호 17, 18, 19, 20, 21, 22, 2단계): 그림을 보고 소수의 크기 비교하기
  T.push({
    id: 'w31510',
    name: '그림을 보고 소수의 크기 비교하기',
    pages: [17, 18, 19, 20, 21, 22],
    level: 2,
    gen(R) {
      const [a, b] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
      const da = '0.' + a, db = '0.' + b;
      const color = R.pick(COLORS);
      const useCircle = R.int(0, 1) === 0;
      const fig = useCircle
        ? { tool: 'drawFracModelE82H', input: { mode: 'twoCircles', color, left: { divs: 10, filled: a, label: da }, right: { divs: 10, filled: b, label: db }, compare: [da, db] } }
        : { tool: 'drawFracModelE82H', input: { mode: 'twoGrids', color, left: { rows: 5, cols: 2, filled: a, label: da, card: true }, right: { rows: 5, cols: 2, filled: b, label: db, card: true }, compare: [da, db] } };
      const op = a > b ? '>' : '<';
      const wOp = a > b ? '<' : '>';
      const [c1, c2] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== a && x !== b), 2);
      const ans = '$' + da + ' ' + op + ' ' + db + '$';
      const wrongs = [
        '$' + da + ' ' + wOp + ' ' + db + '$',
        '$' + da + ' = ' + db + '$',
        '$' + db + ' ' + op + ' ' + da + '$',
        '$0.' + c1 + ' = 0.' + c2 + '$',
        '$' + Math.min(a, b) / 10 + ' > ' + Math.max(a, b) / 10 + '$'
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '그림을 보고 두 소수의 크기를 바르게 비교한 것을 고르세요.',
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: '색칠한 칸 수를 비교하면 $' + a + '$' + (a > b ? '이' : '보다') + ' $' + b + '$' + (a > b ? '보다 크므로' : '이 더 크므로') + ' $' + da + ' ' + op + ' ' + db + '$이다.'
      };
    }
  });

  // 묶음 11 (번호 23, 24, 25, 26, 3단계): 0.1의 개수를 비교하여 소수의 크기 비교하기
  T.push({
    id: 'w31511',
    name: '0.1의 개수로 두 수의 크기 비교하기',
    pages: [23, 24, 25, 26],
    level: 3,
    gen(R) {
      const whole = R.int(1, 8);
      const isWholeLeft = R.int(0, 2) === 0;
      let n1, n2, s1, s2;
      if (isWholeLeft) {
        n1 = whole * 10;
        const b2 = R.int(1, 9);
        n2 = whole * 10 + b2;
        s1 = String(whole);
        s2 = whole + '.' + b2;
      } else {
        const [b1, b2] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
        n1 = whole * 10 + b1;
        n2 = whole * 10 + b2;
        s1 = whole + '.' + b1;
        s2 = whole + '.' + b2;
      }
      const op = n1 > n2 ? '>' : '<';
      const wOp = n1 > n2 ? '<' : '>';
      const ans = '㉠ $' + n1 + '$, ㉡ $' + n2 + '$, ㉢ $' + op + '$';
      const wrongs = [
        '㉠ $' + n1 + '$, ㉡ $' + n2 + '$, ㉢ $' + wOp + '$',
        '㉠ $' + n2 + '$, ㉡ $' + n1 + '$, ㉢ $' + op + '$',
        '㉠ $' + n2 + '$, ㉡ $' + n1 + '$, ㉢ $' + wOp + '$',
        '㉠ $' + (n1 % 10 || whole) + '$, ㉡ $' + (n2 % 10) + '$, ㉢ $' + op + '$',
        '㉠ $' + (n1 + 10) + '$, ㉡ $' + n2 + '$, ㉢ $' + wOp + '$'
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수와 ㉢에 알맞은 기호를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecimalDiagE83H',
          input: {
            mode: 'box',
            bracketLeft: true,
            lines: [s1 + H.josa(s1, '은는') + ' 0.1이 [㉠]개입니다.', s2 + H.josa(s2, '은는') + ' 0.1이 [㉡]개입니다.'],
            footer: s1 + ' (㉢) ' + s2
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + s1 + '$' + H.josa(s1, '은는') + ' $0.1$이 $' + n1 + '$개이고, $' + s2 + '$' + H.josa(s2, '은는') + ' $0.1$이 $' + n2 + '$개이므로 $' + s1 + ' ' + op + ' ' + s2 + '$이다.'
      };
    }
  });

  // 묶음 12 (번호 27, 28, 29, 30, 2단계): 두 소수(또는 자연수와 소수)의 크기 비교하기
  T.push({
    id: 'w31512',
    name: '두 수의 크기 비교하기',
    pages: [27, 28, 29, 30],
    level: 2,
    gen(R) {
      const type = R.int(0, 1);
      let s1, s2, v1, v2;
      if (type === 0) {
        const [a, b] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
        s1 = '0.' + a; s2 = '0.' + b;
        v1 = a; v2 = b;
      } else {
        const w = R.int(1, 9);
        const b = R.int(1, 9);
        if (R.int(0, 1) === 0) {
          s1 = String(w); s2 = w + '.' + b;
          v1 = w * 10; v2 = w * 10 + b;
        } else {
          s1 = w + '.' + b; s2 = String(w);
          v1 = w * 10 + b; v2 = w * 10;
        }
      }
      const op = v1 > v2 ? '>' : '<';
      const wOp = v1 > v2 ? '<' : '>';
      const ans = '$' + s1 + ' ' + op + ' ' + s2 + '$';
      const wrongs = [
        '$' + s1 + ' ' + wOp + ' ' + s2 + '$',
        '$' + s1 + ' = ' + s2 + '$',
        '$' + s2 + ' ' + op + ' ' + s1 + '$',
        '$' + s2 + ' = ' + s1 + '$'
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '두 값의 크기를 바르게 비교한 것을 고르세요.',
        figure: { tool: 'drawDecimalBoxE84H', input: { mode: 'compareCircle', left: s1, right: s2 } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + s1 + '$' + H.josa(s1, '은는') + ' $0.1$이 $' + v1 + '$개이고, $' + s2 + '$' + H.josa(s2, '은는') + ' $0.1$이 $' + v2 + '$개이므로 $' + s1 + ' ' + op + ' ' + s2 + '$이다.'
      };
    }
  });

  // 묶음 13 (번호 31, 32, 33, 34, 4단계): 여러 가지 방법으로 나타낸 소수 중 가장 큰 수와 가장 작은 수 찾기
  T.push({
    id: 'w31513',
    name: '가장 큰 수와 가장 작은 수의 기호 찾기',
    pages: [31, 32, 33, 34],
    level: 4,
    gen(R) {
      const use4 = R.int(0, 1) === 0;
      const count = use4 ? 4 : 3;
      const labels = ['가', '나', '다', '라'].slice(0, count);
      const pool = [];
      for (let i = 15; i <= 89; i++) if (i % 10 !== 0) pool.push(i);
      const vals = R.sample(pool, count);
      const lines = [];
      for (let i = 0; i < count; i++) {
        const v = vals[i];
        const lb = labels[i];
        if (i === 1) {
          lines.push([lb + '. ', { n: 1, d: 10 }, '이 ' + v + '개인 수']);
        } else if (i === 3) {
          lines.push([lb + '. ' + Math.floor(v / 10) + '.' + (v % 10)]);
        } else {
          lines.push([lb + '. 0.1이 ' + v + '개인 수']);
        }
      }
      let maxIdx = 0, minIdx = 0;
      for (let i = 1; i < count; i++) {
        if (vals[i] > vals[maxIdx]) maxIdx = i;
        if (vals[i] < vals[minIdx]) minIdx = i;
      }
      const maxLb = labels[maxIdx], minLb = labels[minIdx];
      const ans = '가장 큰 수: ' + maxLb + ', 가장 작은 수: ' + minLb;
      const wrongs = [];
      for (let i = 0; i < count; i++) {
        for (let j = 0; j < count; j++) {
          if (i !== j && !(i === maxIdx && j === minIdx)) {
            wrongs.push('가장 큰 수: ' + labels[i] + ', 가장 작은 수: ' + labels[j]);
          }
        }
      }
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '가장 큰 수와 가장 작은 수의 기호를 차례로 바르게 짝 지은 것을 고르세요.',
        figure: { tool: 'drawDecimalBoxE84H', input: { mode: 'fracTextBox', lines } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '각 수를 소수로 나타내면 ' + vals.map((v, i) => labels[i] + '는 $' + Math.floor(v / 10) + '.' + (v % 10) + '$').join(', ') + '이므로 가장 큰 수는 ' + maxLb + ', 가장 작은 수는 ' + minLb + '이다.'
      };
    }
  });

  // 묶음 14-1 (번호 35, 3단계): 부등식을 만족하는 □ 안의 수의 개수 구하기
  T.push({
    id: 'w31514',
    name: '소수의 크기 비교에서 □ 안에 들어갈 수 있는 수의 개수',
    pages: [35],
    level: 3,
    gen(R) {
      const w = R.int(1, 9);
      const isGreater = R.int(0, 1) === 0;
      const d = isGreater ? R.int(2, 8) : R.int(2, 7);
      const line = isGreater ? (w + '.' + d + ' > ' + w + '.[□]') : (w + '.' + d + ' < ' + w + '.[□]');
      const ans = isGreater ? d - 1 : 9 - d;
      return {
        question: '$1$부터 $9$까지의 자연수 중에서 □ 안에 들어갈 수 있는 수는 모두 몇 개인지 구하세요.',
        figure: { tool: 'drawDecimalDiagE83H', input: { mode: 'box', lines: [line] } },
        answer: ans,
        solution: '□ 안에 들어갈 수 있는 수는 $' + (isGreater ? '1$부터 $' + (d - 1) : (d + 1) + '$부터 $9') + '$까지이므로 모두 $' + ans + '$개이다.'
      };
    }
  });

  // 묶음 14-2 (번호 36, 3단계): 부등식을 만족하는 □ 안의 수를 차례로 고르기
  T.push({
    id: 'w31515',
    name: '소수의 크기 비교에서 □ 안에 들어갈 수 있는 수 모두 찾기',
    pages: [36],
    level: 3,
    gen(R) {
      const w = R.int(0, 8);
      const d = R.int(3, 6);
      const isLess = R.int(0, 1) === 0;
      const line = isLess ? (w + '.' + d + ' < ' + w + '.[□]') : (w + '.' + d + ' > ' + w + '.[□]');
      const list = [];
      if (isLess) {
        for (let i = d + 1; i <= 9; i++) list.push(i);
      } else {
        for (let i = 1; i <= d - 1; i++) list.push(i);
      }
      const fmt = (arr) => arr.map(x => '$' + x + '$').join(', ');
      const ans = fmt(list);
      const w1 = isLess ? [d, ...list] : [...list, d];
      const w2 = list.slice(1);
      const w3 = isLess ? list.slice(0, -1) : [0, ...list];
      const w4 = [];
      if (isLess) {
        for (let i = 1; i <= d - 1; i++) w4.push(i);
      } else {
        for (let i = d + 1; i <= 9; i++) w4.push(i);
      }
      const w5 = isLess ? [d, ...list.slice(0, -1)] : [...list.slice(1), d];
      const ch = H.choices(R, ans, [fmt(w1), fmt(w2), fmt(w3), fmt(w4), fmt(w5)]);
      return {
        question: '$1$부터 $9$까지의 자연수 중에서 □ 안에 들어갈 수 있는 수를 작은 수부터 차례로 모두 나열한 것을 고르세요.',
        figure: { tool: 'drawDecimalDiagE83H', input: { mode: 'box', lines: [line] } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w + '.' + d + '$' + (isLess ? '보다 큰' : '보다 작은') + ' 소수가 되어야 하므로 □ 안에 들어갈 수 있는 수는 ' + ans + '이다.'
      };
    }
  });

  // 묶음 15 (번호 37, 38, 4단계): 분수와 소수로 주어진 길이·거리 비교하여 순서대로 나열하기
  T.push({
    id: 'w31516',
    name: '분수와 소수로 나타낸 길이 비교하기',
    pages: [37, 38],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const owner = R.pick(['영민', '지훈', '서준', '하은']);
        const places = R.sample(['우체국', '병원', '도서관', '학교', '공원'], 3);
        const unitFrac = R.pick([
          { n: 1, d: 5, t: 2 },
          { n: 1, d: 2, t: 5 }
        ]);
        const otherPool = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== unitFrac.t);
        const [t1, t2] = R.sample(otherPool, 2);
        const items = [
          { name: places[0], t: t1, tex: '$\\frac{' + t1 + '}{10}\\text{ km}$' },
          { name: places[1], t: t2, tex: '$0.' + t2 + '\\text{ km}$' },
          { name: places[2], t: unitFrac.t, tex: '$\\frac{' + unitFrac.n + '}{' + unitFrac.d + '}\\text{ km}$' }
        ];
        const sorted = items.slice().sort((a, b) => b.t - a.t);
        const ans = sorted.map(x => x.name).join(', ');
        const perms = [
          [0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]
        ].map(p => p.map(i => items[i].name).join(', ')).filter(s => s !== ans);
        const ch = H.choices(R, ans, perms);
        return {
          question: owner + '이네 집에서 ' + items[0].name + '까지의 거리는 ' + items[0].tex + ', ' + items[1].name + '까지의 거리는 ' + items[1].tex + ', ' + items[2].name + '까지의 거리는 ' + items[2].tex + '입니다. ' + owner + '이네 집에서 먼 곳부터 차례로 바르게 나열한 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '$\\frac{' + t1 + '}{10}=0.' + t1 + '$이고, 전체를 똑같이 $10$으로 나누어 생각하면 $\\frac{1}{' + unitFrac.d + '}=\\frac{' + unitFrac.t + '}{10}=0.' + unitFrac.t + '$이다. 따라서 먼 곳부터 차례로 쓰면 ' + ans + '이다.'
        };
      } else {
        const names = R.sample(['세준', '다현', '연성', '도윤', '서윤', '지훈'], 3);
        const base = R.int(21, 25);
        const [d1, d2, d3] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
        const v1 = base * 10 + d1, v2 = base * 10 + d2, v3 = base * 10 + d3;
        const items = [
          { name: names[0], v: v1 },
          { name: names[1], v: v2 },
          { name: names[2], v: v3 }
        ];
        const sorted = items.slice().sort((a, b) => b.v - a.v);
        const ans = sorted.map(x => x.name).join(', ');
        const perms = [
          [0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]
        ].map(p => p.map(i => items[i].name).join(', ')).filter(s => s !== ans);
        const ch = H.choices(R, ans, perms);
        const lines = [
          [names[0] + ' : ' + base + '.' + d1 + ' cm'],
          [names[1] + ' : ' + v2 + ' mm'],
          [names[2] + ' : ', { n: v3, d: 10 }, ' cm']
        ];
        return {
          question: names[0] + ', ' + names[1] + ', ' + names[2] + '이의 발의 길이를 재었더니 다음과 같았습니다. 발의 길이가 긴 사람부터 차례로 바르게 나열한 것을 고르세요.',
          figure: { tool: 'drawDecimalBoxE84H', input: { mode: 'fracTextBox', lines } },
          choices: ch.choices,
          answer: ch.answer,
          solution: '발의 길이를 모두 $\\text{cm}$로 나타내면 ' + names[0] + '이는 $' + base + '.' + d1 + '\\text{ cm}$, ' + names[1] + '이는 $' + base + '.' + d2 + '\\text{ cm}$, ' + names[2] + '이는 $' + base + '.' + d3 + '\\text{ cm}$이므로 발의 길이가 긴 사람부터 차례로 쓰면 ' + ans + '이다.'
        };
      }
    }
  });

  // 묶음 16 (번호 39, 40, 3단계): 수직선의 빈칸에 알맞은 분수 찾기
  T.push({
    id: 'w31517',
    name: '수직선에 알맞은 분수 찾기',
    pages: [39, 40],
    level: 3,
    gen(R) {
      const d = R.int(4, 9);
      const k = R.int(2, d - 1);
      const f1 = '\\frac{1}{' + d + '}', f2 = '\\frac{' + k + '}{' + d + '}';
      const ans = '㉠ $' + f1 + '$, ㉡ $' + f2 + '$';
      const wrongs = [
        '㉠ $' + f2 + '$, ㉡ $' + f1 + '$',
        '㉠ $\\frac{1}{' + (d + 1) + '}$, ㉡ $\\frac{' + k + '}{' + (d + 1) + '}$',
        '㉠ $' + f1 + '$, ㉡ $\\frac{' + (k === d - 1 ? k - 1 : k + 1) + '}{' + d + '}$',
        '㉠ $\\frac{2}{' + d + '}$, ㉡ $' + f2 + '$',
        '㉠ $\\frac{1}{' + (d - 1) + '}$, ㉡ $\\frac{' + Math.min(k, d - 2) + '}{' + (d - 1) + '}$'
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '수직선의 ㉠, ㉡에 알맞은 분수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracLineE82H',
          input: {
            mode: 'arrows',
            max: 1,
            divsPerUnit: d,
            botLabels: [{ idx: 0, text: '0' }, { idx: d, text: '1' }],
            arrows: [
              { idx: 1, pos: 'top', label: '㉠' },
              { idx: k, pos: 'bot', label: '㉡' }
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$0$부터 $1$까지를 똑같이 $' + d + '$' + H.josa(d, '으로') + ' 나누었으므로 한 칸은 $' + f1 + '$이고, $' + k + '$칸은 $' + f2 + '$이다.'
      };
    }
  });

  // 묶음 17 (번호 41, 42, 2단계): 주어진 단위분수만큼 색칠한 도형 고르기
  T.push({
    id: 'w31518',
    name: '주어진 단위분수만큼 색칠한 도형 찾기',
    pages: [41, 42],
    level: 2,
    gen(R) {
      const den = R.pick([3, 4, 5, 6, 8, 10, 12]);
      const shapeType = R.pick(['circle', 'poly']);
      const color = R.pick(COLORS);
      const labels = ['가', '나', '다', '라'];
      const correctIdx = R.int(0, 3);
      const wrongCounts = R.sample([2, 3, 4, Math.max(2, den - 1)].filter((v, i, a) => v < den && a.indexOf(v) === i), 3);
      while (wrongCounts.length < 3) wrongCounts.push(2);
      const items = [];
      let wPtr = 0;
      for (let i = 0; i < 4; i++) {
        const cnt = i === correctIdx ? 1 : wrongCounts[wPtr++];
        const idxs = [];
        for (let j = 0; j < den; j++) idxs.push(j);
        const shaded = R.sample(idxs, cnt);
        items.push({
          label: labels[i],
          shape: { type: shapeType, n: den, shaded, color }
        });
      }
      const ans = labels[correctIdx];
      const ch = H.choices(R, ans, [...labels.filter(x => x !== ans), '가, 나']);
      return {
        question: '주어진 단위분수만큼 색칠한 도형의 기호를 고르세요.',
        figure: {
          tool: 'drawFracChoicesE81H',
          input: {
            mode: 'ribbon',
            color,
            prompt: { frac: [1, den], shape: { type: shapeType, n: den, shaded: [], color } },
            items
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '전체를 똑같이 $' + den + '$' + H.josa(den, '으로') + ' 나눈 것 중의 $1$만큼 색칠한 도형은 ' + ans + '이다.'
      };
    }
  });

  // 묶음 18 (번호 43, 44, 3단계): 10등분 띠 모형을 보고 분수와 소수로 나타내고 읽기
  T.push({
    id: 'w31519',
    name: '띠 모형을 분수와 소수로 나타내고 읽기',
    pages: [43, 44],
    level: 3,
    gen(R) {
      const k = R.int(1, 9);
      const color = R.pick(COLORS);
      const readStr = '영 점 ' + NUM_KO[k];
      const ans = '㉠ $\\frac{' + k + '}{10}$, ㉡ $0.' + k + '$, ㉢ ' + readStr;
      const k2 = k === 9 ? 8 : k + 1;
      const wrongs = [
        '㉠ $\\frac{' + (10 - k) + '}{10}$, ㉡ $0.' + (10 - k) + '$, ㉢ 영 점 ' + NUM_KO[10 - k],
        '㉠ $\\frac{10}{' + k + '}$, ㉡ $0.' + k + '$, ㉢ ' + readStr,
        '㉠ $\\frac{' + k + '}{10}$, ㉡ $' + k + '.0$, ㉢ ' + NUM_KO[k] + ' 점 영',
        '㉠ $\\frac{' + k2 + '}{10}$, ㉡ $0.' + k2 + '$, ㉢ 영 점 ' + NUM_KO[k2],
        '㉠ $\\frac{1}{' + k + '}$, ㉡ $0.' + k + '$, ㉢ ' + readStr
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 것을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawDecimalModelE83H',
          input: {
            mode: 'strip',
            units: 1,
            shaded: k,
            color,
            bottomText: [
              '색칠한 부분을 분수로 나타내면 [㉠]이고,',
              '소수로 나타내면 [㉡]이라 쓰고 [㉢]이라고 읽습니다.'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '전체를 똑같이 $10$으로 나눈 것 중의 $' + k + '$이므로 분수는 $\\frac{' + k + '}{10}$, 소수는 $0.' + k + '$이고 영 점 ' + NUM_KO[k] + (FINAL_BATCHIM_KO(NUM_KO[k]) ? '이라고' : '라고') + ' 읽는다.'
      };
    }
  });

  function FINAL_BATCHIM_KO(ch) {
    const k = ch.charCodeAt(0);
    return (k - 0xac00) % 28 !== 0;
  }

  // 묶음 19 (번호 45, 46, 3단계): 분수와 소수가 함께 있는 수직선에서 빈칸 찾기
  T.push({
    id: 'w31520',
    name: '수직선에서 분수와 소수 찾기',
    pages: [45, 46],
    level: 3,
    gen(R) {
      const [a, b, c, d] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4).sort((x, y) => x - y);
      const topLabels = [
        { idx: a, frac: [a, 10] },
        { idx: c, frac: [c, 10] },
        { idx: d, box: '㉠' }
      ];
      const botLabels = [
        { idx: 0, text: '0' },
        { idx: a, text: '0.' + a },
        { idx: b, box: '㉡', arrow: true },
        { idx: c, text: '0.' + c },
        { idx: 10, text: '1' }
      ];
      const ans = '㉠ $\\frac{' + d + '}{10}$, ㉡ $0.' + b + '$';
      const d2 = d > 1 ? d - 1 : d + 1;
      const b2 = b < 9 ? b + 1 : b - 1;
      const wrongs = [
        '㉠ $\\frac{' + d2 + '}{10}$, ㉡ $0.' + b + '$',
        '㉠ $\\frac{' + d + '}{10}$, ㉡ $0.' + b2 + '$',
        '㉠ $\\frac{' + d2 + '}{10}$, ㉡ $0.' + b2 + '$',
        '㉠ $\\frac{' + b + '}{10}$, ㉡ $0.' + d + '$',
        '㉠ $0.' + d + '$, ㉡ $\\frac{' + b + '}{10}$'
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '수직선의 ㉠, ㉡에 알맞은 수를 차례로 바르게 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawDecimalModelE83H',
          input: { mode: 'numberLine', start: 0, end: 1, topLabels, botLabels }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$0$과 $1$ 사이를 $10$칸으로 똑같이 나누었으므로 ㉠은 $\\frac{' + d + '}{10}$, ㉡은 $0.' + b + '$이다.'
      };
    }
  });

  // 묶음 20 (번호 47, 48, 2단계): 10등분 원 모형을 분수와 소수로 나타내기
  T.push({
    id: 'w31521',
    name: '원 모형을 분수와 소수로 나타내기',
    pages: [47, 48],
    level: 2,
    gen(R) {
      const k = R.int(1, 9);
      const color = R.pick(COLORS);
      const ans = '㉠ $\\frac{' + k + '}{10}$, ㉡ $0.' + k + '$';
      const comp = 10 - k;
      const k2 = k === 9 ? 8 : k + 1;
      const wrongs = [
        '㉠ $0.' + k + '$, ㉡ $\\frac{' + k + '}{10}$',
        '㉠ $\\frac{' + comp + '}{10}$, ㉡ $0.' + comp + '$',
        '㉠ $\\frac{' + k2 + '}{10}$, ㉡ $0.' + k2 + '$',
        '㉠ $\\frac{10}{' + k + '}$, ㉡ $0.' + k + '$',
        '㉠ $\\frac{' + k + '}{10}$, ㉡ $' + k + '.0$'
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '그림을 보고 색칠한 부분을 분수와 소수로 바르게 나타낸 것을 고르세요.',
        figure: {
          tool: 'drawFracModelE82H',
          input: { mode: 'circleBoxes', divs: 10, filled: k, color, leftBlank: '㉠', rightBlank: '㉡' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '전체를 똑같이 $10$으로 나눈 것 중의 $' + k + '$이므로 분수는 $\\frac{' + k + '}{10}$, 소수는 $0.' + k + '$이다.'
      };
    }
  });

  // 묶음 21 (번호 49, 2단계): 10칸 격자 그림을 보고 알맞은 수 쓰기
  T.push({
    id: 'w31522',
    name: '모눈 그림을 보고 0.1의 개수 알기',
    pages: [49],
    level: 2,
    gen(R) {
      const k = R.int(1, 9);
      const color = R.pick(COLORS);
      const idxs = R.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], k);
      return {
        question: '그림을 보고 □ 안에 공통으로 들어갈 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawFracShapeE81H',
          input: {
            mode: 'single',
            shape: { type: 'rectGrid', rows: 2, cols: 5, shaded: idxs, color },
            footerLines: [
              '전체를 똑같이 10으로 나눈 것 중의 [□]입니다.',
              '0.1이 [□]개인 수입니다.'
            ]
          }
        },
        answer: k,
        solution: '색칠한 부분은 전체를 똑같이 $10$으로 나눈 것 중의 $' + k + '$이므로 $0.1$이 $' + k + '$개인 수이다.'
      };
    }
  });

  // 묶음 23 (번호 51, 52, 2단계): 1/10이 몇 개이면 0.x인지 구하기
  T.push({
    id: 'w31523',
    name: '1/10의 개수로 소수 알기',
    pages: [51, 52],
    level: 2,
    gen(R) {
      const k = R.int(1, 29);
      if (k % 10 === 0) return this.gen(R);
      const dv = dec1(Math.floor(k / 10), k % 10);
      return {
        question: '□ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawDecimalBoxE84H',
          input: {
            mode: 'fracTextBox',
            lines: [[{ n: 1, d: 10 }, '이 ', { box: '□' }, '개이면 ' + dv + '입니다.']]
          }
        },
        answer: k,
        solution: '$\\frac{1}{10}=0.1$이므로 $\\frac{1}{10}$이 $' + k + '$개이면 $' + dv + '$이다.'
      };
    }
  });

  // 묶음 24 (번호 53, 54, 3단계): 계량컵의 눈금을 보고 분수와 소수로 나타내기
  T.push({
    id: 'w31524',
    name: '계량컵의 눈금을 분수와 소수로 나타내기',
    pages: [53, 54],
    level: 3,
    gen(R) {
      const [t1, t2, t3] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3).sort((a, b) => b - a);
      const mode = R.int(0, 1);
      if (mode === 0) {
        const marks = [
          { tick: t1, left: '0.' + t1, rightBox: '㉠' },
          { tick: t2, leftBox: '㉡', right: [t2, 10] },
          { tick: t3, leftBox: '㉢', right: [t3, 10] }
        ];
        const ans = '㉠ $\\frac{' + t1 + '}{10}$, ㉡ $0.' + t2 + '$, ㉢ $0.' + t3 + '$';
        const wrongs = [
          '㉠ $\\frac{' + (10 - t1) + '}{10}$, ㉡ $0.' + t2 + '$, ㉢ $0.' + t3 + '$',
          '㉠ $\\frac{' + t1 + '}{10}$, ㉡ $0.' + t3 + '$, ㉢ $0.' + t2 + '$',
          '㉠ $0.' + t1 + '$, ㉡ $\\frac{' + t2 + '}{10}$, ㉢ $\\frac{' + t3 + '}{10}$',
          '㉠ $\\frac{' + t2 + '}{10}$, ㉡ $0.' + t1 + '$, ㉢ $0.' + t3 + '$',
          '㉠ $\\frac{1}{' + t1 + '}$, ㉡ $0.' + t2 + '$, ㉢ $0.' + t3 + '$'
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: '계량컵의 ㉠, ㉡, ㉢에 알맞은 분수 또는 소수를 차례로 짝 지은 것을 고르세요.',
          figure: { tool: 'drawDecimalMeasureE83H', input: { mode: 'cups', marks } },
          choices: ch.choices,
          answer: ch.answer,
          solution: '$0.' + t1 + ' = \\frac{' + t1 + '}{10}$, $\\frac{' + t2 + '}{10} = 0.' + t2 + '$, $\\frac{' + t3 + '}{10} = 0.' + t3 + '$이다.'
        };
      } else {
        const items = [
          { tick: t1, left: { box: '㉠' }, right: { n: t1, d: 10 } },
          { tick: t2, left: { box: '㉡' }, right: { n: t2, d: 10 } },
          { tick: t3, left: '0.' + t3, right: { n: { box: '㉢' }, d: 10 } }
        ];
        const ans = '㉠ $0.' + t1 + '$, ㉡ $0.' + t2 + '$, ㉢ $' + t3 + '$';
        const wrongs = [
          '㉠ $0.' + t2 + '$, ㉡ $0.' + t1 + '$, ㉢ $' + t3 + '$',
          '㉠ $0.' + t1 + '$, ㉡ $0.' + t2 + '$, ㉢ $' + (10 - t3) + '$',
          '㉠ $' + t1 + '$, ㉡ $' + t2 + '$, ㉢ $0.' + t3 + '$',
          '㉠ $0.' + (10 - t1) + '$, ㉡ $0.' + t2 + '$, ㉢ $' + t3 + '$',
          '㉠ $0.' + t1 + '$, ㉡ $0.' + t3 + '$, ㉢ $' + t2 + '$'
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: '계량컵의 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: { tool: 'drawDecimalVisualE84H', input: { mode: 'cup', items } },
          choices: ch.choices,
          answer: ch.answer,
          solution: '$\\frac{' + t1 + '}{10}=0.' + t1 + '$, $\\frac{' + t2 + '}{10}=0.' + t2 + '$, $0.' + t3 + '=\\frac{' + t3 + '}{10}$이므로 ㉠은 $0.' + t1 + '$, ㉡은 $0.' + t2 + '$, ㉢은 $' + t3 + '$이다.'
        };
      }
    }
  });

  // 묶음 25 (번호 55, 56, 3단계): 색칠하지 않은 부분을 소수로 나타내기
  T.push({
    id: 'w31525',
    name: '색칠하지 않은 부분을 소수로 나타내기',
    pages: [55, 56],
    level: 3,
    gen(R) {
      const k = R.int(1, 9);
      const color = R.pick(COLORS);
      const unshaded = 10 - k;
      const ans = Number('0.' + unshaded);
      return {
        question: '색칠하지 않은 부분을 소수로 나타내세요.',
        figure: { tool: 'drawDecimalModelE83H', input: { mode: 'strip', units: 1, shaded: k, color } },
        answer: ans,
        solution: '전체를 똑같이 $10$으로 나눈 것 중 색칠하지 않은 부분은 $' + unshaded + '$칸이므로 소수로 나타내면 $0.' + unshaded + '$이다.'
      };
    }
  });

  // 묶음 26 (번호 57, 58, 4단계): 실생활에서 두 소수의 크기 비교하기
  T.push({
    id: 'w31526',
    name: '실생활에서 소수의 크기 비교하기',
    pages: [57, 58],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const [p1, p2] = R.sample(['혜진', '민주', '서연', '지훈', '도윤'], 2);
        const bev = R.pick(['우유', '주스', '물']);
        const [a, b] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
        const da = '0.' + a, db = '0.' + b;
        const askMore = R.int(0, 1) === 0;
        const winner = (askMore ? a > b : a < b) ? p1 : p2;
        const wrongs = [winner === p1 ? p2 : p1, '같습니다', '알 수 없습니다', p1 + ', ' + p2];
        const ch = H.choices(R, winner, wrongs);
        return {
          question: bev + H.josa(bev, '을를') + ' ' + p1 + (H.josa(p1, '은는') === '은' ? '이' : '') + '는 $' + da + '\\text{ L}$만큼 마셨고, ' + p2 + (H.josa(p2, '은는') === '은' ? '이' : '') + '는 $' + db + '\\text{ L}$만큼 마셨습니다. ' + bev + H.josa(bev, '을를') + ' 더 ' + (askMore ? '많이' : '적게') + ' 마신 사람을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + da + ' ' + (a > b ? '>' : '<') + ' ' + db + '$이므로 더 ' + (askMore ? '많이' : '적게') + ' 마신 사람은 ' + winner + '이다.'
        };
      } else {
        const start = R.pick(['우체국', '학교', '집']);
        const [loc1, loc2] = R.sample(['은행', '도서관', '병원', '공원', '박물관'], 2);
        const w = R.int(1, 5);
        const [a, b] = R.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
        const da = w + '.' + a, db = w + '.' + b;
        const askFar = R.int(0, 1) === 0;
        const winner = (askFar ? a > b : a < b) ? loc1 : loc2;
        const wrongs = [winner === loc1 ? loc2 : loc1, start, '거리가 같습니다', '알 수 없습니다'];
        const ch = H.choices(R, winner, wrongs);
        return {
          question: start + '에서 ' + loc1 + '까지의 거리는 $' + da + '\\text{ km}$이고 ' + loc2 + '까지의 거리는 $' + db + '\\text{ km}$입니다. ' + loc1 + H.josa(loc1, '과와') + ' ' + loc2 + ' 중 ' + start + '에서 더 ' + (askFar ? '먼' : '가까운') + ' 곳을 고르세요.',
          figure: {
            tool: 'drawDecimalSceneE83H',
            input: { mode: 'triMap', top: start, left: loc1, right: loc2, leftDist: da + ' km', rightDist: db + ' km' }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + da + ' ' + (a > b ? '>' : '<') + ' ' + db + '$이므로 ' + start + '에서 더 ' + (askFar ? '먼' : '가까운') + ' 곳은 ' + winner + '이다.'
        };
      }
    }
  });

  // 묶음 27 (번호 59, 4단계): 단위분수와 소수의 크기를 비교하여 큰 수부터 차례로 나열하기
  T.push({
    id: 'w31527',
    name: '분수와 소수의 크기 비교하여 차례로 나열하기',
    pages: [59],
    level: 4,
    gen(R) {
      const [d1, d2] = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 2).sort((a, b) => b - a);
      const uDen = R.int(11, 15);
      const items = [
        { tex: '$0.' + d1 + '$', val: d1 / 10 },
        { tex: '$0.' + d2 + '$', val: d2 / 10 },
        { tex: '$\\frac{1}{10}$', val: 0.1 },
        { tex: '$\\frac{1}{' + uDen + '}$', val: 1 / uDen }
      ];
      const shuffled = R.shuffle(items);
      const ans = items.map(x => x.tex).join(', ');
      const w1 = [items[3], items[2], items[1], items[0]].map(x => x.tex).join(', ');
      const w2 = [items[0], items[1], items[3], items[2]].map(x => x.tex).join(', ');
      const w3 = [items[1], items[0], items[2], items[3]].map(x => x.tex).join(', ');
      const w4 = [items[0], items[2], items[1], items[3]].map(x => x.tex).join(', ');
      const w5 = [items[3], items[0], items[1], items[2]].map(x => x.tex).join(', ');
      const ch = H.choices(R, ans, [w1, w2, w3, w4, w5]);
      const lineItems = shuffled.map(x => {
        if (x.tex === '$\\frac{1}{10}$') return { n: 1, d: 10 };
        if (x.tex.includes('frac')) return { n: 1, d: uDen };
        return x.tex.replace(/\$/g, '');
      });
      return {
        question: '크기를 비교하여 큰 수부터 차례로 바르게 나열한 것을 고르세요.',
        figure: { tool: 'drawDecimalBoxE84H', input: { mode: 'fracList', items: lineItems } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{1}{10}=0.1$이고, 단위분수는 분모가 클수록 작으므로 $\\frac{1}{' + uDen + '} < \\frac{1}{10} < 0.' + d2 + ' < 0.' + d1 + '$이다. 따라서 큰 수부터 차례로 쓰면 ' + ans + '이다.'
      };
    }
  });

  function makeBoardCells(c0, r0, w, h) {
    const cells = [];
    for (let dc = 0; dc < w; dc++) {
      for (let dr = 0; dr < h; dr++) {
        cells.push([c0 + dc, r0 + dr]);
      }
    }
    return cells;
  }

  // 묶음 28 (번호 60, 3단계): 점판에서 단위분수 부분을 보고 전체를 바르게 그린 것 찾기 (가로 확장)
  T.push({
    id: 'w31528',
    name: '부분을 보고 전체를 바르게 그린 것 찾기 (3단계)',
    pages: [60],
    level: 3,
    gen(R) {
      const den = R.pick([3, 4, 5, 6, 7, 8]);
      const h = R.pick([1, 2]);
      const cols = den + 4;
      const rows = h + 2;
      const partCells = makeBoardCells(1, 1, 1, h);
      const rightWhole = makeBoardCells(1, 1, den, h);
      const wrongDen = den === 8 || (den > 3 && R.int(0, 1)) ? den - 1 : den + 1;
      const wrongWhole = makeBoardCells(1, 1, wrongDen, h);
      const gaCorrect = R.int(0, 1) === 0;
      const boards = [
        { label: '가', cols, rows, part: partCells, whole: gaCorrect ? rightWhole : wrongWhole, frac: [1, den] },
        { label: '나', cols, rows, part: partCells, whole: gaCorrect ? wrongWhole : rightWhole, frac: [1, den] }
      ];
      const ans = gaCorrect ? '가' : '나';
      const ch = H.choices(R, ans, [gaCorrect ? '나' : '가', '가, 나', '없습니다', '알 수 없습니다']);
      return {
        question: '부분을 보고 전체를 바르게 그린 것의 기호를 고르세요.',
        figure: { tool: 'drawFracChoicesE81H', input: { mode: 'dotBoard', boards } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '색칠한 부분이 전체의 $\\frac{1}{' + den + '}$이므로 전체는 $\\frac{1}{' + den + '}$이 $' + den + '$개만큼이어야 한다. 따라서 바르게 그린 것은 ' + ans + '이다.'
      };
    }
  });

  // 묶음 29 (번호 61, 4단계): 점판에서 단위분수 부분을 보고 전체를 바르게 그린 것 찾기 (다양한 모양)
  T.push({
    id: 'w31529',
    name: '부분을 보고 전체를 바르게 그린 것 찾기 (4단계)',
    pages: [61],
    level: 4,
    gen(R) {
      const den = R.pick([3, 4, 5, 6, 7, 8]);
      const h = den === 4 ? 2 : den === 3 ? 3 : R.pick([2, 3]);
      const cols = den + 4;
      const rows = h + 3;
      const partCells = makeBoardCells(1, 1, 1, h);
      const rightWhole = makeBoardCells(1, 1, den, h);
      const wrongWhole = makeBoardCells(1, 1, den - 1, h);
      for (let dc = 1; dc < den; dc++) wrongWhole.push([1 + dc, 1 + h]);
      const gaCorrect = R.int(0, 1) === 0;
      const boards = [
        { label: '가', cols, rows, part: partCells, whole: gaCorrect ? rightWhole : wrongWhole, frac: [1, den] },
        { label: '나', cols, rows, part: partCells, whole: gaCorrect ? wrongWhole : rightWhole, frac: [1, den] }
      ];
      const ans = gaCorrect ? '가' : '나';
      const ch = H.choices(R, ans, [gaCorrect ? '나' : '가', '가, 나', '없습니다', '알 수 없습니다']);
      return {
        question: '부분을 보고 전체를 바르게 그린 것의 기호를 고르세요.',
        figure: { tool: 'drawFracChoicesE81H', input: { mode: 'dotBoard', boards } },
        choices: ch.choices,
        answer: ch.answer,
        solution: '색칠한 부분이 모눈 $' + h + '$칸이고 전체의 $\\frac{1}{' + den + '}$이므로 전체는 모눈 $' + (den * h) + '$칸이어야 한다. 따라서 바르게 그린 것은 ' + ans + '이다.'
      };
    }
  });

  return {
    unit: 'w315',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w315',e)}}
