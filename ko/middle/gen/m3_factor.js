(()=>{})();

(function (REGISTER, H) {

(function (REGISTER0, H0) {
const J = (x, p) => { try { return H0.josa(x, p); } catch (e) { return p; } };
const H = Object.assign({}, H0, { josa: J, m: (x, p) => '$' + x + '$' + (p ? J(x, p) : '') });
const TX_RAW = (s) => typeof s !== 'string' ? s : s.replace(/\$\$/g, '$').replace(/\\[;,]/g, ' ').replace(/(건우|윤서|진수|병호|민호|시우|지수|연우|서아|윤아|수아|지호|준우|은서|예서|태호|민서|현우|재호|승우|지우|서우|민지)이(?=가|네|는|의)/g, '$1').replace(/ \/\/ /g, ' \\parallel ').replace(/\\therefore\s*/g, '').replace(/\\(max|min)/g, '\\mathrm{$1}');
const fixReportedKoreanText = (s) => typeof s !== 'string' ? s : s.replace(/(?<![0-9])1([a-z])(?=[^a-zA-Z0-9]|$)/g, '$1');
const TX = (s) => fixReportedKoreanText(TX_RAW(s));
const SP = (q) => typeof q !== 'string' ? q : q.split(String.fromCharCode(92,32)).join(' ').replace(new RegExp(String.fromCharCode(92,92)+'(times|div|le|ge|pm|angle|triangle)(?=[a-su-zA-Z0-9]{1}(?![a-z]))','g'), String.fromCharCode(92)+'$1 ');
const END = (q) => typeof q !== 'string' ? q : q.replace(/(나타내|써넣으|고치)세요/g, (m, v) => v === '써넣으' ? m : v === '고치' ? '고쳐 보세요' : '나타내어 보세요').replace(/푸세요/g, '풀어 보세요');
const REG = (g) => { const orig = g.make; const gd = H0.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = SP(END(TX(r.question))); r.solution = SP(r.solution); if (r.choices) r.choices = r.choices.map(SP); r.solution = TX(r.solution); if (r.choices) r.choices = r.choices.map(c => TX(typeof c === 'string' && !c.includes('$') && new RegExp(String.fromCharCode(92,92)+'(frac|sqrt|times|overline|angle|pi)').test(c) && !/[가-힣]/.test(c) ? '$' + c + '$' : c)); if (r.figure && /[0-9]\/[0-9]/.test(JSON.stringify(r.figure.input))) throw new Error('그림 슬래시 분수'); const I = r.figure && r.figure.input; if (I) { const same = (x, y) => x !== undefined && x === y; if ([...[].concat(I.dims || []), ...[].concat(I.ticks || []), ...[].concat(I.segments || [])].some(d => same(d.from, d.to) || same(d[0], d[1])) || [].concat(I.angles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2)) || [].concat(I.rightAngles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2))) throw new Error('점 이름 겹침'); const L = (I.pointLabels || []).map(x => typeof x === 'string' ? x : x.point); if (I.points && new Set(L).size !== L.length) throw new Error('점 이름 겹침'); } if (/undefined|NaN|\[object/.test(JSON.stringify(r))) throw new Error('값없음'); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER, H) {
REGISTER((function (H) {
  const T = [];
  ;
  ;
  T.push({
    id: 'c1m3factorn063', gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const k = R.int(2, 7), a = R.int(1, 5), b = R.nz(-5, 5);
        if (H.gcd(a, Math.abs(b)) !== 1) return this.gen(R);
        const [u, v] = R.pick([['a', 'b'], ['x', 'y']]);
        const expr = H.poly([[k * a, u + '^{2}' + v], [k * b, u + v + '^{2}']]);
        const corr = `${k}${u}${v}\\left(${H.poly([[a, u], [b, v]])}\\right)`;
        const w = [
          `${k}${u}${v}\\left(${H.poly([[a, u], [-b, v]])}\\right)`,
          `${u}${v}\\left(${H.poly([[k * a, u], [b, v]])}\\right)`,
          `${k}${u}\\left(${H.poly([[a, u + v], [k * b, v + '^{2}']])}\\right)`,
          `${k}${u}^{2}${v}\\left(${H.poly([[a, ''], [b, v]])}\\right)`,
          `${k}${u}${v}\\left(${H.poly([[b, u], [a, v]])}\\right)`
        ];
        const ch = H.choices(R, '$' + corr + '$', w.map(x => '$' + x + '$'));
        return {
          question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
          choices: ch.choices, answer: ch.answer,
          solution: `공통인수 $${k}${u}${v}$로 묶으면 $${expr}=${corr}$이다.`
        };
      }
      if (m === 1) {
        const a = R.int(2, 6), b = R.nz(-6, 6), c = R.nz(-6, 6);
        if (H.gcd(H.gcd(a, Math.abs(b)), Math.abs(c)) !== 1) return this.gen(R);
        const expr = H.poly([[a, 'x^{2}y'], [b, 'xy^{2}'], [c, 'xy']]);
        const corr = `xy\\left(${H.poly([[a, 'x'], [b, 'y'], [c, '']])}\\right)`;
        const w = [
          `xy\\left(${H.poly([[a, 'x'], [-b, 'y'], [c, '']])}\\right)`,
          `xy\\left(${H.poly([[a, 'x'], [b, 'y'], [-c, '']])}\\right)`,
          `x\\left(${H.poly([[a, 'xy'], [b, 'y^{2}'], [c, '']])}\\right)`,
          `y\\left(${H.poly([[a, 'x^{2}'], [b, 'xy'], [c, '']])}\\right)`,
          `xy\\left(${H.poly([[a, 'x^{2}'], [b, 'y^{2}'], [c, '']])}\\right)`
        ];
        const ch = H.choices(R, '$' + corr + '$', w.map(x => '$' + x + '$'));
        return {
          question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
          choices: ch.choices, answer: ch.answer,
          solution: `공통인수 $xy$로 묶으면 $${expr}=${corr}$이다.`
        };
      }
      const k1 = R.nz(-5, 5), k2 = R.nz(-5, 5);
      const p1 = H.poly([[1, 'x'], [k1, 'y']]);
      const p2 = H.poly([[1, 'a'], [k2, 'b']]);
      const expr = `a\\left(${p1}\\right)${H.sign(H.poly([[k2, 'b']]))}\\left(${p1}\\right)`;
      const corr = `\\left(${p2}\\right)\\left(${p1}\\right)`;
      const w = [
        `\\left(${H.poly([[1, 'a'], [-k2, 'b']])}\\right)\\left(${p1}\\right)`,
        `\\left(${p2}\\right)\\left(${H.poly([[1, 'x'], [-k1, 'y']])}\\right)`,
        `ab\\left(${p1}\\right)`,
        `\\left(${H.poly([[1, 'a'], [-k2, 'b']])}\\right)\\left(${H.poly([[1, 'x'], [-k1, 'y']])}\\right)`,
        `\\left(${H.poly([[1, 'a'], [k1, 'b']])}\\right)\\left(${H.poly([[1, 'x'], [k2, 'y']])}\\right)`
      ];
      const ch = H.choices(R, '$' + corr + '$', w.map(x => '$' + x + '$'));
      return {
        question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
        choices: ch.choices, answer: ch.answer,
        solution: `공통인수 $\\left(${p1}\\right)$로 묶으면 $${expr}=${corr}$이다.`
      };
    }
  });
  T.push({
    id: 'c1m3factorn064', gen(R) {
      const m = R.int(0, 3);
      const v = R.pick(['x', 'a']);
      if (m === 0) {
        const a = R.int(1, 5), b = R.nz(-9, 9);
        if (H.gcd(a, Math.abs(b)) !== 1) return this.gen(R);
        const expr = H.poly([[a * a, v + '^{2}'], [2 * a * b, v], [b * b, '']]);
        const corr = `\\left(${H.poly([[a, v], [b, '']])}\\right)^{2}`;
        const w = [
          `\\left(${H.poly([[a, v], [-b, '']])}\\right)^{2}`,
          `\\left(${H.poly([[a, v], [b, '']])}\\right)\\left(${H.poly([[a, v], [-b, '']])}\\right)`,
          `\\left(${H.poly([[a * a, v], [b, '']])}\\right)^{2}`,
          `\\left(${H.poly([[a, v], [b * b, '']])}\\right)^{2}`,
          `\\left(${H.poly([[1, v], [a * b, '']])}\\right)^{2}`
        ];
        const ch = H.choices(R, '$' + corr + '$', w.map(x => '$' + x + '$'));
        return {
          question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
          choices: ch.choices, answer: ch.answer,
          solution: `$${expr}=${corr}$이다.`
        };
      }
      if (m === 1) {
        const k = R.int(2, 5), b = R.nz(-7, 7);
        const expr = H.poly([[k, v + '^{2}'], [2 * k * b, v], [k * b * b, '']]);
        const corr = `${k}\\left(${H.poly([[1, v], [b, '']])}\\right)^{2}`;
        const w = [
          `${k}\\left(${H.poly([[1, v], [-b, '']])}\\right)^{2}`,
          `\\left(${H.poly([[k, v], [b, '']])}\\right)^{2}`,
          `${k}\\left(${H.poly([[1, v], [b, '']])}\\right)\\left(${H.poly([[1, v], [-b, '']])}\\right)`,
          `${k}\\left(${H.poly([[1, v], [b * b, '']])}\\right)^{2}`,
          `\\left(${H.poly([[k, v], [k * b, '']])}\\right)^{2}`
        ];
        const ch = H.choices(R, '$' + corr + '$', w.map(x => '$' + x + '$'));
        return {
          question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
          choices: ch.choices, answer: ch.answer,
          solution: `공통인수 $${k}$로 묶어 인수분해하면 $${expr}=${corr}$이다.`
        };
      }
      if (m === 2) {
        const a = R.int(1, 5), b = R.nz(-7, 7);
        if (H.gcd(a, Math.abs(b)) !== 1) return this.gen(R);
        const expr = H.poly([[a * a, 'x^{2}'], [2 * a * b, 'xy'], [b * b, 'y^{2}']]);
        const corr = `\\left(${H.poly([[a, 'x'], [b, 'y']])}\\right)^{2}`;
        const w = [
          `\\left(${H.poly([[a, 'x'], [-b, 'y']])}\\right)^{2}`,
          `\\left(${H.poly([[a, 'x'], [b, 'y']])}\\right)\\left(${H.poly([[a, 'x'], [-b, 'y']])}\\right)`,
          `\\left(${H.poly([[a * a, 'x'], [b, 'y']])}\\right)^{2}`,
          `\\left(${H.poly([[a, 'x'], [b * b, 'y']])}\\right)^{2}`,
          `\\left(${H.poly([[1, 'x'], [a * b, 'y']])}\\right)^{2}`
        ];
        const ch = H.choices(R, '$' + corr + '$', w.map(x => '$' + x + '$'));
        return {
          question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
          choices: ch.choices, answer: ch.answer,
          solution: `$${expr}=${corr}$이다.`
        };
      }
      const d = R.int(2, 9), sgn = R.pick([1, -1]);
      const expr = H.poly([[1, 'x^{2}'], [[2 * sgn, d], 'x'], [[1, d * d], '']]);
      const corr = `\\left(${H.poly([[1, 'x'], [[sgn, d], '']])}\\right)^{2}`;
      const w = [
        `\\left(${H.poly([[1, 'x'], [[-sgn, d], '']])}\\right)^{2}`,
        `\\left(${H.poly([[1, 'x'], [[sgn, d * d], '']])}\\right)^{2}`,
        `\\left(${H.poly([[1, 'x'], [[2 * sgn, d], '']])}\\right)^{2}`,
        `\\left(${H.poly([[1, 'x'], [[sgn, d], '']])}\\right)\\left(${H.poly([[1, 'x'], [[-sgn, d], '']])}\\right)`,
        `\\left(${H.poly([[1, 'x'], [[-sgn, d * d], '']])}\\right)^{2}`
      ];
      const ch = H.choices(R, '$' + corr + '$', w.map(x => '$' + x + '$'));
      return {
        question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
        choices: ch.choices, answer: ch.answer,
        solution: `$${expr}=${corr}$이다.`
      };
    }
  });
  ;
  ;
  return { unit: 'm3_factor', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m3factorn063","c1m3factorn064"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const P = H.poly;

  T.push({
    id: 'c1m3factorn067',
    gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        let a = R.int(1, 6), b = R.int(2, 12);
        while (H.gcd(a, b) > 1) b = R.int(2, 13);
        const rev = R.int(0, 1);
        const expr = rev ? P([[b * b, ''], [-a * a, 'x^{2}']]) : P([[a * a, 'x^{2}'], [-b * b, '']]);
        const f1 = rev ? P([[b, ''], [a, 'x']]) : P([[a, 'x'], [b, '']]);
        const f2 = rev ? P([[b, ''], [-a, 'x']]) : P([[a, 'x'], [-b, '']]);
        const ans = `$\\left(${f1}\\right)\\left(${f2}\\right)$`;
        const w = [
          `$\\left(${f2}\\right)^{2}$`,
          `$\\left(${f1}\\right)^{2}$`,
          `$\\left(${rev ? P([[b * b, ''], [a, 'x']]) : P([[a, 'x'], [b * b, '']])}\\right)\\left(${rev ? P([[b * b, ''], [-a, 'x']]) : P([[a, 'x'], [-b * b, '']])}\\right)$`,
          `$\\left(${rev ? P([[b, ''], [a * a, 'x']]) : P([[a * a, 'x'], [b, '']])}\\right)\\left(${rev ? P([[b, ''], [-a * a, 'x']]) : P([[a * a, 'x'], [-b, '']])}\\right)$`,
          `$\\left(${P([[a, 'x'], [b + 1, '']])}\\right)\\left(${P([[a, 'x'], [-b - 1, '']])}\\right)$`,
          `$\\left(${P([[a + 1, 'x'], [b, '']])}\\right)\\left(${P([[a + 1, 'x'], [-b, '']])}\\right)$`
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${expr}=${ans.slice(1, -1)}$이다.`
        };
      }
      if (m === 1) {
        const k = R.int(2, 5);
        let a = R.int(1, 4), b = R.int(1, 6);
        while (H.gcd(a, b) > 1) b = R.int(1, 7);
        const v2 = R.pick(['', 'y']);
        const v2sq = v2 ? 'y^{2}' : '';
        const expr = P([[k * a * a, 'x^{2}'], [-k * b * b, v2sq]]);
        const f1 = P([[a, 'x'], [b, v2]]), f2 = P([[a, 'x'], [-b, v2]]);
        const ans = `$${k}\\left(${f1}\\right)\\left(${f2}\\right)$`;
        const w = [
          `$\\left(${f1}\\right)\\left(${f2}\\right)$`,
          `$${k}\\left(${f2}\\right)^{2}$`,
          `$${k}\\left(${f1}\\right)^{2}$`,
          `$\\left(${P([[k * a, 'x'], [b, v2]])}\\right)\\left(${P([[k * a, 'x'], [-b, v2]])}\\right)$`,
          `$${k}\\left(${P([[a, 'x'], [b * b, v2]])}\\right)\\left(${P([[a, 'x'], [-b * b, v2]])}\\right)$`
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${expr}=${k}\\left(${P([[a * a, 'x^{2}'], [-b * b, v2sq]])}\\right)=${ans.slice(1, -1)}$이다.`
        };
      }
      const d1 = R.pick([1, 2, 3, 4, 5]), d2 = R.pick([2, 3, 4, 5, 6, 7]);
      const n2 = R.pick([1, 2, 3]);
      const b = H.gcd(n2, d2) === 1 ? n2 : 1;
      const expr = P([[[1, d1 * d1], 'x^{2}'], [[-b * b, d2 * d2], 'y^{2}']]);
      const f1 = P([[[1, d1], 'x'], [[b, d2], 'y']]), f2 = P([[[1, d1], 'x'], [[-b, d2], 'y']]);
      const ans = `$\\left(${f1}\\right)\\left(${f2}\\right)$`;
      const w = [
        `$\\left(${f2}\\right)^{2}$`,
        `$\\left(${f1}\\right)^{2}$`,
        `$\\left(${P([[[1, d1], 'x'], [[b * b, d2 * d2], 'y']])}\\right)\\left(${P([[[1, d1], 'x'], [[-b * b, d2 * d2], 'y']])}\\right)$`,
        `$\\left(${P([[[1, d1 * d1], 'x'], [[b, d2], 'y']])}\\right)\\left(${P([[[1, d1 * d1], 'x'], [[-b, d2], 'y']])}\\right)$`,
        `$\\left(${P([[d1, 'x'], [d2, 'y']])}\\right)\\left(${P([[d1, 'x'], [-d2, 'y']])}\\right)$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${expr}=${ans.slice(1, -1)}$이다.`
      };
    }
  });

  ;

  ;

  T.push({
    id: 'c1m3factorn070',
    gen(R) {
      const m = R.int(0, 2);
      const [v1, v2] = R.pick([['x', 'y'], ['a', 'b']]);
      if (m === 0) {
        let p = R.nz(-8, 8), q = R.nz(-8, 8);
        while (p === q || p + q === 0) q = R.nz(-8, 8);
        if (p > q) { const t = p; p = q; q = t; }
        const expr = P([[1, `${v1}^{2}`], [p + q, `${v1}${v2}`], [p * q, `${v2}^{2}`]]);
        const f1 = P([[1, v1], [p, v2]]), f2 = P([[1, v1], [q, v2]]);
        const ans = `$\\left(${f1}\\right)\\left(${f2}\\right)$`;
        const w = [
          `$\\left(${P([[1, v1], [-p, v2]])}\\right)\\left(${P([[1, v1], [-q, v2]])}\\right)$`,
          `$\\left(${P([[1, v1], [p, v2]])}\\right)\\left(${P([[1, v1], [-q, v2]])}\\right)$`,
          `$\\left(${P([[1, v1], [-p, v2]])}\\right)\\left(${P([[1, v1], [q, v2]])}\\right)$`,
          `$\\left(${P([[1, v1], [p, '']])}\\right)\\left(${P([[1, v1], [q, '']])}\\right)$`,
          `$\\left(${P([[1, v1], [1, v2]])}\\right)\\left(${P([[1, v1], [p * q, v2]])}\\right)$`
        ];
        const ch = H.choices(R, ans, (() => { const key = (s) => String(s).replace(/\$/g, '').split(/(?=\\left\()/).sort().join('|'); const seen = new Set([key(ans)]); return w.filter((x) => !seen.has(key(x)) && seen.add(key(x))); })());
        return {
          question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${expr}=\\left(${f1}\\right)\\left(${f2}\\right)$이다.`
        };
      }
      let a = R.int(1, 3), c = R.int(2, 4);
      if (a > c) { const t = a; a = c; c = t; }
      let b = R.nz(-5, 5), d = R.nz(-5, 5);
      while (H.gcd(a, b) > 1 || H.gcd(c, d) > 1 || a * d + b * c === 0 || (a === c && b === d)) {
        b = R.nz(-5, 5); d = R.nz(-5, 5);
      }
      const k = m === 1 ? 1 : R.int(2, 4);
      const kp = k === 1 ? '' : String(k);
      const expr = P([[k * a * c, `${v1}^{2}`], [k * (a * d + b * c), `${v1}${v2}`], [k * b * d, `${v2}^{2}`]]);
      const f1 = P([[a, v1], [b, v2]]), f2 = P([[c, v1], [d, v2]]);
      const ans = `$${kp}\\left(${f1}\\right)\\left(${f2}\\right)$`;
      const w = [
        `$${kp}\\left(${P([[a, v1], [-b, v2]])}\\right)\\left(${P([[c, v1], [-d, v2]])}\\right)$`,
        `$${kp}\\left(${P([[a, v1], [d, v2]])}\\right)\\left(${P([[c, v1], [b, v2]])}\\right)$`,
        `$${kp}\\left(${P([[a, v1], [-b, v2]])}\\right)\\left(${P([[c, v1], [d, v2]])}\\right)$`,
        `$${kp}\\left(${P([[a, v1], [b, v2]])}\\right)\\left(${P([[c, v1], [-d, v2]])}\\right)$`,
        `$\\left(${P([[k * a, v1], [b, v2]])}\\right)\\left(${f2}\\right)$`,
        `$${kp}\\left(${P([[a, v1], [b, '']])}\\right)\\left(${P([[c, v1], [d, '']])}\\right)$`
      ];
      const ch = H.choices(R, ans, (() => { const key = (s) => String(s).replace(/\$/g, '').split(/(?=\\left\()/).sort().join('|'); const seen = new Set([key(ans)]); return w.filter((x) => !seen.has(key(x)) && seen.add(key(x))); })());
      return {
        question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${expr}=${ans.slice(1, -1)}$이다.`
      };
    }
  });

  ;

  ;

  T.push({
    id: 'c1m3factorn073',
    gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const k = R.int(1, 4), a = R.int(1, 3);
        let b = R.int(1, 7);
        while (H.gcd(a, b) > 1) b = R.int(1, 8);
        const v2 = R.pick(['', 'y']);
        const expr = P([[k * a * a, 'x^{3}'], [-k * b * b, v2 ? 'xy^{2}' : 'x']]);
        const f1 = P([[a, 'x'], [b, v2]]), f2 = P([[a, 'x'], [-b, v2]]);
        const kp = k === 1 ? '' : String(k);
        const ans = `$${kp}x\\left(${f1}\\right)\\left(${f2}\\right)$`;
        const w = [
          `$${kp}x\\left(${f2}\\right)^{2}$`,
          `$${kp}x\\left(${f1}\\right)^{2}$`,
          `$\\left(${f1}\\right)\\left(${f2}\\right)$`,
          `$${kp}x^{2}\\left(${f1}\\right)\\left(${f2}\\right)$`,
          `$${kp}x\\left(${P([[a * a, 'x'], [b * b, v2]])}\\right)\\left(${P([[a * a, 'x'], [-b * b, v2]])}\\right)$`
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${expr}=${kp}x\\left(${P([[a * a, 'x^{2}'], [-b * b, v2 ? 'y^{2}' : '']])}\\right)=${ans.slice(1, -1)}$이다.`
        };
      }
      if (m === 1) {
        const k = R.int(2, 5), a = R.int(1, 3), b = R.nz(-3, 3);
        if (H.gcd(a, b) > 1) return this.gen(R);
        const expr = P([[k * a * a, 'a^{3}b'], [2 * k * a * b, 'a^{2}b^{2}'], [k * b * b, 'ab^{3}']]);
        const f = P([[a, 'a'], [b, 'b']]);
        const fOp = P([[a, 'a'], [-b, 'b']]);
        const ans = `$${k}ab\\left(${f}\\right)^{2}$`;
        const w = [
          `$${k}ab\\left(${fOp}\\right)^{2}$`,
          `$${k}ab\\left(${f}\\right)\\left(${fOp}\\right)$`,
          `$ab\\left(${f}\\right)^{2}$`,
          `$${k}a^{2}b\\left(${f}\\right)^{2}$`,
          `$${k}ab^{2}\\left(${f}\\right)^{2}$`
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${expr}=${k}ab\\left(${P([[a * a, 'a^{2}'], [2 * a * b, 'ab'], [b * b, 'b^{2}']])}\\right)=${ans.slice(1, -1)}$이다.`
        };
      }
      const k = R.int(1, 4);
      let p = R.nz(-6, 6), q = R.nz(-6, 6);
      while (p === q || p + q === 0) q = R.nz(-6, 6);
      if (p > q) { const t = p; p = q; q = t; }
      const kp = k === 1 ? '' : String(k);
      const expr = P([[k, 'ax^{2}'], [k * (p + q), 'ax'], [k * p * q, 'a']]);
      const f1 = P([[1, 'x'], [p, '']]), f2 = P([[1, 'x'], [q, '']]);
      const ans = `$${kp}a\\left(${f1}\\right)\\left(${f2}\\right)$`;
      const w = [
        `$${kp}a\\left(${P([[1, 'x'], [-p, '']])}\\right)\\left(${P([[1, 'x'], [-q, '']])}\\right)$`,
        `$${kp}a\\left(${P([[1, 'x'], [p, '']])}\\right)\\left(${P([[1, 'x'], [-q, '']])}\\right)$`,
        `$${kp}a\\left(${P([[1, 'x'], [-p, '']])}\\right)\\left(${P([[1, 'x'], [q, '']])}\\right)$`,
        `$\\left(${f1}\\right)\\left(${f2}\\right)$`,
        `$${kp}ax\\left(${f1}\\right)\\left(${f2}\\right)$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${expr}=${kp}a\\left(${P([[1, 'x^{2}'], [p + q, 'x'], [p * q, '']])}\\right)=${ans.slice(1, -1)}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m3factorn074',
    gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const k = R.nz(-8, 8), p = R.nz(-6, 6);
        if (k + p === 0) return this.gen(R);
        const A = P([[1, 'a'], [k, '']]);
        const expr = `\\left(${A}\\right)^{2}${H.sign(2 * p)}\\left(${A}\\right)+${p * p}`;
        const ansIn = P([[1, 'a'], [k + p, '']]);
        const ans = `$\\left(${ansIn}\\right)^{2}$`;
        const w = [
          `$\\left(${P([[1, 'a'], [k - p, '']])}\\right)^{2}$`,
          `$\\left(${P([[1, 'a'], [-k - p, '']])}\\right)^{2}$`,
          `$\\left(${P([[1, 'a'], [k + p, '']])}\\right)\\left(${P([[1, 'a'], [k - p, '']])}\\right)$`,
          `$\\left(${P([[1, 'a'], [p, '']])}\\right)^{2}$`,
          `$\\left(${P([[1, 'a'], [k + 2 * p, '']])}\\right)^{2}$`
        ];
        const ch = H.choices(R, ans, (() => { const key = (s) => String(s).replace(/\$/g, '').split(/(?=\\left\()/).sort().join('|'); const seen = new Set([key(ans)]); return w.filter((x) => !seen.has(key(x)) && seen.add(key(x))); })());
        return {
          question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${A}=A$로 놓으면 $A^{2}${H.sign(2 * p)}A+${p * p}=\\left(${P([[1, 'A'], [p, '']])}\\right)^{2}=\\left(${ansIn}\\right)^{2}$이다.`
        };
      }
      if (m === 1) {
        const c = R.int(1, 3), k = R.nz(-5, 5);
        let p = R.nz(-6, 6), q = R.nz(-6, 6);
        while (p === q || p + q === 0 || k + p === 0 || k + q === 0 || H.gcd(c, k + p) > 1 || H.gcd(c, k + q) > 1) {
          p = R.nz(-6, 6); q = R.nz(-6, 6);
        }
        if (p > q) { const t = p; p = q; q = t; }
        const A = P([[c, 'x'], [k, '']]);
        const s = p + q;
        const mid = s === 1 ? `+\\left(${A}\\right)` : s === -1 ? `-\\left(${A}\\right)` : `${H.sign(s)}\\left(${A}\\right)`;
        const expr = `\\left(${A}\\right)^{2}${mid}${H.sign(p * q)}`;
        const f1 = P([[c, 'x'], [k + p, '']]), f2 = P([[c, 'x'], [k + q, '']]);
        const ans = `$\\left(${f1}\\right)\\left(${f2}\\right)$`;
        const w = [
          `$\\left(${P([[c, 'x'], [-k - p, '']])}\\right)\\left(${P([[c, 'x'], [-k - q, '']])}\\right)$`,
          `$\\left(${P([[c, 'x'], [p, '']])}\\right)\\left(${P([[c, 'x'], [q, '']])}\\right)$`,
          `$\\left(${P([[c, 'x'], [k - p, '']])}\\right)\\left(${P([[c, 'x'], [k - q, '']])}\\right)$`,
          `$\\left(${P([[c, 'x'], [k + p + 1, '']])}\\right)\\left(${P([[c, 'x'], [k + q - 1, '']])}\\right)$`,
          `$\\left(${P([[1, 'x'], [k + p, '']])}\\right)\\left(${P([[1, 'x'], [k + q, '']])}\\right)$`
        ];
        const ch = H.choices(R, ans, (() => { const key = (s) => String(s).replace(/\$/g, '').split(/(?=\\left\()/).sort().join('|'); const seen = new Set([key(ans)]); return w.filter((x) => !seen.has(key(x)) && seen.add(key(x))); })());
        return {
          question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${A}=A$로 놓으면 $A^{2}${P([[s, 'A'], [p * q, '']]) !== '0' ? H.sign(s === 1 ? 'A' : s === -1 ? '-A' : `${s}A`) + H.sign(p * q) : ''}=\\left(${P([[1, 'A'], [p, '']])}\\right)\\left(${P([[1, 'A'], [q, '']])}\\right)=\\left(${f1}\\right)\\left(${f2}\\right)$이다.`
        };
      }
      const c = R.int(2, 4);
      let p = R.nz(-5, 5), q = R.nz(-5, 5);
      while (H.gcd(c, q) > 1 || p + c * q === 0 || p === q) {
        p = R.nz(-5, 5); q = R.nz(-5, 5);
      }
      const s = c * p + q;
      const mid = s === 1 ? `+\\left(x+y\\right)` : s === -1 ? `-\\left(x+y\\right)` : `${H.sign(s)}\\left(x+y\\right)`;
      const expr = `${c}\\left(x+y\\right)^{2}${mid}${H.sign(p * q)}`;
      const f1 = P([[1, 'x'], [1, 'y'], [p, '']]), f2 = P([[c, 'x'], [c, 'y'], [q, '']]);
      const ans = `$\\left(${f1}\\right)\\left(${f2}\\right)$`;
      const w = [
        `$\\left(${P([[1, 'x'], [1, 'y'], [-p, '']])}\\right)\\left(${P([[c, 'x'], [c, 'y'], [-q, '']])}\\right)$`,
        `$\\left(${P([[1, 'x'], [1, 'y'], [q, '']])}\\right)\\left(${P([[c, 'x'], [c, 'y'], [p, '']])}\\right)$`,
        `$\\left(${P([[1, 'x'], [1, 'y'], [-p, '']])}\\right)\\left(${f2}\\right)$`,
        `$\\left(${f1}\\right)\\left(${P([[c, 'x'], [c, 'y'], [-q, '']])}\\right)$`,
        `$\\left(${P([[1, 'x'], [1, 'y'], [p + 1, '']])}\\right)\\left(${P([[c, 'x'], [c, 'y'], [q - 1, '']])}\\right)$`
      ];
      const ch = H.choices(R, ans, (() => { const key = (s) => String(s).replace(/\$/g, '').split(/(?=\\left\()/).sort().join('|'); const seen = new Set([key(ans)]); return w.filter((x) => !seen.has(key(x)) && seen.add(key(x))); })());
      return {
        question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$x+y=A$로 놓으면 $${P([[c, 'A^{2}'], [s, 'A'], [p * q, '']])}=\\left(${P([[1, 'A'], [p, '']])}\\right)\\left(${P([[c, 'A'], [q, '']])}\\right)=\\left(${f1}\\right)\\left(${f2}\\right)$이다.`
      };
    }
  });

  T.push({
    id: 'c1m3factorn075',
    gen(R) {
      const m = R.int(0, 2);
      let p = R.nz(-7, 7), q = R.nz(-7, 7);
      while (p === q || p + q === 0) q = R.nz(-7, 7);
      if (p > q) { const t = p; p = q; q = t; }
      const s = p + q, pr = p * q;
      let a = 1, b = 1, v1 = 'x', v2 = 'y';
      if (m === 0) { a = 1; b = R.nz(-4, 4); }
      else if (m === 1) { a = R.int(2, 3); b = R.pick([-1, 1]); }
      else { a = R.int(2, 3); b = R.pick([-3, -2, 2, 3]); v1 = 'a'; v2 = 'b'; if (H.gcd(a, b) > 1) b = 1; }
      const A = P([[a, v1], [b, v2]]);
      const A2 = P([[a, v1], [b, v2], [s, '']]);
      const expr = `\\left(${A}\\right)\\left(${A2}\\right)${H.sign(pr)}`;
      const f1 = P([[a, v1], [b, v2], [p, '']]), f2 = P([[a, v1], [b, v2], [q, '']]);
      const ans = `$\\left(${f1}\\right)\\left(${f2}\\right)$`;
      const w = [
        `$\\left(${P([[a, v1], [b, v2], [-p, '']])}\\right)\\left(${P([[a, v1], [b, v2], [-q, '']])}\\right)$`,
        `$\\left(${P([[a, v1], [b, v2], [p, '']])}\\right)\\left(${P([[a, v1], [b, v2], [-q, '']])}\\right)$`,
        `$\\left(${P([[a, v1], [b, v2], [-p, '']])}\\right)\\left(${P([[a, v1], [b, v2], [q, '']])}\\right)$`,
        `$\\left(${P([[a, v1], [-b, v2], [p, '']])}\\right)\\left(${P([[a, v1], [-b, v2], [q, '']])}\\right)$`,
        `$\\left(${P([[a, v1], [b, v2], [p + 1, '']])}\\right)\\left(${P([[a, v1], [b, v2], [q - 1, '']])}\\right)$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${A}=A$로 놓으면 $A\\left(${P([[1, 'A'], [s, '']])}\\right)${H.sign(pr)}=${P([[1, 'A^{2}'], [s, 'A'], [pr, '']])}=\\left(${P([[1, 'A'], [p, '']])}\\right)\\left(${P([[1, 'A'], [q, '']])}\\right)=\\left(${f1}\\right)\\left(${f2}\\right)$이다.`
      };
    }
  });

  T.push({
    id: 'c1m3factorn076',
    gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const k1 = R.nz(-6, 6), k2 = R.nz(-6, 6);
        if (k1 + k2 === 0 || k1 - k2 === 0) return this.gen(R);
        const A = P([[1, 'x'], [k1, '']]), B = P([[1, 'y'], [k2, '']]);
        const expr = `\\left(${A}\\right)^{2}-\\left(${B}\\right)^{2}`;
        const f1 = P([[1, 'x'], [1, 'y'], [k1 + k2, '']]), f2 = P([[1, 'x'], [-1, 'y'], [k1 - k2, '']]);
        const ans = `$\\left(${f1}\\right)\\left(${f2}\\right)$`;
        const w = [
          `$\\left(${P([[1, 'x'], [1, 'y'], [k1 - k2, '']])}\\right)\\left(${P([[1, 'x'], [-1, 'y'], [k1 + k2, '']])}\\right)$`,
          `$\\left(${P([[1, 'x'], [1, 'y'], [-k1 - k2, '']])}\\right)\\left(${P([[1, 'x'], [-1, 'y'], [-k1 + k2, '']])}\\right)$`,
          `$\\left(${f1}\\right)\\left(${P([[1, 'x'], [-1, 'y'], [k1 + k2, '']])}\\right)$`,
          `$\\left(${P([[1, 'x'], [1, 'y'], [k1 - k2, '']])}\\right)\\left(${f2}\\right)$`,
          `$\\left(${P([[1, 'x'], [1, 'y'], [k1, '']])}\\right)\\left(${P([[1, 'x'], [-1, 'y'], [-k2, '']])}\\right)$`
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${A}=A$, $${B}=B$로 놓으면 $A^{2}-B^{2}=\\left(A+B\\right)\\left(A-B\\right)=\\left(${f1}\\right)\\left(${f2}\\right)$이다.`
        };
      }
      if (m === 1) {
        const a = R.int(3, 6), c = R.int(1, a - 1);
        let b = R.nz(-5, 5), d = R.nz(-5, 5);
        while (b + d === 0 || b - d === 0 || H.gcd(a + c, b + d) > 1 || H.gcd(a - c, b - d) > 1) {
          b = R.nz(-5, 5); d = R.nz(-5, 5);
        }
        const A = P([[a, 'x'], [b, '']]), B = P([[c, 'x'], [d, '']]);
        const expr = `\\left(${A}\\right)^{2}-\\left(${B}\\right)^{2}`;
        const f1 = P([[a + c, 'x'], [b + d, '']]), f2 = P([[a - c, 'x'], [b - d, '']]);
        const ans = `$\\left(${f1}\\right)\\left(${f2}\\right)$`;
        const w = [
          `$\\left(${P([[a + c, 'x'], [b - d, '']])}\\right)\\left(${P([[a - c, 'x'], [b + d, '']])}\\right)$`,
          `$\\left(${P([[a + c, 'x'], [-b - d, '']])}\\right)\\left(${P([[a - c, 'x'], [-b + d, '']])}\\right)$`,
          `$\\left(${f1}\\right)\\left(${P([[a - c, 'x'], [b + d, '']])}\\right)$`,
          `$\\left(${P([[a + c, 'x'], [b - d, '']])}\\right)\\left(${f2}\\right)$`,
          `$\\left(${P([[a, 'x'], [b + d, '']])}\\right)\\left(${P([[c, 'x'], [b - d, '']])}\\right)$`
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${A}=A$, $${B}=B$로 놓으면 $A^{2}-B^{2}=\\left(A+B\\right)\\left(A-B\\right)=\\left(${f1}\\right)\\left(${f2}\\right)$이다.`
        };
      }
      const a = R.int(3, 6), c = R.int(1, a - 1);
      let b = R.nz(-5, 5), d = R.nz(-5, 5);
      while (b + d === 0 || b - d === 0 || H.gcd(a + c, b + d) > 1 || H.gcd(a - c, b - d) > 1) {
        b = R.nz(-5, 5); d = R.nz(-5, 5);
      }
      const A = P([[a, 'a'], [b, 'b']]), B = P([[c, 'a'], [d, 'b']]);
      const expr = `\\left(${A}\\right)^{2}-\\left(${B}\\right)^{2}`;
      const f1 = P([[a + c, 'a'], [b + d, 'b']]), f2 = P([[a - c, 'a'], [b - d, 'b']]);
      const ans = `$\\left(${f1}\\right)\\left(${f2}\\right)$`;
      const w = [
        `$\\left(${P([[a + c, 'a'], [b - d, 'b']])}\\right)\\left(${P([[a - c, 'a'], [b + d, 'b']])}\\right)$`,
        `$\\left(${P([[a + c, 'a'], [-b - d, 'b']])}\\right)\\left(${P([[a - c, 'a'], [-b + d, 'b']])}\\right)$`,
        `$\\left(${f1}\\right)\\left(${P([[a - c, 'a'], [b + d, 'b']])}\\right)$`,
        `$\\left(${P([[a + c, 'a'], [b - d, 'b']])}\\right)\\left(${f2}\\right)$`,
        `$\\left(${P([[a, 'a'], [b + d, 'b']])}\\right)\\left(${P([[c, 'a'], [b - d, 'b']])}\\right)$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${A}=A$, $${B}=B$로 놓으면 $A^{2}-B^{2}=\\left(A+B\\right)\\left(A-B\\right)=\\left(${f1}\\right)\\left(${f2}\\right)$이다.`
      };
    }
  });

  T.push({
    id: 'c1m3factorn077',
    gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const p = R.nz(-7, 7), q = R.nz(-7, 7);
        const [v1, v2] = R.pick([['a', 'b'], ['x', 'y']]);
        const expr = P([[1, `${v1}${v2}`], [q, v1], [p, v2], [p * q, '']]);
        const f1 = P([[1, v1], [p, '']]), f2 = P([[1, v2], [q, '']]);
        const ans = `$\\left(${f1}\\right)\\left(${f2}\\right)$`;
        const w = [
          `$\\left(${P([[1, v1], [-p, '']])}\\right)\\left(${P([[1, v2], [-q, '']])}\\right)$`,
          `$\\left(${P([[1, v1], [q, '']])}\\right)\\left(${P([[1, v2], [p, '']])}\\right)$`,
          `$\\left(${P([[1, v1], [-q, '']])}\\right)\\left(${P([[1, v2], [-p, '']])}\\right)$`,
          `$\\left(${f1}\\right)\\left(${P([[1, v2], [-q, '']])}\\right)$`,
          `$\\left(${P([[1, v1], [-p, '']])}\\right)\\left(${f2}\\right)$`,
          `$\\left(${P([[1, v1], [p + 1, '']])}\\right)\\left(${P([[1, v2], [q - 1, '']])}\\right)$`
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${expr}=${v1}\\left(${f2}\\right)${H.sign(p)}\\left(${f2}\\right)=\\left(${f1}\\right)\\left(${f2}\\right)$이다.`
        };
      }
      if (m === 1) {
        const p = R.int(1, 5), q = R.nz(-5, 5);
        const s1 = R.pick([-1, 1]), s2 = R.pick([-1, 1]);
        const expr = P([[p, 'ax'], [p * s2, 'ay'], [s1 * q, 'bx'], [s1 * s2 * q, 'by']]);
        const f1 = P([[p, 'a'], [s1 * q, 'b']]), f2 = P([[1, 'x'], [s2, 'y']]);
        const ans = `$\\left(${f1}\\right)\\left(${f2}\\right)$`;
        const w = [
          `$\\left(${P([[p, 'a'], [-s1 * q, 'b']])}\\right)\\left(${P([[1, 'x'], [-s2, 'y']])}\\right)$`,
          `$\\left(${f1}\\right)\\left(${P([[1, 'x'], [-s2, 'y']])}\\right)$`,
          `$\\left(${P([[p, 'a'], [-s1 * q, 'b']])}\\right)\\left(${f2}\\right)$`,
          `$\\left(${P([[q, 'a'], [s1 * p, 'b']])}\\right)\\left(${f2}\\right)$`,
          `$\\left(${P([[p, 'a'], [s1 * q + 1, 'b']])}\\right)\\left(${f2}\\right)$`
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${expr}=\\left(${f1}\\right)\\left(${f2}\\right)$이다.`
        };
      }
      const k = R.int(1, 4), s1 = R.pick([-1, 1]), s2 = R.pick([-1, 1]);
      const expr = P([[k * k, 'x^{2}'], [-1, 'y^{2}'], [s1 * k, 'x'], [s1 * s2, 'y']]);
      const f1 = P([[k, 'x'], [s2, 'y']]), f2 = P([[k, 'x'], [-s2, 'y'], [s1, '']]);
      const ans = `$\\left(${f1}\\right)\\left(${f2}\\right)$`;
      const w = [
        `$\\left(${P([[k, 'x'], [-s2, 'y']])}\\right)\\left(${P([[k, 'x'], [s2, 'y'], [s1, '']])}\\right)$`,
        `$\\left(${f1}\\right)\\left(${P([[k, 'x'], [-s2, 'y'], [-s1, '']])}\\right)$`,
        `$\\left(${P([[k, 'x'], [-s2, 'y']])}\\right)\\left(${P([[k, 'x'], [s2, 'y'], [-s1, '']])}\\right)$`,
        `$\\left(${f1}\\right)\\left(${P([[k, 'x'], [s2, 'y'], [s1, '']])}\\right)$`,
        `$\\left(${P([[k, 'x'], [-s2, 'y']])}\\right)\\left(${f2}\\right)$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${expr}=\\left(${P([[k, 'x'], [1, 'y']])}\\right)\\left(${P([[k, 'x'], [-1, 'y']])}\\right)${s1 === 1 ? '+' : '-'}\\left(${f1}\\right)=\\left(${f1}\\right)\\left(${f2}\\right)$이다.`
      };
    }
  });

  T.push({
    id: 'c1m3factorn078',
    gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const a = R.int(1, 3), b = R.nz(-5, 5);
        if (H.gcd(a, b) > 1) return this.gen(R);
        const expr = P([[a * a, 'x^{2}'], [2 * a * b, 'x'], [b * b, ''], [-1, 'y^{2}']]);
        const f1 = P([[a, 'x'], [1, 'y'], [b, '']]), f2 = P([[a, 'x'], [-1, 'y'], [b, '']]);
        const ans = `$\\left(${f1}\\right)\\left(${f2}\\right)$`;
        const w = [
          `$\\left(${P([[a, 'x'], [1, 'y'], [-b, '']])}\\right)\\left(${P([[a, 'x'], [-1, 'y'], [-b, '']])}\\right)$`,
          `$\\left(${f1}\\right)\\left(${P([[a, 'x'], [-1, 'y'], [-b, '']])}\\right)$`,
          `$\\left(${P([[a, 'x'], [1, 'y'], [-b, '']])}\\right)\\left(${f2}\\right)$`,
          `$\\left(${P([[a, 'x'], [1, 'y'], [b * b, '']])}\\right)\\left(${P([[a, 'x'], [-1, 'y'], [b * b, '']])}\\right)$`,
          `$\\left(${P([[a, 'x'], [b, 'y'], [1, '']])}\\right)\\left(${P([[a, 'x'], [-b, 'y'], [1, '']])}\\right)$`
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${expr}=\\left(${P([[a, 'x'], [b, '']])}\\right)^{2}-y^{2}=\\left(${f1}\\right)\\left(${f2}\\right)$이다.`
        };
      }
      if (m === 1) {
        const b = R.nz(-5, 5), c = R.int(1, 7);
        const expr = P([[1, 'x^{2}'], [2 * b, 'xy'], [b * b, 'y^{2}'], [-c * c, '']]);
        const f1 = P([[1, 'x'], [b, 'y'], [c, '']]), f2 = P([[1, 'x'], [b, 'y'], [-c, '']]);
        const ans = `$\\left(${f1}\\right)\\left(${f2}\\right)$`;
        const w = [
          `$\\left(${P([[1, 'x'], [-b, 'y'], [c, '']])}\\right)\\left(${P([[1, 'x'], [-b, 'y'], [-c, '']])}\\right)$`,
          `$\\left(${f1}\\right)\\left(${P([[1, 'x'], [-b, 'y'], [-c, '']])}\\right)$`,
          `$\\left(${P([[1, 'x'], [-b, 'y'], [c, '']])}\\right)\\left(${f2}\\right)$`,
          `$\\left(${P([[1, 'x'], [b, 'y'], [c * c, '']])}\\right)\\left(${P([[1, 'x'], [b, 'y'], [-c * c, '']])}\\right)$`,
          `$\\left(${f2}\\right)^{2}$`
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${expr}=\\left(${P([[1, 'x'], [b, 'y']])}\\right)^{2}-${c}^{2}=\\left(${f1}\\right)\\left(${f2}\\right)$이다.`
        };
      }
      const c = R.int(1, 3), b = R.nz(-5, 5);
      const expr = P([[c * c, 'x^{2}'], [-1, 'y^{2}'], [-2 * b, 'y'], [-b * b, '']]);
      const f1 = P([[c, 'x'], [1, 'y'], [b, '']]), f2 = P([[c, 'x'], [-1, 'y'], [-b, '']]);
      const ans = `$\\left(${f1}\\right)\\left(${f2}\\right)$`;
      const w = [
        `$\\left(${f1}\\right)\\left(${P([[c, 'x'], [-1, 'y'], [b, '']])}\\right)$`,
        `$\\left(${P([[c, 'x'], [1, 'y'], [-b, '']])}\\right)\\left(${P([[c, 'x'], [-1, 'y'], [b, '']])}\\right)$`,
        `$\\left(${P([[c, 'x'], [1, 'y'], [-b, '']])}\\right)\\left(${f2}\\right)$`,
        `$\\left(${P([[c, 'x'], [1, 'y'], [b * b, '']])}\\right)\\left(${P([[c, 'x'], [-1, 'y'], [-b * b, '']])}\\right)$`,
        `$\\left(${P([[1, 'x'], [c, 'y'], [b, '']])}\\right)\\left(${P([[1, 'x'], [-c, 'y'], [-b, '']])}\\right)$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${expr}=\\left(${P([[c, 'x']])}\\right)^{2}-\\left(${P([[1, 'y'], [b, '']])}\\right)^{2}=\\left(${f1}\\right)\\left(${f2}\\right)$이다.`
      };
    }
  });

  T.push({
    id: 'c1m3factorn079',
    gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const k = R.nz(-5, 5), s = R.pick([-1, 1]);
        const expr = P([[1, 'x^{2}'], [s, 'xy'], [2 * k, 'x'], [s * k, 'y'], [k * k, '']]);
        const f1 = P([[1, 'x'], [k, '']]), f2 = P([[1, 'x'], [s, 'y'], [k, '']]);
        const ans = `$\\left(${f1}\\right)\\left(${f2}\\right)$`;
        const w = [
          `$\\left(${P([[1, 'x'], [-k, '']])}\\right)\\left(${P([[1, 'x'], [s, 'y'], [-k, '']])}\\right)$`,
          `$\\left(${f1}\\right)\\left(${P([[1, 'x'], [-s, 'y'], [k, '']])}\\right)$`,
          `$\\left(${f1}\\right)\\left(${P([[1, 'x'], [s, 'y'], [-k, '']])}\\right)$`,
          `$\\left(${P([[1, 'x'], [-k, '']])}\\right)\\left(${f2}\\right)$`,
          `$\\left(${P([[1, 'x'], [k, 'y']])}\\right)\\left(${f2}\\right)$`
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${expr}=\\left(${P([[1, 'x^{2}'], [2 * k, 'x'], [k * k, '']])}\\right)${s === 1 ? '+' : '-'}y\\left(${f1}\\right)=\\left(${f1}\\right)^{2}${s === 1 ? '+' : '-'}y\\left(${f1}\\right)=\\left(${f1}\\right)\\left(${f2}\\right)$이다.`
        };
      }
      if (m === 1) {
        let p = R.nz(-5, 5), q = R.nz(-5, 5);
        while (p === q || p + q === 0) q = R.nz(-5, 5);
        const s = R.pick([-1, 1]);
        const expr = P([[1, 'x^{2}'], [s, 'xy'], [p + q, 'x'], [s * p, 'y'], [p * q, '']]);
        const f1 = P([[1, 'x'], [p, '']]), f2 = P([[1, 'x'], [s, 'y'], [q, '']]);
        const ans = `$\\left(${f1}\\right)\\left(${f2}\\right)$`;
        const w = [
          `$\\left(${P([[1, 'x'], [-p, '']])}\\right)\\left(${P([[1, 'x'], [s, 'y'], [-q, '']])}\\right)$`,
          `$\\left(${P([[1, 'x'], [q, '']])}\\right)\\left(${P([[1, 'x'], [s, 'y'], [p, '']])}\\right)$`,
          `$\\left(${f1}\\right)\\left(${P([[1, 'x'], [-s, 'y'], [q, '']])}\\right)$`,
          `$\\left(${f1}\\right)\\left(${P([[1, 'x'], [s, 'y'], [-q, '']])}\\right)$`,
          `$\\left(${P([[1, 'x'], [-p, '']])}\\right)\\left(${f2}\\right)$`
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${expr}=\\left(${f1}\\right)\\left(${P([[1, 'x'], [q, '']])}\\right)${s === 1 ? '+' : '-'}y\\left(${f1}\\right)=\\left(${f1}\\right)\\left(${f2}\\right)$이다.`
        };
      }
      const k = R.nz(-3, 3);
      let p = R.nz(-6, 6), q = R.nz(-6, 6);
      while (p === q || p + q === 0) q = R.nz(-6, 6);
      if (p > q) { const t = p; p = q; q = t; }
      const s = p + q, pr = p * q;
      const expr = P([[1, 'x^{2}'], [2 * k, 'xy'], [k * k, 'y^{2}'], [s, 'x'], [s * k, 'y'], [pr, '']]);
      const f1 = P([[1, 'x'], [k, 'y'], [p, '']]), f2 = P([[1, 'x'], [k, 'y'], [q, '']]);
      const ans = `$\\left(${f1}\\right)\\left(${f2}\\right)$`;
      const w = [
        `$\\left(${P([[1, 'x'], [k, 'y'], [-p, '']])}\\right)\\left(${P([[1, 'x'], [k, 'y'], [-q, '']])}\\right)$`,
        `$\\left(${P([[1, 'x'], [-k, 'y'], [p, '']])}\\right)\\left(${P([[1, 'x'], [-k, 'y'], [q, '']])}\\right)$`,
        `$\\left(${f1}\\right)\\left(${P([[1, 'x'], [k, 'y'], [-q, '']])}\\right)$`,
        `$\\left(${P([[1, 'x'], [k, 'y'], [-p, '']])}\\right)\\left(${f2}\\right)$`,
        `$\\left(${P([[1, 'x'], [k, 'y'], [p + 1, '']])}\\right)\\left(${P([[1, 'x'], [k, 'y'], [q - 1, '']])}\\right)$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 인수분해한 것을 고르세요.\n$${expr}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${expr}=\\left(${P([[1, 'x'], [k, 'y']])}\\right)^{2}${H.sign(s)}\\left(${P([[1, 'x'], [k, 'y']])}\\right)${H.sign(pr)}=\\left(${f1}\\right)\\left(${f2}\\right)$이다.`
      };
    }
  });

  T.push({
    id: 'c1m3factorn080',
    gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const a = R.int(12, 95);
        const isAdd = R.int(0, 1);
        let b, c, ans, expr, sol;
        if (isAdd) {
          const sum = R.pick([50, 100]);
          b = R.int(11, sum - 11);
          c = sum - b;
          ans = a * sum;
          expr = `${a} \\times ${b} + ${a} \\times ${c}`;
          sol = `$${expr}=${a} \\times \\left(${b}+${c}\\right)=${a} \\times ${sum}=${ans}$이다.`;
        } else {
          const diff = R.pick([10, 20, 30, 50]);
          c = R.int(11, 49);
          b = c + diff;
          ans = a * diff;
          expr = `${a} \\times ${b} - ${a} \\times ${c}`;
          sol = `$${expr}=${a} \\times \\left(${b}-${c}\\right)=${a} \\times ${diff}=${ans}$이다.`;
        }
        return {
          question: `다음을 계산하세요.\n$${expr}$`,
          answer: ans,
          solution: sol
        };
      }
      if (m === 1) {
        const S = R.pick([20, 30, 40, 50, 60, 70, 80, 90, 100]);
        const b = R.int(2, 9);
        const a = S - b;
        const ans = S * S;
        const mid = R.int(0, 1) ? `2 \\times ${a} \\times ${b}` : `${2 * b} \\times ${a}`;
        const expr = `${a}^{2} + ${mid} + ${b}^{2}`;
        return {
          question: `다음을 계산하세요.\n$${expr}$`,
          answer: ans,
          solution: `$${expr}=\\left(${a}+${b}\\right)^{2}=${S}^{2}=${ans}$이다.`
        };
      }
      const D = R.pick([20, 30, 40, 50, 60, 70, 80, 90, 100]);
      const b = R.int(2, 9);
      const a = D + b;
      const ans = D * D;
      const mid = R.int(0, 1) ? `2 \\times ${a} \\times ${b}` : `${2 * b} \\times ${a}`;
      const expr = `${a}^{2} - ${mid} + ${b}^{2}`;
      return {
        question: `다음을 계산하세요.\n$${expr}$`,
        answer: ans,
        solution: `$${expr}=\\left(${a}-${b}\\right)^{2}=${D}^{2}=${ans}$이다.`
      };
    }
  });

  T.push({
    id: 'c2m3factorn081',
    gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const sub = R.int(0, 1);
        if (sub === 0) {
          const b = R.int(11, 48), a = 100 - b;
          const ans = 100 * (a - b);
          return {
            question: `다음을 계산하세요.\n$${a}^{2} - ${b}^{2}$`,
            answer: ans,
            solution: `$${a}^{2}-${b}^{2}=\\left(${a}+${b}\\right)\\left(${a}-${b}\\right)=100 \\times ${a - b}=${ans}$이다.`
          };
        }
        const S = R.pick([10, 20, 30]);
        const d = R.int(1, 4);
        const a = (S * 10 + d * 2) / 2, b = (S * 10 - d * 2) / 2;
        const as = (a / 10).toFixed(1), bs = (b / 10).toFixed(1);
        const diff = ((a - b) / 10).toFixed(1);
        const ans = (a * a - b * b) / 100;
        return {
          question: `다음을 계산하세요.\n$${as}^{2} - ${bs}^{2}$`,
          answer: ans,
          solution: `$${as}^{2}-${bs}^{2}=\\left(${as}+${bs}\\right)\\left(${as}-${bs}\\right)=${S} \\times ${diff}=${ans}$이다.`
        };
      }
      if (m === 1) {
        const k = R.int(2, 15);
        const b = R.int(31, 48), a = 100 - b;
        const ans = k * 100 * (a - b);
        const expr = `${k} \\times ${a}^{2} - ${k} \\times ${b}^{2}`;
        return {
          question: `다음을 계산하세요.\n$${expr}$`,
          answer: ans,
          solution: `$${expr}=${k} \\times \\left(${a}+${b}\\right)\\left(${a}-${b}\\right)=${k} \\times 100 \\times ${a - b}=${ans}$이다.`
        };
      }
      const pairs = R.int(3, 5);
      const start = R.int(1, 9);
      const step = R.pick([1, 2]);
      let terms = [], sum = 0;
      for (let i = 0; i < pairs; i++) {
        const x = start + 2 * i * step;
        const y = x + step;
        terms.push(`${x}^{2}-${y}^{2}`);
        sum += (x - y) * (x + y);
      }
      const expr = terms.join('+');
      return {
        question: `다음을 계산하세요.\n$${expr}$`,
        answer: sum,
        solution: `$a^{2}-b^{2}=\\left(a+b\\right)\\left(a-b\\right)$를 이용하여 두 항씩 묶어 계산하면 $${expr}=${sum}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m3factorn082',
    gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const k = R.nz(-9, 9);
        const base = R.pick([20, 30, 40, 50, 100, 200]);
        const xv = base - k;
        const expr = P([[1, 'x^{2}'], [2 * k, 'x'], [k * k, '']]);
        const ans = base * base;
        return {
          question: `$x=${xv}$일 때, 다음 식의 값을 구하세요.\n$${expr}$`,
          answer: ans,
          solution: `$${expr}=\\left(${P([[1, 'x'], [k, '']])}\\right)^{2}=\\left(${xv}${H.sign(k)}\\right)^{2}=${base}^{2}=${ans}$이다.`
        };
      }
      if (m === 1) {
        const c = R.int(1, 5);
        const n = R.pick([2, 3, 5, 6, 7, 10, 11]);
        const d = R.int(1, 4);
        const s = R.pick([-1, 1]);
        const p = c - d, q = c + d;
        const xv = `${c}${s === 1 ? '+' : '-'}\\sqrt{${n}}`;
        const expr = P([[1, 'x^{2}'], [-(p + q), 'x'], [p * q, '']]);
        const ans = n - d * d;
        const f1 = P([[1, 'x'], [-p, '']]), f2 = P([[1, 'x'], [-q, '']]);
        return {
          question: `$x=${xv}$일 때, 다음 식의 값을 구하세요.\n$${expr}$`,
          answer: ans,
          solution: `$${expr}=\\left(${f1}\\right)\\left(${f2}\\right)=\\left(${d}${s === 1 ? '+' : '-'}\\sqrt{${n}}\\right)\\left(-${d}${s === 1 ? '+' : '-'}\\sqrt{${n}}\\right)=${n}-${d * d}=${ans}$이다.`
        };
      }
      const c = R.int(1, 5);
      const n = R.pick([2, 3, 5, 6, 7, 10]);
      const isAdd = R.int(0, 1);
      const xv = `${c}+\\sqrt{${n}}`, yv = `${c}-\\sqrt{${n}}`;
      const expr = P([[1, 'x^{2}'], [isAdd ? 2 : -2, 'xy'], [1, 'y^{2}']]);
      const ans = isAdd ? 4 * c * c : 4 * n;
      return {
        question: `$x=${xv}$, $y=${yv}$일 때, 다음 식의 값을 구하세요.\n$${expr}$`,
        answer: ans,
        solution: `$${expr}=\\left(x${isAdd ? '+' : '-'}y\\right)^{2}$이고 $x${isAdd ? '+' : '-'}y=${isAdd ? 2 * c : `2\\sqrt{${n}}`}$이므로 구하는 값은 $${ans}$이다.`
      };
    }
  });

  ;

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

})((function (R) { const ok = new Set(["c1m3factorn067","c1m3factorn070","c1m3factorn073","c1m3factorn074","c1m3factorn075","c1m3factorn076","c1m3factorn077","c1m3factorn078","c1m3factorn079","c1m3factorn080","c2m3factorn081","c1m3factorn082"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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


/*F1_LINKED*/;(function(R0,H){const keep=new Set(["f1_91_03_02_m3_f3a_u2_1_1_013", "f1_91_03_02_m3_f3a_u2_1_1_014", "f1_91_03_02_m3_f3a_u2_1_1_017", "f1_91_03_02_m3_f3a_u2_1_2_015", "f1_91_03_02_m3_f3a_u2_1_2_016", "f1_91_03_02_m3_f3a_u2_1_2_017", "f1_91_03_02_m3_f3a_u2_1_3_012", "f1_91_03_02_m3_f3a_u2_1_3_013", "f1_91_03_02_m3_f3a_u2_1_3_014", "f1_91_03_02_m3_f3a_u2_1_3_016", "f1_91_03_02_m3_f3a_u2_1_3_017", "f1_91_03_02_m3_f3b_u2_1_1_009", "f1_91_03_02_m3_f3b_u2_1_2_011", "f1_91_03_02_m3_f3b_u2_1_2_013", "f1_91_03_02_m3_f3b_u2_1_2_014", "f1_91_03_02_m3_f3b_u2_1_2_018", "f1_91_03_02_m3_f3b_u2_1_3_012", "f1_91_03_02_m3_f3c_u2_1_1_011", "f1_91_03_02_m3_f3c_u2_1_1_013", "f1_91_03_02_m3_f3c_u2_1_1_016", "f1_91_03_02_m3_f3c_u2_1_2_015", "f1_91_03_02_m3_f3c_u2_1_3_015", "f1_91_03_02_m3_f3d_u2_1_1_014", "f1_91_03_02_m3_f3d_u2_1_1_017", "f1_91_03_02_m3_f3d_u2_1_2_013", "f1_91_03_02_m3_f3d_u2_1_2_020", "f1_91_03_02_m3_f3d_u2_1_3_015", "f1_91_03_02_m3_f3d_u2_1_3_016", "f1_91_03_02_m3_f3e_u2_1_1_007", "f1_91_03_02_m3_f3e_u2_1_1_014", "f1_91_03_02_m3_f3e_u2_1_3_018", "f1_91_03_02_m3_f3f_u2_1_1_009", "f1_91_03_02_m3_f3f_u2_1_1_011", "f1_91_03_02_m3_f3f_u2_1_1_013", "f1_91_03_02_m3_f3f_u2_1_1_016", "f1_91_03_02_m3_f3f_u2_1_2_010", "f1_91_03_02_m3_f3f_u2_1_2_015", "f1_91_03_02_m3_f3f_u2_1_2_016", "f1_91_03_02_m3_f3f_u2_1_2_020", "f1_91_03_02_m3_f3g_u2_1_1_010", "f1_91_03_02_m3_f3g_u2_1_1_014", "f1_91_03_02_m3_f3g_u2_1_1_015", "f1_91_03_02_m3_f3g_u2_1_1_019", "f1_91_03_02_m3_f3g_u2_1_2_013", "f1_91_03_02_m3_f3g_u2_1_2_016", "f1_91_03_02_m3_f3g_u2_1_3_013", "f1_91_03_02_m3_f3h_u2_1_1_015", "f1_91_03_02_m3_f3h_u2_1_2_015", "f1_91_03_02_m3_f3i_u2_1_1_017", "f1_91_03_02_m3_f3i_u2_1_1_018", "f1_91_03_02_m3_f3i_u2_1_2_018", "f1_91_03_02_m3_f3i_u2_1_3_006", "f1_91_03_02_m3_f3i_u2_1_3_011", "f1_91_03_02_m3_f3j_u2_1_1_011", "f1_91_03_02_m3_f3j_u2_1_2_008", "f1_91_03_02_m3_f3j_u2_1_2_015", "f1_91_03_02_m3_f3j_u2_1_3_016"]);const R=g=>{g.types=g.types.filter(t=>keep.has(t.id));if(g.types.length)R0(g)};
(function(REGISTER,H){
(function(){
let __F1_R;
const __F1_RESETS=[];
const Math=Object.create(globalThis.Math);Object.defineProperty(Math,"random",{value:()=>__F1_R.next()});


function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function gcd(a, b) {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) { [a, b] = [b, a % b]; }
  return a || 1;
}
function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}
function frac(n, d) {
  if (d < 0) { n = -n; d = -d; }
  if (n === 0) return "0";
  const g = gcd(n, d);
  n /= g; d /= g;
  if (d === 1) return String(n);
  return n < 0 ? `-\\dfrac{${-n}}{${d}}` : `\\dfrac{${n}}{${d}}`;
}
function simplifySqrt(n) {
  n = Math.round(n);
  if (n <= 0) return [0, 1];
  let coef = 1, rad = n;
  for (let i = 2; i * i <= rad; i++) {
    while (rad % (i * i) === 0) {
      coef *= i;
      rad /= i * i;
    }
  }
  return [coef, rad];
}
function fmtSqrt(coef, rad) {
  if (coef === 0) return "0";
  if (rad === 1) return String(coef);
  if (coef === 1) return `\\sqrt{${rad}}`;
  if (coef === -1) return `-\\sqrt{${rad}}`;
  return `${coef}\\sqrt{${rad}}`;
}
function fmtSqrtN(n) {
  const [c, r] = simplifySqrt(n);
  return fmtSqrt(c, r);
}
function makeChoices(correct, distractors) {
  const marks = ['①', '②', '③', '④', '⑤'];
  const pool = [String(correct)];
  for (const d of distractors) {
    const s = String(d);
    if (s && !pool.includes(s)) pool.push(s);
    if (pool.length === 5) break;
  }
  let guard = 0;
  while (pool.length < 5 && guard < 50) {
    guard++;
    const cand = `$${guard + 10}$`;
    if (!pool.includes(cand)) pool.push(cand);
  }
  const shuffled = shuffle(pool);
  const idx = shuffled.indexOf(String(correct));
  return { choices: shuffled, answer: marks[idx] };
}
function escHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Picture_Tool SVG helpers (기하-수치 동기화 & 인접 각 호 어긋남 처리)
const PT = {
  svg(w, h, body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="max-width:100%;height:auto;"><rect width="100%" height="100%" fill="white"/>${body}</svg>`;
  },
  line(x1, y1, x2, y2, opts = {}) {
    const dash = opts.dash ? ` stroke-dasharray="${opts.dash}"` : '';
    const sw = opts.sw || 1.5;
    const col = opts.col || '#111';
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="${sw}"${dash}/>`;
  },
  text(x, y, txt, opts = {}) {
    const fs = opts.fs || 13;
    const anchor = opts.anchor || 'middle';
    const col = opts.col || '#111';
    const italic = opts.italic ? ' font-style="italic"' : '';
    return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" dominant-baseline="middle" font-size="${fs}" font-family="Times New Roman, serif" fill="${col}" stroke="white" stroke-width="3" paint-order="stroke"${italic}>${escHtml(txt)}</text>`;
  },
  dot(x, y, r = 3, col = '#111') {
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${col}"/>`;
  },
  rightAngle(vx, vy, p1x, p1y, p2x, p2y, sz = 9) {
    const d1 = Math.hypot(p1x - vx, p1y - vy) || 1;
    const d2 = Math.hypot(p2x - vx, p2y - vy) || 1;
    const u1x = (p1x - vx) / d1 * sz, u1y = (p1y - vy) / d1 * sz;
    const u2x = (p2x - vx) / d2 * sz, u2y = (p2y - vy) / d2 * sz;
    return `<path d="M ${(vx + u1x).toFixed(1)},${(vy + u1y).toFixed(1)} L ${(vx + u1x + u2x).toFixed(1)},${(vy + u1y + u2y).toFixed(1)} L ${(vx + u2x).toFixed(1)},${(vy + u2y).toFixed(1)}" fill="none" stroke="#111" stroke-width="1.1"/>`;
  },
  angleArc(vx, vy, p1x, p1y, p2x, p2y, r = 20, label = '', col = '#2563eb') {
    let a1 = Math.atan2(p1y - vy, p1x - vx);
    let a2 = Math.atan2(p2y - vy, p2x - vx);
    let diff = a2 - a1;
    while (diff <= -Math.PI) diff += 2 * Math.PI;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    const sweep = diff >= 0 ? 1 : 0;
    const sx = vx + r * Math.cos(a1), sy = vy + r * Math.sin(a1);
    const ex = vx + r * Math.cos(a2), ey = vy + r * Math.sin(a2);
    let out = `<path d="M ${sx.toFixed(1)},${sy.toFixed(1)} A ${r},${r} 0 0,${sweep} ${ex.toFixed(1)},${ey.toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.3"/>`;
    if (label) {
      const mid = a1 + diff / 2;
      const lr = r + 13;
      out += PT.text(vx + lr * Math.cos(mid), vy + lr * Math.sin(mid), label, { fs: 12, col });
    }
    return out;
  },
  // 인접 각 호 어긋남 처리용 반지름 배열
  staggerRadii: [18, 27, 21, 30],
  drawRightTri(opts) {
    // opts: { aLabel, bLabel, cLabel, abLabel, bcLabel, acLabel, angleA, angleB, w, h }
    const w = opts.w || 220, h = opts.h || 180;
    const deg = opts.deg || 38;
    const rad = deg * Math.PI / 180;
    const base = 120;
    const height = Math.min(115, Math.max(45, base * Math.tan(rad)));
    const Cx = 165, Cy = 140;
    const Ax = Cx - base, Ay = Cy;
    const Bx = Cx, By = Cy - height;
    let body = `<polygon points="${Ax.toFixed(1)},${Ay.toFixed(1)} ${Cx.toFixed(1)},${Cy.toFixed(1)} ${Bx.toFixed(1)},${By.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.6"/>`;
    body += PT.rightAngle(Cx, Cy, Ax, Ay, Bx, By, 9);
    if (opts.angleA) body += PT.angleArc(Ax, Ay, Bx, By, Cx, Cy, 22, opts.angleA);
    if (opts.angleB) body += PT.angleArc(Bx, By, Cx, Cy, Ax, Ay, 22, opts.angleB);
    body += PT.text(Ax - 12, Ay + 6, opts.aLabel || 'A');
    body += PT.text(Bx + 6, By - 12, opts.bLabel || 'B');
    body += PT.text(Cx + 12, Cy + 6, opts.cLabel || 'C');
    if (opts.acLabel) body += PT.text((Ax + Cx) / 2, Cy + 16, opts.acLabel, { fs: 12 });
    if (opts.bcLabel) body += PT.text(Cx + 20, (By + Cy) / 2, opts.bcLabel, { fs: 12 });
    if (opts.abLabel) body += PT.text((Ax + Bx) / 2 - 16, (Ay + By) / 2 - 10, opts.abLabel, { fs: 12 });
    return PT.svg(w, h, body);
  },
  drawNumberLine(opts) {
    const w = opts.w || 280, h = opts.h || 70;
    const min = opts.min ?? -3, max = opts.max ?? 5;
    const pad = 25, y = 38;
    const scale = (w - 2 * pad) / (max - min);
    const toX = v => pad + (v - min) * scale;
    let body = PT.line(pad - 10, y, w - pad + 10, y, { sw: 1.4 });
    body += `<polygon points="${w - pad + 12},${y} ${w - pad + 5},${y - 4} ${w - pad + 5},${y + 4}" fill="#111"/>`;
    for (let v = min; v <= max; v++) {
      const x = toX(v);
      body += PT.line(x, y - 4, x, y + 4, { sw: 1.2 });
      body += PT.text(x, y + 16, String(v), { fs: 11 });
    }
    for (const pt of (opts.points || [])) {
      const x = toX(pt.x);
      body += PT.dot(x, y, 4, pt.col || '#dc2626');
      if (pt.label) body += PT.text(x, y - 16, pt.label, { fs: 12, col: pt.col || '#dc2626' });
    }
    return PT.svg(w, h, body);
  },
  drawCoordPlane(opts) {
    const w = opts.w || 220, h = opts.h || 220;
    const xr = opts.xRange || [-5, 5], yr = opts.yRange || [-5, 5];
    const pad = 22;
    const sx = (w - 2 * pad) / (xr[1] - xr[0]);
    const sy = (h - 2 * pad) / (yr[1] - yr[0]);
    const toX = x => pad + (x - xr[0]) * sx;
    const toY = y => h - pad - (y - yr[0]) * sy;
    const ox = toX(0), oy = toY(0);
    let body = '';
    if (opts.grid !== false) {
      for (let x = xr[0]; x <= xr[1]; x++) body += PT.line(toX(x), pad, toX(x), h - pad, { sw: 0.5, col: '#e5e7eb' });
      for (let y = yr[0]; y <= yr[1]; y++) body += PT.line(pad, toY(y), w - pad, toY(y), { sw: 0.5, col: '#e5e7eb' });
    }
    body += PT.line(pad - 6, oy, w - pad + 6, oy, { sw: 1.3 });
    body += PT.line(ox, h - pad + 6, ox, pad - 6, { sw: 1.3 });
    body += PT.text(w - pad + 12, oy, 'x', { fs: 12, italic: true });
    body += PT.text(ox, pad - 12, 'y', { fs: 12, italic: true });
    body += PT.text(ox - 9, oy + 10, 'O', { fs: 11 });
    for (const fn of (opts.curves || [])) {
      let d = '';
      const steps = 80;
      for (let i = 0; i <= steps; i++) {
        const x = xr[0] + (xr[1] - xr[0]) * i / steps;
        const y = fn.fn(x);
        if (y >= yr[0] - 0.5 && y <= yr[1] + 0.5) {
          const px = toX(x), py = toY(y);
          d += (d === '' ? `M ${px.toFixed(1)},${py.toFixed(1)}` : ` L ${px.toFixed(1)},${py.toFixed(1)}`);
        } else if (d !== '') {
          body += `<path d="${d}" fill="none" stroke="${fn.col || '#2563eb'}" stroke-width="1.8"/>`;
          d = '';
        }
      }
      if (d !== '') body += `<path d="${d}" fill="none" stroke="${fn.col || '#2563eb'}" stroke-width="1.8"/>`;
    }
    for (const pt of (opts.points || [])) {
      const px = toX(pt.x), py = toY(pt.y);
      body += PT.dot(px, py, 3.5, pt.col || '#dc2626');
      if (pt.label) body += PT.text(px + (pt.dx || 10), py + (pt.dy || -10), pt.label, { fs: 11, col: pt.col || '#dc2626' });
    }
    return PT.svg(w, h, body);
  },
  drawCircleScene(opts) {
    // opts: { r, cx, cy, w, h, lines: [[x1,y1,x2,y2,dash]], points: [{x,y,label,dx,dy}], arcs: [{vx,vy,p1x,p1y,p2x,p2y,r,label}], texts: [{x,y,t}] }
    const w = opts.w || 220, h = opts.h || 200;
    const cx = opts.cx || w / 2, cy = opts.cy || h / 2, r = opts.r || 68;
    let body = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#111" stroke-width="1.6"/>`;
    if (opts.showCenter !== false) {
      body += PT.dot(cx, cy, 2.5, '#111');
      body += PT.text(cx - 10, cy + 10, 'O', { fs: 12 });
    }
    for (const l of (opts.lines || [])) {
      body += PT.line(l[0], l[1], l[2], l[3], { dash: l[4] || '' });
    }
    for (const a of (opts.arcs || [])) {
      body += PT.angleArc(a.vx, a.vy, a.p1x, a.p1y, a.p2x, a.p2y, a.r || 20, a.label || '');
    }
    for (const ra of (opts.rightAngles || [])) {
      body += PT.rightAngle(ra.vx, ra.vy, ra.p1x, ra.p1y, ra.p2x, ra.p2y, ra.sz || 8);
    }
    for (const p of (opts.points || [])) {
      body += PT.dot(p.x, p.y, 2.8, '#111');
      if (p.label) body += PT.text(p.x + (p.dx || 0), p.y + (p.dy || -12), p.label, { fs: 12 });
    }
    for (const t of (opts.texts || [])) {
      body += PT.text(t.x, t.y, t.t, { fs: t.fs || 12 });
    }
    return PT.svg(w, h, body);
  }
};


function _localizeProblem(res) {
  if (!res || typeof res !== 'object') return res;
  const NAMES_NB = ["수아", "현우", "민수", "윤호", "민지", "지우", "지호", "민서", "민호", "준호", "준희", "지유", "민재", "태호", "시우", "혜수", "지혜", "태희", "민규", "서아", "주희", "윤서", "미희", "은서", "유나", "현서", "승우", "정우", "현수", "지희", "경수", "예지", "준우", "은지", "주호", "은주", "진희", "찬우", "선아", "지아", "예나", "서우", "연우", "건우", "선우", "진우", "시후", "동하", "규하", "서하", "철수", "영희", "영수", "수지", "세아", "채아", "다혜", "예서", "소희", "보미", "소미", "재희", "도희", "도하", "연서", "동규", "가희", "나래", "다해", "라희", "아라", "하리", "수하", "유하", "시하", "태하", "규리", "다희", "건희", "찬희", "승희", "경희", "영서", "민하", "준하", "태우", "재우"];
  const NAMES_B = ["도윤", "지민", "하은", "서준", "예진", "태현", "채원", "서연", "예준", "찬솔", "민준", "재훈", "수진", "지안", "지성", "한빛", "상민", "지연", "지훈", "혜진", "동진", "수빈", "원준", "미란", "태민", "정민", "서진", "성진", "다현", "세영", "하린", "수민", "태성", "미진", "서윤", "재석", "영민", "혜정", "민성", "승현", "경민", "준영", "미영", "나은", "하진", "주형", "지윤", "현진", "소민", "현민", "민정", "하준", "주원", "우진", "현준", "승민", "지환", "도현", "태윤", "재현", "재민", "성민", "성현", "성훈", "동현", "강민", "찬영", "민혁", "민석", "준혁", "승훈", "하윤", "서현", "예은", "예린", "소윤", "유진", "수현", "지원", "나연", "다은", "소연", "채윤", "시은", "가은", "세은", "주은", "아린", "아윤", "지율", "소율", "다인", "한솔", "한결", "라온", "유준", "시윤", "은빈", "가빈", "다빈", "하람", "가람", "나윤"];
  const NOUN_GROUPS = [["도서관", "체육관", "박물관", "미술관", "과학관", "수영장", "운동장", "식물원", "동물원", "영화관", "수족관", "캠핑장", "공연장", "전시장", "복지관", "학원", "공원"], ["문구점", "편의점", "서점", "빵집", "식당", "시장", "화방", "약국"], ["수박", "레몬", "멜론", "자몽"], ["연필", "볼펜", "공책", "형광펜", "필통", "색연필", "수첩", "사인펜"], ["사탕", "초콜릿", "도넛", "머핀", "푸딩", "마카롱", "와플", "베이글"], ["튤립", "카네이션", "백합", "목련", "연꽃", "동백", "벚꽃"], ["소설책", "만화책", "동화책", "위인전", "수필집", "과학책", "역사책"], ["구슬", "바둑돌", "조약돌"], ["마트", "카페", "놀이터", "약수터", "휴게소", "보건소"], ["사과", "포도", "딸기", "복숭아", "바나나", "오렌지", "키위", "망고", "자두", "체리", "참외"], ["지우개", "노트", "색종이", "스티커", "메모지"], ["과자", "쿠키", "젤리", "케이크", "파이", "타르트", "카스텔라", "크래커"], ["우유", "주스", "음료수", "두유", "코코아", "식혜", "보리차"], ["장미", "국화", "개나리", "진달래", "코스모스", "해바라기", "라벤더"]];
  const HOME_BASE_B = ['자택', '별장', '민박'];
  const HOME_BASE_ALL = ['자택', '숙소', '본가'];
  const ELDER_HOME = ['외할머니 댁', '이모 댁', '고모 댁', '삼촌 댁'];

  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pickRand = arr => arr[Math.floor(Math.random() * arr.length)];

  // Extract visible text from SVG including 1-char <text> sequences
  function extractSvgText(svg) {
    if (typeof svg !== 'string') return '';
    let out = '';
    const re = /<text\b[^>]*>([^<]*)<\/text>/g;
    let m;
    while ((m = re.exec(svg)) !== null) {
      out += m[1];
    }
    return out + ' ' + svg.replace(/<[^>]+>/g, ' ');
  }

  // Collect all text to build a single consistent mapping per problem
  const parts = [];
  for (const k of ['stem', 'question', 'solution', 'explanation', 'answer']) {
    if (typeof res[k] === 'string') parts.push(res[k]);
  }
  if (Array.isArray(res.choices)) {
    for (const c of res.choices) {
      if (typeof c === 'string') parts.push(c);
      else if (c && typeof c.text === 'string') parts.push(c.text);
    }
  }
  for (const k of ['figure', 'svg']) {
    if (typeof res[k] === 'string') parts.push(extractSvgText(res[k]));
  }
  const corpus = parts.join('\n');
  if (!corpus) return res;

  // Mask LaTeX math $...$ before scanning
  const corpusNoMath = corpus.replace(/\$[^$]*\$/g, ' ');

  // Particle suffix regex for Korean word boundary matching
  const NAME_TAIL = '(?=(?:이?(?:는|은|가|와|과|의|를|을|에게|한테|보다|도|만|랑|이랑|네|씨|군|양|야|아|께|께서|처럼|부터|까지|마저|조차|밖에)(?![가-힣])|이(?=[^가-힣]|$)|[^가-힣]|$))';
  const NOUN_TAIL = '(?=(?:은|는|이|가|을|를|의|에|에서|에게|으로|로|와|과|도|만|까지|부터|보다|처럼|마다|이나|나|이라도|라도|랑|이랑|하고|쪽|앞|뒤|옆|안|밖|속|위|아래|값|수|개|원|명|권|송이|자루|봉지|상자|병|잔|통|판|묶음|세트|들){0,3}(?:[^가-힣]|$))';

  const map = new Map();
  const used = new Set();

  // 1. Scan & map names (2-char -> 2-char, same batchim, no collisions)
  const foundNB = [];
  for (const name of NAMES_NB) {
    if (corpusNoMath.includes(name)) { used.add(name);
      const re = new RegExp('(?<![가-힣])' + escRe(name) + NAME_TAIL);
      if (re.test(corpusNoMath) && corpusNoMath.split(name).length - 1 === (corpusNoMath.match(new RegExp(re.source, 'g')) || []).length) {
        foundNB.push(name);
        used.add(name);
      }
    }
  }
  const foundB = [];
  for (const name of NAMES_B) {
    if (corpusNoMath.includes(name)) { used.add(name);
      const re = new RegExp('(?<![가-힣])' + escRe(name) + NAME_TAIL);
      if (re.test(corpusNoMath) && corpusNoMath.split(name).length - 1 === (corpusNoMath.match(new RegExp(re.source, 'g')) || []).length) {
        foundB.push(name);
        used.add(name);
      }
    }
  }

  for (const name of foundNB) {
    const pool = NAMES_NB.filter(x => !used.has(x));
    if (pool.length > 0) {
      const repl = pickRand(pool);
      map.set(name, { repl, isName: true });
      used.add(repl);
    }
  }
  for (const name of foundB) {
    const pool = NAMES_B.filter(x => !used.has(x));
    if (pool.length > 0) {
      const repl = pickRand(pool);
      map.set(name, { repl, isName: true });
      used.add(repl);
    }
  }

  // 2. Scan & map category nouns (same category & same batchim, no collisions)
  for (const grp of NOUN_GROUPS) {
    const found = [];
    for (const w of grp) {
      if (corpusNoMath.includes(w)) { used.add(w);
        const re = new RegExp('(?<![가-힣])' + escRe(w) + NOUN_TAIL);
        if (re.test(corpusNoMath) && corpusNoMath.split(w).length - 1 === (corpusNoMath.match(new RegExp(re.source, 'g')) || []).length) {
          found.push(w);
          used.add(w);
        }
      }
    }
    for (const w of found) {
      const pool = grp.filter(x => !used.has(x));
      if (pool.length > 0) {
        const repl = pickRand(pool);
        map.set(w, { repl, isName: false });
        used.add(repl);
      }
    }
  }

  // 3. Contextual home phrases (never bare '집'!)
  const hasJibeuro = /(?<![가-힣])집으로(?![가-힣])/.test(corpusNoMath);
  const hasHomeCtx = hasJibeuro || /(?<![가-힣])집(?:에서|까지| 앞)(?![가-힣])/.test(corpusNoMath);
  const homeBase = hasHomeCtx ? pickRand(hasJibeuro ? HOME_BASE_B : HOME_BASE_ALL) : null;
  const hasHalmeoni = corpusNoMath.includes('할머니 댁');
  const elderRepl = hasHalmeoni ? pickRand(ELDER_HOME) : null;

  if (map.size === 0 && !homeBase && !elderRepl) return res;

  // Precompile replacement regexes (longest first)
  const entries = Array.from(map.entries()).sort((a, b) => b[0].length - a[0].length);
  const compiled = entries.map(([orig, info]) => ({
    orig,
    repl: info.repl,
    re: new RegExp('(?<![가-힣])' + escRe(orig) + (info.isName ? NAME_TAIL : NOUN_TAIL), 'g')
  }));

  function replacePlainText(str) {
    if (typeof str !== 'string' || !str) return str;
    // Protect LaTeX $...$ and HTML tags
    const tokens = [];
    let s = str.replace(/(\$[^$]*\$|<[^>]*>)/g, m => {
      tokens.push(m);
      return `\uE010${tokens.length - 1}\uE011`;
    });
    // Single-pass token substitution to prevent chain-replacement (A->B then B->C)
    const ph = [];
    for (const item of compiled) {
      if (s.includes(item.orig)) {
        s = s.replace(item.re, () => {
          ph.push(item.repl);
          return `\uE012${ph.length - 1}\uE013`;
        });
      }
    }
    if (homeBase) {
      s = s.replace(/(?<![가-힣])집(에서|까지|으로| 앞)(?![가-힣])/g, (_, tail) => {
        ph.push(homeBase + tail);
        return `\uE012${ph.length - 1}\uE013`;
      });
    }
    if (elderRepl) {
      s = s.replace(/할머니 댁/g, () => {
        ph.push(elderRepl);
        return `\uE012${ph.length - 1}\uE013`;
      });
    }
    if (ph.length > 0) {
      s = s.replace(/\uE012(\d+)\uE013/g, (_, i) => ph[Number(i)]);
    }
    if (tokens.length > 0) {
      s = s.replace(/\uE010(\d+)\uE011/g, (_, i) => tokens[Number(i)]);
    }
    return s;
  }

  function replaceSvg(svg) {
    if (typeof svg !== 'string' || !svg) return svg;
    // 1. Replace normal text nodes inside tags (e.g. <text>민서</text>)
    let s = svg.replace(/>([^<]+)</g, (m, txt) => {
      if (!/[가-힣]/.test(txt)) return m;
      return '>' + replacePlainText(txt) + '<';
    });
    // 2. Replace consecutive 1-char <text ...>c</text> sequences (PT.drawCoordPlaneK22A)
    const textTagRe = /(<text\b[^>]*>)([가-힣])(<\/text>)/g;
    const nodes = [];
    let m;
    while ((m = textTagRe.exec(s)) !== null) {
      const xm = m[1].match(/\bx="([^"]+)"/);
      const ym = m[1].match(/\by="([^"]+)"/);
      nodes.push({
        start: m.index,
        end: m.index + m[0].length,
        open: m[1],
        ch: m[2],
        close: m[3],
        x: xm ? parseFloat(xm[1]) : NaN,
        y: ym ? parseFloat(ym[1]) : NaN
      });
    }
    if (nodes.length >= 2) {
      // Group strictly adjacent <text> tags on the same line (same y, close x)
      const runs = [];
      let cur = [nodes[0]];
      for (let i = 1; i < nodes.length; i++) {
        const prev = nodes[i - 1], nxt = nodes[i];
        const gap = s.slice(prev.end, nxt.start);
        const sameLine = (isNaN(prev.x) || isNaN(nxt.x) || isNaN(prev.y) || isNaN(nxt.y))
          ? true
          : (Math.abs(nxt.y - prev.y) < 2.5 && (nxt.x - prev.x) > 0 && (nxt.x - prev.x) < 28);
        if (/^\s*$/.test(gap) && sameLine) {
          cur.push(nxt);
        } else {
          if (cur.length >= 2) runs.push(cur);
          cur = [nxt];
        }
      }
      if (cur.length >= 2) runs.push(cur);

      // Apply replacements right-to-left on char runs (same-length words only so x coords stay exact)
      const edits = [];
      for (const run of runs) {
        const word = run.map(n => n.ch).join('');
        for (const item of compiled) {
          if (item.orig.length === item.repl.length && word.includes(item.orig)) {
            let pos = 0;
            while ((pos = word.indexOf(item.orig, pos)) !== -1) {
              // Check boundary within the run
              const beforeOk = (pos === 0);
              const afterOk = (pos + item.orig.length === word.length) || /^(?:이|는|은|가|와|과|의|를|을|도|만)$/.test(word.slice(pos + item.orig.length));
              if (beforeOk && afterOk) {
                for (let k = 0; k < item.orig.length; k++) {
                  const nd = run[pos + k];
                  edits.push({ start: nd.start, end: nd.end, rep: nd.open + item.repl[k] + nd.close });
                }
              }
              pos += item.orig.length;
            }
          }
        }
      }
      if (edits.length > 0) {
        edits.sort((a, b) => b.start - a.start);
        for (const e of edits) {
          s = s.slice(0, e.start) + e.rep + s.slice(e.end);
        }
      }
    }
    return s;
  }

  for (const k of ['stem', 'question', 'solution', 'explanation', 'answer']) {
    if (typeof res[k] === 'string') res[k] = replacePlainText(res[k]);
  }
  if (Array.isArray(res.choices)) {
    res.choices = res.choices.map(c => {
      if (typeof c === 'string') return replacePlainText(c);
      if (c && typeof c.text === 'string') return { ...c, text: replacePlainText(c.text) };
      return c;
    });
  }
  for (const k of ['figure', 'svg']) {
    if (typeof res[k] === 'string') res[k] = replaceSvg(res[k]);
  }
  return res;
}
// === _localizeProblem END ===

const __F1_F={
"f1_91_03_02_m3_f3a_u2_1_1_012":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const k2 = k * k;
  const stem = `다음 중 $${k2}a-a^{3}$의 인수가 아닌 것을 고르시오.`;
  const mc = makeChoices(`$-a^{2}$`, [`$-a$`, `$a$`, `$a+${k}$`, `$-a+${k}$`, `$a-${k}$`]);
  const solution = `$${k2}a-a^{3}=a(${k2}-a^{2})=a(${k}+a)(${k}-a)$이므로 인수가 아닌 것은 $-a^{2}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3a_u2_1_1_013":function() {
  const _l_res = (function() {
  const p = randInt(1, 5), q = randInt(p + 1, 7);
  const bCoef = p + q, cCoef = p * q;
  const ans = 2 + bCoef;
  const stem = `$x^{2}+${bCoef}x+${cCoef}$가 $x$의 계수가 $1$인 두 일차식의 곱으로 인수분해될 때, 두 일차식의 합을 $ax+b$라고 하자. 이때 $a+b$의 값을 구하시오.`;
  const solution = `$x^{2}+${bCoef}x+${cCoef}=(x+${p})(x+${q})$이므로 두 일차식의 합은 $(x+${p})+(x+${q})=2x+${bCoef}$이다.\n따라서 $a=2$, $b=${bCoef}$이므로 $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3a_u2_1_1_014":function() {
  const _l_res = (function() {
  const b = randInt(2, 4), a = randInt(2, 5), c = pick([3, 5, 7]);
  // (x - a)(b*x + c) = b*x^2 + (c - a*b)*x - a*c
  const mid = c - a * b;
  const cons = a * c;
  const midStr = mid === 0 ? '' : (mid === 1 ? '+x' : (mid === -1 ? '-x' : (mid > 0 ? `+${mid}x` : `${mid}x`)));
  const ans = a + b;
  const stem = `$${b}x^{2}${midStr}-${cons}$을 인수분해하면 $(x-a)(bx+${c})$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  const solution = `$${b}x^{2}${midStr}-${cons}=(x-${a})(${b}x+${c})$이므로 $a=${a}$, $b=${b}$이다.\n따라서 $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3a_u2_1_1_015":function() {
  const _l_res = (function() {
  const k = randInt(2, 4);
  const k2 = k * k;
  const stem = `다음 $<$보기$>$의 다항식 중 $x-${k}$을 인수로 가지는 것을 모두 고른 것을 고르시오.\n$<$보기$>$ ㄱ. $x^{2}+${k}x$ ㄴ. $x^{2}+x-${k*(k+1)}$ ㄷ. $2x^{2}-${2*k-1}x-${k}$ ㄹ. $x^{2}-${k2}$`;
  const mc = makeChoices('ㄴ, ㄷ, ㄹ', ['ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄷ, ㄹ']);
  const solution = `ㄱ. $x(x+${k})$\nㄴ. $(x-${k})(x+${k+1})$\nㄷ. $(x-${k})(2x+1)$\nㄹ. $(x-${k})(x+${k})$\n따라서 $x-${k}$을 인수로 가지는 것은 ㄴ, ㄷ, ㄹ이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3a_u2_1_1_016":function() {
  const _l_res = (function() {
  const n = pick([3, 5, 7, 9]);
  const n2 = n * n;
  const stem = `$x^{2}+\\square xy+\\dfrac{${n2}}{4}y^{2}$이 완전제곱식이 되도록 $\\square$ 안에 들어갈 수 있는 양수를 구하시오.`;
  const solution = `$\\left(x+\\dfrac{${n}}{2}y\\right)^{2}=x^{2}+${n}xy+\\dfrac{${n2}}{4}y^{2}$이므로 $\\square$ 안에 들어갈 수 있는 양수는 $${n}$이다.`;
  return { stem, choices: [], answer: String(n), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3a_u2_1_1_017":function() {
  const _l_res = (function() {
  const k = pick([20, 30, 40, 50]);
  const a = randInt(35, 65), b = a - 1;
  const ans = k * (a + b) * (a - b);
  const stem = `인수분해 공식을 이용하여 $${k}\\times ${a}^{2}-${k}\\times ${b}^{2}$의 값을 구하시오.`;
  const solution = `$${k}(${a}^{2}-${b}^{2})=${k}(${a}+${b})(${a}-${b})=${k}\\times ${a+b}\\times 1=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3a_u2_1_2_012":function() {
  const _l_res = (function() {
  const p = randInt(2, 6), q = p + randInt(1, 3) * 2;
  const avg = (p - q) / 2;
  const avgStr = avg === 0 ? '' : (avg > 0 ? `+${avg}` : `${avg}`);
  const correct = `$2(a-b)(x${avgStr})$`;
  const dist = [
    `$(a-b)(x${avgStr})$`,
    `$2(a+b)(x${avgStr})$`,
    `$(a-b)(2x+${p+q})$`,
    `$2(a-b)(x${avg === 0 ? '+1' : (avg > 0 ? `-${avg}` : `+${-avg}`)})$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `$(a-b)(x+${p})+(a-b)(x-${q})$를 인수분해한 것을 고르시오.`;
  const solution = `공통인수 $(a-b)$로 묶으면 $(a-b)(x+${p}+x-${q})=(a-b)(2x${2*avg >= 0 ? `+${2*avg}` : `${2*avg}`})=2(a-b)(x${avgStr})$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3a_u2_1_2_013":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), k = randInt(2, 5);
  const c = a * k * k;
  const correct = `$${a}(x-${k})(x+${k})$`;
  const dist = [
    `$${a}(x-${k})^{2}$`,
    `$${a}(x+${k})^{2}$`,
    `$${a}(x-${k})(x+${k*k})$`,
    `$${a}(x-${k*k})(x+${k*k})$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `$${a}x^{2}-${c}$을 인수분해한 것을 고르시오.`;
  const solution = `$${a}x^{2}-${c}=${a}(x^{2}-${k*k})=${a}(x-${k})(x+${k})$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3a_u2_1_2_015":function() {
  const _l_res = (function() {
  const a = randInt(2, 4), b = randInt(2, 5);
  const items = [
    { txt: `$${3*a}xy-${3*b}x=3x(${a}y-${b})$`, ok: true },
    { txt: `$-${a}x-${a*b}y=-${a}(x-${b}y)$`, ok: false },
    { txt: `$${a}x^{2}y-${2*a}x=${a}x(xy-2)$`, ok: true },
    { txt: `$-2x^{2}+${2*b}x=-2x(x-${b})$`, ok: true },
    { txt: `$${a}x^{2}y+${a*b}xy=${a}xy(xy+${b}xy)$`, ok: false }
  ];
  const picked = shuffle(items);
  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
  const wrongCnt = picked.filter(p => !p.ok).length;
  const stem = `다음 $<$보기$>$ 중 인수분해가 옳지 않은 것의 개수를 구하시오.\n$<$보기$>$ ` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');
  const badMarks = picked.map((p, i) => !p.ok ? marks[i] : null).filter(Boolean).join(', ');
  const solution = `인수분해가 옳지 않은 것은 ${badMarks}로 모두 $${wrongCnt}$개이다.`;
  return { stem, choices: [], answer: String(wrongCnt), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3a_u2_1_2_016":function() {
  const _l_res = (function() {
  const m = randInt(3, 7), c = m * m;
  const d = pick([-3, -1, 1, 3, 5]);
  // 2k + d = ±2m => sum of two k values = -d
  const ans = -d;
  const dStr = d > 0 ? `+${d}` : `${d}`;
  const stem = `$x^{2}+(2k${dStr})x+${c}$가 완전제곱식이 되기 위한 상수 $k$의 값의 합을 구하시오.`;
  const solution = `완전제곱식이 되려면 $2k${dStr}=\\pm ${2*m}$이어야 하므로 두 $k$의 값은 $\\dfrac{${2*m}-${d}}{2}$와 $\\dfrac{-${2*m}-${d}}{2}$이다.\n따라서 두 값의 합은 $-${d}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3a_u2_1_2_017":function() {
  const _l_res = (function() {
  const b = randInt(15, 35), a = 100 - b;
  const ans = (a + b) * (a - b);
  const stem = `인수분해 공식을 이용하여 $${a}^{2}-${b}^{2}$의 값을 구하시오.`;
  const solution = `$${a}^{2}-${b}^{2}=(${a}+${b})(${a}-${b})=100\\times ${a-b}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3a_u2_1_3_012":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), b = randInt(3, 8);
  const correct = `$-${a}x^{2}-${a*b}x=-${a}x(x+${b})$`;
  const dist = [
    `$${a}t^{2}-t=${a}t(t-1)$`,
    `$${a}x^{2}-${a*b}x=${a}(x^{2}-${b}x)$`,
    `$${2*a}mx-${a}my=m(${2*a}x-${a}y)$`,
    `$${b}x^{2}y-${a}xy+y=y(${b}x^{2}-${a}x)$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 공통인수로 묶어 인수분해한 것으로 옳은 것을 고르시오.`;
  const solution = `$-${a}x^{2}-${a*b}x$의 공통인수는 $-${a}x$이므로 $-${a}x(x+${b})$로 인수분해된다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3a_u2_1_3_013":function() {
  const _l_res = (function() {
  const p = randInt(5, 9), b = randInt(2, p - 1);
  const mid = p - b, a = p * b;
  const ans = a + b;
  const stem = `$x^{2}+${mid}x-a$를 인수분해한 식이 $(x+${p})(x-b)$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`;
  const mc = makeChoices(`$${ans}$`, [`$${ans - 6}$`, `$${ans - 2}$`, `$${ans + 2}$`, `$${ans + 4}$`]);
  const solution = `$(x+${p})(x-b)=x^{2}+(${p}-b)x-${p}b$이므로 $${p}-b=${mid}$에서 $b=${b}$이고, $a=${p}b=${a}$이다.\n따라서 $a+b=${ans}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3a_u2_1_3_014":function() {
  const _l_res = (function() {
  const a = randInt(2, 4), b = randInt(3, 6), p = randInt(2, 4), q = randInt(1, 3);
  const k = a * q - b * p;
  const stem = `다항식 $${a*b}x^{2}+kx-${p*q}$을 인수분해하면 $(${a}x-${p})(${b}x+${q})$일 때, 상수 $k$의 값을 고르시오.`;
  const mc = makeChoices(`$${k}$`, [`$${k - 4}$`, `$${k - 2}$`, `$${k + 2}$`, `$${k + 4}$`]);
  const solution = `$(${a}x-${p})(${b}x+${q})=${a*b}x^{2}+(${a*q}-${b*p})x-${p*q}$이므로 $k=${k}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3a_u2_1_3_016":function() {
  const _l_res = (function() {
  const m = randInt(3, 7), c = m * m;
  const d = randInt(2, 6) * 2;
  const ans = -d;
  const stem = `다음 식이 완전제곱식이 되기 위한 상수 $k$의 값을 모두 더한 값을 구하시오.\n$x^{2}+(2k+${d})x+${c}$`;
  const solution = `$2k+${d}=\\pm ${2*m}$이므로 $k=${m-d/2}$ 또는 $k=${-m-d/2}$이다.\n따라서 모든 $k$의 값의 합은 $${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3a_u2_1_3_017":function() {
  const _l_res = (function() {
  const a = randInt(2, 4), b = a + randInt(3, 5); // (x - a)(x + b) = x^2 + (b-a)x - a*b
  const sum = b - a, prod = a * b;
  // wrong1: constant = -prod, e.g. (x-(a+1))(x+(b-1))? pick factor pair of prod
  const p = 1, q = prod;
  const r = 1, s = sum - 1;
  const correct = `$(x-${a})(x+${b})$`;
  const dist = [
    `$(x+${a})(x-${b})$`,
    `$(x-${p})(x+${q})$`,
    `$(x-${a+1})(x+${b+1})$`,
    `$(x+${a})(x+${b})$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `하은이와 도윤이는 어떤 이차식을 인수분해하였다. 하은이는 $x$의 계수를 잘못 보아 $(x-${p})(x+${q})$로, 도윤이는 상수항을 잘못 보아 $(x+${r})(x+${s})$으로 인수분해하였다. 처음에 주어진 이차식을 바르게 인수분해한 것을 고르시오.`;
  const solution = `하은이는 상수항 $-${prod}$를 바르게 보았고, 도윤이는 $x$의 계수 $${sum}$를 바르게 보았다.\n처음 이차식은 $x^{2}+${sum}x-${prod}=(x-${a})(x+${b})$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3a_u2_1_3_020":function() {
  const _l_res = (function() {
  const r2 = pick([1.5, 2.5, 3.5, 4.5]);
  const r1 = r2 + pick([10, 20, 30]);
  const ans = (r1 + r2) * (r1 - r2);
  const stem = `다음 그림과 같이 반지름의 길이가 $${r1}\\,\\mathrm{m}$인 원 모양의 잔디 광장에 반지름의 길이가 $${r2}\\,\\mathrm{m}$인 원 모양의 분수대가 있다. 인수분해를 이용하여 분수대를 제외한 잔디 광장의 넓이를 구하였더니 $a\\pi\\,\\mathrm{m}^{2}$이었다. 이때 $a$의 값을 구하시오.`;
  const solution = `넓이는 $\\pi(${r1}^{2}-${r2}^{2})=\\pi(${r1}+${r2})(${r1}-${r2})=${r1+r2}\\times ${r1-r2}\\pi=${ans}\\pi$이다.\n따라서 $a=${ans}$이다.`;
  const rSmall = Math.max(12, Math.round(110 * r2 / r1));
  const body = `<circle cx="145" cy="135" r="110" fill="#b9d98a" stroke="#4d7a2a" stroke-width="1.6"/>`
    + `<circle cx="95" cy="90" r="${rSmall}" fill="#cfe6f5" stroke="#475569" stroke-width="1.3"/>`
    + PT.dot(145, 135, 3) + PT.dot(95, 90, 2.5)
    + PT.line(145, 135, 255, 135, { sw: 1.2, dash: '3,2' })
    + PT.line(95, 90, 95 + rSmall, 90, { sw: 1.2 })
    + PT.text(200, 123, `${r1} m`, { fs: 12 })
    + PT.text(95 + rSmall / 2, 74, `${r2} m`, { fs: 11 });
  const figure = PT.svg(290, 265, body);
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3b_u2_1_1_009":function() {
  const _l_res = (function() {
  const a = randInt(2, 6), b = randInt(1, 4);
  const correct = `$${a*a}x^{2}-${2*a*b}x+${b*b}$`;
  const dist = [
    `$x^{2}+${2*a}x-${a*a}$`,
    `$3x^{2}+30x+70$`,
    `$${a*a}x^{2}-${(b+2)*(b+2)}$`,
    `$${(a+1)*(a+1)}x^{2}-2xy+${b*b}y^{2}$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 완전제곱식으로 나타낼 수 있는 것을 고르시오.`;
  const solution = `$${a*a}x^{2}-${2*a*b}x+${b*b}=(${a}x-${b})^{2}$으로 완전제곱식이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3b_u2_1_1_010":function() {
  const _l_res = (function() {
  const m = randInt(1, 3) * 2 + 1; // odd: (2x - p)(2x + q) where p - q is even -> p+q even
  const p = randInt(3, 8), q = randInt(1, p - 2);
  // 4x^2 + 2(q-p)x - pq + a -> perfect square when half of (q-p) squared: (q-p)^2 / 4? Wait: (2x + (q-p)/2)^2 = 4x^2 + 2(q-p)x + ((q-p)/2)^2
  const diff = p - q;
  const q2 = (diff % 2 === 0) ? q : q + 1;
  const k = (p - q2) / 2;
  const ans = k * k + p * q2;
  const stem = `$(2x-${p})(2x+${q2})+a$가 완전제곱식이 되기 위한 정수 $a$의 값을 구하시오.`;
  const solution = `$(2x-${p})(2x+${q2})+a=4x^{2}-${4*k}x-${p*q2}+a$이므로 완전제곱식 $(2x-${k})^{2}=4x^{2}-${4*k}x+${k*k}$과 같아지려면 $-${p*q2}+a=${k*k}$, 즉 $a=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3b_u2_1_1_017":function() {
  const _l_res = (function() {
  const a = randInt(2, 5);
  const correct = `$x-${a}+${a}x-x^{2}=(x-${a})(x-1)$`;
  const dist = [
    `$mx^{2}-my^{2}=m(x+y)(x-y)$`,
    `$a^{2}+2a-15=(a+5)(a-3)$`,
    `$2x^{2}-5x-3=(2x+1)(x-3)$`,
    `$x^{2}y-xy-x=x(xy-y-1)$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 인수분해한 것이 옳지 않은 것을 고르시오.`;
  const solution = `$x-${a}+${a}x-x^{2}=(x-${a})-x(x-${a})=(x-${a})(1-x)=-(x-${a})(x-1)$이므로 부호가 잘못되었다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3b_u2_1_1_018":function() {
  const _l_res = (function() {
  const k = randInt(2, 4); // common factor x + k
  const m = randInt(2, 4); // x^2 - m*x - a => k^2 + m*k - a = 0 => a = k^2 + m*k
  const a = k * k + m * k;
  const c = 3 * k; // 3x^2 + bx + c => 3k^2 - bk + c = 0 => b = 3k + c/k
  const b = 3 * k + 3;
  const ans = a + b;
  const stem = `두 다항식 $x^{2}-${m}x-a$, $3x^{2}+bx+${c}$에 공통으로 들어 있는 인수가 $x+${k}$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  const solution = `두 식에 $x=-${k}$을 대입하면 모두 $0$이 되어야 하므로 $${k*k}+${m*k}-a=0$에서 $a=${a}$, $${3*k*k}-${k}b+${c}=0$에서 $b=${b}$이다.\n따라서 $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3b_u2_1_1_019":function() {
  const _l_res = (function() {
  const n = randInt(1010, 1025);
  const stem = `인수분해 공식을 이용하여 $\\dfrac{${n}^{2}-${n}\\times ${n+1}-2}{${n+2}}$을 계산한 값을 고르시오.`;
  const mc = makeChoices('$-1$', [`$\\dfrac{${n}}{${n+2}}$`, `$\\dfrac{${n+1}}{${n+2}}$`, `$1$`, `$${n+2}$`]);
  const solution = `분자는 $${n}(${n}-${n+1})-2=-${n}-2=-(${n+2})$이므로 구하는 값은 $\\dfrac{-(${n+2})}{${n+2}}=-1$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3b_u2_1_2_009":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), b = randInt(2, 5);
  const stem = `다음 $<$보기$>$ 중에서 다항식 $(x+${a})(x-${b})$의 인수인 것을 모두 짝지은 것을 고르시오.\n$<$보기$>$ ㄱ. $x+${b}$ ㄴ. $x-${b}$ ㄷ. $x-${a}$ ㄹ. $x+${a}$`;
  const mc = makeChoices('ㄴ, ㄹ', ['ㄱ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄷ, ㄹ']);
  const solution = `$(x+${a})(x-${b})$의 일차인수는 $x+${a}$(ㄹ)와 $x-${b}$(ㄴ)이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3b_u2_1_2_011":function() {
  const _l_res = (function() {
  const a = randInt(2, 4), b = randInt(3, 6), d = randInt(1, 5);
  const ans = -2 * d; // k + d = ±2ab => sum = -2d
  const stem = `다항식 $${a*a}x^{2}+(k+${d})xy+${b*b}y^{2}$이 완전제곱식이 되도록 하는 모든 상수 $k$의 값의 합을 구하시오.`;
  const solution = `완전제곱식이 되려면 $k+${d}=\\pm ${2*a*b}$이어야 하므로 $k=${2*a*b-d}$ 또는 $k=${-2*a*b-d}$이다.\n따라서 모든 상수 $k$의 값의 합은 $${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3b_u2_1_2_012":function() {
  const _l_res = (function() {
  const k = randInt(2, 4), k2 = k * k, k4 = k2 * k2;
  const stem = `다음 중 $x^{8}-${k4}$의 인수가 아닌 것을 고르시오.`;
  const mc = makeChoices(`$x^{2}-${k2}$`, [`$x^{4}-${k2}$`, `$x^{4}+${k2}$`, `$x^{2}+${k}$`, `$x^{2}-${k}$`]);
  const solution = `$x^{8}-${k4}=(x^{4}+${k2})(x^{4}-${k2})=(x^{4}+${k2})(x^{2}+${k})(x^{2}-${k})$이므로 $x^{2}-${k2}$은 인수가 아니다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3b_u2_1_2_013":function() {
  const _l_res = (function() {
  const p = randInt(5, 10), q = randInt(1, p - 1);
  const ans = p - q, prod = p * q;
  const stem = `다항식 $x^{2}+ax-${prod}$을 인수분해하였더니 인수가 $x+${p}$, $x-${q}$이었다. 상수 $a$의 값을 구하시오.`;
  const solution = `$(x+${p})(x-${q})=x^{2}+(${p}-${q})x-${prod}$이므로 $a=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3b_u2_1_2_014":function() {
  const _l_res = (function() {
  const b = pick([3, 4]), a = -pick([3, 5, 7]), c = randInt(3, 7);
  // (2x + a)(bx + c) = 2b x^2 + (2c + ab) x + ac
  const A = 2 * b, B = 2 * c + a * b, C = a * c;
  const ans = a + b + c;
  const BStr = B >= 0 ? `+${B}x` : `${B}x`;
  const stem = `다항식 $${A}x^{2}${BStr}${C}$가 $(2x+a)(bx+c)$로 인수분해될 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오.`;
  const solution = `$${A}x^{2}${BStr}${C}=(2x${a})(${b}x+${c})$이므로 $a=${a}$, $b=${b}$, $c=${c}$이다.\n따라서 $a+b+c=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3b_u2_1_2_015":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const correct = `$x-${k}y$`;
  const dist = [`$x+y$`, `$x-y$`, `$xy$`, `$x(x+${k}y)$`];
  const mc = makeChoices(correct, dist);
  const stem = `두 다항식 $x^{2}-${k+1}xy+${k}y^{2}$, $x^{2}y-${k}xy^{2}$에 공통으로 들어 있는 인수를 고르시오.`;
  const solution = `$x^{2}-${k+1}xy+${k}y^{2}=(x-y)(x-${k}y)$, $x^{2}y-${k}xy^{2}=xy(x-${k}y)$이므로 공통인수는 $x-${k}y$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3b_u2_1_2_018":function() {
  const _l_res = (function() {
  const n = randInt(52, 85), k = randInt(2, 5);
  const A = n + k;
  const x = pick([6.3, 7.3, 8.3]), y = 10 - x;
  const B = Math.round((x + y) * (x - y) * 10) / 10;
  const ans = A + B;
  const stem = `인수분해 공식을 이용하여 $A=\\sqrt{${n}^{2}+${2*k}\\times ${n}+${k}^{2}}$, $B=${x}^{2}-${y.toFixed(1)}^{2}$의 값을 구할 때, $A+B$의 값을 구하시오.`;
  const solution = `$A=\\sqrt{(${n}+${k})^{2}}=${A}$이고, $B=(${x}+${y.toFixed(1)})(${x}-${y.toFixed(1)})=10\\times ${(x-y).toFixed(1)}=${B}$이다.\n따라서 $A+B=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3b_u2_1_3_009":function() {
  const _l_res = (function() {
  const prod = pick([18, 24, 30]);
  // A: 1..5, B: 6..10
  const pairs = [];
  for (let a = 1; a <= 5; a++) {
    if (prod % a === 0) {
      const b = prod / a;
      if (b >= 6 && b <= 10) pairs.push(a + b);
    }
  }
  pairs.sort((x, y) => x - y);
  const correct = pairs.map(v => `$${v}$`).join(', ');
  const dist = [
    `$${pairs[0] - 2}$, $${pairs[1] - 2}$`,
    `$${pairs[0] - 1}$, $${pairs[1] - 1}$`,
    `$${pairs[0] + 1}$, $${pairs[1] + 1}$`,
    `$${pairs[0] + 2}$, $${pairs[1] + 2}$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 그림과 같이 $A$ 주머니에는 $1$, $2$, $3$, $4$, $5$의 숫자가 하나씩 적혀 있는 $5$개의 공이 들어 있고, $B$ 주머니에는 $6$, $7$, $8$, $9$, $10$의 숫자가 하나씩 적혀 있는 $5$개의 공이 들어 있다. 각 주머니에서 공을 한 개씩 꺼낼 때, $A$ 주머니에서 꺼낸 공에 적혀 있는 수를 $a$, $B$ 주머니에서 꺼낸 공에 적혀 있는 수를 $b$라고 하자. 다항식 $x^{2}+cx+${prod}$이 $(x+a)(x+b)$로 인수분해되도록 하는 상수 $c$의 값을 모두 나열한 것을 고르시오.`;
  const solution = `$ab=${prod}$이고 $a\\in\\{1,2,3,4,5\\}$, $b\\in\\{6,7,8,9,10\\}$이므로 가능한 $(a,b)$에 따른 $c=a+b$의 값은 ${correct}이다.`;
  const pos = [[55,82],[95,78],[135,84],[75,112],[115,112]];
  let body = `<ellipse cx="95" cy="95" rx="75" ry="48" fill="#f8dde6" stroke="#111" stroke-width="1.2"/>`
    + `<ellipse cx="285" cy="95" rx="75" ry="48" fill="#dbeafe" stroke="#111" stroke-width="1.2"/>`
    + PT.text(95, 24, 'A 주머니', { fs: 14 }) + PT.text(285, 24, 'B 주머니', { fs: 14 });
  for (let i = 0; i < 5; i++) {
    body += `<circle cx="${pos[i][0]}" cy="${pos[i][1]}" r="12" fill="#fff" stroke="#333"/>` + PT.text(pos[i][0], pos[i][1], String(i + 1), { fs: 12 });
    body += `<circle cx="${pos[i][0] + 190}" cy="${pos[i][1]}" r="12" fill="#fff" stroke="#333"/>` + PT.text(pos[i][0] + 190, pos[i][1], String(i + 6), { fs: 12 });
  }
  const figure = PT.svg(380, 160, body);
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3b_u2_1_3_010":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = p + 1;
  const correct = `$a^{2}-${q-p}ab-${p*q}b^{2}=(a+${p}b)(a-${q}b)$`;
  const dist = [
    `$a^{2}+16a+36=(a+6)^{2}$`,
    `$9x^{2}-4y^{2}=(3x+2)(3x-2)$`,
    `$6x^{2}-x-2=(2x-1)(3x+2)$`,
    `$4x^{2}+8x-21=(x-3)(4x+7)$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 인수분해를 바르게 한 것을 고르시오.`;
  const solution = `곱이 $-${p*q}b^{2}$, 합이 $-${q-p}b$인 두 식은 $${p}b$, $-${q}b$이므로 $(a+${p}b)(a-${q}b)$로 인수분해된다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3b_u2_1_3_012":function() {
  const _l_res = (function() {
  const a = -randInt(2, 4), p = randInt(2, 4), q = randInt(5, 8);
  // (t - q)(t + p) = t^2 - (q-p)t - p*q
  const diff = q - p, prod = p * q;
  const ans = a - q + p;
  const stem = `다항식 $(x${a}y)(x${a}y-${diff})-${prod}$를 인수분해하였더니 $(x+ay+b)(x+ay+c)$가 되었다. 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 고르시오.`;
  const mc = makeChoices(`$${ans}$`, [`$${ans - 4}$`, `$${ans + 3}$`, `$${ans + 6}$`, `$${-ans}$`]);
  const solution = `$x${a}y=t$로 놓으면 $t^{2}-${diff}t-${prod}=(t-${q})(t+${p})$이므로 $a=${a}$, $b+c=${-q+p}$이다.\n따라서 $a+b+c=${ans}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3b_u2_1_3_014":function() {
  const _l_res = (function() {
  const k = randInt(2, 4), m = randInt(2, 4);
  // (2x + 1)(x - k*y + m) = 2x^2 - 2k*xy + (2m+1)x - k*y + m
  const correct = `$(2x+1)(x-${k}y+${m})$`;
  const dist = [
    `$(2x-1)(x-${k}y-${m})$`,
    `$(2x-1)(x-${k}y+${m})$`,
    `$(2x+1)(x-${k}y-${m})$`,
    `$(2x+1)(x+${k}y+${m})$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `$2x^{2}-${2*k}xy+${2*m+1}x-${k}y+${m}$을 인수분해한 것을 고르시오.`;
  const solution = `$-${k}y(2x+1)+(2x+1)(x+${m})=(2x+1)(x-${k}y+${m})$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3c_u2_1_1_010":function() {
  const _l_res = (function() {
  const a = randInt(2, 5);
  const correct = `$xy(${a}x-y)$`;
  const dist = [`$xy(y-${a}x)$`, `$x(${a}xy-y^{2})$`, `$xy(${a}x+y)$`, `$x^{2}y(${a}-y)$`];
  const mc = makeChoices(correct, dist);
  const stem = `$${a}x^{2}y-xy^{2}$을 인수분해한 것을 고르시오.`;
  const solution = `공통인수 $xy$로 묶으면 $xy(${a}x-y)$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3c_u2_1_1_011":function() {
  const _l_res = (function() {
  const k = randInt(120, 450);
  const b = (randInt(21, 49) / 10).toFixed(2);
  const diff = pick([2, 3, 4]);
  const a = (parseFloat(b) + diff).toFixed(2);
  const ans = k * diff;
  const stem = `인수분해를 이용하여 $${k}\\times ${a}-${k}\\times ${b}$의 값을 구하시오.`;
  const solution = `$${k}\\times(${a}-${b})=${k}\\times ${diff}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3c_u2_1_1_012":function() {
  const _l_res = (function() {
  const b = randInt(3, 7);
  const A = b * b, B = -b, ans = A + B;
  const stem = `다항식 $x^{2}-${2*b}x+A$를 인수분해하면 $(x+B)^{2}$일 때, 상수 $A$, $B$에 대하여 $A+B$의 값을 고르시오.`;
  const mc = makeChoices(`$${ans}$`, [`$${ans - 4}$`, `$${ans - 2}$`, `$${ans + 2}$`, `$${ans + 4}$`]);
  const solution = `$x^{2}-${2*b}x+A=(x-${b})^{2}=x^{2}-${2*b}x+${A}$이므로 $A=${A}$, $B=-${b}$이다.\n따라서 $A+B=${ans}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3c_u2_1_1_013":function() {
  const _l_res = (function() {
  const a = randInt(2, 4), b = randInt(3, 6), c = randInt(2, 5);
  const k = randInt(2, 6);
  const d = b * b - c * k;
  const dStr = d >= 0 ? `+${d}` : `${d}`;
  const stem = `$${a*a}x^{2}-${2*a*b}x+${c}k${dStr}$가 완전제곱식일 때, 상수 $k$의 값을 구하시오.`;
  const solution = `$(${a}x-${b})^{2}=${a*a}x^{2}-${2*a*b}x+${b*b}$이므로 $${c}k${dStr}=${b*b}$에서 $k=${k}$이다.`;
  return { stem, choices: [], answer: String(k), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3c_u2_1_1_014":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), b = randInt(2, 5);
  const correct = `$${a}(x-${b}y)(x+${b}y)$`;
  const dist = [
    `$${a}(x-y)(x+${b*b}y)$`,
    `$${a}(x-${b}y)^{2}$`,
    `$(${a}x-y)(x+${a*b*b}y)$`,
    `$(${a}x-${a*b}y)(x+${b}y)$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `$${a}x^{2}-${a*b*b}y^{2}$을 인수분해한 것을 고르시오.`;
  const solution = `$${a}(x^{2}-${b*b}y^{2})=${a}(x-${b}y)(x+${b}y)$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3c_u2_1_1_015":function() {
  const _l_res = (function() {
  const m = randInt(1005, 1020), n = 2 * m + 1;
  // (n+1)/(n-1) = (2m+2)/(2m) = (m+1)/m
  const correct = `$\\dfrac{${m+1}}{${m}}$`;
  const dist = [`$\\dfrac{${m}}{${m+1}}$`, `$\\dfrac{${n}}{${n-1}}$`, `$\\dfrac{${n+1}}{${n}}$`, `$1$`];
  const mc = makeChoices(correct, dist);
  const stem = `인수분해를 이용하여 $\\dfrac{${n}^{2}+2\\times ${n}+1}{${n}^{2}-1}$을 계산한 값을 고르시오.`;
  const solution = `$\\dfrac{(${n}+1)^{2}}{(${n}+1)(${n}-1)}=\\dfrac{${n+1}}{${n-1}}=\\dfrac{${m+1}}{${m}}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3c_u2_1_1_016":function() {
  const _l_res = (function() {
  const b = randInt(15, 45), a = b + 100;
  const ans = (a + b) * (a - b);
  const stem = `다음 도형에서 색칠한 부분의 넓이를 인수분해를 이용하여 구하시오.`;
  const solution = `색칠한 부분의 넓이는 $${a}^{2}-${b}^{2}=(${a}+${b})(${a}-${b})=${a+b}\\times 100=${ans}$이다.`;
  let body = `<polygon points="70,20 190,20 190,60 225,60 225,175 70,175" fill="#ddd" stroke="#222" stroke-width="1.5"/>`
    + PT.rightAngle(70, 20, 190, 20, 70, 175, 8)
    + PT.rightAngle(70, 175, 70, 20, 225, 175, 8)
    + PT.text(145, 190, String(a), { fs: 12 })
    + PT.text(50, 98, String(a), { fs: 12 })
    + PT.text(207, 48, String(b), { fs: 11 })
    + PT.text(238, 118, String(b), { fs: 11 });
  const figure = PT.svg(260, 215, body);
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3c_u2_1_2_010":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), b = a + randInt(1, 4);
  const mid = b - a, prod = a * b;
  const correct = `$x^{2}+${mid}x-${prod}$`;
  const dist = [
    `$x^{2}-${mid}x-${prod}$`,
    `$x^{2}+${a+b}x-${prod}$`,
    `$x^{2}-${a+b}x-${prod}$`,
    `$x^{2}+${mid}x+${prod}$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `$(x-${a})(x+${b})$은 어떤 다항식을 인수분해한 것인지 고르시오.`;
  const solution = `$(x-${a})(x+${b})=x^{2}+${mid}x-${prod}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3c_u2_1_2_011":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const correct = `$b+${k}a$`;
  const dist = [`$a+b$`, `$3c$`, `$2ab$`, `$b-${k}a$`];
  const mc = makeChoices(correct, dist);
  const stem = `두 다항식 $3bc+${3*k}ac$, $2ab^{2}+${2*k}a^{2}b$의 공통인 인수를 고르시오.`;
  const solution = `$3bc+${3*k}ac=3c(b+${k}a)$, $2ab^{2}+${2*k}a^{2}b=2ab(b+${k}a)$이므로 공통인수는 $b+${k}a$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3c_u2_1_2_012":function() {
  const _l_res = (function() {
  const p = pick([2, 4, 8]);
  const p2 = p * p, den = 4 * p2;
  const correct = `$\\dfrac{1}{${den}}$`;
  const dist = [`$\\dfrac{1}{${den * 2}}$`, `$\\dfrac{1}{${den * 4}}$`, `$\\dfrac{1}{${den / 2}}$`, `$\\dfrac{1}{${p}}$`];
  const mc = makeChoices(correct, dist);
  const stem = `$${p2}x^{2}-2x+a$가 완전제곱식이 되도록 하는 상수 $a$의 값을 고르시오.`;
  const solution = `$${p2}x^{2}-2x+a=(${p}x-k)^{2}$이라 하면 $2${p}k=2$에서 $k=\\dfrac{1}{${2*p}}$이므로 $a=k^{2}=\\dfrac{1}{${den}}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3c_u2_1_2_014":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), b = randInt(2, 5);
  // 2(a^2 x^2 - b^2 y^2) = 2(ax + by)(ax - by), sum = 2a
  const ans = 2 * a;
  const stem = `$a>0$, $c>0$인 정수 $a$, $b$, $c$, $d$에 대하여 $${2*a*a}x^{2}-${2*b*b}y^{2}$을 인수분해하면 $2(ax+by)(cx+dy)$가 된다고 할 때, $a+b+c+d$의 값을 고르시오.`;
  const mc = makeChoices(`$${ans}$`, [`$-${ans}$`, `$-2$`, `$2$`, `$${ans + 2}$`]);
  const solution = `$2(${a*a}x^{2}-${b*b}y^{2})=2(${a}x+${b}y)(${a}x-${b}y)$이므로 $a+b+c+d=${a}+${b}+${a}-${b}=${ans}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3c_u2_1_2_015":function() {
  const _l_res = (function() {
  const b = randInt(22, 48), a = 200 - b;
  const ans = (a + b) * (a - b);
  const stem = `인수분해를 이용하여 $${a}^{2}-${b}^{2}$의 값을 구하시오.`;
  const solution = `$${a}^{2}-${b}^{2}=(${a}+${b})(${a}-${b})=200\\times ${a-b}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3c_u2_1_3_010":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const correct = `$a+b$`;
  const dist = [`$a$`, `$a-b$`, `$a(a+b)$`, `$(a-b)(a+b)$`];
  const mc = makeChoices(correct, dist);
  const stem = `두 다항식 $a^{2}+ab$, $${k}ab+${k}b^{2}$의 공통인 인수를 고르시오.`;
  const solution = `$a^{2}+ab=a(a+b)$, $${k}ab+${k}b^{2}=${k}b(a+b)$이므로 공통인수는 $a+b$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3c_u2_1_3_011":function() {
  const _l_res = (function() {
  const k = randInt(2, 5), m = randInt(3, 6);
  const a = 2 * m;
  const stem = `다항식 $axy-2y^{2}-${2*k}x^{2}y^{2}$을 인수분해하면 $2y(${m}x-y-${k}x^{2}y)$일 때, 상수 $a$의 값을 고르시오.`;
  const mc = makeChoices(`$${a}$`, [`$-${a}$`, `$-${m}$`, `$${m}$`, `$${a*2}$`]);
  const solution = `$2y(${m}x-y-${k}x^{2}y)=${a}xy-2y^{2}-${2*k}x^{2}y^{2}$이므로 $a=${a}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3c_u2_1_3_013":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), b = a + pick([2, 4, 6]);
  // (x+a)(x+b) + k = x^2 + (a+b)x + ab + k. Square when ((a+b)/2)^2 = ab + k => k = ((b-a)/2)^2
  const k = ((b - a) / 2) * ((b - a) / 2);
  const stem = `이차식 $(x+${a})(x+${b})+k$가 완전제곱식이 되도록 하는 상수 $k$의 값을 고르시오.`;
  const mc = makeChoices(`$${k}$`, [`$${k - 2}$`, `$${k - 1}$`, `$${k + 1}$`, `$${k + 3}$`]);
  const solution = `$(x+${a})(x+${b})+k=x^{2}+${a+b}x+${a*b}+k$가 완전제곱식이 되려면 $${a*b}+k=\\left(\\dfrac{${a+b}}{2}\\right)^{2}=${((a+b)/2)**2}$이어야 하므로 $k=${k}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3c_u2_1_3_014":function() {
  const _l_res = (function() {
  const k = randInt(2, 5), k2 = k * k;
  const correct = `$a^{2}-\\dfrac{1}{${k2}}=\\left(a-\\dfrac{1}{${k}}\\right)^{2}$`;
  const dist = [
    `$a^{3}-${k2}a=a(a+${k})(a-${k})$`,
    `$${k2}-x^{2}=(${k}+x)(${k}-x)$`,
    `$25x^{2}-16y^{2}=(5x+4y)(5x-4y)$`,
    `$2x^{3}y-xy^{3}=xy(2x^{2}-y^{2})$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 인수분해한 것으로 옳지 않은 것을 고르시오.`;
  const solution = `$a^{2}-\\dfrac{1}{${k2}}=\\left(a+\\dfrac{1}{${k}}\\right)\\left(a-\\dfrac{1}{${k}}\\right)$이어야 한다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3c_u2_1_3_015":function() {
  const _l_res = (function() {
  const b = randInt(65, 90), a = 200 - b;
  const ans = (a + b) * (a - b);
  const stem = `다음 도형에서 색칠한 부분의 넓이를 인수분해를 이용하여 구하시오.`;
  const solution = `색칠한 부분의 넓이는 한 변의 길이가 $${a}$인 정사각형에서 한 변의 길이가 $${b}$인 정사각형을 뺀 것이므로 $${a}^{2}-${b}^{2}=(${a}+${b})(${a}-${b})=200\\times ${a-b}=${ans}$이다.`;
  let body = `<rect x="55" y="20" width="170" height="170" fill="#d9d9d9" stroke="#222" stroke-width="1.5"/>`
    + `<rect x="85" y="50" width="110" height="110" fill="white" stroke="#222" stroke-width="1.5"/>`
    + PT.rightAngle(55, 20, 225, 20, 55, 190, 8)
    + PT.rightAngle(85, 50, 195, 50, 85, 160, 7)
    + PT.text(140, 204, String(a), { fs: 12 })
    + PT.text(38, 105, String(a), { fs: 12 })
    + PT.text(140, 148, String(b), { fs: 11 })
    + PT.text(182, 105, String(b), { fs: 11 });
  const figure = PT.svg(260, 225, body);
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_1_011":function() {
  const _l_res = (function() {
  const stem = `다음 중 다항식 $xy(a-b)-zx(a-b)$의 인수인 것을 고르시오.`;
  const mc = makeChoices('$y-z$', ['$y$', '$x-1$', '$x+z$', '$a+b$']);
  const solution = `$xy(a-b)-zx(a-b)=x(a-b)(y-z)$이므로 $y-z$는 인수이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_1_012":function() {
  const _l_res = (function() {
  const a = pick([2, 3]), b = pick([2, 5]);
  // (ax + 2)(bx - 1) = ab x^2 + (2b - a)x - 2
  const mid = 2 * b - a;
  const midStr = mid === 1 ? '+x' : (mid === -1 ? '-x' : (mid > 0 ? `+${mid}x` : `${mid}x`));
  const correct = `$(${a}x+2)(${b}x-1)$`;
  const dist = [
    `$(${b}x-1)^{2}$`,
    `$(${a}x-2)(${b}x+1)$`,
    `$(x-2)(${a*b}x+1)$`,
    `$(x+2)(${a*b}x-1)$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `$${a*b}x^{2}${midStr}-2$를 인수분해한 것을 고르시오.`;
  const solution = `$${a*b}x^{2}${midStr}-2=(${a}x+2)(${b}x-1)$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_1_013":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(3, 6);
  const mid = q - p;
  const A = -p * q, B = q;
  const ans = A + B;
  const stem = `상수 $A$, $B$에 대하여 다항식 $x^{2}+${mid}xy+Ay^{2}$이 $(x-${p}y)(x+By)$로 인수분해될 때, $A+B$의 값을 구하시오.`;
  const solution = `$(x-${p}y)(x+By)=x^{2}+(B-${p})xy-${p}By^{2}$이므로 $B-${p}=${mid}$에서 $B=${B}$, $A=-${p}B=${A}$이다.\n따라서 $A+B=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_1_014":function() {
  const _l_res = (function() {
  const k = randInt(3, 6); // common factor x - k
  const p = randInt(4, 7); // (x + p)(x - k) = x^2 + (p-k)x - pk
  const q = pick([3, 5]);  // (2x + q)(x - k) = 2x^2 + (q-2k)x - qk
  const mid1 = p - k, c1 = p * k;
  const mid2 = q - 2 * k, c2 = q * k;
  const m1Str = mid1 === 0 ? '' : (mid1 > 0 ? `+${mid1}x` : `${mid1}x`);
  const m2Str = mid2 === 0 ? '' : (mid2 > 0 ? `+${mid2}x` : `${mid2}x`);
  const ans = -k;
  const stem = `두 다항식 $x^{2}${m1Str}-${c1}$, $2x^{2}${m2Str}-${c2}$에 공통으로 들어 있는 인수가 $x+a$일 때, 상수 $a$의 값을 구하시오.`;
  const solution = `$x^{2}${m1Str}-${c1}=(x+${p})(x-${k})$, $2x^{2}${m2Str}-${c2}=(2x+${q})(x-${k})$이므로 공통인수는 $x-${k}$, 즉 $a=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_1_015":function() {
  const _l_res = (function() {
  const a = pick([3, 5, 7]), b = pick([2, 4]);
  const num = 2, den = a * b;
  const g = gcd(num, den);
  const ansStr = `$\\dfrac{${num/g}}{${den/g}}$`;
  const stem = `$\\dfrac{1}{${a*a}}x^{2}+\\square xy+\\dfrac{1}{${b*b}}y^{2}$이 완전제곱식이 될 때, $\\square$ 안에 알맞은 양수를 고르시오.`;
  const mc = makeChoices(ansStr, [`$\\dfrac{1}{${den}}$`, `$\\dfrac{1}{${a+b}}$`, `$\\dfrac{1}{${b}}$`, `$\\dfrac{2}{${a}}$`]);
  const solution = `$\\left(\\dfrac{1}{${a}}x+\\dfrac{1}{${b}}y\\right)^{2}$에서 $xy$의 계수는 $2\\times\\dfrac{1}{${a}}\\times\\dfrac{1}{${b}}=\\dfrac{${num/g}}{${den/g}}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_1_016":function() {
  const _l_res = (function() {
  const p = randInt(3, 7), q = randInt(2, 4);
  const A = p * p, B = q * q;
  const ans = A - B;
  const stem = `상수 $A$, $B$에 대하여 두 다항식 $x^{2}-${2*p}x+A$와 $9x^{2}+${6*q}x+B$가 모두 완전제곱식이 될 때, $A-B$의 값을 구하시오.`;
  const solution = `$A=${p}^{2}=${A}$, $B=${q}^{2}=${B}$이므로 $A-B=${A}-${B}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_1_017":function() {
  const _l_res = (function() {
  const k = randInt(2, 5), b = randInt(3, 9), a = 1000 - b;
  const stem = `$${k}\\times ${a}^{2}-${k}\\times ${b}^{2}$을 계산할 때 사용되는 인수분해 공식을 $<$보기$>$에서 모두 고른 것을 고르시오.\n$<$보기$>$ ㄱ. $ma+mb=m(a+b)$ ㄴ. $a^{2}+2ab+b^{2}=(a+b)^{2}$ ㄷ. $a^{2}-2ab+b^{2}=(a-b)^{2}$ ㄹ. $a^{2}-b^{2}=(a+b)(a-b)$ ㅁ. $x^{2}+(a+b)x+ab=(x+a)(x+b)$`;
  const mc = makeChoices('ㄱ, ㄹ', ['ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄷ, ㄹ', 'ㄹ, ㅁ']);
  const solution = `공통인수 $${k}$로 묶는 공식(ㄱ)과 제곱의 차 공식(ㄹ)을 이용한다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_1_018":function() {
  const _l_res = (function() {
  // 1 / (k - sqrt(k^2 - 1)) = k + sqrt(k^2 - 1)
  const k = pick([2, 3, 4]);
  const r = k * k - 1;
  // (a - b)^2 = (2*sqrt(r))^2 = 4*r
  const ans = 4 * r;
  const stem = `$a=\\dfrac{1}{${k}-\\sqrt{${r}}}$, $b=\\dfrac{1}{${k}+\\sqrt{${r}}}$일 때, 인수분해 공식을 이용하여 $a^{2}-2ab+b^{2}$의 값을 구하시오.`;
  const solution = `분모를 유리화하면 $a=${k}+\\sqrt{${r}}$, $b=${k}-\\sqrt{${r}}$이므로 $a^{2}-2ab+b^{2}=(a-b)^{2}=(2\\sqrt{${r}})^{2}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_1_020":function() {
  const _l_res = (function() {
  const s = pick([9, 11, 13, 15]);
  const half = Math.floor(s / 2);
  const ans = half * (s - half);
  const stem = `$b$, $c$가 자연수이고 다항식 $x^{2}+${s}x+a$가 $(x+b)(x+c)$로 인수분해될 때, 상수 $a$의 최댓값을 구하시오.`;
  const solution = `$b+c=${s}$, $a=bc$이므로 두 자연수의 차가 가장 작을 때, 즉 $b=${half}$, $c=${s-half}$일 때 $a$의 최댓값은 $${half}\\times ${s-half}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_2_011":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const correct = `$(a-b)(x-${k})$`;
  const dist = [`$(a-b)(${k}-x)$`, `$(a-b)(x+${k})$`, `$(a+b)(x-${k})$`, `$(a+b)(${k}-x)$`];
  const mc = makeChoices(correct, dist);
  const stem = `다항식 $a(x-${k})+b(${k}-x)$를 인수분해한 것을 고르시오.`;
  const solution = `$a(x-${k})-b(x-${k})=(a-b)(x-${k})$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_2_012":function() {
  const _l_res = (function() {
  const k = randInt(2, 4);
  const correct = `$x^{2}+${k}x-${(k+2)*2}$`; // (x + k + 2)(x - 2) -> does not have x+k
  const dist = [
    `$x^{2}-x-${k*(k+1)}$`, // (x+k)(x-(k+1))
    `$x^{2}+${k-2}x-${2*k}$`, // (x+k)(x-2)
    `$x^{2}-${k+1}x-${k*(2*k+1)}$`, // (x+k)(x-(2k+1)) -> x^2 - (k+1)x - k(2k+1)
    `$mx^{2}+${2*k}mx+${k*k}m$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 $x+${k}$을 인수로 갖지 않는 것을 고르시오.`;
  const solution = `$x^{2}+${k}x-${(k+2)*2}=(x+${k+2})(x-2)$이므로 $x+${k}$을 인수로 갖지 않는다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_2_013":function() {
  const _l_res = (function() {
  const A = randInt(2, 4), B = -pick([1, 3, 5]), C = randInt(2, 4);
  // (Ax + B)(5x + C) = 5A x^2 + (AC + 5B)x + BC
  const c2 = 5 * A, c1 = A * C + 5 * B, c0 = B * C;
  const ans = A + B + C;
  const c1Str = c1 >= 0 ? `+${c1}x` : `${c1}x`;
  const stem = `다항식 $${c2}x^{2}${c1Str}${c0}$을 인수분해하면 $(Ax+B)(5x+C)$가 될 때, 상수 $A$, $B$, $C$에 대하여 $A+B+C$의 값을 구하시오.`;
  const solution = `$${c2}x^{2}${c1Str}${c0}=(${A}x${B})(5x+${C})$이므로 $A=${A}$, $B=${B}$, $C=${C}$, $A+B+C=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_2_014":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = pick([3, 5]);
  const correct = `$${p}x-${q}y$`;
  const dist = [`$a+b$`, `$a-b$`, `$${p}x+${q}y$`, `$${q}x-${p}y$`];
  const mc = makeChoices(correct, dist);
  const stem = `두 다항식 $${p}x(a+b)-${q}y(a+b)$, $a(${p}x-${q}y)+b(${q}y-${p}x)$에 공통으로 들어 있는 인수를 고르시오.`;
  const solution = `첫째 식은 $(a+b)(${p}x-${q}y)$, 둘째 식은 $(a-b)(${p}x-${q}y)$이므로 공통인수는 $${p}x-${q}y$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_2_015":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = p + pick([4, 6, 8]);
  // (x - p)(x + q) + a = x^2 + (q-p)x - pq + a -> a = ((p+q)/2)^2
  const a = ((p + q) / 2) ** 2;
  const stem = `$(x-${p})(x+${q})+a$가 완전제곱식이 될 때, 상수 $a$의 값을 고르시오.`;
  const mc = makeChoices(`$${a}$`, [`$-${a}$`, `$${a - 9}$`, `$${a - 4}$`, `$${a + 5}$`]);
  const solution = `$x^{2}+${q-p}x-${p*q}+a$가 완전제곱식이 되려면 $-${p*q}+a=\\left(\\dfrac{${q-p}}{2}\\right)^{2}$이므로 $a=${a}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_2_016":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), b = randInt(2, 5);
  const correct = `$${a*a}x^{2}-${b*b}$`;
  const dist = [
    `$x^{2}-4x+4$`,
    `$x^{2}-${2*a}x+${a*a}$`,
    `$x^{2}+${2*b}x+${b*b}$`,
    `$4x^{2}-12xy+9y^{2}$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 완전제곱식이 아닌 것을 고르시오.`;
  const solution = `$${a*a}x^{2}-${b*b}=(${a}x+${b})(${a}x-${b})$로 합차 공식 꼴이므로 완전제곱식이 아니다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_2_017":function() {
  const _l_res = (function() {
  const d = randInt(2, 7), a = 50 + d, b = 50 - d;
  const ans = (a + b) * (a - b);
  const stem = `인수분해 공식을 이용하여 $${a}^{2}-${b}^{2}$의 값을 구하시오.`;
  const solution = `$${a}^{2}-${b}^{2}=(${a}+${b})(${a}-${b})=100\\times ${2*d}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_2_018":function() {
  const _l_res = (function() {
  const n = pick([2, 3, 5]); // 1/(sqrt(n+1)-sqrt(n)) = sqrt(n+1)+sqrt(n)
  // x + y = 2*sqrt(n+1), x - y = 2*sqrt(n), xy = 1
  // x^3 y - x y^3 = xy(x+y)(x-y) = 4*sqrt(n*(n+1))
  const rad = n * (n + 1);
  const [c, r] = simplifySqrt(rad);
  const ans = 4 * c;
  const stem = `$x=\\dfrac{1}{\\sqrt{${n+1}}-\\sqrt{${n}}}$, $y=\\dfrac{1}{\\sqrt{${n+1}}+\\sqrt{${n}}}$일 때, 인수분해 공식을 이용하여 구한 $x^{3}y-xy^{3}$의 값이 $a\\sqrt{${r}}$이다. 유리수 $a$의 값을 구하시오.`;
  const solution = `$x=\\sqrt{${n+1}}+\\sqrt{${n}}$, $y=\\sqrt{${n+1}}-\\sqrt{${n}}$이므로 $xy=1$, $x+y=2\\sqrt{${n+1}}$, $x-y=2\\sqrt{${n}}$이다.\n따라서 $x^{3}y-xy^{3}=xy(x+y)(x-y)=4\\sqrt{${rad}}=${ans}\\sqrt{${r}}$이므로 $a=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_2_020":function() {
  const _l_res = (function() {
  const c = pick([12, 18, 20, 24]);
  const sums = [];
  for (let d = 1; d <= c; d++) {
    if (c % d === 0) {
      sums.push(d - c / d);
      sums.push(c / d - d);
    }
  }
  const uniq = [...new Set(sums)].sort((a, b) => a - b);
  let bad = -3;
  while (uniq.includes(bad)) bad--;
  const dist = shuffle(uniq).slice(0, 4).map(v => `$${v}$`);
  const mc = makeChoices(`$${bad}$`, dist);
  const stem = `다항식 $x^{2}+ax-${c}$이 $x$의 계수가 $1$인 두 일차식의 곱으로 인수분해될 때, 다음 중 정수 $a$의 값으로 알맞지 않은 것을 고르시오.`;
  const solution = `곱이 $-${c}$인 두 정수의 합으로 나올 수 없는 수는 $${bad}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_3_012":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const correct = `$(x-${k})+(${k}x-x^{2})=(x-${k})(x-1)$`;
  const dist = [
    `$mx^{2}-my^{2}=m(x+y)(x-y)$`,
    `$a^{2}+4a-12=(a+6)(a-2)$`,
    `$3x^{2}-x-14=(3x-7)(x+2)$`,
    `$x^{2}y-xy-x=x(xy-y-1)$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 인수분해가 바르게 되지 않은 것을 고르시오.`;
  const solution = `$(x-${k})+(${k}x-x^{2})=(x-${k})(1-x)=-(x-${k})(x-1)$이므로 부호가 틀렸다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_3_014":function() {
  const _l_res = (function() {
  const k = randInt(3, 8);
  const correct = `$y$`;
  const dist = [`$x$`, `$x-y$`, `$x+y$`, `$x-${k}$`];
  const mc = makeChoices(correct, dist);
  const stem = `두 다항식 $x^{2}y-${k}xy$와 $xy-${k}y^{2}$에 공통으로 들어 있는 인수를 고르시오.`;
  const solution = `$x^{2}y-${k}xy=xy(x-${k})$, $xy-${k}y^{2}=y(x-${k}y)$이므로 공통인수는 $y$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_3_015":function() {
  const _l_res = (function() {
  const a = randInt(2, 4), b = randInt(2, 4);
  const d = randInt(2, 6) * 2;
  // 2k - d = ±2ab => k = (d ± 2ab)/2
  const k1 = d / 2 - a * b, k2 = d / 2 + a * b;
  const correct = `$${k1}$ 또는 $${k2}$`;
  const dist = [
    `$${-k2}$ 또는 $${-k1}$`,
    `$${k1}$ 또는 $${-k1}$`,
    `$${k2}$ 또는 $${-k2}$`,
    `$${a*b}$ 또는 $${k2}$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다항식 $${a*a}x^{2}+(2k-${d})xy+${b*b}y^{2}$이 완전제곱식일 때, 상수 $k$의 값을 고르시오.`;
  const solution = `$2k-${d}=\\pm ${2*a*b}$이므로 $k=${k1}$ 또는 $k=${k2}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_3_016":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(3, 6);
  const A = p * p, mid = 2 * p * q, C = q * q;
  const r = randInt(2, 5);
  const B = -2 * r;
  const ans = A - B;
  const stem = `$B<0$인 상수 $A$, $B$에 대하여 두 다항식 $Ax^{2}+${mid}x+${C}$와 $${r*r}x^{2}+Bxy+y^{2}$이 모두 완전제곱식이 될 때, $A-B$의 값을 구하시오.`;
  const solution = `$Ax^{2}+${mid}x+${C}=(${p}x+${q})^{2}$이므로 $A=${A}$이고, $${r*r}x^{2}+Bxy+y^{2}=(${r}x\\pm y)^{2}$에서 $B<0$이므로 $B=${B}$이다.\n따라서 $A-B=${A}-(${B})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3d_u2_1_3_017":function() {
  const _l_res = (function() {
  const n = randInt(2020, 2030);
  const ans = n + (n - 1);
  const stem = `인수분해 공식을 이용하여 $${n}^{2}-${n-1}^{2}$을 계산한 값을 고르시오.`;
  const mc = makeChoices(`$${ans}$`, [`$${ans - 2}$`, `$${ans - 1}$`, `$${ans + 1}$`, `$${ans + 2}$`]);
  const solution = `$${n}^{2}-${n-1}^{2}=(${n}+${n-1})(${n}-${n-1})=${ans}\\times 1=${ans}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3e_u2_1_1_007":function() {
  const _l_res = (function() {
  const a = randInt(2, 6), b = randInt(2, 5);
  const stem = `다음 중 $${a}x^{2}y+${a*b}x^{2}$의 인수가 아닌 것을 고르시오.`;
  const mc = makeChoices(`$xy$`, [`$x$`, `$x^{2}$`, `$y+${b}$`, `$x(y+${b})$`]);
  const solution = `$${a}x^{2}y+${a*b}x^{2}=${a}x^{2}(y+${b})$이므로 $xy$는 인수가 아니다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3e_u2_1_1_012":function() {
  const _l_res = (function() {
  const d = (randInt(11, 24) / 10).toFixed(1);
  const a = (5 + parseFloat(d)).toFixed(1), b = (5 - parseFloat(d)).toFixed(1);
  const stem = `$${a}^{2}-${b}^{2}$을 계산하려고 한다. 이때 이용하면 가장 편리한 인수분해 공식을 고르시오.`;
  const mc = makeChoices('$a^{2}-b^{2}=(a+b)(a-b)$', [
    '$a^{2}+2ab+b^{2}=(a+b)^{2}$',
    '$a^{2}-2ab+b^{2}=(a-b)^{2}$',
    '$x^{2}+(a+b)x+ab=(x+a)(x+b)$',
    '$acx^{2}+(ad+bc)x+bd=(ax+b)(cx+d)$'
  ]);
  const solution = `제곱의 차 꼴이므로 $a^{2}-b^{2}=(a+b)(a-b)$를 이용하는 것이 가장 편리하다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3e_u2_1_1_014":function() {
  const _l_res = (function() {
  const k = randInt(2, 5), p = randInt(2, 5), q = p + randInt(1, 3);
  // (x - k)(x - p) + (x + q)(x - k) = (x - k)(2x + (q - p))
  const diff = q - p;
  const correct = `$(x-${k})(2x+${diff})$`;
  const dist = [
    `$x(x-${k})$`,
    `$(x-${k})(x+1)$`,
    `$(x-${k})(2x-${diff})$`,
    `$(x+${k})(2x-${diff})$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다항식 $(x-${k})(x-${p})+(x+${q})(x-${k})$를 인수분해한 것을 고르시오.`;
  const solution = `공통인수 $(x-${k})$로 묶으면 $(x-${k})\\{(x-${p})+(x+${q})\\}=(x-${k})(2x+${diff})$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3e_u2_1_1_016":function() {
  const _l_res = (function() {
  const k = randInt(1, 3), p = randInt(3, 6);
  // (2x + p)(x - k) = 2x^2 + (p - 2k)x - p*k
  const mid = p - 2 * k, a = p * k;
  const midStr = mid === 0 ? '' : (mid > 0 ? `+${mid}x` : `${mid}x`);
  const stem = `$2x^{2}${midStr}-a$가 $2x+${p}$를 인수로 가질 때, 상수 $a$의 값을 고르시오.`;
  const mc = makeChoices(`$${a}$`, [`$${a - 2}$`, `$${a - 1}$`, `$${a + 1}$`, `$${a + 2}$`]);
  const solution = `$2x^{2}${midStr}-a=(2x+${p})(x-${k})$이므로 $a=${a}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3e_u2_1_1_018":function() {
  const _l_res = (function() {
  const k = randInt(2, 4);
  // x^2 y - k^2 y = y(x+k)(x-k), 2x^2 + (2k-1)x - k = (2x-1)(x+k)
  const correct = `$x+${k}$`;
  const dist = [`$x-${k}$`, `$x-1$`, `$x+1$`, `$2x-1$`];
  const mc = makeChoices(correct, dist);
  const stem = `다음 두 다항식 $x^{2}y-${k*k}y$, $2x^{2}+${2*k-1}x-${k}$에 공통으로 들어 있는 인수를 고르시오.`;
  const solution = `$x^{2}y-${k*k}y=y(x+${k})(x-${k})$, $2x^{2}+${2*k-1}x-${k}=(2x-1)(x+${k})$이므로 공통인수는 $x+${k}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3e_u2_1_2_012":function() {
  const _l_res = (function() {
  const a = randInt(2, 4), b = pick([3, 5, 7]);
  const correct = `$${a}x+${b}$`;
  const dist = [`$x-1$`, `$x+1$`, `$${a}x-${b}$`, `$x-${b}$`];
  const mc = makeChoices(correct, dist);
  const stem = `다음 두 다항식 $${a*a}x^{2}-${b*b}$, $${a}x(x-1)+${b}(x-1)$을 인수분해할 때, 공통으로 들어 있는 인수를 고르시오.`;
  const solution = `$${a*a}x^{2}-${b*b}=(${a}x+${b})(${a}x-${b})$, $${a}x(x-1)+${b}(x-1)=(${a}x+${b})(x-1)$이므로 공통인수는 $${a}x+${b}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3e_u2_1_2_013":function() {
  const _l_res = (function() {
  const d = pick([1.2, 1.4, 1.6, 1.8]);
  const a = (5 + d).toFixed(1), b = (5 - d).toFixed(1);
  const m = pick([2.5, 5]);
  const ans = Math.round(10 * 2 * d * m);
  const stem = `인수분해 공식을 이용하여 $${a}^{2}\\times ${m}-${b}^{2}\\times ${m}$을 계산한 값을 고르시오.`;
  const mc = makeChoices(`$${ans}$`, [`$${ans - 10}$`, `$${ans - 5}$`, `$${ans + 5}$`, `$${ans + 10}$`]);
  const solution = `$(${a}^{2}-${b}^{2})\\times ${m}=(${a}+${b})(${a}-${b})\\times ${m}=10\\times ${(2*d).toFixed(1)}\\times ${m}=${ans}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3e_u2_1_2_015":function() {
  const _l_res = (function() {
  const k = randInt(2, 4);
  const correct = `$x^{2}-1$`;
  const dist = [
    `$x^{2}-${k-1}x-${k}$`,
    `$x^{2}-${k+3}x+${3*k}$`,
    `$x^{2}-${2*k}x+${k*k}$`,
    `$x^{2}+x-${k*(k+1)}$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 다항식을 인수분해하였을 때, $x-${k}$를 인수로 갖지 않는 것을 고르시오.`;
  const solution = `$x^{2}-1=(x+1)(x-1)$은 $x-${k}$를 인수로 갖지 않는다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3e_u2_1_3_010":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(2, 4); // (4x + q)^2 => a = q^2
  const r = randInt(2, 4); // (2x + 1/2 y)^2 => b = 2
  const a = q * q, b = 2, ans = a * b;
  const stem = `$16x^{2}+${8*q}x+a$, $4x^{2}+bxy+\\dfrac{1}{4}y^{2}$이 각각 완전제곱식이 되도록 하는 양수 $a$, $b$에 대하여 $ab$의 값을 고르시오.`;
  const mc = makeChoices(`$${ans}$`, [`$${ans - 4}$`, `$${ans - 2}$`, `$${ans + 2}$`, `$${ans + 4}$`]);
  const solution = `$16x^{2}+${8*q}x+a=(4x+${q})^{2}$에서 $a=${a}$, $4x^{2}+bxy+\\dfrac{1}{4}y^{2}=(2x+\\dfrac{1}{2}y)^{2}$에서 $b=2$이므로 $ab=${ans}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3e_u2_1_3_014":function() {
  const _l_res = (function() {
  const r2 = pick([2.5, 3.5, 4.5]);
  const r1 = r2 + pick([13, 15, 17]);
  const ans = Math.round((r1 + r2) * (r1 - r2));
  const stem = `다음 그림과 같이 반지름의 길이가 $${r1}\\,\\mathrm{m}$인 원 모양의 잔디 광장에 반지름의 길이가 $${r2}\\,\\mathrm{m}$인 원 모양의 분수대가 있다. 분수대를 제외한 잔디 광장의 넓이가 $k\\pi\\,\\mathrm{m}^{2}$일 때, 인수분해를 이용하여 $k$의 값을 구하시오.`;
  const solution = `넓이는 $\\pi(${r1}^{2}-${r2}^{2})=\\pi(${r1}+${r2})(${r1}-${r2})=${ans}\\pi$이므로 $k=${ans}$이다.`;
  const rSmall = Math.max(15, Math.round(100 * r2 / r1));
  let body = `<circle cx="150" cy="125" r="100" fill="#ddd" stroke="#111" stroke-width="1.3"/>`
    + `<circle cx="98" cy="88" r="${rSmall}" fill="#fff" stroke="#111" stroke-width="1.3"/>`
    + PT.dot(150, 125, 2.5) + PT.dot(98, 88, 2.5)
    + PT.line(150, 125, 250, 125, { sw: 1.2, dash: '3,2' })
    + PT.line(98, 88, 98 + rSmall, 88, { sw: 1.2 })
    + PT.text(200, 113, `${r1} m`, { fs: 12 })
    + PT.text(98 + rSmall / 2, 74, `${r2} m`, { fs: 11 });
  const figure = PT.svg(290, 245, body);
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3e_u2_1_3_016":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const stem = `다음 중에서 다항식 $a^{2}-b^{2}-${2*k}b-${k*k}$의 인수로만 짝지은 것을 고르시오.\n$<$보기$>$ ㄱ. $a+b+${k}$ ㄴ. $a+b-${k}$ ㄷ. $a-b+${k}$ ㄹ. $a-b-${k}$`;
  const mc = makeChoices('ㄱ, ㄹ', ['ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄴ, ㄹ', 'ㄷ, ㄹ']);
  const solution = `$a^{2}-(b+${k})^{2}=(a+b+${k})(a-b-${k})$이므로 인수는 ㄱ, ㄹ이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3e_u2_1_3_018":function() {
  const _l_res = (function() {
  const A = randInt(2, 4), B = pick([3, 5, 7]), p = randInt(3, 5);
  // (Ax - B)(x + p) = A x^2 + (Ap - B)x - Bp
  const mid1 = A * p - B, c1 = B * p;
  const mid1Str = mid1 >= 0 ? `+${mid1}x` : `${mid1}x`;
  const r = randInt(2, 3), D = randInt(4, 7);
  // (x - r)(3x + D) = 3x^2 + (D - 3r)x - rD -> make D - 3r < 0 so -Cx matches: D < 3r
  const D2 = randInt(2, 3 * r - 1);
  const C = 3 * r - D2;
  const c2 = r * D2;
  const ans = `${A}${B}${C}${D2}`;
  const stem = `준원이네 집 현관문의 비밀번호는 네 개의 숫자 $A$, $B$, $C$, $D$를 차례로 늘어놓은 것이다. $(Ax-B)(x+${p})$를 전개하면 $${A}x^{2}${mid1Str}-${c1}$이고, $3x^{2}-Cx-${c2}$을 인수분해하면 $(x-${r})(3x+D)$이다. 준원이네 집 현관문의 비밀번호를 구하시오.`;
  const solution = `$(Ax-B)(x+${p})=Ax^{2}+(${p}A-B)x-${p}B$에서 $A=${A}$, $B=${B}$이고, $(x-${r})(3x+D)=3x^{2}+(D-${3*r})x-${r}D$에서 $D=${D2}$, $C=${C}$이다.\n따라서 비밀번호는 $${ans}$이다.`;
  return { stem, choices: [], answer: ans, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3f_u2_1_1_009":function() {
  const _l_res = (function() {
  const a = randInt(1, 3), b = randInt(a + 1, 5), c = randInt(2, 4);
  // (x+a)(x+b)(x-c)
  const correct = `$x^{2}+${c}x$`;
  const dist = [
    `$x+${b}$`,
    `$x^{2}+${a+b}x+${a*b}$`,
    `$x^{2}+${b-c}x-${b*c}$`,
    `$x^{2}+${a-c}x-${a*c}$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중에서 $(x+${a})(x+${b})(x-${c})$의 인수가 아닌 것을 고르시오.`;
  const solution = `$x^{2}+${c}x=x(x+${c})$는 주어진 식의 인수가 아니다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3f_u2_1_1_010":function() {
  const _l_res = (function() {
  const k = randInt(3, 6);
  const correct = `$x^{2}+\\dfrac{1}{2}xy+\\dfrac{1}{4}y^{2}$`;
  const dist = [
    `$x^{2}-${2*k}x+${k*k}$`,
    `$2x^{2}+4xy+2y^{2}$`,
    `$16x^{2}-24x+9$`,
    `$x^{2}+3x+\\dfrac{9}{4}$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중에서 완전제곱식으로 인수분해되지 않는 것을 고르시오.`;
  const solution = `$\\left(x+\\dfrac{1}{2}y\\right)^{2}=x^{2}+xy+\\dfrac{1}{4}y^{2}$이므로 $x^{2}+\\dfrac{1}{2}xy+\\dfrac{1}{4}y^{2}$은 완전제곱식이 아니다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3f_u2_1_1_011":function() {
  const _l_res = (function() {
  const a = randInt(2, 4), b = randInt(2, 5);
  const d = randInt(2, 6) * 2;
  // 2k - d = ±2ab => sum of k = d
  const stem = `$${a*a}x^{2}+(2k-${d})x+${b*b}$가 완전제곱식이 되기 위한 모든 상수 $k$의 값의 합을 고르시오.`;
  const mc = makeChoices(`$${d}$`, [`$${d - 2}$`, `$${d + 2}$`, `$${d + 4}$`, `$${2*d}$`]);
  const solution = `$2k-${d}=\\pm ${2*a*b}$이므로 두 $k$의 값은 $\\dfrac{${d}+${2*a*b}}{2}$와 $\\dfrac{${d}-${2*a*b}}{2}$이고, 그 합은 $${d}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3f_u2_1_1_012":function() {
  const _l_res = (function() {
  // (x - p)(x + q) = x^2 - (p - q)x - pq = (x + r)(x - s) - k*x
  const p = randInt(6, 10), q = randInt(2, 5);
  // x^2 - (p-q)x - pq. Choose r, s such that r*s = pq? Pick r = 3, s = 6 -> pq = 18; or just r = q+1, s = p-1?
  // Simpler: (x + a)(x - b) - c*x = x^2 + (a - b - c)x - ab
  // Pick final factors (x - m)(x + n) with m*n = a*b, m - n = b + c - a => c = m - n + a - b
  const a = randInt(2, 4), b = randInt(5, 7);
  const m = a * b / 2 === Math.floor(a * b / 2) ? a * b / 2 : a * b;
  const n = (a * b) / m;
  const c = m - n + a - b;
  // if c <= 0, adjust: let m = a*b, n = 1 => m - n + a - b
  const cVal = a * b - 1 + a - b;
  // Wait: let's just pick (x - m)(x + n) where m*n has another pair (a, b): e.g. m=9,n=2 (18) -> a=3,b=6 -> c=9-2+3-6=4
  const pairs = [
    [9, 2, 3, 6, 4],
    [8, 3, 4, 6, 3],
    [10, 2, 4, 5, 7],
    [12, 2, 3, 8, 5]
  ];
  const [mm, nn, aa, bb, cc] = pick(pairs);
  const ans = 2 - mm + nn;
  const stem = `다항식 $(x+${aa})(x-${bb})-${cc}x$는 $x$의 계수가 $1$인 두 일차식의 곱으로 인수분해된다. 이 두 일차식의 합이 $ax+b$일 때, $a+b$의 값을 구하시오. (단, $a$, $b$는 상수이다.)`;
  const solution = `$(x+${aa})(x-${bb})-${cc}x=x^{2}-${mm-nn}x-${mm*nn}=(x-${mm})(x+${nn})$이므로 두 일차식의 합은 $2x-${mm-nn}$이다.\n따라서 $a=2$, $b=-${mm-nn}$이므로 $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3f_u2_1_1_013":function() {
  const _l_res = (function() {
  const k = randInt(3, 6), p = randInt(2, 5), q = pick([3, 5]);
  // (x - k)(x + p), (x - k)(2x + q)
  const m1 = p - k, c1 = p * k;
  const m2 = q - 2 * k, c2 = q * k;
  const m1Str = m1 === 0 ? '' : (m1 > 0 ? `+${m1}x` : `${m1}x`);
  const m2Str = m2 === 0 ? '' : (m2 > 0 ? `+${m2}x` : `${m2}x`);
  const correct = `$x-${k}$`;
  const dist = [`$x-${k-1}$`, `$x-${k-2}$`, `$x+${p}$`, `$2x+${q}$`];
  const mc = makeChoices(correct, dist);
  const stem = `다음 두 다항식에 공통으로 들어 있는 인수를 고르시오.\n$x^{2}${m1Str}-${c1}$, $2x^{2}${m2Str}-${c2}$`;
  const solution = `두 식은 각각 $(x-${k})(x+${p})$, $(x-${k})(2x+${q})$로 인수분해되므로 공통인수는 $x-${k}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3f_u2_1_1_016":function() {
  const _l_res = (function() {
  const k = pick([1.5, 2.5, 3.5]);
  const b = randInt(25, 45), a = 100 - b;
  const stem = `다음 $<$보기$>$ 중에서 $${k}\\times ${a}^{2}-${k}\\times ${b}^{2}$을 계산하는 데 사용되는 인수분해 방법을 모두 고른 것을 고르시오.\n$<$보기$>$ ㄱ. $ma+mb=m(a+b)$ ㄴ. $a^{2}+2ab+b^{2}=(a+b)^{2}$ ㄷ. $a^{2}-b^{2}=(a+b)(a-b)$ ㄹ. $x^{2}+(a+b)x+ab=(x+a)(x+b)$`;
  const mc = makeChoices('ㄱ, ㄷ', ['ㄱ, ㄴ', 'ㄱ, ㄹ', 'ㄴ, ㄷ', 'ㄷ, ㄹ']);
  const solution = `공통인수 $${k}$로 묶는 방법(ㄱ)과 합차 공식(ㄷ)을 사용한다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3f_u2_1_2_010":function() {
  const _l_res = (function() {
  const a = randInt(7, 10); // x^2 - 2ax + a^2 -> a^2
  const b = a + 2; // x^2 + 2bx + b^2 -> b^2 (largest)
  const c = randInt(11, 14); // x^2 + □x + c^2 -> 2c
  const d = randInt(5, 8); // 9x^2 + □x + d^2 -> 6d
  const e = randInt(5, 8); // e^2 x^2 + □x + 1 -> 2e
  // ensure b^2 is strictly largest
  const vals = [a*a, b*b, 2*c, 6*d, 2*e];
  const maxVal = Math.max(...vals);
  const correct = `$x^{2}+${2*b}x+\\square$`;
  const dist = [
    `$x^{2}-${2*a}x+\\square$`,
    `$x^{2}+\\square x+${c*c}$`,
    `$9x^{2}+\\square x+${d*d}$`,
    `$${e*e}x^{2}+\\square x+1$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 식이 완전제곱식이 되게 하는 $\\square$ 안의 수 중에서 가장 큰 것을 고르시오.`;
  const solution = `각 $\\square$ 안의 양수는 차례로 $${a*a}$, $${b*b}$, $${2*c}$, $${6*d}$, $${2*e}$이므로 가장 큰 수는 $${maxVal}$인 $x^{2}+${2*b}x+\\square$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3f_u2_1_2_011":function() {
  const _l_res = (function() {
  const p = randInt(2, 4); // (3x + p)^2 -> a = p^2
  const q = randInt(2, 5); // (x + 1/q)^2 -> b = 2/q
  // choose q = p so ab = 2p (integer)
  const a = p * p, ans = 2 * p;
  const stem = `두 다항식 $9x^{2}+${6*p}x+a$, $x^{2}+bx+\\dfrac{1}{${p*p}}$이 모두 완전제곱식이 되도록 하는 두 양수 $a$, $b$에 대하여 $ab$의 값을 구하시오.`;
  const solution = `$9x^{2}+${6*p}x+a=(3x+${p})^{2}$에서 $a=${a}$이고, $x^{2}+bx+\\dfrac{1}{${p*p}}=\\left(x+\\dfrac{1}{${p}}\\right)^{2}$에서 $b=\\dfrac{2}{${p}}$이므로 $ab=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3f_u2_1_2_013":function() {
  const _l_res = (function() {
  const pairs = [
    [6, 2, 3, 4, 5],
    [8, 2, 4, 4, 6],
    [10, 2, 4, 5, 7],
    [9, 3, 3, 9, 0] // avoid 0
  ].slice(0, 3);
  const [m, n, a, b, c] = pick(pairs);
  // (x - a)(x + b) - c*x = x^2 - (m-n)x - mn = (x - m)(x + n)
  const diff = m - n;
  const correct = `$2x-${diff}$`;
  const dist = [`$2x-${diff+4}$`, `$2x+${diff}$`, `$2x-1$`, `$2x+${diff+4}$`];
  const mc = makeChoices(correct, dist);
  const stem = `$(x-${a})(x+${b})-${c}x$는 일차항의 계수가 $1$인 두 일차식의 곱으로 인수분해된다. 이 두 일차식의 합을 고르시오.`;
  const solution = `$(x-${a})(x+${b})-${c}x=x^{2}-${diff}x-${m*n}=(x-${m})(x+${n})$이므로 두 일차식의 합은 $2x-${diff}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3f_u2_1_2_014":function() {
  const _l_res = (function() {
  const b = randInt(2, 5), q = pick([3, 5, 7]);
  // (x - b)(2x + q) = 2x^2 + (q - 2b)x - bq
  // 2a - 1 = q - 2b => make q - 2b odd (since q is odd, q - 2b is always odd!)
  const a = (q - 2 * b + 1) / 2;
  const ans = a + b;
  const stem = `$a$, $b$가 상수이고 $2x^{2}+(2a-1)x-${b*q}$이 $(x-b)(2x+${q})$로 인수분해될 때, $a+b$의 값을 고르시오.`;
  const mc = makeChoices(`$${ans}$`, [`$-${Math.abs(ans)+3}$`, `$-1$`, `$${ans - 2}$`, `$${ans + 2}$`]);
  const solution = `$(x-b)(2x+${q})=2x^{2}+(${q}-2b)x-${q}b$이므로 $b=${b}$, $2a-1=${q-2*b}$에서 $a=${a}$이다.\n따라서 $a+b=${ans}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3f_u2_1_2_015":function() {
  const _l_res = (function() {
  const r = randInt(2, 4); // common factor x - r
  const m = randInt(3, 6);
  const a = m * r - r * r; // x^2 - mx + a
  const c = randInt(4, 8) * r; // 2x^2 + bx - c => b = (c - 2r^2)/r
  const b = (c - 2 * r * r) / r;
  const ans = a - b;
  const stem = `두 다항식 $x^{2}-${m}x+a$, $2x^{2}+bx-${c}$에 공통으로 들어 있는 인수가 $x-${r}$일 때, 상수 $a$, $b$에 대하여 $a-b$의 값을 고르시오.`;
  const mc = makeChoices(`$${ans}$`, [`$${ans - 4}$`, `$${ans - 2}$`, `$${ans + 2}$`, `$${ans + 4}$`]);
  const solution = `$x=${r}$을 대입하면 $a=${a}$, $b=${b}$이므로 $a-b=${ans}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3f_u2_1_2_016":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const pool = [
    { txt: `$ax-bx+y(a-b)=(a-b)(x+y)$`, ok: true },
    { txt: `$x^{2}-${k*k}y^{2}=(x+${k*k}y)(x-${k*k}y)$`, ok: false },
    { txt: `$x^{2}-${2*k+1}x+${k*(k+1)}=(x-${k})(x-${k+1})$`, ok: true },
    { txt: `$3x^{2}-2x-5=(x-1)(3x+5)$`, ok: false },
    { txt: `$9x^{2}-30xy+25y^{2}=(3x-5)^{2}$`, ok: false }
  ];
  const picked = shuffle(pool);
  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
  const cnt = picked.filter(p => p.ok).length;
  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');
  const stem = `다음 중에서 바르게 인수분해한 것의 개수를 구하시오.\n` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');
  const solution = `바르게 인수분해한 것은 ${okMarks}로 모두 $${cnt}$개이다.`;
  return { stem, choices: [], answer: String(cnt), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3f_u2_1_2_019":function() {
  const _l_res = (function() {
  const k = randInt(2, 4);
  const r = k * k - 1;
  // a = k - sqrt(r), b = k + sqrt(r) -> a+b = 2k, a-b = -2*sqrt(r) -> a^2 - b^2 = -4k*sqrt(r)
  const coef = 4 * k;
  const [sc, sr] = simplifySqrt(r);
  const fcoef = coef * sc;
  const correct = `$-${fcoef}\\sqrt{${sr}}$`;
  const dist = [
    `$-${fcoef * 2}\\sqrt{${sr}}$`,
    `$${fcoef}\\sqrt{${sr}}$`,
    `$${fcoef * 2}\\sqrt{${sr}}$`,
    `$${k * k + r}$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `$a=\\dfrac{1}{${k}+\\sqrt{${r}}}$, $b=\\dfrac{1}{${k}-\\sqrt{${r}}}$일 때, 인수분해 공식을 이용하여 $a^{2}-b^{2}$의 값을 고르시오.`;
  const solution = `$a=${k}-\\sqrt{${r}}$, $b=${k}+\\sqrt{${r}}$이므로 $a^{2}-b^{2}=(a+b)(a-b)=${2*k}\\times(-2\\sqrt{${r}})=-${fcoef}\\sqrt{${sr}}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3f_u2_1_2_020":function() {
  const _l_res = (function() {
  const b = randInt(101, 135), a = b + 100;
  const ans = (a + b) * (a - b);
  const stem = `다음 도형에서 색칠한 부분의 넓이는 몇 $\\mathrm{cm}^{2}$인지 인수분해 공식을 이용하여 구하시오.`;
  const solution = `색칠한 부분의 넓이는 $${a}^{2}-${b}^{2}=(${a}+${b})(${a}-${b})=${a+b}\\times 100=${ans}(\\mathrm{cm}^{2})$이다.`;
  let body = `<polygon points="75,25 165,25 165,115 255,115 255,205 75,205" fill="#d9ead3" stroke="#111" stroke-width="1.5"/>`
    + PT.rightAngle(75, 25, 165, 25, 75, 205, 8)
    + PT.rightAngle(75, 205, 75, 25, 255, 205, 8)
    + PT.text(165, 220, `${a} cm`, { fs: 12 })
    + PT.text(42, 115, `${a} cm`, { fs: 12 })
    + PT.text(210, 102, `${b} cm`, { fs: 11 })
    + PT.text(275, 160, `${b} cm`, { fs: 11 });
  const figure = PT.svg(310, 240, body);
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3f_u2_1_3_011":function() {
  const _l_res = (function() {
  const m = randInt(5, 9);
  const ans = m * m;
  const stem = `$a$, $b$가 정수이고 $x^{2}+${2*m}x+k$가 $(x+a)(x+b)$로 인수분해될 때, $k$가 될 수 있는 수 중에서 가장 큰 수를 구하시오.`;
  const solution = `$a+b=${2*m}$, $k=ab$이므로 $a=b=${m}$일 때 $k=${m}\\times ${m}=${ans}$로 가장 크다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3g_u2_1_1_010":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), b = randInt(3, 7);
  const stem = `$${a}x^{2}y-${b}x^{2}y^{2}$의 인수인 것을 $<$보기$>$에서 모두 고른 것을 고르시오.\n$<$보기$>$ ㄱ. $x$ ㄴ. $y^{2}$ ㄷ. $x^{3}$ ㄹ. $xy$ ㅁ. $x^{2}y^{2}$ ㅂ. $y(${a}-${b}y)$`;
  const mc = makeChoices('ㄱ, ㄹ, ㅂ', ['ㄱ, ㄷ, ㅁ', 'ㄱ, ㅁ, ㅂ', 'ㄴ, ㄷ, ㄹ', 'ㄴ, ㄹ, ㅂ']);
  const solution = `$${a}x^{2}y-${b}x^{2}y^{2}=x^{2}y(${a}-${b}y)$이므로 인수는 ㄱ, ㄹ, ㅂ이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3g_u2_1_1_011":function() {
  const _l_res = (function() {
  const p = randInt(4, 7); // x^2 + 2px + a => a = p^2
  const q = randInt(2, 4); // (1/q x + 2y)^2 => b = 4/q
  // choose q = 3, p = 6 -> a = 36, b = 4/3 -> a/b = 27; or p = 2m, q = 3 => a/b = 3 * m^2
  const m = randInt(2, 4);
  const pp = 2 * m, a = pp * pp;
  const ans = 3 * m * m;
  const stem = `두 식 $x^{2}+${2*pp}x+a$, $\\dfrac{1}{9}x^{2}+bxy+4y^{2}$이 모두 완전제곱식이 되도록 하는 양수 $a$, $b$에 대하여 $\\dfrac{a}{b}$의 값을 구하시오.`;
  const solution = `$a=${pp}^{2}=${a}$이고 $b=2\\times\\dfrac{1}{3}\\times 2=\\dfrac{4}{3}$이므로 $\\dfrac{a}{b}=${a}\\div\\dfrac{4}{3}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3g_u2_1_1_013":function() {
  const _l_res = (function() {
  const b = -randInt(2, 5); // (2x - 1)(3x + b) = 6x^2 + (2b - 3)x - b
  const a = (2 * b - 3 + 1) / 2; // 2a - 1 = 2b - 3 => a = b - 1
  const ans = a + b;
  const stem = `$6x^{2}+(2a-1)x+${-b}$를 인수분해하면 $(2x-1)(3x+b)$이다. 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  const solution = `$(2x-1)(3x+b)=6x^{2}+(2b-3)x-b$에서 $b=${b}$, $2a-1=${2*b-3}$이므로 $a=${a}$이다.\n따라서 $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3g_u2_1_1_014":function() {
  const _l_res = (function() {
  const r = randInt(2, 4), b = randInt(5, 11);
  // 2x^2 - bx + k has factor x - r => 2r^2 - br + k = 0 => k = br - 2r^2
  const k = b * r - 2 * r * r;
  const stem = `$x-${r}$이 $2x^{2}-${b}x+k$의 인수일 때, 상수 $k$의 값을 고르시오.`;
  const mc = makeChoices(`$${k}$`, [`$${k - 6}$`, `$${k - 3}$`, `$${k + 3}$`, `$${k + 6}$`]);
  const solution = `$x=${r}$을 대입하면 $2\\times ${r*r}-${b*r}+k=0$이므로 $k=${k}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3g_u2_1_1_015":function() {
  const _l_res = (function() {
  const a = randInt(2, 4), b = a + randInt(2, 4); // (x+a)(x+b)
  const prod = a * b, sum = a + b;
  const fp = 1, fq = prod, r = 2, s = sum - 2;
  const ans = a + 2 * b;
  const stem = `$x^{2}$의 계수가 $1$인 어떤 이차식을 인수분해하는데 세호는 $x$의 계수를 잘못 보고 $(x-${fp})(x-${fq})$로, 혜진이는 상수항을 잘못 보고 $(x+${r})(x+${s})$로 인수분해하였다. 처음 이차식을 바르게 인수분해하면 $(x+a)(x+b)$일 때, $a<b$인 상수 $a$, $b$에 대하여 $a+2b$의 값을 구하시오.`;
  const solution = `세호는 상수항 $${prod}$를, 혜진이는 $x$의 계수 $${sum}$를 바르게 보았으므로 처음 식은 $x^{2}+${sum}x+${prod}=(x+${a})(x+${b})$이다.\n따라서 $a=${a}$, $b=${b}$이므로 $a+2b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3g_u2_1_1_019":function() {
  const _l_res = (function() {
  const b = randInt(3, 8), a = 200 - b;
  const c = randInt(295, 299), d = 300 - c;
  const ans = (a + b) * (a - b) + (c + d) * (c + d);
  const stem = `인수분해 공식을 이용하여 $${a}^{2}-${b}^{2}+${c}^{2}+2\\times ${c}\\times ${d}+${d}^{2}$의 값을 구하시오.`;
  const solution = `$${a}^{2}-${b}^{2}=200\\times ${a-b}=${(a+b)*(a-b)}$이고 $(${c}+${d})^{2}=300^{2}=90000$이므로 합은 $${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3g_u2_1_2_010":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = pick([3, 5]);
  const stem = `다음 중 $-${p*p}ax^{3}+${q*q}axy^{2}$의 인수가 아닌 것을 고르시오.`;
  const mc = makeChoices(`$xy(${p}x+${q}y)$`, [`$-x$`, `$${p}x-${q}y$`, `$-a(${p}x+${q}y)$`, `$ax(-${p}x+${q}y)$`]);
  const solution = `$-${p*p}ax^{3}+${q*q}axy^{2}=-ax(${p}x+${q}y)(${p}x-${q}y)$이므로 $xy(${p}x+${q}y)$는 인수가 아니다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3g_u2_1_2_011":function() {
  const _l_res = (function() {
  const k = randInt(3, 6);
  const correct = `$4a^{2}+20ab+16b^{2}$`;
  const dist = [
    `$a^{2}+${2*k}a+${k*k}$`,
    `$\\dfrac{1}{9}x^{2}+\\dfrac{2}{3}x+1$`,
    `$2x^{2}-8xy+8y^{2}$`,
    `$1+4y+4y^{2}$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 완전제곱식이 아닌 것을 고르시오.`;
  const solution = `$4a^{2}+20ab+16b^{2}=4(a^{2}+5ab+4b^{2})=4(a+b)(a+4b)$이므로 완전제곱식이 아니다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3g_u2_1_2_013":function() {
  const _l_res = (function() {
  const p = randInt(6, 10), q = randInt(2, 5); // (x+p)(x-q) = x^2 + (p-q)x - pq
  // rewrite as (x + r)(x - s) - c = x^2 + (r-s)x - rs - c where r-s = p-q, c = pq - rs
  const r = p - 2, s = q - 2;
  const c = p * q - r * s;
  const ans = 2 + p - q;
  const stem = `다항식 $(x+${r})(x-${s})-${c}$은 일차항의 계수가 $1$인 두 일차식의 곱으로 인수분해된다. 이 두 일차식의 합이 $ax+b$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  const solution = `$(x+${r})(x-${s})-${c}=x^{2}+${p-q}x-${p*q}=(x+${p})(x-${q})$이므로 두 일차식의 합은 $2x+${p-q}$이다.\n따라서 $a=2$, $b=${p-q}$이므로 $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3g_u2_1_2_014":function() {
  const _l_res = (function() {
  const k = randInt(2, 4), p = randInt(3, 6);
  // (x - k)(x + p), (x - k)(3x - 2)
  const correct = `$x-${k}$`;
  const dist = [`$x+${k}$`, `$x-${p}$`, `$x+${p}$`, `$3x-2$`];
  const mc = makeChoices(correct, dist);
  const stem = `두 다항식 $x^{2}+${p-k}x-${p*k}$과 $3x^{2}-${3*k+2}x+${2*k}$의 공통인 인수를 고르시오.`;
  const solution = `두 식은 각각 $(x-${k})(x+${p})$, $(x-${k})(3x-2)$로 인수분해되므로 공통인수는 $x-${k}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3g_u2_1_2_015":function() {
  const _l_res = (function() {
  const k = randInt(2, 4);
  const correct = `$2x^{2}-5x-12$`; // (2x+3)(x-4)
  const dist = [
    `$x^{2}-${2*k}x+${k*k}$`,
    `$x^{2}-${k*k}$`,
    `$x^{2}-${k+4}x+${4*k}$`,
    `$3x^{2}-${3*k-2}x-${2*k}$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 $x-${k}$을 인수로 갖지 않는 것을 고르시오.`;
  const solution = `$2x^{2}-5x-12=(2x+3)(x-4)$이므로 $x-${k}$을 인수로 갖지 않는다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3g_u2_1_2_016":function() {
  const _l_res = (function() {
  const a = randInt(2, 4), b = -randInt(6, 9); // (x+a)(x+b) = x^2 + (a+b)x + ab
  const prod = -a * b, sum = a + b; // sum < 0
  const fp = 4, fq = prod / 4;
  // fallback to 1, prod if not div by 4
  const x1 = (prod % 4 === 0) ? 4 : 1, x2 = prod / x1;
  const r = 2, s = -sum - 2;
  const ans = a - b;
  const stem = `어떤 이차식을 인수분해하는데 정민이는 $x$의 계수를 잘못 보아 $(x+${x1})(x-${x2})$로 인수분해하였고, 나연이는 상수항을 잘못 보아 $(x-${r})(x-${s})$로 인수분해하였다. 처음 이차식을 바르게 인수분해하면 $(x+a)(x+b)$일 때, $a>b$인 상수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`;
  const solution = `정민이는 상수항 $-${prod}$를, 나연이는 $x$의 계수 $${sum}$를 바르게 보았으므로 처음 식은 $x^{2}${sum}x-${prod}=(x+${a})(x${b})$이다.\n따라서 $a=${a}$, $b=${b}$이므로 $a-b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3g_u2_1_3_011":function() {
  const _l_res = (function() {
  // (2x - 5)(3x + 4) = 6x^2 - 7x - 20 = (6x - 5)(x + 4) - 26x
  const k = randInt(3, 5);
  const c = 26;
  const correct = `$5x-1$`;
  const dist = [`$5x+1$`, `$5x+9$`, `$7x-1$`, `$7x+1$`];
  const mc = makeChoices(correct, dist);
  const stem = `다항식 $(6x-5)(x+4)-26x$가 $x$의 계수가 자연수이고 상수항이 정수인 두 일차식의 곱으로 인수분해될 때, 두 일차식의 합을 고르시오.`;
  const solution = `$(6x-5)(x+4)-26x=6x^{2}-7x-20=(2x-5)(3x+4)$이므로 두 일차식의 합은 $5x-1$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3g_u2_1_3_012":function() {
  const _l_res = (function() {
  const p = randInt(5, 8); // (x + 1)(x + p) = x^2 + (p+1)x + p
  const c2 = pick([3, 5, 7]); // x^2 + ax - c2 has factor x+1 => 1 - a - c2 = 0 => a = 1 - c2
  const a = 1 - c2;
  const stem = `두 다항식 $x^{2}+${p+1}x+${p}$과 $x^{2}+ax-${c2}$가 일차식의 공통인 인수를 가질 때, 정수 $a$의 값을 구하시오.`;
  const solution = `$x^{2}+${p+1}x+${p}=(x+1)(x+${p})$이고, $x+${p}$가 $x^{2}+ax-${c2}$의 인수이면 $a$가 정수가 아니므로 공통인수는 $x+1$이다.\n$x=-1$을 대입하면 $1-a-${c2}=0$이므로 $a=${a}$이다.`;
  return { stem, choices: [], answer: String(a), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3g_u2_1_3_013":function() {
  const _l_res = (function() {
  const r = randInt(3, 5); // common factor x - r
  const p = pick([3, 5, 7]); // (2x + p)(x - r) = 2x^2 + (p - 2r)x - pr
  const a = p - 2 * r, c1 = p * r;
  const q = randInt(2, 5); // (3x - q)(x - r) = 3x^2 - (3r + q)x + qr
  const m2 = 3 * r + q, b = q * r;
  const ans = b - a;
  const stem = `두 다항식 $2x^{2}+ax-${c1}$, $3x^{2}-${m2}x+b$에 공통으로 들어 있는 인수가 $x-${r}$일 때, 상수 $a$, $b$에 대하여 $b-a$의 값을 구하시오.`;
  const solution = `$x=${r}$을 대입하면 $a=${a}$, $b=${b}$이므로 $b-a=${b}-(${a})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3g_u2_1_3_018":function() {
  const _l_res = (function() {
  const n = pick([10, 11, 12, 13]);
  const num = n + 1, den = 2 * n, g = gcd(num, den);
  const correct = `$\\dfrac{${num/g}}{${den/g}}$`;
  const dist = [`$\\dfrac{${num/g - 1}}{${den/g}}$`, `$\\dfrac{${num/g + 1}}{${den/g}}$`, `$\\dfrac{1}{2}$`, `$\\dfrac{2}{3}$`];
  const mc = makeChoices(correct, dist);
  const stem = `인수분해 공식을 이용하여 $\\left(1-\\dfrac{1}{2^{2}}\\right)\\times\\left(1-\\dfrac{1}{3^{2}}\\right)\\times\\left(1-\\dfrac{1}{4^{2}}\\right)\\times\\cdots\\times\\left(1-\\dfrac{1}{${n}^{2}}\\right)$을 계산한 값을 고르시오.`;
  const solution = `$\\dfrac{1}{2}\\times\\dfrac{${n+1}}{${n}}=\\dfrac{${num/g}}{${den/g}}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3g_u2_1_3_019":function() {
  const _l_res = (function() {
  const x = randInt(40, 50), y = randInt(12, 18);
  // A = (x - y)^2 / (y^2 - (y-2)^2) -> (x-y)^2 / (4y - 4) -> pick x - y multiple of 4
  const diff = pick([20, 30]);
  const yy = 16, xx = yy + diff;
  const A = (diff * diff) / ((yy + yy - 2) * 2); // (30^2)/(30*2) = 15
  const b1 = pick([14.3, 16.3, 17.3]), b2 = 20 - b1;
  const B = 20;
  const ans = A + B;
  const stem = `두 수 $A=\\dfrac{${xx}^{2}-${2*yy}\\times ${xx}+${yy}^{2}}{${yy}^{2}-${yy-2}^{2}}$, $B=\\sqrt{${b1}\\times(${b1}+2\\times ${b2.toFixed(1)})+${b2.toFixed(1)}^{2}}$에 대하여 인수분해 공식을 이용하여 $A+B$의 값을 구하시오.`;
  const solution = `$A=\\dfrac{(${xx}-${yy})^{2}}{(${yy}+${yy-2})(${yy}-${yy-2})}=${A}$, $B=\\sqrt{(${b1}+${b2.toFixed(1)})^{2}}=20$이므로 $A+B=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3h_u2_1_1_011":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const stem = `다음 중 $${k}a^{2}b-${k}ab^{2}$의 인수가 아닌 것을 고르시오.`;
  const mc = makeChoices(`$ab(a+b)$`, [`$${k}$`, `$ab$`, `$${k}a$`, `$a-b$`]);
  const solution = `$${k}a^{2}b-${k}ab^{2}=${k}ab(a-b)$이므로 $ab(a+b)$는 인수가 아니다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3h_u2_1_1_012":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const stem = `두 다항식 $${k}x^{2}+${k}xy$와 $xy+y^{2}$에 공통으로 있는 인수를 고르시오.`;
  const mc = makeChoices(`$x+y$`, [`$x$`, `$x-y$`, `$x(x+y)$`, `$(x-y)(x+y)$`]);
  const solution = `$${k}x(x+y)$, $y(x+y)$이므로 공통인수는 $x+y$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3h_u2_1_1_014":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const correct = `$4a^{2}-12ab+16b^{2}$`;
  const dist = [
    `$x^{2}+${2*k}x+${k*k}$`,
    `$y^{2}-2y+1$`,
    `$\\dfrac{1}{4}a^{2}+a+1$`,
    `$2x^{2}-8xy+8y^{2}$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 완전제곱식이 아닌 것을 고르시오.`;
  const solution = `$4a^{2}-12ab+16b^{2}$은 완전제곱식 $(2a-4b)^{2}=4a^{2}-16ab+16b^{2}$과 일차항 계수가 다르므로 완전제곱식이 아니다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3h_u2_1_1_015":function() {
  const _l_res = (function() {
  const p = randInt(5, 9), q = randInt(p + 2, p + 8);
  const a = q - p;
  const stem = `$x-1$이 $${p}x^{2}-${q}x+a$의 인수일 때, 상수 $a$의 값을 고르시오.`;
  const mc = makeChoices(`$${a}$`, [`$${a - 3}$`, `$${a - 1}$`, `$${a + 3}$`, `$${a + 6}$`]);
  const solution = `$x=1$을 대입하면 $${p}-${q}+a=0$이므로 $a=${a}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3h_u2_1_1_017":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = p + 3;
  // (x - p)(x + q) - 2*q -> e.g. (x-2)(x+5)-8 = (x+6)(x-3)
  const correct = `$(x-2)(x+5)-8=(x+6)(x-3)$`;
  const dist = [
    `$3a^{2}-3=3(a^{2}-3)$`,
    `$9x^{2}+4=(3x+2)^{2}$`,
    `$x^{2}-8x+16=(x+4)^{2}$`,
    `$2x^{2}-10x+12=2(x-1)(x-6)$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 인수분해가 바르게 된 것을 고르시오.`;
  const solution = `$(x-2)(x+5)-8=x^{2}+3x-18=(x+6)(x-3)$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3h_u2_1_1_018":function() {
  const _l_res = (function() {
  const k = randInt(4, 7), p = randInt(2, k - 2);
  // (x - k)(x + p), (x - k)(x - p)
  const correct = `$x-${k}$`;
  const dist = [`$x+${p}$`, `$x-${p}$`, `$x+${k}$`, `$x-1$`];
  const mc = makeChoices(correct, dist);
  const stem = `두 다항식 $x^{2}-${k-p}x-${k*p}$와 $x^{2}-${k+p}x+${k*p}$에 공통으로 있는 인수를 고르시오.`;
  const solution = `두 식은 각각 $(x-${k})(x+${p})$, $(x-${k})(x-${p})$이므로 공통인수는 $x-${k}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3h_u2_1_2_010":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const stem = `다음 $<$보기$>$ 중에서 $x^{2}(x+${k})$의 인수만을 있는 대로 나열한 것을 고르시오.\n$<$보기$>$ ㄱ. $x$ ㄴ. $x^{2}$ ㄷ. $x^{3}$ ㄹ. $x+${k}$ ㅁ. $x^{2}-${k*k}$ ㅂ. $x(x+${k})$`;
  const mc = makeChoices('ㄱ, ㄴ, ㄹ, ㅂ', ['ㄴ, ㄹ', 'ㄱ, ㄴ, ㄹ', 'ㄴ, ㄷ, ㅂ', 'ㄱ, ㄴ, ㄹ, ㅁ']);
  const solution = `$x^{2}(x+${k})$의 인수는 $x$, $x^{2}$, $x+${k}$, $x(x+${k})$이므로 ㄱ, ㄴ, ㄹ, ㅂ이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3h_u2_1_2_011":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const correct = `$${k}x^{2}+${2*k}xy=${k}x(x+y)$`;
  const dist = [
    `$ax+bx=x(a+b)$`,
    `$x^{2}y-xy^{2}=xy(x-y)$`,
    `$2xy-10yz=2y(x-5z)$`,
    `$12a^{2}b+8ab^{2}=4ab(3a+2b)$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 인수분해 결과가 옳지 않은 것을 고르시오.`;
  const solution = `$${k}x^{2}+${2*k}xy=${k}x(x+2y)$이므로 옳지 않다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3h_u2_1_2_012":function() {
  const _l_res = (function() {
  const c = pick([15, 21, 35]);
  const sums = [];
  for (let d = 1; d <= c; d++) {
    if (c % d === 0) {
      sums.push(d - c / d);
      sums.push(c / d - d);
    }
  }
  const uniq = [...new Set(sums)];
  const dist = shuffle(uniq).slice(0, 4).map(v => `$${v}$`);
  const mc = makeChoices(`$${c}$`, dist);
  const stem = `$x^{2}+ax-${c}$이 $(x+b)(x+c)$의 꼴로 인수분해될 때, 다음 중 상수 $a$의 값이 될 수 없는 것을 고르시오. (단, $b$와 $c$는 정수이다.)`;
  const solution = `곱이 $-${c}$인 두 정수의 합으로 $${c}$는 나올 수 없다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3h_u2_1_2_014":function() {
  const _l_res = (function() {
  const k = randInt(4, 9);
  const ans = k * k;
  const stem = `$x^{2}+${2*k}x+\\square$가 완전제곱식이 될 때, $\\square$ 안에 알맞은 수를 고르시오.`;
  const mc = makeChoices(`$${ans}$`, [`$${k}$`, `$${2*k}$`, `$${4*k}$`, `$${4*ans}$`]);
  const solution = `$\\left(\\dfrac{${2*k}}{2}\\right)^{2}=${k}^{2}=${ans}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3h_u2_1_2_015":function() {
  const _l_res = (function() {
  const r = randInt(2, 5), p = randInt(4, 8);
  // (x - r)(x + p) = x^2 + (p - r)x - pr
  const a = p - r, c = p * r;
  const stem = `$x-${r}$이 $x^{2}+ax-${c}$의 인수일 때, 상수 $a$의 값을 구하시오.`;
  const solution = `$x=${r}$을 대입하면 $${r*r}+${r}a-${c}=0$이므로 $a=${a}$이다.`;
  return { stem, choices: [], answer: String(a), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3h_u2_1_2_018":function() {
  const _l_res = (function() {
  const k = randInt(3, 6), p = randInt(1, k - 1);
  // x^2 - k^2, (x - p)(x - k) = x^2 - (k+p)x + kp
  const correct = `$x-${k}$`;
  const dist = [`$x-${p}$`, `$x+${p}$`, `$x+${k}$`, `$x+${k+1}$`];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 두 다항식 $x^{2}-${k*k}$, $x^{2}-${k+p}x+${k*p}$에 공통으로 있는 인수를 고르시오.`;
  const solution = `$x^{2}-${k*k}=(x+${k})(x-${k})$, $x^{2}-${k+p}x+${k*p}=(x-${p})(x-${k})$이므로 공통인수는 $x-${k}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3h_u2_1_3_011":function() {
  const _l_res = (function() {
  const a = randInt(2, 4), b = randInt(3, 6);
  const stem = `다음 중 다항식 $x(x-${a})(x+${b})$의 인수가 아닌 것을 고르시오.`;
  const mc = makeChoices(`$(x+${a})(x-${b})$`, [`$x$`, `$x-${a}$`, `$x+${b}$`, `$x(x+${b})$`]);
  const solution = `$(x+${a})(x-${b})$는 $x(x-${a})(x+${b})$의 인수가 아니다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3h_u2_1_3_014":function() {
  const _l_res = (function() {
  const b = pick([7, 9, 11]); // (2x + b)^2 = 4x^2 + 4b*x + b^2
  // 5k + 1 = b^2 => choose b such that b^2 - 1 is divisible by 5 (b=9 -> 80/5=16, b=11 -> 120/5=24)
  const bb = pick([9, 11]);
  const k = (bb * bb - 1) / 5;
  const stem = `다항식 $4x^{2}+${4*bb}x+5k+1$이 완전제곱식일 때, 상수 $k$의 값을 고르시오.`;
  const mc = makeChoices(`$${k}$`, [`$${k - 4}$`, `$${k - 2}$`, `$${k + 2}$`, `$${k + 4}$`]);
  const solution = `$(2x+${bb})^{2}=4x^{2}+${4*bb}x+${bb*bb}$이므로 $5k+1=${bb*bb}$에서 $k=${k}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3h_u2_1_3_015":function() {
  const _l_res = (function() {
  const k = randInt(3, 6); // (3x + 1)(2x - k) = 6x^2 - (3k - 2)x - k
  const a = 3 * k - 2;
  const stem = `$3x+1$이 $6x^{2}-ax-${k}$의 인수일 때, 상수 $a$의 값을 고르시오.`;
  const mc = makeChoices(`$${a}$`, [`$${a - 4}$`, `$${a - 2}$`, `$${a + 2}$`, `$${a + 4}$`]);
  const solution = `$(3x+1)(2x-${k})=6x^{2}-${a}x-${k}$이므로 $a=${a}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3h_u2_1_3_018":function() {
  const _l_res = (function() {
  const k = randInt(3, 6), q = randInt(2, k - 1);
  // (x - k)(x - q), (x - k)(3x + 1) => common factor x - k => p = -k
  const p = -k;
  const stem = `두 다항식 $x^{2}-${k+q}x+${k*q}$와 $3x^{2}-${3*k-1}x-${k}$에 공통으로 있는 인수가 $x+p$일 때, $p$의 값을 고르시오.`;
  const mc = makeChoices(`$${p}$`, [`$${p + 2}$`, `$-1$`, `$${-p - 2}$`, `$${-p}$`]);
  const solution = `두 식은 각각 $(x-${k})(x-${q})$, $(x-${k})(3x+1)$이므로 공통인수는 $x-${k}$, 즉 $p=${p}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3i_u2_1_1_009":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const stem = `다음 중 $${2*k}x^{2}y-${k}xy$의 인수가 아닌 것을 고르시오.`;
  const mc = makeChoices(`$3x-y$`, [`$xy$`, `$${2*k}x-${k}$`, `$2x^{2}-x$`, `$2x^{2}y-xy$`]);
  const solution = `$${2*k}x^{2}y-${k}xy=${k}xy(2x-1)$이므로 $3x-y$는 인수가 아니다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3i_u2_1_1_011":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = p + pick([4, 6, 8]);
  // (x + p)(x - q) + k = x^2 - (q - p)x - pq + k => k = ((p + q)/2)^2
  const k = ((p + q) / 2) ** 2;
  const stem = `$(x+${p})(x-${q})+k$가 완전제곱식이 되도록 하는 상수 $k$의 값을 고르시오.`;
  const mc = makeChoices(`$${k}$`, [`$${k - 12}$`, `$${k - 8}$`, `$${k - 4}$`, `$${k + 4}$`]);
  const solution = `$x^{2}-${q-p}x-${p*q}+k$가 완전제곱식이 되려면 $-${p*q}+k=\\left(\\dfrac{${q-p}}{2}\\right)^{2}$이므로 $k=${k}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3i_u2_1_1_017":function() {
  const _l_res = (function() {
  const k = randInt(3, 6);
  const pool = [
    { txt: `$x^{2}-${2*k}x+${k*k}=(x-${2*k})^{2}$`, ok: false },
    { txt: `$${k*k}x^{2}-25=(${k}x+5)(${k}x-5)$`, ok: true },
    { txt: `$x^{2}-5x+6=(x-1)(x-6)$`, ok: false },
    { txt: `$x^{2}+2x-24=(x+6)(x-4)$`, ok: true },
    { txt: `$2x^{2}-7x-4=(x-4)(2x+1)$`, ok: true }
  ];
  const picked = shuffle(pool);
  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
  const cnt = picked.filter(p => p.ok).length;
  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');
  const stem = `다음 $<$보기$>$ 중에서 인수분해가 옳은 것의 개수를 구하시오.\n$<$보기$>$ ` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');
  const solution = `인수분해가 옳은 것은 ${okMarks}로 모두 $${cnt}$개이다.`;
  return { stem, choices: [], answer: String(cnt), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3i_u2_1_1_018":function() {
  const _l_res = (function() {
  const k = randInt(2, 4);
  const pool = [
    { txt: `$x^{2}-${k}x$`, ok: true },
    { txt: `$x^{2}-${2*k}x+${k*k}$`, ok: true },
    { txt: `$x^{2}+x-${k*(k+1)}$`, ok: true },
    { txt: `$2x^{2}-5x-3$`, ok: false }
  ];
  const picked = shuffle(pool);
  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
  const cnt = picked.filter(p => p.ok).length;
  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');
  const stem = `다음 $<$보기$>$의 다항식 중에서 $x-${k}$를 인수로 갖는 것의 개수를 구하시오.\n$<$보기$>$ ` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');
  const solution = `$x-${k}$를 인수로 갖는 것은 ${okMarks}로 모두 $${cnt}$개이다.`;
  return { stem, choices: [], answer: String(cnt), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3i_u2_1_2_008":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const correct = `$${k}x-1$`;
  const dist = [`$${k}x$`, `$x-${k}$`, `$x-1$`, `$${k}x+1$`];
  const mc = makeChoices(correct, dist);
  const stem = `다음 두 식에 공통으로 들어 있는 인수를 고르시오.\n$${3*k}x^{2}y-3xy$, $a(${k}x-1)-b(1-${k}x)$`;
  const solution = `$3xy(${k}x-1)$, $(a+b)(${k}x-1)$이므로 공통인수는 $${k}x-1$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3i_u2_1_2_010":function() {
  const _l_res = (function() {
  const a = randInt(6, 9); // a^2 + 2ax + □ => □ = a^2 (largest)
  const b = randInt(5, 8); // a^2 + □a + b^2 => □ = 2b
  const c = randInt(2, 4); // 4y^2 + 2y + 1/□ => □ = 4
  const d = randInt(3, 4); // 9x^2 - □xy + d^2 y^2 => □ = 6d
  const e = randInt(4, 6); // 25x^2 - □x + e^2 => □ = 10e (could be > a^2 if e=6 -> 60 > 36)
  // keep a^2 strictly largest: a=9 (81), e=2 (20), d=3 (18)
  const aa = randInt(8, 10); // aa^2 >= 64
  const correct = `$a^{2}+${2*aa}a+\\square$`;
  const dist = [
    `$a^{2}+\\square a+${b*b}$`,
    `$4y^{2}+2y+\\dfrac{1}{\\square}$`,
    `$9x^{2}-\\square xy+16y^{2}$`,
    `$25x^{2}-\\square x+4$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 식이 완전제곱식이 되도록 하는 $\\square$ 안의 양수 중에서 가장 큰 것을 고르시오.`;
  const solution = `각 $\\square$ 안의 값은 차례로 $${aa*aa}$, $${2*b}$, $4$, $24$, $20$이므로 가장 큰 것은 $${aa*aa}$인 $a^{2}+${2*aa}a+\\square$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3i_u2_1_2_012":function() {
  const _l_res = (function() {
  const k = randInt(2, 4), k2 = k * k, k4 = k2 * k2;
  const stem = `다음 중 $x^{4}-${k4}$의 인수가 아닌 것을 고르시오.`;
  const mc = makeChoices(`$x^{2}+${k}$`, [`$x-${k}$`, `$x+${k}$`, `$x^{2}+${k2}$`, `$x^{2}-${k2}$`]);
  const solution = `$x^{4}-${k4}=(x^{2}+${k2})(x+${k})(x-${k})$이므로 $x^{2}+${k}$는 인수가 아니다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3i_u2_1_2_015":function() {
  const _l_res = (function() {
  const m = randInt(4, 8);
  const ans = m * m;
  const stem = `자연수 $a$, $b$와 상수 $k$에 대하여 $x^{2}+${2*m}x+k$를 인수분해하면 $(x+a)(x+b)$이다. $k$의 값이 될 수 있는 수 중에서 가장 큰 값을 구하시오.`;
  const solution = `$a+b=${2*m}$, $k=ab$이므로 $a=b=${m}$일 때 $k=${ans}$로 가장 크다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3i_u2_1_2_017":function() {
  const _l_res = (function() {
  const k = randInt(2, 5), p = randInt(3, 6);
  // (x + k)(x - p), (x + k)(2x - 1)
  const correct = `$x+${k}$`;
  const dist = [`$x-${k}$`, `$x-${p}$`, `$x+${p}$`, `$2x-1$`];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 두 다항식 $x^{2}${k-p === 0 ? '' : (k-p > 0 ? `+${k-p}x` : `${k-p}x`)}-${k*p}$, $2x^{2}+${2*k-1}x-${k}$에 공통으로 들어 있는 인수를 고르시오.`;
  const solution = `두 식은 각각 $(x+${k})(x-${p})$, $(x+${k})(2x-1)$이므로 공통인수는 $x+${k}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3i_u2_1_2_018":function() {
  const _l_res = (function() {
  const r = randInt(2, 4); // common factor x - r
  const p = randInt(2, 5); // x^2 + ax + r*p => a = -(r + p)
  const a = -(r + p), c1 = r * p;
  const m2 = randInt(1, 3); // 3x^2 - m2*x + b => b = m2*r - 3*r^2
  const b = m2 * r - 3 * r * r;
  const ans = a + b;
  const stem = `상수 $a$, $b$에 대하여 $x^{2}+ax+${c1}$과 $3x^{2}-${m2}x+b$에 공통으로 들어 있는 인수가 $x-${r}$일 때, $a+b$의 값을 구하시오.`;
  const solution = `$x=${r}$을 대입하면 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3i_u2_1_3_006":function() {
  const _l_res = (function() {
  const a = randInt(2, 4), b = randInt(3, 6), d = randInt(2, 5);
  // (ax + by)^2 => m - d = 2ab => m = 2ab + d
  const m = 2 * a * b + d;
  const stem = `$${a*a}x^{2}+(m-${d})xy+${b*b}y^{2}$이 완전제곱식이 될 때, 양수 $m$의 값을 고르시오.`;
  const mc = makeChoices(`$${m}$`, [`$${m - 4}$`, `$${m - 2}$`, `$${m + 2}$`, `$${m + 4}$`]);
  const solution = `$m-${d}=\\pm ${2*a*b}$이고 $m>0$이므로 $m=${m}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3i_u2_1_3_010":function() {
  const _l_res = (function() {
  const m = randInt(3, 5), n = randInt(2, 4);
  // (mx - y)^2 - (x - ny)^2 = ((m+1)x - (n+1)y)((m-1)x + (n-1)y)
  const correct = `$(${m-1}x+${n-1}y)(${m+1}x-${n+1}y)$`;
  const dist = [
    `$(${m-1}x-${n-1}y)(${m+1}x+${n+1}y)$`,
    `$(${m-1}x+${n-1}y)(${m+1}x+${n+1}y)$`,
    `$(x+${m-1}y)(${m+1}x-${n+1}y)$`,
    `$(${m-1}x-${n-1}y)(${m+1}x-${n+1}y)$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `두 수 $a$, $b$에 대하여 $a*b=(a-b)^{2}$이라고 할 때, $(${m}x*y)-(x*${n}y)$를 인수분해한 것을 고르시오.`;
  const solution = `$(${m}x-y)^{2}-(x-${n}y)^{2}=(${m+1}x-${n+1}y)(${m-1}x+${n-1}y)$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3i_u2_1_3_011":function() {
  const _l_res = (function() {
  const p = randInt(11, 18), q = randInt(19, 27);
  const s = p + q;
  const k = pick([120, 150, 180]);
  const d = pick([0.15, 0.25]);
  const x = (0.5 + d).toFixed(2), y = (0.5 - d).toFixed(2);
  const denom = 2 * d; // x^2 - y^2 = 1 * 2d
  const ans = Math.round(k / denom);
  const stem = `인수분해 공식을 이용하여 $\\dfrac{${p}\\times ${k}+${q}\\times ${k}}{${s}\\times ${x}^{2}-${s}\\times ${y}^{2}}$을 계산한 값을 구하시오.`;
  const solution = `분자는 $${k}(${p}+${q})=${s}\\times ${k}$, 분모는 $${s}(${x}+${y})(${x}-${y})=${s}\\times ${denom}$이므로 구하는 값은 $\\dfrac{${k}}{${denom}}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3i_u2_1_3_016":function() {
  const _l_res = (function() {
  const c = pick([24, 36, 48]);
  let minP = 1e9, maxP = 0;
  for (let a = 1; a * a <= c; a++) {
    if (c % a === 0) {
      const s = a + c / a;
      if (s < minP) minP = s;
      if (s > maxP) maxP = s;
    }
  }
  const ans = maxP + minP;
  const stem = `자연수 $a$, $b$에 대하여 $x^{2}+px+${c}$이 $(x+a)(x+b)$로 인수분해된다고 할 때, 정수 $p$가 될 수 있는 가장 큰 값과 가장 작은 값의 합을 고르시오.`;
  const mc = makeChoices(`$${ans}$`, [`$${ans - 7}$`, `$${ans - 3}$`, `$${ans - 2}$`, `$${ans + 2}$`]);
  const solution = `$p=a+b$의 최댓값은 $1+${c}=${maxP}$, 최솟값은 $${minP}$이므로 합은 $${ans}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3i_u2_1_3_019":function() {
  const _l_res = (function() {
  const k = randInt(1, 4);
  const kStr = k === 1 ? '' : String(k);
  const correct = `$a(b+${k})(x-y)$`;
  const dist = [
    `$a(b-${k})(x-y)$`,
    `$a(b+${k})(y-x)$`,
    `$a(b-${k})(y-x)$`,
    `$(${k+1})ab(x-y)$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `$ab(x-y)-${kStr}a(y-x)$를 인수분해한 것을 고르시오.`;
  const solution = `$ab(x-y)+${kStr}a(x-y)=a(b+${k})(x-y)$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3j_u2_1_1_009":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const correct = `$${2*k}x^{2}+${6*k}x=${2*k}x(x+3)$`;
  const dist = [
    `$3x-9xy=3x(1+3y)$`,
    `$-4x-8y=-4(x-2y)$`,
    `$-3x^{2}+6x=-3x(x+2)$`,
    `$2xy-10x=2x(y+5)$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 인수분해를 바르게 한 것을 고르시오.`;
  const solution = `$${2*k}x^{2}+${6*k}x=${2*k}x(x+3)$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3j_u2_1_1_011":function() {
  const _l_res = (function() {
  const m = randInt(3, 6), d = randInt(2, 6);
  // 2a - 2d = 2*(2m) => a = 2m + d
  const a = 2 * m + d;
  const stem = `$x^{2}+(2a-${2*d})xy+${m*m}y^{2}$가 완전제곱식이 될 때, 양수 $a$의 값을 구하시오.`;
  const solution = `$(x\\pm ${m}y)^{2}$에서 $2a-${2*d}=\\pm ${2*m}$이고 $a>0$이므로 $2a-${2*d}=${2*m}$, 즉 $a=${a}$이다.`;
  return { stem, choices: [], answer: String(a), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3j_u2_1_1_012":function() {
  const _l_res = (function() {
  const k = randInt(2, 5), d = 3; // (300+d)^2 - (300-d)^2 = 1200*d
  // wait: 303^2 - 297^2 = 600 * 6 = 3600 -> sqrt = 60
  const m = pick([200, 300, 400]);
  const diff = pick([3, 6]); // sqrt(2m * 2*diff): 200*2*2? pick m=100*t, diff=t => sqrt(200t * 2t) = 20t
  const t = randInt(2, 4);
  const a = 100 * t + t, b = 100 * t - t;
  const ans = 20 * t;
  const stem = `인수분해 공식을 이용하여 $\\sqrt{${a}^{2}-${b}^{2}}$을 계산한 값을 고르시오.`;
  const mc = makeChoices(`$${ans}$`, [`$${ans - 20}$`, `$${ans}\\sqrt{2}$`, `$${(ans-10)}\\sqrt{2}$`, `$${ans + 20}$`]);
  const solution = `$\\sqrt{(${a}+${b})(${a}-${b})}=\\sqrt{${200*t}\\times ${2*t}}=\\sqrt{${ans*ans}}=${ans}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3j_u2_1_1_013":function() {
  const _l_res = (function() {
  const r = randInt(3, 6), B = -randInt(4, 7);
  // (x + B)(x - r) = x^2 + (B - r)x - B*r
  const A = B - r, c = -B * r;
  const ans = A + B;
  const stem = `$x^{2}+Ax+${c}$을 인수분해한 식이 $(x+B)(x-${r})$일 때, $A+B$의 값을 구하시오. (단, $A$, $B$는 상수)`;
  const solution = `$(x+B)(x-${r})=x^{2}+(B-${r})x-${r}B$이므로 $B=${B}$, $A=${A}$이다.\n따라서 $A+B=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3j_u2_1_1_014":function() {
  const _l_res = (function() {
  const b = pick([6, 8]), c = pick([3, 5]);
  // (x - 3)(b*x + c) = b*x^2 + (c - 3b)x - 3c
  // 2a - 7 = c - 3b => choose c odd so c - 3b + 7 is even? 3*6=18, c=5 => 5-18=-13 => 2a-7=-13 => a=-3
  const bb = 6, cc = pick([3, 5]);
  const a = (cc - 3 * bb + 7) / 2;
  const ans = a * bb * cc;
  const stem = `$${bb}x^{2}+(2a-7)x-${3*cc}$을 인수분해하면 $(x-3)(bx+c)$일 때, 상수 $a$, $b$, $c$에 대하여 $abc$의 값을 고르시오.`;
  const mc = makeChoices(`$${ans}$`, [`$${ans + 30}$`, `$${ans + 60}$`, `$${-ans}$`, `$${ans / 2}$`]);
  const solution = `$(x-3)(bx+c)=bx^{2}+(c-3b)x-3c$에서 $b=${bb}$, $c=${cc}$, $2a-7=${cc-3*bb}$이므로 $a=${a}$이다.\n따라서 $abc=${ans}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3j_u2_1_1_015":function() {
  const _l_res = (function() {
  // common factor 2x + 3
  // (2x + 3)(3x + 1) = 6x^2 + 11x + 3
  // (2x + 3)(4x - 5) = 8x^2 + 2x - 15
  const k = randInt(1, 3);
  const p = 2 * k + 1; // 3, 5, 7
  const correct = `$2x+${p}$`;
  const dist = [`$2x-${p}$`, `$3x+1$`, `$4x-5$`, `$6x+1$`];
  const mc = makeChoices(correct, dist);
  const c1_1 = 3 * p + 2, c1_0 = p;
  const c2_1 = 4 * p - 10, c2_0 = 5 * p;
  const c2Str = c2_1 === 0 ? '' : (c2_1 > 0 ? `+${c2_1}x` : `${c2_1}x`);
  const stem = `두 다항식 $6x^{2}+${c1_1}x+${c1_0}$, $8x^{2}${c2Str}-${c2_0}$에 공통으로 들어 있는 인수를 고르시오.`;
  const solution = `두 식은 각각 $(2x+${p})(3x+1)$, $(2x+${p})(4x-5)$이므로 공통인수는 $2x+${p}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3j_u2_1_2_008":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const pool = [
    { txt: `$x^{2}+${2*k}x+${k*k}$`, ok: true },
    { txt: `$4x^{2}+12x+9$`, ok: true },
    { txt: `$9x^{2}+12xy+4y^{2}$`, ok: true },
    { txt: `$x^{2}+${k}x+${k}$`, ok: false },
    { txt: `$\\dfrac{1}{4}x^{2}-3x+9$`, ok: true }
  ];
  const picked = shuffle(pool);
  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
  const cnt = picked.filter(p => p.ok).length;
  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');
  const stem = `다음 $<$보기$>$ 중 완전제곱식으로 인수분해되는 것은 몇 개인지 구하시오.\n$<$보기$>$ ` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');
  const solution = `완전제곱식으로 인수분해되는 것은 ${okMarks}로 모두 $${cnt}$개이다.`;
  return { stem, choices: [], answer: String(cnt), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3j_u2_1_2_009":function() {
  const _l_res = (function() {
  const correct = `$(x-2)(x+5)-8=(x+6)(x-3)$`;
  const dist = [
    `$3a^{2}-3b^{2}=3(a-b)^{2}$`,
    `$9x^{2}+4y^{2}=(3x+2y)^{2}$`,
    `$x^{2}-8x+16=(x+4)^{2}$`,
    `$6x^{2}-24x+12=6(x-1)(x-3)$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 인수분해를 바르게 한 것을 고르시오.`;
  const solution = `$(x-2)(x+5)-8=x^{2}+3x-18=(x+6)(x-3)$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3j_u2_1_2_011":function() {
  const _l_res = (function() {
  const p = randInt(4, 7), q = randInt(2, p - 2); // (x - p)(x + q) = x^2 - (p-q)x - pq
  // rewrite as (x - r)(x + s) - c where r-s = p-q, c = pq - rs
  const r = p - 1, s = q - 1, c = p * q - r * s;
  const correct = `$(x-${p})(x+${q})$`;
  const dist = [
    `$(x-${p-2})(x+${q+2})$`,
    `$(x-${p+1})(x+${q+1})$`,
    `$(x-${p})(x-${q})$`,
    `$(x+${p})(x-${q})$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `$(x-${r})(x+${s})-${c}$을 인수분해한 것을 고르시오.`;
  const solution = `$(x-${r})(x+${s})-${c}=x^{2}-${p-q}x-${p*q}=(x-${p})(x+${q})$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3j_u2_1_2_012":function() {
  const _l_res = (function() {
  const n = pick([98, 99, 102, 103]), k = randInt(2, 5);
  const stem = `다음 중 $${n}^{2}-${2*k}\\times ${n}+${k*k}$을 계산하는 데 가장 알맞은 인수분해 공식을 고르시오.`;
  const mc = makeChoices('$a^{2}-2ab+b^{2}=(a-b)^{2}$', [
    '$a^{2}+2ab+b^{2}=(a+b)^{2}$',
    '$a^{2}-b^{2}=(a+b)(a-b)$',
    '$x^{2}+(a+b)x+ab=(x+a)(x+b)$',
    '$acx^{2}+(ad+bc)x+bd=(ax+b)(cx+d)$'
  ]);
  const solution = `$${n}^{2}-2\\times ${n}\\times ${k}+${k}^{2}=(${n}-${k})^{2}$이므로 $a^{2}-2ab+b^{2}=(a-b)^{2}$이 가장 알맞다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3j_u2_1_2_013":function() {
  const _l_res = (function() {
  const c = pick([12, 16, 18, 20, 24]);
  const ans = 1 + c;
  const stem = `다항식 $x^{2}+kx+${c}$이 $(x+a)(x+b)$로 인수분해될 때, $k$의 값 중 가장 큰 정수를 구하시오. (단, $a$, $b$는 정수)`;
  const solution = `$ab=${c}$, $k=a+b$이므로 $(a, b)=(1, ${c})$일 때 $k=1+${c}=${ans}$로 가장 크다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3j_u2_1_2_015":function() {
  const _l_res = (function() {
  const r = randInt(2, 4); // common factor x - r
  const p = randInt(2, 5); // (x - r)(x - p) -> a = -(r+p), c1 = r*p
  const a = -(r + p), c1 = r * p;
  const m2 = randInt(4, 7); // 3x^2 - m2*x + b -> b = m2*r - 3*r^2
  const b = m2 * r - 3 * r * r;
  const ans = a + b;
  const stem = `두 다항식 $x^{2}+ax+${c1}$과 $3x^{2}-${m2}x+b$에 공통으로 들어 있는 인수가 $x-${r}$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`;
  const mc = makeChoices(`$${ans}$`, [`$${ans + 3}$`, `$${ans + 7}$`, `$${-ans - 3}$`, `$${-ans + 4}$`]);
  const solution = `$x=${r}$을 대입하면 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3j_u2_1_3_007":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(2, 5); // (2x ± py)^2 -> A^2 = (4p)^2
  const r = randInt(2, 4); // (3x - r)^2 -> B = r^2
  const A2 = (4 * p) ** 2, B = r * r;
  const ans = A2 + B;
  const stem = `$4x^{2}-Axy+${p*p}y^{2}$와 $9x^{2}-${6*r}x+B$가 각각 완전제곱식일 때, $A^{2}+B$의 값을 구하시오.`;
  const solution = `$A=\\pm ${4*p}$이므로 $A^{2}=${A2}$이고, $B=${r}^{2}=${B}$이므로 $A^{2}+B=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3j_u2_1_3_010":function() {
  const _l_res = (function() {
  const n = pick([17, 21, 25]); // n^2 - (n-2)^2 + ... + 1^2
  // sum of 1 + 3 + ... + n = ((n+1)/2)^2
  const m = (n + 1) / 2;
  const ans = m * m;
  // Wait: let's verify: (21^2 - 19^2) + ... + (5^2 - 3^2) + 1^2 = 2*(21+19 + ... + 5+3) + 1 = 2*(24*5?) + 1 = 240+1 = 241?
  // Wait: 21+19=40, 17+15=32, 13+11=24, 9+7=16, 5+3=8 -> sum = 120, *2 = 240, +1 = 241!
  // Let's compute directly in JS!
  let sum = 1;
  for (let k = n; k >= 5; k -= 4) {
    sum += k * k - (k - 2) * (k - 2);
  }
  const stem = `인수분해 공식을 이용하여 $${n}^{2}-${n-2}^{2}+${n-4}^{2}-${n-6}^{2}+\\cdots+5^{2}-3^{2}+1^{2}$의 값을 구하시오.`;
  const solution = `두 항씩 묶으면 $2\\{(${n}+${n-2})+(${n-4}+${n-6})+\\cdots+(5+3)\\}+1=${sum-1}+1=${sum}$이다.`;
  return { stem, choices: [], answer: String(sum), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3j_u2_1_3_014":function() {
  const _l_res = (function() {
  const p = pick([3, 5, 7, 11]);
  // (2x + m)(x + n) with mn = -p: possible x-coefs are 2n + m:
  // (1,-p) -> 1-2p, (p,-1) -> p-2, (-1,p) -> 2p-1, (-p,1) -> 2-p
  const valid = [1 - 2 * p, p - 2, 2 * p - 1, 2 - p];
  let bad = 6;
  while (valid.includes(bad)) bad++;
  const mc = makeChoices(`$${bad}$`, valid.map(v => `$${v}$`));
  const stem = `다음 중 $2x^{2}+\\square x-${p}$이 정수 계수로 인수분해될 때, $\\square$에 들어갈 수 없는 수를 고르시오.`;
  const solution = `$(2x+m)(x+n)$에서 $mn=-${p}$일 때 가능한 일차항의 계수는 $${valid.join('$, $')}$이므로 $${bad}$은 들어갈 수 없다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3j_u2_1_3_015":function() {
  const _l_res = (function() {
  const k = randInt(2, 5), b = randInt(2, 4);
  // (x - k)(x + by - k) = x^2 + bxy - 2kx - bky + k^2
  const a = -k, c = -k;
  const ans = a + b - c; // -k + b - (-k) = b
  const stem = `$x^{2}+${b}xy-${2*k}x-${b*k}y+${k*k}$를 $(x+a)(x+by+c)$로 인수분해하였다. $a+b-c$의 값을 구하시오.`;
  const solution = `주어진 식은 $(x-${k})(x+${b}y-${k})$로 인수분해되므로 $a=-${k}$, $b=${b}$, $c=-${k}$이다.\n따라서 $a+b-c=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_02_m3_f3j_u2_1_3_016":function() {
  const _l_res = (function() {
  const a = randInt(3, 8), b = randInt(1, 3), c0 = randInt(3, 7);
  // (ax + by)^2 - c0^2 = (ax + by + c0)(ax + by - c0)
  const bStr = b === 1 ? '' : String(b);
  const c = -c0;
  const ans = a + b - c;
  const stem = `$${a*a}x^{2}+${2*a*b}xy+${b === 1 ? '' : b*b}y^{2}-${c0*c0}$를 $(ax+by+${c0})(ax+by+c)$로 인수분해하였다. $a$, $b$를 양수로 정할 때, $a+b-c$의 값을 구하시오.`;
  const solution = `$(${a}x+${bStr}y)^{2}-${c0}^{2}=(${a}x+${bStr}y+${c0})(${a}x+${bStr}y-${c0})$이므로 $a=${a}$, $b=${b}$, $c=${c}$이다.\n따라서 $a+b-c=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_91_03_02_m3_f3a_u2_1_1_012": 3, "f1_91_03_02_m3_f3a_u2_1_1_013": 3, "f1_91_03_02_m3_f3a_u2_1_1_014": 3, "f1_91_03_02_m3_f3a_u2_1_1_015": 3, "f1_91_03_02_m3_f3a_u2_1_1_016": 3, "f1_91_03_02_m3_f3a_u2_1_1_017": 2, "f1_91_03_02_m3_f3a_u2_1_2_012": 2, "f1_91_03_02_m3_f3a_u2_1_2_013": 2, "f1_91_03_02_m3_f3a_u2_1_2_015": 2, "f1_91_03_02_m3_f3a_u2_1_2_016": 4, "f1_91_03_02_m3_f3a_u2_1_2_017": 2, "f1_91_03_02_m3_f3a_u2_1_3_012": 2, "f1_91_03_02_m3_f3a_u2_1_3_013": 3, "f1_91_03_02_m3_f3a_u2_1_3_014": 2, "f1_91_03_02_m3_f3a_u2_1_3_016": 4, "f1_91_03_02_m3_f3a_u2_1_3_017": 4, "f1_91_03_02_m3_f3a_u2_1_3_020": 3, "f1_91_03_02_m3_f3b_u2_1_1_009": 3, "f1_91_03_02_m3_f3b_u2_1_1_010": 4, "f1_91_03_02_m3_f3b_u2_1_1_017": 3, "f1_91_03_02_m3_f3b_u2_1_1_018": 4, "f1_91_03_02_m3_f3b_u2_1_1_019": 4, "f1_91_03_02_m3_f3b_u2_1_2_009": 3, "f1_91_03_02_m3_f3b_u2_1_2_011": 4, "f1_91_03_02_m3_f3b_u2_1_2_012": 3, "f1_91_03_02_m3_f3b_u2_1_2_013": 2, "f1_91_03_02_m3_f3b_u2_1_2_014": 3, "f1_91_03_02_m3_f3b_u2_1_2_015": 3, "f1_91_03_02_m3_f3b_u2_1_2_018": 3, "f1_91_03_02_m3_f3b_u2_1_3_009": 4, "f1_91_03_02_m3_f3b_u2_1_3_010": 3, "f1_91_03_02_m3_f3b_u2_1_3_012": 4, "f1_91_03_02_m3_f3b_u2_1_3_014": 4, "f1_91_03_02_m3_f3c_u2_1_1_010": 2, "f1_91_03_02_m3_f3c_u2_1_1_011": 3, "f1_91_03_02_m3_f3c_u2_1_1_012": 3, "f1_91_03_02_m3_f3c_u2_1_1_013": 4, "f1_91_03_02_m3_f3c_u2_1_1_014": 3, "f1_91_03_02_m3_f3c_u2_1_1_015": 4, "f1_91_03_02_m3_f3c_u2_1_1_016": 4, "f1_91_03_02_m3_f3c_u2_1_2_010": 2, "f1_91_03_02_m3_f3c_u2_1_2_011": 4, "f1_91_03_02_m3_f3c_u2_1_2_012": 4, "f1_91_03_02_m3_f3c_u2_1_2_014": 4, "f1_91_03_02_m3_f3c_u2_1_2_015": 3, "f1_91_03_02_m3_f3c_u2_1_3_010": 3, "f1_91_03_02_m3_f3c_u2_1_3_011": 3, "f1_91_03_02_m3_f3c_u2_1_3_013": 4, "f1_91_03_02_m3_f3c_u2_1_3_014": 3, "f1_91_03_02_m3_f3c_u2_1_3_015": 3, "f1_91_03_02_m3_f3d_u2_1_1_011": 3, "f1_91_03_02_m3_f3d_u2_1_1_012": 3, "f1_91_03_02_m3_f3d_u2_1_1_013": 4, "f1_91_03_02_m3_f3d_u2_1_1_014": 4, "f1_91_03_02_m3_f3d_u2_1_1_015": 3, "f1_91_03_02_m3_f3d_u2_1_1_016": 3, "f1_91_03_02_m3_f3d_u2_1_1_017": 4, "f1_91_03_02_m3_f3d_u2_1_1_018": 4, "f1_91_03_02_m3_f3d_u2_1_1_020": 4, "f1_91_03_02_m3_f3d_u2_1_2_011": 3, "f1_91_03_02_m3_f3d_u2_1_2_012": 4, "f1_91_03_02_m3_f3d_u2_1_2_013": 4, "f1_91_03_02_m3_f3d_u2_1_2_014": 4, "f1_91_03_02_m3_f3d_u2_1_2_015": 3, "f1_91_03_02_m3_f3d_u2_1_2_016": 3, "f1_91_03_02_m3_f3d_u2_1_2_017": 2, "f1_91_03_02_m3_f3d_u2_1_2_018": 4, "f1_91_03_02_m3_f3d_u2_1_2_020": 4, "f1_91_03_02_m3_f3d_u2_1_3_012": 3, "f1_91_03_02_m3_f3d_u2_1_3_014": 2, "f1_91_03_02_m3_f3d_u2_1_3_015": 3, "f1_91_03_02_m3_f3d_u2_1_3_016": 4, "f1_91_03_02_m3_f3d_u2_1_3_017": 2, "f1_91_03_02_m3_f3e_u2_1_1_007": 3, "f1_91_03_02_m3_f3e_u2_1_1_012": 2, "f1_91_03_02_m3_f3e_u2_1_1_014": 4, "f1_91_03_02_m3_f3e_u2_1_1_016": 4, "f1_91_03_02_m3_f3e_u2_1_1_018": 4, "f1_91_03_02_m3_f3e_u2_1_2_012": 4, "f1_91_03_02_m3_f3e_u2_1_2_013": 4, "f1_91_03_02_m3_f3e_u2_1_2_015": 3, "f1_91_03_02_m3_f3e_u2_1_3_010": 3, "f1_91_03_02_m3_f3e_u2_1_3_014": 4, "f1_91_03_02_m3_f3e_u2_1_3_016": 4, "f1_91_03_02_m3_f3e_u2_1_3_018": 4, "f1_91_03_02_m3_f3f_u2_1_1_009": 3, "f1_91_03_02_m3_f3f_u2_1_1_010": 3, "f1_91_03_02_m3_f3f_u2_1_1_011": 4, "f1_91_03_02_m3_f3f_u2_1_1_012": 4, "f1_91_03_02_m3_f3f_u2_1_1_013": 3, "f1_91_03_02_m3_f3f_u2_1_1_016": 3, "f1_91_03_02_m3_f3f_u2_1_2_010": 3, "f1_91_03_02_m3_f3f_u2_1_2_011": 4, "f1_91_03_02_m3_f3f_u2_1_2_013": 4, "f1_91_03_02_m3_f3f_u2_1_2_014": 4, "f1_91_03_02_m3_f3f_u2_1_2_015": 4, "f1_91_03_02_m3_f3f_u2_1_2_016": 3, "f1_91_03_02_m3_f3f_u2_1_2_019": 4, "f1_91_03_02_m3_f3f_u2_1_2_020": 4, "f1_91_03_02_m3_f3f_u2_1_3_011": 4, "f1_91_03_02_m3_f3g_u2_1_1_010": 3, "f1_91_03_02_m3_f3g_u2_1_1_011": 4, "f1_91_03_02_m3_f3g_u2_1_1_013": 4, "f1_91_03_02_m3_f3g_u2_1_1_014": 3, "f1_91_03_02_m3_f3g_u2_1_1_015": 4, "f1_91_03_02_m3_f3g_u2_1_1_019": 4, "f1_91_03_02_m3_f3g_u2_1_2_010": 3, "f1_91_03_02_m3_f3g_u2_1_2_011": 3, "f1_91_03_02_m3_f3g_u2_1_2_013": 4, "f1_91_03_02_m3_f3g_u2_1_2_014": 3, "f1_91_03_02_m3_f3g_u2_1_2_015": 3, "f1_91_03_02_m3_f3g_u2_1_2_016": 4, "f1_91_03_02_m3_f3g_u2_1_3_011": 4, "f1_91_03_02_m3_f3g_u2_1_3_012": 4, "f1_91_03_02_m3_f3g_u2_1_3_013": 3, "f1_91_03_02_m3_f3g_u2_1_3_018": 4, "f1_91_03_02_m3_f3g_u2_1_3_019": 4, "f1_91_03_02_m3_f3h_u2_1_1_011": 3, "f1_91_03_02_m3_f3h_u2_1_1_012": 3, "f1_91_03_02_m3_f3h_u2_1_1_014": 3, "f1_91_03_02_m3_f3h_u2_1_1_015": 4, "f1_91_03_02_m3_f3h_u2_1_1_017": 4, "f1_91_03_02_m3_f3h_u2_1_1_018": 4, "f1_91_03_02_m3_f3h_u2_1_2_010": 3, "f1_91_03_02_m3_f3h_u2_1_2_011": 3, "f1_91_03_02_m3_f3h_u2_1_2_012": 4, "f1_91_03_02_m3_f3h_u2_1_2_014": 2, "f1_91_03_02_m3_f3h_u2_1_2_015": 3, "f1_91_03_02_m3_f3h_u2_1_2_018": 4, "f1_91_03_02_m3_f3h_u2_1_3_011": 3, "f1_91_03_02_m3_f3h_u2_1_3_014": 3, "f1_91_03_02_m3_f3h_u2_1_3_015": 4, "f1_91_03_02_m3_f3h_u2_1_3_018": 3, "f1_91_03_02_m3_f3i_u2_1_1_009": 3, "f1_91_03_02_m3_f3i_u2_1_1_011": 4, "f1_91_03_02_m3_f3i_u2_1_1_017": 3, "f1_91_03_02_m3_f3i_u2_1_1_018": 4, "f1_91_03_02_m3_f3i_u2_1_2_008": 3, "f1_91_03_02_m3_f3i_u2_1_2_010": 4, "f1_91_03_02_m3_f3i_u2_1_2_012": 4, "f1_91_03_02_m3_f3i_u2_1_2_015": 4, "f1_91_03_02_m3_f3i_u2_1_2_017": 3, "f1_91_03_02_m3_f3i_u2_1_2_018": 4, "f1_91_03_02_m3_f3i_u2_1_3_006": 3, "f1_91_03_02_m3_f3i_u2_1_3_010": 4, "f1_91_03_02_m3_f3i_u2_1_3_011": 4, "f1_91_03_02_m3_f3i_u2_1_3_016": 4, "f1_91_03_02_m3_f3i_u2_1_3_019": 3, "f1_91_03_02_m3_f3j_u2_1_1_009": 2, "f1_91_03_02_m3_f3j_u2_1_1_011": 4, "f1_91_03_02_m3_f3j_u2_1_1_012": 3, "f1_91_03_02_m3_f3j_u2_1_1_013": 3, "f1_91_03_02_m3_f3j_u2_1_1_014": 4, "f1_91_03_02_m3_f3j_u2_1_1_015": 3, "f1_91_03_02_m3_f3j_u2_1_2_008": 2, "f1_91_03_02_m3_f3j_u2_1_2_009": 3, "f1_91_03_02_m3_f3j_u2_1_2_011": 3, "f1_91_03_02_m3_f3j_u2_1_2_012": 2, "f1_91_03_02_m3_f3j_u2_1_2_013": 4, "f1_91_03_02_m3_f3j_u2_1_2_015": 4, "f1_91_03_02_m3_f3j_u2_1_3_007": 4, "f1_91_03_02_m3_f3j_u2_1_3_010": 3, "f1_91_03_02_m3_f3j_u2_1_3_014": 4, "f1_91_03_02_m3_f3j_u2_1_3_015": 4, "f1_91_03_02_m3_f3j_u2_1_3_016": 4};
const __F1_NAMES={"f1_91_03_02_m3_f3a_u2_1_1_012": "추가 변형 f1_91_03_02_m3_f3a_u2_1_1_012", "f1_91_03_02_m3_f3a_u2_1_1_013": "추가 변형 f1_91_03_02_m3_f3a_u2_1_1_013", "f1_91_03_02_m3_f3a_u2_1_1_014": "추가 변형 f1_91_03_02_m3_f3a_u2_1_1_014", "f1_91_03_02_m3_f3a_u2_1_1_015": "추가 변형 f1_91_03_02_m3_f3a_u2_1_1_015", "f1_91_03_02_m3_f3a_u2_1_1_016": "추가 변형 f1_91_03_02_m3_f3a_u2_1_1_016", "f1_91_03_02_m3_f3a_u2_1_1_017": "추가 변형 f1_91_03_02_m3_f3a_u2_1_1_017", "f1_91_03_02_m3_f3a_u2_1_2_012": "추가 변형 f1_91_03_02_m3_f3a_u2_1_2_012", "f1_91_03_02_m3_f3a_u2_1_2_013": "추가 변형 f1_91_03_02_m3_f3a_u2_1_2_013", "f1_91_03_02_m3_f3a_u2_1_2_015": "추가 변형 f1_91_03_02_m3_f3a_u2_1_2_015", "f1_91_03_02_m3_f3a_u2_1_2_016": "추가 변형 f1_91_03_02_m3_f3a_u2_1_2_016", "f1_91_03_02_m3_f3a_u2_1_2_017": "추가 변형 f1_91_03_02_m3_f3a_u2_1_2_017", "f1_91_03_02_m3_f3a_u2_1_3_012": "추가 변형 f1_91_03_02_m3_f3a_u2_1_3_012", "f1_91_03_02_m3_f3a_u2_1_3_013": "추가 변형 f1_91_03_02_m3_f3a_u2_1_3_013", "f1_91_03_02_m3_f3a_u2_1_3_014": "추가 변형 f1_91_03_02_m3_f3a_u2_1_3_014", "f1_91_03_02_m3_f3a_u2_1_3_016": "추가 변형 f1_91_03_02_m3_f3a_u2_1_3_016", "f1_91_03_02_m3_f3a_u2_1_3_017": "추가 변형 f1_91_03_02_m3_f3a_u2_1_3_017", "f1_91_03_02_m3_f3a_u2_1_3_020": "추가 변형 f1_91_03_02_m3_f3a_u2_1_3_020", "f1_91_03_02_m3_f3b_u2_1_1_009": "추가 변형 f1_91_03_02_m3_f3b_u2_1_1_009", "f1_91_03_02_m3_f3b_u2_1_1_010": "추가 변형 f1_91_03_02_m3_f3b_u2_1_1_010", "f1_91_03_02_m3_f3b_u2_1_1_017": "추가 변형 f1_91_03_02_m3_f3b_u2_1_1_017", "f1_91_03_02_m3_f3b_u2_1_1_018": "추가 변형 f1_91_03_02_m3_f3b_u2_1_1_018", "f1_91_03_02_m3_f3b_u2_1_1_019": "추가 변형 f1_91_03_02_m3_f3b_u2_1_1_019", "f1_91_03_02_m3_f3b_u2_1_2_009": "추가 변형 f1_91_03_02_m3_f3b_u2_1_2_009", "f1_91_03_02_m3_f3b_u2_1_2_011": "추가 변형 f1_91_03_02_m3_f3b_u2_1_2_011", "f1_91_03_02_m3_f3b_u2_1_2_012": "추가 변형 f1_91_03_02_m3_f3b_u2_1_2_012", "f1_91_03_02_m3_f3b_u2_1_2_013": "추가 변형 f1_91_03_02_m3_f3b_u2_1_2_013", "f1_91_03_02_m3_f3b_u2_1_2_014": "추가 변형 f1_91_03_02_m3_f3b_u2_1_2_014", "f1_91_03_02_m3_f3b_u2_1_2_015": "추가 변형 f1_91_03_02_m3_f3b_u2_1_2_015", "f1_91_03_02_m3_f3b_u2_1_2_018": "추가 변형 f1_91_03_02_m3_f3b_u2_1_2_018", "f1_91_03_02_m3_f3b_u2_1_3_009": "추가 변형 f1_91_03_02_m3_f3b_u2_1_3_009", "f1_91_03_02_m3_f3b_u2_1_3_010": "추가 변형 f1_91_03_02_m3_f3b_u2_1_3_010", "f1_91_03_02_m3_f3b_u2_1_3_012": "추가 변형 f1_91_03_02_m3_f3b_u2_1_3_012", "f1_91_03_02_m3_f3b_u2_1_3_014": "추가 변형 f1_91_03_02_m3_f3b_u2_1_3_014", "f1_91_03_02_m3_f3c_u2_1_1_010": "추가 변형 f1_91_03_02_m3_f3c_u2_1_1_010", "f1_91_03_02_m3_f3c_u2_1_1_011": "추가 변형 f1_91_03_02_m3_f3c_u2_1_1_011", "f1_91_03_02_m3_f3c_u2_1_1_012": "추가 변형 f1_91_03_02_m3_f3c_u2_1_1_012", "f1_91_03_02_m3_f3c_u2_1_1_013": "추가 변형 f1_91_03_02_m3_f3c_u2_1_1_013", "f1_91_03_02_m3_f3c_u2_1_1_014": "추가 변형 f1_91_03_02_m3_f3c_u2_1_1_014", "f1_91_03_02_m3_f3c_u2_1_1_015": "추가 변형 f1_91_03_02_m3_f3c_u2_1_1_015", "f1_91_03_02_m3_f3c_u2_1_1_016": "추가 변형 f1_91_03_02_m3_f3c_u2_1_1_016", "f1_91_03_02_m3_f3c_u2_1_2_010": "추가 변형 f1_91_03_02_m3_f3c_u2_1_2_010", "f1_91_03_02_m3_f3c_u2_1_2_011": "추가 변형 f1_91_03_02_m3_f3c_u2_1_2_011", "f1_91_03_02_m3_f3c_u2_1_2_012": "추가 변형 f1_91_03_02_m3_f3c_u2_1_2_012", "f1_91_03_02_m3_f3c_u2_1_2_014": "추가 변형 f1_91_03_02_m3_f3c_u2_1_2_014", "f1_91_03_02_m3_f3c_u2_1_2_015": "추가 변형 f1_91_03_02_m3_f3c_u2_1_2_015", "f1_91_03_02_m3_f3c_u2_1_3_010": "추가 변형 f1_91_03_02_m3_f3c_u2_1_3_010", "f1_91_03_02_m3_f3c_u2_1_3_011": "추가 변형 f1_91_03_02_m3_f3c_u2_1_3_011", "f1_91_03_02_m3_f3c_u2_1_3_013": "추가 변형 f1_91_03_02_m3_f3c_u2_1_3_013", "f1_91_03_02_m3_f3c_u2_1_3_014": "추가 변형 f1_91_03_02_m3_f3c_u2_1_3_014", "f1_91_03_02_m3_f3c_u2_1_3_015": "추가 변형 f1_91_03_02_m3_f3c_u2_1_3_015", "f1_91_03_02_m3_f3d_u2_1_1_011": "추가 변형 f1_91_03_02_m3_f3d_u2_1_1_011", "f1_91_03_02_m3_f3d_u2_1_1_012": "추가 변형 f1_91_03_02_m3_f3d_u2_1_1_012", "f1_91_03_02_m3_f3d_u2_1_1_013": "추가 변형 f1_91_03_02_m3_f3d_u2_1_1_013", "f1_91_03_02_m3_f3d_u2_1_1_014": "추가 변형 f1_91_03_02_m3_f3d_u2_1_1_014", "f1_91_03_02_m3_f3d_u2_1_1_015": "추가 변형 f1_91_03_02_m3_f3d_u2_1_1_015", "f1_91_03_02_m3_f3d_u2_1_1_016": "추가 변형 f1_91_03_02_m3_f3d_u2_1_1_016", "f1_91_03_02_m3_f3d_u2_1_1_017": "추가 변형 f1_91_03_02_m3_f3d_u2_1_1_017", "f1_91_03_02_m3_f3d_u2_1_1_018": "추가 변형 f1_91_03_02_m3_f3d_u2_1_1_018", "f1_91_03_02_m3_f3d_u2_1_1_020": "추가 변형 f1_91_03_02_m3_f3d_u2_1_1_020", "f1_91_03_02_m3_f3d_u2_1_2_011": "추가 변형 f1_91_03_02_m3_f3d_u2_1_2_011", "f1_91_03_02_m3_f3d_u2_1_2_012": "추가 변형 f1_91_03_02_m3_f3d_u2_1_2_012", "f1_91_03_02_m3_f3d_u2_1_2_013": "추가 변형 f1_91_03_02_m3_f3d_u2_1_2_013", "f1_91_03_02_m3_f3d_u2_1_2_014": "추가 변형 f1_91_03_02_m3_f3d_u2_1_2_014", "f1_91_03_02_m3_f3d_u2_1_2_015": "추가 변형 f1_91_03_02_m3_f3d_u2_1_2_015", "f1_91_03_02_m3_f3d_u2_1_2_016": "추가 변형 f1_91_03_02_m3_f3d_u2_1_2_016", "f1_91_03_02_m3_f3d_u2_1_2_017": "추가 변형 f1_91_03_02_m3_f3d_u2_1_2_017", "f1_91_03_02_m3_f3d_u2_1_2_018": "추가 변형 f1_91_03_02_m3_f3d_u2_1_2_018", "f1_91_03_02_m3_f3d_u2_1_2_020": "추가 변형 f1_91_03_02_m3_f3d_u2_1_2_020", "f1_91_03_02_m3_f3d_u2_1_3_012": "추가 변형 f1_91_03_02_m3_f3d_u2_1_3_012", "f1_91_03_02_m3_f3d_u2_1_3_014": "추가 변형 f1_91_03_02_m3_f3d_u2_1_3_014", "f1_91_03_02_m3_f3d_u2_1_3_015": "추가 변형 f1_91_03_02_m3_f3d_u2_1_3_015", "f1_91_03_02_m3_f3d_u2_1_3_016": "추가 변형 f1_91_03_02_m3_f3d_u2_1_3_016", "f1_91_03_02_m3_f3d_u2_1_3_017": "추가 변형 f1_91_03_02_m3_f3d_u2_1_3_017", "f1_91_03_02_m3_f3e_u2_1_1_007": "추가 변형 f1_91_03_02_m3_f3e_u2_1_1_007", "f1_91_03_02_m3_f3e_u2_1_1_012": "추가 변형 f1_91_03_02_m3_f3e_u2_1_1_012", "f1_91_03_02_m3_f3e_u2_1_1_014": "추가 변형 f1_91_03_02_m3_f3e_u2_1_1_014", "f1_91_03_02_m3_f3e_u2_1_1_016": "추가 변형 f1_91_03_02_m3_f3e_u2_1_1_016", "f1_91_03_02_m3_f3e_u2_1_1_018": "추가 변형 f1_91_03_02_m3_f3e_u2_1_1_018", "f1_91_03_02_m3_f3e_u2_1_2_012": "추가 변형 f1_91_03_02_m3_f3e_u2_1_2_012", "f1_91_03_02_m3_f3e_u2_1_2_013": "추가 변형 f1_91_03_02_m3_f3e_u2_1_2_013", "f1_91_03_02_m3_f3e_u2_1_2_015": "추가 변형 f1_91_03_02_m3_f3e_u2_1_2_015", "f1_91_03_02_m3_f3e_u2_1_3_010": "추가 변형 f1_91_03_02_m3_f3e_u2_1_3_010", "f1_91_03_02_m3_f3e_u2_1_3_014": "추가 변형 f1_91_03_02_m3_f3e_u2_1_3_014", "f1_91_03_02_m3_f3e_u2_1_3_016": "추가 변형 f1_91_03_02_m3_f3e_u2_1_3_016", "f1_91_03_02_m3_f3e_u2_1_3_018": "추가 변형 f1_91_03_02_m3_f3e_u2_1_3_018", "f1_91_03_02_m3_f3f_u2_1_1_009": "추가 변형 f1_91_03_02_m3_f3f_u2_1_1_009", "f1_91_03_02_m3_f3f_u2_1_1_010": "추가 변형 f1_91_03_02_m3_f3f_u2_1_1_010", "f1_91_03_02_m3_f3f_u2_1_1_011": "추가 변형 f1_91_03_02_m3_f3f_u2_1_1_011", "f1_91_03_02_m3_f3f_u2_1_1_012": "추가 변형 f1_91_03_02_m3_f3f_u2_1_1_012", "f1_91_03_02_m3_f3f_u2_1_1_013": "추가 변형 f1_91_03_02_m3_f3f_u2_1_1_013", "f1_91_03_02_m3_f3f_u2_1_1_016": "추가 변형 f1_91_03_02_m3_f3f_u2_1_1_016", "f1_91_03_02_m3_f3f_u2_1_2_010": "추가 변형 f1_91_03_02_m3_f3f_u2_1_2_010", "f1_91_03_02_m3_f3f_u2_1_2_011": "추가 변형 f1_91_03_02_m3_f3f_u2_1_2_011", "f1_91_03_02_m3_f3f_u2_1_2_013": "추가 변형 f1_91_03_02_m3_f3f_u2_1_2_013", "f1_91_03_02_m3_f3f_u2_1_2_014": "추가 변형 f1_91_03_02_m3_f3f_u2_1_2_014", "f1_91_03_02_m3_f3f_u2_1_2_015": "추가 변형 f1_91_03_02_m3_f3f_u2_1_2_015", "f1_91_03_02_m3_f3f_u2_1_2_016": "추가 변형 f1_91_03_02_m3_f3f_u2_1_2_016", "f1_91_03_02_m3_f3f_u2_1_2_019": "추가 변형 f1_91_03_02_m3_f3f_u2_1_2_019", "f1_91_03_02_m3_f3f_u2_1_2_020": "추가 변형 f1_91_03_02_m3_f3f_u2_1_2_020", "f1_91_03_02_m3_f3f_u2_1_3_011": "추가 변형 f1_91_03_02_m3_f3f_u2_1_3_011", "f1_91_03_02_m3_f3g_u2_1_1_010": "추가 변형 f1_91_03_02_m3_f3g_u2_1_1_010", "f1_91_03_02_m3_f3g_u2_1_1_011": "추가 변형 f1_91_03_02_m3_f3g_u2_1_1_011", "f1_91_03_02_m3_f3g_u2_1_1_013": "추가 변형 f1_91_03_02_m3_f3g_u2_1_1_013", "f1_91_03_02_m3_f3g_u2_1_1_014": "추가 변형 f1_91_03_02_m3_f3g_u2_1_1_014", "f1_91_03_02_m3_f3g_u2_1_1_015": "추가 변형 f1_91_03_02_m3_f3g_u2_1_1_015", "f1_91_03_02_m3_f3g_u2_1_1_019": "추가 변형 f1_91_03_02_m3_f3g_u2_1_1_019", "f1_91_03_02_m3_f3g_u2_1_2_010": "추가 변형 f1_91_03_02_m3_f3g_u2_1_2_010", "f1_91_03_02_m3_f3g_u2_1_2_011": "추가 변형 f1_91_03_02_m3_f3g_u2_1_2_011", "f1_91_03_02_m3_f3g_u2_1_2_013": "추가 변형 f1_91_03_02_m3_f3g_u2_1_2_013", "f1_91_03_02_m3_f3g_u2_1_2_014": "추가 변형 f1_91_03_02_m3_f3g_u2_1_2_014", "f1_91_03_02_m3_f3g_u2_1_2_015": "추가 변형 f1_91_03_02_m3_f3g_u2_1_2_015", "f1_91_03_02_m3_f3g_u2_1_2_016": "추가 변형 f1_91_03_02_m3_f3g_u2_1_2_016", "f1_91_03_02_m3_f3g_u2_1_3_011": "추가 변형 f1_91_03_02_m3_f3g_u2_1_3_011", "f1_91_03_02_m3_f3g_u2_1_3_012": "추가 변형 f1_91_03_02_m3_f3g_u2_1_3_012", "f1_91_03_02_m3_f3g_u2_1_3_013": "추가 변형 f1_91_03_02_m3_f3g_u2_1_3_013", "f1_91_03_02_m3_f3g_u2_1_3_018": "추가 변형 f1_91_03_02_m3_f3g_u2_1_3_018", "f1_91_03_02_m3_f3g_u2_1_3_019": "추가 변형 f1_91_03_02_m3_f3g_u2_1_3_019", "f1_91_03_02_m3_f3h_u2_1_1_011": "추가 변형 f1_91_03_02_m3_f3h_u2_1_1_011", "f1_91_03_02_m3_f3h_u2_1_1_012": "추가 변형 f1_91_03_02_m3_f3h_u2_1_1_012", "f1_91_03_02_m3_f3h_u2_1_1_014": "추가 변형 f1_91_03_02_m3_f3h_u2_1_1_014", "f1_91_03_02_m3_f3h_u2_1_1_015": "추가 변형 f1_91_03_02_m3_f3h_u2_1_1_015", "f1_91_03_02_m3_f3h_u2_1_1_017": "추가 변형 f1_91_03_02_m3_f3h_u2_1_1_017", "f1_91_03_02_m3_f3h_u2_1_1_018": "추가 변형 f1_91_03_02_m3_f3h_u2_1_1_018", "f1_91_03_02_m3_f3h_u2_1_2_010": "추가 변형 f1_91_03_02_m3_f3h_u2_1_2_010", "f1_91_03_02_m3_f3h_u2_1_2_011": "추가 변형 f1_91_03_02_m3_f3h_u2_1_2_011", "f1_91_03_02_m3_f3h_u2_1_2_012": "추가 변형 f1_91_03_02_m3_f3h_u2_1_2_012", "f1_91_03_02_m3_f3h_u2_1_2_014": "추가 변형 f1_91_03_02_m3_f3h_u2_1_2_014", "f1_91_03_02_m3_f3h_u2_1_2_015": "추가 변형 f1_91_03_02_m3_f3h_u2_1_2_015", "f1_91_03_02_m3_f3h_u2_1_2_018": "추가 변형 f1_91_03_02_m3_f3h_u2_1_2_018", "f1_91_03_02_m3_f3h_u2_1_3_011": "추가 변형 f1_91_03_02_m3_f3h_u2_1_3_011", "f1_91_03_02_m3_f3h_u2_1_3_014": "추가 변형 f1_91_03_02_m3_f3h_u2_1_3_014", "f1_91_03_02_m3_f3h_u2_1_3_015": "추가 변형 f1_91_03_02_m3_f3h_u2_1_3_015", "f1_91_03_02_m3_f3h_u2_1_3_018": "추가 변형 f1_91_03_02_m3_f3h_u2_1_3_018", "f1_91_03_02_m3_f3i_u2_1_1_009": "추가 변형 f1_91_03_02_m3_f3i_u2_1_1_009", "f1_91_03_02_m3_f3i_u2_1_1_011": "추가 변형 f1_91_03_02_m3_f3i_u2_1_1_011", "f1_91_03_02_m3_f3i_u2_1_1_017": "추가 변형 f1_91_03_02_m3_f3i_u2_1_1_017", "f1_91_03_02_m3_f3i_u2_1_1_018": "추가 변형 f1_91_03_02_m3_f3i_u2_1_1_018", "f1_91_03_02_m3_f3i_u2_1_2_008": "추가 변형 f1_91_03_02_m3_f3i_u2_1_2_008", "f1_91_03_02_m3_f3i_u2_1_2_010": "추가 변형 f1_91_03_02_m3_f3i_u2_1_2_010", "f1_91_03_02_m3_f3i_u2_1_2_012": "추가 변형 f1_91_03_02_m3_f3i_u2_1_2_012", "f1_91_03_02_m3_f3i_u2_1_2_015": "추가 변형 f1_91_03_02_m3_f3i_u2_1_2_015", "f1_91_03_02_m3_f3i_u2_1_2_017": "추가 변형 f1_91_03_02_m3_f3i_u2_1_2_017", "f1_91_03_02_m3_f3i_u2_1_2_018": "추가 변형 f1_91_03_02_m3_f3i_u2_1_2_018", "f1_91_03_02_m3_f3i_u2_1_3_006": "추가 변형 f1_91_03_02_m3_f3i_u2_1_3_006", "f1_91_03_02_m3_f3i_u2_1_3_010": "추가 변형 f1_91_03_02_m3_f3i_u2_1_3_010", "f1_91_03_02_m3_f3i_u2_1_3_011": "추가 변형 f1_91_03_02_m3_f3i_u2_1_3_011", "f1_91_03_02_m3_f3i_u2_1_3_016": "추가 변형 f1_91_03_02_m3_f3i_u2_1_3_016", "f1_91_03_02_m3_f3i_u2_1_3_019": "추가 변형 f1_91_03_02_m3_f3i_u2_1_3_019", "f1_91_03_02_m3_f3j_u2_1_1_009": "추가 변형 f1_91_03_02_m3_f3j_u2_1_1_009", "f1_91_03_02_m3_f3j_u2_1_1_011": "추가 변형 f1_91_03_02_m3_f3j_u2_1_1_011", "f1_91_03_02_m3_f3j_u2_1_1_012": "추가 변형 f1_91_03_02_m3_f3j_u2_1_1_012", "f1_91_03_02_m3_f3j_u2_1_1_013": "추가 변형 f1_91_03_02_m3_f3j_u2_1_1_013", "f1_91_03_02_m3_f3j_u2_1_1_014": "추가 변형 f1_91_03_02_m3_f3j_u2_1_1_014", "f1_91_03_02_m3_f3j_u2_1_1_015": "추가 변형 f1_91_03_02_m3_f3j_u2_1_1_015", "f1_91_03_02_m3_f3j_u2_1_2_008": "추가 변형 f1_91_03_02_m3_f3j_u2_1_2_008", "f1_91_03_02_m3_f3j_u2_1_2_009": "추가 변형 f1_91_03_02_m3_f3j_u2_1_2_009", "f1_91_03_02_m3_f3j_u2_1_2_011": "추가 변형 f1_91_03_02_m3_f3j_u2_1_2_011", "f1_91_03_02_m3_f3j_u2_1_2_012": "추가 변형 f1_91_03_02_m3_f3j_u2_1_2_012", "f1_91_03_02_m3_f3j_u2_1_2_013": "추가 변형 f1_91_03_02_m3_f3j_u2_1_2_013", "f1_91_03_02_m3_f3j_u2_1_2_015": "추가 변형 f1_91_03_02_m3_f3j_u2_1_2_015", "f1_91_03_02_m3_f3j_u2_1_3_007": "추가 변형 f1_91_03_02_m3_f3j_u2_1_3_007", "f1_91_03_02_m3_f3j_u2_1_3_010": "추가 변형 f1_91_03_02_m3_f3j_u2_1_3_010", "f1_91_03_02_m3_f3j_u2_1_3_014": "추가 변형 f1_91_03_02_m3_f3j_u2_1_3_014", "f1_91_03_02_m3_f3j_u2_1_3_015": "추가 변형 f1_91_03_02_m3_f3j_u2_1_3_015", "f1_91_03_02_m3_f3j_u2_1_3_016": "추가 변형 f1_91_03_02_m3_f3j_u2_1_3_016"};
const __F1_IDS=["f1_91_03_02_m3_f3a_u2_1_1_012", "f1_91_03_02_m3_f3a_u2_1_1_013", "f1_91_03_02_m3_f3a_u2_1_1_014", "f1_91_03_02_m3_f3a_u2_1_1_015", "f1_91_03_02_m3_f3a_u2_1_1_016", "f1_91_03_02_m3_f3a_u2_1_1_017", "f1_91_03_02_m3_f3a_u2_1_2_012", "f1_91_03_02_m3_f3a_u2_1_2_013", "f1_91_03_02_m3_f3a_u2_1_2_015", "f1_91_03_02_m3_f3a_u2_1_2_016", "f1_91_03_02_m3_f3a_u2_1_2_017", "f1_91_03_02_m3_f3a_u2_1_3_012", "f1_91_03_02_m3_f3a_u2_1_3_013", "f1_91_03_02_m3_f3a_u2_1_3_014", "f1_91_03_02_m3_f3a_u2_1_3_016", "f1_91_03_02_m3_f3a_u2_1_3_017", "f1_91_03_02_m3_f3a_u2_1_3_020", "f1_91_03_02_m3_f3b_u2_1_1_009", "f1_91_03_02_m3_f3b_u2_1_1_010", "f1_91_03_02_m3_f3b_u2_1_1_017", "f1_91_03_02_m3_f3b_u2_1_1_018", "f1_91_03_02_m3_f3b_u2_1_1_019", "f1_91_03_02_m3_f3b_u2_1_2_009", "f1_91_03_02_m3_f3b_u2_1_2_011", "f1_91_03_02_m3_f3b_u2_1_2_012", "f1_91_03_02_m3_f3b_u2_1_2_013", "f1_91_03_02_m3_f3b_u2_1_2_014", "f1_91_03_02_m3_f3b_u2_1_2_015", "f1_91_03_02_m3_f3b_u2_1_2_018", "f1_91_03_02_m3_f3b_u2_1_3_009", "f1_91_03_02_m3_f3b_u2_1_3_010", "f1_91_03_02_m3_f3b_u2_1_3_012", "f1_91_03_02_m3_f3b_u2_1_3_014", "f1_91_03_02_m3_f3c_u2_1_1_010", "f1_91_03_02_m3_f3c_u2_1_1_011", "f1_91_03_02_m3_f3c_u2_1_1_012", "f1_91_03_02_m3_f3c_u2_1_1_013", "f1_91_03_02_m3_f3c_u2_1_1_014", "f1_91_03_02_m3_f3c_u2_1_1_015", "f1_91_03_02_m3_f3c_u2_1_1_016", "f1_91_03_02_m3_f3c_u2_1_2_010", "f1_91_03_02_m3_f3c_u2_1_2_011", "f1_91_03_02_m3_f3c_u2_1_2_012", "f1_91_03_02_m3_f3c_u2_1_2_014", "f1_91_03_02_m3_f3c_u2_1_2_015", "f1_91_03_02_m3_f3c_u2_1_3_010", "f1_91_03_02_m3_f3c_u2_1_3_011", "f1_91_03_02_m3_f3c_u2_1_3_013", "f1_91_03_02_m3_f3c_u2_1_3_014", "f1_91_03_02_m3_f3c_u2_1_3_015", "f1_91_03_02_m3_f3d_u2_1_1_011", "f1_91_03_02_m3_f3d_u2_1_1_012", "f1_91_03_02_m3_f3d_u2_1_1_013", "f1_91_03_02_m3_f3d_u2_1_1_014", "f1_91_03_02_m3_f3d_u2_1_1_015", "f1_91_03_02_m3_f3d_u2_1_1_016", "f1_91_03_02_m3_f3d_u2_1_1_017", "f1_91_03_02_m3_f3d_u2_1_1_018", "f1_91_03_02_m3_f3d_u2_1_1_020", "f1_91_03_02_m3_f3d_u2_1_2_011", "f1_91_03_02_m3_f3d_u2_1_2_012", "f1_91_03_02_m3_f3d_u2_1_2_013", "f1_91_03_02_m3_f3d_u2_1_2_014", "f1_91_03_02_m3_f3d_u2_1_2_015", "f1_91_03_02_m3_f3d_u2_1_2_016", "f1_91_03_02_m3_f3d_u2_1_2_017", "f1_91_03_02_m3_f3d_u2_1_2_018", "f1_91_03_02_m3_f3d_u2_1_2_020", "f1_91_03_02_m3_f3d_u2_1_3_012", "f1_91_03_02_m3_f3d_u2_1_3_014", "f1_91_03_02_m3_f3d_u2_1_3_015", "f1_91_03_02_m3_f3d_u2_1_3_016", "f1_91_03_02_m3_f3d_u2_1_3_017", "f1_91_03_02_m3_f3e_u2_1_1_007", "f1_91_03_02_m3_f3e_u2_1_1_012", "f1_91_03_02_m3_f3e_u2_1_1_014", "f1_91_03_02_m3_f3e_u2_1_1_016", "f1_91_03_02_m3_f3e_u2_1_1_018", "f1_91_03_02_m3_f3e_u2_1_2_012", "f1_91_03_02_m3_f3e_u2_1_2_013", "f1_91_03_02_m3_f3e_u2_1_2_015", "f1_91_03_02_m3_f3e_u2_1_3_010", "f1_91_03_02_m3_f3e_u2_1_3_014", "f1_91_03_02_m3_f3e_u2_1_3_016", "f1_91_03_02_m3_f3e_u2_1_3_018", "f1_91_03_02_m3_f3f_u2_1_1_009", "f1_91_03_02_m3_f3f_u2_1_1_010", "f1_91_03_02_m3_f3f_u2_1_1_011", "f1_91_03_02_m3_f3f_u2_1_1_012", "f1_91_03_02_m3_f3f_u2_1_1_013", "f1_91_03_02_m3_f3f_u2_1_1_016", "f1_91_03_02_m3_f3f_u2_1_2_010", "f1_91_03_02_m3_f3f_u2_1_2_011", "f1_91_03_02_m3_f3f_u2_1_2_013", "f1_91_03_02_m3_f3f_u2_1_2_014", "f1_91_03_02_m3_f3f_u2_1_2_015", "f1_91_03_02_m3_f3f_u2_1_2_016", "f1_91_03_02_m3_f3f_u2_1_2_019", "f1_91_03_02_m3_f3f_u2_1_2_020", "f1_91_03_02_m3_f3f_u2_1_3_011", "f1_91_03_02_m3_f3g_u2_1_1_010", "f1_91_03_02_m3_f3g_u2_1_1_011", "f1_91_03_02_m3_f3g_u2_1_1_013", "f1_91_03_02_m3_f3g_u2_1_1_014", "f1_91_03_02_m3_f3g_u2_1_1_015", "f1_91_03_02_m3_f3g_u2_1_1_019", "f1_91_03_02_m3_f3g_u2_1_2_010", "f1_91_03_02_m3_f3g_u2_1_2_011", "f1_91_03_02_m3_f3g_u2_1_2_013", "f1_91_03_02_m3_f3g_u2_1_2_014", "f1_91_03_02_m3_f3g_u2_1_2_015", "f1_91_03_02_m3_f3g_u2_1_2_016", "f1_91_03_02_m3_f3g_u2_1_3_011", "f1_91_03_02_m3_f3g_u2_1_3_012", "f1_91_03_02_m3_f3g_u2_1_3_013", "f1_91_03_02_m3_f3g_u2_1_3_018", "f1_91_03_02_m3_f3g_u2_1_3_019", "f1_91_03_02_m3_f3h_u2_1_1_011", "f1_91_03_02_m3_f3h_u2_1_1_012", "f1_91_03_02_m3_f3h_u2_1_1_014", "f1_91_03_02_m3_f3h_u2_1_1_015", "f1_91_03_02_m3_f3h_u2_1_1_017", "f1_91_03_02_m3_f3h_u2_1_1_018", "f1_91_03_02_m3_f3h_u2_1_2_010", "f1_91_03_02_m3_f3h_u2_1_2_011", "f1_91_03_02_m3_f3h_u2_1_2_012", "f1_91_03_02_m3_f3h_u2_1_2_014", "f1_91_03_02_m3_f3h_u2_1_2_015", "f1_91_03_02_m3_f3h_u2_1_2_018", "f1_91_03_02_m3_f3h_u2_1_3_011", "f1_91_03_02_m3_f3h_u2_1_3_014", "f1_91_03_02_m3_f3h_u2_1_3_015", "f1_91_03_02_m3_f3h_u2_1_3_018", "f1_91_03_02_m3_f3i_u2_1_1_009", "f1_91_03_02_m3_f3i_u2_1_1_011", "f1_91_03_02_m3_f3i_u2_1_1_017", "f1_91_03_02_m3_f3i_u2_1_1_018", "f1_91_03_02_m3_f3i_u2_1_2_008", "f1_91_03_02_m3_f3i_u2_1_2_010", "f1_91_03_02_m3_f3i_u2_1_2_012", "f1_91_03_02_m3_f3i_u2_1_2_015", "f1_91_03_02_m3_f3i_u2_1_2_017", "f1_91_03_02_m3_f3i_u2_1_2_018", "f1_91_03_02_m3_f3i_u2_1_3_006", "f1_91_03_02_m3_f3i_u2_1_3_010", "f1_91_03_02_m3_f3i_u2_1_3_011", "f1_91_03_02_m3_f3i_u2_1_3_016", "f1_91_03_02_m3_f3i_u2_1_3_019", "f1_91_03_02_m3_f3j_u2_1_1_009", "f1_91_03_02_m3_f3j_u2_1_1_011", "f1_91_03_02_m3_f3j_u2_1_1_012", "f1_91_03_02_m3_f3j_u2_1_1_013", "f1_91_03_02_m3_f3j_u2_1_1_014", "f1_91_03_02_m3_f3j_u2_1_1_015", "f1_91_03_02_m3_f3j_u2_1_2_008", "f1_91_03_02_m3_f3j_u2_1_2_009", "f1_91_03_02_m3_f3j_u2_1_2_011", "f1_91_03_02_m3_f3j_u2_1_2_012", "f1_91_03_02_m3_f3j_u2_1_2_013", "f1_91_03_02_m3_f3j_u2_1_2_015", "f1_91_03_02_m3_f3j_u2_1_3_007", "f1_91_03_02_m3_f3j_u2_1_3_010", "f1_91_03_02_m3_f3j_u2_1_3_014", "f1_91_03_02_m3_f3j_u2_1_3_015", "f1_91_03_02_m3_f3j_u2_1_3_016"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m3_factor",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);const r=type.gen(H.rng(seed>>>0));if(r){const fix=(s)=>typeof s!=="string"?s:s.replace(/(?<![0-9])1([a-z])(?=[^a-zA-Z0-9]|$)/g,"$1");for(const k of ["stem","question","solution","explanation"])if(typeof r[k]==="string")r[k]=fix(r[k]);if(Array.isArray(r.choices))r.choices=r.choices.map(fix);}return r;}});
})();

})(R,H);
})(REGISTER,H);

/* TASK_F9_ATTACH_BEGIN */
(()=>{const P="middle_code_987dbeb0858796a94319",A=window.TASK_CODE_PARTS&&window.TASK_CODE_PARTS[P];if(!A)throw Error('middle shared code not loaded: '+P);try{new Function('REGISTER',A.join(''))(REGISTER);}finally{delete window.TASK_CODE_PARTS[P];}})();
/* TASK_F9_ATTACH_END */
// ==BLOCK C2-start==
// dynamic class adapter
(function(REGISTER){
  const __source=(window.__FC2_HELPERS||Object.create(null))["e80de24801c756ff647018241c37e3cbc7e1732566a1f0cb53442ae5568430f6"];if(typeof __source!=="string")throw Error("shared helper missing");
  const __entries = {"fc2_621":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const k2 = k * k;\n  const stem = `다음 중 $${k2}a-a^{3}$의 인수가 아닌 것을 고르시오.`;\n  const mc = makeChoices(`$-a^{2}$`, [`$-a$`, `$a$`, `$a+${k}$`, `$-a+${k}$`, `$a-${k}$`]);\n  const solution = `$${k2}a-a^{3}=a(${k2}-a^{2})=a(${k}+a)(${k}-a)$이므로 인수가 아닌 것은 $-a^{2}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_622":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(1, 5), q = randInt(p + 1, 7);\n  const bCoef = p + q, cCoef = p * q;\n  const ans = 2 + bCoef;\n  const stem = `$x^{2}+${bCoef}x+${cCoef}$가 $x$의 계수가 $1$인 두 일차식의 곱으로 인수분해될 때, 두 일차식의 합을 $ax+b$라고 하자. 이때 $a+b$의 값을 구하시오.`;\n  const solution = `$x^{2}+${bCoef}x+${cCoef}=(x+${p})(x+${q})$이므로 두 일차식의 합은 $(x+${p})+(x+${q})=2x+${bCoef}$이다.\\n따라서 $a=2$, $b=${bCoef}$이므로 $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_623":"return (function() {\n  const _l_res = (function() {\n  const b = randInt(2, 4), a = randInt(2, 5), c = pick([3, 5, 7]);\n                                                 \n  const mid = c - a * b;\n  const cons = a * c;\n  const midStr = mid === 0 ? '' : (mid === 1 ? '+x' : (mid === -1 ? '-x' : (mid > 0 ? `+${mid}x` : `${mid}x`)));\n  const ans = a + b;\n  const stem = `$${b}x^{2}${midStr}-${cons}$을 인수분해하면 $(x-a)(bx+${c})$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  const solution = `$${b}x^{2}${midStr}-${cons}=(x-${a})(${b}x+${c})$이므로 $a=${a}$, $b=${b}$이다.\\n따라서 $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_624":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4);\n  const k2 = k * k;\n  const stem = `다음 $<$보기$>$의 다항식 중 $x-${k}$을 인수로 가지는 것을 모두 고른 것을 고르시오.\\n$<$보기$>$ ㄱ. $x^{2}+${k}x$ ㄴ. $x^{2}+x-${k*(k+1)}$ ㄷ. $2x^{2}-${2*k-1}x-${k}$ ㄹ. $x^{2}-${k2}$`;\n  const mc = makeChoices('ㄴ, ㄷ, ㄹ', ['ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ', 'ㄷ, ㄹ']);\n  const solution = `ㄱ. $x(x+${k})$\\nㄴ. $(x-${k})(x+${k+1})$\\nㄷ. $(x-${k})(2x+1)$\\nㄹ. $(x-${k})(x+${k})$\\n따라서 $x-${k}$을 인수로 가지는 것은 ㄴ, ㄷ, ㄹ이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_625":"return (function() {\n  const _l_res = (function() {\n  const n = pick([3, 5, 7, 9]);\n  const n2 = n * n;\n  const stem = `$x^{2}+\\\\square xy+\\\\dfrac{${n2}}{4}y^{2}$이 완전제곱식이 되도록 $\\\\square$ 안에 들어갈 수 있는 양수를 구하시오.`;\n  const solution = `$\\\\left(x+\\\\dfrac{${n}}{2}y\\\\right)^{2}=x^{2}+${n}xy+\\\\dfrac{${n2}}{4}y^{2}$이므로 $\\\\square$ 안에 들어갈 수 있는 양수는 $${n}$이다.`;\n  return { stem, choices: [], answer: String(n), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_626":"return (function() {\n  const _l_res = (function() {\n  const k = pick([20, 30, 40, 50]);\n  const a = randInt(35, 65), b = a - 1;\n  const ans = k * (a + b) * (a - b);\n  const stem = `인수분해 공식을 이용하여 $${k}\\\\times ${a}^{2}-${k}\\\\times ${b}^{2}$의 값을 구하시오.`;\n  const solution = `$${k}(${a}^{2}-${b}^{2})=${k}(${a}+${b})(${a}-${b})=${k}\\\\times ${a+b}\\\\times 1=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_627":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 6), q = p + randInt(1, 3) * 2;\n  const avg = (p - q) / 2;\n  const avgStr = avg === 0 ? '' : (avg > 0 ? `+${avg}` : `${avg}`);\n  const correct = `$2(a-b)(x${avgStr})$`;\n  const dist = [\n    `$(a-b)(x${avgStr})$`,\n    `$2(a+b)(x${avgStr})$`,\n    `$(a-b)(2x+${p+q})$`,\n    `$2(a-b)(x${avg === 0 ? '+1' : (avg > 0 ? `-${avg}` : `+${-avg}`)})$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `$(a-b)(x+${p})+(a-b)(x-${q})$를 인수분해한 것을 고르시오.`;\n  const solution = `공통인수 $(a-b)$로 묶으면 $(a-b)(x+${p}+x-${q})=(a-b)(2x${2*avg >= 0 ? `+${2*avg}` : `${2*avg}`})=2(a-b)(x${avgStr})$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_628":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), k = randInt(2, 5);\n  const c = a * k * k;\n  const correct = `$${a}(x-${k})(x+${k})$`;\n  const dist = [\n    `$${a}(x-${k})^{2}$`,\n    `$${a}(x+${k})^{2}$`,\n    `$${a}(x-${k})(x+${k*k})$`,\n    `$${a}(x-${k*k})(x+${k*k})$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `$${a}x^{2}-${c}$을 인수분해한 것을 고르시오.`;\n  const solution = `$${a}x^{2}-${c}=${a}(x^{2}-${k*k})=${a}(x-${k})(x+${k})$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_629":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4), b = randInt(2, 5);\n  const items = [\n    { txt: `$${3*a}xy-${3*b}x=3x(${a}y-${b})$`, ok: true },\n    { txt: `$-${a}x-${a*b}y=-${a}(x-${b}y)$`, ok: false },\n    { txt: `$${a}x^{2}y-${2*a}x=${a}x(xy-2)$`, ok: true },\n    { txt: `$-2x^{2}+${2*b}x=-2x(x-${b})$`, ok: true },\n    { txt: `$${a}x^{2}y+${a*b}xy=${a}xy(xy+${b}xy)$`, ok: false }\n  ];\n  const picked = shuffle(items);\n  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];\n  const wrongCnt = picked.filter(p => !p.ok).length;\n  const stem = `다음 $<$보기$>$ 중 인수분해가 옳지 않은 것의 개수를 구하시오.\\n$<$보기$>$ ` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');\n  const badMarks = picked.map((p, i) => !p.ok ? marks[i] : null).filter(Boolean).join(', ');\n  const solution = `인수분해가 옳지 않은 것은 ${badMarks}로 모두 $${wrongCnt}$개이다.`;\n  return { stem, choices: [], answer: String(wrongCnt), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_630":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(3, 7), c = m * m;\n  const d = pick([-3, -1, 1, 3, 5]);\n                                             \n  const ans = -d;\n  const dStr = d > 0 ? `+${d}` : `${d}`;\n  const stem = `$x^{2}+(2k${dStr})x+${c}$가 완전제곱식이 되기 위한 상수 $k$의 값의 합을 구하시오.`;\n  const solution = `완전제곱식이 되려면 $2k${dStr}=\\\\pm ${2*m}$이어야 하므로 두 $k$의 값은 $\\\\dfrac{${2*m}-${d}}{2}$와 $\\\\dfrac{-${2*m}-${d}}{2}$이다.\\n따라서 두 값의 합은 $-${d}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_631":"return (function() {\n  const _l_res = (function() {\n  const b = randInt(15, 35), a = 100 - b;\n  const ans = (a + b) * (a - b);\n  const stem = `인수분해 공식을 이용하여 $${a}^{2}-${b}^{2}$의 값을 구하시오.`;\n  const solution = `$${a}^{2}-${b}^{2}=(${a}+${b})(${a}-${b})=100\\\\times ${a-b}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_632":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), b = randInt(3, 8);\n  const correct = `$-${a}x^{2}-${a*b}x=-${a}x(x+${b})$`;\n  const dist = [\n    `$${a}t^{2}-t=${a}t(t-1)$`,\n    `$${a}x^{2}-${a*b}x=${a}(x^{2}-${b}x)$`,\n    `$${2*a}mx-${a}my=m(${2*a}x-${a}y)$`,\n    `$${b}x^{2}y-${a}xy+y=y(${b}x^{2}-${a}x)$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 공통인수로 묶어 인수분해한 것으로 옳은 것을 고르시오.`;\n  const solution = `$-${a}x^{2}-${a*b}x$의 공통인수는 $-${a}x$이므로 $-${a}x(x+${b})$로 인수분해된다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_633":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(5, 9), b = randInt(2, p - 1);\n  const mid = p - b, a = p * b;\n  const ans = a + b;\n  const stem = `$x^{2}+${mid}x-a$를 인수분해한 식이 $(x+${p})(x-b)$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`;\n  const mc = makeChoices(`$${ans}$`, [`$${ans - 6}$`, `$${ans - 2}$`, `$${ans + 2}$`, `$${ans + 4}$`]);\n  const solution = `$(x+${p})(x-b)=x^{2}+(${p}-b)x-${p}b$이므로 $${p}-b=${mid}$에서 $b=${b}$이고, $a=${p}b=${a}$이다.\\n따라서 $a+b=${ans}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_634":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4), b = randInt(3, 6), p = randInt(2, 4), q = randInt(1, 3);\n  const k = a * q - b * p;\n  const stem = `다항식 $${a*b}x^{2}+kx-${p*q}$을 인수분해하면 $(${a}x-${p})(${b}x+${q})$일 때, 상수 $k$의 값을 고르시오.`;\n  const mc = makeChoices(`$${k}$`, [`$${k - 4}$`, `$${k - 2}$`, `$${k + 2}$`, `$${k + 4}$`]);\n  const solution = `$(${a}x-${p})(${b}x+${q})=${a*b}x^{2}+(${a*q}-${b*p})x-${p*q}$이므로 $k=${k}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_635":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(3, 7), c = m * m;\n  const d = randInt(2, 6) * 2;\n  const ans = -d;\n  const stem = `다음 식이 완전제곱식이 되기 위한 상수 $k$의 값을 모두 더한 값을 구하시오.\\n$x^{2}+(2k+${d})x+${c}$`;\n  const solution = `$2k+${d}=\\\\pm ${2*m}$이므로 $k=${m-d/2}$ 또는 $k=${-m-d/2}$이다.\\n따라서 모든 $k$의 값의 합은 $${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_636":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4), b = a + randInt(3, 5);                                       \n  const sum = b - a, prod = a * b;\n                                                                                \n  const p = 1, q = prod;\n  const r = 1, s = sum - 1;\n  const correct = `$(x-${a})(x+${b})$`;\n  const dist = [\n    `$(x+${a})(x-${b})$`,\n    `$(x-${p})(x+${q})$`,\n    `$(x-${a+1})(x+${b+1})$`,\n    `$(x+${a})(x+${b})$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `하은이와 도윤이는 어떤 이차식을 인수분해하였다. 하은이는 $x$의 계수를 잘못 보아 $(x-${p})(x+${q})$로, 도윤이는 상수항을 잘못 보아 $(x+${r})(x+${s})$으로 인수분해하였다. 처음에 주어진 이차식을 바르게 인수분해한 것을 고르시오.`;\n  const solution = `하은이는 상수항 $-${prod}$를 바르게 보았고, 도윤이는 $x$의 계수 $${sum}$를 바르게 보았다.\\n처음 이차식은 $x^{2}+${sum}x-${prod}=(x-${a})(x+${b})$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_637":"return (function() {\n  const _l_res = (function() {\n  const r2 = pick([1.5, 2.5, 3.5, 4.5]);\n  const r1 = r2 + pick([10, 20, 30]);\n  const ans = (r1 + r2) * (r1 - r2);\n  const stem = `다음 그림과 같이 반지름의 길이가 $${r1}\\\\,\\\\mathrm{m}$인 원 모양의 잔디 광장에 반지름의 길이가 $${r2}\\\\,\\\\mathrm{m}$인 원 모양의 분수대가 있다. 인수분해를 이용하여 분수대를 제외한 잔디 광장의 넓이를 구하였더니 $a\\\\pi\\\\,\\\\mathrm{m}^{2}$이었다. 이때 $a$의 값을 구하시오.`;\n  const solution = `넓이는 $\\\\pi(${r1}^{2}-${r2}^{2})=\\\\pi(${r1}+${r2})(${r1}-${r2})=${r1+r2}\\\\times ${r1-r2}\\\\pi=${ans}\\\\pi$이다.\\n따라서 $a=${ans}$이다.`;\n  const rSmall = Math.max(12, Math.round(110 * r2 / r1));\n  const body = `<circle cx=\"145\" cy=\"135\" r=\"110\" fill=\"#b9d98a\" stroke=\"#4d7a2a\" stroke-width=\"1.6\"/>`\n    + `<circle cx=\"95\" cy=\"90\" r=\"${rSmall}\" fill=\"#cfe6f5\" stroke=\"#475569\" stroke-width=\"1.3\"/>`\n    + PT.dot(145, 135, 3) + PT.dot(95, 90, 2.5)\n    + PT.line(145, 135, 255, 135, { sw: 1.2, dash: '3,2' })\n    + PT.line(95, 90, 95 + rSmall, 90, { sw: 1.2 })\n    + PT.text(200, 123, `${r1} m`, { fs: 12 })\n    + PT.text(95 + rSmall / 2, 74, `${r2} m`, { fs: 11 });\n  const figure = PT.svg(290, 265, body);\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_638":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 6), b = randInt(1, 4);\n  const correct = `$${a*a}x^{2}-${2*a*b}x+${b*b}$`;\n  const dist = [\n    `$x^{2}+${2*a}x-${a*a}$`,\n    `$3x^{2}+30x+70$`,\n    `$${a*a}x^{2}-${(b+2)*(b+2)}$`,\n    `$${(a+1)*(a+1)}x^{2}-2xy+${b*b}y^{2}$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 완전제곱식으로 나타낼 수 있는 것을 고르시오.`;\n  const solution = `$${a*a}x^{2}-${2*a*b}x+${b*b}=(${a}x-${b})^{2}$으로 완전제곱식이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_639":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(1, 3) * 2 + 1;                                                         \n  const p = randInt(3, 8), q = randInt(1, p - 2);\n                                                                                                                                             \n  const diff = p - q;\n  const q2 = (diff % 2 === 0) ? q : q + 1;\n  const k = (p - q2) / 2;\n  const ans = k * k + p * q2;\n  const stem = `$(2x-${p})(2x+${q2})+a$가 완전제곱식이 되기 위한 정수 $a$의 값을 구하시오.`;\n  const solution = `$(2x-${p})(2x+${q2})+a=4x^{2}-${4*k}x-${p*q2}+a$이므로 완전제곱식 $(2x-${k})^{2}=4x^{2}-${4*k}x+${k*k}$과 같아지려면 $-${p*q2}+a=${k*k}$, 즉 $a=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_640":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5);\n  const correct = `$x-${a}+${a}x-x^{2}=(x-${a})(x-1)$`;\n  const dist = [\n    `$mx^{2}-my^{2}=m(x+y)(x-y)$`,\n    `$a^{2}+2a-15=(a+5)(a-3)$`,\n    `$2x^{2}-5x-3=(2x+1)(x-3)$`,\n    `$x^{2}y-xy-x=x(xy-y-1)$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 인수분해한 것이 옳지 않은 것을 고르시오.`;\n  const solution = `$x-${a}+${a}x-x^{2}=(x-${a})-x(x-${a})=(x-${a})(1-x)=-(x-${a})(x-1)$이므로 부호가 잘못되었다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_641":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4);                       \n  const m = randInt(2, 4);                                                       \n  const a = k * k + m * k;\n  const c = 3 * k;                                                      \n  const b = 3 * k + 3;\n  const ans = a + b;\n  const stem = `두 다항식 $x^{2}-${m}x-a$, $3x^{2}+bx+${c}$에 공통으로 들어 있는 인수가 $x+${k}$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  const solution = `두 식에 $x=-${k}$을 대입하면 모두 $0$이 되어야 하므로 $${k*k}+${m*k}-a=0$에서 $a=${a}$, $${3*k*k}-${k}b+${c}=0$에서 $b=${b}$이다.\\n따라서 $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_642":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(1010, 1025);\n  const stem = `인수분해 공식을 이용하여 $\\\\dfrac{${n}^{2}-${n}\\\\times ${n+1}-2}{${n+2}}$을 계산한 값을 고르시오.`;\n  const mc = makeChoices('$-1$', [`$\\\\dfrac{${n}}{${n+2}}$`, `$\\\\dfrac{${n+1}}{${n+2}}$`, `$1$`, `$${n+2}$`]);\n  const solution = `분자는 $${n}(${n}-${n+1})-2=-${n}-2=-(${n+2})$이므로 구하는 값은 $\\\\dfrac{-(${n+2})}{${n+2}}=-1$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_643":"return (function() {\n  const values = [2, 3, 4, 5];\n  const a = values[Math.floor(Math.random() * values.length)];\n  const otherValues = values.filter(value => value !== a);\n  const b = otherValues[Math.floor(Math.random() * otherValues.length)];\n\n  const items = [\n    { label: 'ㄱ', constant: b, text: `x+${b}` },\n    { label: 'ㄴ', constant: -b, text: `x-${b}` },\n    { label: 'ㄷ', constant: -a, text: `x-${a}` },\n    { label: 'ㄹ', constant: a, text: `x+${a}` }\n  ];\n  const correct = items\n    .filter(item => item.constant === a || item.constant === -b)\n    .map(item => item.label)\n    .join(', ');\n\n  const choices = [correct, 'ㄱ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄷ, ㄹ'];\n  for (let i = choices.length - 1; i > 0; i--) {\n    const j = Math.floor(Math.random() * (i + 1));\n    [choices[i], choices[j]] = [choices[j], choices[i]];\n  }\n\n  return {\n    stem: `다음 $<$보기$>$ 중에서 다항식 $(x+${a})(x-${b})$의 인수인 것을 모두 짝지은 것을 고르시오.\\n$<$보기$>$ ${items.map(item => `${item.label}. $${item.text}$`).join(' ')}`,\n    choices,\n    answer: ['①', '②', '③', '④', '⑤'][choices.indexOf(correct)],\n    solution: `$(x+${a})(x-${b})$의 일차인수는 $x+${a}$(ㄹ)와 $x-${b}$(ㄴ)이다. 따라서 정답은 ${correct}이다.`\n  };\n})();","fc2_644":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4), b = randInt(3, 6), d = randInt(1, 5);\n  const ans = -2 * d;                             \n  const stem = `다항식 $${a*a}x^{2}+(k+${d})xy+${b*b}y^{2}$이 완전제곱식이 되도록 하는 모든 상수 $k$의 값의 합을 구하시오.`;\n  const solution = `완전제곱식이 되려면 $k+${d}=\\\\pm ${2*a*b}$이어야 하므로 $k=${2*a*b-d}$ 또는 $k=${-2*a*b-d}$이다.\\n따라서 모든 상수 $k$의 값의 합은 $${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_645":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4), k2 = k * k, k4 = k2 * k2;\n  const stem = `다음 중 $x^{8}-${k4}$의 인수가 아닌 것을 고르시오.`;\n  const mc = makeChoices(`$x^{2}-${k2}$`, [`$x^{4}-${k2}$`, `$x^{4}+${k2}$`, `$x^{2}+${k}$`, `$x^{2}-${k}$`]);\n  const solution = `$x^{8}-${k4}=(x^{4}+${k2})(x^{4}-${k2})=(x^{4}+${k2})(x^{2}+${k})(x^{2}-${k})$이므로 $x^{2}-${k2}$은 인수가 아니다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_646":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(5, 10), q = randInt(1, p - 1);\n  const ans = p - q, prod = p * q;\n  const stem = `다항식 $x^{2}+ax-${prod}$을 인수분해하였더니 인수가 $x+${p}$, $x-${q}$이었다. 상수 $a$의 값을 구하시오.`;\n  const solution = `$(x+${p})(x-${q})=x^{2}+(${p}-${q})x-${prod}$이므로 $a=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_647":"return (function() {\n  const _l_res = (function() {\n  const b = pick([3, 4]), a = -pick([3, 5, 7]), c = randInt(3, 7);\n                                                 \n  const A = 2 * b, B = 2 * c + a * b, C = a * c;\n  const ans = a + b + c;\n  const BStr = B >= 0 ? `+${B}x` : `${B}x`;\n  const stem = `다항식 $${A}x^{2}${BStr}${C}$가 $(2x+a)(bx+c)$로 인수분해될 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오.`;\n  const solution = `$${A}x^{2}${BStr}${C}=(2x${a})(${b}x+${c})$이므로 $a=${a}$, $b=${b}$, $c=${c}$이다.\\n따라서 $a+b+c=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_648":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const correct = `$x-${k}y$`;\n  const dist = [`$x+y$`, `$x-y$`, `$xy$`, `$x(x+${k}y)$`];\n  const mc = makeChoices(correct, dist);\n  const stem = `두 다항식 $x^{2}-${k+1}xy+${k}y^{2}$, $x^{2}y-${k}xy^{2}$에 공통으로 들어 있는 인수를 고르시오.`;\n  const solution = `$x^{2}-${k+1}xy+${k}y^{2}=(x-y)(x-${k}y)$, $x^{2}y-${k}xy^{2}=xy(x-${k}y)$이므로 공통인수는 $x-${k}y$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_649":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(52, 85), k = randInt(2, 5);\n  const A = n + k;\n  const x = pick([6.3, 7.3, 8.3]), y = 10 - x;\n  const B = Math.round((x + y) * (x - y) * 10) / 10;\n  const ans = A + B;\n  const stem = `인수분해 공식을 이용하여 $A=\\\\sqrt{${n}^{2}+${2*k}\\\\times ${n}+${k}^{2}}$, $B=${x}^{2}-${y.toFixed(1)}^{2}$의 값을 구할 때, $A+B$의 값을 구하시오.`;\n  const solution = `$A=\\\\sqrt{(${n}+${k})^{2}}=${A}$이고, $B=(${x}+${y.toFixed(1)})(${x}-${y.toFixed(1)})=10\\\\times ${(x-y).toFixed(1)}=${B}$이다.\\n따라서 $A+B=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_650":"return (function() {\n  const _l_res = (function() {\n  const prod = pick([18, 24, 30]);\n                      \n  const pairs = [];\n  for (let a = 1; a <= 5; a++) {\n    if (prod % a === 0) {\n      const b = prod / a;\n      if (b >= 6 && b <= 10) pairs.push(a + b);\n    }\n  }\n  pairs.sort((x, y) => x - y);\n  const correct = pairs.map(v => `$${v}$`).join(', ');\n  const dist = [\n    `$${pairs[0] - 2}$, $${pairs[1] - 2}$`,\n    `$${pairs[0] - 1}$, $${pairs[1] - 1}$`,\n    `$${pairs[0] + 1}$, $${pairs[1] + 1}$`,\n    `$${pairs[0] + 2}$, $${pairs[1] + 2}$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 그림과 같이 $A$ 주머니에는 $1$, $2$, $3$, $4$, $5$의 숫자가 하나씩 적혀 있는 $5$개의 공이 들어 있고, $B$ 주머니에는 $6$, $7$, $8$, $9$, $10$의 숫자가 하나씩 적혀 있는 $5$개의 공이 들어 있다. 각 주머니에서 공을 한 개씩 꺼낼 때, $A$ 주머니에서 꺼낸 공에 적혀 있는 수를 $a$, $B$ 주머니에서 꺼낸 공에 적혀 있는 수를 $b$라고 하자. 다항식 $x^{2}+cx+${prod}$이 $(x+a)(x+b)$로 인수분해되도록 하는 상수 $c$의 값을 모두 나열한 것을 고르시오.`;\n  const solution = `$ab=${prod}$이고 $a\\\\in\\\\{1,2,3,4,5\\\\}$, $b\\\\in\\\\{6,7,8,9,10\\\\}$이므로 가능한 $(a,b)$에 따른 $c=a+b$의 값은 ${correct}이다.`;\n  const pos = [[55,82],[95,78],[135,84],[75,112],[115,112]];\n  let body = `<ellipse cx=\"95\" cy=\"95\" rx=\"75\" ry=\"48\" fill=\"#f8dde6\" stroke=\"#111\" stroke-width=\"1.2\"/>`\n    + `<ellipse cx=\"285\" cy=\"95\" rx=\"75\" ry=\"48\" fill=\"#dbeafe\" stroke=\"#111\" stroke-width=\"1.2\"/>`\n    + PT.text(95, 24, 'A 주머니', { fs: 14 }) + PT.text(285, 24, 'B 주머니', { fs: 14 });\n  for (let i = 0; i < 5; i++) {\n    body += `<circle cx=\"${pos[i][0]}\" cy=\"${pos[i][1]}\" r=\"12\" fill=\"#fff\" stroke=\"#333\"/>` + PT.text(pos[i][0], pos[i][1], String(i + 1), { fs: 12 });\n    body += `<circle cx=\"${pos[i][0] + 190}\" cy=\"${pos[i][1]}\" r=\"12\" fill=\"#fff\" stroke=\"#333\"/>` + PT.text(pos[i][0] + 190, pos[i][1], String(i + 6), { fs: 12 });\n  }\n  const figure = PT.svg(380, 160, body);\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_651":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = p + 1;\n  const correct = `$a^{2}-${q-p}ab-${p*q}b^{2}=(a+${p}b)(a-${q}b)$`;\n  const dist = [\n    `$a^{2}+16a+36=(a+6)^{2}$`,\n    `$9x^{2}-4y^{2}=(3x+2)(3x-2)$`,\n    `$6x^{2}-x-2=(2x-1)(3x+2)$`,\n    `$4x^{2}+8x-21=(x-3)(4x+7)$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 인수분해를 바르게 한 것을 고르시오.`;\n  const solution = `곱이 $-${p*q}b^{2}$, 합이 $-${q-p}b$인 두 식은 $${p}b$, $-${q}b$이므로 $(a+${p}b)(a-${q}b)$로 인수분해된다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_652":"return (function() {\n  const _l_res = (function() {\n  const a = -randInt(2, 4), p = randInt(2, 4), q = randInt(5, 8);\n                                        \n  const diff = q - p, prod = p * q;\n  const ans = a - q + p;\n  const stem = `다항식 $(x${a}y)(x${a}y-${diff})-${prod}$를 인수분해하였더니 $(x+ay+b)(x+ay+c)$가 되었다. 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 고르시오.`;\n  const mc = makeChoices(`$${ans}$`, [`$${ans - 4}$`, `$${ans + 3}$`, `$${ans + 6}$`, `$${-ans}$`]);\n  const solution = `$x${a}y=t$로 놓으면 $t^{2}-${diff}t-${prod}=(t-${q})(t+${p})$이므로 $a=${a}$, $b+c=${-q+p}$이다.\\n따라서 $a+b+c=${ans}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_653":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4), m = randInt(2, 4);\n                                                             \n  const correct = `$(2x+1)(x-${k}y+${m})$`;\n  const dist = [\n    `$(2x-1)(x-${k}y-${m})$`,\n    `$(2x-1)(x-${k}y+${m})$`,\n    `$(2x+1)(x-${k}y-${m})$`,\n    `$(2x+1)(x+${k}y+${m})$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `$2x^{2}-${2*k}xy+${2*m+1}x-${k}y+${m}$을 인수분해한 것을 고르시오.`;\n  const solution = `$-${k}y(2x+1)+(2x+1)(x+${m})=(2x+1)(x-${k}y+${m})$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_654":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5);\n  const correct = `$xy(${a}x-y)$`;\n  const dist = [`$xy(y-${a}x)$`, `$x(${a}xy-y^{2})$`, `$xy(${a}x+y)$`, `$x^{2}y(${a}-y)$`];\n  const mc = makeChoices(correct, dist);\n  const stem = `$${a}x^{2}y-xy^{2}$을 인수분해한 것을 고르시오.`;\n  const solution = `공통인수 $xy$로 묶으면 $xy(${a}x-y)$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_655":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(120, 450);\n  const b = (randInt(21, 49) / 10).toFixed(2);\n  const diff = pick([2, 3, 4]);\n  const a = (parseFloat(b) + diff).toFixed(2);\n  const ans = k * diff;\n  const stem = `인수분해를 이용하여 $${k}\\\\times ${a}-${k}\\\\times ${b}$의 값을 구하시오.`;\n  const solution = `$${k}\\\\times(${a}-${b})=${k}\\\\times ${diff}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_656":"return (function() {\n  const _l_res = (function() {\n  const b = randInt(3, 7);\n  const A = b * b, B = -b, ans = A + B;\n  const stem = `다항식 $x^{2}-${2*b}x+A$를 인수분해하면 $(x+B)^{2}$일 때, 상수 $A$, $B$에 대하여 $A+B$의 값을 고르시오.`;\n  const mc = makeChoices(`$${ans}$`, [`$${ans - 4}$`, `$${ans - 2}$`, `$${ans + 2}$`, `$${ans + 4}$`]);\n  const solution = `$x^{2}-${2*b}x+A=(x-${b})^{2}=x^{2}-${2*b}x+${A}$이므로 $A=${A}$, $B=-${b}$이다.\\n따라서 $A+B=${ans}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_657":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4), b = randInt(3, 6), c = randInt(2, 5);\n  const k = randInt(2, 6);\n  const d = b * b - c * k;\n  const dStr = d >= 0 ? `+${d}` : `${d}`;\n  const stem = `$${a*a}x^{2}-${2*a*b}x+${c}k${dStr}$가 완전제곱식일 때, 상수 $k$의 값을 구하시오.`;\n  const solution = `$(${a}x-${b})^{2}=${a*a}x^{2}-${2*a*b}x+${b*b}$이므로 $${c}k${dStr}=${b*b}$에서 $k=${k}$이다.`;\n  return { stem, choices: [], answer: String(k), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_658":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), b = randInt(2, 5);\n  const correct = `$${a}(x-${b}y)(x+${b}y)$`;\n  const dist = [\n    `$${a}(x-y)(x+${b*b}y)$`,\n    `$${a}(x-${b}y)^{2}$`,\n    `$(${a}x-y)(x+${a*b*b}y)$`,\n    `$(${a}x-${a*b}y)(x+${b}y)$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `$${a}x^{2}-${a*b*b}y^{2}$을 인수분해한 것을 고르시오.`;\n  const solution = `$${a}(x^{2}-${b*b}y^{2})=${a}(x-${b}y)(x+${b}y)$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_659":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(1005, 1020), n = 2 * m + 1;\n                                        \n  const correct = `$\\\\dfrac{${m+1}}{${m}}$`;\n  const dist = [`$\\\\dfrac{${m}}{${m+1}}$`, `$\\\\dfrac{${n}}{${n-1}}$`, `$\\\\dfrac{${n+1}}{${n}}$`, `$1$`];\n  const mc = makeChoices(correct, dist);\n  const stem = `인수분해를 이용하여 $\\\\dfrac{${n}^{2}+2\\\\times ${n}+1}{${n}^{2}-1}$을 계산한 값을 고르시오.`;\n  const solution = `$\\\\dfrac{(${n}+1)^{2}}{(${n}+1)(${n}-1)}=\\\\dfrac{${n+1}}{${n-1}}=\\\\dfrac{${m+1}}{${m}}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_660":"return (function() {\n  const _l_res = (function() {\n  const b = randInt(15, 45), a = b + 100;\n  const ans = (a + b) * (a - b);\n  const stem = `다음 도형에서 색칠한 부분의 넓이를 인수분해를 이용하여 구하시오.`;\n  const solution = `색칠한 부분의 넓이는 $${a}^{2}-${b}^{2}=(${a}+${b})(${a}-${b})=${a+b}\\\\times 100=${ans}$이다.`;\n  let body = `<polygon points=\"70,20 190,20 190,60 225,60 225,175 70,175\" fill=\"#ddd\" stroke=\"#222\" stroke-width=\"1.5\"/>`\n    + PT.rightAngle(70, 20, 190, 20, 70, 175, 8)\n    + PT.rightAngle(70, 175, 70, 20, 225, 175, 8)\n    + PT.text(145, 190, String(a), { fs: 12 })\n    + PT.text(50, 98, String(a), { fs: 12 })\n    + PT.text(207, 48, String(b), { fs: 11 })\n    + PT.text(238, 118, String(b), { fs: 11 });\n  const figure = PT.svg(260, 215, body);\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_661":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), b = a + randInt(1, 4);\n  const mid = b - a, prod = a * b;\n  const correct = `$x^{2}+${mid}x-${prod}$`;\n  const dist = [\n    `$x^{2}-${mid}x-${prod}$`,\n    `$x^{2}+${a+b}x-${prod}$`,\n    `$x^{2}-${a+b}x-${prod}$`,\n    `$x^{2}+${mid}x+${prod}$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `$(x-${a})(x+${b})$은 어떤 다항식을 인수분해한 것인지 고르시오.`;\n  const solution = `$(x-${a})(x+${b})=x^{2}+${mid}x-${prod}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_662":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const correct = `$b+${k}a$`;\n  const dist = [`$a+b$`, `$3c$`, `$2ab$`, `$b-${k}a$`];\n  const mc = makeChoices(correct, dist);\n  const stem = `두 다항식 $3bc+${3*k}ac$, $2ab^{2}+${2*k}a^{2}b$의 공통인 인수를 고르시오.`;\n  const solution = `$3bc+${3*k}ac=3c(b+${k}a)$, $2ab^{2}+${2*k}a^{2}b=2ab(b+${k}a)$이므로 공통인수는 $b+${k}a$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_663":"return (function() {\n  const p = [2, 3, 4, 5][Math.floor(Math.random() * 4)];\n  const denominator = p * p;\n  const values = [1, 2, 3, 4, 5];\n  for (let i = values.length - 1; i > 0; i--) {\n    const j = Math.floor(Math.random() * (i + 1));\n    [values[i], values[j]] = [values[j], values[i]];\n  }\n  const choices = values.map(n => `$\\\\dfrac{1}{${denominator * n}}$`);\n  const answer = [\"①\", \"②\", \"③\", \"④\", \"⑤\"][values.indexOf(1)];\n  return {\n    stem: `$${denominator}x^{2}-2x+a$가 완전제곱식이 되도록 하는 상수 $a$의 값을 고르시오.`,\n    choices,\n    answer,\n    solution: `$${denominator}x^{2}-2x+a=(${p}x-k)^{2}$이라 하면 $2\\\\cdot${p}\\\\cdot k=2$이므로 $k=\\\\dfrac{1}{${p}}$이다. 따라서 $a=k^{2}=\\\\dfrac{1}{${denominator}}$이다.`\n  };\n})();","fc2_664":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), b = randInt(2, 5);\n                                                         \n  const ans = 2 * a;\n  const stem = `$a>0$, $c>0$인 정수 $a$, $b$, $c$, $d$에 대하여 $${2*a*a}x^{2}-${2*b*b}y^{2}$을 인수분해하면 $2(ax+by)(cx+dy)$가 된다고 할 때, $a+b+c+d$의 값을 고르시오.`;\n  const mc = makeChoices(`$${ans}$`, [`$-${ans}$`, `$-2$`, `$2$`, `$${ans + 2}$`]);\n  const solution = `$2(${a*a}x^{2}-${b*b}y^{2})=2(${a}x+${b}y)(${a}x-${b}y)$이므로 $a+b+c+d=${a}+${b}+${a}-${b}=${ans}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_665":"return (function() {\n  const _l_res = (function() {\n  const b = randInt(22, 48), a = 200 - b;\n  const ans = (a + b) * (a - b);\n  const stem = `인수분해를 이용하여 $${a}^{2}-${b}^{2}$의 값을 구하시오.`;\n  const solution = `$${a}^{2}-${b}^{2}=(${a}+${b})(${a}-${b})=200\\\\times ${a-b}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_666":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 6);\n  const correct = `$a+b$`;\n  const dist = [`$a$`, `$a-b$`, `$a(a+b)$`, `$(a-b)(a+b)$`];\n  const mc = makeChoices(correct, dist);\n  const stem = `두 다항식 $a^{2}+ab$, $${k}ab+${k}b^{2}$의 공통인 인수를 고르시오.`;\n  const solution = `$a^{2}+ab=a(a+b)$, $${k}ab+${k}b^{2}=${k}b(a+b)$이므로 공통인수는 $a+b$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_667":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5), m = randInt(3, 6);\n  const a = 2 * m;\n  const stem = `다항식 $axy-2y^{2}-${2*k}x^{2}y^{2}$을 인수분해하면 $2y(${m}x-y-${k}x^{2}y)$일 때, 상수 $a$의 값을 고르시오.`;\n  const mc = makeChoices(`$${a}$`, [`$-${a}$`, `$-${m}$`, `$${m}$`, `$${a*2}$`]);\n  const solution = `$2y(${m}x-y-${k}x^{2}y)=${a}xy-2y^{2}-${2*k}x^{2}y^{2}$이므로 $a=${a}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_668":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), b = a + pick([2, 4, 6]);\n                                                                                                \n  const k = ((b - a) / 2) * ((b - a) / 2);\n  const stem = `이차식 $(x+${a})(x+${b})+k$가 완전제곱식이 되도록 하는 상수 $k$의 값을 고르시오.`;\n  const mc = makeChoices(`$${k}$`, [`$${k - 2}$`, `$${k - 1}$`, `$${k + 1}$`, `$${k + 3}$`]);\n  const solution = `$(x+${a})(x+${b})+k=x^{2}+${a+b}x+${a*b}+k$가 완전제곱식이 되려면 $${a*b}+k=\\\\left(\\\\dfrac{${a+b}}{2}\\\\right)^{2}=${((a+b)/2)**2}$이어야 하므로 $k=${k}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_669":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5), k2 = k * k;\n  const correct = `$a^{2}-\\\\dfrac{1}{${k2}}=\\\\left(a-\\\\dfrac{1}{${k}}\\\\right)^{2}$`;\n  const dist = [\n    `$a^{3}-${k2}a=a(a+${k})(a-${k})$`,\n    `$${k2}-x^{2}=(${k}+x)(${k}-x)$`,\n    `$25x^{2}-16y^{2}=(5x+4y)(5x-4y)$`,\n    `$2x^{3}y-xy^{3}=xy(2x^{2}-y^{2})$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 인수분해한 것으로 옳지 않은 것을 고르시오.`;\n  const solution = `$a^{2}-\\\\dfrac{1}{${k2}}=\\\\left(a+\\\\dfrac{1}{${k}}\\\\right)\\\\left(a-\\\\dfrac{1}{${k}}\\\\right)$이어야 한다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_670":"return (function() {\n  const _l_res = (function() {\n  const b = randInt(65, 90), a = 200 - b;\n  const ans = (a + b) * (a - b);\n  const stem = `다음 도형에서 색칠한 부분의 넓이를 인수분해를 이용하여 구하시오.`;\n  const solution = `색칠한 부분의 넓이는 한 변의 길이가 $${a}$인 정사각형에서 한 변의 길이가 $${b}$인 정사각형을 뺀 것이므로 $${a}^{2}-${b}^{2}=(${a}+${b})(${a}-${b})=200\\\\times ${a-b}=${ans}$이다.`;\n  let body = `<rect x=\"55\" y=\"20\" width=\"170\" height=\"170\" fill=\"#d9d9d9\" stroke=\"#222\" stroke-width=\"1.5\"/>`\n    + `<rect x=\"85\" y=\"50\" width=\"110\" height=\"110\" fill=\"white\" stroke=\"#222\" stroke-width=\"1.5\"/>`\n    + PT.rightAngle(55, 20, 225, 20, 55, 190, 8)\n    + PT.rightAngle(85, 50, 195, 50, 85, 160, 7)\n    + PT.text(140, 204, String(a), { fs: 12 })\n    + PT.text(38, 105, String(a), { fs: 12 })\n    + PT.text(140, 148, String(b), { fs: 11 })\n    + PT.text(182, 105, String(b), { fs: 11 });\n  const figure = PT.svg(260, 225, body);\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_671":"return (function() {\n  const _l_res = (function() {\n  const stem = `다음 중 다항식 $xy(a-b)-zx(a-b)$의 인수인 것을 고르시오.`;\n  const mc = makeChoices('$y-z$', ['$y$', '$x-1$', '$x+z$', '$a+b$']);\n  const solution = `$xy(a-b)-zx(a-b)=x(a-b)(y-z)$이므로 $y-z$는 인수이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_672":"return (function() {\n  const _l_res = (function() {\n  const a = pick([2, 3]), b = pick([2, 5]);\n                                              \n  const mid = 2 * b - a;\n  const midStr = mid === 1 ? '+x' : (mid === -1 ? '-x' : (mid > 0 ? `+${mid}x` : `${mid}x`));\n  const correct = `$(${a}x+2)(${b}x-1)$`;\n  const dist = [\n    `$(${b}x-1)^{2}$`,\n    `$(${a}x-2)(${b}x+1)$`,\n    `$(x-2)(${a*b}x+1)$`,\n    `$(x+2)(${a*b}x-1)$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `$${a*b}x^{2}${midStr}-2$를 인수분해한 것을 고르시오.`;\n  const solution = `$${a*b}x^{2}${midStr}-2=(${a}x+2)(${b}x-1)$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_673":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(3, 6);\n  const mid = q - p;\n  const A = -p * q, B = q;\n  const ans = A + B;\n  const stem = `상수 $A$, $B$에 대하여 다항식 $x^{2}+${mid}xy+Ay^{2}$이 $(x-${p}y)(x+By)$로 인수분해될 때, $A+B$의 값을 구하시오.`;\n  const solution = `$(x-${p}y)(x+By)=x^{2}+(B-${p})xy-${p}By^{2}$이므로 $B-${p}=${mid}$에서 $B=${B}$, $A=-${p}B=${A}$이다.\\n따라서 $A+B=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_674":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(3, 6);                       \n  const p = randInt(4, 7);                                      \n  const q = pick([3, 5]);                                          \n  const mid1 = p - k, c1 = p * k;\n  const mid2 = q - 2 * k, c2 = q * k;\n  const m1Str = mid1 === 0 ? '' : (mid1 > 0 ? `+${mid1}x` : `${mid1}x`);\n  const m2Str = mid2 === 0 ? '' : (mid2 > 0 ? `+${mid2}x` : `${mid2}x`);\n  const ans = -k;\n  const stem = `두 다항식 $x^{2}${m1Str}-${c1}$, $2x^{2}${m2Str}-${c2}$에 공통으로 들어 있는 인수가 $x+a$일 때, 상수 $a$의 값을 구하시오.`;\n  const solution = `$x^{2}${m1Str}-${c1}=(x+${p})(x-${k})$, $2x^{2}${m2Str}-${c2}=(2x+${q})(x-${k})$이므로 공통인수는 $x-${k}$, 즉 $a=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_675":"return (function() {\n  const _l_res = (function() {\n  const a = pick([3, 5, 7]), b = pick([2, 4]);\n  const num = 2, den = a * b;\n  const g = gcd(num, den);\n  const ansStr = `$\\\\dfrac{${num/g}}{${den/g}}$`;\n  const stem = `$\\\\dfrac{1}{${a*a}}x^{2}+\\\\square xy+\\\\dfrac{1}{${b*b}}y^{2}$이 완전제곱식이 될 때, $\\\\square$ 안에 알맞은 양수를 고르시오.`;\n  const mc = makeChoices(ansStr, [`$\\\\dfrac{1}{${den}}$`, `$\\\\dfrac{1}{${a+b}}$`, `$\\\\dfrac{1}{${b}}$`, `$\\\\dfrac{2}{${a}}$`]);\n  const solution = `$\\\\left(\\\\dfrac{1}{${a}}x+\\\\dfrac{1}{${b}}y\\\\right)^{2}$에서 $xy$의 계수는 $2\\\\times\\\\dfrac{1}{${a}}\\\\times\\\\dfrac{1}{${b}}=\\\\dfrac{${num/g}}{${den/g}}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_676":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(3, 7), q = randInt(2, 4);\n  const A = p * p, B = q * q;\n  const ans = A - B;\n  const stem = `상수 $A$, $B$에 대하여 두 다항식 $x^{2}-${2*p}x+A$와 $9x^{2}+${6*q}x+B$가 모두 완전제곱식이 될 때, $A-B$의 값을 구하시오.`;\n  const solution = `$A=${p}^{2}=${A}$, $B=${q}^{2}=${B}$이므로 $A-B=${A}-${B}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_677":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5), b = randInt(3, 9), a = 1000 - b;\n  const stem = `$${k}\\\\times ${a}^{2}-${k}\\\\times ${b}^{2}$을 계산할 때 사용되는 인수분해 공식을 $<$보기$>$에서 모두 고른 것을 고르시오.\\n$<$보기$>$ ㄱ. $ma+mb=m(a+b)$ ㄴ. $a^{2}+2ab+b^{2}=(a+b)^{2}$ ㄷ. $a^{2}-2ab+b^{2}=(a-b)^{2}$ ㄹ. $a^{2}-b^{2}=(a+b)(a-b)$ ㅁ. $x^{2}+(a+b)x+ab=(x+a)(x+b)$`;\n  const mc = makeChoices('ㄱ, ㄹ', ['ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄷ, ㄹ', 'ㄹ, ㅁ']);\n  const solution = `공통인수 $${k}$로 묶는 공식(ㄱ)과 제곱의 차 공식(ㄹ)을 이용한다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_678":"return (function() {\n  const _l_res = (function() {\n                                                \n  const k = pick([2, 3, 4]);\n  const r = k * k - 1;\n                                    \n  const ans = 4 * r;\n  const stem = `$a=\\\\dfrac{1}{${k}-\\\\sqrt{${r}}}$, $b=\\\\dfrac{1}{${k}+\\\\sqrt{${r}}}$일 때, 인수분해 공식을 이용하여 $a^{2}-2ab+b^{2}$의 값을 구하시오.`;\n  const solution = `분모를 유리화하면 $a=${k}+\\\\sqrt{${r}}$, $b=${k}-\\\\sqrt{${r}}$이므로 $a^{2}-2ab+b^{2}=(a-b)^{2}=(2\\\\sqrt{${r}})^{2}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_679":"return (function() {\n  const _l_res = (function() {\n  const s = pick([9, 11, 13, 15]);\n  const half = Math.floor(s / 2);\n  const ans = half * (s - half);\n  const stem = `$b$, $c$가 자연수이고 다항식 $x^{2}+${s}x+a$가 $(x+b)(x+c)$로 인수분해될 때, 상수 $a$의 최댓값을 구하시오.`;\n  const solution = `$b+c=${s}$, $a=bc$이므로 두 자연수의 차가 가장 작을 때, 즉 $b=${half}$, $c=${s-half}$일 때 $a$의 최댓값은 $${half}\\\\times ${s-half}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_680":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 6);\n  const correct = `$(a-b)(x-${k})$`;\n  const dist = [`$(a-b)(${k}-x)$`, `$(a-b)(x+${k})$`, `$(a+b)(x-${k})$`, `$(a+b)(${k}-x)$`];\n  const mc = makeChoices(correct, dist);\n  const stem = `다항식 $a(x-${k})+b(${k}-x)$를 인수분해한 것을 고르시오.`;\n  const solution = `$a(x-${k})-b(x-${k})=(a-b)(x-${k})$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_681":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4);\n  const correct = `$x^{2}+${k}x-${(k+2)*2}$`;                                           \n  const dist = [\n    `$x^{2}-x-${k*(k+1)}$`,                  \n    `$x^{2}+${k-2}x-${2*k}$`,              \n    `$x^{2}-${k+1}x-${k*(2*k+1)}$`,                                             \n    `$mx^{2}+${2*k}mx+${k*k}m$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 $x+${k}$을 인수로 갖지 않는 것을 고르시오.`;\n  const solution = `$x^{2}+${k}x-${(k+2)*2}=(x+${k+2})(x-2)$이므로 $x+${k}$을 인수로 갖지 않는다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_682":"return (function() {\n  const _l_res = (function() {\n  const A = randInt(2, 4), B = -pick([1, 3, 5]), C = randInt(2, 4);\n                                                \n  const c2 = 5 * A, c1 = A * C + 5 * B, c0 = B * C;\n  const ans = A + B + C;\n  const c1Str = c1 >= 0 ? `+${c1}x` : `${c1}x`;\n  const stem = `다항식 $${c2}x^{2}${c1Str}${c0}$을 인수분해하면 $(Ax+B)(5x+C)$가 될 때, 상수 $A$, $B$, $C$에 대하여 $A+B+C$의 값을 구하시오.`;\n  const solution = `$${c2}x^{2}${c1Str}${c0}=(${A}x${B})(5x+${C})$이므로 $A=${A}$, $B=${B}$, $C=${C}$, $A+B+C=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_683":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = pick([3, 5]);\n  const correct = `$${p}x-${q}y$`;\n  const dist = [`$a+b$`, `$a-b$`, `$${p}x+${q}y$`, `$${q}x-${p}y$`];\n  const mc = makeChoices(correct, dist);\n  const stem = `두 다항식 $${p}x(a+b)-${q}y(a+b)$, $a(${p}x-${q}y)+b(${q}y-${p}x)$에 공통으로 들어 있는 인수를 고르시오.`;\n  const solution = `첫째 식은 $(a+b)(${p}x-${q}y)$, 둘째 식은 $(a-b)(${p}x-${q}y)$이므로 공통인수는 $${p}x-${q}y$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_684":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = p + pick([4, 6, 8]);\n                                                                  \n  const a = ((p + q) / 2) ** 2;\n  const stem = `$(x-${p})(x+${q})+a$가 완전제곱식이 될 때, 상수 $a$의 값을 고르시오.`;\n  const mc = makeChoices(`$${a}$`, [`$-${a}$`, `$${a - 9}$`, `$${a - 4}$`, `$${a + 5}$`]);\n  const solution = `$x^{2}+${q-p}x-${p*q}+a$가 완전제곱식이 되려면 $-${p*q}+a=\\\\left(\\\\dfrac{${q-p}}{2}\\\\right)^{2}$이므로 $a=${a}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_685":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), b = randInt(2, 5);\n  const correct = `$${a*a}x^{2}-${b*b}$`;\n  const dist = [\n    `$x^{2}-4x+4$`,\n    `$x^{2}-${2*a}x+${a*a}$`,\n    `$x^{2}+${2*b}x+${b*b}$`,\n    `$4x^{2}-12xy+9y^{2}$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 완전제곱식이 아닌 것을 고르시오.`;\n  const solution = `$${a*a}x^{2}-${b*b}=(${a}x+${b})(${a}x-${b})$로 합차 공식 꼴이므로 완전제곱식이 아니다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_686":"return (function() {\n  const _l_res = (function() {\n  const d = randInt(2, 7), a = 50 + d, b = 50 - d;\n  const ans = (a + b) * (a - b);\n  const stem = `인수분해 공식을 이용하여 $${a}^{2}-${b}^{2}$의 값을 구하시오.`;\n  const solution = `$${a}^{2}-${b}^{2}=(${a}+${b})(${a}-${b})=100\\\\times ${2*d}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_687":"return (function() {\n  const _l_res = (function() {\n  const n = pick([2, 3, 5]);                                             \n                                                   \n                                                   \n  const rad = n * (n + 1);\n  const [c, r] = simplifySqrt(rad);\n  const ans = 4 * c;\n  const stem = `$x=\\\\dfrac{1}{\\\\sqrt{${n+1}}-\\\\sqrt{${n}}}$, $y=\\\\dfrac{1}{\\\\sqrt{${n+1}}+\\\\sqrt{${n}}}$일 때, 인수분해 공식을 이용하여 구한 $x^{3}y-xy^{3}$의 값이 $a\\\\sqrt{${r}}$이다. 유리수 $a$의 값을 구하시오.`;\n  const solution = `$x=\\\\sqrt{${n+1}}+\\\\sqrt{${n}}$, $y=\\\\sqrt{${n+1}}-\\\\sqrt{${n}}$이므로 $xy=1$, $x+y=2\\\\sqrt{${n+1}}$, $x-y=2\\\\sqrt{${n}}$이다.\\n따라서 $x^{3}y-xy^{3}=xy(x+y)(x-y)=4\\\\sqrt{${rad}}=${ans}\\\\sqrt{${r}}$이므로 $a=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_688":"return (function() {\n  const _l_res = (function() {\n  const c = pick([12, 18, 20, 24]);\n  const sums = [];\n  for (let d = 1; d <= c; d++) {\n    if (c % d === 0) {\n      sums.push(d - c / d);\n      sums.push(c / d - d);\n    }\n  }\n  const uniq = [...new Set(sums)].sort((a, b) => a - b);\n  let bad = -3;\n  while (uniq.includes(bad)) bad--;\n  const dist = shuffle(uniq).slice(0, 4).map(v => `$${v}$`);\n  const mc = makeChoices(`$${bad}$`, dist);\n  const stem = `다항식 $x^{2}+ax-${c}$이 $x$의 계수가 $1$인 두 일차식의 곱으로 인수분해될 때, 다음 중 정수 $a$의 값으로 알맞지 않은 것을 고르시오.`;\n  const solution = `곱이 $-${c}$인 두 정수의 합으로 나올 수 없는 수는 $${bad}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_689":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const correct = `$(x-${k})+(${k}x-x^{2})=(x-${k})(x-1)$`;\n  const dist = [\n    `$mx^{2}-my^{2}=m(x+y)(x-y)$`,\n    `$a^{2}+4a-12=(a+6)(a-2)$`,\n    `$3x^{2}-x-14=(3x-7)(x+2)$`,\n    `$x^{2}y-xy-x=x(xy-y-1)$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 인수분해가 바르게 되지 않은 것을 고르시오.`;\n  const solution = `$(x-${k})+(${k}x-x^{2})=(x-${k})(1-x)=-(x-${k})(x-1)$이므로 부호가 틀렸다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_690":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(3, 8);\n  const correct = `$y$`;\n  const dist = [`$x$`, `$x-y$`, `$x+y$`, `$x-${k}$`];\n  const mc = makeChoices(correct, dist);\n  const stem = `두 다항식 $x^{2}y-${k}xy$와 $xy-${k}y^{2}$에 공통으로 들어 있는 인수를 고르시오.`;\n  const solution = `$x^{2}y-${k}xy=xy(x-${k})$, $xy-${k}y^{2}=y(x-${k}y)$이므로 공통인수는 $y$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_691":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4), b = randInt(2, 4);\n  const d = randInt(2, 6) * 2;\n                                     \n  const k1 = d / 2 - a * b, k2 = d / 2 + a * b;\n  const correct = `$${k1}$ 또는 $${k2}$`;\n  const dist = [\n    `$${-k2}$ 또는 $${-k1}$`,\n    `$${k1}$ 또는 $${-k1}$`,\n    `$${k2}$ 또는 $${-k2}$`,\n    `$${a*b}$ 또는 $${k2}$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다항식 $${a*a}x^{2}+(2k-${d})xy+${b*b}y^{2}$이 완전제곱식일 때, 상수 $k$의 값을 고르시오.`;\n  const solution = `$2k-${d}=\\\\pm ${2*a*b}$이므로 $k=${k1}$ 또는 $k=${k2}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_692":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(3, 6);\n  const A = p * p, mid = 2 * p * q, C = q * q;\n  const r = randInt(2, 5);\n  const B = -2 * r;\n  const ans = A - B;\n  const stem = `$B<0$인 상수 $A$, $B$에 대하여 두 다항식 $Ax^{2}+${mid}x+${C}$와 $${r*r}x^{2}+Bxy+y^{2}$이 모두 완전제곱식이 될 때, $A-B$의 값을 구하시오.`;\n  const solution = `$Ax^{2}+${mid}x+${C}=(${p}x+${q})^{2}$이므로 $A=${A}$이고, $${r*r}x^{2}+Bxy+y^{2}=(${r}x\\\\pm y)^{2}$에서 $B<0$이므로 $B=${B}$이다.\\n따라서 $A-B=${A}-(${B})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_693":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(2020, 2030);\n  const ans = n + (n - 1);\n  const stem = `인수분해 공식을 이용하여 $${n}^{2}-${n-1}^{2}$을 계산한 값을 고르시오.`;\n  const mc = makeChoices(`$${ans}$`, [`$${ans - 2}$`, `$${ans - 1}$`, `$${ans + 1}$`, `$${ans + 2}$`]);\n  const solution = `$${n}^{2}-${n-1}^{2}=(${n}+${n-1})(${n}-${n-1})=${ans}\\\\times 1=${ans}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_694":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 6), b = randInt(2, 5);\n  const stem = `다음 중 $${a}x^{2}y+${a*b}x^{2}$의 인수가 아닌 것을 고르시오.`;\n  const mc = makeChoices(`$xy$`, [`$x$`, `$x^{2}$`, `$y+${b}$`, `$x(y+${b})$`]);\n  const solution = `$${a}x^{2}y+${a*b}x^{2}=${a}x^{2}(y+${b})$이므로 $xy$는 인수가 아니다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_695":"return (function() {\n  const _l_res = (function() {\n  const d = (randInt(11, 24) / 10).toFixed(1);\n  const a = (5 + parseFloat(d)).toFixed(1), b = (5 - parseFloat(d)).toFixed(1);\n  const stem = `$${a}^{2}-${b}^{2}$을 계산하려고 한다. 이때 이용하면 가장 편리한 인수분해 공식을 고르시오.`;\n  const mc = makeChoices('$a^{2}-b^{2}=(a+b)(a-b)$', [\n    '$a^{2}+2ab+b^{2}=(a+b)^{2}$',\n    '$a^{2}-2ab+b^{2}=(a-b)^{2}$',\n    '$x^{2}+(a+b)x+ab=(x+a)(x+b)$',\n    '$acx^{2}+(ad+bc)x+bd=(ax+b)(cx+d)$'\n  ]);\n  const solution = `제곱의 차 꼴이므로 $a^{2}-b^{2}=(a+b)(a-b)$를 이용하는 것이 가장 편리하다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_696":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5), p = randInt(2, 5), q = p + randInt(1, 3);\n                                                            \n  const diff = q - p;\n  const correct = `$(x-${k})(2x+${diff})$`;\n  const dist = [\n    `$x(x-${k})$`,\n    `$(x-${k})(x+1)$`,\n    `$(x-${k})(2x-${diff})$`,\n    `$(x+${k})(2x-${diff})$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다항식 $(x-${k})(x-${p})+(x+${q})(x-${k})$를 인수분해한 것을 고르시오.`;\n  const solution = `공통인수 $(x-${k})$로 묶으면 $(x-${k})\\\\{(x-${p})+(x+${q})\\\\}=(x-${k})(2x+${diff})$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_697":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 3), p = randInt(3, 6);\n                                             \n  const mid = p - 2 * k, a = p * k;\n  const midStr = mid === 0 ? '' : (mid > 0 ? `+${mid}x` : `${mid}x`);\n  const stem = `$2x^{2}${midStr}-a$가 $2x+${p}$를 인수로 가질 때, 상수 $a$의 값을 고르시오.`;\n  const mc = makeChoices(`$${a}$`, [`$${a - 2}$`, `$${a - 1}$`, `$${a + 1}$`, `$${a + 2}$`]);\n  const solution = `$2x^{2}${midStr}-a=(2x+${p})(x-${k})$이므로 $a=${a}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_698":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4);\n                                                                  \n  const correct = `$x+${k}$`;\n  const dist = [`$x-${k}$`, `$x-1$`, `$x+1$`, `$2x-1$`];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 두 다항식 $x^{2}y-${k*k}y$, $2x^{2}+${2*k-1}x-${k}$에 공통으로 들어 있는 인수를 고르시오.`;\n  const solution = `$x^{2}y-${k*k}y=y(x+${k})(x-${k})$, $2x^{2}+${2*k-1}x-${k}=(2x-1)(x+${k})$이므로 공통인수는 $x+${k}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_699":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4), b = pick([3, 5, 7]);\n  const correct = `$${a}x+${b}$`;\n  const dist = [`$x-1$`, `$x+1$`, `$${a}x-${b}$`, `$x-${b}$`];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 두 다항식 $${a*a}x^{2}-${b*b}$, $${a}x(x-1)+${b}(x-1)$을 인수분해할 때, 공통으로 들어 있는 인수를 고르시오.`;\n  const solution = `$${a*a}x^{2}-${b*b}=(${a}x+${b})(${a}x-${b})$, $${a}x(x-1)+${b}(x-1)=(${a}x+${b})(x-1)$이므로 공통인수는 $${a}x+${b}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_700":"return (function() {\n  const _l_res = (function() {\n  const d = pick([1.2, 1.4, 1.6, 1.8]);\n  const a = (5 + d).toFixed(1), b = (5 - d).toFixed(1);\n  const m = pick([2.5, 5]);\n  const ans = Math.round(10 * 2 * d * m);\n  const stem = `인수분해 공식을 이용하여 $${a}^{2}\\\\times ${m}-${b}^{2}\\\\times ${m}$을 계산한 값을 고르시오.`;\n  const mc = makeChoices(`$${ans}$`, [`$${ans - 10}$`, `$${ans - 5}$`, `$${ans + 5}$`, `$${ans + 10}$`]);\n  const solution = `$(${a}^{2}-${b}^{2})\\\\times ${m}=(${a}+${b})(${a}-${b})\\\\times ${m}=10\\\\times ${(2*d).toFixed(1)}\\\\times ${m}=${ans}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_701":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4);\n  const correct = `$x^{2}-1$`;\n  const dist = [\n    `$x^{2}-${k-1}x-${k}$`,\n    `$x^{2}-${k+3}x+${3*k}$`,\n    `$x^{2}-${2*k}x+${k*k}$`,\n    `$x^{2}+x-${k*(k+1)}$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 다항식을 인수분해하였을 때, $x-${k}$를 인수로 갖지 않는 것을 고르시오.`;\n  const solution = `$x^{2}-1=(x+1)(x-1)$은 $x-${k}$를 인수로 갖지 않는다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_702":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(2, 4);                         \n  const r = randInt(2, 4);                           \n  const a = q * q, b = 2, ans = a * b;\n  const stem = `$16x^{2}+${8*q}x+a$, $4x^{2}+bxy+\\\\dfrac{1}{4}y^{2}$이 각각 완전제곱식이 되도록 하는 양수 $a$, $b$에 대하여 $ab$의 값을 고르시오.`;\n  const mc = makeChoices(`$${ans}$`, [`$${ans - 4}$`, `$${ans - 2}$`, `$${ans + 2}$`, `$${ans + 4}$`]);\n  const solution = `$16x^{2}+${8*q}x+a=(4x+${q})^{2}$에서 $a=${a}$, $4x^{2}+bxy+\\\\dfrac{1}{4}y^{2}=(2x+\\\\dfrac{1}{2}y)^{2}$에서 $b=2$이므로 $ab=${ans}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_703":"return (function() {\n  const _l_res = (function() {\n  const r2 = pick([2.5, 3.5, 4.5]);\n  const r1 = r2 + pick([13, 15, 17]);\n  const ans = Math.round((r1 + r2) * (r1 - r2));\n  const stem = `다음 그림과 같이 반지름의 길이가 $${r1}\\\\,\\\\mathrm{m}$인 원 모양의 잔디 광장에 반지름의 길이가 $${r2}\\\\,\\\\mathrm{m}$인 원 모양의 분수대가 있다. 분수대를 제외한 잔디 광장의 넓이가 $k\\\\pi\\\\,\\\\mathrm{m}^{2}$일 때, 인수분해를 이용하여 $k$의 값을 구하시오.`;\n  const solution = `넓이는 $\\\\pi(${r1}^{2}-${r2}^{2})=\\\\pi(${r1}+${r2})(${r1}-${r2})=${ans}\\\\pi$이므로 $k=${ans}$이다.`;\n  const rSmall = Math.max(15, Math.round(100 * r2 / r1));\n  let body = `<circle cx=\"150\" cy=\"125\" r=\"100\" fill=\"#ddd\" stroke=\"#111\" stroke-width=\"1.3\"/>`\n    + `<circle cx=\"98\" cy=\"88\" r=\"${rSmall}\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.3\"/>`\n    + PT.dot(150, 125, 2.5) + PT.dot(98, 88, 2.5)\n    + PT.line(150, 125, 250, 125, { sw: 1.2, dash: '3,2' })\n    + PT.line(98, 88, 98 + rSmall, 88, { sw: 1.2 })\n    + PT.text(200, 113, `${r1} m`, { fs: 12 })\n    + PT.text(98 + rSmall / 2, 74, `${r2} m`, { fs: 11 });\n  const figure = PT.svg(290, 245, body);\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_704":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 6);\n  const stem = `다음 중에서 다항식 $a^{2}-b^{2}-${2*k}b-${k*k}$의 인수로만 짝지은 것을 고르시오.\\n$<$보기$>$ ㄱ. $a+b+${k}$ ㄴ. $a+b-${k}$ ㄷ. $a-b+${k}$ ㄹ. $a-b-${k}$`;\n  const mc = makeChoices('ㄱ, ㄹ', ['ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄴ, ㄹ', 'ㄷ, ㄹ']);\n  const solution = `$a^{2}-(b+${k})^{2}=(a+b+${k})(a-b-${k})$이므로 인수는 ㄱ, ㄹ이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_705":"return (function() {\n  const _l_res = (function() {\n  const A = randInt(2, 4), B = pick([3, 5, 7]), p = randInt(3, 5);\n                                             \n  const mid1 = A * p - B, c1 = B * p;\n  const mid1Str = mid1 >= 0 ? `+${mid1}x` : `${mid1}x`;\n  const r = randInt(2, 3), D = randInt(4, 7);\n                                                                                      \n  const D2 = randInt(2, 3 * r - 1);\n  const C = 3 * r - D2;\n  const c2 = r * D2;\n  const ans = `${A}${B}${C}${D2}`;\n  const stem = `준원이네 집 현관문의 비밀번호는 네 개의 숫자 $A$, $B$, $C$, $D$를 차례로 늘어놓은 것이다. $(Ax-B)(x+${p})$를 전개하면 $${A}x^{2}${mid1Str}-${c1}$이고, $3x^{2}-Cx-${c2}$을 인수분해하면 $(x-${r})(3x+D)$이다. 준원이네 집 현관문의 비밀번호를 구하시오.`;\n  const solution = `$(Ax-B)(x+${p})=Ax^{2}+(${p}A-B)x-${p}B$에서 $A=${A}$, $B=${B}$이고, $(x-${r})(3x+D)=3x^{2}+(D-${3*r})x-${r}D$에서 $D=${D2}$, $C=${C}$이다.\\n따라서 비밀번호는 $${ans}$이다.`;\n  return { stem, choices: [], answer: ans, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_706":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(1, 3), b = randInt(a + 1, 5), c = randInt(2, 4);\n                    \n  const correct = `$x^{2}+${c}x$`;\n  const dist = [\n    `$x+${b}$`,\n    `$x^{2}+${a+b}x+${a*b}$`,\n    `$x^{2}+${b-c}x-${b*c}$`,\n    `$x^{2}+${a-c}x-${a*c}$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중에서 $(x+${a})(x+${b})(x-${c})$의 인수가 아닌 것을 고르시오.`;\n  const solution = `$x^{2}+${c}x=x(x+${c})$는 주어진 식의 인수가 아니다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_707":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(3, 6);\n  const correct = `$x^{2}+\\\\dfrac{1}{2}xy+\\\\dfrac{1}{4}y^{2}$`;\n  const dist = [\n    `$x^{2}-${2*k}x+${k*k}$`,\n    `$2x^{2}+4xy+2y^{2}$`,\n    `$16x^{2}-24x+9$`,\n    `$x^{2}+3x+\\\\dfrac{9}{4}$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중에서 완전제곱식으로 인수분해되지 않는 것을 고르시오.`;\n  const solution = `$\\\\left(x+\\\\dfrac{1}{2}y\\\\right)^{2}=x^{2}+xy+\\\\dfrac{1}{4}y^{2}$이므로 $x^{2}+\\\\dfrac{1}{2}xy+\\\\dfrac{1}{4}y^{2}$은 완전제곱식이 아니다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_708":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4), b = randInt(2, 5);\n  const d = randInt(2, 6) * 2;\n                                  \n  const stem = `$${a*a}x^{2}+(2k-${d})x+${b*b}$가 완전제곱식이 되기 위한 모든 상수 $k$의 값의 합을 고르시오.`;\n  const mc = makeChoices(`$${d}$`, [`$${d - 2}$`, `$${d + 2}$`, `$${d + 4}$`, `$${2*d}$`]);\n  const solution = `$2k-${d}=\\\\pm ${2*a*b}$이므로 두 $k$의 값은 $\\\\dfrac{${d}+${2*a*b}}{2}$와 $\\\\dfrac{${d}-${2*a*b}}{2}$이고, 그 합은 $${d}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_709":"return (function() {\n  const _l_res = (function() {\n                                                                \n  const p = randInt(6, 10), q = randInt(2, 5);\n                                                                                                               \n                                                            \n                                                                                             \n  const a = randInt(2, 4), b = randInt(5, 7);\n  const m = a * b / 2 === Math.floor(a * b / 2) ? a * b / 2 : a * b;\n  const n = (a * b) / m;\n  const c = m - n + a - b;\n                                                           \n  const cVal = a * b - 1 + a - b;\n                                                                                                                        \n  const pairs = [\n    [9, 2, 3, 6, 4],\n    [8, 3, 4, 6, 3],\n    [10, 2, 4, 5, 7],\n    [12, 2, 3, 8, 5]\n  ];\n  const [mm, nn, aa, bb, cc] = pick(pairs);\n  const ans = 2 - mm + nn;\n  const stem = `다항식 $(x+${aa})(x-${bb})-${cc}x$는 $x$의 계수가 $1$인 두 일차식의 곱으로 인수분해된다. 이 두 일차식의 합이 $ax+b$일 때, $a+b$의 값을 구하시오. (단, $a$, $b$는 상수이다.)`;\n  const solution = `$(x+${aa})(x-${bb})-${cc}x=x^{2}-${mm-nn}x-${mm*nn}=(x-${mm})(x+${nn})$이므로 두 일차식의 합은 $2x-${mm-nn}$이다.\\n따라서 $a=2$, $b=-${mm-nn}$이므로 $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_710":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(3, 6), p = randInt(2, 5), q = pick([3, 5]);\n                                    \n  const m1 = p - k, c1 = p * k;\n  const m2 = q - 2 * k, c2 = q * k;\n  const m1Str = m1 === 0 ? '' : (m1 > 0 ? `+${m1}x` : `${m1}x`);\n  const m2Str = m2 === 0 ? '' : (m2 > 0 ? `+${m2}x` : `${m2}x`);\n  const correct = `$x-${k}$`;\n  const dist = [`$x-${k-1}$`, `$x-${k-2}$`, `$x+${p}$`, `$2x+${q}$`];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 두 다항식에 공통으로 들어 있는 인수를 고르시오.\\n$x^{2}${m1Str}-${c1}$, $2x^{2}${m2Str}-${c2}$`;\n  const solution = `두 식은 각각 $(x-${k})(x+${p})$, $(x-${k})(2x+${q})$로 인수분해되므로 공통인수는 $x-${k}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_711":"return (function() {\n  const _l_res = (function() {\n  const k = pick([1.5, 2.5, 3.5]);\n  const b = randInt(25, 45), a = 100 - b;\n  const stem = `다음 $<$보기$>$ 중에서 $${k}\\\\times ${a}^{2}-${k}\\\\times ${b}^{2}$을 계산하는 데 사용되는 인수분해 방법을 모두 고른 것을 고르시오.\\n$<$보기$>$ ㄱ. $ma+mb=m(a+b)$ ㄴ. $a^{2}+2ab+b^{2}=(a+b)^{2}$ ㄷ. $a^{2}-b^{2}=(a+b)(a-b)$ ㄹ. $x^{2}+(a+b)x+ab=(x+a)(x+b)$`;\n  const mc = makeChoices('ㄱ, ㄷ', ['ㄱ, ㄴ', 'ㄱ, ㄹ', 'ㄴ, ㄷ', 'ㄷ, ㄹ']);\n  const solution = `공통인수 $${k}$로 묶는 방법(ㄱ)과 합차 공식(ㄷ)을 사용한다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_712":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(7, 10);                          \n  const b = a + 2;                                    \n  const c = randInt(11, 14);                        \n  const d = randInt(5, 8);                         \n  const e = randInt(5, 8);                          \n                                   \n  const vals = [a*a, b*b, 2*c, 6*d, 2*e];\n  const maxVal = Math.max(...vals);\n  const correct = `$x^{2}+${2*b}x+\\\\square$`;\n  const dist = [\n    `$x^{2}-${2*a}x+\\\\square$`,\n    `$x^{2}+\\\\square x+${c*c}$`,\n    `$9x^{2}+\\\\square x+${d*d}$`,\n    `$${e*e}x^{2}+\\\\square x+1$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 식이 완전제곱식이 되게 하는 $\\\\square$ 안의 수 중에서 가장 큰 것을 고르시오.`;\n  const solution = `각 $\\\\square$ 안의 양수는 차례로 $${a*a}$, $${b*b}$, $${2*c}$, $${6*d}$, $${2*e}$이므로 가장 큰 수는 $${maxVal}$인 $x^{2}+${2*b}x+\\\\square$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_713":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4);                         \n  const q = randInt(2, 5);                          \n                                      \n  const a = p * p, ans = 2 * p;\n  const stem = `두 다항식 $9x^{2}+${6*p}x+a$, $x^{2}+bx+\\\\dfrac{1}{${p*p}}$이 모두 완전제곱식이 되도록 하는 두 양수 $a$, $b$에 대하여 $ab$의 값을 구하시오.`;\n  const solution = `$9x^{2}+${6*p}x+a=(3x+${p})^{2}$에서 $a=${a}$이고, $x^{2}+bx+\\\\dfrac{1}{${p*p}}=\\\\left(x+\\\\dfrac{1}{${p}}\\\\right)^{2}$에서 $b=\\\\dfrac{2}{${p}}$이므로 $ab=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_714":"return (function() {\n  const _l_res = (function() {\n  const pairs = [\n    [6, 2, 3, 4, 5],\n    [8, 2, 4, 4, 6],\n    [10, 2, 4, 5, 7],\n    [9, 3, 3, 9, 0]           \n  ].slice(0, 3);\n  const [m, n, a, b, c] = pick(pairs);\n                                                              \n  const diff = m - n;\n  const correct = `$2x-${diff}$`;\n  const dist = [`$2x-${diff+4}$`, `$2x+${diff}$`, `$2x-1$`, `$2x+${diff+4}$`];\n  const mc = makeChoices(correct, dist);\n  const stem = `$(x-${a})(x+${b})-${c}x$는 일차항의 계수가 $1$인 두 일차식의 곱으로 인수분해된다. 이 두 일차식의 합을 고르시오.`;\n  const solution = `$(x-${a})(x+${b})-${c}x=x^{2}-${diff}x-${m*n}=(x-${m})(x+${n})$이므로 두 일차식의 합은 $2x-${diff}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_715":"return (function() {\n  const _l_res = (function() {\n  const b = randInt(2, 5), q = pick([3, 5, 7]);\n                                            \n                                                                               \n  const a = (q - 2 * b + 1) / 2;\n  const ans = a + b;\n  const stem = `$a$, $b$가 상수이고 $2x^{2}+(2a-1)x-${b*q}$이 $(x-b)(2x+${q})$로 인수분해될 때, $a+b$의 값을 고르시오.`;\n  const mc = makeChoices(`$${ans}$`, [`$-${Math.abs(ans)+3}$`, `$-1$`, `$${ans - 2}$`, `$${ans + 2}$`]);\n  const solution = `$(x-b)(2x+${q})=2x^{2}+(${q}-2b)x-${q}b$이므로 $b=${b}$, $2a-1=${q-2*b}$에서 $a=${a}$이다.\\n따라서 $a+b=${ans}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_716":"return (function() {\n  const _l_res = (function() {\n  const r = randInt(2, 4);                       \n  const m = randInt(3, 6);\n  const a = m * r - r * r;                \n  const c = randInt(4, 8) * r;                                     \n  const b = (c - 2 * r * r) / r;\n  const ans = a - b;\n  const stem = `두 다항식 $x^{2}-${m}x+a$, $2x^{2}+bx-${c}$에 공통으로 들어 있는 인수가 $x-${r}$일 때, 상수 $a$, $b$에 대하여 $a-b$의 값을 고르시오.`;\n  const mc = makeChoices(`$${ans}$`, [`$${ans - 4}$`, `$${ans - 2}$`, `$${ans + 2}$`, `$${ans + 4}$`]);\n  const solution = `$x=${r}$을 대입하면 $a=${a}$, $b=${b}$이므로 $a-b=${ans}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_717":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const pool = [\n    { txt: `$ax-bx+y(a-b)=(a-b)(x+y)$`, ok: true },\n    { txt: `$x^{2}-${k*k}y^{2}=(x+${k*k}y)(x-${k*k}y)$`, ok: false },\n    { txt: `$x^{2}-${2*k+1}x+${k*(k+1)}=(x-${k})(x-${k+1})$`, ok: true },\n    { txt: `$3x^{2}-2x-5=(x-1)(3x+5)$`, ok: false },\n    { txt: `$9x^{2}-30xy+25y^{2}=(3x-5)^{2}$`, ok: false }\n  ];\n  const picked = shuffle(pool);\n  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];\n  const cnt = picked.filter(p => p.ok).length;\n  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');\n  const stem = `다음 중에서 바르게 인수분해한 것의 개수를 구하시오.\\n` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');\n  const solution = `바르게 인수분해한 것은 ${okMarks}로 모두 $${cnt}$개이다.`;\n  return { stem, choices: [], answer: String(cnt), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_718":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4);\n  const r = k * k - 1;\n                                                                                              \n  const coef = 4 * k;\n  const [sc, sr] = simplifySqrt(r);\n  const fcoef = coef * sc;\n  const correct = `$-${fcoef}\\\\sqrt{${sr}}$`;\n  const dist = [\n    `$-${fcoef * 2}\\\\sqrt{${sr}}$`,\n    `$${fcoef}\\\\sqrt{${sr}}$`,\n    `$${fcoef * 2}\\\\sqrt{${sr}}$`,\n    `$${k * k + r}$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `$a=\\\\dfrac{1}{${k}+\\\\sqrt{${r}}}$, $b=\\\\dfrac{1}{${k}-\\\\sqrt{${r}}}$일 때, 인수분해 공식을 이용하여 $a^{2}-b^{2}$의 값을 고르시오.`;\n  const solution = `$a=${k}-\\\\sqrt{${r}}$, $b=${k}+\\\\sqrt{${r}}$이므로 $a^{2}-b^{2}=(a+b)(a-b)=${2*k}\\\\times(-2\\\\sqrt{${r}})=-${fcoef}\\\\sqrt{${sr}}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_719":"return (function() {\n  const _l_res = (function() {\n  const b = randInt(101, 135), a = b + 100;\n  const ans = (a + b) * (a - b);\n  const stem = `다음 도형에서 색칠한 부분의 넓이는 몇 $\\\\mathrm{cm}^{2}$인지 인수분해 공식을 이용하여 구하시오.`;\n  const solution = `색칠한 부분의 넓이는 $${a}^{2}-${b}^{2}=(${a}+${b})(${a}-${b})=${a+b}\\\\times 100=${ans}(\\\\mathrm{cm}^{2})$이다.`;\n  let body = `<polygon points=\"75,25 165,25 165,115 255,115 255,205 75,205\" fill=\"#d9ead3\" stroke=\"#111\" stroke-width=\"1.5\"/>`\n    + PT.rightAngle(75, 25, 165, 25, 75, 205, 8)\n    + PT.rightAngle(75, 205, 75, 25, 255, 205, 8)\n    + PT.text(165, 220, `${a} cm`, { fs: 12 })\n    + PT.text(42, 115, `${a} cm`, { fs: 12 })\n    + PT.text(210, 102, `${b} cm`, { fs: 11 })\n    + PT.text(275, 160, `${b} cm`, { fs: 11 });\n  const figure = PT.svg(310, 240, body);\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_720":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(5, 9);\n  const ans = m * m;\n  const stem = `$a$, $b$가 정수이고 $x^{2}+${2*m}x+k$가 $(x+a)(x+b)$로 인수분해될 때, $k$가 될 수 있는 수 중에서 가장 큰 수를 구하시오.`;\n  const solution = `$a+b=${2*m}$, $k=ab$이므로 $a=b=${m}$일 때 $k=${m}\\\\times ${m}=${ans}$로 가장 크다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_721":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), b = randInt(3, 7);\n  const stem = `$${a}x^{2}y-${b}x^{2}y^{2}$의 인수인 것을 $<$보기$>$에서 모두 고른 것을 고르시오.\\n$<$보기$>$ ㄱ. $x$ ㄴ. $y^{2}$ ㄷ. $x^{3}$ ㄹ. $xy$ ㅁ. $x^{2}y^{2}$ ㅂ. $y(${a}-${b}y)$`;\n  const mc = makeChoices('ㄱ, ㄹ, ㅂ', ['ㄱ, ㄷ, ㅁ', 'ㄱ, ㅁ, ㅂ', 'ㄴ, ㄷ, ㄹ', 'ㄴ, ㄹ, ㅂ']);\n  const solution = `$${a}x^{2}y-${b}x^{2}y^{2}=x^{2}y(${a}-${b}y)$이므로 인수는 ㄱ, ㄹ, ㅂ이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_722":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(4, 7);                            \n  const q = randInt(2, 4);                             \n                                                                                          \n  const m = randInt(2, 4);\n  const pp = 2 * m, a = pp * pp;\n  const ans = 3 * m * m;\n  const stem = `두 식 $x^{2}+${2*pp}x+a$, $\\\\dfrac{1}{9}x^{2}+bxy+4y^{2}$이 모두 완전제곱식이 되도록 하는 양수 $a$, $b$에 대하여 $\\\\dfrac{a}{b}$의 값을 구하시오.`;\n  const solution = `$a=${pp}^{2}=${a}$이고 $b=2\\\\times\\\\dfrac{1}{3}\\\\times 2=\\\\dfrac{4}{3}$이므로 $\\\\dfrac{a}{b}=${a}\\\\div\\\\dfrac{4}{3}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_723":"return (function() {\n  const _l_res = (function() {\n  const b = -randInt(2, 5);                                           \n  const a = (2 * b - 3 + 1) / 2;                                \n  const ans = a + b;\n  const stem = `$6x^{2}+(2a-1)x+${-b}$를 인수분해하면 $(2x-1)(3x+b)$이다. 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  const solution = `$(2x-1)(3x+b)=6x^{2}+(2b-3)x-b$에서 $b=${b}$, $2a-1=${2*b-3}$이므로 $a=${a}$이다.\\n따라서 $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_724":"return (function() {\n  const _l_res = (function() {\n  const r = randInt(2, 4), b = randInt(5, 11);\n                                                                         \n  const k = b * r - 2 * r * r;\n  const stem = `$x-${r}$이 $2x^{2}-${b}x+k$의 인수일 때, 상수 $k$의 값을 고르시오.`;\n  const mc = makeChoices(`$${k}$`, [`$${k - 6}$`, `$${k - 3}$`, `$${k + 3}$`, `$${k + 6}$`]);\n  const solution = `$x=${r}$을 대입하면 $2\\\\times ${r*r}-${b*r}+k=0$이므로 $k=${k}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_725":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4), b = a + randInt(2, 4);              \n  const prod = a * b, sum = a + b;\n  const fp = 1, fq = prod, r = 2, s = sum - 2;\n  const ans = a + 2 * b;\n  const stem = `$x^{2}$의 계수가 $1$인 어떤 이차식을 인수분해하는데 세호는 $x$의 계수를 잘못 보고 $(x-${fp})(x-${fq})$로, 혜진이는 상수항을 잘못 보고 $(x+${r})(x+${s})$로 인수분해하였다. 처음 이차식을 바르게 인수분해하면 $(x+a)(x+b)$일 때, $a<b$인 상수 $a$, $b$에 대하여 $a+2b$의 값을 구하시오.`;\n  const solution = `세호는 상수항 $${prod}$를, 혜진이는 $x$의 계수 $${sum}$를 바르게 보았으므로 처음 식은 $x^{2}+${sum}x+${prod}=(x+${a})(x+${b})$이다.\\n따라서 $a=${a}$, $b=${b}$이므로 $a+2b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_726":"return (function() {\n  const _l_res = (function() {\n  const b = randInt(3, 8), a = 200 - b;\n  const c = randInt(295, 299), d = 300 - c;\n  const ans = (a + b) * (a - b) + (c + d) * (c + d);\n  const stem = `인수분해 공식을 이용하여 $${a}^{2}-${b}^{2}+${c}^{2}+2\\\\times ${c}\\\\times ${d}+${d}^{2}$의 값을 구하시오.`;\n  const solution = `$${a}^{2}-${b}^{2}=200\\\\times ${a-b}=${(a+b)*(a-b)}$이고 $(${c}+${d})^{2}=300^{2}=90000$이므로 합은 $${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_727":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = pick([3, 5]);\n  const stem = `다음 중 $-${p*p}ax^{3}+${q*q}axy^{2}$의 인수가 아닌 것을 고르시오.`;\n  const mc = makeChoices(`$xy(${p}x+${q}y)$`, [`$-x$`, `$${p}x-${q}y$`, `$-a(${p}x+${q}y)$`, `$ax(-${p}x+${q}y)$`]);\n  const solution = `$-${p*p}ax^{3}+${q*q}axy^{2}=-ax(${p}x+${q}y)(${p}x-${q}y)$이므로 $xy(${p}x+${q}y)$는 인수가 아니다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_728":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(3, 6);\n  const correct = `$4a^{2}+20ab+16b^{2}$`;\n  const dist = [\n    `$a^{2}+${2*k}a+${k*k}$`,\n    `$\\\\dfrac{1}{9}x^{2}+\\\\dfrac{2}{3}x+1$`,\n    `$2x^{2}-8xy+8y^{2}$`,\n    `$1+4y+4y^{2}$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 완전제곱식이 아닌 것을 고르시오.`;\n  const solution = `$4a^{2}+20ab+16b^{2}=4(a^{2}+5ab+4b^{2})=4(a+b)(a+4b)$이므로 완전제곱식이 아니다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_729":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(6, 10), q = randInt(2, 5);                                  \n                                                                                       \n  const r = p - 2, s = q - 2;\n  const c = p * q - r * s;\n  const ans = 2 + p - q;\n  const stem = `다항식 $(x+${r})(x-${s})-${c}$은 일차항의 계수가 $1$인 두 일차식의 곱으로 인수분해된다. 이 두 일차식의 합이 $ax+b$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  const solution = `$(x+${r})(x-${s})-${c}=x^{2}+${p-q}x-${p*q}=(x+${p})(x-${q})$이므로 두 일차식의 합은 $2x+${p-q}$이다.\\n따라서 $a=2$, $b=${p-q}$이므로 $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_730":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4), p = randInt(3, 6);\n                                    \n  const correct = `$x-${k}$`;\n  const dist = [`$x+${k}$`, `$x-${p}$`, `$x+${p}$`, `$3x-2$`];\n  const mc = makeChoices(correct, dist);\n  const stem = `두 다항식 $x^{2}+${p-k}x-${p*k}$과 $3x^{2}-${3*k+2}x+${2*k}$의 공통인 인수를 고르시오.`;\n  const solution = `두 식은 각각 $(x-${k})(x+${p})$, $(x-${k})(3x-2)$로 인수분해되므로 공통인수는 $x-${k}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_731":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4);\n  const correct = `$2x^{2}-5x-12$`;               \n  const dist = [\n    `$x^{2}-${2*k}x+${k*k}$`,\n    `$x^{2}-${k*k}$`,\n    `$x^{2}-${k+4}x+${4*k}$`,\n    `$3x^{2}-${3*k-2}x-${2*k}$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 $x-${k}$을 인수로 갖지 않는 것을 고르시오.`;\n  const solution = `$2x^{2}-5x-12=(2x+3)(x-4)$이므로 $x-${k}$을 인수로 갖지 않는다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_732":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4), b = -randInt(6, 9);                                  \n  const prod = -a * b, sum = a + b;           \n  const fp = 4, fq = prod / 4;\n                                        \n  const x1 = (prod % 4 === 0) ? 4 : 1, x2 = prod / x1;\n  const r = 2, s = -sum - 2;\n  const ans = a - b;\n  const stem = `어떤 이차식을 인수분해하는데 정민이는 $x$의 계수를 잘못 보아 $(x+${x1})(x-${x2})$로 인수분해하였고, 나연이는 상수항을 잘못 보아 $(x-${r})(x-${s})$로 인수분해하였다. 처음 이차식을 바르게 인수분해하면 $(x+a)(x+b)$일 때, $a>b$인 상수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`;\n  const solution = `정민이는 상수항 $-${prod}$를, 나연이는 $x$의 계수 $${sum}$를 바르게 보았으므로 처음 식은 $x^{2}${sum}x-${prod}=(x+${a})(x${b})$이다.\\n따라서 $a=${a}$, $b=${b}$이므로 $a-b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_733":"return (function() {\n  const _l_res = (function() {\n                                                              \n  const k = randInt(3, 5);\n  const c = 26;\n  const correct = `$5x-1$`;\n  const dist = [`$5x+1$`, `$5x+9$`, `$7x-1$`, `$7x+1$`];\n  const mc = makeChoices(correct, dist);\n  const stem = `다항식 $(6x-5)(x+4)-26x$가 $x$의 계수가 자연수이고 상수항이 정수인 두 일차식의 곱으로 인수분해될 때, 두 일차식의 합을 고르시오.`;\n  const solution = `$(6x-5)(x+4)-26x=6x^{2}-7x-20=(2x-5)(3x+4)$이므로 두 일차식의 합은 $5x-1$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_734":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(5, 8);                                     \n  const c2 = pick([3, 5, 7]);                                                                \n  const a = 1 - c2;\n  const stem = `두 다항식 $x^{2}+${p+1}x+${p}$과 $x^{2}+ax-${c2}$가 일차식의 공통인 인수를 가질 때, 정수 $a$의 값을 구하시오.`;\n  const solution = `$x^{2}+${p+1}x+${p}=(x+1)(x+${p})$이고, $x+${p}$가 $x^{2}+ax-${c2}$의 인수이면 $a$가 정수가 아니므로 공통인수는 $x+1$이다.\\n$x=-1$을 대입하면 $1-a-${c2}=0$이므로 $a=${a}$이다.`;\n  return { stem, choices: [], answer: String(a), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_735":"return (function() {\n  const _l_res = (function() {\n  const r = randInt(3, 5);                       \n  const p = pick([3, 5, 7]);                                           \n  const a = p - 2 * r, c1 = p * r;\n  const q = randInt(2, 5);                                           \n  const m2 = 3 * r + q, b = q * r;\n  const ans = b - a;\n  const stem = `두 다항식 $2x^{2}+ax-${c1}$, $3x^{2}-${m2}x+b$에 공통으로 들어 있는 인수가 $x-${r}$일 때, 상수 $a$, $b$에 대하여 $b-a$의 값을 구하시오.`;\n  const solution = `$x=${r}$을 대입하면 $a=${a}$, $b=${b}$이므로 $b-a=${b}-(${a})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_736":"return (function() {\n  const _l_res = (function() {\n  const n = pick([10, 11, 12, 13]);\n  const num = n + 1, den = 2 * n, g = gcd(num, den);\n  const correct = `$\\\\dfrac{${num/g}}{${den/g}}$`;\n  const dist = [`$\\\\dfrac{${num/g - 1}}{${den/g}}$`, `$\\\\dfrac{${num/g + 1}}{${den/g}}$`, `$\\\\dfrac{1}{2}$`, `$\\\\dfrac{2}{3}$`];\n  const mc = makeChoices(correct, dist);\n  const stem = `인수분해 공식을 이용하여 $\\\\left(1-\\\\dfrac{1}{2^{2}}\\\\right)\\\\times\\\\left(1-\\\\dfrac{1}{3^{2}}\\\\right)\\\\times\\\\left(1-\\\\dfrac{1}{4^{2}}\\\\right)\\\\times\\\\cdots\\\\times\\\\left(1-\\\\dfrac{1}{${n}^{2}}\\\\right)$을 계산한 값을 고르시오.`;\n  const solution = `$\\\\dfrac{1}{2}\\\\times\\\\dfrac{${n+1}}{${n}}=\\\\dfrac{${num/g}}{${den/g}}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_737":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(40, 50), y = randInt(12, 18);\n                                                                                      \n  const diff = pick([20, 30]);\n  const yy = 16, xx = yy + diff;\n  const A = (diff * diff) / ((yy + yy - 2) * 2);                      \n  const b1 = pick([14.3, 16.3, 17.3]), b2 = 20 - b1;\n  const B = 20;\n  const ans = A + B;\n  const stem = `두 수 $A=\\\\dfrac{${xx}^{2}-${2*yy}\\\\times ${xx}+${yy}^{2}}{${yy}^{2}-${yy-2}^{2}}$, $B=\\\\sqrt{${b1}\\\\times(${b1}+2\\\\times ${b2.toFixed(1)})+${b2.toFixed(1)}^{2}}$에 대하여 인수분해 공식을 이용하여 $A+B$의 값을 구하시오.`;\n  const solution = `$A=\\\\dfrac{(${xx}-${yy})^{2}}{(${yy}+${yy-2})(${yy}-${yy-2})}=${A}$, $B=\\\\sqrt{(${b1}+${b2.toFixed(1)})^{2}}=20$이므로 $A+B=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_738":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 6);\n  const stem = `다음 중 $${k}a^{2}b-${k}ab^{2}$의 인수가 아닌 것을 고르시오.`;\n  const mc = makeChoices(`$ab(a+b)$`, [`$${k}$`, `$ab$`, `$${k}a$`, `$a-b$`]);\n  const solution = `$${k}a^{2}b-${k}ab^{2}=${k}ab(a-b)$이므로 $ab(a+b)$는 인수가 아니다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_739":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const stem = `두 다항식 $${k}x^{2}+${k}xy$와 $xy+y^{2}$에 공통으로 있는 인수를 고르시오.`;\n  const mc = makeChoices(`$x+y$`, [`$x$`, `$x-y$`, `$x(x+y)$`, `$(x-y)(x+y)$`]);\n  const solution = `$${k}x(x+y)$, $y(x+y)$이므로 공통인수는 $x+y$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_740":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const correct = `$4a^{2}-12ab+16b^{2}$`;\n  const dist = [\n    `$x^{2}+${2*k}x+${k*k}$`,\n    `$y^{2}-2y+1$`,\n    `$\\\\dfrac{1}{4}a^{2}+a+1$`,\n    `$2x^{2}-8xy+8y^{2}$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 완전제곱식이 아닌 것을 고르시오.`;\n  const solution = `$4a^{2}-12ab+16b^{2}$은 완전제곱식 $(2a-4b)^{2}=4a^{2}-16ab+16b^{2}$과 일차항 계수가 다르므로 완전제곱식이 아니다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_741":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(5, 9), q = randInt(p + 2, p + 8);\n  const a = q - p;\n  const stem = `$x-1$이 $${p}x^{2}-${q}x+a$의 인수일 때, 상수 $a$의 값을 고르시오.`;\n  const mc = makeChoices(`$${a}$`, [`$${a - 3}$`, `$${a - 1}$`, `$${a + 3}$`, `$${a + 6}$`]);\n  const solution = `$x=1$을 대입하면 $${p}-${q}+a=0$이므로 $a=${a}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_742":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = p + 3;\n                                                           \n  const correct = `$(x-2)(x+5)-8=(x+6)(x-3)$`;\n  const dist = [\n    `$3a^{2}-3=3(a^{2}-3)$`,\n    `$9x^{2}+4=(3x+2)^{2}$`,\n    `$x^{2}-8x+16=(x+4)^{2}$`,\n    `$2x^{2}-10x+12=2(x-1)(x-6)$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 인수분해가 바르게 된 것을 고르시오.`;\n  const solution = `$(x-2)(x+5)-8=x^{2}+3x-18=(x+6)(x-3)$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_743":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(4, 7), p = randInt(2, k - 2);\n                                   \n  const correct = `$x-${k}$`;\n  const dist = [`$x+${p}$`, `$x-${p}$`, `$x+${k}$`, `$x-1$`];\n  const mc = makeChoices(correct, dist);\n  const stem = `두 다항식 $x^{2}-${k-p}x-${k*p}$와 $x^{2}-${k+p}x+${k*p}$에 공통으로 있는 인수를 고르시오.`;\n  const solution = `두 식은 각각 $(x-${k})(x+${p})$, $(x-${k})(x-${p})$이므로 공통인수는 $x-${k}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_744":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const stem = `다음 $<$보기$>$ 중에서 $x^{2}(x+${k})$의 인수만을 있는 대로 나열한 것을 고르시오.\\n$<$보기$>$ ㄱ. $x$ ㄴ. $x^{2}$ ㄷ. $x^{3}$ ㄹ. $x+${k}$ ㅁ. $x^{2}-${k*k}$ ㅂ. $x(x+${k})$`;\n  const mc = makeChoices('ㄱ, ㄴ, ㄹ, ㅂ', ['ㄴ, ㄹ', 'ㄱ, ㄴ, ㄹ', 'ㄴ, ㄷ, ㅂ', 'ㄱ, ㄴ, ㄹ, ㅁ']);\n  const solution = `$x^{2}(x+${k})$의 인수는 $x$, $x^{2}$, $x+${k}$, $x(x+${k})$이므로 ㄱ, ㄴ, ㄹ, ㅂ이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_745":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const correct = `$${k}x^{2}+${2*k}xy=${k}x(x+y)$`;\n  const dist = [\n    `$ax+bx=x(a+b)$`,\n    `$x^{2}y-xy^{2}=xy(x-y)$`,\n    `$2xy-10yz=2y(x-5z)$`,\n    `$12a^{2}b+8ab^{2}=4ab(3a+2b)$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 인수분해 결과가 옳지 않은 것을 고르시오.`;\n  const solution = `$${k}x^{2}+${2*k}xy=${k}x(x+2y)$이므로 옳지 않다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_746":"return (function() {\n  const _l_res = (function() {\n  const c = pick([15, 21, 35]);\n  const sums = [];\n  for (let d = 1; d <= c; d++) {\n    if (c % d === 0) {\n      sums.push(d - c / d);\n      sums.push(c / d - d);\n    }\n  }\n  const uniq = [...new Set(sums)];\n  const dist = shuffle(uniq).slice(0, 4).map(v => `$${v}$`);\n  const mc = makeChoices(`$${c}$`, dist);\n  const stem = `$x^{2}+ax-${c}$이 $(x+b)(x+c)$의 꼴로 인수분해될 때, 다음 중 상수 $a$의 값이 될 수 없는 것을 고르시오. (단, $b$와 $c$는 정수이다.)`;\n  const solution = `곱이 $-${c}$인 두 정수의 합으로 $${c}$는 나올 수 없다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_747":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(4, 9);\n  const ans = k * k;\n  const stem = `$x^{2}+${2*k}x+\\\\square$가 완전제곱식이 될 때, $\\\\square$ 안에 알맞은 수를 고르시오.`;\n  const mc = makeChoices(`$${ans}$`, [`$${k}$`, `$${2*k}$`, `$${4*k}$`, `$${4*ans}$`]);\n  const solution = `$\\\\left(\\\\dfrac{${2*k}}{2}\\\\right)^{2}=${k}^{2}=${ans}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_748":"return (function() {\n  const _l_res = (function() {\n  const r = randInt(2, 5), p = randInt(4, 8);\n                                         \n  const a = p - r, c = p * r;\n  const stem = `$x-${r}$이 $x^{2}+ax-${c}$의 인수일 때, 상수 $a$의 값을 구하시오.`;\n  const solution = `$x=${r}$을 대입하면 $${r*r}+${r}a-${c}=0$이므로 $a=${a}$이다.`;\n  return { stem, choices: [], answer: String(a), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_749":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(3, 6), p = randInt(1, k - 1);\n                                                  \n  const correct = `$x-${k}$`;\n  const dist = [`$x-${p}$`, `$x+${p}$`, `$x+${k}$`, `$x+${k+1}$`];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 두 다항식 $x^{2}-${k*k}$, $x^{2}-${k+p}x+${k*p}$에 공통으로 있는 인수를 고르시오.`;\n  const solution = `$x^{2}-${k*k}=(x+${k})(x-${k})$, $x^{2}-${k+p}x+${k*p}=(x-${p})(x-${k})$이므로 공통인수는 $x-${k}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_750":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4), b = randInt(3, 6);\n  const stem = `다음 중 다항식 $x(x-${a})(x+${b})$의 인수가 아닌 것을 고르시오.`;\n  const mc = makeChoices(`$(x+${a})(x-${b})$`, [`$x$`, `$x-${a}$`, `$x+${b}$`, `$x(x+${b})$`]);\n  const solution = `$(x+${a})(x-${b})$는 $x(x-${a})(x+${b})$의 인수가 아니다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_751":"return (function() {\n  const _l_res = (function() {\n  const b = pick([7, 9, 11]);                                  \n                                                                                                    \n  const bb = pick([9, 11]);\n  const k = (bb * bb - 1) / 5;\n  const stem = `다항식 $4x^{2}+${4*bb}x+5k+1$이 완전제곱식일 때, 상수 $k$의 값을 고르시오.`;\n  const mc = makeChoices(`$${k}$`, [`$${k - 4}$`, `$${k - 2}$`, `$${k + 2}$`, `$${k + 4}$`]);\n  const solution = `$(2x+${bb})^{2}=4x^{2}+${4*bb}x+${bb*bb}$이므로 $5k+1=${bb*bb}$에서 $k=${k}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_752":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(3, 6);                                           \n  const a = 3 * k - 2;\n  const stem = `$3x+1$이 $6x^{2}-ax-${k}$의 인수일 때, 상수 $a$의 값을 고르시오.`;\n  const mc = makeChoices(`$${a}$`, [`$${a - 4}$`, `$${a - 2}$`, `$${a + 2}$`, `$${a + 4}$`]);\n  const solution = `$(3x+1)(2x-${k})=6x^{2}-${a}x-${k}$이므로 $a=${a}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_753":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(3, 6), q = randInt(2, k - 1);\n                                                                     \n  const p = -k;\n  const stem = `두 다항식 $x^{2}-${k+q}x+${k*q}$와 $3x^{2}-${3*k-1}x-${k}$에 공통으로 있는 인수가 $x+p$일 때, $p$의 값을 고르시오.`;\n  const mc = makeChoices(`$${p}$`, [`$${p + 2}$`, `$-1$`, `$${-p - 2}$`, `$${-p}$`]);\n  const solution = `두 식은 각각 $(x-${k})(x-${q})$, $(x-${k})(3x+1)$이므로 공통인수는 $x-${k}$, 즉 $p=${p}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_754":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const stem = `다음 중 $${2*k}x^{2}y-${k}xy$의 인수가 아닌 것을 고르시오.`;\n  const mc = makeChoices(`$3x-y$`, [`$xy$`, `$${2*k}x-${k}$`, `$2x^{2}-x$`, `$2x^{2}y-xy$`]);\n  const solution = `$${2*k}x^{2}y-${k}xy=${k}xy(2x-1)$이므로 $3x-y$는 인수가 아니다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_755":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = p + pick([4, 6, 8]);\n                                                                      \n  const k = ((p + q) / 2) ** 2;\n  const stem = `$(x+${p})(x-${q})+k$가 완전제곱식이 되도록 하는 상수 $k$의 값을 고르시오.`;\n  const mc = makeChoices(`$${k}$`, [`$${k - 12}$`, `$${k - 8}$`, `$${k - 4}$`, `$${k + 4}$`]);\n  const solution = `$x^{2}-${q-p}x-${p*q}+k$가 완전제곱식이 되려면 $-${p*q}+k=\\\\left(\\\\dfrac{${q-p}}{2}\\\\right)^{2}$이므로 $k=${k}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_756":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(3, 6);\n  const pool = [\n    { txt: `$x^{2}-${2*k}x+${k*k}=(x-${2*k})^{2}$`, ok: false },\n    { txt: `$${k*k}x^{2}-25=(${k}x+5)(${k}x-5)$`, ok: true },\n    { txt: `$x^{2}-5x+6=(x-1)(x-6)$`, ok: false },\n    { txt: `$x^{2}+2x-24=(x+6)(x-4)$`, ok: true },\n    { txt: `$2x^{2}-7x-4=(x-4)(2x+1)$`, ok: true }\n  ];\n  const picked = shuffle(pool);\n  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];\n  const cnt = picked.filter(p => p.ok).length;\n  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');\n  const stem = `다음 $<$보기$>$ 중에서 인수분해가 옳은 것의 개수를 구하시오.\\n$<$보기$>$ ` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');\n  const solution = `인수분해가 옳은 것은 ${okMarks}로 모두 $${cnt}$개이다.`;\n  return { stem, choices: [], answer: String(cnt), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_757":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4);\n  const pool = [\n    { txt: `$x^{2}-${k}x$`, ok: true },\n    { txt: `$x^{2}-${2*k}x+${k*k}$`, ok: true },\n    { txt: `$x^{2}+x-${k*(k+1)}$`, ok: true },\n    { txt: `$2x^{2}-5x-3$`, ok: false }\n  ];\n  const picked = shuffle(pool);\n  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];\n  const cnt = picked.filter(p => p.ok).length;\n  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');\n  const stem = `다음 $<$보기$>$의 다항식 중에서 $x-${k}$를 인수로 갖는 것의 개수를 구하시오.\\n$<$보기$>$ ` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');\n  const solution = `$x-${k}$를 인수로 갖는 것은 ${okMarks}로 모두 $${cnt}$개이다.`;\n  return { stem, choices: [], answer: String(cnt), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_758":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const correct = `$${k}x-1$`;\n  const dist = [`$${k}x$`, `$x-${k}$`, `$x-1$`, `$${k}x+1$`];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 두 식에 공통으로 들어 있는 인수를 고르시오.\\n$${3*k}x^{2}y-3xy$, $a(${k}x-1)-b(1-${k}x)$`;\n  const solution = `$3xy(${k}x-1)$, $(a+b)(${k}x-1)$이므로 공통인수는 $${k}x-1$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_759":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(6, 9);                                      \n  const b = randInt(5, 8);                            \n  const c = randInt(2, 4);                            \n  const d = randInt(3, 4);                                  \n  const e = randInt(4, 6);                                                                  \n                                                            \n  const aa = randInt(8, 10);              \n  const correct = `$a^{2}+${2*aa}a+\\\\square$`;\n  const dist = [\n    `$a^{2}+\\\\square a+${b*b}$`,\n    `$4y^{2}+2y+\\\\dfrac{1}{\\\\square}$`,\n    `$9x^{2}-\\\\square xy+16y^{2}$`,\n    `$25x^{2}-\\\\square x+4$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 식이 완전제곱식이 되도록 하는 $\\\\square$ 안의 양수 중에서 가장 큰 것을 고르시오.`;\n  const solution = `각 $\\\\square$ 안의 값은 차례로 $${aa*aa}$, $${2*b}$, $4$, $24$, $20$이므로 가장 큰 것은 $${aa*aa}$인 $a^{2}+${2*aa}a+\\\\square$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_760":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4), k2 = k * k, k4 = k2 * k2;\n  const stem = `다음 중 $x^{4}-${k4}$의 인수가 아닌 것을 고르시오.`;\n  const mc = makeChoices(`$x^{2}+${k}$`, [`$x-${k}$`, `$x+${k}$`, `$x^{2}+${k2}$`, `$x^{2}-${k2}$`]);\n  const solution = `$x^{4}-${k4}=(x^{2}+${k2})(x+${k})(x-${k})$이므로 $x^{2}+${k}$는 인수가 아니다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_761":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(4, 8);\n  const ans = m * m;\n  const stem = `자연수 $a$, $b$와 상수 $k$에 대하여 $x^{2}+${2*m}x+k$를 인수분해하면 $(x+a)(x+b)$이다. $k$의 값이 될 수 있는 수 중에서 가장 큰 값을 구하시오.`;\n  const solution = `$a+b=${2*m}$, $k=ab$이므로 $a=b=${m}$일 때 $k=${ans}$로 가장 크다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_762":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5), p = randInt(3, 6);\n                                    \n  const correct = `$x+${k}$`;\n  const dist = [`$x-${k}$`, `$x-${p}$`, `$x+${p}$`, `$2x-1$`];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 두 다항식 $x^{2}${k-p === 0 ? '' : (k-p > 0 ? `+${k-p}x` : `${k-p}x`)}-${k*p}$, $2x^{2}+${2*k-1}x-${k}$에 공통으로 들어 있는 인수를 고르시오.`;\n  const solution = `두 식은 각각 $(x+${k})(x-${p})$, $(x+${k})(2x-1)$이므로 공통인수는 $x+${k}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_763":"return (function() {\n  const _l_res = (function() {\n  const r = randInt(2, 4);                       \n  const p = randInt(2, 5);                                  \n  const a = -(r + p), c1 = r * p;\n  const m2 = randInt(1, 3);                                       \n  const b = m2 * r - 3 * r * r;\n  const ans = a + b;\n  const stem = `상수 $a$, $b$에 대하여 $x^{2}+ax+${c1}$과 $3x^{2}-${m2}x+b$에 공통으로 들어 있는 인수가 $x-${r}$일 때, $a+b$의 값을 구하시오.`;\n  const solution = `$x=${r}$을 대입하면 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_764":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4), b = randInt(3, 6), d = randInt(2, 5);\n                                              \n  const m = 2 * a * b + d;\n  const stem = `$${a*a}x^{2}+(m-${d})xy+${b*b}y^{2}$이 완전제곱식이 될 때, 양수 $m$의 값을 고르시오.`;\n  const mc = makeChoices(`$${m}$`, [`$${m - 4}$`, `$${m - 2}$`, `$${m + 2}$`, `$${m + 4}$`]);\n  const solution = `$m-${d}=\\\\pm ${2*a*b}$이고 $m>0$이므로 $m=${m}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_765":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(3, 5), n = randInt(2, 4);\n                                                                 \n  const correct = `$(${m-1}x+${n-1}y)(${m+1}x-${n+1}y)$`;\n  const dist = [\n    `$(${m-1}x-${n-1}y)(${m+1}x+${n+1}y)$`,\n    `$(${m-1}x+${n-1}y)(${m+1}x+${n+1}y)$`,\n    `$(x+${m-1}y)(${m+1}x-${n+1}y)$`,\n    `$(${m-1}x-${n-1}y)(${m+1}x-${n+1}y)$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `두 수 $a$, $b$에 대하여 $a*b=(a-b)^{2}$이라고 할 때, $(${m}x*y)-(x*${n}y)$를 인수분해한 것을 고르시오.`;\n  const solution = `$(${m}x-y)^{2}-(x-${n}y)^{2}=(${m+1}x-${n+1}y)(${m-1}x+${n-1}y)$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_766":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(11, 18), q = randInt(19, 27);\n  const s = p + q;\n  const k = pick([120, 150, 180]);\n  const d = pick([0.15, 0.25]);\n  const x = (0.5 + d).toFixed(2), y = (0.5 - d).toFixed(2);\n  const denom = 2 * d;                      \n  const ans = Math.round(k / denom);\n  const stem = `인수분해 공식을 이용하여 $\\\\dfrac{${p}\\\\times ${k}+${q}\\\\times ${k}}{${s}\\\\times ${x}^{2}-${s}\\\\times ${y}^{2}}$을 계산한 값을 구하시오.`;\n  const solution = `분자는 $${k}(${p}+${q})=${s}\\\\times ${k}$, 분모는 $${s}(${x}+${y})(${x}-${y})=${s}\\\\times ${denom}$이므로 구하는 값은 $\\\\dfrac{${k}}{${denom}}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_767":"return (function() {\n  const _l_res = (function() {\n  const c = pick([24, 36, 48]);\n  let minP = 1e9, maxP = 0;\n  for (let a = 1; a * a <= c; a++) {\n    if (c % a === 0) {\n      const s = a + c / a;\n      if (s < minP) minP = s;\n      if (s > maxP) maxP = s;\n    }\n  }\n  const ans = maxP + minP;\n  const stem = `자연수 $a$, $b$에 대하여 $x^{2}+px+${c}$이 $(x+a)(x+b)$로 인수분해된다고 할 때, 정수 $p$가 될 수 있는 가장 큰 값과 가장 작은 값의 합을 고르시오.`;\n  const mc = makeChoices(`$${ans}$`, [`$${ans - 7}$`, `$${ans - 3}$`, `$${ans - 2}$`, `$${ans + 2}$`]);\n  const solution = `$p=a+b$의 최댓값은 $1+${c}=${maxP}$, 최솟값은 $${minP}$이므로 합은 $${ans}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_768":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 4);\n  const kStr = k === 1 ? '' : String(k);\n  const correct = `$a(b+${k})(x-y)$`;\n  const dist = [\n    `$a(b-${k})(x-y)$`,\n    `$a(b+${k})(y-x)$`,\n    `$a(b-${k})(y-x)$`,\n    `$(${k+1})ab(x-y)$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `$ab(x-y)-${kStr}a(y-x)$를 인수분해한 것을 고르시오.`;\n  const solution = `$ab(x-y)+${kStr}a(x-y)=a(b+${k})(x-y)$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_769":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const correct = `$${2*k}x^{2}+${6*k}x=${2*k}x(x+3)$`;\n  const dist = [\n    `$3x-9xy=3x(1+3y)$`,\n    `$-4x-8y=-4(x-2y)$`,\n    `$-3x^{2}+6x=-3x(x+2)$`,\n    `$2xy-10x=2x(y+5)$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 인수분해를 바르게 한 것을 고르시오.`;\n  const solution = `$${2*k}x^{2}+${6*k}x=${2*k}x(x+3)$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_770":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(3, 6), d = randInt(2, 6);\n                                   \n  const a = 2 * m + d;\n  const stem = `$x^{2}+(2a-${2*d})xy+${m*m}y^{2}$가 완전제곱식이 될 때, 양수 $a$의 값을 구하시오.`;\n  const solution = `$(x\\\\pm ${m}y)^{2}$에서 $2a-${2*d}=\\\\pm ${2*m}$이고 $a>0$이므로 $2a-${2*d}=${2*m}$, 즉 $a=${a}$이다.`;\n  return { stem, choices: [], answer: String(a), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_771":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5), d = 3;                                  \n                                                      \n  const m = pick([200, 300, 400]);\n  const diff = pick([3, 6]);                                                                             \n  const t = randInt(2, 4);\n  const a = 100 * t + t, b = 100 * t - t;\n  const ans = 20 * t;\n  const stem = `인수분해 공식을 이용하여 $\\\\sqrt{${a}^{2}-${b}^{2}}$을 계산한 값을 고르시오.`;\n  const mc = makeChoices(`$${ans}$`, [`$${ans - 20}$`, `$${ans}\\\\sqrt{2}$`, `$${(ans-10)}\\\\sqrt{2}$`, `$${ans + 20}$`]);\n  const solution = `$\\\\sqrt{(${a}+${b})(${a}-${b})}=\\\\sqrt{${200*t}\\\\times ${2*t}}=\\\\sqrt{${ans*ans}}=${ans}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_772":"return (function() {\n  const _l_res = (function() {\n  const r = randInt(3, 6), B = -randInt(4, 7);\n                                          \n  const A = B - r, c = -B * r;\n  const ans = A + B;\n  const stem = `$x^{2}+Ax+${c}$을 인수분해한 식이 $(x+B)(x-${r})$일 때, $A+B$의 값을 구하시오. (단, $A$, $B$는 상수)`;\n  const solution = `$(x+B)(x-${r})=x^{2}+(B-${r})x-${r}B$이므로 $B=${B}$, $A=${A}$이다.\\n따라서 $A+B=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_773":"return (function() {\n  const _l_res = (function() {\n  const b = pick([6, 8]), c = pick([3, 5]);\n                                              \n                                                                                                       \n  const bb = 6, cc = pick([3, 5]);\n  const a = (cc - 3 * bb + 7) / 2;\n  const ans = a * bb * cc;\n  const stem = `$${bb}x^{2}+(2a-7)x-${3*cc}$을 인수분해하면 $(x-3)(bx+c)$일 때, 상수 $a$, $b$, $c$에 대하여 $abc$의 값을 고르시오.`;\n  const mc = makeChoices(`$${ans}$`, [`$${ans + 30}$`, `$${ans + 60}$`, `$${-ans}$`, `$${ans / 2}$`]);\n  const solution = `$(x-3)(bx+c)=bx^{2}+(c-3b)x-3c$에서 $b=${bb}$, $c=${cc}$, $2a-7=${cc-3*bb}$이므로 $a=${a}$이다.\\n따라서 $abc=${ans}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_774":"return (function() {\n  const _l_res = (function() {\n                         \n                                      \n                                      \n  const k = randInt(1, 3);\n  const p = 2 * k + 1;           \n  const correct = `$2x+${p}$`;\n  const dist = [`$2x-${p}$`, `$3x+1$`, `$4x-5$`, `$6x+1$`];\n  const mc = makeChoices(correct, dist);\n  const c1_1 = 3 * p + 2, c1_0 = p;\n  const c2_1 = 4 * p - 10, c2_0 = 5 * p;\n  const c2Str = c2_1 === 0 ? '' : (c2_1 > 0 ? `+${c2_1}x` : `${c2_1}x`);\n  const stem = `두 다항식 $6x^{2}+${c1_1}x+${c1_0}$, $8x^{2}${c2Str}-${c2_0}$에 공통으로 들어 있는 인수를 고르시오.`;\n  const solution = `두 식은 각각 $(2x+${p})(3x+1)$, $(2x+${p})(4x-5)$이므로 공통인수는 $2x+${p}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_775":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const pool = [\n    { txt: `$x^{2}+${2*k}x+${k*k}$`, ok: true },\n    { txt: `$4x^{2}+12x+9$`, ok: true },\n    { txt: `$9x^{2}+12xy+4y^{2}$`, ok: true },\n    { txt: `$x^{2}+${k}x+${k}$`, ok: false },\n    { txt: `$\\\\dfrac{1}{4}x^{2}-3x+9$`, ok: true }\n  ];\n  const picked = shuffle(pool);\n  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];\n  const cnt = picked.filter(p => p.ok).length;\n  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');\n  const stem = `다음 $<$보기$>$ 중 완전제곱식으로 인수분해되는 것은 몇 개인지 구하시오.\\n$<$보기$>$ ` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');\n  const solution = `완전제곱식으로 인수분해되는 것은 ${okMarks}로 모두 $${cnt}$개이다.`;\n  return { stem, choices: [], answer: String(cnt), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_776":"return (function() {\n  const _l_res = (function() {\n  const correct = `$(x-2)(x+5)-8=(x+6)(x-3)$`;\n  const dist = [\n    `$3a^{2}-3b^{2}=3(a-b)^{2}$`,\n    `$9x^{2}+4y^{2}=(3x+2y)^{2}$`,\n    `$x^{2}-8x+16=(x+4)^{2}$`,\n    `$6x^{2}-24x+12=6(x-1)(x-3)$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 인수분해를 바르게 한 것을 고르시오.`;\n  const solution = `$(x-2)(x+5)-8=x^{2}+3x-18=(x+6)(x-3)$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_777":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(4, 7), q = randInt(2, p - 2);                                      \n                                                               \n  const r = p - 1, s = q - 1, c = p * q - r * s;\n  const correct = `$(x-${p})(x+${q})$`;\n  const dist = [\n    `$(x-${p-2})(x+${q+2})$`,\n    `$(x-${p+1})(x+${q+1})$`,\n    `$(x-${p})(x-${q})$`,\n    `$(x+${p})(x-${q})$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `$(x-${r})(x+${s})-${c}$을 인수분해한 것을 고르시오.`;\n  const solution = `$(x-${r})(x+${s})-${c}=x^{2}-${p-q}x-${p*q}=(x-${p})(x+${q})$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_778":"return (function() {\n  const _l_res = (function() {\n  const n = pick([98, 99, 102, 103]), k = randInt(2, 5);\n  const stem = `다음 중 $${n}^{2}-${2*k}\\\\times ${n}+${k*k}$을 계산하는 데 가장 알맞은 인수분해 공식을 고르시오.`;\n  const mc = makeChoices('$a^{2}-2ab+b^{2}=(a-b)^{2}$', [\n    '$a^{2}+2ab+b^{2}=(a+b)^{2}$',\n    '$a^{2}-b^{2}=(a+b)(a-b)$',\n    '$x^{2}+(a+b)x+ab=(x+a)(x+b)$',\n    '$acx^{2}+(ad+bc)x+bd=(ax+b)(cx+d)$'\n  ]);\n  const solution = `$${n}^{2}-2\\\\times ${n}\\\\times ${k}+${k}^{2}=(${n}-${k})^{2}$이므로 $a^{2}-2ab+b^{2}=(a-b)^{2}$이 가장 알맞다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_779":"return (function() {\n  const _l_res = (function() {\n  const c = pick([12, 16, 18, 20, 24]);\n  const ans = 1 + c;\n  const stem = `다항식 $x^{2}+kx+${c}$이 $(x+a)(x+b)$로 인수분해될 때, $k$의 값 중 가장 큰 정수를 구하시오. (단, $a$, $b$는 정수)`;\n  const solution = `$ab=${c}$, $k=a+b$이므로 $(a, b)=(1, ${c})$일 때 $k=1+${c}=${ans}$로 가장 크다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_780":"return (function() {\n  const _l_res = (function() {\n  const r = randInt(2, 4);                       \n  const p = randInt(2, 5);                                          \n  const a = -(r + p), c1 = r * p;\n  const m2 = randInt(4, 7);                                       \n  const b = m2 * r - 3 * r * r;\n  const ans = a + b;\n  const stem = `두 다항식 $x^{2}+ax+${c1}$과 $3x^{2}-${m2}x+b$에 공통으로 들어 있는 인수가 $x-${r}$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`;\n  const mc = makeChoices(`$${ans}$`, [`$${ans + 3}$`, `$${ans + 7}$`, `$${-ans - 3}$`, `$${-ans + 4}$`]);\n  const solution = `$x=${r}$을 대입하면 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_781":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(2, 5);                               \n  const r = randInt(2, 4);                         \n  const A2 = (4 * p) ** 2, B = r * r;\n  const ans = A2 + B;\n  const stem = `$4x^{2}-Axy+${p*p}y^{2}$와 $9x^{2}-${6*r}x+B$가 각각 완전제곱식일 때, $A^{2}+B$의 값을 구하시오.`;\n  const solution = `$A=\\\\pm ${4*p}$이므로 $A^{2}=${A2}$이고, $B=${r}^{2}=${B}$이므로 $A^{2}+B=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_782":"return (function() {\n  const _l_res = (function() {\n  const n = pick([17, 21, 25]);                             \n                                         \n  const m = (n + 1) / 2;\n  const ans = m * m;\n                                                                                                                           \n                                                                                        \n                                  \n  let sum = 1;\n  for (let k = n; k >= 5; k -= 4) {\n    sum += k * k - (k - 2) * (k - 2);\n  }\n  const stem = `인수분해 공식을 이용하여 $${n}^{2}-${n-2}^{2}+${n-4}^{2}-${n-6}^{2}+\\\\cdots+5^{2}-3^{2}+1^{2}$의 값을 구하시오.`;\n  const solution = `두 항씩 묶으면 $2\\\\{(${n}+${n-2})+(${n-4}+${n-6})+\\\\cdots+(5+3)\\\\}+1=${sum-1}+1=${sum}$이다.`;\n  return { stem, choices: [], answer: String(sum), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_783":"return (function() {\n  const _l_res = (function() {\n  const p = pick([3, 5, 7, 11]);\n                                                               \n                                                                 \n  const valid = [1 - 2 * p, p - 2, 2 * p - 1, 2 - p];\n  let bad = 6;\n  while (valid.includes(bad)) bad++;\n  const mc = makeChoices(`$${bad}$`, valid.map(v => `$${v}$`));\n  const stem = `다음 중 $2x^{2}+\\\\square x-${p}$이 정수 계수로 인수분해될 때, $\\\\square$에 들어갈 수 없는 수를 고르시오.`;\n  const solution = `$(2x+m)(x+n)$에서 $mn=-${p}$일 때 가능한 일차항의 계수는 $${valid.join('$, $')}$이므로 $${bad}$은 들어갈 수 없다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_784":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5), b = randInt(2, 4);\n                                                      \n  const a = -k, c = -k;\n  const ans = a + b - c;                     \n  const stem = `$x^{2}+${b}xy-${2*k}x-${b*k}y+${k*k}$를 $(x+a)(x+by+c)$로 인수분해하였다. $a+b-c$의 값을 구하시오.`;\n  const solution = `주어진 식은 $(x-${k})(x+${b}y-${k})$로 인수분해되므로 $a=-${k}$, $b=${b}$, $c=-${k}$이다.\\n따라서 $a+b-c=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_785":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(3, 8), b = randInt(1, 3), c0 = randInt(3, 7);\n                                                      \n  const bStr = b === 1 ? '' : String(b);\n  const c = -c0;\n  const ans = a + b - c;\n  const stem = `$${a*a}x^{2}+${2*a*b}xy+${b === 1 ? '' : b*b}y^{2}-${c0*c0}$를 $(ax+by+${c0})(ax+by+c)$로 인수분해하였다. $a$, $b$를 양수로 정할 때, $a+b-c$의 값을 구하시오.`;\n  const solution = `$(${a}x+${bStr}y)^{2}-${c0}^{2}=(${a}x+${bStr}y+${c0})(${a}x+${bStr}y-${c0})$이므로 $a=${a}$, $b=${b}$, $c=${c}$이다.\\n따라서 $a+b-c=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();"};
  const __M = Object.create(Math);
  const __UID_META = {};
  const __taskUidInfo = value => __UID_META[String(value)] || null;
  const __taskUidStarts = (value,testIndex) => { const m=__taskUidInfo(value); return !!m && m.s.includes(testIndex); };
  const __taskUidEnds = (value,testIndex) => { const m=__taskUidInfo(value); return !!m && m.e.includes(testIndex); };
  const __taskUidIncludes = (value,testIndex) => { const m=__taskUidInfo(value); return !!m && m.i.includes(testIndex); };
  const __taskUidNumber = value => { const m=__taskUidInfo(value); return m&&m.n ? m.n : String(value).split('#').pop(); };
  const __root = {Math:__M,G:{}}; __root.globalThis=__root; __root.window=__root; __root.self=__root;
  __root.__taskUidStarts=__taskUidStarts; __root.__taskUidEnds=__taskUidEnds; __root.__taskUidIncludes=__taskUidIncludes; __root.__taskUidNumber=__taskUidNumber;
  const __ids = Object.keys(__entries);
  const __fns = (new Function('root','globalThis','window','self','Math','__entries','__ids','__taskUidStarts','__taskUidEnds','__taskUidIncludes','__taskUidNumber', 'with(root){\n'+__source+'\nreturn (function(){ const __taskBoundFns=Object.create(null); for(const __taskId of __ids){ __taskBoundFns[__taskId]=eval("(function(seed){"+String.fromCharCode(10)+(((__entries[__taskId].trimStart().startsWith("(")?__entries[__taskId].trimStart().slice(1).trimStart():"").startsWith("function")||(__entries[__taskId].trimStart().startsWith("(")?__entries[__taskId].trimStart().slice(1).trimStart():"").startsWith("async function"))?"return ":"")+__entries[__taskId]+String.fromCharCode(10)+"})"); } return __taskBoundFns; })();\n}'))(__root,__root,__root,__root,__M,__entries,__ids,__taskUidStarts,__taskUidEnds,__taskUidIncludes,__taskUidNumber);
  const __PT = __root.PT, __H = __root.H, __G = __root.G;
  const __rng = seed => { let x = seed >>> 0; return () => { x = (x + 0x6D2B79F5) | 0; let t = x; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const __SH = {"fc2_621":3176913631,"fc2_622":404928319,"fc2_623":4091992870,"fc2_624":3319361504,"fc2_625":3252411723,"fc2_626":4083909863,"fc2_627":2029255160,"fc2_628":3009014830,"fc2_629":242180199,"fc2_630":877240649,"fc2_631":3446734862,"fc2_632":1742294631,"fc2_633":4142387349,"fc2_634":1688395356,"fc2_635":429596162,"fc2_636":3582841909,"fc2_637":161513035,"fc2_638":1903548699,"fc2_639":3915345791,"fc2_640":4224904093,"fc2_641":3128045425,"fc2_642":4107256902,"fc2_643":1151037065,"fc2_644":1379052830,"fc2_645":1497799730,"fc2_646":1667521780,"fc2_647":2226145054,"fc2_648":3576896389,"fc2_649":1140792783,"fc2_650":1891752796,"fc2_651":2312047458,"fc2_652":1859151872,"fc2_653":2010850005,"fc2_654":605104943,"fc2_655":2615136171,"fc2_656":3269616143,"fc2_657":2515408948,"fc2_658":1563224456,"fc2_659":381585329,"fc2_660":3667324548,"fc2_661":1150298162,"fc2_662":3310273242,"fc2_663":1237249857,"fc2_664":2963465964,"fc2_665":876395074,"fc2_666":4199218965,"fc2_667":1772712587,"fc2_668":2580197315,"fc2_669":2856783358,"fc2_670":1679749530,"fc2_671":3336721055,"fc2_672":3880275459,"fc2_673":1788676009,"fc2_674":2302951129,"fc2_675":3922984229,"fc2_676":3920392110,"fc2_677":299681882,"fc2_678":1939326469,"fc2_679":3016800992,"fc2_680":1173941794,"fc2_681":368428858,"fc2_682":4124134631,"fc2_683":65361862,"fc2_684":1220642521,"fc2_685":2400358781,"fc2_686":3100027852,"fc2_687":1117127610,"fc2_688":1800013261,"fc2_689":2605831528,"fc2_690":1704688361,"fc2_691":1714086694,"fc2_692":356210882,"fc2_693":2343527636,"fc2_694":3706230380,"fc2_695":1644285080,"fc2_696":501182555,"fc2_697":2932443631,"fc2_698":4143853254,"fc2_699":1637731591,"fc2_700":1604438697,"fc2_701":15679117,"fc2_702":310311795,"fc2_703":1179607867,"fc2_704":3720095219,"fc2_705":4290043093,"fc2_706":286495851,"fc2_707":1179610735,"fc2_708":850819461,"fc2_709":1454620668,"fc2_710":2477888541,"fc2_711":3282714760,"fc2_712":3277189643,"fc2_713":3987951498,"fc2_714":2779035466,"fc2_715":2365581904,"fc2_716":572575384,"fc2_717":1935128600,"fc2_718":2630860540,"fc2_719":2565637251,"fc2_720":2708356440,"fc2_721":1931768660,"fc2_722":41463762,"fc2_723":2596749675,"fc2_724":3867483029,"fc2_725":342272874,"fc2_726":4096729554,"fc2_727":548037123,"fc2_728":3671977350,"fc2_729":4040912915,"fc2_730":3705528613,"fc2_731":2266115617,"fc2_732":2841028471,"fc2_733":913159243,"fc2_734":3308664321,"fc2_735":1809585343,"fc2_736":1382706994,"fc2_737":1831522816,"fc2_738":2626558410,"fc2_739":2923598590,"fc2_740":688101359,"fc2_741":4207942114,"fc2_742":1581602512,"fc2_743":928554843,"fc2_744":312753271,"fc2_745":301862149,"fc2_746":3283949026,"fc2_747":1311245477,"fc2_748":903306839,"fc2_749":2723699499,"fc2_750":3432513611,"fc2_751":206693862,"fc2_752":641678505,"fc2_753":1124181773,"fc2_754":2531856255,"fc2_755":3451658789,"fc2_756":1043872764,"fc2_757":1041585192,"fc2_758":1400831820,"fc2_759":259915113,"fc2_760":577798170,"fc2_761":1491617261,"fc2_762":304387502,"fc2_763":1421832854,"fc2_764":547003738,"fc2_765":112059476,"fc2_766":2462796457,"fc2_767":2046005385,"fc2_768":917838322,"fc2_769":4037342355,"fc2_770":3963025531,"fc2_771":4057626823,"fc2_772":1452895254,"fc2_773":3887235275,"fc2_774":3442995501,"fc2_775":801882626,"fc2_776":2189260557,"fc2_777":4122488155,"fc2_778":255146864,"fc2_779":4054208757,"fc2_780":402064525,"fc2_781":2668883651,"fc2_782":2241494775,"fc2_783":3610844197,"fc2_784":1161544052,"fc2_785":746455178};
  const __FIX_REPORT_TEXT = (s) => typeof s !== 'string' ? s : s.replace(/(?<![0-9])1([a-z])(?=[^a-zA-Z0-9]|$)/g, '$1');
REGISTER({unit:"m3_factor", types:__ids.map(id=>({id})), make(id,seed){ const key=String(id); if(!__fns[key]) throw Error('unknown class type '+key); const __callSeed=((Math.imul(seed>>>0,0x9e3779b1)^(__SH[key]>>>0))>>>0); __M.random=__rng(__callSeed); if(__H&&typeof __H.setSeed==='function')__H.setSeed(__callSeed); let raw=null; for(let attempt=0;attempt<20;attempt++){raw=__fns[key](__PT,__H,__G,seed);if(raw)break;} if(!raw) throw Error('empty class output after 20 attempts '+key); const make=()=>{const c0=raw.c??raw.choices??null,c=Array.isArray(c0)&&c0.length?c0.map(String):null;let a=raw.a??raw.answer;if(c){const s=String(a??'').trim(),ix='①②③④⑤'.indexOf(s);if(ix>=0)a=ix+1;else if(Number.isInteger(Number(a))&&Number(a)>=1&&Number(a)<=c.length)a=Number(a);else{const j=c.findIndex(x=>x.trim()===s);a=j>=0?j+1:a;}}else a=String(a??'');const f=raw.figure??raw.figure_svg??raw.svg??null;const out={question:String(raw.q??raw.stem??raw.question??''),choices:c,answer:a,solution:String(raw.e??raw.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(f):f)}; for(const k of ['question','solution']) out[k]=__FIX_REPORT_TEXT(out[k]); if(out.choices) out.choices=out.choices.map(x=>__FIX_REPORT_TEXT(x)); return out;}; const g=__H&&typeof __H.guard==='function'?__H.guard({make:()=>make()}):null; return g?g.make(key,seed):make(); }});
}) (REGISTER);

// ==BLOCK C2-end==
