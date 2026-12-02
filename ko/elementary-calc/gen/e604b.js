// ---- e604b
if(!CALLS['e604b']){CALLS['e604b']=1;try{
REGISTER((function (H) {
  const T = [];

  function mixedTex(n, d) {
    const g = H.gcd(n, d);
    n /= g; d /= g;
    if (d === 1) return String(n);
    const w = Math.floor(n / d), r = n % d;
    if (w === 0) return '\\frac{' + r + '}{' + d + '}';
    return w + '\\frac{' + r + '}{' + d + '}';
  }

  // Page 1: (가분수) ÷ (분수) 곱셈으로 고쳐 계산하는 과정 빈칸 채우기
  T.push({
    id: 'e604b01',
    name: '(가분수) ÷ (분수) 곱셈으로 고쳐 계산하기 (과정 빈칸)',
    pages: [1],
    level: 1,
    gen(R) {
      const pairs = [
        [7, 4, 2, 3], [9, 5, 2, 7], [5, 3, 3, 8], [7, 5, 4, 9],
        [8, 3, 3, 5], [11, 6, 7, 11], [10, 7, 3, 8], [13, 5, 5, 9],
        [9, 4, 4, 11], [21, 8, 2, 3], [5, 2, 2, 3], [7, 3, 2, 5],
        [8, 5, 3, 4], [9, 4, 2, 5], [10, 3, 3, 7], [11, 4, 3, 5],
        [11, 5, 2, 9], [12, 5, 5, 7], [13, 6, 4, 7], [14, 5, 3, 8],
        [15, 7, 2, 5], [16, 7, 3, 5], [17, 6, 3, 7], [19, 8, 2, 5]
      ];
      const [a, b, c, d] = R.pick(pairs);
      const num = a * d, den = b * c;
      const w = Math.floor(num / den), r = num % den;

      // variant 0: 첫 두 분수 빈칸 (㉠/㉡, ㉢/㉣), variant 1: 뒤의 가분수와 대분수 빈칸 (㉠/㉡, ㉢ ㉣/㉤)
      const mode = R.int(0, 1);
      let line, correct, wrongs, qText, solText;

      if (mode === 0) {
        line = `F(${a},${b}) ÷ F(${c},${d}) = F(${a},${b}) × F([㉠],[㉡]) = F([㉢],[㉣]) = M(${w},${r},${den})`;
        correct = `$㉠=${d}$, $㉡=${c}$, $㉢=${num}$, $㉣=${den}$`;
        wrongs = [
          `$㉠=${c}$, $㉡=${d}$, $㉢=${a * c}$, $㉣=${b * d}$`,
          `$㉠=${d}$, $㉡=${c}$, $㉢=${a * c}$, $㉣=${den}$`,
          `$㉠=${d}$, $㉡=${c}$, $㉢=${num}$, $㉣=${b * d}$`,
          `$㉠=${c}$, $㉡=${d}$, $㉢=${num}$, $㉣=${den}$`,
          `$㉠=${d}$, $㉡=${b}$, $㉢=${num}$, $㉣=${den}$`,
          `$㉠=${d}$, $㉡=${c}$, $㉢=${num + d}$, $㉣=${den}$`
        ];
        qText = '계산 과정에서 ㉠, ㉡, ㉢, ㉣에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
        solText = `$\\frac{${a}}{${b}} \\div \\frac{${c}}{${d}} = \\frac{${a}}{${b}} \\times \\frac{${d}}{${c}} = \\frac{${num}}{${den}} = ${w}\\frac{${r}}{${den}}$이므로 $㉠=${d}$, $㉡=${c}$, $㉢=${num}$, $㉣=${den}$이다.`;
      } else {
        line = `F(${a},${b}) ÷ F(${c},${d}) = F(${a},${b}) × F(${d},${c}) = F(${num},${den}) = M([㉠],[㉡],[㉢])`;
        correct = `$㉠=${w}$, $㉡=${r}$, $㉢=${den}$`;
        wrongs = [
          `$㉠=${w}$, $㉡=${den - r}$, $㉢=${den}$`,
          `$㉠=${w + 1}$, $㉡=${r}$, $㉢=${den}$`,
          `$㉠=${ Math.max(1, w - 1) }$, $㉡=${r + den}$, $㉢=${den}$`,
          `$㉠=${w}$, $㉡=${r}$, $㉢=${num}$`,
          `$㉠=${r}$, $㉡=${w}$, $㉢=${den}$`,
          `$㉠=${w + 1}$, $㉡=${ Math.max(1, den - r) }$, $㉢=${den}$`
        ];
        qText = '계산 과정에서 ㉠, ㉡, ㉢에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
        solText = `$\\frac{${a}}{${b}} \\div \\frac{${c}}{${d}} = \\frac{${a}}{${b}} \\times \\frac{${d}}{${c}} = \\frac{${num}}{${den}} = ${w}\\frac{${r}}{${den}}$이므로 $㉠=${w}$, $㉡=${r}$, $㉢=${den}$이다.`;
      }

      const ch = H.choices(R, correct, wrongs);
      return {
        question: qText,
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: { lines: [line], boxed: true, rounded: true, align: 'center' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: solText
      };
    }
  });

  // Page 2: (가분수) ÷ (분수) 계산하기
  T.push({
    id: 'e604b02',
    name: '(가분수) ÷ (분수) 계산하기',
    pages: [2],
    level: 2,
    gen(R) {
      const pairs = [
        [5, 4, 8, 9], [7, 4, 2, 5], [9, 2, 7, 8], [11, 6, 5, 7],
        [8, 5, 3, 7], [10, 7, 3, 4], [11, 4, 7, 9], [14, 9, 3, 4],
        [12, 7, 5, 6], [13, 4, 4, 5], [13, 3, 3, 10], [15, 7, 2, 9],
        [14, 9, 3, 5], [16, 3, 7, 11], [10, 9, 7, 11], [8, 3, 11, 14],
        [7, 3, 4, 5], [9, 5, 3, 8], [11, 7, 2, 5], [13, 5, 3, 7],
        [15, 8, 4, 9], [12, 5, 7, 8], [17, 6, 4, 7], [11, 3, 5, 8]
      ];
      const [a, b, c, d] = R.pick(pairs);
      const num = a * d, den = b * c;
      const g = H.gcd(num, den);
      const rn = num / g, rd = den / g;
      const w = Math.floor(rn / rd), r = rn % rd;

      const correct = '$' + mixedTex(rn, rd) + '$';
      const wrongs = [
        '$' + mixedTex(a * c, b * d) + '$',
        '$' + mixedTex(rn + rd, rd) + '$',
        '$' + mixedTex(Math.max(1, rn - rd), rd) + '$',
        '$' + mixedTex(w * rd + Math.max(1, rd - r), rd) + '$',
        '$\\frac{' + rn + '}{' + rd + '}$',
        '$' + mixedTex(rn + 1, rd) + '$'
      ];

      const colors = ['주황', '파랑', '초록', '보라', '분홍'];
      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음을 계산한 결과를 고르세요.',
        figure: {
          tool: 'drawFracFlowTableE217H',
          input: {
            mode: 'arcFlow',
            start: `F(${a},${b})`,
            steps: [{ op: `÷ F(${c},${d})`, out: '㉠' }],
            color: R.pick(colors)
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\frac{${a}}{${b}} \\div \\frac{${c}}{${d}} = \\frac{${a}}{${b}} \\times \\frac{${d}}{${c}} = \\frac{${rn}}{${rd}} = ${mixedTex(rn, rd)}$이다.`
      };
    }
  });

  // Page 3 (1): (대분수) ÷ (분수)를 통분하여 계산하는 과정 빈칸 채우기
  T.push({
    id: 'e604b03',
    name: '(대분수) ÷ (분수) 통분하여 계산하기 (과정 빈칸)',
    pages: [3],
    level: 2,
    gen(R) {
      // w b_n/b_d ÷ c_n/c_d where c_d is a multiple of b_d (k = c_d / b_d)
      const items = [
        [2, 2, 3, 5, 9], [3, 1, 2, 3, 4], [1, 2, 3, 5, 6], [2, 1, 3, 7, 9],
        [1, 3, 4, 5, 8], [2, 3, 4, 7, 8], [1, 2, 5, 7, 10], [2, 3, 5, 9, 10],
        [3, 1, 3, 4, 9], [2, 1, 2, 5, 6], [1, 4, 5, 3, 10], [3, 2, 3, 7, 9],
        [2, 1, 4, 3, 8], [1, 5, 6, 7, 12], [2, 1, 5, 3, 10], [3, 1, 4, 5, 8],
        [1, 1, 2, 5, 8], [2, 2, 5, 7, 10], [1, 3, 5, 9, 10], [2, 1, 3, 5, 6]
      ];
      const [w, bn, bd, cn, cd] = R.pick(items);
      const impN = w * bd + bn;
      const k = cd / bd;
      const comN = impN * k; // common denominator is cd
      const ansW = Math.floor(comN / cn), ansR = comN % cn;

      const line = `M(${w},${bn},${bd}) ÷ F(${cn},${cd}) = F(${impN},${bd}) ÷ F(${cn},${cd}) = F(${comN},${cd}) ÷ F(${cn},${cd}) = F([㉠],[㉡]) = M([㉢],[㉣],[㉤])`;
      const correct = `$㉠=${comN}$, $㉡=${cn}$, $㉢=${ansW}$, $㉣=${ansR}$, $㉤=${cn}$`;
      const wrongs = [
        `$㉠=${comN}$, $㉡=${cd}$, $㉢=${ansW}$, $㉣=${ansR}$, $㉤=${cd}$`,
        `$㉠=${impN}$, $㉡=${cn}$, $㉢=${ansW}$, $㉣=${ansR}$, $㉤=${cn}$`,
        `$㉠=${comN}$, $㉡=${cn}$, $㉢=${ansW + 1}$, $㉣=${ansR}$, $㉤=${cn}$`,
        `$㉠=${comN}$, $㉡=${cn}$, $㉢=${ansW}$, $㉣=${cn - ansR}$, $㉤=${cn}$`,
        `$㉠=${cn}$, $㉡=${comN}$, $㉢=${ansW}$, $㉣=${ansR}$, $㉤=${cn}$`,
        `$㉠=${comN}$, $㉡=${cn}$, $㉢=${ Math.max(1, ansW - 1) }$, $㉣=${ansR + cn}$, $㉤=${cn}$`
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산 과정에서 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: { lines: [line], boxed: true, rounded: true, align: 'center' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${w}\\frac{${bn}}{${bd}} \\div \\frac{${cn}}{${cd}} = \\frac{${impN}}{${bd}} \\div \\frac{${cn}}{${cd}} = \\frac{${comN}}{${cd}} \\div \\frac{${cn}}{${cd}} = \\frac{${comN}}{${cn}} = ${ansW}\\frac{${ansR}}{${cn}}$이다.`
      };
    }
  });

  // Page 3 (2): (대분수) ÷ (분수)를 곱셈으로 고쳐 계산하는 과정 빈칸 채우기 (약분 없음)
  T.push({
    id: 'e604b04',
    name: '(대분수) ÷ (분수) 곱셈으로 고쳐 계산하기 - 약분 없는 과정 빈칸',
    pages: [3],
    level: 2,
    gen(R) {
      const items = [
        [2, 1, 4, 2, 5], [1, 2, 3, 3, 4], [2, 1, 3, 2, 5], [1, 3, 4, 2, 5],
        [2, 2, 3, 3, 5], [1, 2, 5, 3, 4], [2, 3, 5, 2, 3], [1, 3, 5, 2, 7],
        [3, 1, 3, 3, 4], [2, 1, 5, 3, 4], [1, 4, 5, 2, 3], [2, 3, 4, 2, 5],
        [1, 1, 4, 2, 7], [2, 2, 5, 3, 7], [1, 1, 3, 3, 8], [3, 1, 2, 2, 5],
        [1, 3, 7, 2, 5], [2, 1, 6, 2, 5], [1, 5, 6, 3, 5], [2, 1, 2, 3, 7]
      ];
      const [w, bn, bd, cn, cd] = R.pick(items);
      const impN = w * bd + bn;
      const num = impN * cd, den = bd * cn;
      const ansW = Math.floor(num / den), ansR = num % den;

      const line = `M(${w},${bn},${bd}) ÷ F(${cn},${cd}) = F([㉠],${bd}) ÷ F(${cn},${cd}) = F([㉠],${bd}) × F(${cd},[㉡]) = F([㉢],${den}) = M([㉣],[㉤],${den})`;
      const correct = `$㉠=${impN}$, $㉡=${cn}$, $㉢=${num}$, $㉣=${ansW}$, $㉤=${ansR}$`;
      const wrongs = [
        `$㉠=${impN}$, $㉡=${cd}$, $㉢=${impN * cn}$, $㉣=${ansW}$, $㉤=${ansR}$`,
        `$㉠=${w + bn}$, $㉡=${cn}$, $㉢=${(w + bn) * cd}$, $㉣=${ansW}$, $㉤=${ansR}$`,
        `$㉠=${impN}$, $㉡=${cn}$, $㉢=${num}$, $㉣=${ansW + 1}$, $㉤=${ansR}$`,
        `$㉠=${impN}$, $㉡=${cn}$, $㉢=${num}$, $㉣=${ansW}$, $㉤=${den - ansR}$`,
        `$㉠=${impN}$, $㉡=${bd}$, $㉢=${num}$, $㉣=${ansW}$, $㉤=${ansR}$`,
        `$㉠=${impN + 1}$, $㉡=${cn}$, $㉢=${num}$, $㉣=${ansW}$, $㉤=${ansR}$`
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '계산 과정에서 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
        figure: {
          tool: 'drawFracBoxEqE217H',
          input: { lines: [line], boxed: true, rounded: true, align: 'center' }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${w}\\frac{${bn}}{${bd}} \\div \\frac{${cn}}{${cd}} = \\frac{${impN}}{${bd}} \\div \\frac{${cn}}{${cd}} = \\frac{${impN}}{${bd}} \\times \\frac{${cd}}{${cn}} = \\frac{${num}}{${den}} = ${ansW}\\frac{${ansR}}{${den}}$이다.`
      };
    }
  });

  // Page 3 (3), (4): (대분수) ÷ (분수)를 곱셈으로 고쳐 약분하여 계산하는 과정 빈칸 채우기
  T.push({
    id: 'e604b05',
    name: '(대분수) ÷ (분수) 곱셈으로 고쳐 약분하여 계산하기 (과정 빈칸)',
    pages: [3],
    level: 3,
    gen(R) {
      // mode 0: 분자끼리 공약수로 약분 (3번 형태: impN 과 cn 이 약분됨)
      // mode 1: 분모끼리 공약수로 약분 (4번 형태: bd 와 cd 가 약분됨)
      const mode0Items = [
        [3, 3, 4, 6, 7], [2, 2, 5, 8, 9], [1, 4, 5, 3, 7], [2, 1, 4, 3, 5],
        [3, 1, 3, 5, 8], [1, 3, 5, 4, 9], [2, 4, 5, 7, 8], [1, 5, 7, 6, 11],
        [3, 3, 5, 9, 11], [2, 1, 7, 5, 6]
      ];
      const mode1Items = [
        [2, 1, 2, 3, 4], [1, 2, 3, 5, 6], [2, 1, 3, 5, 9], [1, 3, 4, 7, 8],
        [2, 3, 4, 5, 8], [1, 2, 5, 7, 10], [2, 3, 5, 9, 10], [3, 1, 2, 5, 6],
        [1, 1, 3, 7, 9], [2, 1, 4, 7, 8]
      ];

      const mode = R.int(0, 1);
      if (mode === 0) {
        const [w, bn, bd, cn, cd] = R.pick(mode0Items);
        const impN = w * bd + bn;
        const g = H.gcd(impN, cn);
        const sImp = impN / g, sCn = cn / g;
        const num = sImp * cd, den = bd * sCn;
        const ansW = Math.floor(num / den), ansR = num % den;

        const line = `M(${w},${bn},${bd}) ÷ F(${cn},${cd}) = F(${impN},${bd}) ÷ F(${cn},${cd}) = F(S(${impN},${sImp},u),${bd}) × F([㉠],S(${cn},${sCn},d)) = F([㉡],[㉢]) = M([㉣],[㉤],[㉢])`;
        const correct = `$㉠=${cd}$, $㉡=${num}$, $㉢=${den}$, $㉣=${ansW}$, $㉤=${ansR}$`;
        const wrongs = [
          `$㉠=${cn}$, $㉡=${num}$, $㉢=${den}$, $㉣=${ansW}$, $㉤=${ansR}$`,
          `$㉠=${cd}$, $㉡=${impN * cd}$, $㉢=${bd * cn}$, $㉣=${ansW}$, $㉤=${ansR}$`,
          `$㉠=${cd}$, $㉡=${num}$, $㉢=${den}$, $㉣=${ansW + 1}$, $㉤=${ansR}$`,
          `$㉠=${cd}$, $㉡=${num}$, $㉢=${den}$, $㉣=${ansW}$, $㉤=${den - ansR}$`,
          `$㉠=${cd}$, $㉡=${sImp * sCn}$, $㉢=${den}$, $㉣=${ansW}$, $㉤=${ansR}$`,
          `$㉠=${cd}$, $㉡=${num}$, $㉢=${bd * cn}$, $㉣=${ansW}$, $㉤=${ansR}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '계산 과정에서 ㉠, ㉡, ㉢, ㉣, ㉤에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawFracBoxEqE217H',
            input: { lines: [line], boxed: true, rounded: true, align: 'center' }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${w}\\frac{${bn}}{${bd}} \\div \\frac{${cn}}{${cd}} = \\frac{${impN}}{${bd}} \\div \\frac{${cn}}{${cd}} = \\frac{${impN}}{${bd}} \\times \\frac{${cd}}{${cn}} = \\frac{${num}}{${den}} = ${ansW}\\frac{${ansR}}{${den}}$이므로 $㉠=${cd}$, $㉡=${num}$, $㉢=${den}$, $㉣=${ansW}$, $㉤=${ansR}$이다.`
        };
      } else {
        const [w, bn, bd, cn, cd] = R.pick(mode1Items);
        const impN = w * bd + bn;
        const g = H.gcd(bd, cd);
        const sBd = bd / g, sCd = cd / g;
        const num = impN * sCd, den = sBd * cn;
        const ansW = Math.floor(num / den), ansR = num % den;

        const line = `M(${w},${bn},${bd}) ÷ F(${cn},${cd}) = F([㉠],${bd}) ÷ F(${cn},${cd}) = F([㉠],S(${bd},${sBd},d)) × F(S(${cd},${sCd},u),[㉡]) = F([㉢],[㉣]) = M([㉤],[㉥],[㉣])`;
        const correct = `$㉠=${impN}$, $㉡=${cn}$, $㉢=${num}$, $㉣=${den}$, $㉤=${ansW}$, $㉥=${ansR}$`;
        const wrongs = [
          `$㉠=${impN}$, $㉡=${cd}$, $㉢=${num}$, $㉣=${den}$, $㉤=${ansW}$, $㉥=${ansR}$`,
          `$㉠=${impN}$, $㉡=${cn}$, $㉢=${impN * cd}$, $㉣=${bd * cn}$, $㉤=${ansW}$, $㉥=${ansR}$`,
          `$㉠=${impN}$, $㉡=${cn}$, $㉢=${num}$, $㉣=${den}$, $㉤=${ansW + 1}$, $㉥=${ansR}$`,
          `$㉠=${impN}$, $㉡=${cn}$, $㉢=${num}$, $㉣=${den}$, $㉤=${ansW}$, $㉥=${den - ansR}$`,
          `$㉠=${w + bn}$, $㉡=${cn}$, $㉢=${num}$, $㉣=${den}$, $㉤=${ansW}$, $㉥=${ansR}$`,
          `$㉠=${impN}$, $㉡=${cn}$, $㉢=${num}$, $㉣=${bd * cn}$, $㉤=${ansW}$, $㉥=${ansR}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '계산 과정에서 ㉠, ㉡, ㉢, ㉣, ㉤, ㉥에 알맞은 수를 차례로 짝 지은 것을 고르세요.',
          figure: {
            tool: 'drawFracBoxEqE217H',
            input: { lines: [line], boxed: true, rounded: true, align: 'center' }
          },
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${w}\\frac{${bn}}{${bd}} \\div \\frac{${cn}}{${cd}} = \\frac{${impN}}{${bd}} \\div \\frac{${cn}}{${cd}} = \\frac{${impN}}{${bd}} \\times \\frac{${cd}}{${cn}} = \\frac{${num}}{${den}} = ${ansW}\\frac{${ansR}}{${den}}$이므로 $㉠=${impN}$, $㉡=${cn}$, $㉢=${num}$, $㉣=${den}$, $㉤=${ansW}$, $㉥=${ansR}$이다.`
        };
      }
    }
  });

  // Page 4: (대분수) ÷ (분수) 계산하기
  T.push({
    id: 'e604b06',
    name: '(대분수) ÷ (분수) 계산하기',
    pages: [4],
    level: 2,
    gen(R) {
      const items = [
        [2, 1, 3, 1, 4], [1, 2, 3, 5, 12], [1, 1, 12, 4, 5], [1, 1, 9, 7, 8],
        [1, 1, 4, 1, 3], [1, 2, 5, 1, 3], [9, 1, 3, 5, 8], [3, 1, 4, 2, 3],
        [1, 7, 13, 10, 17], [2, 5, 6, 4, 9], [9, 3, 4, 4, 5], [2, 3, 5, 9, 10],
        [1, 1, 7, 3, 4], [3, 3, 5, 6, 7], [1, 3, 5, 3, 8], [4, 3, 4, 2, 3],
        [2, 1, 4, 3, 8], [3, 1, 5, 2, 3], [2, 2, 3, 4, 7], [1, 5, 6, 2, 3],
        [2, 3, 4, 5, 6], [3, 1, 2, 3, 5], [4, 1, 3, 5, 6], [1, 4, 7, 3, 5]
      ];
      const [w, bn, bd, cn, cd] = R.pick(items);
      const impN = w * bd + bn;
      const num = impN * cd, den = bd * cn;
      const g = H.gcd(num, den);
      const rn = num / g, rd = den / g;

      if (rd === 1) {
        return {
          question: '다음을 계산하여 ㉠에 알맞은 수를 구하세요.',
          figure: {
            tool: 'drawFracFlowTableE217H',
            input: {
              mode: 'arcFlow',
              start: `M(${w},${bn},${bd})`,
              steps: [{ op: `÷ F(${cn},${cd})`, out: '㉠' }],
              color: R.pick(['주황', '파랑', '초록', '보라', '분홍'])
            }
          },
          answer: rn,
          solution: `$${w}\\frac{${bn}}{${bd}} \\div \\frac{${cn}}{${cd}} = \\frac{${impN}}{${bd}} \\times \\frac{${cd}}{${cn}} = ${rn}$이다.`
        };
      }

      const ansW = Math.floor(rn / rd), ansR = rn % rd;
      const correct = '$' + mixedTex(rn, rd) + '$';
      const wrongs = [
        '$' + mixedTex(impN * cn, bd * cd) + '$',
        '$' + mixedTex(rn + rd, rd) + '$',
        '$' + mixedTex(Math.max(1, rn - rd), rd) + '$',
        '$' + mixedTex(ansW * rd + Math.max(1, rd - ansR), rd) + '$',
        '$\\frac{' + rn + '}{' + rd + '}$',
        '$' + mixedTex(rn + 1, rd) + '$'
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '다음을 계산한 결과를 고르세요.',
        figure: {
          tool: 'drawFracFlowTableE217H',
          input: {
            mode: 'arcFlow',
            start: `M(${w},${bn},${bd})`,
            steps: [{ op: `÷ F(${cn},${cd})`, out: '㉠' }],
            color: R.pick(['주황', '파랑', '초록', '보라', '분홍'])
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${w}\\frac{${bn}}{${bd}} \\div \\frac{${cn}}{${cd}} = \\frac{${impN}}{${bd}} \\times \\frac{${cd}}{${cn}} = \\frac{${rn}}{${rd}} = ${mixedTex(rn, rd)}$이다.`
      };
    }
  });

  // 로컬 보정(값만): 대분수의 분자가 0 이 되는 판은 건너뜀
  T.forEach(t => { const g = t.gen; t.gen = R => { for (let n = 0; n < 200; n++) { const r = g(R); if (!r.solution.includes('frac{0}')) return r; } throw new Error('분자 0'); }; });
  return {
    unit: 'e604b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e604b',e)}}
