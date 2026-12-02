// ---- e303b
if(!CALLS['e303b']){CALLS['e303b']=1;try{
REGISTER((function (H) {
  const T = [];

  function genTensCarry(R) {
    while (true) {
      const t = R.int(2, 9);
      const o = R.int(1, 4);
      const b = R.int(2, 9);
      if (o * b < 10 && t * b >= 10) {
        return { t, o, a: t * 10 + o, b, ans: (t * 10 + o) * b };
      }
    }
  }

  function genOnesCarry(R) {
    while (true) {
      const t = R.int(1, 4);
      const o = R.int(2, 9);
      const b = R.int(2, 8);
      const ob = o * b;
      const carry = Math.floor(ob / 10);
      if (ob >= 10 && t * b + carry < 10) {
        return { t, o, a: t * 10 + o, b, carry, r1: ob % 10, r2: t * b + carry, ans: (t * 10 + o) * b };
      }
    }
  }

  // 1. 십의 자리에서 올림이 있는 (몇십몇)×(몇) - 세로셈 (1, 3쪽)
  T.push({
    id: 'e303b01',
    name: '십의 자리에서 올림이 있는 (몇십몇)×(몇) - 세로셈',
    pages: [1, 3],
    level: 1,
    gen(R) {
      const { t, o, a, b, ans } = genTensCarry(R);
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawMulVertE72H',
          input: { mode: 'single', a: [t, o], b: b }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 2. 십의 자리에서 올림이 있는 (몇십몇)×(몇) - 화살표 연산 (2쪽)
  T.push({
    id: 'e303b02',
    name: '십의 자리에서 올림이 있는 (몇십몇)×(몇) - 화살표 계산',
    pages: [2],
    level: 1,
    gen(R) {
      const { a, b, ans } = genTensCarry(R);
      return {
        question: '빈칸에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDiagramE48H',
          input: { mode: 'flowOp', start: a, op: '×' + b, end: '□' }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 3. 십의 자리에서 올림이 있는 (몇십몇)×(몇) - 2×2 곱셈 격자 (4쪽)
  T.push({
    id: 'e303b03',
    name: '십의 자리에서 올림이 있는 (몇십몇)×(몇) - 가로세로 곱셈 격자',
    pages: [4],
    level: 2,
    gen(R) {
      let p1 = genTensCarry(R);
      const okB = p => [2,3,4,5,6,7,8,9].some(k => p.t * k >= 10 && p.o * k < 10 && k !== p.b);
      while (!okB(p1)) p1 = genTensCarry(R);
      let b2 = R.int(2, 9);
      while (p1.t * b2 < 10 || p1.o * b2 >= 10 || b2 === p1.b) {
        b2 = R.int(2, 9);
      }
      let t2 = R.int(2, 9), o2 = R.int(1, 4);
      while (t2 * p1.b < 10 || o2 * p1.b >= 10 || t2 * b2 < 10 || o2 * b2 >= 10 || (t2 * 10 + o2) === p1.a) {
        t2 = R.int(2, 9);
        o2 = R.int(1, 4);
      }
      const a1 = p1.a;
      const b1 = p1.b;
      const a2 = t2 * 10 + o2;

      const r1 = a1 * b1;
      const r2 = b2 * a2;
      const c1 = a1 * b2;
      const c2 = b1 * a2;

      const correct = `${r1}, ${r2}, ${c1}, ${c2}`;
      const wrongs = [
        `${r1 + 10}, ${r2}, ${c1}, ${c2}`,
        `${r1}, ${r2 + 10}, ${c1}, ${c2}`,
        `${r1}, ${r2}, ${c1 + 10}, ${c2}`,
        `${r1}, ${r2}, ${c1}, ${c2 + 10}`,
        `${c1}, ${c2}, ${r1}, ${r2}`,
        `${r1 - 10}, ${r2}, ${c1}, ${c2 - 10}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulDiagramE72H',
          input: {
            mode: 'mulGrid',
            grid: [[a1, b1], [b2, a2]],
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices,
        answer,
        solution: `가로로 곱하면 $㉠ = ${a1} \\times ${b1} = ${r1}$, $㉡ = ${b2} \\times ${a2} = ${r2}$이고, 세로로 곱하면 $㉢ = ${a1} \\times ${b2} = ${c1}$, $㉣ = ${b1} \\times ${a2} = ${c2}$이다.`
      };
    }
  });

  // 4. 일의 자리에서 올림이 있는 (몇십몇)×(몇) - 단계별 세로셈 원리 (5쪽)
  T.push({
    id: 'e303b04',
    name: '일의 자리에서 올림이 있는 (몇십몇)×(몇) - 단계별 세로셈',
    pages: [5],
    level: 2,
    gen(R) {
      const { t, o, a, b, carry, r1, r2, ans } = genOnesCarry(R);
      const correct = `${r1}, ${r2}, ${r1}`;
      const wrongs = [
        `${r1}, ${t * b}, ${r1}`,
        `${carry}, ${r2}, ${carry}`,
        `${r1}, ${r1}, ${r2}`,
        `${r1}, ${(r2 + 1) % 10}, ${r1}`,
        `${(r1 + 2) % 10}, ${r2}, ${(r1 + 2) % 10}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulVertE75H',
          input: {
            mode: 'steps',
            a: [t, o],
            b: b,
            step2: ['㉠'],
            step3: ['㉡', '㉢']
          }
        },
        choices,
        answer,
        solution: `$${o} \\times ${b} = ${o * b}$이므로 일의 자리에 $${r1}$을 쓰고 올림한 수 $${carry}$을 십의 자리 위에 쓴다. $${t} \\times ${b} = ${t * b}$에 올림한 수 $${carry}$을 더하여 십의 자리에 $${r2}$를 쓰면 $${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 5. 일의 자리에서 올림이 있는 (몇십몇)×(몇) - 세로셈 (6, 7, 9쪽)
  T.push({
    id: 'e303b05',
    name: '일의 자리에서 올림이 있는 (몇십몇)×(몇) - 세로셈',
    pages: [6, 7, 9],
    level: 1,
    gen(R) {
      const { t, o, a, b, ans } = genOnesCarry(R);
      return {
        question: '다음을 계산하세요.',
        figure: {
          tool: 'drawMulVertE72H',
          input: { mode: 'single', a: [t, o], b: b }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 6. 일의 자리에서 올림이 있는 (몇십몇)×(몇) - 화살표 연산 (8쪽)
  T.push({
    id: 'e303b06',
    name: '일의 자리에서 올림이 있는 (몇십몇)×(몇) - 화살표 계산',
    pages: [8],
    level: 1,
    gen(R) {
      const { a, b, ans } = genOnesCarry(R);
      return {
        question: '빈칸에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawMulDiagramE48H',
          input: { mode: 'flowOp', start: a, op: '×' + b, end: '□' }
        },
        answer: ans,
        solution: `$${a} \\times ${b} = ${ans}$이다.`
      };
    }
  });

  // 7. 일의 자리에서 올림이 있는 (몇십몇)×(몇) - 2×2 곱셈 격자 (10쪽)
  T.push({
    id: 'e303b07',
    name: '일의 자리에서 올림이 있는 (몇십몇)×(몇) - 가로세로 곱셈 격자',
    pages: [10],
    level: 2,
    gen(R) {
      let a1, b1, b2, a2;
      while (true) {
        const t1 = R.int(1, 3), o1 = R.int(2, 9);
        b1 = R.int(2, 7);
        b2 = R.int(2, 7);
        if (b1 === b2) continue;
        if (o1 * b1 < 10 || t1 * b1 + Math.floor((o1 * b1) / 10) >= 10) continue;
        if (o1 * b2 < 10 || t1 * b2 + Math.floor((o1 * b2) / 10) >= 10) continue;

        const t2 = R.int(1, 3), o2 = R.int(2, 9);
        if (t1 === t2 && o1 === o2) continue;
        if (o2 * b1 < 10 || t2 * b1 + Math.floor((o2 * b1) / 10) >= 10) continue;
        if (o2 * b2 < 10 || t2 * b2 + Math.floor((o2 * b2) / 10) >= 10) continue;

        a1 = t1 * 10 + o1;
        a2 = t2 * 10 + o2;
        break;
      }

      const r1 = a1 * b1;
      const r2 = b2 * a2;
      const c1 = a1 * b2;
      const c2 = b1 * a2;

      const correct = `${r1}, ${r2}, ${c1}, ${c2}`;
      const wrongs = [
        `${r1 - 10}, ${r2}, ${c1}, ${c2}`,
        `${r1}, ${r2 - 10}, ${c1}, ${c2}`,
        `${r1}, ${r2}, ${c1 - 10}, ${c2}`,
        `${r1}, ${r2}, ${c1}, ${c2 - 10}`,
        `${c1}, ${c2}, ${r1}, ${r2}`,
        `${r1 + 10}, ${r2}, ${c1 + 10}, ${c2}`
      ];
      const { choices, answer } = H.choices(R, correct, wrongs);

      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawMulDiagramE72H',
          input: {
            mode: 'mulGrid',
            grid: [[a1, b1], [b2, a2]],
            blanks: ['㉠', '㉡', '㉢', '㉣']
          }
        },
        choices,
        answer,
        solution: `가로로 곱하면 $㉠ = ${a1} \\times ${b1} = ${r1}$, $㉡ = ${b2} \\times ${a2} = ${r2}$이고, 세로로 곱하면 $㉢ = ${a1} \\times ${b2} = ${c1}$, $㉣ = ${b1} \\times ${a2} = ${c2}$이다.`
      };
    }
  });

  return {
    unit: 'e303b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e303b',e)}}
