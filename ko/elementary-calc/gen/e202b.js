// ---- e202b
if(!CALLS['e202b']){CALLS['e202b']=1;try{
/** drawCrossAddTablee202b(input) : 가로·세로 방향으로 두 수를 더하는 2×2 격자와 오른쪽·아래쪽 합계 빈칸 표를 그린다 (14쪽)
 *  input: { nums:[[64,59],[78,42]], right:['㉠','㉡'], bottom:['㉢','㉣'] } */
function drawCrossAddTablee202b(input) {
  const nums = (input && input.nums) || [[64, 59], [78, 42]];
  const right = (input && input.right) || ['㉠', '㉡'];
  const bottom = (input && input.bottom) || ['㉢', '㉣'];
  const W = 280, H = 200;
  const x0 = 60, y0 = 46, cw = 64, ch = 44;
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg">';

  // 위쪽 가로 화살표와 + 동그라미
  const ax1 = x0 + 6, ax2 = x0 + cw * 2 - 6, ay = 22, amx = (ax1 + ax2) / 2;
  s += '<line x1="' + ax1 + '" y1="' + ay + '" x2="' + (ax2 - 10) + '" y2="' + ay + '" stroke="#AEDDCF" stroke-width="5" stroke-linecap="round"/>';
  s += '<polygon points="' + ax2 + ',' + ay + ' ' + (ax2 - 14) + ',' + (ay - 7) + ' ' + (ax2 - 14) + ',' + (ay + 7) + '" fill="#AEDDCF"/>';
  s += '<circle cx="' + amx + '" cy="' + ay + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  s += '<text x="' + amx + '" y="' + (ay + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">+</text>';

  // 왼쪽 세로 화살표와 + 동그라미
  const vx = 28, vy1 = y0 + 6, vy2 = y0 + ch * 2 - 6, vmy = (vy1 + vy2) / 2;
  s += '<line x1="' + vx + '" y1="' + vy1 + '" x2="' + vx + '" y2="' + (vy2 - 10) + '" stroke="#AEDDCF" stroke-width="5" stroke-linecap="round"/>';
  s += '<polygon points="' + vx + ',' + vy2 + ' ' + (vx - 7) + ',' + (vy2 - 14) + ' ' + (vx + 7) + ',' + (vy2 - 14) + '" fill="#AEDDCF"/>';
  s += '<circle cx="' + vx + '" cy="' + vmy + '" r="12" fill="#FFFFFF" stroke="#ED764B" stroke-width="2"/>';
  s += '<text x="' + vx + '" y="' + (vmy + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">+</text>';

  // 2x2 수 칸 (채움 #D9F0E9)
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const cx = x0 + c * cw, cy = y0 + r * ch;
      s += '<rect x="' + cx + '" y="' + cy + '" width="' + cw + '" height="' + ch + '" fill="#D9F0E9" stroke="#176E5C" stroke-width="1.5"/>';
      s += '<text x="' + (cx + cw / 2) + '" y="' + (cy + ch / 2 + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#1B3A5B">' + nums[r][c] + '</text>';
    }
  }

  // 오른쪽 합계 2칸 (흰 바탕)
  for (let r = 0; r < 2; r++) {
    const cx = x0 + 2 * cw, cy = y0 + r * ch;
    s += '<rect x="' + cx + '" y="' + cy + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
    s += '<text x="' + (cx + cw / 2) + '" y="' + (cy + ch / 2 + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#E2553A">' + (right[r] || '') + '</text>';
  }

  // 아래쪽 합계 2칸 (흰 바탕)
  for (let c = 0; c < 2; c++) {
    const cx = x0 + c * cw, cy = y0 + 2 * ch;
    s += '<rect x="' + cx + '" y="' + cy + '" width="' + cw + '" height="' + ch + '" fill="#FFFFFF" stroke="#176E5C" stroke-width="1.5"/>';
    s += '<text x="' + (cx + cw / 2) + '" y="' + (cy + ch / 2 + 6) + '" text-anchor="middle" font-size="18" font-weight="bold" fill="#E2553A">' + (bottom[c] || '') + '</text>';
  }

  s += '</svg>';
  return s;
}

const NEW_TOOLS = {
  drawCrossAddTablee202b: drawCrossAddTablee202b
};

REGISTER((function (H) {
  const T = [];

  // 일의 자리 받아올림만 있는 두 자리 수 쌍 생성 (십의 자리 합 <= 8, 일의 자리 합 >= 10)
  function pickOnesCarryPair(R) {
    const t1 = R.int(1, 7);
    const t2 = R.int(1, 8 - t1);
    const u1 = R.int(2, 9);
    const u2 = R.int(10 - u1, 9);
    return [t1 * 10 + u1, t2 * 10 + u2];
  }

  // 십의 자리 받아올림만 있는 두 자리 수 쌍 생성 (십의 자리 합 >= 10, 일의 자리 합 <= 9)
  function pickTensCarryPair(R) {
    const t1 = R.int(1, 9);
    const t2 = R.int(10 - t1, 9);
    const u1 = R.int(1, 8);
    const u2 = R.int(1, 9 - u1);
    return [t1 * 10 + u1, t2 * 10 + u2];
  }

  // 받아올림이 두 번 있는 두 자리 수 쌍 생성 (십의 자리 합 >= 9, 일의 자리 합 >= 10)
  function pickDoubleCarryPair(R) {
    const t1 = R.int(1, 9);
    const t2 = R.int(Math.max(1, 9 - t1), 9);
    const u1 = R.int(1, 9);
    const u2 = R.int(10 - u1, 9);
    return [t1 * 10 + u1, t2 * 10 + u2];
  }

  // e202b01: 1쪽 (1)~(12) 일의 자리에서 받아올림이 있는 세로셈
  T.push({
    id: 'e202b01',
    name: '일의 자리에서 받아올림이 있는 (두 자리 수)+(두 자리 수) 세로셈',
    pages: [1],
    level: 1,
    gen(R) {
      const [a, b] = pickOnesCarryPair(R);
      const ans = a + b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: String(a), bottom: String(b), op: '+', result: '' }
        },
        answer: ans,
        solution: '$' + a + '+' + b + '=' + ans + '$이다.'
      };
    }
  });

  // e202b02: 1쪽 (13)~(14) 일의 자리 받아올림 세로셈 벌레먹은셈
  T.push({
    id: 'e202b02',
    name: '일의 자리에서 받아올림이 있는 세로셈의 빈칸 채우기',
    pages: [1],
    level: 2,
    gen(R) {
      const [a, b] = pickOnesCarryPair(R);
      const sum = a + b;
      const t1 = Math.floor(a / 10), u1 = a % 10;
      const t2 = Math.floor(b / 10), u2 = b % 10;
      const ts = Math.floor(sum / 10), us = sum % 10;
      const mode = R.int(0, 1);
      let topStr, botStr, resStr, ans1, ans2;
      if (mode === 0) {
        // (13)번 형식: 둘째 수의 일의 자리(㉠), 합의 십의 자리(㉡)
        topStr = String(a);
        botStr = String(t2) + '㉠';
        resStr = '㉡' + String(us);
        ans1 = u2;
        ans2 = ts;
      } else {
        // (14)번 형식: 둘째 수의 십의 자리(㉠), 합의 일의 자리(㉡)
        topStr = String(a);
        botStr = '㉠' + String(u2);
        resStr = String(ts) + '㉡';
        ans1 = t2;
        ans2 = us;
      }
      const correct = '㉠ ' + ans1 + ', ㉡ ' + ans2;
      const cand = [
        [ans1, ans2 - 1],
        [ans1, ans2 + 1],
        [(ans1 + 1) % 10 || 1, ans2],
        [Math.max(1, ans1 - 1), ans2],
        [(ans1 + 2) % 10 || 2, ans2 - 1],
        [ans2, ans1],
        [Math.max(1, ans1 - 1), ans2 - 1]
      ];
      const wrongs = [];
      for (const [w1, w2] of cand) {
        if (w1 >= 0 && w1 <= 9 && w2 >= 0 && w2 <= 9) {
          wrongs.push('㉠ ' + w1 + ', ㉡ ' + w2);
        }
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: topStr, bottom: botStr, op: '+', result: resStr }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '+' + b + '=' + sum + '$이므로 ㉠은 $' + ans1 + '$, ㉡은 $' + ans2 + '$이다.'
      };
    }
  });

  // e202b03: 2쪽 (1)~(20) 일의 자리에서 받아올림이 있는 가로셈
  T.push({
    id: 'e202b03',
    name: '일의 자리에서 받아올림이 있는 (두 자리 수)+(두 자리 수) 가로셈',
    pages: [2],
    level: 1,
    gen(R) {
      const [a, b] = pickOnesCarryPair(R);
      const ans = a + b;
      return {
        question: '□ 안에 알맞은 수를 쓰세요.\n$' + a + '+' + b + '=$ □',
        answer: ans,
        solution: '$' + a + '+' + b + '=' + ans + '$이다.'
      };
    }
  });

  // e202b04: 3쪽 (1)~(8) 십의 자리에서 받아올림이 있는 세로셈 (자릿값 빈칸 3개)
  T.push({
    id: 'e202b04',
    name: '십의 자리에서 받아올림이 있는 세로셈 (자리별 빈칸)',
    pages: [3],
    level: 1,
    gen(R) {
      const [a, b] = pickTensCarryPair(R);
      const sum = a + b;
      const d1 = Math.floor(sum / 100);
      const d2 = Math.floor((sum % 100) / 10);
      const d3 = sum % 10;
      const correct = '㉠ ' + d1 + ', ㉡ ' + d2 + ', ㉢ ' + d3;
      const wrongs = [
        '㉠ ' + d1 + ', ㉡ ' + ((d2 + 1) % 10) + ', ㉢ ' + d3,
        '㉠ ' + d1 + ', ㉡ ' + ((d2 + 9) % 10) + ', ㉢ ' + d3,
        '㉠ ' + d1 + ', ㉡ ' + d3 + ', ㉢ ' + d2,
        '㉠ ' + d1 + ', ㉡ ' + d2 + ', ㉢ ' + ((d3 + 1) % 10),
        '㉠ ' + (d1 + 1) + ', ㉡ ' + d2 + ', ㉢ ' + d3,
        '㉠ ' + d1 + ', ㉡ ' + ((d2 + 2) % 10) + ', ㉢ ' + ((d3 + 1) % 10)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: String(a), bottom: String(b), op: '+', result: '㉠㉡㉢' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '+' + b + '=' + sum + '$이므로 ㉠은 $' + d1 + '$, ㉡은 $' + d2 + '$, ㉢은 $' + d3 + '$이다.'
      };
    }
  });

  // e202b05: 4쪽 (1)~(12), 5쪽 (1)~(12) 십의 자리에서 받아올림이 있는 세로셈
  T.push({
    id: 'e202b05',
    name: '십의 자리에서 받아올림이 있는 (두 자리 수)+(두 자리 수) 세로셈',
    pages: [4, 5],
    level: 1,
    gen(R) {
      const [a, b] = pickTensCarryPair(R);
      const ans = a + b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: String(a), bottom: String(b), op: '+', result: '' }
        },
        answer: ans,
        solution: '$' + a + '+' + b + '=' + ans + '$이다.'
      };
    }
  });

  // e202b06: 4쪽 (13)~(14), 5쪽 (13)~(14) 십의 자리 받아올림 세로셈 벌레먹은셈
  T.push({
    id: 'e202b06',
    name: '십의 자리에서 받아올림이 있는 세로셈의 빈칸 채우기',
    pages: [4, 5],
    level: 2,
    gen(R) {
      const [a, b] = pickTensCarryPair(R);
      const sum = a + b;
      const t1 = Math.floor(a / 10), u1 = a % 10;
      const t2 = Math.floor(b / 10), u2 = b % 10;
      const ts = Math.floor((sum % 100) / 10), us = sum % 10;
      const mode = R.int(0, 3);
      let topStr, botStr, resStr, ans1, ans2;
      if (mode === 0) {
        // 4쪽 (13): 첫째 수 십의 자리(㉠), 둘째 수 일의 자리(㉡)
        topStr = '㉠' + String(u1);
        botStr = String(t2) + '㉡';
        resStr = String(sum);
        ans1 = t1;
        ans2 = u2;
      } else if (mode === 1) {
        // 4쪽 (14): 첫째 수 일의 자리(㉠), 둘째 수 십의 자리(㉡)
        topStr = String(t1) + '㉠';
        botStr = '㉡' + String(u2);
        resStr = String(sum);
        ans1 = u1;
        ans2 = t2;
      } else if (mode === 2) {
        // 5쪽 (13): 둘째 수 일의 자리(㉠), 합의 십의 자리(㉡)
        topStr = String(a);
        botStr = String(t2) + '㉠';
        resStr = '1㉡' + String(us);
        ans1 = u2;
        ans2 = ts;
      } else {
        // 5쪽 (14): 둘째 수 십의 자리(㉠), 합의 일의 자리(㉡)
        topStr = String(a);
        botStr = '㉠' + String(u2);
        resStr = '1' + String(ts) + '㉡';
        ans1 = t2;
        ans2 = us;
      }
      const correct = '㉠ ' + ans1 + ', ㉡ ' + ans2;
      const cand = [
        [ans1, (ans2 + 1) % 10],
        [ans1, (ans2 + 9) % 10],
        [(ans1 + 1) % 10 || 1, ans2],
        [Math.max(1, ans1 - 1), ans2],
        [(ans1 + 1) % 10 || 1, (ans2 + 1) % 10],
        [ans2, ans1],
        [Math.max(1, ans1 - 1), (ans2 + 9) % 10]
      ];
      const wrongs = [];
      for (const [w1, w2] of cand) {
        wrongs.push('㉠ ' + w1 + ', ㉡ ' + w2);
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: topStr, bottom: botStr, op: '+', result: resStr }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '+' + b + '=' + sum + '$이므로 ㉠은 $' + ans1 + '$, ㉡은 $' + ans2 + '$이다.'
      };
    }
  });

  // e202b07: 6쪽 (1)~(20) 십의 자리에서 받아올림이 있는 가로셈
  T.push({
    id: 'e202b07',
    name: '십의 자리에서 받아올림이 있는 (두 자리 수)+(두 자리 수) 가로셈',
    pages: [6],
    level: 1,
    gen(R) {
      const [a, b] = pickTensCarryPair(R);
      const ans = a + b;
      return {
        question: '□ 안에 알맞은 수를 쓰세요.\n$' + a + '+' + b + '=$ □',
        answer: ans,
        solution: '$' + a + '+' + b + '=' + ans + '$이다.'
      };
    }
  });

  // e202b08: 7쪽 (1)~(8) 받아올림이 두 번 있는 세로셈 (받아올림 표시 상자 + 자리별 빈칸)
  T.push({
    id: 'e202b08',
    name: '받아올림이 두 번 있는 세로셈 (받아올림과 자리별 빈칸)',
    pages: [7],
    level: 1,
    gen(R) {
      const [a, b] = pickDoubleCarryPair(R);
      const sum = a + b;
      const d1 = Math.floor(sum / 100);
      const d2 = Math.floor((sum % 100) / 10);
      const d3 = sum % 10;
      const correct = '㉠ 1, ㉡ ' + d1 + ', ㉢ ' + d2 + ', ㉣ ' + d3;
      const wrongs = [
        '㉠ 1, ㉡ ' + d1 + ', ㉢ ' + ((d2 + 9) % 10) + ', ㉣ ' + d3,
        '㉠ 1, ㉡ ' + d1 + ', ㉢ ' + ((d2 + 1) % 10) + ', ㉣ ' + d3,
        '㉠ 1, ㉡ ' + d1 + ', ㉢ ' + d2 + ', ㉣ ' + ((d3 + 1) % 10),
        '㉠ 2, ㉡ ' + d1 + ', ㉢ ' + d2 + ', ㉣ ' + d3,
        '㉠ 1, ㉡ ' + d1 + ', ㉢ ' + d3 + ', ㉣ ' + d2,
        '㉠ 1, ㉡ ' + (d1 + 1) + ', ㉢ ' + d2 + ', ㉣ ' + d3
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: String(a), bottom: String(b), op: '+', result: '㉡㉢㉣', carry: ['㉠', ''] }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '일의 자리에서 받아올림한 수는 ㉠$=1$이고, $' + a + '+' + b + '=' + sum + '$이므로 ㉡$=' + d1 + '$, ㉢$=' + d2 + '$, ㉣$=' + d3 + '$이다.'
      };
    }
  });

  // e202b09: 8, 9, 11, 13쪽 (1)~(12) 받아올림이 두 번 있는 세로셈
  T.push({
    id: 'e202b09',
    name: '받아올림이 두 번 있는 (두 자리 수)+(두 자리 수) 세로셈',
    pages: [8, 9, 11, 13],
    level: 1,
    gen(R) {
      const [a, b] = pickDoubleCarryPair(R);
      const ans = a + b;
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: String(a), bottom: String(b), op: '+', result: '' }
        },
        answer: ans,
        solution: '$' + a + '+' + b + '=' + ans + '$이다.'
      };
    }
  });

  // e202b10: 8, 9, 11, 13쪽 (13)~(14) 받아올림이 두 번 있는 세로셈 벌레먹은셈
  T.push({
    id: 'e202b10',
    name: '받아올림이 두 번 있는 세로셈의 빈칸 채우기',
    pages: [8, 9, 11, 13],
    level: 2,
    gen(R) {
      const [a, b] = pickDoubleCarryPair(R);
      const sum = a + b;
      const t1 = Math.floor(a / 10), u1 = a % 10;
      const t2 = Math.floor(b / 10), u2 = b % 10;
      const ts = Math.floor((sum % 100) / 10), us = sum % 10;
      const mode = R.int(0, 5);
      let topStr, botStr, resStr, ans1, ans2;
      if (mode === 0) {
        // 8쪽 (13): 첫째 수 십의 자리(㉠), 둘째 수 일의 자리(㉡)
        topStr = '㉠' + String(u1);
        botStr = String(t2) + '㉡';
        resStr = String(sum);
        ans1 = t1;
        ans2 = u2;
      } else if (mode === 1) {
        // 8쪽 (14): 첫째 수 일의 자리(㉠), 둘째 수 십의 자리(㉡)
        topStr = String(t1) + '㉠';
        botStr = '㉡' + String(u2);
        resStr = String(sum);
        ans1 = u1;
        ans2 = t2;
      } else if (mode === 2) {
        // 9쪽 (13), 13쪽 (14): 둘째 수 일의 자리(㉠), 합의 십의 자리(㉡)
        topStr = String(a);
        botStr = String(t2) + '㉠';
        resStr = '1㉡' + String(us);
        ans1 = u2;
        ans2 = ts;
      } else if (mode === 3) {
        // 9쪽 (14), 13쪽 (13): 둘째 수 십의 자리(㉠), 합의 일의 자리(㉡)
        topStr = String(a);
        botStr = '㉠' + String(u2);
        resStr = '1' + String(ts) + '㉡';
        ans1 = t2;
        ans2 = us;
      } else if (mode === 4) {
        // 11쪽 (13): 첫째 수 십의 자리(㉠), 합의 일의 자리(㉡)
        topStr = '㉠' + String(u1);
        botStr = String(b);
        resStr = '1' + String(ts) + '㉡';
        ans1 = t1;
        ans2 = us;
      } else {
        // 11쪽 (14): 첫째 수 일의 자리(㉠), 합의 십의 자리(㉡)
        topStr = String(t1) + '㉠';
        botStr = String(b);
        resStr = '1㉡' + String(us);
        ans1 = u1;
        ans2 = ts;
      }
      const correct = '㉠ ' + ans1 + ', ㉡ ' + ans2;
      const cand = [
        [ans1, (ans2 + 9) % 10],
        [ans1, (ans2 + 1) % 10],
        [(ans1 + 1) % 10 || 1, ans2],
        [Math.max(1, ans1 - 1), ans2],
        [(ans1 + 1) % 10 || 1, (ans2 + 9) % 10],
        [ans2, ans1],
        [Math.max(1, ans1 - 1), (ans2 + 1) % 10]
      ];
      const wrongs = [];
      for (const [w1, w2] of cand) {
        wrongs.push('㉠ ' + w1 + ', ㉡ ' + w2);
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawVerticalWS',
          input: { top: topStr, bottom: botStr, op: '+', result: resStr }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '+' + b + '=' + sum + '$이므로 ㉠은 $' + ans1 + '$, ㉡은 $' + ans2 + '$이다.'
      };
    }
  });

  // e202b11: 10쪽 (1)~(20) 받아올림이 두 번 있는 가로셈
  T.push({
    id: 'e202b11',
    name: '받아올림이 두 번 있는 (두 자리 수)+(두 자리 수) 가로셈',
    pages: [10],
    level: 1,
    gen(R) {
      const [a, b] = pickDoubleCarryPair(R);
      const ans = a + b;
      return {
        question: '□ 안에 알맞은 수를 쓰세요.\n$' + a + '+' + b + '=$ □',
        answer: ans,
        solution: '$' + a + '+' + b + '=' + ans + '$이다.'
      };
    }
  });

  // e202b12: 12쪽 (1)~(6) 위쪽 화살표(+두 자리 수)가 달린 2열 덧셈 표
  T.push({
    id: 'e202b12',
    name: '받아올림이 두 번 있는 화살표 덧셈 표',
    pages: [12],
    level: 2,
    gen(R) {
      const addT = R.int(3, 8);
      const addU = R.int(4, 9);
      const add = addT * 10 + addU;
      const minT = Math.max(1, 9 - addT);
      const minU = 10 - addU;
      const pool = [];
      for (let t = minT; t <= 9; t++) {
        for (let u = minU; u <= 9; u++) {
          pool.push(t * 10 + u);
        }
      }
      const lefts = R.sample(pool, 4);
      const sums = lefts.map(x => x + add);
      const rows = [
        [String(lefts[0]), '㉠'],
        [String(lefts[1]), '㉡'],
        [String(lefts[2]), '㉢'],
        [String(lefts[3]), '㉣']
      ];
      const correct = '㉠ ' + sums[0] + ', ㉡ ' + sums[1] + ', ㉢ ' + sums[2] + ', ㉣ ' + sums[3];
      const wrongs = [
        '㉠ ' + (sums[0] - 10) + ', ㉡ ' + sums[1] + ', ㉢ ' + sums[2] + ', ㉣ ' + sums[3],
        '㉠ ' + sums[0] + ', ㉡ ' + (sums[1] - 10) + ', ㉢ ' + sums[2] + ', ㉣ ' + sums[3],
        '㉠ ' + sums[0] + ', ㉡ ' + sums[1] + ', ㉢ ' + (sums[2] - 10) + ', ㉣ ' + sums[3],
        '㉠ ' + sums[0] + ', ㉡ ' + sums[1] + ', ㉢ ' + sums[2] + ', ㉣ ' + (sums[3] - 10),
        '㉠ ' + (sums[0] + 1) + ', ㉡ ' + (sums[1] - 1) + ', ㉢ ' + sums[2] + ', ㉣ ' + sums[3],
        '㉠ ' + (sums[0] - 10) + ', ㉡ ' + (sums[1] - 10) + ', ㉢ ' + sums[2] + ', ㉣ ' + sums[3]
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '빈칸 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawAddTableArrowWS102a',
          input: { add: add, rows: rows }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + lefts[0] + '+' + add + '=' + sums[0] + '$, $' + lefts[1] + '+' + add + '=' + sums[1] + '$, $' + lefts[2] + '+' + add + '=' + sums[2] + '$, $' + lefts[3] + '+' + add + '=' + sums[3] + '$이다.'
      };
    }
  });

  // e202b13: 14쪽 (1)~(8) 가로·세로 방향 두 자리 수의 덧셈 표
  T.push({
    id: 'e202b13',
    name: '가로와 세로로 더하는 덧셈 표',
    pages: [14],
    level: 2,
    gen(R) {
      let a, b, c, d;
      while (true) {
        const t1 = R.int(1, 8), u1 = R.int(4, 9);
        const t2 = R.int(Math.max(1, 9 - t1), 9), u2 = R.int(10 - u1, 9);
        const t3 = R.int(Math.max(1, 9 - t1), 8), u3 = R.int(10 - u1, 9);
        const t4 = R.int(Math.max(1, 9 - t2, 9 - t3), 9), u4 = R.int(Math.max(10 - u2, 10 - u3), 9);
        a = t1 * 10 + u1;
        b = t2 * 10 + u2;
        c = t3 * 10 + u3;
        d = t4 * 10 + u4;
        if (new Set([a, b, c, d]).size === 4) break;
      }
      const r1 = a + b, r2 = c + d, c1 = a + c, c2 = b + d;
      const correct = '㉠ ' + r1 + ', ㉡ ' + r2 + ', ㉢ ' + c1 + ', ㉣ ' + c2;
      const wrongs = [
        '㉠ ' + (r1 - 10) + ', ㉡ ' + r2 + ', ㉢ ' + c1 + ', ㉣ ' + c2,
        '㉠ ' + r1 + ', ㉡ ' + (r2 - 10) + ', ㉢ ' + c1 + ', ㉣ ' + c2,
        '㉠ ' + r1 + ', ㉡ ' + r2 + ', ㉢ ' + (c1 - 10) + ', ㉣ ' + c2,
        '㉠ ' + r1 + ', ㉡ ' + r2 + ', ㉢ ' + c1 + ', ㉣ ' + (c2 - 10),
        '㉠ ' + c1 + ', ㉡ ' + c2 + ', ㉢ ' + r1 + ', ㉣ ' + r2,
        '㉠ ' + (r1 + 1) + ', ㉡ ' + r2 + ', ㉢ ' + (c1 - 1) + ', ㉣ ' + c2
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '화살표 방향으로 더하여 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawCrossAddTablee202b',
          input: {
            nums: [[a, b], [c, d]],
            right: ['㉠', '㉡'],
            bottom: ['㉢', '㉣']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '가로로 더하면 ㉠$=' + a + '+' + b + '=' + r1 + '$, ㉡$=' + c + '+' + d + '=' + r2 + '$이고, 세로로 더하면 ㉢$=' + a + '+' + c + '=' + c1 + '$, ㉣$=' + b + '+' + d + '=' + c2 + '$이다.'
      };
    }
  });

  return {
    unit: 'e202b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e202b',e)}}
