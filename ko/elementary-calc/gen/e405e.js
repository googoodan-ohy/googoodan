// ---- e405e
if(!CALLS['e405e']){CALLS['e405e']=1;try{
REGISTER((function (H) {
  const T = [];

  // e405e01: p.1 (1)~(12) 소수 두 자리 수의 덧셈 (세로셈)
  T.push({
    id: 'e405e01',
    name: '소수 두 자리 수의 덧셈 - 세로셈',
    pages: [1],
    level: 1,
    gen(R) {
      let aInt, bInt;
      const mode = R.int(0, 2);
      if (mode === 0) {
        // 받아올림 없는 경우
        const a1 = R.int(0, 7);
        const b1 = R.int(1, 9 - a1);
        const a2 = R.int(1, 8);
        const b2 = R.int(1, 9 - a2);
        aInt = a1 * 10 + a2;
        bInt = b1 * 10 + b2;
      } else if (mode === 1) {
        // 소수 둘째 자리에서만 받아올림
        const a1 = R.int(1, 7);
        const b1 = R.int(1, 8 - a1);
        const a2 = R.int(2, 9);
        const b2 = R.int(10 - a2, 9);
        aInt = a1 * 10 + a2;
        bInt = b1 * 10 + b2;
      } else {
        // 소수 첫째 자리에서도 받아올림 (합이 1보다 큰 경우)
        const a1 = R.int(4, 9);
        const b1 = R.int(10 - a1, 9);
        const a2 = R.int(1, 9);
        const b2 = R.int(1, 9);
        aInt = a1 * 10 + a2;
        bInt = b1 * 10 + b2;
      }

      const sumInt = aInt + bInt;
      const aStr = (aInt / 100).toFixed(2);
      const bStr = (bInt / 100).toFixed(2);
      const ans = Number((sumInt / 100).toFixed(2));

      return {
        question: '다음을 계산하세요.',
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
        solution: `$${aStr}+${bStr}=${ans}$이다.`
      };
    }
  });

  // e405e02: p.1 (13)~(14) 소수 두 자리 수의 덧셈 세로셈에서 빈칸 채우기
  T.push({
    id: 'e405e02',
    name: '소수 두 자리 수의 덧셈 - 빈칸 채우기',
    pages: [1],
    level: 2,
    gen(R) {
      const a2 = R.int(2, 9);
      const b2 = R.int(10 - a2, 9);
      const s2 = (a2 + b2) % 10;
      const carry2 = 1;

      const pat = R.int(0, 1);
      let rows, x, y, aStr, bStr, sStr;

      if (pat === 0) {
        // (13)번 형식: 0.a1[㉠] + 0.b1 b2 = 0.[㉡]s2
        const a1 = R.int(1, 5);
        const b1 = R.int(1, 8 - a1);
        const s1 = a1 + b1 + carry2;
        x = a2;
        y = s1;
        rows = [
          [0, '.', a1, '㉠'],
          [0, '.', b1, b2],
          [0, '.', '㉡', s2]
        ];
        aStr = `0.${a1}${a2}`;
        bStr = `0.${b1}${b2}`;
        sStr = `0.${s1}${s2}`;
      } else {
        // (14)번 형식: 0.a1 a2 + 0.[㉠]b2 = 1.s1[㉡]
        const a1 = R.int(4, 9);
        const b1 = R.int(9 - a1, 9);
        const s1 = (a1 + b1 + carry2) - 10;
        x = b1;
        y = s2;
        rows = [
          [0, '.', a1, a2],
          [0, '.', '㉠', b2],
          [1, '.', s1, '㉡']
        ];
        aStr = `0.${a1}${a2}`;
        bStr = `0.${b1}${b2}`;
        sStr = `1.${s1}${s2}`;
      }

      const correct = `㉠ $${x}$, ㉡ $${y}$`;
      const candPairs = [
        [x, y - 1],
        [x, y + 1],
        [(x + 1) % 9 + 1, y],
        [(x + 7) % 9 + 1, y],
        [y, x],
        [(x + 2) % 9 + 1, (y + 1) % 9 + 1],
        [(x + 3) % 9 + 1, (y + 2) % 9 + 1]
      ];
      const wrongs = [];
      for (const [wx, wy] of candPairs) {
        if (wx >= 1 && wx <= 9 && wy >= 1 && wy <= 9 && !(wx === x && wy === y)) {
          wrongs.push(`㉠ $${wx}$, ㉡ $${wy}$`);
        }
      }

      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '㉠과 ㉡에 들어갈 수를 차례로 바르게 짝 지은 보기를 고르세요.',
        figure: {
          tool: 'drawDecVertE143H',
          input: {
            mode: 'puzzleVert',
            op: '+',
            rows: rows
          }
        },
        choices,
        answer,
        solution: `$${aStr}+${bStr}=${sStr}$이므로 ㉠은 $${x}$, ㉡은 $${y}$이다.`
      };
    }
  });

  return {
    unit: 'e405e',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e405e',e)}}
