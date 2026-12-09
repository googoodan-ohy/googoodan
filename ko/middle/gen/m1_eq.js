(()=>{})();
REGISTER(H.guard((function(G){const f=x=>x.replace(/\$\$/g,"$");return Object.assign({},G,{make(t,s){const r=G.make.call(G,t,s);r.question=f(r.question);r.solution=f(r.solution);if(r.choices)r.choices=r.choices.map(f);return r;}});})((function (H) {
  const T = [];
  ;
  T.push({
    id: 'eq01',
    gen(R) {
      if (R.int(0, 1) === 0) {
        const a = R.int(2, 9), b = R.int(2, 9), c = R.int(10, 25);
        const p = R.int(2, 8), q = R.int(2, 8), r = R.int(2, 8), s = R.int(2, 8);
        const m1 = R.int(2, 9), m2 = R.int(2, 9), k = R.int(1, 9);
        const cor = R.pick([
          `$${a}+${b}=${c}$`,
          `$${H.poly([[a, 'x'], [b, 'x']])}=${a + b}x$`,
          `$${H.poly([[m1, 'x'], [-k, '']])}=${m2}$`
        ]);
        const wr = [
          `$${H.poly([[p, 'x'], [q, 'x']])}$`,
          `$${H.poly([[r, 'x'], [-s, '']])}$`,
          `$${H.poly([[p, 'x'], [q, '']])}>${r}$`,
          `$${a}+${b}<${c + 5}$`,
          `$${H.poly([[m1, 'x'], [k, '']])}\\le ${m2}$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: '다음 중 등식인 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: `등호($=$)를 사용하여 나타낸 식은 ${cor}이다.`
        };
      } else {
        const a = R.int(2, 9), b = R.nz(-9, 9);
        let c = R.int(2, 9);
        if (c === a) c = a + 1;
        const d = R.nz(-9, 9);
        const L = H.poly([[a, 'x'], [b, '']]), Rg = H.poly([[c, 'x'], [d, '']]);
        const cor = `좌변: $${L}$, 우변: $${Rg}$`;
        const wr = [
          `좌변: $${Rg}$, 우변: $${L}$`,
          `좌변: $${a}x$, 우변: $${c}x$`,
          `좌변: $${H.poly([[a, 'x'], [-c, 'x']])}$, 우변: $${H.poly([[d, ''], [-b, '']])}$`,
          `좌변: $${b}$, 우변: $${d}$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `등식 $${L}=${Rg}$에서 좌변과 우변을 바르게 짝 지은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `등호의 왼쪽 부분이 좌변이므로 $${L}$이고, 오른쪽 부분이 우변이므로 $${Rg}$이다.`
        };
      }
    }
  });
  T.push({
    id: 'eq02',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const v = R.pick(['x', 'y']);
        const a = R.int(2, 15), b = R.pick([-5, -4, -3, -2, 2, 3, 4, 5, 6, 8]);
        const isAdd = R.int(0, 1) === 0;
        const c = b * R.nz(-6, 6);
        const txt = `${H.m(a, '')}에서 ${H.m(v, '을를')} ${isAdd ? '더한' : '뺀'} 것에 ${H.m(b, '을를')} 곱하면 ${H.m(c, '이다')}.`;
        const inP = isAdd ? `${a}+${v}` : `${a}-${v}`;
        const cor = `$${b}\\left(${inP}\\right)=${c}$`;
        const wr = [
          `$${a}${isAdd ? '+' : '-'}${b}${v}=${c}$`,
          `$${b}\\left(${isAdd ? a + '-' + v : v + '-' + a}\\right)=${c}$`,
          `$${inP}=${b}\\times ${H.par(c)}$`,
          `$${b}${v}${isAdd ? '+' : '-'}${a}=${c}$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `다음 문장을 등식으로 바르게 나타낸 것을 고르세요.\n${txt}`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${H.m(a, '')}에서 ${H.m(v, '을를')} ${isAdd ? '더한' : '뺀'} 것은 $${inP}$이므로 여기에 ${H.m(b, '을를')} 곱하면 ${cor}이다.`
        };
      } else if (mode === 1) {
        const a = R.int(2, 7), b = R.int(2, 12), c = R.int(10, 30);
        const isSub = R.int(0, 1) === 0;
        const txt = `어떤 수 $x$를 $${a}$배하여 ${H.m(b, '을를')} ${isSub ? '뺀' : '더한'} 수는 ${H.m(c, '이다')}.`;
        const cor = `$${a}x${isSub ? '-' : '+'}${b}=${c}$`;
        const wr = [
          `$${a}\\left(x${isSub ? '-' : '+'}${b}\\right)=${c}$`,
          `$${a}x${isSub ? '+' : '-'}${b}=${c}$`,
          `$x${isSub ? '-' : '+'}${a}=${c}$`,
          `$${b}x${isSub ? '-' : '+'}${a}=${c}$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `다음 문장을 등식으로 바르게 나타낸 것을 고르세요.\n${txt}`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `어떤 수 $x$를 $${a}$배하여 ${H.m(b, '을를')} ${isSub ? '뺀' : '더한'} 수는 $${a}x${isSub ? '-' : '+'}${b}$이므로 등식으로 나타내면 ${cor}이다.`
        };
      } else if (mode === 2) {
        const a = R.int(2, 6), b = R.int(2, 12), c = a + R.int(2, 5);
        const isBig = R.int(0, 1) === 0;
        const txt = `어떤 수 $x$를 $${a}$배 한 수보다 $${b}$만큼 ${isBig ? '큰' : '작은'} 수는 $x$의 ${H.m(c + '배', '과와')} 같다.`;
        const cor = `$${a}x${isBig ? '+' : '-'}${b}=${c}x$`;
        const wr = [
          `$${a}x${isBig ? '-' : '+'}${b}=${c}x$`,
          `$${a}\\left(x${isBig ? '+' : '-'}${b}\\right)=${c}x$`,
          `$${c}x${isBig ? '+' : '-'}${b}=${a}x$`,
          `$${a}x+${c}x=${b}$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `다음 문장을 등식으로 바르게 나타낸 것을 고르세요.\n${txt}`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$x$를 $${a}$배 한 수보다 $${b}$만큼 ${isBig ? '큰' : '작은'} 수는 $${a}x${isBig ? '+' : '-'}${b}$이므로 ${cor}이다.`
        };
      } else {
        const v = R.pick(['a', 'x']);
        const t = R.int(2, 7), d = t * R.int(3, 12);
        const txt = `시속 $${v}$km로 $${t}$시간 동안 간 거리는 $${d}$km이다.`;
        const cor = `$${t}${v}=${d}$`;
        const wr = [
          `$\\frac{${v}}{${t}}=${d}$`,
          `$${v}+${t}=${d}$`,
          `$\\frac{${t}}{${v}}=${d}$`,
          `$${v}-${t}=${d}$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `다음 문장을 등식으로 바르게 나타낸 것을 고르세요.\n${txt}`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$(\\text{거리})=(\\text{속력})\\times(\\text{시간})$이므로 등식으로 나타내면 ${cor}이다.`
        };
      }
    }
  });
  T.push({
    id: 'eq03',
    gen(R) {
      if (R.int(0, 1) === 0) {
        const x0 = R.nz(-4, 5);
        const a = R.int(2, 6), b = R.nz(-12, 12), c = a * x0 + b;
        const cor = `$${H.poly([[a, 'x'], [b, '']])}=${c}$`;
        const wr = [
          `$${H.poly([[a, 'x'], [b, '']])}=${c + a}$`,
          `$${H.poly([[a + 1, 'x'], [b, '']])}=${x0 === -1 ? c + 2 : c - 1}$`,
          `$2\\left(x${H.sign(-x0)}\\right)=4$`,
          `$${H.poly([[a, 'x'], [-b, '']])}=${c + 2 * b + 3}$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `다음 중 $x=${x0}$을 해로 갖는 방정식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `방정식 ${cor}의 양변에 $x=${x0}$을 대입하면 $${a}\\times ${H.par(x0)}${H.sign(b)}=${c}$이므로 참이 된다.`
        };
      } else {
        const pool = R.pick([[-2, -1, 0, 1, 2], [0, 2, 4, 6], [1, 2, 3, 4], [-3, -1, 1, 3]]);
        const ans = R.pick(pool);
        const mode = R.int(0, 1);
        let eq, sol;
        if (mode === 0) {
          const a = R.int(2, 6), b = R.nz(-10, 10), c = a * ans + b;
          eq = `$${H.poly([[a, 'x'], [b, '']])}=${c}$`;
          sol = `$x=${ans}$일 때, 좌변은 $${a}\\times ${H.par(ans)}${H.sign(b)}=${c}$이 되어 우변과 같으므로 해는 $${ans}$이다.`;
        } else {
          const a = R.int(2, 4), c = a + R.int(1, 3), b = R.nz(-8, 8);
          const d = (a - c) * ans + b;
          eq = `$${H.poly([[a, 'x'], [b, '']])}=${H.poly([[c, 'x'], [d, '']])}$`;
          sol = `$x=${ans}$일 때, 좌변과 우변의 값이 모두 $${a * ans + b}$로 같아지므로 해는 $${ans}$이다.`;
        }
        const listStr = pool.map(v => `$${v}$`).join(', ');
        return {
          question: `$x$의 값이 ${listStr} 중 하나일 때, 방정식 ${H.m(eq, '이가')} 참이 되게 하는 $x$의 값을 구하세요.`,
          answer: ans,
          solution: sol
        };
      }
    }
  });
  T.push({
    id: 'eq04',
    gen(R) {
      const a = R.int(2, 8), b = R.int(2, 8), k = R.int(2, 9);
      const corMode = R.int(0, 2);
      let cor;
      if (corMode === 0) cor = `$${a}x+${b}x=${a + b}x$`;
      else if (corMode === 1) cor = `$${a}x+${k}=${k}+${a}x$`;
      else cor = `$${a}\\left(x${H.sign(-b)}\\right)=${a}x-${a * b}$`;
      const wr = [
        `$${a}x=${a * b}$`,
        `$${b}\\left(x+${k}\\right)=${b * k}$`,
        `$${a}x+${b}=${a + b}x$`,
        `$${b}x-${k}=${k}-${b}x$`,
        `$${a}\\left(x+${b}\\right)=${a}x+${b}$`
      ];
      const ch = H.choices(R, cor, wr);
      return {
        question: '다음 중 항등식인 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: `좌변과 우변을 정리하였을 때 양변의 식이 같은 것은 ${cor}이므로 항등식이다.`
      };
    }
  });
  ;
  T.push({
    id: 'eq06',
    gen(R) {
      if (R.int(0, 1) === 0) {
        const c = R.int(2, 15);
        const sub = R.int(0, 2);
        let q, ans, sol;
        if (sub === 0) {
          q = `$a=b$일 때, 등식 $\\frac{a}{${c}}=\\frac{b}{\\square}$가 성립하도록 $\\square$ 안에 알맞은 수를 구하세요.`;
          ans = c;
          sol = `등식의 양변을 $0$이 아닌 같은 수로 나누어도 등식은 성립하므로 $\\square=${c}$이다.`;
        } else if (sub === 1) {
          q = `$a=b$일 때, 등식 $a+${c}=b+\\square$가 성립하도록 $\\square$ 안에 알맞은 수를 구하세요.`;
          ans = c;
          sol = `등식의 양변에 같은 수를 더하여도 등식은 성립하므로 $\\square=${c}$이다.`;
        } else {
          q = `$a=b$일 때, 등식 $a-${c}=b-\\square$가 성립하도록 $\\square$ 안에 알맞은 수를 구하세요.`;
          ans = c;
          sol = `등식의 양변에서 같은 수를 빼어도 등식은 성립하므로 $\\square=${c}$이다.`;
        }
        return { question: q, answer: ans, solution: sol };
      } else {
        const c = R.int(2, 9), d = c + R.int(1, 5), k = R.int(2, 9);
        const cor = R.pick([
          `$a=b$이면 $a+${c}=b+${c}$이다.`,
          `$a+${c}=b+${c}$이면 $a=b$이다.`,
          `$${k}a+${c}=b+${c}$이면 $${k}a=b$이다.`,
          `$\\frac{a}{${c}}=\\frac{b}{${c}}$이면 $a=b$이다.`
        ]);
        const wr = [
          `$${c}a=${d}b$이면 $\\frac{a}{${c}}=\\frac{b}{${d}}$이다.`,
          `$a+${c}=b-${c}$이면 $a=b$이다.`,
          `$${c}a=\\frac{b}{${c}}$이면 $a=b$이다.`,
          `$a-${c}=b-${d}$이면 $a=b$이다.`,
          `$\\frac{a}{${c}}=\\frac{b}{${d}}$이면 $${c}a=${d}b$이다.`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: '다음 설명 중 옳은 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: `등식의 성질에 의하여 양변에 같은 수를 더하거나 빼고, 같은 수를 곱하거나 $0$이 아닌 같은 수로 나누어도 등식은 성립하므로 옳은 것은 ${cor}이다.`
        };
      }
    }
  });
  T.push({
    id: 'eq07',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const d = R.int(2, 6), a = R.int(1, 8), b = R.int(1, 8);
        const ga = a, na = a + b, da = d, ra = na * d;
        const ans = ga + na + da + ra;
        return {
          question: `다음은 등식의 성질을 이용하여 방정식 $\\frac{1}{${d}}x-${a}=${b}$를 푸는 과정입니다. (가)~(라)에 알맞은 수들의 합을 구하세요.\n$\\frac{1}{${d}}x-${a}+(\\text{가})=${b}+(\\text{가})$\n$\\frac{1}{${d}}x=(\\text{나})$\n$\\frac{1}{${d}}x\\times(\\text{다})=(\\text{나})\\times(\\text{다})$\n$x=(\\text{라})$`,
          answer: ans,
          solution: `$(\\text{가})=${ga}$, $(\\text{나})=${na}$, $(\\text{다})=${da}$, $(\\text{라})=${ra}$이므로 그 합은 $${ga}+${na}+${da}+${ra}=${ans}$이다.`
        };
      } else if (mode === 1) {
        const sub = R.int(0, 2);
        const ans = R.nz(-12, 12);
        let eq, sol;
        if (sub === 0) {
          const a = R.nz(-15, 15), b = ans + a;
          eq = `$${H.poly([[1, 'x'], [a, '']])}=${b}$`;
          sol = `양변에서 ${H.m(a, '을를')} 빼면 $x=${ans}$이다.`;
        } else if (sub === 1) {
          const a = R.int(2, 9), b = a * ans;
          eq = `$${a}x=${b}$`;
          sol = `양변을 ${H.m(a, '으로')} 나누면 $x=${ans}$이다.`;
        } else {
          const d = R.int(2, 9), b = R.nz(-9, 9);
          const realAns = d * b;
          eq = `$\\frac{x}{${d}}=${b}$`;
          return {
            question: `등식의 성질을 이용하여 방정식 ${H.m(eq, '을를')} 풀면 $x$의 값은 얼마인지 구하세요.`,
            answer: realAns,
            solution: `양변에 ${H.m(d, '을를')} 곱하면 $x=${realAns}$이다.`
          };
        }
        return {
          question: `등식의 성질을 이용하여 방정식 ${H.m(eq, '을를')} 풀면 $x$의 값은 얼마인지 구하세요.`,
          answer: ans,
          solution: sol
        };
      } else {
        const ans = R.nz(-8, 10), a = R.int(2, 8), b = R.nz(-15, 15), c = a * ans + b;
        const eq = R.int(0, 1) === 0 ? `$${H.poly([[a, 'x'], [b, '']])}=${c}$` : `$${H.poly([[b, ''], [a, 'x']])}=${c}$`;
        return {
          question: `등식의 성질을 이용하여 방정식 ${H.m(eq, '을를')} 풀면 $x$의 값은 얼마인지 구하세요.`,
          answer: ans,
          solution: `양변에서 ${H.m(b, '을를')} 빼면 $${a}x=${c - b}$이고, 양변을 ${H.m(a, '으로')} 나누면 $x=${ans}$이다.`
        };
      }
    }
  });
  T.push({
    id: 'eq08',
    gen(R) {
      if (R.int(0, 1) === 0) {
        const a = R.int(2, 9), b = R.nz(-15, 15), c = R.int(2, 19);
        if (Math.abs(b) === c) return this.gen(R);
        const mode = R.int(0, 1);
        let q, cor, wr, sol;
        if (mode === 0) {
          const eq = `$${H.poly([[a, 'x'], [b, '']])}=${c}$`;
          const t = H.sign(b);
          q = `등식 ${eq}에서 좌변의 상수항 $${t}$${H.josa(b, '을를')} 우변으로 이항한 식으로 옳은 것을 고르세요.`;
          cor = `$${a}x=${c}${H.sign(-b)}$`;
          wr = [
            `$${a}x=${c}${H.sign(b)}$`,
            `$-${a}x=${c}${H.sign(-b)}$`,
            `$${a}x=${-c}${H.sign(-b)}$`,
            `$${a}x=${-c}${H.sign(b)}$`
          ];
          sol = `좌변의 $${t}$${H.josa(b, '을를')} 부호를 바꾸어 우변으로 옮기면 ${cor}이다.`;
        } else {
          const d = R.nz(-9, 9);
          const eq = `$${a}x=${H.poly([[c, ''], [d, 'x']])}$`;
          const t = d === 1 ? '+x' : d === -1 ? '-x' : `${H.sign(d)}x`;
          const tMoved = d === 1 ? '-x' : d === -1 ? '+x' : `${H.sign(-d)}x`;
          const tWrong = d === 1 ? '+x' : d === -1 ? '-x' : `${H.sign(d)}x`;
          q = `등식 ${eq}에서 우변의 일차항 $${t}$를 좌변으로 이항한 식으로 옳은 것을 고르세요.`;
          cor = `$${a}x${tMoved}=${c}$`;
          wr = [
            `$${a}x${tWrong}=${c}$`,
            `$-${a}x${tMoved}=${c}$`,
            `$${a}x${tMoved}=-${c}$`,
            `$-${a}x${tWrong}=-${c}$`
          ];
          sol = `우변의 $${t}$의 부호를 바꾸어 좌변으로 옮기면 ${cor}이다.`;
        }
        const ch = H.choices(R, cor, wr);
        return { question: q, choices: ch.choices, answer: ch.answer, solution: sol };
      } else {
        const a = R.int(2, 9), b = R.nz(-12, 12), c = R.nz(-12, 12), d = R.int(2, 9);
        const eq = `$${H.poly([[a, 'x'], [b, '']])}=${H.poly([[c, ''], [-d, 'x']])}$`;
        const cor = `$${a}x+${d}x=${c}${H.sign(-b)}$`;
        const wr = [
          `$${a}x-${d}x=${c}${H.sign(-b)}$`,
          `$${a}x+${d}x=${c}${H.sign(b)}$`,
          `$${a}x-${d}x=${c}${H.sign(b)}$`,
          `$-${a}x+${d}x=-${c}${H.sign(-b)}$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          question: `등식 ${eq}에서 $x$를 포함한 항은 좌변으로, 상수항은 우변으로 이항한 식으로 옳은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `우변의 $-${d}x$를 좌변으로, 좌변의 $${H.sign(b)}$${H.josa(b, '을를')} 우변으로 부호를 바꾸어 이항하면 ${cor}이다.`
        };
      }
    }
  });
  ;
  T.push({
    id: 'eq10',
    gen(R) {
      const ans = R.nz(-9, 9);
      const a = R.nz(-7, 8);
      let c = R.int(-6, 7);
      if (c === a) c += 1;
      const b = R.nz(-15, 15);
      const d = (a - c) * ans + b;
      const L = H.poly([[a, 'x'], [b, '']]);
      const Rg = c === 0 ? String(d) : H.poly([[c, 'x'], [d, '']]);
      return {
        question: `일차방정식 $${L}=${Rg}$${H.josa(Rg, '을를')} 풀면 $x$의 값은 얼마인지 구하세요.`,
        answer: ans,
        solution: `일차항은 좌변으로, 상수항은 우변으로 이항하여 정리하면 $${a - c}x=${d - b}$이므로 $x=${ans}$이다.`
      };
    }
  });
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  return {
    unit: 'm1_eq',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H))));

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
  T.push({ id:'c1m1eqn096', gen(R) {
    const mode = R.int(0, 2);
    const a = R.nz(-8, 8), b = R.nz(-9, 9), c = R.nz(-8, 8), d = R.nz(-9, 9);
    const L = H.poly([[a, 'x'], [b, '']]), R1 = H.poly([[c, 'x'], [d, '']]);
    if (mode === 0) {
      const cor = `$${L}=${R1}$`;
      const wr = [
        `$${H.poly([[a, 'x'], [b, ''], [c, 'x']])}$`,
        `$${L}>${R1}$`,
        `$${R1}\\le ${d}$`,
        `$${H.poly([[c, 'x'], [-d, '']])}<0$`,
        `$${H.poly([[a + 2, 'x'], [b - 1, '']])}$`
      ];
      const ch = H.choices(R, cor, wr);
      return { question:`다음 중 등식인 것을 고르세요.`, choices:ch.choices, answer:ch.answer, solution:`등호($=$)를 사용하여 수나 식이 같음을 나타낸 식은 ${cor}이다.` };
    } else if (mode === 1) {
      const cor = `$${H.poly([[a, 'x'], [b, '']])}${R.pick(['>', '<', '\\ge', '\\le'])}${d}$`;
      const wr = [
        `$${L}=${R1}$`,
        `$${Math.abs(a)}+${Math.abs(b)}=${Math.abs(a) + Math.abs(b) + 1}$`,
        `$${H.poly([[c, 'x']])}=${d}$`,
        `$${H.poly([[a, 'x'], [c, 'x']])}=${H.poly([[a + c, 'x']])}$`,
        `$${b}=${H.poly([[d, 'x'], [a, '']])}$`
      ];
      const ch = H.choices(R, cor, wr);
      return { question:`다음 중 등식이 아닌 것을 고르세요.`, choices:ch.choices, answer:ch.answer, solution:`${cor}${H.josa(cor, '은는')} 등호($=$)가 없으므로 등식이 아니다.` };
    } else {
      const askLeft = R.int(0, 1) === 0;
      const ans = askLeft ? L : R1;
      const wr = [askLeft ? R1 : L, H.poly([[a, 'x']]), H.poly([[c, 'x']]), H.poly([[-a, 'x'], [-b, '']]), H.poly([[a + c, 'x'], [b + d, '']])];
      const ch = H.choices(R, `$${ans}$`, wr.map(w => `$${w}$`));
      return { question:`다음 등식에서 ${askLeft ? '좌변' : '우변'}을 고르세요.\n$${L}=${R1}$`, choices:ch.choices, answer:ch.answer, solution:`등호를 기준으로 왼쪽은 좌변, 오른쪽은 우변이므로 ${askLeft ? '좌변' : '우변'}은 $${ans}$이다.` };
    }
  } });
  T.push({ id:'c2m1eqn097', gen(R) {
    const mode = R.int(0, 3);
    let txt, ans, wr, sol;
    if (mode === 0) {
      const v = R.pick(['x', 'y']), a = R.int(5, 15), k = R.int(2, 8), b = k * R.int(2, 6);
      txt = `$${a}$에서 $${v}$를 뺀 것에 ${H.m(k, '을를')} 곱하면 $${b}$이다.`;
      ans = `${k}\\left(${a}-${v}\\right)=${b}`;
      wr = [`${a}-${k}${v}=${b}`, `${k}\\left(${v}-${a}\\right)=${b}`, `${k}${a}-${v}=${b}`, `\\left(${a}-${v}\\right)+${k}=${b}`, `${k}${v}-${a}=${b}`];
      sol = `$${a}$에서 $${v}$를 뺀 것에 ${H.m(k, '을를')} 곱하면 $${k}\\left(${a}-${v}\\right)$이므로 등식으로 나타내면 $${ans}$이다.`;
    } else if (mode === 1) {
      const a = R.int(2, 8), b = R.int(2, 12), c = R.int(15, 50);
      const pm = R.pick([1, -1]);
      txt = `어떤 수 $x$를 $${a}$배 한 후 ${H.m(b, '을를')} ${pm > 0 ? '더하면' : '빼면'} $${c}$이다.`;
      ans = `${a}x${pm > 0 ? '+' : '-'}${b}=${c}`;
      wr = [`${a}\\left(x${pm > 0 ? '+' : '-'}${b}\\right)=${c}`, `${a}x${pm > 0 ? '-' : '+'}${b}=${c}`, `${b}x${pm > 0 ? '+' : '-'}${a}=${c}`, `x${pm > 0 ? '+' : '-'}${a * b}=${c}`, `${a}x=${c}${pm > 0 ? '+' : '-'}${b}`];
      sol = `주어진 문장을 등식으로 나타내면 $${ans}$이다.`;
    } else if (mode === 2) {
      const a = R.int(2, 7), b = R.int(2, 12), c = R.int(2, 9);
      if (a === c) return this.gen(R);
      const big = R.int(0, 1) === 0;
      txt = `어떤 수 $x$를 $${a}$배 한 수보다 $${b}$만큼 ${big ? '큰' : '작은'} 수는 $x$의 $${c}$배와 같다.`;
      ans = `${a}x${big ? '+' : '-'}${b}=${c}x`;
      wr = [`${a}x${big ? '-' : '+'}${b}=${c}x`, `${a}\\left(x${big ? '+' : '-'}${b}\\right)=${c}x`, `${c}x${big ? '+' : '-'}${b}=${a}x`, `${b}x${big ? '+' : '-'}${a}=${c}x`, `${a}x=${c}x+${b + 1}`];
      sol = `$x$를 $${a}$배 한 수보다 $${b}$만큼 ${big ? '큰' : '작은'} 수는 $${a}x${big ? '+' : '-'}${b}$이므로 $${ans}$이다.`;
    } else {
      const v = R.pick(['a', 'x']), t = R.int(2, 6), d = t * R.int(3, 12);
      txt = `시속 $${v}$km로 $${t}$시간 동안 간 거리는 $${d}$km이다.`;
      ans = `${t}${v}=${d}`;
      wr = [`\\frac{${v}}{${t}}=${d}`, `${v}+${t}=${d}`, `\\frac{${t}}{${v}}=${d}`, `${v}-${t}=${d}`, `${d}${v}=${t}`];
      sol = `(거리)$=$(속력)$\\times$(시간)이므로 등식으로 나타내면 $${ans}$이다.`;
    }
    const ch = H.choices(R, `$${ans}$`, wr.map(w => `$${w}$`));
    return { question:`다음 문장을 등식으로 나타낸 것을 고르세요.\n${txt}`, choices:ch.choices, answer:ch.answer, solution:sol };
  } });
  ;
  T.push({ id:'c1m1eqn099', gen(R) {
    const mode = R.int(0, 2);
    const a = R.int(2, 7), b = R.nz(-8, 8);
    let cor;
    if (mode === 0) {
      cor = `$${H.poly([[a, 'x'], [b, '']])}=${H.poly([[b, ''], [a, 'x']])}$`;
    } else if (mode === 1) {
      const a1 = R.int(1, a - 1), a2 = a - a1;
      cor = `$${H.poly([[a1, 'x'], [a2, 'x']])}=${a}x$`;
    } else {
      const k = R.int(2, 4), c = R.nz(-5, 5);
      cor = `$${k}\\left(${H.poly([[a, 'x'], [c, '']])}\\right)=${H.poly([[k * a, 'x'], [k * c, '']])}$`;
    }
    const wr = [
      `$${a}x=${a * R.int(2, 5)}$`,
      `$${H.poly([[a, 'x'], [b, '']])}=${H.poly([[a, 'x'], [-b, '']])}$`,
      `$${H.poly([[a, 'x'], [-b, '']])}=0$`,
      `$${H.poly([[a + 1, 'x'], [b, '']])}=${H.poly([[a, 'x'], [b, '']])}$`,
      `$${a}\\left(x+${b > 0 ? b : 3}\\right)=${a}x+${b > 0 ? b : 3}$`
    ];
    const ch = H.choices(R, cor, wr);
    return { question:`다음 중 $x$에 대한 항등식을 고르세요.`, choices:ch.choices, answer:ch.answer, solution:`우변과 좌변을 정리하였을 때 양변이 같은 식인 ${cor}${H.josa(cor, '이가')} 항등식이다.` };
  } });
  T.push({ id:'c1m1eqn100', gen(R) {
    const mode = R.int(0, 2);
    let eq, aVal, bVal, ans, sol;
    if (mode === 0) {
      const c1 = R.nz(-10, 10), c0 = R.nz(-10, 10);
      const sA = R.pick([1, -1]), sB = R.pick([1, -1]);
      eq = `${H.poly([[c1, 'x']])}${sA > 0 ? '+a' : '-a'}=${c0}${sB > 0 ? '+bx' : '-bx'}`;
      aVal = sA * c0; bVal = sB * c1;
      ans = aVal + bVal;
      sol = `좌변과 우변의 $x$의 계수와 상수항이 각각 같아야 하므로 $a=${aVal}$, $b=${bVal}$이고 $a+b=${ans}$이다.`;
    } else if (mode === 1) {
      const k = R.pick([-4, -3, -2, 2, 3, 4]), m = R.nz(-5, 5), n = R.nz(-6, 6);
      eq = `${k}\\left(${H.poly([[m, 'x'], [n, '']])}\\right)=ax+b`;
      aVal = k * m; bVal = k * n;
      ans = aVal + bVal;
      sol = `좌변을 전개하면 $${H.poly([[aVal, 'x'], [bVal, '']])}=ax+b$이므로 $a=${aVal}$, $b=${bVal}$에서 $a+b=${ans}$이다.`;
    } else {
      const d = R.pick([2, 3, 4, 5]), k = R.int(1, 5), m = R.nz(-4, 4) * d, n = R.nz(-4, 4) * d, c = R.int(1, 4);
      eq = `${k}-\\frac{${H.poly([[m, 'x'], [n, '']])}}{${d}}=ax+b+${c}`;
      aVal = -m / d; bVal = k - n / d - c;
      ans = aVal + bVal;
      sol = `좌변을 정리하면 $${H.poly([[aVal, 'x'], [k - n / d, '']])}=ax+b+${c}$이므로 $a=${aVal}$, $b=${bVal}$에서 $a+b=${ans}$이다.`;
    }
    return { question:`다음 등식이 $x$에 대한 항등식일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하세요.\n$${eq}$`, answer:ans, solution:sol };
  } });
  T.push({ id:'c1m1eqn101', gen(R) {
    const mode = R.int(0, 2);
    if (mode === 0) {
      const k = R.nz(-9, 9), c = R.int(2, 12), sub = R.int(0, 1);
      if (sub === 0) {
        const pm = R.pick(['+', '-']);
        return { question:`$a=b$일 때, 다음 등식이 성립하도록 $\\square$ 안에 알맞은 수를 구하세요.\n$${H.poly([[k, 'a']])}${pm}${c}=${H.poly([[k, 'b']])}${pm}\\square$`, answer:c, solution:`$a=b$의 양변에 ${H.m(k, '을를')} 곱하고 ${H.m(c, '을를')} ${pm === '+' ? '더하면' : '빼면'} 등식은 성립하므로 $\\square=${c}$이다.` };
      } else {
        return { question:`$a=b$일 때, 다음 등식이 성립하도록 $\\square$ 안에 알맞은 수를 구하세요.\n$\\frac{a}{${c}}=\\frac{b}{\\square}$`, answer:c, solution:`$a=b$의 양변을 $0$이 아닌 같은 수 $${c}$${H.josa(c, '으로')} 나누어도 등식은 성립하므로 $\\square=${c}$이다.` };
      }
    } else if (mode === 1) {
      const k = R.nz(-9, 9);
      return { question:`$a=b$일 때, 다음 등식이 성립하도록 $\\square$ 안에 알맞은 수를 구하세요.\n$${H.poly([[k, 'a']])}=\\square b$`, answer:k, solution:`$a=b$의 양변에 같은 수 ${H.m(k, '을를')} 곱하여도 등식은 성립하므로 $\\square=${k}$이다.` };
    } else {
      const k = R.int(2, 6), c = R.int(2, 7), d = R.int(2, 6);
      if (c === d) return this.gen(R);
      const cor = R.pick([
        `$a=b$이면 $${k}a-${c}=${k}b-${c}$이다.`,
        `$a=b$이면 $\\frac{a}{${c}}+${d}=\\frac{b}{${c}}+${d}$이다.`,
        `$\\frac{a}{${c}}=\\frac{b}{${d}}$이면 $${d}a=${c}b$이다.`
      ]);
      const wr = [
        `$a=b$이면 $a+${c}=b-${c}$이다.`,
        `$${c}a=${d}b$이면 $\\frac{a}{${c}}=\\frac{b}{${d}}$이다.`,
        `$a=b$이면 $\\frac{a}{${c}}=\\frac{b}{${d}}$이다.`,
        `$a-${c}=b-${d}$이면 $a=b$이다.`,
        `$${k}a=${k}b$이면 $a+${c}=b+${d}$이다.`
      ];
      const ch = H.choices(R, cor, wr);
      return { question:`다음 중 등식의 성질을 바르게 나타낸 것을 고르세요.`, choices:ch.choices, answer:ch.answer, solution:`등식의 양변에 같은 수를 더하거나 빼거나 곱하거나 $0$이 아닌 같은 수로 나누어도 등식은 성립하므로 옳은 것은 「${cor}」이다.` };
    }
  } });
  T.push({ id:'c1m1eqn102', gen(R) {
    const mode = R.int(0, 2);
    let eq, ans, sol;
    if (mode === 0) {
      ans = R.nz(-9, 9);
      const a = R.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]), b = R.nz(-12, 12);
      const c = a * ans + b;
      eq = `${H.poly([[a, 'x'], [b, '']])}=${c}`;
      sol = `양변에 ${H.m(-b, '을를')} 더하면 $${a}x=${c - b}$이고, 양변을 ${H.m(a, '으로')} 나누면 $x=${ans}$이다.`;
    } else if (mode === 1) {
      const d = R.int(2, 7), q = R.nz(-5, 5), b = R.nz(-8, 8);
      ans = d * q;
      const c = q + b;
      eq = `\\frac{x}{${d}}${H.sign(b)}=${c}`;
      sol = `양변에 ${H.m(-b, '을를')} 더하면 $\\frac{x}{${d}}=${q}$이고, 양변에 ${H.m(d, '을를')} 곱하면 $x=${ans}$이다.`;
    } else {
      const [n, d] = R.pick([[2, 3], [3, 4], [4, 3], [3, 5], [5, 3], [5, 4]]);
      const k = R.nz(-4, 4), b = R.nz(-9, 9);
      ans = d * k;
      const c = n * k + b;
      eq = `\\frac{${n}}{${d}}x${H.sign(b)}=${c}`;
      sol = `양변에 ${H.m(-b, '을를')} 더하면 $\\frac{${n}}{${d}}x=${n * k}$이고, 양변에 $\\frac{${d}}{${n}}$${H.josa(d, '을를')} 곱하면 $x=${ans}$이다.`;
    }
    return { question:`다음 방정식의 해를 구하세요.\n$${eq}$`, answer:ans, solution:sol };
  } });
  T.push({ id:'c1m1eqn103', gen(R) {
    const mode = R.int(0, 2);
    const a = R.nz(-8, 8), b = R.nz(-9, 9), c = R.int(2, 9), d = R.nz(-8, 8);
    if (mode === 0) {
      const s = b > 0 ? `+${b}` : `${b}`, sFlip = b > 0 ? `-${b}` : `+${-b}`;
      const eq = `${H.poly([[a, 'x'], [b, '']])}=${H.poly([[d, 'x'], [c, '']])}`;
      const ans = `${H.poly([[a, 'x']])}=${H.poly([[d, 'x'], [c, '']])}${sFlip}`;
      const wr = [
        `${H.poly([[a, 'x']])}=${H.poly([[d, 'x'], [c, '']])}${s}`,
        `${H.poly([[a, 'x']])}${sFlip}=${H.poly([[d, 'x'], [c, '']])}`,
        `${H.poly([[-a, 'x']])}=${H.poly([[d, 'x'], [c, '']])}${sFlip}`,
        `${H.poly([[a, 'x']])}=${H.poly([[-d, 'x'], [c, '']])}${s}`,
        `${H.poly([[a, 'x']])}=${H.poly([[d, 'x'], [-c, '']])}${sFlip}`
      ];
      const ch = H.choices(R, `$${ans}$`, wr.map(w => `$${w}$`));
      return { question:`다음 등식에서 좌변의 상수항을 우변으로 이항한 식을 고르세요.\n$${eq}$`, choices:ch.choices, answer:ch.answer, solution:`좌변의 상수항 ${H.m(b, '을를')} 부호를 바꾸어 우변으로 옮기면 $${ans}$이다.` };
    } else if (mode === 1) {
      const pm = R.pick([1, -1]);
      const term = pm > 0 ? `+${c}x` : `-${c}x`, termFlip = pm > 0 ? `-${c}x` : `+${c}x`;
      const eq = `${H.poly([[a, 'x']])}=${d}${term}`;
      const ans = `${H.poly([[a, 'x']])}${termFlip}=${d}`;
      const wr = [
        `${H.poly([[a, 'x']])}${term}=${d}`,
        `${H.poly([[a, 'x']])}${termFlip}=${-d}`,
        `${H.poly([[-a, 'x']])}${termFlip}=${d}`,
        `${H.poly([[a, 'x']])}=${d}-${c}`,
        `${H.poly([[a, 'x']])}${pm > 0 ? '+' : '-'}${d}=${pm * c}x`
      ];
      const ch = H.choices(R, `$${ans}$`, wr.map(w => `$${w}$`));
      return { question:`다음 등식에서 우변의 일차항을 좌변으로 이항한 식을 고르세요.\n$${eq}$`, choices:ch.choices, answer:ch.answer, solution:`우변의 ${H.m(pm * c + 'x', '을를')} 부호를 바꾸어 좌변으로 이항하면 $${ans}$이다.` };
    } else {
      const b1 = R.int(1, 9), c1 = R.int(1, 9), d1 = R.int(2, 9);
      const sB = R.pick([1, -1]), sD = R.pick([1, -1]);
      const eq = `${H.poly([[a, 'x']])}${sB > 0 ? '+' : '-'}${b1}=${c1}${sD > 0 ? '+' : '-'}${d1}x`;
      const ans = `${H.poly([[a, 'x']])}${sD > 0 ? '-' : '+'}${d1}x=${c1}${sB > 0 ? '-' : '+'}${b1}`;
      const wr = [
        `${H.poly([[a, 'x']])}${sD > 0 ? '+' : '-'}${d1}x=${c1}${sB > 0 ? '-' : '+'}${b1}`,
        `${H.poly([[a, 'x']])}${sD > 0 ? '-' : '+'}${d1}x=${c1}${sB > 0 ? '+' : '-'}${b1}`,
        `${H.poly([[a, 'x']])}${sD > 0 ? '+' : '-'}${d1}x=${c1}${sB > 0 ? '+' : '-'}${b1}`,
        `${H.poly([[-a, 'x']])}${sD > 0 ? '-' : '+'}${d1}x=${c1}${sB > 0 ? '-' : '+'}${b1}`,
        `${H.poly([[a, 'x']])}${sD > 0 ? '-' : '+'}${d1}x=${-c1}${sB > 0 ? '-' : '+'}${b1}`
      ];
      const ch = H.choices(R, `$${ans}$`, wr.map(w => `$${w}$`));
      return { question:`다음 등식에서 $x$에 대한 항은 좌변으로, 상수항은 우변으로 이항한 식을 고르세요.\n$${eq}$`, choices:ch.choices, answer:ch.answer, solution:`이항할 때 항의 부호가 바뀌므로 $${ans}$이다.` };
    }
  } });
  return { unit:'m1_eq', types:T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m1eqn096","c2m1eqn097","c1m1eqn099","c1m1eqn100","c1m1eqn101","c1m1eqn102","c1m1eqn103"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
    id: 'c1m1eqn104', gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const a = R.nz(-5, 5), b = R.nz(-5, 5), c = R.nz(-5, 5), d = R.nz(-5, 5);
        const eq = `${H.poly([[a, 'x^2'], [b, 'x'], [c, '']])}=${H.poly([['a', 'x^2'], [d, '']])}`;
        return {
          question: `방정식 ${H.m(eq, '이가')} $x$에 대한 일차방정식이 되기 위한 상수 $a$의 값을 구하세요.`,
          answer: a,
          solution: `$x^2$항이 없어야 하므로 $a=${a}$이다.`
        };
      }
      if (m === 1) {
        const k = R.nz(-5, 5), b = R.nz(-6, 6), c = R.nz(-6, 6);
        const eq = `ax${H.sign(b)}=${H.poly([[k, 'x'], [c, '']])}`;
        const ans = `$a \\ne ${k}$`;
        const w = [`$a \\ne ${-k}$`, `$a = ${k}$`, `$a = ${-k}$`, `$a \\ne 0$`, `$a \\ne ${b}$`, `$a \\ne ${c}$`, `$a = 0$`, `$a \\ne ${k + 1}$`];
        const ch = H.choices(R, ans, w);
        return {
          question: `등식 ${H.m(eq, '이가')} $x$에 대한 일차방정식이 되기 위한 상수 $a$의 조건을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `좌변으로 이항하여 정리하면 $(a${H.sign(-k)})x${H.sign(b - c)}=0$이므로 $a${H.sign(-k)} \\ne 0$에서 ${ans}이다.`
        };
      }
      const a = R.int(2, 5), b = R.nz(-5, 5), c = R.nz(-5, 5), d = R.int(2, 5);
      const cor = `$${H.poly([[a, 'x^2'], [b, 'x']])}=${H.poly([[a, 'x^2'], [c, '']])}$`;
      const w1 = `$${H.poly([[a, 'x'], [b, '']])}=${H.poly([[a, 'x'], [c, '']])}$`;
      const w2 = `$${H.poly([[a, 'x^2'], [b, '']])}=${H.poly([[c, 'x'], [d, '']])}$`;
      const w3 = `$${H.poly([[b, 'x'], [c, '']])}$`;
      const w4 = `$${a}(x${H.sign(b)})=${H.poly([[a, 'x'], [a * b, '']])}$`;
      const w5 = `$${H.poly([[d, 'x'], [b, '']])}>${c}$`;
      const ch = H.choices(R, cor, [w1, w2, w3, w4, w5]);
      return {
        question: `다음 중 $x$에 대한 일차방정식인 것을 고르세요.`,
        choices: ch.choices, answer: ch.answer,
        solution: `${H.m(cor, '을를')} 정리하면 $${H.poly([[b, 'x'], [-c, '']])}=0$이므로 일차방정식이다.`
      };
    }
  });
  T.push({
    id: 'c1m1eqn105', gen(R) {
      const m = R.int(0, 2), x = R.nz(-6, 6);
      let eq, a, b;
      if (m === 0) {
        a = R.nz(-5, 5); b = R.nz(-9, 9);
        const c = a * x + b;
        eq = `${H.poly([[a, 'x'], [b, '']])}=${c}`;
      } else if (m === 1) {
        const c1 = R.nz(-5, 5); a = R.nz(-4, 4);
        const c2 = c1 - a, k = a * x;
        eq = `${H.poly([[k, ''], [c2, 'x']])}=${H.poly([[c1, 'x']])}`;
      } else {
        const c1 = R.nz(-5, 5); a = R.nz(-4, 4);
        const c2 = c1 - a !== 0 ? c1 - a : c1 + 1;
        a = c1 - c2;
        const d1 = R.nz(-8, 8), d2 = a * x + d1;
        eq = `${H.poly([[c1, 'x'], [d1, '']])}=${H.poly([[c2, 'x'], [d2, '']])}`;
      }
      return {
        question: `다음 방정식의 해를 구하세요.\n$${eq}$`,
        answer: x,
        solution: `일차항은 좌변으로, 상수항은 우변으로 이항하여 정리하면 $${H.poly([[a, 'x']])}=${a * x}$이므로 $x=${x}$이다.`
      };
    }
  });
  T.push({
    id: 'c1m1eqn106', gen(R) {
      const m = R.int(0, 2), x = R.nz(-5, 5);
      let eq, A, B;
      if (m === 0) {
        const a = R.int(2, 6), b = R.int(2, 5) * (R.int(0, 1) ? 1 : -1), c = R.nz(-5, 5);
        A = a + b === 0 ? a + b + 1 : a + b;
        const a2 = A - b;
        B = A * x + b * c;
        eq = `${a2}x${H.sign(b)}(x${H.sign(c)})=${B}`;
      } else if (m === 1) {
        const a = R.int(2, 4), b = R.nz(-5, 5), c = R.int(2, 4);
        const d = R.nz(-4, 4);
        A = a + c; B = A * x;
        const e = B + a * b + d;
        eq = `${a}(x${H.sign(b)})=-(${H.poly([[c, 'x'], [d, '']])})${e ? H.sign(e) : ''}`;
      } else {
        const k = R.nz(-5, 5), a = R.int(2, 4), b = R.nz(-4, 4), c = R.int(2, 4), d = R.nz(-4, 4);
        A = -a - c; B = A * x;
        const k2 = c * d + a * b - B;
        eq = `${k2}-${a}(x${H.sign(b)})=${c}(x${H.sign(d)})`;
      }
      return {
        question: `다음 방정식의 해를 구하세요.\n$${eq}$`,
        answer: x,
        solution: `괄호를 풀어 정리하면 $${H.poly([[A, 'x']])}=${B}$이므로 $x=${x}$이다.`
      };
    }
  });
  T.push({
    id: 'c1m1eqn107', gen(R) {
      const m = R.int(0, 2), x = R.nz(-6, 6);
      let eq, mul, A, B;
      if (m === 0) {
        mul = 10;
        const a = R.pick([2, 3, 4, 5, 6, 7, 8, 9, 12, 15]);
        const b = R.pick([1, 2, 3, 4, 6, 7, 8, 9, 15, 24]) * (R.int(0, 1) ? 1 : -1);
        const c = a * x + b;
        eq = `${a / 10}x${H.sign(b / 10)}=${c / 10}`;
        A = a; B = a * x;
      } else if (m === 1) {
        mul = 100;
        const a = R.int(11, 25), c = R.int(2, 9);
        A = a - c; B = A * x;
        const b = -B;
        eq = `${(a / 100).toFixed(2)}x${H.sign(Number((b / 100).toFixed(2)))}=${(c / 100).toFixed(2)}x`;
      } else {
        mul = 10;
        const a = R.int(2, 5), b = R.nz(-5, 5), c = R.int(2, 6);
        A = a - c === 0 ? a - c + 1 : a - c;
        const a2 = A + c;
        B = A * x;
        const d = B + a2 * b;
        eq = `${a2 / 10}(x${H.sign(b)})=${c / 10}x${d ? H.sign(d / 10) : ''}`;
      }
      return {
        question: `다음 방정식의 해를 구하세요.\n$${eq}$`,
        answer: x,
        solution: `양변에 $${mul}$을 곱하여 정리하면 $${H.poly([[A, 'x']])}=${B}$이므로 $x=${x}$이다.`
      };
    }
  });
  T.push({
    id: 'c1m1eqn108', gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const d = R.int(2, 7), k = R.nz(-4, 4), x = d * k, b = R.nz(-6, 6), c = k + b;
        const eq = `\\frac{1}{${d}}x${H.sign(b)}=${c}`;
        return {
          question: `다음 방정식의 해를 구하세요.\n$${eq}$`,
          answer: x,
          solution: `양변에 $${d}$를 곱하여 정리하면 $x=${x}$이다.`
        };
      }
      if (m === 1) {
        const [d1, d2] = R.pick([[2, 3], [2, 5], [3, 4], [3, 5]]);
        const L = d1 * d2, A = d2 - d1, x = R.nz(-6, 6), B = A * x;
        const b = R.nz(-4, 4), c = B + b * d1;
        const eq = `\\frac{x${H.sign(b)}}{${d1}}=\\frac{x${c ? H.sign(c) : ''}}{${d2}}`;
        return {
          question: `다음 방정식의 해를 구하세요.\n$${eq}$`,
          answer: x,
          solution: `양변에 분모의 최소공배수 $${L}$을 곱하여 정리하면 $${H.poly([[A, 'x']])}=${B}$이므로 $x=${x}$이다.`
        };
      }
      const [d1, d2] = R.pick([[2, 3], [3, 4], [2, 5]]);
      const L = d1 * d2, a1 = R.int(1, 2), a2 = R.int(1, 3);
      let A = d2 * a1 - d1 * a2;
      if (A === 0) A = d2 * (a1 + 1) - d1 * a2;
      const realA1 = (A + d1 * a2) / d2;
      const b1 = R.nz(-4, 4), b2 = R.nz(-4, 4), rhs = R.nz(-3, 3);
      const B = rhs * L - d2 * b1 + d1 * b2;
      const ans = `$${H.frac(B, A)}$`;
      const w = [
        `$${H.frac(-B, A)}$`, `$${H.frac(B + A, A)}$`, `$${H.frac(B - A, A)}$`,
        `$${H.frac(B, A * 2)}$`, `$${H.frac(B + 1, A)}$`, `$${H.frac(B - 1, A)}$`, `$${H.frac(A, B || 1)}$`, `$${H.frac(B + 2 * A, A)}$`
      ];
      const ch = H.choices(R, ans, w);
      const eq = `\\frac{${H.poly([[realA1, 'x'], [b1, '']])}}{${d1}}-\\frac{${H.poly([[a2, 'x'], [b2, '']])}}{${d2}}=${rhs}`;
      return {
        question: `다음 방정식의 해를 고르세요.\n$${eq}$`,
        choices: ch.choices, answer: ch.answer,
        solution: `양변에 $${L}$을 곱하여 정리하면 $${H.poly([[A, 'x']])}=${B}$이므로 $x=${ans}$이다.`
      };
    }
  });
  T.push({
    id: 'c1m1eqn109', gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const d = R.pick([2, 3, 4]), c = R.pick([1, 2, 3, 4, 6, 7, 8, 9]);
        const L = H.lcm(d, 10), A = L / d - (L / 10) * c;
        const x = R.nz(-5, 5) * (A % 2 === 0 ? 1 : 2);
        const B = A * x, b = B / (L / 10);
        if (!Number.isInteger(b) || b === 0) {
          const x2 = 10, B2 = (10 - d * c) * x2, k = B2 / 10;
          const eq2 = `\\frac{1}{${d}}x=${c / 10}x${H.sign(k / d)}`;
          return {
            question: `다음 방정식의 해를 구하세요.\n$${eq2}$`,
            answer: x2,
            solution: `양변에 $${10 * d}$를 곱하여 정리하면 $${H.poly([[10 - d * c, 'x']])}=${(10 - d * c) * x2}$이므로 $x=${x2}$이다.`
          };
        }
        const eq = `\\frac{1}{${d}}x=${c / 10}x${H.sign(b / 10)}`;
        return {
          question: `다음 방정식의 해를 구하세요.\n$${eq}$`,
          answer: x,
          solution: `양변에 $${L}$을 곱하여 정리하면 $${H.poly([[A, 'x']])}=${B}$이므로 $x=${x}$이다.`
        };
      }
      if (m === 1) {
        const a = R.pick([1, 2, 3, 4, 6, 7, 8, 9]), c = R.pick([1, 2, 3, 4]);
        const A = a === 2 * c ? a + 1 : a;
        const x = R.nz(-5, 5), d = R.nz(-4, 4);
        const B = (A - 2 * c) * x, b = 2 * c * d - B;
        const eq = `${A / 10}x${b ? H.sign(b / 10) : ''}=\\frac{${c}}{5}(x${H.sign(d)})`;
        return {
          question: `다음 방정식의 해를 구하세요.\n$${eq}$`,
          answer: x,
          solution: `양변에 $10$을 곱하여 정리하면 $${H.poly([[A - 2 * c, 'x']])}=${B}$이므로 $x=${x}$이다.`
        };
      }
      const d = R.pick([2, 4, 5]), a = R.nz(-5, 5), c = R.pick([2, 3, 4]), b = R.nz(-4, 4);
      const L = H.lcm(d, 10), m1 = L / d, m2 = L / 10;
      const A = m1 - m2 * c, x = R.nz(-5, 5);
      const rhs = A * x - m1 * a + m2 * c * b;
      const eq = `\\frac{x${H.sign(a)}}{${d}}-${c / 10}(x${H.sign(b)})=${H.frac(rhs, L)}`;
      return {
        question: `다음 방정식의 해를 구하세요.\n$${eq}$`,
        answer: x,
        solution: `양변에 $${L}$을 곱하여 정리하면 $${H.poly([[A, 'x']])}=${A * x}$이므로 $x=${x}$이다.`
      };
    }
  });
  ;
  T.push({
    id: 'c1m1eqn111', gen(R) {
      const m = R.int(0, 2), x = R.nz(-4, 4), a = R.nz(-6, 6);
      let eq;
      if (m === 0) {
        const c1 = R.int(2, 6), c2 = R.nz(-4, 4), d = c1 * x - a - c2 * x;
        eq = `${c1}x-a=${H.poly([[c2, 'x'], [d, '']])}`;
      } else if (m === 1) {
        const d1 = R.int(2, 5), k = R.nz(-3, 3), b = d1 * k - x;
        const rhs = k + a;
        eq = `\\frac{1}{${d1}}(x${b ? H.sign(b) : ''})+a=${H.poly([[1, 'x'], [rhs - x, '']])}`;
      } else {
        const k1 = R.int(2, 4), b1 = R.nz(-4, 4), k2 = R.int(2, 4), b2 = R.nz(-4, 4);
        const rhs = k1 * (a + b1) - k2 * (b2 - a * x);
        eq = `${k1}(a${H.sign(b1)})-${k2}(${b2}-ax)=${rhs}`;
      }
      return {
        question: `$x$에 대한 일차방정식 ${H.m(eq, '의')} 해가 $x=${x}$일 때, 상수 $a$의 값을 구하세요.`,
        answer: a,
        solution: `주어진 방정식에 $x=${x}$${H.josa(x, '을를')} 대입하여 정리하면 $a=${a}$이다.`
      };
    }
  });
  ;
  return { unit: 'm1_eq', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m1eqn104","c1m1eqn105","c1m1eqn106","c1m1eqn107","c1m1eqn111"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  ;

  T.push({
    id: 'c1m1eq02', gen(R) {
      const f = R.int(0, 2);
      let eq, ans, sol;
      if (f === 0) {
        ans = R.nz(-9, 9);
        const b = R.nz(-8, 8), c = R.nz(-9, 9);
        eq = `${H.poly([[ans, 'x^{2}'], [b, '']])} = ax^{2} ${H.sign(c)}x`;
        sol = `우변의 항을 좌변으로 이항하여 정리했을 때 $x^{2}$항이 없어져야 하므로 $a=${ans}$이다.`;
      } else if (f === 1) {
        const k = R.pick([-4, -3, -2, 2, 3, 4]);
        const m = R.nz(-3, 3);
        ans = -k * m;
        const b = R.nz(-7, 7), c = R.nz(-7, 7);
        eq = `${k}\\left(${H.poly([[m, 'x^{2}'], [-1, 'x']])}\\right) + ax^{2} ${H.sign(b)}x ${H.sign(c)} = 0`;
        sol = `$x^{2}$의 계수가 $0$이어야 하므로 $${k * m} + a = 0$에서 $a=${ans}$이다.`;
      } else {
        ans = 0;
        const b = R.nz(-7, 7), c = R.nz(-9, 9);
        eq = `${H.poly([[b, 'x'], [c, '']])} = ax^{2} + 3`;
        sol = `$x$에 대한 일차방정식이 되려면 $x^{2}$의 계수가 $0$이어야 하므로 $a=0$이다.`;
      }
      return {
        question: `다음 등식이 $x$에 대한 일차방정식이 되기 위한 상수 $a$의 값을 구하세요.\n$${eq}$`,
        answer: ans,
        solution: sol
      };
    }
  });

  T.push({
    id: 'c1m1eq03', gen(R) {
      const f = R.int(0, 2);
      const x = R.nz(-9, 9);
      let eq, sol;
      if (f === 0) {
        const a = R.pick([-7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]);
        const b = R.nz(-15, 15);
        const c = a * x + b;
        eq = `${H.poly([[a, 'x'], [b, '']])} = ${c}`;
        sol = `${H.m(b, '을를')} 이항하면 $${a}x = ${c - b}$이므로 $x=${x}$이다.`;
      } else if (f === 1) {
        const a = R.int(2, 8);
        const c = R.pick([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6].filter(t => t !== a));
        const b = (a - c) * x;
        eq = `${H.poly([[a, 'x']])} = ${H.poly([[c, 'x'], [b, '']])}`;
        sol = `우변의 ${H.m(H.poly([[c, 'x']]), '을를')} 좌변으로 이항하면 $${H.poly([[a - c, 'x']])}=${b}$이므로 $x=${x}$이다.`;
      } else {
        const a = R.nz(-8, 8);
        let c = R.nz(-8, 8);
        if (c === a) c = a > 0 ? a + 2 : a - 2;
        const b = R.nz(-15, 15);
        const d = (a - c) * x + b;
        eq = `${H.poly([[a, 'x'], [b, '']])} = ${H.poly([[c, 'x'], [d, '']])}`;
        sol = `$x$를 포함한 항은 좌변으로, 상수항은 우변으로 이항하여 정리하면 $${H.poly([[a - c, 'x']])}=${d - b}$이므로 $x=${x}$이다.`;
      }
      return {
        question: `다음 방정식의 해를 구하세요.\n$${eq}$`,
        answer: x,
        solution: sol
      };
    }
  });

  ;

  T.push({
    id: 'c1m1eq05', gen(R) {
      const f = R.int(0, 2);
      const x = R.nz(-8, 8);
      const dec1 = (n) => (n < 0 ? '-' : '') + (Math.abs(n) / 10).toFixed(1);
      const dec2 = (n) => (n < 0 ? '-' : '') + (Math.abs(n) / 100).toFixed(2);
      let eq, mul;
      if (f === 0) {
        mul = 10;
        const a = R.pick([2, 3, 4, 5, 6, 7, 8, 9]);
        const c = R.pick([1, 2, 3, 4, 5, 6, 7, 8].filter(t => t !== a && t % 10 !== 0));
        const b = R.pick([-25, -15, -12, -8, -5, 5, 8, 12, 15, 25]);
        const d = (a - c) * x + b;
        const dStr = d % 10 === 0 ? String(d / 10) : dec1(d);
        eq = `${dec1(a)}x ${b > 0 ? '+' : ''}${dec1(b)} = ${dec1(c)}x ${d === 0 ? '' : (d > 0 ? '+' : '') + dStr}`;
      } else if (f === 1) {
        mul = 10;
        const a = R.pick([2, 3, 4, 6, 8]);
        const b = R.nz(-5, 5);
        const c = R.pick([1, 3, 5, 7].filter(t => t !== a));
        const d = a * (x + b) - c * x;
        const dStr = d % 10 === 0 ? String(d / 10) : dec1(d);
        eq = `${dec1(a)}\\left(${H.poly([[1, 'x'], [b, '']])}\\right) = ${dec1(c)}x ${d === 0 ? '' : (d > 0 ? '+' : '') + dStr}`;
      } else {
        mul = 100;
        const a = R.pick([7, 12, 15, 23, 35]);
        const c = R.pick([3, 8, 17, 29].filter(t => t !== a));
        const b = R.pick([-35, -24, -15, 15, 24, 35]);
        const d = (a - c) * x + b;
        const dStr = d % 100 === 0 ? String(d / 100) : d % 10 === 0 ? dec1(d / 10) : dec2(d);
        eq = `${dec2(a)}x ${b > 0 ? '+' : ''}${dec2(b)} = ${dec2(c)}x ${d === 0 ? '' : (d > 0 ? '+' : '') + dStr}`;
      }
      return {
        question: `다음 방정식의 해를 구하세요.\n$${eq}$`,
        answer: x,
        solution: `양변에 ${H.m(mul, '을를')} 곱하여 계수를 정수로 고친 후 풀면 $x=${x}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1eq06', gen(R) {
      const f = R.int(0, 2);
      let x, eq, L;
      if (f === 0) {
        const [d1, d2] = R.pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]]);
        L = H.lcm(d1, d2);
        const k = R.nz(-4, 4);
        x = k * L;
        const b = R.nz(-6, 6);
        const c = k * (d2 - d1) + b;
        eq = `\\frac{1}{${d1}}x ${H.sign(b)} = \\frac{1}{${d2}}x ${c ? H.sign(c) : ''}`;
      } else if (f === 1) {
        const [d1, d2] = R.pick([[2, 4], [3, 6], [2, 3], [3, 5]]);
        L = H.lcm(d1, d2);
        x = R.nz(-7, 7);
        const a1 = R.int(1, 4), a2 = R.int(1, 4);
        if (a1 * (L / d1) === a2 * (L / d2)) x = R.nz(-5, 5);
        const m1 = L / d1, m2 = L / d2;
        const b1 = R.nz(-5, 5);
        const total = m1 * (a1 * x + b1);
        const b2 = R.nz(-5, 5);
        const rem = total - m2 * (a2 * x + b2);
        L = d1 * d2;
        const A1 = R.int(2, 4), A2 = R.int(1, 3);
        const B1 = R.nz(-5, 5);
        const val = d2 * (A1 * x + B1) - d1 * A2 * x;
        eq = `\\frac{${H.poly([[A1, 'x'], [B1, '']])}}{${d1}} = \\frac{${H.poly([[A2 * d1, 'x'], [val, '']])}}{${L}}`;
      } else {
        const d1 = 2, d2 = 3;
        L = 6;
        x = R.nz(-6, 6);
        const a1 = R.int(1, 3), b1 = R.nz(-5, 5);
        const a2 = R.int(1, 3), b2 = R.nz(-5, 5);
        const numR = 3 * (a1 * x + b1) + 2 * (a2 * x + b2);
        eq = `\\frac{${H.poly([[a1, 'x'], [b1, '']])}}{${d1}} + \\frac{${H.poly([[a2, 'x'], [b2, '']])}}{${d2}} = ${H.frac(numR, 6)}`;
      }
      return {
        question: `다음 방정식의 해를 구하세요.\n$${eq}$`,
        answer: x,
        solution: `분모의 최소공배수 ${H.m(L, '을를')} 양변에 곱하여 정리하면 $x=${x}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1eq07', gen(R) {
      const f = R.int(0, 1);
      const x = R.nz(-7, 7);
      let eq;
      if (f === 0) {
        const b = R.nz(-5, 5);
        const c = R.nz(-4, 4);
        const num = 3 * (2 * x + b) - (x + c);
        const rhs = H.frac(num, 6);
        eq = `0.5\\left(${H.poly([[2, 'x'], [b, '']])}\\right) - \\frac{${H.poly([[1, 'x'], [c, '']])}}{6} = ${rhs}`;
      } else {
        const a = R.pick([2, 4, 6, 8]);
        const dec = (a / 10).toFixed(1);
        const b = R.nz(-5, 5);
        const num = 5 * (x + b) - a * x;
        const rhs = H.frac(num, 10);
        eq = `\\frac{${H.poly([[1, 'x'], [b, '']])}}{2} = ${dec}x ${rhs === '0' ? '' : (num > 0 ? '+' : '') + rhs}`;
      }
      return {
        question: `다음 방정식의 해를 구하세요.\n$${eq}$`,
        answer: x,
        solution: `소수를 분수로 고치거나 양변에 적당한 수를 곱하여 계수를 정수로 만든 뒤 풀면 $x=${x}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m1eq08', gen(R) {
      const x = R.nz(-8, 8);
      const [m, n] = R.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5]]);
      const a = R.int(1, 4), c = R.int(1, 4);
      const ca = a * n !== c * m ? a : a + 1;
      const b = R.nz(-7, 7);
      const lhsVal = n * (ca * x + b);
      const d = lhsVal / m - c * x;
      if (!Number.isInteger(d) || d === 0) {
        const k = R.nz(-5, 5);
        const p1 = H.poly([[1, 'x'], [b, '']]);
        const d2 = n * (x + b) - c * x;
        // 두 일차식이 서로 비례하면 x가 하나로 정해지지 않으므로 다시 뽑는다
        if (d2 === c * b) return this.gen(R);
        const p2 = H.poly([[c, 'x'], [d2, '']]);
        const eq = `\\left(${p1}\\right) : \\left(${p2}\\right) = 1 : ${n}`;
        return {
          question: `다음 비례식을 만족시키는 $x$의 값을 구하세요.\n$${eq}$`,
          answer: x,
          solution: `비례식에서 외항의 곱과 내항의 곱은 같으므로 $${n}\\left(${p1}\\right) = ${p2}$를 풀면 $x=${x}$이다.`
        };
      }
      if (ca * d === c * b) return this.gen(R);
      const p1 = H.poly([[ca, 'x'], [b, '']]);
      const p2 = H.poly([[c, 'x'], [d, '']]);
      const eq = `\\left(${p1}\\right) : \\left(${p2}\\right) = ${m} : ${n}`;
      return {
        question: `다음 비례식을 만족시키는 $x$의 값을 구하세요.\n$${eq}$`,
        answer: x,
        solution: `비례식에서 외항의 곱과 내항의 곱은 같으므로 $${n}\\left(${p1}\\right) = ${m}\\left(${p2}\\right)$을 풀면 $x=${x}$이다.`
      };
    }
  });

  ;

  T.push({
    id: 'c1m1eq10', gen(R) {
      const x = R.nz(-6, 6);
      const a = R.nz(-8, 8);
      const k1 = R.int(2, 6), k2 = R.pick([-4, -3, -2, -1, 1]);
      const b1 = R.nz(-10, 10);
      const b2 = (k1 - k2) * x + b1;
      const eq1 = `${H.poly([[k1, 'x'], [b1, '']])} = ${H.poly([[k2, 'x'], [b2, '']])}`;
      const f = R.int(0, 1);
      let eq2;
      if (f === 0) {
        const m = R.int(2, 5);
        const rhs = m * x + a;
        eq2 = `${m}x + a = ${rhs}`;
      } else {
        const c = a * x - x;
        eq2 = `ax - x = ${c}`;
      }
      return {
        question: `다음 두 일차방정식의 해가 같을 때, 상수 $a$의 값을 구하세요.\n$${eq1}$\n$${eq2}$`,
        answer: a,
        solution: `첫째 방정식 $${eq1}$을 풀면 $x=${x}$이고, 이를 둘째 방정식에 대입하면 $a=${a}$이다.`
      };
    }
  });

  T.push({
    id: 'c2m1eq01', gen(R) {
      const f = R.int(0, 1);
      if (f === 0) {
        const a = R.int(2, 9), b = R.int(1, 9);
        const ans = `$${a}x+${b}x=${a + b}x$`;
        const w = [
          `$${a}x+${b}$`,
          `$${a + 1}x-${b}x$`,
          `$${a}x+${b} > ${a + b}$`,
          `$${b}x-${a} < 0$`,
          `$2(${a}x+${b})$`
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `다음 중 등식인 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `등호($=$)를 사용하여 나타낸 식이 등식이므로 등식은 ${ans}이다.`
        };
      } else {
        const a = R.int(2, 9), b = R.nz(-9, 9), c = R.int(2, 9), d = R.nz(-9, 9);
        const L = H.poly([[a, 'x'], [b, '']]), Rside = H.poly([[c, 'x'], [d, '']]);
        const side = R.pick(['좌변', '우변']);
        const ans = side === '좌변' ? `$${L}$` : `$${Rside}$`;
        const w = [
          side === '좌변' ? `$${Rside}$` : `$${L}$`,
          `$${H.poly([[a, 'x']])}$`,
          `$${H.poly([[c, 'x']])}$`,
          `$${b}$`,
          `$${d}$`,
          `$${H.poly([[a + c, 'x'], [b + d, '']])}$`
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `다음 등식에서 ${side}을 고르세요.\n$${L}=${Rside}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `등호의 왼쪽 부분이 좌변, 오른쪽 부분이 우변이므로 ${side}은 ${ans}이다.`
        };
      }
    }
  });

  ;

  T.push({
    id: 'c2m1eq03', gen(R) {
      const f = R.int(0, 1);
      if (f === 0) {
        const a = R.int(2, 6), b = R.int(2, 6);
        const mode = R.int(0, 1);
        const ans = mode === 0 ? `$${a}x+${b}=${b}+${a}x$` : `$${a}x+${b}x=${a + b}x$`;
        const w = [
          `$${a}x=${a * b}$`,
          `$${a}(x+1)=${a}x+1$`,
          `$${a}x+${b}=${a + b}x$`,
          `$${b}(x+2)=${b * 2}$`,
          `$${a}x-${b}=${b}x-${a}$`
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `다음 중 $x$에 대한 항등식인 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `양변을 정리했을 때 좌변과 우변이 같은 등식은 ${ans}이다.`
        };
      } else {
        const c = R.int(2, 9);
        const ans = R.pick([
          `$a=b$이면 $a+${c}=b+${c}$이다.`,
          `$a=b$이면 $a-${c}=b-${c}$이다.`,
          `$a=b$이면 $\\frac{a}{${c}}=\\frac{b}{${c}}$이다.`
        ]);
        const w = [
          `$a+${c}=b-${c}$이면 $a=b$이다.`,
          `$${c}a=\\frac{b}{${c}}$이면 $a=b$이다.`,
          `$${c}a+${c}=b+${c}$이면 $a=b$이다.`,
          `$a=b$이면 $a+${c}=b-${c}$이다.`,
          `$${c}a=${c + 1}b$이면 $\\frac{a}{${c}}=\\frac{b}{${c + 1}}$이다.`
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `다음 중 등식의 성질을 바르게 나타낸 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `등식의 양변에 같은 수를 더하거나 빼거나 곱하거나 $0$이 아닌 같은 수로 나누어도 등식은 성립하므로 옳은 것은 「${ans}」이다.`
        };
      }
    }
  });

  T.push({
    id: 'c2m1eq04', gen(R) {
      const f = R.int(0, 2);
      const x = R.nz(-15, 15);
      let eq, sol;
      if (f === 0) {
        const a = R.nz(-15, 15);
        const b = x + a;
        eq = `${H.poly([[1, 'x'], [a, '']])} = ${b}`;
        sol = `양변에서 ${H.m(a, '을를')} 빼면 $x=${x}$이다.`;
      } else if (f === 1) {
        const a = R.pick([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]);
        const b = a * x;
        eq = `${a}x = ${b}`;
        sol = `양변을 ${H.m(a, '으로')} 나누면 $x=${x}$이다.`;
      } else {
        const a = R.int(2, 9);
        const k = R.nz(-8, 8);
        const ans = a * k;
        eq = `\\frac{x}{${a}} = ${k}`;
        return {
          question: `다음 방정식의 해를 구하세요.\n$${eq}$`,
          answer: ans,
          solution: `양변에 ${H.m(a, '을를')} 곱하면 $x=${ans}$이다.`
        };
      }
      return {
        question: `다음 방정식의 해를 구하세요.\n$${eq}$`,
        answer: x,
        solution: sol
      };
    }
  });

  return { unit: 'm1_eq', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m1eq02","c1m1eq03","c1m1eq05","c1m1eq06","c1m1eq07","c1m1eq08","c1m1eq10","c2m1eq01","c2m1eq03","c2m1eq04"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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


  ;


  ;


  ;


  ;


  ;


  ;


  T.push({
    id: 'eqx10', gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const p = R.int(2, 6), q = R.int(2, 6);
        if (p === q) return this.gen(R);
        const k = R.int(2, 9);
        const corr = R.pick([
          `$a=b$이면 $a+${k}=b+${k}$이다.`,
          `$a=b$이면 $${k}a=${k}b$이다.`,
          `$a+${k}=b+${k}$이면 $a=b$이다.`,
          `$\\frac{a}{${p}}=\\frac{b}{${q}}$이면 $${q}a=${p}b$이다.`
        ]);
        const w1 = `$a=b$이면 $\\frac{a}{c}=\\frac{b}{c}$이다.`;
        const w2 = `$ac=bc$이면 $a=b$이다.`;
        const w3 = `$${p}a=${q}b$이면 $\\frac{a}{${p}}=\\frac{b}{${q}}$이다.`;
        const w4 = `$a+${k}=b-${k}$이면 $a=b$이다.`;
        const w5 = `$${k}a=\\frac{b}{${k}}$이면 $a=b$이다.`;
        const ch = H.choices(R, corr, [w1, w2, w3, w4, w5]);
        return {
          question: `다음 중 등식의 성질을 바르게 설명한 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$0$이 아닌 수로 나눌 때만 등식이 성립하고, 양변에 같은 수를 더하거나 곱해야 등식이 성립하므로 옳은 것은 ${corr}이다.`
        };
      }

      const d = R.pick([2, 3, 4, 5]), b = R.int(1, 8), c = R.int(1, 8);
      const ga = b, na = c + b, da = d, ra = (c + b) * d;
      return {
        question: `다음은 등식의 성질을 이용하여 방정식 $\\frac{1}{${d}}x-${b}=${c}$을 푸는 과정입니다. (가), (나), (다), (라)에 알맞은 수들의 합을 구하세요.\n[풀이]\n$\\frac{1}{${d}}x-${b}+$(가)$=${c}+$(가)\n$\\frac{1}{${d}}x=$(나)\n$\\frac{1}{${d}}x\\times$(다)$=$(나)$\\times$(다)\n$\\therefore x=$(라)`,
        answer: ga + na + da + ra,
        solution: `양변에 $${b}$을 더하면 (가)$=${ga}$, (나)$=${na}$이다. 다시 양변에 $${d}$을 곱하면 (다)$=${da}$, (라)$=${ra}$이다. 따라서 네 수의 합은 $${ga}+${na}+${da}+${ra}=${ga+na+da+ra}$이다.`
      };
    }
  });


  T.push({
    id: 'eqx11', gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const a = R.int(2, 8), b = R.nz(-9, 9), c = R.nz(-8, 8), d = R.nz(-9, 9);
        const eq = `${H.poly([[a,'x'],[b,'']])}=${H.poly([[c,'x'],[d,'']])}`;
        const corr = `$${a}x${H.sign(-c)}x=${d}${H.sign(-b)}$`;
        const w1 = `$${a}x${H.sign(c)}x=${d}${H.sign(-b)}$`;
        const w2 = `$${a}x${H.sign(-c)}x=${d}${H.sign(b)}$`;
        const w3 = `$${a}x${H.sign(c)}x=${d}${H.sign(b)}$`;
        const w4 = `$${a}x${H.sign(-c)}x=${-d}${H.sign(-b)}$`;
        const ch = H.choices(R, corr, [w1, w2, w3, w4]);
        return {
          question: `방정식 $${eq}$에서 일차항은 좌변으로, 상수항은 우변으로 바르게 이항한 식을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `이항할 때는 항의 부호가 바뀌므로 우변의 $${H.poly([[c,'x']])}$를 좌변으로, 좌변의 $${b}$를 우변으로 이항하면 ${corr}이다.`
        };
      }
      const x1 = R.nz(-7, 7), x2 = R.nz(-7, 7);
      const a1 = R.int(3, 8), b1 = R.int(1, 6), c1 = R.nz(-9, 9), d1 = (a1 - b1) * x1 + c1;
      const a2 = R.int(2, 7), b2 = R.int(-6, -1), c2 = R.nz(-9, 9), d2 = (a2 - b2) * x2 + c2;
      const eq1 = `${H.poly([[a1,'x'],[c1,'']])}=${H.poly([[b1,'x'],[d1,'']])}`;
      const eq2 = `${H.poly([[a2,'x'],[c2,'']])}=${H.poly([[b2,'x'],[d2,'']])}`;
      return {
        question: `두 일차방정식 $${eq1}$의 해를 $x=p$, $${eq2}$의 해를 $x=q$라 할 때, $p-q$의 값을 구하세요.`,
        answer: x1 - x2,
        solution: `첫째 방정식을 이항하여 정리하면 $${a1-b1}x=${d1-c1}$에서 $p=${x1}$이다. 둘째 방정식을 정리하면 $${a2-b2}x=${d2-c2}$에서 $q=${x2}$이다. 따라서 $p-q=${x1}-${H.par(x2)}=${x1-x2}$이다.`
      };
    }
  });


  ;


  T.push({
    id: 'eqx13', gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {

        const makeItem = (isSol) => {
          const x = R.nz(-4, 4), a = R.int(2, 6), b = R.nz(-8, 8);
          const rhs = a * x + b + (isSol ? 0 : R.pick([-3, -2, 2, 3]));
          return [`$${H.poly([[a,'x'],[b,'']])}=${rhs}\\quad [${x}]$`, x, a * x + b, rhs];
        };
        const cItem = makeItem(true);
        const wrs = [makeItem(false)[0], makeItem(false)[0], makeItem(false)[0], makeItem(false)[0], makeItem(false)[0]];
        const ch = H.choices(R, cItem[0], wrs);
        return {
          question: `다음 중 $[\\quad ]$ 안의 수가 주어진 방정식의 해인 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `${cItem[0]}에 $x=${cItem[1]}$${H.josa(cItem[1],'을를')} 대입하면 좌변과 우변이 모두 $${cItem[2]}$${H.josa(cItem[2],'으로')} 같으므로 참이 된다.`
        };
      }

      const x = R.int(-3, 4);
      const a = R.int(2, 5), c = R.int(1, 4);
      if (a === c) return this.gen(R);
      const b = R.nz(-7, 7), d = (a - c) * x + b;
      const eq = `${H.poly([[a,'x'],[b,'']])}=${H.poly([[c,'x'],[d,'']])}`;
      return {
        question: `$x$의 값이 $-4$, $-3$, $-2$, $-1$, $0$, $1$, $2$, $3$, $4$ 중 하나일 때, 방정식 $${eq}$이 참이 되게 하는 $x$의 값을 구하세요.`,
        answer: x,
        solution: `주어진 방정식에 $x=${x}$${H.josa(x,'을를')} 대입하면 좌변은 $${a}\\times ${H.par(x)}${H.sign(b)}=${a*x+b}$이고, 우변은 $${c}\\times ${H.par(x)}${H.sign(d)}=${c*x+d}$${H.josa(c*x+d,'으로')} 등식이 참이 된다. 따라서 해는 $${x}$이다.`
      };
    }
  });


  T.push({
    id: 'eqx14', gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const a = R.int(2, 8), b = R.int(1, 7), c = R.int(2, 6);
        const corr = R.pick([
          `$${a}x+${b}x=${a+b}x$`,
          `$${c}(x${H.sign(b)})=${c}x${H.sign(c*b)}$`,
          `$${a}x+${b}=${b}+${a}x$`
        ]);
        const w1 = `$${a}x=${a*b}$`;
        const w2 = `$${c}(x+${b})=${c}x+${b}$`;
        const w3 = `$${a}x+${b}x=${a+b}$`;
        const w4 = `$${a}x-${b}=${b}-${a}x$`;
        const ch = H.choices(R, corr, [w1, w2, w3, w4]);
        return {
          question: `다음 등식 중 $x$의 값에 관계없이 항상 참이 되는 항등식을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `좌변과 우변을 정리했을 때 양변의 식이 완전히 같아 $x$에 어떤 값을 대입하여도 항상 참이 되는 항등식은 ${corr}이다.`
        };
      }

      const a = R.nz(-8, 8), b = R.nz(-9, 9), c = R.nz(-8, 8), d = R.nz(-9, 9);
      const eq = `${H.poly([[a,'x'],[b,'']])}=${H.poly([[c,'x'],[d,'']])}`;
      return {
        question: `등식 $${eq}$에서 좌변의 상수항을 $A$, 우변의 $x$의 계수를 $B$라 할 때, $A+B$의 값을 구하세요.`,
        answer: b + c,
        solution: `좌변은 $${H.poly([[a,'x'],[b,'']])}$이므로 상수항 $A=${b}$이고, 우변은 $${H.poly([[c,'x'],[d,'']])}$이므로 $x$의 계수 $B=${c}$이다. 따라서 $A+B=${b+c}$이다.`
      };
    }
  });

  return { unit: 'm1_eq', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["eqx10","eqx11","eqx13","eqx14"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); R(g); }; })(REGISTER), H);

