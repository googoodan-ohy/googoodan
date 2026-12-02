// ---- e103c
if(!CALLS['e103c']){CALLS['e103c']=1;try{
function escXml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** drawPouchAndThreeBoxese103c(input) : 왼쪽 주머니 속 수와 오른쪽 3칸 수 상자를 그린다 (7쪽)
 *  input: { target: 38, nums: [24, 32, 40] } */
function drawPouchAndThreeBoxese103c(input) {
  const target = input.target;
  const nums = input.nums || [];
  const W = 280, H = 90;
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  // 주머니
  svg += '<path d="M 45 26 C 35 16, 65 16, 55 26 Z" fill="#cde6f5" stroke="#5da0c8" stroke-width="1.5"/>';
  svg += '<ellipse cx="50" cy="54" rx="28" ry="22" fill="#e8f4fa" stroke="#5da0c8" stroke-width="1.8"/>';
  svg += '<path d="M 41 27 Q 50 31 59 27" fill="none" stroke="#d4a048" stroke-width="2.5" stroke-linecap="round"/>';
  svg += '<text x="50" y="60" font-family="sans-serif" font-size="18" font-weight="bold" fill="#222" text-anchor="middle">' + escXml(target) + '</text>';
  // 오른쪽 3칸 상자
  const bx = 105, by = 32, cw = 50, ch = 44;
  for (let i = 0; i < 3; i++) {
    const x = bx + i * cw;
    svg += '<rect x="' + x + '" y="' + by + '" width="' + cw + '" height="' + ch + '" fill="#d7cce6" stroke="#7c6896" stroke-width="1.5"/>';
    svg += '<text x="' + (x + cw / 2) + '" y="' + (by + 28) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#222" text-anchor="middle">' + escXml(nums[i]) + '</text>';
  }
  svg += '</svg>';
  return svg;
}

/** drawPinkOrderBoxe103c(input) : 분홍색 둥근 상자 안에 3개 또는 4개의 수를 나란히 그린다 (10, 11쪽)
 *  input: { nums: [17, 37, 27] } */
function drawPinkOrderBoxe103c(input) {
  const nums = input.nums || [];
  const n = nums.length;
  const W = n <= 3 ? 240 : 280, H = 74;
  const bx = 16, by = 12, bw = W - 32, bh = 50;
  let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';
  svg += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="10" ry="10" fill="#eccfe2" stroke="#d4a6c4" stroke-width="1.5"/>';
  const step = bw / n;
  for (let i = 0; i < n; i++) {
    const cx = bx + step * (i + 0.5);
    svg += '<text x="' + cx + '" y="' + (by + 31) + '" font-family="sans-serif" font-size="18" font-weight="bold" fill="#222" text-anchor="middle">' + escXml(nums[i]) + '</text>';
  }
  svg += '</svg>';
  return svg;
}

const NEW_TOOLS = {
  drawPouchAndThreeBoxese103c: drawPouchAndThreeBoxese103c,
  drawPinkOrderBoxe103c: drawPinkOrderBoxe103c
};

REGISTER((function (H) {
  const T = [];

  const SINO_TENS = ['', '십', '이십', '삼십', '사십', '오십'];
  const SINO_ONES = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  const NATIVE_TENS = ['', '열', '스물', '서른', '마흔', '쉰'];
  const NATIVE_ONES = ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'];

  function toSino(n) {
    const t = Math.floor(n / 10), o = n % 10;
    return SINO_TENS[t] + SINO_ONES[o];
  }

  function toNative(n) {
    const t = Math.floor(n / 10), o = n % 10;
    return NATIVE_TENS[t] + NATIVE_ONES[o];
  }

  function pickTwoNums(R) {
    const mode = R.int(0, 2);
    let a, b;
    if (mode === 0) {
      const t = R.int(1, 4);
      const o1 = R.int(0, 9);
      let o2 = R.int(0, 9);
      while (o2 === o1) o2 = R.int(0, 9);
      a = t * 10 + o1;
      b = t * 10 + o2;
    } else if (mode === 1) {
      const d1 = R.int(1, 4), d2 = R.int(1, 4);
      if (d1 !== d2) {
        a = d1 * 10 + d2;
        b = d2 * 10 + d1;
      } else {
        a = R.int(11, 50);
        b = R.int(11, 50);
        while (b === a) b = R.int(11, 50);
      }
    } else {
      a = R.int(10, 50);
      b = R.int(10, 50);
      while (b === a) b = R.int(10, 50);
    }
    return [a, b];
  }

  function explainCompare(big, small) {
    const tb = Math.floor(big / 10), ts = Math.floor(small / 10);
    if (tb !== ts) {
      return '$10$개씩 묶음의 수를 비교하면 ' + H.m(big, '이가') + ' ' + H.m(small) + '보다 더 크다.';
    }
    return '$10$개씩 묶음의 수가 같으므로 낱개의 수를 비교하면 ' + H.m(big, '이가') + ' ' + H.m(small) + '보다 더 크다.';
  }

  // e103c01: 1, 3쪽 - 두 수 중 더 큰 수 찾기
  T.push({
    id: 'e103c01',
    name: '50까지의 수에서 두 수 중 더 큰 수 찾기',
    pages: [1, 3],
    level: 1,
    gen(R) {
      const [a, b] = pickTwoNums(R);
      const ans = Math.max(a, b);
      const small = Math.min(a, b);
      return {
        question: '두 수 중에서 더 큰 수를 쓰세요.',
        figure: {
          tool: 'drawCellsWS',
          input: { cells: [String(a), String(b)], shape: 'strip' }
        },
        answer: ans,
        solution: explainCompare(ans, small) + ' 따라서 더 큰 수는 $' + ans + '$이다.'
      };
    }
  });

  // e103c02: 2, 4쪽 - 두 수 중 더 작은 수 찾기
  T.push({
    id: 'e103c02',
    name: '50까지의 수에서 두 수 중 더 작은 수 찾기',
    pages: [2, 4],
    level: 1,
    gen(R) {
      const [a, b] = pickTwoNums(R);
      const ans = Math.min(a, b);
      const big = Math.max(a, b);
      return {
        question: '두 수 중에서 더 작은 수를 쓰세요.',
        figure: {
          tool: 'drawCellsWS',
          input: { cells: [String(a), String(b)], shape: 'strip' }
        },
        answer: ans,
        solution: explainCompare(big, ans) + ' 따라서 더 작은 수는 $' + ans + '$이다.'
      };
    }
  });

  // e103c03: 5, 6쪽 - 두 수의 크기 비교 문장에서 알맞은 말 고르기
  T.push({
    id: 'e103c03',
    name: '50까지의 수의 크기 비교하여 알맞은 말 고르기',
    pages: [5, 6],
    level: 2,
    gen(R) {
      const [a, b] = pickTwoNums(R);
      const [c, d] = pickTwoNums(R);
      const w1 = a > b ? '큽니다' : '작습니다';
      const w2 = c > d ? '큽니다' : '작습니다';
      const correct = '㉠ ' + w1 + ', ㉡ ' + w2;
      const all = [
        '㉠ 큽니다, ㉡ 큽니다',
        '㉠ 큽니다, ㉡ 작습니다',
        '㉠ 작습니다, ㉡ 큽니다',
        '㉠ 작습니다, ㉡ 작습니다',
        '㉠ 같습니다, ㉡ 큽니다',
        '㉠ 큽니다, ㉡ 같습니다'
      ];
      const wrongs = all.filter(x => x !== correct);
      const ch = H.choices(R, correct, wrongs);
      const line1 = a + H.josa(a, '은는') + ' ' + b + '보다 ( ㉠ ).';
      const line2 = c + H.josa(c, '은는') + ' ' + d + '보다 ( ㉡ ).';
      return {
        question: '㉠, ㉡에 알맞은 말을 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawNumberDiagramE08H',
          input: { mode: 'textBox', lines: [line1, line2] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: H.m(a, '은는') + ' $' + b + '$보다 ' + (a > b ? '크고' : '작고') + ', ' + H.m(c, '은는') + ' $' + d + '$보다 ' + (c > d ? '크다' : '작다') + '.'
      };
    }
  });

  // e103c04: 7쪽 - 왼쪽 수보다 큰 수 찾기
  T.push({
    id: 'e103c04',
    name: '주어진 수보다 큰 수 찾기',
    pages: [7],
    level: 2,
    gen(R) {
      const target = R.int(15, 45);
      const big = R.int(target + 1, 50);
      const s1 = R.int(10, target - 1);
      let s2 = R.int(10, target - 1);
      while (s2 === s1) s2 = R.int(10, target - 1);
      const nums = R.shuffle([big, s1, s2]);
      return {
        question: '왼쪽 주머니 안의 수보다 큰 수를 오른쪽에서 찾아 쓰세요.',
        figure: {
          tool: 'drawPouchAndThreeBoxese103c',
          input: { target: target, nums: nums }
        },
        answer: big,
        solution: '$' + nums[0] + '$, $' + nums[1] + '$, $' + nums[2] + '$ 중에서 $' + target + '$보다 큰 수는 $' + big + '$이다.'
      };
    }
  });

  // e103c05: 8, 9쪽 - 세 수 중 가장 큰 수 찾기
  T.push({
    id: 'e103c05',
    name: '세 수 중에서 가장 큰 수 찾기',
    pages: [8, 9],
    level: 2,
    gen(R) {
      const mode = R.int(0, 1);
      let nums;
      if (mode === 0) {
        const t = R.int(1, 4);
        const ones = R.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
        nums = ones.map(o => t * 10 + o);
      } else {
        const pool = [];
        for (let i = 10; i <= 50; i++) pool.push(i);
        nums = R.sample(pool, 3);
      }
      const ans = Math.max(nums[0], nums[1], nums[2]);
      const sorted = nums.slice().sort((a, b) => b - a);
      return {
        question: '가장 큰 수를 찾아 쓰세요.',
        figure: {
          tool: 'drawCellsWS',
          input: { cells: nums.map(String), shape: 'strip' }
        },
        answer: ans,
        solution: '세 수의 크기를 비교하면 큰 수부터 차례로 $' + sorted.join('$, $') + '$이므로 가장 큰 수는 $' + ans + '$이다.'
      };
    }
  });

  // e103c06: 10, 11쪽 (1)~(6) - 세 수를 큰 수부터 차례로 쓰기
  T.push({
    id: 'e103c06',
    name: '세 수를 큰 수부터 차례로 나타내기',
    pages: [10, 11],
    level: 2,
    gen(R) {
      const pool = [];
      for (let i = 11; i <= 50; i++) pool.push(i);
      const nums = R.sample(pool, 3);
      const sorted = nums.slice().sort((a, b) => b - a);
      const [a, b, c] = sorted;
      const fmt = (arr) => '$' + arr[0] + '$, $' + arr[1] + '$, $' + arr[2] + '$';
      const correct = fmt([a, b, c]);
      const wrongs = [
        fmt([a, c, b]),
        fmt([b, a, c]),
        fmt([b, c, a]),
        fmt([c, a, b]),
        fmt([c, b, a])
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '큰 수부터 차례로 바르게 나열한 것을 고르세요.',
        figure: {
          tool: 'drawPinkOrderBoxe103c',
          input: { nums: nums }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$10$개씩 묶음의 수와 낱개의 수를 비교하여 큰 수부터 차례로 쓰면 ' + correct + '이다.'
      };
    }
  });

  // e103c07: 10, 11쪽 (7)~(10) - 네 수를 큰 수부터 차례로 쓰기
  T.push({
    id: 'e103c07',
    name: '네 수를 큰 수부터 차례로 나타내기',
    pages: [10, 11],
    level: 3,
    gen(R) {
      const pool = [];
      for (let i = 11; i <= 50; i++) pool.push(i);
      const nums = R.sample(pool, 4);
      const sorted = nums.slice().sort((a, b) => b - a);
      const [a, b, c, d] = sorted;
      const fmt = (arr) => '$' + arr[0] + '$, $' + arr[1] + '$, $' + arr[2] + '$, $' + arr[3] + '$';
      const correct = fmt([a, b, c, d]);
      const wrongs = [
        fmt([a, b, d, c]),
        fmt([a, c, b, d]),
        fmt([b, a, c, d]),
        fmt([d, c, b, a]),
        fmt([a, d, c, b])
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '큰 수부터 차례로 바르게 나열한 것을 고르세요.',
        figure: {
          tool: 'drawPinkOrderBoxe103c',
          input: { nums: nums }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$10$개씩 묶음의 수와 낱개의 수를 비교하여 큰 수부터 차례로 쓰면 ' + correct + '이다.'
      };
    }
  });

  // e103c08: 12쪽 - 한글로 읽은 수 중에서 가장 큰 수 찾기
  T.push({
    id: 'e103c08',
    name: '수로 읽은 말 중에서 가장 큰 수 고르기',
    pages: [12],
    level: 3,
    gen(R) {
      const pool = [];
      for (let i = 11; i <= 50; i++) pool.push(i);
      const nums = R.sample(pool, 5);
      const words = nums.map(n => {
        if (n === 50) return R.pick(['오십', '쉰']);
        return R.int(0, 1) === 0 ? toNative(n) : toSino(n);
      });
      const labels = ['㉠', '㉡', '㉢', '㉣', '㉤'];
      const items = nums.map((n, i) => labels[i] + ' ' + words[i]);
      let maxIdx = 0;
      for (let i = 1; i < 5; i++) {
        if (nums[i] > nums[maxIdx]) maxIdx = i;
      }
      const pairs = nums.map((n, i) => labels[i] + ' $' + n + '$').join(', ');
      return {
        question: '다음 중에서 가장 큰 수의 기호를 고르세요.',
        figure: {
          tool: 'drawLinesWS',
          input: { lines: items.map(function (x) { return [x]; }), boxed: true }
        },
        choices: labels,
        answer: maxIdx + 1,
        solution: '수로 나타내면 ' + pairs + '이므로 가장 큰 수는 ' + labels[maxIdx] + '이다.'
      };
    }
  });

  return {
    unit: 'e103c',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e103c',e)}}
