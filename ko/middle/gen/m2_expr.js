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
    id: 'm2exprc01',
    gen(R) {
      const st = R.int(1, 3);
      if (st === 1) {
        const v = R.pick(['x', 'y', 'a', 'b']);
        const c1 = R.pick([1, 2, 3, -1, -2]), c2 = R.nz(-9, 9), m = R.nz(-6, -2);
        const p = H.poly([[c1, v + '^{2}'], [c2, v]]), mono = H.poly([[m, v]]);
        const expr = `\\left(${p}\\right) \\times \\left(${mono}\\right)`;
        const ans = '$' + H.poly([[c1 * m, v + '^{3}'], [c2 * m, v + '^{2}']]) + '$';
        const w = [
          '$' + H.poly([[-c1 * m, v + '^{3}'], [c2 * m, v + '^{2}']]) + '$',
          '$' + H.poly([[c1 * m, v + '^{3}'], [-c2 * m, v + '^{2}']]) + '$',
          '$' + H.poly([[c1 * m, v + '^{2}'], [c2 * m, v]]) + '$',
          '$' + H.poly([[c1 * m, v + '^{3}'], [c2, v]]) + '$',
          '$' + H.poly([[-c1 * m, v + '^{3}'], [-c2 * m, v + '^{2}']]) + '$'
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `${H.m(expr, '을를')} 간단히 한 식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `분배법칙을 이용하여 전개하면 $${expr} = ${ans.slice(1, -1)}$이다.`
        };
      }
      if (st === 2) {
        const v = R.pick(['a', 'b', 'x', 'y']);
        const m = R.nz(2, 7) * R.pick([1, -1]), c1 = R.nz(2, 8), c2 = R.nz(-9, 9);
        const mono = H.poly([[m, v]]), p = H.poly([[c1, v], [c2, '']]);
        const expr = `${mono}\\left(${p}\\right)`;
        const ans = '$' + H.poly([[m * c1, v + '^{2}'], [m * c2, v]]) + '$';
        const w = [
          '$' + H.poly([[m * c1, v + '^{2}'], [-m * c2, v]]) + '$',
          '$' + H.poly([[m * c1, v + '^{2}'], [c2, '']]) + '$',
          '$' + H.poly([[-m * c1, v + '^{2}'], [m * c2, v]]) + '$',
          '$' + H.poly([[m * c1, v], [m * c2, '']]) + '$',
          '$' + H.poly([[m + c1, v + '^{2}'], [m * c2, v]]) + '$'
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `${H.m(expr, '을를')} 전개한 식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `분배법칙을 이용하여 전개하면 $${expr} = ${ans.slice(1, -1)}$이다.`
        };
      }
      const [v1, v2] = R.pick([['a', 'b'], ['x', 'y']]);
      const m = R.nz(2, 8) * R.pick([1, -1]), c1 = R.nz(2, 7), c2 = R.nz(-8, 8);
      const mono = H.poly([[m, v1]]), p = H.poly([[c1, v1], [c2, v2]]);
      const expr = `${mono}\\left(${p}\\right)`;
      const ans = '$' + H.poly([[m * c1, v1 + '^{2}'], [m * c2, v1 + v2]]) + '$';
      const w = [
        '$' + H.poly([[m * c1, v1 + '^{2}'], [-m * c2, v1 + v2]]) + '$',
        '$' + H.poly([[m * c1, v1 + '^{2}'], [c2, v2]]) + '$',
        '$' + H.poly([[m * c1, v1 + '^{2}'], [m * c2, v2 + '^{2}']]) + '$',
        '$' + H.poly([[-m * c1, v1 + '^{2}'], [-m * c2, v1 + v2]]) + '$',
        '$' + H.poly([[m + c1, v1 + '^{2}'], [m * c2, v1 + v2]]) + '$'
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `${H.m(expr, '을를')} 전개한 식을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `분배법칙을 이용하여 전개하면 $${expr} = ${ans.slice(1, -1)}$이다.`
      };
    }
  });

  T.push({
    id: 'm2exprc02',
    gen(R) {
      const st = R.int(1, 3);
      if (st === 1) {
        const m = R.nz(2, 6) * R.pick([1, -1]), c1 = R.nz(2, 7), c2 = R.nz(-7, -2), c3 = R.nz(-6, 6);
        const mono = H.poly([[m, 'x']]), p = H.poly([[c1, 'x'], [c2, 'y'], [c3, '']]);
        const expr = `${mono}\\left(${p}\\right)`;
        const ans = '$' + H.poly([[m * c1, 'x^{2}'], [m * c2, 'xy'], [m * c3, 'x']]) + '$';
        const w = [
          '$' + H.poly([[m * c1, 'x^{2}'], [-m * c2, 'xy'], [m * c3, 'x']]) + '$',
          '$' + H.poly([[m * c1, 'x^{2}'], [m * c2, 'xy'], [c3, '']]) + '$',
          '$' + H.poly([[m * c1, 'x^{2}'], [m * c2, 'xy'], [-m * c3, 'x']]) + '$',
          '$' + H.poly([[m * c1, 'x^{2}'], [m * c2, 'y'], [m * c3, 'x']]) + '$',
          '$' + H.poly([[-m * c1, 'x^{2}'], [-m * c2, 'xy'], [-m * c3, 'x']]) + '$'
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `${H.m(expr, '을를')} 간단히 한 식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `분배법칙을 이용하여 각 항에 $${mono}$${H.josa(mono, '을를')} 곱하면 $${ans.slice(1, -1)}$이다.`
        };
      }
      if (st === 2) {
        const d = R.pick([2, 3, 4, 5, 6]);
        const k1 = R.nz(1, 5), k2 = R.nz(1, 5) * R.pick([1, -1]), k3 = R.nz(-5, -1);
        const c1 = d * k1, c2 = d * k2, c3 = d * k3;
        const p = H.poly([[c1, 'a'], [c2, 'b'], [c3, 'ab']]);
        const expr = `\\left(${p}\\right) \\times \\left(-\\frac{b}{${d}}\\right)`;
        const ans = '$' + H.poly([[-k1, 'ab'], [-k2, 'b^{2}'], [-k3, 'ab^{2}']]) + '$';
        const w = [
          '$' + H.poly([[k1, 'ab'], [k2, 'b^{2}'], [k3, 'ab^{2}']]) + '$',
          '$' + H.poly([[-k1, 'ab'], [-k2, 'b^{2}'], [k3, 'ab^{2}']]) + '$',
          '$' + H.poly([[-k1, 'ab'], [k2, 'b^{2}'], [-k3, 'ab^{2}']]) + '$',
          '$' + H.poly([[-k1, 'a'], [-k2, 'b'], [-k3, 'ab']]) + '$',
          '$' + H.poly([[k1, 'ab'], [-k2, 'b^{2}'], [-k3, 'ab^{2}']]) + '$'
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `${H.m(expr, '을를')} 간단히 한 식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `분배법칙을 이용하여 각 항에 $-\\frac{b}{${d}}$${H.josa('b', '을를')} 곱하면 $${ans.slice(1, -1)}$이다.`
        };
      }
      const d = R.pick([2, 3, 4, 5]);
      const n = R.pick([1, 2, 3, 4, 5, 7].filter(x => H.gcd(x, d) === 1));
      const k1 = R.nz(1, 4), k2 = R.nz(-4, -1), c3 = R.pick([1, 2, 3, 4, 5, 7].filter(x => H.gcd(x, d) === 1)) * R.pick([1, -1]);
      const c1 = d * k1, c2 = d * k2;
      const p = H.poly([[c1, 'x'], [c2, 'y'], [c3, '']]);
      const expr = `\\frac{${n}}{${d}}x \\times \\left(${p}\\right)`;
      const ans = '$' + H.poly([[n * k1, 'x^{2}'], [n * k2, 'xy'], [[n * c3, d], 'x']]) + '$';
      const w = [
        '$' + H.poly([[n * k1, 'x^{2}'], [-n * k2, 'xy'], [[n * c3, d], 'x']]) + '$',
        '$' + H.poly([[n * k1, 'x^{2}'], [n * k2, 'xy'], [[-n * c3, d], 'x']]) + '$',
        '$' + H.poly([[n * k1, 'x^{2}'], [n * k2, 'xy'], [c3, '']]) + '$',
        '$' + H.poly([[k1, 'x^{2}'], [k2, 'xy'], [[c3, d], 'x']]) + '$',
        '$' + H.poly([[n * k1, 'x^{2}'], [n * k2, 'y'], [[n * c3, d], 'x']]) + '$'
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `${H.m(expr, '을를')} 간단히 한 식을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `분배법칙을 이용하여 전개하면 $${expr} = ${ans.slice(1, -1)}$이다.`
      };
    }
  });

  T.push({
    id: 'm2exprc03',
    gen(R) {
      const st = R.int(1, 4);
      if (st === 1) {
        const v = R.pick(['a', 'x', 'y']);
        const d = R.pick([2, 3, 4, 5]), n = R.pick([1, 2, 3, 4].filter(x => H.gcd(x, d) === 1)) * R.pick([1, -1]);
        const q1 = R.nz(1, 5) * d, q2 = R.nz(-5, -1) * d;
        const c1 = q1 * n / d, c2 = q2 * n / d;
        const p = H.poly([[q1 * Math.abs(n), v + '^{2}'], [q2 * Math.abs(n), v]]);
        const div = (n < 0 ? `\\left(${H.frac(n, d)}${v}\\right)` : `${H.frac(n, d)}${v}`);
        const expr = `\\left(${p}\\right) \\div ${div}`;
        const a1 = (n < 0 ? -1 : 1) * q1 * d, a2 = (n < 0 ? -1 : 1) * q2 * d;
        const ans = '$' + H.poly([[a1, v], [a2, '']]) + '$';
        const w = [
          '$' + H.poly([[-a1, v], [-a2, '']]) + '$',
          '$' + H.poly([[a1, v], [-a2, '']]) + '$',
          '$' + H.poly([[a1, v + '^{2}'], [a2, v]]) + '$',
          '$' + H.poly([[q1, v], [q2, '']]) + '$',
          '$' + H.poly([[-a1, v], [a2, '']]) + '$'
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `${H.m(expr, '을를')} 간단히 한 식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `역수의 곱셈으로 바꾸어 계산하면 $\\left(${p}\\right) \\times \\left(${H.frac(d, n)}${v}^{-1}\\right)$에서 $${ans.slice(1, -1)}$이다.`
        };
      }
      if (st === 2) {
        const [v1, v2] = R.pick([['x', 'y'], ['a', 'b']]);
        const m = R.nz(2, 7) * R.pick([1, -1]), q1 = R.nz(-6, 6), q2 = R.nz(-6, 6);
        const c1 = m * q1, c2 = m * q2;
        const p = H.poly([[c1, v1 + '^{2}' + v2], [c2, v1 + v2 + '^{2}']]);
        const mono = H.poly([[m, v1 + v2]]);
        const div = m < 0 ? `\\left(${mono}\\right)` : mono;
        const expr = `\\left(${p}\\right) \\div ${div}`;
        const ans = '$' + H.poly([[q1, v1], [q2, v2]]) + '$';
        const w = [
          '$' + H.poly([[-q1, v1], [-q2, v2]]) + '$',
          '$' + H.poly([[q1, v1], [-q2, v2]]) + '$',
          '$' + H.poly([[-q1, v1], [q2, v2]]) + '$',
          '$' + H.poly([[q1, v1 + '^{2}'], [q2, v2 + '^{2}']]) + '$',
          '$' + H.poly([[q1, v1 + v2], [q2, '']]) + '$'
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `${H.m(expr, '을를')} 간단히 한 식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `각 항을 $${mono}$${H.josa(mono, '으로')} 나누면 $${ans.slice(1, -1)}$이다.`
        };
      }
      if (st === 3) {
        const m = R.nz(-8, -2), q1 = R.nz(-6, 6), q2 = R.nz(-6, 6);
        const c1 = m * q1, c2 = m * q2;
        const p = H.poly([[c1, 'x^{2}y'], [c2, 'xy']]);
        const mono = H.poly([[m, 'y']]);
        const expr = `\\left(${p}\\right) \\div \\left(${mono}\\right)`;
        const ans = '$' + H.poly([[q1, 'x^{2}'], [q2, 'x']]) + '$';
        const w = [
          '$' + H.poly([[-q1, 'x^{2}'], [-q2, 'x']]) + '$',
          '$' + H.poly([[q1, 'x^{2}'], [-q2, 'x']]) + '$',
          '$' + H.poly([[-q1, 'x^{2}'], [q2, 'x']]) + '$',
          '$' + H.poly([[q1, 'x'], [q2, '']]) + '$',
          '$' + H.poly([[q1, 'x^{2}y'], [q2, 'xy']]) + '$'
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `${H.m(expr, '을를')} 간단히 한 식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `각 항을 $${mono}$${H.josa(mono, '으로')} 나누면 $${ans.slice(1, -1)}$이다.`
        };
      }
      const d = R.pick([2, 3, 4, 5]), n = R.pick([1, 2, 3, 4].filter(x => H.gcd(x, d) === 1));
      const k1 = R.nz(1, 5), k2 = R.nz(-5, -1), k3 = R.nz(-5, 5);
      const c1 = n * k1, c2 = n * k2, c3 = n * k3;
      const a1 = d * k1, a2 = d * k2, a3 = d * k3;
      const p = H.poly([[c1, 'x^{2}y'], [c2, 'xy^{2}'], [c3, 'xy']]);
      const expr = `\\left(${p}\\right) \\div \\frac{${n}}{${d}}xy`;
      const ans = '$' + H.poly([[a1, 'x'], [a2, 'y'], [a3, '']]) + '$';
      const w = [
        '$' + H.poly([[a1, 'x'], [-a2, 'y'], [a3, '']]) + '$',
        '$' + H.poly([[a1, 'x'], [a2, 'y'], [-a3, '']]) + '$',
        '$' + H.poly([[k1, 'x'], [k2, 'y'], [k3, '']]) + '$',
        '$' + H.poly([[-a1, 'x'], [-a2, 'y'], [-a3, '']]) + '$',
        '$' + H.poly([[a1, 'x^{2}'], [a2, 'y^{2}'], [a3, 'xy']]) + '$'
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `${H.m(expr, '을를')} 간단히 한 식을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `나눗셈을 역수의 곱셈으로 바꾸어 $\\left(${p}\\right) \\times \\frac{${d}}{${n}xy}$${H.josa('y', '을를')} 계산하면 $${ans.slice(1, -1)}$이다.`
      };
    }
  });

  ;

  ;

  ;

  ;

  ;

  T.push({
    id: 'm2exprc08',
    gen(R) {
      const a = R.nz(-5, 5), b = R.nz(-6, 6);
      const c = R.nz(-6, 6), d = R.nz(-5, -1), e = R.nz(-8, 8);
      if (c + d * a === 0 || d * b + e === 0) return this.gen(R);
      const yexpr = H.poly([[a, 'x'], [b, '']]);
      const target = H.poly([[c, 'x'], [d, 'y'], [e, '']]);
      const rx = c + d * a, rc = d * b + e;
      const ans = '$' + H.poly([[rx, 'x'], [rc, '']]) + '$';
      const w = [
        '$' + H.poly([[c - d * a, 'x'], [rc, '']]) + '$',
        '$' + H.poly([[rx, 'x'], [e - d * b, '']]) + '$',
        '$' + H.poly([[c - d * a, 'x'], [e - d * b, '']]) + '$',
        '$' + H.poly([[rx, 'x'], [b + e, '']]) + '$',
        '$' + H.poly([[-rx, 'x'], [-rc, '']]) + '$'
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `$y=${yexpr}$일 때, ${H.m(target, '을를')} $x$에 대한 식으로 나타낸 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$y=${yexpr}$${H.josa(yexpr, '을를')} 주어진 식의 $y$에 대입하면 $${H.poly([[c, 'x']])} ${H.sign(d)}\\left(${yexpr}\\right) ${H.sign(e)} = ${ans.slice(1, -1)}$이다.`
      };
    }
  });

  T.push({
    id: 'm2exprc09',
    gen(R) {
      const st = R.int(1, 3);
      if (st === 1) {
        const a1 = R.nz(-6, 6), b1 = R.nz(-6, 6), a2 = R.nz(-6, 6), b2 = R.nz(-6, 6);
        const s = R.pick([1, -1]);
        if (a1 + s * a2 === 0 || b1 + s * b2 === 0) return this.gen(R);
        const p1 = H.poly([[a1, 'a'], [b1, 'b']]), p2 = H.poly([[a2, 'a'], [b2, 'b']]);
        const target = s === 1 ? 'x+y' : 'x-y';
        const ra = a1 + s * a2, rb = b1 + s * b2;
        const ans = '$' + H.poly([[ra, 'a'], [rb, 'b']]) + '$';
        const w = [
          '$' + H.poly([[a1 - s * a2, 'a'], [b1 - s * b2, 'b']]) + '$',
          '$' + H.poly([[ra, 'a'], [b1 - s * b2, 'b']]) + '$',
          '$' + H.poly([[a1 - s * a2, 'a'], [rb, 'b']]) + '$',
          '$' + H.poly([[-ra, 'a'], [-rb, 'b']]) + '$',
          '$' + H.poly([[ra + 1, 'a'], [rb - 1, 'b']]) + '$'
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `$x=${p1}$, $y=${p2}$일 때, ${H.m(target, '을를')} $a$, $b$에 대한 식으로 나타낸 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$x$와 $y$에 주어진 식을 대입하면 $\\left(${p1}\\right) ${s === 1 ? '+' : '-'} \\left(${p2}\\right) = ${ans.slice(1, -1)}$이다.`
        };
      }
      if (st === 2) {
        const [v1, v2] = R.pick([['x', 'y'], ['a', 'b']]);
        const a1 = R.nz(-5, 5), b1 = R.nz(-5, 5), a2 = R.nz(-5, 5), b2 = R.nz(-5, 5);
        const m1 = R.nz(2, 4), m2 = R.pick([-3, -2, -1, 1, 2, 3]);
        const r1 = m1 * a1 + m2 * a2, r2 = m1 * b1 + m2 * b2;
        if (r1 === 0 || r2 === 0) return this.gen(R);
        const pA = H.poly([[a1, v1], [b1, v2]]), pB = H.poly([[a2, v1], [b2, v2]]);
        const target = H.poly([[m1, 'A'], [m2, 'B']]);
        const ans = '$' + H.poly([[r1, v1], [r2, v2]]) + '$';
        const w = [
          '$' + H.poly([[m1 * a1 - m2 * a2, v1], [m1 * b1 - m2 * b2, v2]]) + '$',
          '$' + H.poly([[r1, v1], [m1 * b1 - m2 * b2, v2]]) + '$',
          '$' + H.poly([[m1 * a1 - m2 * a2, v1], [r2, v2]]) + '$',
          '$' + H.poly([[-r1, v1], [-r2, v2]]) + '$',
          '$' + H.poly([[a1 + a2, v1], [b1 + b2, v2]]) + '$'
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `$A=${pA}$, $B=${pB}$일 때, ${H.m(target, '을를')} $${v1}$, $${v2}$에 대한 식으로 나타낸 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$A$, $B$에 주어진 식을 대입하여 정리하면 $${m1}\\left(${pA}\\right) ${H.sign(H.poly([[m2, '']]))}\\left(${pB}\\right) = ${ans.slice(1, -1)}$이다.`
        };
      }
      const a1 = R.nz(-5, 5), b1 = R.nz(-5, 5), a2 = R.nz(-5, 5), b2 = R.nz(-5, 5);
      const k1 = R.nz(1, 3), k2 = R.nz(2, 4);
      const mA = k1 + 1, mB = -1 - k2;
      const r1 = mA * a1 + mB * a2, r2 = mA * b1 + mB * b2;
      if (r1 === 0 || r2 === 0) return this.gen(R);
      const pA = H.poly([[a1, 'x'], [b1, 'y']]), pB = H.poly([[a2, 'x'], [b2, 'y']]);
      const target = `${H.poly([[k1, 'A'], [-1, 'B']])} - \\left(${k2}B - A\\right)`;
      const simpAB = H.poly([[mA, 'A'], [mB, 'B']]);
      const ans = '$' + H.poly([[r1, 'x'], [r2, 'y']]) + '$';
      const w = [
        '$' + H.poly([[(k1 - 1) * a1 + (k2 - 1) * a2, 'x'], [(k1 - 1) * b1 + (k2 - 1) * b2, 'y']]) + '$',
        '$' + H.poly([[r1, 'x'], [mA * b1 - mB * b2, 'y']]) + '$',
        '$' + H.poly([[mA * a1 - mB * a2, 'x'], [r2, 'y']]) + '$',
        '$' + H.poly([[-r1, 'x'], [-r2, 'y']]) + '$',
        '$' + H.poly([[r1 + a1, 'x'], [r2 + b2, 'y']]) + '$'
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `$A=${pA}$, $B=${pB}$일 때, ${H.m(target, '을를')} $x$, $y$에 대한 식으로 나타낸 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `주어진 식을 먼저 정리하면 $${simpAB}$이다. 여기에 $A$, $B$를 대입하여 계산하면 $${ans.slice(1, -1)}$이다.`
      };
    }
  });

  return {
    unit: 'm2_expr',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2exprc01","m2exprc02","m2exprc03","m2exprc08","m2exprc09"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  function mono(c, vars) {
    let n = Array.isArray(c) ? c[0] : c;
    let d = Array.isArray(c) ? c[1] : 1;
    if (n === 0) return '0';
    if (d < 0) { n = -n; d = -d; }
    const g = H.gcd(n, d) || 1;
    n /= g; d /= g;
    const sign = n < 0 ? '-' : '';
    const an = Math.abs(n);
    let numVars = '', denVars = '';
    for (const [v, e] of vars) {
      if (e > 0) numVars += v + (e === 1 ? '' : `^{${e}}`);
      else if (e < 0) denVars += v + (e === -1 ? '' : `^{${-e}}`);
    }
    if (d === 1 && !denVars) {
      if (!numVars) return sign + String(an);
      return sign + (an === 1 ? '' : String(an)) + numVars;
    }
    const numStr = !numVars ? String(an) : (an === 1 ? '' : String(an)) + numVars;
    const denStr = !denVars ? String(d) : (d === 1 ? '' : String(d)) + denVars;
    return `${sign}\\frac{${numStr}}{${denStr}}`;
  }

  T.push({
    id: 'c1m2expr01',
    gen(R) {
      const v = R.pick(['a', 'x', 'y']);
      const mode = R.int(1, 3);
      let lhs = '', k = 0;
      if (mode === 1) {
        const e1 = R.int(2, 9), e2 = R.int(2, 9), e3 = R.int(2, 6);
        lhs = `${v}^{${e1}} \\times ${v}^{${e2}} \\times ${v}^{${e3}}`;
        k = e1 + e2 + e3;
      } else if (mode === 2) {
        const a = R.int(2, 5), b = R.int(2, 4), c = R.int(2, 5), d = R.int(2, 4);
        lhs = `\\left(${v}^{${a}}\\right)^{${b}} \\times \\left(${v}^{${c}}\\right)^{${d}}`;
        k = a * b + c * d;
      } else {
        const a = R.int(3, 6), b = R.int(2, 4), c = R.int(2, a * b - 2);
        const d = R.int(2, 7);
        lhs = `\\left(${v}^{${a}}\\right)^{${b}} \\div ${v}^{${c}} \\times ${v}^{${d}}`;
        k = a * b - c + d;
      }
      return {
        question: `다음 등식을 만족시키는 자연수 $k$의 값을 구하세요.\n$${lhs} = ${v}^k$`,
        answer: k,
        solution: `지수법칙에 의하여 좌변을 정리하면 $${v}^{${k}}$이므로 $k = ${k}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m2expr02',
    gen(R) {
      const [v1, v2] = R.pick([['a', 'b'], ['x', 'y']]);
      const mode = R.int(1, 2);
      let expr = '', ans = '', w = [];
      if (mode === 1) {
        const c = R.pick([-4, -3, -2, 2, 3, 4, 5]);
        const e1 = R.int(1, 5), e2 = R.int(1, 5), m = R.pick([2, 3]);
        const inner = mono(c, [[v1, e1], [v2, e2]]);
        expr = `\\left(${inner}\\right)^{${m}}`;
        const rc = Math.pow(c, m);
        ans = `$${mono(rc, [[v1, e1 * m], [v2, e2 * m]])}$`;
        w = [
          `$${mono(-rc, [[v1, e1 * m], [v2, e2 * m]])}$`,
          `$${mono(c * m, [[v1, e1 * m], [v2, e2 * m]])}$`,
          `$${mono(rc, [[v1, e1 + m], [v2, e2 + m]])}$`,
          `$${mono(c, [[v1, e1 * m], [v2, e2 * m]])}$`,
          `$${mono(rc, [[v1, e1 * m], [v2, e2]])}$`
        ];
      } else {
        const c = R.pick([2, 3, 4, 5]);
        const sgn = R.pick([1, -1]);
        const e1 = R.int(1, 4), e2 = R.int(1, 4), m = R.pick([2, 3]);
        const inner = mono([sgn, c], [[v1, e1], [v2, -e2]]);
        expr = `\\left(${inner}\\right)^{${m}}`;
        const rc = Math.pow(c, m);
        const rs = Math.pow(sgn, m);
        ans = `$${mono([rs, rc], [[v1, e1 * m], [v2, -e2 * m]])}$`;
        w = [
          `$${mono([-rs, rc], [[v1, e1 * m], [v2, -e2 * m]])}$`,
          `$${mono([rs, c * m], [[v1, e1 * m], [v2, -e2 * m]])}$`,
          `$${mono([rs, rc], [[v1, e1 + m], [v2, -(e2 + m)]])}$`,
          `$${mono([rs, c], [[v1, e1 * m], [v2, -e2 * m]])}$`,
          `$${mono([rs, rc], [[v1, e2 * m], [v2, -e1 * m]])}$`
        ];
      }
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 간단히 한 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${expr} =$ ${ans}이다.`
      };
    }
  });

  T.push({
    id: 'c1m2expr03',
    gen(R) {
      const [v1, v2] = R.pick([['a', 'b'], ['x', 'y']]);
      const c2 = R.nz(-5, 5), c3 = R.nz(-4, 4);
      const q = R.nz(-4, 4);
      const c1 = c2 * q;
      const a1 = R.int(2, 5), b1 = R.int(2, 5);
      const a2 = R.int(1, a1 - 1), b2 = R.int(1, b1 - 1);
      const a3 = R.int(1, 3), b3 = R.int(1, 3);
      const t1 = mono(c1, [[v1, a1], [v2, b1]]);
      const t2 = H.par(mono(c2, [[v1, a2], [v2, b2]]));
      const t3 = H.par(mono(c3, [[v1, a3], [v2, b3]]));
      const mode = R.int(1, 2);
      const expr = mode === 1 ? `${t1} \\div ${t2} \\times ${t3}` : `${t1} \\times ${t3} \\div ${t2}`;
      const rc = q * c3;
      const ra = a1 - a2 + a3, rb = b1 - b2 + b3;
      const ans = `$${mono(rc, [[v1, ra], [v2, rb]])}$`;
      const w = [
        `$${mono(-rc, [[v1, ra], [v2, rb]])}$`,
        `$${mono(rc, [[v1, ra + 1], [v2, rb]])}$`,
        `$${mono(rc, [[v1, ra], [v2, rb + 1]])}$`,
        `$${mono(q, [[v1, ra], [v2, rb]])}$`,
        `$${mono(rc, [[v1, a1 + a2 + a3], [v2, b1 + b2 + b3]])}$`,
        `$${mono(-rc, [[v1, ra + 1], [v2, rb + 1]])}$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 간단히 한 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `계수는 계수끼리, 문자는 문자끼리 계산하면 ${ans}이다.`
      };
    }
  });

  T.push({
    id: 'c1m2expr04',
    gen(R) {
      const [v1, v2] = R.pick([['x', 'y'], ['a', 'b']]);
      const a1 = R.nz(-6, 6), b1 = R.nz(-6, 6), c1 = R.int(-5, 5);
      const a2 = R.nz(-5, 5), b2 = R.nz(-5, 5), c2 = R.int(-5, 5);
      const k1 = R.pick([1, 2, 3]), k2 = R.pick([-3, -2, -1, 2, 3]);
      const ra = k1 * a1 + k2 * a2, rb = k1 * b1 + k2 * b2, rc = k1 * c1 + k2 * c2;
      if (ra === 0 || rb === 0) return this.gen(R);
      const p1 = H.poly([[a1, v1], [b1, v2], [c1, '']]);
      const p2 = H.poly([[a2, v1], [b2, v2], [c2, '']]);
      const k1Str = k1 === 1 ? '' : String(k1);
      const k2Str = k2 === 1 ? '+' : k2 === -1 ? '-' : H.sign(k2);
      const expr = `${k1Str}\\left(${p1}\\right) ${k2Str}\\left(${p2}\\right)`;
      const ans = `$${H.poly([[ra, v1], [rb, v2], [rc, '']])}$`;
      const w = [
        `$${H.poly([[k1 * a1 - k2 * a2, v1], [k1 * b1 - k2 * b2, v2], [rc, '']])}$`,
        `$${H.poly([[ra, v1], [k1 * b1 - k2 * b2, v2], [k1 * c1 - k2 * c2, '']])}$`,
        `$${H.poly([[ra + 2, v1], [rb, v2], [rc, '']])}$`,
        `$${H.poly([[ra, v1], [rb - 2, v2], [rc, '']])}$`,
        `$${H.poly([[-ra, v1], [-rb, v2], [-rc, '']])}$`,
        `$${H.poly([[ra + 1, v1], [rb + 1, v2], [rc, '']])}$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 간단히 한 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `괄호를 풀고 동류항끼리 모아서 계산하면 ${ans}이다.`
      };
    }
  });

  T.push({
    id: 'c1m2expr05',
    gen(R) {
      const v = R.pick(['x', 'a']);
      const a1 = R.nz(-5, 5), b1 = R.nz(-6, 6), c1 = R.nz(-6, 6);
      const a2 = R.nz(-5, 5), b2 = R.nz(-6, 6), c2 = R.nz(-6, 6);
      const k = R.pick([-3, -2, -1, 1, 2]);
      const ra = a1 + k * a2, rb = b1 + k * b2, rc = c1 + k * c2;
      if (ra === 0 || rb === 0) return this.gen(R);
      const p1 = H.poly([[a1, `${v}^2`], [b1, v], [c1, '']]);
      const p2 = H.poly([[a2, `${v}^2`], [b2, v], [c2, '']]);
      const kStr = k === 1 ? '+' : k === -1 ? '-' : H.sign(k);
      const expr = `\\left(${p1}\\right) ${kStr}\\left(${p2}\\right)`;
      const ans = `$${H.poly([[ra, `${v}^2`], [rb, v], [rc, '']])}$`;
      const w = [
        `$${H.poly([[a1 - k * a2, `${v}^2`], [rb, v], [rc, '']])}$`,
        `$${H.poly([[ra, `${v}^2`], [b1 - k * b2, v], [c1 - k * c2, '']])}$`,
        `$${H.poly([[ra + 1, `${v}^2`], [rb, v], [rc, '']])}$`,
        `$${H.poly([[ra, `${v}^2`], [rb - 2, v], [rc, '']])}$`,
        `$${H.poly([[-ra, `${v}^2`], [-rb, v], [-rc, '']])}$`,
        `$${H.poly([[ra, `${v}^2`], [rb, v], [rc + 3, '']])}$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 간단히 한 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `괄호를 풀고 동류항끼리 정리하면 ${ans}이다.`
      };
    }
  });

  T.push({
    id: 'c1m2expr06',
    gen(R) {
      const a1 = R.nz(-6, 6), b1 = R.nz(-6, 6);
      const a2 = R.nz(-5, 5), b2 = R.nz(-5, 5);
      const s1 = R.pick([1, -1]), s2 = R.pick([1, -1]);
      const ra = a1 + s1 * s2 * a2, rb = s1 * (b1 + s2 * b2);
      if (ra === 0 || rb === 0) return this.gen(R);
      const inner = H.poly([[a2, 'x'], [b2, 'y']]);
      const mid = `${H.poly([[b1, 'y']])} ${s2 === 1 ? '+' : '-'} \\left(${inner}\\right)`;
      const expr = `${H.poly([[a1, 'x']])} ${s1 === 1 ? '+' : '-'} \\left\\lbrace ${mid} \\right\\rbrace`;
      const ans = `$${H.poly([[ra, 'x'], [rb, 'y']])}$`;
      const w = [
        `$${H.poly([[a1 - s1 * s2 * a2, 'x'], [rb, 'y']])}$`,
        `$${H.poly([[ra, 'x'], [s1 * (b1 - s2 * b2), 'y']])}$`,
        `$${H.poly([[-ra, 'x'], [-rb, 'y']])}$`,
        `$${H.poly([[ra + 2, 'x'], [rb - 1, 'y']])}$`,
        `$${H.poly([[ra - 1, 'x'], [rb + 2, 'y']])}$`,
        `$${H.poly([[rb, 'x'], [ra, 'y']])}$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 간단히 한 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `소괄호와 중괄호를 차례대로 풀어서 정리하면 ${ans}이다.`
      };
    }
  });

  T.push({
    id: 'c1m2expr07',
    gen(R) {
      const [v1, v2] = R.pick([['x', 'y'], ['a', 'b']]);
      const mode = R.int(1, 2);
      let expr = '', ans = '', w = [];
      if (mode === 1) {
        const m = R.nz(-5, 5);
        const a = R.nz(-5, 5), b = R.nz(-5, 5), c = R.int(-5, 5);
        const p = H.poly([[a, v1], [b, v2], [c, '']]);
        const mTex = mono(m, [[v1, 1]]);
        expr = `${mTex}\\left(${p}\\right)`;
        const ra = m * a, rb = m * b, rc = m * c;
        ans = `$${H.poly([[ra, `${v1}^2`], [rb, `${v1}${v2}`], [rc, v1]])}$`;
        w = [
          `$${H.poly([[ra, `${v1}^2`], [-rb, `${v1}${v2}`], [rc, v1]])}$`,
          `$${H.poly([[ra, v1], [rb, `${v1}${v2}`], [rc, '']])}$`,
          `$${H.poly([[-ra, `${v1}^2`], [-rb, `${v1}${v2}`], [-rc, v1]])}$`,
          `$${H.poly([[ra + m, `${v1}^2`], [rb, `${v1}${v2}`], [rc, v1]])}$`,
          `$${H.poly([[ra, `${v1}^2`], [rb + 1, `${v1}${v2}`], [rc, v1]])}$`
        ];
      } else {
        const d = R.pick([-5, -4, -3, -2, 2, 3, 4, 5]);
        const q1 = R.nz(-5, 5), q2 = R.nz(-5, 5), q3 = R.int(-4, 4);
        const a = d * q1, b = d * q2, c = d * q3;
        const p = H.poly([[a, `${v1}^2${v2}`], [b, `${v1}${v2}^2`], [c, `${v1}${v2}`]]);
        const dTex = H.par(mono(d, [[v1, 1], [v2, 1]]));
        expr = `\\left(${p}\\right) \\div ${dTex}`;
        ans = `$${H.poly([[q1, v1], [q2, v2], [q3, '']])}$`;
        w = [
          `$${H.poly([[-q1, v1], [-q2, v2], [-q3, '']])}$`,
          `$${H.poly([[q1, v1], [-q2, v2], [q3, '']])}$`,
          `$${H.poly([[q1, `${v1}^2`], [q2, `${v2}^2`], [q3, '']])}$`,
          `$${H.poly([[q1 + 1, v1], [q2, v2], [q3, '']])}$`,
          `$${H.poly([[q1, v1], [q2 - 1, v2], [q3, '']])}$`
        ];
      }
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 간단히 한 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `분배법칙을 이용하여 각 항을 계산하면 ${ans}이다.`
      };
    }
  });

  T.push({
    id: 'c1m2expr08',
    gen(R) {
      const m1 = R.nz(-4, 4), a1 = R.nz(-4, 4), b1 = R.nz(-4, 4);
      const d2 = R.pick([-3, -2, 2, 3]), q1 = R.nz(-4, 4), q2 = R.nz(-4, 4);
      const ra = m1 * a1 + q1, rb = m1 * b1 + q2;
      if (ra === 0 || rb === 0) return this.gen(R);
      const p1 = H.poly([[a1, 'x'], [b1, 'y']]);
      const p2 = H.poly([[d2 * q1, 'x^2y'], [d2 * q2, 'xy^2']]);
      const m1Tex = mono(m1, [['x', 1]]);
      const d2Tex = H.par(mono(d2, [['y', 1]]));
      const expr = `${m1Tex}\\left(${p1}\\right) + \\left(${p2}\\right) \\div ${d2Tex}`;
      const ans = `$${H.poly([[ra, 'x^2'], [rb, 'xy']])}$`;
      const w = [
        `$${H.poly([[m1 * a1 - q1, 'x^2'], [m1 * b1 - q2, 'xy']])}$`,
        `$${H.poly([[ra, 'x^2'], [m1 * b1 - q2, 'xy']])}$`,
        `$${H.poly([[-ra, 'x^2'], [-rb, 'xy']])}$`,
        `$${H.poly([[ra + 1, 'x^2'], [rb, 'xy']])}$`,
        `$${H.poly([[ra, 'x^2'], [rb - 2, 'xy']])}$`,
        `$${H.poly([[ra, 'x'], [rb, 'y']])}$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 간단히 한 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `곱셈과 나눗셈을 먼저 계산한 뒤 동류항끼리 정리하면 ${ans}이다.`
      };
    }
  });

  T.push({
    id: 'c1m2expr09',
    gen(R) {
      const xv = R.nz(-4, 4), yv = R.nz(-4, 4);
      const d = R.pick([2, 3, 4]);
      const q1 = R.nz(-4, 4), q2 = R.nz(-4, 4);
      const p = H.poly([[d * q1, 'x^2y'], [d * q2, 'xy^2']]);
      const dTex = mono(d, [['x', 1], ['y', 1]]);
      const expr = `\\left(${p}\\right) \\div ${dTex}`;
      const simp = H.poly([[q1, 'x'], [q2, 'y']]);
      const ans = q1 * xv + q2 * yv;
      return {
        question: `$x = ${xv}$, $y = ${yv}$일 때, 다음 식의 값을 구하세요.\n$${expr}$`,
        answer: ans,
        solution: `주어진 식을 간단히 하면 $${simp}$이므로 $x = ${xv}$, $y = ${yv}$${H.josa(yv, '을를')} 대입하면 $${ans}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m2expr10',
    gen(R) {
      const a1 = R.nz(-4, 4), b1 = R.nz(-4, 4);
      const a2 = R.nz(-4, 4), b2 = R.nz(-4, 4);
      const k1 = R.pick([1, 2, 3]), k2 = R.pick([-3, -2, -1, 1, 2, 3]);
      const ra = k1 * a1 + k2 * a2, rb = k1 * b1 + k2 * b2;
      if (ra === 0 || rb === 0) return this.gen(R);
      const pA = H.poly([[a1, 'x'], [b1, 'y']]);
      const pB = H.poly([[a2, 'x'], [b2, 'y']]);
      const target = H.poly([[k1, 'A'], [k2, 'B']]);
      const ans = `$${H.poly([[ra, 'x'], [rb, 'y']])}$`;
      const w = [
        `$${H.poly([[k1 * a1 - k2 * a2, 'x'], [k1 * b1 - k2 * b2, 'y']])}$`,
        `$${H.poly([[ra, 'x'], [k1 * b1 - k2 * b2, 'y']])}$`,
        `$${H.poly([[-ra, 'x'], [-rb, 'y']])}$`,
        `$${H.poly([[ra + 1, 'x'], [rb - 1, 'y']])}$`,
        `$${H.poly([[ra - 2, 'x'], [rb + 1, 'y']])}$`,
        `$${H.poly([[rb, 'x'], [ra, 'y']])}$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `$A = ${pA}$, $B = ${pB}$일 때, 다음 식을 $x$, $y$에 대한 식으로 나타낸 것을 고르세요.\n$${target}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$A$와 $B$에 주어진 식을 대입하여 정리하면 ${ans}이다.`
      };
    }
  });

  T.push({
    id: 'c2m2expr01',
    gen(R) {
      const mode = R.int(1, 4);
      const base = R.pick(['2', '3', '5', 'a', 'x']);
      let eqTex = '', ans = 0;
      if (mode === 1) {
        const a = R.int(2, 7), b = R.int(2, 7), c = R.int(2, 7);
        ans = b;
        eqTex = `${base}^{${a}} \\times ${base}^{\\square} \\times ${base}^{${c}} = ${base}^{${a + b + c}}`;
      } else if (mode === 2) {
        const a = R.int(2, 6), b = R.int(2, 5), c = R.int(2, 8);
        ans = a;
        eqTex = `\\left(${base}^{\\square}\\right)^{${b}} \\times ${base}^{${c}} = ${base}^{${a * b + c}}`;
      } else if (mode === 3) {
        const b = R.int(2, 9), c = R.int(2, 9);
        ans = b + c;
        eqTex = `${base}^{\\square} \\div ${base}^{${b}} = ${base}^{${c}}`;
      } else {
        const a = R.int(2, 6), b = R.int(2, 5), m = R.int(2, 4);
        ans = a;
        eqTex = `\\left(x^{\\square} y^{${b}}\\right)^{${m}} = x^{${a * m}} y^{${b * m}}`;
      }
      return {
        question: `다음 등식에서 $\\square$ 안에 알맞은 수를 구하세요.\n$${eqTex}$`,
        answer: ans,
        solution: `지수법칙에 의하여 $\\square$ 안에 알맞은 수는 $${ans}$이다.`
      };
    }
  });

  T.push({
    id: 'c2m2expr02',
    gen(R) {
      const mode = R.int(1, 2);
      const [v1, v2] = R.pick([['x', 'y'], ['a', 'b']]);
      let expr = '', ans = '', w = [];
      if (mode === 1) {
        const c1 = R.nz(-9, 9), c2 = R.nz(-9, 9);
        const t1 = H.par(mono(c1, [[v1, 1]]));
        const t2 = H.par(mono(c2, [[v2, 1]]));
        expr = `${t1} \\times ${t2}`;
        const rc = c1 * c2;
        ans = `$${mono(rc, [[v1, 1], [v2, 1]])}$`;
        w = [
          `$${mono(-rc, [[v1, 1], [v2, 1]])}$`,
          `$${mono(c1 + c2, [[v1, 1], [v2, 1]])}$`,
          `$${mono(rc, [[v1, 2], [v2, 1]])}$`,
          `$${mono(rc, [[v1, 1], [v2, 2]])}$`,
          `$${mono(rc + 2, [[v1, 1], [v2, 1]])}$`
        ];
      } else {
        const m = R.nz(-7, 7), a = R.nz(-7, 7), b = R.nz(-7, 7);
        const mTex = mono(m, [[v1, 1]]);
        const p = H.poly([[a, v1], [b, v2]]);
        expr = `${mTex}\\left(${p}\\right)`;
        const ra = m * a, rb = m * b;
        ans = `$${H.poly([[ra, `${v1}^2`], [rb, `${v1}${v2}`]])}$`;
        w = [
          `$${H.poly([[ra, `${v1}^2`], [-rb, `${v1}${v2}`]])}$`,
          `$${H.poly([[-ra, `${v1}^2`], [-rb, `${v1}${v2}`]])}$`,
          `$${H.poly([[ra, v1], [rb, `${v1}${v2}`]])}$`,
          `$${H.poly([[ra, `${v1}^2`], [b, `${v1}${v2}`]])}$`,
          `$${H.poly([[ra + 1, `${v1}^2`], [rb + 1, `${v1}${v2}`]])}$`
        ];
      }
      const ch = H.choices(R, ans, w);
      return {
        question: `다음을 계산한 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `주어진 식을 계산하면 ${ans}이다.`
      };
    }
  });

  T.push({
    id: 'c2m2expr03',
    gen(R) {
      const [v1, v2] = R.pick([['a', 'b'], ['x', 'y']]);
      const a1 = R.nz(-6, 6), b1 = R.nz(-6, 6), c1 = R.nz(-6, 6);
      const a2 = R.nz(-6, 6), b2 = R.nz(-6, 6), c2 = R.nz(-6, 6);
      const op = R.pick([1, -1]);
      const ra = a1 + op * a2, rb = b1 + op * b2, rc = c1 + op * c2;
      if (ra === 0 || rb === 0 || rc === 0) return this.gen(R);
      const p1 = H.poly([[a1, v1], [b1, v2], [c1, '']]);
      const p2 = H.poly([[a2, v1], [b2, v2], [c2, '']]);
      const expr = `\\left(${p1}\\right) ${op === 1 ? '+' : '-'} \\left(${p2}\\right)`;
      const ans = `$${H.poly([[ra, v1], [rb, v2], [rc, '']])}$`;
      const w = [
        `$${H.poly([[a1 - op * a2, v1], [b1 - op * b2, v2], [c1 - op * c2, '']])}$`,
        `$${H.poly([[ra, v1], [b1 - op * b2, v2], [rc, '']])}$`,
        `$${H.poly([[ra, v1], [rb, v2], [c1 - op * c2, '']])}$`,
        `$${H.poly([[-ra, v1], [-rb, v2], [-rc, '']])}$`,
        `$${H.poly([[ra + 1, v1], [rb - 1, v2], [rc, '']])}$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `다음을 계산한 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `괄호를 풀고 동류항끼리 모아서 계산하면 ${ans}이다.`
      };
    }
  });

  T.push({
    id: 'c2m2expr04',
    gen(R) {
      const v = R.pick(['x', 'a']);
      const a = R.nz(-7, 7), b = R.int(-5, 5), c = R.nz(-7, 7);
      const ans = `$${H.poly([[a, `${v}^2`], [b, v], [c, '']])}$`;
      const c1 = R.nz(2, 6), c2 = R.nz(-6, 6), c3 = R.nz(-6, 6), c4 = R.nz(2, 5);
      const w = [
        `$${H.poly([[c2, v], [c3, '']])}$`,
        `$${H.poly([[c1, `${v}^2`], [c2, v]])} - ${c1}${v}^2$`,
        `$${H.poly([[c4, `${v}^3`], [c2, `${v}^2`], [c3, '']])}$`,
        `$\\frac{${Math.abs(c1)}}{${v}^2} + ${H.poly([[c2, v], [c3, '']])}$`,
        `$${H.poly([[c1, v], [c2, '']])} = 0$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 중 ${H.m(v, '에')} 대한 이차식을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `동류항을 정리하였을 때 차수가 가장 높은 항의 차수가 $2$인 다항식은 ${ans}이다.`
      };
    }
  });

  return {
    unit: 'm2_expr',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m2expr01", "c1m2expr02", "c1m2expr03", "c1m2expr04", "c1m2expr05", "c1m2expr06", "c1m2expr07", "c1m2expr08", "c1m2expr09", "c1m2expr10", "c2m2expr01", "c2m2expr02", "c2m2expr03", "c2m2expr04"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
    id: 'x13m2expr07',
    gen(R) {
      const mode = R.int(0, 1);
      if (mode === 0) {
        const a = R.nz(-4, 4), b = R.nz(-5, 5);
        const c = R.nz(-5, 5), d = R.nz(-4, 4), e = R.nz(-5, 5);
        const yExpr = H.poly([[a, 'x'], [b, '']]);
        const target = H.poly([[c, 'x'], [d, 'y'], [e, '']]);
        const cx = c + d * a, c0 = d * b + e;
        const simp = H.poly([[cx, 'x'], [c0, '']]);
        const ans = cx + c0;
        const question = `${H.m('y=' + yExpr, '일')} 때, 식 ${H.m(target, '을를')} $x$에 대한 식으로 나타내면 $Ax+B$이다. 상수 $A$, $B$에 대하여 $A+B$의 값을 구하세요.`;
        const solution = `$y=${yExpr}$을 주어진 식에 대입하면 $${c}x${H.sign(d)}(${yExpr})${H.sign(e)}=${simp}$이다. 따라서 $A=${cx}$, $B=${c0}$이므로 $A+B=${ans}$이다.`;
        return { question, answer: ans, solution };
      } else {
        const a1 = R.nz(-4, 4), b1 = R.nz(-5, 5);
        const a2 = R.nz(-4, 4), b2 = R.nz(-5, 5);
        const m = R.int(2, 4), n = R.int(2, 4);
        const pA = H.poly([[a1, 'x'], [b1, 'y']]);
        const pB = H.poly([[a2, 'x'], [b2, 'y']]);
        const cx = m * a1 - n * a2, cy = m * b1 - n * b2;
        const simp = H.poly([[cx, 'x'], [cy, 'y']]);
        const ans = cx - cy;
        const question = `두 다항식 $A=${pA}$, $B=${pB}$에 대하여 $${m}A-${n}B$를 $x$, $y$에 대한 식으로 나타냈을 때, $x$의 계수에서 $y$의 계수를 뺀 값을 구하세요.`;
        const solution = `$${m}A-${n}B=${m}(${pA})-${n}(${pB})=${simp}$이므로 $x$의 계수는 $${cx}$, $y$의 계수는 $${cy}$이다. 따라서 구하는 값은 $${cx}-${H.par(cy)}=${ans}$이다.`;
        return { question, answer: ans, solution };
      }
    }
  });

  T.push({
    id: 'x13m2expr08',
    gen(R) {
      const mode = R.int(0, 1);
      const mono = (c, ea, eb, v1 = 'x', v2 = 'y') => {
        let s = c === 1 ? '' : c === -1 ? '-' : String(c);
        if (ea > 0) s += v1 + (ea === 1 ? '' : `^{${ea}}`);
        if (eb > 0) s += v2 + (eb === 1 ? '' : `^{${eb}}`);
        return s || '1';
      };
      if (mode === 0) {
        const c1 = R.nz(-5, 5), c2 = R.nz(-4, 4), c3 = R.int(2, 4);
        const a1 = R.int(1, 3), b1 = R.int(1, 3);
        const a2 = R.int(1, 3), b2 = R.int(1, 3);
        const a3 = R.int(1, 2), b3 = R.int(1, 3);
        const t1 = mono(c1, a1, b1), t2 = mono(c2, a2, b2), t3 = mono(c3, a3, b3);
        const expr = `${H.par(t1)}\\times ${H.par(t2)}\\times ${t3}`;
        const rc = c1 * c2 * c3, rx = a1 + a2 + a3, ry = b1 + b2 + b3;
        const res = mono(rc, rx, ry);
        const ans = rc + rx + ry;
        const question = `식 ${H.m(expr, '을를')} 간단히 한 결과가 $Ax^by^c$일 때, 상수 $A$, $b$, $c$에 대하여 $A+b+c$의 값을 구하세요.`;
        const solution = `계수는 계수끼리, 같은 문자끼리 곱하면 $${expr}=${res}$이므로 $A=${rc}$, $b=${rx}$, $c=${ry}$이다. 따라서 $A+b+c=${ans}$이다.`;
        return { question, answer: ans, solution };
      } else {
        const a1 = R.int(2, 3), b1 = R.int(1, 2);
        const c2 = R.int(2, 5);
        const a3 = R.int(1, 2), b3 = R.int(3, 5);
        const t1 = `(-x^{${a1}}y^{${b1}})^3`;
        const t2 = `\\left(\\frac{${c2}x}{y^2}\\right)^2`;
        const t3 = mono(1, a3, b3);
        const expr = `${t1}\\times ${t2}\\times ${t3}`;
        const rc = -c2 * c2;
        const rx = 3 * a1 + 2 + a3, ry = 3 * b1 - 4 + b3;
        const correct = `$${mono(rc, rx, ry)}$`;
        const w1 = `$${mono(-rc, rx, ry)}$`;
        const w2 = `$${mono(rc, rx - 1, ry + 1)}$`;
        const w3 = `$${mono(-rc, rx + 1, ry)}$`;
        const w4 = `$${mono( -c2 * 2, rx, ry)}$`;
        const w5 = `$${mono(rc, rx, ry + 2)}$`;
        const ch = H.choices(R, correct, [w1, w2, w3, w4, w5]);
        const question = `다음 중 식 ${H.m(expr, '을를')} 간단히 한 것으로 옳은 것을 고르세요.`;
        const solution = `거듭제곱을 먼저 계산하면 $(-x^{${3 * a1}}y^{${3 * b1}})\\times \\frac{${c2 * c2}x^2}{y^4}\\times ${t3}=${mono(rc, rx, ry)}$이다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution };
      }
    }
  });

  return {
    unit: 'm2_expr',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["x13m2expr07","x13m2expr08"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const mon = (c, vs) => {
    let vStr = '';
    for (const [v, e] of vs) if (e > 0) vStr += v + (e === 1 ? '' : '^{' + e + '}');
    const n = Array.isArray(c) ? c[0] : c, d = Array.isArray(c) ? c[1] : 1;
    const g = H.gcd(n, d) || 1;
    const rn = (d < 0 ? -n : n) / g, rd = Math.abs(d) / g;
    if (rn === 0) return '0';
    const sgn = rn < 0 ? '-' : '';
    const an = Math.abs(rn);
    if (rd === 1) {
      if (!vStr) return sgn + an;
      return sgn + (an === 1 ? '' : an) + vStr;
    }
    return sgn + '\\frac{' + an + '}{' + rd + '}' + vStr;
  };
  ;


  T.push({ id: 'm2expr01', gen(R) {
    const mode = R.int(0, 3);
    if (mode === 0) {
      const b = R.pick(['2', '3', '5', '7', 'a', 'x']);
      const e1 = R.int(2, 7), e2 = R.int(2, 7), e3 = R.int(2, 6);
      const two = R.int(0, 1) === 0;
      const tot = two ? e1 + e2 : e1 + e2 + e3;
      const askBox = R.int(0, 1) === 0;
      if (askBox) {
        return {
          question: '$' + b + '^{' + e1 + '}\\times ' + b + '^{A}' + (two ? '' : '\\times ' + b + '^{' + e3 + '}') + ' = ' + b + '^{' + tot + '}$일 때, 자연수 $A$의 값을 구하세요.',
          answer: e2,
          solution: '지수법칙에 의하여 $' + e1 + ' + A' + (two ? '' : ' + ' + e3) + ' = ' + tot + '$이므로 $A = ' + e2 + '$이다.'
        };
      } else {
        return {
          question: '$' + b + '^{' + e1 + '}\\times ' + b + '^{' + e2 + '}' + (two ? '' : '\\times ' + b + '^{' + e3 + '}') + ' = ' + b + '^{k}$일 때, 자연수 $k$의 값을 구하세요.',
          answer: tot,
          solution: '지수법칙에 의하여 $k = ' + e1 + ' + ' + e2 + (two ? '' : ' + ' + e3) + ' = ' + tot + '$이다.'
        };
      }
    } else if (mode === 1) {
      const e1 = R.int(2, 8), e2 = R.int(2, 6), a = R.int(2, 6), b = R.int(2, 6);
      const tx = e1 + a, ty = e2 + b;
      return {
        question: '$x^{' + e1 + '}\\times y^{' + e2 + '}\\times x^{a}\\times y^{b} = x^{' + tx + '}y^{' + ty + '}$일 때, $a + b$의 값을 구하세요.',
        answer: a + b,
        solution: '$x^{' + e1 + '+a}y^{' + e2 + '+b} = x^{' + tx + '}y^{' + ty + '}$이므로 $a = ' + a + '$, $b = ' + b + '$이다. 따라서 $a + b = ' + (a + b) + '$이다.'
      };
    } else if (mode === 2) {
      const v = R.pick(['x', 'a', 'y']);
      const a = R.int(2, 6), b = R.int(2, 5), c = R.int(3, 8);
      const tot = a * b + c;
      return {
        question: '$\\left(' + v + '^{A}\\right)^{' + b + '}\\times ' + v + '^{' + c + '} = ' + v + '^{' + tot + '}$일 때, 자연수 $A$의 값을 구하세요.',
        answer: a,
        solution: '$' + b + 'A + ' + c + ' = ' + tot + '$에서 $' + b + 'A = ' + (a * b) + '$이므로 $A = ' + a + '$이다.'
      };
    } else {
      const [v1, v2] = R.pick([['x', 'y'], ['a', 'b']]);
      const a = R.int(2, 5), b = R.int(2, 4), c = R.int(2, 5), d = R.int(2, 4), e = R.int(2, 6);
      const ex1 = a * b, ex2 = c * d + e;
      const cor = '$' + v1 + '^{' + ex1 + '}' + v2 + '^{' + ex2 + '}$';
      const wrs = [
        '$' + v1 + '^{' + (a + b) + '}' + v2 + '^{' + (c + d + e) + '}$',
        '$' + v1 + '^{' + ex1 + '}' + v2 + '^{' + (c * d * e) + '}$',
        '$' + v1 + '^{' + (a + b) + '}' + v2 + '^{' + ex2 + '}$',
        '$' + v1 + '^{' + ex1 + '}' + v2 + '^{' + (c + d) + '}$',
        '$' + v1 + '^{' + (ex1 + 1) + '}' + v2 + '^{' + ex2 + '}$'
      ];
      const ch = H.choices(R, cor, wrs);
      return {
        question: '$\\left(' + v1 + '^{' + a + '}\\right)^{' + b + '}\\times \\left(' + v2 + '^{' + c + '}\\right)^{' + d + '}\\times ' + v2 + '^{' + e + '}$' + H.josa(e, '을를') + ' 간단히 한 것을 고르세요.',
        choices: ch.choices, answer: ch.answer,
        solution: '$\\left(' + v1 + '^{' + a + '}\\right)^{' + b + '}\\times \\left(' + v2 + '^{' + c + '}\\right)^{' + d + '}\\times ' + v2 + '^{' + e + '} = ' + v1 + '^{' + ex1 + '}\\times ' + v2 + '^{' + (c * d) + '+' + e + '} = ' + v1 + '^{' + ex1 + '}' + v2 + '^{' + ex2 + '}$이다.'
      };
    }
  }});


  T.push({ id: 'm2expr02', gen(R) {
    const mode = R.int(0, 3);
    const v = R.pick(['x', 'a', 'y']);
    if (mode === 0) {
      const e2 = R.int(2, 7), diff = R.int(2, 6), e1 = e2 + diff;
      return {
        question: '$' + v + '^{A} \\div ' + v + '^{' + e2 + '} = ' + v + '^{' + diff + '}$일 때, 자연수 $A$의 값을 구하세요.',
        answer: e1,
        solution: '$A - ' + e2 + ' = ' + diff + '$이므로 $A = ' + e1 + '$이다.'
      };
    } else if (mode === 1) {
      const e1 = R.int(3, 8), diff = R.int(2, 6), e2 = e1 + diff;
      return {
        question: '$' + v + '^{' + e1 + '} \\div ' + v + '^{A} = \\frac{1}{' + v + '^{' + diff + '}}$일 때, 자연수 $A$의 값을 구하세요.',
        answer: e2,
        solution: '$A - ' + e1 + ' = ' + diff + '$이므로 $A = ' + e2 + '$이다.'
      };
    } else if (mode === 2) {
      const a = R.int(5, 8), b = R.int(2, 3), c = R.int(2, 4), d = R.int(2, 3), e = R.int(2, 4), f = R.int(2, 3);
      const tot = a * b - c * d - e * f;
      const cor = tot > 0 ? '$' + (tot === 1 ? v : v + '^{' + tot + '}') + '$' : tot === 0 ? '$1$' : '$\\frac{1}{' + (-tot === 1 ? v : v + '^{' + (-tot) + '}') + '}$';
      const wrs = [
        '$' + v + '^{' + (Math.abs(tot) + 2) + '}$',
        '$\\frac{1}{' + v + '^{' + (Math.abs(tot) + 2) + '}}$',
        '$' + v + '^{' + (a * b - c * d + e * f) + '}$',
        '$' + v + '^{' + Math.max(2, Math.abs(a + b - c - d - e - f)) + '}$',
        tot === 0 ? '$' + v + '$' : '$1$'
      ];
      const ch = H.choices(R, cor, wrs);
      return {
        question: '$\\left(' + v + '^{' + a + '}\\right)^{' + b + '} \\div \\left(' + v + '^{' + c + '}\\right)^{' + d + '} \\div \\left(' + v + '^{' + e + '}\\right)^{' + f + '}$' + H.josa(f, '을를') + ' 간단히 한 것을 고르세요.',
        choices: ch.choices, answer: ch.answer,
        solution: '지수를 계산하면 $' + (a * b) + ' - ' + (c * d) + ' - ' + (e * f) + ' = ' + tot + '$이므로 정답은 ' + cor + '이다.'
      };
    } else {
      const e1 = R.int(3, 9), e2 = R.int(2, 7), e3 = R.int(2, 8);
      const op1 = R.int(0, 1);
      const qStr = op1 === 0 ? v + '^{' + e1 + '}\\times ' + v + '^{' + e2 + '} \\div ' + v + '^{' + e3 + '}' : v + '^{' + e1 + '} \\div ' + v + '^{' + e2 + '}\\times ' + v + '^{' + e3 + '}';
      const tot = op1 === 0 ? e1 + e2 - e3 : e1 - e2 + e3;
      const cor = tot > 0 ? '$' + (tot === 1 ? v : v + '^{' + tot + '}') + '$' : tot === 0 ? '$1$' : '$\\frac{1}{' + (-tot === 1 ? v : v + '^{' + (-tot) + '}') + '}$';
      const wrs = [
        '$' + v + '^{' + (e1 + e2 + e3) + '}$',
        '$' + v + '^{' + (Math.abs(tot) + 1) + '}$',
        '$\\frac{1}{' + v + '^{' + (Math.abs(tot) + 1) + '}}$',
        '$' + v + '^{' + (Math.abs(tot) + 3) + '}$',
        tot === 0 ? '$' + v + '$' : '$1$'
      ];
      const ch = H.choices(R, cor, wrs);
      return {
        question: '$' + qStr + '$' + H.josa(e3, '을를') + ' 간단히 한 것을 고르세요.',
        choices: ch.choices, answer: ch.answer,
        solution: '앞에서부터 차례로 계산하면 정답은 ' + cor + '이다.'
      };
    }
  }});


  T.push({ id: 'm2expr03', gen(R) {
    const mode = R.int(0, 2);
    const [v1, v2] = R.pick([['a', 'b'], ['x', 'y']]);
    if (mode === 0) {
      const c = R.pick([-5, -4, -3, -2, 2, 3, 4, 5]);
      const e1 = R.int(2, 4), k = R.int(2, 3);
      const B = Math.pow(c, k), ex = e1 * k;
      return {
        question: '$\\left(' + c + v1 + '^{' + e1 + '}\\right)^{A} = B' + v1 + '^{' + ex + '}$일 때, $A + B$의 값을 구하세요. (단, $A$는 자연수)',
        answer: k + B,
        solution: '$' + e1 + 'A = ' + ex + '$에서 $A = ' + k + '$이고, $B = (' + c + ')^{' + k + '} = ' + B + '$이다. 따라서 $A + B = ' + (k + B) + '$이다.'
      };
    } else if (mode === 1) {
      const c = R.pick([-4, -3, -2, 2, 3, 5]);
      const e1 = R.int(1, 5), e2 = R.int(1, 4), k = R.int(2, 4);
      if (Math.abs(c) >= 4 && k === 4) return this.gen(R);
      const ck = Math.pow(c, k);
      const cor = '$' + mon(ck, [[v1, e1 * k], [v2, e2 * k]]) + '$';
      const wrs = [
        '$' + mon(-ck, [[v1, e1 * k], [v2, e2 * k]]) + '$',
        '$' + mon(c * k, [[v1, e1 * k], [v2, e2 * k]]) + '$',
        '$' + mon(ck, [[v1, e1 + k], [v2, e2 + k]]) + '$',
        '$' + mon(-c * k, [[v1, e1 + k], [v2, e2 + k]]) + '$',
        '$' + mon(ck, [[v1, e1 * k], [v2, e2]]) + '$'
      ];
      const ch = H.choices(R, cor, wrs);
      return {
        question: '$\\left(' + mon(c, [[v1, e1], [v2, e2]]) + '\\right)^{' + k + '}$' + H.josa(k, '을를') + ' 간단히 한 것을 고르세요.',
        choices: ch.choices, answer: ch.answer,
        solution: '$\\left(' + mon(c, [[v1, e1], [v2, e2]]) + '\\right)^{' + k + '} = ' + mon(ck, [[v1, e1 * k], [v2, e2 * k]]) + '$이다.'
      };
    } else {
      const c = R.pick([-3, -2, 2, 3, 4, 5]);
      const e1 = R.int(1, 4), e2 = R.int(1, 5), k = R.int(2, 3);
      const ck = Math.pow(c, k);
      const sgn = ck < 0 ? '-' : '';
      const ack = Math.abs(ck);
      const cor = '$' + sgn + '\\frac{' + v1 + '^{' + (e1 * k) + '}}{' + (ack === 1 ? '' : ack) + v2 + '^{' + (e2 * k) + '}}$';
      const wrs = [
        '$' + (sgn ? '' : '-') + '\\frac{' + v1 + '^{' + (e1 * k) + '}}{' + (ack === 1 ? '' : ack) + v2 + '^{' + (e2 * k) + '}}$',
        '$' + sgn + '\\frac{' + v1 + '^{' + (e1 + k) + '}}{' + (ack === 1 ? '' : ack) + v2 + '^{' + (e2 + k) + '}}$',
        '$' + sgn + '\\frac{' + v1 + '^{' + (e1 * k) + '}}{' + Math.abs(c * k) + v2 + '^{' + (e2 * k) + '}}$',
        '$' + sgn + '\\frac{' + v1 + '^{' + (e1 + k) + '}}{' + Math.abs(c * k) + v2 + '^{' + (e2 + k) + '}}$',
        '$' + sgn + '\\frac{' + v1 + '^{' + (e1 * k) + '}}{' + Math.abs(c) + v2 + '^{' + (e2 * k) + '}}$'
      ];
      const ch = H.choices(R, cor, wrs);
      const inSign = c < 0 ? '-' : '';
      const ac = Math.abs(c);
      return {
        question: '$\\left(' + inSign + '\\frac{' + (e1 === 1 ? v1 : v1 + '^{' + e1 + '}') + '}{' + (ac === 1 ? '' : ac) + (e2 === 1 ? v2 : v2 + '^{' + e2 + '}') + '}\\right)^{' + k + '}$' + H.josa(k, '을를') + ' 간단히 한 것을 고르세요.',
        choices: ch.choices, answer: ch.answer,
        solution: '분자와 분모를 각각 $' + k + '$제곱하면 ' + cor + '이다.'
      };
    }
  }});


  T.push({ id: 'm2expr04', gen(R) {
    const mode = R.int(0, 2);
    const [v1, v2] = R.pick([['x', 'y'], ['a', 'b']]);
    if (mode === 0) {
      const d = R.pick([2, 3, 4, 6, 8]);
      const k = R.nz(-4, 4), n = R.pick([-5, -3, -1, 1, 3, 5]);
      if (H.gcd(n, d) !== 1) return this.gen(R);
      const c1 = d * k;
      const e1 = R.int(1, 4), e2 = R.int(1, 3), e3 = R.int(1, 3), e4 = R.int(1, 4);
      const m1 = mon(c1, [[v1, e1], [v2, e2]]);
      const m2 = mon([n, d], [[v1, e3], [v2, e4]]);
      const resC = k * n, rx = e1 + e3, ry = e2 + e4;
      const cor = '$' + mon(resC, [[v1, rx], [v2, ry]]) + '$';
      const wrs = [
        '$' + mon(-resC, [[v1, rx], [v2, ry]]) + '$',
        '$' + mon(resC, [[v1, e1 * e3], [v2, e2 * e4]]) + '$',
        '$' + mon(-resC, [[v1, e1 * e3], [v2, e2 * e4]]) + '$',
        '$' + mon(resC + (resC > 0 ? 2 : -2), [[v1, rx], [v2, ry]]) + '$',
        '$' + mon(resC, [[v1, rx + 1], [v2, ry]]) + '$'
      ];
      const ch = H.choices(R, cor, wrs);
      return {
        question: '$' + H.par(m1) + '\\times ' + H.par(m2) + '$' + H.josa(e4, '을를') + ' 간단히 한 것을 고르세요.',
        choices: ch.choices, answer: ch.answer,
        solution: '계수는 계수끼리, 같은 문자끼리 곱하면 ' + cor + '이다.'
      };
    } else if (mode === 1) {
      const c1 = R.pick([-5, -4, -3, -2, 2, 3, 4, 5]), c2 = R.nz(-5, 5);
      const k = R.int(2, 3), e1 = R.int(1, 3), e2 = R.int(1, 3), e3 = R.int(1, 3);
      const m1 = '\\left(' + mon(c1, [[v1, e1]]) + '\\right)^{' + k + '}';
      const m2 = mon(c2, [[v1, e2], [v2, e3]]);
      const resC = Math.pow(c1, k) * c2, rx = e1 * k + e2, ry = e3;
      const cor = '$' + mon(resC, [[v1, rx], [v2, ry]]) + '$';
      const wrs = [
        '$' + mon(-resC, [[v1, rx], [v2, ry]]) + '$',
        '$' + mon(c1 * k * c2, [[v1, rx], [v2, ry]]) + '$',
        '$' + mon(resC, [[v1, e1 + k + e2], [v2, ry]]) + '$',
        '$' + mon(-c1 * k * c2, [[v1, rx], [v2, ry]]) + '$',
        '$' + mon(resC, [[v1, rx], [v2, ry + 1]]) + '$'
      ];
      const ch = H.choices(R, cor, wrs);
      return {
        question: '$' + m1 + '\\times ' + H.par(m2) + '$' + H.josa(e3, '을를') + ' 계산한 것을 고르세요.',
        choices: ch.choices, answer: ch.answer,
        solution: '거듭제곱을 먼저 계산한 뒤 곱하면 ' + cor + '이다.'
      };
    } else {
      const c = R.pick([-3, -2, 2, 3]);
      const k1 = R.int(2, 3), k2 = R.int(2, 3);
      const e1 = R.int(1, 2), e2 = R.int(2, 3);
      const resC = Math.pow(c, k2);
      const rx = k1 + e1 * k2 + 1, ry = e2 * k1 - k2 + 1;
      const cor = '$' + mon(resC, [[v1, rx], [v2, ry]]) + '$';
      const wrs = [
        '$' + mon(-resC, [[v1, rx], [v2, ry]]) + '$',
        '$' + mon(resC, [[v1, rx - 1], [v2, ry - 1]]) + '$',
        '$' + mon(c * k2, [[v1, rx], [v2, ry]]) + '$',
        '$' + mon(resC, [[v1, rx], [v2, e2 * k1 + k2 + 1]]) + '$',
        '$' + mon(-c * k2, [[v1, rx], [v2, ry]]) + '$'
      ];
      const ch = H.choices(R, cor, wrs);
      const sgn = c < 0 ? '-' : '';
      const ac = Math.abs(c);
      return {
        question: '$\\left(' + v1 + v2 + '^{' + e2 + '}\\right)^{' + k1 + '}\\times \\left(' + sgn + '\\frac{' + (ac === 1 ? '' : ac) + (e1 === 1 ? v1 : v1 + '^{' + e1 + '}') + '}{' + v2 + '}\\right)^{' + k2 + '}\\times ' + v1 + v2 + '$' + H.josa(v2, '을를') + ' 간단히 한 것을 고르세요.',
        choices: ch.choices, answer: ch.answer,
        solution: '거듭제곱을 풀고 약분하여 정리하면 ' + cor + '이다.'
      };
    }
  }});


  ;


  ;


  ;


  T.push({ id: 'm2expr08', gen(R) {
    const mode = R.int(0, 1);
    const [v1, v2] = R.pick([['x', 'y'], ['a', 'b']]);
    if (mode === 0) {
      const a1 = R.nz(-6, 6), b1 = R.nz(-6, 6), c1 = R.int(-5, 5);
      const a2 = R.nz(-6, 6), b2 = R.nz(-6, 6), c2 = R.int(-5, 5);
      const k1 = R.pick([1, 2, 3]), k2 = R.pick([-4, -3, -2, -1, 1, 2, 3]);
      const ra = k1 * a1 + k2 * a2, rb = k1 * b1 + k2 * b2, rc = k1 * c1 + k2 * c2;
      if (ra === 0 && rb === 0) return this.gen(R);
      const p1 = H.poly([[a1, v1], [b1, v2], [c1, '']]);
      const p2 = H.poly([[a2, v1], [b2, v2], [c2, '']]);
      const qStr = (k1 === 1 ? '' : k1) + '(' + p1 + ')' + (k2 > 0 ? ' + ' + (k2 === 1 ? '' : k2) : ' - ' + (k2 === -1 ? '' : -k2)) + '(' + p2 + ')';
      const cor = '$' + H.poly([[ra, v1], [rb, v2], [rc, '']]) + '$';
      const wrs = [
        '$' + H.poly([[k1 * a1 - k2 * a2, v1], [k1 * b1 - k2 * b2, v2], [rc, '']]) + '$',
        '$' + H.poly([[ra, v1], [k1 * b1 - k2 * b2, v2], [k1 * c1 - k2 * c2, '']]) + '$',
        '$' + H.poly([[ra + 2, v1], [rb - 1, v2], [rc, '']]) + '$',
        '$' + H.poly([[-ra, v1], [-rb, v2], [-rc, '']]) + '$',
        '$' + H.poly([[ra, v1], [rb + 2, v2], [rc + 1, '']]) + '$'
      ];
      const ch = H.choices(R, cor, wrs);
      return {
        question: '$' + qStr + '$' + H.josa(c2 || b2, '을를') + ' 간단히 한 것을 고르세요.',
        choices: ch.choices, answer: ch.answer,
        solution: '괄호를 풀고 동류항끼리 모아서 계산하면 ' + cor + '이다.'
      };
    } else {
      const d1 = R.pick([2, 3, 4]), d2 = R.pick([3, 4, 6]);
      const n1 = R.pick([-3, -1, 1, 3]), m1 = R.pick([-3, -1, 1, 3]);
      const n2 = R.pick([-5, -1, 1, 5]), m2 = R.pick([-5, -1, 1, 5]);
      const op = R.pick([1, -1]);
      const p1 = H.poly([[[n1, d1], v1], [[m1, d2], v2]]);
      const p2 = H.poly([[[n2, d2], v1], [[m2, d1], v2]]);
      const ra = [n1 * d2 + op * n2 * d1, d1 * d2];
      const rb = [m1 * d1 + op * m2 * d2, d1 * d2];
      if (ra[0] === 0 || rb[0] === 0) return this.gen(R);
      const cor = '$' + H.poly([[ra, v1], [rb, v2]]) + '$';
      const wrs = [
        '$' + H.poly([[[n1 * d2 - op * n2 * d1, d1 * d2], v1], [[m1 * d1 - op * m2 * d2, d1 * d2], v2]]) + '$',
        '$' + H.poly([[ra, v1], [[m1 * d1 - op * m2 * d2, d1 * d2], v2]]) + '$',
        '$' + H.poly([[[ra[0] + d1, ra[1]], v1], [rb, v2]]) + '$',
        '$' + H.poly([[ra, v1], [[rb[0] + d2, rb[1]], v2]]) + '$',
        '$' + H.poly([[[-ra[0], ra[1]], v1], [[-rb[0], rb[1]], v2]]) + '$'
      ];
      const ch = H.choices(R, cor, wrs);
      return {
        question: '$\\left(' + p1 + '\\right)' + (op === 1 ? ' + ' : ' - ') + '\\left(' + p2 + '\\right)$' + H.josa(d1, '을를') + ' 간단히 한 것을 고르세요.',
        choices: ch.choices, answer: ch.answer,
        solution: '동류항끼리 통분하여 계산하면 ' + cor + '이다.'
      };
    }
  }});


  T.push({ id: 'm2expr09', gen(R) {
    const mode = R.int(0, 2);
    const v = R.pick(['x', 'a']);
    if (mode === 0) {
      const a = R.nz(-5, 5), b = R.nz(-5, 5), c = R.int(-5, 5), d = R.int(2, 5);
      const cor = '$' + H.poly([[d, v + '^{3}'], [a, v + '^{2}'], [-d, v]]) + ' - ' + d + '(' + v + '^{3} - 1)$';
      const cor2 = '$' + H.poly([[a, v + '^{2}'], [b, v], [c, '']]) + '$';
      const pickCor = R.int(0, 1) === 0 ? cor : cor2;
      const wrs = [
        '$' + H.poly([[a, v + '^{2}'], [b, v], [c, '']]) + ' - ' + H.par(H.poly([[a, v + '^{2}'], [-1, '']])) + '$',
        '$' + H.poly([[b, v], [c || 2, '']]) + '$',
        '$' + H.poly([[d, 'x'], [b, 'y'], [c || -1, '']]) + '$',
        '$' + H.poly([[d, v + '^{3}'], [a, v + '^{2}'], [b, v]]) + '$',
        '$\\frac{' + Math.abs(a) + '}{' + v + '^{2}} + ' + H.poly([[b, v], [1, '']]) + '$'
      ];
      const ch = H.choices(R, pickCor, wrs);
      return {
        question: '다음 중 이차식인 것을 고르세요.',
        choices: ch.choices, answer: ch.answer,
        solution: '괄호를 풀고 동류항끼리 정리하였을 때 최고차항의 차수가 $2$인 다항식은 ' + pickCor + '이다.'
      };
    } else if (mode === 1) {
      const a1 = R.nz(-5, 5), b1 = R.int(-5, 5), c1 = R.nz(-5, 5);
      const a2 = R.nz(-5, 5), b2 = R.nz(-5, 5), c2 = R.int(-5, 5);
      const k1 = R.pick([1, 2]), k2 = R.pick([-3, -2, -1, 1, 2]);
      const ra = k1 * a1 + k2 * a2, rb = k1 * b1 + k2 * b2, rc = k1 * c1 + k2 * c2;
      if (ra === 0) return this.gen(R);
      const p1 = H.poly([[a1, v + '^{2}'], [b1, v], [c1, '']]);
      const p2 = H.poly([[a2, v + '^{2}'], [b2, v], [c2, '']]);
      const qStr = (k1 === 1 ? '' : k1) + '(' + p1 + ')' + (k2 > 0 ? ' + ' + (k2 === 1 ? '' : k2) : ' - ' + (k2 === -1 ? '' : -k2)) + '(' + p2 + ')';
      const cor = '$' + H.poly([[ra, v + '^{2}'], [rb, v], [rc, '']]) + '$';
      const wrs = [
        '$' + H.poly([[k1 * a1 - k2 * a2, v + '^{2}'], [k1 * b1 - k2 * b2, v], [k1 * c1 - k2 * c2, '']]) + '$',
        '$' + H.poly([[ra, v + '^{2}'], [k1 * b1 - k2 * b2, v], [k1 * c1 - k2 * c2, '']]) + '$',
        '$' + H.poly([[ra + 1, v + '^{2}'], [rb - 2, v], [rc, '']]) + '$',
        '$' + H.poly([[-ra, v + '^{2}'], [-rb, v], [-rc, '']]) + '$',
        '$' + H.poly([[ra, v + '^{2}'], [rb, v], [rc + 3, '']]) + '$'
      ];
      const ch = H.choices(R, cor, wrs);
      return {
        question: '$' + qStr + '$' + H.josa(c2 || b2, '을를') + ' 간단히 한 것을 고르세요.',
        choices: ch.choices, answer: ch.answer,
        solution: '분배법칙으로 괄호를 풀고 동류항끼리 정리하면 ' + cor + '이다.'
      };
    } else {
      const d1 = R.pick([2, 3]), m = R.pick([2, 3]), d2 = d1 * m;
      const a1 = R.nz(-3, 3), b1 = R.nz(-3, 3), c1 = R.nz(-3, 3);
      const a2 = R.nz(-3, 3), b2 = R.nz(-3, 3), c2 = R.nz(-3, 3);
      const p1 = H.poly([[a1, 'x^{2}'], [b1, 'x'], [c1, '']]);
      const p2 = H.poly([[a2, 'x^{2}'], [b2, 'x'], [c2, '']]);
      const ra = [m * a1 - a2, d2], rb = [m * b1 - b2, d2], rc = [m * c1 - c2, d2];
      if (ra[0] === 0) return this.gen(R);
      const cor = '$' + H.poly([[ra, 'x^{2}'], [rb, 'x'], [rc, '']]) + '$';
      const wrs = [
        '$' + H.poly([[ra, 'x^{2}'], [[m * b1 + b2, d2], 'x'], [[m * c1 + c2, d2], '']]) + '$',
        '$' + H.poly([[[m * a1 - a2, 1], 'x^{2}'], [[m * b1 - b2, 1], 'x'], [[m * c1 - c2, 1], '']]) + '$',
        '$' + H.poly([[[a1 - a2, d2], 'x^{2}'], [[b1 - b2, d2], 'x'], [[c1 - c2, d2], '']]) + '$',
        '$' + H.poly([[ra, 'x^{2}'], [rb, 'x'], [[m * c1 + c2, d2], '']]) + '$',
        '$' + H.poly([[[-ra[0], d2], 'x^{2}'], [[-rb[0], d2], 'x'], [[-rc[0], d2], '']]) + '$'
      ];
      const ch = H.choices(R, cor, wrs);
      return {
        question: '$\\frac{' + p1 + '}{' + d1 + '} - \\frac{' + p2 + '}{' + d2 + '}$' + H.josa(d2, '을를') + ' 간단히 한 것을 고르세요.',
        choices: ch.choices, answer: ch.answer,
        solution: '분모를 $' + d2 + '$' + H.josa(d2, '으로') + ' 통분하여 동류항끼리 계산하면 ' + cor + '이다.'
      };
    }
  }});


  ;


  T.push({ id: 'm2expr11', gen(R) {
    const isQuad = R.int(0, 1) === 0;
    const [t1, t2, t3] = isQuad ? ['x^{2}', 'x', ''] : ['x', 'y', ''];
    const a1 = R.nz(-5, 5), b1 = R.int(-5, 5), c1 = R.nz(-5, 5);
    const a2 = R.nz(-5, 5), b2 = R.nz(-5, 5), c2 = R.int(-5, 5);
    const p1 = H.poly([[a1, t1], [b1, t2], [c1, t3]]);
    const p2 = H.poly([[a2, t1], [b2, t2], [c2, t3]]);
    const op = R.int(0, 2);
    let ra, rb, rc, qStr;
    if (op === 0) {
      qStr = 'A + (' + p1 + ') = ' + p2;
      ra = a2 - a1; rb = b2 - b1; rc = c2 - c1;
    } else if (op === 1) {
      qStr = 'A - (' + p1 + ') = ' + p2;
      ra = a2 + a1; rb = b2 + b1; rc = c2 + c1;
    } else {
      qStr = '(' + p1 + ') + A = ' + p2;
      ra = a2 - a1; rb = b2 - b1; rc = c2 - c1;
    }
    if (ra === 0 && rb === 0) return this.gen(R);
    const cor = '$' + H.poly([[ra, t1], [rb, t2], [rc, t3]]) + '$';
    const wrs = [
      '$' + H.poly([[a2 + a1, t1], [b2 + b1, t2], [c2 + c1, t3]]) + '$',
      '$' + H.poly([[a1 - a2, t1], [b1 - b2, t2], [c1 - c2, t3]]) + '$',
      '$' + H.poly([[ra, t1], [-rb, t2], [-rc, t3]]) + '$',
      '$' + H.poly([[ra + 2, t1], [rb - 1, t2], [rc, t3]]) + '$',
      '$' + H.poly([[-ra, t1], [rb, t2], [rc + 1, t3]]) + '$'
    ];
    const ch = H.choices(R, cor, wrs);
    return {
      question: '$' + qStr + '$일 때, 다항식 $A$를 고르세요.',
      choices: ch.choices, answer: ch.answer,
      solution: '등식을 정리하여 다항식 $A$를 구하면 ' + cor + '이다.'
    };
  }});

return { unit: 'm2_expr', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2expr01","m2expr02","m2expr03","m2expr04","m2expr08","m2expr09","m2expr11"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

