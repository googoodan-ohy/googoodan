(()=>{})();
REGISTER(H.guard((function (H) {
  const T = [];
  const PRIMES = [2, 3, 5, 7, 11, 13];
  const gcdArr = (arr) => arr.reduce((a, b) => H.gcd(a, b));
  const lcmArr = (arr) => arr.reduce((a, b) => H.lcm(a, b));


  T.push({
    id: 'gcd01',
    gen(R) {
      const coprime = R.int(0, 1) === 1;
      const makePair = (isCo) => {
        for (let k = 0; k < 40; k++) {
          if (isCo) {
            const a = R.int(4, 35), b = R.int(5, 45);
            if (a !== b && H.gcd(a, b) === 1) return [a, b];
          } else {
            const g = R.pick([2, 3, 5, 7, 11, 13, 17]);
            const u = R.int(2, 9), v = R.int(2, 9);
            if (u !== v) return [g * u, g * v];
          }
        }
        return isCo ? [9, 16] : [14, 21];
      };
      const [ca, cb] = makePair(coprime);
      const correct = '$' + ca + '$, $' + cb + '$';
      const wrongs = [];
      while (wrongs.length < 6) {
        const [wa, wb] = makePair(!coprime);
        wrongs.push('$' + wa + '$, $' + wb + '$');
      }
      const ch = H.choices(R, correct, wrongs);
      return {
        question: coprime
          ? '다음 중 두 수가 서로소인 것을 고르세요.'
          : '다음 중 두 수가 서로소가 아닌 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + ca + '$' + H.josa(ca, '과와') + ' $' + cb + '$의 최대공약수는 $' + H.gcd(ca, cb) + '$이므로 ' + (coprime ? '서로소이다.' : '서로소가 아니다.')
      };
    }
  });


  ;


  T.push({
    id: 'gcd03',
    gen(R) {
      const G = R.pick([8, 9, 12, 14, 15, 16, 18, 20, 24, 25, 26, 27, 28, 30, 32, 35, 36, 40, 42, 45, 46, 48, 49, 50, 54, 60, 63, 72, 80, 98]);
      const divs = H.divisors(G);
      const mode = R.int(0, 1);
      if (mode === 0) {
        const style = R.int(0, 1);
        return {
          question: style === 0
            ? '두 자연수의 최대공약수가 ' + H.m(G) + '일 때, 이 두 자연수의 공약수의 개수를 구하세요.'
            : '두 수 $a$, $b$의 최대공약수가 ' + H.m(G) + '일 때, $a$, $b$의 공약수의 개수를 구하세요.',
          answer: divs.length,
          solution: '두 수의 공약수는 최대공약수인 $' + G + '$의 약수인 $' + divs.join(', ') + '$이므로 모두 $' + divs.length + '$개이다.'
        };
      } else {
        const correct = divs.map(d => '$' + d + '$').join(', ');
        const wrongs = [];
        for (const wG of [G * 2, G + 2, G + 4, G - 2, G + 6, G * 3]) {
          if (wG > 1 && wG !== G) wrongs.push(H.divisors(wG).map(d => '$' + d + '$').join(', '));
        }
        wrongs.push(divs.slice(1).map(d => '$' + d + '$').join(', '));
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '두 자연수의 최대공약수가 ' + H.m(G) + '일 때, 두 수의 공약수를 모두 나열한 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '두 자연수의 공약수는 최대공약수인 $' + G + '$의 약수이므로 ' + correct + '이다.'
        };
      }
    }
  });


  T.push({
    id: 'gcd04',
    gen(R) {
      const g = R.pick([4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 24, 25, 27, 30, 36, 45]);
      const pairs = [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [3, 7], [5, 6], [4, 7]];
      const [u, v] = R.pick(pairs);
      const A = g * u, B = g * v;
      return {
        question: '소인수분해를 이용하여 두 수 ' + H.m(A) + ', $' + B + '$의 최대공약수를 구하세요.',
        answer: g,
        solution: '$' + A + ' = ' + H.factorTex(H.factor(A)) + '$, $' + B + ' = ' + H.factorTex(H.factor(B)) + '$이므로 최대공약수는 $' + H.factorTex(H.factor(g)) + ' = ' + g + '$이다.'
      };
    }
  });


  T.push({
    id: 'gcd05',
    gen(R) {
      const cnt = R.pick([2, 3]);
      const factoredGiven = R.int(0, 1) === 1;
      const ps = R.sample(PRIMES.slice(0, 5), 3).sort((a, b) => a - b);
      let nums = [];
      for (let t = 0; t < 30; t++) {
        nums = [];
        for (let i = 0; i < cnt; i++) {
          const e0 = R.int(1, 3), e1 = R.int(1, 2), e2 = R.int(0, 1);
          nums.push(Math.pow(ps[0], e0) * Math.pow(ps[1], e1) * Math.pow(ps[2], e2));
        }
        if (new Set(nums).size === cnt && Math.max(...nums) <= 450 && gcdArr(nums) > 1) break;
      }
      for (let t = 0; t < 500 && new Set(nums).size !== cnt; t++) {
        const next = [];
        for (let i = 0; i < cnt; i++) {
          const e0 = R.int(1, 3), e1 = R.int(1, 2), e2 = R.int(0, 1);
          next.push(Math.pow(ps[0], e0) * Math.pow(ps[1], e1) * Math.pow(ps[2], e2));
        }
        if (new Set(next).size === cnt && gcdArr(next) > 1) nums = next;
      }
      if (new Set(nums).size !== cnt) throw new Error('같은 수');
      const G = gcdArr(nums);
      const L = lcmArr(nums);
      const correct = '$' + H.factorTex(H.factor(G)) + '$';
      const wSet = [L, G * ps[0], G * ps[1], G * ps[0] * ps[1], Math.max(2, Math.floor(G / ps[0])), G * ps[2]];
      const wrongs = wSet.filter(x => x > 1 && x !== G).map(x => '$' + H.factorTex(H.factor(x)) + '$');
      const ch = H.choices(R, correct, wrongs);
      const listStr = factoredGiven
        ? nums.map(n => '$' + H.factorTex(H.factor(n)) + '$').join(', ')
        : nums.map(n => '$' + n + '$').join(', ');
      return {
        question: (cnt === 2 ? '두 수 ' : '세 수 ') + listStr + '의 최대공약수를 소인수의 곱으로 나타낸 것을 고르세요.',
        choices: ch.choices,
        answer: ch.answer,
        solution: '공통인 소인수의 거듭제곱에서 지수가 작거나 같은 것을 택하여 곱하면 최대공약수는 ' + correct + '이다.'
      };
    }
  });


  ;


  T.push({
    id: 'gcd07',
    gen(R) {
      const L = R.int(6, 46);
      const mode = R.int(0, 1);
      if (mode === 0) {
        const correct = '$' + L + '$, $' + (2 * L) + '$, $' + (3 * L) + '$';
        const wrongs = [
          '$' + (2 * L) + '$, $' + (3 * L) + '$, $' + (4 * L) + '$',
          '$' + L + '$, $' + (2 * L) + '$, $' + (4 * L) + '$',
          '$' + L + '$, $' + (L + 2) + '$, $' + (L + 4) + '$',
          '$' + L + '$, $' + (3 * L) + '$, $' + (5 * L) + '$',
          '$' + Math.max(1, L - 1) + '$, $' + (2 * L) + '$, $' + (3 * L) + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: '최소공배수가 ' + H.m(L) + '인 두 자연수의 공배수를 작은 것부터 차례로 $3$개 나열한 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: '두 자연수의 공배수는 최소공배수인 $' + L + '$의 배수이므로 작은 것부터 차례로 $3$개 구하면 ' + correct + '이다.'
        };
      } else {
        const mCnt = R.int(2, 4);
        const mults = [1, 2, 3, 4].slice(0, mCnt).map(k => k * L);
        const nonMults = [];
        for (let k = 1; nonMults.length < 7 - mCnt; k++) {
          const cand = k * Math.max(2, Math.floor(L / 2)) + R.int(1, L - 1);
          if (cand % L !== 0 && !nonMults.includes(cand)) nonMults.push(cand);
        }
        const all = mults.concat(nonMults).sort((a, b) => a - b);
        return {
          question: '두 자연수 $a$, $b$의 최소공배수가 ' + H.m(L) + '일 때, 다음 수 중에서 $a$, $b$의 공배수는 모두 몇 개인지 구하세요.\n$' + all.join(',\\quad ') + '$',
          answer: mCnt,
          solution: '$a$, $b$의 공배수는 최소공배수인 $' + L + '$의 배수이므로 $' + mults.join(', ') + '$' + H.josa(mults[mults.length - 1], '으로') + ' 모두 $' + mCnt + '$개이다.'
        };
      }
    }
  });


  ;


  ;


  T.push({
    id: 'gcd10',
    gen(R) {
      const pairs = [[12, 15], [12, 21], [15, 20], [24, 36], [16, 24], [18, 24], [14, 21], [15, 25], [20, 30], [18, 30], [16, 20], [12, 18]];
      const [A, B] = R.pick(pairs);
      const L = H.lcm(A, B);
      const mode = R.int(0, 2);
      if (mode === 0) {
        const k = R.int(2, 5);
        const ans = k * L;
        const low = ans - R.int(15, L - 5);
        const high = ans + R.int(10, L - 5);
        return {
          question: '두 자연수 $' + A + '$, $' + B + '$의 공배수 중 ' + H.m(low) + '보다 크고 ' + H.m(high) + '보다 작은 수를 구하세요.',
          answer: ans,
          solution: '$' + A + '$' + H.josa(A, '과와') + ' $' + B + '$의 최소공배수는 $' + L + '$이므로 주어진 범위에 있는 $' + L + '$의 배수는 $' + ans + '$이다.'
        };
      } else if (mode === 1) {
        const cnt = R.int(2, 5);
        const limit = cnt * L + R.int(5, L - 1);
        return {
          question: H.m(limit) + '보다 작은 자연수 중에서 ' + H.m(A, '과와') + ' $' + B + '$의 공배수의 개수를 구하세요.',
          answer: cnt,
          solution: '$' + A + '$' + H.josa(A, '과와') + ' $' + B + '$의 최소공배수는 $' + L + '$이므로 $' + limit + '$보다 작은 공배수는 $' + cnt + '$개이다.'
        };
      } else {
        const k1 = R.int(2, 4), cnt = R.int(1, 3);
        const low = k1 * L - R.int(5, L - 5);
        const high = (k1 + cnt - 1) * L + R.int(5, L - 5);
        return {
          question: H.m(low) + ' 이상 ' + H.m(high) + ' 이하인 두 수 $' + A + '$' + H.josa(A, '과와') + ' $' + B + '$의 공배수의 개수를 구하세요.',
          answer: cnt,
          solution: '$' + A + '$' + H.josa(A, '과와') + ' $' + B + '$의 최소공배수는 $' + L + '$이므로 $' + low + '$ 이상 $' + high + '$ 이하인 공배수는 $' + cnt + '$개이다.'
        };
      }
    }
  });


  T.push({
    id: 'gcd11',
    gen(R) {
      const [p1, p2, p3] = R.sample([2, 3, 5, 7, 11], 3).sort((a, b) => a - b);
      const a = R.int(2, 6), aHigh = a + R.int(1, 3);
      const b = R.int(2, 5), bHigh = b + R.int(1, 3);
      const c1 = R.int(1, 4), c2 = R.int(1, 4), cMin = Math.min(c1, c2);
      const exp = (p, e) => e === 1 ? '' + p : p + '^{' + e + '}';
      const A_str = exp(p1, 'a') + ' \\times ' + exp(p2, c1) + ' \\times ' + exp(p3, bHigh);
      const B_str = exp(p1, aHigh) + ' \\times ' + exp(p2, c2) + ' \\times ' + exp(p3, 'b');
      const G_str = exp(p1, a) + ' \\times ' + exp(p2, cMin) + ' \\times ' + exp(p3, b);
      return {
        question: '두 수 $' + A_str + '$' + H.josa(bHigh, '과와') + ' $' + B_str + '$의 최대공약수가 $' + G_str + '$일 때, 자연수 $a$, $b$에 대하여 $a+b$의 값을 구하세요.',
        answer: a + b,
        solution: '최대공약수는 공통인 소인수의 작은 지수를 택하므로 $a = ' + a + '$, $b = ' + b + '$이다. 따라서 $a+b = ' + (a + b) + '$이다.'
      };
    }
  });


  T.push({
    id: 'gcd12',
    gen(R) {
      const [p1, p2, p3] = R.sample([2, 3, 5, 7, 11], 3).sort((a, b) => a - b);
      const a = R.int(3, 7), b = R.int(3, 7);
      const aLow = R.int(1, b - 1), bLow = R.int(1, a - 1);
      const c1 = R.int(1, 5), c2 = R.int(1, 5), c = Math.max(c1, c2);
      const exp = (p, e) => e === 1 ? '' + p : p + '^{' + e + '}';
      const hasC = R.int(0, 1) === 1;
      const A_str = exp(p1, aLow) + ' \\times ' + exp(p2, 'a') + ' \\times ' + exp(p3, c1);
      const B_str = exp(p1, 'b') + ' \\times ' + exp(p2, bLow) + ' \\times ' + exp(p3, c2);
      if (!hasC) {
        const L_str = exp(p1, b) + ' \\times ' + exp(p2, a) + ' \\times ' + exp(p3, c);
        return {
          question: '두 수 $' + A_str + '$' + H.josa(c1, '과와') + ' $' + B_str + '$의 최소공배수가 $' + L_str + '$일 때, 자연수 $a$, $b$에 대하여 $a+b$의 값을 구하세요.',
          answer: a + b,
          solution: '최소공배수는 소인수의 큰 지수를 택하므로 $a = ' + a + '$, $b = ' + b + '$이다. 따라서 $a+b = ' + (a + b) + '$이다.'
        };
      } else {
        const L_str = exp(p1, b) + ' \\times ' + exp(p2, a) + ' \\times ' + exp(p3, 'c');
        return {
          question: '두 수 $' + A_str + '$' + H.josa(c1, '과와') + ' $' + B_str + '$의 최소공배수가 $' + L_str + '$일 때, 자연수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하세요.',
          answer: a + b + c,
          solution: '최소공배수는 소인수의 큰 지수를 택하므로 $a = ' + a + '$, $b = ' + b + '$, $c = ' + c + '$이다. 따라서 $a+b+c = ' + (a + b + c) + '$이다.'
        };
      }
    }
  });


  T.push({
    id: 'gcd13',
    gen(R) {
      const [p1, p2, p3] = R.sample([2, 3, 5, 7, 11, 13], 3).sort((a, b) => a - b);
      const a = R.int(1, 3), aHigh = a + R.int(1, 3);
      const b = R.int(3, 6), bLow = R.int(1, b - 1);
      const c1 = R.int(1, 4), c2 = R.int(1, 4), c = Math.min(c1, c2), cMax = Math.max(c1, c2);
      const exp = (p, e) => e === 1 ? '' + p : p + '^{' + e + '}';
      const A_str = exp(p1, 'a') + ' \\times ' + exp(p2, bLow) + ' \\times ' + exp(p3, c1);
      const B_str = exp(p1, aHigh) + ' \\times ' + exp(p2, 'b') + ' \\times ' + exp(p3, c2);
      const G_str = exp(p1, a) + ' \\times ' + exp(p2, bLow) + ' \\times ' + exp(p3, 'c');
      const L_str = exp(p1, aHigh) + ' \\times ' + exp(p2, b) + ' \\times ' + exp(p3, cMax);
      return {
        question: '두 수 $' + A_str + '$' + H.josa(c1, '과와') + ' $' + B_str + '$의 최대공약수가 $' + G_str + '$이고 최소공배수가 $' + L_str + '$일 때, 자연수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하세요.',
        answer: a + b + c,
        solution: '최대공약수와 최소공배수의 지수를 비교하면 $a = ' + a + '$, $b = ' + b + '$, $c = ' + c + '$이므로 $a+b+c = ' + (a + b + c) + '$이다.'
      };
    }
  });


  ;


  ;


  T.push({
    id: 'gcd16',
    gen(R) {
      const G = R.pick([6, 8, 9, 12, 14, 15, 16, 18, 20, 24, 25, 27, 30, 36]);
      const [u, v] = R.pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [5, 6], [3, 7]]);
      const A = G * u, B = G * v;
      return {
        question: '두 분수 $\\frac{' + A + '}{n}$, $\\frac{' + B + '}{n}$' + H.josa(B, '을를') + ' 모두 자연수로 만드는 자연수 $n$의 값 중 가장 큰 수를 구하세요.',
        answer: G,
        solution: '$n$은 $' + A + '$' + H.josa(A, '과와') + ' $' + B + '$의 공약수이고 그중 가장 큰 수는 최대공약수인 $' + G + '$이다.'
      };
    }
  });


  ;


  ;


  ;


  ;

  return {
    unit: 'm1_gcd',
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
    id: 'c2m1gcdn014',
    gen(R) {
      const mode = R.int(0, 2);
      const g = R.int(4, 18);
      const cops = [[2, 3, 5], [2, 3, 7], [2, 5, 7], [3, 4, 5], [3, 5, 7], [2, 5, 9], [3, 4, 7], [4, 5, 9]];
      const [c1, c2, c3] = R.shuffle(R.pick(cops));
      const a = g * c1, b = g * c2, c = g * c3;
      const divs = H.divisors(g);
      if (mode === 0) {
        return {
          question: `다음 수들의 최대공약수를 구하세요.\n$${a}$, $${b}$`,
          answer: g,
          solution: `$${a}$의 약수와 $${b}$의 약수 중 공통인 약수는 $${divs.join(', ')}$이므로 최대공약수는 $${g}$이다.`
        };
      } else if (mode === 1) {
        return {
          question: `다음 수들의 최대공약수를 구하세요.\n$${a}$, $${b}$, $${c}$`,
          answer: g,
          solution: `세 수 $${a}$, $${b}$, $${c}$의 공약수는 $${divs.join(', ')}$이고, 이 중 가장 큰 수인 최대공약수는 $${g}$이다.`
        };
      } else {
        const sum = divs.reduce((s, x) => s + x, 0);
        return {
          question: `두 수 ${H.m(a, '과와')} $${b}$의 모든 공약수의 합을 구하세요.`,
          answer: sum,
          solution: `두 수 ${H.m(a, '과와')} $${b}$의 최대공약수는 $${g}$이므로 공약수는 $${divs.join(', ')}$이다. 따라서 모든 공약수의 합은 $${sum}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1gcdn015',
    gen(R) {
      const mode = R.int(0, 2);
      const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23];
      if (mode === 0) {
        const ps = R.sample(primes, 6);
        const c1 = `$${ps[0]}$, $${ps[1] * ps[2]}$`;
        const w1 = `$${ps[0] * 2}$, $${ps[1] * 2}$`;
        const w2 = `$${ps[2] * 3}$, $${ps[3] * 3}$`;
        const w3 = `$${ps[1] * 5}$, $${ps[4] * 5}$`;
        const w4 = `$${ps[0] * 7}$, $${ps[5] * 7}$`;
        const w5 = `$${ps[3] * 2}$, $${ps[4] * 4}$`;
        const ch = H.choices(R, c1, [w1, w2, w3, w4, w5]);
        return {
          question: `다음 중 두 수가 서로소인 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `두 수의 최대공약수가 $1$일 때 서로소이다. ${c1}의 최대공약수는 $1$이므로 서로소이다.`
        };
      } else if (mode === 1) {
        const [p1, p2, p3, p4, p5] = R.sample(primes.slice(0, 7), 5);
        const N = p1 * p2;
        const ans = p3 * p4;
        const w = [p1 * 2, p2 * 3, p1 * p3, p2 * p4, p1 * p2, p1 * p5, p2 * p5];
        const ch = H.choices(R, `$${ans}$`, w.map(x => `$${x}$`));
        return {
          question: `다음 중 ${H.m(N, '과와')} 서로소인 수를 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${N} = ${H.factorTex(H.factor(N))}$이므로 소인수로 ${H.m(p1, '과와')} ${H.m(p2, '을를')} 갖지 않는 수인 ${H.m(ans, '이가')} ${H.m(N, '과와')} 서로소이다.`
        };
      } else {
        const [p1, p2, p3, p4, p5] = R.sample(primes.slice(0, 7), 5);
        const N = p1 * p2;
        const ans = p1 * p3;
        const w = [p3, p4, p5, p3 * p4, p3 * p5, p4 * p5];
        const ch = H.choices(R, `$${ans}$`, w.map(x => `$${x}$`));
        return {
          question: `다음 중 ${H.m(N, '과와')} 서로소가 아닌 수를 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${N}$과 $${ans}$의 최대공약수는 $${H.gcd(N, ans)}$이므로 두 수는 서로소가 아니다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1gcdn016',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const g = R.int(12, 96);
        const cnt = H.divisors(g).length;
        return {
          question: `두 자연수의 최대공약수가 $${g}$일 때, 두 수의 공약수의 개수를 구하세요.`,
          answer: cnt,
          solution: `두 자연수의 공약수는 최대공약수인 $${g}$의 약수와 같으므로 공약수의 개수는 $${g}$의 약수의 개수인 $${cnt}$이다.`
        };
      } else if (mode === 1) {
        const [p1, p2] = R.sample([2, 3, 5, 7], 2);
        const e1 = R.int(1, 3), e2 = R.int(1, 3);
        const g = Math.pow(p1, e1) * Math.pow(p2, e2);
        const tex = H.factorTex(H.factor(g));
        const cnt = (e1 + 1) * (e2 + 1);
        return {
          question: `두 자연수 $a$, $b$의 최대공약수가 $${tex}$일 때, $a$, $b$의 공약수의 개수를 구하세요.`,
          answer: cnt,
          solution: `공약수의 개수는 최대공약수 $${tex}$의 약수의 개수와 같으므로 $(${e1}+1) \\times (${e2}+1) = ${cnt}$이다.`
        };
      } else {
        const g = R.int(10, 45);
        const divs = H.divisors(g);
        const ans = g * 2;
        const w = divs.filter(x => x > 1).slice(0, 4);
        while (w.length < 5) w.push(g * (w.length + 3));
        const ch = H.choices(R, `$${ans}$`, divs.map(x => `$${x}$`));
        return {
          question: `두 자연수의 최대공약수가 $${g}$일 때, 다음 중 두 자연수의 공약수가 아닌 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `두 수의 공약수는 최대공약수인 $${g}$의 약수이다. $${ans}$${H.josa(ans, '은는')} $${g}$의 약수가 아니므로 공약수가 아니다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1gcdn017',
    gen(R) {
      const mode = R.int(0, 2);
      const [p1, p2, p3] = R.sample([2, 3, 5, 7], 3).sort((a, b) => a - b);
      if (mode === 0) {
        const e1 = R.int(1, 3), e2 = R.int(1, 2);
        const g = Math.pow(p1, e1) * Math.pow(p2, e2);
        const [c1, c2] = R.sample([2, 3, 5, 7], 2);
        const a = g * c1, b = g * c2;
        const ans = H.gcd(a, b);
        return {
          question: `다음 수들의 최대공약수를 구하세요.\n$${a}$, $${b}$`,
          answer: ans,
          solution: `$${a} = ${H.factorTex(H.factor(a))}$, $${b} = ${H.factorTex(H.factor(b))}$이므로 최대공약수는 $${H.factorTex(H.factor(ans))} = ${ans}$이다.`
        };
      } else if (mode === 1) {
        const g = R.int(4, 20);
        const [c1, c2, c3] = R.pick([[2, 3, 5], [2, 3, 7], [2, 5, 7], [3, 4, 5], [3, 5, 7]]);
        const a = g * c1, b = g * c2, c = g * c3;
        return {
          question: `다음 수들의 최대공약수를 구하세요.\n$${a}$, $${b}$, $${c}$`,
          answer: g,
          solution: `$${a} = ${H.factorTex(H.factor(a))}$, $${b} = ${H.factorTex(H.factor(b))}$, $${c} = ${H.factorTex(H.factor(c))}$이므로 최대공약수는 $${g}$이다.`
        };
      } else {
        const a1 = R.int(1, 3), a2 = R.int(1, 3), b1 = R.int(1, 3), b2 = R.int(1, 3);
        const m1 = Math.min(a1, b1), m2 = Math.min(a2, b2);
        const M1 = Math.max(a1, b1), M2 = Math.max(a2, b2);
        const A = H.factorTex([[p1, a1], [p2, a2], [p3, 1]]);
        const B = H.factorTex([[p1, b1], [p2, b2]]);
        const ans = H.factorTex([[p1, m1], [p2, m2]]);
        const w = [
          H.factorTex([[p1, M1], [p2, M2]]),
          H.factorTex([[p1, m1], [p2, m2], [p3, 1]]),
          H.factorTex([[p1, M1], [p2, M2], [p3, 1]]),
          H.factorTex([[p1, m1 + 1], [p2, m2]]),
          H.factorTex([[p1, m1], [p2, m2 + 1]]),
          H.factorTex([[p1, m1 + 1], [p2, m2 + 1]])
        ];
        const ch = H.choices(R, `$${ans}$`, w.map(x => `$${x}$`));
        return {
          question: `다음 두 수의 최대공약수를 소인수의 곱으로 나타낸 것을 고르세요.\n$${A}$, $${B}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `공통인 소인수의 거듭제곱에서 지수가 작거나 같은 것을 택하여 곱하면 최대공약수는 $${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1gcdn018',
    gen(R) {
      const mode = R.int(0, 2);
      const [p1, p2, p3, p4] = R.sample([2, 3, 5, 7, 11], 4).sort((a, b) => a - b);
      const e1 = R.int(2, 4), e2 = R.int(2, 4);
      const d1 = R.int(1, 2), d2 = R.int(1, 2);
      const A = H.factorTex([[p1, e1], [p2, e2 + d2], [p3, 1]]);
      const B = H.factorTex([[p1, e1 + d1], [p2, e2], [p4, 1]]);
      const G = H.factorTex([[p1, e1], [p2, e2]]);
      if (mode === 0) {
        const ans = H.factorTex([[p1, R.int(1, e1)], [p2, R.int(1, e2)]]);
        const w = [
          H.factorTex([[p1, e1 + 1], [p2, 1]]),
          H.factorTex([[p1, 1], [p2, e2 + 1]]),
          H.factorTex([[p1, 1], [p3, 1]]),
          H.factorTex([[p2, 1], [p4, 1]]),
          H.factorTex([[p1, e1 + 1], [p2, e2 + 1]]),
          H.factorTex([[p3, 1], [p4, 1]])
        ];
        const ch = H.choices(R, `$${ans}$`, w.map(x => `$${x}$`));
        return {
          question: `다음 중 두 수 $${A}$, $${B}$의 공약수인 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `두 수의 최대공약수는 $${G}$이므로 공약수는 $${G}$의 약수인 $${ans}$이다.`
        };
      } else if (mode === 1) {
        const ans = H.factorTex([[p1, e1 + 1], [p2, 1]]);
        const w = [
          H.factorTex([[p1, 1]]),
          H.factorTex([[p2, 1]]),
          H.factorTex([[p1, 1], [p2, 1]]),
          H.factorTex([[p1, e1], [p2, 1]]),
          H.factorTex([[p1, 1], [p2, e2]]),
          H.factorTex([[p1, e1], [p2, e2]])
        ];
        const ch = H.choices(R, `$${ans}$`, w.map(x => `$${x}$`));
        return {
          question: `다음 중 두 수 $${A}$, $${B}$의 공약수가 아닌 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `두 수의 최대공약수는 $${G}$이므로 $${G}$의 약수가 아닌 $${ans}$${H.josa(ans, '은는')} 공약수가 아니다.`
        };
      } else {
        const cnt = (e1 + 1) * (e2 + 1);
        return {
          question: `두 수 $${A}$, $${B}$의 공약수의 개수를 구하세요.`,
          answer: cnt,
          solution: `두 수의 최대공약수는 $${G}$이므로 공약수의 개수는 $(${e1}+1) \\times (${e2}+1) = ${cnt}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1gcdn019',
    gen(R) {
      const mode = R.int(0, 2);
      const g = R.int(2, 9);
      const [c1, c2, c3] = R.pick([[2, 3, 5], [2, 3, 7], [2, 5, 7], [3, 4, 5], [3, 5, 7]]);
      const a = g * c1, b = g * c2, c = g * c3;
      if (mode === 0) {
        const l = H.lcm(a, b);
        return {
          question: `다음 수들의 최소공배수를 구하세요.\n$${a}$, $${b}$`,
          answer: l,
          solution: `두 수 $${a}$, $${b}$의 공배수는 $${l}, ${l * 2}, ${l * 3}, \\cdots$이므로 최소공배수는 $${l}$이다.`
        };
      } else if (mode === 1) {
        const l = H.lcm(H.lcm(a, b), c);
        return {
          question: `다음 수들의 최소공배수를 구하세요.\n$${a}$, $${b}$, $${c}$`,
          answer: l,
          solution: `세 수 $${a}$, $${b}$, $${c}$의 공배수 중 가장 작은 수인 최소공배수는 $${l}$이다.`
        };
      } else {
        const l = H.lcm(a, b);
        const k = R.int(2, 4);
        const ans = l * k;
        return {
          question: `두 수 ${H.m(a, '과와')} $${b}$의 공배수 중 작은 것부터 차례대로 나열할 때, $${k}$번째 수를 구하세요.`,
          answer: ans,
          solution: `두 수 ${H.m(a, '과와')} $${b}$의 최소공배수는 $${l}$이고 공배수는 최소공배수의 배수이므로 $${k}$번째 공배수는 $${l} \\times ${k} = ${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1gcdn020',
    gen(R) {
      const mode = R.int(0, 2);
      const L = R.int(12, 48);
      if (mode === 0) {
        const k = R.int(2, 5);
        const ans = L * k;
        const w = [L - 5, L + 5, L * 2 - 3, L * 2 + 4, L * 3 - 5, L * 3 + 7, L + 9];
        const ch = H.choices(R, `$${ans}$`, w.map(x => `$${x}$`));
        return {
          question: `두 자연수 $a$, $b$의 최소공배수가 $${L}$일 때, 다음 중 $a$, $b$의 공배수인 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `두 자연수의 공배수는 최소공배수인 $${L}$의 배수이므로 $${L} \\times ${k} = ${ans}$이다.`
        };
      } else if (mode === 1) {
        const ans = L * R.int(1, 3) + R.int(2, L - 2);
        const w = [L, L * 2, L * 3, L * 4, L * 5, L * 6];
        const ch = H.choices(R, `$${ans}$`, w.map(x => `$${x}$`));
        return {
          question: `두 자연수 $a$, $b$의 최소공배수가 $${L}$일 때, 다음 중 $a$, $b$의 공배수가 아닌 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `두 자연수의 공배수는 최소공배수인 $${L}$의 배수이다. $${ans}$${H.josa(ans, '은는')} $${L}$의 배수가 아니므로 공배수가 아니다.`
        };
      } else {
        const k = R.int(2, 5);
        const ans = L * k;
        return {
          question: `최소공배수가 $${L}$인 두 자연수의 공배수 중 $${k}$번째로 작은 수를 구하세요.`,
          answer: ans,
          solution: `공배수는 최소공배수인 $${L}$의 배수이므로 $${k}$번째로 작은 공배수는 $${L} \\times ${k} = ${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1gcdn021',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const g = R.int(4, 15);
        const [c1, c2] = R.pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [3, 7]]);
        const a = g * c1, b = g * c2;
        const l = H.lcm(a, b);
        return {
          question: `다음 수들의 최소공배수를 구하세요.\n$${a}$, $${b}$`,
          answer: l,
          solution: `$${a} = ${H.factorTex(H.factor(a))}$, $${b} = ${H.factorTex(H.factor(b))}$이므로 최소공배수는 $${H.factorTex(H.factor(l))} = ${l}$이다.`
        };
      } else if (mode === 1) {
        const g = R.int(2, 8);
        const [c1, c2, c3] = R.pick([[2, 3, 5], [2, 3, 4], [2, 4, 5], [3, 4, 6], [2, 5, 6]]);
        const a = g * c1, b = g * c2, c = g * c3;
        const l = H.lcm(H.lcm(a, b), c);
        return {
          question: `다음 수들의 최소공배수를 구하세요.\n$${a}$, $${b}$, $${c}$`,
          answer: l,
          solution: `$${a} = ${H.factorTex(H.factor(a))}$, $${b} = ${H.factorTex(H.factor(b))}$, $${c} = ${H.factorTex(H.factor(c))}$이므로 최소공배수는 $${l}$이다.`
        };
      } else {
        const [p1, p2, p3] = R.sample([2, 3, 5, 7, 11], 3).sort((a, b) => a - b);
        const a1 = R.int(1, 4), a2 = R.int(1, 3), b1 = R.int(1, 4), b2 = R.int(1, 3);
        const M1 = Math.max(a1, b1), M2 = Math.max(a2, b2);
        const m1 = Math.min(a1, b1), m2 = Math.min(a2, b2);
        const A = H.factorTex([[p1, a1], [p2, a2]]);
        const B = H.factorTex([[p1, b1], [p2, b2], [p3, 1]]);
        const ans = H.factorTex([[p1, M1], [p2, M2], [p3, 1]]);
        const w = [
          H.factorTex([[p1, m1], [p2, m2]]),
          H.factorTex([[p1, M1], [p2, M2]]),
          H.factorTex([[p1, m1], [p2, m2], [p3, 1]]),
          H.factorTex([[p1, M1 + 1], [p2, M2], [p3, 1]]),
          H.factorTex([[p1, M1], [p2, M2 + 1], [p3, 1]]),
          H.factorTex([[p1, M1 + 1], [p2, M2 + 1]])
        ];
        const ch = H.choices(R, `$${ans}$`, w.map(x => `$${x}$`));
        return {
          question: `다음 두 수의 최소공배수를 소인수의 곱으로 나타낸 것을 고르세요.\n$${A}$, $${B}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `공통인 소인수의 거듭제곱에서 지수가 크거나 같은 것을 택하고 공통이 아닌 소인수도 모두 곱하면 최소공배수는 $${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1gcdn022',
    gen(R) {
      const mode = R.int(0, 2);
      const g = R.int(3, 10);
      const [c1, c2] = R.pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5]]);
      const a = g * c1, b = g * c2;
      const l = H.lcm(a, b);
      if (mode === 0) {
        const M = l * R.int(2, 6) + R.int(5, l - 1);
        const cnt = Math.floor(M / l);
        return {
          question: `$${M}$ 이하의 자연수 중에서 두 수 ${H.m(a, '과와')} $${b}$의 공배수의 개수를 구하세요.`,
          answer: cnt,
          solution: `두 수 ${H.m(a, '과와')} $${b}$의 최소공배수는 $${l}$이므로 $${M}$ 이하의 자연수 중 $${l}$의 배수는 $${cnt}$개이다.`
        };
      } else if (mode === 1) {
        const k1 = R.int(2, 4), k2 = k1 + R.int(1, 4);
        const S = l * k1 - R.int(1, l - 1);
        const E = l * k2 + R.int(1, l - 1);
        const cnt = k2 - k1 + 1;
        return {
          question: `$${S}$ 이상 $${E}$ 이하의 자연수 중에서 두 수 ${H.m(a, '과와')} $${b}$의 공배수의 개수를 구하세요.`,
          answer: cnt,
          solution: `두 수의 최소공배수는 $${l}$이므로 $${S}$ 이상 $${E}$ 이하인 $${l}$의 배수는 $${l * k1}$부터 $${l * k2}$까지 모두 $${cnt}$개이다.`
        };
      } else {
        const k = R.int(2, 5);
        const M = l * k + R.int(1, l - 1);
        const ans = l * k;
        return {
          question: `$${M}$보다 작은 자연수 중에서 두 수 ${H.m(a, '과와')} $${b}$의 공배수 중 가장 큰 수를 구하세요.`,
          answer: ans,
          solution: `두 수 ${H.m(a, '과와')} $${b}$의 최소공배수는 $${l}$이므로 $${M}$보다 작은 $${l}$의 배수 중 가장 큰 수는 $${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1gcdn023',
    gen(R) {
      const mode = R.int(0, 2);
      const [p1, p2, p3] = R.sample([2, 3, 5, 7, 11], 3).sort((a, b) => a - b);
      const a = R.int(2, 5), b = R.int(2, 5);
      const aHigh = a + R.int(1, 3), bHigh = b + R.int(1, 3);
      const e2 = R.int(1, 3);
      const A = H.factorTex([[p1, 'a'], [p2, e2], [p3, bHigh]]);
      const B = H.factorTex([[p1, aHigh], [p2, e2 + 1], [p3, 'b']]);
      const G = H.factorTex([[p1, a], [p2, e2], [p3, b]]);
      if (mode === 0) {
        return {
          question: `두 수 $${A}$, $${B}$의 최대공약수가 $${G}$일 때, 자연수 $a$의 값을 구하세요.`,
          answer: a,
          solution: `$${p1}^a$과 $${p1}^{${aHigh}}$에서 작은 지수를 택한 것이 $${p1}^{${a}}$이므로 $a = ${a}$이다.`
        };
      } else if (mode === 1) {
        return {
          question: `두 수 $${A}$, $${B}$의 최대공약수가 $${G}$일 때, 자연수 $b$의 값을 구하세요.`,
          answer: b,
          solution: `$${p3}^{${bHigh}}$과 $${p3}^b$에서 작은 지수를 택한 것이 $${p3}^{${b}}$이므로 $b = ${b}$이다.`
        };
      } else {
        return {
          question: `두 수 $${A}$, $${B}$의 최대공약수가 $${G}$일 때, 자연수 $a$, $b$에 대하여 $a+b$의 값을 구하세요.`,
          answer: a + b,
          solution: `$${p1}^a$과 $${p1}^{${aHigh}}$에서 $a = ${a}$이고, $${p3}^{${bHigh}}$과 $${p3}^b$에서 $b = ${b}$이므로 $a+b = ${a + b}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1gcdn024',
    gen(R) {
      const mode = R.int(0, 2);
      const [p1, p2, p3] = R.sample([2, 3, 5, 7, 11], 3).sort((a, b) => a - b);
      const a = R.int(3, 6), b = R.int(3, 6), c = R.int(2, 5);
      const aLow = R.int(1, a - 1), bLow = R.int(1, b - 1);
      const A = H.factorTex([[p1, aLow], [p2, 'b'], [p3, c]]);
      const B = H.factorTex([[p1, 'a'], [p2, bLow], [p3, 1]]);
      const L = H.factorTex([[p1, a], [p2, b], [p3, 'c']]);
      const L2 = H.factorTex([[p1, a], [p2, b], [p3, c]]);
      if (mode === 0) {
        return {
          question: `두 수 $${A}$, $${B}$의 최소공배수가 $${L2}$일 때, 자연수 $a+b$의 값을 구하세요.`,
          answer: a + b,
          solution: `최소공배수는 큰 지수를 택하므로 $${p1}^{${aLow}}$과 $${p1}^a$에서 $a = ${a}$, $${p2}^b$과 $${p2}^{${bLow}}$에서 $b = ${b}$이다. 따라서 $a+b = ${a + b}$이다.`
        };
      } else if (mode === 1) {
        return {
          question: `두 수 $${A}$, $${B}$의 최소공배수가 $${L}$일 때, 자연수 $a+b+c$의 값을 구하세요.`,
          answer: a + b + c,
          solution: `지수가 큰 것을 택하므로 $a = ${a}$, $b = ${b}$, $c = ${c}$이다. 따라서 $a+b+c = ${a + b + c}$이다.`
        };
      } else {
        return {
          question: `두 수 $${A}$, $${B}$의 최소공배수가 $${L2}$일 때, 자연수 $a$의 값을 구하세요.`,
          answer: a,
          solution: `$${p1}^{${aLow}}$과 $${p1}^a$에서 큰 지수를 택한 것이 $${p1}^{${a}}$이므로 $a = ${a}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1gcdn025',
    gen(R) {
      const mode = R.int(0, 2);
      const [p1, p2, p3] = R.sample([2, 3, 5, 7, 11, 13], 3).sort((a, b) => a - b);
      const a = R.int(1, 3), aMax = a + R.int(1, 3);
      const bMin = R.int(1, 3), b = bMin + R.int(1, 3);
      const c = R.int(1, 3), cMax = c + R.int(1, 3);
      const A = H.factorTex([[p1, 'a'], [p2, bMin], [p3, cMax]]);
      const B = H.factorTex([[p1, aMax], [p2, 'b'], [p3, c]]);
      const G = H.factorTex([[p1, a], [p2, bMin], [p3, 'c']]);
      const L = H.factorTex([[p1, aMax], [p2, b], [p3, cMax]]);
      if (mode === 0) {
        return {
          question: `두 수 $${A}$, $${B}$의 최대공약수가 $${G}$이고 최소공배수가 $${L}$일 때, 자연수 $a+b+c$의 값을 구하세요.`,
          answer: a + b + c,
          solution: `최대공약수와 최소공배수의 지수를 비교하면 $a = ${a}$, $b = ${b}$, $c = ${c}$이므로 $a+b+c = ${a + b + c}$이다.`
        };
      } else if (mode === 1) {
        return {
          question: `두 수 $${A}$, $${B}$의 최대공약수가 $${G}$이고 최소공배수가 $${L}$일 때, 자연수 $a+b$의 값을 구하세요.`,
          answer: a + b,
          solution: `최대공약수에서 $a = ${a}$이고 최소공배수에서 $b = ${b}$이므로 $a+b = ${a + b}$이다.`
        };
      } else {
        return {
          question: `두 수 $${A}$, $${B}$의 최대공약수가 $${G}$이고 최소공배수가 $${L}$일 때, 자연수 $b+c$의 값을 구하세요.`,
          answer: b + c,
          solution: `최소공배수에서 $b = ${b}$이고 최대공약수에서 $c = ${c}$이므로 $b+c = ${b + c}$이다.`
        };
      }
    }
  });

  ;

  T.push({
    id: 'c1m1gcdn027',
    gen(R) {
      const mode = R.int(0, 2);
      const g = R.int(2, 8);
      const [c1, c2, c3] = R.pick([[2, 3, 5], [2, 3, 7], [2, 4, 5], [3, 4, 5], [3, 5, 6]]);
      const a = g * c1, b = g * c2, c = g * c3;
      if (mode === 0) {
        const l = H.lcm(a, b);
        return {
          question: `어떤 자연수를 ${H.m(a, '과와')} $${b}$ 중 어느 것으로 나누어도 나누어떨어집니다. 이러한 자연수 중에서 가장 작은 수를 구하세요.`,
          answer: l,
          solution: `구하는 수는 ${H.m(a, '과와')} $${b}$의 최소공배수이므로 $${l}$이다.`
        };
      } else if (mode === 1) {
        const l = H.lcm(a, b);
        const r = R.int(1, Math.min(a, b) - 1);
        const ans = l + r;
        return {
          question: `두 자연수 ${H.m(a, '과와')} $${b}$ 중 어느 것으로 나누어도 ${H.m(r, '이가')} 남는 자연수 중에서 $${r}$보다 큰 가장 작은 수를 구하세요.`,
          answer: ans,
          solution: `${H.m(a, '과와')} $${b}$의 최소공배수는 $${l}$이므로 구하는 가장 작은 자연수는 $${l} + ${r} = ${ans}$이다.`
        };
      } else {
        const l = H.lcm(H.lcm(a, b), c);
        const r = R.int(1, Math.min(a, b, c) - 1);
        const ans = l + r;
        return {
          question: `$${r}$보다 큰 어떤 자연수를 $${a}$, $${b}$, ${H.m(c, '으로')} 나누면 모두 ${H.m(r, '이가')} 남습니다. 이러한 수 중에서 가장 작은 자연수를 구하세요.`,
          answer: ans,
          solution: `$${a}$, $${b}$, $${c}$의 최소공배수는 $${l}$이므로 구하는 가장 작은 자연수는 $${l} + ${r} = ${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c2m1gcdn028',
    gen(R) {
      const mode = R.int(0, 2);
      const g = R.int(6, 30);
      const [c1, c2, c3] = R.pick([[2, 3, 5], [2, 5, 7], [3, 4, 5], [3, 5, 7], [4, 5, 9]]);
      const a = g * c1, b = g * c2, c = g * c3;
      if (mode === 0) {
        return {
          question: `두 분수 $\\frac{${a}}{n}$, ${H.m(`\\frac{${b}}{n}`, '을를')} 모두 자연수로 만드는 자연수 $n$의 값 중 가장 큰 수를 구하세요.`,
          answer: g,
          solution: `$n$은 ${H.m(a, '과와')} $${b}$의 공약수이어야 하므로 가장 큰 자연수 $n$은 최대공약수인 $${g}$이다.`
        };
      } else if (mode === 1) {
        return {
          question: `세 분수 $\\frac{${a}}{n}$, $\\frac{${b}}{n}$, ${H.m(`\\frac{${c}}{n}`, '이가')} 모두 자연수가 되도록 하는 자연수 $n$의 값 중 가장 큰 수를 구하세요.`,
          answer: g,
          solution: `$n$은 세 수 $${a}$, $${b}$, $${c}$의 공약수이어야 하므로 가장 큰 자연수 $n$은 최대공약수인 $${g}$이다.`
        };
      } else {
        const cnt = H.divisors(g).length;
        return {
          question: `두 분수 $\\frac{${a}}{n}$, ${H.m(`\\frac{${b}}{n}`, '이가')} 모두 자연수가 되도록 하는 자연수 $n$의 개수를 구하세요.`,
          answer: cnt,
          solution: `$n$은 ${H.m(a, '과와')} $${b}$의 최대공약수인 $${g}$의 약수이므로 모두 $${cnt}$개이다.`
        };
      }
    }
  });

  T.push({
    id: 'c2m1gcdn029',
    gen(R) {
      const mode = R.int(0, 2);
      const g = R.int(2, 9);
      const [c1, c2, c3] = R.pick([[2, 3, 5], [2, 3, 7], [2, 5, 7], [3, 4, 5], [3, 4, 7]]);
      const a = g * c1, b = g * c2, c = g * c3;
      if (mode === 0) {
        const l = H.lcm(a, b);
        return {
          question: `두 분수 $\\frac{1}{${a}}$, $\\frac{1}{${b}}$ 중 어느 것에 곱해도 자연수가 되는 가장 작은 자연수를 구하세요.`,
          answer: l,
          solution: `구하는 수는 분모 ${H.m(a, '과와')} $${b}$의 최소공배수이므로 $${l}$이다.`
        };
      } else if (mode === 1) {
        const l = H.lcm(H.lcm(a, b), c);
        return {
          question: `세 분수 $\\frac{1}{${a}}$, $\\frac{1}{${b}}$, $\\frac{1}{${c}}$ 중 어느 것을 택하여 곱해도 자연수가 되는 가장 작은 자연수를 구하세요.`,
          answer: l,
          solution: `구하는 수는 세 분모 $${a}$, $${b}$, $${c}$의 최소공배수이므로 $${l}$이다.`
        };
      } else {
        const l = H.lcm(a, b);
        return {
          question: `두 분수 $\\frac{n}{${a}}$, ${H.m(`\\frac{n}{${b}}`, '을를')} 모두 자연수로 만드는 가장 작은 자연수 $n$의 값을 구하세요.`,
          answer: l,
          solution: `$n$은 ${H.m(a, '과와')} $${b}$의 공배수이어야 하므로 가장 작은 자연수 $n$은 최소공배수인 $${l}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c2m1gcdn030',
    gen(R) {
      const mode = R.int(0, 2);
      const pairs = [
        [25, 12, 5, 14], [35, 12, 49, 30], [49, 12, 28, 15], [15, 8, 25, 12],
        [21, 10, 35, 16], [27, 14, 45, 28], [33, 10, 22, 15], [14, 9, 35, 12],
        [20, 9, 15, 14], [18, 7, 27, 14], [32, 15, 24, 25], [45, 16, 27, 20],
        [28, 9, 21, 16], [22, 9, 33, 16], [26, 9, 39, 14], [35, 8, 21, 20]
      ];
      const [A, B, C, D] = R.pick(pairs);
      const k1 = R.int(1, 2), k2 = R.int(1, 2);
      const a = A * k1, b = B * k2, c = C * k1, d = D * k2;
      const g1 = H.gcd(a, b), g2 = H.gcd(c, d);
      const a0 = a / g1, b0 = b / g1, c0 = c / g2, d0 = d / g2;
      const num = H.lcm(b0, d0);
      const den = H.gcd(a0, c0);
      const gAns = H.gcd(num, den);
      const P = num / gAns, Q = den / gAns;
      const ansTex = H.frac(P, Q);
      if (mode === 0) {
        const w = [
          H.frac(Q, P),
          H.frac(P * 2, Q),
          H.frac(P, Q * 2),
          H.frac(P + 1, Q),
          H.frac(P, Q + 1),
          H.frac(P + 2, Q),
          H.frac(P + 3, Q)
        ];
        const ch = H.choices(R, `$${ansTex}$`, w.map(x => `$${x}$`));
        return {
          question: `두 분수 $\\frac{${a0}}{${b0}}$, $\\frac{${c0}}{${d0}}$의 어느 것에 곱하여도 자연수가 되게 하는 가장 작은 기약분수를 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `구하는 기약분수의 분자는 분모 ${H.m(b0, '과와')} $${d0}$의 최소공배수인 $${num}$이고, 분모는 분자 ${H.m(a0, '과와')} $${c0}$의 최대공약수인 $${den}$이므로 $${ansTex}$이다.`
        };
      } else if (mode === 1) {
        return {
          question: `두 분수 $\\frac{${a0}}{${b0}}$, $\\frac{${c0}}{${d0}}$의 어느 것에 곱하여도 자연수가 되게 하는 가장 작은 기약분수를 $\\frac{q}{p}$라 할 때, $p+q$의 값을 구하세요.`,
          answer: P + Q,
          solution: `$q$는 ${H.m(b0, '과와')} $${d0}$의 최소공배수인 $${P}$이고, $p$는 ${H.m(a0, '과와')} $${c0}$의 최대공약수인 $${Q}$이므로 $p+q = ${P + Q}$이다.`
        };
      } else {
        const w = [
          H.frac(P, Q),
          H.frac(Q * 2, P),
          H.frac(Q, P * 2),
          H.frac(Q + 1, P),
          H.frac(Q, P + 1),
          H.frac(Q + 2, P)
        ];
        const invTex = H.frac(Q, P);
        const ch = H.choices(R, `$${invTex}$`, w.map(x => `$${x}$`));
        return {
          question: `두 분수 $\\frac{${a0}}{${b0}}$, ${H.m(`\\frac{${c0}}{${d0}}`, '을를')} 어느 것으로 나누어도 자연수가 되게 하는 가장 큰 기약분수를 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `나누는 분수가 가장 크려면 분자는 ${H.m(a0, '과와')} $${c0}$의 최대공약수인 $${Q}$, 분모는 ${H.m(b0, '과와')} $${d0}$의 최소공배수인 $${P}$이어야 하므로 $${invTex}$이다.`
        };
      }
    }
  });

  return {
    unit: 'm1_gcd',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c2m1gcdn014","c1m1gcdn015","c1m1gcdn016","c1m1gcdn017","c1m1gcdn018","c1m1gcdn019","c1m1gcdn020","c1m1gcdn021","c1m1gcdn022","c1m1gcdn023","c1m1gcdn024","c1m1gcdn025","c1m1gcdn027","c2m1gcdn028","c2m1gcdn029","c2m1gcdn030"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
    id: 'c1m1gcdn032',
    gen(R) {
      const mode = R.int(0, 3);
      const g = R.int(6, 24);
      const pairs = [[2,3],[2,5],[3,4],[3,5],[4,5],[3,7],[4,7],[5,6],[5,7],[5,8],[6,7]];
      const triples = [[2,3,4],[2,3,5],[2,3,7],[3,4,5],[2,4,5],[3,5,7],[2,5,6]];
      if (mode === 0) {
        const [a, b] = R.pick(pairs);
        const W = g * a, L = g * b;
        return {
          question: `가장 큰 정사각형의 한 변의 길이(cm)를 구하세요.\n가로 $${W}$cm, 세로 $${L}$cm인 직사각형을 빈틈없이 채우는 정사각형`,
          answer: g,
          solution: `구하는 정사각형의 한 변의 길이는 $${W}$${H.josa(W, '과와')} $${L}$의 최대공약수인 $${g}$cm입니다.`
        };
      } else if (mode === 1) {
        const [a, b] = R.pick(pairs);
        const W = g * a, L = g * b, ans = a * b;
        return {
          question: `필요한 가장 큰 정사각형의 개수를 구하세요.\n가로 $${W}$cm, 세로 $${L}$cm인 직사각형을 빈틈없이 채우는 정사각형`,
          answer: ans,
          solution: `$${W}$${H.josa(W, '과와')} $${L}$의 최대공약수는 $${g}$이므로 정사각형의 한 변의 길이는 $${g}$cm이고, 필요한 개수는 $${a} \\times ${b} = ${ans}$입니다.`
        };
      } else if (mode === 2) {
        const [a, b, c] = R.pick(triples);
        const W = g * a, L = g * b, Hgt = g * c;
        return {
          question: `가장 큰 정육면체의 한 모서리의 길이(cm)를 구하세요.\n가로 $${W}$cm, 세로 $${L}$cm, 높이 $${Hgt}$cm인 직육면체를 빈틈없이 채우는 정육면체`,
          answer: g,
          solution: `구하는 정육면체의 한 모서리의 길이는 $${W}$, $${L}$, $${Hgt}$의 최대공약수인 $${g}$cm입니다.`
        };
      } else {
        const [a, b, c] = R.pick(triples);
        const W = g * a, L = g * b, Hgt = g * c, ans = a * b * c;
        return {
          question: `필요한 가장 큰 정육면체의 개수를 구하세요.\n가로 $${W}$cm, 세로 $${L}$cm, 높이 $${Hgt}$cm인 직육면체를 빈틈없이 채우는 정육면체`,
          answer: ans,
          solution: `$${W}$, $${L}$, $${Hgt}$의 최대공약수는 $${g}$이므로 정육면체의 한 모서리의 길이는 $${g}$cm이고, 필요한 개수는 $${a} \\times ${b} \\times ${c} = ${ans}$입니다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1gcdn033',
    gen(R) {
      const mode = R.int(0, 2);
      const g = R.int(2, 9);
      const pairs = [[2,3],[2,5],[3,4],[3,5],[4,5],[3,7],[4,7],[5,6],[5,7],[6,7]];
      const triples = [[2,3,4],[2,3,5],[3,4,5],[2,4,5],[2,3,6],[3,4,6],[2,5,6]];
      if (mode === 0) {
        const [a, b] = R.pick(pairs);
        const A = g * a, B = g * b, ans = H.lcm(A, B);
        return {
          question: `두 주기가 동시에 시작된 후 처음으로 다시 동시에 시작되는 것은 몇 분 후인지 구하세요.\n$${A}$분마다, $${B}$분마다`,
          answer: ans,
          solution: `$${A}$${H.josa(A, '과와')} $${B}$의 최소공배수는 $${ans}$이므로 $${ans}$분 후입니다.`
        };
      } else if (mode === 1) {
        const [a, b] = R.pick(pairs);
        const A = g * a, B = g * b, ans = H.lcm(A, B);
        return {
          question: `두 주기가 오늘 동시에 시작된 후 처음으로 다시 같은 날에 시작되는 것은 며칠 후인지 구하세요.\n$${A}$일마다, $${B}$일마다`,
          answer: ans,
          solution: `$${A}$${H.josa(A, '과와')} $${B}$의 최소공배수는 $${ans}$이므로 $${ans}$일 후입니다.`
        };
      } else {
        const [a, b, c] = R.pick(triples);
        const A = g * a, B = g * b, C = g * c, ans = H.lcm(H.lcm(A, B), C);
        return {
          question: `세 주기가 동시에 시작된 후 처음으로 다시 동시에 시작되는 것은 몇 분 후인지 구하세요.\n$${A}$분마다, $${B}$분마다, $${C}$분마다`,
          answer: ans,
          solution: `$${A}$, $${B}$, $${C}$의 최소공배수는 $${ans}$이므로 $${ans}$분 후입니다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1gcdn034',
    gen(R) {
      const mode = R.int(0, 2);
      const g = R.int(3, 12);
      const pairs = [[2,3],[2,5],[3,4],[3,5],[4,5],[3,7],[4,7],[5,6],[5,7],[5,8],[6,7]];
      const [a, b] = R.pick(pairs);
      const A = g * a, B = g * b, L = g * a * b;
      if (mode === 0) {
        return {
          question: `맞물려 도는 두 톱니바퀴 $A$, $B$가 같은 톱니에서 처음으로 다시 맞물릴 때까지 돌아간 톱니의 개수를 구하세요.\n$A$의 톱니의 수: $${A}$, $B$의 톱니의 수: $${B}$`,
          answer: L,
          solution: `처음으로 다시 같은 톱니에서 맞물릴 때까지 돌아간 톱니의 개수는 $${A}$${H.josa(A, '과와')} $${B}$의 최소공배수인 $${L}$입니다.`
        };
      } else if (mode === 1) {
        return {
          question: `맞물려 도는 두 톱니바퀴 $A$, $B$가 같은 톱니에서 처음으로 다시 맞물릴 때까지 $A$는 몇 바퀴 회전하는지 구하세요.\n$A$의 톱니의 수: $${A}$, $B$의 톱니의 수: $${B}$`,
          answer: b,
          solution: `$${A}$${H.josa(A, '과와')} $${B}$의 최소공배수는 $${L}$이므로 $A$는 $${L} \\div ${A} = ${b}$(바퀴) 회전합니다.`
        };
      } else {
        return {
          question: `맞물려 도는 두 톱니바퀴 $A$, $B$가 같은 톱니에서 처음으로 다시 맞물릴 때까지 $B$는 몇 바퀴 회전하는지 구하세요.\n$A$의 톱니의 수: $${A}$, $B$의 톱니의 수: $${B}$`,
          answer: a,
          solution: `$${A}$${H.josa(A, '과와')} $${B}$의 최소공배수는 $${L}$이므로 $B$는 $${L} \\div ${B} = ${a}$(바퀴) 회전합니다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1gcdn035',
    gen(R) {
      const mode = R.int(0, 3);
      const g = R.int(2, 10);
      const pairs = [[2,3],[2,5],[3,4],[3,5],[4,5],[3,7],[4,7],[5,6],[5,7],[5,8]];
      const triples = [[2,3,4],[2,3,5],[3,4,5],[2,4,5],[2,3,6],[3,4,6],[2,5,6]];
      if (mode === 0) {
        const [a, b] = R.pick(pairs);
        const W = g * a, L = g * b, ans = H.lcm(W, L);
        return {
          question: `직사각형을 겹치지 않게 이어 붙여 만든 가장 작은 정사각형의 한 변의 길이(cm)를 구하세요.\n직사각형의 가로: $${W}$cm, 세로: $${L}$cm`,
          answer: ans,
          solution: `가장 작은 정사각형의 한 변의 길이는 $${W}$${H.josa(W, '과와')} $${L}$의 최소공배수인 $${ans}$cm입니다.`
        };
      } else if (mode === 1) {
        const [a, b] = R.pick(pairs);
        const W = g * a, L = g * b, l = H.lcm(W, L), ans = (l / W) * (l / L);
        return {
          question: `직사각형을 겹치지 않게 이어 붙여 가장 작은 정사각형을 만들 때, 필요한 직사각형의 개수를 구하세요.\n직사각형의 가로: $${W}$cm, 세로: $${L}$cm`,
          answer: ans,
          solution: `$${W}$${H.josa(W, '과와')} $${L}$의 최소공배수는 $${l}$이므로 정사각형의 한 변의 길이는 $${l}$cm이고, 필요한 개수는 $${l / W} \\times ${l / L} = ${ans}$입니다.`
        };
      } else if (mode === 2) {
        const [a, b, c] = R.pick(triples);
        const W = g * a, L = g * b, Hgt = g * c, ans = H.lcm(H.lcm(W, L), Hgt);
        return {
          question: `직육면체를 빈틈없이 쌓아 만든 가장 작은 정육면체의 한 모서리의 길이(cm)를 구하세요.\n직육면체의 가로: $${W}$cm, 세로: $${L}$cm, 높이: $${Hgt}$cm`,
          answer: ans,
          solution: `가장 작은 정육면체의 한 모서리의 길이는 $${W}$, $${L}$, $${Hgt}$의 최소공배수인 $${ans}$cm입니다.`
        };
      } else {
        const [a, b, c] = R.pick(triples);
        const W = g * a, L = g * b, Hgt = g * c, l = H.lcm(H.lcm(W, L), Hgt);
        const ans = (l / W) * (l / L) * (l / Hgt);
        return {
          question: `직육면체를 빈틈없이 쌓아 가장 작은 정육면체를 만들 때, 필요한 직육면체의 개수를 구하세요.\n직육면체의 가로: $${W}$cm, 세로: $${L}$cm, 높이: $${Hgt}$cm`,
          answer: ans,
          solution: `$${W}$, $${L}$, $${Hgt}$의 최소공배수는 $${l}$이므로 정육면체의 한 모서리의 길이는 $${l}$cm이고, 필요한 개수는 $${l / W} \\times ${l / L} \\times ${l / Hgt} = ${ans}$입니다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1gcdn036',
    gen(R) {
      const mode = R.int(0, 2);
      const g = R.int(3, 25);
      const pairs = [[2,3],[2,5],[2,7],[3,4],[3,5],[3,7],[4,5],[4,7],[5,6],[5,7],[5,8],[6,7],[7,8]];
      const [a, b] = R.pick(pairs);
      const A = g * a, B = g * b, L = g * a * b;
      if (mode === 0) {
        return {
          question: `자연수 $A$의 값을 구하세요.\n두 자연수 $A$, $${B}$의 최대공약수: $${g}$, 최소공배수: $${L}$`,
          answer: A,
          solution: `$A \\times ${B} = ${g} \\times ${L}$이므로 $A = ${g} \\times ${L} \\div ${B} = ${A}$입니다.`
        };
      } else if (mode === 1) {
        return {
          question: `자연수 $A$의 값을 구하세요.\n두 자연수 $${B}$, $A$의 최대공약수: $${g}$, 최소공배수: $${L}$`,
          answer: A,
          solution: `$${B} \\times A = ${g} \\times ${L}$이므로 $A = ${g} \\times ${L} \\div ${B} = ${A}$입니다.`
        };
      } else {
        return {
          question: `$\\square$ 안에 알맞은 수를 구하세요.\n두 자연수 $A = ${g} \\times \\square$, $${B} = ${g} \\times ${b}$의 최대공약수: $${g}$, 최소공배수: $${L}$`,
          answer: a,
          solution: `최소공배수는 $${g} \\times \\square \\times ${b} = ${L}$이므로 $\\square = ${L} \\div ${g * b} = ${a}$입니다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1gcdn037',
    gen(R) {
      const mode = R.int(0, 2);
      const g = R.int(3, 18);
      const pairs = [[2,3],[2,5],[2,7],[3,4],[3,5],[3,7],[4,5],[4,7],[5,6],[5,7]];
      const [a, b] = R.pick(pairs);
      const L = g * a * b, P = g * L;
      if (mode === 0) {
        return {
          question: `$A \\times B$의 값을 구하세요.\n두 자연수 $A$, $B$의 최대공약수: $${g}$, 최소공배수: $${L}$`,
          answer: P,
          solution: `$A \\times B = ${g} \\times ${L} = ${P}$입니다.`
        };
      } else if (mode === 1) {
        return {
          question: `두 자연수의 최소공배수를 구하세요.\n두 자연수의 곱: $${P}$, 최대공약수: $${g}$`,
          answer: L,
          solution: `(두 수의 곱) $=$ (최대공약수) $\\times$ (최소공배수)이므로 최소공배수는 $${P} \\div ${g} = ${L}$입니다.`
        };
      } else {
        return {
          question: `두 자연수의 최대공약수를 구하세요.\n두 자연수의 곱: $${P}$, 최소공배수: $${L}$`,
          answer: g,
          solution: `(두 수의 곱) $=$ (최대공약수) $\\times$ (최소공배수)이므로 최대공약수는 $${P} \\div ${L} = ${g}$입니다.`
        };
      }
    }
  });

  return { unit: 'm1_gcd', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m1gcdn032","c1m1gcdn033","c1m1gcdn034","c1m1gcdn035","c1m1gcdn036","c1m1gcdn037"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
    id: 'c1m1gcd01',
    gen(R) {
      const n = R.pick([6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30, 35, 42]);
      const cop = [], nonCop = [];
      for (let x = 2; x <= 65; x++) {
        if (x === n) continue;
        if (H.gcd(n, x) === 1) cop.push(x);
        else nonCop.push(x);
      }
      const ansNum = R.pick(cop);
      const wrongs = R.sample(nonCop, 6).map(x => `$${x}$`);
      const ch = H.choices(R, `$${ansNum}$`, wrongs);
      return {
        question: `다음 수 중에서 $${n}$${H.josa(n, '과와')} 서로소인 수를 고르세요.\n${ch.choices.join(', ')}`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${n}$${H.josa(n, '과와')} $${ansNum}$의 최대공약수는 $1$이므로 두 수는 서로소이다.`
      };
    }
  });

  T.push({
    id: 'c1m1gcd02',
    gen(R) {
      const g = R.int(6, 72);
      const divs = H.divisors(g);
      if (R.int(0, 1) === 0) {
        return {
          question: `두 자연수의 최대공약수가 다음과 같을 때, 두 수의 공약수의 개수를 구하세요.\n$${g}$`,
          answer: divs.length,
          solution: `공약수는 최대공약수인 ${H.m(g, '의')} 약수($${divs.join(', ')}$)이므로 모두 $${divs.length}$개이다.`
        };
      } else {
        const sum = divs.reduce((a, b) => a + b, 0);
        return {
          question: `두 자연수의 최대공약수가 다음과 같을 때, 두 수의 모든 공약수의 합을 구하세요.\n$${g}$`,
          answer: sum,
          solution: `공약수는 최대공약수인 ${H.m(g, '의')} 약수($${divs.join(', ')}$)이므로 그 합은 $${sum}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1gcd03',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const g = R.int(4, 25);
        const copPairs = [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [5, 6], [3, 7], [4, 7], [5, 7], [5, 8]];
        const [u, v] = R.pick(copPairs);
        const a = g * u, b = g * v;
        return {
          question: `다음 두 수의 최대공약수를 구하세요.\n$${a}$, $${b}$`,
          answer: g,
          solution: `$${a} = ${H.factorTex(H.factor(a))}$, $${b} = ${H.factorTex(H.factor(b))}$이므로 최대공약수는 $${g}$이다.`
        };
      } else if (mode === 2) {
        const g = R.int(3, 15);
        const triples = [[2, 3, 5], [2, 3, 7], [2, 5, 7], [3, 4, 5], [3, 5, 7], [4, 5, 7]];
        const [u, v, w] = R.pick(triples);
        const a = g * u, b = g * v, c = g * w;
        return {
          question: `다음 세 수의 최대공약수를 구하세요.\n$${a}$, $${b}$, $${c}$`,
          answer: g,
          solution: `$${a}, ${b}, ${c}$의 최대공약수는 $${g}$이다.`
        };
      } else {
        const ps = R.sample([2, 3, 5, 7], 2).sort((a, b) => a - b);
        const e1a = R.int(1, 3), e1b = R.int(1, 3);
        const e2a = R.int(1, 3), e2b = R.int(1, 3);
        const extra = R.pick([11, 13]);
        const t1 = H.factorTex([[ps[0], e1a], [ps[1], e2a]]);
        const t2 = H.factorTex([[ps[0], e1b], [ps[1], e2b], [extra, 1]]);
        const g1 = Math.min(e1a, e1b), g2 = Math.min(e2a, e2b);
        const ans = Math.pow(ps[0], g1) * Math.pow(ps[1], g2);
        return {
          question: `다음 두 수의 최대공약수를 구하세요.\n$${t1}$, $${t2}$`,
          answer: ans,
          solution: `공통인 소인수의 거듭제곱에서 지수가 작거나 같은 것을 택하여 곱하면 $${H.factorTex([[ps[0], g1], [ps[1], g2]])} = ${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1gcd04',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const g = R.int(2, 12);
        const copPairs = [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [5, 6], [3, 7], [4, 7]];
        const [u, v] = R.pick(copPairs);
        const a = g * u, b = g * v;
        const l = g * u * v;
        return {
          question: `다음 두 수의 최소공배수를 구하세요.\n$${a}$, $${b}$`,
          answer: l,
          solution: `$${a}$${H.josa(a, '과와')} $${b}$의 최소공배수는 $${l}$이다.`
        };
      } else if (mode === 2) {
        const g = R.int(2, 6);
        const triples = [[2, 3, 4], [2, 3, 5], [2, 4, 5], [3, 4, 6], [2, 3, 7], [3, 5, 6]];
        const [u, v, w] = R.pick(triples);
        const a = g * u, b = g * v, c = g * w;
        const l = H.lcm(H.lcm(a, b), c);
        return {
          question: `다음 세 수의 최소공배수를 구하세요.\n$${a}$, $${b}$, $${c}$`,
          answer: l,
          solution: `$${a}, ${b}, ${c}$의 최소공배수는 $${l}$이다.`
        };
      } else {
        const ps = R.sample([2, 3, 5, 7], 2).sort((a, b) => a - b);
        const e1a = R.int(1, 3); let e1b = R.int(1, 3);
        const e2a = R.int(1, 2); let e2b = R.int(1, 2);
        while (e1a === e1b && e2a === e2b) { e1b = R.int(1, 3); e2b = R.int(1, 2); }
        const t1 = H.factorTex([[ps[0], e1a], [ps[1], e2a]]);
        const t2 = H.factorTex([[ps[0], e1b], [ps[1], e2b]]);
        const l1 = Math.max(e1a, e1b), l2 = Math.max(e2a, e2b);
        const ans = Math.pow(ps[0], l1) * Math.pow(ps[1], l2);
        return {
          question: `다음 두 수의 최소공배수를 구하세요.\n$${t1}$, $${t2}$`,
          answer: ans,
          solution: `최소공배수는 $${H.factorTex([[ps[0], l1], [ps[1], l2]])} = ${ans}$이다.`
        };
      }
    }
  });

  ;

  T.push({
    id: 'c1m1gcd06',
    gen(R) {
      const g = R.int(6, 28);
      const [u, v] = R.pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [5, 6], [3, 7], [4, 7]]);
      const hasRem = R.int(0, 1) === 0;
      if (!hasRem) {
        const a = g * u, b = g * v;
        return {
          question: `다음 두 수를 어떤 자연수로 각각 나누면 모두 나누어떨어질 때, 나눌 수 있는 가장 큰 자연수를 구하세요.\n$${a}$, $${b}$`,
          answer: g,
          solution: `구하는 수는 $${a}$${H.josa(a, '과와')} $${b}$의 최대공약수이므로 $${g}$이다.`
        };
      } else {
        const r1 = R.int(1, g - 1);
        const r2 = R.int(1, g - 1);
        const a = g * u + r1, b = g * v + r2;
        return {
          question: `어떤 자연수로 ${H.m(a, '을를')} 나누면 ${H.m(r1, '이가')} 남고 ${H.m(b, '을를')} 나누면 ${H.m(r2, '이가')} 남을 때, 이러한 자연수 중 가장 큰 수를 구하세요.\n$${a}$, $${b}$`,
          answer: g,
          solution: `구하는 수는 $${a} - ${r1} = ${g * u}$${H.josa(g * u, '과와')} $${b} - ${r2} = ${g * v}$의 최대공약수이므로 $${g}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1gcd07',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const g = R.int(2, 10);
        const [u, v] = R.pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [3, 7]]);
        const a = g * u, b = g * v;
        const l = g * u * v;
        return {
          question: `다음 두 수 중 어느 것으로 나누어도 나누어떨어지는 가장 작은 자연수를 구하세요.\n$${a}$, $${b}$`,
          answer: l,
          solution: `구하는 수는 $${a}$${H.josa(a, '과와')} $${b}$의 최소공배수이므로 $${l}$이다.`
        };
      } else if (mode === 2) {
        const g = R.int(2, 6);
        const [u, v, w] = R.pick([[2, 3, 4], [2, 3, 5], [3, 4, 5], [2, 4, 5], [3, 4, 6]]);
        const a = g * u, b = g * v, c = g * w;
        const l = H.lcm(H.lcm(a, b), c);
        return {
          question: `다음 세 수 중 어느 것으로 나누어도 나누어떨어지는 가장 작은 자연수를 구하세요.\n$${a}$, $${b}$, $${c}$`,
          answer: l,
          solution: `구하는 수는 $${a}, ${b}, ${c}$의 최소공배수이므로 $${l}$이다.`
        };
      } else {
        const g = R.int(3, 8);
        const [u, v] = R.pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5]]);
        const a = g * u, b = g * v;
        const l = g * u * v;
        const r = R.int(1, Math.min(a, b) - 1);
        return {
          question: `다음 두 수 중 어느 것으로 나누어도 나머지가 $${r}$인 $${r}$보다 큰 가장 작은 자연수를 구하세요.\n$${a}$, $${b}$`,
          answer: l + r,
          solution: `$${a}$${H.josa(a, '과와')} $${b}$의 최소공배수가 $${l}$이므로 구하는 수는 $${l} + ${r} = ${l + r}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1gcd08',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const g = R.int(5, 25);
        const [u, v] = R.pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [5, 6]]);
        const a = g * u, b = g * v;
        return {
          question: `다음 두 분수를 모두 자연수로 만드는 가장 큰 자연수 $n$의 값을 구하세요.\n$\\frac{${a}}{n}$, $\\frac{${b}}{n}$`,
          answer: g,
          solution: `$n$은 $${a}$${H.josa(a, '과와')} $${b}$의 공약수이므로 가장 큰 자연수 $n$은 최대공약수인 $${g}$이다.`
        };
      } else if (mode === 2) {
        const g = R.int(2, 10);
        const [u, v] = R.pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [5, 6]]);
        const a = g * u, b = g * v;
        const l = g * u * v;
        return {
          question: `다음 두 분수 중 어느 것에 곱하여도 자연수가 되는 가장 작은 자연수를 구하세요.\n$\\frac{1}{${a}}$, $\\frac{1}{${b}}$`,
          answer: l,
          solution: `구하는 수는 분모 $${a}$${H.josa(a, '과와')} $${b}$의 최소공배수이므로 $${l}$이다.`
        };
      } else {
        const g = R.int(2, 6);
        const [u, v, w] = R.pick([[2, 3, 4], [2, 3, 5], [3, 4, 5], [2, 4, 5], [3, 4, 6]]);
        const a = g * u, b = g * v, c = g * w;
        const l = H.lcm(H.lcm(a, b), c);
        return {
          question: `다음 세 분수 중 어느 것에 곱하여도 자연수가 되는 가장 작은 자연수를 구하세요.\n$\\frac{1}{${a}}$, $\\frac{1}{${b}}$, $\\frac{1}{${c}}$`,
          answer: l,
          solution: `구하는 수는 분모 $${a}, ${b}, ${c}$의 최소공배수이므로 $${l}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m1gcd09',
    gen(R) {
      const gNum = R.pick([3, 5, 7, 11]);
      const [u1, u2] = R.pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5]]);
      const A = gNum * u1, C = gNum * u2;
      let gDen = R.pick([2, 3, 4, 6]);
      if (H.gcd(gDen, gNum) !== 1) gDen = gNum === 3 ? 4 : 3;
      let [v1, v2] = R.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      const flat = () => u1 * v2 === u2 * v1 || A % (gDen * v1) === 0 || C % (gDen * v2) === 0;
      for (let k = 0; k < 200 && flat(); k++) {
        gDen = R.pick([2, 3, 4, 6]);
        if (H.gcd(gDen, gNum) !== 1) gDen = gNum === 3 ? 4 : 3;
        [v1, v2] = R.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      }
      if (flat()) throw new Error('같은 분수');
      let B = gDen * v1, D = gDen * v2;
      const g1 = H.gcd(A, B), g2 = H.gcd(C, D);
      const a1 = A / g1, b1 = B / g1;
      const c1 = C / g2, d1 = D / g2;
      const ansNum = H.lcm(b1, d1);
      const ansDen = H.gcd(a1, c1);
      const ansTex = `$${H.frac(ansNum, ansDen)}$`;
      const wrongs = [
        `$${H.frac(ansDen, ansNum)}$`,
        `$${H.frac(H.gcd(b1, d1), H.lcm(a1, c1))}$`,
        `$${H.frac(ansNum + 1, ansDen)}$`,
        `$${H.frac(ansNum, ansDen + 2)}$`,
        `$${H.frac(ansNum * 2, ansDen + 1)}$`,
        `$${H.frac(ansNum + 2, ansDen + 1)}$`
      ];
      const ch = H.choices(R, ansTex, wrongs);
      return {
        question: `다음 두 분수 중 어느 것에 곱하여도 자연수가 되게 하는 가장 작은 기약분수를 고르세요.\n$\\frac{${a1}}{${b1}}$, $\\frac{${c1}}{${d1}}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `(분자) $= (${b1}, ${d1}$의 최소공배수$) = ${ansNum}$, (분모) $= (${a1}, ${c1}$의 최대공약수$) = ${ansDen}$이므로 구하는 기약분수는 ${ansTex}이다.`
      };
    }
  });

  T.push({
    id: 'c1m1gcd10',
    gen(R) {
      const g = R.int(3, 18);
      const [u, v] = R.pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [5, 6], [3, 7], [4, 7]]);
      const A = g * u, B = g * v;
      const L = g * u * v;
      const P = A * B;
      const mode = R.int(1, 3);
      if (mode === 1) {
        return {
          question: `두 자연수 $A$와 $${B}$의 최대공약수가 $${g}$, 최소공배수가 $${L}$일 때, 자연수 $A$의 값을 구하세요.\n$A \\times ${B} = ${g} \\times ${L}$`,
          answer: A,
          solution: `$A \\times ${B} = ${g} \\times ${L}$에서 $A = ${g} \\times ${L} \\div ${B} = ${A}$이다.`
        };
      } else if (mode === 2) {
        return {
          question: `두 자연수 $A, B$의 최대공약수가 $${g}$, 최소공배수가 $${L}$일 때, $A \\times B$의 값을 구하세요.\n(최대공약수) $= ${g}$, (최소공배수) $= ${L}$`,
          answer: P,
          solution: `(두 수의 곱) $=$ (최대공약수) $\\times$ (최소공배수)이므로 $A \\times B = ${g} \\times ${L} = ${P}$이다.`
        };
      } else {
        const askL = R.int(0, 1) === 0;
        if (askL) {
          return {
            question: `두 자연수의 곱이 $${P}$이고 최대공약수가 $${g}$일 때, 두 수의 최소공배수를 구하세요.\n(두 수의 곱) $= ${P}$, (최대공약수) $= ${g}$`,
            answer: L,
            solution: `(최소공배수) $= ${P} \\div ${g} = ${L}$이다.`
          };
        } else {
          return {
            question: `두 자연수의 곱이 $${P}$이고 최소공배수가 $${L}$일 때, 두 수의 최대공약수를 구하세요.\n(두 수의 곱) $= ${P}$, (최소공배수) $= ${L}$`,
            answer: g,
            solution: `(최대공약수) $= ${P} \\div ${L} = ${g}$이다.`
          };
        }
      }
    }
  });

  T.push({
    id: 'c2m1gcd01',
    gen(R) {
      const copPairs = [
        [5, 9], [23, 31], [7, 15], [8, 15], [9, 16], [11, 24], [13, 27], [14, 25], [17, 30], [19, 35], [16, 27], [21, 32], [15, 28], [12, 35]
      ];
      const nonCopPairs = [
        [14, 21], [36, 54], [30, 66], [12, 18], [15, 25], [16, 24], [18, 27], [20, 35], [22, 33], [24, 40], [27, 45], [28, 42], [32, 48], [35, 49]
      ];
      const askCop = R.int(0, 1) === 0;
      const [c1, c2] = R.pick(askCop ? copPairs : nonCopPairs);
      const correct = `$${c1}, ${c2}$`;
      const wrongs = R.sample(askCop ? nonCopPairs : copPairs, 5).map(([a, b]) => `$${a}, ${b}$`);
      const ch = H.choices(R, correct, wrongs);
      const g = H.gcd(c1, c2);
      return {
        question: `다음 두 수의 짝 중에서 서로소${askCop ? '인' : '가 아닌'} 것을 고르세요.\n${ch.choices.join(' / ')}`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${c1}$${H.josa(c1, '과와')} $${c2}$의 최대공약수는 $${g}$이므로 서로소${askCop ? '이다' : '가 아니다'}.`
      };
    }
  });

  T.push({
    id: 'c2m1gcd02',
    gen(R) {
      const mode = R.int(1, 2);
      if (mode === 1) {
        const g = R.int(8, 50);
        const divs = H.divisors(g);
        const ans = `$${divs.join(', ')}$`;
        const dLast = divs[divs.length - 1];
        const wrongs = [
          `$${[...divs.slice(0, -1), dLast + 1].join(', ')}$`,
          `$${divs.slice(1).join(', ')}$`,
          `$${[...divs, dLast * 2].join(', ')}$`,
          `$${[1, ...divs.slice(1).map(x => x + 1)].join(', ')}$`,
          `$${[...divs.slice(0, -1), dLast + 2].join(', ')}$`
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: `두 자연수의 최대공약수가 $${g}$일 때, 두 수의 공약수를 모두 구한 것을 고르세요.\n$${g}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `두 수의 공약수는 최대공약수인 ${H.m(g, '의')} 약수이므로 $${divs.join(', ')}$이다.`
        };
      } else {
        const l = R.int(7, 32);
        const askSum = R.int(0, 1) === 0;
        if (askSum) {
          return {
            question: `최소공배수가 $${l}$인 두 자연수의 공배수 중 가장 작은 수부터 차례로 $3$개를 구하여 그 합을 구하세요.\n$${l}$`,
            answer: 6 * l,
            solution: `공배수는 ${H.m(l, '의')} 배수이므로 작은 것부터 $3$개는 $${l}, ${2 * l}, ${3 * l}$이고 그 합은 $${6 * l}$이다.`
          };
        } else {
          return {
            question: `최소공배수가 $${l}$인 두 자연수의 공배수 중 세 번째로 작은 수를 구하세요.\n$${l}$`,
            answer: 3 * l,
            solution: `공배수는 ${H.m(l, '의')} 배수이므로 작은 것부터 차례로 $${l}, ${2 * l}, ${3 * l}, \\cdots$이고 세 번째로 작은 수는 $${3 * l}$이다.`
          };
        }
      }
    }
  });

  T.push({
    id: 'c2m1gcd03',
    gen(R) {
      const ps = R.sample([2, 3, 5, 7, 11, 13], 3).sort((a, b) => a - b);
      const [p1, p2, p3] = ps;
      const e1a = R.int(1, 3); let e1b = R.int(1, 3);
      const e2a = R.int(1, 3); let e2b = R.int(1, 3);
      const e3a = R.int(1, 2); let e3b = R.int(1, 2);
      while (e1a === e1b && e2a === e2b && e3a === e3b) { e1b = R.int(1, 3); e2b = R.int(1, 3); e3b = R.int(1, 2); }
      const g1 = Math.min(e1a, e1b), g2 = Math.min(e2a, e2b), g3 = Math.min(e3a, e3b);
      const t1 = H.factorTex([[p1, e1a], [p2, e2a], [p3, e3a]]);
      const t2 = H.factorTex([[p1, e1b], [p2, e2b], [p3, e3b]]);
      const ans = `$${H.factorTex([[p1, g1], [p2, g2], [p3, g3]])}$`;
      const l1 = Math.max(e1a, e1b), l2 = Math.max(e2a, e2b), l3 = Math.max(e3a, e3b);
      const wrongs = [
        `$${H.factorTex([[p1, l1], [p2, l2], [p3, l3]])}$`,
        `$${H.factorTex([[p1, g1 + 1], [p2, g2], [p3, g3]])}$`,
        `$${H.factorTex([[p1, g1], [p2, g2 + 1], [p3, g3]])}$`,
        `$${H.factorTex([[p1, g1], [p2, g2], [p3, g3 + 1]])}$`,
        `$${H.factorTex([[p1, g1 + 1], [p2, g2 + 1], [p3, g3]])}$`,
        `$${H.factorTex([[p1, g1], [p2, g2]])}$`
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: `다음 두 수의 최대공약수를 소인수의 곱으로 나타낸 것을 고르세요.\n$${t1}$, $${t2}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `각 소인수의 지수 중 크지 않은 것을 택하면 최대공약수는 ${ans}이다.`
      };
    }
  });

  ;

  return {
    unit: 'm1_gcd',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m1gcd01","c1m1gcd02","c1m1gcd03","c1m1gcd04","c1m1gcd06","c1m1gcd07","c1m1gcd08","c1m1gcd09","c1m1gcd10","c2m1gcd02","c2m1gcd03"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const P5 = [2, 3, 5, 7, 11];
  ;
  const COP_PAIRS = [];
  for (let i = 2; i <= 15; i++) for (let j = i + 1; j <= 16; j++) if (H.gcd(i, j) === 1) COP_PAIRS.push([i, j]);


  ;


  T.push({
    id: 'gcdx02',
    gen(R) {
      const style = R.int(0, 2);
      if (style === 0) {
        const g = R.pick([6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 24, 27, 28, 30, 32, 36]);
        const [u, v] = R.pick(COP_PAIRS.filter(([a, b]) => a <= 5 && b <= 6));
        const A = g * u, B = g * v;
        const divs = H.divisors(g);
        const ans = divs.length;
        return {
          question: `두 분수 $\\frac{${A}}{n}$, $\\frac{${B}}{n}$${H.josa(B, '이가')} 모두 자연수가 되도록 하는 자연수 $n$의 개수를 구하세요.`,
          answer: ans,
          solution: `$n$은 $${A}$${H.josa(A, '과와')} $${B}$의 공약수이므로 최대공약수인 $${g}$의 약수이다. $${g}$의 약수는 $${divs.join(', ')}$이므로 모두 $${ans}$개이다.`
        };
      } else if (style === 1) {
        const g = R.pick([6, 8, 9, 10, 12, 15, 18, 20]);
        const [u, v] = R.pick(COP_PAIRS.filter(([a, b]) => a <= 5 && b <= 6));
        const A = g * u, B = g * v;
        const divs = H.divisors(g);
        const ans = divs.reduce((s, x) => s + x, 0);
        return {
          question: `두 분수 $\\frac{${A}}{n}$, $\\frac{${B}}{n}$을 모두 자연수로 만드는 모든 자연수 $n$의 값의 합을 구하세요.`,
          answer: ans,
          solution: `$n$은 $${A}$${H.josa(A, '과와')} $${B}$의 최대공약수인 $${g}$의 약수이므로 $${divs.join(', ')}$이다. 따라서 그 합은 $${ans}$이다.`
        };
      } else {
        const g = R.pick([2, 3, 4, 5, 6]);
        const [u, v] = R.pick(COP_PAIRS.filter(([a, b]) => a <= 5 && b <= 6));
        const A = g * u, B = g * v;
        const L = H.lcm(A, B);
        const k = R.int(2, 4);
        const ans = L * k;
        const ord = ['', '첫', '두', '세', '네'][k];
        return {
          question: `두 분수 $\\frac{1}{${A}}$, $\\frac{1}{${B}}$ 중 어느 것에 곱하여도 자연수가 되는 자연수 중에서 ${ord} 번째로 작은 수를 구하세요.`,
          answer: ans,
          solution: `곱해야 하는 자연수는 $${A}$${H.josa(A, '과와')} $${B}$의 공배수, 즉 최소공배수 $${L}$의 배수이다. 따라서 ${ord} 번째로 작은 수는 $${L}\\times ${k}=${ans}$이다.`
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
    id: 'gcdx08',
    gen(R) {
      const style = R.int(0, 2);
      if (style === 0) {
        const [p1, p2] = R.sample([2, 3, 5, 7], 2).sort((a, b) => a - b);
        const a1 = R.int(1, 3), a2 = R.int(1, 2);
        let b1 = R.int(1, 3), b2 = R.int(1, 2);
        while (a1 === b1 && a2 === b2) { b1 = R.int(1, 3); b2 = R.int(1, 2); }
        const A = (p1 ** a1) * (p2 ** a2), B = (p1 ** b1) * (p2 ** b2);
        const G = H.gcd(A, B), L = H.lcm(A, B);
        const ans = L / G;
        return {
          question: `두 자연수 $A=${H.factorTex([[p1, a1], [p2, a2]])}$, $B=${H.factorTex([[p1, b1], [p2, b2]])}$의 최대공약수를 $G$, 최소공배수를 $L$이라 할 때, $\\frac{L}{G}$의 값을 구하세요.`,
          answer: ans,
          solution: `$G=${G}$, $L=${L}$이므로 $\\frac{L}{G}=\\frac{${L}}{${G}}=${ans}$이다.`
        };
      } else if (style === 1) {
        const g = R.pick([2, 3, 4, 5, 6]);
        const [u, v, w] = R.pick([[2, 3, 4], [2, 3, 5], [2, 4, 5], [3, 4, 6], [2, 5, 6], [3, 5, 6]]);
        const A = g * u, B = g * v, C = g * w;
        const G = H.gcd(H.gcd(A, B), C);
        const L = H.lcm(H.lcm(A, B), C);
        const ans = G + L;
        return {
          question: `세 자연수 $${A}$, $${B}$, $${C}$의 최대공약수와 최소공배수의 합을 구하세요.`,
          answer: ans,
          solution: `세 수의 최대공약수는 $${G}$이고 최소공배수는 $${L}$이므로 그 합은 $${G}+${L}=${ans}$이다.`
        };
      } else {
        const [p1, p2, p3] = [2, 3, 5];
        const a1 = R.int(1, 3), a2 = R.int(1, 2), a3 = R.int(1, 2);
        let b1 = R.int(1, 3), b2 = R.int(1, 3), b3 = R.int(1, 2);
        while (a1 === b1 && a2 === b2 && a3 === b3) { b1 = R.int(1, 3); b2 = R.int(1, 3); b3 = R.int(1, 2); }
        const l1 = Math.max(a1, b1), l2 = Math.max(a2, b2), l3 = Math.max(a3, b3);
        const A = H.factorTex([[p1, a1], [p2, a2], [p3, a3]]);
        const B = H.factorTex([[p1, b1], [p2, b2], [p3, b3]]);
        const Ltex = H.factorTex([[p1, l1], [p2, l2], [p3, l3]]);
        const ans = l1 + l2 + l3;
        return {
          question: `두 수 $${A}$, $${B}$의 최소공배수를 소인수분해하면 $2^{x}\\times 3^{y}\\times 5^{z}$일 때, $x+y+z$의 값을 구하세요.`,
          answer: ans,
          solution: `두 수의 최소공배수는 $${Ltex}$이므로 $x=${l1}$, $y=${l2}$, $z=${l3}$이다. 따라서 $x+y+z=${ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'gcdx09',
    gen(R) {
      const style = R.int(0, 2);
      if (style === 0) {
        const L = R.pick([15, 18, 21, 24, 28, 30, 35, 36, 40, 42, 45]);
        const M = R.pick([100, 120, 150, 200]);
        const cnt = Math.floor((M - 1) / L);
        let sum = 0;
        const list = [];
        for (let i = 1; i <= cnt; i++) { list.push(L * i); sum += L * i; }
        return {
          question: `두 자연수의 최소공배수가 $${L}$일 때, $${M}$보다 작은 자연수 중에서 이 두 자연수의 공배수의 개수를 구하세요.`,
          answer: cnt,
          solution: `공배수는 최소공배수인 $${L}$의 배수이다. $${M}$보다 작은 $${L}$의 배수는 $${list.join(', ')}$이므로 모두 $${cnt}$개이다.`
        };
      } else if (style === 1) {
        const [a, b] = R.pick([[12, 15], [12, 18], [15, 20], [16, 24], [18, 24], [20, 30], [14, 21], [12, 20]]);
        const L = H.lcm(a, b);
        const low = L * 2 - R.int(5, L - 5);
        const high = L * 4 + R.int(5, L - 5);
        const ans = L * 2 + L * 3 + L * 4;
        return {
          question: `두 자연수 $${a}$, $${b}$의 공배수 중 $${low}$ 이상 $${high}$ 이하인 모든 자연수의 합을 구하세요.`,
          answer: ans,
          solution: `$${a}$${H.josa(a, '과와')} $${b}$의 최소공배수는 $${L}$이다. $${low}$ 이상 $${high}$ 이하인 $${L}$의 배수는 $${L * 2}$, $${L * 3}$, $${L * 4}$이므로 합은 $${ans}$이다.`
        };
      } else {
        const L = R.pick([16, 18, 22, 24, 26, 28, 32, 34, 36, 38]);
        const target = R.pick([150, 200, 250, 300]);
        const k = Math.floor(target / L);
        const c1 = L * k, c2 = L * (k + 1);
        const ans = (target - c1 <= c2 - target) ? c1 : c2;
        if (target - c1 === c2 - target) {
          return {
            question: `최소공배수가 $${L}$인 두 자연수의 공배수 중에서 $${target}$보다 큰 가장 작은 수를 구하세요.`,
            answer: c2,
            solution: `두 수의 공배수는 $${L}$의 배수이므로 $${target}$보다 큰 가장 작은 공배수는 $${L}\\times ${k + 1}=${c2}$이다.`
          };
        }
        return {
          question: `최소공배수가 $${L}$인 두 자연수의 공배수 중에서 $${target}$에 가장 가까운 수를 구하세요.`,
          answer: ans,
          solution: `공배수는 최소공배수 $${L}$의 배수이다. $${target}$ 근처의 $${L}$의 배수는 $${c1}$, $${c2}$이므로 가장 가까운 수는 $${ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'gcdx10',
    gen(R) {
      const G = R.pick([12, 14, 15, 16, 18, 20, 21, 24, 25, 27, 28, 30, 32, 35, 36, 40, 42, 45, 48, 50, 54]);
      const divs = H.divisors(G);
      const style = R.int(0, 2);
      if (style === 0) {
        const ans = divs.reduce((s, x) => s + x, 0);
        return {
          question: `두 자연수의 최대공약수가 $${G}$일 때, 이 두 자연수의 모든 공약수의 합을 구하세요.`,
          answer: ans,
          solution: `두 수의 공약수는 최대공약수인 $${G}$의 약수이므로 $${divs.join(', ')}$이다. 따라서 모든 공약수의 합은 $${ans}$이다.`
        };
      } else if (style === 1) {
        const ans = divs[divs.length - 2];
        return {
          question: `두 자연수 $A$, $B$의 최대공약수가 $${G}$일 때, $A$와 $B$의 공약수 중에서 두 번째로 큰 수를 구하세요.`,
          answer: ans,
          solution: `두 수의 공약수는 $${G}$의 약수인 $${divs.join(', ')}$이므로 두 번째로 큰 공약수는 $${ans}$이다.`
        };
      } else {
        const ans = divs.length;
        return {
          question: `세 자연수 $A$, $B$, $C$의 최대공약수가 $${G}$일 때, 세 수의 공약수의 개수를 구하세요.`,
          answer: ans,
          solution: `세 자연수의 공약수는 최대공약수인 $${G}$의 약수이다. $${G}$의 약수는 $${divs.join(', ')}$이므로 모두 $${ans}$개이다.`
        };
      }
    }
  });


  T.push({
    id: 'gcdx11',
    gen(R) {
      const style = R.int(0, 2);
      if (style === 0) {
        const M = R.pick([6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 25]);
        const N = R.pick([15, 20, 24, 25, 30]);
        const list = [];
        for (let i = 1; i <= N; i++) if (H.gcd(i, M) === 1) list.push(i);
        const ans = list.length;
        return {
          question: `$${N}$ 이하의 자연수 중에서 ${H.m(M, '과와')} 서로소인 자연수의 개수를 구하세요.`,
          answer: ans,
          solution: `$${N}$ 이하의 자연수 중 $${M}$과 최대공약수가 $1$인 수는 $${list.join(', ')}$이므로 모두 $${ans}$개이다.`
        };
      } else if (style === 1) {
        const list = R.sample([12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 27, 28, 33, 35], 5);
        const target = R.pick([6, 10, 14, 15, 21]);
        const coprimes = list.filter(x => H.gcd(x, target) === 1);
        if (coprimes.length === 0) {
          const forced = R.pick([11, 13, 17, 19, 23]);
          list[0] = forced;
          coprimes.push(forced);
        }
        const ans = coprimes.reduce((s, x) => s + x, 0);
        return {
          question: `다음 수 중에서 ${H.m(target, '과와')} 서로소인 수들의 합을 구하세요.\n$${list.join(', ')}$`,
          answer: ans,
          solution: `$${target}$${H.josa(target, '과와')} 최대공약수가 $1$인 수는 $${coprimes.join(', ')}$이므로 그 합은 $${ans}$이다.`
        };
      } else {
        const trues = [
          '서로 다른 두 소수는 항상 서로소이다.',
          '$1$은 모든 자연수와 서로소이다.',
          '두 자연수가 서로소이면 공약수는 $1$뿐이다.',
          '연속하는 두 자연수는 항상 서로소이다.',
          '두 수가 서로소이면 두 수의 최소공배수는 두 수의 곱과 같다.'
        ];
        const falses = [
          '서로소인 두 자연수는 모두 소수이다.',
          '짝수와 홀수는 항상 서로소이다.',
          '서로 다른 두 홀수는 항상 서로소이다.',
          '서로소인 두 수의 공약수는 $2$개이다.',
          '합성수끼리는 서로소가 될 수 없다.',
          '소수와 합성수는 항상 서로소이다.'
        ];
        const c = R.pick(trues);
        const w = R.sample(falses, 4);
        const ch = H.choices(R, c, w);
        return {
          question: `다음 중 서로소에 대한 설명으로 옳은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${c} 나머지 보기는 반례(예: $4$와 $9$, $6$과 $9$ 등)가 있으므로 옳지 않다.`
        };
      }
    }
  });


  T.push({
    id: 'gcdx12',
    gen(R) {
      const [p1, p2, p3] = R.sample(P5, 3).sort((a, b) => a - b);
      const a1 = R.int(1, 3), b1 = R.int(a1 + 1, 5);
      const a2 = R.int(3, 5), b2 = R.int(1, a2 - 1);
      const a3 = R.int(1, 3), b3 = R.int(a3 + 1, 5);
      const style = R.int(0, 2);
      if (style === 0) {




        const ans = a1 + b2 + b3;
        return {
          question: `두 자연수 $A=${p1}^{a}\\times ${p2}^{${a2}}\\times ${p3}^{${a3}}$, $B=${p1}^{${b1}}\\times ${p2}^{b}\\times ${p3}^{${b3}}$의 최대공약수가 $${p1}^{${a1}}\\times ${p2}^{${b2}}\\times ${p3}^{${a3}}$이고 최소공배수가 $${p1}^{${b1}}\\times ${p2}^{${a2}}\\times ${p3}^{c}$일 때, 자연수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하세요.`,
          answer: ans,
          solution: `최대공약수와 최소공배수의 지수를 비교하면 $a=${a1}$, $b=${b2}$, $c=${b3}$이다. 따라서 $a+b+c=${a1}+${b2}+${b3}=${ans}$이다.`
        };
      } else if (style === 1) {

        const ans = b1 + a2 + b3;
        return {
          question: `두 자연수 $${p1}^{${a1}}\\times ${p2}^{a}\\times ${p3}^{${a3}}$${H.josa(a3, '과와')} $${p1}^{b}\\times ${p2}^{${b2}}\\times ${p3}^{${b3}}$의 최소공배수가 $${p1}^{${b1}}\\times ${p2}^{${a2}}\\times ${p3}^{c}$일 때, 자연수 $a$, $b$, $c$의 합 $a+b+c$를 구하세요.`,
          answer: ans,
          solution: `$${a1}<${b1}$이므로 $b=${b1}$, $${b2}<${a2}$이므로 $a=${a2}$, $\\max(${a3}, ${b3})=${b3}$이므로 $c=${b3}$이다. 따라서 $a+b+c=${a2}+${b1}+${b3}=${ans}$이다.`
        };
      } else {

        const ans = a1 + b2 + a3;
        return {
          question: `두 자연수 $${p1}^{a}\\times ${p2}^{${a2}}\\times ${p3}^{${a3}}$${H.josa(a3, '과와')} $${p1}^{${b1}}\\times ${p2}^{b}\\times ${p3}^{${b3}}$의 최대공약수가 $${p1}^{${a1}}\\times ${p2}^{${b2}}\\times ${p3}^{c}$일 때, 자연수 $a$, $b$, $c$의 합 $a+b+c$를 구하세요.`,
          answer: ans,
          solution: `$${a1}<${b1}$이므로 $a=${a1}$, $${b2}<${a2}$이므로 $b=${b2}$, $\\min(${a3}, ${b3})=${a3}$이므로 $c=${a3}$이다. 따라서 $a+b+c=${a1}+${b2}+${a3}=${ans}$이다.`
        };
      }
    }
  });


  ;
  ;


  ;
  ;

  return {
    unit: 'm1_gcd',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["gcdx02","gcdx08","gcdx09","gcdx10","gcdx11","gcdx12"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); R(g); }; })(REGISTER), H);

