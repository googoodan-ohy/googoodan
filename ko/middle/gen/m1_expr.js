(()=>{})();
REGISTER(H.guard((function (H) {
  const T = [];

  T.push({
    id: 'expr01',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const c = R.pick([-9, -8, -7, -6, -5, -4, -3, -2, -1, 2, 3, 4, 5, 6, 7, 8, 9]);
        const v = R.pick(['a', 'b', 'x', 'y']);
        const e = R.int(2, 5);
        const pos = R.int(0, e);
        const arr = [];
        for (let i = 0; i < e; i++) {
          if (i === pos) arr.push(c < 0 ? `\\left(${c}\\right)` : String(c));
          arr.push(v);
        }
        if (pos === e) arr.push(c < 0 ? `\\left(${c}\\right)` : String(c));
        const qExpr = arr.join('\\times ');
        const cStr = c === 1 ? '' : c === -1 ? '-' : String(c);
        const cor = `$${cStr}${v}^{${e}}$`;
        const wr = [
          `$${c}${v}${e}$`,
          `$${c === -1 ? '' : c === 1 ? '-' : -c}${v}^{${e}}$`,
          `$${cStr}${v}^{${e + 1}}$`,
          `$${c + e}${v}$`,
          `$${v}^{${e}}${c}$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `${H.m(qExpr, '을를')} 곱셈 기호 $\\times$를 생략하여 바르게 나타낸 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `수는 문자 앞에 쓰고 같은 문자의 곱은 거듭제곱으로 나타내므로 $${cStr}${v}^{${e}}$이다.`
        };
      } else if (mode === 1) {
        const a = R.nz(-8, 8);
        const b = R.int(2, 8);
        const op = R.pick(['+', '-']);
        const aTex = a < 0 ? `\\left(${a}\\right)` : String(a);
        const qExpr = `${aTex}\\times x${op}y\\times ${b}`;
        const aCoef = a === 1 ? '' : a === -1 ? '-' : String(a);
        const cor = `$${aCoef}x${op}${b}y$`;
        const wr = [
          `$${a + (op === '+' ? b : -b)}xy$`,
          `$x${a}${op}y${b}$`,
          `$${aCoef}x${op}y^{${b}}$`,
          `$${a * b}xy$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `${H.m(qExpr, '을를')} 곱셈 기호를 생략하여 바르게 나타낸 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `곱셈을 먼저 생략하면 $${aTex}\\times x=${aCoef}x$, $y\\times ${b}=${b}y$이므로 $${aCoef}x${op}${b}y$이다.`
        };
      } else {
        const c = R.nz(-9, -2);
        const v1 = R.pick(['a', 'x']), v2 = v1 === 'a' ? 'b' : 'y', v3 = v1 === 'a' ? 'c' : 'z';
        const qExpr = `${v1}\\times ${v3}\\times\\left(${c}\\right)\\times ${v2}\\times ${v1}`;
        const cor = `$${c}${v1}^{2}${v2}${v3}$`;
        const wr = [
          `$${c}${v1}${v3}${v2}${v1}$`,
          `$${-c}${v1}^{2}${v2}${v3}$`,
          `$${c}\\times 2${v1}${v2}${v3}$`,
          `$${c}${v1}${v2}^{2}${v3}$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `${H.m(qExpr, '을를')} 곱셈 기호 $\\times$를 생략하여 바르게 나타낸 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `수는 문자 앞에, 문자는 알파벳 순서로 쓰고 같은 문자의 곱은 거듭제곱으로 나타내므로 $${c}${v1}^{2}${v2}${v3}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'expr02',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const k = R.int(2, 12);
        const op = R.pick(['+', '-']);
        const dir = R.int(0, 1);
        let qExpr, cor, wr;
        if (dir === 0) {
          qExpr = `\\left(x${op}y\\right)\\div ${k}`;
          cor = `$\\frac{x${op}y}{${k}}$`;
          wr = [
            `$x${op}\\frac{y}{${k}}$`,
            `$\\frac{x}{${k}}${op}y$`,
            `$\\frac{${k}}{x${op}y}$`,
            `$${k}\\left(x${op}y\\right)$`
          ];
        } else {
          qExpr = `${k}\\div\\left(x${op}y\\right)`;
          cor = `$\\frac{${k}}{x${op}y}$`;
          wr = [
            `$\\frac{x${op}y}{${k}}$`,
            `$\\frac{${k}}{x}${op}y$`,
            `$${k}x${op}y$`,
            `$\\frac{${k}}{x}${op}\\frac{${k}}{y}$`
          ];
        }
        const ch = H.choices(R, cor, wr);
        return {
          question: `${H.m(qExpr, '을를')} 나눗셈 기호 $\\div$를 생략하여 바르게 나타낸 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `나눗셈 기호 $\\div$를 생략하고 분수 꼴로 나타내면 ${cor}이다.`
        };
      } else if (mode === 1) {
        const a = R.int(2, 9), b = R.int(2, 9);
        const op = R.pick(['+', '-']);
        const qExpr = `${a}\\div x${op}y\\div ${b}`;
        const cor = `$\\frac{${a}}{x}${op}\\frac{y}{${b}}$`;
        const wr = [
          `$\\frac{${a}${op}y}{${b}x}$`,
          `$\\frac{x}{${a}}${op}\\frac{${b}}{y}$`,
          `$\\frac{${a}}{x${op}y\\div ${b}}$`,
          `$${a}x${op}${b}y$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `${H.m(qExpr, '을를')} 나눗셈 기호 $\\div$를 생략하여 바르게 나타낸 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `나눗셈을 먼저 계산하므로 $${a}\\div x=\\frac{${a}}{x}$, $y\\div ${b}=\\frac{y}{${b}}$에서 ${cor}이다.`
        };
      } else {
        const a = R.int(2, 6), b = R.int(2, 6), c = R.int(2, 9);
        const op = R.pick(['+', '-']);
        const qExpr = `\\frac{${a}x${op}${b}y}{${c}}`;
        const cor = `$\\left(${a}x${op}${b}y\\right)\\div ${c}$`;
        const wr = [
          `$${a}x${op}${b}y\\div ${c}$`,
          `$${c}\\div\\left(${a}x${op}${b}y\\right)$`,
          `$${a}x\\div ${c}${op}${b}y$`,
          `$\\left(${a}x${op}${b}y\\right)\\times ${c}$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `${H.m(qExpr, '을를')} 나눗셈 기호 $\\div$를 사용하여 바르게 나타낸 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `분자 전체를 분모로 나누는 것이므로 괄호를 사용하여 ${cor}로 나타낸다.`
        };
      }
    }
  });

  ;

  ;

  ;

  T.push({
    id: 'expr06',
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const pay = R.pick([5000, 10000, 20000, 50000]);
        const cnt = R.int(2, 9);
        const item = R.pick(['공책', '볼펜', '과자', '음료수', '자장면']);
        const cor = `$\\left(${pay}-${cnt}x\\right)$원`;
        const wr = [
          `$\\left(${cnt}x-${pay}\\right)$원`,
          `$${cnt}x$원`,
          `$\\left(${pay}-x\\right)$원`,
          `$\\frac{${pay}}{${cnt}x}$원`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `$1$개에 $x$원인 ${item} $${cnt}$개를 사고 $${pay}$원을 냈을 때의 거스름돈을 문자를 사용한 식으로 바르게 나타낸 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$(\\text{거스름돈})=(\\text{낸 금액})-(\\text{물건 가격})=${pay}-${cnt}x$(원)이다.`
        };
      } else {
        const price = R.pick([2000, 3000, 5000, 8000, 10000, 15000, 20000]);
        const k = price / 100;
        const item = R.pick(['필통', '책', '모자', '가방', '티셔츠']);
        const cor = `$\\left(${price}-${k}a\\right)$원`;
        const wr = [
          `$${k}a$원`,
          `$\\left(${price}-a\\right)$원`,
          `$\\left(${price}+${k}a\\right)$원`,
          `$${price}a$원`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `정가가 $${price}$원인 ${H.m(item, '을를')} $a\\%$ 할인하여 샀을 때, 지불한 금액을 문자를 사용한 식으로 바르게 나타낸 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `할인 금액이 $${price}\\times\\frac{a}{100}=${k}a$(원)이므로 지불한 금액은 $\\left(${price}-${k}a\\right)$원이다.`
        };
      }
    }
  });

  T.push({
    id: 'expr07',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const sp = R.pick([4, 5, 8, 40, 60, 80, 100]);
        const v = R.pick(['a', 't', 'x']);
        const cor = `$${sp}${v}\\text{ km}$`;
        const wr = [
          `$\\frac{${sp}}{${v}}\\text{ km}$`,
          `$\\frac{${v}}{${sp}}\\text{ km}$`,
          `$\\left(${sp}+${v}\\right)\\text{ km}$`,
          `$\\left(${sp}-${v}\\right)\\text{ km}$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `시속 $${sp}\\text{ km}$로 $${v}$시간 동안 이동한 거리를 문자를 사용한 식으로 바르게 나타낸 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$(\\text{거리})=(\\text{속력})\\times(\\text{시간})=${sp}${v}\\text{ (km)}$이다.`
        };
      } else if (mode === 1) {
        const dist = R.pick([200, 400, 500, 800, 1000, 1500]);
        const name = R.pick(['지훈', '민서', '현우', '수빈']);
        const cor = `분속 $\\frac{${dist}}{x}\\text{ m}$`;
        const wr = [
          `분속 $${dist}x\\text{ m}$`,
          `분속 $\\frac{x}{${dist}}\\text{ m}$`,
          `분속 $\\left(${dist}-x\\right)\\text{ m}$`,
          `분속 $\\left(${dist}+x\\right)\\text{ m}$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `${name}이가 $${dist}\\text{ m}$를 달리는 데 $x$분이 걸렸을 때, ${name}이의 속력을 문자를 사용한 식으로 바르게 나타낸 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$(\\text{속력})=\\frac{(\\text{거리})}{(\\text{시간})}=\\frac{${dist}}{x}\\text{ (m)}$이다.`
        };
      } else {
        const dist = R.pick([6, 8, 12, 15, 20, 30, 45, 60]);
        const v = R.pick(['x', 'y', 'v']);
        const cor = `$\\frac{${dist}}{${v}}$시간`;
        const wr = [
          `$${dist}${v}$시간`,
          `$\\frac{${v}}{${dist}}$시간`,
          `$\\left(${dist}+${v}\\right)$시간`,
          `$\\left(${dist}-${v}\\right)$시간`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `$${dist}\\text{ km}$의 거리를 시속 $${v}\\text{ km}$의 속력으로 달렸을 때 걸린 시간을 문자를 사용한 식으로 바르게 나타낸 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$(\\text{시간})=\\frac{(\\text{거리})}{(\\text{속력})}=\\frac{${dist}}{${v}}$(시간)이다.`
        };
      }
    }
  });

  ;

  T.push({
    id: 'expr09',
    gen(R) {
      const mode = R.int(0, 2);
      const v = R.pick(['a', 'x', 'c']);
      if (mode === 0) {
        const xVal = R.nz(-8, 8);
        const m = R.nz(-7, 7);
        const b = R.nz(-12, 12);
        const expr = H.poly([[m, v], [b, '']]);
        const ans = m * xVal + b;
        return {
          question: `$${v}=${xVal}$일 때, ${H.m(expr, '의')} 값을 구하세요.`,
          answer: ans,
          solution: `$${v}=${xVal}$을 대입하면 $${m}\\times\\left(${xVal}\\right)${H.sign(b)}=${ans}$이다.`
        };
      } else if (mode === 1) {
        const d = R.pick([2, 3, 4, 5]);
        const n = R.pick([-1, 1]) * R.pick([1, 2, 3, 4].filter(x => H.gcd(x, d) === 1));
        const k = R.nz(-4, 4);
        const m = d * k;
        const b = R.nz(-10, 10);
        const expr = H.poly([[b, ''], [m, v]]);
        const ans = b + k * n;
        return {
          question: `$${v}=${H.frac(n, d)}$일 때, ${H.m(expr, '의')} 값을 구하세요.`,
          answer: ans,
          solution: `$${v}=${H.frac(n, d)}$를 대입하면 $${b}${H.sign(m)}\\times\\left(${H.frac(n, d)}\\right)=${b}${H.sign(k * n)}=${ans}$이다.`
        };
      } else {
        const xVal = R.nz(-6, -2);
        const k = R.pick([-5, -4, -3, -2, -1, 2, 3]);
        const expr = H.poly([[k, `${v}^{2}`]]);
        const ans = k * xVal * xVal;
        return {
          question: `$${v}=${xVal}$일 때, ${H.m(expr, '의')} 값을 구하세요.`,
          answer: ans,
          solution: `$${v}=${xVal}$을 대입하면 $${k}\\times\\left(${xVal}\\right)^{2}=${k}\\times ${xVal * xVal}=${ans}$이다.`
        };
      }
    }
  });

  ;

  ;

  ;

  T.push({
    id: 'expr13',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const a = R.nz(-9, 9), b = R.nz(-15, 15), c = R.nz(-12, 12);
        const p = H.poly([[a, 'x'], [b, 'y'], [c, '']]);
        const target = R.int(0, 2);
        const label = ['x의 계수', 'y의 계수', '상수항'][target];
        const ans = [a, b, c][target];
        return {
          question: `다항식 $${p}$에서 ${label === '상수항' ? '상수항을' : `$${label[0]}$의 계수를`} 구하세요.`,
          answer: ans,
          solution: `다항식 $${p}$에서 ${label === '상수항' ? '상수항은' : `$${label[0]}$의 계수는`} $${ans}$이다.`
        };
      } else if (mode === 1) {
        const deg = R.int(1, 4);
        const c1 = R.nz(-15, 15), c2 = R.int(-9, 9);
        const v = R.pick(['a', 'x', 'y']);
        const vPart = deg === 1 ? v : `${v}^{${deg}}`;
        const p = H.poly([[c1, vPart], [c2, '']]);
        return {
          question: `다항식 $${p}$의 차수를 구하세요.`,
          answer: deg,
          solution: `차수가 가장 큰 항은 $${H.poly([[c1, vPart]])}$이므로 다항식의 차수는 $${deg}$이다.`
        };
      } else {
        const a = R.nz(-8, 8), b = R.nz(-8, 8), c = R.nz(-12, 12);
        const p = H.poly([[a, 'x^{2}'], [b, 'y'], [c, '']]);
        const ans = a + b + c;
        return {
          question: `다항식 $${p}$에서 $x^{2}$의 계수와 $y$의 계수, 상수항의 합을 구하세요.`,
          answer: ans,
          solution: `$x^{2}$의 계수는 $${a}$, $y$의 계수는 $${b}$, 상수항은 $${c}$이므로 합은 $${a}+\\left(${b}\\right)+\\left(${c}\\right)=${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'expr14',
    gen(R) {
      const v = R.pick(['x', 'y', 'z', 'a']);
      const c1 = R.nz(-9, 9), c2 = R.nz(-11, 11), d = R.int(2, 7);
      const linPool = [
        `$${H.poly([[c1, v], [c2, '']])}$`,
        `$\\frac{${H.poly([[c1, v], [c2, '']])}}{${d}}$`,
        `$-\\frac{${v}}{${d}}${H.sign(c2)}$`
      ];
      const nonLinPool = [
        `$${c2}$`,
        `$\\frac{${Math.abs(c1)}}{${v}}${H.sign(c2)}$`,
        `$${H.poly([[c1, `${v}^{2}`], [c2, v], [1, '']])}$`,
        `$0\\times ${v}${H.sign(c2)}$`,
        `$${v}^{2}-${v}^{2}${H.sign(c2)}$`,
        `$\\frac{${d}}{${v}}$`
      ];
      const askLin = R.int(0, 1) === 0;
      if (askLin) {
        const cor = R.pick(linPool);
        const wr = R.sample(nonLinPool, 4);
        const ch = H.choices(R, cor, wr);
        return {
          question: `다음 중 일차식인 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `다항식의 차수가 $1$인 식은 ${cor}이다. (분모에 문자가 있는 식은 다항식이 아니다.)`
        };
      } else {
        const cor = R.pick(nonLinPool);
        const c3 = R.nz(-8, 8), c4 = R.nz(-9, 9);
        const moreLin = [
          ...linPool,
          `$${H.poly([[c3, 'x']])}$`,
          `$\\frac{1}{${d}}y${H.sign(c4)}$`
        ];
        const wr = R.sample(moreLin, 4);
        const ch = H.choices(R, cor, wr);
        return {
          question: `다음 중 일차식이 아닌 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${cor}은 차수가 $1$인 다항식이 아니므로 일차식이 아니다.`
        };
      }
    }
  });

  T.push({
    id: 'expr15',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const d = R.int(2, 7);
        const n = R.pick([-1, 1]) * R.pick([1, 2, 3, 4, 5].filter(x => H.gcd(x, d) === 1));
        const k = R.nz(-6, 6);
        const m = d * k;
        const isDiv = R.int(0, 1) === 0;
        let qExpr, ans;
        if (!isDiv) {
          qExpr = `\\left(${H.frac(n, d)}x\\right)\\times\\left(${m}\\right)`;
          ans = n * k;
        } else {
          qExpr = `\\left(${n * k}x\\right)\\div\\left(${H.frac(n, d)}\\right)`;
          ans = m;
        }
        return {
          question: `${H.m(qExpr, '을를')} 간단히 하였을 때, $x$의 계수를 구하세요.`,
          answer: ans,
          solution: `$${qExpr}=${ans}x$이므로 $x$의 계수는 $${ans}$이다.`
        };
      } else if (mode === 1) {
        const n = R.pick([2, 3, 4, 5]);
        const d = R.pick([2, 3, 5, 7, 9].filter(x => H.gcd(x, n) === 1));
        const s = R.pick([-1, 1]);
        const k1 = R.nz(-5, 5), k2 = R.nz(-5, 5);
        const a = k1 * n, b = k2 * n;
        const lin = H.poly([[a, 'x'], [b, '']]);
        const divTex = H.frac(s * n, d);
        const cX = k1 * s * d, cC = k2 * s * d;
        const cor = `$${H.poly([[cX, 'x'], [cC, '']])}$`;
        const wr = [
          `$${H.poly([[-cX, 'x'], [-cC, '']])}$`,
          `$${H.poly([[cX, 'x'], [-cC, '']])}$`,
          `$${H.poly([[-cX, 'x'], [cC, '']])}$`,
          `$${H.poly([[cX, 'x'], [b, '']])}$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `${H.m(`\\left(${lin}\\right)\\div\\left(${divTex}\\right)`, '을를')} 간단히 한 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$\\left(${lin}\\right)\\times\\left(${H.frac(s * d, n)}\\right)=${H.poly([[cX, 'x'], [cC, '']])}$이다.`
        };
      } else {
        const d1 = R.pick([2, 4]), d2 = R.pick([2, 4]);
        const m = 8 * R.pick([-1, 1]);
        const n1 = R.pick([-3, -1, 1, 3]), n2 = R.pick([-3, -1, 1, 3]);
        const lin = H.poly([[[n1, d1], 'x'], [[n2, d2], '']]);
        const cX = (n1 * m) / d1, cC = (n2 * m) / d2;
        return {
          question: `${H.m(`\\left(${lin}\\right)\\div\\left(${H.frac(1, m)}\\right)`, '을를')} 계산하였을 때, $x$의 계수와 상수항의 합을 구하세요.`,
          answer: cX + cC,
          solution: `$\\left(${lin}\\right)\\times\\left(${m}\\right)=${H.poly([[cX, 'x'], [cC, '']])}$이므로 $x$의 계수와 상수항의 합은 $${cX}+\\left(${cC}\\right)=${cX + cC}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'expr16',
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const a = R.nz(-9, 9), b = R.nz(-9, 9), c = R.nz(-9, 9);
        const p = H.poly([[a, 'x'], [b, ''], [c, 'x']]);
        const t1 = H.poly([[a, 'x']]), t2 = H.poly([[c, 'x']]);
        const cor = `$${t1}$${H.josa(t1, '과와')} $${t2}$`;
        const wr = [
          `$${t1}$${H.josa(t1, '과와')} $${b}$`,
          `$${t2}$${H.josa(t2, '과와')} $${b}$`,
          `$x$와 $${b}$`,
          `$${a}$${H.josa(a, '과와')} $${c}$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `다항식 $${p}$에서 동류항을 바르게 짝지은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `문자와 차수가 각각 같은 항이 동류항이므로 ${cor}이다.`
        };
      } else {
        const c1 = R.nz(-8, 8), c0 = R.nz(-8, 8), c2 = c0 === c1 ? -c1 : c0, c3 = R.nz(-8, 8);
        const cor = `$${H.poly([[c1, 'x']])}$${H.josa(H.poly([[c1, 'x']]), '과와')} $${H.poly([[c2, 'x']])}$`;
        const wr = [
          `$${c1}x^{2}$과 $${c2}x$`,
          `$${c1}x$와 $${c2}y$`,
          `$${c1}ab$와 $${c2}a$`,
          `$${c3}x$와 $\\frac{${Math.abs(c1)}}{x}$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `다음 중 동류항끼리 바르게 짝지어진 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `문자와 차수가 모두 같은 것은 ${cor}이다.`
        };
      }
    }
  });

  T.push({
    id: 'expr17',
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const a1 = R.nz(-8, 8), b1 = R.nz(-8, 8), a2 = R.nz(-8, 8), b2 = R.nz(-8, 8);
        if (a1 + a2 === 0 || b1 + b2 === 0) return this.gen(R);
        const qExpr = H.poly([[a1, 'x'], [b1, 'y'], [a2, 'x'], [b2, 'y']]);
        const sX = a1 + a2, sY = b1 + b2;
        const cor = `$${H.poly([[sX, 'x'], [sY, 'y']])}$`;
        const wr = [
          `$${H.poly([[a1 - a2, 'x'], [b1 - b2, 'y']])}$`,
          `$${H.poly([[sX, 'x'], [-sY, 'y']])}$`,
          `$${H.poly([[-sX, 'x'], [sY, 'y']])}$`,
          `$${sX + sY}xy$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `${H.m(qExpr, '을를')} 간단히 한 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `동류항끼리 모아서 계산하면 $\\left(${a1}${H.sign(a2)}\\right)x+\\left(${b1}${H.sign(b2)}\\right)y=${H.poly([[sX, 'x'], [sY, 'y']])}$이다.`
        };
      } else {
        const d1 = R.pick([2, 3, 4]), d2 = R.pick([2, 3, 4]);
        const m1 = H.lcm(d1, d2) * R.pick([1, 2]);
        const d3 = R.pick([2, 3, 5]), d4 = R.pick([2, 3, 5]);
        const m2 = H.lcm(d3, d4) * R.pick([1, 2]);
        const n1 = R.pick([-3, -1, 1, 3]), n2 = R.pick([-3, -1, 1, 3]);
        const n3 = R.pick([-2, -1, 1, 2]), n4 = R.pick([-2, -1, 1, 2]);
        const op = R.pick(['+', '-']);
        const p1 = H.poly([[[n1, d1], 'x'], [[n2, d2], '']]);
        const p2 = H.poly([[[n3, d3], 'x'], [[n4, d4], '']]);
        const qExpr = `${m1}\\left(${p1}\\right)${op}${m2}\\left(${p2}\\right)`;
        const x1 = (m1 * n1) / d1, c1 = (m1 * n2) / d2;
        const x2 = (m2 * n3) / d3, c2 = (m2 * n4) / d4;
        const sX = op === '+' ? x1 + x2 : x1 - x2;
        const sC = op === '+' ? c1 + c2 : c1 - c2;
        const cor = `$${H.poly([[sX, 'x'], [sC, '']])}$`;
        const wr = [
          `$${H.poly([[sX, 'x'], [op === '+' ? c1 - c2 : c1 + c2, '']])}$`,
          `$${H.poly([[op === '+' ? x1 - x2 : x1 + x2, 'x'], [sC, '']])}$`,
          `$${H.poly([[-sX, 'x'], [-sC, '']])}$`,
          `$${H.poly([[sX + 1, 'x'], [sC - 1, '']])}$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `${H.m(qExpr, '을를')} 간단히 한 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `분배법칙으로 괄호를 풀면 $${H.poly([[x1, 'x'], [c1, ''], [op === '+' ? x2 : -x2, 'x'], [op === '+' ? c2 : -c2, '']])}=${H.poly([[sX, 'x'], [sC, '']])}$이다.`
        };
      }
    }
  });

  ;

  ;

  ;

  ;

  ;

  return {
    unit: 'm1_expr',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H)));

;

(function (REGISTER, H) {

(function (REGISTER0, H0) {
const J = (x, p) => { try { return H0.josa(x, p); } catch (e) { return p; } };
const H = Object.assign({}, H0, { josa: J, m: (x, p) => '$' + x + '$' + (p ? J(x, p) : '') });
const TX = (s) => typeof s !== 'string' ? s : s.replace(/\$\$/g, '$').replace(/\\[;,]/g, ' ').replace(/(건우|윤서|진수|병호|민호|시우|지수|연우|서아|윤아|수아|지호|준우|은서|예서|태호|민서|현우|재호|승우|지우|서우|민지)이(?=가|네|는|의)/g, '$1').replace(/ \/\/ /g, ' \\parallel ').replace(/\\therefore\s*/g, '').replace(/\\(max|min)/g, '\\mathrm{$1}');
const SP = (q) => typeof q !== 'string' ? q : q.split(String.fromCharCode(92,32)).join(' ').replace(new RegExp(String.fromCharCode(92,92)+'(times|div|le|ge|pm|angle|triangle)(?=[a-su-zA-Z0-9]{1}(?![a-z]))','g'), String.fromCharCode(92)+'$1 ');
const END = (q) => typeof q !== 'string' ? q : q.replace(/(나타내|써넣으|고치)세요/g, (m, v) => v === '써넣으' ? m : v === '고치' ? '고쳐 보세요' : '나타내어 보세요').replace(/푸세요/g, '풀어 보세요');
const REG = (g) => { const orig = g.make; const gd = H0.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = SP(END(TX(r.question))); r.solution = SP(r.solution); if (r.choices) r.choices = r.choices.map(SP); r.solution = TX(r.solution); if (r.choices) r.choices = r.choices.map(c => TX(typeof c === 'string' && !c.includes('$') && new RegExp(String.fromCharCode(92,92)+'(frac|sqrt|times|overline|angle|pi)').test(c) && !/[가-힣]/.test(c) ? '$' + c + '$' : c)); if (r.figure && /[0-9]\/[0-9]/.test(JSON.stringify(r.figure.input))) throw new Error('그림 슬래시 분수'); const I = r.figure && r.figure.input; if (I) { const same = (x, y) => x !== undefined && x === y; if ([...[].concat(I.dims || []), ...[].concat(I.ticks || []), ...[].concat(I.segments || [])].some(d => same(d.from, d.to) || same(d[0], d[1])) || [].concat(I.angles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2)) || [].concat(I.rightAngles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2))) throw new Error('점 이름 겹침'); const L = (I.pointLabels || []).map(x => typeof x === 'string' ? x : x.point); if (I.points && new Set(L).size !== L.length) throw new Error('점 이름 겹침'); } if (/undefined|NaN|\[object/.test(JSON.stringify(r))) throw new Error('값없음'); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER, H) {
REGISTER((function (H) {
  const T = [];
  T.push({
    id: 'c1m1exprn075',
    gen(R) {
      const m = R.int(0, 3);
      const [v1, v2] = R.sample(['a', 'b', 'x', 'y'], 2).sort();
      const k = R.int(2, 12), n = R.int(2, 5);
      let expr, ans, w, sol;
      if (m === 0) {
        const s = R.pick([-1, 1]), c = s * k;
        expr = `${v1} \\times ${H.par(c)} \\times ${v2}`;
        ans = `$${c}${v1}${v2}$`;
        w = [`$${c}${v2}${v1}$`, `$${-c}${v1}${v2}$`, `$${v1}${v2}${c}$`, `$${c}+${v1}${v2}$`, `$${c}\\times ${v1}${v2}$`];
        sol = `수는 문자 앞에, 문자는 알파벳 순서로 쓰므로 $${expr} = ${c}${v1}${v2}$이다.`;
      } else if (m === 1) {
        const xs = Array(n).fill(v1);
        xs.splice(R.int(1, n - 1), 0, String(k));
        expr = xs.join(' \\times ');
        ans = `$${k}${v1}^{${n}}$`;
        w = [`$${n}${v1}^{${k}}$`, `$${k * n}${v1}$`, `$${v1}^{${n}}$`, `$${k}${v1}^{${n - 1}}$`, `$${k}${v1}^{${n + 1}}$`];
        sol = `같은 문자의 곱은 거듭제곱으로 나타내므로 $${expr} = ${k}${v1}^{${n}}$이다.`;
      } else if (m === 2) {
        const s = R.pick([-1, 1]), c = s * k;
        expr = `(${v1} + ${v2}) \\times ${H.par(c)}`;
        ans = `$${c}(${v1}+${v2})$`;
        w = [`$(${v1}+${v2})${c}$`, `$${c}${v1}+${v2}$`, `$${-c}(${v1}+${v2})$`, `$${c}(${v1}-${v2})$`, `$${v1}+${c}${v2}$`];
        sol = `괄호가 있는 식과 수의 곱에서는 수를 괄호 앞에 쓰므로 $${expr} = ${c}(${v1}+${v2})$이다.`;
      } else {
        const c1 = R.nz(-9, -2), c2 = R.int(2, 9);
        expr = `(${c1}) \\times ${v1} + ${v2} \\times ${c2}`;
        ans = `$${c1}${v1}+${c2}${v2}$`;
        w = [`$${c1 + c2}${v1}${v2}$`, `$${c1}${v1}-${c2}${v2}$`, `$${-c1}${v1}+${c2}${v2}$`, `$${c1}(${v1}+${c2}${v2})$`, `$${c2}${v1}${c1}${v2}$`];
        sol = `곱셈 기호를 생략하면 $${expr} = ${c1}${v1}+${c2}${v2}$이다.`;
      }
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 곱셈 기호를 생략하여 나타낸 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  T.push({
    id: 'c1m1exprn076',
    gen(R) {
      const m = R.int(0, 3);
      const [v1, v2] = R.sample(['a', 'b', 'x', 'y'], 2);
      const a = R.int(2, 9), b = R.int(2, 9);
      let expr, ans, w, sol;
      if (m === 0) {
        let p = a, q = b;
        while (H.gcd(p, q) !== 1) q++;
        const neg = R.pick([true, false]);
        const f = neg ? `-\\frac{${p}}{${q}}` : `\\frac{${p}}{${q}}`;
        expr = `${v1} \\div ${H.par(f)}`;
        const af = neg ? `-\\frac{${q}}{${p}}${v1}` : `\\frac{${q}}{${p}}${v1}`;
        const wf = neg ? `-\\frac{${p}}{${q}}${v1}` : `\\frac{${p}}{${q}}${v1}`;
        ans = `$${af}$`;
        w = [`$${wf}$`, `$\\frac{${q}}{${p}${v1}}$`, `$-\\frac{${q}}{${p}${v1}}$`, `$\\frac{${p}${v1}}{${q}}$`, `$${q}${v1}$`];
        sol = `역수의 곱셈으로 바꾸면 $${expr} = ${af}$이다.`;
      } else if (m === 1) {
        expr = `${v1} \\div ${a} \\div ${v2}`;
        ans = `$\\frac{${v1}}{${a}${v2}}$`;
        w = [`$\\frac{${v1}${v2}}{${a}}$`, `$\\frac{${a}${v1}}{${v2}}$`, `$\\frac{${a}}{${v1}${v2}}$`, `$\\frac{${v2}}{${a}${v1}}$`, `$${a}${v1}${v2}$`];
        sol = `$${expr} = ${v1} \\times \\frac{1}{${a}} \\times \\frac{1}{${v2}} = \\frac{${v1}}{${a}${v2}}$이다.`;
      } else if (m === 2) {
        expr = `(${v1} + ${a}) \\div ${v2}`;
        ans = `$\\frac{${v1}+${a}}{${v2}}$`;
        w = [`$${v1}+\\frac{${a}}{${v2}}$`, `$\\frac{${v1}}{${v2}}+${a}$`, `$\\frac{${v2}}{${v1}+${a}}$`, `$\\frac{${a}${v1}}{${v2}}$`, `$${v2}(${v1}+${a})$`];
        sol = `$${expr} = (${v1}+${a}) \\times \\frac{1}{${v2}} = \\frac{${v1}+${a}}{${v2}}$이다.`;
      } else {
        expr = `${v1} - ${a} \\div (${v1} + ${v2})`;
        ans = `$${v1}-\\frac{${a}}{${v1}+${v2}}$`;
        w = [`$\\frac{${v1}-${a}}{${v1}+${v2}}$`, `$${v1}+\\frac{${a}}{${v1}+${v2}}$`, `$\\frac{${v1}+${v2}}{${v1}-${a}}$`, `$\\frac{${a}}{${v1}+${v2}}-${v1}$`, `$${v1}-${a}(${v1}+${v2})$`];
        sol = `나눗셈을 먼저 생략하면 $${expr} = ${v1}-\\frac{${a}}{${v1}+${v2}}$이다.`;
      }
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 나눗셈 기호를 생략하여 나타낸 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  T.push({
    id: 'c1m1exprn077',
    gen(R) {
      const m = R.int(0, 3);
      const [v1, v2, v3] = R.sample(['a', 'b', 'c', 'x', 'y', 'z'], 3);
      const a = R.int(2, 9), b = R.int(2, 9);
      let expr, ans, w, sol;
      if (m === 0) {
        const [p, q] = [v1, v3].sort();
        expr = `${v1} \\div ${v2} \\times ${v3}`;
        ans = `$\\frac{${p}${q}}{${v2}}$`;
        w = [`$\\frac{${v1}}{${v2}${v3}}$`, `$\\frac{${v2}${v3}}{${v1}}$`, `$\\frac{${v2}}{${p}${q}}$`, `$${v1}${v2}${v3}$`, `$\\frac{${v3}}{${v1}${v2}}$`];
        sol = `$${expr} = ${v1} \\times \\frac{1}{${v2}} \\times ${v3} = \\frac{${p}${q}}{${v2}}$이다.`;
      } else if (m === 1) {
        expr = `${v1} \\times ${a} + ${b} \\div ${v2}`;
        ans = `$${a}${v1}+\\frac{${b}}{${v2}}$`;
        w = [`$\\frac{${a}${v1}+${b}}{${v2}}$`, `$${a}${v1}+${b}${v2}$`, `$\\frac{${a}${v1}}{${v2}}+${b}$`, `$${b}${v1}+\\frac{${a}}{${v2}}$`, `$\\frac{${a}+${b}}{${v1}${v2}}$`];
        sol = `곱셈과 나눗셈을 먼저 생략하면 $${expr} = ${a}${v1}+\\frac{${b}}{${v2}}$이다.`;
      } else if (m === 2) {
        const [p, q] = [v1, v3].sort();
        expr = `${v1} \\div (${a} + ${v2}) \\times ${v3}`;
        ans = `$\\frac{${p}${q}}{${a}+${v2}}$`;
        w = [`$\\frac{${v1}}{(${a}+${v2})${v3}}$`, `$\\frac{${v1}}{${a}}+${v2}${v3}$`, `$\\frac{${a}+${v2}}{${p}${q}}$`, `$\\frac{${p}+${q}}{${a}+${v2}}$`, `$${p}${q}(${a}+${v2})$`];
        sol = `$${expr} = ${v1} \\times \\frac{1}{${a}+${v2}} \\times ${v3} = \\frac{${p}${q}}{${a}+${v2}}$이다.`;
      } else {
        expr = `(${v1} - ${v2}) \\times ${a} + ${v3} \\div ${b}`;
        ans = `$${a}(${v1}-${v2})+\\frac{${v3}}{${b}}$`;
        w = [`$\\frac{${a}(${v1}-${v2})+${v3}}{${b}}$`, `$${a}${v1}-${v2}+\\frac{${v3}}{${b}}$`, `$${a}(${v1}-${v2})-${b}${v3}$`, `$\\frac{${v1}-${v2}}{${a}}+\\frac{${v3}}{${b}}$`, `$${b}(${v1}-${v2})+\\frac{${v3}}{${a}}$`];
        sol = `$${expr} = ${a}(${v1}-${v2})+\\frac{${v3}}{${b}}$이다.`;
      }
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 곱셈 기호와 나눗셈 기호를 생략하여 나타낸 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  T.push({
    id: 'c1m1exprn078',
    gen(R) {
      const m = R.int(0, 2);
      const [v1, v2] = R.sample(['a', 'b', 'x', 'y'], 2);
      const k = R.int(3, 12), n = R.int(3, 9);
      let q, ans, w, sol;
      if (m === 0) {
        const [s1, s2] = R.sample(['국어', '수학', '영어', '과학'], 2);
        q = `${s1} 점수가 $${v1}$점, ${s2} 점수가 $${v2}$점일 때, 두 과목의 평균 점수(점)`;
        ans = `$\\frac{${v1}+${v2}}{2}$`;
        w = [`$${v1}+${v2}$`, `$2(${v1}+${v2})$`, `$\\frac{${v1}${v2}}{2}$`, `$${v1}+\\frac{${v2}}{2}$`, `$\\frac{${v1}-${v2}}{2}$`];
        sol = `두 과목의 평균 점수는 $\\frac{${v1}+${v2}}{2}$점이다.`;
      } else if (m === 1) {
        const item = R.pick(['사탕', '연필', '쿠키', '귤']);
        q = `한 상자에 $${k}$개씩 들어 있는 ${item} $${v1}$상자와 낱개로 $${n}$개 더 있을 때, ${item}의 총 개수(개)`;
        ans = `$${k}${v1}+${n}$`;
        w = [`$${k}+${v1}+${n}$`, `$${n}${v1}+${k}$`, `$${k}(${v1}+${n})$`, `$${k}${v1}-${n}$`, `$\\frac{${v1}}{${k}}+${n}$`];
        sol = `${item}의 총 개수는 $(${k} \\times ${v1} + ${n}) = ${k}${v1}+${n}$이다.`;
      } else {
        q = `$${k}$개에 $${v1}$원인 볼펜 $1$개의 가격(원)`;
        ans = `$\\frac{${v1}}{${k}}$`;
        w = [`$${k}${v1}$`, `$\\frac{${k}}{${v1}}$`, `$${v1}-${k}$`, `$${v1}+${k}$`, `$${k}-${v1}$`];
        sol = `볼펜 $1$개의 가격은 $${v1} \\div ${k} = \\frac{${v1}}{${k}}$원이다.`;
      }
      const ch = H.choices(R, ans, w);
      return {
        question: `다음을 문자를 사용한 식으로 바르게 나타낸 것을 고르세요.\n${q}`,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  T.push({
    id: 'c1m1exprn079',
    gen(R) {
      const m = R.int(0, 3);
      const [v1, v2] = R.sample(['a', 'b', 'x', 'y'], 2);
      const d1 = R.int(2, 9), d2 = R.int(1, 9);
      let q, ans, w, sol;
      if (m === 0) {
        q = `십의 자리 숫자가 $${v1}$, 일의 자리 숫자가 $${d1}$인 두 자리 자연수`;
        ans = `$10${v1}+${d1}$`;
        w = [`$${v1}+${d1}$`, `$${d1}${v1}$`, `$10${d1}+${v1}$`, `$10(${v1}+${d1})$`, `$100${v1}+${d1}$`];
        sol = `$10 \\times ${v1} + ${d1} = 10${v1}+${d1}$이다.`;
      } else if (m === 1) {
        q = `백의 자리 숫자가 $${d1}$, 십의 자리 숫자가 $${v1}$, 일의 자리 숫자가 $${v2}$인 세 자리 자연수`;
        ans = `$${d1 * 100}+10${v1}+${v2}$`;
        w = [`$${d1}+${v1}+${v2}$`, `$${d1 * 10}+10${v1}+${v2}$`, `$100${v1}+10${v2}+${d1}$`, `$${d1 * 100}+${v1}+10${v2}$`, `$${d1 * 100}+100${v1}+${v2}$`];
        sol = `$100 \\times ${d1} + 10 \\times ${v1} + ${v2} = ${d1 * 100}+10${v1}+${v2}$이다.`;
      } else if (m === 2) {
        const p = R.pick([10, 20, 25, 30, 40, 60, 70, 75, 80]);
        const f = H.frac(p, 100);
        q = `$${v1}$원의 $${p}\\%$ (원)`;
        ans = `$${f}${v1}$`;
        w = [`$${p}${v1}$`, `$\\frac{100}{${p}}${v1}$`, `$${v1}+${f}$`, `$\\frac{${v1}}{${p}}$`, `$${100 - p}${v1}$`];
        sol = `$${v1} \\times \\frac{${p}}{100} = ${f}${v1}$원이다.`;
        if (p === 10) { w[1] = `$\\frac{${v1}}{100}$`; w[3] = `$${v1}-${f}$`; }
      } else {
        const k = R.int(2, 9) * 10;
        const tot = k * 100;
        q = `$${tot}$원의 $${v1}\\%$ (원)`;
        ans = `$${k}${v1}$`;
        w = [`$${tot}${v1}$`, `$\\frac{${k}}{10}${v1}$`, `$\\frac{${v1}}{${k}}$`, `$${tot}-${k}${v1}$`, `$${k * 10}${v1}$`];
        sol = `$${tot} \\times \\frac{${v1}}{100} = ${k}${v1}$원이다.`;
      }
      const ch = H.choices(R, ans, w);
      return {
        question: `다음을 문자를 사용한 식으로 바르게 나타낸 것을 고르세요.\n${q}`,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  T.push({
    id: 'c2m1exprn080',
    gen(R) {
      const m = R.int(0, 3);
      const [v1, v2] = R.sample(['a', 'b', 'x', 'y'], 2).sort();
      const k = R.int(2, 12);
      let q, ans, w, sol;
      if (m === 0) {
        const [nm, n] = R.pick([['정삼각형', 3], ['정사각형', 4], ['정오각형', 5], ['정육각형', 6], ['정팔각형', 8]]);
        q = `한 변의 길이가 $${v1}$cm인 ${nm}의 둘레의 길이(cm)를 문자를 사용한 식으로 나타낸 것을 고르세요.`;
        ans = `$${n}${v1}$`;
        w = [`$${v1}^{${n}}$`, `$${n}+${v1}$`, `$${2 * n}${v1}$`, `$\\frac{${v1}}{${n}}$`, `$${n - 1}${v1}$`];
        sol = `한 변의 길이에 변의 개수 $${n}$을 곱하면 $${n}${v1}$cm이다.`;
      } else if (m === 1) {
        q = `가로의 길이가 $${v1}$cm, 세로의 길이가 $${k}$cm인 직사각형의 둘레의 길이(cm)를 문자를 사용한 식으로 나타낸 것을 고르세요.`;
        ans = `$2${v1}+${2 * k}$`;
        w = [`$${v1}+${k}$`, `$${k}${v1}$`, `$2${v1}+${k}$`, `$${v1}+${2 * k}$`, `$4${v1}+${2 * k}$`];
        sol = `$2 \\times (${v1} + ${k}) = 2${v1}+${2 * k}$(cm)이다.`;
      } else if (m === 2) {
        const c = R.int(1, 6) * 2;
        q = `밑변의 길이가 $${c}${v1}$cm, 높이가 $${v2}$cm인 삼각형의 넓이($\\text{cm}^{2}$)를 문자를 사용한 식으로 나타낸 것을 고르세요.`;
        ans = `$${c / 2}${v1}${v2}$`;
        w = [`$${c}${v1}${v2}$`, `$${2 * c}${v1}${v2}$`, `$${c / 2}(${v1}+${v2})$`, `$${c}${v1}+${v2}$`, `$\\frac{${v1}${v2}}{${c}}$`];
        sol = `$\\frac{1}{2} \\times ${c}${v1} \\times ${v2} = ${c / 2}${v1}${v2}$($\\text{cm}^{2}$)이다.`;
      } else {
        const h = R.int(2, 9) * 2;
        q = `윗변의 길이가 $${v1}$cm, 아랫변의 길이가 $${v2}$cm이고 높이가 $${h}$cm인 사다리꼴의 넓이($\\text{cm}^{2}$)를 문자를 사용한 식으로 나타낸 것을 고르세요.`;
        ans = `$${h / 2}(${v1}+${v2})$`;
        w = [`$${h}(${v1}+${v2})$`, `$${h / 2}${v1}${v2}$`, `$${h / 2}${v1}+${v2}$`, `$${v1}+${h / 2}${v2}$`, `$${2 * h}(${v1}+${v2})$`];
        sol = `$\\frac{1}{2} \\times (${v1}+${v2}) \\times ${h} = ${h / 2}(${v1}+${v2})$($\\text{cm}^{2}$)이다.`;
      }
      const ch = H.choices(R, ans, w);
      return {
        question: q,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  T.push({
    id: 'c1m1exprn081',
    gen(R) {
      const m = R.int(0, 3);
      const [v1, v2] = R.sample(['a', 'b', 'x', 'y'], 2);
      const n = R.int(3, 19);
      let q, ans, w, sol;
      if (m === 0) {
        const item = R.pick(['색종이', '공책', '사탕', '지우개']);
        q = `한 개에 $${v1}$원인 ${item} $${n}$개의 가격(원)`;
        ans = `$${n}${v1}$`;
        w = [`$\\frac{${v1}}{${n}}$`, `$${v1}+${n}$`, `$\\frac{${n}}{${v1}}$`, `$${v1}-${n}$`, `$${n * 10}${v1}$`];
        sol = `${item} $${n}$개의 가격은 $${v1} \\times ${n} = ${n}${v1}$원이다.`;
      } else if (m === 1) {
        const p1 = R.int(3, 9) * 100, p2 = R.int(10, 15) * 100;
        q = `$${p1}$원짜리 과자 $${v1}$봉지와 $${p2}$원짜리 음료수 $${v2}$개를 살 때 지불할 금액(원)`;
        ans = `$${p1}${v1}+${p2}${v2}$`;
        w = [`$${p1 + p2}(${v1}+${v2})$`, `$${p2}${v1}+${p1}${v2}$`, `$${p1}${v1}-${p2}${v2}$`, `$${p1 + p2}${v1}${v2}$`, `$${p1}+${p2}+${v1}+${v2}$`];
        sol = `지불할 금액은 $(${p1} \\times ${v1} + ${p2} \\times ${v2}) = ${p1}${v1}+${p2}${v2}$(원)이다.`;
      } else if (m === 2) {
        const k = R.int(2, 9) * 10, pr = k * 100;
        q = `정가가 $${pr}$원인 물건을 $${v1}\\%$ 할인하여 살 때, 지불할 금액(원)`;
        ans = `$${pr}-${k}${v1}$`;
        w = [`$${pr}+${k}${v1}$`, `$${k}${v1}$`, `$${pr}-${v1}$`, `$${pr}-${k * 10}${v1}$`, `$${k}${v1}-${pr}$`];
        sol = `할인 금액이 $${pr} \\times \\frac{${v1}}{100} = ${k}${v1}$원이므로 지불할 금액은 $(${pr}-${k}${v1})$원이다.`;
      } else {
        const pay = R.pick([5000, 10000, 20000, 50000]);
        q = `한 개에 $${v1}$원인 물건 $${n}$개를 사고 $${pay}$원을 냈을 때의 거스름돈(원)`;
        ans = `$${pay}-${n}${v1}$`;
        w = [`$${n}${v1}-${pay}$`, `$${pay}+${n}${v1}$`, `$${pay}-${v1}$`, `$\\frac{${pay}}{${n}}-${v1}$`, `$${pay - n}${v1}$`];
        sol = `거스름돈은 $(${pay} - ${n} \\times ${v1}) = ${pay}-${n}${v1}$(원)이다.`;
      }
      const ch = H.choices(R, ans, w);
      return {
        question: `다음을 문자를 사용한 식으로 바르게 나타낸 것을 고르세요.\n${q}`,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  T.push({
    id: 'c2m1exprn082',
    gen(R) {
      const m = R.int(0, 3);
      const [v1, v2] = R.sample(['a', 'b', 'x', 'y'], 2);
      let q, ans, w, sol;
      if (m === 0) {
        const sp = R.int(4, 18) * 5;
        q = `자동차가 시속 $${sp}$km로 $${v1}$시간 동안 달린 거리(km)를 문자를 사용한 식으로 나타낸 것을 고르세요.`;
        ans = `$${sp}${v1}$`;
        w = [`$\\frac{${sp}}{${v1}}$`, `$\\frac{${v1}}{${sp}}$`, `$${sp}+${v1}$`, `$${sp}-${v1}$`, `$${sp * 2}${v1}$`];
        sol = `$(\\text{거리}) = (\\text{속력}) \\times (\\text{시간})$이므로 $${sp}${v1}$km이다.`;
      } else if (m === 1) {
        const d = R.int(3, 15) * 100;
        q = `$${d}$m를 달리는 데 $${v1}$분이 걸렸을 때, 속력(분속 m)을 문자를 사용한 식으로 나타낸 것을 고르세요.`;
        ans = `$\\frac{${d}}{${v1}}$`;
        w = [`$${d}${v1}$`, `$\\frac{${v1}}{${d}}$`, `$${d}-${v1}$`, `$${d}+${v1}$`, `$\\frac{${d}}{60${v1}}$`];
        sol = `$(\\text{속력}) = \\frac{(\\text{거리})}{(\\text{시간})}$이므로 분속 $\\frac{${d}}{${v1}}$m이다.`;
      } else if (m === 2) {
        const sp = R.int(3, 12);
        q = `$${v1}$km의 거리를 시속 $${sp}$km로 걸었을 때 걸린 시간(시간)을 문자를 사용한 식으로 나타낸 것을 고르세요.`;
        ans = `$\\frac{${v1}}{${sp}}$`;
        w = [`$${sp}${v1}$`, `$\\frac{${sp}}{${v1}}$`, `$${v1}+${sp}$`, `$${v1}-${sp}$`, `$${sp}-${v1}$`];
        sol = `$(\\text{시간}) = \\frac{(\\text{거리})}{(\\text{속력})}$이므로 $\\frac{${v1}}{${sp}}$시간이다.`;
      } else {
        const d = R.int(2, 19) * 5;
        q = `$${d}$km의 거리를 시속 $${v1}$km로 달렸을 때 걸린 시간(시간)을 문자를 사용한 식으로 나타낸 것을 고르세요.`;
        ans = `$\\frac{${d}}{${v1}}$`;
        w = [`$${d}${v1}$`, `$\\frac{${v1}}{${d}}$`, `$${d}+${v1}$`, `$${d}-${v1}$`, `$\\frac{${d * 10}}{${v1}}$`];
        sol = `$(\\text{시간}) = \\frac{(\\text{거리})}{(\\text{속력})}$이므로 $\\frac{${d}}{${v1}}$시간이다.`;
      }
      const ch = H.choices(R, ans, w);
      return {
        question: q,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  T.push({
    id: 'c2m1exprn083',
    gen(R) {
      const m = R.int(0, 2);
      const v1 = R.pick(['a', 'b', 'x', 'y']);
      let q, ans, w, sol;
      if (m === 0) {
        const p = R.pick([5, 10, 15, 20, 25, 30, 40]);
        const g = H.gcd(p, 100), n = p / g, d = 100 / g;
        const cf = n === 1 ? `\\frac{${v1}}{${d}}` : `\\frac{${n}${v1}}{${d}}`;
        q = `농도가 $${p}\\%$인 소금물 $${v1}$g에 들어 있는 소금의 양(g)을 문자를 사용한 식으로 나타낸 것을 고르세요.`;
        ans = `$${cf}$`;
        w = [`$${p}${v1}$`, `$\\frac{${d}}{${n}}${v1}$`, `$\\frac{${v1}}{${p}}$`, `$\\frac{${p}${v1}}{10}$`, `$100${v1}$`];
        sol = `소금의 양은 $${v1} \\times \\frac{${p}}{100} = ${cf}$(g)이다.`;
        if (p === 10) { w[1] = `$\\frac{10}{${v1}}$`; w[2] = `$\\frac{${v1}}{100}$`; }
      } else if (m === 1) {
        const k = R.int(2, 12), tot = k * 100;
        q = `농도가 $${v1}\\%$인 소금물 $${tot}$g에 들어 있는 소금의 양(g)을 문자를 사용한 식으로 나타낸 것을 고르세요.`;
        ans = `$${k}${v1}$`;
        w = [`$\\frac{${v1}}{${k}}$`, `$${tot}${v1}$`, `$\\frac{${k}}{${v1}}$`, `$${k * 10}${v1}$`, `$${tot}+${v1}$`];
        sol = `소금의 양은 $${tot} \\times \\frac{${v1}}{100} = ${k}${v1}$(g)이다.`;
      } else {
        const k = R.int(2, 11), tot = k * 100;
        q = `소금 $${v1}$g이 녹아 있는 소금물 $${tot}$g의 농도($\\%$)를 문자를 사용한 식으로 나타낸 것을 고르세요.`;
        ans = `$\\frac{${v1}}{${k}}$`;
        w = [`$${k}${v1}$`, `$\\frac{${k}}{${v1}}$`, `$\\frac{${v1}}{${tot}}$`, `$${tot}${v1}$`, `$\\frac{100${v1}}{${k}}$`];
        sol = `농도는 $\\frac{${v1}}{${tot}} \\times 100 = \\frac{${v1}}{${k}}$($\\%$)이다.`;
      }
      const ch = H.choices(R, ans, w);
      return {
        question: q,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  return { unit: 'm1_expr', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m1exprn075", "c1m1exprn076", "c1m1exprn077", "c1m1exprn078", "c1m1exprn079", "c2m1exprn080", "c1m1exprn081", "c2m1exprn082", "c2m1exprn083"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

;

(function (REGISTER, H) {

(function (REGISTER0, H0) {
const J = (x, p) => { try { return H0.josa(x, p); } catch (e) { return p; } };
const H = Object.assign({}, H0, { josa: J, m: (x, p) => '$' + x + '$' + (p ? J(x, p) : '') });
const TX = (s) => typeof s !== 'string' ? s : s.replace(/\$\$/g, '$').replace(/\\[;,]/g, ' ').replace(/(건우|윤서|진수|병호|민호|시우|지수|연우|서아|윤아|수아|지호|준우|은서|예서|태호|민서|현우|재호|승우|지우|서우|민지)이(?=가|네|는|의)/g, '$1').replace(/ \/\/ /g, ' \\parallel ').replace(/\\therefore\s*/g, '').replace(/\\(max|min)/g, '\\mathrm{$1}');
const SP = (q) => typeof q !== 'string' ? q : q.split(String.fromCharCode(92,32)).join(' ').replace(new RegExp(String.fromCharCode(92,92)+'(times|div|le|ge|pm|angle|triangle)(?=[a-su-zA-Z0-9]{1}(?![a-z]))','g'), String.fromCharCode(92)+'$1 ');
const END = (q) => typeof q !== 'string' ? q : q.replace(/(나타내|써넣으|고치)세요/g, (m, v) => v === '써넣으' ? m : v === '고치' ? '고쳐 보세요' : '나타내어 보세요').replace(/푸세요/g, '풀어 보세요');
const REG = (g) => { const orig = g.make; const gd = H0.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = SP(END(TX(r.question))); r.solution = SP(r.solution); if (r.choices) r.choices = r.choices.map(SP); r.solution = TX(r.solution); if (r.choices) r.choices = r.choices.map(c => TX(typeof c === 'string' && !c.includes('$') && new RegExp(String.fromCharCode(92,92)+'(frac|sqrt|times|overline|angle|pi)').test(c) && !/[가-힣]/.test(c) ? '$' + c + '$' : c)); if (r.figure && /[0-9]\/[0-9]/.test(JSON.stringify(r.figure.input))) throw new Error('그림 슬래시 분수'); const I = r.figure && r.figure.input; if (I) { const same = (x, y) => x !== undefined && x === y; if ([...[].concat(I.dims || []), ...[].concat(I.ticks || []), ...[].concat(I.segments || [])].some(d => same(d.from, d.to) || same(d[0], d[1])) || [].concat(I.angles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2)) || [].concat(I.rightAngles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2))) throw new Error('점 이름 겹침'); const L = (I.pointLabels || []).map(x => typeof x === 'string' ? x : x.point); if (I.points && new Set(L).size !== L.length) throw new Error('점 이름 겹침'); } if (/undefined|NaN|\[object/.test(JSON.stringify(r))) throw new Error('값없음'); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER, H) {
REGISTER((function (H) {
  const T = [];
  T.push({ id:'c1m1exprn084', gen(R) {
    const mode = R.int(0, 3);
    if (mode === 0) {
      const v = R.pick(['x', 'a', 'b']);
      const x = R.nz(-8, 8), a = R.nz(-6, 6), b = R.nz(-15, 15);
      const expr = H.poly([[a, v], [b, '']]);
      const ans = a * x + b;
      return { question: `$${v}=${x}$일 때, 다음 식의 값을 구하세요.\n$${expr}$`, answer: ans, solution: `$${v}=${x}$${H.josa(x, '을를')} 대입하면 $${expr}=${a}\\times${H.par(x)}${H.sign(b)}=${ans}$이다.` };
    }
    if (mode === 1) {
      const v = R.pick(['a', 'x']);
      const x = R.nz(-5, 5), a = R.nz(-4, 4), b = R.int(-5, 5), c = R.int(-10, 10);
      const expr = H.poly([[a, v + '^{2}'], [b, v], [c, '']]);
      const ans = a * x * x + b * x + c;
      return { question: `$${v}=${x}$일 때, 다음 식의 값을 구하세요.\n$${expr}$`, answer: ans, solution: `$${v}=${x}$${H.josa(x, '을를')} 대입하면 $${expr}=${ans}$이다.` };
    }
    if (mode === 2) {
      const [v1, v2] = R.pick([['x', 'y'], ['a', 'b']]);
      const x = R.nz(-6, 6), y = R.nz(-6, 6), a = R.nz(-5, 5), b = R.nz(-5, 5);
      const sub = R.int(0, 1);
      const expr = sub ? H.poly([[a, v1], [b, v2]]) : H.poly([[a, v1 + '^{2}'], [b, v1 + v2]]);
      const ans = sub ? a * x + b * y : a * x * x + b * x * y;
      return { question: `$${v1}=${x}$, $${v2}=${y}$일 때, 다음 식의 값을 구하세요.\n$${expr}$`, answer: ans, solution: `$${v1}=${x}$, $${v2}=${y}$${H.josa(y, '을를')} 대입하면 $${expr}=${ans}$이다.` };
    }
    const v = R.pick(['x', 'a', 'b']);
    const d = R.nz(-6, 6), k = R.nz(-6, 6), c = R.int(-10, 10);
    const vTex = H.frac(1, d);
    const expr = `\\frac{${k}}{${v}}` + (c === 0 ? '' : H.sign(c));
    const ans = k * d + c;
    return { question: `$${v}=${vTex}$일 때, 다음 식의 값을 구하세요.\n$${expr}$`, answer: ans, solution: `$\\frac{${k}}{${v}}=${k}\\div ${v}$이므로 $${v}=${vTex}$${H.josa(vTex, '을를')} 대입하면 $${k}\\div${H.par(vTex)}${c === 0 ? '' : H.sign(c)}=${k}\\times${H.par(d)}${c === 0 ? '' : H.sign(c)}=${ans}$이다.` };
  } });

  T.push({ id:'c2m1exprn085', gen(R) {
    const mode = R.int(0, 2);
    if (mode === 0) {
      const t = R.pick([-25, -20, -15, -10, -5, 5, 10, 15, 20, 25, 30]);
      const base = R.pick([331, 330, 332]);
      const ans = base + 0.6 * t;
      return { question: `공기 중에서 소리의 빠르기는 기온이 $t^\\circ\\mathrm{C}$일 때 초속 $\\left(${base}+0.6t\\right)\\mathrm{m}$이다. 기온이 $${t}^\\circ\\mathrm{C}$일 때, 소리의 빠르기는 초속 몇 $\\mathrm{m}$인지 구하세요.`, answer: ans, solution: `$t=${t}$${H.josa(t, '을를')} $${base}+0.6t$에 대입하면 $${base}+0.6\\times${H.par(t)}=${ans}$이므로 초속 $${ans}\\mathrm{m}$이다.` };
    }
    if (mode === 1) {
      const t = R.int(1, 5);
      const v0 = R.int(t + 1, 10) * 5;
      const ans = v0 * t - 5 * t * t;
      return { question: `지면에서 초속 $${v0}\\mathrm{m}$의 속력으로 똑바로 위로 던져 올린 물체의 $t$초 후의 높이는 $\\left(${v0}t-5t^{2}\\right)\\mathrm{m}$이다. 이 물체의 $${t}$초 후의 높이는 몇 $\\mathrm{m}$인지 구하세요.`, answer: ans, solution: `$t=${t}$${H.josa(t, '을를')} $${v0}t-5t^{2}$에 대입하면 $${v0}\\times ${t}-5\\times ${t}^{2}=${v0 * t}-${5 * t * t}=${ans}$이므로 높이는 $${ans}\\mathrm{m}$이다.` };
    }
    const x = R.int(120, 180);
    const k = R.pick([100, 105]);
    const ans = (x - k) * 0.9;
    return { question: `키가 $x\\mathrm{cm}$인 사람의 표준 체중은 $0.9\\left(x-${k}\\right)\\mathrm{kg}$이다. 키가 $${x}\\mathrm{cm}$인 사람의 표준 체중은 몇 $\\mathrm{kg}$인지 구하세요.`, answer: ans, solution: `$x=${x}$${H.josa(x, '을를')} $0.9\\left(x-${k}\\right)$에 대입하면 $0.9\\times\\left(${x}-${k}\\right)=${ans}$이므로 표준 체중은 $${ans}\\mathrm{kg}$이다.` };
  } });

  T.push({ id:'c1m1exprn086', gen(R) {
    const mode = R.int(0, 3);
    if (mode === 0) {
      const a = R.nz(-7, 7), b = R.nz(-7, 7), c = R.nz(-12, 12);
      const deg = R.int(1, 2);
      const expr = deg === 2 ? H.poly([[a, 'x^{2}'], [b, 'x'], [c, '']]) : H.poly([[a, 'x'], [b, 'y'], [c, '']]);
      const ask = R.int(0, 2);
      if (ask === 0) return { question: `다음 다항식에서 상수항을 구하세요.\n$${expr}$`, answer: c, solution: `상수항은 수로만 이루어진 항이므로 $${c}$이다.` };
      if (ask === 1) return { question: `다음 다항식에서 $x$의 계수를 구하세요.\n$${expr}$`, answer: deg === 2 ? b : a, solution: `$x$의 계수는 $x$에 곱해진 수이므로 $${deg === 2 ? b : a}$이다.` };
      return { question: `다음 다항식에서 ${deg === 2 ? '$x^{2}$' : '$y$'}의 계수를 구하세요.\n$${expr}$`, answer: deg === 2 ? a : b, solution: `${deg === 2 ? '$x^{2}$' : '$y$'}의 계수는 $${deg === 2 ? a : b}$이다.` };
    }
    if (mode === 1) {
      const deg = R.int(1, 3), a = R.nz(-8, 8), b = R.int(-8, 8), c = R.nz(-8, 8);
      const v = R.pick(['x', 'a', 'y']);
      const terms = deg === 3 ? [[a, v + '^{3}'], [b, v], [c, '']] : deg === 2 ? [[a, v + '^{2}'], [b, v], [c, '']] : [[a, v], [c, '']];
      const expr = H.poly(terms);
      return { question: `다음 다항식의 차수를 구하세요.\n$${expr}$`, answer: deg, solution: `다항식 $${expr}$에서 차수가 가장 큰 항의 차수는 $${deg}$이므로 다항식의 차수는 $${deg}$이다.` };
    }
    if (mode === 2) {
      const a = R.nz(-8, 8), b = R.nz(-8, 8), c = R.nz(-9, 9);
      const expr = H.poly([[a, 'x'], [b, 'y'], [c, '']]);
      const ans = a + b + c;
      return { question: `다음 다항식에서 $x$의 계수, $y$의 계수, 상수항의 합을 구하세요.\n$${expr}$`, answer: ans, solution: `$x$의 계수는 $${a}$, $y$의 계수는 $${b}$, 상수항은 $${c}$이므로 그 합은 $${a}+${H.par(b)}+${H.par(c)}=${ans}$이다.` };
    }
    const d1 = R.pick([2, 3, 4, 5]), n1 = R.pick([-3, -2, -1, 1, 2, 3]);
    const d2 = R.pick([2, 3, 4, 5]), n2 = R.pick([-3, -1, 1, 3]);
    const c = R.nz(-8, 8);
    const expr = H.poly([[a = [n1, d1], 'x^{2}'], [[n2, d2], 'x'], [c, '']]);
    const ask = R.int(0, 1);
    const cor = ask === 0 ? H.frac(n1, d1) : H.frac(n2, d2);
    const w = [H.frac(-n1, d1), H.frac(n2, d2), H.frac(-n2, d2), H.frac(d1, n1), String(c), String(-c), H.frac(n1 + 1, d1), H.frac(n2 - 1, d2)].map(x => `$${x}$`);
    const ch = H.choices(R, `$${cor}$`, w);
    return { question: `다음 다항식에서 ${ask === 0 ? '$x^{2}$' : '$x$'}의 계수를 고르세요.\n$${expr}$`, choices: ch.choices, answer: ch.answer, solution: `다항식 $${expr}$에서 ${ask === 0 ? '$x^{2}$' : '$x$'}의 계수는 $${cor}$이다.` };
  } });

  T.push({ id:'c1m1exprn087', gen(R) {
    const v = R.pick(['x', 'y', 'a', 'b']);
    const a = R.nz(-7, 7), b = R.nz(-9, 9), d = R.int(2, 6), c = R.nz(-8, 8);
    const linPool = [
      H.poly([[a, v], [b, '']]),
      H.poly([[a, v]]),
      `\\frac{${v}}{${d}}${H.sign(b)}`,
      H.poly([[[1, d], v], [b, '']]),
      `0.${R.int(1, 9)}${v}${H.sign(b)}`
    ];
    const nonLinPool = [
      H.poly([[a, v + '^{2}'], [b, v], [c, '']]),
      `\\frac{${Math.abs(a)}}{${v}}${H.sign(b)}`,
      `${c}`,
      `0\\times ${v}${H.sign(b)}`,
      H.poly([[a, v + '^{2}'], [c, '']]),
      `${H.poly([[a, v], [b, '']])}=${c}`,
      `\\frac{${Math.abs(b)}}{${v}}`
    ];
    const askNot = R.int(0, 1);
    if (askNot === 0) {
      const cor = R.pick(linPool);
      const w = R.shuffle(nonLinPool).map(x => `$${x}$`);
      const ch = H.choices(R, `$${cor}$`, w);
      return { question: `다음 중 일차식인 것을 고르세요.`, choices: ch.choices, answer: ch.answer, solution: `다항식의 차수가 $1$인 식은 $${cor}$이다. 분모에 문자가 있는 식, 상수항만 있는 식, 이차식, 등식은 일차식이 아니다.` };
    }
    const cor = R.pick(nonLinPool);
    const w = [];
    for (let i = 1; i <= 8; i++) {
      w.push(`$${H.poly([[i * (i % 2 ? 1 : -1), v], [b + i, '']])}$`);
    }
    const ch = H.choices(R, `$${cor}$`, w);
    return { question: `다음 중 일차식이 아닌 것을 고르세요.`, choices: ch.choices, answer: ch.answer, solution: `$${cor}$${H.josa(cor, '은는')} 차수가 $1$인 다항식이 아니므로 일차식이 아니다.` };
  } });

  T.push({ id:'c1m1exprn088', gen(R) {
    const mode = R.int(0, 4);
    const v = R.pick(['x', 'y', 'a', 'b']);
    let qTex, c1, c2;
    if (mode === 0) {
      const a = R.nz(-9, 9), b = R.nz(-9, 9);
      const isDiv = R.int(0, 1);
      if (!isDiv) {
        c1 = a * b; c2 = 0;
        qTex = R.int(0, 1) ? `${H.par(a)}\\times ${H.par(H.poly([[b, v]]))}` : `${H.par(H.poly([[a, v]]))}\\times ${H.par(b)}`;
      } else {
        c1 = a; c2 = 0;
        const prod = a * b;
        qTex = `${H.par(H.poly([[prod, v]]))}\\div ${H.par(b)}`;
      }
    } else if (mode === 1) {
      const k = R.nz(-6, 6), a = R.nz(-6, 6), b = R.nz(-8, 8);
      c1 = k * a; c2 = k * b;
      const inner = H.poly([[a, v], [b, '']]);
      qTex = R.int(0, 1) ? `${k}\\left(${inner}\\right)` : `\\left(${inner}\\right)\\times ${H.par(k)}`;
    } else if (mode === 2) {
      const d = R.int(2, 6), n = R.pick([-5, -3, -2, -1, 1, 2, 3, 5]);
      if (H.gcd(n, d) !== 1) return this.gen(R);
      const m1 = R.nz(-4, 4), m2 = R.nz(-4, 4);
      const a = m1 * d, b = m2 * d;
      c1 = m1 * n; c2 = m2 * n;
      qTex = `${H.frac(n, d)}\\left(${H.poly([[a, v], [b, '']])}\\right)`;
    } else if (mode === 3) {
      const k = R.nz(-7, 7), m1 = R.nz(-5, 5), m2 = R.nz(-6, 6);
      c1 = m1; c2 = m2;
      qTex = `\\left(${H.poly([[m1 * k, v], [m2 * k, '']])}\\right)\\div ${H.par(k)}`;
    } else {
      const d = R.int(2, 6), n = R.pick([-3, -2, -1, 1, 2, 3]);
      if (H.gcd(n, d) !== 1) return this.gen(R);
      const m1 = R.nz(-4, 4), m2 = R.nz(-4, 4);
      const a = m1 * n, b = m2 * n;
      c1 = m1 * d; c2 = m2 * d;
      qTex = `\\left(${H.poly([[a, v], [b, '']])}\\right)\\div ${H.par(H.frac(n, d))}`;
    }
    const cor = H.poly([[c1, v], [c2, '']]);
    const w = [
      H.poly([[-c1, v], [c2, '']]),
      H.poly([[c1, v], [-c2, '']]),
      H.poly([[-c1, v], [-c2, '']]),
      H.poly([[c1 + 1, v], [c2, '']]),
      H.poly([[c1 - 1, v], [c2, '']]),
      H.poly([[c1, v], [c2 + 2, '']]),
      H.poly([[c1, v], [c2 - 2, '']]),
      H.poly([[c1 + 2, v], [c2 - 1, '']]),
      H.poly([[c1 - 2, v], [c2 + 1, '']])
    ].map(x => `$${x}$`);
    const ch = H.choices(R, `$${cor}$`, w);
    return { question: `다음 식을 간단히 한 것을 고르세요.\n$${qTex}$`, choices: ch.choices, answer: ch.answer, solution: `분배법칙을 이용하여 계산하면 $${qTex}=${cor}$이다.` };
  } });

  return { unit:'m1_expr', types:T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m1exprn084", "c1m1exprn086", "c1m1exprn087", "c1m1exprn088"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

;

(function (REGISTER, H) {

(function (REGISTER0, H0) {
const J = (x, p) => { try { return H0.josa(x, p); } catch (e) { return p; } };
const H = Object.assign({}, H0, { josa: J, m: (x, p) => '$' + x + '$' + (p ? J(x, p) : '') });
const TX = (s) => typeof s !== 'string' ? s : s.replace(/\$\$/g, '$').replace(/\\[;,]/g, ' ').replace(/(건우|윤서|진수|병호|민호|시우|지수|연우|서아|윤아|수아|지호|준우|은서|예서|태호|민서|현우|재호|승우|지우|서우|민지)이(?=가|네|는|의)/g, '$1').replace(/ \/\/ /g, ' \\parallel ').replace(/\\therefore\s*/g, '').replace(/\\(max|min)/g, '\\mathrm{$1}');
const SP = (q) => typeof q !== 'string' ? q : q.split(String.fromCharCode(92,32)).join(' ').replace(new RegExp(String.fromCharCode(92,92)+'(times|div|le|ge|pm|angle|triangle)(?=[a-su-zA-Z0-9]{1}(?![a-z]))','g'), String.fromCharCode(92)+'$1 ');
const END = (q) => typeof q !== 'string' ? q : q.replace(/(나타내|써넣으|고치)세요/g, (m, v) => v === '써넣으' ? m : v === '고치' ? '고쳐 보세요' : '나타내어 보세요').replace(/푸세요/g, '풀어 보세요');
const REG = (g) => { const orig = g.make; const gd = H0.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = SP(END(TX(r.question))); r.solution = SP(r.solution); if (r.choices) r.choices = r.choices.map(SP); r.solution = TX(r.solution); if (r.choices) r.choices = r.choices.map(c => TX(typeof c === 'string' && !c.includes('$') && new RegExp(String.fromCharCode(92,92)+'(frac|sqrt|times|overline|angle|pi)').test(c) && !/[가-힣]/.test(c) ? '$' + c + '$' : c)); if (r.figure && /[0-9]\/[0-9]/.test(JSON.stringify(r.figure.input))) throw new Error('그림 슬래시 분수'); const I = r.figure && r.figure.input; if (I) { const same = (x, y) => x !== undefined && x === y; if ([...[].concat(I.dims || []), ...[].concat(I.ticks || []), ...[].concat(I.segments || [])].some(d => same(d.from, d.to) || same(d[0], d[1])) || [].concat(I.angles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2)) || [].concat(I.rightAngles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2))) throw new Error('점 이름 겹침'); const L = (I.pointLabels || []).map(x => typeof x === 'string' ? x : x.point); if (I.points && new Set(L).size !== L.length) throw new Error('점 이름 겹침'); } if (/undefined|NaN|\[object/.test(JSON.stringify(r))) throw new Error('값없음'); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER, H) {
REGISTER((function (H) {
  const T = [];
  T.push({ id:'c1m1exprn089', gen(R) {
    const v = R.pick(['x', 'y', 'a', 'b']), w = v === 'x' ? 'y' : v === 'y' ? 'x' : v === 'a' ? 'b' : 'a';
    const c1 = R.nz(-12, 12), c2 = R.nz(-12, 12), c3 = R.nz(-12, 12), c4 = R.nz(-12, 12);
    const t1 = H.poly([[c1, v]]), t2 = H.poly([[c2, '']]), t3 = H.poly([[c3, v]]), t4 = H.poly([[c4, w]]);
    const mode = R.int(0, 2);
    if (mode === 0) {
      const expr = H.poly([[c1, v], [c2, ''], [c3, v]]);
      const ch = H.choices(R, `$${t1}$, $${t3}$`, [`$${t1}$, $${t2}$`, `$${t2}$, $${t3}$`, `$${t1}$, $${H.poly([[-c3, v]])}$`, `$${H.poly([[-c1, v]])}$, $${t2}$`, `$${t2}$, $${H.poly([[-c2, '']])}$`]);
      return { question:`다음 식에서 동류항끼리 바르게 짝 지은 것을 고르세요.\n$${expr}$`, choices:ch.choices, answer:ch.answer, solution:`문자와 차수가 각각 같은 항은 $${t1}$${H.josa(t1, '과와')} $${t3}$이다.` };
    } else if (mode === 1) {
      const expr = H.poly([[c1, v], [c4, w], [c3, v], [c2, '']]);
      const ch = H.choices(R, `$${t3}$`, [`$${t4}$`, `$${t2}$`, `$${H.poly([[-c3, v]])}$`, `$${H.poly([[c3, w]])}$`, `$${H.poly([[c1, w]])}$`]);
      return { question:`다음 식에서 ${H.m(t1, '과와')} 동류항인 것을 고르세요.\n$${expr}$`, choices:ch.choices, answer:ch.answer, solution:`$${expr}$에서 ${H.m(t1, '과와')} 문자와 차수가 같은 동류항은 $${t3}$이다.` };
    } else {
      const expr = H.poly([[c1, v], [c2, w], [c3, v], [c4, w]]);
      const askV = R.int(0, 1) === 0;
      const target = askV ? t1 : H.poly([[c2, w]]);
      const ans = askV ? t3 : t4;
      const ch = H.choices(R, `$${ans}$`, [`$${askV ? t4 : t3}$`, `$${askV ? H.poly([[c2, w]]) : t1}$`, `$${H.poly([[askV ? -c3 : -c4, askV ? v : w]])}$`, `$${H.poly([[askV ? c3 : c4, askV ? w : v]])}$`, `$${H.poly([[c1 + c3, v]])}$`]);
      return { question:`다음 식에서 ${H.m(target, '과와')} 동류항인 것을 고르세요.\n$${expr}$`, choices:ch.choices, answer:ch.answer, solution:`$${expr}$에서 ${H.m(target, '과와')} 문자와 차수가 같은 동류항은 $${ans}$이다.` };
    }
  } });
  T.push({ id:'c1m1exprn090', gen(R) {
    const v = R.pick(['x', 'a', 'y']);
    const mode = R.int(0, 3);
    let expr, ans, sol, wr;
    if (mode === 0) {
      const a = R.nz(-9, 9), b = R.nz(-9, 9), c = R.nz(-9, 9), d = R.nz(-9, 9);
      if (a + c === 0) return this.gen(R);
      expr = H.poly([[a, v], [b, ''], [c, v], [d, '']]);
      ans = H.poly([[a + c, v], [b + d, '']]);
      wr = [H.poly([[a - c, v], [b + d, '']]), H.poly([[a + c, v], [b - d, '']]), H.poly([[a - c, v], [b - d, '']]), H.poly([[a + c + 1, v], [b + d, '']]), H.poly([[a + c, v], [b + d + 2, '']])];
      sol = `$${expr}=${ans}$이다.`;
    } else if (mode === 1) {
      const a = R.nz(-8, 8), b = R.nz(-8, 8), c = R.nz(-8, 8), d = R.nz(-8, 8), pm = R.pick([1, -1]);
      if (a + pm * c === 0) return this.gen(R);
      const p1 = H.poly([[a, v], [b, '']]), p2 = H.poly([[c, v], [d, '']]);
      expr = `\\left(${p1}\\right)${pm > 0 ? '+' : '-'}\\left(${p2}\\right)`;
      ans = H.poly([[a + pm * c, v], [b + pm * d, '']]);
      wr = [H.poly([[a - pm * c, v], [b + pm * d, '']]), H.poly([[a + pm * c, v], [b - pm * d, '']]), H.poly([[a - pm * c, v], [b - pm * d, '']]), H.poly([[a + pm * c + 2, v], [b + pm * d, '']]), H.poly([[a + pm * c, v], [b + pm * d - 2, '']])];
      sol = `괄호를 풀고 동류항끼리 계산하면 $${expr}=${ans}$이다.`;
    } else if (mode === 2) {
      const k1 = R.pick([-4, -3, -2, 2, 3, 4]), k2 = R.pick([-4, -3, -2, -1, 1, 2, 3, 4]);
      const a = R.nz(-5, 5), b = R.nz(-6, 6), c = R.nz(-5, 5), d = R.nz(-6, 6);
      const A = k1 * a + k2 * c, B = k1 * b + k2 * d;
      if (A === 0) return this.gen(R);
      const p1 = H.poly([[a, v], [b, '']]), p2 = H.poly([[c, v], [d, '']]);
      const s2 = k2 === 1 ? `+\\left(${p2}\\right)` : k2 === -1 ? `-\\left(${p2}\\right)` : `${H.sign(k2)}\\left(${p2}\\right)`;
      expr = `${k1}\\left(${p1}\\right)${s2}`;
      ans = H.poly([[A, v], [B, '']]);
      wr = [H.poly([[A, v], [k1 * b - k2 * d, '']]), H.poly([[k1 * a - k2 * c, v], [B, '']]), H.poly([[A, v], [b + d, '']]), H.poly([[A + 2, v], [B, '']]), H.poly([[A, v], [B - 3, '']])];
      sol = `분배법칙으로 괄호를 풀면 $${expr}=${H.poly([[k1 * a, v], [k1 * b, ''], [k2 * c, v], [k2 * d, '']])}=${ans}$이다.`;
    } else {
      const d1 = R.pick([2, 3, 4, 5]), d2 = R.pick([2, 3, 4, 6]);
      if (d1 === d2) return this.gen(R);
      const n1 = R.nz(-5, 5), n2 = R.nz(-5, 5);
      if (n1 * d2 + n2 * d1 === 0) return this.gen(R);
      expr = H.poly([[[n1, d1], v], [[n2, d2], v]]);
      const num = n1 * d2 + n2 * d1, den = d1 * d2;
      ans = H.poly([[[num, den], v]]);
      wr = [H.poly([[[n1 * d2 - n2 * d1, den], v]]), H.poly([[[n1 + n2, d1 + d2], v]]), H.poly([[[num + 1, den], v]]), H.poly([[[num - 1, den], v]]), H.poly([[[num + 2, den], v]])];
      sol = `통분하여 계산하면 $${expr}=${ans}$이다.`;
    }
    const ch = H.choices(R, `$${ans}$`, wr.map(w => `$${w}$`));
    return { question:`다음 식을 간단히 하세요.\n$${expr}$`, choices:ch.choices, answer:ch.answer, solution:sol };
  } });
  T.push({ id:'c1m1exprn091', gen(R) {
    const v = R.pick(['x', 'a', 'y']);
    const [d1, d2] = R.pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7]]);
    const a = R.nz(-4, 4), b = R.nz(-5, 5), c = R.nz(-4, 4), d = R.nz(-5, 5), pm = R.pick([1, -1]);
    const L = d1 * d2, m1 = d2, m2 = d1;
    const A = m1 * a + pm * m2 * c, B = m1 * b + pm * m2 * d;
    if (A === 0 || B === 0) return this.gen(R);
    const p1 = H.poly([[a, v], [b, '']]), p2 = H.poly([[c, v], [d, '']]);
    const expr = `\\frac{${p1}}{${d1}}${pm > 0 ? '+' : '-'}\\frac{${p2}}{${d2}}`;
    const ans = H.poly([[[A, L], v], [[B, L], '']]);
    const wr = [
      H.poly([[[A, L], v], [[m1 * b - pm * m2 * d, L], '']]),
      H.poly([[[m1 * a - pm * m2 * c, L], v], [[B, L], '']]),
      H.poly([[[a + pm * c, L], v], [[b + pm * d, L], '']]),
      H.poly([[[A + 1, L], v], [[B, L], '']]),
      H.poly([[[A, L], v], [[B + 1, L], '']]),
      H.poly([[[A - 1, L], v], [[B - 1, L], '']])
    ];
    const ch = H.choices(R, `$${ans}$`, wr.map(w => `$${w}$`));
    return { question:`다음을 계산하세요.\n$${expr}$`, choices:ch.choices, answer:ch.answer, solution:`분모를 $${L}$${H.josa(L, '으로')} 통분하여 계산하면 $${expr}=\\frac{${m1}\\left(${p1}\\right)${pm > 0 ? '+' : '-'}${m2}\\left(${p2}\\right)}{${L}}=${ans}$이다.` };
  } });
  T.push({ id:'c2m1exprn092', gen(R) {
    const mode = R.int(0, 2);
    let expr, ans, wr, sol;
    if (mode === 0) {
      const a = R.nz(-5, 5), b = R.nz(-6, 6), k = R.pick([2, 3]), c = R.nz(-5, 5), d = R.nz(-5, 5), e = R.nz(-5, 5);
      const in1 = H.poly([[d, 'x'], [e, '']]);
      expr = `${H.poly([[a, 'x']])}+\\left[${b}-${k}\\lbrace ${H.poly([[c, 'x']])}-\\left(${in1}\\right)\\rbrace\\right]`;
      const A = a - k * (c - d), B = b + k * e;
      if (A === 0) return this.gen(R);
      ans = H.poly([[A, 'x'], [B, '']]);
      wr = [H.poly([[a - k * (c + d), 'x'], [b - k * e, '']]), H.poly([[A, 'x'], [b - k * e, '']]), H.poly([[a + k * (c - d), 'x'], [B, '']]), H.poly([[A + 2, 'x'], [B, '']]), H.poly([[A, 'x'], [B + 2, '']])];
      sol = `소괄호, 중괄호, 대괄호 순서로 풀면 $${expr}=${H.poly([[a, 'x']])}+\\left\\lbrace ${b}-${k}\\left(${H.poly([[c - d, 'x'], [-e, '']])}\\right)\\right\\rbrace=${ans}$이다.`;
    } else if (mode === 1) {
      const a = R.nz(-5, 5), b = R.nz(-6, 6), c = R.nz(-4, 4), d = R.nz(-5, 5), e = R.nz(-5, 5), f = R.nz(-5, 5), g = R.nz(-5, 5);
      const in1 = H.poly([[f, 'x'], [g, '']]);
      expr = `${H.poly([[a, 'x'], [b, '']])}-\\left[${H.poly([[c, 'x'], [d, '']])}-\\lbrace ${H.poly([[e, 'x']])}-\\left(${in1}\\right)\\rbrace\\right]`;
      const A = a - c + e - f, B = b - d - g;
      if (A === 0) return this.gen(R);
      ans = H.poly([[A, 'x'], [B, '']]);
      wr = [H.poly([[A, 'x'], [b - d + g, '']]), H.poly([[a - c - e + f, 'x'], [B, '']]), H.poly([[A + 1, 'x'], [B, '']]), H.poly([[A, 'x'], [B - 2, '']]), H.poly([[A - 2, 'x'], [B + 1, '']])];
      sol = `안쪽 괄호부터 차례로 풀어서 정리하면 $${ans}$이다.`;
    } else {
      const a = R.nz(-4, 4), b = R.nz(-4, 4), c = R.nz(-4, 4), d = R.nz(-4, 4), k1 = R.pick([2, 3, 4]), k2 = R.pick([-2, -1, 1, 2]);
      const p1 = H.poly([[1, 'x'], [-1, 'y']]), p2 = H.poly([[1, 'x'], [1, 'y']]);
      const s2 = k2 === 1 ? `+\\left(${p2}\\right)` : k2 === -1 ? `-\\left(${p2}\\right)` : `${H.sign(k2)}\\left(${p2}\\right)`;
      expr = `${H.poly([[a, 'x'], [b, 'y']])}-\\left[${H.poly([[c, 'x'], [d, 'y']])}-\\lbrace ${k1}\\left(${p1}\\right)${s2}\\rbrace\\right]`;
      const A = a - c + k1 + k2, B = b - d - k1 + k2;
      if (A === 0 && B === 0) return this.gen(R);
      ans = H.poly([[A, 'x'], [B, 'y']]);
      wr = [H.poly([[a - c - k1 - k2, 'x'], [B, 'y']]), H.poly([[A, 'x'], [b - d + k1 - k2, 'y']]), H.poly([[A + 2, 'x'], [B, 'y']]), H.poly([[A, 'x'], [B - 2, 'y']]), H.poly([[A - 1, 'x'], [B + 1, 'y']])];
      sol = `괄호를 안쪽부터 차례로 풀면 $${H.poly([[a, 'x'], [b, 'y']])}-\\left\\lbrace ${H.poly([[c, 'x'], [d, 'y']])}-\\left(${H.poly([[k1 + k2, 'x'], [-k1 + k2, 'y']])}\\right)\\right\\rbrace=${ans}$이다.`;
    }
    const ch = H.choices(R, `$${ans}$`, wr.map(w => `$${w}$`));
    return { question:`다음 식을 간단히 하세요.\n$${expr}$`, choices:ch.choices, answer:ch.answer, solution:sol };
  } });
  T.push({ id:'c1m1exprn093', gen(R) {
    const mode = R.int(0, 2);
    let expr, ans, sol;
    if (mode === 0) {
      const c2 = R.nz(-9, 9), c1 = R.nz(-8, 8), c0 = R.nz(-8, 8), d1 = R.nz(-5, 5);
      if (c1 + d1 === 0) return this.gen(R);
      const pm = R.pick([1, -1]);
      expr = `${H.poly([[c2, 'x^{2}'], [c1, 'x'], [c0, '']])}${pm > 0 ? '+a' : '-a'}x^{2}${H.sign(d1 === 1 ? 'x' : d1 === -1 ? '-x' : d1 + 'x')}`;
      ans = pm > 0 ? -c2 : c2;
      sol = `동류항끼리 모으면 $\\left(${c2}${pm > 0 ? '+a' : '-a'}\\right)x^{2}${H.sign(H.poly([[c1 + d1, 'x'], [c0, '']]))}$이고, $x$에 대한 일차식이 되려면 $x^{2}$의 계수가 $0$이어야 하므로 $a=${ans}$이다.`;
    } else if (mode === 1) {
      const k = R.pick([-4, -3, -2, 2, 3, 4]), m = R.nz(-4, 4), c1 = R.nz(-6, 6), c0 = R.nz(-8, 8);
      if (-k + c1 === 0) return this.gen(R);
      const pm = R.pick([1, -1]);
      expr = `${k}\\left(${H.poly([[m, 'x^{2}'], [-1, 'x']])}\\right)${pm > 0 ? '+a' : '-a'}x^{2}${H.sign(H.poly([[c1, 'x'], [c0, '']]))}`;
      ans = pm > 0 ? -k * m : k * m;
      sol = `식을 정리하면 $\\left(${k * m}${pm > 0 ? '+a' : '-a'}\\right)x^{2}${H.sign(H.poly([[-k + c1, 'x'], [c0, '']]))}$이고, $x^{2}$의 계수가 $0$이어야 하므로 $a=${ans}$이다.`;
    } else {
      const c2 = R.nz(-9, 9), c1 = R.nz(-7, 7), d2 = R.nz(-6, 6), c0 = R.nz(-8, 8);
      const pm = R.pick([1, -1]);
      expr = `${H.poly([[c2, 'x^{2}'], [c1, 'x']])}${pm > 0 ? '+a' : '-a'}x^{2}${H.sign(H.poly([[d2, 'x^{2}'], [c0, '']]))}`;
      ans = pm > 0 ? -(c2 + d2) : c2 + d2;
      sol = `$x^{2}$의 계수인 $${c2}${pm > 0 ? '+a' : '-a'}${H.sign(d2)}=0$이어야 하므로 $a=${ans}$이다.`;
    }
    return { question:`다음 다항식이 $x$에 대한 일차식이 되도록 하는 상수 $a$의 값을 구하세요.\n$${expr}$`, answer:ans, solution:sol };
  } });
  T.push({ id:'c1m1exprn094', gen(R) {
    const mode = R.int(0, 2);
    let q, ans, wr, sol;
    if (mode === 0) {
      const a1 = R.nz(-6, 6), b1 = R.nz(-8, 8), a2 = R.nz(-6, 6), b2 = R.nz(-8, 8);
      const k1 = R.nz(-4, 4), k2 = R.nz(-4, 4);
      const A = k1 * a1 + k2 * a2, B = k1 * b1 + k2 * b2;
      if (A === 0) return this.gen(R);
      const pA = H.poly([[a1, 'x'], [b1, '']]), pB = H.poly([[a2, 'x'], [b2, '']]), t = H.poly([[k1, 'A'], [k2, 'B']]);
      ans = H.poly([[A, 'x'], [B, '']]);
      wr = [H.poly([[k1 * a1 - k2 * a2, 'x'], [B, '']]), H.poly([[A, 'x'], [k1 * b1 - k2 * b2, '']]), H.poly([[A + 2, 'x'], [B, '']]), H.poly([[A, 'x'], [B - 2, '']]), H.poly([[A - 1, 'x'], [B + 3, '']])];
      q = `$A=${pA}$, $B=${pB}$일 때, ${H.m(t, '을를')} $x$를 사용한 식으로 나타낸 것을 고르세요.`;
      sol = `$${t}=${k1}\\left(${pA}\\right)${H.sign(k2)}\\left(${pB}\\right)=${ans}$이다.`;
    } else if (mode === 1) {
      const a1 = R.nz(-5, 5), b1 = R.nz(-5, 5), a2 = R.nz(-5, 5), b2 = R.nz(-5, 5);
      const k1 = R.nz(-3, 3), k2 = R.nz(-3, 3);
      const A = k1 * a1 + k2 * a2, B = k1 * b1 + k2 * b2;
      if (A === 0 && B === 0) return this.gen(R);
      const pA = H.poly([[a1, 'x'], [b1, 'y']]), pB = H.poly([[a2, 'x'], [b2, 'y']]), t = H.poly([[k1, 'A'], [k2, 'B']]);
      ans = H.poly([[A, 'x'], [B, 'y']]);
      wr = [H.poly([[k1 * a1 - k2 * a2, 'x'], [B, 'y']]), H.poly([[A, 'x'], [k1 * b1 - k2 * b2, 'y']]), H.poly([[A + 2, 'x'], [B, 'y']]), H.poly([[A, 'x'], [B - 2, 'y']]), H.poly([[A - 2, 'x'], [B + 1, 'y']])];
      q = `$A=${pA}$, $B=${pB}$일 때, ${H.m(t, '을를')} $x$, $y$를 사용한 식으로 나타낸 것을 고르세요.`;
      sol = `$${t}$에 $A$, $B$를 대입하여 정리하면 $${ans}$이다.`;
    } else {
      const a1 = R.nz(-4, 4), b1 = R.nz(-4, 4), a2 = R.nz(-4, 4), b2 = R.nz(-4, 4), a3 = R.nz(-4, 4), b3 = R.nz(-4, 4);
      const k2 = R.pick([-2, -1, 1, 2]), k3 = R.pick([-2, -1, 1, 2]);
      const A = a1 + k2 * a2 + k3 * a3, B = b1 + k2 * b2 + k3 * b3;
      if (A === 0 && B === 0) return this.gen(R);
      const pA = H.poly([[a1, 'x'], [b1, 'y']]), pB = H.poly([[a2, 'x'], [b2, 'y']]), pC = H.poly([[a3, 'x'], [b3, 'y']]);
      const t = H.poly([[1, 'A'], [k2, 'B'], [k3, 'C']]);
      ans = H.poly([[A, 'x'], [B, 'y']]);
      wr = [H.poly([[a1 - k2 * a2 + k3 * a3, 'x'], [B, 'y']]), H.poly([[A, 'x'], [b1 + k2 * b2 - k3 * b3, 'y']]), H.poly([[A + 2, 'x'], [B, 'y']]), H.poly([[A, 'x'], [B - 2, 'y']]), H.poly([[A - 1, 'x'], [B + 2, 'y']])];
      q = `$A=${pA}$, $B=${pB}$, $C=${pC}$일 때, ${H.m(t, '을를')} $x$, $y$를 사용한 식으로 나타낸 것을 고르세요.`;
      sol = `$${t}$에 $A$, $B$, $C$를 대입하여 계산하면 $${ans}$이다.`;
    }
    const ch = H.choices(R, `$${ans}$`, wr.map(w => `$${w}$`));
    return { question:q, choices:ch.choices, answer:ch.answer, solution:sol };
  } });
  T.push({ id:'c1m1exprn095', gen(R) {
    const v = R.pick(['x', 'a']);
    const mode = R.int(0, 2);
    const a1 = R.nz(-6, 6), b1 = R.nz(-8, 8), a2 = R.nz(-6, 6), b2 = R.nz(-8, 8);
    const p1 = H.poly([[a1, v], [b1, '']]), p2 = H.poly([[a2, v], [b2, '']]);
    let q, ans, wr, sol;
    if (mode === 0) {
      const k = R.pick([-3, -2, -1, 1, 2, 3]);
      const A = a2 - k * a1, B = b2 - k * b1;
      if (A === 0) return this.gen(R);
      ans = H.poly([[A, v], [B, '']]);
      const s = k === 1 ? `+\\left(${p1}\\right)` : k === -1 ? `-\\left(${p1}\\right)` : `${H.sign(k)}\\left(${p1}\\right)`;
      q = `다음 등식에서 $\\square$ 안에 알맞은 식을 고르세요.\n$\\square${s}=${p2}$`;
      wr = [H.poly([[a2 + k * a1, v], [b2 + k * b1, '']]), H.poly([[A, v], [b2 + k * b1, '']]), H.poly([[a2 + k * a1, v], [B, '']]), H.poly([[A + 2, v], [B, '']]), H.poly([[A, v], [B - 2, '']])];
      sol = `$\\square=\\left(${p2}\\right)${H.sign(-k)}\\left(${p1}\\right)=${ans}$이다.`;
    } else if (mode === 1) {
      const pm = R.pick([1, -1]);
      const A = pm > 0 ? a2 - a1 : a1 - a2, B = pm > 0 ? b2 - b1 : b1 - b2;
      if (A === 0) return this.gen(R);
      ans = H.poly([[A, v], [B, '']]);
      q = pm > 0 ? `$${p1}$에 $A$를 더했더니 ${H.m(p2, '이가')} 되었습니다. $A$를 고르세요.` : `$${p1}$에서 $A$를 뺐더니 ${H.m(p2, '이가')} 되었습니다. $A$를 고르세요.`;
      wr = [H.poly([[a1 + a2, v], [b1 + b2, '']]), H.poly([[-A, v], [-B, '']]), H.poly([[A, v], [-B, '']]), H.poly([[A + 2, v], [B, '']]), H.poly([[A, v], [B - 3, '']])];
      sol = pm > 0 ? `$A=\\left(${p2}\\right)-\\left(${p1}\\right)=${ans}$이다.` : `$A=\\left(${p1}\\right)-\\left(${p2}\\right)=${ans}$이다.`;
    } else {
      const pm = R.pick([1, -1]);
      const A = a2 - pm * a1, B = b2 - pm * b1;
      if (A === 0) return this.gen(R);
      ans = H.poly([[A, v], [B, '']]);
      q = `어떤 다항식${pm > 0 ? '에 ' + H.m(p1, '을를') + ' 더했더니' : '에서 ' + H.m(p1, '을를') + ' 뺐더니'} ${H.m(p2, '이가')} 되었습니다. 어떤 다항식을 고르세요.`;
      wr = [H.poly([[a2 + pm * a1, v], [b2 + pm * b1, '']]), H.poly([[A, v], [b2 + pm * b1, '']]), H.poly([[-A, v], [-B, '']]), H.poly([[A + 2, v], [B, '']]), H.poly([[A, v], [B - 2, '']])];
      sol = `구하는 다항식은 $\\left(${p2}\\right)${pm > 0 ? '-' : '+'}\\left(${p1}\\right)=${ans}$이다.`;
    }
    const ch = H.choices(R, `$${ans}$`, wr.map(w => `$${w}$`));
    return { question:q, choices:ch.choices, answer:ch.answer, solution:sol };
  } });
  return { unit:'m1_expr', types:T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m1exprn089", "c1m1exprn090", "c1m1exprn091", "c2m1exprn092", "c1m1exprn093", "c1m1exprn094", "c1m1exprn095"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

;

(function (REGISTER, H) {

(function (REGISTER0, H0) {
const J = (x, p) => { try { return H0.josa(x, p); } catch (e) { return p; } };
const H = Object.assign({}, H0, { josa: J, m: (x, p) => '$' + x + '$' + (p ? J(x, p) : '') });
const TX = (s) => typeof s !== 'string' ? s : s.replace(/\$\$/g, '$').replace(/\\[;,]/g, ' ').replace(/(건우|윤서|진수|병호|민호|시우|지수|연우|서아|윤아|수아|지호|준우|은서|예서|태호|민서|현우|재호|승우|지우|서우|민지)이(?=가|네|는|의)/g, '$1').replace(/ \/\/ /g, ' \\parallel ').replace(/\\therefore\s*/g, '').replace(/\\(max|min)/g, '\\mathrm{$1}');
const SP = (q) => typeof q !== 'string' ? q : q.split(String.fromCharCode(92,32)).join(' ').replace(new RegExp(String.fromCharCode(92,92)+'(times|div|le|ge|pm|angle|triangle)(?=[a-su-zA-Z0-9]{1}(?![a-z]))','g'), String.fromCharCode(92)+'$1 ');
const END = (q) => typeof q !== 'string' ? q : q.replace(/(나타내|써넣으|고치)세요/g, (m, v) => v === '써넣으' ? m : v === '고치' ? '고쳐 보세요' : '나타내어 보세요').replace(/푸세요/g, '풀어 보세요');
const REG = (g) => { const orig = g.make; const gd = H0.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = SP(END(TX(r.question))); r.solution = SP(r.solution); if (r.choices) r.choices = r.choices.map(SP); r.solution = TX(r.solution); if (r.choices) r.choices = r.choices.map(c => TX(typeof c === 'string' && !c.includes('$') && new RegExp(String.fromCharCode(92,92)+'(frac|sqrt|times|overline|angle|pi)').test(c) && !/[가-힣]/.test(c) ? '$' + c + '$' : c)); if (r.figure && /[0-9]\/[0-9]/.test(JSON.stringify(r.figure.input))) throw new Error('그림 슬래시 분수'); const I = r.figure && r.figure.input; if (I) { const same = (x, y) => x !== undefined && x === y; if ([...[].concat(I.dims || []), ...[].concat(I.ticks || []), ...[].concat(I.segments || [])].some(d => same(d.from, d.to) || same(d[0], d[1])) || [].concat(I.angles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2)) || [].concat(I.rightAngles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2))) throw new Error('점 이름 겹침'); const L = (I.pointLabels || []).map(x => typeof x === 'string' ? x : x.point); if (I.points && new Set(L).size !== L.length) throw new Error('점 이름 겹침'); } if (/undefined|NaN|\[object/.test(JSON.stringify(r))) throw new Error('값없음'); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER, H) {
REGISTER((function (H) {
  const T = [];

  T.push({
    id: 'c1m1expr01', gen(R) {
      const f = R.int(0, 3);
      let q, ans, w, sol;
      if (f === 0) {
        const c = R.pick([-9, -8, -7, -6, -5, -4, -3, -2, -1, 2, 3, 4, 5, 6, 7, 8, 9]);
        const n = R.int(2, 5);
        const v = R.pick(['a', 'x', 'y']);
        const vs = Array(n).fill(v);
        const pos = R.int(1, n - 1);
        vs.splice(pos, 0, c < 0 ? `(${c})` : String(c));
        q = vs.join(' \\times ');
        const cs = c === -1 ? '-' : String(c);
        ans = `$${cs}${v}^{${n}}$`;
        w = [`$${c}${v}$`, `$${n}${v}^{${Math.abs(c)}}$`, `$${cs}${n}${v}$`, `$${v}^{${n}}$`, `$-${Math.abs(c)}${v}^{${n - 1}}$`, `$${Math.abs(c)}${v}^{${n + 1}}$`, `$${c + 1}${v}^{${n}}$`];
        sol = `수는 문자 앞에 쓰고 같은 문자의 곱은 거듭제곱으로 나타내면 ${ans}이다.`;
      } else if (f === 1) {
        const a = R.pick([-7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]);
        const b = R.pick([-7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]);
        const op = R.pick(['+', '-']);
        const as = a < 0 ? `(${a})` : String(a);
        const bs = b < 0 ? `(${b})` : String(b);
        q = `${as} \\times x ${op} y \\times ${bs}`;
        const bEff = op === '+' ? b : -b;
        const p = H.poly([[a, 'x'], [bEff, 'y']]);
        ans = `$${p}$`;
        w = [
          `$${H.poly([[a, 'x'], [-bEff, 'y']])}$`,
          `$${H.poly([[a + bEff, 'xy']])}$`,
          `$${H.poly([[a * b, 'xy']])}$`,
          `$${H.poly([[bEff, 'x'], [a, 'y']])}$`,
          `$${H.poly([[-a, 'x'], [bEff, 'y']])}$`,
          `$${H.poly([[a + 1, 'x'], [bEff, 'y']])}$`
        ];
        sol = `곱셈 기호를 생략하여 나타내면 ${ans}이다.`;
      } else if (f === 2) {
        const a = R.int(2, 9), b = R.int(2, 9);
        const op = R.pick(['+', '-']);
        const v1 = R.pick(['a', 'x']), v2 = R.pick(['b', 'y']);
        q = `${v1} \\times ${a} ${op} ${b} \\div ${v2}`;
        ans = `$${a}${v1}${op}\\frac{${b}}{${v2}}$`;
        const rop = op === '+' ? '-' : '+';
        w = [
          `$\\frac{${a}${v1}${op}${b}}{${v2}}$`,
          `$${a}${v1}${rop}\\frac{${b}}{${v2}}$`,
          `$${a}${v1}${op}${b}${v2}$`,
          `$\\frac{${a}${v1}}{${v2}}${op}${b}$`,
          `$${a}${v1}${op}\\frac{${v2}}{${b}}$`,
          `$${b}${v1}${op}\\frac{${a}}{${v2}}$`
        ];
        sol = `$${v1} \\times ${a} = ${a}${v1}$이고 $${b} \\div ${v2} = \\frac{${b}}{${v2}}$이므로 ${ans}이다.`;
      } else {
        const k = R.int(2, 9);
        const op = R.pick(['+', '-']);
        const mode = R.int(0, 1);
        if (mode === 0) {
          q = `(x ${op} ${k}) \\div y`;
          ans = `$\\frac{x${op}${k}}{y}$`;
          w = [`$x${op}\\frac{${k}}{y}$`, `$\\frac{y}{x${op}${k}}$`, `$\\frac{x}{y}${op}${k}$`, `$(x${op}${k})y$`, `$\\frac{${k}x}{y}$`, `$\\frac{x${op === '+' ? '-' : '+'}${k}}{y}$`];
        } else {
          q = `${k} \\div (a ${op} b)`;
          ans = `$\\frac{${k}}{a${op}b}$`;
          w = [`$\\frac{a${op}b}{${k}}$`, `$\\frac{${k}}{a}${op}b$`, `$a${op}\\frac{${k}}{b}$`, `$${k}(a${op}b)$`, `$\\frac{${k}}{ab}$`, `$\\frac{${k}}{a${op === '+' ? '-' : '+'}b}$`];
        }
        sol = `나눗셈 기호를 생략하여 분수 꼴로 나타내면 ${ans}이다.`;
      }
      const ch = H.choices(R, ans, w);
      return { question: `다음 식을 곱셈 기호와 나눗셈 기호를 생략하여 나타낸 것을 고르세요.\n$${q}$`, choices: ch.choices, answer: ch.answer, solution: sol };
    }
  });

  T.push({
    id: 'c1m1expr02', gen(R) {
      const f = R.int(0, 2);
      const v = R.pick(['x', 'a']);
      let xTeX, expr, ans, sol;
      if (f === 0) {
        const x = R.nz(-8, 8);
        const a = R.nz(-7, 7), b = R.nz(-15, 15);
        xTeX = String(x);
        expr = H.poly([[a, v], [b, '']]);
        ans = a * x + b;
        sol = `${H.m(v + '=' + x, '을를')} $${expr}$에 대입하면 $${a === 1 ? '' : a === -1 ? '-' : a + ' \\times '}${H.par(x)}${H.sign(b)}=${ans}$이다.`;
      } else if (f === 1) {
        const x = R.nz(-6, 6);
        const a = R.nz(-5, 5), b = R.int(-10, 10);
        xTeX = String(x);
        expr = H.poly([[a, v + '^{2}'], [b, '']]);
        ans = a * x * x + b;
        sol = `${H.m(v + '=' + x, '을를')} $${expr}$에 대입하면 $${a === 1 ? '' : a === -1 ? '-' : a + ' \\times '}${H.par(x)}^{2}${b ? H.sign(b) : ''}=${ans}$이다.`;
      } else {
        const d = R.int(2, 6);
        const n = R.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].filter(t => H.gcd(Math.abs(t), d) === 1));
        const k = R.nz(-4, 4);
        const a = k * d;
        const b = R.nz(-12, 12);
        xTeX = H.frac(n, d);
        expr = H.poly([[b, ''], [a, v]]);
        ans = b + k * n;
        sol = `${H.m(v + '=' + xTeX, '을를')} $${expr}$에 대입하면 $${b}${H.sign(a)} \\times ${H.par(xTeX)}=${b}${H.sign(k * n)}=${ans}$이다.`;
      }
      return { question: `$${v}=${xTeX}$일 때, 다음 식의 값을 구하세요.\n$${expr}$`, answer: ans, solution: sol };
    }
  });

  T.push({
    id: 'c1m1expr03', gen(R) {
      const f = R.int(0, 2);
      let x = R.nz(-6, 6), y = R.nz(-6, 6);
      let expr, ans, sol;
      if (f === 0) {
        const a = R.nz(-6, 6), b = R.nz(-6, 6);
        expr = H.poly([[a, 'x'], [b, 'y']]);
        ans = a * x + b * y;
        sol = `$x=${x}$, ${H.m('y=' + y, '을를')} 대입하면 $${a * x}${H.sign(b * y)}=${ans}$이다.`;
      } else if (f === 1) {
        x = R.nz(-5, 5); y = R.nz(-5, 5);
        const a = R.nz(-4, 4), b = R.pick([-3, -2, -1, 1, 2, 3]);
        expr = H.poly([[a, 'x^{2}'], [b, 'xy']]);
        ans = a * x * x + b * x * y;
        sol = `$x=${x}$, ${H.m('y=' + y, '을를')} 대입하면 $${a * x * x}${H.sign(b * x * y)}=${ans}$이다.`;
      } else {
        x = R.nz(-4, 4); y = R.nz(-4, 4);
        const a = R.pick([-3, -2, -1, 1, 2, 3]), b = R.pick([-3, -2, -1, 1, 2, 3]);
        expr = H.poly([[a, 'x^{2}'], [b, 'y^{2}']]);
        ans = a * x * x + b * y * y;
        sol = `$x=${x}$, ${H.m('y=' + y, '을를')} 대입하면 $${a * x * x}${H.sign(b * y * y)}=${ans}$이다.`;
      }
      return { question: `$x=${x}$, $y=${y}$일 때, 다음 식의 값을 구하세요.\n$${expr}$`, answer: ans, solution: sol };
    }
  });

  T.push({
    id: 'c1m1expr04', gen(R) {
      const f = R.int(0, 2);
      if (f === 0) {
        const d = R.int(2, 9) * R.pick([-1, 1]);
        const k = R.int(2, 9);
        const c = R.int(-8, 8);
        const xTeX = H.frac(1, d);
        const expr = `\\frac{${k}}{x}${c ? H.sign(c) : ''}`;
        const ans = k * d + c;
        const sol = `$\\frac{${k}}{x} = ${k} \\div x = ${k} \\times ${H.par(d)} = ${k * d}$이므로 구하는 값은 $${ans}$이다.`;
        return { question: `$x=${xTeX}$일 때, 다음 식의 값을 구하세요.\n$${expr}$`, answer: ans, solution: sol };
      } else if (f === 1) {
        const d1 = R.int(2, 6) * R.pick([-1, 1]);
        const d2 = R.int(2, 6) * R.pick([-1, 1]);
        const a = R.int(2, 5), b = R.int(1, 5);
        const op = R.pick(['+', '-']);
        const xTeX = H.frac(1, d1), yTeX = H.frac(1, d2);
        const expr = `\\frac{${a}}{x}${op}\\frac{${b}}{y}`;
        const v1 = a * d1, v2 = b * d2;
        const ans = op === '+' ? v1 + v2 : v1 - v2;
        const sol = `$\\frac{${a}}{x}=${v1}$, $\\frac{${b}}{y}=${v2}$이므로 $${v1}${op}${H.par(v2)}=${ans}$이다.`;
        return { question: `$x=${xTeX}$, $y=${yTeX}$일 때, 다음 식의 값을 구하세요.\n$${expr}$`, answer: ans, solution: sol };
      } else {
        const n = R.pick([2, 3, 4]);
        const d = R.pick([3, 5, 7].filter(t => H.gcd(n, t) === 1)) * R.pick([-1, 1]);
        const m = R.int(1, 4);
        const a = m * n;
        const c = R.nz(-7, 7);
        const xTeX = H.frac(n, d);
        const expr = `\\frac{${a}}{x}${H.sign(c)}`;
        const ans = m * d + c;
        const sol = `$\\frac{${a}}{x} = ${a} \\div ${H.par(xTeX)} = ${m * d}$이므로 $${m * d}${H.sign(c)}=${ans}$이다.`;
        return { question: `$x=${xTeX}$일 때, 다음 식의 값을 구하세요.\n$${expr}$`, answer: ans, solution: sol };
      }
    }
  });

  T.push({
    id: 'c1m1expr05', gen(R) {
      const f = R.int(0, 2);
      if (f === 0) {
        const a = R.nz(-15, 15), b = R.nz(-15, 15), c = R.nz(-15, 15);
        const expr = H.poly([[a, 'x'], [b, 'y'], [c, '']]);
        const target = R.pick(['x', 'y', 'c']);
        const label = target === 'c' ? '상수항' : `$${target}$의 계수`;
        const ans = target === 'x' ? a : target === 'y' ? b : c;
        return {
          question: `다음 다항식에서 ${H.josa(label, '을를') === '을' ? label + '을' : label + '를'} 구하세요.\n$${expr}$`,
          answer: ans,
          solution: `다항식 $${expr}$에서 ${label}${H.josa(label, '은는')} $${ans}$이다.`
        };
      } else if (f === 1) {
        const deg = R.int(1, 4);
        const a = R.nz(-12, 12), b = R.int(-10, 10);
        const v = R.pick(['x', 'a']);
        const vp = deg === 1 ? v : `${v}^{${deg}}`;
        const expr = H.poly([[a, vp], [b, '']]);
        return {
          question: `다음 다항식의 차수를 구하세요.\n$${expr}$`,
          answer: deg,
          solution: `다항식 $${expr}$에서 차수가 가장 큰 항은 $${H.poly([[a, vp]])}$이므로 다항식의 차수는 $${deg}$이다.`
        };
      } else {
        const a = R.nz(-9, 9), b = R.nz(-9, 9), c = R.nz(-9, 9);
        const expr = H.poly([[a, 'x^{2}'], [b, 'x'], [c, '']]);
        const mode = R.int(0, 1);
        const ans = mode === 0 ? a + b : a + c;
        const desc = mode === 0 ? '$x^{2}$의 계수와 $x$의 계수의 합' : '$x^{2}$의 계수와 상수항의 합';
        return {
          question: `다음 다항식에서 ${desc}을 구하세요.\n$${expr}$`,
          answer: ans,
          solution: `$x^{2}$의 계수는 $${a}$, $x$의 계수는 $${b}$, 상수항은 $${c}$이므로 구하는 합은 $${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1expr06', gen(R) {
      const f = R.int(0, 2);
      let q, ca, cb;
      if (f === 0) {
        const k = R.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
        const a = R.nz(-7, 7), b = R.nz(-9, 9);
        const p = H.poly([[a, 'x'], [b, '']]);
        q = R.int(0, 1) ? `${k}\\left(${p}\\right)` : `\\left(${p}\\right) \\times ${H.par(k)}`;
        ca = k * a; cb = k * b;
      } else if (f === 1) {
        const k = R.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
        ca = R.nz(-7, 7); cb = R.nz(-9, 9);
        const p = H.poly([[ca * k, 'x'], [cb * k, '']]);
        q = `\\left(${p}\\right) \\div ${H.par(k)}`;
      } else {
        const n = R.pick([-5, -4, -3, -2, 2, 3, 4, 5]);
        const d = R.pick([2, 3, 4, 5, 6, 7].filter(t => H.gcd(Math.abs(n), t) === 1));
        const m1 = R.nz(-5, 5), m2 = R.nz(-5, 5);
        const a = m1 * n, b = m2 * n;
        ca = m1 * d; cb = m2 * d;
        const p = H.poly([[a, 'x'], [b, '']]);
        const fr = H.frac(n, d);
        q = `\\left(${p}\\right) \\div ${H.par(fr)}`;
      }
      const ansPoly = H.poly([[ca, 'x'], [cb, '']]);
      const ans = `$${ansPoly}$`;
      const w = [
        `$${H.poly([[ca, 'x'], [-cb, '']])}$`,
        `$${H.poly([[-ca, 'x'], [cb, '']])}$`,
        `$${H.poly([[-ca, 'x'], [-cb, '']])}$`,
        `$${H.poly([[ca + 1, 'x'], [cb, '']])}$`,
        `$${H.poly([[ca, 'x'], [cb + (cb > 0 ? 2 : -2), '']])}$`,
        `$${H.poly([[cb, 'x'], [ca, '']])}$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 간단히 하세요.\n$${q}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `분배법칙을 이용하여 계산하면 ${ans}이다.`
      };
    }
  });

  T.push({
    id: 'c1m1expr07', gen(R) {
      const f = R.int(0, 2);
      let q, ansPoly, w;
      if (f === 0) {
        let a1 = R.nz(-8, 8), b1 = R.nz(-8, 8), a2 = R.nz(-8, 8), b2 = R.nz(-8, 8);
        if (a1 + a2 === 0) a2 = a2 > 0 ? a2 + 1 : a2 - 1;
        if (b1 + b2 === 0) b2 = b2 > 0 ? b2 + 1 : b2 - 1;
        q = H.poly([[a1, 'x'], [b1, 'y'], [a2, 'x'], [b2, 'y']]);
        const ca = a1 + a2, cb = b1 + b2;
        ansPoly = H.poly([[ca, 'x'], [cb, 'y']]);
        w = [
          `$${H.poly([[ca, 'x'], [-cb, 'y']])}$`,
          `$${H.poly([[-ca, 'x'], [cb, 'y']])}$`,
          `$${H.poly([[a1 - a2 || 1, 'x'], [b1 - b2 || 1, 'y']])}$`,
          `$${H.poly([[ca + 2, 'x'], [cb, 'y']])}$`,
          `$${H.poly([[ca, 'x'], [cb - 2, 'y']])}$`,
          `$${H.poly([[cb, 'x'], [ca, 'y']])}$`
        ];
      } else if (f === 1) {
        const k1 = R.pick([-4, -3, -2, 2, 3, 4]), k2 = R.pick([-4, -3, -2, 2, 3, 4]);
        const a1 = R.nz(-5, 5), b1 = R.nz(-6, 6), a2 = R.nz(-5, 5), b2 = R.nz(-6, 6);
        const p1 = H.poly([[a1, 'x'], [b1, '']]), p2 = H.poly([[a2, 'x'], [b2, '']]);
        q = `${k1}\\left(${p1}\\right)${H.sign(k2)}\\left(${p2}\\right)`;
        const ca = k1 * a1 + k2 * a2, cb = k1 * b1 + k2 * b2;
        ansPoly = H.poly([[ca, 'x'], [cb, '']]);
        w = [
          `$${H.poly([[k1 * a1 - k2 * a2, 'x'], [k1 * b1 - k2 * b2, '']])}$`,
          `$${H.poly([[ca, 'x'], [k1 * b1 - k2 * b2, '']])}$`,
          `$${H.poly([[ca, 'x'], [-cb || 1, '']])}$`,
          `$${H.poly([[-ca || 1, 'x'], [cb, '']])}$`,
          `$${H.poly([[ca + 2, 'x'], [cb - 1, '']])}$`,
          `$${H.poly([[ca - 2, 'x'], [cb + 3, '']])}$`
        ];
      } else {
        const d1 = R.pick([2, 3, 4]), d2 = R.pick([2, 3, 5]);
        const m1 = R.int(1, 3), m2 = R.int(1, 3);
        const k1 = m1 * d1, k2 = m2 * d2 * R.pick([-1, 1]);
        const a1 = R.pick([-3, -1, 1, 3]), b1 = R.nz(-5, 5);
        const a2 = R.pick([-3, -1, 1, 2]), b2 = R.nz(-5, 5);
        const p1 = H.poly([[[a1, d1], 'x'], [b1, '']]);
        const p2 = H.poly([[[a2, d2], 'x'], [b2, '']]);
        q = `${k1}\\left(${p1}\\right)${H.sign(k2)}\\left(${p2}\\right)`;
        const ca = m1 * a1 + (k2 / d2) * a2, cb = k1 * b1 + k2 * b2;
        ansPoly = H.poly([[ca, 'x'], [cb, '']]);
        w = [
          `$${H.poly([[ca, 'x'], [k1 * b1 - k2 * b2, '']])}$`,
          `$${H.poly([[m1 * a1 - (k2 / d2) * a2, 'x'], [cb, '']])}$`,
          `$${H.poly([[ca + 1, 'x'], [cb, '']])}$`,
          `$${H.poly([[ca, 'x'], [-cb || 2, '']])}$`,
          `$${H.poly([[-ca || 2, 'x'], [cb, '']])}$`,
          `$${H.poly([[ca - 2, 'x'], [cb + 2, '']])}$`
        ];
      }
      const ans = `$${ansPoly}$`;
      const ch = H.choices(R, ans, w);
      return { question: `다음 식을 간단히 하세요.\n$${q}$`, choices: ch.choices, answer: ch.answer, solution: `괄호를 풀고 동류항끼리 모아서 계산하면 ${ans}이다.` };
    }
  });

  T.push({
    id: 'c1m1expr08', gen(R) {
      const pairs = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 3], [5, 2]];
      const [d1, d2] = R.pick(pairs);
      const D = d1 * d2;
      const a1 = R.int(1, 4), b1 = R.nz(-5, 5);
      const a2 = R.int(1, 4), b2 = R.nz(-5, 5);
      const op = R.pick(['+', '-']);
      const s = op === '+' ? 1 : -1;
      const p1 = H.poly([[a1, 'x'], [b1, '']]);
      const p2 = H.poly([[a2, 'x'], [b2, '']]);
      const q = `\\frac{${p1}}{${d1}} ${op} \\frac{${p2}}{${d2}}`;
      const ca = d2 * a1 + s * d1 * a2;
      const cb = d2 * b1 + s * d1 * b2;
      const fmt = (A, B) => `\\frac{${H.poly([[A, 'x'], [B, '']])}}{${D}}`;
      const ans = `$${fmt(ca, cb)}$`;
      const w = [
        `$${fmt(ca, d2 * b1 - s * d1 * b2)}$`,
        `$${fmt(d2 * a1 - s * d1 * a2, cb)}$`,
        `$${fmt(a1 + s * a2, b1 + s * b2)}$`,
        `$${fmt(ca + 1, cb)}$`,
        `$${fmt(ca, cb + (cb >= 0 ? 2 : -2))}$`,
        `$${fmt(-ca || 1, -cb || 1)}$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `다음을 계산하세요.\n$${q}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `분모의 최소공배수 ${H.m(D, '으로')} 통분하여 정리하면 ${ans}이다.`
      };
    }
  });

  T.push({
    id: 'c1m1expr09', gen(R) {
      const f = R.int(0, 1);
      let q, ca, cb;
      if (f === 0) {
        const a = R.nz(-4, 4), b = R.nz(-4, 4), c = R.nz(-4, 4), d = R.nz(-5, 5);
        const k = R.pick([-3, -2, 2, 3]);
        const pIn = H.poly([[c, 'x'], [d, '']]);
        q = `${H.poly([[a, 'x']])} - \\left\\lbrace ${H.poly([[b, 'x']])} + ${k}\\left(${pIn}\\right) \\right\\rbrace`;
        ca = a - b - k * c;
        cb = -k * d;
      } else {
        const a = R.nz(-4, 4), b = R.nz(-5, 5), c = R.nz(-4, 4), d = R.nz(-4, 4), e = R.nz(-5, 5);
        const pIn = H.poly([[d, 'x'], [e, '']]);
        q = `${H.poly([[a, 'x'], [b, '']])} - \\left[ ${H.poly([[c, 'x']])} - \\left\\lbrace x - \\left(${pIn}\\right) \\right\\rbrace \\right]`;
        ca = a - c + 1 - d;
        cb = b - e;
      }
      const ansPoly = H.poly([[ca, 'x'], [cb, '']]);
      const ans = `$${ansPoly}$`;
      const w = [
        `$${H.poly([[ca, 'x'], [-cb || 1, '']])}$`,
        `$${H.poly([[-ca || 1, 'x'], [cb, '']])}$`,
        `$${H.poly([[-ca || 2, 'x'], [-cb || 2, '']])}$`,
        `$${H.poly([[ca + 2, 'x'], [cb, '']])}$`,
        `$${H.poly([[ca - 2, 'x'], [cb + 1, '']])}$`,
        `$${H.poly([[ca + 1, 'x'], [cb - 2, '']])}$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 간단히 하세요.\n$${q}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `소괄호, 중괄호, 대괄호 순서로 풀어서 동류항끼리 정리하면 ${ans}이다.`
      };
    }
  });

  T.push({
    id: 'c1m1expr10', gen(R) {
      const f = R.int(0, 1);
      const a1 = R.nz(-5, 5), b1 = R.nz(-7, 7);
      const a2 = R.nz(-5, 5), b2 = R.nz(-7, 7);
      const k1 = R.pick([-3, -2, -1, 1, 2, 3]), k2 = R.pick([-4, -3, -2, -1, 1, 2, 3, 4]);
      const v2 = f === 0 ? '' : 'y';
      const A = H.poly([[a1, 'x'], [b1, v2]]);
      const B = H.poly([[a2, 'x'], [b2, v2]]);
      const exprAB = H.poly([[k1, 'A'], [k2, 'B']]);
      const ca = k1 * a1 + k2 * a2, cb = k1 * b1 + k2 * b2;
      const ansPoly = H.poly([[ca, 'x'], [cb, v2]]);
      const ans = `$${ansPoly}$`;
      const w = [
        `$${H.poly([[k1 * a1 - k2 * a2, 'x'], [k1 * b1 - k2 * b2, v2]])}$`,
        `$${H.poly([[ca, 'x'], [k1 * b1 - k2 * b2, v2]])}$`,
        `$${H.poly([[ca, 'x'], [-cb || 1, v2]])}$`,
        `$${H.poly([[-ca || 1, 'x'], [cb, v2]])}$`,
        `$${H.poly([[ca + 2, 'x'], [cb - 1, v2]])}$`,
        `$${H.poly([[ca - 2, 'x'], [cb + 2, v2]])}$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `$A=${A}$, $B=${B}$일 때, 다음 식을 간단히 하세요.\n$${exprAB}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$A$, $B$에 주어진 일차식을 대입하면 $${k1 === 1 ? '' : k1 === -1 ? '-' : k1}\\left(${A}\\right)${H.sign(k2 === 1 ? '+' : k2 === -1 ? '-' : k2)}\\left(${B}\\right)=${ansPoly}$이다.`
      };
    }
  });

  T.push({
    id: 'c2m1expr01', gen(R) {
      const f = R.int(0, 2);
      const c = R.int(2, 9);
      let q, ans, w, kind;
      if (f === 0) {
        const v1 = R.pick(['a', 'x']), v2 = R.pick(['b', 'y']);
        q = `${c}${v1}${v2}^{2}`;
        kind = '곱셈 기호';
        ans = `$${c} \\times ${v1} \\times ${v2} \\times ${v2}$`;
        w = [
          `$${c} \\times ${v1} \\times ${v1} \\times ${v2}$`,
          `$${c} \\times ${v1} \\times 2 \\times ${v2}$`,
          `$${c} + ${v1} \\times ${v2} \\times ${v2}$`,
          `$${c}${v1} \\times ${v2} \\times 2$`,
          `$${c} \\times (${v1} + ${v2} + ${v2})$`
        ];
      } else if (f === 1) {
        const v = R.pick(['a', 'x', 'y']);
        const n = R.int(2, 4);
        q = `${c}${v}^{${n}}`;
        kind = '곱셈 기호';
        ans = `$${c} \\times ${Array(n).fill(v).join(' \\times ')}$`;
        w = [
          `$${c} \\times ${v} \\times ${n}$`,
          `$${c} + ${Array(n).fill(v).join(' \\times ')}$`,
          `$${Array(n).fill(c + ' \\times ' + v).join(' \\times ')}$`,
          `$${c} \\times ${Array(n - 1).fill(v).join(' \\times ')}$`,
          `$${n} \\times ${Array(c > 4 ? 3 : c).fill(v).join(' \\times ')}$`
        ];
      } else {
        const v = R.pick(['a', 'b', 'x', 'y']);
        const neg = R.int(0, 1);
        q = `${neg ? '-' : ''}\\frac{${c}}{${v}}`;
        kind = '나눗셈 기호';
        ans = neg ? `$(-${c}) \\div ${v}$` : `$${c} \\div ${v}$`;
        w = [
          neg ? `$-${v} \\div ${c}$` : `$${v} \\div ${c}$`,
          neg ? `$(-${c}) \\times ${v}$` : `$${c} \\times ${v}$`,
          neg ? `$${c} \\div ${v}$` : `$(-${c}) \\div ${v}$`,
          `$${c} - ${v}$`,
          `$${v} - ${c}$`
        ];
      }
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 ${kind}를 사용하여 나타낸 것을 고르세요.\n$${q}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `생략된 ${kind}를 다시 쓰면 ${ans}이다.`
      };
    }
  });

  T.push({
    id: 'c2m1expr02', gen(R) {
      const a = R.nz(-9, 9), b = R.nz(-9, 9), c = R.int(2, 9);
      const f = R.int(0, 2);
      let ans;
      if (f === 0) ans = `$${H.poly([[a, 'x'], [b, '']])}$`;
      else if (f === 1) ans = `$\\frac{${H.poly([[a, 'x'], [b, '']])}}{${c}}$`;
      else ans = `$${H.poly([[[1, c], 'x'], [b, '']])}$`;
      const w = [
        `$${H.poly([[a, 'x^{2}'], [b, 'x'], [1, '']])}$`,
        `$\\frac{${c}}{x}${H.sign(b)}$`,
        `$${b}$`,
        `$0 \\times x ${H.sign(c)}$`,
        `$${H.poly([[a, 'x^{3}'], [b, '']])}$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 중 일차식인 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `차수가 $1$인 다항식은 ${ans}이다. 상수항만 있는 식, 차수가 $2$ 이상인 식, 분모에 문자가 있는 식은 일차식이 아니다.`
      };
    }
  });

  T.push({
    id: 'c2m1expr03', gen(R) {
      const f = R.int(0, 2);
      let q, coeff, sol;
      if (f === 0) {
        const d = R.int(2, 7);
        const k = R.nz(-6, 6);
        const n = R.pick([-1, 1]);
        const a = d * k;
        q = `\\left(${H.frac(n, d)}\\right) \\times ${H.par(a + 'x')}`;
        coeff = n * k;
        sol = `수와 수를 곱하면 $\\left(${H.frac(n, d)}\\right) \\times ${H.par(a)} = ${coeff}$이므로 $${H.poly([[coeff, 'x']])}$이다.`;
      } else if (f === 1) {
        let a = R.nz(-12, 12), b = R.nz(-12, 12);
        if (a + b === 0) b = b > 0 ? b + 1 : b - 1;
        q = `${H.poly([[a, 'x']])}${H.sign(b)}x`;
        coeff = a + b;
        sol = `분배법칙에 의하여 $(${a}${H.sign(b)})x = ${H.poly([[coeff, 'x']])}$이다.`;
      } else {
        let a = R.nz(-9, 9), b = R.nz(-9, 9), c = R.nz(-9, 9);
        if (a + b + c === 0) c = c > 0 ? c + 1 : c - 1;
        q = `${H.poly([[a, 'x']])}${H.sign(b)}x${H.sign(c)}x`;
        coeff = a + b + c;
        sol = `동류항의 계수끼리 계산하면 $(${a}${H.sign(b)}${H.sign(c)})x = ${H.poly([[coeff, 'x']])}$이다.`;
      }
      const ans = `$${H.poly([[coeff, 'x']])}$`;
      const w = [
        `$${H.poly([[-coeff, 'x']])}$`,
        `$${H.poly([[coeff + 2, 'x']])}$`,
        `$${H.poly([[coeff - 2, 'x']])}$`,
        `$${H.poly([[coeff + 4, 'x']])}$`,
        `$${coeff}$`,
        `$${H.poly([[coeff, 'x^{2}']])}$`
      ];
      const ch = H.choices(R, ans, w);
      return { question: `다음 식을 간단히 하세요.\n$${q}$`, choices: ch.choices, answer: ch.answer, solution: sol };
    }
  });

  T.push({
    id: 'c2m1expr04', gen(R) {
      const v1 = R.pick(['x', 'a']), v2 = v1 === 'x' ? 'y' : 'b';
      const c1 = R.int(2, 9) * R.pick([-1, 1]);
      let c2 = R.int(2, 9) * R.pick([-1, 1]);
      if (c2 === c1) c2 = -c2;
      const c3 = R.int(2, 9) * R.pick([-1, 1]);
      const c4 = R.nz(-9, 9);
      const t1 = H.poly([[c1, v1]]), t2 = H.poly([[c2, v1]]), t3 = H.poly([[c3, v2]]);
      const expr = `${t1}${H.sign(c4)}${t2.startsWith('-') ? t2 : '+' + t2}${t3.startsWith('-') ? t3 : '+' + t3}`;
      const ans = `$${t1}$${H.josa(t1, '과와')} $${t2}$`;
      const w = [
        `$${t1}$${H.josa(t1, '과와')} $${c4}$`,
        `$${t2}$${H.josa(t2, '과와')} $${c4}$`,
        `$${t1}$${H.josa(t1, '과와')} $${t3}$`,
        `$${t2}$${H.josa(t2, '과와')} $${t3}$`,
        `$${t3}$${H.josa(t3, '과와')} $${c4}$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 다항식에서 동류항끼리 바르게 짝지은 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `문자와 차수가 각각 같은 항이 동류항이므로 동류항은 ${ans}이다.`
      };
    }
  });

  return { unit: 'm1_expr', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m1expr01", "c1m1expr02", "c1m1expr03", "c1m1expr04", "c1m1expr05", "c1m1expr06", "c1m1expr07", "c1m1expr08", "c1m1expr09", "c1m1expr10", "c2m1expr01", "c2m1expr02", "c2m1expr03", "c2m1expr04"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

;

(function (REGISTER, H) {

(function (REGISTER0, H0) {
const J = (x, p) => { try { return H0.josa(x, p); } catch (e) { return p; } };
const H = Object.assign({}, H0, { josa: J, m: (x, p) => '$' + x + '$' + (p ? J(x, p) : '') });
const TX = (s) => typeof s !== 'string' ? s : s.replace(/\$\$/g, '$').replace(/\\[;,]/g, ' ').replace(/(건우|윤서|진수|병호|민호|시우|지수|연우|서아|윤아|수아|지호|준우|은서|예서|태호|민서|현우|재호|승우|지우|서우|민지)이(?=가|네|는|의)/g, '$1').replace(/ \/\/ /g, ' \\parallel ').replace(/\\therefore\s*/g, '').replace(/\\(max|min)/g, '\\mathrm{$1}');
const SP = (q) => typeof q !== 'string' ? q : q.split(String.fromCharCode(92,32)).join(' ').replace(new RegExp(String.fromCharCode(92,92)+'(times|div|le|ge|pm|angle|triangle)(?=[a-su-zA-Z0-9]{1}(?![a-z]))','g'), String.fromCharCode(92)+'$1 ');
const END = (q) => typeof q !== 'string' ? q : q.replace(/(나타내|써넣으|고치)세요/g, (m, v) => v === '써넣으' ? m : v === '고치' ? '고쳐 보세요' : '나타내어 보세요').replace(/푸세요/g, '풀어 보세요');
const REG = (g) => { const orig = g.make; const gd = H0.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = SP(END(TX(r.question))); r.solution = SP(r.solution); if (r.choices) r.choices = r.choices.map(SP); r.solution = TX(r.solution); if (r.choices) r.choices = r.choices.map(c => TX(typeof c === 'string' && !c.includes('$') && new RegExp(String.fromCharCode(92,92)+'(frac|sqrt|times|overline|angle|pi)').test(c) && !/[가-힣]/.test(c) ? '$' + c + '$' : c)); if (r.figure && /[0-9]\/[0-9]/.test(JSON.stringify(r.figure.input))) throw new Error('그림 슬래시 분수'); const I = r.figure && r.figure.input; if (I) { const same = (x, y) => x !== undefined && x === y; if ([...[].concat(I.dims || []), ...[].concat(I.ticks || []), ...[].concat(I.segments || [])].some(d => same(d.from, d.to) || same(d[0], d[1])) || [].concat(I.angles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2)) || [].concat(I.rightAngles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2))) throw new Error('점 이름 겹침'); const L = (I.pointLabels || []).map(x => typeof x === 'string' ? x : x.point); if (I.points && new Set(L).size !== L.length) throw new Error('점 이름 겹침'); } if (/undefined|NaN|\[object/.test(JSON.stringify(r))) throw new Error('값없음'); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER, H) {
REGISTER((function (H) {
  const T = [];

  T.push({
    id: 'h5expr01',
    gen(R) {
      const mode = R.int(0, 3);
      const vars = R.pick([['a', 'b', 'c'], ['x', 'y', 'z'], ['p', 'q', 'r'], ['m', 'n', 'k']]);
      const [v1, v2, v3] = vars;
      const k = R.int(2, 9);
      const m = R.int(2, 8);

      if (mode === 0) {
        const sub = R.int(0, 2);
        let corr, sol;
        if (sub === 0) {
          corr = `$${v1}\\div ${v2}\\times ${v3}=\\frac{${v1}${v3}}{${v2}}$`;
          sol = `$${v1}\\div ${v2}\\times ${v3}=${v1}\\times\\frac{1}{${v2}}\\times ${v3}=\\frac{${v1}${v3}}{${v2}}$`;
        } else if (sub === 1) {
          corr = `$${v1}\\times (-${k})\\times ${v1}=-${k}${v1}^{2}$`;
          sol = `수를 문자 앞에 쓰고 같은 문자의 곱은 거듭제곱으로 나타내므로 $${v1}\\times (-${k})\\times ${v1}=-${k}${v1}^{2}$`;
        } else {
          corr = `$(${v1}+${v2})\\div ${k}=\\frac{${v1}+${v2}}{${k}}$`;
          sol = `나눗셈 기호를 생략하여 분수 꼴로 나타내면 $(${v1}+${v2})\\div ${k}=\\frac{${v1}+${v2}}{${k}}$`;
        }
        const w1 = `$${v1}\\div ${v2}\\div ${v3}=\\frac{${v1}${v3}}{${v2}}$`;
        const w2 = `$${v1}\\times (-1)\\times ${v2}=-1${v1}${v2}$`;
        const w3 = `$${v1}\\times ${k}-${v2}\\div ${m}=\\frac{${k}${v1}-${v2}}{${m}}$`;
        const w4 = `$${v1}\\div (${v2}\\times ${v3})=\\frac{${v1}${v2}}{${v3}}$`;
        const w5 = `$0.1\\times ${v1}=0.${v1}$`;
        const ch = H.choices(R, corr, [w1, w2, w3, w4, w5]);
        return {
          question: `다음 중 곱셈 기호 $\\times$와 나눗셈 기호 $\\div$를 생략하여 나타낸 식이 옳은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${sol}이므로 옳은 것은 ${corr}이다.`
        };
      } else if (mode === 1) {
        const target = `$\\frac{${v1}}{${v2}${v3}}$`;
        const corr = R.pick([
          `$${v1}\\div ${v2}\\times ${v3}$`,
          `$${v1}\\div (${v2}\\div ${v3})$`,
          `$${v1}\\times ${v3}\\div ${v2}$`
        ]);
        const w1 = `$${v1}\\div ${v2}\\div ${v3}$`;
        const w2 = `$${v1}\\div (${v2}\\times ${v3})$`;
        const w3 = `$${v1}\\times \\frac{1}{${v2}}\\div ${v3}$`;
        const w4 = `$(${v1}\\div ${v2})\\div ${v3}$`;
        const ch = H.choices(R, corr, [w1, w2, w3, w4]);
        return {
          question: `다음 중 기호 $\\times$, $\\div$를 생략하여 나타내었을 때 나머지 넷과 다른 하나를 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${corr}를 간단히 하면 $\\frac{${v1}${v3}}{${v2}}$이고, 나머지 넷은 모두 ${target}이다.`
        };
      } else if (mode === 2) {
        const target = `$\\frac{${v1}${v3}}{${v2}}$`;
        const corr = R.pick([
          `$${v1}\\div ${v2}\\div ${v3}$`,
          `$${v1}\\div (${v2}\\times ${v3})$`
        ]);
        const w1 = `$${v1}\\div ${v2}\\times ${v3}$`;
        const w2 = `$${v1}\\times ${v3}\\div ${v2}$`;
        const w3 = `$${v1}\\div (${v2}\\div ${v3})$`;
        const w4 = `$(${v1}\\times ${v3})\\div ${v2}$`;
        const ch = H.choices(R, corr, [w1, w2, w3, w4]);
        return {
          question: `다음 중 기호 $\\times$, $\\div$를 생략하여 나타내었을 때 ${target}${H.josa(target, '과와')} 같지 않은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${corr}를 간단히 하면 $\\frac{${v1}}{${v2}${v3}}$이고, 나머지 넷은 모두 ${target}이다.`
        };
      } else {
        const e1 = R.int(2, 4);
        const e2 = R.int(1, 3);
        const ans = k + e1 + e2;
        const v1List = Array(e1).fill(v1).join('\\times ');
        const v2List = Array(e2).fill(v2).join('\\times ');
        return {
          question: `식 $(-1)\\times ${k}\\times ${v1List}\\times ${v2List}$에서 곱셈 기호 $\\times$를 생략하면 $A${v1}^{B}${v2}^{C}$일 때, $B+C-A$의 값을 구하세요. (단, $A$, $B$, $C$는 상수)`,
          answer: ans,
          solution: `주어진 식의 곱셈 기호를 생략하면 $-${k}${v1}^{${e1}}${e2 === 1 ? v2 : v2 + '^{' + e2 + '}'}$이므로 $A=-${k}$, $B=${e1}$, $C=${e2}$이다. 따라서 $B+C-A=${e1}+${e2}-(-${k})=${ans}$이다.`
        };
      }
    }
  });

  return {
    unit: 'm1_expr',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h5expr01"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

;

(function (REGISTER, H) {

(function (REGISTER0, H0) {
const J = (x, p) => { try { return H0.josa(x, p); } catch (e) { return p; } };
const H = Object.assign({}, H0, { josa: J, m: (x, p) => '$' + x + '$' + (p ? J(x, p) : '') });
const TX = (s) => typeof s !== 'string' ? s : s.replace(/\$\$/g, '$').replace(/\\[;,]/g, ' ').replace(/(건우|윤서|진수|병호|민호|시우|지수|연우|서아|윤아|수아|지호|준우|은서|예서|태호|민서|현우|재호|승우|지우|서우|민지)이(?=가|네|는|의)/g, '$1').replace(/ \/\/ /g, ' \\parallel ').replace(/\\therefore\s*/g, '').replace(/\\(max|min)/g, '\\mathrm{$1}');
const REG = (g) => { const orig = g.make; const gd = H0.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = TX(r.question); r.solution = TX(r.solution); if (r.choices) r.choices = r.choices.map(TX); if (r.figure && /[0-9]\/[0-9]/.test(JSON.stringify(r.figure.input))) throw new Error('그림 슬래시 분수'); if (/undefined|NaN|\[object/.test(JSON.stringify(r))) throw new Error('값없음'); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER, H) {
REGISTER((function (H) {
  const T = [];
  const SC_EXPR = [
    ['salt','소금물','소금',[100,800],[5,25]],['sugar','설탕물','설탕',[100,600],[5,30]],['honey','꿀물','꿀',[100,500],[10,25]],
    ['starch','녹말물','녹말가루',[200,700],[5,20]],['syrup','시럽물','시럽',[100,500],[10,30]],['lemon','레몬수','레몬즙',[200,600],[5,15]],
    ['vinegar','식초물','식초',[100,400],[5,20]],['cocoa','코코아','코코아가루',[100,400],[10,25]],['plum','매실차','매실청',[100,500],[10,25]],
    ['ginger','생강차','생강청',[100,400],[5,20]],
    ['sound','소리의 빠르기','기온','^{\\circ}\\text{C}','초속','m',331,0.6,[-20,30]],
    ['throw','위로 던져 올린 공의 높이','시간','초','','m',30,-5,[1,5]],
    ['candle','양초의 남은 길이','시간','분','','cm',25,-0.5,[4,30]],
    ['water','물통의 물의 높이','시간','분','','cm',15,2,[2,15]],
    ['temp','산의 기온','높이','km','^{\\circ}\\text{C}','',20,-6,[1,3]],
    ['spring','용수철의 길이','추의 무게','g','','cm',10,0.5,[2,20]],
    ['train','기차의 이동 거리','시간','시간','','km',0,80,[1,5]],
    ['taxi','택시 요금','이동 거리','km','','원',4000,1000,[2,15]],
    ['point','적립 포인트','구매 횟수','회','','점',500,200,[2,10]],
    ['battery','배터리 잔량','사용 시간','시간','','%',100,-12,[1,7]],
    ['note','공책','권','원',[1000,2500],[2,8]],['pen','볼펜','자루','원',[600,1500],[3,9]],['apple','사과','개','원',[1000,2000],[3,8]],
    ['grape','포도','송이','원',[3000,6000],[2,6]],['candy','사탕','개','원',[200,500],[5,15]],['bread','빵','개','원',[1200,2500],[2,7]],
    ['milk','우유','팩','원',[1000,1800],[3,8]],['bag','가방','개','원',[10000,30000],[10,30]],['pencil','연필','다스','원',[3000,6000],[2,5]],
    ['ticket','입장권','장','원',[2000,5000],[2,8]]
  ];


  ;


  ;


  ;


  ;


  ;


  ;


  ;


  ;


  ;


  ;


  T.push({
    id: 'exprx11', gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const k = R.int(2, 9);
        const corr = `$a\\div b\\times c=\\frac{ac}{b}$`;
        const w1 = `$a\\div b\\div c=\\frac{ac}{b}$`;
        const w2 = `$a\\times (-1)\\times a=-1a^{2}$`;
        const w3 = `$x\\times ${k}-y\\div 2=\\frac{${k}x-y}{2}$`;
        const w4 = `$a\\div (b\\times c)=\\frac{ab}{c}$`;
        const ch = H.choices(R, corr, [w1, w2, w3, w4]);
        return {
          question: `다음 중 곱셈 기호 $\\times$와 나눗셈 기호 $\\div$를 생략하여 나타낸 식이 옳은 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `나눗셈은 역수의 곱셈으로 바꾸어 앞에서부터 차례로 계산하므로 $a\\div b\\times c=a\\times\\frac{1}{b}\\times c=\\frac{ac}{b}$이다.`
        };
      }
      const c = R.int(2, 8);
      const target = `$\\frac{a}{bc}$`;
      const corr = `$a\\div b\\times c$`;
      const w1 = `$a\\div b\\div c$`;
      const w2 = `$a\\div (b\\times c)$`;
      const w3 = `$a\\times \\frac{1}{b}\\div c$`;
      const w4 = `$(a\\div b)\\div c$`;
      const ch = H.choices(R, corr, [w1, w2, w3, w4]);
      return {
        question: `다음 중 기호 $\\times$, $\\div$를 생략하여 나타내었을 때 나머지 넷과 다른 하나를 고르세요.`,
        choices: ch.choices, answer: ch.answer,
        solution: `${corr}는 $\\frac{ac}{b}$이고, 나머지 넷은 모두 ${target}이다.`
      };
    }
  });


  T.push({
    id: 'exprx12', gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {

        const n = R.pick([2, 3, 4, 5]), m = R.pick([3, 4, 5, 7]);
        if (H.gcd(n, m) > 1) return this.gen(R);
        const q1 = R.nz(-5, 5), q2 = R.nz(-5, 5);
        const a = q1 * n, b = q2 * n;
        const s = R.pick([-1, 1]);
        const cx = s * q1 * m, cc = s * q2 * m;
        const divTex = `${s < 0 ? '-' : ''}\\frac{${n}}{${m}}`;
        return {
          question: `$(${H.poly([[a,'x'],[b,'']])})\\div ${H.par(divTex)}$을 계산하였을 때, $x$의 계수와 상수항의 합을 구하세요.`,
          answer: cx + cc,
          solution: `나눗셈을 역수의 곱셈으로 바꾸면 $(${H.poly([[a,'x'],[b,'']])})\\times ${H.par(`${s<0?'-':''}\\frac{${m}}{${n}}`)}=${H.poly([[cx,'x'],[cc,'']])}$이다. 따라서 $x$의 계수는 $${cx}$, 상수항은 $${cc}$이므로 합은 $${cx+cc}$이다.`
        };
      }

      const L1 = R.pick([6, 8, 12]), L2 = R.pick([6, 9, 15]);
      const p1 = R.nz(-4, 4), q1 = R.nz(-4, 4), p2 = R.nz(-4, 4), q2 = R.nz(-4, 4);

      const g1 = H.gcd(p1, L1), g2 = H.gcd(q1, L1), g3 = H.gcd(p2, L2), g4 = H.gcd(q2, L2);
      if (g1 === L1 || g2 === L1 || g3 === L2 || g4 === L2) return this.gen(R);
      const t1 = `${H.frac(p1, L1)}x${H.sign(H.frac(q1, L1))}`;
      const t2 = `${H.frac(p2, L2)}x${H.sign(H.frac(q2, L2))}`;
      const cx = p1 - p2, cc = q1 - q2;
      return {
        question: `$${L1}\\left(${t1}\\right)-${L2}\\left(${t2}\\right)$을 간단히 하였을 때, $x$의 계수를 $a$, 상수항을 $b$라 하자. $a-b$의 값을 구하세요.`,
        answer: cx - cc,
        solution: `분배법칙을 이용하여 괄호를 풀면 $(${H.poly([[p1,'x'],[q1,'']])})-(${H.poly([[p2,'x'],[q2,'']])})=${H.poly([[cx,'x'],[cc,'']])}$이다. 따라서 $a=${cx}$, $b=${cc}$이므로 $a-b=${cx-cc}$이다.`
      };
    }
  });


  T.push({
    id: 'exprx13', gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const a = R.nz(-8, 8), b = R.nz(-8, 8), c = R.nz(-9, 9);
        const deg = R.pick([2, 3]);
        const polyTex = H.poly([[a,`x^{${deg}}`],[b,'y'],[c,'']]);
        return {
          question: `다항식 $${polyTex}$의 차수를 $A$, $y$의 계수를 $B$, 상수항을 $C$라 할 때, $A+B+C$의 값을 구하세요.`,
          answer: deg + b + c,
          solution: `차수가 가장 큰 항은 $${H.poly([[a,`x^{${deg}}`]])}$이므로 다항식의 차수 $A=${deg}$이고, $y$의 계수 $B=${b}$, 상수항 $C=${c}$이다. 따라서 $A+B+C=${deg+b+c}$이다.`
        };
      }
      const a = R.int(2, 7), b = R.nz(-8, 8), c = R.int(2, 6);
      const corr = R.pick([`$\\frac{${a}x${H.sign(b)}}{${c}}$`, `$-\\frac{y}{${c}}${H.sign(b)}$`, `$${a}x${H.sign(b)}$`]);
      const w1 = `$\\frac{${a}}{x}${H.sign(b)}$`;
      const w2 = `$-x^{2}+${a}x${H.sign(b)}$`;
      const w3 = `$${b}$`;
      const w4 = `$0\\times x${H.sign(b)}$`;
      const ch = H.choices(R, corr, [w1, w2, w3, w4]);
      return {
        question: `다음 식 중 일차식인 것을 고르세요.`,
        choices: ch.choices, answer: ch.answer,
        solution: `분모에 문자가 있는 식은 다항식이 아니고, 상수항만 있는 식은 차수가 $0$이다. 따라서 차수가 $1$인 다항식(일차식)은 ${corr}이다.`
      };
    }
  });


  T.push({
    id: 'exprx14', gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const a = R.int(2, 7), b = R.int(2, 7), c = R.int(2, 6);
        const corr = `$-${a}x$와 $\\frac{x}{${c}}$`;
        const w1 = `$${a}x$와 $${a}y$`;
        const w2 = `$${b}x^{2}$과 $-${b}x$`;
        const w3 = `$${a}x$와 $\\frac{${a}}{x}$`;
        const w4 = `$xy$와 $${c}x$`;
        const ch = H.choices(R, corr, [w1, w2, w3, w4]);
        return {
          question: `다음 중 동류항끼리 바르게 짝지어진 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `문자와 차수가 각각 같은 항이 동류항이므로 동류항끼리 짝지어진 것은 ${corr}이다.`
        };
      }
      const a1 = R.nz(-7, 7), a2 = R.nz(-7, 7), b1 = R.nz(-7, 7), b2 = R.nz(-7, 7);
      if (a1 + a2 === 0 || b1 + b2 === 0) return this.gen(R);
      const expr = `${H.poly([[a1,'x'],[b1,'y']])}${H.sign(H.poly([[a2,'x'],[b2,'y']]))}`;
      return {
        question: `다항식 $${expr}$에서 $x$항의 동류항끼리 합한 계수를 $A$, $y$항의 동류항끼리 합한 계수를 $B$라 할 때, $A+B$의 값을 구하세요.`,
        answer: a1 + a2 + b1 + b2,
        solution: `동류항끼리 모으면 $(${a1}${H.sign(a2)})x+(${b1}${H.sign(b2)})y=${H.poly([[a1+a2,'x'],[b1+b2,'y']])}$이다. 따라서 $A=${a1+a2}$, $B=${b1+b2}$이므로 $A+B=${a1+a2+b1+b2}$이다.`
      };
    }
  });

  return { unit: 'm1_expr', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["exprx12","exprx13","exprx14"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); R(g); }; })(REGISTER), H);

