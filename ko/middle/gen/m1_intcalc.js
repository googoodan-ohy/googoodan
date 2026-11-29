(()=>{})();
REGISTER(H.guard((function (H) {
  const T = [];
  const sPar = (n, d = 1) => {
    if (n === 0) return '0';
    const f = H.frac(Math.abs(n), d);
    return '\\left(' + (n > 0 ? '+' : '-') + f + '\\right)';
  };
  const fracChoices = (R, n, d) => {
    const g = H.gcd(n, d) || 1;
    n /= g; d /= g;
    if (d < 0) { n = -n; d = -d; }
    const correct = '$' + H.frac(n, d) + '$';
    const w = [
      '$' + H.frac(-n, d) + '$',
      '$' + H.frac(n + 1, d) + '$',
      '$' + H.frac(n - 1, d) + '$',
      '$' + H.frac(n + 2, d) + '$',
      '$' + H.frac(-n - 1, d) + '$',
      '$' + H.frac(n, d + 1) + '$',
      '$' + H.frac(d, n || 1) + '$'
    ];
    return H.choices(R, correct, w);
  };


  T.push({
    id: 'intcalc01',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode < 2) {
        const a = R.nz(-35, 35);
        const b = R.int(0, 8) === 0 ? 0 : R.nz(-25, 25);
        const expr = (a === 0 ? '0' : sPar(a)) + '+' + (b === 0 ? '0' : sPar(b));
        return {
          question: H.m(expr, '을를') + ' 계산하세요.',
          answer: a + b,
          solution: '$' + expr + ' = ' + (a + b) + '$이다.'
        };
      } else {
        const a = R.nz(-8, 8), b = R.nz(-8, 8);
        const dir1 = a > 0 ? '오른쪽' : '왼쪽';
        const dir2 = b > 0 ? '오른쪽' : '왼쪽';
        return {
          question: '수직선 위에서 원점에서 시작하여 ' + dir1 + '으로 ' + H.m(Math.abs(a)) + '만큼 이동한 후, 이어서 ' + dir2 + '으로 ' + H.m(Math.abs(b)) + '만큼 이동한 점이 나타내는 수를 구하세요.',
          answer: a + b,
          solution: '수직선에서의 이동을 덧셈식으로 나타내면 $' + sPar(a) + '+' + sPar(b) + ' = ' + (a + b) + '$이다.'
        };
      }
    }
  });


  T.push({
    id: 'intcalc02',
    gen(R) {
      const isDec = R.int(0, 2) === 0;
      if (isDec) {
        const a = R.nz(-60, 60) / 10, b = R.nz(-60, 60) / 10;
        const sa = '\\left(' + (a > 0 ? '+' + a : a) + '\\right)';
        const sb = '\\left(' + (b > 0 ? '+' + b : b) + '\\right)';
        const ans = Number((a + b).toFixed(1));
        return {
          question: '$' + sa + '+' + sb + '$' + H.josa(b, '을를') + ' 계산하세요.',
          answer: ans,
          solution: '$' + sa + '+' + sb + ' = ' + ans + '$이다.'
        };
      } else {
        const [d1, d2] = R.pick([[3, 6], [3, 12], [9, 12], [2, 3], [4, 6], [5, 10], [4, 8], [6, 9]]);
        const n1 = R.nz(-11, 11), n2 = R.nz(-11, 11);
        const expr = sPar(n1, d1) + '+' + sPar(n2, d2);
        const num = n1 * d2 + n2 * d1, den = d1 * d2;
        const ch = fracChoices(R, num, den);
        return {
          question: '$' + expr + '$의 계산 결과를 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '두 분수를 통분하여 더하면 $' + expr + ' = ' + H.frac(num, den) + '$이다.'
        };
      }
    }
  });


  T.push({
    id: 'intcalc03',
    gen(R) {
      const isInt = R.int(0, 1) === 1;
      if (isInt) {
        const k = R.int(1, 8) * 10;
        const a = R.int(11, k - 1);
        const b = k - a;
        const sgn = R.pick([-1, 1]);
        const c = R.nz(-25, 25);
        const n1 = sgn * a, n2 = c, n3 = sgn * b;
        const expr = sPar(n1) + '+' + sPar(n2) + '+' + sPar(n3);
        const ans = n1 + n2 + n3;
        return {
          question: '덧셈의 계산 법칙을 이용하여 $' + expr + '$' + H.josa(n3, '을를') + ' 계산하세요.',
          answer: ans,
          solution: '덧셈의 교환법칙과 결합법칙을 이용하면 $\\lbrace ' + sPar(n1) + '+' + sPar(n3) + '\\rbrace + ' + sPar(n2) + ' = ' + sPar(n1 + n3) + '+' + sPar(n2) + ' = ' + ans + '$이다.'
        };
      } else {
        const d = R.pick([4, 5, 6, 7, 8, 9]);
        const n1 = R.nz(-d + 1, d - 1);
        const k = R.pick([-2, -1, 1, 2]);
        const n3 = k * d - n1;
        const d2 = R.pick([2, 3, 4]);
        const n2 = d2 * R.nz(-3, 3);
        const expr = sPar(n1, d) + '+' + sPar(n2, 1) + '+' + sPar(n3, d);
        const ans = k + n2;
        return {
          question: '덧셈의 교환법칙과 결합법칙을 이용하여 $' + expr + '$의 값을 구하세요.',
          answer: ans,
          solution: '분모가 같은 두 수를 먼저 더하면 $\\lbrace ' + sPar(n1, d) + '+' + sPar(n3, d) + '\\rbrace + ' + sPar(n2, 1) + ' = ' + (k + n2) + '$이다.'
        };
      }
    }
  });


  T.push({
    id: 'intcalc04',
    gen(R) {
      const kind = R.int(0, 2);
      if (kind === 0) {
        const a = R.nz(-25, 25), b = R.nz(-25, 25);
        const expr = sPar(a) + '-' + sPar(b);
        return {
          question: H.m(expr, '을를') + ' 계산하세요.',
          answer: a - b,
          solution: '빼는 수의 부호를 바꾸어 더하면 $' + expr + ' = ' + (a - b) + '$이다.'
        };
      } else if (kind === 1) {
        const a = R.nz(-65, 65) / 10, b = R.nz(-65, 65) / 10;
        const sa = '\\left(' + (a > 0 ? '+' + a : a) + '\\right)';
        const sb = '\\left(' + (b > 0 ? '+' + b : b) + '\\right)';
        const ans = Number((a - b).toFixed(1));
        return {
          question: '$' + sa + '-' + sb + '$' + H.josa(b, '을를') + ' 계산하세요.',
          answer: ans,
          solution: '$' + sa + '-' + sb + ' = ' + ans + '$이다.'
        };
      } else {
        const [d1, d2] = R.pick([[3, 5], [15, 5], [5, 10], [3, 6], [4, 12], [4, 6], [3, 9]]);
        const n1 = R.nz(-11, 11), n2 = R.nz(-11, 11);
        const expr = sPar(n1, d1) + '-' + sPar(n2, d2);
        const num = n1 * d2 - n2 * d1, den = d1 * d2;
        const ch = fracChoices(R, num, den);
        return {
          question: '$' + expr + '$의 계산 결과를 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '뺄셈을 덧셈으로 바꾸어 통분하여 계산하면 $' + expr + ' = ' + H.frac(num, den) + '$이다.'
        };
      }
    }
  });


  ;


  ;


  ;


  ;


  ;


  T.push({
    id: 'intcalc10',
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const a = R.nz(-12, 12), b = R.nz(-12, 12);
        const expr = sPar(a) + ' \\times ' + sPar(b);
        return {
          question: H.m(expr, '을를') + ' 계산하세요.',
          answer: a * b,
          solution: '$' + expr + ' = ' + (a * b) + '$이다.'
        };
      } else {
        const cnt = R.pick([2, 3]);
        const frs = R.sample([[3, 4], [8, 9], [5, 3], [9, 10], [5, 14], [3, 2], [7, 10], [7, 6], [8, 21], [3, 5], [4, 9]], cnt);
        let num = 1, den = 1;
        const parts = frs.map(([n, d]) => {
          const s = R.pick([-1, 1]);
          num *= s * n;
          den *= d;
          return sPar(s * n, d);
        });
        const expr = parts.join(' \\times ');
        const ch = fracChoices(R, num, den);
        return {
          question: '$' + expr + '$의 계산 결과를 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '부호를 정하고 약분하여 곱하면 $' + expr + ' = ' + H.frac(num, den) + '$이다.'
        };
      }
    }
  });
  return { unit:'m1_intcalc', types:T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H)));

