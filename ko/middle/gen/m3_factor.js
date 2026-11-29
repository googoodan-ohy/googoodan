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
  const NAMES = [
    ['지현', '승주'], ['진아', '수영'], ['은경', '태원'], ['지훈', '진영'], ['시경', '가현'],
    ['준영', '하연'], ['민준', '서연'], ['도윤', '서윤'], ['예준', '지우'], ['시우', '하은'],
    ['하준', '하윤'], ['주원', '민서'], ['지호', '지유'], ['지후', '윤서'], ['준서', '채원'],
    ['준우', '수아'], ['현우', '지아'], ['도현', '지민'], ['건우', '서현'], ['우진', '수빈'],
    ['선우', '예은'], ['서진', '하린'], ['민재', '소율'], ['현준', '예린'], ['연우', '다은'],
    ['유준', '채은'], ['정우', '시은'], ['승우', '아린'], ['승현', '유나'], ['시윤', '소윤'],
    ['태윤', '지안'], ['은우', '서아']
  ];

  const lin = (a, b, v = 'x') => H.poly([[a, v], [b, '']]);
  const lin2 = (a, b, v1 = 'x', v2 = 'y') => H.poly([[a, v1], [b, v2]]);
  const quad = (a, b, c, v = 'x') => H.poly([[a, v + '^{2}'], [b, v], [c, '']]);
  const quad2 = (a, b, c, v1 = 'x', v2 = 'y') => H.poly([[a, v1 + '^{2}'], [b, v1 + v2], [c, v2 + '^{2}']]);


  T.push({
    id: 'm3factor01',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const k = R.int(2, 5), a = R.int(1, 4), b = R.nz(-7, 7), c = R.nz(-8, 8);
        if (a === 1 && b === c) return this.gen(R);
        const f1 = lin(a, b), f2 = lin(1, c);
        const expr = `${k}(${f1})(${f2})`;
        const askNot = R.int(0, 1) === 0;
        const goods = [`${k}`, `${f1}`, `${f2}`, `${k}(${f1})`, `${k}(${f2})`, `(${f1})(${f2})`];
        const bads = [
          lin(1, b), lin(a, c), `${k}(${lin(1, b)})`, `(${lin(1, b)})(${f2})`,
          `${k + 1}(${f1})`, lin(a, -b), lin(1, -c), `${k}x`, `x(${f1})`
        ].filter(w => !goods.includes(w));
        if (askNot) {
          const ans = `$${R.pick(bads)}$`;
          const ch = H.choices(R, ans, goods.map(g => `$${g}$`));
          return {
            question: `다음 중 다항식 ${H.m(expr, '의')} 인수가 아닌 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `다항식 ${H.m(expr, '의')} 인수는 $1$, $${k}$, $${f1}$, $${f2}$, $${k}(${f1})$, $${k}(${f2})$, $(${f1})(${f2})$, $${expr}$이므로 ${H.m(ans.slice(1, -1), '은는')} 인수가 아니다.`
          };
        } else {
          const ans = `$${R.pick(goods.slice(1))}$`;
          const ch = H.choices(R, ans, bads.map(w => `$${w}$`));
          return {
            question: `다음 중 다항식 ${H.m(expr, '의')} 인수인 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `${H.m(expr, '은는')} $${k}$, $${f1}$, $${f2}$의 곱으로 이루어져 있으므로 ${H.m(ans.slice(1, -1), '은는')} 인수이다.`
          };
        }
      }
      if (mode === 1) {
        const k = R.int(2, 6), c = R.nz(-6, 6);
        const f = lin2(1, c);
        const expr = `${k}xy(${f})`;
        const goods = [`x`, `y`, `xy`, `x(${f})`, `y(${f})`, `xy(${f})`, `${k}x`, `${k}y`, `${k}xy`];
        const bads = [`x^{2}y`, `xy^{2}`, `${k}x^{2}`, `${k}xy^{2}`, lin2(1, -c), `x^{2}(${f})`, `y^{2}(${f})`];
        const askNot = R.int(0, 1) === 0;
        const ans = `$${R.pick(askNot ? bads : goods)}$`;
        const ch = H.choices(R, ans, (askNot ? goods : bads).map(w => `$${w}$`));
        return {
          question: `다음 중 다항식 ${H.m(expr, '의')} 인수가 ${askNot ? '아닌' : '맞는'} 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `다항식 ${H.m(expr, '의')} 인수는 $${k}$, $x$, $y$, $${f}$와 이들의 곱이므로 정답은 ${H.m(ans.slice(1, -1), '이다')}.`
        };
      }
      if (mode === 2) {
        const v = R.pick(['x', 'a']);
        const a = R.int(1, 4), b = R.nz(-8, 8), c = R.int(1, 4), d = R.nz(-8, 8);
        const A = a * c, B = a * d + b * c, C = b * d;
        const f1 = lin(a, b, v), f2 = lin(c, d, v);
        const fac = a === c && b === d ? `(${f1})^{2}` : `(${f1})(${f2})`;
        const exp = quad(A, B, C, v);
        const wrongs = [
          quad(A, B + 2, C, v), quad(A, B - 2, C, v), quad(A, -B || 1, C, v),
          quad(A, B, -C, v), quad(A, a + c, C, v), quad(A, B, b + d || 1, v),
          quad(A + 1, B, C, v)
        ].map(w => `$${w}$`);
        const ch = H.choices(R, `$${exp}$`, wrongs);
        return {
          question: `${H.m(fac, '은는')} 어떤 다항식을 인수분해한 것인지 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `인수분해는 전개의 역과정이므로 ${H.m(fac, '을를')} 전개하면 $${exp}$이다.`
        };
      }
      const a = R.int(2, 6), b = R.nz(-5, 5), c = R.int(1, 3), d = R.nz(-4, 4);
      const f1 = lin(a, b, 'a'), f2 = lin2(c, d, 'a', 'b');
      const fac = `(${f1})(${f2})`;
      const A = a * c, B = a * d, C = b * c, D = b * d;
      const exp = H.poly([[A, 'a^{2}'], [B, 'ab'], [C, 'a'], [D, 'b']]);
      const wrongs = [
        H.poly([[A, 'a^{2}'], [-B, 'ab'], [C, 'a'], [D, 'b']]),
        H.poly([[A, 'a^{2}'], [B, 'ab'], [-C, 'a'], [D, 'b']]),
        H.poly([[A, 'a^{2}'], [B, 'ab'], [C, 'a'], [-D, 'b']]),
        H.poly([[A, 'a^{2}'], [B + C, 'ab'], [D, 'b']]),
        H.poly([[A, 'a^{2}'], [B, 'ab'], [C, 'a'], [D + 2, 'b']]),
        H.poly([[A + 1, 'a^{2}'], [B, 'ab'], [C, 'a'], [D, 'b']])
      ].map(w => `$${w}$`);
      const ch = H.choices(R, `$${exp}$`, wrongs);
      return {
        question: `식 ${H.m(fac, '은는')} 어떤 다항식을 인수분해한 것인지 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${H.m(fac, '을를')} 전개하면 $${exp}$이다.`
      };
    }
  });


  T.push({
    id: 'm3factor02',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const sub = R.int(0, 2);
        if (sub === 0) {
          const v = R.pick(['x', 'a']);
          const k = R.int(1, 6), b = R.nz(-12, 12);
          const expr = H.poly([[k, v + '^{2}'], [k * b, v]]);
          const ans = `$${k === 1 ? '' : k}${v}(${lin(1, b, v)})$`;
          const wrongs = [
            `$${k === 1 ? '' : k}${v}(${lin(1, -b, v)})$`,
            `$${v}(${lin(k, b, v)})$`,
            `$${k === 1 ? 2 : k}${v}^{2}(${lin(1, b, v)})$`,
            `$${k === 1 ? '' : k}${v}(${lin(1, k * b, v)})$`,
            `$(${lin(k, b, v)})^{2}$`,
            `$${k === 1 ? '' : k}${v}(${lin(1, b + 1, v)})$`
          ];
          const ch = H.choices(R, ans, wrongs);
          return {
            question: `다항식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `공통인수 ${H.m((k === 1 ? '' : k) + v, '으로')} 묶으면 $${expr}=${ans.slice(1, -1)}$이다.`
          };
        }
        if (sub === 1) {
          const k = R.int(2, 9), m = R.int(2, 6);
          const expr = `${k}x^{2}y^{2}-${k * m}x^{2}y`;
          const ans = `$${k}x^{2}y(y-${m})$`;
          const wrongs = [
            `$${k}x^{2}y(y+${m})$`, `$${k}xy(xy-${m})$`, `$${k}x^{2}y^{2}(1-${m}y)$`,
            `$x^{2}y(${k}y-${m})$`, `$${k}x^{2}y(y-${k * m})$`
          ];
          const ch = H.choices(R, ans, wrongs);
          return {
            question: `다항식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `공통인수 $${k}x^{2}y$로 묶으면 $${expr}=${k}x^{2}y(y-${m})$이다.`
          };
        }
        const a = R.int(2, 5), b = R.int(2, 6), c = R.int(1, 4);
        const expr = H.poly([[a, 'ax'], [b, 'bx'], [-c, 'cx']]);
        const inside = H.poly([[a, 'a'], [b, 'b'], [-c, 'c']]);
        const ans = `$x(${inside})$`;
        const wrongs = [
          `$x(${H.poly([[a, 'a'], [b, 'b'], [c, 'c']])})$`,
          `$x(${H.poly([[a, 'a'], [-b, 'b'], [-c, 'c']])})$`,
          `$ax(${H.poly([[a, ''], [b, 'b'], [-c, 'c']])})$`,
          `$x^{2}(${inside})$`,
          `$x(${H.poly([[a + 1, 'a'], [b, 'b'], [-c, 'c']])})$`
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: `다항식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `공통인수 $x$로 묶으면 $${expr}=x(${inside})$이다.`
        };
      }
      if (mode === 1) {
        const sub = R.int(0, 1);
        if (sub === 0) {
          const c = R.nz(-7, 7), k = R.nz(-6, 6);
          const f = lin(1, c, 'a');
          const expr = `xy(${f})${H.sign(k)}(${f})`;
          const ans = `$(${f})(${H.poly([[1, 'xy'], [k, '']])})$`;
          const wrongs = [
            `$(${f})(${H.poly([[1, 'xy'], [-k, '']])})$`,
            `$(${lin(1, -c, 'a')})(${H.poly([[1, 'xy'], [k, '']])})$`,
            `$xy(${f})^{2}$`,
            `$(${f})(${H.poly([[1, 'x'], [k, 'y']])})$`,
            `$(${f})(${H.poly([[1, 'xy'], [k + 1, '']])})$`
          ];
          const ch = H.choices(R, ans, wrongs);
          return {
            question: `식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `공통인수 ${H.m('(' + f + ')', '으로')} 묶으면 $${expr}=${ans.slice(1, -1)}$이다.`
          };
        }
        const p = R.int(1, 5), q = R.nz(-6, 6);
        const f = R.int(0, 1) ? lin2(1, p, 'x', 'y') : lin(1, p, 'x');
        const expr = `a(${f})${H.sign(q)}b(${f})`;
        const ans = `$(${f})(${lin2(1, q, 'a', 'b')})$`;
        const wrongs = [
          `$(${f})(${lin2(1, -q, 'a', 'b')})$`,
          `$ab(${f})(${lin(1, q, 'x')})$`,
          `$(${f})^{2}(${lin2(1, q, 'a', 'b')})$`,
          `$(${f})(${lin2(q, 1, 'a', 'b')})$`,
          `$(${f})(${lin2(1, q + 1, 'a', 'b')})$`
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: `식 ${H.m(expr, '을를')} 공통인수를 이용하여 인수분해한 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
            solution: `공통인수 ${H.m('(' + f + ')', '으로')} 묶으면 $${expr}=${ans.slice(1, -1)}$이다.`
        };
      }
      if (mode === 2) {
        const sub = R.int(0, 2);
        if (sub === 0) {
          const k = R.int(1, 7);
          const expr = `x^{4}-${k * k}x^{2}`;
          const ans = `$x^{2}(x+${k})(x-${k})$`;
          const wrongs = [
            `$x^{2}(x-${k})^{2}$`, `$x^{2}(x+${k})^{2}$`, `$x(x+${k})(x-${k})$`,
            `$(x^{2}+${k})(x^{2}-${k})$`, `$x^{2}(x+${k * k})(x-1)$`
          ];
          const ch = H.choices(R, ans, wrongs);
          return {
            question: `다항식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `공통인수 $x^{2}$으로 묶은 뒤 인수분해 공식을 이용하면 $${expr}=x^{2}(x^{2}-${k * k})=x^{2}(x+${k})(x-${k})$이다.`
          };
        }
        if (sub === 1) {
          const m = R.int(2, 4), k = R.int(2, 6);
          const expr = `${m * k * k}a^{2}b-${m}b`;
          const ans = `$${m}b(${k}a+1)(${k}a-1)$`;
          const wrongs = [
            `$${m}b(${k}a-1)^{2}$`, `$${m}b(${k * k}a+1)(a-1)$`, `$b(${m * k}a+1)(${k}a-1)$`,
            `$${m}ab(${k}a+1)(${k}a-1)$`, `$${m}b(${k}a+1)^{2}$`
          ];
          const ch = H.choices(R, ans, wrongs);
          return {
            question: `다항식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `공통인수 $${m}b$로 묶으면 $${expr}=${m}b(${k * k}a^{2}-1)=${m}b(${k}a+1)(${k}a-1)$이다.`
          };
        }
        const m = R.int(2, 5), k = R.int(1, 4);
        const expr = H.poly([[m, 'a^{3}b'], [-2 * m * k, 'a^{2}b^{2}'], [m * k * k, 'ab^{3}']]);
        const f = lin2(1, -k, 'a', 'b');
        const ans = `$${m}ab(${f})^{2}$`;
        const wrongs = [
          `$${m}ab(${lin2(1, k, 'a', 'b')})^{2}$`,
          `$${m}ab(${lin2(1, k, 'a', 'b')})(${f})$`,
          `$ab(${lin2(m, -k, 'a', 'b')})^{2}$`,
          `$${m}a^{2}b(${f})^{2}$`,
          `$${m}ab(${lin2(1, -k - 1, 'a', 'b')})^{2}$`
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: `다항식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `공통인수 $${m}ab$로 묶으면 $${expr}=${m}ab(${quad2(1, -2 * k, k * k, 'a', 'b')})=${m}ab(${f})^{2}$이다.`
        };
      }
      const p = R.int(2, 6), q = R.nz(-5, 5), k = R.int(1, 6);
      const f = lin(p, q, 'x');
      const expr = k === 1 ? `a^{2}(${f})-(${f})` : `a^{2}(${f})-${k * k}(${f})`;
      const ans = `$(${f})(a+${k})(a-${k})$`;
      const wrongs = [
        `$(${f})(a-${k})^{2}$`, `$(${f})(a+${k})^{2}$`, `$(${lin(p, -q, 'x')})(a+${k})(a-${k})$`,
        `$a(${f})(a-${k})$`, `$(${f})(a+${k * k})(a-1)$`
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: `식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `공통인수 ${H.m('(' + f + ')', '으로')} 묶으면 $${expr}=(${f})(a^{2}-${k * k})=(${f})(a+${k})(a-${k})$이다.`
      };
    }
  });


  T.push({
    id: 'm3factor03',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const sub = R.int(0, 2);
        if (sub === 0) {
          const v = R.pick(['x', 'a']);
          const a = R.int(2, 7), b = R.int(1, 9), s = R.pick([1, -1]);
          if (H.gcd(a, b) > 1) return this.gen(R);
          const expr = quad(a * a, 2 * s * a * b, b * b, v);
          const ans = `$(${lin(a, s * b, v)})^{2}$`;
          const wrongs = [
            `$(${lin(a, -s * b, v)})^{2}$`,
            `$(${lin(a, b, v)})(${lin(a, -b, v)})$`,
            `$(${lin(a * a, s * b, v)})^{2}$`,
            `$(${lin(a, s * b * b, v)})^{2}$`,
            `$${a}(${lin(1, s * b, v)})^{2}$`
          ];
          const ch = H.choices(R, ans, wrongs);
          return {
            question: `다항식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `$${expr}=(${a}${v})^{2}${s > 0 ? '+' : '-'}2 \\times ${a}${v} \\times ${b}+${b}^{2}=(${lin(a, s * b, v)})^{2}$이다.`
          };
        }
        if (sub === 1) {
          const k = R.int(2, 6), b = R.int(2, 6), s = R.pick([1, -1]);
          const expr = quad(k, 2 * s * k * b, k * b * b, 'x');
          const ans = `$${k}(${lin(1, s * b, 'x')})^{2}$`;
          const wrongs = [
            `$${k}(${lin(1, -s * b, 'x')})^{2}$`,
            `$${k}(x+${b})(x-${b})$`,
            `$(${lin(k, s * b, 'x')})^{2}$`,
            `$${k}(${lin(1, s * b * b, 'x')})^{2}$`,
            `$${k}x(${lin(1, s * b, 'x')})$`
          ];
          const ch = H.choices(R, ans, wrongs);
          return {
            question: `다항식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `공통인수 ${H.m(k, '으로')} 묶으면 $${expr}=${k}(${quad(1, 2 * s * b, b * b, 'x')})=${k}(${lin(1, s * b, 'x')})^{2}$이다.`
          };
        }
        const n = R.int(2, 8), s = R.pick([1, -1]), front = R.int(0, 1);
        const expr = front
          ? H.poly([[[1, n * n], 'x^{2}'], [[2 * s, n], 'x'], [1, '']])
          : H.poly([[1, 'x^{2}'], [[2 * s, n], 'x'], [[1, n * n], '']]);
        const ans = front
          ? `$\\left(\\frac{1}{${n}}x${s > 0 ? '+' : '-'}1\\right)^{2}$`
          : `$\\left(x${s > 0 ? '+' : '-'}\\frac{1}{${n}}\\right)^{2}$`;
        const wrongs = [
          front ? `$\\left(\\frac{1}{${n}}x${s > 0 ? '-' : '+'}1\\right)^{2}$` : `$\\left(x${s > 0 ? '-' : '+'}\\frac{1}{${n}}\\right)^{2}$`,
          `$\\left(\\frac{1}{${n * n}}x${s > 0 ? '+' : '-'}1\\right)^{2}$`,
          `$\\left(x${s > 0 ? '+' : '-'}\\frac{1}{${n * n}}\\right)^{2}$`,
          `$\\left(\\frac{1}{${n}}x+1\\right)\\left(\\frac{1}{${n}}x-1\\right)$`,
          `$\\left(x+\\frac{1}{${n}}\\right)\\left(x-\\frac{1}{${n}}\\right)$`
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: `다항식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `완전제곱식 공식을 이용하면 $${expr}=${ans.slice(1, -1)}$이다.`
        };
      }
      if (mode === 1) {
        const b = R.int(2, 15), s = R.pick([1, -1]);
        const expr = `${H.poly([[1, 'x^{2}'], [2 * s * b, 'x']])}+\\square`;
        const ans = b * b;
        return {
          question: `다항식 ${H.m(expr, '이가')} 완전제곱식이 되도록 $\\square$ 안에 알맞은 수를 구하세요.`,
          answer: ans,
          solution: `일차항의 계수의 반의 제곱이 상수항과 같아야 하므로 $\\square=\\left(\\frac{${2 * s * b}}{2}\\right)^{2}=${ans}$이다.`
        };
      }
      if (mode === 2) {
        const a = R.int(1, 5), b = R.int(2, 13);
        const expr = a === 1 ? `x^{2}+Ax+${b * b}` : `${a * a}x^{2}+Ax+${b * b}`;
        const ans = 2 * a * b;
        return {
          question: `다항식 ${H.m(expr, '이가')} 완전제곱식이 되도록 하는 양수 $A$의 값을 구하세요.`,
          answer: ans,
          solution: `$${expr}=(${a === 1 ? '' : a}x \\pm ${b})^{2}$이어야 하므로 양수 $A=2 \\times ${a} \\times ${b}=${ans}$이다.`
        };
      }
      const sub = R.int(0, 1);
      if (sub === 0) {
        const n = R.int(2, 5), m = R.int(1, 5);
        if (H.gcd(n, m) > 1) return this.gen(R);
        const cTex = H.frac(m * m, n * n);
        const expr = `a^{2}+\\square a+${cTex}`;
        const val = H.frac(2 * m, n);
        const ans = `$\\pm ${val}$`;
        const wrongs = [
          `$${val}$`, `$\\pm ${H.frac(m, n)}$`, `$\\pm ${cTex}$`,
          `$\\pm ${H.frac(4 * m, n)}$`, `$${H.frac(m, n)}$`
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: `다항식 ${H.m(expr, '이가')} 완전제곱식이 되도록 $\\square$ 안에 알맞은 수를 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${cTex}=\\left(\\pm ${H.frac(m, n)}\\right)^{2}$이므로 $\\square=\\pm 2 \\times ${H.frac(m, n)}=\\pm ${val}$이다.`
        };
      }
      const n = R.int(2, 5), b = R.int(2, 7);
      const expr = `\\frac{1}{${n * n}}x^{2}+Axy+${b * b}y^{2}`;
      const val = H.frac(2 * b, n);
      const ans = `$\\pm ${val}$`;
      const wrongs = [
        `$${val}$`, `$\\pm ${H.frac(b, n)}$`, `$\\pm ${H.frac(b * b, n * n)}$`,
        `$\\pm ${H.frac(4 * b, n)}$`, `$-${val}$`
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: `다항식 ${H.m(expr, '이가')} 완전제곱식이 되도록 하는 상수 $A$의 값을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$A=\\pm 2 \\times \\frac{1}{${n}} \\times ${b}=\\pm ${val}$이다.`
      };
    }
  });


  ;


  T.push({
    id: 'm3factor05',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const sub = R.int(0, 2);
        if (sub === 0) {
          const v = R.pick(['x', 'a']);
          const a = R.int(1, 5), b = R.int(2, 12);
          if (H.gcd(a, b) > 1) return this.gen(R);
          const rev = R.int(0, 1) === 1 && a === 1;
          const expr = rev ? `${b * b}-${v}^{2}` : `${a === 1 ? '' : a * a}${v}^{2}-${b * b}`;
          const ans = rev ? `$(${b}+${v})(${b}-${v})$` : `$(${lin(a, b, v)})(${lin(a, -b, v)})$`;
          const wrongs = rev
            ? [`$(${v}+${b})(${v}-${b})$`, `$(${b}-${v})^{2}$`, `$(${b}+${v})^{2}$`, `$(${b * b}+${v})(${b * b}-${v})$`]
            : [
              `$(${lin(a, -b, v)})^{2}$`, `$(${lin(a, b, v)})^{2}$`,
              `$(${lin(a * a, b, v)})(${lin(1, -b, v)})$`, `$(${lin(a, b * b, v)})(${lin(a, -1, v)})$`
            ];
          const ch = H.choices(R, ans, wrongs);
          return {
            question: `다항식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `$a^{2}-b^{2}=(a+b)(a-b)$ 공식을 이용하면 $${expr}=${ans.slice(1, -1)}$이다.`
          };
        }
        if (sub === 1) {
          const k = R.int(2, 6), b = R.int(2, 6);
          const expr = `${k}x^{2}-${k * b * b}`;
          const ans = `$${k}(x+${b})(x-${b})$`;
          const wrongs = [
            `$${k}(x-${b})^{2}$`, `$${k}(x+${b})^{2}$`, `$(${k}x+${b})(x-${b})$`,
            `$${k}(x+${b * b})(x-1)$`
          ];
          const ch = H.choices(R, ans, wrongs);
          return {
            question: `다항식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `공통인수 ${H.m(k, '으로')} 묶으면 $${expr}=${k}(x^{2}-${b * b})=${k}(x+${b})(x-${b})$이다.`
          };
        }
        const n = R.int(2, 6), hasY = R.int(0, 1) === 1;
        const expr = hasY ? `\\frac{1}{${n * n}}x^{2}-y^{2}` : `-x^{2}+\\frac{1}{${n * n}}`;
        const ans = hasY
          ? `$\\left(\\frac{1}{${n}}x+y\\right)\\left(\\frac{1}{${n}}x-y\\right)$`
          : `$\\left(\\frac{1}{${n}}+x\\right)\\left(\\frac{1}{${n}}-x\\right)$`;
        const wrongs = hasY
          ? [
            `$\\left(\\frac{1}{${n}}x-y\\right)^{2}$`, `$\\left(\\frac{1}{${n * n}}x+y\\right)\\left(\\frac{1}{${n * n}}x-y\\right)$`,
            `$\\left(\\frac{1}{${n}}x+y\\right)^{2}$`, `$\\frac{1}{${n}}(x+y)(x-y)$`
          ]
          : [
            `$\\left(x+\\frac{1}{${n}}\\right)\\left(x-\\frac{1}{${n}}\\right)$`,
            `$\\left(\\frac{1}{${n}}-x\\right)^{2}$`,
            `$-\\left(x-\\frac{1}{${n}}\\right)^{2}$`,
            `$\\left(\\frac{1}{${n * n}}+x\\right)\\left(\\frac{1}{${n * n}}-x\\right)$`
          ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: `다항식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `제곱의 차 공식을 이용하면 $${expr}=${ans.slice(1, -1)}$이다.`
        };
      }
      if (mode === 1 || mode === 2) {
        const a = R.nz(-10, 10), b = R.nz(-10, 10);
        if (a >= b || a + b === 0) return this.gen(R);
        const expr = quad(1, a + b, a * b, 'x');
        const ans = `$(${lin(1, a, 'x')})(${lin(1, b, 'x')})$`;
        const wrongs = [
          `$(${lin(1, -a, 'x')})(${lin(1, -b, 'x')})$`,
          `$(${lin(1, -a, 'x')})(${lin(1, b, 'x')})$`,
          `$(${lin(1, a, 'x')})(${lin(1, -b, 'x')})$`,
          `$(${lin(1, a + 1, 'x')})(${lin(1, b - 1, 'x')})$`,
          `$(${lin(1, a - 1, 'x')})(${lin(1, b + 1, 'x')})$`
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: `다항식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `곱이 $${a * b}$이고 합이 $${a + b}$인 두 수는 $${a}$, $${b}$이므로 $${expr}=${ans.slice(1, -1)}$이다.`
        };
      }
      const a = R.int(2, 8), b = R.int(2, 9);
      if (a === b) return this.gen(R);
      const s1 = R.pick([1, -1]), s2 = R.pick([1, -1]);
      const p = s1 * a, q = s2 * b;
      if (p + q === 0) return this.gen(R);
      const expr = quad(1, p + q, p * q, 'x');
      const ans = Math.abs(p);
      return {
        question: `다항식 ${H.m(expr, '을를')} 인수분해하면 $(x${p > 0 ? '+\\square' : '-\\square'})(${lin(1, q, 'x')})$일 때, 양수 $\\square$의 값을 구하세요.`,
        answer: ans,
        solution: `$${expr}=(${lin(1, p, 'x')})(${lin(1, q, 'x')})$이므로 $\\square=${ans}$이다.`
      };
    }
  });


  ;


  ;


  T.push({
    id: 'm3factor08',
    gen(R) {
      const idx = R.int(0, NAMES.length - 1);
      const [n1, n2] = NAMES[idx];
      const scene = `${n1}_${n2}`;
      const mode = R.int(0, 2);
      if (mode === 0) {
        const p = R.nz(-8, 8), q = R.nz(-8, 8);
        if (p >= q || p + q === 0) return this.gen(R);
        let r = R.nz(-8, 8), s = (p * q) / r;
        const divs = H.divisors(Math.abs(p * q));
        const pairs = [];
        for (const d of divs) {
          for (const sg of [1, -1]) {
            const u = d * sg, v = (p * q) / u;
            if (u < v && u !== p && u + v !== 0) pairs.push([u, v]);
          }
        }
        if (!pairs.length) return this.gen(R);
        [r, s] = R.pick(pairs);
        let u = R.nz(-8, 8), v = (p + q) - u;
        if (u === v || u === p || u === q || u === 0 || v === 0) return this.gen(R);
        const w1 = `(${lin(1, r)})(${lin(1, s)})`;
        const w2 = `(${lin(1, u)})(${lin(1, v)})`;
        const orig = quad(1, p + q, p * q);
        const ans = `$(${lin(1, p)})(${lin(1, q)})$`;
        const wrongs = [
          `$(${lin(1, -p)})(${lin(1, -q)})$`,
          `$(${lin(1, -p)})(${lin(1, q)})$`,
          `$(${lin(1, p)})(${lin(1, -q)})$`,
          `$${w1}$`, `$${w2}$`
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          scene,
          question: `$x^{2}$의 계수가 $1$인 어떤 이차식을 인수분해하는데 ${n1}이는 $x$의 계수를 잘못 보아 ${H.m(w1, '으로')} 인수분해하였고, ${n2}이는 상수항을 잘못 보아 ${H.m(w2, '으로')} 인수분해하였습니다. 처음 이차식을 바르게 인수분해한 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${n1}이가 전개한 식 $${quad(1, r + s, r * s)}$에서 상수항은 $${p * q}$이고, ${n2}이가 전개한 식 $${quad(1, u + v, u * v)}$에서 $x$의 계수는 $${p + q}$이다. 따라서 처음 이차식은 $${orig}=${ans.slice(1, -1)}$이다.`
        };
      }
      if (mode === 1) {
        const k = R.int(2, 4), p = R.nz(-7, 7), q = R.nz(-7, 7);
        if (p >= q || p + q === 0) return this.gen(R);
        const divs = H.divisors(Math.abs(p * q));
        const pairs = [];
        for (const d of divs) {
          for (const sg of [1, -1]) {
            const u = d * sg, v = (p * q) / u;
            if (u < v && u !== p && u + v !== 0) pairs.push([u, v]);
          }
        }
        if (!pairs.length) return this.gen(R);
        const [r, s] = R.pick(pairs);
        const u = R.nz(-7, 7), v = (p + q) - u;
        if (u === v || u === p || u === q || u === 0 || v === 0) return this.gen(R);
        const w1 = `${k}(${lin(1, r)})(${lin(1, s)})`;
        const w2 = `${k}(${lin(1, u)})(${lin(1, v)})`;
        const orig = quad(k, k * (p + q), k * p * q);
        const ans = `$${k}(${lin(1, p)})(${lin(1, q)})$`;
        const wrongs = [
          `$${k}(${lin(1, -p)})(${lin(1, -q)})$`,
          `$${k}(${lin(1, -p)})(${lin(1, q)})$`,
          `$${k}(${lin(1, p)})(${lin(1, -q)})$`,
          `$(${lin(1, p)})(${lin(1, q)})$`
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          scene,
          question: `$x$에 대한 어떤 이차식을 ${n1}이는 $x$의 계수를 잘못 보고 ${H.m(w1, '으로')} 인수분해하였고, ${n2}이는 상수항을 잘못 보고 ${H.m(w2, '으로')} 인수분해하였습니다. 처음 이차식을 바르게 인수분해한 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${n1}이의 식에서 상수항은 $${k * p * q}$이고, ${n2}이의 식에서 $x$의 계수는 $${k * (p + q)}$이므로 처음 이차식은 $${orig}=${ans.slice(1, -1)}$이다.`
        };
      }
      const a = R.int(2, 3), b = R.nz(-5, 5), d = R.nz(-5, 5);
      if (H.gcd(a, b) > 1 || a * d + b === 0) return this.gen(R);
      const C = b * d, B = a * d + b;
      const b1 = -b, d1 = -d;
      if (a * d1 + b1 === B) return this.gen(R);
      const d2 = d + R.pick([1, -1]);
      if (d2 === 0) return this.gen(R);
      const b2 = B - a * d2;
      if (b2 === 0 || b2 * d2 === C) return this.gen(R);
      const w1 = `(${lin(a, b1)})(${lin(1, d1)})`;
      const w2 = `(${lin(a, b2)})(${lin(1, d2)})`;
      const orig = quad(a, B, C);
      const ans = `$(${lin(a, b)})(${lin(1, d)})$`;
      const wrongs = [
        `$${w1}$`, `$${w2}$`,
        `$(${lin(a, -b)})(${lin(1, d)})$`,
        `$(${lin(a, b)})(${lin(1, -d)})$`,
        `$(${lin(1, b)})(${lin(a, d)})$`
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        scene,
        question: `$x^{2}$의 계수가 $${a}$인 어떤 이차식을 ${n1}이는 $x$의 계수를 잘못 보아 ${H.m(w1, '으로')} 인수분해하였고, ${n2}이는 상수항을 잘못 보아 ${H.m(w2, '으로')} 인수분해하였습니다. 처음 이차식을 바르게 인수분해한 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${n1}이의 식을 전개하면 상수항은 $${C}$이고, ${n2}이의 식을 전개하면 $x$의 계수는 $${B}$이다. 따라서 처음 이차식은 $${orig}=${ans.slice(1, -1)}$이다.`
      };
    }
  });


  T.push({
    id: 'm3factor09',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const sub = R.int(0, 2);
        const v = R.pick(['x', 'a']);
        if (sub === 0) {
          const p = R.nz(-5, 5), k = R.int(2, 8);
          if (p + k === 0 || p - k === 0) return this.gen(R);
          const f = lin(1, p, v);
          const expr = `(${f})^{2}-${k * k}`;
          const ans = `$(${lin(1, p + k, v)})(${lin(1, p - k, v)})$`;
          const wrongs = [
            `$(${lin(1, p - k, v)})^{2}$`, `$(${lin(1, p + k, v)})^{2}$`,
            `$(${lin(1, -p + k, v)})(${lin(1, -p - k, v)})$`,
            `$(${lin(1, p + k * k, v)})(${lin(1, p - 1, v)})$`
          ];
          const ch = H.choices(R, ans, wrongs);
          return {
            question: `식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `$${f}=A$로 놓으면 $${expr}=A^{2}-${k * k}=(A+${k})(A-${k})=${ans.slice(1, -1)}$이다.`
          };
        }
        if (sub === 1) {
          const p = R.nz(-6, 6), k = R.nz(-7, 7);
          if (p + k === 0) return this.gen(R);
          const f = lin(1, p, v);
          const expr = `(${f})^{2}${H.sign(2 * k)}(${f})+${k * k}`;
          const ans = `$(${lin(1, p + k, v)})^{2}$`;
          const wrongs = [
            `$(${lin(1, p - k, v)})^{2}$`,
            `$(${lin(1, p + k, v)})(${lin(1, p - k, v)})$`,
            `$(${lin(1, k, v)})^{2}$`,
            `$(${lin(1, p + 2 * k, v)})^{2}$`
          ];
          const ch = H.choices(R, ans, wrongs);
          return {
            question: `식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `$${f}=A$로 놓으면 $${expr}=A^{2}${H.sign(2 * k)}A+${k * k}=(A${H.sign(k)})^{2}=${ans.slice(1, -1)}$이다.`
          };
        }
        const m = R.int(2, 5), c = R.int(1, 3), r = R.int(2, 4), s = r + 1;
        if (H.gcd(m, c + r) > 1 || H.gcd(m, s - c) > 1) return this.gen(R);
        const f = lin(m, -c, 'a');
        const expr = `(${f})^{2}-(${f})-${r * s}`;
        const ans = `$(${lin(m, -c + r, 'a')})(${lin(m, -c - s, 'a')})$`;
        const wrongs = [
          `$(${lin(m, -c - r, 'a')})(${lin(m, -c + s, 'a')})$`,
          `$(${lin(m, r, 'a')})(${lin(m, -s, 'a')})$`,
          `$(${lin(m, -c + r, 'a')})(${lin(m, -c + s, 'a')})$`,
          `$(${lin(m, -c - r, 'a')})(${lin(m, -c - s, 'a')})$`
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: `식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${f}=A$로 놓으면 $${expr}=A^{2}-A-${r * s}=(A+${r})(A-${s})=${ans.slice(1, -1)}$이다.`
        };
      }
      if (mode === 1) {
        const a = R.int(1, 3), b = R.nz(-4, 4), p = R.nz(-5, 5), q = R.nz(-5, 5);
        if (p + q === 0) return this.gen(R);
        const A = lin2(a, b);
        const expr = `(${A})(${A}${H.sign(p + q)})${H.sign(p * q)}`;
        const f1 = H.poly([[a, 'x'], [b, 'y'], [p, '']]);
        const f2 = H.poly([[a, 'x'], [b, 'y'], [q, '']]);
        const ans = p === q ? `$(${f1})^{2}$` : `$(${f1})(${f2})$`;
        const wrongs = [
          `$(${H.poly([[a, 'x'], [b, 'y'], [-p, '']])})(${H.poly([[a, 'x'], [b, 'y'], [-q, '']])})$`,
          `$(${H.poly([[a, 'x'], [b, 'y'], [-p, '']])})(${f2})$`,
          `$(${f1})(${H.poly([[a, 'x'], [b, 'y'], [-q, '']])})$`,
          `$(${H.poly([[a, 'x'], [-b, 'y'], [p, '']])})(${H.poly([[a, 'x'], [-b, 'y'], [q, '']])})$`,
          `$(${H.poly([[a, 'x'], [b, 'y'], [p + q, '']])})(${H.poly([[a, 'x'], [b, 'y'], [p * q, '']])})$`
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: `식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${A}=A$로 놓으면 $${expr}=A(A${H.sign(p + q)})${H.sign(p * q)}=(A${H.sign(p)})(A${H.sign(q)})=${ans.slice(1, -1)}$이다.`
        };
      }
      if (mode === 2) {
        const sub = R.int(0, 1);
        if (sub === 0) {
          const p = R.int(3, 6), q = p - 1, c = R.int(1, 5);
          const f1 = lin(p, c, 'x'), f2 = lin(q, -c, 'x');
          const expr = `(${f1})^{2}-(${f2})^{2}`;
          const ans = `$${p + q}x(${lin(1, 2 * c, 'x')})$`;
          const wrongs = [
            `$${p + q}x(${lin(1, -2 * c, 'x')})$`,
            `$(${lin(p + q, 2 * c, 'x')})(${lin(1, -2 * c, 'x')})$`,
            `$${p + q}(${lin(1, 2 * c, 'x')})$`,
            `$${p - q}x(${lin(p + q, 2 * c, 'x')})$`
          ];
          const ch = H.choices(R, ans, wrongs);
          return {
            question: `식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `$${f1}=A$, $${f2}=B$로 놓으면 $A^{2}-B^{2}=(A+B)(A-B)=${p + q}x(${lin(1, 2 * c, 'x')})$이다.`
          };
        }
        const p = R.nz(-6, 6), q = R.nz(-6, 6);
        const f1 = lin(1, p, 'x'), f2 = lin(1, q, 'y');
        const expr = `(${f1})^{2}-(${f2})^{2}`;
        const s1 = H.poly([[1, 'x'], [1, 'y'], [p + q, '']]);
        const s2 = H.poly([[1, 'x'], [-1, 'y'], [p - q, '']]);
        const ans = `$(${s1})(${s2})$`;
        const wrongs = [
          `$(${H.poly([[1, 'x'], [1, 'y'], [p - q, '']])})(${H.poly([[1, 'x'], [-1, 'y'], [p + q, '']])})$`,
          `$(${H.poly([[1, 'x'], [1, 'y'], [-p - q, '']])})(${s2})$`,
          `$(${s1})(${H.poly([[1, 'x'], [1, 'y'], [p - q, '']])})$`,
          `$(${s2})^{2}$`
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: `식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `제곱의 차 공식을 이용하면 $${expr}=\\left\\lbrace(${f1})+(${f2})\\right\\rbrace\\left\\lbrace(${f1})-(${f2})\\right\\rbrace=${ans.slice(1, -1)}$이다.`
        };
      }
      const p = R.int(1, 3), q = R.nz(-3, 3), r = R.int(2, 3), s = R.nz(-3, 3), k = R.int(2, 3);
      if (H.gcd(p + r, q + s) > 1 || H.gcd(p + k * r, q + k * s) > 1) return this.gen(R);
      const A = lin(p, q, 'x'), B = lin(r, s, 'x');
      const expr = `(${A})^{2}+${k + 1}(${A})(${B})+${k}(${B})^{2}`;
      const f1 = lin(p + r, q + s, 'x'), f2 = lin(p + k * r, q + k * s, 'x');
      const ans = `$(${f1})(${f2})$`;
      const wrongs = [
        `$(${lin(p - r, q - s, 'x')})(${f2})$`,
        `$(${f1})(${lin(p - k * r, q - k * s, 'x')})$`,
        `$(${lin(p + r, q - s, 'x')})(${lin(p + k * r, q - k * s, 'x')})$`,
        `$(${f1})^{2}$`
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: `식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${A}=A$, $${B}=B$로 놓으면 $A^{2}+${k + 1}AB+${k}B^{2}=(A+B)(A+${k}B)=${ans.slice(1, -1)}$이다.`
      };
    }
  });


  T.push({
    id: 'm3factor10',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const useAB = R.int(0, 1) === 1;
        const v1 = useAB ? 'a' : 'x', v2 = useAB ? 'b' : 'y';
        const p = R.nz(-6, 6), q = R.nz(-6, 6);
        const expr = H.poly([[1, v1 + v2], [q, v1], [p, v2], [p * q, '']]);
        const f1 = lin(1, p, v1), f2 = lin(1, q, v2);
        const ans = `$(${f1})(${f2})$`;
        const wrongs = [
          `$(${lin(1, -p, v1)})(${lin(1, -q, v2)})$`,
          `$(${lin(1, -p, v1)})(${f2})$`,
          `$(${f1})(${lin(1, -q, v2)})$`,
          `$(${lin(1, q, v1)})(${lin(1, p, v2)})$`
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: `다항식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `두 항씩 묶으면 $${expr}=${v1}(${f2})${H.sign(p)}(${f2})=(${f1})(${f2})$이다.`
        };
      }
      if (mode === 1) {
        const k = R.int(1, 5), s = R.pick([1, -1]);
        const expr = H.poly([[1, 'x^{2}'], [-k * k, 'y^{2}'], [-1, 'x'], [-s * k, 'y']]);
        const cFactor = lin2(1, s * k);
        const oFactor = H.poly([[1, 'x'], [-s * k, 'y'], [-1, '']]);
        const ans = `$(${cFactor})(${oFactor})$`;
        const wrongs = [
          `$(${cFactor})(${H.poly([[1, 'x'], [-s * k, 'y'], [1, '']])})$`,
          `$(${lin2(1, -s * k)})(${H.poly([[1, 'x'], [s * k, 'y'], [-1, '']])})$`,
          `$(${cFactor})(${H.poly([[1, 'x'], [s * k, 'y'], [-1, '']])})$`,
          `$(${H.poly([[1, 'x'], [s * k, 'y'], [-1, '']])})(${oFactor})$`
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: `다항식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$x^{2}-${k * k}y^{2}=(${lin2(1, k)})(${lin2(1, -k)})$이므로 $${expr}=(${cFactor})(${oFactor})$이다.`
        };
      }
      const p = R.int(1, 4), q = R.nz(-4, 4), r = R.int(1, 4), s = R.nz(-4, 4);
      if (H.gcd(p, q) > 1 || H.gcd(r, s) > 1) return this.gen(R);
      const expr = H.poly([[p * r, 'ax'], [p * s, 'ay'], [q * r, 'bx'], [q * s, 'by']]);
      const f1 = lin2(p, q, 'a', 'b'), f2 = lin2(r, s, 'x', 'y');
      const ans = `$(${f1})(${f2})$`;
      const wrongs = [
        `$(${lin2(p, -q, 'a', 'b')})(${lin2(r, -s, 'x', 'y')})$`,
        `$(${lin2(p, -q, 'a', 'b')})(${f2})$`,
        `$(${f1})(${lin2(r, -s, 'x', 'y')})$`,
        `$(${lin2(p, s, 'a', 'b')})(${lin2(r, q, 'x', 'y')})$`
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: `다항식 ${H.m(expr, '을를')} 인수분해한 것을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `두 항씩 묶으면 $${expr}=${p}a(${f2})${H.sign(q)}b(${f2})=(${f1})(${f2})$이다.`
      };
    }
  });


  ;


  T.push({
    id: 'm3factor12',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const sub = R.int(0, 1);
        if (sub === 0) {
          const m = R.int(5, 45), s = R.pick([1, -1]);
          const sumOrDiff = R.int(2, 9) * 10;
          const b = R.int(11, 39);
          const a = s === 1 ? sumOrDiff - b : sumOrDiff + b;
          if (a <= 0 || a === b) return this.gen(R);
          const expr = `${m} \\times ${a}${s > 0 ? '+' : '-'}${m} \\times ${b}`;
          const ans = m * sumOrDiff;
          return {
            question: `인수분해를 이용하여 ${H.m(expr, '을를')} 계산한 값을 구하세요.`,
            answer: ans,
            solution: `공통인수 ${H.m(m, '으로')} 묶으면 $${expr}=${m} \\times (${a}${s > 0 ? '+' : '-'}${b})=${m} \\times ${sumOrDiff}=${ans}$이다.`
          };
        }
        const m = R.int(12, 40), diff = R.int(3, 9);
        const b = R.int(11, 49) / 10;
        if (Number.isInteger(b)) return this.gen(R);
        const a = Number((b + diff).toFixed(1));
        const expr = `${m} \\times ${a}-${m} \\times ${b}`;
        const ans = m * diff;
        return {
          question: `인수분해를 이용하여 ${H.m(expr, '을를')} 계산한 값을 구하세요.`,
          answer: ans,
          solution: `공통인수 ${H.m(m, '으로')} 묶으면 $${expr}=${m} \\times (${a}-${b})=${m} \\times ${diff}=${ans}$이다.`
        };
      }
      if (mode === 1) {
        const base = R.pick([50, 60, 70, 80, 90, 100]);
        const b = R.int(2, 9), s = R.pick([1, -1]);
        const a = base - s * b;
        const form = R.int(0, 1);
        const expr = form === 0
          ? `${a}^{2}${s > 0 ? '+' : '-'}2 \\times ${a} \\times ${b}+${b}^{2}`
          : `${a}^{2}${s > 0 ? '+' : '-'}${2 * b} \\times ${a}+${b}^{2}`;
        const ans = base * base;
        return {
          question: `인수분해 공식을 이용하여 ${H.m(expr, '을를')} 계산한 값을 구하세요.`,
          answer: ans,
          solution: `$a^{2}${s > 0 ? '+' : '-'}2ab+b^{2}=(a${s > 0 ? '+' : '-'}b)^{2}$을 이용하면 $${expr}=(${a}${s > 0 ? '+' : '-'}${b})^{2}=${base}^{2}=${ans}$이다.`
        };
      }
      const base = R.pick([100, 200]), b = R.int(2, 9);
      const a = base + b;
      const expr = `${a}^{2}-${2 * b} \\times ${a}+${b}^{2}=(${a}-\\square)^{2}`;
      return {
        question: `인수분해 공식을 이용하여 계산하는 식 $${expr}$에서 양수 $\\square$의 값을 구하세요.`,
        answer: b,
        solution: `$${a}^{2}-2 \\times ${a} \\times ${b}+${b}^{2}=(${a}-${b})^{2}$이므로 $\\square=${b}$이다.`
      };
    }
  });


  ;


  T.push({
    id: 'm3factor14',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const sub = R.int(0, 2);
        if (sub === 0) {
          const base = R.pick([20, 30, 50, 100, 200]), k = R.int(2, 9), s = R.pick([1, -1]);
          const xVal = base - s * k;
          const expr = quad(1, 2 * s * k, k * k, 'x');
          const ans = base * base;
          return {
            question: `$x=${xVal}$일 때, 인수분해 공식을 이용하여 다항식 ${H.m(expr, '의')} 값을 구하세요.`,
            answer: ans,
            solution: `$${expr}=(x${H.sign(s * k)})^{2}=(${xVal}${H.sign(s * k)})^{2}=${base}^{2}=${ans}$이다.`
          };
        }
        if (sub === 1) {
          const p = R.int(3, 8), q = R.int(2, 7);
          const aVal = 10 + q;
          const expr = quad(1, p - q, -p * q, 'a');
          const ans = (aVal + p) * 10;
          return {
            question: `$a=${aVal}$일 때, 인수분해 공식을 이용하여 다항식 ${H.m(expr, '의')} 값을 구하세요.`,
            answer: ans,
            solution: `$${expr}=(a+${p})(a-${q})=(${aVal}+${p})(${aVal}-${q})=${aVal + p} \\times 10=${ans}$이다.`
          };
        }
        const sum = R.pick([10, 20]), b = R.int(11, 49) / 10;
        if (Number.isInteger(b)) return this.gen(R);
        const a = Number((sum - b).toFixed(1));
        const ans = sum * sum;
        return {
          question: `$x=${a}$, $y=${b}$일 때, 인수분해 공식을 이용하여 $x^{2}+2xy+y^{2}$의 값을 구하세요.`,
          answer: ans,
          solution: `$x^{2}+2xy+y^{2}=(x+y)^{2}=(${a}+${b})^{2}=${sum}^{2}=${ans}$이다.`
        };
      }
      if (mode === 1) {
        const sub = R.int(0, 1);
        if (sub === 0) {
          const a = R.int(2, 7), b = R.pick([2, 3, 5, 6, 7]);
          const ans = `$${4 * a}\\sqrt{${b}}$`;
          const wrongs = [
            `$${2 * a}\\sqrt{${b}}$`, `$${8 * a}\\sqrt{${b}}$`,
            `$${4 * a * b}$`, `$-${4 * a}\\sqrt{${b}}$`
          ];
          const ch = H.choices(R, ans, wrongs);
          return {
            question: `$x=${a}+\\sqrt{${b}}$, $y=${a}-\\sqrt{${b}}$일 때, $x^{2}-y^{2}$의 값을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `$x+y=${2 * a}$, $x-y=2\\sqrt{${b}}$이므로 $x^{2}-y^{2}=(x+y)(x-y)=${2 * a} \\times 2\\sqrt{${b}}=${4 * a}\\sqrt{${b}}$이다.`
          };
        }
        const pairs = [[6, 3], [5, 2], [7, 3], [10, 5], [6, 2], [7, 2]];
        const [p, q] = R.pick(pairs);
        const g = H.gcd(p, q), rad = (p * q) / (g * g), coef = 4 * g;
        const ans = `$-${coef}\\sqrt{${rad}}$`;
        const wrongs = [
          `$${coef}\\sqrt{${rad}}$`, `$-${2 * g}\\sqrt{${rad}}$`,
          `$${2 * g}\\sqrt{${rad}}$`, `$-${coef * rad}$`
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: `$x=\\sqrt{${p}}-\\sqrt{${q}}$, $y=\\sqrt{${p}}+\\sqrt{${q}}$일 때, $x^{2}-y^{2}$의 값을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$x+y=2\\sqrt{${p}}$, $x-y=-2\\sqrt{${q}}$이므로 $x^{2}-y^{2}=(x+y)(x-y)=2\\sqrt{${p}} \\times (-2\\sqrt{${q}})=-${coef}\\sqrt{${rad}}$이다.`
        };
      }
      if (mode === 2) {
        const pairs = [[2, 1], [3, 2], [5, 2], [6, 5], [7, 6]];
        const [p, m] = R.pick(pairs);
        const c = m === 1 ? '1' : `\\sqrt{${m}}`;
        const diff = p - m;
        let ans, wrongs;
        if (diff === 1 && m === 1) {
          ans = `$-4\\sqrt{${p}}$`;
          wrongs = [`$4\\sqrt{${p}}$`, `$-2\\sqrt{${p}}$`, `$2\\sqrt{${p}}$`, `$-4$`];
        } else if (diff === 1) {
          ans = `$-4\\sqrt{${p * m}}$`;
          wrongs = [`$4\\sqrt{${p * m}}$`, `$-2\\sqrt{${p * m}}$`, `$2\\sqrt{${p * m}}$`, `$-4\\sqrt{${p}}$`];
        } else {
          ans = `$-\\frac{4\\sqrt{${p * m}}}{${diff * diff}}$`;
          wrongs = [
            `$\\frac{4\\sqrt{${p * m}}}{${diff * diff}}$`,
            `$-\\frac{2\\sqrt{${p * m}}}{${diff}}$`,
            `$\\frac{2\\sqrt{${p * m}}}{${diff}}$`,
            `$-4\\sqrt{${p * m}}$`
          ];
        }
        const ch = H.choices(R, ans, wrongs);
        return {
          question: `$a=\\frac{1}{\\sqrt{${p}}+${c}}$, $b=\\frac{1}{\\sqrt{${p}}-${c}}$일 때, $a^{2}-b^{2}$의 값을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `분모를 유리화하면 $a=\\frac{\\sqrt{${p}}-${c}}{${diff}}$, $b=\\frac{\\sqrt{${p}}+${c}}{${diff}}$이므로 $a^{2}-b^{2}=(a+b)(a-b)=${ans.slice(1, -1)}$이다.`
        };
      }
      const k = R.int(2, 10), m = R.int(2, 9);
      const pairs = [[2, 3], [3, 2], [2, 5], [3, 5], [2, 7], [5, 3]];
      const [p, q] = R.pick(pairs);
      const ans = `$${k * m}\\sqrt{${p * q}}$`;
      const wrongs = [
        `$${m}\\sqrt{${p * q}}$`, `$${2 * k * m}\\sqrt{${p * q}}$`,
        `$${k * m * p * q}$`, `$${k + m}\\sqrt{${p * q}}$`
      ];
      const ch = H.choices(R, ans, wrongs);
      return {
        question: `$x+y=\\sqrt{${p}}$, $x-y=${m}\\sqrt{${q}}$일 때, $${k}x^{2}-${k}y^{2}$의 값을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${k}x^{2}-${k}y^{2}=${k}(x+y)(x-y)=${k} \\times \\sqrt{${p}} \\times ${m}\\sqrt{${q}}=${k * m}\\sqrt{${p * q}}$이다.`
      };
    }
  });

  return {
    unit: 'm3_factor',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m3factor01","m3factor02","m3factor03","m3factor05","m3factor08","m3factor09","m3factor10","m3factor12","m3factor14"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

