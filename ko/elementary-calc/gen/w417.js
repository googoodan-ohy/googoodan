// ---- w417
if(!CALLS['w417']){CALLS['w417']=1;try{
REGISTER((function (H) {
  const T = [];

  // TeX 분수/대분수 도우미 (약분하지 않고 분모를 그대로 유지)
  const tf = (n, d) => `\\frac{${n}}{${d}}`;
  const tm = (w, n, d) => (n === 0 ? `${w}` : w === 0 ? tf(n, d) : `${w}\\frac{${n}}{${d}}`);
  const tms = (w, n, d) => `$${tm(w, n, d)}$`;

  // 묶음 1 (번호 1, 2, 3) - 2단계: 진분수 부분의 합이 1 이하인 대분수의 덧셈
  T.push({
    id: 'w41701',
    name: '대분수의 덧셈 (진분수 부분의 합 ≤ 1)',
    pages: [1, 2, 3],
    level: 2,
    gen(R) {
      const d = R.int(5, 12);
      const n1 = R.int(1, d - 1);
      const maxN2 = d - n1;
      const n2 = R.int(1, maxN2);
      const w1 = R.int(1, 6);
      const w2 = R.int(1, 6);
      constboxed = R.int(0, 1) === 1;

      const sumW = w1 + w2 + (n1 + n2 === d ? 1 : 0);
      const sumN = n1 + n2 === d ? 0 : n1 + n2;
      const ans = sumN === 0 ? `$${sumW}$` : tms(sumW, sumN, d);

      const wrongs = [];
      if (sumN === 0) {
        wrongs.push(
          tms(w1 + w2, d, d + d),
          `$${sumW - 1}$`,
          `$${sumW + 1}$`,
          tms(w1 + w2, d - 1, d),
          tms(w1 + w2 + 1, 1, d)
        );
      } else {
        wrongs.push(
          tms(sumW, sumN, d * 2),
          tms(sumW + 1, sumN, d),
          tms(Math.max(1, sumW - 1), sumN, d),
          tms(sumW, Math.max(1, sumN - 1), d),
          tms(sumW, Math.min(d - 1, sumN + 1), d),
          `$\\frac{${sumW * d + sumN}}{${d * 2}}$`
        );
      }

      const { choices, answer } = H.choices(R, ans, wrongs);
      const figure = {
        tool: 'drawFracDiagramE135H',
        input: {
          mode: 'box',
          expr: `${w1} ${n1}/${d} + ${w2} ${n2}/${d}`,
          borderColor: R.pick(['초록', '파랑', '보라', '검정'])
        }
      };

      const solExpr = sumN === 0
        ? `$${w1}\\frac{${n1}}{${d}}+${w2}\\frac{${n2}}{${d}}=(${w1}+${w2})+(\\frac{${n1}}{${d}}+\\frac{${n2}}{${d}})=${w1 + w2}+\\frac{${d}}{${d}}=${sumW}$이다.`
        : `$${w1}\\frac{${n1}}{${d}}+${w2}\\frac{${n2}}{${d}}=(${w1}+${w2})+(\\frac{${n1}}{${d}}+\\frac{${n2}}{${d}})=${sumW}\\frac{${sumN}}{${d}}$이다.`;

      return {
        question: '다음을 계산한 값을 고르세요.',
        figure,
        choices,
        answer,
        solution: solExpr
      };
    }
  });

  // 묶음 2, 3 (번호 4, 5, 6) - 2단계: 진분수 부분의 합이 1보다 큰 대분수의 덧셈
  T.push({
    id: 'w41702',
    name: '대분수의 덧셈 (받아올림이 있는 경우)',
    pages: [4, 5, 6],
    level: 2,
    gen(R) {
      const d = R.int(6, 15);
      const n1 = R.int(Math.floor(d / 2), d - 1);
      const n2 = R.int(d - n1 + 1, d - 1);
      const w1 = R.int(1, 5);
      const w2 = R.int(1, 5);

      const sumW = w1 + w2 + 1;
      const sumN = n1 + n2 - d;
      const ans = tms(sumW, sumN, d);

      const wrongs = [
        tms(w1 + w2, sumN, d),
        tms(w1 + w2, n1 + n2, d * 2),
        tms(sumW + 1, sumN, d),
        tms(sumW, Math.min(d - 1, sumN + 1), d),
        tms(sumW, Math.max(1, sumN - 1), d),
        tms(w1 + w2, Math.min(d - 1, sumN + 2), d)
      ];

      const { choices, answer } = H.choices(R, ans, wrongs);
      const figure = {
        tool: 'drawFracDiagramE135H',
        input: {
          mode: 'box',
          expr: `${w1} ${n1}/${d} + ${w2} ${n2}/${d}`,
          borderColor: R.pick(['파랑', '초록', '보라', '검정'])
        }
      };

      const solution = `$${w1}\\frac{${n1}}{${d}}+${w2}\\frac{${n2}}{${d}}=(${w1}+${w2})+(\\frac{${n1}}{${d}}+\\frac{${n2}}{${d}})=${w1 + w2}+\\frac{${n1 + n2}}{${d}}=${w1 + w2}+1\\frac{${sumN}}{${d}}=${sumW}\\frac{${sumN}}{${d}}$이다.`;

      return {
        question: '다음을 계산한 값을 고르세요.',
        figure,
        choices,
        answer,
        solution
      };
    }
  });

  // 묶음 4 (번호 7, 8) - 4단계: 계산 결과가 가장 큰/작은 덧셈식 찾기
  T.push({
    id: 'w41703',
    name: '대분수의 덧셈 결과 비교하기',
    pages: [7, 8],
    level: 4,
    gen(R) {
      const d = R.int(5, 11);
      const askMax = R.int(0, 1) === 1;

      // 서로 다른 5개의 합(분자 기준) 만들기
      const baseTotal = R.int(3 * d + 2, 7 * d);
      const offsets = R.sample([-4, -3, -2, -1, 0, 1, 2, 3, 4, 5], 5).sort((a, b) => a - b);
      const totals = offsets.map(o => baseTotal + o);

      const targetTotal = askMax ? totals[4] : totals[0];
      let correctExpr = '';
      const wrongExprs = [];

      for (const tot of totals) {
        const wSum = Math.floor(tot / d);
        const rem = tot % d;
        // n1 + n2 = rem 또는 rem + d 가 되도록 분리
        let n1, n2, w1, w2;
        if (rem <= d - 2 && wSum >= 3 && R.int(0, 1) === 1) {
          // 받아올림 있게: n1 + n2 = d + rem
          const s = d + rem;
          n1 = R.int(rem + 1, d - 1);
          n2 = s - n1;
          const ws = wSum - 1;
          w1 = R.int(1, ws - 1);
          w2 = ws - w1;
        } else {
          const s = rem === 0 ? d : rem === 1 ? d + 1 : rem;
          const actualWSum = (rem === 0 || rem === 1) ? wSum - 1 : wSum;
          n1 = R.int(Math.max(1, s - (d - 1)), Math.min(d - 1, s - 1));
          n2 = s - n1;
          w1 = R.int(1, Math.max(1, actualWSum - 1));
          w2 = Math.max(1, actualWSum - w1);
        }
        const realTot = (w1 + w2) * d + n1 + n2;
        const expr = `$${w1}\\frac{${n1}}{${d}}+${w2}\\frac{${n2}}{${d}}$`;
        if (tot === targetTotal) {
          correctExpr = expr;
        } else {
          wrongExprs.push(expr);
        }
      }

      // 혹시 realTot 조정으로 순서가 바뀔 수 있으니 정확히 계산해 재정렬
      const allExprs = [correctExpr, ...wrongExprs];
      const parsed = allExprs.map(e => {
        const m = e.match(/^\$(\d+)\\frac\{(\d+)\}\{(\d+)\}\+(\d+)\\frac\{(\d+)\}\{(\d+)\}\$$/);
        const val = (+m[1] + +m[4]) * +m[3] + (+m[2] + +m[5]);
        const sumW = Math.floor(val / d);
        const sumN = val % d;
        return { expr: e, val, resStr: sumN === 0 ? `${sumW}` : `${sumW}\\frac{${sumN}}{${d}}` };
      });

      parsed.sort((a, b) => a.val - b.val);
      const best = askMax ? parsed[parsed.length - 1] : parsed[0];
      const others = parsed.filter(p => p.expr !== best.expr).map(p => p.expr);

      const { choices, answer } = H.choices(R, best.expr, others);
      const word = askMax ? '가장 큰' : '가장 작은';

      return {
        question: `계산 결과가 ${word} 것은 어느 것인지 고르세요.`,
        choices,
        answer,
        solution: `${best.expr.slice(0, -1)}=${best.resStr}$이므로 계산 결과가 ${word} 것은 ${answer}번이다.`
      };
    }
  });

  // 묶음 5 (번호 9, 10) - 4단계: 대분수의 덧셈 문장제
  T.push({
    id: 'w41704',
    name: '대분수의 덧셈 활용 (문장제)',
    pages: [9, 10],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        // 철사/리본 두 부분 더하기
        const d = R.int(7, 15);
        const n1 = R.int(Math.floor(d / 2), d - 1);
        const n2 = R.int(d - n1 + 1, d - 1);
        const w1 = R.int(1, 4);
        const w2 = R.int(1, 4);
        const mat = R.pick(['철사', '색 테이프', '리본', '노끈']);
        const shapePairs = [
          ['강아지 모양', '집 모양'],
          ['별 모양', '하트 모양'],
          ['나비 모양', '꽃 모양'],
          ['비행기 모양', '배 모양']
        ];
        const [s1, s2] = R.pick(shapePairs);

        const sumW = w1 + w2 + 1;
        const sumN = n1 + n2 - d;
        const ans = `$${sumW}\\frac{${sumN}}{${d}}\\text{ m}$`;

        const wrongs = [
          `$${w1 + w2}\\frac{${sumN}}{${d}}\\text{ m}$`,
          `$${sumW + 1}\\frac{${sumN}}{${d}}\\text{ m}$`,
          `$${sumW}\\frac{${Math.min(d - 1, sumN + 1)}}{${d}}\\text{ m}$`,
          `$${sumW}\\frac{${Math.max(1, sumN - 1)}}{${d}}\\text{ m}$`,
          `$${w1 + w2}\\frac{${n1 + n2}}{${d * 2}}\\text{ m}$`
        ];

        const { choices, answer } = H.choices(R, ans, wrongs);
        return {
          question: `${mat} $${w1}\\frac{${n1}}{${d}}\\text{ m}$를 사용하여 ${s1}을 만들고, ${mat} $${w2}\\frac{${n2}}{${d}}\\text{ m}$를 사용하여 ${s2}을 만들었습니다. ${s1}과 ${s2}을 만드는 데 사용한 ${mat}의 길이는 모두 몇 $\\text{m}$인지 고르세요.`,
          choices,
          answer,
          solution: `사용한 ${mat}의 길이는 $${w1}\\frac{${n1}}{${d}}+${w2}\\frac{${n2}}{${d}}=${w1 + w2}\\frac{${n1 + n2}}{${d}}=${sumW}\\frac{${sumN}}{${d}}(\\text{m})$이다.`
        };
      } else {
        // 쇠막대 L m의 무게가 w n/d kg 일 때 2L m의 무게
        const d = R.int(3, 9);
        const n = R.int(Math.floor(d / 2) + 1, d - 1);
        const w = R.int(2, 5);
        const L = R.int(2, 5);
        const item = R.pick(['쇠막대', '나무 막대', '파이프', '각목']);

        const sumW = w * 2 + 1;
        const sumN = n * 2 - d;
        const ans = `$${sumW}\\frac{${sumN}}{${d}}\\text{ kg}$`;

        const wrongs = [
          `$${w * 2}\\frac{${sumN}}{${d}}\\text{ kg}$`,
          `$${sumW + 1}\\frac{${sumN}}{${d}}\\text{ kg}$`,
          `$${sumW}\\frac{${Math.min(d - 1, sumN + 1)}}{${d}}\\text{ kg}$`,
          `$${sumW}\\frac{${Math.max(1, sumN - 1)}}{${d}}\\text{ kg}$`,
          `$${w * 2}\\frac{${n}}{${d}}\\text{ kg}$`
        ];

        const { choices, answer } = H.choices(R, ans, wrongs);
        return {
          question: `${item} $${L}\\text{ m}$의 무게는 $${w}\\frac{${n}}{${d}}\\text{ kg}$입니다. 똑같은 ${item} $${L * 2}\\text{ m}$의 무게는 몇 $\\text{kg}$인지 고르세요.`,
          choices,
          answer,
          solution: `$${L * 2}\\text{ m}$는 $${L}\\text{ m}$의 $2$배이므로 무게는 $${w}\\frac{${n}}{${d}}+${w}\\frac{${n}}{${d}}=${w * 2}\\frac{${n * 2}}{${d}}=${sumW}\\frac{${sumN}}{${d}}(\\text{kg})$이다.`
        };
      }
    }
  });

  // 묶음 6 (번호 11, 12) - 4단계: 분수 카드 2장을 골라 합이 가장 큰 덧셈식 만들기
  T.push({
    id: 'w41705',
    name: '분수 카드 2장으로 합이 가장 큰 덧셈식 만들기',
    pages: [11, 12],
    level: 4,
    gen(R) {
      const d = R.int(9, 17);
      const w = R.int(1, 4);
      // 3개의 분자 선택 (가장 큰 두 개의 합이 d보다 크게)
      const n3 = R.int(Math.floor(d / 2) + 2, d - 1);
      const n2 = R.int(Math.max(2, d - n3 + 1), n3 - 1);
      const n1 = R.int(1, n2 - 1);

      const nums = R.shuffle([n1, n2, n3]);
      const cards = nums.map(n => `${w} F(${n},${d})`);
      const color = R.pick(['초록', '보라', '파랑', '노랑', '분홍']);

      const sumW = w * 2 + 1;
      const sumN = n3 + n2 - d;
      const ans = tms(sumW, sumN, d);

      const sSmall = n2 + n1;
      const wSmall = sSmall >= d ? w * 2 + 1 : w * 2;
      const nSmall = sSmall >= d ? sSmall - d : sSmall;

      const sMid = n3 + n1;
      const wMid = sMid >= d ? w * 2 + 1 : w * 2;
      const nMid = sMid >= d ? sMid - d : sMid;

      const wrongs = [
        tms(w * 2, sumN, d),
        nSmall > 0 ? tms(wSmall, nSmall, d) : `$${wSmall}$`,
        nMid > 0 ? tms(wMid, nMid, d) : `$${wMid}$`,
        tms(sumW, Math.min(d - 1, sumN + 1), d),
        tms(sumW, Math.max(1, sumN - 1), d),
        tms(sumW + 1, sumN, d)
      ];

      const { choices, answer } = H.choices(R, ans, wrongs);
      const figure = {
        tool: 'drawFracDiagramE130H',
        input: {
          mode: 'cards',
          cards,
          colors: [color, color, color]
        }
      };

      return {
        question: '분수 카드 $2$장을 골라 합이 가장 큰 덧셈식을 만들어 계산한 값을 고르세요.',
        figure,
        choices,
        answer,
        solution: `가장 큰 두 분수인 $${w}\\frac{${n3}}{${d}}$${H.josa(d, '과와')} $${w}\\frac{${n2}}{${d}}$${H.josa(d, '을를')} 더하면 $${w}\\frac{${n3}}{${d}}+${w}\\frac{${n2}}{${d}}=${w * 2}\\frac{${n3 + n2}}{${d}}=${sumW}\\frac{${sumN}}{${d}}$이다.`
      };
    }
  });

  // 묶음 7 (번호 13, 14) - 3단계: 대분수의 덧셈을 두 가지 방법으로 계산하기
  T.push({
    id: 'w41706',
    name: '대분수의 덧셈을 여러 가지 방법으로 계산하기',
    pages: [13, 14],
    level: 3,
    gen(R) {
      const d = R.int(6, 15);
      const n1 = R.int(Math.floor(d / 2) + 1, d - 1);
      const n2 = R.int(d - n1 + 1, d - 1);
      const w1 = R.int(2, 4);
      const w2 = R.int(1, 3);

      const method = R.int(1, 2);
      const sumN = n1 + n2;
      const remN = sumN - d;
      const sumW = w1 + w2 + 1;

      if (method === 1) {
        // 방법 1: 자연수는 자연수끼리, 분수는 분수끼리 더하기
        // ㉠ = sumN, ㉡ = remN, ㉢ = sumW
        const ans = `㉠ $${sumN}$, ㉡ $${remN}$, ㉢ $${sumW}$`;
        const wrongs = [
          `㉠ $${sumN}$, ㉡ $${remN}$, ㉢ $${w1 + w2}$`,
          `㉠ $${sumN - 1}$, ㉡ $${remN}$, ㉢ $${sumW}$`,
          `㉠ $${sumN}$, ㉡ $${remN + 1}$, ㉢ $${sumW}$`,
          `㉠ $${n1 + w1}$, ㉡ $${remN}$, ㉢ $${sumW}$`,
          `㉠ $${sumN}$, ㉡ $${sumN}$, ㉢ $${w1 + w2}$`
        ];
        const { choices, answer } = H.choices(R, ans, wrongs);
        const figure = {
          tool: 'drawFracExplainE133H',
          input: {
            mode: 'stepsBox',
            rounded: true,
            lines: [
              `[방법] 자연수는 자연수끼리, 분수는 분수끼리 더하기`,
              `${w1} F(${n1},${d}) + ${w2} F(${n2},${d}) = (${w1} + ${w2}) + (F(${n1},${d}) + F(${n2},${d}))`,
              `= ${w1 + w2} + F([㉠],${d}) = ${w1 + w2} + 1 F([㉡],${d}) = [㉢] F([㉡],${d})`
            ]
          }
        };
        return {
          question: `$${w1}\\frac{${n1}}{${d}}+${w2}\\frac{${n2}}{${d}}$${H.josa(d, '을를')} 계산하는 과정입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure,
          choices,
          answer,
          solution: `$\\frac{${n1}}{${d}}+\\frac{${n2}}{${d}}=\\frac{${sumN}}{${d}}=1\\frac{${remN}}{${d}}$이므로 ㉠은 $${sumN}$, ㉡은 $${remN}$, ㉢은 $${w1 + w2}+1=${sumW}$이다.`
        };
      } else {
        // 방법 2: 대분수를 모두 가분수로 바꾸어 더하기
        const imp1 = w1 * d + n1;
        const imp2 = w2 * d + n2;
        const impSum = imp1 + imp2;
        // ㉠ = imp2, ㉡ = impSum, ㉢ = sumW
        const ans = `㉠ $${imp2}$, ㉡ $${impSum}$, ㉢ $${sumW}$`;
        const wrongs = [
          `㉠ $${imp2}$, ㉡ $${impSum}$, ㉢ $${w1 + w2}$`,
          `㉠ $${w2 + n2}$, ㉡ $${imp1 + w2 + n2}$, ㉢ $${sumW}$`,
          `㉠ $${imp2 + 1}$, ㉡ $${impSum + 1}$, ㉢ $${sumW}$`,
          `㉠ $${imp2}$, ㉡ $${impSum - d}$, ㉢ $${sumW}$`,
          `㉠ $${imp2 - 1}$, ㉡ $${impSum - 1}$, ㉢ $${w1 + w2}$`
        ];
        const { choices, answer } = H.choices(R, ans, wrongs);
        const figure = {
          tool: 'drawFracExplainE133H',
          input: {
            mode: 'stepsBox',
            rounded: true,
            lines: [
              `[방법] 대분수를 모두 가분수로 바꾸어 더하기`,
              `${w1} F(${n1},${d}) + ${w2} F(${n2},${d}) = F(${imp1},${d}) + F([㉠],${d})`,
              `= F([㉡],${d}) = [㉢] F(${remN},${d})`
            ]
          }
        };
        return {
          question: `$${w1}\\frac{${n1}}{${d}}+${w2}\\frac{${n2}}{${d}}$${H.josa(d, '을를')} 계산하는 과정입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure,
          choices,
          answer,
          solution: `$${w2}\\frac{${n2}}{${d}}=\\frac{${imp2}}{${d}}$이므로 ㉠은 $${imp2}$, ㉡은 $${imp1}+${imp2}=${impSum}$, ㉢은 $${sumW}$이다.`
        };
      }
    }
  });

  // 묶음 8 (번호 15) - 2단계: 원 그림을 보고 받아내림이 없는 대분수의 뺄셈하기
  T.push({
    id: 'w41707',
    name: '그림을 보고 대분수의 뺄셈하기 (받아내림 없음)',
    pages: [15],
    level: 2,
    gen(R) {
      const den = R.int(3, 8);
      const total = R.int(3, 4);
      const n1 = R.int(2, den - 1);
      const n2 = R.int(1, n1 - 1);
      const w1 = total - 1;
      const w2 = R.int(1, w1 - 1);

      const shaded = w1 * den + n1;
      const cross = w2 * den + n2;
      const diffW = w1 - w2;
      const diffN = n1 - n2;

      const ans = tms(diffW, diffN, den);
      const wrongs = [
        tms(diffW + 1, diffN, den),
        tms(Math.max(1, diffW - 1), diffN, den),
        tms(diffW, Math.min(den - 1, diffN + 1), den),
        diffN > 1 ? tms(diffW, diffN - 1, den) : tms(diffW, n1, den),
        tms(w2, n2, den)
      ];

      const { choices, answer } = H.choices(R, ans, wrongs);
      const figure = {
        tool: 'drawFracVisualE133H',
        input: {
          mode: 'circles',
          total,
          den,
          shaded,
          cross,
          color: R.pick(['분홍', '주황', '초록', '파랑', '보라'])
        }
      };

      return {
        question: `그림을 보고 ㉠에 알맞은 분수를 고르세요.\n$${w1}\\frac{${n1}}{${den}}-${w2}\\frac{${n2}}{${den}}=$ ㉠`,
        figure,
        choices,
        answer,
        solution: `$${w1}\\frac{${n1}}{${den}}$에서 $${w2}\\frac{${n2}}{${den}}$만큼 지우면 $${diffW}\\frac{${diffN}}{${den}}$이 남는다.`
      };
    }
  });

  // 묶음 9 (번호 16) - 3단계: 수직선을 이용하여 대분수의 뺄셈하기
  T.push({
    id: 'w41708',
    name: '수직선을 이용하여 대분수의 뺄셈하기',
    pages: [16],
    level: 3,
    gen(R) {
      const divs = R.int(3, 7);
      const max = 3;
      const w1 = 2;
      const n1 = R.int(2, divs - 1);
      const w2 = 1;
      const n2 = R.int(1, n1 - 1);

      const total1 = w1 * divs + n1;
      const sub2 = w2 * divs + n2;
      const rem = total1 - sub2;
      const remW = w1 - w2;
      const remN = n1 - n2;

      // ㉠ = rem, ㉡ = sub2, ㉢ = remW, ㉣ = remN
      const ans = `㉠ $${rem}$, ㉡ $${sub2}$, ㉢ $${remW}$, ㉣ $${remN}$`;
      const wrongs = [
        `㉠ $${sub2}$, ㉡ $${rem}$, ㉢ $${remW}$, ㉣ $${remN}$`,
        `㉠ $${rem}$, ㉡ $${sub2}$, ㉢ $${remN}$, ㉣ $${remW}$`,
        `㉠ $${rem + 1}$, ㉡ $${sub2}$, ㉢ $${remW}$, ㉣ $${remN + 1}$`,
        `㉠ $${rem}$, ㉡ $${sub2 - 1}$, ㉢ $${remW + 1}$, ㉣ $${remN}$`,
        `㉠ $${total1}$, ㉡ $${sub2}$, ㉢ $${remW}$, ㉣ $${remN}$`
      ];

      const { choices, answer } = H.choices(R, ans, wrongs);
      const figure = {
        tool: 'drawFracLineMapE130H',
        input: {
          mode: 'numberLine',
          min: 0,
          max,
          divs,
          tickLabelBg: true,
          arcs: [
            { from: 0, to: total1, label: `F(${total1},${divs})`, pos: 'top' },
            { from: 0, to: rem, label: `F([㉠],${divs})`, pos: 'bot' },
            { from: rem, to: total1, label: `F([㉡],${divs})`, pos: 'bot' }
          ],
          eqs: [
            ' ',
            `${w1} F(${n1},${divs}) - ${w2} F(${n2},${divs}) = F(${total1},${divs}) - F([㉡],${divs})`,
            `= F([㉠],${divs}) = [㉢] F([㉣],${divs})`
          ]
        }
      };

      return {
        question: `수직선을 이용하여 $${w1}\\frac{${n1}}{${divs}}-${w2}\\frac{${n2}}{${divs}}$${H.josa(divs, '이가')} 얼마인지 알아보려고 합니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `$${w1}\\frac{${n1}}{${divs}}=\\frac{${total1}}{${divs}}$, $${w2}\\frac{${n2}}{${divs}}=\\frac{${sub2}}{${divs}}$이므로 $\\frac{${total1}}{${divs}}-\\frac{${sub2}}{${divs}}=\\frac{${rem}}{${divs}}=${remW}\\frac{${remN}}{${divs}}$이다. 따라서 ㉠은 $${rem}$, ㉡은 $${sub2}$, ㉢은 $${remW}$, ㉣은 $${remN}$이다.`
      };
    }
  });

  // 묶음 10 (번호 17, 18) - 2단계: 받아내림이 없는 대분수의 뺄셈
  T.push({
    id: 'w41709',
    name: '대분수의 뺄셈 (받아내림 없음)',
    pages: [17, 18],
    level: 2,
    gen(R) {
      const d = R.int(5, 13);
      const n1 = R.int(2, d - 1);
      const n2 = R.int(1, n1 - 1);
      const w1 = R.int(3, 8);
      const w2 = R.int(1, w1 - 1);

      const diffW = w1 - w2;
      const diffN = n1 - n2;
      const ans = tms(diffW, diffN, d);

      const wrongs = [
        tms(diffW + 1, diffN, d),
        tms(Math.max(1, diffW - 1), diffN, d),
        tms(diffW, Math.min(d - 1, diffN + 1), d),
        diffN > 1 ? tms(diffW, diffN - 1, d) : tms(diffW, n1 + n2 <= d - 1 ? n1 + n2 : n1, d),
        tms(w1 + w2, diffN, d)
      ];

      const { choices, answer } = H.choices(R, ans, wrongs);
      const figure = {
        tool: 'drawFracDiagramE135H',
        input: {
          mode: 'box',
          expr: `${w1} ${n1}/${d} - ${w2} ${n2}/${d}`,
          borderColor: R.pick(['초록', '파랑', '보라', '검정'])
        }
      };

      return {
        question: '다음 식을 계산한 값을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${w1}\\frac{${n1}}{${d}}-${w2}\\frac{${n2}}{${d}}=(${w1}-${w2})+(\\frac{${n1}}{${d}}-\\frac{${n2}}{${d}})=${diffW}\\frac{${diffN}}{${d}}$이다.`
      };
    }
  });

  // 묶음 11 (번호 19) - 2단계: 화살표 연산 도식 대분수의 뺄셈 (받아내림 없음)
  T.push({
    id: 'w41710',
    name: '화살표 연산으로 대분수의 뺄셈하기',
    pages: [19],
    level: 2,
    gen(R) {
      const d = R.int(4, 11);
      const n1 = R.int(2, d - 1);
      const n2 = R.int(1, n1 - 1);
      const w1 = R.int(3, 7);
      const w2 = R.int(1, w1 - 1);

      const diffW = w1 - w2;
      const diffN = n1 - n2;
      const ans = tms(diffW, diffN, d);

      const wrongs = [
        tms(diffW + 1, diffN, d),
        tms(Math.max(1, diffW - 1), diffN, d),
        tms(diffW, Math.min(d - 1, diffN + 1), d),
        diffN > 1 ? tms(diffW, diffN - 1, d) : tms(diffW, n1, d),
        tms(w1 + w2, diffN, d)
      ];

      const { choices, answer } = H.choices(R, ans, wrongs);
      const figure = {
        tool: 'drawFracDiagramE133H',
        input: {
          mode: 'flow',
          steps: [`${w1} F(${n1},${d})`, '㉠'],
          ops: [`- ${w2} F(${n2},${d})`]
        }
      };

      return {
        question: '㉠에 알맞은 분수를 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${w1}\\frac{${n1}}{${d}}-${w2}\\frac{${n2}}{${d}}=(${w1}-${w2})+(\\frac{${n1}}{${d}}-\\frac{${n2}}{${d}})=${diffW}\\frac{${diffN}}{${d}}$이다.`
      };
    }
  });

  // 묶음 12 (번호 20) - 3단계: 화살표 연산 도식 대분수와 가분수의 뺄셈
  T.push({
    id: 'w41711',
    name: '대분수와 가분수의 뺄셈하기',
    pages: [20],
    level: 3,
    gen(R) {
      const d = R.int(4, 10);
      const n1 = R.int(2, d - 1);
      const n2 = R.int(1, n1 - 1);
      const w1 = R.int(3, 6);
      const w2 = R.int(1, w1 - 1);

      const imp2 = w2 * d + n2;
      const diffW = w1 - w2;
      const diffN = n1 - n2;
      const ans = tms(diffW, diffN, d);

      const wrongs = [
        tms(diffW + 1, diffN, d),
        tms(Math.max(1, diffW - 1), diffN, d),
        tms(diffW, Math.min(d - 1, diffN + 1), d),
        diffN > 1 ? tms(diffW, diffN - 1, d) : tms(diffW, n1, d),
        `$\\frac{${(w1 * d + n1) - imp2}}{${d * 2}}$`
      ];

      const { choices, answer } = H.choices(R, ans, wrongs);
      const figure = {
        tool: 'drawFracDiagramE133H',
        input: {
          mode: 'flow',
          steps: [`${w1} F(${n1},${d})`, '㉠'],
          ops: [`- F(${imp2},${d})`]
        }
      };

      return {
        question: '㉠에 알맞은 분수를 고르세요.',
        figure,
        choices,
        answer,
        solution: `$\\frac{${imp2}}{${d}}=${w2}\\frac{${n2}}{${d}}$이므로 $${w1}\\frac{${n1}}{${d}}-\\frac{${imp2}}{${d}}=${w1}\\frac{${n1}}{${d}}-${w2}\\frac{${n2}}{${d}}=${diffW}\\frac{${diffN}}{${d}}$이다.`
      };
    }
  });

  // 묶음 13 (번호 21, 22) - 4단계: 받아내림이 없는 대분수의 뺄셈 문장제
  T.push({
    id: 'w41712',
    name: '대분수의 뺄셈 활용 (받아내림 없음)',
    pages: [21, 22],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1);
      const d = R.int(8, 17);
      const n1 = R.int(3, d - 1);
      const n2 = R.int(1, n1 - 1);
      const w1 = R.int(2, 6);
      const w2 = R.int(1, w1 - 1);

      const diffW = w1 - w2;
      const diffN = n1 - n2;

      if (mode === 0) {
        const name = R.pick(['현세', '민지', '서준', '하은', '지호']);
        const item = R.pick(['색 테이프', '리본', '철사', '끈']);
        const ans = `$${diffW}\\frac{${diffN}}{${d}}\\text{ m}$`;
        const wrongs = [
          `$${diffW + 1}\\frac{${diffN}}{${d}}\\text{ m}$`,
          `$${diffW}\\frac{${Math.min(d - 1, diffN + 1)}}{${d}}\\text{ m}$`,
          `$${diffW}\\frac{${diffN > 1 ? diffN - 1 : n1}}{${d}}\\text{ m}$`,
          `$${w1 + w2}\\frac{${diffN}}{${d}}\\text{ m}$`,
          `$\\frac{${diffN}}{${d}}\\text{ m}$`
        ];
        const { choices, answer } = H.choices(R, ans, wrongs);
        return {
          question: `${name}${H.josa(name, '은는')} 길이가 $${w1}\\frac{${n1}}{${d}}\\text{ m}$인 ${item}${H.josa(item, '을를')} 가지고 있습니다. 이 중에서 $${w2}\\frac{${n2}}{${d}}\\text{ m}$를 사용하여 선물을 포장하였습니다. 남은 ${item}의 길이는 몇 $\\text{m}$인지 고르세요.`,
          choices,
          answer,
          solution: `(남은 ${item}의 길이)$=${w1}\\frac{${n1}}{${d}}-${w2}\\frac{${n2}}{${d}}=${diffW}\\frac{${diffN}}{${d}}(\\text{m})$이다.`
        };
      } else {
        const fruitPairs = [
          ['사과', '배'],
          ['수박', '참외'],
          ['포도', '귤'],
          ['감자', '고구마']
        ];
        const [f1, f2] = R.pick(fruitPairs);
        const ans = `$${diffW}\\frac{${diffN}}{${d}}\\text{ kg}$`;
        const wrongs = [
          `$${diffW + 1}\\frac{${diffN}}{${d}}\\text{ kg}$`,
          `$${diffW}\\frac{${Math.min(d - 1, diffN + 1)}}{${d}}\\text{ kg}$`,
          `$${diffW}\\frac{${diffN > 1 ? diffN - 1 : n1}}{${d}}\\text{ kg}$`,
          `$${w1 + w2}\\frac{${diffN}}{${d}}\\text{ kg}$`,
          `$\\frac{${diffN}}{${d}}\\text{ kg}$`
        ];
        const { choices, answer } = H.choices(R, ans, wrongs);
        return {
          question: `${f1} $${w1}\\frac{${n1}}{${d}}\\text{ kg}$${H.josa(f1, '과와')} ${f2} $${w2}\\frac{${n2}}{${d}}\\text{ kg}$이 있습니다. ${f1}${H.josa(f1, '은는')} ${f2}보다 몇 $\\text{kg}$ 더 많은지 고르세요.`,
          choices,
          answer,
          solution: `$${w1}\\frac{${n1}}{${d}}-${w2}\\frac{${n2}}{${d}}=${diffW}\\frac{${diffN}}{${d}}(\\text{kg})$ 더 많다.`
        };
      }
    }
  });

  // 묶음 14 (번호 23, 24) - 3단계: 가장 큰 수와 가장 작은 수의 차 구하기
  T.push({
    id: 'w41713',
    name: '가장 큰 수와 가장 작은 수의 차 구하기',
    pages: [23, 24],
    level: 3,
    gen(R) {
      const d = R.int(8, 17);
      const nMax = R.int(4, d - 1);
      const nMid = R.int(2, nMax - 1);
      const nMin = R.int(1, nMid - 1);

      const wMax = R.int(3, 6);
      const wMin = R.int(1, wMax - 1);

      const fMax = { w: wMax, n: nMax, str: `${wMax} F(${nMax},${d})`, tex: `${wMax}\\frac{${nMax}}{${d}}` };
      const fMid = { w: wMax, n: nMid, str: `${wMax} F(${nMid},${d})`, tex: `${wMax}\\frac{${nMid}}{${d}}` };
      const fMin = { w: wMin, n: nMin, str: `${wMin} F(${nMin},${d})`, tex: `${wMin}\\frac{${nMin}}{${d}}` };

      const list = R.shuffle([fMax, fMid, fMin]);
      const diffW = wMax - wMin;
      const diffN = nMax - nMin;
      const ans = tms(diffW, diffN, d);

      const wrongs = [
        tms(diffW, nMax - nMid, d),
        tms(diffW, nMid - nMin, d),
        tms(diffW + 1, diffN, d),
        tms(diffW, Math.min(d - 1, diffN + 1), d),
        `$\\frac{${nMax - nMid}}{${d}}$`
      ];

      const { choices, answer } = H.choices(R, ans, wrongs);
      const figure = {
        tool: 'drawFracDiagramE133H',
        input: {
          mode: 'box',
          lines: [`${list[0].str}     ${list[1].str}     ${list[2].str}`]
        }
      };

      return {
        question: '가장 큰 수와 가장 작은 수의 차를 고르세요.',
        figure,
        choices,
        answer,
        solution: `가장 큰 수는 $${fMax.tex}$이고 가장 작은 수는 $${fMin.tex}$이므로 차는 $${fMax.tex}-${fMin.tex}=${diffW}\\frac{${diffN}}{${d}}$이다.`
      };
    }
  });

  // 묶음 15 (번호 25) - 3단계: 수직선 막대 그림을 보고 받아내림이 있는 대분수의 뺄셈하기
  T.push({
    id: 'w41714',
    name: '막대 그림을 보고 대분수의 뺄셈하기 (받아내림 있음)',
    pages: [25],
    level: 3,
    gen(R) {
      const divs = R.int(3, 6);
      const max = 5;
      const w1 = R.int(3, 4);
      const n1 = R.int(1, divs - 2);
      const w2 = R.int(1, w1 - 2);
      const n2 = R.int(n1 + 1, divs - 1);

      const shaded = w1 * divs + n1;
      const crossed = w2 * divs + n2;
      const rem = shaded - crossed;
      const remW = Math.floor(rem / divs);
      const remN = rem % divs;

      const ans = `㉠ $${remW}$, ㉡ $${remN}$`;
      const wrongs = [
        `㉠ $${w1 - w2}$, ㉡ $${remN}$`,
        `㉠ $${remW}$, ㉡ $${n2 - n1}$`,
        `㉠ $${w1 - w2}$, ㉡ $${n2 - n1}$`,
        `㉠ $${remN}$, ㉡ $${remW}$`,
        `㉠ $${remW + 1}$, ㉡ $${Math.min(divs - 1, remN + 1)}$`
      ];

      const { choices, answer } = H.choices(R, ans, wrongs);
      const figure = {
        tool: 'drawFracVisualE130H',
        input: {
          mode: 'barSub',
          max,
          divs,
          shaded,
          crossed,
          color: R.pick(['보라', '파랑', '초록', '주황'])
        }
      };

      return {
        question: `그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$${w1}\\frac{${n1}}{${divs}}-${w2}\\frac{${n2}}{${divs}}=$ ㉠$\\frac{\\text{㉡}}{${divs}}$`,
        figure,
        choices,
        answer,
        solution: `$${w1}\\frac{${n1}}{${divs}}$에서 $${w2}\\frac{${n2}}{${divs}}$만큼 지우면 $${remW}\\frac{${remN}}{${divs}}$이 남으므로 ㉠은 $${remW}$, ㉡은 $${remN}$이다.`
      };
    }
  });

  // 묶음 15 (번호 26) - 3단계: 사각형 분할 그림을 보고 받아내림이 있는 대분수의 뺄셈하기
  T.push({
    id: 'w41715',
    name: '그림을 보고 대분수의 뺄셈하기 (받아내림 있음)',
    pages: [26],
    level: 3,
    gen(R) {
      const den = 4;
      const w1 = R.int(3, 4);
      const n1 = R.int(1, 2);
      const w2 = R.int(1, w1 - 2);
      const n2 = R.int(n1 + 1, 3);

      const shaded = w1 * den + n1;
      const crossed = w2 * den + n2;
      const rem = shaded - crossed;
      const remW = Math.floor(rem / den);
      const remN = rem % den;

      const ans = `㉠ $${remW}$, ㉡ $${remN}$`;
      const wrongs = [
        `㉠ $${w1 - w2}$, ㉡ $${remN}$`,
        `㉠ $${remW}$, ㉡ $${n2 - n1}$`,
        `㉠ $${w1 - w2}$, ㉡ $${n2 - n1}$`,
        `㉠ $${remN}$, ㉡ $${remW}$`,
        `㉠ $${remW + 1}$, ㉡ $${Math.min(3, remN + 1)}$`
      ];

      const { choices, answer } = H.choices(R, ans, wrongs);
      const figure = {
        tool: 'drawFracVisualE133H',
        input: {
          mode: 'circles',
          total: w1 + 1,
          den: 4,
          shaded,
          cross: crossed,
          color: R.pick(['보라', '파랑', '초록', '주황', '분홍'])
        }
      };

      return {
        question: `그림을 보고 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.\n$${w1}\\frac{${n1}}{4}-${w2}\\frac{${n2}}{4}=$ ㉠$\\frac{\\text{㉡}}{4}$`,
        figure,
        choices,
        answer,
        solution: `$${w1}\\frac{${n1}}{4}$에서 $${w2}\\frac{${n2}}{4}$만큼 지우면 $${remW}\\frac{${remN}}{4}$이 남으므로 ㉠은 $${remW}$, ㉡은 $${remN}$이다.`
      };
    }
  });

  // 묶음 16, 17 (번호 27, 28) - 2단계, 3단계: 자연수 - 진분수 (2단계와 3단계 분리)
  // 번호 28 (2단계)
  T.push({
    id: 'w41716',
    name: '자연수에서 진분수 빼기 (1)',
    pages: [28],
    level: 2,
    gen(R) {
      const d = R.int(4, 12);
      const n = R.int(1, d - 1);
      const w = R.int(2, 7);

      const diffW = w - 1;
      const diffN = d - n;
      const ans = tms(diffW, diffN, d);

      const wrongs = [
        tms(w, diffN, d),
        tms(diffW, n, d),
        tms(w, n, d),
        tms(Math.max(1, diffW - 1), diffN, d),
        `$\\frac{${diffN}}{${d}}$`
      ];

      const { choices, answer } = H.choices(R, ans, wrongs);
      const figure = {
        tool: 'drawFracDiagramE135H',
        input: {
          mode: 'box',
          expr: `${w} - ${n}/${d}`,
          borderColor: R.pick(['초록', '파랑', '보라', '검정'])
        }
      };

      return {
        question: '분수의 뺄셈을 한 값을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${w}-\\frac{${n}}{${d}}=${diffW}\\frac{${d}}{${d}}-\\frac{${n}}{${d}}=${diffW}\\frac{${diffN}}{${d}}$이다.`
      };
    }
  });

  // 번호 27 (3단계)
  T.push({
    id: 'w41717',
    name: '자연수에서 진분수 빼기 (2)',
    pages: [27],
    level: 3,
    gen(R) {
      const d = R.int(5, 15);
      const n = R.int(1, d - 1);
      const w = R.int(2, 8);

      const diffW = w - 1;
      const diffN = d - n;
      const ans = tms(diffW, diffN, d);

      const wrongs = [
        tms(w, diffN, d),
        tms(diffW, n, d),
        tms(w, n, d),
        tms(Math.max(1, diffW - 1), diffN, d),
        `$\\frac{${diffN}}{${d}}$`
      ];

      const { choices, answer } = H.choices(R, ans, wrongs);
      const figure = {
        tool: 'drawFracDiagramE135H',
        input: {
          mode: 'box',
          expr: `${w} - ${n}/${d}`,
          borderColor: R.pick(['파랑', '보라', '초록', '검정'])
        }
      };

      return {
        question: '다음을 계산한 값을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${w}-\\frac{${n}}{${d}}=${diffW}\\frac{${d}}{${d}}-\\frac{${n}}{${d}}=${diffW}\\frac{${diffN}}{${d}}$이다.`
      };
    }
  });

  // 묶음 18, 19, 20 (번호 29, 30, 31, 32) - 3단계: 받아내림이 있는 대분수의 뺄셈
  T.push({
    id: 'w41718',
    name: '대분수의 뺄셈 (받아내림 있음)',
    pages: [29, 30, 31, 32],
    level: 3,
    gen(R) {
      const d = R.int(5, 13);
      const n1 = R.int(1, d - 2);
      const n2 = R.int(n1 + 1, d - 1);
      const w1 = R.int(3, 8);
      const w2 = R.int(1, w1 - 2);

      const diffW = w1 - 1 - w2;
      const diffN = d + n1 - n2;
      const ans = tms(diffW, diffN, d);

      const wrongs = [
        tms(w1 - w2, diffN, d),
        tms(diffW, n2 - n1, d),
        tms(w1 - w2, n2 - n1, d),
        tms(diffW, Math.min(d - 1, diffN + 1), d),
        tms(diffW, Math.max(1, diffN - 1), d)
      ];

      const { choices, answer } = H.choices(R, ans, wrongs);
      const figure = {
        tool: 'drawFracDiagramE135H',
        input: {
          mode: 'box',
          expr: `${w1} ${n1}/${d} - ${w2} ${n2}/${d}`,
          borderColor: R.pick(['초록', '파랑', '보라', '검정'])
        }
      };

      return {
        question: '다음을 계산한 값을 고르세요.',
        figure,
        choices,
        answer,
        solution: `$${w1}\\frac{${n1}}{${d}}-${w2}\\frac{${n2}}{${d}}=${w1 - 1}\\frac{${d + n1}}{${d}}-${w2}\\frac{${n2}}{${d}}=${diffW}\\frac{${diffN}}{${d}}$이다.`
      };
    }
  });

  // 묶음 21 (번호 33, 34) - 4단계: 받아내림이 있는 대분수의 뺄셈 문장제
  T.push({
    id: 'w41719',
    name: '대분수의 뺄셈 활용 (받아내림 있음)',
    pages: [33, 34],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1);
      const d = R.int(5, 13);
      const n1 = R.int(1, d - 2);
      const n2 = R.int(n1 + 1, d - 1);
      const w1 = R.int(4, 8);
      const w2 = R.int(1, w1 - 2);

      const diffW = w1 - 1 - w2;
      const diffN = d + n1 - n2;

      if (mode === 0) {
        const cont = R.pick(['주전자', '물통', '양동이', '수조']);
        const ans = `$${diffW}\\frac{${diffN}}{${d}}\\text{ kg}$`;
        const wrongs = [
          `$${w1 - w2}\\frac{${diffN}}{${d}}\\text{ kg}$`,
          `$${diffW}\\frac{${n2 - n1}}{${d}}\\text{ kg}$`,
          `$${w1 - w2}\\frac{${n2 - n1}}{${d}}\\text{ kg}$`,
          `$${diffW}\\frac{${Math.min(d - 1, diffN + 1)}}{${d}}\\text{ kg}$`,
          `$${diffW}\\frac{${Math.max(1, diffN - 1)}}{${d}}\\text{ kg}$`
        ];
        const { choices, answer } = H.choices(R, ans, wrongs);
        return {
          question: `물이 들어 있는 ${cont}의 무게가 $${w1}\\frac{${n1}}{${d}}\\text{ kg}$이었는데 물을 조금 덜어 내었더니 $${w2}\\frac{${n2}}{${d}}\\text{ kg}$이 되었습니다. 물을 몇 $\\text{kg}$ 덜어 낸 것인지 고르세요.`,
          choices,
          answer,
          solution: `(덜어 낸 물의 무게)$=${w1}\\frac{${n1}}{${d}}-${w2}\\frac{${n2}}{${d}}=${w1 - 1}\\frac{${d + n1}}{${d}}-${w2}\\frac{${n2}}{${d}}=${diffW}\\frac{${diffN}}{${d}}(\\text{kg})$이다.`
        };
      } else {
        const cont = R.pick(['수조', '물통', '욕조', '어항']);
        const ans = `$${diffW}\\frac{${diffN}}{${d}}\\text{ L}$`;
        const wrongs = [
          `$${w1 - w2}\\frac{${diffN}}{${d}}\\text{ L}$`,
          `$${diffW}\\frac{${n2 - n1}}{${d}}\\text{ L}$`,
          `$${w1 - w2}\\frac{${n2 - n1}}{${d}}\\text{ L}$`,
          `$${diffW}\\frac{${Math.min(d - 1, diffN + 1)}}{${d}}\\text{ L}$`,
          `$${diffW}\\frac{${Math.max(1, diffN - 1)}}{${d}}\\text{ L}$`
        ];
        const { choices, answer } = H.choices(R, ans, wrongs);
        return {
          question: `${cont}에 물이 $${w1}\\frac{${n1}}{${d}}\\text{ L}$ 들어 있습니다. 이 중에서 $${w2}\\frac{${n2}}{${d}}\\text{ L}$를 덜어 냈다면, ${cont}에 남아 있는 물은 몇 $\\text{L}$인지 고르세요.`,
          choices,
          answer,
          solution: `(남아 있는 물의 양)$=${w1}\\frac{${n1}}{${d}}-${w2}\\frac{${n2}}{${d}}=${w1 - 1}\\frac{${d + n1}}{${d}}-${w2}\\frac{${n2}}{${d}}=${diffW}\\frac{${diffN}}{${d}}(\\text{L})$이다.`
        };
      }
    }
  });

  // 묶음 22 (번호 35, 36) - 4단계: 받아내림이 있는 대분수의 뺄셈을 두 가지 방법으로 계산하기
  T.push({
    id: 'w41720',
    name: '대분수의 뺄셈을 여러 가지 방법으로 계산하기',
    pages: [35, 36],
    level: 4,
    gen(R) {
      const d = R.int(5, 12);
      const n1 = R.int(1, d - 2);
      const n2 = R.int(n1 + 1, d - 1);
      const w1 = R.int(4, 7);
      const w2 = R.int(2, w1 - 2);

      const method = R.int(1, 2);
      const borN = d + n1;
      const diffN = borN - n2;
      const diffW = w1 - 1 - w2;

      if (method === 1) {
        // 방법 1: 자연수에서 1만큼을 분수로 바꾸어 빼기
        // ㉠ = borN, ㉡ = diffN, ㉢ = diffW
        const ans = `㉠ $${borN}$, ㉡ $${diffN}$, ㉢ $${diffW}$`;
        const wrongs = [
          `㉠ $${borN}$, ㉡ $${diffN}$, ㉢ $${w1 - w2}$`,
          `㉠ $${d}$, ㉡ $${d - n2}$, ㉢ $${diffW}$`,
          `㉠ $${borN - 1}$, ㉡ $${diffN - 1}$, ㉢ $${diffW}$`,
          `㉠ $${borN}$, ㉡ $${n2 - n1}$, ㉢ $${diffW}$`,
          `㉠ $${borN + 1}$, ㉡ $${diffN + 1}$, ㉢ $${w1 - w2}$`
        ];
        const { choices, answer } = H.choices(R, ans, wrongs);
        const figure = {
          tool: 'drawFracExplainE133H',
          input: {
            mode: 'stepsBox',
            rounded: true,
            lines: [
              `[방법] 자연수에서 1만큼을 분수로 바꾸어 빼기`,
              `${w1} F(${n1},${d}) - ${w2} F(${n2},${d}) = ${w1 - 1} F([㉠],${d}) - ${w2} F(${n2},${d})`,
              `= (${w1 - 1} - ${w2}) + (F([㉠],${d}) - F(${n2},${d})) = ${diffW} + F([㉡],${d}) = [㉢] F([㉡],${d})`
            ]
          }
        };
        return {
          question: `$${w1}\\frac{${n1}}{${d}}-${w2}\\frac{${n2}}{${d}}$${H.josa(d, '을를')} 계산하는 과정입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure,
          choices,
          answer,
          solution: `$${w1}\\frac{${n1}}{${d}}=${w1 - 1}\\frac{${borN}}{${d}}$이므로 ㉠은 $${borN}$, ㉡은 $${borN}-${n2}=${diffN}$, ㉢은 $${w1 - 1}-${w2}=${diffW}$이다.`
        };
      } else {
        // 방법 2: 대분수를 모두 가분수로 바꾸어 빼기
        const imp1 = w1 * d + n1;
        const imp2 = w2 * d + n2;
        const impDiff = imp1 - imp2;
        // ㉠ = imp1, ㉡ = impDiff, ㉢ = diffW
        const ans = `㉠ $${imp1}$, ㉡ $${impDiff}$, ㉢ $${diffW}$`;
        const wrongs = [
          `㉠ $${imp1}$, ㉡ $${impDiff}$, ㉢ $${w1 - w2}$`,
          `㉠ $${(w1 - 1) * d + n1}$, ㉡ $${impDiff}$, ㉢ $${diffW}$`,
          `㉠ $${imp1}$, ㉡ $${impDiff + d}$, ㉢ $${w1 - w2}$`,
          `㉠ $${imp1 + 1}$, ㉡ $${impDiff + 1}$, ㉢ $${diffW}$`,
          `㉠ $${imp1}$, ㉡ $${impDiff - 1}$, ㉢ $${diffW}$`
        ];
        const { choices, answer } = H.choices(R, ans, wrongs);
        const figure = {
          tool: 'drawFracExplainE133H',
          input: {
            mode: 'stepsBox',
            rounded: true,
            lines: [
              `[방법] 대분수를 모두 가분수로 바꾸어 빼기`,
              `${w1} F(${n1},${d}) - ${w2} F(${n2},${d}) = F([㉠],${d}) - F(${imp2},${d})`,
              `= F([㉡],${d}) = [㉢] F(${diffN},${d})`
            ]
          }
        };
        return {
          question: `$${w1}\\frac{${n1}}{${d}}-${w2}\\frac{${n2}}{${d}}$${H.josa(d, '을를')} 계산하는 과정입니다. ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.`,
          figure,
          choices,
          answer,
          solution: `$${w1}\\frac{${n1}}{${d}}=\\frac{${imp1}}{${d}}$이므로 ㉠은 $${imp1}$, ㉡은 $${imp1}-${imp2}=${impDiff}$, ㉢은 $${diffW}$이다.`
        };
      }
    }
  });

  // 묶음 23 (번호 37, 38) - 4단계: 틀린 부분을 찾아 바르게 계산하기
  T.push({
    id: 'w41721',
    name: '대분수의 뺄셈에서 틀린 부분 바르게 계산하기',
    pages: [37, 38],
    level: 4,
    gen(R) {
      const d = R.int(4, 11);
      const n1 = R.int(1, d - 2);
      const n2 = R.int(n1 + 1, d - 1);
      const w1 = R.int(3, 6);
      const w2 = R.int(1, w1 - 2);

      const borN = d + n1;
      const diffN = borN - n2;
      const diffW = w1 - 1 - w2;
      const wrongW = w1 - w2; // 받아내림할 때 자연수에서 1을 안 뺀 흔한 실수

      const ans = tms(diffW, diffN, d);
      const wrongs = [
        tms(wrongW, diffN, d),
        tms(diffW, n2 - n1, d),
        tms(wrongW, n2 - n1, d),
        tms(diffW, Math.min(d - 1, diffN + 1), d),
        tms(diffW, Math.max(1, diffN - 1), d)
      ];

      const { choices, answer } = H.choices(R, ans, wrongs);
      const figure = {
        tool: 'drawFracDiagramE135H',
        input: {
          mode: 'box',
          expr: `${w1} ${n1}/${d} - ${w2} ${n2}/${d} = ${w1} ${borN}/${d} - ${w2} ${n2}/${d} = ${wrongW} ${diffN}/${d}`,
          borderColor: R.pick(['보라', '파랑', '초록', '검정'])
        }
      };

      return {
        question: `분수의 뺄셈을 다음과 같이 잘못 풀었습니다. $${w1}\\frac{${n1}}{${d}}-${w2}\\frac{${n2}}{${d}}$${H.josa(d, '을를')} 바르게 계산한 값을 고르세요.`,
        figure,
        choices,
        answer,
        solution: `$${w1}\\frac{${n1}}{${d}}$에서 자연수 $1$만큼을 분수로 바꾸면 $${w1 - 1}\\frac{${borN}}{${d}}$이므로 $${w1 - 1}\\frac{${borN}}{${d}}-${w2}\\frac{${n2}}{${d}}=${diffW}\\frac{${diffN}}{${d}}$이다.`
      };
    }
  });

  return {
    unit: 'w417',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w417',e)}}
