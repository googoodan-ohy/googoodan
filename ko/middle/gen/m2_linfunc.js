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
    id: 'm2linfunca01',
    gen(R) {
      const mode = R.int(0, 1);
      const funcs = [];
      const a1 = R.nz(-12, 12);
      funcs.push('$y=' + H.poly([[a1, 'x']]) + '$');
      const d2 = R.int(2, 16);
      const s2 = R.pick(['', '-']);
      funcs.push('$y=' + s2 + '\\frac{x}{' + d2 + '}$');
      const d3 = R.int(3, 9);
      let n3 = R.nz(-8, 8);
      if (H.gcd(n3, d3) !== 1 || Math.abs(n3) === 1) n3 = d3 - 1;
      funcs.push('$y=' + H.poly([[[n3, d3], 'x']]) + '$');
      const k4 = R.nz(-18, 18);
      funcs.push('$y=' + (k4 < 0 ? '-' : '') + '\\frac{' + Math.abs(k4) + '}{x}$');
      const a5 = R.nz(-6, 6), b5 = R.nz(-9, 9);
      funcs.push('$y=' + H.poly([[a5, 'x'], [b5, '']]) + '$');
      const k6 = R.int(2, 15);
      funcs.push('$y=\\frac{' + k6 + '}{x}$');

      const nonFuncs = [
        '$x=' + R.nz(-9, 9) + '$',
        '$|y|=x$',
        '$y^{2}=x$',
        '$x+0y=' + R.int(1, 8) + '$',
        '자연수 $x$의 약수 $y$',
        '자연수 $x$보다 작은 자연수 $y$',
        '합이 $' + R.int(5, 12) + '$인 두 수 $x$와 $y$가 아닌 $x$의 배수 $y$',
        '절댓값이 $x$인 수 $y$'
      ];

      let correct, wrongs, qText, sol;
      if (mode === 0) {
        correct = R.pick(funcs);
        wrongs = R.sample(nonFuncs, 4);
        qText = '다음 중 $y$가 $x$의 함수인 것을 고르세요.';
        sol = H.m(correct, '은는') + ' $x$의 값이 정해짐에 따라 $y$의 값이 오직 하나로 정해지므로 $y$는 $x$의 함수이다.';
      } else {
        correct = R.pick(nonFuncs);
        wrongs = R.sample(funcs, 4);
        qText = '다음 중 $y$가 $x$의 함수가 아닌 것을 고르세요.';
        sol = H.m(correct, '은는') + ' 하나의 $x$의 값에 대응하는 $y$의 값이 하나가 아니거나 정해지지 않으므로 $y$는 $x$의 함수가 아니다.';
      }
      const ch = H.choices(R, correct, wrongs);
      return { question: qText, choices: ch.choices, answer: ch.answer, solution: sol };
    }
  });


  T.push({
    id: 'm2linfunca02',
    gen(R) {
      const d = R.int(2, 9);
      const n = R.pick([-1, 1, R.int(2, d - 1)]);
      const g = H.gcd(n, d);
      const num = n / g, den = d / g;
      const q = R.nz(-6, 6);
      const xVal = den * q;
      const ans = num * q;
      const expr = den === 1 ? H.poly([[num, 'x']]) : H.poly([[[num, den], 'x']]);
      const question = '함수 $y=' + expr + '$에 대하여 $x=' + xVal + '$일 때의 함숫값을 구하세요.';
      const solution = '$y=' + expr + '$에 $x=' + xVal + '$' + H.josa(xVal, '을를') + ' 대입하면 $y=' + (den === 1 ? num : H.frac(num, den)) + '\\times ' + H.par(xVal) + '=' + ans + '$이다.';
      return { question, answer: ans, solution };
    }
  });


  T.push({
    id: 'm2linfunca03',
    gen(R) {
      const form = R.int(0, 2);
      let a, b, xTex, ans, subTex;
      if (form === 0) {
        a = R.nz(-9, 9);
        b = R.int(-8, 8);
        xTex = '0';
        ans = b;
        subTex = a + '\\times 0' + (b === 0 ? '' : H.sign(b));
      } else if (form === 1) {
        a = R.nz(-7, 7);
        b = R.nz(-9, 9);
        const k = R.nz(-5, 5);
        xTex = String(k);
        ans = a * k + b;
        subTex = a + '\\times ' + H.par(k) + H.sign(b);
      } else {
        const den = R.int(2, 6);
        const mul = R.nz(-3, 3);
        a = den * mul;
        b = R.nz(-8, 8);
        const num = R.pick([-1, 1]);
        xTex = H.frac(num, den);
        ans = mul * num + b;
        subTex = a + '\\times ' + H.par(xTex) + H.sign(b);
      }
      const fExpr = H.poly([[a, 'x'], [b, '']]);
      const style = R.int(0, 1);
      const question = style === 0
        ? '함수 $f(x)=' + fExpr + '$일 때, $f\\left(' + xTex + '\\right)$의 값을 구하세요.'
        : '함수 $f(x)=' + fExpr + '$에 대하여 $f\\left(' + xTex + '\\right)$의 값을 구하세요.';
      const solution = '$f(x)=' + fExpr + '$에 $x=' + xTex + '$' + H.josa(xTex, '을를') + ' 대입하면 $f\\left(' + xTex + '\\right)=' + subTex + '=' + ans + '$이다.';
      return { question, answer: ans, solution };
    }
  });


  T.push({
    id: 'm2linfunca04',
    gen(R) {
      const form = R.int(0, 2);
      if (form === 0) {
        const a = R.nz(-7, 7);
        const x1 = R.nz(-5, 5);
        let x2 = R.nz(-5, 5);
        if (x2 === x1) x2 = -x1;
        const y1 = a * x1, y2 = a * x2;
        const fExpr = H.poly([[a, 'x']]);
        const ans = y1 + y2;
        const question = '함수 $f(x)=' + fExpr + '$에서 $x=' + x1 + '$일 때의 함숫값과 $f(' + x2 + ')$의 합을 구하세요.';
        const solution = '$f(' + x1 + ')=' + y1 + '$, $f(' + x2 + ')=' + y2 + '$이므로 두 값의 합은 $' + y1 + '+' + H.par(y2) + '=' + ans + '$이다.';
        return { question, answer: ans, solution };
      } else if (form === 1) {
        const d1 = R.int(2, 4);
        const d2 = d1 + 1;
        const a = R.pick([-1, 1]) * H.lcm(d1, d2);
        const n1 = R.pick([-1, 1]), n2 = R.pick([-1, 1]);
        const x1Tex = H.frac(n1, d1), x2Tex = H.frac(n2, d2);
        const y1 = (a / d1) * n1, y2 = (a / d2) * n2;
        const ans = y1 + y2;
        const fExpr = H.poly([[a, 'x']]);
        const question = '함수 $f(x)=' + fExpr + '$에 대하여 $f\\left(' + x1Tex + '\\right)+f\\left(' + x2Tex + '\\right)$의 값을 구하세요.';
        const solution = '$f\\left(' + x1Tex + '\\right)=' + y1 + '$, $f\\left(' + x2Tex + '\\right)=' + y2 + '$이므로 $f\\left(' + x1Tex + '\\right)+f\\left(' + x2Tex + '\\right)=' + y1 + '+' + H.par(y2) + '=' + ans + '$이다.';
        return { question, answer: ans, solution };
      } else {
        const a = R.nz(-6, 6);
        const b = R.int(-7, 7);
        const x1 = R.nz(-5, 5);
        let x2 = R.nz(-5, 5);
        if (x2 === x1) x2 = x1 + 2;
        const y1 = a * x1 + b, y2 = a * x2 + b;
        const ans = y1 + y2;
        const fExpr = H.poly([[a, 'x'], [b, '']]);
        const question = '함수 $f(x)=' + fExpr + '$에 대하여 $f(' + x1 + ')+f(' + x2 + ')$의 값을 구하세요.';
        const solution = '$f(' + x1 + ')=' + y1 + '$, $f(' + x2 + ')=' + y2 + '$이므로 $f(' + x1 + ')+f(' + x2 + ')=' + y1 + '+' + H.par(y2) + '=' + ans + '$이다.';
        return { question, answer: ans, solution };
      }
    }
  });


  T.push({
    id: 'm2linfunca05',
    gen(R) {
      const form = R.int(0, 2);
      if (form === 0) {
        const m = R.nz(-8, 8);
        const a = R.nz(-6, 6);
        const k = m * a;
        const fExpr = H.poly([[m, 'x']]);
        const question = '함수 $f(x)=' + fExpr + '$에 대하여 다음을 만족시키는 상수 $a$의 값을 구하세요.\n$f(a)=' + k + '$';
        const solution = '$f(a)=' + H.poly([[m, 'a']]) + '=' + k + '$이므로 $a=' + a + '$이다.';
        return { question, answer: a, solution };
      } else if (form === 1) {
        const m = R.nz(-7, 7);
        const n = R.nz(-9, 9);
        const a = R.nz(-6, 6);
        const k = m * a + n;
        const fExpr = H.poly([[m, 'x'], [n, '']]);
        const question = '함수 $f(x)=' + fExpr + '$에서 $f(a)=' + k + '$일 때, $a$의 값을 구하세요.';
        const solution = '$f(a)=' + H.poly([[m, 'a'], [n, '']]) + '=' + k + '$에서 $' + H.poly([[m, 'a']]) + '=' + (k - n) + '$이므로 $a=' + a + '$이다.';
        return { question, answer: a, solution };
      } else {
        const signA = R.pick([1, -1]);
        const a = R.nz(-6, 6);
        const xVal = R.nz(-7, 7);
        const n = R.nz(-9, 9);
        const k = signA * a * xVal + n;
        const aTerm = signA === 1 ? 'ax' : '-ax';
        const fExpr = aTerm + H.sign(n);
        const question = '함수 $f(x)=' + fExpr + '$에 대하여 $f(' + xVal + ')=' + k + '$일 때, 상수 $a$의 값을 구하세요.';
        const coeff = signA * xVal;
        const solution = '$f(' + xVal + ')=' + H.poly([[coeff, 'a'], [n, '']]) + '=' + k + '$에서 $' + H.poly([[coeff, 'a']]) + '=' + (k - n) + '$이므로 $a=' + a + '$이다.';
        return { question, answer: a, solution };
      }
    }
  });


  ;


  T.push({
    id: 'm2linfunca07',
    gen(R) {
      const form = R.int(0, 1);
      if (form === 0) {
        const a = R.nz(-7, 7);
        const x1 = R.nz(-6, 6);
        let x2 = R.nz(-8, 8);
        if (x2 === x1) x2 = -x1;
        const y1 = a * x1;
        const ans = a * x2;
        const question = '함수 $f(x)=ax$에 대하여 $f(' + x1 + ')=' + y1 + '$일 때, $f(' + x2 + ')$의 값을 구하세요. (단, $a$는 상수)';
        const solution = '$f(' + x1 + ')=' + H.poly([[x1, 'a']]) + '=' + y1 + '$이므로 $a=' + a + '$이다. 따라서 $f(x)=' + H.poly([[a, 'x']]) + '$이므로 $f(' + x2 + ')=' + ans + '$이다.';
        return { question, answer: ans, solution };
      } else {
        const sub = R.int(0, 1);
        let x1Tex, y1, x2, a, ans;
        if (sub === 0) {
          const den = R.int(2, 5);
          const sgn = R.pick([-1, 1]);
          x2 = R.pick([-1, 1]) * R.int(2, 6);
          const q = R.nz(-4, 4);
          y1 = x2 * den * q;
          a = sgn * x2 * q;
          ans = sgn * q;
          x1Tex = H.frac(sgn, den);
        } else {
          const x1 = R.nz(-6, 6);
          x2 = R.nz(-6, 6);
          if (x2 === x1) x2 = -x1;
          const q = R.nz(-4, 4);
          a = H.lcm(x1, x2) * q;
          y1 = a / x1;
          ans = a / x2;
          x1Tex = String(x1);
        }
        const question = '함수 $f(x)=\\frac{a}{x}$에 대하여 $f\\left(' + x1Tex + '\\right)=' + y1 + '$일 때, $f(' + x2 + ')$의 값을 구하세요. (단, $a$는 상수)';
        const solution = '$f\\left(' + x1Tex + '\\right)=' + y1 + '$에서 $a=' + y1 + '\\times ' + H.par(x1Tex) + '=' + a + '$이다. 따라서 $f(x)=' + (a < 0 ? '-' : '') + '\\frac{' + Math.abs(a) + '}{x}$이므로 $f(' + x2 + ')=' + ans + '$이다.';
        return { question, answer: ans, solution };
      }
    }
  });


  ;


  T.push({
    id: 'm2linfunca09',
    gen(R) {
      const isFrac = R.int(0, 1);
      let aTex, xVal, b, ans, fExpr;
      if (isFrac === 0) {
        const a = R.nz(-7, 7);
        b = R.nz(-9, 9);
        xVal = R.nz(-8, 8);
        ans = a * xVal + b;
        aTex = String(a);
        fExpr = H.poly([[a, 'x'], [b, '']]);
      } else {
        const den = R.int(2, 5);
        let num = R.nz(-7, 7);
        if (num % den === 0) num += 1;
        const g = H.gcd(num, den);
        const n = num / g, d = den / g;
        const mul = R.nz(-4, 4);
        xVal = d * mul;
        b = R.nz(-9, 9);
        ans = n * mul + b;
        aTex = H.frac(n, d);
        fExpr = H.poly([[[n, d], 'x'], [b, '']]);
      }
      const style = R.int(0, 1);
      const question = style === 0
        ? '일차함수 $f(x)=' + fExpr + '$에 대하여 $f(' + xVal + ')$의 값을 구하세요.'
        : '일차함수 $y=f(x)$에 대하여 $f(x)=' + fExpr + '$일 때, $f(' + xVal + ')$의 값을 구하세요.';
      const solution = '$f(x)=' + fExpr + '$에 $x=' + xVal + '$' + H.josa(xVal, '을를') + ' 대입하면 $f(' + xVal + ')=' + aTex + '\\times ' + H.par(xVal) + H.sign(b) + '=' + ans + '$이다.';
      return { question, answer: ans, solution };
    }
  });


  T.push({
    id: 'm2linfunca10',
    gen(R) {
      const a = R.nz(-8, 8);
      const b = R.nz(-7, 7);
      const x1 = R.int(-5, 6);
      let x2 = R.int(-5, 6);
      if (x2 === x1) x2 = x1 + 1;
      const y1 = a * x1 + b;
      const y2 = a * x2 + b;
      const op = R.int(0, 2);
      const fExpr = H.poly([[a, 'x'], [b, '']]);
      let exprTex, ans, sol;
      if (op === 0) {
        exprTex = 'f(' + x1 + ')+f(' + x2 + ')';
        ans = y1 + y2;
        sol = '$f(' + x1 + ')=' + y1 + '$, $f(' + x2 + ')=' + y2 + '$이므로 $' + exprTex + '=' + y1 + '+' + H.par(y2) + '=' + ans + '$이다.';
      } else if (op === 1) {
        exprTex = 'f(' + x1 + ')-f(' + x2 + ')';
        ans = y1 - y2;
        sol = '$f(' + x1 + ')=' + y1 + '$, $f(' + x2 + ')=' + y2 + '$이므로 $' + exprTex + '=' + y1 + '-' + H.par(y2) + '=' + ans + '$이다.';
      } else {
        const k = R.int(2, 4);
        exprTex = k + 'f(' + x1 + ')+f(' + x2 + ')';
        ans = k * y1 + y2;
        sol = '$f(' + x1 + ')=' + y1 + '$, $f(' + x2 + ')=' + y2 + '$이므로 $' + exprTex + '=' + k + '\\times ' + H.par(y1) + '+' + H.par(y2) + '=' + ans + '$이다.';
      }
      const head = R.pick([
        '일차함수 $y=f(x)$에서 $y=' + fExpr + '$일 때, ',
        '일차함수 $f(x)=' + fExpr + '$에서 ',
        '일차함수 $y=f(x)$에 대하여 $f(x)=' + fExpr + '$일 때, '
      ]);
      return { question: head + '$' + exprTex + '$의 값을 구하세요.', answer: ans, solution: sol };
    }
  });


  T.push({
    id: 'm2linfunca11',
    gen(R) {
      const form = R.int(0, 1);
      if (form === 0) {
        const a = R.nz(-7, 7);
        const x0 = R.nz(-6, 6);
        const b = R.nz(-9, 9);
        const y0 = a * x0 + b;
        const question = '일차함수 $f(x)=ax' + H.sign(b) + '$에서 $f(' + x0 + ')=' + y0 + '$일 때, 상수 $a$의 값을 구하세요.';
        const solution = '$f(' + x0 + ')=' + H.poly([[x0, 'a'], [b, '']]) + '=' + y0 + '$에서 $' + H.poly([[x0, 'a']]) + '=' + (y0 - b) + '$이므로 $a=' + a + '$이다.';
        return { question, answer: a, solution };
      } else {
        const m = R.nz(-7, 7);
        const x0 = R.nz(-6, 6);
        const a = R.nz(-9, 9);
        const y0 = m * x0 + a;
        const question = '일차함수 $f(x)=' + H.poly([[m, 'x']]) + '+a$에 대하여 $f(' + x0 + ')=' + y0 + '$일 때, 상수 $a$의 값을 구하세요.';
        const mx = m * x0;
        const solution = '$f(' + x0 + ')=' + mx + '+a=' + y0 + '$이므로 $a=' + a + '$이다.';
        return { question, answer: a, solution };
      }
    }
  });


  T.push({
    id: 'm2linfunca12',
    gen(R) {
      const form = R.int(0, 2);
      if (form === 0) {
        const c = R.int(2, 4);
        const m = c + R.pick([-2, -1, 1, 2]);
        const k = R.nz(-6, 6);
        const b = (c - m) * k;
        const linExpr = H.poly([[m, 'x'], [b, '']]);
        const question = '점 $\\mathrm{P}(k,\\ ' + H.poly([[c, 'k']]) + ')$가 일차함수 $y=' + linExpr + '$의 그래프 위에 있을 때, $k$의 값을 구하세요.';
        const solution = '$y=' + linExpr + '$에 $x=k$, $y=' + H.poly([[c, 'k']]) + '$' + H.josa(c + 'k', '을를') + ' 대입하면 $' + H.poly([[c, 'k']]) + '=' + H.poly([[m, 'k'], [b, '']]) + '$이므로 $k=' + k + '$이다.';
        return { question, answer: k, solution };
      } else if (form === 1) {
        const d = R.int(2, 4);
        const q = R.nz(-4, 4);
        const a = d * q;
        const m = d * R.pick([1, 2]);
        const c = (m / d) + R.pick([-1, 1]);
        const dConst = R.int(-6, 6);
        const xVal = q;
        const yVal = c * a + dConst;
        const b = yVal - m * xVal;
        const yExpr = H.poly([[c, 'a'], [dConst, '']]);
        const linExpr = H.poly([[m, 'x'], [b, '']]);
        const question = '점 $\\mathrm{P}\\left(\\frac{a}{' + d + '},\\ ' + yExpr + '\\right)$이 일차함수 $y=' + linExpr + '$의 그래프 위에 있을 때, $a$의 값을 구하세요.';
        const solution = '$y=' + linExpr + '$에 $x=\\frac{a}{' + d + '}$, $y=' + yExpr + '$' + H.josa(yExpr, '을를') + ' 대입하면 $' + yExpr + '=' + H.poly([[m / d, 'a'], [b, '']]) + '$이므로 $a=' + a + '$이다.';
        return { question, answer: a, solution };
      } else {
        const d = R.int(2, 4);
        const q = R.nz(-3, 3);
        const a = d * q;
        const c1 = R.int(1, 2);
        const c2 = R.nz(-5, 5);
        const px = c1 * a + c2;
        const py = q;
        const m = R.nz(-3, 3);
        const b = py - m * px;
        const xCoordTex = H.poly([[c1, 'a'], [c2, '']]);
        const linExpr = H.poly([[m, 'x'], [b, '']]);
        const correct = '$\\mathrm{P}(' + px + ',\\ ' + py + ')$';
        const wrongs = [
          '$\\mathrm{P}(' + (-px) + ',\\ ' + py + ')$',
          '$\\mathrm{P}(' + px + ',\\ ' + (-py) + ')$',
          '$\\mathrm{P}(' + py + ',\\ ' + px + ')$',
          '$\\mathrm{P}(' + (px + c1) + ',\\ ' + (py + 1) + ')$',
          '$\\mathrm{P}(' + a + ',\\ ' + py + ')$'
        ];
        const ch = H.choices(R, correct, wrongs);
        const question = '점 $\\mathrm{P}\\left(' + xCoordTex + ',\\ \\frac{a}{' + d + '}\\right)$가 직선 $y=' + linExpr + '$의 그래프 위에 있을 때, 점 $\\mathrm{P}$의 좌표를 고르세요.';
        const solution = '$y=' + linExpr + '$에 $x=' + xCoordTex + '$, $y=\\frac{a}{' + d + '}$를 대입하여 풀면 $a=' + a + '$이므로 점 $\\mathrm{P}$의 좌표는 ' + correct + '이다.';
        return { question, choices: ch.choices, answer: ch.answer, solution };
      }
    }
  });


  T.push({
    id: 'm2linfunca13',
    gen(R) {
      const form = R.int(0, 2);
      if (form === 0) {
        const a = R.nz(-8, 8);
        const useFrac = R.int(0, 1);
        let pTex, cNum, cDen;
        if (useFrac === 1) {
          cDen = R.int(2, 6);
          cNum = R.nz(-7, 7);
          if (cNum % cDen === 0) cNum += 1;
          const g = H.gcd(cNum, cDen);
          cNum /= g; cDen /= g;
          pTex = H.frac(cNum, cDen);
        } else {
          cNum = R.nz(-9, 9);
          cDen = 1;
          pTex = String(cNum);
        }
        const correct = '$y=' + H.poly([[a, 'x'], [[cNum, cDen], '']]) + '$';
        const wrongs = [
          '$y=' + H.poly([[a, 'x'], [[-cNum, cDen], '']]) + '$',
          '$y=' + H.poly([[-a, 'x'], [[cNum, cDen], '']]) + '$',
          '$y=' + H.poly([[-a, 'x'], [[-cNum, cDen], '']]) + '$',
          '$y=' + H.poly([[a + (cDen === 1 ? cNum : 1), 'x']]) + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        const boxStyle = R.int(0, 1);
        const question = boxStyle === 0
          ? '일차함수 $y=' + H.poly([[a, 'x']]) + '$의 그래프를 $y$축의 방향으로 ' + H.m(pTex) + '만큼 평행이동한 그래프의 식을 고르세요.'
          : '다음 일차함수의 그래프를 $y$축의 방향으로 $[\\ \\ ]$ 안의 수만큼 평행이동한 그래프가 나타내는 일차함수의 식을 고르세요.\n$y=' + H.poly([[a, 'x']]) + '\\qquad [' + pTex + ']$';
        const solution = '일차함수 $y=' + H.poly([[a, 'x']]) + '$의 그래프를 $y$축의 방향으로 ' + H.m(pTex) + '만큼 평행이동한 그래프의 식은 ' + correct + '이다.';
        return { question, choices: ch.choices, answer: ch.answer, solution };
      } else if (form === 1) {
        const a = R.nz(-5, 5);
        const b = R.nz(-8, 8);
        const xAsk = R.int(-2, 2);
        const axExpr = H.poly([[a, 'x']]);
        const axbExpr = H.poly([[a, 'x'], [b, '']]);
        const headers = ['x', '-2', '-1', '0', '1', '2'];
        const row1 = [axExpr, String(a * -2), String(a * -1), '0', String(a * 1), String(a * 2)];
        const row2 = [axbExpr];
        for (let x = -2; x <= 2; x++) {
          row2.push(x === xAsk ? '(가)' : String(a * x + b));
        }
        const ans = a * xAsk + b;
        const figure = {
          tool: 'drawTableH1',
          input: { headers, rows: [row1, row2] }
        };
        const question = '일차함수 $y=' + axExpr + '$와 $y=' + axbExpr + '$에 대하여 다음 표를 완성할 때, 빈칸 (가)에 알맞은 수를 구하세요.';
        const solution = '$x=' + xAsk + '$일 때 $' + axbExpr + '=' + a + '\\times ' + H.par(xAsk) + H.sign(b) + '=' + ans + '$이므로 (가)에 알맞은 수는 $' + ans + '$이다.';
        return { question, figure, answer: ans, solution };
      } else {
        const a = R.nz(-7, 7);
        const b = R.nz(-8, 8);
        const p = R.nz(-8, 8);
        if (b + p === 0) return this.gen(R);
        const origExpr = H.poly([[a, 'x'], [b, '']]);
        const correct = '$y=' + H.poly([[a, 'x'], [b + p, '']]) + '$';
        const wrongs = [
          '$y=' + H.poly([[a, 'x'], [b - p, '']]) + '$',
          '$y=' + H.poly([[a, 'x'], [p, '']]) + '$',
          '$y=' + H.poly([[a + p, 'x'], [b, '']]) + '$',
          '$y=' + H.poly([[-a, 'x'], [b + p, '']]) + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        const question = '일차함수 $y=' + origExpr + '$의 그래프를 $y$축의 방향으로 $' + p + '$만큼 평행이동한 그래프의 식을 고르세요.';
        const solution = '$y=' + origExpr + '$의 그래프를 $y$축의 방향으로 $' + p + '$만큼 평행이동하면 $y=' + origExpr + H.sign(p) + '$, 즉 ' + correct + '이다.';
        return { question, choices: ch.choices, answer: ch.answer, solution };
      }
    }
  });


  T.push({
    id: 'm2linfunca14',
    gen(R) {
      const a = R.nz(-9, 9);
      const isFrac = R.int(0, 1);
      if (isFrac === 0) {
        const b = R.nz(-12, 12);
        const expr1 = H.poly([[a, 'x'], [b, '']]);
        const expr0 = H.poly([[a, 'x']]);
        const question = '일차함수 $y=' + expr1 + '$의 그래프는 일차함수 $y=' + expr0 + '$의 그래프를 $y$축의 방향으로 얼마만큼 평행이동한 것인지 구하세요.';
        const solution = '일차함수 $y=' + expr1 + '$의 그래프는 $y=' + expr0 + '$의 그래프를 $y$축의 방향으로 $' + b + '$만큼 평행이동한 것이다.';
        return { question, answer: b, solution };
      } else {
        const den = R.int(2, 9);
        let num = R.nz(-8, 8);
        if (num % den === 0) num += 1;
        const g = H.gcd(num, den);
        num /= g;
        const d = den / g;
        const expr1 = H.poly([[a, 'x'], [[num, d], '']]);
        const expr0 = H.poly([[a, 'x']]);
        const correct = '$' + H.frac(num, d) + '$';
        const wrongs = [
          '$' + H.frac(-num, d) + '$',
          '$' + H.frac(d, num) + '$',
          '$' + a + '$',
          '$' + (-a) + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        const question = '일차함수 $y=' + expr1 + '$의 그래프는 일차함수 $y=' + expr0 + '$의 그래프를 $y$축의 방향으로 얼마만큼 평행이동한 것인지 고르세요.';
        const solution = '일차함수 $y=' + expr1 + '$의 그래프는 $y=' + expr0 + '$의 그래프를 $y$축의 방향으로 ' + correct + '만큼 평행이동한 것이다.';
        return { question, choices: ch.choices, answer: ch.answer, solution };
      }
    }
  });


  ;

  return {
    unit: 'm2_linfunc',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2linfunca02","m2linfunca03","m2linfunca04","m2linfunca05","m2linfunca07","m2linfunca09","m2linfunca10","m2linfunca11","m2linfunca12","m2linfunca14"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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


  ;


  T.push({
    id: 'm2linfuncb02',
    gen(R) {
      const v = R.int(0, 3);
      if (v === 0) {
        const a = R.nz(-5, 5);
        const xInt = R.nz(-5, 5);
        const b = -a * xInt;
        const yInt = b;
        const eq = 'y=' + H.poly([[a, 'x'], [b, '']]);
        const mode = R.int(0, 1);
        if (mode === 0) {
          return {
            question: `일차함수 $${eq}$의 그래프에서 $x$절편과 $y$절편의 합을 구하세요.`,
            answer: xInt + yInt,
            solution: `$y=0$을 대입하면 $0=${H.poly([[a, 'x'], [b, '']])}$에서 $x=${xInt}$이므로 $x$절편은 $${xInt}$이다. $x=0$을 대입하면 $y=${yInt}$이므로 $y$절편은 $${yInt}$이다. 따라서 두 절편의 합은 $${xInt}+${H.par(yInt)}=${xInt + yInt}$이다.`
          };
        } else {
          return {
            question: `일차함수 $${eq}$의 그래프에서 $x$절편을 $a$, $y$절편을 $b$라 할 때, $a+b$의 값을 구하세요.`,
            answer: xInt + yInt,
            solution: `$y=0$일 때 $x=${xInt}$이므로 $a=${xInt}$이고, $x=0$일 때 $y=${yInt}$이므로 $b=${yInt}$이다. 따라서 $a+b=${xInt}+${H.par(yInt)}=${xInt + yInt}$이다.`
          };
        }
      } else if (v === 1) {
        const d = R.pick([2, 3, 4, 5]);
        const k = R.nz(-3, 3);
        const a = k * d;
        const bn = R.nz(-5, 5);
        if (H.gcd(bn, d) > 1) return this.gen(R);
        const eq = 'y=' + H.poly([[a, 'x'], [[bn, d], '']]);
        const xIntTex = H.frac(-bn, a * d);
        const yIntTex = H.frac(bn, d);
        const sumVal = (-bn + bn * a) / (a * d);
        const ans = (bn * (a - 1)) / (a * d);
        if (Number.isInteger(ans * 10) && (a * d === 2 || a * d === 4 || a * d === 5 || a * d === 10 || (bn * (a - 1)) % (a * d) === 0)) {
          return {
            question: `일차함수 $${eq}$의 그래프에서 $x$절편을 $a$, $y$절편을 $b$라 할 때, $a+b$의 값을 구하세요.`,
            answer: ans,
            solution: `$y=0$일 때 $0=${H.poly([[a, 'x'], [[bn, d], '']])}$에서 $x=${xIntTex}$이므로 $a=${xIntTex}$이고, $y$절편은 $b=${yIntTex}$이다. 따라서 $a+b=${xIntTex}+${H.par(yIntTex)}=${H.frac(bn * (a - 1), a * d)}$이다.`
          };
        }
        const correct = `$x$절편: $${xIntTex}$, $y$절편: $${yIntTex}$`;
        const wrongs = [
          `$x$절편: $${H.frac(bn, a * d)}$, $y$절편: $${yIntTex}$`,
          `$x$절편: $${xIntTex}$, $y$절편: $${H.frac(-bn, d)}$`,
          `$x$절편: $${H.frac(-a * d, bn)}$, $y$절편: $${yIntTex}$`,
          `$x$절편: $${yIntTex}$, $y$절편: $${xIntTex}$`,
          `$x$절편: $${H.frac(bn, d)}$, $y$절편: $${H.frac(bn, a * d)}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `일차함수 $${eq}$의 그래프의 $x$절편과 $y$절편을 바르게 짝지은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$y=0$을 대입하면 $0=${H.poly([[a, 'x'], [[bn, d], '']])}$에서 $x=${xIntTex}$이므로 $x$절편은 $${xIntTex}$이고, $x=0$을 대입하면 $y=${yIntTex}$이므로 $y$절편은 $${yIntTex}$이다.`
        };
      } else if (v === 2) {
        const d = R.pick([2, 3, 4, 5]);
        let an = R.nz(-5, 5);
        if (H.gcd(an, d) > 1) an = an > 0 ? 1 : -1;
        const b = R.nz(-6, 6);
        const eq = 'y=' + H.poly([[[an, d], 'x'], [b, '']]);
        const xIntTex = H.frac(-b * d, an);
        const yIntTex = String(b);
        const correct = `$x$절편: $${xIntTex}$, $y$절편: $${yIntTex}$`;
        const wrongs = [
          `$x$절편: $${H.frac(b * d, an)}$, $y$절편: $${yIntTex}$`,
          `$x$절편: $${xIntTex}$, $y$절편: $${-b}$`,
          `$x$절편: $${H.frac(-b, an)}$, $y$절편: $${yIntTex}$`,
          `$x$절편: $${yIntTex}$, $y$절편: $${xIntTex}$`,
          `$x$절편: $${H.frac(an, d)}$, $y$절편: $${yIntTex}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `일차함수 $${eq}$의 그래프의 $x$절편과 $y$절편을 각각 바르게 구한 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$y=0$을 대입하면 $0=${H.poly([[[an, d], 'x'], [b, '']])}$에서 $x=${xIntTex}$이므로 $x$절편은 $${xIntTex}$이다. $x=0$을 대입하면 $y=${yIntTex}$이므로 $y$절편은 $${yIntTex}$이다.`
        };
      } else {
        const d = R.pick([2, 3, 4, 5]);
        let p = R.nz(-6, 6);
        let q = R.nz(-6, 6);
        if (p % d === 0 && q % d === 0) q += 1;
        const top = H.poly([[p, 'x'], [q, '']]);
        const eq = `y=\\frac{${top}}{${d}}`;
        const xIntTex = H.frac(-q, p);
        const yIntTex = H.frac(q, d);
        const correct = `$x$절편: $${xIntTex}$, $y$절편: $${yIntTex}$`;
        const wrongs = [
          `$x$절편: $${H.frac(q, p)}$, $y$절편: $${yIntTex}$`,
          `$x$절편: $${xIntTex}$, $y$절편: $${q}$`,
          `$x$절편: $${xIntTex}$, $y$절편: $${H.frac(-q, d)}$`,
          `$x$절편: $${H.frac(-q, d)}$, $y$절편: $${xIntTex}$`,
          `$x$절편: $${H.frac(-q * d, p)}$, $y$절편: $${yIntTex}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `일차함수 $${eq}$의 그래프의 $x$절편과 $y$절편을 바르게 짝지은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$y=0$을 대입하면 $${top}=0$에서 $x=${xIntTex}$이므로 $x$절편은 $${xIntTex}$이다. $x=0$을 대입하면 $y=${yIntTex}$이므로 $y$절편은 $${yIntTex}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'm2linfuncb03',
    gen(R) {
      const ad = R.pick([1, 2, 3, 4]);
      const k = R.nz(-2, 2);
      const an = ad === 1 ? R.nz(-3, 3) : (R.int(0, 1) ? 1 : -1) * (ad === 4 ? R.pick([1, 3]) : R.int(1, ad - 1));
      const b = Math.abs(an) * R.nz(-3, 3);
      const xInt = (-b * ad) / an;
      const yInt = b;
      const eq = 'y=' + H.poly([[[an, ad], 'x'], [b, '']]);
      const xmin = Math.min(-2, xInt - 2);
      const xmax = Math.max(2, xInt + 2);
      const ymin = Math.min(-2, yInt - 2);
      const ymax = Math.max(2, yInt + 2);
      const mode = R.int(0, 1);
      const askText = mode === 0 ? '$a+b$' : '$b-a$';
      const ans = mode === 0 ? xInt + yInt : yInt - xInt;
      return {
        question: `일차함수 $${eq}$의 그래프가 다음 그림과 같을 때, ${askText}의 값을 구하세요.`,
        figure: {
          tool: 'drawCoordPlaneK12',
          input: {
            xRange: [xmin, xmax],
            yRange: [ymin, ymax],
            axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
            lines: [{ m: an / ad, b: yInt }],
            ticks: {
              x: [{ val: xInt, label: 'a' }],
              y: [{ val: yInt, label: 'b' }]
            }
          }
        },
        answer: ans,
        solution: `주어진 그래프에서 $a$는 $x$절편, $b$는 $y$절편이다. $${eq}$에 $y=0$을 대입하면 $x=${xInt}$이므로 $a=${xInt}$이고, $x=0$을 대입하면 $y=${yInt}$이므로 $b=${yInt}$이다. 따라서 ${askText.slice(1, -1)}=${mode === 0 ? `${xInt}+${H.par(yInt)}` : `${yInt}-${H.par(xInt)}`}=${ans}$이다.`
      };
    }
  });


  ;


  T.push({
    id: 'm2linfuncb05',
    gen(R) {
      const askPositive = R.int(0, 1) === 1;
      const posSlopes = R.sample([0.35, 0.7, 1.2, 2.0, 3.0], 3);
      const negSlopes = R.sample([-0.35, -0.7, -1.2, -2.0, -3.0], 3);
      const numPos = R.int(1, 3);
      const numNeg = 4 - numPos;
      const chosenPos = posSlopes.slice(0, numPos);
      const chosenNeg = negSlopes.slice(0, numNeg);
      const allSlopes = chosenPos.concat(chosenNeg).sort((a, b) => b - a);
      const names = ['A', 'B', 'C', 'D', 'E'];
      const order = R.shuffle([0, 1, 2, 3]);
      const lines = [];
      const posNames = [];
      const negNames = [];
      for (let i = 0; i < 4; i++) {
        const m = allSlopes[order[i]];
        const label = names[i];
        lines.push({ m, b: 0, label });
        if (m > 0) posNames.push(label);
        else negNames.push(label);
      }
      posNames.sort();
      negNames.sort();
      const targetNames = askPositive ? posNames : negNames;
      const correctStr = targetNames.join(', ');
      const allSubsets = [
        'A', 'B', 'C', 'D',
        'A, B', 'A, C', 'A, D', 'B, C', 'B, D', 'C, D',
        'A, B, C', 'A, B, D', 'A, C, D', 'B, C, D'
      ];
      const wrongs = R.shuffle(allSubsets.filter(s => s !== correctStr));
      const ch = H.choices(R, correctStr, wrongs);
      const condText = askPositive
        ? '$x$의 값이 증가할 때, $y$의 값도 증가하는'
        : '$x$의 값이 증가할 때, $y$의 값은 감소하는';
      const dirText = askPositive ? '오른쪽 위로 향하는 직선(기울기가 양수)' : '오른쪽 아래로 향하는 직선(기울기가 음수)';
      return {
        question: `다음 그림과 같은 일차함수의 그래프 A, B, C, D 중에서 ${condText} 그래프를 모두 고른 것을 찾으세요.`,
        figure: {
          tool: 'drawCoordPlaneK07',
          input: {
            xRange: [-4, 4],
            yRange: [-4, 4],
            axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
            lines
          }
        },
        choices: ch.choices,
        answer: ch.answer,
        solution: `${condText} 그래프는 ${dirText}이므로 ${correctStr}이다.`
      };
    }
  });


  ;


  ;


  ;


  ;


  ;


  ;

  return {
    unit: 'm2_linfunc',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2linfuncb02"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
    id: 'h3linfunca01',
    gen(R) {
      const mode = R.int(0, 1);
      const funcs = [];
      const a1 = R.nz(-15, 15);
      funcs.push('$y=' + H.poly([[a1, 'x']]) + '$');
      const d2 = R.int(2, 18);
      const s2 = R.pick(['', '-']);
      funcs.push('$y=' + s2 + '\\frac{x}{' + d2 + '}$');
      const d3 = R.int(3, 11);
      let n3 = R.nz(-9, 9);
      if (H.gcd(n3, d3) !== 1 || Math.abs(n3) === 1) n3 = d3 - 1;
      funcs.push('$y=' + H.poly([[[n3, d3], 'x']]) + '$');
      const k4 = R.nz(-20, 20);
      funcs.push('$y=' + (k4 < 0 ? '-' : '') + '\\frac{' + Math.abs(k4) + '}{x}$');
      const a5 = R.nz(-8, 8), b5 = R.nz(-12, 12);
      funcs.push('$y=' + H.poly([[a5, 'x'], [b5, '']]) + '$');
      const k6 = R.int(2, 20);
      funcs.push('넓이가 $' + k6 + '$인 직사각형의 가로의 길이 $x$와 세로의 길이 $y$');
      const p7 = R.int(3, 9) * 100;
      funcs.push('한 자루에 $' + p7 + '$원인 연필 $x$자루의 값 $y$원');

      const nonFuncs = [
        '$x=' + R.nz(-12, 12) + '$',
        '$\\left|y\\right|=x$',
        '$y^{2}=x$',
        '자연수 $x$의 약수 $y$',
        '자연수 $x$보다 작은 자연수 $y$',
        '자연수 $x$의 배수 $y$',
        '절댓값이 $x$인 수 $y$',
        '자연수 $x$와 서로소인 자연수 $y$',
        '주사위를 $x$번 던질 때 나오는 눈의 수 $y$',
        '둘레의 길이가 $x$인 직사각형의 넓이 $y$'
      ];

      let correct, wrongs, qText, sol;
      if (mode === 0) {
        correct = R.pick(funcs);
        wrongs = R.sample(nonFuncs, 4);
        qText = '다음 중 $y$가 $x$의 함수인 것을 고르세요.';
        sol = correct + H.josa(correct, '은는') + ' $x$의 값이 정해짐에 따라 $y$의 값이 오직 하나로 정해지므로 $y$는 $x$의 함수이다.';
      } else {
        correct = R.pick(nonFuncs);
        wrongs = R.sample(funcs, 4);
        qText = '다음 중 $y$가 $x$의 함수가 아닌 것을 고르세요.';
        sol = correct + H.josa(correct, '은는') + ' 하나의 $x$의 값에 대응하는 $y$의 값이 하나가 아니거나 정해지지 않으므로 $y$는 $x$의 함수가 아니다.';
      }
      const ch = H.choices(R, correct, wrongs);
      return { question: qText, choices: ch.choices, answer: ch.answer, solution: sol };
    }
  });


  T.push({
    id: 'h3linfunca02',
    gen(R) {
      const form = R.int(0, 2);
      if (form === 0) {
        const a = R.nz(-9, 9);
        const useFrac = R.int(0, 1);
        let pTex, cNum, cDen;
        if (useFrac === 1) {
          cDen = R.int(2, 7);
          cNum = R.nz(-8, 8);
          if (cNum % cDen === 0) cNum += 1;
          const g = H.gcd(cNum, cDen);
          cNum /= g; cDen /= g;
          pTex = H.frac(cNum, cDen);
        } else {
          cNum = R.nz(-10, 10);
          cDen = 1;
          pTex = String(cNum);
        }
        const correct = '$y=' + H.poly([[a, 'x'], [[cNum, cDen], '']]) + '$';
        const wrongs = [
          '$y=' + H.poly([[a, 'x'], [[-cNum, cDen], '']]) + '$',
          '$y=' + H.poly([[-a, 'x'], [[cNum, cDen], '']]) + '$',
          '$y=' + H.poly([[-a, 'x'], [[-cNum, cDen], '']]) + '$',
          '$y=' + H.poly([[a + (cDen === 1 ? cNum : 1), 'x']]) + '$',
          '$y=' + H.poly([[a, 'x'], [[cNum + cDen, cDen], '']]) + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        const boxStyle = R.int(0, 1);
        const question = boxStyle === 0
          ? '일차함수 $y=' + H.poly([[a, 'x']]) + '$의 그래프를 $y$축의 방향으로 ' + H.m(pTex) + '만큼 평행이동한 그래프의 식을 고르세요.'
          : '다음 일차함수의 그래프를 $y$축의 방향으로 $\\left[\\quad\\right]$ 안의 수만큼 평행이동한 그래프가 나타내는 일차함수의 식을 고르세요.\n$y=' + H.poly([[a, 'x']]) + '\\quad \\left[' + pTex + '\\right]$';
        const solution = '일차함수 $y=' + H.poly([[a, 'x']]) + '$의 그래프를 $y$축의 방향으로 ' + H.m(pTex) + '만큼 평행이동한 그래프의 식은 ' + correct + '이다.';
        return { question, choices: ch.choices, answer: ch.answer, solution };
      } else if (form === 1) {
        const a = R.nz(-6, 6);
        const b = R.nz(-9, 9);
        const xAsk = R.int(-2, 2);
        const axExpr = H.poly([[a, 'x']]);
        const axbExpr = H.poly([[a, 'x'], [b, '']]);
        const headers = ['x', '-2', '-1', '0', '1', '2'];
        const row1 = [axExpr, String(a * -2), String(a * -1), '0', String(a * 1), String(a * 2)];
        const row2 = [axbExpr];
        for (let x = -2; x <= 2; x++) {
          row2.push(x === xAsk ? '(가)' : String(a * x + b));
        }
        const ans = a * xAsk + b;
        const figure = {
          tool: 'drawTableH1',
          input: { headers, rows: [row1, row2] }
        };
        const question = '일차함수 ' + H.m('y=' + axExpr, '과와') + ' $y=' + axbExpr + '$에 대하여 다음 표를 완성할 때, 빈칸 (가)에 알맞은 수를 구하세요.';
        const solution = '$x=' + xAsk + '$일 때 $' + axbExpr + '=' + a + '\\times ' + H.par(xAsk) + H.sign(b) + '=' + ans + '$이므로 (가)에 알맞은 수는 $' + ans + '$이다.';
        return { question, figure, answer: ans, solution };
      } else {
        const a = R.nz(-8, 8);
        const b = R.nz(-9, 9);
        let p = R.nz(-9, 9);
        if (b + p === 0) p = p > 0 ? p + 1 : p - 1;
        const origExpr = H.poly([[a, 'x'], [b, '']]);
        const correct = '$y=' + H.poly([[a, 'x'], [b + p, '']]) + '$';
        const wrongs = [
          '$y=' + H.poly([[a, 'x'], [b - p, '']]) + '$',
          '$y=' + H.poly([[a, 'x'], [p, '']]) + '$',
          '$y=' + H.poly([[a + p, 'x'], [b, '']]) + '$',
          '$y=' + H.poly([[-a, 'x'], [b + p, '']]) + '$',
          '$y=' + H.poly([[-a, 'x'], [b - p, '']]) + '$'
        ];
        const ch = H.choices(R, correct, wrongs);
        const question = '일차함수 $y=' + origExpr + '$의 그래프를 $y$축의 방향으로 $' + p + '$만큼 평행이동한 그래프의 식을 고르세요.';
        const solution = '$y=' + origExpr + '$의 그래프를 $y$축의 방향으로 $' + p + '$만큼 평행이동하면 $y=' + origExpr + H.sign(p) + '$, 즉 ' + correct + '이다.';
        return { question, choices: ch.choices, answer: ch.answer, solution };
      }
    }
  });

  return {
    unit: 'm2_linfunc',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h3linfunca01", "h3linfunca02"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
    id: 'h3linfuncb01',
    gen(R) {
      const ad = R.pick([1, 2, 3, 4]);
      const an = ad === 1
        ? R.nz(-4, 4)
        : (R.int(0, 1) ? 1 : -1) * (ad === 4 ? R.pick([1, 3]) : R.int(1, ad - 1));
      const mult = R.nz(-4, 4);
      const b = Math.abs(an) * mult;
      const xInt = (-b * ad) / an;
      const yInt = b;
      const eq = 'y=' + H.poly([[[an, ad], 'x'], [b, '']]);
      const xmin = Math.min(-3, xInt - 2);
      const xmax = Math.max(3, xInt + 2);
      const ymin = Math.min(-3, yInt - 2);
      const ymax = Math.max(3, yInt + 2);
      const mode = R.int(0, 2);
      const askExpr = mode === 0 ? 'a+b' : mode === 1 ? 'b-a' : 'a-b';
      const ans = mode === 0 ? xInt + yInt : mode === 1 ? yInt - xInt : xInt - yInt;
      const calcTex = mode === 0
        ? `${xInt}+${H.par(yInt)}`
        : mode === 1
          ? `${yInt}-${H.par(xInt)}`
          : `${xInt}-${H.par(yInt)}`;
      return {
        question: `일차함수 $${eq}$의 그래프가 다음 그림과 같을 때, ${H.m(askExpr, '의')} 값을 구하세요.`,
        figure: {
          tool: 'drawCoordPlaneK12',
          input: {
            xRange: [xmin, xmax],
            yRange: [ymin, ymax],
            axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
            lines: [{ m: an / ad, b: yInt }],
            ticks: {
              x: [{ val: xInt, label: 'a' }],
              y: [{ val: yInt, label: 'b' }]
            }
          }
        },
        answer: ans,
        solution: `주어진 그래프에서 $a$는 $x$절편, $b$는 $y$절편이다. $${eq}$에 $y=0$을 대입하면 $x=${xInt}$이므로 $a=${xInt}$이고, $x=0$을 대입하면 $y=${yInt}$이므로 $b=${yInt}$이다. 따라서 $${askExpr}=${calcTex}=${ans}$이다.`
      };
    }
  });


  ;

  return {
    unit: 'm2_linfunc',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h3linfuncb01"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  ;

  ;

  ;

  ;

  ;

  T.push({
    id: 'x14m2linfunc07',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const pos = R.pick([true, false]);
        const cond = R.pick(
          pos
            ? ['$x$의 값이 증가할 때 $y$의 값도 증가하는', '그래프가 오른쪽 위로 향하는']
            : ['$x$의 값이 증가할 때 $y$의 값은 감소하는', '그래프가 오른쪽 아래로 향하는']
        );
        const mkEq = (s) => {
          const n = R.int(1, 6) * s;
          const d = R.int(1, 4);
          const b = R.int(-6, 6);
          return `$y=${H.poly([[[n, d], 'x'], [b, '']])}$`;
        };
        const targetS = pos ? 1 : -1;
        const corr = mkEq(targetS);
        const w = [];
        while (w.length < 7) {
          const eq = mkEq(-targetS);
          if (!w.includes(eq)) w.push(eq);
        }
        const ch = H.choices(R, corr, w);
        const question = `다음 중 ${cond} 일차함수를 고르세요.`;
        const solution = `${cond} 일차함수의 그래프는 기울기가 $${pos ? '0' : '0'}$보다 ${pos ? '커야' : '작아야'} 한다. 따라서 조건을 만족시키는 일차함수는 ${corr}이다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution };
      } else if (mode === 1) {
        const pos = R.pick([true, false]);
        const cond = R.pick(
          pos
            ? ['$x$의 값이 증가할 때 $y$의 값도 증가하는', '그래프가 오른쪽 위로 향하는']
            : ['$x$의 값이 증가할 때 $y$의 값은 감소하는', '그래프가 오른쪽 아래로 향하는']
        );
        const cnt = R.int(1, 4);
        const signs = R.shuffle([1, 1, 1, 1, 1].map((_, i) => (i < cnt ? (pos ? 1 : -1) : (pos ? -1 : 1))));
        const tags = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
        const items = [];
        const matched = [];
        const used = new Set();
        for (let i = 0; i < 5; i++) {
          let eq = '';
          for (let t = 0; t < 20; t++) {
            const n = R.int(1, 7) * signs[i];
            const d = R.int(1, 4);
            const b = R.int(-7, 7);
            eq = `y=${H.poly([[[n, d], 'x'], [b, '']])}`;
            if (!used.has(eq)) { used.add(eq); break; }
          }
          items.push(`${tags[i]}. $${eq}$`);
          if (signs[i] === (pos ? 1 : -1)) matched.push(tags[i]);
        }
        const question = `다음 보기 중 ${cond} 일차함수는 모두 몇 개인지 구하세요.\n${items.join('\n')}`;
        const solution = `${cond} 일차함수는 기울기가 ${pos ? '양수' : '음수'}인 것이므로 ${matched.join(', ')}의 $${cnt}$개이다.`;
        return { question, answer: cnt, solution };
      } else {
        const pos = R.pick([true, false]);
        const slopes = pos
          ? R.sample([-3, -2, -1, -0.5], 4).concat([R.pick([0.5, 1, 2, 3])])
          : R.sample([0.5, 1, 2, 3], 4).concat([R.pick([-3, -2, -1, -0.5])]);
        const names = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
        const order = R.shuffle([0, 1, 2, 3, 4]);
        const lines = [];
        let ansIdx = 0;
        for (let i = 0; i < 5; i++) {
          const m = slopes[order[i]];
          lines.push({ m: m, b: 0, label: names[i] });
          if ((pos && m > 0) || (!pos && m < 0)) ansIdx = i;
        }
        const figure = {
          tool: 'drawCoordPlaneK20A',
          input: {
            xRange: [-4, 4],
            yRange: [-4, 4],
            axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
            lines: lines
          }
        };
        const cond = pos ? '$x$의 값이 증가할 때 $y$의 값도 증가하는' : '$x$의 값이 증가할 때 $y$의 값은 감소하는';
        const question = `다음 그림의 일차함수의 그래프 ㄱ~ㅁ 중에서 ${cond} 그래프를 고르세요.`;
        const solution = `${cond} 일차함수의 그래프는 오른쪽 ${pos ? '위' : '아래'}로 향하는 직선이므로 ${names[ansIdx]}이다.`;
        return { question, figure, choices: names, answer: ansIdx + 1, solution };
      }
    }
  });

  T.push({
    id: 'x14m2linfunc08',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const m = R.nz(-4, 4);
        const p = R.nz(-3, 3);
        let q = R.nz(-4, 4);
        if (q === m * p) q += (q >= 0 ? 1 : -1);
        const k = R.nz(-5, 5);
        const b = (q - m * p) * k;
        const eq = 'y=' + H.poly([[m, 'x'], [b, '']]);
        const px = H.poly([[p, 'k']]);
        const py = H.poly([[q, 'k']]);
        const question = `점 $P(${px}, ${py})$가 일차함수 $${eq}$의 그래프 위에 있을 때, 상수 $k$의 값을 구하세요.`;
        const solution = `점 $P(${px}, ${py})$가 일차함수 $${eq}$의 그래프 위에 있으므로 $x=${px}$, $y=${py}$를 대입하면 $${py}=${m} \\times ${H.par(px)}${H.sign(b)}$이다. 정리하면 $${q - m * p}k=${b}$이므로 $k=${k}$이다.`;
        return { question, answer: k, solution };
      } else if (mode === 1) {
        const d = R.int(2, 4);
        const m = R.nz(-4, 4);
        let c = R.nz(-3, 3);
        if (c * d === m) c += 1;
        const t = R.nz(-3, 3);
        const a = d * t;
        const e = R.int(-5, 5);
        const yv = c * a + e;
        const b = yv - m * t;
        const eq = 'y=' + H.poly([[m, 'x'], [b, '']]);
        const py = H.poly([[c, 'a'], [e, '']]);
        const question = `점 $P\\left(\\frac{a}{${d}}, ${py}\\right)$가 일차함수 $${eq}$의 그래프 위에 있을 때, 상수 $a$의 값을 구하세요.`;
        const solution = `일차함수 $${eq}$에 $x=\\frac{a}{${d}}$, $y=${py}$를 대입하면 $${py}=${m} \\times \\frac{a}{${d}}${b === 0 ? '' : H.sign(b)}$이다. 양변에 $${d}$를 곱하여 정리하면 $${(c * d - m)}a=${(b - e) * d}$이므로 $a=${a}$이다.`;
        return { question, answer: a, solution };
      } else {
        const d = R.int(2, 3);
        const m = R.nz(-3, 3);
        const p = R.nz(-2, 2);
        const q = R.nz(-4, 4);
        if (1 - d * m * p === 0) return this.gen(R);
        const t = R.nz(-3, 3);
        const a = d * t;
        const xv = p * a + q;
        const yv = t;
        const b = yv - m * xv;
        const eq = 'y=' + H.poly([[m, 'x'], [b, '']]);
        const px = H.poly([[p, 'a'], [q, '']]);
        const ans = xv + yv;
        const question = `점 $P\\left(${px}, \\frac{a}{${d}}\\right)$가 직선 $${eq}$ 위에 있을 때, 점 $P$의 $x$좌표와 $y$좌표의 합을 구하세요.`;
        const solution = `직선 $${eq}$에 점 $P$의 좌표를 대입하면 $\\frac{a}{${d}}=${m}(${px})${b === 0 ? '' : H.sign(b)}$에서 $a=${a}$이다. 따라서 점 $P$의 좌표는 $(${xv}, ${yv})$이므로 $x$좌표와 $y$좌표의 합은 $${xv}+${H.par(yv)}=${ans}$이다.`;
        return { question, answer: ans, solution };
      }
    }
  });

  return {
    unit: 'm2_linfunc',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["x14m2linfunc07","x14m2linfunc08"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