;
REGISTER(H.guard((function (H) {
  const T = [];
  const sPar = (n, d = 1) => {
    const f = H.frac(n, d);
    return '\\left(' + (f.startsWith('-') ? f : '+' + f) + '\\right)';
  };

  T.push({
    id: 'intcalc11',
    gen(R) {
      const d1 = R.pick([2, 3, 4, 5, 7]);
      const n1 = R.pick([-1, 1]) * R.pick([1, 2, 3, 4, 5].filter(x => H.gcd(x, d1) === 1));
      const d2 = Math.abs(n1);
      const n2 = R.pick([-1, 1]) * d1 * R.pick([1, 2, 3]);
      const m = R.pick([-12, -10, -9, -8, -6, -5, -4, 3, 4, 5, 6, 8, 9, 10]);
      const a = sPar(n1, d1), b = sPar(m, 1), c = sPar(n2, d2);
      const p1 = H.frac(n1 * n2, d1 * d2);
      const ansVal = (m * n1 * n2) / (d1 * d2);
      const mode = R.int(0, 1);
      if (mode === 0) {
        const q = `다음 계산 과정에서 ㉠, ㉡에 이용된 계산 법칙을 차례대로 바르게 짝지은 것을 고르세요.\n$${a}\\times${b}\\times${c}$\n$\\left.\\rightarrow\\right.$ ㉠ $=${b}\\times${a}\\times${c}$\n$\\left.\\rightarrow\\right.$ ㉡ $=${b}\\times\\left\\lbrace${a}\\times${c}\\right\\rbrace$\n$=${b}\\times${sPar(n1 * n2, d1 * d2)}=${H.frac(m * n1 * n2, d1 * d2)}$`;
        const cor = '㉠ 곱셈의 교환법칙, ㉡ 곱셈의 결합법칙';
        const wr = [
          '㉠ 곱셈의 결합법칙, ㉡ 곱셈의 교환법칙',
          '㉠ 곱셈의 교환법칙, ㉡ 분배법칙',
          '㉠ 분배법칙, ㉡ 곱셈의 결합법칙',
          '㉠ 덧셈의 교환법칙, ㉡ 곱셈의 결합법칙'
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: q,
          choices: ch.choices,
          answer: ch.answer,
          solution: `㉠은 두 수의 순서를 바꾸었으므로 곱셈의 교환법칙이고, ㉡은 묶어서 먼저 계산하였으므로 곱셈의 결합법칙이다.`
        };
      } else {
        const k = d1 * d2;
        const b2 = sPar(k * R.nz(-3, 3), 1);
        const ans = (k * (b2.includes('-') ? -1 : 1) * parseInt(b2.replace(/[^0-9]/g, ''), 10) * n1 * n2) / (d1 * d2);
        const mVal = parseInt(b2.replace(/[^0-9-]/g, ''), 10);
        const res = (mVal * n1 * n2) / (d1 * d2);
        const q = `다음은 곱셈의 교환법칙과 결합법칙을 이용하여 계산하는 과정입니다. $\\square$ 안에 들어갈 알맞은 수를 구하세요.\n$${a}\\times${b2}\\times${c}$\n$=${b2}\\times\\left\\lbrace${a}\\times${c}\\right\\rbrace$\n$=${b2}\\times\\left(${p1}\\right)=\\square$`;
        return {
          question: q,
          answer: res,
          solution: `$${a}\\times${c}=${p1}$이므로 $${b2}\\times\\left(${p1}\\right)=${res}$이다.`
        };
      }
    }
  });

  ;

  ;

  T.push({
    id: 'intcalc14',
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const e = R.int(8, 200);
        const ans = e % 2 === 0 ? 1 : -1;
        return {
          question: `${H.m(`\\left(-1\\right)^{${e}}`, '을를')} 계산하세요.`,
          answer: ans,
          solution: `지수가 $${e}$이므로 ${e % 2 === 0 ? '짝수' : '홀수'}이다. 따라서 $\\left(-1\\right)^{${e}}=${ans}$이다.`
        };
      } else {
        const e1 = R.int(10, 99), e2 = R.int(10, 99), e3 = R.int(10, 99);
        const op1 = R.pick(['+', '-']), op2 = R.pick(['+', '-']);
        const v1 = e1 % 2 === 0 ? 1 : -1;
        const v2 = e2 % 2 === 0 ? 1 : -1;
        const v3 = e3 % 2 === 0 ? 1 : -1;
        const ans = v1 + (op1 === '+' ? v2 : -v2) + (op2 === '+' ? v3 : -v3);
        const expr = `\\left(-1\\right)^{${e1}}${op1}\\left(-1\\right)^{${e2}}${op2}\\left(-1\\right)^{${e3}}`;
        return {
          question: `${H.m(expr, '을를')} 계산하세요.`,
          answer: ans,
          solution: `$\\left(-1\\right)^{${e1}}=${v1}$, $\\left(-1\\right)^{${e2}}=${v2}$, $\\left(-1\\right)^{${e3}}=${v3}$이므로 주어진 식은 $${v1}${op1}\\left(${v2}\\right)${op2}\\left(${v3}\\right)=${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'intcalc15',
    gen(R) {
      const d1 = R.pick([2, 3, 4, 5, 6]);
      const d2 = R.pick([2, 3, 4, 5, 6, 7].filter(x => x !== d1));
      const L = H.lcm(d1, d2) * R.pick([1, 2]);
      const n1 = R.pick([1, 2, 3, 4, 5].filter(x => H.gcd(x, d1) === 1));
      const n2 = R.pick([1, 2, 3, 4, 5].filter(x => H.gcd(x, d2) === 1));
      const op = R.pick(['+', '-']);
      const sumN = n1 * (L / d1) + (op === '+' ? 1 : -1) * n2 * (L / d2);
      const t1 = (n1 * L) / d1, t2 = (n2 * L) / d2;
      const ans = op === '+' ? t1 + t2 : t1 - t2;
      const ask = R.int(0, 1);
      if (ask === 0) {
        const q = `다음은 분배법칙을 이용하여 계산하는 과정입니다. ㉠, ㉡에 알맞은 수의 합을 구하세요.\n$${L}\\times\\left(\\frac{${n1}}{${d1}}${op}\\frac{${n2}}{${d2}}\\right)=${L}\\times\\frac{${n1}}{${d1}}${op}${L}\\times\\frac{${n2}}{${d2}}=\\text{㉠}${op}${t2}=\\text{㉡}$`;
        return {
          question: q,
          answer: t1 + ans,
          solution: `㉠$=${L}\\times\\frac{${n1}}{${d1}}=${t1}$이고, ㉡$=${t1}${op}${t2}=${ans}$이므로 합은 $${t1 + ans}$이다.`
        };
      } else {
        const q = `다음 계산 과정에서 $\\square$ 안에 알맞은 수를 구하세요.\n$\\left(\\frac{${n1}}{${d1}}${op}\\frac{${n2}}{${d2}}\\right)\\times${L}=\\frac{${n1}}{${d1}}\\times${L}${op}\\frac{${n2}}{${d2}}\\times${L}=${t1}${op}${t2}=\\square$`;
        return {
          question: q,
          answer: ans,
          solution: `분배법칙에 의하여 $\\square=${t1}${op}${t2}=${ans}$이다.`
        };
      }
    }
  });

  ;

  T.push({
    id: 'intcalc17',
    gen(R) {
      const mode = R.int(0, 2);
      let qTex, n, d;
      if (mode === 0) {
        const decs = [
          [-3, 10, '-0.3'], [-7, 10, '-0.7'], [-3, 5, '-0.6'], [-2, 5, '-0.4'],
          [-3, 2, '-1.5'], [-5, 2, '-2.5'], [-16, 5, '-3.2'], [-6, 5, '-1.2'],
          [4, 5, '0.8'], [7, 2, '3.5'], [-9, 4, '-2.25'], [-7, 5, '-1.4']
        ];
        const p = R.pick(decs);
        n = p[0]; d = p[1]; qTex = p[2];
      } else if (mode === 1) {
        d = R.int(2, 9);
        n = R.pick([-1, 1]) * R.pick([1, 2, 3, 4, 5, 7, 8].filter(x => H.gcd(x, d) === 1));
        qTex = H.frac(n, d);
      } else {
        const w = R.int(1, 3);
        d = R.int(2, 7);
        const r = R.pick([1, 2, 3, 4, 5, 6].filter(x => x < d && H.gcd(x, d) === 1));
        const s = R.pick([-1, 1]);
        n = s * (w * d + r);
        qTex = (s < 0 ? '-' : '') + w + '\\frac{' + r + '}{' + d + '}';
      }
      const cor = '$' + H.frac(d, n) + '$';
      const wr = [
        '$' + H.frac(-d, n) + '$',
        '$' + H.frac(n, d) + '$',
        '$' + H.frac(-n, d) + '$',
        '$' + H.frac(d + 1, n) + '$',
        '$' + H.frac(d, n > 0 ? n + 1 : n - 1) + '$'
      ];
      const ch = H.choices(R, cor, wr);
      return {
        question: `${H.m(qTex, '의')} 역수를 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${qTex}=${H.frac(n, d)}$이므로 그 역수는 $${H.frac(d, n)}$이다.`
      };
    }
  });

  T.push({
    id: 'intcalc18',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const b = R.nz(-9, 9);
        const q = R.nz(-9, 9);
        const a = b * q;
        const expr = `${sPar(a)}\\div${sPar(b)}`;
        return {
          question: `${H.m(expr, '을를')} 계산하세요.`,
          answer: q,
          solution: `$${expr}=${q}$이다.`
        };
      } else if (mode === 1) {
        const d1 = R.pick([2, 3, 4, 5]);
        const k = R.pick([2, 3, 4]);
        const d2 = d1 * k;
        const n2 = R.nz(-5, 5);
        const n1 = n2 * R.nz(-4, 4);
        const ans = (n1 * d2) / (d1 * n2);
        const expr = `${sPar(n1, d1)}\\div${sPar(n2, d2)}`;
        return {
          question: `${H.m(expr, '을를')} 계산하세요.`,
          answer: ans,
          solution: `$${expr}=${sPar(n1, d1)}\\times${sPar(d2, n2)}=${ans}$이다.`
        };
      } else {
        const d = R.pick([2, 3, 4, 5, 7, 8]);
        const n = R.pick([-1, 1]) * R.pick([1, 2, 3, 4, 5]);
        const c = R.nz(-5, 5);
        const k = R.nz(-4, 4);
        const a = n * c * k;
        const ans = k * d;
        const expr = `${sPar(a)}\\div${sPar(n, d)}\\div${sPar(c)}`;
        return {
          question: `${H.m(expr, '을를')} 계산하세요.`,
          answer: ans,
          solution: `$${expr}=${sPar(a)}\\times${sPar(d, n)}\\times${sPar(1, c)}=${ans}$이다.`
        };
      }
    }
  });

  ;

  T.push({
    id: 'intcalc20',
    gen(R) {
      const mode = R.int(0, 2);
      let qExpr, cor, wr;
      if (mode === 0) {
        const a = R.int(2, 9), b = R.int(2, 5), e = R.int(2, 3), c = R.int(1, 7);
        qExpr = `${a}\\div\\left(-${b}\\right)^{${e}}+\\frac{${c}}{2}`;
        const labels = '($\\div$: ㉠, 거듭제곱: ㉡, $+$: ㉢)';
        cor = '㉡ $\\rightarrow$ ㉠ $\\rightarrow$ ㉢';
        wr = [
          '㉠ $\\rightarrow$ ㉡ $\\rightarrow$ ㉢',
          '㉡ $\\rightarrow$ ㉢ $\\rightarrow$ ㉠',
          '㉠ $\\rightarrow$ ㉢ $\\rightarrow$ ㉡',
          '㉢ $\\rightarrow$ ㉡ $\\rightarrow$ ㉠'
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `다음 식의 계산 순서를 바르게 나열한 것을 고르세요.\n$${qExpr}$ ${labels}`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `거듭제곱(㉡)을 먼저 계산한 후 나눗셈(㉠), 덧셈(㉢)의 순서로 계산한다.`
        };
      } else if (mode === 1) {
        const a = R.int(2, 9), b = R.int(10, 25), c = R.int(2, 5), d = R.int(1, 9);
        qExpr = `\\left(-${a}\\right)-\\left\\lbrack ${b}-\\left\\lbrace ${c}\\times\\left(\\frac{1}{2}\\right)^{2}+${d}\\right\\rbrace\\right\\rbrack`;
        const labels = '(첫째 $-$: ㉠, 둘째 $-$: ㉡, $\\times$: ㉢, 거듭제곱: ㉣, $+$: ㉤)';
        cor = '㉣ $\\rightarrow$ ㉢ $\\rightarrow$ ㉤ $\\rightarrow$ ㉡ $\\rightarrow$ ㉠';
        wr = [
          '㉢ $\\rightarrow$ ㉣ $\\rightarrow$ ㉤ $\\rightarrow$ ㉡ $\\rightarrow$ ㉠',
          '㉣ $\\rightarrow$ ㉤ $\\rightarrow$ ㉢ $\\rightarrow$ ㉡ $\\rightarrow$ ㉠',
          '㉠ $\\rightarrow$ ㉡ $\\rightarrow$ ㉢ $\\rightarrow$ ㉣ $\\rightarrow$ ㉤',
          '㉣ $\\rightarrow$ ㉢ $\\rightarrow$ ㉡ $\\rightarrow$ ㉤ $\\rightarrow$ ㉠'
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `다음 식의 계산 순서를 바르게 나열한 것을 고르세요.\n$${qExpr}$ ${labels}`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `거듭제곱(㉣)을 가장 먼저 계산하고 중괄호 안의 곱셈(㉢)과 덧셈(㉤), 대괄호 안의 뺄셈(㉡), 마지막 뺄셈(㉠)의 순서로 계산한다.`
        };
      } else {
        const a = R.int(2, 15), b = R.int(2, 8), c = R.int(2, 5), d = R.int(1, 9);
        qExpr = `${a}\\times\\left\\lbrace ${b}\\div\\left(-${c}\\right)^{2}+${d}\\right\\rbrace-\\frac{1}{10}`;
        const labels = '($\\times$: ㉠, $\\div$: ㉡, 거듭제곱: ㉢, $+$: ㉣, $-$: ㉤)';
        cor = '㉢ $\\rightarrow$ ㉡ $\\rightarrow$ ㉣ $\\rightarrow$ ㉠ $\\rightarrow$ ㉤';
        wr = [
          '㉡ $\\rightarrow$ ㉢ $\\rightarrow$ ㉣ $\\rightarrow$ ㉠ $\\rightarrow$ ㉤',
          '㉢ $\\rightarrow$ ㉣ $\\rightarrow$ ㉡ $\\rightarrow$ ㉠ $\\rightarrow$ ㉤',
          '㉠ $\\rightarrow$ ㉢ $\\rightarrow$ ㉡ $\\rightarrow$ ㉣ $\\rightarrow$ ㉤',
          '㉢ $\\rightarrow$ ㉡ $\\rightarrow$ ㉠ $\\rightarrow$ ㉣ $\\rightarrow$ ㉤'
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `다음 식의 계산 순서를 바르게 나열한 것을 고르세요.\n$${qExpr}$ ${labels}`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `중괄호 안의 거듭제곱(㉢), 나눗셈(㉡), 덧셈(㉣)을 차례로 계산한 뒤 곱셈(㉠)과 뺄셈(㉤)을 계산한다.`
        };
      }
    }
  });

  ;

  return {
    unit: 'm1_intcalc',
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
  const sgn = (n) => (n > 0 ? `+${n}` : `${n}`);
  const pSgn = (n) => `\\left(${sgn(n)}\\right)`;

  T.push({
    id: 'c1m1intcalcn052',
    gen(R) {
      const m = R.int(0, 3);
      let a, b;
      if (m === 0) { a = R.int(1, 35); b = R.int(1, 35); }
      else if (m === 1) { a = -R.int(1, 35); b = -R.int(1, 35); }
      else if (m === 2) { a = R.nz(-45, 45); b = R.nz(-45, 45); if (a * b > 0) b = -b; }
      else { a = R.nz(-30, 30); b = 0; }
      const ans = a + b;
      const expr = b === 0 ? (R.int(0, 1) ? `${pSgn(a)}+0` : `0+${pSgn(a)}`) : `${pSgn(a)}+${pSgn(b)}`;
      return {
        question: `다음을 계산하세요.\n$${expr}$`,
        answer: ans,
        solution: `$${expr}=${ans}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1intcalcn053',
    gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const a = R.nz(-95, 95), b = R.nz(-95, 95);
        const sa = (a > 0 ? '+' : '') + (a / 10).toFixed(1);
        const sb = (b > 0 ? '+' : '') + (b / 10).toFixed(1);
        const ans = Number(((a + b) / 10).toFixed(1));
        const expr = `\\left(${sa}\\right)+\\left(${sb}\\right)`;
        return {
          question: `다음을 계산하세요.\n$${expr}$`,
          answer: ans,
          solution: `$${expr}=${ans}$이다.`
        };
      }
      let n1, d1, n2, d2, t1, t2;
      if (m === 1) {
        d1 = R.pick([2, 3, 4, 5, 6, 8]);
        d2 = R.pick([2, 3, 4, 5, 6, 8, 10, 12]);
        n1 = R.nz(-15, 15); if (n1 % d1 === 0) n1 += 1;
        n2 = R.nz(-15, 15); if (n2 % d2 === 0) n2 += 1;
        t1 = `\\left(${n1 > 0 ? '+' : ''}${H.frac(n1, d1)}\\right)`;
        t2 = `\\left(${n2 > 0 ? '+' : ''}${H.frac(n2, d2)}\\right)`;
      } else {
        d1 = R.pick([2, 4, 5, 10]);
        n1 = R.nz(-19, 19); if (n1 % d1 === 0) n1 += 1;
        d2 = R.pick([3, 6, 7, 9]);
        n2 = R.nz(-11, 11); if (n2 % d2 === 0) n2 += 1;
        const dec = (n1 / d1);
        const sDec = (dec > 0 ? '+' : '') + dec;
        t1 = `\\left(${sDec}\\right)`;
        t2 = `\\left(${n2 > 0 ? '+' : ''}${H.frac(n2, d2)}\\right)`;
        if (R.int(0, 1)) { const tmp = t1; t1 = t2; t2 = tmp; }
      }
      const num = n1 * d2 + n2 * d1, den = d1 * d2;
      const cor = H.frac(num, den);
      const wr = [
        H.frac(n1 * d2 - n2 * d1, den),
        H.frac(-n1 * d2 + n2 * d1, den),
        H.frac(-(n1 * d2 + n2 * d1), den),
        H.frac(n1 + n2, d1 + d2),
        H.frac(num + d1, den),
        H.frac(num - d2, den),
        H.frac(num + den, den),
        H.frac(num - den, den)
      ].map(s => `$${s}$`);
      const ch = H.choices(R, `$${cor}$`, wr);
      return {
        question: `다음을 계산한 값을 고르세요.\n$${t1}+${t2}$`,
        choices: ch.choices, answer: ch.answer,
        solution: `두 유리수를 통분하여 더하면 $${t1}+${t2}=${cor}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1intcalcn054',
    gen(R) {
      const m = R.int(0, 2);
      const a = R.nz(-12, 12), b = R.nz(-12, 12);
      const dir1 = a > 0 ? '오른쪽' : '왼쪽', dir2 = b > 0 ? '오른쪽' : '왼쪽';
      const ans = a + b;
      const eq = `${pSgn(a)}+${pSgn(b)}=${pSgn(ans)}`;
      if (m === 0) {
        return {
          question: `수직선에서 원점에서 출발하여 ${dir1}으로 $${Math.abs(a)}$만큼 이동한 후, 다시 ${dir2}으로 $${Math.abs(b)}$만큼 이동한 점이 나타내는 수를 구하세요.`,
          answer: ans,
          solution: `덧셈식으로 나타내면 $${pSgn(a)}+${pSgn(b)}=${ans}$이므로 도착한 점이 나타내는 수는 $${ans}$이다.`
        };
      }
      if (m === 1) {
        const askB = R.int(0, 1) === 1;
        return {
          question: `수직선에서 원점에서 출발하여 ${dir1}으로 $${Math.abs(a)}$만큼 이동한 후, 다시 ${dir2}으로 $a$만큼 이동하여 $${ans}$에 도착하였습니다. 이를 덧셈식으로 나타내면 $${pSgn(a)}+\\left(\\square\\right)=${ans}$일 때, $\\square$ 안에 알맞은 수를 구하세요.`,
          answer: b,
          solution: `${dir2}으로 $${Math.abs(b)}$만큼 이동하였으므로 $\\square$ 안에 알맞은 수는 $${b}$이다.`
        };
      }
      const wr = [
        `${pSgn(a)}+${pSgn(-b)}=${pSgn(a - b)}`,
        `${pSgn(-a)}+${pSgn(b)}=${pSgn(-a + b)}`,
        `${pSgn(-a)}+${pSgn(-b)}=${pSgn(-a - b)}`,
        `${pSgn(b)}+${pSgn(a)}=${pSgn(a - b)}`,
        `${pSgn(a)}+${pSgn(b)}=${pSgn(a - b)}`,
        `${pSgn(a)}+${pSgn(b)}=${pSgn(-ans || 1)}`
      ].map(s => `$${s}$`);
      const ch = H.choices(R, `$${eq}$`, wr);
      return {
        question: `수직선에서 원점에서 출발하여 ${dir1}으로 $${Math.abs(a)}$만큼 이동한 후, 다시 ${dir2}으로 $${Math.abs(b)}$만큼 이동하여 $${ans}$에 도착한 것을 나타낸 덧셈식으로 알맞은 것을 고르세요.`,
        choices: ch.choices, answer: ch.answer,
        solution: `원점에서 ${dir1}으로 $${Math.abs(a)}$만큼, 이어서 ${dir2}으로 $${Math.abs(b)}$만큼 이동하였으므로 $${eq}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1intcalcn055',
    gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const a = R.nz(-15, 15), b = -a + R.nz(-9, 9);
        const ans = a + b;
        return {
          question: `덧셈의 교환법칙이 성립함을 확인하는 과정입니다. $\\square$ 안에 공통으로 들어갈 수를 구하세요.\n$${pSgn(a)}+${pSgn(b)}=${pSgn(b)}+${pSgn(a)}=\\square$`,
          answer: ans,
          solution: `두 수의 순서를 바꾸어 더하여도 결과는 같으므로 $${pSgn(a)}+${pSgn(b)}=${ans}$이다.`
        };
      }
      if (m === 1) {
        const a = R.nz(-12, 12), b = R.nz(-12, 12), c = R.nz(-12, 12);
        const askFirst = R.int(0, 1) === 1;
        const ans = askFirst ? a + b : b + c;
        const line = askFirst
          ? `$\\left\\lbrace${pSgn(a)}+${pSgn(b)}\\right\\rbrace+${pSgn(c)}=\\left(\\square\\right)+${pSgn(c)}=${a + b + c}$`
          : `$${pSgn(a)}+\\left\\lbrace${pSgn(b)}+${pSgn(c)}\\right\\rbrace=${pSgn(a)}+\\left(\\square\\right)=${a + b + c}$`;
        return {
          question: `덧셈의 결합법칙을 이용하여 계산하는 과정입니다. $\\square$ 안에 알맞은 수를 구하세요.\n${line}`,
          answer: ans,
          solution: `중괄호 안을 먼저 계산하면 $${askFirst ? `${pSgn(a)}+${pSgn(b)}` : `${pSgn(b)}+${pSgn(c)}`}=${ans}$이므로 $\\square$ 안에 알맞은 수는 $${ans}$이다.`
        };
      }
      const d = R.pick([3, 4, 5, 7]), k = R.int(1, 3) * d;
      const n1 = R.int(1, d - 1), n3 = k - n1, n2 = -R.int(1, 8);
      const A = `\\left(+${H.frac(n1, d)}\\right)`, B = `\\left(${H.frac(n2, d + 2)}\\right)`, C = `\\left(+${H.frac(n3, d)}\\right)`;
      const step = R.int(1, 2);
      const ansNum = step;
      return {
        question: `다음 계산 과정에서 (가)에 이용된 덧셈의 계산 법칙은 교환법칙이면 $1$, 결합법칙이면 $2$를 쓰세요.\n$${A}+${B}+${C}$\n${step === 1 ? `$=${A}+${C}+${B}$  $\\cdots\\cdots$ (가)\n$=\\left\\lbrace${A}+${C}\\right\\rbrace+${B}$` : `$=${A}+${C}+${B}$\n$=\\left\\lbrace${A}+${C}\\right\\rbrace+${B}$  $\\cdots\\cdots$ (가)`}`,
        answer: ansNum,
        solution: `(가)에서는 ${step === 1 ? '두 수의 자리를 바꾸었으므로 덧셈의 교환법칙($1$)' : '괄호로 묶어 계산 순서를 정하였으므로 덧셈의 결합법칙($2$)'}이 이용되었다.`
      };
    }
  });

  T.push({
    id: 'c1m1intcalcn056',
    gen(R) {
      const m = R.int(0, 3);
      if (m === 0) {
        const s1 = R.int(1, 19), s2 = R.int(21, 39) - s1, neg = -R.int(3, 25);
        const terms = R.shuffle([s1, s2, neg]);
        const expr = terms.map(pSgn).join('+');
        const ans = s1 + s2 + neg;
        return {
          question: `다음을 계산하세요.\n$${expr}$`,
          answer: ans,
          solution: `양수끼리 먼저 더하면 $${pSgn(s1)}+${pSgn(s2)}=${s1 + s2}$이므로 $${s1 + s2}+${pSgn(neg)}=${ans}$이다.`
        };
      }
      if (m === 1) {
        const k = R.int(-9, 9) * 10;
        const a = R.nz(-45, 45);
        const b = k - a;
        const c = R.nz(-55, 55);
        const fmt = (v) => `\\left(${v > 0 ? '+' : ''}${(v / 10).toFixed(1)}\\right)`;
        const terms = [fmt(a), fmt(b), fmt(c)];
        const expr = `${terms[0]}+${terms[2]}+${terms[1]}`;
        const ans = Number(((a + b + c) / 10).toFixed(1));
        return {
          question: `다음을 계산하세요.\n$${expr}$`,
          answer: ans,
          solution: `덧셈의 계산 법칙을 이용하면 $\\left\\lbrace${fmt(a)}+${fmt(b)}\\right\\rbrace+${fmt(c)}=${(k / 10)}+${fmt(c)}=${ans}$이다.`
        };
      }
      if (m === 2) {
        const d1 = R.pick([3, 4, 5, 6, 7]), d2 = R.pick([2, 3, 5, 8]);
        const q1 = R.nz(-4, 4), n1 = R.int(1, d1 - 1), n3 = q1 * d1 - n1;
        const q2 = R.nz(-4, 4), n2 = R.int(1, d2 - 1), n4 = q2 * d2 - n2;
        const f = (n, d) => `\\left(${n > 0 ? '+' : ''}${H.frac(n, d)}\\right)`;
        const expr = `${f(n1, d1)}+${f(n2, d2)}+${f(n3, d1)}+${f(n4, d2)}`;
        const ans = q1 + q2;
        return {
          question: `다음을 계산하세요.\n$${expr}$`,
          answer: ans,
          solution: `분모가 같은 분수끼리 묶어 계산하면 $${q1}+${pSgn(q2)}=${ans}$이다.`
        };
      }
      const d1 = R.pick([3, 4, 6, 8]), d2 = R.pick([5, 7, 9]);
      const q1 = R.nz(-3, 3), n1 = R.int(1, d1 - 1), n3 = q1 * d1 - n1;
      const n2 = R.nz(-d2 + 1, d2 - 1);
      const f = (n, d) => `\\left(${n > 0 ? '+' : ''}${H.frac(n, d)}\\right)`;
      const expr = `${f(n1, d1)}+${f(n2, d2)}+${f(n3, d1)}`;
      const num = q1 * d2 + n2, den = d2;
      const cor = H.frac(num, den);
      const wr = [
        H.frac(q1 * d2 - n2, den),
        H.frac(-q1 * d2 + n2, den),
        H.frac(-(q1 * d2 + n2), den),
        H.frac(num + 1, den),
        H.frac(num - 1, den),
        H.frac(num + den, den),
        H.frac(num - den, den)
      ].map(s => `$${s}$`);
      const ch = H.choices(R, `$${cor}$`, wr);
      return {
        question: `다음을 계산한 값을 고르세요.\n$${expr}$`,
        choices: ch.choices, answer: ch.answer,
        solution: `덧셈의 교환법칙과 결합법칙을 이용하면 $\\left\\lbrace${f(n1, d1)}+${f(n3, d1)}\\right\\rbrace+${f(n2, d2)}=${q1}+${f(n2, d2)}=${cor}$이다.`
      };
    }
  });

  return { unit: 'm1_intcalc', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m1intcalcn052", "c1m1intcalcn053", "c1m1intcalcn054", "c1m1intcalcn056"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const ps = (x) => { const s = String(x); return '\\left(' + (s.startsWith('-') ? s : '+' + s) + '\\right)'; };
  const fc = (R, n, d) => {
    const g = H.gcd(n, d) || 1; n /= g; d /= g; if (d < 0) { n = -n; d = -d; }
    const ans = '$' + H.frac(n, d) + '$';
    const w = [];
    for (const [x, y] of [[-n, d], [n + 1, d], [n - 1, d], [n + 2, d], [n - 2, d], [d, n || 1], [-d, n || 1], [n + d, d], [n - d, d], [n + 3, d], [n - 3, d], [n, d + 1], [n + 5, d]]) {
      if (y !== 0) w.push('$' + H.frac(x, y) + '$');
    }
    return H.choices(R, ans, w);
  };

  T.push({
    id: 'c1m1intcalcn057', gen(R) {
      const m = R.int(0, 3);
      if (m === 0) {
        const a = R.pick([0, R.nz(-15, 15)]), b = R.nz(-15, 15);
        const sa = a === 0 ? '0' : ps(a), sb = ps(b), sb2 = ps(-b), ans = a - b;
        const ch = fc(R, ans, 1);
        return { question: `다음을 계산하세요.\n$${sa}-${sb}$`, choices: ch.choices, answer: ch.answer, solution: `$${sa}-${sb}=${sa}+${sb2}=${ans}$이다.` };
      }
      if (m === 1) {
        const a = R.nz(-95, 95), b = R.nz(-95, 95);
        const sa = ps((a / 10).toFixed(1)), sb = ps((b / 10).toFixed(1)), sb2 = ps((-b / 10).toFixed(1));
        const ans = Number(((a - b) / 10).toFixed(1));
        const ch = H.choices(R, '$' + ans + '$', [ans + 1, ans - 1, -ans, Number(((a + b) / 10).toFixed(1)), ans + 0.5, ans - 0.5, ans + 2, ans - 2, ans + 3].map(v => '$' + v + '$'));
        return { question: `다음을 계산하세요.\n$${sa}-${sb}$`, choices: ch.choices, answer: ch.answer, solution: `$${sa}-${sb}=${sa}+${sb2}=${ans}$이다.` };
      }
      if (m === 2) {
        const d1 = R.pick([2, 3, 4, 5, 6, 8, 9, 10]), d2 = R.pick([2, 3, 4, 5, 6, 8, 9, 10]);
        let n1 = R.nz(-9, 9), n2 = R.nz(-9, 9);
        if (H.gcd(n1, d1) > 1) n1 = R.pick([-1, 1]);
        if (H.gcd(n2, d2) > 1) n2 = R.pick([-1, 1]);
        const sa = ps(H.frac(n1, d1)), sb = ps(H.frac(n2, d2)), sb2 = ps(H.frac(-n2, d2));
        const nn = n1 * d2 - n2 * d1, dd = d1 * d2, ch = fc(R, nn, dd);
        return { question: `다음을 계산하세요.\n$${sa}-${sb}$`, choices: ch.choices, answer: ch.answer, solution: `$${sa}-${sb}=${sa}+${sb2}=${H.frac(nn, dd)}$이다.` };
      }
      const dec = R.pick([[1, 2, '0.5'], [-1, 2, '-0.5'], [1, 4, '0.25'], [-3, 4, '-0.75'], [2, 5, '0.4'], [-3, 5, '-0.6'], [7, 10, '0.7'], [-9, 10, '-0.9']]);
      const d2 = R.pick([2, 4, 5, 10]); let n2 = R.nz(-7, 7); if (H.gcd(n2, d2) > 1) n2 = R.pick([-1, 1]);
      const sa = ps(dec[2]), sb = ps(H.frac(n2, d2)), sb2 = ps(H.frac(-n2, d2));
      const nn = dec[0] * d2 - n2 * dec[1], dd = dec[1] * d2, ch = fc(R, nn, dd);
      return { question: `다음을 계산하세요.\n$${sa}-${sb}$`, choices: ch.choices, answer: ch.answer, solution: `$${sa}-${sb}=${ps(H.frac(dec[0], dec[1]))}+${sb2}=${H.frac(nn, dd)}$이다.` };
    }
  });

  T.push({
    id: 'c1m1intcalcn058', gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const k = R.pick([3, 4]), nums = [], ops = [];
        for (let i = 0; i < k; i++) nums.push(R.nz(-12, 12));
        for (let i = 0; i < k - 1; i++) ops.push(R.pick(['+', '-']));
        if (!ops.includes('-')) ops[0] = '-';
        let ex = ps(nums[0]), ex2 = ps(nums[0]), ans = nums[0];
        for (let i = 0; i < k - 1; i++) {
          ex += ops[i] + ps(nums[i + 1]);
          const v = ops[i] === '+' ? nums[i + 1] : -nums[i + 1];
          ex2 += '+' + ps(v); ans += v;
        }
        const ch = fc(R, ans, 1);
        return { question: `다음을 계산하세요.\n$${ex}$`, choices: ch.choices, answer: ch.answer, solution: `$${ex}=${ex2}=${ans}$이다.` };
      }
      if (m === 1) {
        const a = R.nz(-60, 60), b = R.nz(-60, 60), c = R.nz(-60, 60);
        const o1 = R.pick(['+', '-']), o2 = o1 === '+' ? '-' : R.pick(['+', '-']);
        const sa = ps((a / 10).toFixed(1)), sb = ps((b / 10).toFixed(1)), sc = ps((c / 10).toFixed(1));
        const vb = o1 === '+' ? b : -b, vc = o2 === '+' ? c : -c;
        const ans = Number(((a + vb + vc) / 10).toFixed(1));
        const ch = H.choices(R, '$' + ans + '$', [ans + 1, ans - 1, -ans, ans + 0.4, ans - 0.4, ans + 2, ans - 2, ans + 3, ans - 3].map(v => '$' + Number(v.toFixed(1)) + '$'));
        return { question: `다음을 계산하세요.\n$${sa}${o1}${sb}${o2}${sc}$`, choices: ch.choices, answer: ch.answer, solution: `$${sa}${o1}${sb}${o2}${sc}=${sa}+${ps((vb / 10).toFixed(1))}+${ps((vc / 10).toFixed(1))}=${ans}$이다.` };
      }
      const d1 = R.pick([2, 3, 4, 5, 6]), d2 = R.pick([2, 3, 4, 5, 6]), d3 = R.pick([2, 3, 4, 5, 6]);
      const n1 = R.nz(-7, 7), n2 = R.nz(-7, 7), n3 = R.nz(-7, 7);
      const o1 = R.pick(['+', '-']), o2 = o1 === '+' ? '-' : R.pick(['+', '-']);
      const sa = ps(H.frac(n1, d1)), sb = ps(H.frac(n2, d2)), sc = ps(H.frac(n3, d3));
      const v2 = o1 === '+' ? n2 : -n2, v3 = o2 === '+' ? n3 : -n3;
      const nn = n1 * d2 * d3 + v2 * d1 * d3 + v3 * d1 * d2, dd = d1 * d2 * d3, ch = fc(R, nn, dd);
      return { question: `다음을 계산하세요.\n$${sa}${o1}${sb}${o2}${sc}$`, choices: ch.choices, answer: ch.answer, solution: `$${sa}${o1}${sb}${o2}${sc}=${sa}+${ps(H.frac(v2, d2))}+${ps(H.frac(v3, d3))}=${H.frac(nn, dd)}$이다.` };
    }
  });

  T.push({
    id: 'c1m1intcalcn059', gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const k = R.pick([3, 4]), nums = [];
        for (let i = 0; i < k; i++) nums.push(R.nz(-15, 15));
        if (nums.slice(1).every(x => x > 0)) nums[1] = -nums[1];
        let ex = String(nums[0]), ans = nums[0];
        for (let i = 1; i < k; i++) { ex += H.sign(nums[i]); ans += nums[i]; }
        const ch = fc(R, ans, 1);
        return { question: `다음을 계산하세요.\n$${ex}$`, choices: ch.choices, answer: ch.answer, solution: `$${ex}=${ans}$이다.` };
      }
      if (m === 1) {
        const a = R.nz(-80, 80), b = -R.int(11, 80), c = R.int(11, 80);
        const sa = (a / 10).toFixed(1), sb = (b / 10).toFixed(1), sc = '+' + (c / 10).toFixed(1);
        const ans = Number(((a + b + c) / 10).toFixed(1));
        const ch = H.choices(R, '$' + ans + '$', [ans + 1, ans - 1, -ans, ans + 0.5, ans - 0.5, ans + 2, ans - 2, ans + 3, ans - 3].map(v => '$' + Number(v.toFixed(1)) + '$'));
        return { question: `다음을 계산하세요.\n$${sa}${sb}${sc}$`, choices: ch.choices, answer: ch.answer, solution: `$${sa}${sb}${sc}=${ans}$이다.` };
      }
      const d1 = R.pick([2, 3, 4, 5, 6]), d2 = R.pick([2, 3, 4, 5, 6]), d3 = R.pick([2, 3, 4, 5, 6]);
      const n1 = R.nz(-7, 7), n2 = -R.int(1, 7), n3 = R.int(1, 7);
      const ex = H.frac(n1, d1) + H.sign(H.frac(n2, d2)) + H.sign(H.frac(n3, d3));
      const nn = n1 * d2 * d3 + n2 * d1 * d3 + n3 * d1 * d2, dd = d1 * d2 * d3, ch = fc(R, nn, dd);
      return { question: `다음을 계산하세요.\n$${ex}$`, choices: ch.choices, answer: ch.answer, solution: `$${ex}=${H.frac(nn, dd)}$이다.` };
    }
  });

  T.push({
    id: 'c1m1intcalcn060', gen(R) {
      const m = R.int(0, 2), big = R.pick([true, false]), word = big ? '큰' : '작은', op = big ? '+' : '-';
      if (m === 0) {
        const a = R.nz(-15, 15), b = R.nz(-15, 15), ans = big ? a + b : a - b;
        const ch = fc(R, ans, 1);
        return { question: `$${a}$보다 $${b}$만큼 ${word} 수를 구하세요.`, choices: ch.choices, answer: ch.answer, solution: `$${a}$보다 $${b}$만큼 ${word} 수는 $${ps(a)}${op}${ps(b)}=${ans}$이다.` };
      }
      if (m === 1) {
        const d1 = R.pick([2, 3, 4, 5, 6]), d2 = R.pick([2, 3, 4, 5, 6]);
        let n1 = R.nz(-7, 7), n2 = R.nz(-7, 7);
        if (H.gcd(n1, d1) > 1) n1 = R.pick([-1, 1]);
        if (H.gcd(n2, d2) > 1) n2 = R.pick([-1, 1]);
        const fa = H.frac(n1, d1), fb = H.frac(n2, d2);
        const nn = big ? n1 * d2 + n2 * d1 : n1 * d2 - n2 * d1, dd = d1 * d2, ch = fc(R, nn, dd);
        return { question: `$${fa}$보다 $${fb}$만큼 ${word} 수를 구하세요.`, choices: ch.choices, answer: ch.answer, solution: `$${fa}$보다 $${fb}$만큼 ${word} 수는 $${ps(fa)}${op}${ps(fb)}=${H.frac(nn, dd)}$이다.` };
      }
      const a = R.nz(-12, 12), d2 = R.pick([2, 3, 4, 5]);
      const n2 = R.pick([-1, 1]) * R.pick([1, d2 - 1]), fb = H.frac(n2, d2);
      const nn = big ? a * d2 + n2 : a * d2 - n2, ch = fc(R, nn, d2);
      return { question: `$${a}$보다 $${fb}$만큼 ${word} 수를 구하세요.`, choices: ch.choices, answer: ch.answer, solution: `$${a}$보다 $${fb}$만큼 ${word} 수는 $${ps(a)}${op}${ps(fb)}=${H.frac(nn, d2)}$이다.` };
    }
  });

  T.push({
    id: 'c2m1intcalcn061', gen(R) {
      const m = R.int(0, 2), v = R.pick(['a', 'x']);
      if (m === 0) {
        const d1 = R.pick([2, 3, 4, 5, 6, 7]), d2 = R.pick([2, 3, 4, 5, 6, 7]);
        let n1 = R.int(1, 6), n2 = R.nz(-6, 6);
        if (H.gcd(n1, d1) > 1) n1 = 1; if (H.gcd(n2, d2) > 1) n2 = R.pick([-1, 1]);
        const f1 = H.frac(n1, d1), f2 = H.frac(n2, d2);
        const nn = n2 * d1 - n1 * d2, dd = d1 * d2, ch = fc(R, nn, dd);
        return { question: `유리수 $${v}$에 대하여 $${v}+${f1}=${f2}$일 때, $${v}$의 값을 구하세요.`, choices: ch.choices, answer: ch.answer, solution: `$${v}+${f1}=${f2}$에서 $${v}=${ps(f2)}-${ps(f1)}=${H.frac(nn, dd)}$이다.` };
      }
      if (m === 1) {
        const d1 = R.pick([2, 3, 4, 5, 6, 8, 10]), d2 = R.pick([2, 3, 4, 5, 6, 8, 10]);
        let n1 = R.nz(-7, 7), n2 = R.nz(-7, 7);
        if (H.gcd(n1, d1) > 1) n1 = R.pick([-1, 1]); if (H.gcd(n2, d2) > 1) n2 = R.pick([-1, 1]);
        const f1 = H.frac(n1, d1), f2 = H.frac(n2, d2);
        const nn = n2 * d1 + n1 * d2, dd = d1 * d2, ch = fc(R, nn, dd);
        return { question: `유리수 $${v}$에 대하여 $${v}-${ps(f1)}=${f2}$일 때, $${v}$의 값을 구하세요.`, choices: ch.choices, answer: ch.answer, solution: `$${v}-${ps(f1)}=${f2}$에서 $${v}=${ps(f2)}+${ps(f1)}=${H.frac(nn, dd)}$이다.` };
      }
      const a = R.nz(-50, 50), b = R.nz(-50, 50), op = R.pick(['+', '-']);
      const sa = (a / 10).toFixed(1), sb = (b / 10).toFixed(1);
      const ans = Number(((op === '+' ? b - a : b + a) / 10).toFixed(1));
      const ch = H.choices(R, '$' + ans + '$', [ans + 1, ans - 1, -ans, ans + 0.5, ans - 0.5, ans + 2, ans - 2, ans + 3].map(x => '$' + Number(x.toFixed(1)) + '$'));
      return { question: `유리수 $${v}$에 대하여 $${v}${op}${ps(sa)}=${sb}$일 때, $${v}$의 값을 구하세요.`, choices: ch.choices, answer: ch.answer, solution: `$${v}${op}${ps(sa)}=${sb}$에서 $${v}=${ans}$이다.` };
    }
  });

  T.push({
    id: 'c2m1intcalcn062', gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const top = R.nz(-12, 12), l1 = R.nz(-15, 15), bl = R.nz(-12, 12), br = R.nz(-12, 12);
        const s = top + l1 + bl, a = s - bl - br, b = s - top - br;
        const ask = R.pick(['a', 'b', 'a+b']), ans = ask === 'a' ? a : ask === 'b' ? b : a + b;
        return {
          question: `세 줄에 놓인 세 수의 합이 모두 같을 때, $${ask}$의 값을 구하세요.\n(첫째 줄) $${top}$, $${l1}$, $${bl}$\n(둘째 줄) $${bl}$, $a$, $${br}$\n(셋째 줄) $${top}$, $b$, $${br}$`,
          answer: ans,
          solution: `한 줄의 세 수의 합은 $${top}+${ps(l1)}+${ps(bl)}=${s}$이다. 둘째 줄에서 $a=${a}$, 셋째 줄에서 $b=${b}$이므로 $${ask}=${ans}$이다.`
        };
      }
      if (m === 1) {
        const top = R.nz(-12, 12), l1 = R.nz(-15, 15), bl = R.nz(-12, 12), bm = R.nz(-12, 12);
        const s = top + l1 + bl, a = s - bl - bm, b = s - top - a;
        const ask = R.pick(['a', 'b', 'a+b']), ans = ask === 'a' ? a : ask === 'b' ? b : a + b;
        return {
          question: `세 줄에 놓인 세 수의 합이 모두 같을 때, $${ask}$의 값을 구하세요.\n(첫째 줄) $${top}$, $${l1}$, $${bl}$\n(둘째 줄) $${bl}$, $${bm}$, $a$\n(셋째 줄) $${top}$, $b$, $a$`,
          answer: ans,
          solution: `한 줄의 세 수의 합은 $${top}+${ps(l1)}+${ps(bl)}=${s}$이다. 둘째 줄에서 $a=${a}$, 셋째 줄에서 $b=${b}$이므로 $${ask}=${ans}$이다.`
        };
      }
      const top = R.nz(-80, 80), l1 = R.nz(-90, 90), bl = R.nz(-80, 80), br = R.nz(-80, 80);
      const s = top + l1 + bl, a = s - bl - br, b = s - top - br;
      const st = (top / 10).toFixed(1), sl = (l1 / 10).toFixed(1), sbl = (bl / 10).toFixed(1), sbr = (br / 10).toFixed(1), ss = (s / 10).toFixed(1);
      const sa = Number((a / 10).toFixed(1)), sb = Number((b / 10).toFixed(1)), sab = Number(((a + b) / 10).toFixed(1));
      const ask = R.pick(['a', 'b', 'a+b']), ans = ask === 'a' ? sa : ask === 'b' ? sb : sab;
      return {
        question: `세 줄에 놓인 세 수의 합이 모두 같을 때, $${ask}$의 값을 구하세요.\n(첫째 줄) $${st}$, $${sl}$, $${sbl}$\n(둘째 줄) $${sbl}$, $a$, $${sbr}$\n(셋째 줄) $${st}$, $b$, $${sbr}$`,
        answer: ans,
        solution: `한 줄의 세 수의 합은 $${st}+${ps(sl)}+${ps(sbl)}=${ss}$이다. 둘째 줄에서 $a=${sa}$, 셋째 줄에서 $b=${sb}$이므로 $${ask}=${ans}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1intcalcn063', gen(R) {
      const m = R.int(0, 3);
      if (m === 0) {
        const k = R.pick([2, 3, 4]), nums = [];
        for (let i = 0; i < k; i++) nums.push(R.nz(-9, 9));
        const ex = nums.map(ps).join(' \\times '), ans = nums.reduce((a, b) => a * b, 1);
        const ch = fc(R, ans, 1);
        return { question: `다음을 계산하세요.\n$${ex}$`, choices: ch.choices, answer: ch.answer, solution: `$${ex}=${ans}$이다.` };
      }
      if (m === 1) {
        const d1 = R.pick([2, 3, 4, 5, 6, 7, 8, 9]), d2 = R.pick([2, 3, 4, 5, 6, 7, 8, 9]);
        let n1 = R.nz(-9, 9), n2 = R.nz(-9, 9);
        if (H.gcd(n1, d1) > 1) n1 = R.pick([-1, 1]); if (H.gcd(n2, d2) > 1) n2 = R.pick([-1, 1]);
        const fa = ps(H.frac(n1, d1)), fb = ps(H.frac(n2, d2));
        const nn = n1 * n2, dd = d1 * d2, ch = fc(R, nn, dd);
        return { question: `다음을 계산하세요.\n$${fa} \\times ${fb}$`, choices: ch.choices, answer: ch.answer, solution: `$${fa} \\times ${fb}=${H.frac(nn, dd)}$이다.` };
      }
      if (m === 2) {
        const d1 = R.pick([2, 3, 4, 5, 6]), d2 = R.pick([2, 3, 4, 5, 6]), d3 = R.pick([2, 3, 4, 5, 6]);
        const n1 = R.nz(-7, 7), n2 = R.nz(-7, 7), n3 = R.nz(-7, 7);
        const f1 = ps(H.frac(n1, d1)), f2 = ps(H.frac(n2, d2)), f3 = ps(H.frac(n3, d3));
        const nn = n1 * n2 * n3, dd = d1 * d2 * d3, ch = fc(R, nn, dd);
        return { question: `다음을 계산하세요.\n$${f1} \\times ${f2} \\times ${f3}$`, choices: ch.choices, answer: ch.answer, solution: `$${f1} \\times ${f2} \\times ${f3}=${H.frac(nn, dd)}$이다.` };
      }
      const a = R.nz(-35, 35), d2 = R.pick([2, 3, 4, 5, 6]), n2 = R.nz(-7, 7);
      const sa = ps((a / 10).toFixed(1)), sb = ps(H.frac(n2, d2));
      const nn = a * n2, dd = 10 * d2, ch = fc(R, nn, dd);
      return { question: `다음을 계산하세요.\n$${sa} \\times ${sb}$`, choices: ch.choices, answer: ch.answer, solution: `$${sa} \\times ${sb}=${ps(H.frac(a, 10))} \\times ${sb}=${H.frac(nn, dd)}$이다.` };
    }
  });

  T.push({
    id: 'c1m1intcalcn064', gen(R) {
      const d1 = R.pick([3, 4, 5, 6]), n1 = R.pick([-1, 1]) * (d1 - 1);
      const d2 = R.pick([2, 3, 4, 5]), n2 = R.pick([-1, 1]) * (d2 + 1);
      const k = R.nz(-6, 6) * d1;
      const f1 = ps(H.frac(n1, d1)), f2 = ps(k), f3 = ps(H.frac(n2, d2));
      const ask = R.pick([0, 1, 2]);
      const box = `$${f1} \\times ${f2} \\times ${f3}$\n$=${f2} \\times ${f1} \\times ${f3}$  $\\cdots$ ㉠\n$=${f2} \\times \\lbrace ${f1} \\times ${f3} \\rbrace$  $\\cdots$ ㉡`;
      if (ask === 0) {
        const ch = H.choices(R, '곱셈의 교환법칙', ['곱셈의 결합법칙', '분배법칙', '덧셈의 교환법칙', '덧셈의 결합법칙']);
        return { question: `다음 계산 과정에서 ㉠에 이용된 계산 법칙을 고르세요.\n${box}`, choices: ch.choices, answer: ch.answer, solution: `두 수의 곱셈 순서를 바꾸었으므로 ㉠에 이용된 계산 법칙은 곱셈의 교환법칙이다.` };
      }
      if (ask === 1) {
        const ch = H.choices(R, '곱셈의 결합법칙', ['곱셈의 교환법칙', '분배법칙', '덧셈의 교환법칙', '덧셈의 결합법칙']);
        return { question: `다음 계산 과정에서 ㉡에 이용된 계산 법칙을 고르세요.\n${box}`, choices: ch.choices, answer: ch.answer, solution: `곱셈에서 묶는 순서를 바꾸었으므로 ㉡에 이용된 계산 법칙은 곱셈의 결합법칙이다.` };
      }
      const ch = H.choices(R, '㉠ 곱셈의 교환법칙, ㉡ 곱셈의 결합법칙', ['㉠ 곱셈의 결합법칙, ㉡ 곱셈의 교환법칙', '㉠ 곱셈의 교환법칙, ㉡ 분배법칙', '㉠ 분배법칙, ㉡ 곱셈의 결합법칙', '㉠ 덧셈의 교환법칙, ㉡ 덧셈의 결합법칙']);
      return { question: `다음 계산 과정에서 ㉠, ㉡에 이용된 계산 법칙을 바르게 짝지은 것을 고르세요.\n${box}`, choices: ch.choices, answer: ch.answer, solution: `㉠은 곱하는 순서를 바꾼 곱셈의 교환법칙이고, ㉡은 묶어서 곱하는 곱셈의 결합법칙이다.` };
    }
  });

  T.push({
    id: 'c1m1intcalcn065', gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const d = R.pick([3, 4, 5, 6, 8, 9]), q = R.nz(-5, 5), a = d * q, b = R.nz(-9, 9);
        const n = R.pick([-1, 1]) * R.pick([1, d - 1]);
        const sa = ps(a), sb = ps(b), sc = ps(H.frac(n, d)), p1 = q * n, ans = p1 * b;
        return {
          question: `다음을 계산하세요.\n$${sa} \\times ${sb} \\times ${sc}$`,
          answer: ans,
          solution: `$${sa} \\times ${sb} \\times ${sc}=\\lbrace ${sa} \\times ${sc} \\rbrace \\times ${sb}=${ps(p1)} \\times ${sb}=${ans}$이다.`
        };
      }
      if (m === 1) {
        const p = R.pick([2, 3, 4, 5]), q = R.pick([2, 3, 4, 5]);
        const n1 = R.pick([-1, 1]) * p * R.int(1, 3), d1 = q;
        const n3 = R.pick([-1, 1]) * q * R.int(1, 3), d3 = p;
        const b = R.nz(-8, 8);
        const f1 = ps(H.frac(n1, d1)), fb = ps(b), f3 = ps(H.frac(n3, d3));
        const p1 = (n1 * n3) / (d1 * d3), ans = p1 * b;
        return {
          question: `다음을 계산하세요.\n$${f1} \\times ${fb} \\times ${f3}$`,
          answer: ans,
          solution: `$${f1} \\times ${fb} \\times ${f3}=\\lbrace ${f1} \\times ${f3} \\rbrace \\times ${fb}=${ps(p1)} \\times ${fb}=${ans}$이다.`
        };
      }
      const a = R.pick([-25, -20, -10, -5, -4, -2, 2, 4, 5, 10, 20, 25]);
      const c = Math.abs(a) === 25 ? R.pick([-4, 4]) : Math.abs(a) === 20 ? R.pick([-5, 5]) : Math.abs(a) === 10 ? R.pick([-10, 10]) : Math.abs(a) === 5 ? R.pick([-2, 2, -20, 20]) : R.pick([-25, 25, -5, 5]);
      const b = R.nz(-19, 19), sa = ps(a), sb = ps(b), sc = ps(c), p1 = a * c, ans = p1 * b;
      return {
        question: `다음을 계산하세요.\n$${sa} \\times ${sb} \\times ${sc}$`,
        answer: ans,
        solution: `$${sa} \\times ${sb} \\times ${sc}=\\lbrace ${sa} \\times ${sc} \\rbrace \\times ${sb}=${ps(p1)} \\times ${sb}=${ans}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1intcalcn066', gen(R) {
      const m = R.int(0, 3);
      if (m === 0) {
        const b = R.int(2, 9), e = R.pick([2, 3]), t = R.int(0, 2);
        const p = Math.pow(b, e);
        let ex, ans;
        if (t === 0) { ex = `-${b}^{${e}}`; ans = -p; }
        else if (t === 1) { ex = `(-${b})^{${e}}`; ans = e % 2 === 0 ? p : -p; }
        else { ex = `-(-${b})^{${e}}`; ans = e % 2 === 0 ? -p : p; }
        const ch = fc(R, ans, 1);
        return { question: `다음을 계산하세요.\n$${ex}$`, choices: ch.choices, answer: ch.answer, solution: `$${ex}=${ans}$이다.` };
      }
      if (m === 1) {
        const d = R.int(2, 7), n = R.int(1, d - 1), e = R.pick([2, 3]);
        const outNeg = R.pick([true, false]), inNeg = R.pick([true, false]);
        const pn = Math.pow(n, e), pd = Math.pow(d, e);
        const sgn = (outNeg ? -1 : 1) * (inNeg && e % 2 === 1 ? -1 : 1);
        const ex = `${outNeg ? '-' : ''}\\left(${inNeg ? '-' : ''}\\frac{${n}}{${d}}\\right)^{${e}}`;
        const ch = fc(R, sgn * pn, pd);
        return { question: `다음을 계산하세요.\n$${ex}$`, choices: ch.choices, answer: ch.answer, solution: `$${ex}=${H.frac(sgn * pn, pd)}$이다.` };
      }
      if (m === 2) {
        const a = R.nz(-4, 4), b = R.nz(-4, 4), c = R.nz(-5, 5);
        const e1 = R.pick([2, 3]), e2 = R.pick([1, 2, 3]);
        const sa = a < 0 ? `(${a})^{${e1}}` : `${a}^{${e1}}`;
        const sb = e2 === 1 ? H.par(b) : b < 0 ? `(${b})^{${e2}}` : `${b}^{${e2}}`;
        const sc = H.par(c);
        const ans = Math.pow(a, e1) * Math.pow(b, e2) * c, ch = fc(R, ans, 1);
        return { question: `다음을 계산하세요.\n$${sa} \\times ${sb} \\times ${sc}$`, choices: ch.choices, answer: ch.answer, solution: `$${sa} \\times ${sb} \\times ${sc}=${Math.pow(a, e1)} \\times ${H.par(Math.pow(b, e2))} \\times ${sc}=${ans}$이다.` };
      }
      const d = R.pick([2, 3, 4, 5]), n = R.pick([-1, 1]) * R.int(1, d + 1);
      const e1 = R.pick([2, 3]), e2 = R.pick([2, 3]), k = R.pick([-1, 1]) * d;
      const ex = `\\left(${H.frac(n, d)}\\right)^{${e1}} \\times (${k})^{${e2}}`;
      const nn = Math.pow(n, e1) * Math.pow(k, e2), dd = Math.pow(d, e1), ch = fc(R, nn, dd);
      return { question: `다음을 계산하세요.\n$${ex}$`, choices: ch.choices, answer: ch.answer, solution: `$${ex}=${H.frac(Math.pow(n, e1), dd)} \\times ${H.par(Math.pow(k, e2))}=${H.frac(nn, dd)}$이다.` };
    }
  });

  T.push({
    id: 'c1m1intcalcn067', gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const n = R.int(10, 150), outNeg = R.pick([false, false, true]);
        const ex = `${outNeg ? '-' : ''}(-1)^{${n}}`;
        const ans = (outNeg ? -1 : 1) * (n % 2 === 0 ? 1 : -1);
        return { question: `다음을 계산하세요.\n$${ex}$`, answer: ans, solution: `$${n}$은 ${n % 2 === 0 ? '짝수' : '홀수'}이므로 $(-1)^{${n}}=${n % 2 === 0 ? 1 : -1}$이고, $${ex}=${ans}$이다.` };
      }
      if (m === 1) {
        const n1 = R.int(5, 99), n2 = R.int(5, 99), op = R.pick(['+', '-', '\\times']);
        const v1 = n1 % 2 === 0 ? 1 : -1, v2 = n2 % 2 === 0 ? 1 : -1;
        const ans = op === '+' ? v1 + v2 : op === '-' ? v1 - v2 : v1 * v2;
        const ex = `(-1)^{${n1}} ${op} (-1)^{${n2}}`;
        return { question: `다음을 계산하세요.\n$${ex}$`, answer: ans, solution: `$(-1)^{${n1}}=${v1}$, $(-1)^{${n2}}=${v2}$이므로 $${ex}=${H.par(v1)} ${op} ${H.par(v2)}=${ans}$이다.` };
      }
      const n1 = R.int(10, 80), n2 = R.int(10, 80), n3 = R.int(10, 80);
      const o1 = R.pick(['+', '-']), o2 = R.pick(['+', '-']);
      const v1 = n1 % 2 === 0 ? 1 : -1, v2 = n2 % 2 === 0 ? 1 : -1, v3 = n3 % 2 === 0 ? 1 : -1;
      const ans = v1 + (o1 === '+' ? v2 : -v2) + (o2 === '+' ? v3 : -v3);
      const ex = `(-1)^{${n1}}${o1}(-1)^{${n2}}${o2}(-1)^{${n3}}`;
      return { question: `다음을 계산하세요.\n$${ex}$`, answer: ans, solution: `$(-1)^{${n1}}=${v1}$, $(-1)^{${n2}}=${v2}$, $(-1)^{${n3}}=${v3}$이므로 $${ex}=${ans}$이다.` };
    }
  });

  T.push({
    id: 'c1m1intcalcn068', gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const d1 = R.pick([2, 3, 4, 5, 6]), d2 = R.pick([3, 4, 5, 6, 8]);
        const k = H.lcm(d1, d2) * R.int(1, 3), n1 = R.int(1, d1 - 1), n2 = R.int(1, d2 - 1);
        const op = R.pick(['+', '-']), f1 = H.frac(n1, d1), f2 = H.frac(n2, d2);
        const nn = op === '+' ? n1 * d2 + n2 * d1 : n1 * d2 - n2 * d1, dd = d1 * d2;
        const ch = fc(R, nn, dd);
        return {
          question: `다음 식에서 $\\square$ 안에 알맞은 수를 고르세요.\n$${k} \\times \\left(${f1}${op}${f2}\\right) = ${k} \\times \\square$`,
          choices: ch.choices, answer: ch.answer,
          solution: `$${f1}${op}${f2}=${H.frac(nn, dd)}$이므로 $\\square$ 안에 알맞은 수는 $${H.frac(nn, dd)}$이다.`
        };
      }
      if (m === 1) {
        const d1 = R.pick([2, 3, 4, 5, 6]), d2 = R.pick([2, 3, 4, 5, 6]);
        const k = H.lcm(d1, d2) * R.int(1, 3), n1 = R.int(1, d1 - 1), n2 = R.int(1, d2 - 1);
        const op = R.pick(['+', '-']), f1 = H.frac(n1, d1), f2 = H.frac(n2, d2);
        const v1 = (k * n1) / d1, v2 = (k * n2) / d2, askFirst = R.pick([true, false]);
        const ans = askFirst ? v1 : v2;
        const eq = askFirst ? `\\square ${op} ${v2}` : `${v1} ${op} \\square`;
        return {
          question: `분배법칙을 이용하여 계산할 때, $\\square$ 안에 알맞은 수를 구하세요.\n$\\left(${f1}${op}${f2}\\right) \\times ${k} = ${f1} \\times ${k} ${op} ${f2} \\times ${k} = ${eq}$`,
          answer: ans,
          solution: `$${f1} \\times ${k}=${v1}$, $${f2} \\times ${k}=${v2}$이므로 $\\square$ 안에 알맞은 수는 $${ans}$이다.`
        };
      }
      const a = R.nz(-15, 15), b = R.nz(-15, 15), c = R.nz(-15, 15), op = R.pick(['+', '-']);
      const askA = R.pick([true, false]), ans = askA ? a : c;
      const eq = askA ? `\\square \\times ${H.par(b)} ${op} ${H.par(a)} \\times ${H.par(c)}` : `${H.par(a)} \\times ${H.par(b)} ${op} ${H.par(a)} \\times \\square`;
      return {
        question: `분배법칙을 나타낸 다음 등식에서 $\\square$ 안에 알맞은 수를 구하세요.\n$${H.par(a)} \\times \\left\\lbrace ${H.par(b)} ${op} ${H.par(c)} \\right\\rbrace = ${eq}$`,
        answer: ans,
        solution: `분배법칙에 의하여 $${H.par(a)} \\times \\left\\lbrace ${H.par(b)} ${op} ${H.par(c)} \\right\\rbrace = ${H.par(a)} \\times ${H.par(b)} ${op} ${H.par(a)} \\times ${H.par(c)}$이므로 $\\square=${ans}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1intcalcn069', gen(R) {
      const m = R.int(0, 3);
      if (m === 0) {
        const d1 = R.pick([2, 3, 4, 6, 9]), d2 = R.pick([2, 3, 4, 6, 9]);
        const k = H.lcm(d1, d2) * R.int(1, 3), n1 = R.nz(-5, 5), n2 = R.nz(-5, 5);
        const f1 = H.par(H.frac(n1, d1)), f2 = H.par(H.frac(n2, d2)), op = R.pick(['+', '-']);
        const v1 = (k * n1) / d1, v2 = (k * n2) / d2, ans = op === '+' ? v1 + v2 : v1 - v2;
        return {
          question: `다음을 계산하세요.\n$${k} \\times \\left\\lbrace ${f1} ${op} ${f2} \\right\\rbrace$`,
          answer: ans,
          solution: `분배법칙을 이용하면 $${k} \\times ${f1} ${op} ${k} \\times ${f2} = ${v1} ${op} ${H.par(v2)} = ${ans}$이다.`
        };
      }
      if (m === 1) {
        const a = R.int(11, 49), base = R.pick([100, 1000]), r = R.nz(-5, 15);
        const b = base + r, ans = a * b, op = r > 0 ? '+' : '-';
        return {
          question: `분배법칙을 이용하여 다음을 계산하세요.\n$${a} \\times ${b}$`,
          answer: ans,
          solution: `$${a} \\times ${b} = ${a} \\times (${base}${op}${Math.abs(r)}) = ${a * base}${op}${a * Math.abs(r)} = ${ans}$이다.`
        };
      }
      if (m === 2) {
        const sum = R.pick([10, 100, -100]), b = R.int(12, 88), c = sum - b;
        const a = R.nz(-45, 45) / (Math.abs(sum) === 100 ? 10 : 1);
        const sa = H.par(a), sb = H.par(b), sc = H.par(c), ans = Math.round(a * sum);
        return {
          question: `다음을 계산하세요.\n$${sb} \\times ${sa} + ${sc} \\times ${sa}$`,
          answer: ans,
          solution: `분배법칙을 이용하면 $\\left\\lbrace ${sb}+${sc} \\right\\rbrace \\times ${sa} = ${sum} \\times ${sa} = ${ans}$이다.`
        };
      }
      const ab = R.nz(-25, 25), abc = R.nz(-25, 25), ac = abc - ab;
      const op = R.pick(['+', '-']), askVal = op === '+' ? ac : -ac;
      return {
        question: `세 수 $a$, $b$, $c$에 대하여 $a \\times b = ${ab}$이고 $a \\times (b${op}c) = ${abc}$일 때, $a \\times c$의 값을 구하세요.`,
        answer: askVal,
        solution: `$a \\times (b${op}c) = a \\times b ${op} a \\times c = ${abc}$이고 $a \\times b = ${ab}$이므로 $${ab} ${op} a \\times c = ${abc}$에서 $a \\times c = ${askVal}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1intcalcn070', gen(R) {
      const m = R.int(0, 3);
      if (m === 0) {
        const a = R.pick([-12, -10, -9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12]);
        const ch = fc(R, 1, a);
        return { question: `${H.m(a, '의')} 역수를 고르세요.`, choices: ch.choices, answer: ch.answer, solution: `$${H.par(a)} \\times ${H.par(H.frac(1, a))}=1$이므로 ${H.m(a, '의')} 역수는 $${H.frac(1, a)}$이다.` };
      }
      if (m === 1) {
        const a = R.nz(-25, 25); if (a === 10 || a === -10) return this.gen(R);
        const sa = (a / 10).toFixed(1), ch = fc(R, 10, a);
        return { question: `${H.m(sa, '의')} 역수를 고르세요.`, choices: ch.choices, answer: ch.answer, solution: `$${sa}=${H.frac(a, 10)}$이므로 ${H.m(sa, '의')} 역수는 $${H.frac(10, a)}$이다.` };
      }
      if (m === 2) {
        const d = R.int(2, 13), n = R.nz(-13, 13);
        if (H.gcd(n, d) > 1) return this.gen(R);
        const f = H.frac(n, d), ch = fc(R, d, n);
        return { question: `${H.m(f, '의')} 역수를 고르세요.`, choices: ch.choices, answer: ch.answer, solution: `$${H.par(f)} \\times ${H.par(H.frac(d, n))}=1$이므로 ${H.m(f, '의')} 역수는 $${H.frac(d, n)}$이다.` };
      }
      const w = R.int(1, 3), d = R.int(2, 11), n = R.int(1, d - 1);
      if (H.gcd(n, d) > 1) return this.gen(R);
      const sgn = R.pick(['', '-']), impN = (sgn ? -1 : 1) * (w * d + n);
      const mf = `${sgn}${w}\\frac{${n}}{${d}}`, ch = fc(R, d, impN);
      return { question: `${H.m(mf, '의')} 역수를 고르세요.`, choices: ch.choices, answer: ch.answer, solution: `$${mf}=${H.frac(impN, d)}$이므로 역수는 $${H.frac(d, impN)}$이다.` };
    }
  });

  T.push({
    id: 'c1m1intcalcn071', gen(R) {
      const m = R.int(0, 3);
      if (m === 0) {
        const a = R.nz(-45, 45), b = R.nz(-18, 18);
        const sa = ps(a), sb = ps(b), ch = fc(R, a, b);
        return { question: `다음을 계산하세요.\n$${sa} \\div ${sb}$`, choices: ch.choices, answer: ch.answer, solution: `$${sa} \\div ${sb} = ${sa} \\times ${ps(H.frac(1, b))} = ${H.frac(a, b)}$이다.` };
      }
      if (m === 1) {
        const d1 = R.pick([2, 3, 4, 5, 6, 8, 9, 10]), d2 = R.pick([2, 3, 4, 5, 6, 8, 9, 10]);
        const n1 = R.nz(-15, 15), n2 = R.nz(-15, 15);
        const fa = ps(H.frac(n1, d1)), fb = ps(H.frac(n2, d2)), fbInv = ps(H.frac(d2, n2));
        const nn = n1 * d2, dd = d1 * n2, ch = fc(R, nn, dd);
        return { question: `다음을 계산하세요.\n$${fa} \\div ${fb}$`, choices: ch.choices, answer: ch.answer, solution: `$${fa} \\div ${fb} = ${fa} \\times ${fbInv} = ${H.frac(nn, dd)}$이다.` };
      }
      if (m === 2) {
        const a = R.nz(-35, 35), d2 = R.pick([2, 3, 4, 5, 6, 8, 10]), n2 = R.nz(-12, 12);
        const sa = ps((a / 10).toFixed(1)), fb = ps(H.frac(n2, d2));
        const nn = a * d2, dd = 10 * n2, ch = fc(R, nn, dd);
        return { question: `다음을 계산하세요.\n$${sa} \\div ${fb}$`, choices: ch.choices, answer: ch.answer, solution: `$${sa} \\div ${fb} = ${ps(H.frac(a, 10))} \\times ${ps(H.frac(d2, n2))} = ${H.frac(nn, dd)}$이다.` };
      }
      const a = R.nz(-20, 20), d2 = R.pick([2, 3, 4, 5, 6]), n2 = R.nz(-7, 7), c = R.nz(-8, 8);
      const sa = ps(a), fb = ps(H.frac(n2, d2)), sc = ps(c);
      const nn = a * d2, dd = n2 * c, ch = fc(R, nn, dd);
      return { question: `다음을 계산하세요.\n$${sa} \\div ${fb} \\div ${sc}$`, choices: ch.choices, answer: ch.answer, solution: `$${sa} \\div ${fb} \\div ${sc} = ${sa} \\times ${ps(H.frac(d2, n2))} \\times ${ps(H.frac(1, c))} = ${H.frac(nn, dd)}$이다.` };
    }
  });

  T.push({
    id: 'c1m1intcalcn072', gen(R) {
      const m = R.int(0, 3);
      if (m === 0) {
        const b = R.nz(-9, 9), q = R.nz(-9, 9), a = b * q, c = R.nz(-9, 9);
        const sa = ps(a), sb = ps(b), sc = ps(c), ans = q * c, ch = fc(R, ans, 1);
        return { question: `다음을 계산하세요.\n$${sa} \\div ${sb} \\times ${sc}$`, choices: ch.choices, answer: ch.answer, solution: `$${sa} \\div ${sb} \\times ${sc} = ${ps(q)} \\times ${sc} = ${ans}$이다.` };
      }
      if (m === 1) {
        const d1 = R.pick([2, 3, 4, 5, 6, 7]), d2 = R.pick([2, 3, 4, 5, 6, 7]), d3 = R.pick([2, 3, 4, 5, 6, 7]);
        const n1 = R.nz(-9, 9), n2 = R.nz(-9, 9), n3 = R.nz(-9, 9);
        const f1 = ps(H.frac(n1, d1)), f2 = ps(H.frac(n2, d2)), f3 = ps(H.frac(n3, d3));
        const o1 = R.pick(['\\div', '\\times']), o2 = o1 === '\\div' ? R.pick(['\\times', '\\div']) : '\\div';
        const nn = n1 * (o1 === '\\times' ? n2 : d2) * (o2 === '\\times' ? n3 : d3);
        const dd = d1 * (o1 === '\\times' ? d2 : n2) * (o2 === '\\times' ? d3 : n3);
        const ch = fc(R, nn, dd);
        return { question: `다음을 계산하세요.\n$${f1} ${o1} ${f2} ${o2} ${f3}$`, choices: ch.choices, answer: ch.answer, solution: `나눗셈을 역수의 곱셈으로 바꾸어 계산하면 $${f1} ${o1} ${f2} ${o2} ${f3} = ${H.frac(nn, dd)}$이다.` };
      }
      if (m === 2) {
        const a = R.nz(-5, 5), e = R.pick([2, 3]), b = R.nz(-8, 8), c = R.nz(-8, 8);
        const pa = Math.pow(a, e), sa = `(${a})^{${e}}`, sb = ps(b), sc = ps(c);
        const ch = fc(R, pa * b, c);
        return { question: `다음을 계산하세요.\n$${sa} \\times ${sb} \\div ${sc}$`, choices: ch.choices, answer: ch.answer, solution: `$${sa} \\times ${sb} \\div ${sc} = ${pa} \\times ${sb} \\times ${ps(H.frac(1, c))} = ${H.frac(pa * b, c)}$이다.` };
      }
      const a = R.nz(-12, 12), d1 = R.pick([2, 3, 4, 5]), n1 = R.nz(-5, 5);
      const d2 = R.pick([2, 3, 4]), n2 = R.pick([-1, 1]) * R.int(1, d2 + 1), e = R.pick([2, 3]);
      const sa = ps(a), f1 = ps(H.frac(n1, d1)), f2 = `\\left(${H.frac(n2, d2)}\\right)^{${e}}`;
      const pn2 = Math.pow(n2, e), pd2 = Math.pow(d2, e);
      const nn = a * d1 * pn2, dd = n1 * pd2, ch = fc(R, nn, dd);
      return { question: `다음을 계산하세요.\n$${sa} \\div ${f1} \\times ${f2}$`, choices: ch.choices, answer: ch.answer, solution: `$${sa} \\div ${f1} \\times ${f2} = ${sa} \\times ${ps(H.frac(d1, n1))} \\times ${ps(H.frac(pn2, pd2))} = ${H.frac(nn, dd)}$이다.` };
    }
  });

  return { unit: 'm1_intcalc', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m1intcalcn058", "c1m1intcalcn059", "c1m1intcalcn060", "c2m1intcalcn061", "c2m1intcalcn062", "c1m1intcalcn063", "c1m1intcalcn064", "c1m1intcalcn065", "c1m1intcalcn066", "c1m1intcalcn067", "c1m1intcalcn068", "c1m1intcalcn069", "c1m1intcalcn070", "c1m1intcalcn071", "c1m1intcalcn072"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
    id: 'c1m1intcalcn073',
    gen(R) {
      const m = R.int(0, 2);
      const a = R.nz(-12, -2), b = R.int(2, 6), c = R.int(2, 5), d = R.int(2, 4), e = R.int(2, 9);
      let expr, ord, w, sol;
      if (m === 0) {
        expr = `(${a}) \\underset{\\text{㉠}}{+} \\frac{1}{${b}} \\underset{\\text{㉡}}{\\times} (-${c}) \\underset{\\text{㉢}}{^{${d}}}`;
        ord = '㉢, ㉡, ㉠';
        w = ['㉠, ㉡, ㉢', '㉡, ㉢, ㉠', '㉢, ㉠, ㉡', '㉠, ㉢, ㉡', '㉡, ㉠, ㉢'];
        sol = `혼합 계산은 거듭제곱, 곱셈과 나눗셈, 덧셈과 뺄셈 순서로 계산하므로 계산 순서는 ${ord}이다.`;
      } else if (m === 1) {
        expr = `${e} \\underset{\\text{㉠}}{\\div} (-${c}) \\underset{\\text{㉡}}{^{${d}}} \\underset{\\text{㉢}}{+} \\frac{${b}}{${b + 1}}`;
        ord = '㉡, ㉠, ㉢';
        w = ['㉠, ㉡, ㉢', '㉢, ㉡, ㉠', '㉡, ㉢, ㉠', '㉠, ㉢, ㉡', '㉢, ㉠, ㉡'];
        sol = `거듭제곱을 먼저 계산한 뒤 나눗셈, 덧셈 순서로 계산하므로 계산 순서는 ${ord}이다.`;
      } else {
        expr = `${e} \\underset{\\text{㉠}}{\\times} \\left\\lbrace ${b} \\underset{\\text{㉡}}{\\div} (-${c}) \\underset{\\text{㉢}}{^{2}} \\underset{\\text{㉣}}{+} ${d} \\right\\rbrace`;
        ord = '㉢, ㉡, ㉣, ㉠';
        w = ['㉠, ㉡, ㉢, ㉣', '㉢, ㉣, ㉡, ㉠', '㉡, ㉢, ㉣, ㉠', '㉢, ㉡, ㉠, ㉣', '㉣, ㉡, ㉢, ㉠'];
        sol = `괄호 안의 거듭제곱, 나눗셈, 덧셈을 차례로 계산한 뒤 곱셈을 하므로 계산 순서는 ${ord}이다.`;
      }
      const ch = H.choices(R, ord, w);
      return {
        question: `다음 식의 계산 순서를 바르게 나열한 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  T.push({
    id: 'c1m1intcalcn074',
    gen(R) {
      const m = R.int(0, 3);
      let expr, ans, sol;
      if (m === 0) {
        const a = R.int(2, 7), b = R.int(2, 6), d = R.nz(-7, -2), q = R.int(2, 6), c = -d * q;
        ans = a * b + q;
        expr = `${a} \\times ${b} - ${c} \\div (${d})`;
        sol = `$${expr} = ${a * b} - (${-q}) = ${ans}$이다.`;
      } else if (m === 1) {
        const a = R.nz(-5, -2), b = R.int(2, 6), d = R.nz(-6, -2), q = R.int(-5, 5) || 2;
        const c = a * b - d * q;
        ans = q;
        expr = `\\left\\lbrace (${a}) \\times ${b} - ${H.par(c)} \\right\\rbrace \\div (${d})`;
        sol = `$${expr} = \\left\\lbrace ${a * b} - ${H.par(c)} \\right\\rbrace \\div (${d}) = ${d * q} \\div (${d}) = ${ans}$이다.`;
      } else if (m === 2) {
        const a = R.int(2, 4), b = R.int(2, 5), d = R.nz(-6, -2), q = R.int(1, 5), c = -d * q;
        const p = a * a;
        ans = p * b + q;
        expr = `(-${a})^{2} \\times ${b} - ${c} \\div (${d})`;
        sol = `$${expr} = ${p} \\times ${b} - ${c} \\div (${d}) = ${p * b} - (${-q}) = ${ans}$이다.`;
      } else {
        const a = R.int(1, 6), d = R.int(2, 6), k = R.int(1, 4), c = R.int(2, 5), b = d * k - c;
        ans = a + k;
        expr = `${a} + \\left\\lbrace ${b} - (-1)^{3} \\times ${c} \\right\\rbrace \\div ${d}`;
        sol = `$${expr} = ${a} + \\left\\lbrace ${b} - (-${c}) \\right\\rbrace \\div ${d} = ${a} + ${d * k} \\div ${d} = ${ans}$이다.`;
      }
      return {
        question: `다음을 계산하세요.\n$${expr}$`,
        answer: ans,
        solution: sol
      };
    }
  });

  return { unit: 'm1_intcalc', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m1intcalcn074"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
    id: 'c1m1intcalc01', gen(R) {
      const f = R.int(0, 2);
      if (f === 0) {
        const a = R.nz(-35, 35), b = R.nz(-35, 35);
        const sa = a > 0 ? `+${a}` : `${a}`;
        const sb = b > 0 ? `+${b}` : `${b}`;
        const ans = a + b;
        return {
          question: `다음을 계산하세요.\n$\\left(${sa}\\right) + \\left(${sb}\\right)$`,
          answer: ans,
          solution: `$\\left(${sa}\\right) + \\left(${sb}\\right) = ${ans}$이다.`
        };
      } else if (f === 1) {
        const a = R.nz(-50, 50), b = R.nz(-50, 50);
        const va = a / 10, vb = b / 10;
        const sa = va > 0 ? `+${va}` : `${va}`;
        const sb = vb > 0 ? `+${vb}` : `${vb}`;
        const ans = (a + b) / 10;
        return {
          question: `다음을 계산하세요.\n$\\left(${sa}\\right) + \\left(${sb}\\right)$`,
          answer: ans,
          solution: `$\\left(${sa}\\right) + \\left(${sb}\\right) = ${ans}$이다.`
        };
      } else {
        const d1 = R.int(2, 6), d2 = R.int(2, 6);
        const n1 = R.nz(-9, 9), n2 = R.nz(-9, 9);
        const fa = H.frac(n1, d1), fb = H.frac(n2, d2);
        const sa = n1 > 0 ? `+${fa}` : fa;
        const sb = n2 > 0 ? `+${fb}` : fb;
        const num = n1 * d2 + n2 * d1, den = d1 * d2;
        const corr = `$${H.frac(num, den)}$`;
        const wrongs = [
          `$${H.frac(n1 * d2 - n2 * d1, den)}$`,
          `$${H.frac(-num, den)}$`,
          `$${H.frac(num + d1, den)}$`,
          `$${H.frac(num - d2, den)}$`,
          `$${H.frac(num + den, den)}$`,
          `$${H.frac(num - den, den)}$`
        ];
        const ch = H.choices(R, corr, wrongs);
        return {
          question: `다음을 계산한 값을 고르세요.\n$\\left(${sa}\\right) + \\left(${sb}\\right)$`,
          choices: ch.choices, answer: ch.answer,
          solution: `통분하여 계산하면 $\\left(${sa}\\right) + \\left(${sb}\\right) = ${H.frac(num, den)}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1intcalc02', gen(R) {
      const f = R.int(0, 2);
      if (f === 0) {
        const a = R.nz(-35, 35), b = R.nz(-35, 35);
        const sa = a > 0 ? `+${a}` : `${a}`;
        const sb = b > 0 ? `+${b}` : `${b}`;
        const ans = a - b;
        return {
          question: `다음을 계산하세요.\n$\\left(${sa}\\right) - \\left(${sb}\\right)$`,
          answer: ans,
          solution: `$\\left(${sa}\\right) - \\left(${sb}\\right) = ${ans}$이다.`
        };
      } else if (f === 1) {
        const a = R.nz(-50, 50), b = R.nz(-50, 50);
        const va = a / 10, vb = b / 10;
        const sa = va > 0 ? `+${va}` : `${va}`;
        const sb = vb > 0 ? `+${vb}` : `${vb}`;
        const ans = (a - b) / 10;
        return {
          question: `다음을 계산하세요.\n$\\left(${sa}\\right) - \\left(${sb}\\right)$`,
          answer: ans,
          solution: `$\\left(${sa}\\right) - \\left(${sb}\\right) = ${ans}$이다.`
        };
      } else {
        const d1 = R.int(2, 6), d2 = R.int(2, 6);
        const n1 = R.nz(-9, 9), n2 = R.nz(-9, 9);
        const fa = H.frac(n1, d1), fb = H.frac(n2, d2);
        const sa = n1 > 0 ? `+${fa}` : fa;
        const sb = n2 > 0 ? `+${fb}` : fb;
        const num = n1 * d2 - n2 * d1, den = d1 * d2;
        const corr = `$${H.frac(num, den)}$`;
        const wrongs = [
          `$${H.frac(n1 * d2 + n2 * d1, den)}$`,
          `$${H.frac(-num, den)}$`,
          `$${H.frac(num + d1, den)}$`,
          `$${H.frac(num - d2, den)}$`,
          `$${H.frac(num + den, den)}$`,
          `$${H.frac(num - den, den)}$`
        ];
        const ch = H.choices(R, corr, wrongs);
        return {
          question: `다음을 계산한 값을 고르세요.\n$\\left(${sa}\\right) - \\left(${sb}\\right)$`,
          choices: ch.choices, answer: ch.answer,
          solution: `뺄셈을 덧셈으로 바꾸어 계산하면 $\\left(${sa}\\right) - \\left(${sb}\\right) = ${H.frac(num, den)}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1intcalc03', gen(R) {
      const f = R.int(0, 2);
      if (f === 0) {
        const a = R.nz(-15, 15), b = R.nz(-15, 15), c = R.nz(-15, 15);
        const op1 = R.int(0, 1) ? '+' : '-';
        const op2 = R.int(0, 1) ? '+' : '-';
        const sa = a > 0 ? `+${a}` : `${a}`;
        const sb = b > 0 ? `+${b}` : `${b}`;
        const sc = c > 0 ? `+${c}` : `${c}`;
        const ans = a + (op1 === '+' ? b : -b) + (op2 === '+' ? c : -c);
        return {
          question: `다음을 계산하세요.\n$\\left(${sa}\\right) ${op1} \\left(${sb}\\right) ${op2} \\left(${sc}\\right)$`,
          answer: ans,
          solution: `주어진 식을 계산하면 $${ans}$이다.`
        };
      } else if (f === 1) {
        const a = R.int(1, 20), b = R.int(1, 20), c = R.int(1, 20), d = R.int(1, 20);
        const s1 = R.int(0, 1) ? '+' : '-';
        const s2 = R.int(0, 1) ? '+' : '-';
        const s3 = R.int(0, 1) ? '+' : '-';
        const ans = a + (s1 === '+' ? b : -b) + (s2 === '+' ? c : -c) + (s3 === '+' ? d : -d);
        return {
          question: `다음을 계산하세요.\n$${a} ${s1} ${b} ${s2} ${c} ${s3} ${d}$`,
          answer: ans,
          solution: `$${a} ${s1} ${b} ${s2} ${c} ${s3} ${d} = ${ans}$이다.`
        };
      } else {
        const a = R.int(10, 80), b = R.int(10, 80), c = R.int(10, 80);
        const s1 = R.int(0, 1) ? '+' : '-';
        const s2 = R.int(0, 1) ? '+' : '-';
        const va = a / 10, vb = b / 10, vc = c / 10;
        const ans = (a + (s1 === '+' ? b : -b) + (s2 === '+' ? c : -c)) / 10;
        return {
          question: `다음을 계산하세요.\n$${va} ${s1} ${vb} ${s2} ${vc}$`,
          answer: ans,
          solution: `$${va} ${s1} ${vb} ${s2} ${vc} = ${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1intcalc04', gen(R) {
      const f = R.int(0, 2);
      if (f === 0) {
        const a = R.nz(-25, 25), b = R.nz(-25, 25);
        const isBig = R.int(0, 1) === 0;
        const ans = isBig ? a + b : a - b;
        return {
          question: `$${a}$보다 $${b}$만큼 ${isBig ? '큰' : '작은'} 수를 구하세요.`,
          answer: ans,
          solution: `$${a}$보다 $${b}$만큼 ${isBig ? '큰' : '작은'} 수는 $${a} ${isBig ? '+' : '-'} ${H.par(b)} = ${ans}$이다.`
        };
      } else if (f === 1) {
        const a = R.nz(-50, 50) / 10, b = R.nz(-50, 50) / 10;
        const isAdd = R.int(0, 1) === 0;
        const sb = b > 0 ? `+${b}` : `${b}`;
        const ans = Math.round((isAdd ? b - a : b + a) * 10) / 10;
        const eq = isAdd ? `a + \\left(${sb}\\right) = ${a}` : `a - \\left(${sb}\\right) = ${a}`;
        const realAns = Math.round((isAdd ? a - b : a + b) * 10) / 10;
        return {
          question: `다음 등식을 만족시키는 유리수 $a$의 값을 구하세요.\n$${eq}$`,
          answer: realAns,
          solution: `$${eq}$에서 $a = ${a} ${isAdd ? '-' : '+'} \\left(${sb}\\right) = ${realAns}$이다.`
        };
      } else {
        const d1 = R.int(2, 6), d2 = R.int(2, 6);
        const n1 = R.nz(-7, 7), n2 = R.nz(-7, 7);
        const isAdd = R.int(0, 1) === 0;
        const f1 = H.frac(n1, d1), f2 = H.frac(n2, d2);
        const sf1 = n1 > 0 ? `+${f1}` : f1;
        const eq = isAdd ? `a + \\left(${sf1}\\right) = ${f2}` : `a - \\left(${sf1}\\right) = ${f2}`;
        const num = isAdd ? (n2 * d1 - n1 * d2) : (n2 * d1 + n1 * d2);
        const den = d1 * d2;
        const corr = `$${H.frac(num, den)}$`;
        const wrongs = [
          `$${H.frac(isAdd ? n2 * d1 + n1 * d2 : n2 * d1 - n1 * d2, den)}$`,
          `$${H.frac(-num, den)}$`,
          `$${H.frac(num + d1, den)}$`,
          `$${H.frac(num - d2, den)}$`,
          `$${H.frac(num + den, den)}$`
        ];
        const ch = H.choices(R, corr, wrongs);
        return {
          question: `유리수 $a$에 대하여 $${eq}$일 때, $a$의 값을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$a = ${f2} ${isAdd ? '-' : '+'} \\left(${sf1}\\right) = ${H.frac(num, den)}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1intcalc05', gen(R) {
      const f = R.int(0, 2);
      if (f === 0) {
        const a = R.nz(-15, 15), b = R.nz(-12, 12);
        const sa = a > 0 ? `+${a}` : `${a}`;
        const sb = b > 0 ? `+${b}` : `${b}`;
        const ans = a * b;
        return {
          question: `다음을 계산하세요.\n$\\left(${sa}\\right) \\times \\left(${sb}\\right)$`,
          answer: ans,
          solution: `$\\left(${sa}\\right) \\times \\left(${sb}\\right) = ${ans}$이다.`
        };
      } else if (f === 1) {
        const d1 = R.int(2, 7), d2 = R.int(2, 7);
        const k1 = R.nz(-5, 5), k2 = R.nz(-5, 5);
        const n1 = k1 * d2, n2 = k2;
        const m = d1 * R.nz(-4, 4);
        const f1 = H.frac(n1, d1), f2 = H.frac(n2, d2);
        const sf1 = n1 > 0 ? `+${f1}` : f1;
        const sf2 = n2 > 0 ? `+${f2}` : f2;
        const sm = m > 0 ? `+${m}` : `${m}`;
        const ans = (n1 * m * n2) / (d1 * d2);
        return {
          question: `다음을 계산하세요.\n$\\left(${sf1}\\right) \\times \\left(${sm}\\right) \\times \\left(${sf2}\\right)$`,
          answer: ans,
          solution: `부호를 정하고 약분하여 계산하면 $${ans}$이다.`
        };
      } else {
        const pair = R.pick([[2, 5], [4, 25], [8, 125], [5, 2], [25, 4]]);
        const s1 = R.int(0, 1) ? -1 : 1;
        const s2 = R.int(0, 1) ? -1 : 1;
        const a = pair[0] * s1, c = pair[1] * s2;
        const b = R.nz(-45, 45);
        const sa = a > 0 ? `+${a}` : `${a}`;
        const sb = b > 0 ? `+${b}` : `${b}`;
        const sc = c > 0 ? `+${c}` : `${c}`;
        const ans = a * b * c;
        return {
          question: `다음을 계산하세요.\n$\\left(${sa}\\right) \\times \\left(${sb}\\right) \\times \\left(${sc}\\right)$`,
          answer: ans,
          solution: `곱셈의 교환법칙과 결합법칙을 이용하면 $\\left(${sa}\\right) \\times \\left(${sc}\\right) \\times \\left(${sb}\\right) = ${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1intcalc06', gen(R) {
      const f = R.int(0, 2);
      if (f === 0) {
        const base = R.int(2, 6);
        const exp = base <= 3 ? R.int(2, 4) : R.int(2, 3);
        const mode = R.int(0, 1);
        let expr, ans;
        if (mode === 0) {
          expr = `-${base}^{${exp}}`;
          ans = -Math.pow(base, exp);
        } else {
          expr = `\\left(-${base}\\right)^{${exp}}`;
          ans = Math.pow(-base, exp);
        }
        return {
          question: `다음을 계산하세요.\n$${expr}$`,
          answer: ans,
          solution: `$${expr} = ${ans}$이다.`
        };
      } else if (f === 1) {
        const n1 = R.int(10, 99), n2 = R.int(10, 99);
        const op = R.int(0, 1) ? '+' : '-';
        const v1 = n1 % 2 === 0 ? 1 : -1;
        const v2 = n2 % 2 === 0 ? 1 : -1;
        const ans = op === '+' ? v1 + v2 : v1 - v2;
        return {
          question: `다음을 계산하세요.\n$\\left(-1\\right)^{${n1}} ${op} \\left(-1\\right)^{${n2}}$`,
          answer: ans,
          solution: `$\\left(-1\\right)^{${n1}} = ${v1}$, $\\left(-1\\right)^{${n2}} = ${v2}$이므로 계산하면 $${ans}$이다.`
        };
      } else {
        const d = R.int(2, 4);
        const n = R.nz(-5, 5);
        const k = R.nz(-3, 3);
        const m = d * d * k;
        const expr = `\\left(${H.frac(n, d)}\\right)^{2} \\times ${H.par(m)}`;
        const ans = n * n * k;
        return {
          question: `다음을 계산하세요.\n$${expr}$`,
          answer: ans,
          solution: `$\\left(${H.frac(n, d)}\\right)^{2} = ${H.frac(n * n, d * d)}$이므로 $${H.frac(n * n, d * d)} \\times ${H.par(m)} = ${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1intcalc07', gen(R) {
      const f = R.int(0, 2);
      if (f === 0) {
        const d1 = R.int(2, 6), d2 = R.int(2, 6);
        const l = H.lcm(d1, d2);
        const mult = l * R.int(1, 3);
        const n1 = R.nz(-5, 5), n2 = R.nz(-5, 5);
        const op = R.int(0, 1) ? '+' : '-';
        const t1 = (mult / d1) * n1;
        const t2 = (mult / d2) * n2;
        const ans = op === '+' ? t1 + t2 : t1 - t2;
        return {
          question: `다음을 계산하세요.\n$${mult} \\times \\left\\lbrace ${H.par(H.frac(n1, d1))} ${op} ${H.par(H.frac(n2, d2))} \\right\\rbrace$`,
          answer: ans,
          solution: `분배법칙을 이용하면 $${t1} ${op} ${H.par(t2)} = ${ans}$이다.`
        };
      } else if (f === 1) {
        const sum = R.pick([10, 100]);
        const b = R.int(11, sum - 11);
        const c = sum - b;
        const a = R.nz(-35, 35) / (sum === 100 ? 10 : 1);
        const ans = Math.round(a * sum);
        return {
          question: `다음을 계산하세요.\n$${b} \\times ${H.par(a)} + ${c} \\times ${H.par(a)}$`,
          answer: ans,
          solution: `분배법칙을 이용하면 $\\left(${b} + ${c}\\right) \\times ${H.par(a)} = ${sum} \\times ${H.par(a)} = ${ans}$이다.`
        };
      } else {
        const ab = R.nz(-30, 30);
        const ac = R.nz(-30, 30);
        const ans = ab + ac;
        return {
          question: `세 수 $a$, $b$, $c$에 대하여 $a \\times b = ${ab}$, $a \\times c = ${ac}$일 때, $a \\times \\left(b + c\\right)$의 값을 구하세요.`,
          answer: ans,
          solution: `분배법칙에 의하여 $a \\times \\left(b + c\\right) = a \\times b + a \\times c = ${ab} + ${H.par(ac)} = ${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1intcalc08', gen(R) {
      const f = R.int(0, 2);
      if (f === 0) {
        const b = R.nz(-12, 12);
        const ans = R.nz(-12, 12);
        const a = b * ans;
        const sa = a > 0 ? `+${a}` : `${a}`;
        const sb = b > 0 ? `+${b}` : `${b}`;
        return {
          question: `다음을 계산하세요.\n$\\left(${sa}\\right) \\div \\left(${sb}\\right)$`,
          answer: ans,
          solution: `$\\left(${sa}\\right) \\div \\left(${sb}\\right) = ${ans}$이다.`
        };
      } else if (f === 1) {
        const n = R.nz(-6, 6);
        const d = R.int(2, 9);
        const k = R.nz(-6, 6);
        const a = n * k;
        const ans = d * k;
        return {
          question: `다음을 계산하세요.\n$${H.par(a)} \\div ${H.par(H.frac(n, d))}$`,
          answer: ans,
          solution: `나눗셈을 역수의 곱셈으로 바꾸면 $${H.par(a)} \\times ${H.par(H.frac(d, n))} = ${ans}$이다.`
        };
      } else {
        const d1 = R.int(2, 7), d2 = R.int(2, 7);
        const n1 = R.nz(-8, 8), n2 = R.nz(-8, 8);
        const f1 = H.frac(n1, d1), f2 = H.frac(n2, d2);
        const sf1 = n1 > 0 ? `+${f1}` : f1;
        const sf2 = n2 > 0 ? `+${f2}` : f2;
        const num = n1 * d2, den = d1 * n2;
        const corr = `$${H.frac(num, den)}$`;
        const wrongs = [
          `$${H.frac(-num, den)}$`,
          `$${H.frac(den, num)}$`,
          `$${H.frac(-den, num)}$`,
          `$${H.frac(n1 * n2, d1 * d2)}$`,
          `$${H.frac(num + den, den)}$`
        ];
        const ch = H.choices(R, corr, wrongs);
        return {
          question: `다음을 계산한 값을 고르세요.\n$\\left(${sf1}\\right) \\div \\left(${sf2}\\right)$`,
          choices: ch.choices, answer: ch.answer,
          solution: `$\\left(${sf1}\\right) \\times \\left(${H.frac(d2, n2)}\\right) = ${H.frac(num, den)}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1intcalc09', gen(R) {
      const f = R.int(0, 2);
      if (f === 0) {
        const b = R.nz(-9, 9);
        const q = R.nz(-8, 8);
        const a = b * q;
        const c = R.nz(-9, 9);
        const ans = q * c;
        return {
          question: `다음을 계산하세요.\n$${H.par(a)} \\div ${H.par(b)} \\times ${H.par(c)}$`,
          answer: ans,
          solution: `앞에서부터 차례로 계산하면 $${q} \\times ${H.par(c)} = ${ans}$이다.`
        };
      } else if (f === 1) {
        const base = R.nz(-4, 4);
        const exp = R.int(2, 3);
        const p = Math.pow(base, exp);
        const c = R.nz(-6, 6);
        const k = R.nz(-5, 5);
        const b = c * k;
        const ans = p * k;
        return {
          question: `다음을 계산하세요.\n$\\left(${base}\\right)^{${exp}} \\times ${H.par(b)} \\div ${H.par(c)}$`,
          answer: ans,
          solution: `거듭제곱을 먼저 계산하면 $${p} \\times ${H.par(b)} \\div ${H.par(c)} = ${ans}$이다.`
        };
      } else {
        const d1 = R.int(2, 6), d2 = R.int(2, 6);
        const n2 = R.nz(-5, 5);
        const k = R.nz(-4, 4);
        const a = d1 * n2 * k;
        const n1 = R.nz(-5, 5);
        const ans = k * n1 * d2;
        return {
          question: `다음을 계산하세요.\n$${H.par(a)} \\times ${H.par(H.frac(n1, d1))} \\div ${H.par(H.frac(n2, d2))}$`,
          answer: ans,
          solution: `나눗셈을 곱셈으로 바꾸어 계산하면 $${H.par(a)} \\times ${H.par(H.frac(n1, d1))} \\times ${H.par(H.frac(d2, n2))} = ${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1intcalc10', gen(R) {
      const f = R.int(0, 2);
      if (f === 0) {
        const a = R.nz(-15, 15);
        const c = R.nz(-8, 8);
        const q = R.nz(-7, 7);
        const b = c * q;
        const d = R.nz(-6, 6);
        const op = R.int(0, 1) ? '+' : '-';
        const ans = op === '+' ? a + q * d : a - q * d;
        return {
          question: `다음을 계산하세요.\n$${a} ${op} ${H.par(b)} \\div ${H.par(c)} \\times ${H.par(d)}$`,
          answer: ans,
          solution: `곱셈과 나눗셈을 먼저 계산하면 $${a} ${op} ${H.par(q * d)} = ${ans}$이다.`
        };
      } else if (f === 1) {
        const a = R.nz(-12, 12);
        const b = R.int(2, 12);
        const base = R.pick([-3, -2, -1, 2, 3]);
        const exp = Math.abs(base) === 1 ? R.int(3, 9) : R.int(2, 3);
        const p = Math.pow(base, exp);
        const c = R.nz(-5, 5);
        const inner = b - p * c;
        const d = R.nz(-6, 6);
        const ans = a + inner * d;
        return {
          question: `다음을 계산하세요.\n$${a} + \\left\\lbrace ${b} - \\left(${base}\\right)^{${exp}} \\times ${H.par(c)} \\right\\rbrace \\times ${H.par(d)}$`,
          answer: ans,
          solution: `괄호 안의 거듭제곱과 곱셈을 먼저 계산하면 $${a} + ${H.par(inner)} \\times ${H.par(d)} = ${ans}$이다.`
        };
      } else {
        const a = R.int(1, 15);
        const d1 = R.int(2, 6);
        const n1 = R.nz(-5, 5);
        const d2 = R.int(2, 5);
        const k = R.nz(-4, 4);
        const inner = n1 * k;
        const ans = a - k * d2;
        return {
          question: `다음을 계산하세요.\n$${a} - \\left\\lbrace ${H.par(H.frac(n1, d1))} \\times ${H.par(d1 * k)} \\right\\rbrace \\div ${H.par(H.frac(n1, d2))}$`,
          answer: ans,
          solution: `중괄호 안을 먼저 계산하면 $${inner}$이므로 $${a} - ${H.par(inner)} \\times ${H.par(H.frac(d2, n1))} = ${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c2m1intcalc01', gen(R) {
      const f = R.int(0, 2);
      if (f === 0) {
        const a = R.nz(-25, 25);
        const b = R.int(0, 4) === 0 ? 0 : (R.int(0, 4) === 1 ? -a : R.nz(-25, 25));
        const sa = a > 0 ? `+${a}` : `${a}`;
        const sb = b === 0 ? '0' : (b > 0 ? `\\left(+${b}\\right)` : `\\left(${b}\\right)`);
        const ans = a + b;
        return {
          question: `다음을 계산하세요.\n$\\left(${sa}\\right) + ${sb}$`,
          answer: ans,
          solution: `$\\left(${sa}\\right) + ${sb} = ${ans}$이다.`
        };
      } else if (f === 1) {
        const a = R.int(1, 15), b = R.nz(-15, 15);
        const dir = b > 0 ? '오른쪽' : '왼쪽';
        const sb = b > 0 ? `+${b}` : `${b}`;
        const ans = a + b;
        return {
          question: `수직선 위에서 원점으로부터 오른쪽으로 $${a}$만큼 이동한 후, 다시 ${dir}으로 $${Math.abs(b)}$만큼 이동한 점이 나타내는 수를 구하세요.`,
          answer: ans,
          solution: `수직선 위의 이동을 덧셈식으로 나타내면 $\\left(+${a}\\right) + \\left(${sb}\\right) = ${ans}$이다.`
        };
      } else {
        const a = R.int(2, 20), b = R.int(2, 20), c = R.int(2, 20);
        const sa = `+${a}`, sb = `-${b}`, sc = `+${c}`;
        const ans = a - b + c;
        return {
          question: `다음을 계산하세요.\n$\\left(${sa}\\right) + \\left(${sb}\\right) + \\left(${sc}\\right)$`,
          answer: ans,
          solution: `덧셈의 계산 법칙을 이용하여 양수끼리 먼저 더하면 $\\left(+${a + c}\\right) + \\left(${sb}\\right) = ${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c2m1intcalc02', gen(R) {
      const f = R.int(0, 2);
      if (f === 0) {
        const b = R.nz(-12, 12);
        const k = R.nz(-12, 12);
        const isMul = R.int(0, 1) === 0;
        const a = isMul ? R.nz(-12, 12) : b * k;
        const sa = a > 0 ? `+${a}` : `${a}`;
        const sb = b > 0 ? `+${b}` : `${b}`;
        const op = isMul ? '\\times' : '\\div';
        const ans = isMul ? a * b : k;
        return {
          question: `다음을 계산하세요.\n$\\left(${sa}\\right) ${op} \\left(${sb}\\right)$`,
          answer: ans,
          solution: `$\\left(${sa}\\right) ${op} \\left(${sb}\\right) = ${ans}$이다.`
        };
      } else if (f === 1) {
        const base = R.nz(-5, -2);
        const exp = R.int(2, 4);
        const ans = Math.pow(base, exp);
        return {
          question: `다음을 계산하세요.\n$\\left(${base}\\right)^{${exp}}$`,
          answer: ans,
          solution: `$\\left(${base}\\right)^{${exp}} = ${ans}$이다.`
        };
      } else {
        const d1 = R.int(2, 7), d2 = R.int(2, 7);
        let n1 = R.int(1, 9), n2 = R.int(1, 9);
        while (H.gcd(n1, d1) !== 1) n1++;
        while (H.gcd(n2, d2) !== 1) n2++;
        const s1 = R.int(0, 1) ? '+' : '-';
        const s2 = R.int(0, 1) ? '+' : '-';
        const sign = (s1 === s2) ? 1 : -1;
        const num = sign * n1 * n2, den = d1 * d2;
        const corr = `$${H.frac(num, den)}$`;
        const wrongs = [
          `$${H.frac(-num, den)}$`,
          `$${H.frac(sign * n1 * d2, d1 * n2)}$`,
          `$${H.frac(-sign * n1 * d2, d1 * n2)}$`,
          `$${H.frac(num + den, den)}$`,
          `$${H.frac(num - den, den)}$`
        ];
        const ch = H.choices(R, corr, wrongs);
        return {
          question: `다음을 계산한 값을 고르세요.\n$\\left(${s1}\\frac{${n1}}{${d1}}\\right) \\times \\left(${s2}\\frac{${n2}}{${d2}}\\right)$`,
          choices: ch.choices, answer: ch.answer,
          solution: `$\\left(${s1}\\frac{${n1}}{${d1}}\\right) \\times \\left(${s2}\\frac{${n2}}{${d2}}\\right) = ${H.frac(num, den)}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c2m1intcalc03', gen(R) {
      const f = R.int(0, 2);
      if (f === 0) {
        const n = R.nz(-15, 15);
        return {
          question: `$${H.frac(1, n)}$의 역수를 구하세요.`,
          answer: n,
          solution: `곱하여 $1$이 되는 수이므로 $${H.frac(1, n)}$의 역수는 $${n}$이다.`
        };
      } else if (f === 1) {
        const d = R.int(2, 13);
        let n = R.int(2, 15);
        while (H.gcd(n, d) !== 1) n++;
        const isNeg = R.int(0, 1) === 0;
        const orig = (isNeg ? '-' : '') + H.frac(n, d);
        const rev = (isNeg ? '-' : '') + H.frac(d, n);
        const oppOrig = (isNeg ? '' : '-') + H.frac(n, d);
        const oppRev = (isNeg ? '' : '-') + H.frac(d, n);
        const ch = H.choices(R, `$${rev}$`, [`$${oppRev}$`, `$${orig}$`, `$${oppOrig}$`, `$1$`]);
        return {
          question: `$${orig}$의 역수를 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$${orig} \\times ${H.par(rev)} = 1$이므로 역수는 $${rev}$이다.`
        };
      } else {
        const num = R.pick([2, 3, 4, 6, 7, 8, 9, 12, 14, 15, 16, 18, 24, 25]);
        const isNeg = R.int(0, 1) === 0;
        const dec = (isNeg ? -num : num) / 10;
        const rev = H.frac(isNeg ? -10 : 10, num);
        const oppRev = H.frac(isNeg ? 10 : -10, num);
        const origFrac = H.frac(isNeg ? -num : num, 10);
        const oppOrig = H.frac(isNeg ? num : -num, 10);
        const ch = H.choices(R, `$${rev}$`, [`$${oppRev}$`, `$${origFrac}$`, `$${oppOrig}$`, `$${isNeg ? num : -num}$`]);
        return {
          question: `$${dec}$의 역수를 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$${dec} = ${origFrac}$이므로 역수는 $${rev}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c2m1intcalc04', gen(R) {
      const f = R.int(0, 2);
      const a = R.int(2, 19), b = R.int(2, 9), e = R.int(2, 3), c = R.int(2, 15), d = R.int(2, 9);
      let expr, corr, wrongs;
      if (f === 0) {
        const op1 = R.pick(['\\div', '\\times']);
        const op2 = R.pick(['+', '-']);
        expr = `${a} ${op1} \\left(-${b}\\right)^{${e}} ${op2} \\frac{${c}}{${d}}`;
        corr = `거듭제곱, ${op1 === '\\div' ? '나눗셈' : '곱셈'}, ${op2 === '+' ? '덧셈' : '뺄셈'}`;
        wrongs = [
          `${op1 === '\\div' ? '나눗셈' : '곱셈'}, 거듭제곱, ${op2 === '+' ? '덧셈' : '뺄셈'}`,
          `거듭제곱, ${op2 === '+' ? '덧셈' : '뺄셈'}, ${op1 === '\\div' ? '나눗셈' : '곱셈'}`,
          `${op2 === '+' ? '덧셈' : '뺄셈'}, 거듭제곱, ${op1 === '\\div' ? '나눗셈' : '곱셈'}`,
          `${op1 === '\\div' ? '나눗셈' : '곱셈'}, ${op2 === '+' ? '덧셈' : '뺄셈'}, 거듭제곱`
        ];
      } else if (f === 1) {
        const op1 = R.pick(['+', '-']);
        const op2 = R.pick(['\\times', '\\div']);
        expr = `\\left(-${a}\\right) ${op1} \\frac{1}{${d}} ${op2} \\left(-${b}\\right)^{${e}}`;
        corr = `거듭제곱, ${op2 === '\\times' ? '곱셈' : '나눗셈'}, ${op1 === '+' ? '덧셈' : '뺄셈'}`;
        wrongs = [
          `${op1 === '+' ? '덧셈' : '뺄셈'}, ${op2 === '\\times' ? '곱셈' : '나눗셈'}, 거듭제곱`,
          `${op2 === '\\times' ? '곱셈' : '나눗셈'}, 거듭제곱, ${op1 === '+' ? '덧셈' : '뺄셈'}`,
          `거듭제곱, ${op1 === '+' ? '덧셈' : '뺄셈'}, ${op2 === '\\times' ? '곱셈' : '나눗셈'}`,
          `${op1 === '+' ? '덧셈' : '뺄셈'}, 거듭제곱, ${op2 === '\\times' ? '곱셈' : '나눗셈'}`
        ];
      } else {
        expr = `${a} \\times \\left\\lbrace ${c} \\div \\left(-${b}\\right)^{${e}} + ${d} \\right\\rbrace - \\frac{1}{10}`;
        corr = '거듭제곱, 나눗셈, 덧셈, 곱셈, 뺄셈';
        wrongs = [
          '곱셈, 나눗셈, 거듭제곱, 덧셈, 뺄셈',
          '거듭제곱, 덧셈, 나눗셈, 곱셈, 뺄셈',
          '거듭제곱, 나눗셈, 곱셈, 덧셈, 뺄셈',
          '나눗셈, 거듭제곱, 덧셈, 곱셈, 뺄셈'
        ];
      }
      const ch = H.choices(R, corr, wrongs);
      return {
        question: `다음 식의 계산 순서를 바르게 나열한 것을 고르세요.\n$${expr}$`,
        choices: ch.choices, answer: ch.answer,
        solution: `거듭제곱과 괄호 안의 곱셈·나눗셈을 먼저 계산하므로 바른 계산 순서는 '${corr}'이다.`
      };
    }
  });

  return {
    unit: 'm1_intcalc',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m1intcalc01", "c1m1intcalc02", "c1m1intcalc03", "c1m1intcalc04", "c1m1intcalc05", "c1m1intcalc06", "c1m1intcalc07", "c1m1intcalc08", "c1m1intcalc09", "c1m1intcalc10", "c2m1intcalc01", "c2m1intcalc02", "c2m1intcalc03", "c2m1intcalc04"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
    id: 'h5intcalc01',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const a = R.pick([2, 3, 4]);
        const exp = R.pick([2, 3]);
        const p = Math.pow(-a, exp);
        const k = R.nz(-5, 5);
        const b = R.pick([2, 3, 4, 6]);
        const mid = k * b;
        const ans = p * k;
        const expr = `(-${a})^{${exp}} \\times ${H.par(mid)} \\div (+${b})`;
        return {
          question: `${H.m(expr, '을를')} 계산한 값을 구하세요.`,
          answer: ans,
          solution: `$(-${a})^{${exp}}=${p}$이므로 $${p}\\times ${H.par(mid)}\\div ${b}=${ans}$이다.`
        };
      } else if (mode === 1) {
        const a = R.nz(-8, 8);
        const b = R.pick([2, 3, 4, 5]);
        const c = R.nz(-6, 6);
        const first = a * b;
        const ans = -a * c;
        const expr = `${H.par(first)} \\div (-${b}) \\times ${H.par(c)}`;
        return {
          question: `${H.m(expr, '을를')} 계산한 값을 구하세요.`,
          answer: ans,
          solution: `앞에서부터 차례대로 계산하면 $${H.par(first)}\\div (-${b})=${-a}$이고, $${H.par(-a)}\\times ${H.par(c)}=${ans}$이다.`
        };
      } else {
        const d1 = R.pick([3, 4, 5, 7]);
        const n1 = R.nz(-6, 6);
        const d2 = R.pick([2, 3, 5]);
        const n2 = R.nz(-5, 5);
        const k = R.nz(-4, 4);
        const f1 = H.frac(n1, d1);
        const f2 = H.frac(n2, d2);
        const f3 = H.frac(d1 * n2 * k, d2);
        const ans = n1 * k;
        const expr = `${H.par(f1)} \\div ${H.par(f2)} \\times ${H.par(f3)}`;
        return {
          question: `${H.m(expr, '을를')} 계산한 값을 구하세요.`,
          answer: ans,
          solution: `나눗셈을 역수의 곱셈으로 바꾸면 $${H.par(f1)}\\times ${H.par(H.frac(d2, n2))}\\times ${H.par(f3)}=${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'h5intcalc02',
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 8);
      const c = R.int(2, 6);
      const d = R.int(2, 4);
      const e = R.int(2, 7);
      const mode = R.int(0, 2);

      if (mode === 0) {
        const ordIdx = R.int(0, 4);
        const labels = ['㉣', '㉤', '㉢', '㉡', '㉠'];
        const words = ['가장 먼저', '두 번째로', '세 번째로', '네 번째로', '가장 마지막에'];
        const ch = H.choices(R, labels[ordIdx], labels.filter(x => x !== labels[ordIdx]));
        return {
          question: `다음 식을 계산할 때, ${words[ordIdx]} 계산해야 하는 연산을 고르세요.\n$${a}-\\left[ ${b}-\\left\\lbrace ${c}+(-${d})^{2}\\times ${e} \\right\\rbrace \\right]$\n(단, ㉠은 대괄호 앞의 뺄셈, ㉡은 중괄호 앞의 뺄셈, ㉢은 중괄호 안의 덧셈, ㉣은 거듭제곱 $(-${d})^{2}$, ㉤은 중괄호 안의 곱셈이다.)`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `거듭제곱을 가장 먼저 계산하고 소괄호, 중괄호, 대괄호 순서로 계산하므로 계산 순서는 ㉣, ㉤, ㉢, ㉡, ㉠이다. 따라서 ${words[ordIdx]} 계산해야 하는 연산은 ${labels[ordIdx]}이다.`
        };
      } else if (mode === 1) {
        const ch = H.choices(R, '㉣ - ㉢ - ㉡ - ㉠ - ㉤', [
          '㉢ - ㉣ - ㉡ - ㉠ - ㉤',
          '㉣ - ㉡ - ㉢ - ㉠ - ㉤',
          '㉠ - ㉣ - ㉢ - ㉡ - ㉤',
          '㉣ - ㉢ - ㉡ - ㉤ - ㉠'
        ]);
        return {
          question: `다음 식의 계산 순서를 차례대로 바르게 나열한 것을 고르세요.\n$${a}\\times \\left\\lbrace ${b}+${c}\\div (-${d})^{2} \\right\\rbrace -${e}$\n(단, ㉠은 중괄호 앞의 곱셈, ㉡은 중괄호 안의 덧셈, ㉢은 중괄호 안의 나눗셈, ㉣은 거듭제곱 $(-${d})^{2}$, ㉤은 중괄호 뒤의 뺄셈이다.)`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `중괄호 안의 거듭제곱 ㉣을 먼저 계산한 뒤 나눗셈 ㉢, 덧셈 ㉡을 계산하고, 중괄호 밖의 곱셈 ㉠, 뺄셈 ㉤ 순서로 계산하므로 ㉣ - ㉢ - ㉡ - ㉠ - ㉤이다.`
        };
      } else {
        const inner = c + d * d * e;
        const mid = b - inner;
        const ans = a - mid;
        const stepAsk = R.int(0, 2);
        const stepWords = ['두 번째(곱셈)', '세 번째(중괄호 안의 덧셈)', '네 번째(대괄호 안의 뺄셈)'];
        const stepAns = [d * d * e, inner, mid][stepAsk];
        return {
          question: `식 $${a}-\\left[ ${b}-\\left\\lbrace ${c}+(-${d})^{2}\\times ${e} \\right\\rbrace \\right]$을 계산 순서에 따라 차례대로 계산할 때, ${stepWords[stepAsk]}까지 계산한 결과의 값을 구하세요.`,
          answer: stepAns,
          solution: `거듭제곱 $(-${d})^{2}=${d * d}$을 가장 먼저 계산하고, 두 번째로 곱셈 $${d * d}\\times ${e}=${d * d * e}$, 세 번째로 중괄호 안의 덧셈 $${c}+${d * d * e}=${inner}$, 네 번째로 대괄호 안의 뺄셈 $${b}-${inner}=${mid}$ 순서로 계산한다. 따라서 구하는 값은 $${stepAns}$이다.`
        };
      }
    }
  });

  return {
    unit: 'm1_intcalc',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h5intcalc01", "h5intcalc02"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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


  ;


  ;


  ;


  ;


  T.push({
    id: 'intcalcx05',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const a = R.pick([2, 3, 4]);
        const exp = R.pick([2, 3]);
        const p = Math.pow(-a, exp);
        const k = R.nz(-5, 5);
        const b = R.pick([2, 3, 4, 6]);

        const mid = k * b;
        const ans = p * k;
        return {
          question: `$(-${a})^{${exp}} \\times ${H.par(mid)} \\div (+${b})$를 계산한 값을 구하세요.`,
          answer: ans,
          solution: `$(-${a})^{${exp}}=${p}$이므로 $${p}\\times ${H.par(mid)}\\div ${b}=${ans}$이다.`
        };
      } else if (mode === 1) {
        const a = R.nz(-8, 8);
        const b = R.pick([2, 3, 4, 5]);
        const c = R.nz(-6, 6);

        const first = a * b;
        const ans = -a * c;
        return {
          question: `$${H.par(first)} \\div (-${b}) \\times ${H.par(c)}$을 계산한 값을 구하세요.`,
          answer: ans,
          solution: `앞에서부터 차례대로 계산하면 $${H.par(first)}\\div (-${b})=${-a}$이고, ${H.par(-a)}\\times ${H.par(c)}=${ans}$이다.`
        };
      } else {
        const d1 = R.pick([3, 4, 5, 7]);
        const n1 = R.nz(-6, 6);
        const d2 = R.pick([2, 3, 5]);
        const n2 = R.nz(-5, 5);

        const k = R.nz(-4, 4);
        const f1 = H.frac(n1, d1);
        const f2 = H.frac(n2, d2);
        const f3 = H.frac(d1 * n2 * k, d2);

        const ans = n1 * k;
        return {
          question: `$${H.par(f1)} \\div ${H.par(f2)} \\times ${H.par(f3)}$을 계산한 값을 구하세요.`,
          answer: ans,
          solution: `나눗셈을 역수의 곱셈으로 바꾸면 $${H.par(f1)}\\times ${H.par(H.frac(d2, n2))}\\times ${H.par(f3)}=${ans}$이다.`
        };
      }
    }
  });


  ;


  T.push({
    id: 'intcalcx07',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const a = R.int(2, 5);
        const b = R.int(2, 4);
        const v1 = -(a * a);
        const v2 = a * a;
        const v3 = -(b * b * b);
        const ans = v1 + v2 - v3;
        return {
          question: `$-${a}^{2} + (-${a})^{2} - (-${b})^{3}$을 계산한 값을 구하세요.`,
          answer: ans,
          solution: `$-${a}^{2}=${v1}$, $(-${a})^{2}=${v2}$, $(-${b})^{3}=${v3}$이므로 $${v1}+${v2}-(${v3})=${ans}$이다.`
        };
      } else if (mode === 1) {
        const e1 = R.int(10, 60) * 2;
        const o1 = R.int(10, 60) * 2 + 1;
        const o2 = R.int(10, 60) * 2 - 1;
        const k1 = R.int(2, 9);
        const k2 = R.int(2, 9);

        const ans = k1 - k2 + 1;
        return {
          question: `$${k1} \\times (-1)^{${e1}} + ${k2} \\times (-1)^{${o1}} - (-1)^{${o2}}$의 값을 구하세요.`,
          answer: ans,
          solution: `$(-1)^{${e1}}=1$, $(-1)^{${o1}}=-1$, $(-1)^{${o2}}=-1$이므로 주어진 식은 $${k1}\\times 1 + ${k2}\\times (-1) - (-1)=${ans}$이다.`
        };
      } else {
        const a = R.pick([2, 3, 4]);
        const b = R.pick([2, 3]);
        const correct = `$(-${a})^{2} = ${a * a}$`;
        const wrongs = [
          `$-${a}^{2} = ${a * a}$`,
          `$(-${b})^{3} = ${b * b * b}$`,
          `$-(-${a})^{2} = ${a * a}$`,
          `$(-1)^{${R.int(5, 25) * 2 + 1}} = 1$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 중 거듭제곱의 계산 결과가 옳은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$-${a}^{2}=-${a * a}$, $(-${b})^{3}=-${b * b * b}$, $-(-${a})^{2}=-${a * a}$이고, $(-1)$의 홀수 제곱은 $-1$이다. 따라서 옳은 것은 ${correct}이다.`
        };
      }
    }
  });


  T.push({
    id: 'intcalcx08',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const pair = R.pick([
          [-4, -25],
          [4, -25],
          [-8, -125],
          [-2, -50],
          [5, -20]
        ]);
        const prod = pair[0] * pair[1];
        const k = R.nz(-19, 19);
        const ans = prod * k;
        return {
          question: `곱셈의 교환법칙과 결합법칙을 이용하여 $${H.par(pair[0])} \\times ${H.par(k)} \\times ${H.par(pair[1])}$을 계산한 값을 구하세요.`,
          answer: ans,
          solution: `곱셈의 교환법칙과 결합법칙을 이용하면 $\\lbrace ${H.par(pair[0])}\\times ${H.par(pair[1])} \\rbrace \\times ${H.par(k)} = ${prod}\\times ${H.par(k)} = ${ans}$이다.`
        };
      } else if (mode === 1) {
        const pool = R.sample([-7, -6, -5, -4, -3, 2, 3, 4, 5, 6], 4);
        let maxP = -Infinity;
        let minP = Infinity;
        for (let i = 0; i < 4; i++) {
          for (let j = i + 1; j < 4; j++) {
            const p = pool[i] * pool[j];
            if (p > maxP) maxP = p;
            if (p < minP) minP = p;
          }
        }
        const askMax = R.int(0, 1);
        return {
          question: `네 수 ${pool.map(x => `$${x}$`).join(', ')} 중에서 서로 다른 두 수를 뽑아 곱한 값 중 가장 ${askMax ? '큰' : '작은'} 값을 구하세요.`,
          answer: askMax ? maxP : minP,
          solution: `두 수의 곱을 비교하면 가장 큰 값은 $${maxP}$, 가장 작은 값은 $${minP}$이므로 구하는 값은 $${askMax ? maxP : minP}$이다.`
        };
      } else {
        const d1 = R.pick([3, 5, 7]);
        const d2 = R.pick([2, 4]);
        const k = R.nz(-6, 6);
        const f1 = H.frac(-d2, d1);
        const f2 = H.frac(-d1, d2);

        return {
          question: `다음 계산 과정에서 ㉠, ㉡에 이용된 계산 법칙을 차례대로 바르게 짝지은 것을 고르세요.\n$${H.par(f1)} \\times ${H.par(k)} \\times ${H.par(f2)}$\n$= ${H.par(k)} \\times ${H.par(f1)} \\times ${H.par(f2)}$ $\\cdots$ ㉠\n$= ${H.par(k)} \\times \\left\\lbrace ${H.par(f1)} \\times ${H.par(f2)} \\right\\rbrace$ $\\cdots$ ㉡\n$= ${k}$`,
          ...H.choices(R, '㉠ 곱셈의 교환법칙, ㉡ 곱셈의 결합법칙', [
            '㉠ 곱셈의 결합법칙, ㉡ 곱셈의 교환법칙',
            '㉠ 곱셈의 교환법칙, ㉡ 분배법칙',
            '㉠ 분배법칙, ㉡ 곱셈의 결합법칙',
            '㉠ 덧셈의 교환법칙, ㉡ 곱셈의 결합법칙'
          ]),
          solution: `㉠은 두 수의 곱하는 순서를 바꾸었으므로 곱셈의 교환법칙이고, ㉡은 묶어서 곱하는 순서를 정하였으므로 곱셈의 결합법칙이다.`
        };
      }
    }
  });


  ;


  T.push({
    id: 'intcalcx10',
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const dir1 = R.int(0, 1);
        const dir2 = R.int(0, 1);
        const m1 = R.int(2, 9);
        const m2 = R.int(2, 9);
        const a = dir1 ? m1 : -m1;
        const b = dir2 ? m2 : -m2;
        const c = a + b;
        const fmt = x => (x > 0 ? `+${x}` : `${x}`);
        const correct = `$(${fmt(a)})+(${fmt(b)})=${fmt(c)}$`;
        const wrongs = [
          `$(${fmt(a)})+(${fmt(-b)})=${fmt(a - b)}$`,
          `$(${fmt(-a)})+(${fmt(b)})=${fmt(-a + b)}$`,
          `$(${fmt(c)})+(${fmt(b)})=${fmt(c + b)}$`,
          `$(${fmt(a)})+(${fmt(c)})=${fmt(a + c)}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `수직선 위에서 원점 $0$에서 출발하여 ${dir1 ? '오른쪽' : '왼쪽'}으로 $${m1}$만큼 이동한 후, 다시 ${dir2 ? '오른쪽' : '왼쪽'}으로 $${m2}$만큼 이동하여 점 $${c}$에 도착하였습니다. 이 이동이 나타내는 덧셈식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `원점에서 ${dir1 ? '오른쪽' : '왼쪽'}으로 $${m1}$만큼 이동한 것은 $(${fmt(a)})$, 이어서 ${dir2 ? '오른쪽' : '왼쪽'}으로 $${m2}$만큼 이동한 것은 $(${fmt(b)})$를 더한 것이므로 ${correct}이다.`
        };
      } else {
        const d1 = R.pick([2, 4, 5]);
        const n1 = R.nz(-9, 9);
        if (H.gcd(Math.abs(n1), d1) !== 1) return this.gen(R);

        const dec10 = R.nz(-45, 45);
        const decStr = (dec10 > 0 ? `+${(dec10 / 10).toFixed(1)}` : `${(dec10 / 10).toFixed(1)}`);
        const f1 = (n1 > 0 ? `+${H.frac(n1, d1)}` : H.frac(n1, d1));
        ;
        const tot10 = n1 * (10 / d1) + dec10;
        const ans = tot10 / 10;
        return {
          question: `$\\left(${f1}\\right) + (${decStr})$을 계산한 값을 소수로 구하세요.`,
          answer: ans,
          solution: `$\\left(${f1}\\right)=${(n1 / d1).toFixed(1)}$이므로 $(${(n1 / d1).toFixed(1)})+(${decStr})=${ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'intcalcx11',
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const d1 = R.pick([5, 6, 7, 8, 9]);
        const n1 = R.int(1, d1 - 1);
        const k1 = R.nz(-3, 3);
        const n2 = k1 * d1 - n1;
        if (n2 === 0 || H.gcd(Math.abs(n1), d1) !== 1) return this.gen(R);
        const midInt = R.nz(-15, 15);
        const f1 = n1 > 0 ? `+${H.frac(n1, d1)}` : H.frac(n1, d1);
        const f2 = n2 > 0 ? `+${H.frac(n2, d1)}` : H.frac(n2, d1);
        const midStr = midInt > 0 ? `+${midInt}` : `${midInt}`;
        const ans = k1 + midInt;
        return {
          question: `덧셈의 계산 법칙을 이용하여 $\\left(${f1}\\right) + (${midStr}) + \\left(${f2}\\right)$을 계산한 값을 구하세요.`,
          answer: ans,
          solution: `덧셈의 교환법칙과 결합법칙을 이용하여 분모가 같은 두 분수를 먼저 더하면 $\\left\\lbrace \\left(${f1}\\right)+\\left(${f2}\\right) \\right\\rbrace + (${midStr}) = ${k1}+(${midStr})=${ans}$이다.`
        };
      } else {
        const a = R.int(11, 89);
        const c = 100 - a;
        const b = R.int(12, 75);
        const s = R.int(0, 1);
        const v1 = s ? -a : a;
        const v2 = s ? b : -b;
        const v3 = s ? -c : c;
        const fmt = x => (x > 0 ? `+${x}` : `${x}`);
        const ans = v1 + v2 + v3;
        return {
          question: `$(${fmt(v1)}) + (${fmt(v2)}) + (${fmt(v3)})$을 덧셈의 교환법칙과 결합법칙을 이용하여 계산한 값을 구하세요.`,
          answer: ans,
          solution: `부호가 같은 $(${fmt(v1)})$${H.josa(v1, '과와')} $(${fmt(v3)})$을 먼저 더하면 $(${fmt(v1 + v3)})+(${fmt(v2)})=${ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'intcalcx12',
    gen(R) {
      const mode = R.int(0, 1);
      const decPool = [
        ['-0.2', -5],
        ['-0.25', -4],
        ['-0.5', -2],
        ['0.2', 5],
        ['0.25', 4],
        ['0.5', 2],
        ['-0.1', -10],
        ['0.125', 8]
      ];
      const fracPool = [
        ['-\\frac{1}{3}', -3],
        ['-\\frac{1}{4}', -4],
        ['-\\frac{1}{6}', -6],
        ['-\\frac{1}{7}', -7],
        ['\\frac{1}{5}', 5],
        ['\\frac{1}{9}', 9],
        ['-\\frac{1}{8}', -8]
      ];
      if (mode === 0) {
        const [dTex, dRec] = R.pick(decPool);
        const [fTex, fRec] = R.pick(fracPool);
        const op = R.int(0, 1);
        const ans = op ? dRec + fRec : dRec * fRec;
        return {
          question: `$${dTex}$의 역수를 $a$, $${fTex}$의 역수를 $b$라 할 때, $${op ? 'a+b' : 'a \\times b'}$의 값을 구하세요.`,
          answer: ans,
          solution: `$${dTex}$의 역수는 $a=${dRec}$이고, $${fTex}$의 역수는 $b=${fRec}$이다. 따라서 $${op ? 'a+b' : 'a \\times b'}=${ans}$이다.`
        };
      } else {
        const w = R.int(1, 3);
        const d = R.pick([2, 3, 4, 5, 6]);
        const r = R.int(1, d - 1);
        if (H.gcd(r, d) !== 1) return this.gen(R);
        const num = w * d + r;
        const sign = R.int(0, 1) ? '-' : '';
        const mixTex = `${sign}${w}\\frac{${r}}{${d}}`;
        const recTex = `${sign}\\frac{${d}}{${num}}`;
        const mult = (sign ? -1 : 1) * num * R.int(1, 4);

        const ans = (mult / ((sign ? -1 : 1) * num)) * d;
        return {
          question: `$${mixTex}$의 역수를 $a$라 할 때, $${mult} \\times a$의 값을 구하세요.`,
          answer: ans,
          solution: `$${mixTex}=${sign}\\frac{${num}}{${d}}$이므로 그 역수는 $a=${recTex}$이다. 따라서 $${mult}\\times ${H.par(recTex)}=${ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'intcalcx13',
    gen(R) {
      const a = R.int(2, 9);
      const b = R.int(2, 8);
      const c = R.int(2, 5);
      const d = R.int(2, 4);
      const e = R.int(1, 7);
      const mode = R.int(0, 1);

      if (mode === 0) {



        const ordIdx = R.int(0, 4);
        const labels = ['㉣', '㉤', '㉢', '㉡', '㉠'];
        const words = ['가장 먼저', '두 번째로', '세 번째로', '네 번째로', '가장 마지막에'];
        const ch = H.choices(R, labels[ordIdx], labels.filter(x => x !== labels[ordIdx]));
        return {
          question: `다음 식을 계산할 때, ${words[ordIdx]} 계산해야 하는 곳을 고르세요.\n$${a} \\underset{\\text{㉠}}{-} \\left[ ${b} \\underset{\\text{㉡}}{-} \\left\\lbrace ${c} \\underset{\\text{㉢}}{+} \\underset{\\text{㉣}}{(-${d})^{2}} \\underset{\\text{㉤}}{\\times} ${e} \\right\\rbrace \\right]$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `거듭제곱을 가장 먼저 계산하고 소괄호, 중괄호, 대괄호 순서로 계산하므로 계산 순서는 ㉣ $\\rightarrow$ ㉤ $\\rightarrow$ ㉢ $\\rightarrow$ ㉡ $\\rightarrow$ ㉠이다. 따라서 ${words[ordIdx]} 계산해야 하는 곳은 ${labels[ordIdx]}이다.`
        };
      } else {



        const ch = H.choices(R, '㉣ $\\rightarrow$ ㉢ $\\rightarrow$ ㉡ $\\rightarrow$ ㉠ $\\rightarrow$ ㉤', [
          '㉢ $\\rightarrow$ ㉣ $\\rightarrow$ ㉡ $\\rightarrow$ ㉠ $\\rightarrow$ ㉤',
          '㉣ $\\rightarrow$ ㉡ $\\rightarrow$ ㉢ $\\rightarrow$ ㉠ $\\rightarrow$ ㉤',
          '㉠ $\\rightarrow$ ㉣ $\\rightarrow$ ㉢ $\\rightarrow$ ㉡ $\\rightarrow$ ㉤',
          '㉣ $\\rightarrow$ ㉢ $\\rightarrow$ ㉡ $\\rightarrow$ ㉤ $\\rightarrow$ ㉠'
        ]);
        return {
          question: `다음 식의 계산 순서를 차례대로 바르게 나열한 것을 고르세요.\n$${a} \\underset{\\text{㉠}}{\\times} \\left\\lbrace ${b} \\underset{\\text{㉡}}{+} ${c} \\underset{\\text{㉢}}{\\div} \\underset{\\text{㉣}}{(-${d})^{2}} \\right\\rbrace \\underset{\\text{㉤}}{-} ${e}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `중괄호 안의 거듭제곱 ㉣을 먼저 계산한 뒤 나눗셈 ㉢, 덧셈 ㉡을 계산하고, 중괄호 밖의 곱셈 ㉠, 뺄셈 ㉤ 순서로 계산한다.`
        };
      }
    }
  });


  ;

  return {
    unit: 'm1_intcalc',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["intcalcx07","intcalcx08","intcalcx10","intcalcx11","intcalcx12"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); R(g); }; })(REGISTER), H);

