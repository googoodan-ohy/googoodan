(()=>{})();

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
    id: 'c1m2decimal01',
    gen(R) {
      const denoms = [4, 5, 8, 16, 20, 25, 40, 50, 80, 125];
      const d = R.pick(denoms);
      const nCandidates = [];
      for (let i = 1; i < d * 2; i++) {
        if (H.gcd(i, d) === 1) nCandidates.push(i);
      }
      const n = R.pick(nCandidates);
      const sign = R.pick([1, 1, -1]);
      const val = (sign * n) / d;
      const fTex = (sign < 0 ? '-' : '') + `\\frac{${n}}{${d}}`;
      return {
        question: `다음 분수를 소수로 나타내세요.\n$${fTex}$`,
        answer: val,
        solution: `$${fTex} = ${val}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m2decimal02',
    gen(R) {
      const mode = R.int(1, 3);
      const intPart = (R.pick([1, 1, -1]) * R.int(0, 15));
      const intStr = intPart === 0 ? (R.pick(['0', '-0'])) : String(intPart);
      let decStr = '', madi = 0;
      if (mode === 1) {
        const a = R.int(1, 9);
        const pre = R.pick(['', String(R.int(0, 9)), String(R.int(10, 99))]);
        while (pre.endsWith(String(a))) { return this.gen(R); }
        decStr = pre + `${a}${a}${a}\\cdots`;
        madi = a;
      } else if (mode === 2) {
        const a = R.int(1, 9), b = R.int(0, 9);
        if (a === b) return this.gen(R);
        const pre = R.pick(['', String(R.int(0, 9))]);
        if (pre === String(b)) return this.gen(R);
        decStr = pre + `${a}${b}${a}${b}${a}${b}\\cdots`;
        madi = a * 10 + b;
      } else {
        const a = R.int(1, 9), b = R.int(0, 9), c = R.int(1, 9);
        if (a === b && b === c) return this.gen(R);
        decStr = `${a}${b}${c}${a}${b}${c}\\cdots`;
        madi = a * 100 + b * 10 + c;
      }
      return {
        question: `다음 순환소수의 순환마디를 구하세요.\n$${intStr}.${decStr}$`,
        answer: madi,
        solution: `소수점 아래에서 숫자의 배열이 되풀이되는 가장 짧은 마디는 $${madi}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m2decimal03',
    gen(R) {
      const sgn = R.pick(['', '', '-']);
      const ip = R.int(0, 9);
      const mode = R.int(1, 3);
      let raw = '', ans = '', w = [];
      if (mode === 1) {
        const a = R.int(1, 8), b = a + 1;
        raw = `${sgn}${ip}.${a}${b}${b}${b}\\cdots`;
        ans = `$${sgn}${ip}.${a}\\dot{${b}}$`;
        w = [
          `$${sgn}${ip}.\\dot{${a}}\\dot{${b}}$`,
          `$${sgn}${ip}.${a}${b}\\dot{${b}}$`,
          `$${sgn}${ip}.\\dot{${a}}${b}\\dot{${b}}$`,
          `$${sgn}.\\dot{${ip}}${a}\\dot{${b}}$`,
          `$${sgn}${ip}.${b}\\dot{${a}}$`
        ];
      } else if (mode === 2) {
        const a = R.int(1, 9), b = R.int(0, 9);
        if (a === b) return this.gen(R);
        raw = `${sgn}${ip}.${a}${b}${a}${b}${a}${b}\\cdots`;
        ans = `$${sgn}${ip}.\\dot{${a}}\\dot{${b}}$`;
        w = [
          `$${sgn}${ip}.${a}\\dot{${b}}$`,
          `$${sgn}${ip}.\\dot{${a}}${b}\\dot{${a}}$`,
          `$${sgn}${ip}.\\dot{${a}}${b}$`,
          `$${sgn}${ip}.${a}${b}\\dot{${a}}\\dot{${b}}$`,
          `$${sgn}\\dot{${ip}}.\\dot{${a}}${b}$`
        ];
      } else {
        const a = R.int(1, 9), b = R.int(0, 9), c = R.int(1, 9);
        if (a === b && b === c) return this.gen(R);
        raw = `${sgn}${ip}.${a}${b}${c}${a}${b}${c}\\cdots`;
        ans = `$${sgn}${ip}.\\dot{${a}}${b}\\dot{${c}}$`;
        w = [
          `$${sgn}${ip}.\\dot{${a}}\\dot{${b}}\\dot{${c}}$`,
          `$${sgn}${ip}.${a}\\dot{${b}}\\dot{${c}}$`,
          `$${sgn}${ip}.\\dot{${a}}\\dot{${b}}${c}$`,
          `$${sgn}${ip}.${a}${b}\\dot{${c}}$`,
          `$${sgn}\\dot{${ip}}.${a}${b}\\dot{${c}}$`
        ];
      }
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 순환소수를 순환마디에 점을 찍어 간단히 나타낸 것을 고르세요.\n$${raw}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `순환마디의 양 끝의 숫자 위에 점을 찍어 나타내면 ${ans}이다.`
      };
    }
  });

  T.push({
    id: 'c1m2decimal04',
    gen(R) {
      const pool = [
        [3, 1, 3], [3, 2, 6], [6, 1, 6], [6, 5, 3], [9, 1, 1], [9, 2, 2], [9, 4, 4], [9, 5, 5], [9, 7, 7], [9, 8, 8],
        [11, 1, 9], [11, 2, 18], [11, 3, 27], [11, 4, 36], [11, 5, 45], [11, 6, 54], [11, 7, 63], [11, 8, 72], [11, 9, 81], [11, 10, 90],
        [12, 1, 3], [12, 5, 6], [12, 7, 3], [12, 11, 6], [15, 1, 6], [15, 2, 3], [15, 4, 6], [15, 7, 6], [15, 8, 3],
        [22, 3, 36], [22, 5, 27], [22, 7, 18], [22, 9, 9], [27, 1, 37], [27, 2, 74], [27, 4, 148], [27, 5, 185], [27, 7, 259], [27, 8, 296], [27, 10, 370], [27, 13, 481],
        [37, 1, 27], [37, 2, 54], [37, 3, 81], [37, 4, 108], [37, 5, 135], [37, 6, 162], [37, 7, 189]
      ];
      const [d, rem, madi] = R.pick(pool);
      const k = R.int(0, 3);
      const n = k * d + rem;
      const fTex = `\\frac{${n}}{${d}}`;
      return {
        question: `다음 분수를 소수로 나타낼 때, 순환마디로 이루어진 수를 구하세요. (단, 순환마디가 $09$이면 $9$로 씁니다.)\n$${fTex}$`,
        answer: madi,
        solution: `$${fTex} = ${n} \\div ${d}$을 계산하면 순환마디는 $${madi}$이다.`
      };
    }
  });

  ;

  T.push({
    id: 'c1m2decimal06',
    gen(R) {
      const mode = R.int(1, 3);
      const ip = R.int(0, 3);
      let decTex = '', num = 0, den = 1;
      if (mode === 1) {
        const a = R.int(1, 8);
        decTex = `${ip}.\\dot{${a}}`;
        num = ip * 9 + a;
        den = 9;
      } else if (mode === 2) {
        const a = R.int(1, 9), b = R.int(1, 8);
        if (a === b) return this.gen(R);
        decTex = `${ip}.\\dot{${a}}\\dot{${b}}`;
        num = ip * 99 + a * 10 + b;
        den = 99;
      } else {
        const a = R.int(1, 9), b = R.int(1, 8);
        decTex = `${ip}.${a}\\dot{${b}}`;
        num = (ip * 100 + a * 10 + b) - (ip * 10 + a);
        den = 90;
      }
      const ans = `$${H.frac(num, den)}$`;
      const g = H.gcd(num, den);
      const rn = num / g, rd = den / g;
      const wrongs = [
        `$${H.frac(num, den === 9 ? 10 : den === 99 ? 100 : 99)}$`,
        `$${H.frac(num + 1, den)}$`,
        `$${H.frac(num - 1, den)}$`,
        `$${H.frac(rn + 1, rd)}$`,
        `$${H.frac(rn, rd + 1)}$`,
        `$${H.frac(rn + 2, rd)}$`,
        `$${H.frac(rn, rd + 2)}$`
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: `다음 순환소수를 기약분수로 나타낸 것을 고르세요.\n$${decTex}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${decTex} = \\frac{${num}}{${den}} = ${H.frac(num, den)}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m2decimal07',
    gen(R) {
      const p2 = R.pick([1, 2, 4, 8]);
      const p5 = R.pick([1, 5, 25]);
      const oddFactor = R.pick([3, 7, 9, 11, 13, 21, 33]);
      const mult = R.pick([1, 2, 3, 5, 7]);
      const d = p2 * p5 * oddFactor * mult;
      let n = R.int(1, 9) * mult;
      while (H.gcd(n, oddFactor) !== 1) {
        n += mult;
      }
      const fTex = `\\frac{${n}}{${d}}`;
      return {
        question: `다음 식을 소수로 나타내면 유한소수가 될 때, 가장 작은 자연수 $x$의 값을 구하세요.\n$${fTex} \\times x$`,
        answer: oddFactor,
        solution: `$${fTex} = ${H.frac(n, d)}$이므로 분모의 소인수가 $2$나 $5$뿐이어야 한다. 따라서 가장 작은 자연수 $x$는 $${oddFactor}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m2decimal08',
    gen(R) {
      const mode = R.int(1, 3);
      let expr = '', num = 0, den = 1;
      if (mode === 1) {
        const a = R.int(1, 8), b = R.int(1, 8);
        const ip1 = R.int(0, 2), ip2 = R.int(0, 2);
        const op = R.pick(['+', '-']);
        if (op === '-' && ip1 * 9 + a <= ip2 * 9 + b) return this.gen(R);
        expr = `${ip1}.\\dot{${a}} ${op} ${ip2}.\\dot{${b}}`;
        num = (ip1 * 9 + a) + (op === '+' ? 1 : -1) * (ip2 * 9 + b);
        den = 9;
      } else if (mode === 2) {
        const a = R.int(1, 8) * 11 - R.int(1, 5);
        const b = R.int(1, 8);
        const a1 = Math.floor(a / 10), a2 = a % 10;
        if (a1 === a2) return this.gen(R);
        expr = `0.\\dot{${a1}}\\dot{${a2}} + 0.\\dot{${b}}`;
        num = a + b * 11;
        den = 99;
      } else {
        const a = R.int(1, 8), b = R.int(1, 8);
        expr = `0.\\dot{${a}} \\times 0.\\dot{${b}}`;
        num = a * b;
        den = 81;
      }
      const ans = `$${H.frac(num, den)}$`;
      const g = H.gcd(num, den);
      const rn = num / g, rd = den / g;
      const w = [
        `$${H.frac(num, den === 9 ? 10 : den === 99 ? 100 : 100)}$`,
        `$${H.frac(rn + 1, rd)}$`,
        `$${H.frac(Math.max(1, rn - 1), rd)}$`,
        `$${H.frac(rn, rd + 1)}$`,
        `$${H.frac(rn + 2, rd)}$`,
        `$${H.frac(rn + 3, rd + 1)}$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `다음을 계산한 결과를 기약분수로 나타낸 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `주어진 순환소수를 분수로 고쳐서 계산하면 $${H.frac(num, den)}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m2decimal09',
    gen(R) {
      const mode = R.int(1, 3);
      let qEq = '', ans = '', w = [];
      if (mode === 1) {
        const a = R.int(1, 8), b = R.int(1, 8);
        if (a === b) return this.gen(R);
        const ab = a * 10 + b;
        qEq = `0.\\dot{${a}}\\dot{${b}} = ${ab} \\times x`;
        ans = `$0.\\dot{0}\\dot{1}$`;
        w = [`$0.\\dot{1}$`, `$0.0\\dot{1}$`, `$0.\\dot{0}0\\dot{1}$`, `$0.01$`, `$0.1\\dot{1}$`];
      } else if (mode === 2) {
        const a = R.int(1, 8), b = R.int(0, 9), c = R.int(1, 8);
        if (a === b && b === c) return this.gen(R);
        const abc = a * 100 + b * 10 + c;
        qEq = `0.\\dot{${a}}${b}\\dot{${c}} = ${abc} \\times x`;
        ans = `$0.\\dot{0}0\\dot{1}$`;
        w = [`$0.\\dot{0}\\dot{1}$`, `$0.00\\dot{1}$`, `$0.0\\dot{0}\\dot{1}$`, `$0.001$`, `$0.\\dot{1}$`];
      } else {
        const a = R.int(1, 8), b = R.int(1, 8);
        const val = a * 10 + b - a;
        qEq = `0.${a}\\dot{${b}} = ${val} \\times x`;
        ans = `$0.0\\dot{1}$`;
        w = [`$0.\\dot{0}\\dot{1}$`, `$0.\\dot{1}$`, `$0.00\\dot{1}$`, `$0.01$`, `$0.\\dot{0}0\\dot{1}$`];
      }
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 등식을 만족시키는 $x$의 값을 순환소수로 나타낸 것을 고르세요.\n$${qEq}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `양변을 비교하면 $x = $ ${ans}이다.`
      };
    }
  });

  T.push({
    id: 'c2m2decimal01',
    gen(R) {
      const finDenoms = [4, 5, 8, 16, 20, 25, 40, 50];
      const infOdds = [3, 7, 9, 11, 13];
      const fd = R.pick(finDenoms);
      const mult = R.pick([1, 3, 7]);
      const fn = R.pick([1, 3, 7, 9, 11]) * mult;
      const ans = `$\\frac{${fn}}{${fd * mult}}$`;

      const wrongs = [];
      const usedOdds = R.sample(infOdds, 4);
      for (const od of usedOdds) {
        const p25 = R.pick([1, 2, 4, 5, 10]);
        const d = od * p25;
        let n = R.int(1, d - 1);
        while (n % od === 0) n = R.int(1, d - 1);
        wrongs.push(`$\\frac{${n}}{${d}}$`);
      }
      const ch = H.choices(R, ans, wrongs);
      return {
        question: `다음 분수 중 유한소수로 나타낼 수 있는 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `기약분수로 나타내었을 때 분모의 소인수가 $2$ 또는 $5$뿐인 분수는 ${ans}이다.`
      };
    }
  });

  T.push({
    id: 'c2m2decimal02',
    gen(R) {
      const cases = [
        { dTex: '2 \\times 5^2', d: 50, a: 2, pow: 100 },
        { dTex: '2^2 \\times 5', d: 20, a: 5, pow: 100 },
        { dTex: '2^2', d: 4, a: 25, pow: 100 },
        { dTex: '5^2', d: 25, a: 4, pow: 100 },
        { dTex: '2^3 \\times 5', d: 40, a: 25, pow: 1000 },
        { dTex: '2^2 \\times 5^3', d: 500, a: 2, pow: 1000 },
        { dTex: '2^3 \\times 5^2', d: 200, a: 5, pow: 1000 },
        { dTex: '2^3', d: 8, a: 125, pow: 1000 },
        { dTex: '5^3', d: 125, a: 8, pow: 1000 }
      ];
      const c = R.pick(cases);
      const nList = [];
      for (let i = 1; i < Math.min(c.d, 30); i++) {
        if (H.gcd(i, 10) === 1) nList.push(i);
      }
      const n = R.pick(nList);
      const b = n * c.a;
      const dec = b / c.pow;
      const ans = c.a + b;
      return {
        question: `다음은 분수의 분모를 $10$의 거듭제곱으로 고쳐서 유한소수로 나타내는 과정입니다. $a+b$의 값을 구하세요.\n$\\frac{${n}}{${c.d}} = \\frac{${n}}{${c.dTex}} = \\frac{${n} \\times a}{${c.dTex} \\times a} = \\frac{b}{${c.pow}} = ${dec}$`,
        answer: ans,
        solution: `분모를 $${c.pow}$으로 만들기 위해 $a=${c.a}$이고, $b = ${n} \\times ${c.a} = ${b}$이다. 따라서 $a+b = ${ans}$이다.`
      };
    }
  });

  T.push({
    id: 'c2m2decimal03',
    gen(R) {
      const mode = R.int(1, 5);
      const ip = R.int(0, 9);
      let decTex = '', ans = '';
      const a = R.int(1, 9), b = R.int(1, 8), c = R.int(1, 9);
      if (mode === 1) {
        decTex = `${ip}.\\dot{${a}}`;
        ans = `$10x - x$`;
      } else if (mode === 2) {
        if (a === b) return this.gen(R);
        decTex = `${ip}.\\dot{${a}}\\dot{${b}}`;
        ans = `$100x - x$`;
      } else if (mode === 3) {
        decTex = `${ip}.${a}\\dot{${b}}`;
        ans = `$100x - 10x$`;
      } else if (mode === 4) {
        if (b === c) return this.gen(R);
        decTex = `${ip}.${a}\\dot{${b}}\\dot{${c}}`;
        ans = `$1000x - 10x$`;
      } else {
        decTex = `${ip}.${a}${b}\\dot{${c}}`;
        ans = `$1000x - 100x$`;
      }
      const allChoices = [`$10x - x$`, `$100x - x$`, `$100x - 10x$`, `$1000x - x$`, `$1000x - 10x$`, `$1000x - 100x$`];
      const ch = H.choices(R, ans, allChoices);
      return {
        question: `순환소수 $x = ${decTex}$${H.josa(decTex, '을를')} 분수로 나타내기 위한 가장 편리한 식을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `소수점 아래의 순환마디 부분을 맞추어 빼면 가장 편리한 식은 ${ans}이다.`
      };
    }
  });

  T.push({
    id: 'c2m2decimal04',
    gen(R) {
      const mode = R.int(1, 3);
      let eqTex = '', ans = 0;
      if (mode === 1) {
        const a = R.int(1, 9), b = R.int(1, 9);
        if (a === b) return this.gen(R);
        ans = a * 10 + b;
        eqTex = `0.\\dot{${a}}\\dot{${b}} = \\frac{\\square}{99}`;
      } else if (mode === 2) {
        const ip = R.int(1, 9), a = R.int(1, 9), b = R.int(1, 9);
        ans = ip * 100 + a * 10 + b;
        const sub = ip * 10 + a;
        eqTex = `${ip}.${a}\\dot{${b}} = \\frac{\\square - ${sub}}{90}`;
      } else {
        const ip = R.int(1, 5), a = R.int(1, 9), b = R.int(0, 9), c = R.int(1, 9);
        if (b === c) return this.gen(R);
        ans = ip * 10 + a;
        const full = ip * 1000 + a * 100 + b * 10 + c;
        eqTex = `${ip}.${a}\\dot{${b}}\\dot{${c}} = \\frac{${full} - \\square}{990}`;
      }
      return {
        question: `다음은 순환소수를 분수로 나타내는 과정입니다. $\\square$ 안에 알맞은 수를 구하세요.\n$${eqTex}$`,
        answer: ans,
        solution: `순환소수를 분수로 나타내는 공식에 의하여 $\\square$ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  return {
    unit: 'm2_decimal',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m2decimal01","c1m2decimal02","c1m2decimal03","c1m2decimal04","c1m2decimal06","c1m2decimal08","c1m2decimal09","c2m2decimal02","c2m2decimal03","c2m2decimal04"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  function expandTex(intPart, nonRep, rep) {
    let s = rep + rep + rep;
    if (s.length > 6) s = s.slice(0, 6);
    if (rep.length === 1) s = rep.repeat(3);
    else if (rep.length === 2) s = rep.repeat(3);
    else s = rep.repeat(2);
    return `${intPart}.${nonRep}${s}\\cdots`;
  }

  ;

  ;

  ;

  ;

  T.push({
    id: 'x08m2decimal05',
    gen(R) {
      const finPool = [
        ['\\frac{7}{20}', '2^2\\times 5'],
        ['\\frac{27}{60}', '2^2\\times 5'],
        ['\\frac{9}{2^2\\times 3\\times 5}', '2^2\\times 5'],
        ['\\frac{21}{2^3\\times 3\\times 7}', '2^3'],
        ['\\frac{33}{2\\times 5^2\\times 11}', '2\\times 5^2'],
        ['\\frac{15}{2^2\\times 3\\times 5^2}', '2^2\\times 5'],
        ['\\frac{14}{2\\times 5^2\\times 7}', '2\\times 5^2'],
        ['\\frac{6}{15}', '5'],
        ['\\frac{12}{15}', '5'],
        ['\\frac{18}{24}', '2^2'],
        ['\\frac{22}{40}', '2^2\\times 5'],
        ['\\frac{35}{28}', '2^2']
      ];
      const infPool = [
        ['\\frac{10}{13}', '13'],
        ['\\frac{11}{15}', '3\\times 5'],
        ['\\frac{11}{30}', '2\\times 3\\times 5'],
        ['\\frac{4}{15}', '3\\times 5'],
        ['\\frac{14}{2^3\\times 3\\times 5\\times 7}', '2^2\\times 3\\times 5'],
        ['\\frac{33}{2\\times 3^2\\times 11}', '2\\times 3'],
        ['\\frac{5}{2\\times 3\\times 5}', '2\\times 3'],
        ['\\frac{7}{2^2\\times 3\\times 5}', '2^2\\times 3\\times 5'],
        ['\\frac{8}{2\\times 5\\times 7}', '5\\times 7'],
        ['\\frac{15}{2\\times 3^2\\times 5}', '2\\times 3'],
        ['\\frac{9}{42}', '2\\times 7'],
        ['\\frac{10}{36}', '2\\times 3^2']
      ];

      const mode = R.int(0, 1);
      if (mode === 0) {
        const askFin = R.int(0, 1) === 0;
        if (askFin) {
          const c = R.pick(finPool);
          const ws = R.sample(infPool, 4).map(x => `$${x[0]}$`);
          const ch = H.choices(R, `$${c[0]}$`, ws);
          const question = `다음 분수 중 유한소수로 나타낼 수 있는 것을 고르세요.`;
          const solution = `$${c[0]}$${H.josa(c[0], '을를')} 기약분수로 나타내면 분모의 소인수가 $2$ 또는 $5$뿐이므로 유한소수로 나타낼 수 있다.`;
          return { question, choices: ch.choices, answer: ch.answer, solution };
        } else {
          const c = R.pick(infPool);
          const ws = R.sample(finPool, 4).map(x => `$${x[0]}$`);
          const ch = H.choices(R, `$${c[0]}$`, ws);
          const question = `다음 분수 중 유한소수로 나타낼 수 없는 것을 고르세요.`;
          const solution = `$${c[0]}$${H.josa(c[0], '을를')} 기약분수로 나타내면 분모의 소인수에 $2$나 $5$ 이외의 소인수가 있으므로 유한소수로 나타낼 수 없다.`;
          return { question, choices: ch.choices, answer: ch.answer, solution };
        }
      } else {
        const k = R.int(1, 4);
        const fSample = R.sample(finPool, k);
        const iSample = R.sample(infPool, 5 - k);
        const all = R.shuffle([...fSample.map(x => [x[0], true]), ...iSample.map(x => [x[0], false])]);
        const listStr = all.map(x => `$${x[0]}$`).join(', ');
        const askFin = R.int(0, 1) === 0;
        const ans = askFin ? k : 5 - k;
        const targetWord = askFin ? '유한소수로 나타낼 수 있는 것' : '순환소수로만 나타낼 수 있는 것';
        const matched = all.filter(x => x[1] === askFin).map(x => `$${x[0]}$`).join(', ');
        const question = `다음 보기의 분수 중 ${targetWord}은 모두 몇 개인지 구하세요.\n${listStr}`;
        const solution = `기약분수로 나타내었을 때 ${targetWord}은 ${matched}${H.josa(matched, '으로')} 모두 $${ans}$개이다.`;
        return { question, answer: ans, solution };
      }
    }
  });

  T.push({
    id: 'x08m2decimal06',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const sgn = R.pick(['', '-']);
        const i = R.int(0, 15);
        const len = R.int(1, 3);
        let rep = '';
        if (len === 1) {
          rep = String(R.int(1, 9));
        } else if (len === 2) {
          const a = R.int(0, 8), b = (a + R.int(1, 8)) % 10;
          rep = `${a}${b}`;
        } else {
          const a = R.int(1, 8), b = (a + R.int(1, 7)) % 10, c = (b + R.int(1, 7)) % 10;
          rep = `${a}${b}${c === a && b === a ? (c + 1) % 10 : c}`;
        }
        const hasNr = R.int(0, 1) === 0;
        const nr = hasNr ? String(R.int(0, 8)) : '';
        if (hasNr && nr === rep[rep.length - 1]) {
          rep = rep.slice(0, -1) + String((Number(rep[rep.length - 1]) + 1) % 10);
        }
        const exp = sgn + expandTex(i, nr, rep);
        if (rep[0] === '0') {
          const sum = rep.split('').reduce((acc, v) => acc + Number(v), 0);
          const question = `순환소수 ${H.m(exp, '의')} 순환마디를 이루는 각 숫자의 합을 구하세요.`;
          const solution = `주어진 순환소수의 순환마디는 $${rep}$이므로 각 숫자의 합은 $${sum}$이다.`;
          return { question, answer: sum, solution };
        } else {
          const ans = Number(rep);
          const question = `순환소수 ${H.m(exp, '의')} 순환마디를 이루는 숫자를 차례대로 써서 만든 자연수를 구하세요.`;
          const solution = `소수점 아래에서 일정하게 되풀이되는 부분은 $${rep}$이므로 구하는 수는 $${ans}$이다.`;
          return { question, answer: ans, solution };
        }
      } else if (mode === 1) {
        const i = R.int(1, 9);
        const a = R.int(1, 9), b = R.int(1, 9), c = R.int(1, 9);
        const d1 = a, d2 = b === a ? (b % 9) + 1 : b, d3 = (c === d1 || c === d2) ? ((d1 + d2) % 9) + 1 : c;
        const rep = `${d1}${d2 === d3 ? (d3 % 9) + 1 : d3}`;
        const realD3 = Number(rep[1]);
        const rep3 = `${d1}${d2}${realD3 === d2 ? (realD3 % 9) + 1 : realD3}`;
        const n1 = Number(rep3[0]), n2 = Number(rep3[1]), n3 = Number(rep3[2]);
        const nr = String((n3 % 8) + 1 === n3 ? (n3 + 1) % 9 + 1 : (n3 % 8) + 1);
        const exp = expandTex(i, nr, rep3);
        const sum = n1 + n2 + n3;
        const question = `순환소수 ${H.m(exp, '의')} 순환마디를 이루는 숫자들의 총합을 구하세요.`;
        const solution = `순환소수 $${exp}$의 순환마디는 $${rep3}$이므로 순환마디를 이루는 숫자들의 합은 $${n1}+${n2}+${n3}=${sum}$이다.`;
        return { question, answer: sum, solution };
      } else {
        const i1 = R.int(1, 5), i2 = R.int(1, 5);
        const a1 = R.int(1, 8), a2 = (a1 % 8) + 1;
        const b1 = R.int(1, 7), b2 = b1 + 1, b3 = b1 + 2;
        const nr1 = String((a2 % 7) + 1);
        const exp1 = expandTex(i1, nr1, `${a1}${a2}`);
        const exp2 = expandTex(i2, '', `${b1}${b2}${b3}`);
        const sum = 2 + 3 + a1 + a2;
        const question = `순환소수 ${H.m(exp1, '의')} 순환마디를 이루는 숫자의 개수를 $a$, 각 숫자의 합을 $b$라 하고, 순환소수 ${H.m(exp2, '의')} 순환마디를 이루는 숫자의 개수를 $c$라 할 때, ${H.m('a+b+c', '의')} 값을 구하세요.`;
        const solution = `$${exp1}$의 순환마디는 $${a1}${a2}$이므로 $a=2$, $b=${a1}+${a2}=${a1 + a2}$이고, $${exp2}$의 순환마디는 $${b1}${b2}${b3}$이므로 $c=3$이다. 따라서 $a+b+c=${sum}$이다.`;
        return { question, answer: sum, solution };
      }
    }
  });

  ;

  ;

  return {
    unit: 'm2_decimal',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["x08m2decimal05","x08m2decimal06"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  const isFinDen = (d) => {
    let x = Math.abs(d);
    while (x % 2 === 0) x /= 2;
    while (x % 5 === 0) x /= 5;
    return x === 1;
  };


  T.push({
    id: 'm2decimala3001',
    gen(R) {
      const mode = R.int(0, 2);
      const finBases = [4, 5, 8, 10, 16, 20, 25, 32, 40, 50, 80];
      const infP = [3, 7, 9, 11, 13];

      const makeFin = (usedVal) => {
        for (let t = 0; t < 60; t++) {
          const d0 = R.pick(finBases);
          const k = R.pick([1, 1, 2, 3, 7]);
          const d = d0 * k;
          const n0 = R.int(1, d0 - 1);
          if (H.gcd(n0, d0) !== 1) continue;
          const n = n0 * k;
          const key = n0 + '/' + d0;
          if (usedVal.has(key)) continue;
          usedVal.add(key);
          return { n, d, n0, d0, tex: '$\\frac{' + n + '}{' + d + '}$' };
        }
        return { n: 7, d: 20, n0: 7, d0: 20, tex: '$\\frac{7}{20}$' };
      };

      const makeInf = (usedVal) => {
        for (let t = 0; t < 60; t++) {
          const b = R.pick([1, 2, 4, 5, 8, 10, 20, 25]);
          const p = R.pick(infP);
          const d0 = b * p;
          if (d0 > 180) continue;
          const k = R.pick([1, 1, 2, 3]);
          const d = d0 * k;
          const n0 = R.int(1, d0 - 1);
          if (H.gcd(n0, d0) !== 1) continue;
          const n = n0 * k;
          const key = n0 + '/' + d0;
          if (usedVal.has(key)) continue;
          usedVal.add(key);
          return { n, d, n0, d0, tex: '$\\frac{' + n + '}{' + d + '}$' };
        }
        return { n: 11, d: 15, n0: 11, d0: 15, tex: '$\\frac{11}{15}$' };
      };

      const used = new Set();
      if (mode === 0) {
        const ansObj = makeFin(used);
        const wrongs = [makeInf(used), makeInf(used), makeInf(used), makeInf(used)];
        const ch = H.choices(R, ansObj.tex, wrongs.map(w => w.tex));
        const fTex = H.factorTex(H.factor(ansObj.d0));
        const red = ansObj.d !== ansObj.d0 ? ` 기약분수로 나타내면 $\\frac{${ansObj.n0}}{${ansObj.d0}}$이고` : '';
        return {
          question: '다음 분수 중 유한소수로 나타낼 수 있는 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: `${H.m('\\frac{' + ansObj.n + '}{' + ansObj.d + '}', '은는')}${red} 분모 ${H.m(ansObj.d0, '을를')} 소인수분해하면 $${ansObj.d0}=${fTex}$이므로 분모의 소인수가 $2$ 또는 $5$뿐이어서 유한소수로 나타낼 수 있다.`
        };
      } else if (mode === 1) {
        const ansObj = makeInf(used);
        const wrongs = [makeFin(used), makeFin(used), makeFin(used), makeFin(used)];
        const ch = H.choices(R, ansObj.tex, wrongs.map(w => w.tex));
        const fTex = H.factorTex(H.factor(ansObj.d0));
        const red = ansObj.d !== ansObj.d0 ? ` 기약분수로 나타내면 $\\frac{${ansObj.n0}}{${ansObj.d0}}$이고` : '';
        return {
          question: '다음 분수 중 유한소수로 나타낼 수 없는 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: `${H.m('\\frac{' + ansObj.n + '}{' + ansObj.d + '}', '은는')}${red} 분모 ${H.m(ansObj.d0, '을를')} 소인수분해하면 $${ansObj.d0}=${fTex}$이므로 분모에 $2$와 $5$ 이외의 소인수가 있어 유한소수로 나타낼 수 없다.`
        };
      } else {
        const cntFin = R.int(1, 4);
        const askFin = R.int(0, 1) === 0;
        const list = [];
        for (let i = 0; i < cntFin; i++) list.push({ ...makeFin(used), fin: true });
        for (let i = 0; i < 5 - cntFin; i++) list.push({ ...makeInf(used), fin: false });
        const items = R.shuffle(list);
        const box = items.map(x => x.tex).join(', ');
        const ans = askFin ? cntFin : 5 - cntFin;
        const targetObjs = items.filter(x => x.fin === askFin);
        const targetTex = targetObjs.map(x => x.tex).join(', ');
        const kind = askFin ? '유한소수로 나타낼 수 있는' : '유한소수로 나타낼 수 없는';
        return {
          question: `다음 분수 중 ${kind} 것은 모두 몇 개인지 구하세요.\n${box}`,
          answer: ans,
          solution: `기약분수로 나타냈을 때 분모의 소인수가 $2$ 또는 $5$뿐인 분수가 유한소수가 되므로 ${kind} 분수는 ${targetTex}의 $${ans}$개이다.`
        };
      }
    }
  });


  T.push({
    id: 'm2decimala3002',
    gen(R) {
      const mode = R.int(0, 2);

      const buildItem = (wantFin, usedVal) => {
        for (let t = 0; t < 80; t++) {
          const e2 = R.int(0, 3);
          const e5 = R.int(0, 2);
          if (e2 === 0 && e5 === 0) continue;
          const extraType = wantFin ? R.pick([0, 1, 2]) : R.pick([1, 2, 3]);
          let e3 = 0, e7 = 0, e11 = 0;
          if (extraType === 1) {
            const p = R.pick([3, 7, 11]);
            if (p === 3) e3 = R.pick([1, 2]);
            else if (p === 7) e7 = 1;
            else e11 = 1;
          } else if (extraType === 2) {
            const pair = R.pick([[3, 7], [3, 11], [7, 11]]);
            for (const p of pair) {
              if (p === 3) e3 = 1;
              if (p === 7) e7 = 1;
              if (p === 11) e11 = 1;
            }
          } else if (extraType === 3) {
            e3 = 2; e11 = 1;
          }

          const pairs = [];
          if (e2 > 0) pairs.push([2, e2]);
          if (e3 > 0) pairs.push([3, e3]);
          if (e5 > 0) pairs.push([5, e5]);
          if (e7 > 0) pairs.push([7, e7]);
          if (e11 > 0) pairs.push([11, e11]);
          const denTex = H.factorTex(pairs);

          const oddFactor = Math.pow(3, e3) * Math.pow(7, e7) * Math.pow(11, e11);
          const dVal = Math.pow(2, e2) * Math.pow(5, e5) * oddFactor;

          let num;
          if (wantFin) {
            const mult = R.pick([1, 1, 2, 3, 4, 5]);
            num = oddFactor * mult;
          } else {
            if (oddFactor === 1) continue;
            const cands = [];
            for (let k = 1; k <= 45; k++) {
              if (k % oddFactor !== 0) cands.push(k);
            }
            num = R.pick(cands);
          }
          if (num >= dVal) continue;

          const g = H.gcd(num, dVal);
          const n0 = num / g, d0 = dVal / g;
          if (isFinDen(d0) !== wantFin) continue;
          const key = n0 + '/' + d0;
          if (usedVal.has(key)) continue;
          usedVal.add(key);

          return {
            num, dVal, n0, d0, denTex,
            tex: '$\\frac{' + num + '}{' + denTex + '}$',
            rawTex: '\\frac{' + num + '}{' + denTex + '}'
          };
        }
        if (wantFin) {
          return { num: 9, dVal: 60, n0: 3, d0: 20, denTex: '2^{2} \\times 3 \\times 5', tex: '$\\frac{9}{2^{2} \\times 3 \\times 5}$', rawTex: '\\frac{9}{2^{2} \\times 3 \\times 5}' };
        }
        return { num: 33, dVal: 198, n0: 1, d0: 6, denTex: '2 \\times 3^{2} \\times 11', tex: '$\\frac{33}{2 \\times 3^{2} \\times 11}$', rawTex: '\\frac{33}{2 \\times 3^{2} \\times 11}' };
      };

      const used = new Set();
      if (mode === 0) {
        const ansObj = buildItem(true, used);
        const wrongs = [buildItem(false, used), buildItem(false, used), buildItem(false, used), buildItem(false, used)];
        const ch = H.choices(R, ansObj.tex, wrongs.map(w => w.tex));
        const fTex = H.factorTex(H.factor(ansObj.d0));
        return {
          question: '다음 분수 중 유한소수로 나타낼 수 있는 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: `${H.m(ansObj.rawTex, '을를')} 기약분수로 나타내면 $\\frac{${ansObj.n0}}{${fTex}}$이므로 분모의 소인수가 $2$ 또는 $5$뿐이어서 유한소수로 나타낼 수 있다.`
        };
      } else if (mode === 1) {
        const ansObj = buildItem(false, used);
        const wrongs = [buildItem(true, used), buildItem(true, used), buildItem(true, used), buildItem(true, used)];
        const ch = H.choices(R, ansObj.tex, wrongs.map(w => w.tex));
        const fTex = H.factorTex(H.factor(ansObj.d0));
        return {
          question: '다음 분수 중 유한소수로 나타낼 수 없는 것을 고르세요.',
          choices: ch.choices,
          answer: ch.answer,
          solution: `${H.m(ansObj.rawTex, '을를')} 기약분수로 나타내면 $\\frac{${ansObj.n0}}{${fTex}}$이므로 분모에 $2$와 $5$ 이외의 소인수가 남아 유한소수로 나타낼 수 없다.`
        };
      } else {
        const cntFin = R.int(1, 4);
        const askFin = R.int(0, 1) === 0;
        const list = [];
        for (let i = 0; i < cntFin; i++) list.push({ ...buildItem(true, used), fin: true });
        for (let i = 0; i < 5 - cntFin; i++) list.push({ ...buildItem(false, used), fin: false });
        const items = R.shuffle(list);
        const box = items.map(x => x.tex).join(', ');
        const ans = askFin ? cntFin : 5 - cntFin;
        const targetObjs = items.filter(x => x.fin === askFin);
        const targetTex = targetObjs.map(x => x.tex).join(', ');
        const kind = askFin ? '유한소수로 나타낼 수 있는' : '유한소수로 나타낼 수 없는';
        return {
          question: `다음 분수 중 ${kind} 것은 모두 몇 개인지 구하세요.\n${box}`,
          answer: ans,
          solution: `약분한 후 분모의 소인수가 $2$ 또는 $5$뿐이면 유한소수로 나타낼 수 있으므로 ${kind} 분수는 ${targetTex}의 $${ans}$개이다.`
        };
      }
    }
  });

  return {
    unit: 'm2_decimal',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2decimala3001", "m2decimala3002"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const dot = (s) => s.length === 1 ? '\\dot{' + s + '}' : '\\dot{' + s[0] + '}' + s.slice(1, -1) + '\\dot{' + s[s.length - 1] + '}';
  const repTex = (iP, nP, rP, neg) => (neg ? '-' : '') + iP + '.' + nP + dot(rP);
  const expTex = (iP, nP, rP, neg) => (neg ? '-' : '') + iP + '.' + nP + rP + rP + (rP.length === 1 ? rP : '') + '\\cdots';


  T.push({ id: 'm2decimal01', gen(R) {
    const mode = R.int(0, 2);
    const ints = [String(R.int(2, 12)), String(-R.int(1, 9)), '0', H.frac(R.int(2, 5) * R.int(2, 4), 1), '-' + R.int(10, 20)];
    const nonInts = [
      '-\\frac{1}{' + R.pick([3, 4, 6, 7]) + '}',
      '\\frac{' + R.pick([4, 5, 7, 8]) + '}{' + R.pick([3, 4]) + '}',
      (R.int(0, 1) ? '-' : '') + R.int(1, 8) + '.' + R.int(1, 9),
      '0.' + R.int(1, 9),
      '-\\frac{' + R.pick([2, 3, 5]) + '}{' + R.pick([7, 8, 9]) + '}'
    ];
    nonInts[1] = nonInts[1].replace('{4}{4}', '{5}{4}').replace('{8}{4}', '{7}{4}');
    const apart = (L) => L.forEach((x, i) => { if (L.indexOf(x) === i || !/^-?\d+$/.test(x)) return; let n = Number(x); while (L.includes(String(n))) n += n < 0 ? -1 : 1; L[i] = String(n); });
    if (mode === 0) {
      const k = R.int(2, 3);
      const pool = R.shuffle([...R.sample(ints, k), ...R.sample(nonInts, 6 - k)]);
      apart(pool);
      return {
        question: '다음 보기 중 정수인 것은 모두 몇 개인지 구하세요.\n$' + pool.join(',\\quad ') + '$',
        answer: k,
        solution: '정수는 양의 정수, $0$, 음의 정수이므로 정수인 것은 모두 $' + k + '$개이다.'
      };
    } else if (mode === 1) {
      const k = R.int(2, 4);
      const pool = R.shuffle([...R.sample(nonInts, k), ...R.sample(ints, 6 - k)]);
      apart(pool);
      return {
        question: '다음 보기 중 정수가 아닌 유리수는 모두 몇 개인지 구하세요.\n$' + pool.join(',\\quad ') + '$',
        answer: k,
        solution: '유리수 중 정수가 아닌 것은 분수나 소수(정수로 약분되지 않는 것)이므로 모두 $' + k + '$개이다.'
      };
    } else {
      const askInt = R.int(0, 1) === 0;
      const cor = askInt ? '$' + R.pick(ints) + '$' : '$' + R.pick(nonInts) + '$';
      const wrs = (askInt ? nonInts : ints).map(x => '$' + x + '$');
      const ch = H.choices(R, cor, wrs);
      return {
        question: '다음 중 ' + (askInt ? '정수인' : '정수가 아닌 유리수인') + ' 것을 고르세요.',
        choices: ch.choices, answer: ch.answer,
        solution: (askInt ? '정수인' : '정수가 아닌 유리수인') + ' 것은 ' + cor + '이다.'
      };
    }
  }});


  T.push({ id: 'm2decimal02', gen(R) {
    const mkFin = () => {
      const t = R.int(0, 2), s = R.int(0, 1) ? '-' : '';
      if (t === 0) { const a = R.int(1, 9), b = R.int(1, 9); return '$' + s + R.int(1, 9) + '.' + a + b + a + b + '$'; }
      if (t === 1) { const a = R.int(2, 9); return '$' + s + R.int(1, 9) + '.' + a + a + a + a + '$'; }
      const a = R.int(1, 9), b = R.int(1, 9); return '$' + s + R.int(1, 9) + '.' + a + b + a + b + a + b + '$';
    };
    const mkInf = () => {
      const t = R.int(0, 2), s = R.int(0, 1) ? '-' : '';
      if (t === 0) { const p = R.int(12, 98) + '' + R.int(1, 9); return '$' + s + R.int(1, 9) + '.' + p + p + '\\cdots$'; }
      if (t === 1) return '$' + s + R.int(1, 9) + '.' + R.int(123, 987) + R.int(123, 987) + '\\cdots$';
      const p = R.int(1, 9) + '' + R.int(1, 9); return '$' + s + R.int(1, 9) + '.' + p + p + p + '\\cdots$';
    };
    const askFin = R.int(0, 1) === 0;
    const cor = askFin ? mkFin() : mkInf();
    const wrs = [];
    while (wrs.length < 6) wrs.push(askFin ? mkInf() : mkFin());
    const ch = H.choices(R, cor, wrs);
    return {
      question: '다음 중 ' + (askFin ? '유한소수' : '무한소수') + '인 것을 고르세요.',
      choices: ch.choices, answer: ch.answer,
      solution: '소수점 아래의 $0$이 아닌 숫자가 ' + (askFin ? '유한개인 소수는 ' : '무한히 계속되는 소수는 ') + cor + '이다.'
    };
  }});


  T.push({ id: 'm2decimal03', gen(R) {
    const mode = R.int(0, 2);
    const dens = [
      { d: 4, f: '2^{2}', m: 25, p: 100 },
      { d: 8, f: '2^{3}', m: 125, p: 1000 },
      { d: 16, f: '2^{4}', m: 625, p: 10000 },
      { d: 20, f: '2^{2}\\times 5', m: 5, p: 100 },
      { d: 25, f: '5^{2}', m: 4, p: 100 },
      { d: 40, f: '2^{3}\\times 5', m: 25, p: 1000 },
      { d: 50, f: '2\\times 5^{2}', m: 2, p: 100 },
      { d: 80, f: '2^{4}\\times 5', m: 125, p: 10000 },
      { d: 125, f: '5^{3}', m: 8, p: 1000 },
      { d: 200, f: '2^{3}\\times 5^{2}', m: 5, p: 1000 }
    ];
    const it = R.pick(dens);
    let n = R.int(1, it.d + 15);
    while (H.gcd(n, it.d) !== 1) n++;
    const a = it.m, b = it.p, k = n * a, c = k / b;
    if (mode === 0) {
      return {
        question: '분수 $\\frac{' + n + '}{' + it.d + '}$의 분모를 $10$의 거듭제곱으로 고쳐서 유한소수로 나타내세요.',
        answer: c,
        solution: '$\\frac{' + n + '}{' + it.d + '} = \\frac{' + n + '}{' + it.f + '} = \\frac{' + n + '\\times ' + a + '}{' + b + '} = \\frac{' + k + '}{' + b + '} = ' + c + '$이다.'
      };
    } else if (mode === 1) {
      const ans = Math.round(b * c - a);
      return {
        question: '다음은 분수 $\\frac{' + n + '}{' + it.d + '}$' + H.josa(n, '을를') + ' 유한소수로 나타내는 과정입니다. 이때 $bc - a$의 값을 구하세요.\n$\\frac{' + n + '}{' + it.d + '} = \\frac{' + n + '}{' + it.f + '} = \\frac{' + n + '\\times a}{(' + it.f + ')\\times a} = \\frac{' + k + '}{b} = c$',
        answer: ans,
        solution: '$a = ' + a + '$, $b = ' + b + '$, $c = ' + c + '$이므로 $bc - a = ' + k + ' - ' + a + ' = ' + ans + '$이다.'
      };
    } else {
      const ans = a + k + b;
      return {
        question: '다음은 분수 $\\frac{' + n + '}{' + it.d + '}$의 분모를 $10$의 거듭제곱으로 고쳐서 유한소수로 나타내는 과정입니다. $a + b + c$의 값을 구하세요.\n$\\frac{' + n + '}{' + it.d + '} = \\frac{' + n + '}{' + it.f + '} = \\frac{' + n + '\\times a}{(' + it.f + ')\\times a} = \\frac{b}{c} = ' + c + '$ (단, $c$는 $10$의 거듭제곱)',
        answer: ans,
        solution: '$a = ' + a + '$, $b = ' + k + '$, $c = ' + b + '$이므로 $a + b + c = ' + ans + '$이다.'
      };
    }
  }});


  T.push({ id: 'm2decimal04', gen(R) {
    const askFin = R.int(0, 1) === 0;
    const useFact = R.int(0, 1) === 0;
    const mkFrac = (isFin) => {
      const e2 = R.int(1, 3), e5 = R.int(0, 2);
      const p = R.pick([3, 7, 9, 11, 13]);
      if (isFin) {
        const cancel = R.int(0, 1) === 0;
        const mult = cancel ? p : 1;
        let num = mult * R.pick([1, 2, 3, 4, 7]);
        const dBase = Math.pow(2, e2) * Math.pow(5, e5);
        while (H.gcd(num / mult, dBase) !== 1 && num < 50) num += mult;
        const den = dBase * mult;
        if (useFact) {
          const fArr = [[2, e2]];
          if (e5 > 0) fArr.push([5, e5]);
          if (cancel) { if (p === 9) fArr.push([3, 2]); else fArr.push([p, 1]); }
          fArr.sort((a, b) => a[0] - b[0]);
          return '\\frac{' + num + '}{' + H.factorTex(fArr) + '}';
        }
        return '\\frac{' + num + '}{' + den + '}';
      } else {
        const dBase = Math.pow(2, R.int(0, 2)) * Math.pow(5, R.int(0, 1));
        const den = (dBase === 1 ? 2 : dBase) * p;
        let num = R.int(1, 25);
        while (num % p === 0 || (p === 9 && num % 3 === 0)) num++;
        if (useFact) {
          const fArr = H.factor(den);
          return '\\frac{' + num + '}{' + H.factorTex(fArr) + '}';
        }
        return '\\frac{' + num + '}{' + den + '}';
      }
    };
    const seenVals = new Set();
    const getUnique = (isFin) => {
      for (let i = 0; i < 30; i++) {
        const s = mkFrac(isFin);
        if (!seenVals.has(s)) { seenVals.add(s); return '$' + s + '$'; }
      }
      return '$' + mkFrac(isFin) + '$';
    };
    const cor = getUnique(askFin);
    const wrs = [getUnique(!askFin), getUnique(!askFin), getUnique(!askFin), getUnique(!askFin), getUnique(!askFin)];
    const ch = H.choices(R, cor, wrs);
    return {
      question: '다음 분수 중 유한소수로 나타낼 수 ' + (askFin ? '있는' : '없는') + ' 것을 고르세요.',
      choices: ch.choices, answer: ch.answer,
      solution: '기약분수로 나타내었을 때 분모의 소인수가 $2$나 $5$뿐이면 유한소수로 나타낼 수 있으므로, 유한소수로 나타낼 수 ' + (askFin ? '있는' : '없는') + ' 것은 ' + cor + '이다.'
    };
  }});


  T.push({ id: 'm2decimal05', gen(R) {
    const mode = R.int(0, 3);
    const e2 = R.int(1, 3), e5 = R.int(0, 2);
    const odds = R.pick([[3, 1], [7, 1], [3, 2], [11, 1], [13, 1], [3, 1, 7, 1], [3, 2, 11, 1], [3, 1, 11, 1]]);
    let oddVal = 1;
    const fArr = [[2, e2]];
    if (e5 > 0) fArr.push([5, e5]);
    for (let i = 0; i < odds.length; i += 2) {
      fArr.push([odds[i], odds[i + 1]]);
      oddVal *= Math.pow(odds[i], odds[i + 1]);
    }
    fArr.sort((a, b) => a[0] - b[0]);
    const fTex = H.factorTex(fArr);

    if (mode === 0) {
      return {
        question: '분수 $\\frac{x}{' + fTex + '}$' + H.josa('x', '이가') + ' 유한소수로 나타내어질 때, 자연수 $x$의 값이 될 수 있는 가장 작은 수를 구하세요.',
        answer: oddVal,
        solution: '분모의 소인수가 $2$나 $5$뿐이어야 하므로 $x$는 $' + oddVal + '$의 배수이다. 따라서 가장 작은 자연수 $x$는 $' + oddVal + '$이다.'
      };
    } else if (mode === 1) {
      const p1 = odds[0];
      const rem = oddVal / p1;
      const numMult = p1 * R.pick([2, 4, 5]);
      return {
        question: '$\\frac{' + numMult + 'a}{' + fTex + '}$' + H.josa('a', '을를') + ' 소수로 나타내면 유한소수가 될 때, 자연수 $a$의 값이 될 수 있는 가장 작은 수를 구하세요.',
        answer: rem,
        solution: '주어진 분수를 약분하면 분모에 $2$와 $5$ 이외의 소인수들의 곱이 $' + rem + '$만큼 남으므로, 가장 작은 자연수 $a$는 $' + rem + '$이다.'
      };
    } else if (mode === 2) {
      const p = R.pick([3, 7, 9, 11, 13]);
      const dBase = R.pick([4, 8, 12, 20, 28, 40]) / H.gcd(p, 4);
      const den = R.pick([2, 4, 5, 8, 10, 20]) * p;
      const c = R.pick([1, 2, 3, 5]);
      const num = c * R.pick([1, 2, 4]);
      const g = H.gcd(num, den);
      const rDen = den / g;
      let ans = rDen;
      while (ans % 2 === 0) ans /= 2;
      while (ans % 5 === 0) ans /= 5;
      if (ans === 1) { ans = p; }
      const realDen = ans * R.pick([4, 8, 10, 20]);
      let realNum = R.int(1, 19);
      while (H.gcd(realNum, ans) !== 1) realNum++;
      const twoDigit = R.int(0, 1) === 0 && ans < 30;
      const finalAns = twoDigit ? Math.ceil(10 / ans) * ans : ans;
      return {
        question: '$\\frac{' + realNum + '}{' + realDen + '}\\times A$를 소수로 나타내면 유한소수가 될 때, 가장 작은 ' + (twoDigit ? '두 자리 ' : '') + '자연수 $A$의 값을 구하세요.',
        answer: finalAns,
        solution: '$\\frac{' + realNum + '}{' + realDen + '}$에서 분모를 소인수분해하면 $2$나 $5$ 이외의 인수가 $' + ans + '$이므로 $A$는 $' + ans + '$의 배수이다. 따라서 구하는 수는 $' + finalAns + '$이다.'
      };
    } else {
      const p = R.pick([3, 7]);
      const lim = R.pick([10, 15, 20, 25]);
      const cnt = Math.floor((lim - 1) / p);
      return {
        question: '$\\frac{a}{2^{' + e2 + '}\\times ' + p + '\\times 5^{' + Math.max(1, e5) + '}}$' + H.josa('a', '을를') + ' 소수로 나타내면 유한소수가 됩니다. 이때 $a$의 값이 될 수 있는 $' + lim + '$보다 작은 자연수는 모두 몇 개인지 구하세요.',
        answer: cnt,
        solution: '$a$는 $' + p + '$의 배수이어야 하므로 $' + lim + '$보다 작은 자연수 $a$는 모두 $' + cnt + '$개이다.'
      };
    }
  }});


  T.push({ id: 'm2decimal06', gen(R) {
    const mode = R.int(0, 1);
    const neg = R.int(0, 2) === 0;
    const iP = String(R.int(0, 18));
    const nLen = R.int(0, 2);
    let nP = '';
    for (let i = 0; i < nLen; i++) nP += R.int(1, 9);
    const rLen = R.int(1, 3);
    let rP = '';
    while (true) {
      rP = '';
      for (let i = 0; i < rLen; i++) rP += R.int(0, 9);
      if (rLen === 1 && rP === '0') continue;
      if (rLen === 2 && rP[0] === rP[1]) continue;
      if (rLen === 3 && rP[0] === rP[1] && rP[1] === rP[2]) continue;
      if (nLen > 0 && nP[nLen - 1] === rP[rLen - 1]) continue;
      break;
    }
    const exp = expTex(iP, nP, rP, neg);
    const rep = repTex(iP, nP, rP, neg);

    if (mode === 0 && rP[0] !== '0') {
      const ans = Number(rP);
      return {
        question: '순환소수 $' + exp + '$의 순환마디를 구하세요.',
        answer: ans,
        solution: '소수점 아래에서 되풀이되는 가장 짧은 마디는 $' + ans + '$이다.'
      };
    } else {
      const cor = '$' + rep + '$';
      const wrs = [];
      if (nLen > 0) {
        wrs.push('$' + (neg ? '-' : '') + iP + '.' + dot(nP + rP) + '$');
        wrs.push('$' + (neg ? '-' : '') + iP + '.' + nP + rP[0] + dot(rP.slice(1) + rP[0]) + '$');
      } else {
        wrs.push('$' + (neg ? '-' : '') + dot(iP) + '.' + rP.slice(0, -1) + dot(rP.slice(-1)) + '$');
        wrs.push('$' + (neg ? '-' : '') + iP + '.' + rP[0] + dot(rP.slice(1) + rP[0]) + '$');
      }
      wrs.push('$' + (neg ? '-' : '') + iP + '.' + nP + dot(rP + rP) + '$');
      if (rLen === 3) wrs.push('$' + (neg ? '-' : '') + iP + '.' + nP + '\\dot{' + rP[0] + '}\\dot{' + rP[1] + '}\\dot{' + rP[2] + '}$');
      wrs.push('$' + (neg ? '-' : '') + iP + '.' + nP + rP.slice(0, -1) + '\\dot{' + rP.slice(-1) + '}$');
      wrs.push('$' + (neg ? '-' : '') + iP + '.' + (nP ? dot(nP) + rP : rP + dot(rP[0])) + '$');
      const ch = H.choices(R, cor, wrs);
      return {
        question: '순환소수 $' + exp + '$' + H.josa(rP, '을를') + ' 순환마디에 점을 찍어 바르게 나타낸 것을 고르세요.',
        choices: ch.choices, answer: ch.answer,
        solution: '순환마디가 $' + rP + '$이므로 점을 찍어 나타내면 ' + cor + '이다.'
      };
    }
  }});


  ;


  ;


  T.push({ id: 'm2decimal09', gen(R) {
    const mode = R.int(0, 2);
    const iP = String(R.int(0, 7));
    const nLen = R.int(0, 2);
    let nP = '';
    for (let i = 0; i < nLen; i++) nP += R.int(1, 8);
    const rLen = R.int(1, 2);
    let rP = '';
    for (let i = 0; i < rLen; i++) rP += R.int(1, 9);
    if (rLen === 2 && rP[0] === rP[1]) rP = rP[0] + ((Number(rP[1]) % 9) + 1);
    if (nLen > 0 && nP[nLen - 1] === rP[rLen - 1]) rP = rP.slice(0, -1) + ((Number(rP[rLen - 1]) % 9) + 1);
    const p1 = Math.pow(10, nLen + rLen), p2 = Math.pow(10, nLen);
    const decTex = repTex(iP, nP, rP, false);
    const eqStr = p1 + 'x - ' + (p2 === 1 ? 'x' : p2 + 'x');
    const v1 = Number(iP + nP + rP), v2 = Number(iP + nP);

    if (mode === 0) {
      const cor = '$' + eqStr + '$';
      const all = ['$10x - x$', '$100x - x$', '$100x - 10x$', '$1000x - x$', '$1000x - 10x$', '$1000x - 100x$', '$10000x - 10x$', '$10000x - 100x$'];
      const wrs = all.filter(x => x !== cor);
      const ch = H.choices(R, cor, wrs);
      return {
        question: '순환소수 $x = ' + decTex + '$' + H.josa(rP, '을를') + ' 분수로 나타내기 위하여 사용할 수 있는 가장 편리한 식을 고르세요.',
        choices: ch.choices, answer: ch.answer,
        solution: '순환마디의 첫 끝까지 소수점을 옮기면 $' + p1 + 'x$이고, 순환마디 바로 앞까지 옮기면 $' + (p2 === 1 ? 'x' : p2 + 'x') + '$이므로 가장 편리한 식은 ' + cor + '이다.'
      };
    } else if (mode === 1) {
      return {
        question: '순환소수 $x = ' + decTex + '$' + H.josa(rP, '을를') + ' 분수로 나타내려고 할 때, $' + p1 + 'x - ax = ' + (v1 - v2) + '$입니다. 상수 $a$의 값을 구하세요.',
        answer: p2,
        solution: '$' + p1 + 'x - ' + (p2 === 1 ? 'x' : p2 + 'x') + ' = ' + (v1 - v2) + '$이므로 $a = ' + p2 + '$이다.'
      };
    } else {
      const diffP = p1 - p2, diffV = v1 - v2;
      const askWhich = R.int(0, 1);
      const ans = askWhich === 0 ? diffP : diffV;
      return {
        question: '다음은 순환소수 $x = ' + decTex + '$' + H.josa(rP, '을를') + ' 분수로 나타내는 과정입니다. $' + (askWhich === 0 ? 'A' : 'B') + '$에 알맞은 수를 구하세요.\n$' + p1 + 'x - ' + (p2 === 1 ? 'x' : p2 + 'x') + ' = Ax = B$',
        answer: ans,
        solution: '$' + p1 + 'x = ' + v1 + '.' + rP + rP + '\\cdots$, $' + (p2 === 1 ? 'x' : p2 + 'x') + ' = ' + v2 + '.' + rP + rP + '\\cdots$이므로 빼면 $' + diffP + 'x = ' + diffV + '$이다. 따라서 $A = ' + diffP + '$, $B = ' + diffV + '$이다.'
      };
    }
  }});


  T.push({ id: 'm2decimal10', gen(R) {
    const mode = R.int(0, 1);
    const iP = String(R.int(0, 5));
    const nLen = R.int(0, 1);
    const nP = nLen ? String(R.int(1, 8)) : '';
    const rLen = R.int(1, 2);
    let rP = '';
    for (let i = 0; i < rLen; i++) rP += R.int(1, 8);
    if (rLen === 2 && rP[0] === rP[1]) rP = rP[0] + ((Number(rP[1]) % 8) + 1);
    if (nLen && nP === rP[rLen - 1]) rP = rP.slice(0, -1) + ((Number(rP[rLen - 1]) % 8) + 1);
    const decTex = repTex(iP, nP, rP, false);
    const v1 = Number(iP + nP + rP), v2 = Number(iP + nP);
    const num = v1 - v2;
    const den = Number('9'.repeat(rLen) + '0'.repeat(nLen));

    if (mode === 0 && v2 > 0) {
      const subMode = R.int(0, 1);
      if (subMode === 0) {
        return {
          question: '다음은 순환소수를 분수로 나타내는 과정입니다. $A$에 알맞은 수를 구하세요.\n$' + decTex + ' = \\frac{' + v1 + ' - A}{' + den + '}$',
          answer: v2,
          solution: '분자는 전체의 수 $' + v1 + '$에서 순환하지 않는 부분의 수 $' + v2 + '$를 뺀 값이므로 $A = ' + v2 + '$이다.'
        };
      } else {
        return {
          question: '다음은 순환소수를 분수로 나타내는 과정입니다. $A$에 알맞은 수를 구하세요.\n$' + decTex + ' = \\frac{A - ' + v2 + '}{' + den + '}$',
          answer: v1,
          solution: '분자는 소수점을 없앤 전체의 수 $' + v1 + '$에서 $' + v2 + '$를 뺀 값이므로 $A = ' + v1 + '$이다.'
        };
      }
    } else {
      const g = H.gcd(num, den);
      const rN = num / g, rD = den / g;
      const cor = '$\\frac{' + rN + '}{' + rD + '}$';
      const wrs = [];
      const addW = (n, d) => {
        if (n <= 0 || d <= 0) return;
        const gg = H.gcd(n, d);
        if (n / gg === rN && d / gg === rD) return;
        wrs.push('$\\frac{' + (n / gg) + '}{' + (d / gg) + '}$');
      };
      addW(v1, den);
      addW(num, Number('9'.repeat(rLen + nLen)));
      addW(num, Math.pow(10, rLen + nLen));
      addW(rN + 1, rD);
      addW(rN + 2, rD);
      addW(rN, rD + 2);
      const ch = H.choices(R, cor, wrs);
      return {
        question: '순환소수 $' + decTex + '$' + H.josa(rP, '을를') + ' 기약분수로 바르게 나타낸 것을 고르세요.',
        choices: ch.choices, answer: ch.answer,
        solution: '$' + decTex + ' = \\frac{' + (v2 > 0 ? v1 + ' - ' + v2 : v1) + '}{' + den + '} = \\frac{' + num + '}{' + den + '} = \\frac{' + rN + '}{' + rD + '}$이다.'
      };
    }
  }});


  T.push({ id: 'm2decimal11', gen(R) {
    const items = [];
    const a1 = R.int(1, 7), b1 = R.int(a1 + 1, 9);
    items.push({ s: '$0.' + a1 + '\\dot{' + b1 + '} > 0.\\dot{' + a1 + '}\\dot{' + b1 + '}$', t: true });
    items.push({ s: '$0.\\dot{' + a1 + '}\\dot{' + b1 + '} > 0.' + a1 + '\\dot{' + b1 + '}$', t: false });

    const a2 = R.int(3, 9), b2 = R.int(1, a2 - 1);
    items.push({ s: '$0.\\dot{' + a2 + '}\\dot{' + b2 + '} > 0.' + a2 + '\\dot{' + b2 + '}$', t: true });
    items.push({ s: '$0.' + a2 + '\\dot{' + b2 + '} > 0.\\dot{' + a2 + '}\\dot{' + b2 + '}$', t: false });

    const i3 = R.int(1, 4), a3 = R.int(2, 8), b3 = R.int(1, 8);
    items.push({ s: '$' + i3 + '.' + a3 + b3 + ' < ' + i3 + '.' + a3 + '\\dot{' + b3 + '}$', t: true });
    items.push({ s: '$' + i3 + '.' + a3 + b3 + ' > ' + i3 + '.' + a3 + '\\dot{' + b3 + '}$', t: false });

    const a4 = R.int(1, 8);
    items.push({ s: '$0.0\\dot{' + a4 + '} > 0.\\dot{0}\\dot{' + a4 + '}$', t: true });
    items.push({ s: '$0.0\\dot{' + a4 + '} < 0.\\dot{0}\\dot{' + a4 + '}$', t: false });

    const i5 = R.int(1, 6), d5 = R.int(1, 8);
    items.push({ s: '$' + i5 + '.' + d5 + '\\dot{9} = \\frac{' + (i5 * 10 + d5 + 1) + '}{10}$', t: true });
    items.push({ s: '$' + i5 + '.' + d5 + '\\dot{9} < \\frac{' + (i5 * 10 + d5 + 1) + '}{10}$', t: false });

    const i6 = R.int(2, 7);
    items.push({ s: '$-' + i6 + '.\\dot{3} > -\\frac{' + (i6 * 3 + 2) + '}{3}$', t: true });
    items.push({ s: '$-' + i6 + '.\\dot{3} < -\\frac{' + (i6 * 3 + 2) + '}{3}$', t: false });

    const askTrue = R.int(0, 1) === 0;
    const trues = items.filter(x => x.t).map(x => x.s);
    const falses = items.filter(x => !x.t).map(x => x.s);
    const cor = askTrue ? R.pick(trues) : R.pick(falses);
    const wrs = askTrue ? falses : trues;
    const ch = H.choices(R, cor, wrs);
    return {
      question: '다음 중 두 수의 대소 관계가 ' + (askTrue ? '옳은' : '옳지 않은') + ' 것을 고르세요.',
      choices: ch.choices, answer: ch.answer,
      solution: '순환소수를 풀어서 자릿수별로 비교하거나 분수로 고쳐서 비교하면 ' + (askTrue ? '옳은' : '옳지 않은') + ' 것은 ' + cor + '이다.'
    };
  }});


  ;


  ;

  return { unit: 'm2_decimal', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2decimal01","m2decimal02","m2decimal03","m2decimal05","m2decimal09","m2decimal10","m2decimal11"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

