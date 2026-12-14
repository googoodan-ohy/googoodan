// ---- w618
if(!CALLS['w618']){CALLS['w618']=1;try{
REGISTER((function (H) {
  // FIXQ: 수식 밖 분수·\, 간격·=$ 꼴 보정 (검증 병렬 B)
  function FIXQ(q) {
    const fx = s => {
      if (typeof s !== 'string') return s;
      s = s.replace(/\\,\\text\{ ?/g, '\\text{ ').replace(/\\,/g, ' ').replace(/\\;/g, ' ').replace(/\\!/g, '');
      s = s.replace(/=\$ (\d*(?:\\frac\{\d+\}\{\d+\})?)/g, '= $1$');
      const p = s.split('$');
      if (p.length % 2 === 1) for (let i = 0; i < p.length; i += 2) p[i] = p[i].replace(/(\d*\\frac\{\d+\}\{\d+\})/g, '$$$1$$');
      s = p.join('$');
      s = s.split('$').map((x, i) => i % 2 ? x.replace(/\frac\{(\d+)\}\{1\}(?!\d)/g, '$1').replace(/(=[^=$]+?)\1(?=$|[^\d])/g, '$1') : x).join('$');
      return s;
    };
    q.question = fx(q.question); q.solution = fx(q.solution);
    if (q.choices) q.choices = q.choices.map(fx);
    return q;
  }

  const T = [];

  function fmtTex(n, d) {
    const g = H.gcd(n, d);
    n /= g; d /= g;
    if (d === 1) return '$' + n + '$';
    if (n > d) return '$' + Math.floor(n / d) + '\\frac{' + (n % d) + '}{' + d + '}$';
    return '$\\frac{' + n + '}{' + d + '}$';
  }

  function fmtTok(n, d) {
    const g = H.gcd(n, d);
    n /= g; d /= g;
    if (d === 1) return String(n);
    if (n > d) return 'M(' + Math.floor(n / d) + ',' + (n % d) + ',' + d + ')';
    return 'F(' + n + ',' + d + ')';
  }

  // 묶음 1 (번호 1, 2) - 4단계
  T.push({
    id: 'w61801',
    name: '몇 배인지 구하기 (분수÷분수 문장제)',
    pages: [1, 2],
    level: 4,
    gen(R) {
      const mode = R.int(0, 1);
      let d1, n1, d2, n2;
      while (true) {
        d1 = R.int(3, 9); n1 = R.int(1, d1 - 1);
        d2 = R.int(3, 9); n2 = R.int(1, d2 - 1);
        if (d2 === d1 || H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1 || n2 * d1 === n1 * d2) continue;
        if (n2 * d1 < n1 * d2) { const tn = n1, td = d1; n1 = n2; d1 = d2; n2 = tn; d2 = td; }
        if (mode === 0 && n1 * d2 + n2 * d1 > d1 * d2) continue;
        break;
      }
      const ansN = n2 * d1, ansD = d2 * n1;
      const correct = fmtTex(ansN, ansD) + '배';
      const wList = [
        fmtTex(ansD, ansN) + '배',
        fmtTex(n1 * n2, d1 * d2) + '배',
        fmtTex(ansN + ansD, ansD) + '배',
        fmtTex(Math.max(1, ansN - 1), ansD) + '배',
        fmtTex(ansN + 1, ansD) + '배',
        fmtTex(ansN, ansD + 1) + '배'
      ];

      let question, solution;
      const f1 = '\\frac{' + n1 + '}{' + d1 + '}', f2 = '\\frac{' + n2 + '}{' + d2 + '}';
      if (mode === 0) {
        const names = R.sample(['진서', '다연', '민준', '서연', '지호', '하은', '도윤', '수아'], 2);
        const food = R.pick(['케이크', '피자', '파전', '사과파이', '호박죽']);
        const nA = names[0], nB = names[1];
        question = '생일잔치에서 ' + food + ' 한 개 중 ' + nA + H.josa(nA, '은는') + ' ' + H.m(f1, '을를') + ' 먹었고, ' +
          nB + H.josa(nB, '은는') + ' ' + H.m(f2, '을를') + ' 먹었습니다. ' +
          nB + H.josa(nB, '이가') + ' 먹은 ' + food + ' 양은 ' + nA + H.josa(nA, '이가') + ' 먹은 ' + food + ' 양의 몇 배인지 고르세요.';
        solution = '(' + nB + H.josa(nB, '이가') + ' 먹은 양)$\\div$(' + nA + H.josa(nA, '이가') + ' 먹은 양)$=' + f2 + '\\div' + f1 + '=' + f2 + '\\times\\frac{' + d1 + '}{' + n1 + '}=' + fmtTex(ansN, ansD).slice(1, -1) + '$(배)이다.';
      } else {
        const places = R.sample(['놀이터', '서점', '도서관', '문구점', '공원', '박물관', '우체국'], 2);
        const pA = places[0], pB = places[1];
        question = '학교에서 ' + pA + '까지의 거리는 $' + f2 + '\\text{ km}$이고, 학교에서 ' + pB + '까지의 거리는 $' + f1 + '\\text{ km}$입니다. 학교에서 ' + pA + '까지의 거리는 학교에서 ' + pB + '까지의 거리의 몇 배인지 고르세요.';
        solution = '(학교에서 ' + pA + '까지의 거리)$\\div$(학교에서 ' + pB + '까지의 거리)$=' + f2 + '\\div' + f1 + '=' + f2 + '\\times\\frac{' + d1 + '}{' + n1 + '}=' + fmtTex(ansN, ansD).slice(1, -1) + '$(배)이다.';
      }
      const ch = H.choices(R, correct, wList);
      return { question, choices: ch.choices, answer: ch.answer, solution };
    }
  });

  // 묶음 2 (번호 3, 4) - 4단계
  T.push({
    id: 'w61802',
    name: '분수의 나눗셈을 곱셈으로 나타내어 계산하기 (빈칸 ㉠, ㉡, ㉢)',
    pages: [3, 4],
    level: 4,
    gen(R) {
      const sub = R.int(0, 1);
      if (sub === 0) {
        let d1 = R.int(5, 11), n1 = R.int(2, d1 - 1);
        while (H.gcd(n1, d1) !== 1) n1 = R.int(2, d1 - 1);
        let d2 = R.int(4, 9), n2 = R.int(2, d2 - 1);
        while (d2 === d1 || H.gcd(n2, d2) !== 1 || H.gcd(n1 * d2, d1 * n2) !== 1) {
          d2 = R.int(4, 9);
          n2 = R.int(2, d2 - 1);
        }
        const ansA = String(n1);
        const ansB = fmtTex(d2, n2).slice(1, -1);
        const ansC = fmtTex(n1 * d2, d1 * n2).slice(1, -1);
        const correct = '㉠ $' + ansA + '$, ㉡ $' + ansB + '$, ㉢ $' + ansC + '$';
        const wrongs = [
          '㉠ $' + n1 + '$, ㉡ $' + fmtTex(n2, d2).slice(1, -1) + '$, ㉢ $' + fmtTex(n1 * n2, d1 * d2).slice(1, -1) + '$',
          '㉠ $' + d1 + '$, ㉡ $' + ansB + '$, ㉢ $' + ansC + '$',
          '㉠ $' + n2 + '$, ㉡ $' + ansB + '$, ㉢ $' + fmtTex(n2 * d2, d1 * n2).slice(1, -1) + '$',
          '㉠ $' + n1 + '$, ㉡ $' + ansB + '$, ㉢ $' + fmtTex(d1 * n2, n1 * d2).slice(1, -1) + '$',
          '㉠ $' + n1 + '$, ㉡ $' + fmtTex(n2, d2).slice(1, -1) + '$, ㉢ $' + ansC + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawFracBoxEqE217H',
            input: {
              lines: ['F(' + n1 + ',' + d1 + ') ÷ F(' + n2 + ',' + d2 + ') = F([㉠],' + d1 + ') × [㉡] = [㉢]'],
              boxed: true,
              align: 'center'
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '$\\frac{' + n1 + '}{' + d1 + '}\\div\\frac{' + n2 + '}{' + d2 + '}=\\frac{' + n1 + '}{' + d1 + '}\\times\\frac{' + d2 + '}{' + n2 + '}=' + ansC + '$이므로 ㉠ $' + ansA + '$, ㉡ $' + ansB + '$, ㉢ $' + ansC + '$이다.'
        };
      } else {
        const d1 = R.pick([9, 11, 13, 15, 17]);
        const n2 = R.pick([2, 3, 4]);
        const q = R.int(2, Math.floor((d1 - 1) / n2));
        const n1 = n2 * q;
        const d2c = [5, 6, 7, 8, 9, 10, 11].filter(x => H.gcd(n2, x) === 1 && q * x > d1 && H.gcd(q * x, d1) === 1);
        if (!d2c.length) return this.gen(R);
        const d2 = R.pick(d2c);
        const totN = q * d2;
        const w = Math.floor(totN / d1), r = totN % d1;
        const ansA = '\\frac{' + d2 + '}{' + n2 + '}';
        const ansB = String(w);
        const ansC = String(r);
        const correct = '㉠ $' + ansA + '$, ㉡ $' + ansB + '$, ㉢ $' + ansC + '$';
        const wrongs = [
          '㉠ $\\frac{' + n2 + '}{' + d2 + '}$, ㉡ $' + ansB + '$, ㉢ $' + ansC + '$',
          '㉠ $' + ansA + '$, ㉡ $' + ansB + '$, ㉢ $' + totN + '$',
          '㉠ $' + ansA + '$, ㉡ $' + (w + 1) + '$, ㉢ $' + ansC + '$',
          '㉠ $' + ansA + '$, ㉡ $' + ansB + '$, ㉢ $' + (r + 1) + '$',
          '㉠ $\\frac{' + n2 + '}{' + d2 + '}$, ㉡ $' + w + '$, ㉢ $' + totN + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawFracBoxEqE217H',
            input: {
              lines: ['F(' + n1 + ',' + d1 + ') ÷ F(' + n2 + ',' + d2 + ') = F(' + n1 + ',' + d1 + ') × [㉠] = M([㉡],[㉢],' + d1 + ')'],
              boxed: true,
              align: 'center'
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '$\\frac{' + n1 + '}{' + d1 + '}\\div\\frac{' + n2 + '}{' + d2 + '}=\\frac{' + n1 + '}{' + d1 + '}\\times\\frac{' + d2 + '}{' + n2 + '}=\\frac{' + totN + '}{' + d1 + '}=' + w + '\\frac{' + r + '}{' + d1 + '}$이므로 ㉠ $' + ansA + '$, ㉡ $' + ansB + '$, ㉢ $' + ansC + '$이다.'
        };
      }
    }
  });

  // 묶음 3 (번호 5, 6) - 4단계
  T.push({
    id: 'w61803',
    name: '분수의 나눗셈 계산 과정에서 빈칸 수들의 합 구하기',
    pages: [5, 6],
    level: 4,
    gen(R) {
      const sub = R.int(0, 1);
      if (sub === 0) {
        let d1 = R.int(3, 8), n1 = R.int(1, d1 - 1);
        while (H.gcd(n1, d1) !== 1) n1 = R.int(1, d1 - 1);
        let d2 = R.int(3, 9), n2 = R.int(2, d2 - 1);
        while (d2 === d1 || H.gcd(n2, d2) !== 1 || H.gcd(n1 * d2, d1 * n2) !== 1) {
          d2 = R.int(3, 9);
          n2 = R.int(2, d2 - 1);
        }
        const a = d1, b = d2, c = n1 * d2;
        const ans = a + b + c;
        return {
          question: '㉠, ㉡, ㉢에 알맞은 수들의 합을 구하세요.',
          figure: {
            tool: 'drawFracBoxEqE217H',
            input: {
              lines: ['F(' + n1 + ',' + d1 + ') ÷ F(' + n2 + ',' + d2 + ') = F(' + n1 + ',[㉠]) × F([㉡],' + n2 + ') = F([㉢],' + (d1 * n2) + ')'],
              boxed: false,
              align: 'center'
            }
          },
          answer: ans,
          solution: '㉠ $=' + a + '$, ㉡ $=' + b + '$, ㉢ $=' + c + '$이므로 합은 $' + a + '+' + b + '+' + c + '=' + ans + '$이다.'
        };
      } else {
        const k = R.int(2, 4);
        const m = R.int(2, 4);
        const d1 = m * k;
        let n1 = R.int(1, d1 - 1);
        while (H.gcd(n1, d1) !== 1) n1 = R.int(1, d1 - 1);
        const d2 = k;
        let n2 = R.int(2, 5);
        while (H.gcd(n2, d2) !== 1 || H.gcd(n1, n2) !== 1) n2 = R.int(2, 7);
        const a = n1, b = n2, c = n1;
        const ans = a + b + c;
        return {
          question: '㉠, ㉡, ㉢에 알맞은 수들의 합을 구하세요.',
          figure: {
            tool: 'drawFracBoxEqE217H',
            input: {
              lines: ['F(' + n1 + ',' + d1 + ') ÷ F(' + n2 + ',' + d2 + ') = F([㉠],' + d1 + ') × F(' + d2 + ',[㉡]) = F([㉢],' + (m * n2) + ')'],
              boxed: false,
              align: 'center'
            }
          },
          answer: ans,
          solution: '㉠ $=' + a + '$, ㉡ $=' + b + '$, ㉢ $=' + c + '$이므로 합은 $' + a + '+' + b + '+' + c + '=' + ans + '$이다.'
        };
      }
    }
  });

  // 묶음 4 (번호 7, 8) - 2단계
  T.push({
    id: 'w61804',
    name: '화살표 흐름과 나눗셈 표에서 몫 구하기',
    pages: [7, 8],
    level: 2,
    gen(R) {
      const sub = R.int(0, 1);
      const color = R.pick(['파랑', '초록', '주황', '보라']);
      if (sub === 0) {
        let d1 = R.int(4, 12), n1 = R.int(1, d1 - 1);
        while (H.gcd(n1, d1) !== 1) n1 = R.int(1, d1 - 1);
        let d2 = R.int(3, 10), n2 = R.int(1, d2 - 1);
        while (d2 === d1 || H.gcd(n2, d2) !== 1 || n1 * d2 === d1 * n2) {
          d2 = R.int(3, 10);
          n2 = R.int(1, d2 - 1);
        }
        const ansN = n1 * d2, ansD = d1 * n2;
        const correct = fmtTex(ansN, ansD);
        const wrongs = [
          fmtTex(ansD, ansN),
          fmtTex(n1 * n2, d1 * d2),
          fmtTex(ansN + 1, ansD),
          fmtTex(Math.max(1, ansN - 1), ansD),
          fmtTex(ansN, ansD + 1)
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '㉠에 알맞은 기약분수를 고르세요.',
          figure: {
            tool: 'drawFracFlowTableE217H',
            input: {
              mode: 'arcFlow',
              start: 'F(' + n1 + ',' + d1 + ')',
              steps: [{ op: '÷ F(' + n2 + ',' + d2 + ')', out: '㉠' }],
              color
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '$\\frac{' + n1 + '}{' + d1 + '}\\div\\frac{' + n2 + '}{' + d2 + '}=\\frac{' + n1 + '}{' + d1 + '}\\times\\frac{' + d2 + '}{' + n2 + '}=' + correct.slice(1, -1) + '$이다.'
        };
      } else {
        const dA2 = R.int(5, 9), nA2 = R.int(2, dA2 - 1);
        const dA1 = dA2 * 2;
        let nA1 = R.int(3, dA1 - 1);
        while (H.gcd(nA1, dA1) !== 1) nA1 = R.int(3, dA1 - 1);

        const dB2 = R.int(3, 7), nB2 = R.int(1, dB2 - 1);
        const dB1 = dB2 * 2;
        let nB1 = R.int(1, dB1 - 1);
        while (H.gcd(nB1, dB1) !== 1) nB1 = R.int(1, dB1 - 1);

        const ans1 = fmtTex(nA1 * dA2, dA1 * nA2).slice(1, -1);
        const ans2 = fmtTex(nB1 * dB2, dB1 * nB2).slice(1, -1);
        const correct = '㉠ $' + ans1 + '$, ㉡ $' + ans2 + '$';
        const wrongs = [
          '㉠ $' + fmtTex(dA1 * nA2, nA1 * dA2).slice(1, -1) + '$, ㉡ $' + ans2 + '$',
          '㉠ $' + ans1 + '$, ㉡ $' + fmtTex(dB1 * nB2, nB1 * dB2).slice(1, -1) + '$',
          '㉠ $' + fmtTex(nA1 * nA2, dA1 * dA2).slice(1, -1) + '$, ㉡ $' + fmtTex(nB1 * nB2, dB1 * dB2).slice(1, -1) + '$',
          '㉠ $' + ans2 + '$, ㉡ $' + ans1 + '$',
          '㉠ $' + fmtTex(nA1 * dA2 + 1, dA1 * nA2).slice(1, -1) + '$, ㉡ $' + ans2 + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '빈칸 ㉠, ㉡에 알맞은 기약분수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawFracFlowTableE217H',
            input: {
              mode: 'divTable',
              rows: [
                ['F(' + nA1 + ',' + dA1 + ')', 'F(' + nA2 + ',' + dA2 + ')', '㉠'],
                ['F(' + nB1 + ',' + dB1 + ')', 'F(' + nB2 + ',' + dB2 + ')', '㉡']
              ],
              color
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '㉠ $=\\frac{' + nA1 + '}{' + dA1 + '}\\div\\frac{' + nA2 + '}{' + dA2 + '}=' + ans1 + '$, ㉡ $=\\frac{' + nB1 + '}{' + dB1 + '}\\div\\frac{' + nB2 + '}{' + dB2 + '}=' + ans2 + '$이다.'
        };
      }
    }
  });

  // 묶음 5 (번호 9, 10) - 4단계
  T.push({
    id: 'w61805',
    name: '단위 길이(1 m)의 무게 구하기 (분수÷분수)',
    pages: [9, 10],
    level: 4,
    gen(R) {
      const item = R.pick(['고무관', '호스', '철사', '밧줄', '쇠파이프', '리본', '노끈']);
      let d1 = R.int(4, 12), n1 = R.int(2, d1 - 1);
      while (H.gcd(n1, d1) !== 1) n1 = R.int(2, d1 - 1);
      let d2 = R.int(4, 12), n2 = R.int(1, d2 - 1);
      while (d2 === d1 || H.gcd(n2, d2) !== 1 || n2 * d1 === d2 * n1) {
        d2 = R.int(4, 12);
        n2 = R.int(1, d2 - 1);
      }
      const ansN = n2 * d1, ansD = d2 * n1;
      const correct = fmtTex(ansN, ansD) + ' $\\text{kg}$';
      const wrongs = [
        fmtTex(ansD, ansN) + ' $\\text{kg}$',
        fmtTex(n1 * n2, d1 * d2) + ' $\\text{kg}$',
        fmtTex(ansN + 1, ansD) + ' $\\text{kg}$',
        fmtTex(Math.max(1, ansN - 1), ansD) + ' $\\text{kg}$',
        fmtTex(ansN, ansD + 1) + ' $\\text{kg}$'
      ];
      const ch = H.choices(R, correct, wrongs);
      const f1 = '\\frac{' + n1 + '}{' + d1 + '}', f2 = '\\frac{' + n2 + '}{' + d2 + '}';
      return {
        question: item + ' $' + f1 + '\\text{ m}$의 무게가 $' + f2 + '\\text{ kg}$입니다. ' + item + ' $1\\text{ m}$의 무게는 몇 $\\text{kg}$인지 기약분수로 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '(' + item + ' $1\\text{ m}$의 무게)$=' + f2 + '\\div' + f1 + '=' + f2 + '\\times\\frac{' + d1 + '}{' + n1 + '}=' + fmtTex(ansN, ansD).slice(1, -1) + '(\\text{kg})$이다.'
      };
    }
  });

  // 묶음 6 (번호 11, 12) - 4단계
  T.push({
    id: 'w61806',
    name: '세 분수의 나눗셈의 몫 크기 비교하기',
    pages: [11, 12],
    level: 4,
    gen(R) {
      const items = [];
      while (items.length < 3) {
        const d1 = R.int(3, 12), n1 = R.int(1, d1 - 1);
        const d2 = R.int(3, 12), n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) !== 1 || H.gcd(n2, d2) !== 1 || d1 === d2) continue;
        const val = (n1 * d2) / (d1 * n2);
        if (items.some(x => Math.abs(x.val - val) < 0.08)) continue;
        items.push({ n1, d1, n2, d2, val });
      }
      const labels = ['가', '나', '다'];
      const tagged = items.map((it, i) => ({ ...it, label: labels[i] }));
      const sorted = tagged.slice().sort((a, b) => b.val - a.val);
      const correct = sorted.map(x => x.label).join(', ');
      const perms = [
        '가, 나, 다', '가, 다, 나', '나, 가, 다',
        '나, 다, 가', '다, 가, 나', '다, 나, 가'
      ].filter(p => p !== correct);
      const ch = H.choices(R, correct, perms);
      const lineStr = tagged.map(x => x.label + '. F(' + x.n1 + ',' + x.d1 + ') ÷ F(' + x.n2 + ',' + x.d2 + ')').join('     ');
      const solParts = tagged.map(x => x.label + ': $\\frac{' + x.n1 + '}{' + x.d1 + '}\\div\\frac{' + x.n2 + '}{' + x.d2 + '}=' + fmtTex(x.n1 * x.d2, x.d1 * x.n2).slice(1, -1) + '$');
      return {
        question: '계산 결과가 큰 것부터 차례로 기호를 바르게 나열한 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: [lineStr],
            boxed: true,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: solParts.join(', ') + '이므로 계산 결과가 큰 것부터 차례로 쓰면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 7 (번호 13) - 4단계
  T.push({
    id: 'w61807',
    name: '나누어지는 수를 역수로 바꾼 잘못된 계산 바로잡기',
    pages: [13],
    level: 4,
    gen(R) {
      let d1 = R.int(5, 16), n1 = R.int(2, d1 - 1);
      while (H.gcd(n1, d1) !== 1) n1 = R.int(2, d1 - 1);
      let d2 = R.int(5, 15), n2 = R.int(2, d2 - 1);
      while (d2 === d1 || H.gcd(n2, d2) !== 1 || n1 * d2 === d1 * n2) {
        d2 = R.int(5, 15);
        n2 = R.int(2, d2 - 1);
      }
      const wN = d1 * n2, wD = n1 * d2;
      const wTok = fmtTok(wN, wD);
      const ansN = n1 * d2, ansD = d1 * n2;
      const correct = fmtTex(ansN, ansD);
      const wrongs = [
        fmtTex(wN, wD),
        fmtTex(n1 * n2, d1 * d2),
        fmtTex(d1 * d2, n1 * n2),
        fmtTex(ansN + 1, ansD),
        fmtTex(Math.max(1, ansN - 1), ansD)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 계산에서 잘못된 곳을 찾아 바르게 계산한 값을 기약분수로 고르세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: ['F(' + n1 + ',' + d1 + ') ÷ F(' + n2 + ',' + d2 + ') = F(' + d1 + ',' + n1 + ') × F(' + n2 + ',' + d2 + ') = ' + wTok],
            boxed: true,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '나누는 수의 분모와 분자를 바꾸어 곱해야 한다. $\\frac{' + n1 + '}{' + d1 + '}\\div\\frac{' + n2 + '}{' + d2 + '}=\\frac{' + n1 + '}{' + d1 + '}\\times\\frac{' + d2 + '}{' + n2 + '}=' + correct.slice(1, -1) + '$이다.'
      };
    }
  });

  // 묶음 8 (번호 14) - 3단계
  T.push({
    id: 'w61808',
    name: '나누는 수를 역수로 바꾸지 않은 잘못된 계산 바로잡기',
    pages: [14],
    level: 3,
    gen(R) {
      let d1 = R.int(3, 9), n1 = R.int(2, d1 - 1);
      while (H.gcd(n1, d1) !== 1) n1 = R.int(2, d1 - 1);
      let d2 = R.int(3, 9), n2 = R.int(2, d2 - 1);
      while (d2 === d1 || H.gcd(n2, d2) !== 1 || H.gcd(d1, n2) !== 1 || H.gcd(n1, d2) !== 1) {
        d2 = R.int(3, 9);
        n2 = R.int(2, d2 - 1);
      }
      const wN = d1 * n2, wD = n1 * d2;
      const ansN = n1 * d2, ansD = d1 * n2;
      const correct = fmtTex(ansN, ansD);
      const wrongs = [
        fmtTex(wN, wD),
        fmtTex(n1 * n2, d1 * d2),
        fmtTex(d1 * d2, n1 * n2),
        fmtTex(ansN + 1, ansD),
        fmtTex(Math.max(1, ansN - 1), ansD)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 계산에서 잘못된 곳을 찾아 바르게 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: ['F(' + n1 + ',' + d1 + ') ÷ F(' + n2 + ',' + d2 + ') = F(' + n1 + ',' + d1 + ') × F(' + n2 + ',' + d2 + ') = F(' + (n1 * n2) + ',' + (d1 * d2) + ')'],
            boxed: true,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '나누어지는 수는 그대로 두고 나누는 수를 역수로 바꾸어 곱해야 한다. $\\frac{' + n1 + '}{' + d1 + '}\\div\\frac{' + n2 + '}{' + d2 + '}=\\frac{' + n1 + '}{' + d1 + '}\\times\\frac{' + d2 + '}{' + n2 + '}=' + correct.slice(1, -1) + '$이다.'
      };
    }
  });

  // 묶음 9 (번호 15, 16, 17, 18) - 4단계
  T.push({
    id: 'w61809',
    name: '(대분수)÷(진분수)를 두 가지 방법(통분, 곱셈)으로 계산하기',
    pages: [15, 16, 17, 18],
    level: 4,
    gen(R) {
      const method = R.int(0, 1);
      const w = R.int(1, 2);
      let d1 = R.int(3, 7), r1 = R.int(1, d1 - 1);
      while (H.gcd(r1, d1) !== 1) r1 = R.int(1, d1 - 1);
      let d2 = R.int(3, 8), n2 = R.int(2, d2 - 1);
      while (d2 === d1 || H.gcd(n2, d2) !== 1) {
        d2 = R.int(3, 8);
        n2 = R.int(2, d2 - 1);
      }
      const imp1 = w * d1 + r1;
      const L = H.lcm(d1, d2);
      const c1 = imp1 * (L / d1);
      const c2 = n2 * (L / d2);
      const g = H.gcd(c1, c2);
      const fN = c1 / g, fD = c2 / g;
      const qw = Math.floor(fN / fD), qr = fN % fD;

      if (method === 0) {
        // 통분하여 계산하기: M(w,r1,d1) ÷ F(n2,d2) = F([㉠],d1) ÷ F(n2,d2) = F([㉡],L) ÷ F(c2,L) = [㉡] ÷ c2 = M([㉢],[㉣],fD)
        // 단, qr === 0 이 되지 않게 조절
        if (qr === 0 || qw === 0) return this.gen(R);
        const correct = '㉠ $' + imp1 + '$, ㉡ $' + c1 + '$, ㉢ $' + qw + '$, ㉣ $' + qr + '$';
        const wrongs = [
          '㉠ $' + (w + r1) + '$, ㉡ $' + c1 + '$, ㉢ $' + qw + '$, ㉣ $' + qr + '$',
          '㉠ $' + imp1 + '$, ㉡ $' + c2 + '$, ㉢ $' + qw + '$, ㉣ $' + qr + '$',
          '㉠ $' + imp1 + '$, ㉡ $' + c1 + '$, ㉢ $' + qw + '$, ㉣ $' + (fD - qr) + '$',
          '㉠ $' + imp1 + '$, ㉡ $' + (imp1 * d1) + '$, ㉢ $' + (qw + 1) + '$, ㉣ $' + qr + '$',
          '㉠ $' + imp1 + '$, ㉡ $' + c1 + '$, ㉢ $' + qr + '$, ㉣ $' + qw + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '대분수를 가분수로 나타낸 후 통분하여 계산하는 과정입니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawFracBoxEqE217H',
            input: {
              lines: [
                'M(' + w + ',' + r1 + ',' + d1 + ') ÷ F(' + n2 + ',' + d2 + ') = F([㉠],' + d1 + ') ÷ F(' + n2 + ',' + d2 + ') = F([㉡],' + L + ') ÷ F(' + c2 + ',' + L + ')',
                '= [㉡] ÷ ' + c2 + ' = F(' + fN + ',' + fD + ') = M([㉢],[㉣],' + fD + ')'
              ],
              boxed: true,
              align: 'center'
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + w + '\\frac{' + r1 + '}{' + d1 + '}=\\frac{' + imp1 + '}{' + d1 + '}=\\frac{' + c1 + '}{' + L + '}$이고 $\\frac{' + c1 + '}{' + L + '}\\div\\frac{' + c2 + '}{' + L + '}=' + c1 + '\\div' + c2 + '=\\frac{' + fN + '}{' + fD + '}=' + qw + '\\frac{' + qr + '}{' + fD + '}$이므로 ㉠ $' + imp1 + '$, ㉡ $' + c1 + '$, ㉢ $' + qw + '$, ㉣ $' + qr + '$이다.'
        };
      } else {
        // 곱셈으로 나타내어 계산하기
        if (qr === 0 || qw === 0) return this.gen(R);
        const correct = '㉠ $' + imp1 + '$, ㉡ $' + d2 + '$, ㉢ $' + fN + '$, ㉣ $' + qr + '$';
        const wrongs = [
          '㉠ $' + imp1 + '$, ㉡ $' + n2 + '$, ㉢ $' + fN + '$, ㉣ $' + qr + '$',
          '㉠ $' + (w + r1) + '$, ㉡ $' + d2 + '$, ㉢ $' + fN + '$, ㉣ $' + qr + '$',
          '㉠ $' + imp1 + '$, ㉡ $' + d2 + '$, ㉢ $' + (fN + 1) + '$, ㉣ $' + qr + '$',
          '㉠ $' + imp1 + '$, ㉡ $' + d2 + '$, ㉢ $' + fN + '$, ㉣ $' + (qr + 1) + '$',
          '㉠ $' + imp1 + '$, ㉡ $' + n2 + '$, ㉢ $' + (imp1 * n2) + '$, ㉣ $' + qr + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '대분수를 가분수로 나타낸 후 분수의 곱셈으로 나타내어 계산하는 과정입니다. ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawFracBoxEqE217H',
            input: {
              lines: [
                'M(' + w + ',' + r1 + ',' + d1 + ') ÷ F(' + n2 + ',' + d2 + ') = F([㉠],' + d1 + ') ÷ F(' + n2 + ',' + d2 + ') = F([㉠],' + d1 + ') × F([㉡],' + n2 + ')',
                '= F([㉢],' + fD + ') = M(' + qw + ',[㉣],' + fD + ')'
              ],
              boxed: true,
              align: 'center'
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '$' + w + '\\frac{' + r1 + '}{' + d1 + '}\\div\\frac{' + n2 + '}{' + d2 + '}=\\frac{' + imp1 + '}{' + d1 + '}\\times\\frac{' + d2 + '}{' + n2 + '}=\\frac{' + fN + '}{' + fD + '}=' + qw + '\\frac{' + qr + '}{' + fD + '}$이므로 ㉠ $' + imp1 + '$, ㉡ $' + d2 + '$, ㉢ $' + fN + '$, ㉣ $' + qr + '$이다.'
        };
      }
    }
  });

  // 묶음 10 (번호 19, 20) - 4단계
  T.push({
    id: 'w61810',
    name: '(대분수)÷(대분수)의 계산 과정 빈칸 채우기',
    pages: [19, 20],
    level: 4,
    gen(R) {
      let w1 = R.int(1, 3), d1 = R.int(3, 9), r1 = R.int(1, d1 - 1);
      while (H.gcd(r1, d1) !== 1) r1 = R.int(1, d1 - 1);
      let w2 = R.int(1, 2), d2 = R.int(2, 7), r2 = R.int(1, d2 - 1);
      while (d2 === d1 || H.gcd(r2, d2) !== 1) {
        d2 = R.int(2, 7);
        r2 = R.int(1, d2 - 1);
      }
      const imp1 = w1 * d1 + r1;
      const imp2 = w2 * d2 + r2;
      if (H.gcd(imp1 * d2, d1 * imp2) !== 1) return this.gen(R);
      const prodN = imp1 * d2;
      const prodD = d1 * imp2;
      const ansD = fmtTex(prodN, prodD).slice(1, -1);

      const correct = '㉠ $' + imp2 + '$, ㉡ $' + d2 + '$, ㉢ $' + prodN + '$, ㉣ $' + ansD + '$';
      const wrongs = [
        '㉠ $' + imp2 + '$, ㉡ $' + imp2 + '$, ㉢ $' + (imp1 * imp2) + '$, ㉣ $' + ansD + '$',
        '㉠ $' + (w2 + r2) + '$, ㉡ $' + d2 + '$, ㉢ $' + prodN + '$, ㉣ $' + ansD + '$',
        '㉠ $' + imp2 + '$, ㉡ $' + d2 + '$, ㉢ $' + prodN + '$, ㉣ $' + fmtTex(prodD, prodN).slice(1, -1) + '$',
        '㉠ $' + imp2 + '$, ㉡ $' + d1 + '$, ㉢ $' + (imp1 * d1) + '$, ㉣ $' + ansD + '$',
        '㉠ $' + imp2 + '$, ㉡ $' + d2 + '$, ㉢ $' + (prodN + d2) + '$, ㉣ $' + ansD + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: [
              'M(' + w1 + ',' + r1 + ',' + d1 + ') ÷ M(' + w2 + ',' + r2 + ',' + d2 + ') = F(' + imp1 + ',' + d1 + ') ÷ F([㉠],' + d2 + ') = F(' + imp1 + ',' + d1 + ') × F([㉡],' + imp2 + ')',
              '= F([㉢],' + prodD + ') = [㉣]'
            ],
            boxed: false,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w1 + '\\frac{' + r1 + '}{' + d1 + '}\\div' + w2 + '\\frac{' + r2 + '}{' + d2 + '}=\\frac{' + imp1 + '}{' + d1 + '}\\div\\frac{' + imp2 + '}{' + d2 + '}=\\frac{' + imp1 + '}{' + d1 + '}\\times\\frac{' + d2 + '}{' + imp2 + '}=\\frac{' + prodN + '}{' + prodD + '}=' + ansD + '$이다.'
      };
    }
  });

  // 묶음 11 (번호 21) - 3단계
  T.push({
    id: 'w61811',
    name: '몫이 자연수인 (대분수)÷(진분수) 계산하기',
    pages: [21],
    level: 3,
    gen(R) {
      const d = R.int(3, 11);
      let n2 = R.int(2, d - 1);
      while (H.gcd(n2, d) !== 1) n2 = R.int(2, d - 1);
      let q = R.int(2, 7);
      while ((n2 * q) % d === 0 || Math.floor((n2 * q) / d) < 1) {
        q = R.int(2, 9);
      }
      const imp1 = n2 * q;
      const w = Math.floor(imp1 / d), r = imp1 % d;
      return {
        question: '다음 나눗셈을 계산한 값을 구하세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: ['M(' + w + ',' + r + ',' + d + ') ÷ F(' + n2 + ',' + d + ')'],
            boxed: true,
            align: 'center'
          }
        },
        answer: q,
        solution: '$' + w + '\\frac{' + r + '}{' + d + '}\\div\\frac{' + n2 + '}{' + d + '}=\\frac{' + imp1 + '}{' + d + '}\\div\\frac{' + n2 + '}{' + d + '}=' + imp1 + '\\div' + n2 + '=' + q + '$이다.'
      };
    }
  });

  // 묶음 12 (번호 22) - 4단계
  T.push({
    id: 'w61812',
    name: '(대분수)÷(대분수)를 계산하여 기약분수로 나타내기',
    pages: [22],
    level: 4,
    gen(R) {
      let w1 = R.int(1, 3), d1 = R.int(3, 9), r1 = R.int(1, d1 - 1);
      while (H.gcd(r1, d1) !== 1) r1 = R.int(1, d1 - 1);
      let w2 = R.int(1, 2), d2 = R.int(3, 9), r2 = R.int(1, d2 - 1);
      while (d2 === d1 || H.gcd(r2, d2) !== 1) {
        d2 = R.int(3, 9);
        r2 = R.int(1, d2 - 1);
      }
      const imp1 = w1 * d1 + r1;
      const imp2 = w2 * d2 + r2;
      const ansN = imp1 * d2, ansD = d1 * imp2;
      const correct = fmtTex(ansN, ansD);
      const wrongs = [
        fmtTex(ansD, ansN),
        fmtTex(imp1 * imp2, d1 * d2),
        fmtTex(ansN + ansD, ansD),
        fmtTex(Math.max(1, ansN - 2), ansD),
        fmtTex(ansN + 2, ansD)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산한 값을 기약분수로 바르게 나타낸 것을 고르세요.\n$' + w1 + '\\frac{' + r1 + '}{' + d1 + '}\\div' + w2 + '\\frac{' + r2 + '}{' + d2 + '}$',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + w1 + '\\frac{' + r1 + '}{' + d1 + '}\\div' + w2 + '\\frac{' + r2 + '}{' + d2 + '}=\\frac{' + imp1 + '}{' + d1 + '}\\div\\frac{' + imp2 + '}{' + d2 + '}=\\frac{' + imp1 + '}{' + d1 + '}\\times\\frac{' + d2 + '}{' + imp2 + '}=' + correct.slice(1, -1) + '$이다.'
      };
    }
  });

  // 묶음 13 (번호 23, 24) - 3단계
  T.push({
    id: 'w61813',
    name: '그림을 보고 덜어 내는 방법으로 분모가 같은 (진분수)÷(진분수) 계산하기',
    pages: [23, 24],
    level: 3,
    gen(R) {
      const pairs = [
        { den: 7, part: 2, q: 3 },
        { den: 7, part: 3, q: 2 },
        { den: 8, part: 3, q: 2 },
        { den: 9, part: 2, q: 4 },
        { den: 9, part: 4, q: 2 },
        { den: 9, part: 2, q: 3 },
        { den: 10, part: 3, q: 3 },
        { den: 11, part: 2, q: 4 },
        { den: 11, part: 2, q: 5 },
        { den: 11, part: 3, q: 3 },
        { den: 11, part: 4, q: 2 },
        { den: 13, part: 3, q: 4 },
        { den: 13, part: 4, q: 3 },
        { den: 13, part: 2, q: 5 }
      ];
      const p = R.pick(pairs);
      const shaded = p.part * p.q;
      const color = R.pick(['주황', '초록', '파랑', '분홍', '보라']);
      const correct = '㉠ $' + p.q + '$, ㉡ $' + p.part + '$, ㉢ $' + p.q + '$';
      const wrongs = [
        '㉠ $' + p.part + '$, ㉡ $' + p.q + '$, ㉢ $' + p.q + '$',
        '㉠ $' + p.q + '$, ㉡ $' + shaded + '$, ㉢ $' + p.q + '$',
        '㉠ $' + p.q + '$, ㉡ $' + p.part + '$, ㉢ $' + p.part + '$',
        '㉠ $' + shaded + '$, ㉡ $' + p.part + '$, ㉢ $' + p.q + '$',
        '㉠ $' + (p.q + 1) + '$, ㉡ $' + p.part + '$, ㉢ $' + (p.q + 1) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '$\\frac{' + shaded + '}{' + p.den + '}\\div\\frac{' + p.part + '}{' + p.den + '}$' + H.josa('\\frac{' + p.part + '}{' + p.den + '}', '을를') + ' 어떻게 계산하는지 알아보려고 합니다. 그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracVisualE214H',
          input: {
            mode: 'tape',
            den: p.den,
            shaded: shaded,
            partBox: p.part,
            color: color,
            footer: [
              p.den + '분의 ' + shaded + '에서 ' + p.den + '분의 ' + p.part + '를 [㉠] 번 덜어 낼 수 있습니다.',
              '=> F(' + shaded + ',' + p.den + ') ÷ F(' + p.part + ',' + p.den + ') = ' + shaded + ' ÷ [㉡] = [㉢]'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + shaded + '}{' + p.den + '}$에서 $\\frac{' + p.part + '}{' + p.den + '}$' + H.josa('\\frac{' + p.part + '}{' + p.den + '}', '을를') + ' $' + p.q + '$번 덜어 낼 수 있으므로 $\\frac{' + shaded + '}{' + p.den + '}\\div\\frac{' + p.part + '}{' + p.den + '}=' + shaded + '\\div' + p.part + '=' + p.q + '$이다.'
      };
    }
  });

  // 묶음 14, 28, 29 통합 (번호 25, 26, 27, 49, 50) - 2단계
  T.push({
    id: 'w61814',
    name: '<보기>와 같은 방법으로 분모가 같은 (진분수)÷(진분수) 계산하기 (몫이 대분수)',
    pages: [25, 26, 27, 49, 50],
    level: 2,
    gen(R) {
      const exList = [
        { d: 10, n1: 9, n2: 7, w: 1, r: 2 },
        { d: 5, n1: 3, n2: 2, w: 1, r: 1 },
        { d: 14, n1: 13, n2: 9, w: 1, r: 4 },
        { d: 11, n1: 8, n2: 5, w: 1, r: 3 }
      ];
      const ex = R.pick(exList);
      let d = R.int(5, 15);
      while (d === ex.d) d = R.int(5, 15);
      let n2 = R.int(2, d - 2);
      let n1 = R.int(n2 + 1, d - 1);
      while (H.gcd(n1, d) !== 1 || H.gcd(n2, d) !== 1 || H.gcd(n1, n2) !== 1) {
        d = R.int(5, 15);
        n2 = R.int(2, d - 2);
        n1 = R.int(n2 + 1, d - 1);
      }
      const correct = fmtTex(n1, n2);
      const wrongs = [
        fmtTex(n2, n1),
        fmtTex(n1, d),
        fmtTex(n1 + n2, n2),
        fmtTex(n1 + 1, n2),
        fmtTex(n1, n2 + 1)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '<보기>와 같은 방법으로 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            title: '<보기>',
            lines: [
              'F(' + ex.n1 + ',' + ex.d + ') ÷ F(' + ex.n2 + ',' + ex.d + ') = ' + ex.n1 + ' ÷ ' + ex.n2 + ' = F(' + ex.n1 + ',' + ex.n2 + ') = M(' + ex.w + ',' + ex.r + ',' + ex.n2 + ')'
            ],
            boxed: true,
            align: 'center',
            below: ['F(' + n1 + ',' + d + ') ÷ F(' + n2 + ',' + d + ')']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n1 + '}{' + d + '}\\div\\frac{' + n2 + '}{' + d + '}=' + n1 + '\\div' + n2 + '=\\frac{' + n1 + '}{' + n2 + '}=' + correct.slice(1, -1) + '$이다.'
      };
    }
  });

  // 묶음 15 (번호 28) - 2단계
  T.push({
    id: 'w61815',
    name: '<보기>와 같은 방법으로 분모가 같은 (진분수)÷(진분수) 계산하기 (몫이 진분수)',
    pages: [28],
    level: 2,
    gen(R) {
      const exList = [
        { d: 8, n1: 3, n2: 5 },
        { d: 9, n1: 4, n2: 7 },
        { d: 11, n1: 3, n2: 8 }
      ];
      const ex = R.pick(exList);
      let d = R.int(6, 17);
      while (d === ex.d) d = R.int(6, 17);
      let n1 = R.int(2, d - 3);
      let n2 = R.int(n1 + 1, d - 1);
      while (H.gcd(n1, d) !== 1 || H.gcd(n2, d) !== 1 || H.gcd(n1, n2) !== 1) {
        d = R.int(6, 17);
        n1 = R.int(2, d - 3);
        n2 = R.int(n1 + 1, d - 1);
      }
      const correct = fmtTex(n1, n2);
      const wrongs = [
        fmtTex(n2, n1),
        fmtTex(n1, d),
        fmtTex(n2, d),
        fmtTex(n1 + 1, n2),
        fmtTex(Math.max(1, n1 - 1), n2)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '<보기>와 같은 방법으로 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            title: '<보기>',
            lines: [
              'F(' + ex.n1 + ',' + ex.d + ') ÷ F(' + ex.n2 + ',' + ex.d + ') = ' + ex.n1 + ' ÷ ' + ex.n2 + ' = F(' + ex.n1 + ',' + ex.n2 + ')'
            ],
            boxed: true,
            align: 'center',
            below: ['F(' + n1 + ',' + d + ') ÷ F(' + n2 + ',' + d + ')']
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n1 + '}{' + d + '}\\div\\frac{' + n2 + '}{' + d + '}=' + n1 + '\\div' + n2 + '=\\frac{' + n1 + '}{' + n2 + '}$이다.'
      };
    }
  });

  // 묶음 16 (번호 29, 30) - 2단계
  T.push({
    id: 'w61816',
    name: '(자연수)÷(단위분수) 계산하기',
    pages: [29, 30],
    level: 2,
    gen(R) {
      const a = R.int(2, 12);
      const b = R.int(2, 12);
      const ans = a * b;
      const wrongs = [ans + 2, ans - 2, ans + 4, ans - 1, a + b, ans + b].filter(x => x > 0 && x !== ans);
      const ch = H.choices(R, ans, wrongs);
      return {
        question: '계산한 값은 얼마인지 고르세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: [a + ' ÷ F(1,' + b + ')'],
            boxed: true,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + a + '\\div\\frac{1}{' + b + '}=' + a + '\\times' + b + '=' + ans + '$이다.'
      };
    }
  });

  // 묶음 17 (번호 31, 32) - 3단계
  T.push({
    id: 'w61817',
    name: '수 카드의 자연수를 분수로 나눈 몫 구하기',
    pages: [31, 32],
    level: 3,
    gen(R) {
      const nat = R.int(4, 15);
      let d = R.int(3, 9), n = R.int(2, d - 1);
      while (H.gcd(n, d) !== 1) n = R.int(2, d - 1);
      const order = R.int(0, 1);
      const cards = order === 0 ? [String(nat), 'F(' + n + ',' + d + ')'] : ['F(' + n + ',' + d + ')', String(nat)];
      const color = R.pick(['분홍', '파랑', '초록', '노랑', '주황']);
      const ansN = nat * d, ansD = n;
      const correct = fmtTex(ansN, ansD);
      const wrongs = [
        fmtTex(ansD, ansN),
        fmtTex(nat * n, d),
        fmtTex(ansN + ansD, ansD),
        fmtTex(Math.max(1, ansN - 1), ansD),
        fmtTex(ansN + 1, ansD)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 수 카드에 적힌 자연수를 분수로 나눈 몫을 고르세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: [cards.join('          ')],
            boxed: true,
            rounded: false,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + nat + '\\div\\frac{' + n + '}{' + d + '}=' + nat + '\\times\\frac{' + d + '}{' + n + '}=' + correct.slice(1, -1) + '$이다.'
      };
    }
  });

  // 묶음 18 (번호 33) - 3단계
  T.push({
    id: 'w61818',
    name: '분모가 다른 (진분수)÷(진분수)의 계산 결과 찾기',
    pages: [33],
    level: 3,
    gen(R) {
      const k = R.int(2, 4);
      const d1 = R.int(3, 8);
      const d2 = d1 * k;
      let n1 = R.int(1, d1 - 1);
      while (H.gcd(n1, d1) !== 1) n1 = R.int(1, d1 - 1);
      let n2 = R.int(2, d2 - 1);
      while (H.gcd(n2, d2) !== 1 || n1 * k === n2) n2 = R.int(2, d2 - 1);

      const ansN = n1 * k, ansD = n2;
      const correct = fmtTex(ansN, ansD);
      const wrongs = [
        fmtTex(ansD, ansN),
        fmtTex(n1 * n2, d1 * d2),
        fmtTex(ansN + 1, ansD),
        fmtTex(Math.max(1, ansN - 1), ansD),
        fmtTex(ansN, ansD + 1)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 식을 계산한 결과를 고르세요.',
        figure: {
          tool: 'drawFracBoxE214H',
          input: {
            mode: 'box',
            lines: ['F(' + n1 + ',' + d1 + ') ÷ F(' + n2 + ',' + d2 + ')'],
            rounded: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n1 + '}{' + d1 + '}\\div\\frac{' + n2 + '}{' + d2 + '}=\\frac{' + (n1 * k) + '}{' + d2 + '}\\div\\frac{' + n2 + '}{' + d2 + '}=' + (n1 * k) + '\\div' + n2 + '=' + correct.slice(1, -1) + '$이다.'
      };
    }
  });

  // 묶음 19 (번호 34) - 4단계
  T.push({
    id: 'w61819',
    name: '통분하여 분자끼리 나누는 식과 몫을 바르게 짝 짓기',
    pages: [34],
    level: 4,
    gen(R) {
      const sameDen = R.int(0, 1) === 0;
      let d1, n1, d2, n2, c1, c2, q;
      if (sameDen) {
        q = R.int(2, 6);
        n2 = R.int(2, 5);
        n1 = n2 * q;
        d1 = R.int(n1 + 1, n1 + 12);
        while (H.gcd(n1, d1) !== 1 && H.gcd(n2, d1) !== 1) d1++;
        d2 = d1;
        c1 = n1; c2 = n2;
      } else {
        const k = R.int(2, 4);
        d2 = R.int(3, 7);
        d1 = d2 * k;
        q = R.int(2, 5);
        n2 = R.int(1, d2 - 1);
        c2 = n2 * k;
        c1 = c2 * q;
        n1 = c1;
        if (n1 >= d1) {
          d1 = n1 + R.int(2, 7);
          while (d1 % k !== 0) d1++;
          d2 = d1 / k;
        }
      }
      const correct = '$' + c1 + '\\div' + c2 + '$, $' + q + '$';
      const wrongs = [
        '$' + c1 + '\\div' + n2 + '$, $' + (c1 / n2) + '$',
        '$' + (c1 + c2) + '\\div' + c2 + '$, $' + (q + 1) + '$',
        '$' + c1 + '\\div' + c2 + '$, $' + (q + 1) + '$',
        '$' + c2 + '\\div' + c1 + '$, $' + q + '$',
        '$' + (c1 * 2) + '\\div' + c2 + '$, $' + (q * 2) + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 나눗셈과 관계있는 자연수의 나눗셈식, 그리고 그 몫을 차례로 바르게 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxE214H',
          input: {
            mode: 'box',
            lines: ['F(' + n1 + ',' + d1 + ') ÷ F(' + n2 + ',' + d2 + ')'],
            rounded: true
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n1 + '}{' + d1 + '}\\div\\frac{' + n2 + '}{' + d2 + '}=\\frac{' + c1 + '}{' + d1 + '}\\div\\frac{' + c2 + '}{' + d1 + '}=' + c1 + '\\div' + c2 + '=' + q + '$이다.'
      };
    }
  });

  // 묶음 20 (번호 35, 36) - 3단계
  T.push({
    id: 'w61820',
    name: '두 대분수 중 큰 수를 작은 수로(또는 작은 수를 큰 수로) 나눈 몫 구하기',
    pages: [35, 36],
    level: 3,
    gen(R) {
      const askBigDivSmall = R.int(0, 1) === 0;
      let w1 = R.int(1, 3), d1 = R.int(3, 8), r1 = R.int(1, d1 - 1);
      while (H.gcd(r1, d1) !== 1) r1 = R.int(1, d1 - 1);
      let w2 = R.int(1, 3), d2 = R.int(3, 8), r2 = R.int(1, d2 - 1);
      while (d2 === d1 || H.gcd(r2, d2) !== 1 || (w1 * d1 + r1) * d2 === (w2 * d2 + r2) * d1) {
        w2 = R.int(1, 3);
        d2 = R.int(3, 8);
        r2 = R.int(1, d2 - 1);
      }
      const imp1 = w1 * d1 + r1;
      const imp2 = w2 * d2 + r2;
      const is1Big = imp1 * d2 > imp2 * d1;
      const bigN = is1Big ? imp1 : imp2, bigD = is1Big ? d1 : d2;
      const smN = is1Big ? imp2 : imp1, smD = is1Big ? d2 : d1;
      const bigTex = is1Big ? w1 + '\\frac{' + r1 + '}{' + d1 + '}' : w2 + '\\frac{' + r2 + '}{' + d2 + '}';
      const smTex = is1Big ? w2 + '\\frac{' + r2 + '}{' + d2 + '}' : w1 + '\\frac{' + r1 + '}{' + d1 + '}';

      const ansN = askBigDivSmall ? bigN * smD : smN * bigD;
      const ansD = askBigDivSmall ? bigD * smN : smD * bigN;
      const correct = fmtTex(ansN, ansD);
      const wrongs = [
        fmtTex(ansD, ansN),
        fmtTex(bigN * smN, bigD * smD),
        fmtTex(ansN + 1, ansD),
        fmtTex(Math.max(1, ansN - 1), ansD),
        fmtTex(ansN, ansD + 1)
      ];
      const ch = H.choices(R, correct, wrongs);
      const qStr = askBigDivSmall ? '큰 수를 작은 수로 나눈 몫을 기약분수로 고르세요.' : '작은 수를 큰 수로 나눈 몫을 기약분수로 고르세요.';
      const divExpr = askBigDivSmall ? '$' + bigTex + '\\div' + smTex + '$' : '$' + smTex + '\\div' + bigTex + '$';
      return {
        question: qStr,
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: ['M(' + w1 + ',' + r1 + ',' + d1 + '),     M(' + w2 + ',' + r2 + ',' + d2 + ')'],
            boxed: true,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + bigTex + '>' + smTex + '$이므로 ' + divExpr + '를 계산하면 ' + correct + '이다.'
      };
    }
  });

  // 묶음 21 (번호 37, 38) - 4단계
  T.push({
    id: 'w61821',
    name: '일부분의 값을 알 때 전체 높이(길이) 구하기',
    pages: [37, 38],
    level: 4,
    gen(R) {
      const target = R.pick([
        { name: '건물의 높이', unit: 'm' },
        { name: '탑의 높이', unit: 'm' },
        { name: '나무의 높이', unit: 'm' },
        { name: '산책로의 길이', unit: 'm' },
        { name: '다리의 길이', unit: 'm' }
      ]);
      const d = R.int(4, 11);
      let n = R.int(2, d - 1);
      while (H.gcd(n, d) !== 1) n = R.int(2, d - 1);
      const k = R.int(4, 12);
      const partVal = n * k;
      const ans = d * k;
      const fTex = '\\frac{' + n + '}{' + d + '}';
      return {
        question: '어떤 ' + target.name + '의 ' + H.m(fTex, '이가') + ' $' + partVal + '\\text{ ' + target.unit + '}$입니다. 이 ' + target.name + H.josa(target.name, '은는') + ' 몇 $\\text{' + target.unit + '}$인지 구하세요.',
        answer: ans,
        solution: '(' + target.name + ')$=' + partVal + '\\div' + fTex + '=' + partVal + '\\times\\frac{' + d + '}{' + n + '}=' + ans + '(\\text{' + target.unit + '})$이다.'
      };
    }
  });

  // 묶음 22 (번호 39, 40) - 4단계
  T.push({
    id: 'w61822',
    name: '대분수의 나눗셈에서 잘못 계산한 곳을 찾아 바르게 계산하기',
    pages: [39, 40],
    level: 4,
    gen(R) {
      const errType = R.int(0, 1);
      if (errType === 0) {
        // 가분수로 바꾸지 않고 진분수 부분만 곱한 오류: M(w, r1, d1) ÷ F(n2, d2) = M(w, r1, d1) × F(d2, n2) = ...
        const w = R.int(2, 6);
        const k = R.int(2, 3);
        const d1 = R.pick([3, 4, 5, 7]);
        const r1 = d1 - 1;
        const n2 = r1 * k;
        const d2c = [5, 7, 9, 11, 13].filter(x => x < d1 * k && H.gcd(n2, x) === 1);
        if (!d2c.length || H.gcd(r1, d1) !== 1) return this.gen(R);
        const d2 = R.pick(d2c);
        const wN = d2, wD = d1 * k;
        const imp1 = w * d1 + r1;
        const ansN = imp1 * d2, ansD = d1 * n2;
        const correct = fmtTex(ansN, ansD);
        const wrongs = [
          '$' + w + '\\frac{' + wN + '}{' + wD + '}$',
          fmtTex(ansD, ansN),
          fmtTex(imp1 * n2, d1 * d2),
          fmtTex(ansN + ansD, ansD),
          fmtTex(Math.max(1, ansN - 2), ansD)
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '잘못 계산한 식입니다. 바르게 계산한 결과를 고르세요.',
          figure: {
            tool: 'drawFracBoxEqE217H',
            input: {
              lines: ['M(' + w + ',' + r1 + ',' + d1 + ') ÷ F(' + n2 + ',' + d2 + ') = M(' + w + ',' + r1 + ',' + d1 + ') × F(' + d2 + ',' + n2 + ') = M(' + w + ',' + wN + ',' + wD + ')'],
              boxed: true,
              align: 'center'
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '대분수를 가분수로 바꾸어 계산해야 한다. $' + w + '\\frac{' + r1 + '}{' + d1 + '}\\div\\frac{' + n2 + '}{' + d2 + '}=\\frac{' + imp1 + '}{' + d1 + '}\\times\\frac{' + d2 + '}{' + n2 + '}=' + correct.slice(1, -1) + '$이다.'
        };
      } else {
        // 나눗셈 상태에서 약분하고 나누는 수를 역수로 바꾸지 않은 오류
        const w = R.int(2, 6);
        const d1 = R.pick([3, 4, 5, 6, 7, 8]);
        const r1 = 1;
        const imp1 = w * d1 + r1;
        const d2 = d1 * R.int(2, 3);
        const n2c = [];
        for (let x = 2; x < d2; x++) if (H.gcd(x, d2) === 1) n2c.push(x);
        if (H.gcd(imp1, d2) === 1 || !n2c.length) return this.gen(R);
        const n2 = R.pick(n2c);
        const g = H.gcd(imp1, d2);
        const s1 = imp1 / g, s2 = d2 / g;
        const wN = s1 * n2, wD = d1 * s2;
        const ansN = imp1 * d2, ansD = d1 * n2;
        const correct = fmtTex(ansN, ansD);
        const wrongs = [
          fmtTex(wN, wD),
          fmtTex(ansD, ansN),
          fmtTex(imp1 * n2, d1 * d2),
          fmtTex(ansN + 1, ansD),
          fmtTex(Math.max(1, ansN - 1), ansD)
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '틀린 계산입니다. 바르게 계산하면 얼마인지 고르세요.',
          figure: {
            tool: 'drawFracBoxEqE217H',
            input: {
              lines: ['M(' + w + ',' + r1 + ',' + d1 + ') ÷ F(' + n2 + ',' + d2 + ') = F(S(' + imp1 + ',' + s1 + ',u),' + d1 + ') ÷ F(' + n2 + ',S(' + d2 + ',' + s2 + ',d)) = F(' + s1 + ',' + d1 + ') × F(' + n2 + ',' + s2 + ') = F(' + wN + ',' + wD + ')'],
              boxed: true,
              align: 'center'
            }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: '나눗셈을 곱셈으로 바꾼 뒤에 약분해야 한다. $' + w + '\\frac{' + r1 + '}{' + d1 + '}\\div\\frac{' + n2 + '}{' + d2 + '}=\\frac{' + imp1 + '}{' + d1 + '}\\times\\frac{' + d2 + '}{' + n2 + '}=' + correct.slice(1, -1) + '$이다.'
        };
      }
    }
  });

  // 묶음 23 (번호 41) - 2단계
  T.push({
    id: 'w61823',
    name: '등분 막대 그림을 보고 분모가 같은 (진분수)÷(진분수) 계산하기',
    pages: [41],
    level: 2,
    gen(R) {
      const pairs = [
        { den: 5, part: 2, q: 2 },
        { den: 7, part: 2, q: 3 },
        { den: 7, part: 3, q: 2 },
        { den: 8, part: 3, q: 2 },
        { den: 9, part: 2, q: 4 },
        { den: 9, part: 4, q: 2 },
        { den: 9, part: 2, q: 3 },
        { den: 10, part: 3, q: 3 },
        { den: 11, part: 2, q: 5 },
        { den: 11, part: 5, q: 2 },
        { den: 11, part: 3, q: 3 },
        { den: 11, part: 2, q: 4 },
        { den: 11, part: 4, q: 2 }
      ];
      const p = R.pick(pairs);
      const shaded = p.part * p.q;
      const color = R.pick(['초록', '주황', '파랑', '분홍', '보라']);
      const correct = '㉠ $' + shaded + '$, ㉡ $' + p.part + '$, ㉢ $' + p.q + '$';
      const wrongs = [
        '㉠ $' + p.part + '$, ㉡ $' + shaded + '$, ㉢ $' + p.q + '$',
        '㉠ $' + shaded + '$, ㉡ $' + p.q + '$, ㉢ $' + p.part + '$',
        '㉠ $' + p.den + '$, ㉡ $' + p.part + '$, ㉢ $' + p.q + '$',
        '㉠ $' + shaded + '$, ㉡ $' + p.part + '$, ㉢ $' + (p.q + 1) + '$',
        '㉠ $' + p.q + '$, ㉡ $' + p.part + '$, ㉢ $' + shaded + '$'
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '그림을 보고 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracVisualE214H',
          input: {
            mode: 'tape',
            den: p.den,
            shaded: shaded,
            partBox: p.part,
            color: color,
            footer: [
              'F(' + shaded + ',' + p.den + ') ÷ F(' + p.part + ',' + p.den + ') = [㉠] ÷ [㉡] = [㉢]'
            ]
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + shaded + '}{' + p.den + '}\\div\\frac{' + p.part + '}{' + p.den + '}=' + shaded + '\\div' + p.part + '=' + p.q + '$이므로 ㉠ $' + shaded + '$, ㉡ $' + p.part + '$, ㉢ $' + p.q + '$이다.'
      };
    }
  });

  // 묶음 24 (번호 42, 43) - 2단계
  T.push({
    id: 'w61824',
    name: '화살표 연산 흐름에서 분모가 같은 분수의 나눗셈 몫 구하기 (자연수 몫)',
    pages: [42, 43],
    level: 2,
    gen(R) {
      const q = R.int(2, 7);
      const n2 = R.int(2, 5);
      const n1 = n2 * q;
      const d = n1 + R.int(1, 9);
      const color = R.pick(['보라', '초록', '파랑', '주황']);
      return {
        question: '빈칸 □ 안에 알맞은 수를 쓰세요.',
        figure: {
          tool: 'drawFracFlowTableE217H',
          input: {
            mode: 'arcFlow',
            start: 'F(' + n1 + ',' + d + ')',
            steps: [{ op: '÷ F(' + n2 + ',' + d + ')', out: '□' }],
            color: color
          }
        },
        answer: q,
        solution: '$\\frac{' + n1 + '}{' + d + '}\\div\\frac{' + n2 + '}{' + d + '}=' + n1 + '\\div' + n2 + '=' + q + '$이다.'
      };
    }
  });

  // 묶음 25 (번호 44, 45) - 4단계
  T.push({
    id: 'w61825',
    name: '한 변의 길이와 둘레로 정다각형의 이름 구하기',
    pages: [44, 45],
    level: 4,
    gen(R) {
      const shapes = [
        { sides: 3, name: '정삼각형' },
        { sides: 4, name: '정사각형' },
        { sides: 5, name: '정오각형' },
        { sides: 6, name: '정육각형' },
        { sides: 8, name: '정팔각형' }
      ];
      const sh = R.pick(shapes);
      const n2 = R.int(2, 7);
      const n1 = n2 * sh.sides;
      let d = R.int(n1 + 1, n1 + 15);
      while (H.gcd(n2, d) !== 1) d++;
      const unit = R.pick(['m', 'cm']);
      const correct = sh.name;
      const wrongs = shapes.filter(s => s.name !== correct).map(s => s.name);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '한 변의 길이가 $\\frac{' + n2 + '}{' + d + '}\\text{ ' + unit + '}$이고 둘레가 $\\frac{' + n1 + '}{' + d + '}\\text{ ' + unit + '}$인 정다각형이 있습니다. 이 정다각형의 이름을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '(변의 수)$=\\frac{' + n1 + '}{' + d + '}\\div\\frac{' + n2 + '}{' + d + '}=' + n1 + '\\div' + n2 + '=' + sh.sides + '$(개)이므로 ' + sh.name + '이다.'
      };
    }
  });

  // 묶음 26, 27 통합 (번호 46, 47, 48) - 2단계
  T.push({
    id: 'w61826',
    name: '분모가 같은 (진분수)÷(진분수) 계산하기 (몫이 진분수)',
    pages: [46, 47, 48],
    level: 2,
    gen(R) {
      let d = R.int(4, 15);
      let n1 = R.int(1, d - 2);
      let n2 = R.int(n1 + 1, d - 1);
      while (H.gcd(n1, d) !== 1 || H.gcd(n2, d) !== 1 || H.gcd(n1, n2) !== 1) {
        d = R.int(4, 15);
        n1 = R.int(1, d - 2);
        n2 = R.int(n1 + 1, d - 1);
      }
      const correct = fmtTex(n1, n2);
      const wrongs = [
        fmtTex(n2, n1),
        fmtTex(n1, d),
        fmtTex(n2, d),
        fmtTex(n1 + 1, n2),
        fmtTex(n1, n2 + 1)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음 나눗셈을 계산한 값을 고르세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: ['F(' + n1 + ',' + d + ') ÷ F(' + n2 + ',' + d + ')'],
            boxed: true,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + n1 + '}{' + d + '}\\div\\frac{' + n2 + '}{' + d + '}=' + n1 + '\\div' + n2 + '=\\frac{' + n1 + '}{' + n2 + '}$이다.'
      };
    }
  });

  // 묶음 30 (번호 51, 52) - 3단계
  T.push({
    id: 'w61827',
    name: '분모가 같은 두 진분수 중 큰 수를 작은 수로 나눈 몫 구하기',
    pages: [51, 52],
    level: 3,
    gen(R) {
      let d = R.int(5, 16);
      let sm = R.int(2, d - 2);
      let big = R.int(sm + 1, d - 1);
      while (H.gcd(sm, d) !== 1 || H.gcd(big, d) !== 1 || H.gcd(sm, big) !== 1) {
        d = R.int(5, 16);
        sm = R.int(2, d - 2);
        big = R.int(sm + 1, d - 1);
      }
      const order = R.int(0, 1);
      const leftN = order === 0 ? sm : big;
      const rightN = order === 0 ? big : sm;
      const rounded = R.int(0, 1) === 1;
      const correct = fmtTex(big, sm);
      const wrongs = [
        fmtTex(sm, big),
        fmtTex(big, d),
        fmtTex(sm, d),
        fmtTex(big + sm, sm),
        fmtTex(big + 1, sm)
      ];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 분수 중 큰 수를 작은 수로 나눈 몫을 고르세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: {
            lines: ['F(' + leftN + ',' + d + ')          F(' + rightN + ',' + d + ')'],
            boxed: true,
            rounded: rounded,
            align: 'center'
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: '$\\frac{' + big + '}{' + d + '}>\\frac{' + sm + '}{' + d + '}$이므로 $\\frac{' + big + '}{' + d + '}\\div\\frac{' + sm + '}{' + d + '}=' + big + '\\div' + sm + '=' + correct.slice(1, -1) + '$이다.'
      };
    }
  });

  return {
    unit: 'w618',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return FIXQ(H.norm(t.gen(H.rng(seed))));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WSW,NEW_TOOLS);}catch(e){window.__err++;console.error('w618',e)}}
