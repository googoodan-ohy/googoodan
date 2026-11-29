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

  T.push({ id: 'c1m3expandn044', gen(R) {
    const f = R.int(0, 2);
    let expr, ans, wr;
    if (f === 0) {
      const a = R.nz(-5, 6), b = R.nz(-6, 6), c = R.nz(-5, 6), d = R.nz(-6, 6);
      const p1 = H.poly([[a, 'x'], [b, '']]), p2 = H.poly([[c, 'x'], [d, '']]);
      const c2 = a * c, c1 = a * d + b * c, c0 = b * d;
      expr = `\\left(${p1}\\right)\\left(${p2}\\right)`;
      ans = `$${H.poly([[c2, 'x^{2}'], [c1, 'x'], [c0, '']])}$`;
      wr = [[c2, c1 + 1, c0], [c2, c1 - 1, c0], [c2, -c1 || 5, c0], [c2, c1, -c0], [c2, a * d - b * c, c0], [c2 + 1, c1, c0], [c2, c1 + 2, c0], [c2, c1, c0 + 1]].map(([x, y, z]) => `$${H.poly([[x, 'x^{2}'], [y, 'x'], [z, '']])}$`);
    } else if (f === 1) {
      const a = R.nz(-4, 5), b = R.nz(-5, 5), c = R.nz(-4, 5), d = R.nz(-5, 5);
      const p1 = H.poly([[a, 'x'], [b, 'y']]), p2 = H.poly([[c, 'x'], [d, 'y']]);
      const c2 = a * c, c1 = a * d + b * c, c0 = b * d;
      expr = `\\left(${p1}\\right)\\left(${p2}\\right)`;
      ans = `$${H.poly([[c2, 'x^{2}'], [c1, 'xy'], [c0, 'y^{2}']])}$`;
      wr = [[c2, c1 + 1, c0], [c2, c1 - 1, c0], [c2, -c1 || 5, c0], [c2, c1, -c0], [c2, a * d - b * c, c0], [c2 + 1, c1, c0], [c2, c1 + 2, c0], [c2, c1, c0 + 1]].map(([x, y, z]) => `$${H.poly([[x, 'x^{2}'], [y, 'xy'], [z, 'y^{2}']])}$`);
    } else {
      const a = R.int(1, 4), b = R.nz(-3, 3), c = R.int(1, 4), d = R.nz(-4, 4), e = R.nz(-4, 4);
      const p1 = H.poly([[a, 'x'], [b, '']]), p2 = H.poly([[c, 'x'], [d, 'y'], [e, '']]);
      const cx2 = a * c, cxy = a * d, cx = a * e + b * c, cy = b * d, c0 = b * e;
      expr = `\\left(${p1}\\right)\\left(${p2}\\right)`;
      const mk = (x2, xy, x, y, k) => `$${H.poly([[x2, 'x^{2}'], [xy, 'xy'], [x, 'x'], [y, 'y'], [k, '']])}$`;
      ans = mk(cx2, cxy, cx, cy, c0);
      wr = [mk(cx2, cxy, cx + 1, cy, c0), mk(cx2, cxy, cx - 1, cy, c0), mk(cx2, -cxy, cx, cy, c0), mk(cx2, cxy, cx, -cy, c0), mk(cx2, cxy, cx, cy, -c0), mk(cx2, cxy + 1, cx, cy, c0), mk(cx2, cxy, cx + 2, cy, c0), mk(cx2 + 1, cxy, cx, cy, c0)];
    }
    const ch = H.choices(R, ans, wr);
    return { question: `다음 식을 전개하세요.\n$${expr}$`, choices: ch.choices, answer: ch.answer, solution: `분배법칙을 이용하여 전개하고 동류항끼리 정리하면 $${expr}=${ans.slice(1, -1)}$이다.` };
  } });

  ;

  return { unit: 'm3_expand', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m3expandn044"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
    id: 'c1m3expandn046',
    gen(R) {
      const m = R.int(1, 3), v = R.pick(['x', 'a', 'y', 'b']), v2 = v === 'x' ? 'y' : 'b';
      let exp, ans, w = [];
      const P = (a, b, c, t1, t2, t3) => '$' + H.poly([[a, t1], [b, t2], [c, t3]]) + '$';
      if (m === 1) {
        const a = R.pick([1, 1, 2, 3, 4, 5, 6, 7, 8]), b = R.int(1, 9);
        exp = `\\left(${H.poly([[a, v], [b, '']])}\\right)^{2}`;
        ans = P(a * a, 2 * a * b, b * b, v + '^{2}', v, '');
        w = [
          P(a * a, a * b, b * b, v + '^{2}', v, ''),
          P(a * a, -2 * a * b, b * b, v + '^{2}', v, ''),
          P(a * a, 0, b * b, v + '^{2}', v, ''),
          P(a * a, 2 * a * b, 2 * b, v + '^{2}', v, ''),
          P(a, 2 * a * b, b * b, v + '^{2}', v, ''),
          P(a * a, 2 * a * b, -b * b, v + '^{2}', v, ''),
          P(a * a, -a * b, b * b, v + '^{2}', v, '')
        ];
      } else if (m === 2) {
        const d = R.int(2, 9);
        exp = `\\left(${v}+\\frac{1}{${d}}\\right)^{2}`;
        ans = P(1, [2, d], [1, d * d], v + '^{2}', v, '');
        w = [
          P(1, [1, d], [1, d * d], v + '^{2}', v, ''),
          P(1, [-2, d], [1, d * d], v + '^{2}', v, ''),
          P(1, 0, [1, d * d], v + '^{2}', v, ''),
          P(1, [2, d], [1, 2 * d], v + '^{2}', v, ''),
          P(1, [2, d], [-1, d * d], v + '^{2}', v, ''),
          P(1, [-1, d], [1, d * d], v + '^{2}', v, '')
        ];
      } else {
        const a = R.int(1, 6), b = R.int(2, 7);
        exp = `\\left(${H.poly([[a, v], [b, v2]])}\\right)^{2}`;
        ans = P(a * a, 2 * a * b, b * b, v + '^{2}', v + v2, v2 + '^{2}');
        w = [
          P(a * a, a * b, b * b, v + '^{2}', v + v2, v2 + '^{2}'),
          P(a * a, -2 * a * b, b * b, v + '^{2}', v + v2, v2 + '^{2}'),
          P(a * a, 0, b * b, v + '^{2}', v + v2, v2 + '^{2}'),
          P(a * a, 2 * a * b, b, v + '^{2}', v + v2, v2 + '^{2}'),
          P(a * a, 2 * a * b, -b * b, v + '^{2}', v + v2, v2 + '^{2}'),
          P(a * a, -a * b, b * b, v + '^{2}', v + v2, v2 + '^{2}')
        ];
      }
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 전개하세요.\n$${exp}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${exp}=${ans.slice(1, -1)}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m3expandn047',
    gen(R) {
      const m = R.int(1, 3), v = R.pick(['x', 'a', 'y', 'p']), v2 = v === 'x' ? 'y' : v === 'p' ? 'q' : 'b';
      let exp, ans, w = [];
      const P = (a, b, c, t1, t2, t3) => '$' + H.poly([[a, t1], [b, t2], [c, t3]]) + '$';
      if (m === 1) {
        const a = R.pick([1, 1, 2, 3, 4, 5, 6, -2, -3, -4, -5]), b = a < 0 ? R.int(1, 6) : -R.int(1, 9);
        exp = `\\left(${H.poly([[a, v], [b, '']])}\\right)^{2}`;
        ans = P(a * a, 2 * a * b, b * b, v + '^{2}', v, '');
        w = [
          P(a * a, a * b, b * b, v + '^{2}', v, ''),
          P(a * a, -2 * a * b, b * b, v + '^{2}', v, ''),
          P(a * a, 2 * a * b, -b * b, v + '^{2}', v, ''),
          P(a * a, -2 * a * b, -b * b, v + '^{2}', v, ''),
          P(a * a, 0, b * b, v + '^{2}', v, ''),
          P(a * a, -a * b, b * b, v + '^{2}', v, '')
        ];
      } else if (m === 2) {
        const d = R.int(2, 9);
        exp = `\\left(${v}-\\frac{1}{${d}}\\right)^{2}`;
        ans = P(1, [-2, d], [1, d * d], v + '^{2}', v, '');
        w = [
          P(1, [-1, d], [1, d * d], v + '^{2}', v, ''),
          P(1, [2, d], [1, d * d], v + '^{2}', v, ''),
          P(1, [-2, d], [-1, d * d], v + '^{2}', v, ''),
          P(1, 0, [1, d * d], v + '^{2}', v, ''),
          P(1, [1, d], [1, d * d], v + '^{2}', v, ''),
          P(1, [-2, d], [1, 2 * d], v + '^{2}', v, '')
        ];
      } else {
        const a = R.pick([1, 2, 3, 4, 5, 7, -3, -5, -6]), b = -R.int(1, 7);
        exp = `\\left(${H.poly([[a, v], [b, v2]])}\\right)^{2}`;
        ans = P(a * a, 2 * a * b, b * b, v + '^{2}', v + v2, v2 + '^{2}');
        w = [
          P(a * a, a * b, b * b, v + '^{2}', v + v2, v2 + '^{2}'),
          P(a * a, -2 * a * b, b * b, v + '^{2}', v + v2, v2 + '^{2}'),
          P(a * a, 2 * a * b, -b * b, v + '^{2}', v + v2, v2 + '^{2}'),
          P(a * a, -2 * a * b, -b * b, v + '^{2}', v + v2, v2 + '^{2}'),
          P(a * a, 0, b * b, v + '^{2}', v + v2, v2 + '^{2}'),
          P(a * a, -a * b, b * b, v + '^{2}', v + v2, v2 + '^{2}')
        ];
      }
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 전개하세요.\n$${exp}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${exp}=${ans.slice(1, -1)}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m3expandn048',
    gen(R) {
      const m = R.int(1, 3), v = R.pick(['x', 'a', 'y']), v2 = v === 'x' ? 'y' : 'b';
      let exp, ans, w = [];
      const P = (a, b, c, t1, t2, t3) => '$' + H.poly([[a, t1], [b, t2], [c, t3]]) + '$';
      if (m === 1) {
        const a = R.pick([1, 1, 2, 3, 4, 5, 8]), b = R.int(1, 11);
        const s1 = R.pick([1, -1]), rev = R.pick([0, 1]);
        if (!rev) {
          exp = `\\left(${H.poly([[s1 * a, v], [b, '']])}\\right)\\left(${H.poly([[s1 * a, v], [-b, '']])}\\right)`;
          ans = P(a * a, 0, -b * b, v + '^{2}', v, '');
        } else {
          exp = `\\left(${H.poly([[s1 * a, v], [b, '']])}\\right)\\left(${H.poly([[-s1 * a, v], [b, '']])}\\right)`;
          ans = P(-a * a, 0, b * b, v + '^{2}', v, '');
        }
        w = [
          P(a * a, 0, b * b, v + '^{2}', v, ''),
          P(-a * a, 0, -b * b, v + '^{2}', v, ''),
          P(a * a, -2 * a * b, b * b, v + '^{2}', v, ''),
          P(a * a, 2 * a * b, -b * b, v + '^{2}', v, ''),
          P(a, 0, -b, v + '^{2}', v, ''),
          P(a * a, 0, -2 * b, v + '^{2}', v, ''),
          P(rev ? a * a : -a * a, 0, rev ? -b * b : b * b, v + '^{2}', v, '')
        ];
      } else if (m === 2) {
        const d = R.int(2, 8), b = R.int(2, 7);
        exp = `\\left(\\frac{1}{${d}}${v}-${b}\\right)\\left(\\frac{1}{${d}}${v}+${b}\\right)`;
        ans = P([1, d * d], 0, -b * b, v + '^{2}', v, '');
        w = [
          P([1, d * d], 0, b * b, v + '^{2}', v, ''),
          P([1, d], 0, -b * b, v + '^{2}', v, ''),
          P([-1, d * d], 0, b * b, v + '^{2}', v, ''),
          P([1, d * d], 0, -2 * b, v + '^{2}', v, ''),
          P([1, 2 * d], 0, -b * b, v + '^{2}', v, ''),
          P([1, d * d], [-2 * b, d], b * b, v + '^{2}', v, '')
        ];
      } else {
        const a = R.int(1, 7), b = R.int(2, 8), s1 = R.pick([1, -1]);
        exp = `\\left(${H.poly([[s1 * a, v], [b, v2]])}\\right)\\left(${H.poly([[s1 * a, v], [-b, v2]])}\\right)`;
        ans = P(a * a, 0, -b * b, v + '^{2}', v + v2, v2 + '^{2}');
        w = [
          P(a * a, 0, b * b, v + '^{2}', v + v2, v2 + '^{2}'),
          P(-a * a, 0, b * b, v + '^{2}', v + v2, v2 + '^{2}'),
          P(-a * a, 0, -b * b, v + '^{2}', v + v2, v2 + '^{2}'),
          P(a * a, -2 * a * b, b * b, v + '^{2}', v + v2, v2 + '^{2}'),
          P(a * a, 2 * a * b, -b * b, v + '^{2}', v + v2, v2 + '^{2}'),
          P(a, 0, -b, v + '^{2}', v + v2, v2 + '^{2}')
        ];
      }
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 전개하세요.\n$${exp}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${exp}=${ans.slice(1, -1)}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m3expandn049',
    gen(R) {
      const m = R.int(1, 3), v = R.pick(['x', 'a', 'y', 'b']), v2 = v === 'x' ? 'y' : 'b';
      let exp, ans, w = [];
      const P = (a, b, c, t1, t2, t3) => '$' + H.poly([[a, t1], [b, t2], [c, t3]]) + '$';
      if (m === 1) {
        const a = R.nz(-9, 9);
        let b = R.nz(-9, 9);
        if (b === -a || b === a) b = a > 0 ? a + 1 : a - 1;
        exp = `\\left(${H.poly([[1, v], [a, '']])}\\right)\\left(${H.poly([[1, v], [b, '']])}\\right)`;
        const s = a + b, p = a * b;
        ans = P(1, s, p, v + '^{2}', v, '');
        w = [
          P(1, -s, p, v + '^{2}', v, ''),
          P(1, s, -p, v + '^{2}', v, ''),
          P(1, -s, -p, v + '^{2}', v, ''),
          P(1, a - b, p, v + '^{2}', v, ''),
          P(1, b - a, p, v + '^{2}', v, ''),
          P(1, p, s, v + '^{2}', v, ''),
          P(1, s + 1, p, v + '^{2}', v, '')
        ];
      } else if (m === 2) {
        const [d1, d2] = R.pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [5, 6]]);
        const s1 = R.pick([1, -1]), s2 = R.pick([1, -1]);
        const f1 = s1 === 1 ? `+\\frac{1}{${d1}}` : `-\\frac{1}{${d1}}`;
        const f2 = s2 === 1 ? `+\\frac{1}{${d2}}` : `-\\frac{1}{${d2}}`;
        exp = `\\left(${v}${f1}\\right)\\left(${v}${f2}\\right)`;
        const sn = s1 * d2 + s2 * d1, sd = d1 * d2, pn = s1 * s2;
        ans = P(1, [sn, sd], [pn, sd], v + '^{2}', v, '');
        w = [
          P(1, [-sn, sd], [pn, sd], v + '^{2}', v, ''),
          P(1, [sn, sd], [-pn, sd], v + '^{2}', v, ''),
          P(1, [-sn, sd], [-pn, sd], v + '^{2}', v, ''),
          P(1, [s1 * d2 - s2 * d1, sd], [pn, sd], v + '^{2}', v, ''),
          P(1, [s2 * d1 - s1 * d2, sd], [pn, sd], v + '^{2}', v, ''),
          P(1, [pn, sd], [sn, sd], v + '^{2}', v, '')
        ];
      } else {
        const a = R.nz(-8, 8);
        let b = R.nz(-8, 8);
        if (b === -a || b === a) b = a > 0 ? a + 1 : a - 1;
        exp = `\\left(${H.poly([[1, v], [a, v2]])}\\right)\\left(${H.poly([[1, v], [b, v2]])}\\right)`;
        const s = a + b, p = a * b;
        ans = P(1, s, p, v + '^{2}', v + v2, v2 + '^{2}');
        w = [
          P(1, -s, p, v + '^{2}', v + v2, v2 + '^{2}'),
          P(1, s, -p, v + '^{2}', v + v2, v2 + '^{2}'),
          P(1, -s, -p, v + '^{2}', v + v2, v2 + '^{2}'),
          P(1, a - b, p, v + '^{2}', v + v2, v2 + '^{2}'),
          P(1, b - a, p, v + '^{2}', v + v2, v2 + '^{2}'),
          P(1, p, s, v + '^{2}', v + v2, v2 + '^{2}'),
          P(1, s + 2, p, v + '^{2}', v + v2, v2 + '^{2}')
        ];
      }
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 전개하세요.\n$${exp}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${exp}=${ans.slice(1, -1)}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m3expandn050',
    gen(R) {
      const m = R.int(1, 3), v = R.pick(['x', 'a']), v2 = v === 'x' ? 'y' : 'b';
      let exp, ans, w = [];
      const P = (a, b, c, t1, t2, t3) => '$' + H.poly([[a, t1], [b, t2], [c, t3]]) + '$';
      if (m === 1) {
        const a = R.int(2, 6), c = R.int(1, 5), b = R.nz(-7, 7), d = R.nz(-7, 7);
        exp = `\\left(${H.poly([[a, v], [b, '']])}\\right)\\left(${H.poly([[c, v], [d, '']])}\\right)`;
        const A = a * c, B = a * d + b * c, C = b * d;
        ans = P(A, B, C, v + '^{2}', v, '');
        w = [
          P(A, -B, C, v + '^{2}', v, ''),
          P(A, B, -C, v + '^{2}', v, ''),
          P(A, a * d - b * c, C, v + '^{2}', v, ''),
          P(A, b * c - a * d, C, v + '^{2}', v, ''),
          P(A, a * b + c * d, C, v + '^{2}', v, ''),
          P(a + c, B, C, v + '^{2}', v, ''),
          P(A, B + 2, C, v + '^{2}', v, '')
        ];
      } else if (m === 2) {
        const [d1, d2] = R.pick([[2, 3], [2, 5], [3, 4], [4, 3], [3, 5]]);
        const k1 = R.nz(-3, 3), k2 = R.nz(-3, 3), b = k1 * d2, d = k2 * d1;
        exp = `\\left(\\frac{1}{${d1}}${v}${H.sign(b)}\\right)\\left(\\frac{1}{${d2}}${v}${H.sign(d)}\\right)`;
        const A = [1, d1 * d2], B = k2 + k1, C = b * d;
        ans = P(A, B, C, v + '^{2}', v, '');
        w = [
          P(A, -B, C, v + '^{2}', v, ''),
          P(A, B, -C, v + '^{2}', v, ''),
          P(A, k2 - k1, C, v + '^{2}', v, ''),
          P(A, k1 - k2, C, v + '^{2}', v, ''),
          P(A, b + d, C, v + '^{2}', v, ''),
          P([1, d1 + d2], B, C, v + '^{2}', v, ''),
          P(A, B + 1, C, v + '^{2}', v, '')
        ];
      } else {
        const a = R.int(2, 6), c = R.int(2, 5), b = R.nz(-5, 5), d = R.nz(-5, 5);
        exp = `\\left(${H.poly([[a, v], [b, v2]])}\\right)\\left(${H.poly([[c, v], [d, v2]])}\\right)`;
        const A = a * c, B = a * d + b * c, C = b * d;
        ans = P(A, B, C, v + '^{2}', v + v2, v2 + '^{2}');
        w = [
          P(A, -B, C, v + '^{2}', v + v2, v2 + '^{2}'),
          P(A, B, -C, v + '^{2}', v + v2, v2 + '^{2}'),
          P(A, a * d - b * c, C, v + '^{2}', v + v2, v2 + '^{2}'),
          P(A, b * c - a * d, C, v + '^{2}', v + v2, v2 + '^{2}'),
          P(A, a * b + c * d, C, v + '^{2}', v + v2, v2 + '^{2}'),
          P(a + c, B, C, v + '^{2}', v + v2, v2 + '^{2}'),
          P(A, B + 2, C, v + '^{2}', v + v2, v2 + '^{2}')
        ];
      }
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 전개하세요.\n$${exp}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$${exp}=${ans.slice(1, -1)}$이다.`
      };
    }
  });

  T.push({
    id: 'c1m3expandn051',
    gen(R) {
      const m = R.int(1, 3), v = R.pick(['x', 'a']);
      let exp, ans, sol, A, B, C;
      const P = (a, b, c) => '$' + H.poly([[a, v + '^{2}'], [b, v], [c, '']]) + '$';
      if (m === 1) {
        const a = R.nz(-7, 7), b = R.int(2, 5), c = R.int(1, 4);
        const p1 = H.poly([[1, v], [a, '']]), p2 = H.poly([[b, v], [c, '']]), p3 = H.poly([[b, v], [-c, '']]);
        exp = `\\left(${p1}\\right)^{2}+\\left(${p2}\\right)\\left(${p3}\\right)`;
        A = 1 + b * b; B = 2 * a; C = a * a - c * c;
        ans = P(A, B, C);
        sol = `$${exp}=${H.poly([[1, v + '^{2}'], [2 * a, v], [a * a, '']])}+${H.poly([[b * b, v + '^{2}'], [-c * c, '']])}=${ans.slice(1, -1)}$이다.`;
      } else if (m === 2) {
        const a = R.nz(-7, 7), b = R.nz(-7, 7), c = R.nz(-7, 7);
        let d = R.nz(-7, 7);
        if (a + b === c + d && a * b === c * d) d += 1;
        const p1 = H.poly([[1, v], [a, '']]), p2 = H.poly([[1, v], [b, '']]);
        const p3 = H.poly([[1, v], [c, '']]), p4 = H.poly([[1, v], [d, '']]);
        exp = `\\left(${p1}\\right)\\left(${p2}\\right)-\\left(${p3}\\right)\\left(${p4}\\right)`;
        A = 0; B = (a + b) - (c + d); C = a * b - c * d;
        ans = P(A, B, C);
        sol = `$${exp}=\\left(${H.poly([[1, v + '^{2}'], [a + b, v], [a * b, '']])}\\right)-\\left(${H.poly([[1, v + '^{2}'], [c + d, v], [c * d, '']])}\\right)=${ans.slice(1, -1)}$이다.`;
      } else {
        const a = R.nz(-7, 7), b = R.nz(-7, 7), c = R.nz(-7, 7), d = R.nz(-7, 7);
        const p1 = H.poly([[1, v], [a, '']]), p2 = H.poly([[1, v], [b, '']]);
        const p3 = H.poly([[1, v], [c, '']]), p4 = H.poly([[1, v], [d, '']]);
        exp = `\\left(${p1}\\right)\\left(${p2}\\right)+\\left(${p3}\\right)\\left(${p4}\\right)`;
        A = 2; B = a + b + c + d; C = a * b + c * d;
        ans = P(A, B, C);
        sol = `$${exp}=\\left(${H.poly([[1, v + '^{2}'], [a + b, v], [a * b, '']])}\\right)+\\left(${H.poly([[1, v + '^{2}'], [c + d, v], [c * d, '']])}\\right)=${ans.slice(1, -1)}$이다.`;
      }
      const w = [
        P(A, -B, C),
        P(A, B, -C),
        P(A, -B, -C),
        P(A + 1, B, C),
        P(A, B + 2, C - 1),
        P(A, B - 2, C + 2),
        P(A, B + 4, C)
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 간단히 하세요.\n$${exp}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  T.push({
    id: 'c1m3expandn052',
    gen(R) {
      const m = R.int(1, 3), [v, v2] = R.pick([['x', 'y'], ['a', 'b']]);
      let exp, ans, sol, A, B, C, D, E, F;
      const P = (a, b, c, d, e, f) => '$' + H.poly([[a, v + '^{2}'], [b, v + v2], [c, v2 + '^{2}'], [d, v], [e, v2], [f, '']]) + '$';
      if (m === 1) {
        const k = R.nz(-4, 4), c = R.int(1, 9);
        const p1 = H.poly([[1, v], [k, v2], [-c, '']]), p2 = H.poly([[1, v], [k, v2], [c, '']]);
        exp = `\\left(${p1}\\right)\\left(${p2}\\right)`;
        A = 1; B = 2 * k; C = k * k; D = 0; E = 0; F = -c * c;
        ans = P(A, B, C, D, E, F);
        const sub = H.poly([[1, v], [k, v2]]);
        sol = `$${sub}=A$로 놓으면 $${exp}=(A-${c})(A+${c})=A^{2}-${c * c}=\\left(${sub}\\right)^{2}-${c * c}=${ans.slice(1, -1)}$이다.`;
      } else if (m === 2) {
        const k = R.nz(-3, 3), c1 = R.nz(-5, 5);
        let c2 = R.nz(-5, 5);
        if (c2 === -c1 || c2 === c1) c2 = c1 > 0 ? c1 + 1 : c1 - 1;
        const p1 = H.poly([[1, v], [k, v2], [c1, '']]), p2 = H.poly([[1, v], [k, v2], [c2, '']]);
        exp = `\\left(${p1}\\right)\\left(${p2}\\right)`;
        const s = c1 + c2, p = c1 * c2;
        A = 1; B = 2 * k; C = k * k; D = s; E = s * k; F = p;
        ans = P(A, B, C, D, E, F);
        const sub = H.poly([[1, v], [k, v2]]);
        sol = `$${sub}=A$로 놓으면 $${exp}=\\left(${H.poly([[1, 'A'], [c1, '']])}\\right)\\left(${H.poly([[1, 'A'], [c2, '']])}\\right)=${H.poly([[1, 'A^{2}'], [s, 'A'], [p, '']])}=${ans.slice(1, -1)}$이다.`;
      } else {
        const k = R.nz(-4, 4), c = R.nz(-6, 6);
        const p1 = H.poly([[1, v], [k, v2], [c, '']]);
        exp = `\\left(${p1}\\right)^{2}`;
        A = 1; B = 2 * k; C = k * k; D = 2 * c; E = 2 * c * k; F = c * c;
        ans = P(A, B, C, D, E, F);
        const sub = H.poly([[1, v], [k, v2]]);
        sol = `$${sub}=A$로 놓으면 $${exp}=\\left(${H.poly([[1, 'A'], [c, '']])}\\right)^{2}=${H.poly([[1, 'A^{2}'], [2 * c, 'A'], [c * c, '']])}=${ans.slice(1, -1)}$이다.`;
      }
      const w = [
        P(A, -B, C, D, E, F),
        P(A, B, C, D, E, -F),
        P(A, -B, C, D, -E, -F),
        P(A, B, -C, D, E, F),
        P(A, 0, C, D, E, F),
        P(A, B, C, -D, -E, F),
        P(A, B, C, D, E, F + 2)
      ];
      const ch = H.choices(R, ans, w);
      return {
        question: `다음 식을 전개하세요.\n$${exp}$`,
        choices: ch.choices,
        answer: ch.answer,
        solution: sol
      };
    }
  });

  ;

  T.push({
    id: 'c1m3expandn054',
    gen(R) {
      const m = R.int(1, 3);
      if (m === 1) {
        const base = R.pick([30, 40, 50, 60, 70, 80, 90, 100]), d = R.int(1, 4);
        const n1 = R.pick([base - d, base + d]), n2 = n1 === base - d ? base + d : base - d;
        const ans = base * base - d * d;
        return {
          question: `다음을 계산하세요.\n$${n1}\\times ${n2}$`,
          answer: ans,
          solution: `$${n1}\\times ${n2}=(${base}${H.sign(n1 - base)})(${base}${H.sign(n2 - base)})=${base}^{2}-${d}^{2}=${base * base}-${d * d}=${ans}$이다.`
        };
      } else if (m === 2) {
        const base = R.int(4, 15), d = R.int(1, 3);
        const n1 = (base + d / 10).toFixed(1), n2 = (base - d / 10).toFixed(1);
        const ans = Number((base * base - (d * d) / 100).toFixed(2));
        const dStr = (d / 10).toFixed(1), d2Str = ((d * d) / 100).toFixed(2);
        return {
          question: `다음을 계산하세요.\n$${n1}\\times ${n2}$`,
          answer: ans,
          solution: `$${n1}\\times ${n2}=(${base}+${dStr})(${base}-${dStr})=${base}^{2}-${dStr}^{2}=${base * base}-${d2Str}=${ans}$이다.`
        };
      } else {
        const base = R.pick([50, 60, 80, 100]);
        const d1 = R.nz(-5, 5);
        let d2 = R.nz(-5, 5);
        if (d2 === -d1 || d2 === d1) d2 = d1 > 0 ? d1 + 1 : d1 - 1;
        const n1 = base + d1, n2 = base + d2, ans = n1 * n2;
        const s = d1 + d2, p = d1 * d2;
        return {
          question: `다음을 계산하세요.\n$${n1}\\times ${n2}$`,
          answer: ans,
          solution: `$${n1}\\times ${n2}=(${base}${H.sign(d1)})(${base}${H.sign(d2)})=${base}^{2}${H.sign(s)}\\times ${base}${H.sign(p)}=${ans}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'c1m3expandn055',
    gen(R) {
      const m = R.int(1, 3);
      const rad = (a, b, r) => '$' + H.poly([[a, ''], [b, `\\sqrt{${r}}`]]) + '$';
      if (m === 1) {
        const r = R.pick([2, 3, 5, 6, 7, 10, 11]), b = R.int(1, 5), s = R.pick([1, -1]);
        const exp = `\\left(\\sqrt{${r}}${H.sign(s * b)}\\right)^{2}`;
        const A = r + b * b, B = 2 * s * b;
        const ans = rad(A, B, r);
        const w = [
          rad(A, -B, r),
          rad(r - b * b, B, r),
          rad(A, s * b, r),
          rad(A, -s * b, r),
          rad(r + b, B, r),
          rad(A + 2, B, r)
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `다음을 계산하세요.\n$${exp}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${exp}=(\\sqrt{${r}})^{2}${H.sign(2 * s * b)}\\sqrt{${r}}+${b}^{2}=${ans.slice(1, -1)}$이다.`
        };
      } else if (m === 2) {
        const [p, k] = R.pick([[2, 2], [2, 3], [2, 5], [3, 2], [3, 3], [5, 2], [5, 3], [7, 2]]);
        const r1 = p * k, r2 = p, s = R.pick([1, -1]);
        const exp = `\\left(\\sqrt{${r1}}${s === 1 ? '+' : '-'}\\sqrt{${r2}}\\right)^{2}`;
        const A = r1 + r2, B = 2 * s * p;
        const ans = rad(A, B, k);
        const w = [
          rad(A, -B, k),
          rad(r1 - r2, B, k),
          rad(A, s * p, k),
          rad(A, 2 * s, k),
          rad(A, -2 * s, k),
          rad(A + p, B, k)
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `다음을 계산하세요.\n$${exp}$`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `$${exp}=${r1}${H.sign(2 * s)}\\sqrt{${r1 * r2}}+${r2}=${A}${H.sign(B)}\\sqrt{${k}}$이다.`
        };
      } else {
        const a = R.int(1, 6), b = R.int(1, 3), r = R.pick([2, 3, 5, 6, 7, 11]);
        const br = b === 1 ? `\\sqrt{${r}}` : `${b}\\sqrt{${r}}`;
        const ord = R.pick([0, 1]);
        let exp, ans, sol;
        if (!ord) {
          exp = `\\left(${a}+${br}\\right)\\left(${a}-${br}\\right)`;
          ans = a * a - b * b * r;
          sol = `$${exp}=${a}^{2}-\\left(${br}\\right)^{2}=${a * a}-${b * b * r}=${ans}$이다.`;
        } else {
          exp = `\\left(${br}+${a}\\right)\\left(${br}-${a}\\right)`;
          ans = b * b * r - a * a;
          sol = `$${exp}=\\left(${br}\\right)^{2}-${a}^{2}=${b * b * r}-${a * a}=${ans}$이다.`;
        }
        return {
          question: `다음을 계산하세요.\n$${exp}$`,
          answer: ans,
          solution: sol
        };
      }
    }
  });

  ;

  return {
    unit: 'm3_expand',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m3expandn046","c1m3expandn047","c1m3expandn048","c1m3expandn049","c1m3expandn050","c1m3expandn051","c1m3expandn052","c1m3expandn054","c1m3expandn055"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
    id: 'c1m3expandn058', gen(R) {
      const m = R.int(0, 3);
      const [u, v] = R.pick([['x', 'y'], ['a', 'b']]);
      const s = R.nz(-8, 8), p = R.nz(-8, 8);
      if (m === 0) {
        const isSum = R.int(0, 1);
        const ans = isSum ? s * s - 2 * p : s * s + 2 * p;
        const op = isSum ? '+' : '-';
        const rop = isSum ? '-' : '+';
        return {
          question: `$${u}${op}${v}=${s}$, $${u}${v}=${p}$일 때, 다음 식의 값을 구하세요.\n$${u}^{2}+${v}^{2}$`,
          answer: ans,
          solution: `$${u}^{2}+${v}^{2}=\\left(${u}${op}${v}\\right)^{2}${rop}2${u}${v}=${H.par(s)}^{2}${rop}2\\times${H.par(p)}=${ans}$이다.`
        };
      }
      if (m === 1) {
        const isSum = R.int(0, 1);
        const ans = isSum ? s * s - 4 * p : s * s + 4 * p;
        const op1 = isSum ? '+' : '-', op2 = isSum ? '-' : '+';
        return {
          question: `$${u}${op1}${v}=${s}$, $${u}${v}=${p}$일 때, 다음 식의 값을 구하세요.\n$\\left(${u}${op2}${v}\\right)^{2}$`,
          answer: ans,
          solution: `$\\left(${u}${op2}${v}\\right)^{2}=\\left(${u}${op1}${v}\\right)^{2}${isSum ? '-' : '+'}4${u}${v}=${H.par(s)}^{2}${isSum ? '-' : '+'}4\\times${H.par(p)}=${ans}$이다.`
        };
      }
      if (m === 2) {
        const isSum = R.int(0, 1);
        const sq = isSum ? s * s - 2 * p : s * s + 2 * p;
        const op = isSum ? '+' : '-';
        return {
          question: `$${u}${op}${v}=${s}$, $${u}^{2}+${v}^{2}=${sq}$일 때, 다음 식의 값을 구하세요.\n$${u}${v}$`,
          answer: p,
          solution: `$${u}^{2}+${v}^{2}=\\left(${u}${op}${v}\\right)^{2}${isSum ? '-' : '+'}2${u}${v}$에서 $${sq}=${H.par(s)}^{2}${isSum ? '-' : '+'}2${u}${v}$이므로 $${u}${v}=${p}$이다.`
        };
      }
      const p2 = R.pick([-4, -2, -1, 1, 2, 4]);
      const sq = s * s - 2 * p2;
      const ans = sq / p2;
      return {
        question: `$${u}+${v}=${s}$, $${u}^{2}+${v}^{2}=${sq}$일 때, 다음 식의 값을 구하세요.\n$\\frac{${v}}{${u}}+\\frac{${u}}{${v}}$`,
        answer: ans,
        solution: `$${u}${v}=\\frac{\\left(${u}+${v}\\right)^{2}-\\left(${u}^{2}+${v}^{2}\\right)}{2}=${p2}$이므로 $\\frac{${v}}{${u}}+\\frac{${u}}{${v}}=\\frac{${u}^{2}+${v}^{2}}{${u}${v}}=${ans}$이다.`
      };
    }
  });
  ;
  T.push({
    id: 'c1m3expandn060', gen(R) {
      const v = R.pick(['x', 'a']);
      const p = R.nz(-5, 5);
      const q = R.pick([2, 3, 5, 6, 7, 8, 10, 11]);
      const c = R.int(-9, 9);
      const sgn = R.pick(['+', '-']);
      const val = q - p * p;
      const ans = val + c;
      const expr = H.poly([[1, v + '^{2}'], [-2 * p, v], [c, '']]);
      const lhs = H.poly([[1, v], [-p, '']]);
      return {
        question: `$${v}=${p}${sgn}\\sqrt{${q}}$일 때, 다음 식의 값을 구하세요.\n$${expr}$`,
        answer: ans,
        solution: `$${lhs}=${sgn === '+' ? '' : '-'}\\sqrt{${q}}$의 양변을 제곱하면 $${H.poly([[1, v + '^{2}'], [-2 * p, v], [p * p, '']])}=${q}$에서 $${H.poly([[1, v + '^{2}'], [-2 * p, v]])}=${val}$이므로 주어진 식의 값은 $${ans}$이다.`
      };
    }
  });
  return { unit: 'm3_expand', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m3expandn058","c1m3expandn060"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
    id: 'x21m3expand03',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const a = R.nz(-5, 5);
        const b = R.int(1, 3);
        const d = R.pick([2, 3, 5, 6, 7]);
        const sgn = R.pick([1, -1]);
        const c = R.int(-15, 15);
        const bStr = b === 1 ? '' : String(b);
        const xVal = `${a}${sgn === 1 ? '+' : '-'}${bStr}\\sqrt{${d}}`;
        const c1 = -2 * a;
        const val = b * b * d - a * a + c;
        const polyStr = H.poly([[1, 'x^{2}'], [c1, 'x'], [c, '']]);
        const lhs = H.poly([[1, 'x'], [-a, '']]);
        const rhs = `${sgn === -1 ? '-' : ''}${bStr}\\sqrt{${d}}`;
        const sqPart = H.poly([[1, 'x^{2}'], [c1, 'x']]);
        const question = `$x=${xVal}$일 때, 다항식 ${H.m(polyStr, '의')} 값을 구하세요.`;
        const solution = `$x=${xVal}$에서 $${lhs}=${rhs}$이고, 양변을 제곱하면 $(${lhs})^{2}=${b * b * d}$이므로 $${sqPart}=${b * b * d - a * a}$이다. 따라서 $${polyStr}=${b * b * d - a * a}${H.sign(c)}=${val}$이다.`;
        return { question, answer: val, solution };
      } else if (mode === 2) {
        const a = R.nz(-4, 4);
        const b = R.int(1, 3);
        const d = R.pick([2, 3, 5, 7]);
        const sgn = R.pick([1, -1]);
        const val = R.int(-10, 15);
        const bStr = b === 1 ? '' : String(b);
        const xVal = `${a}${sgn === 1 ? '+' : '-'}${bStr}\\sqrt{${d}}`;
        const c1 = -2 * a;
        const sqVal = b * b * d - a * a;
        const k = val - sqVal;
        const expr = H.poly([[1, 'x^{2}'], [c1, 'x']]) + '+k';
        const lhs = H.poly([[1, 'x'], [-a, '']]);
        const question = `$x=${xVal}$일 때, 등식 $${expr}=${val}$을 만족시키는 상수 $k$의 값을 구하세요.`;
        const solution = `$x=${xVal}$에서 $${lhs}=${sgn === -1 ? '-' : ''}${bStr}\\sqrt{${d}}$의 양변을 제곱하여 정리하면 $${H.poly([[1, 'x^{2}'], [c1, 'x']])}=${sqVal}$이다. 따라서 $${sqVal}+k=${val}$이므로 $k=${k}$이다.`;
        return { question, answer: k, solution };
      } else {
        const a = R.int(2, 6);
        const k = R.int(1, 3);
        const d = R.pick([2, 3, 5, 6, 7, 10]);
        const sgn = R.pick([1, -1]);
        const xVal = `${a}${sgn === 1 ? '+' : '-'}\\sqrt{${d}}`;
        const p1 = H.poly([[1, 'x'], [-(a - k), '']]);
        const p2 = H.poly([[1, 'x'], [-(a + k), '']]);
        const ans = d - k * k;
        const c1 = -2 * a;
        const c0 = a * a - k * k;
        const exp = H.poly([[1, 'x^{2}'], [c1, 'x'], [c0, '']]);
        const lhs = H.poly([[1, 'x'], [-a, '']]);
        const question = `$x=${xVal}$일 때, 식 ${H.m('(' + p1 + ')(' + p2 + ')', '의')} 값을 구하세요.`;
        const solution = `주어진 식을 전개하면 $(${p1})(${p2})=${exp}$이다. 한편 $x=${xVal}$에서 $(${lhs})^{2}=${d}$이므로 $${H.poly([[1, 'x^{2}'], [c1, 'x']])}=${d - a * a}$이고, 이를 대입하면 ${d - a * a}${H.sign(c0)}=${ans}$이다.`;
        return { question, answer: ans, solution };
      }
    }
  });

  ;

  ;

  ;

  T.push({
    id: 'x21m3expand07',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const base = R.pick([100, 200, 300, 400, 500]);
        const d = R.int(1, 9);
        const sgn = R.pick([1, -1]);
        const N = base + sgn * d;
        const A = d;
        const B = 2 * base * d;
        const C = d * d;
        const ask = R.pick(['sum', 'val']);
        const signStr = sgn === 1 ? '+' : '-';
        if (ask === 'sum') {
          const ans = A + B + C;
          const question = `곱셈 공식을 이용하여 $${N}^{2}$을 계산하는 과정인 $${N}^{2}=(${base}${signStr}A)^{2}=${base * base}${signStr}B+C$에서 양수 $A$, $B$, $C$의 합 $A+B+C$의 값을 구하세요.`;
          const solution = `$${N}^{2}=(${base}${signStr}${d})^{2}=${base}^{2}${signStr}2\\times${base}\\times${d}+${d}^{2}=${base * base}${signStr}${B}+${C}$이다. 따라서 $A=${A}$, $B=${B}$, $C=${C}$이므로 $A+B+C=${ans}$이다.`;
          return { question, answer: ans, solution };
        } else {
          const ans = N * N;
          const question = `곱셈 공식 $(a${signStr}b)^{2}=a^{2}${signStr}2ab+b^{2}$을 이용하여 $${N}^{2}$의 값을 구하세요.`;
          const solution = `$${N}^{2}=(${base}${signStr}${d})^{2}=${base * base}${signStr}${B}+${C}=${ans}$이다.`;
          return { question, answer: ans, solution };
        }
      } else if (mode === 2) {
        const base = R.int(2, 9) * 10;
        const d = R.pick([0.1, 0.2]);
        const sgn = R.pick([1, -1]);
        const N = Number((base + sgn * d).toFixed(1));
        const ans = Number((N * N).toFixed(2));
        const signStr = sgn === 1 ? '+' : '-';
        const B = Number((2 * base * d).toFixed(2));
        const C = Number((d * d).toFixed(2));
        const question = `곱셈 공식을 이용하여 $${N}^{2}$을 계산한 값을 구하세요.`;
        const solution = `$${N}^{2}=(${base}${signStr}${d})^{2}=${base * base}${signStr}2\\times${base}\\times${d}+${d}^{2}=${base * base}${signStr}${B}+${C}=${ans}$이다.`;
        return { question, answer: ans, solution };
      } else {
        const base = R.int(2, 9) * 10;
        const d = R.int(1, 4);
        const sgn = R.pick([1, -1]);
        const N = base + sgn * d;
        const correct = sgn === 1
          ? `$(a+b)^{2}=a^{2}+2ab+b^{2}$`
          : `$(a-b)^{2}=a^{2}-2ab+b^{2}$`;
        const w1 = sgn === 1
          ? `$(a-b)^{2}=a^{2}-2ab+b^{2}$`
          : `$(a+b)^{2}=a^{2}+2ab+b^{2}$`;
        const w2 = `$(a+b)(a-b)=a^{2}-b^{2}$`;
        const w3 = `$(x+a)(x+b)=x^{2}+(a+b)x+ab$`;
        const w4 = `$(ax+b)(cx+d)=acx^{2}+(ad+bc)x+bd$`;
        const ch = H.choices(R, correct, [w1, w2, w3, w4]);
        const question = `$a=${base}$, $b=${d}$로 놓고 $${N}^{2}$을 가장 편리하게 계산하려고 할 때, 이용해야 할 곱셈 공식을 고르세요.`;
        const solution = `$${N}=${base}${sgn === 1 ? '+' : '-'}${d}$이므로 ${correct}에 $a=${base}$, $b=${d}$을 대입하여 계산하는 것이 가장 편리하다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution };
      }
    }
  });

  T.push({
    id: 'x21m3expand08',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const a = R.pick([2, 3, 5, 6, 7, 10, 11, 13, 14, 15]);
        const b = R.int(1, 5);
        const isFirstRad = R.pick([true, false]);
        const t1 = isFirstRad ? `\\sqrt{${a}}+${b}` : `${b}+\\sqrt{${a}}`;
        const t2 = isFirstRad ? `\\sqrt{${a}}-${b}` : `${b}-\\sqrt{${a}}`;
        const ans = isFirstRad ? a - b * b : b * b - a;
        const question = `곱셈 공식을 이용하여 ${H.m(`(${t1})(${t2})`, '을를')} 계산하세요.`;
        const solution = `합과 차의 곱의 공식에 의하여 $(${t1})(${t2})=${isFirstRad ? `(\\sqrt{${a}})^{2}-${b}^{2}=${a}-${b * b}` : `${b}^{2}-(\\sqrt{${a}})^{2}=${b * b}-${a}`}=${ans}$이다.`;
        return { question, answer: ans, solution };
      } else if (mode === 2) {
        const d = R.pick([2, 3, 5, 6, 7, 10, 11, 13]);
        const a = R.int(1, 5);
        const sgn = R.pick([1, -1]);
        const isRadFirst = R.pick([true, false]);
        const expr = isRadFirst
          ? `(\\sqrt{${d}}${sgn === 1 ? '+' : '-'}${a})^{2}`
          : `(${a}${sgn === 1 ? '+' : '-'}\\sqrt{${d}})^{2}`;
        const A = d + a * a;
        const B = sgn * 2 * a;
        const k = R.pick([1, -1, 2]);
        const ans = A + k * B;
        const kStr = k === 1 ? '+b' : k === -1 ? '-b' : '+2b';
        const question = `등식 $${expr}=a+b\\sqrt{${d}}$를 만족시키는 두 유리수 $a$, $b$에 대하여 $a${kStr}$의 값을 구하세요.`;
        const solution = `$${expr}=${d}${H.sign(B)}\\sqrt{${d}}+${a * a}=${A}${H.sign(B)}\\sqrt{${d}}$이다. 따라서 $a=${A}$, $b=${B}$이므로 $a${kStr}=${A}${k === 1 ? '+' : k === -1 ? '-' : '+2\\times'}${H.par(B)}=${ans}$이다.`;
        return { question, answer: ans, solution };
      } else {
        const pairs = [
          [2, 3, 6, 2], [3, 5, 15, 2], [2, 5, 10, 2], [3, 7, 21, 2],
          [6, 2, 3, 4], [10, 2, 5, 4], [15, 5, 3, 10], [12, 3, 1, 6]
        ];
        const [a, b, rad, coef] = R.pick(pairs);
        const sgn = R.pick([1, -1]);
        const expr = `(\\sqrt{${a}}${sgn === 1 ? '+' : '-'}\\sqrt{${b}})^{2}`;
        if (rad === 1) {
          const ans = a + b + sgn * coef;
          const question = `곱셈 공식을 이용하여 ${H.m(expr, '을를')} 계산하세요.`;
          const solution = `$${expr}=(\\sqrt{${a}})^{2}${sgn === 1 ? '+' : '-'}2\\sqrt{${a}}\\sqrt{${b}}+(\\sqrt{${b}})^{2}=${a}${H.sign(sgn * coef)}+${b}=${ans}$이다.`;
          return { question, answer: ans, solution };
        } else {
          const A = a + b;
          const B = sgn * coef;
          const ans = A + B;
          const question = `${H.m(expr, '을를')} 전개하여 $A+B\\sqrt{${rad}}$의 꼴로 나타낼 때, 유리수 $A$, $B$의 합 $A+B$의 값을 구하세요.`;
          const solution = `$${expr}=${a}${sgn === 1 ? '+' : '-'}2\\sqrt{${a * b}}+${b}=${A}${H.sign(B)}\\sqrt{${rad}}$이다. 따라서 $A=${A}$, $B=${B}$이므로 $A+B=${ans}$이다.`;
          return { question, answer: ans, solution };
        }
      }
    }
  });

  return {
    unit: 'm3_expand',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["x21m3expand07","x21m3expand08"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
    id: 'm3expand01', gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const v = R.pick(['x', 'y', 'a', 'b']);
        const a = R.int(2, 6), b = R.nz(-5, 5), c = R.int(1, 3), d = R.nz(-5, 5);
        const p1 = H.poly([[a, v], [b, '']]), p2 = H.poly([[c, v], [d, '']]);
        const exp = `\\left(${p1}\\right)\\left(${p2}\\right)`;
        const c2 = a * c, c1 = a * d + b * c, c0 = b * d;
        const ans = '$' + H.poly([[c2, v + '^{2}'], [c1, v], [c0, '']]) + '$';
        const w = [
          [c2, a * d - b * c, c0], [c2, -c1, c0], [c2, c1, -c0], [c2, a + c, c0],
          [a + c, c1, c0], [c2, b + d, c0], [c2, c1 + 1, c0], [c2, c1 - 1, c0], [c2, c1, c0 + 1]
        ].map(t => '$' + H.poly([[t[0], v + '^{2}'], [t[1], v], [t[2], '']]) + '$');
        const ch = H.choices(R, ans, w);
        return {
          question: `${H.m(exp, '을를')} 전개한 식을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `분배법칙을 이용하여 전개하면 $${exp}=${ans.slice(1, -1)}$이다.`
        };
      } else if (mode === 1) {
        const [v1, v2] = R.pick([['a', 'b'], ['x', 'y']]);
        const a = R.int(1, 5), b = R.nz(-5, 5), c = R.int(1, 5), d = R.nz(-5, 5);
        const p1 = H.poly([[a, v1], [b, '']]), p2 = H.poly([[c, v2], [d, '']]);
        const exp = `\\left(${p1}\\right)\\left(${p2}\\right)`;
        const c11 = a * c, c1 = a * d, c2 = b * c, c0 = b * d;
        const ans = '$' + H.poly([[c11, v1 + v2], [c1, v1], [c2, v2], [c0, '']]) + '$';
        const w = [
          [c11, -c1, c2, c0], [c11, c1, -c2, c0], [c11, c1, c2, -c0], [c11, c2, c1, c0],
          [c11, c1 + 1, c2, c0], [c11, c1, c2 + 1, c0], [c11, c1, c2, c0 + 1], [c11 + 1, c1, c2, c0]
        ].map(t => '$' + H.poly([[t[0], v1 + v2], [t[1], v1], [t[2], v2], [t[3], '']]) + '$');
        const ch = H.choices(R, ans, w);
        return {
          question: `${H.m(exp, '을를')} 전개한 식을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `분배법칙을 이용하여 전개하면 $${exp}=${ans.slice(1, -1)}$이다.`
        };
      } else {
        const a = R.int(1, 4), b = R.nz(-3, 3), c = R.int(1, 3), d = R.nz(-3, 3), e = R.nz(-6, 6);
        const swap = R.int(0, 1);
        const p2 = H.poly([[a, 'x'], [b, 'y']]), p3 = H.poly([[c, 'x'], [d, 'y'], [e, '']]);
        const exp = swap ? `\\left(${p3}\\right)\\left(${p2}\\right)` : `\\left(${p2}\\right)\\left(${p3}\\right)`;
        const cx2 = a * c, cxy = a * d + b * c, cy2 = b * d, cx = a * e, cy = b * e;
        const ans = '$' + H.poly([[cx2, 'x^{2}'], [cxy, 'xy'], [cy2, 'y^{2}'], [cx, 'x'], [cy, 'y']]) + '$';
        const w = [
          [cx2, a * d - b * c, cy2, cx, cy], [cx2, -cxy, cy2, cx, cy], [cx2, cxy, -cy2, cx, cy],
          [cx2, cxy, cy2, -cx, cy], [cx2, cxy, cy2, cx, -cy], [cx2, cxy + 1, cy2, cx, cy],
          [cx2, cxy - 1, cy2, cx, cy], [cx2, cxy, cy2 + 1, cx, cy]
        ].map(t => '$' + H.poly([[t[0], 'x^{2}'], [t[1], 'xy'], [t[2], 'y^{2}'], [t[3], 'x'], [t[4], 'y']]) + '$');
        const ch = H.choices(R, ans, w);
        return {
          question: `${H.m(exp, '을를')} 전개한 식을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `각 항을 차례로 곱하여 동류항끼리 정리하면 $${exp}=${ans.slice(1, -1)}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'm3expand02', gen(R) {
      const mode = R.int(0, 1);
      const a = R.nz(-5, 5), b = R.nz(-6, 6), c = R.int(1, 5), d = R.nz(-7, 7);
      if (mode === 0) {
        const swap = R.int(0, 1);
        const p1 = H.poly([[a, 'x'], [b, 'y']]);
        const p2 = swap ? H.poly([[d, 'y'], [c, 'x']]) : H.poly([[c, 'x'], [d, 'y']]);
        const exp = `\\left(${p1}\\right)\\left(${p2}\\right)`;
        const ans = a * d + b * c;
        const t1 = H.poly([[a * d, 'xy']]), t2 = H.poly([[b * c, 'xy']]);
        return {
          question: `${H.m(exp, '을를')} 전개했을 때, $xy$의 계수를 구하세요.`,
          answer: ans,
          solution: `$xy$항만 계산하면 $${t1}${H.sign(t2)}=${ans}xy$이므로 $xy$의 계수는 $${ans}$이다.`
        };
      } else {
        const e = R.nz(-6, 6), askXY = R.int(0, 1), left3 = R.int(0, 1);
        const p2 = H.poly([[a, 'x'], [b, 'y']]), p3 = H.poly([[c, 'x'], [d, 'y'], [e, '']]);
        const exp = left3 ? `\\left(${p3}\\right)\\left(${p2}\\right)` : `\\left(${p2}\\right)\\left(${p3}\\right)`;
        if (askXY) {
          const ans = a * d + b * c;
          return {
            question: `${H.m(exp, '의')} 전개식에서 $xy$의 계수를 구하세요.`,
            answer: ans,
            solution: `$xy$항이 나오는 부분만 곱하여 더하면 $(${a})\\times(${d})+(${b})\\times(${c})=${ans}$이다.`
          };
        } else {
          const ans = b * d;
          return {
            question: `${H.m(exp, '의')} 전개식에서 $y^{2}$의 계수를 구하세요.`,
            answer: ans,
            solution: `$y^{2}$항은 $y$항끼리의 곱에서 나오므로 계수는 $(${b})\\times(${d})=${ans}$이다.`
          };
        }
      }
    }
  });


  T.push({
    id: 'm3expand03', gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const [v1, v2] = R.pick([['x', ''], ['a', ''], ['b', ''], ['x', 'y'], ['a', 'b']]);
        const a = R.pick([-3, -2, 1, 2, 3, 4, 5, 6]);
        let b = R.nz(-7, 7);
        if (a < 0 && b > 0) b = -b;
        const p = H.poly([[a, v1], [b, v2]]);
        const exp = `\\left(${p}\\right)^{2}`;
        const c2 = a * a, c1 = 2 * a * b, c0 = b * b;
        const ans = '$' + H.poly([[c2, v1 + '^{2}'], [c1, v1 + v2], [c0, v2 ? v2 + '^{2}' : '']]) + '$';
        const w = [
          [c2, a * b, c0], [c2, -c1, c0], [c2, c1, -c0], [c2, c1, Math.abs(b)],
          [Math.abs(a), c1, c0], [c2, c1 + 2, c0], [c2, c1 - 2, c0], [c2, c1, c0 + 1]
        ].map(t => '$' + H.poly([[t[0], v1 + '^{2}'], [t[1], v1 + v2], [t[2], v2 ? v2 + '^{2}' : '']]) + '$');
        const ch = H.choices(R, ans, w);
        return {
          question: `${H.m(exp, '을를')} 전개한 식을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `완전제곱식 공식을 이용하면 $${exp}=${ans.slice(1, -1)}$이다.`
        };
      } else if (mode === 1) {
        const sub = R.int(0, 2);
        const [v1, v2] = sub === 0 ? ['x', ''] : R.pick([['x', 'y'], ['a', 'b']]);
        let a, b;
        if (sub === 0) {
          const d = R.int(2, 7), k = R.nz(-2, 2);
          a = [1, d]; b = [k * d, 1];
        } else if (sub === 1) {
          const n1 = R.pick([1, 3, 4, 5, 7]), d1 = R.pick([2, 3]);
          if (H.gcd(n1, d1) !== 1) a = [1, 2]; else a = [n1, d1];
          b = [R.nz(-6, 6), 1];
        } else {
          const d1 = R.int(2, 5), d2 = R.int(2, 5);
          a = [1, d1]; b = [R.pick([-1, 1]), d2];
        }
        const p = H.poly([[a, v1], [b, v2]]);
        const exp = `\\left(${p}\\right)^{2}`;
        const c2 = [a[0] * a[0], a[1] * a[1]];
        const c1 = [2 * a[0] * b[0], a[1] * b[1]];
        const c0 = [b[0] * b[0], b[1] * b[1]];
        const ans = '$' + H.poly([[c2, v1 + '^{2}'], [c1, v1 + v2], [c0, v2 ? v2 + '^{2}' : '']]) + '$';
        const c1Half = [a[0] * b[0], a[1] * b[1]];
        const c1Neg = [-2 * a[0] * b[0], a[1] * b[1]];
        const c0Neg = [-b[0] * b[0], b[1] * b[1]];
        const c2Wrong = [a[0], a[1]];
        const c0Wrong = [Math.abs(b[0]), b[1]];
        const c1Plus = [2 * a[0] * b[0] + a[1] * b[1], a[1] * b[1]];
        const c0Plus = [b[0] * b[0] + b[1] * b[1], b[1] * b[1]];
        const w = [
          [c2, c1Half, c0], [c2, c1Neg, c0], [c2, c1, c0Neg], [c2, c1, c0Wrong],
          [c2Wrong, c1, c0], [c2, c1Plus, c0], [c2, c1, c0Plus], [c2Wrong, c1Half, c0]
        ].map(t => '$' + H.poly([[t[0], v1 + '^{2}'], [t[1], v1 + v2], [t[2], v2 ? v2 + '^{2}' : '']]) + '$');
        const ch = H.choices(R, ans, w);
        return {
          question: `${H.m(exp, '을를')} 전개한 식을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `곱셈 공식 $(A\\pm B)^{2}=A^{2}\\pm 2AB+B^{2}$을 이용하면 $${exp}=${ans.slice(1, -1)}$이다.`
        };
      } else {
        const a = R.int(1, 5), A = R.int(2, 9), hasY = R.int(0, 1);
        const B = A * A, mid = 2 * a * A, a2 = a * a;
        const lhs = a === 1 ? `\\left(x-A${hasY ? 'y' : ''}\\right)^{2}` : `\\left(${a}x-A\\right)^{2}`;
        const rhs = a === 1 ? `x^{2}-${mid}x${hasY ? 'y' : ''}+B${hasY ? 'y^{2}' : ''}` : `${a2}x^{2}-${mid}x+B`;
        const ans = A + B;
        return {
          question: `등식 $${lhs}=${rhs}$가 성립할 때, 양수 $A$, $B$에 대하여 $A+B$의 값을 구하세요.`,
          answer: ans,
          solution: `일차항의 계수에서 $2\\times ${a}\\times A=${mid}$이므로 $A=${A}$이고, $B=A^{2}=${B}$이다. 따라서 $A+B=${ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'm3expand04', gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const sub = R.int(0, 2);
        if (sub === 0) {
          const a = R.int(2, 9), v = R.pick(['a', 'x']);
          const exp = `\\left(${a}-${v}\\right)\\left(${a}+${v}\\right)`;
          const a2 = a * a;
          const ans = `$${a2}-${v}^{2}$`;
          const w = [
            `$${v}^{2}-${a2}$`, `$${a2}+${v}^{2}$`, `$${a2}-${2 * a}${v}+${v}^{2}$`, `$${a2}+${2 * a}${v}+${v}^{2}$`,
            `$${2 * a}-${v}^{2}$`, `$${a2 + 1}-${v}^{2}$`, `$${a2 - 1}-${v}^{2}$`
          ];
          const ch = H.choices(R, ans, w);
          return {
            question: `${H.m(exp, '을를')} 전개한 식을 고르세요.`,
            choices: ch.choices, answer: ch.answer,
            solution: `합과 차의 곱 공식을 이용하면 $${exp}=${a}^{2}-${v}^{2}=${a2}-${v}^{2}$이다.`
          };
        } else {
          const [v1, v2] = sub === 1 ? ['x', ''] : R.pick([['x', 'y'], ['a', 'b']]);
          const a = sub === 1 ? 1 : R.int(2, 8), b = R.int(2, 8);
          const swap = R.int(0, 1);
          const p1 = H.poly([[a, v1], [b, v2]]), p2 = H.poly([[a, v1], [-b, v2]]);
          const exp = swap ? `\\left(${p2}\\right)\\left(${p1}\\right)` : `\\left(${p1}\\right)\\left(${p2}\\right)`;
          const a2 = a * a, b2 = b * b, v2s = v2 ? v2 + '^{2}' : '';
          const ans = '$' + H.poly([[a2, v1 + '^{2}'], [-b2, v2s]]) + '$';
          const w = [
            [[a2, v1 + '^{2}'], [b2, v2s]], [[-a2, v1 + '^{2}'], [b2, v2s]],
            [[a2, v1 + '^{2}'], [-2 * a * b, v1 + v2], [b2, v2s]], [[a2, v1 + '^{2}'], [2 * a * b, v1 + v2], [-b2, v2s]],
            [[a, v1 + '^{2}'], [-b, v2s]], [[a2, v1 + '^{2}'], [-b2 - 1, v2s]], [[a2, v1 + '^{2}'], [-b2 + 1, v2s]]
          ].map(t => '$' + H.poly(t) + '$');
          const ch = H.choices(R, ans, w);
          return {
            question: `${H.m(exp, '을를')} 전개한 식을 고르세요.`,
            choices: ch.choices, answer: ch.answer,
            solution: `$(A+B)(A-B)=A^{2}-B^{2}$이므로 $${exp}=${ans.slice(1, -1)}$이다.`
          };
        }
      } else if (mode === 1) {
        const b = R.int(2, 9), form = R.int(0, 1);
        const exp = form === 0 ? `\\left(x-${b}\\right)\\left(-x-${b}\\right)` : `\\left(-x+${b}\\right)\\left(-x-${b}\\right)`;
        const b2 = b * b;
        const ans = form === 0 ? `$-x^{2}+${b2}$` : `$x^{2}-${b2}$`;
        const w = [
          `$x^{2}-${b2}$`, `$-x^{2}+${b2}$`, `$-x^{2}-${b2}$`, `$x^{2}+${b2}$`,
          `$x^{2}-${2 * b}x+${b2}$`, `$-x^{2}+${2 * b}x-${b2}$`, `$x^{2}-${b2 + 1}$`, `$-x^{2}+${b2 + 1}$`
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `${H.m(exp, '을를')} 전개한 식을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: form === 0
            ? `$(-${b}+x)(-${b}-x)=(-${b})^{2}-x^{2}=-x^{2}+${b2}$이다.`
            : `$(-x)^{2}-${b}^{2}=x^{2}-${b2}$이다.`
        };
      } else {
        const d = R.int(2, 9);
        const exp = `\\left(x+\\frac{1}{${d}}\\right)\\left(x-\\frac{1}{${d}}\\right)`;
        const d2 = d * d;
        const ans = `$x^{2}-\\frac{1}{${d2}}$`;
        const w = [
          `$x^{2}+\\frac{1}{${d2}}$`, `$x^{2}-\\frac{1}{${d}}$`, `$x^{2}-\\frac{2}{${d}}x+\\frac{1}{${d2}}$`,
          d === 2 ? `$x^{2}-\\frac{1}{8}$` : `$x^{2}-\\frac{2}{${d2}}$`, `$x^{2}+\\frac{1}{${d}}$`, `$-x^{2}+\\frac{1}{${d2}}$`
        ];
        const ch = H.choices(R, ans, w);
        return {
          question: `${H.m(exp, '을를')} 전개한 식을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `합과 차의 곱 공식을 이용하면 $${exp}=x^{2}-\\left(\\frac{1}{${d}}\\right)^{2}=x^{2}-\\frac{1}{${d2}}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'm3expand05', gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const hasY = R.int(0, 1);
        const a = R.nz(-9, 9);
        let b = R.nz(-9, 9);
        if (b === -a) b = a;
        const v2 = hasY ? 'y' : '', v2s = hasY ? 'y^{2}' : '';
        const p1 = H.poly([[1, 'x'], [a, v2]]), p2 = H.poly([[1, 'x'], [b, v2]]);
        const exp = `\\left(${p1}\\right)\\left(${p2}\\right)`;
        const s = a + b, p = a * b;
        const ans = '$' + H.poly([[1, 'x^{2}'], [s, 'x' + v2], [p, v2s]]) + '$';
        const w = [
          [[1, 'x^{2}'], [-s, 'x' + v2], [p, v2s]], [[1, 'x^{2}'], [s, 'x' + v2], [-p, v2s]],
          [[1, 'x^{2}'], [a - b, 'x' + v2], [p, v2s]], [[1, 'x^{2}'], [p, 'x' + v2], [s, v2s]],
          [[1, 'x^{2}'], [s + 1, 'x' + v2], [p, v2s]], [[1, 'x^{2}'], [s - 1, 'x' + v2], [p, v2s]],
          [[1, 'x^{2}'], [s, 'x' + v2], [p + 2, v2s]]
        ].map(t => '$' + H.poly(t) + '$');
        const ch = H.choices(R, ans, w);
        return {
          question: `${H.m(exp, '을를')} 전개한 식을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$(x+a)(x+b)=x^{2}+(a+b)x+ab$를 이용하면 $${exp}=${ans.slice(1, -1)}$이다.`
        };
      } else if (mode === 1) {
        const d1 = R.int(2, 6);
        let d2 = R.int(2, 6);
        if (d2 === d1) d2 = d1 + 1;
        const s1 = R.pick([-1, 1]), s2 = R.pick([-1, 1]);
        const v = R.pick(['x', 'y']);
        const p1 = H.poly([[1, v], [[s1, d1], '']]), p2 = H.poly([[1, v], [[s2, d2], '']]);
        const exp = `\\left(${p1}\\right)\\left(${p2}\\right)`;
        const sn = s1 * d2 + s2 * d1, sd = d1 * d2, pn = s1 * s2;
        const ans = '$' + H.poly([[1, v + '^{2}'], [[sn, sd], v], [[pn, sd], '']]) + '$';
        const w = [
          [[1, v + '^{2}'], [[-sn, sd], v], [[pn, sd], '']],
          [[1, v + '^{2}'], [[sn, sd], v], [[-pn, sd], '']],
          [[1, v + '^{2}'], [[s1 + s2, d1 + d2], v], [[pn, sd], '']],
          [[1, v + '^{2}'], [[sn + 1, sd], v], [[pn, sd], '']],
          [[1, v + '^{2}'], [[sn - 1, sd], v], [[pn, sd], '']],
          [[1, v + '^{2}'], [[sn, sd], v], [[pn, d1 + d2], '']]
        ].map(t => '$' + H.poly(t) + '$');
        const ch = H.choices(R, ans, w);
        return {
          question: `${H.m(exp, '을를')} 전개한 식을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `일차항의 계수는 $${H.frac(s1, d1)}${H.sign(H.frac(s2, d2))}=${H.frac(sn, sd)}$이고 상수항은 $${H.frac(pn, sd)}$이므로 $${ans.slice(1, -1)}$이다.`
        };
      } else {
        const sub = R.int(0, 1);
        const a = R.int(2, 7), A = R.int(2, 8);
        if (sub === 0) {
          const C = a * A, B = a - A, ans = A + B;
          return {
            question: `등식 $(x+${a})(x-A)=x^{2}+Bx-${C}$에서 상수 $A$, $B$에 대하여 $A+B$의 값을 구하세요.`,
            answer: ans,
            solution: `상수항에서 $-${a}A=-${C}$이므로 $A=${A}$이고, 일차항의 계수에서 $B=${a}-${A}=${B}$이다. 따라서 $A+B=${ans}$이다.`
          };
        } else {
          const k = A - a, B = a * A, ans = A + B;
          const mid = H.poly([[k, 'xy']]);
          return {
            question: `등식 $(x-${a === 1 ? '' : a}y)(x+Ay)=x^{2}${H.sign(mid)}-By^{2}$에서 상수 $A$, $B$에 대하여 $A+B$의 값을 구하세요.`,
            answer: ans,
            solution: `$xy$의 계수에서 $A-${a}=${k}$이므로 $A=${A}$이고, $-B=-${a}\\times ${A}$에서 $B=${B}$이다. 따라서 $A+B=${ans}$이다.`
          };
        }
      }
    }
  });


  T.push({
    id: 'm3expand06', gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const [v1, v2] = R.pick([['x', ''], ['x', 'y'], ['a', 'b']]);
        const a = R.int(2, 5), b = R.nz(-5, 5), c = R.int(1, 5), d = R.nz(-7, 7);
        const p1 = H.poly([[a, v1], [b, v2]]), p2 = H.poly([[c, v1], [d, v2]]);
        const exp = `\\left(${p1}\\right)\\left(${p2}\\right)`;
        const c2 = a * c, c1 = a * d + b * c, c0 = b * d;
        const v2s = v2 ? v2 + '^{2}' : '';
        const ans = '$' + H.poly([[c2, v1 + '^{2}'], [c1, v1 + v2], [c0, v2s]]) + '$';
        const w = [
          [c2, a * d - b * c, c0], [c2, -c1, c0], [c2, c1, -c0], [c2, a * c + b * d, c0],
          [a + c, c1, c0], [c2, c1 + 1, c0], [c2, c1 - 1, c0], [c2, c1, c0 + 2]
        ].map(t => '$' + H.poly([[t[0], v1 + '^{2}'], [t[1], v1 + v2], [t[2], v2s]]) + '$');
        const ch = H.choices(R, ans, w);
        return {
          question: `${H.m(exp, '을를')} 전개한 식을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$(ax+b)(cx+d)=acx^{2}+(ad+bc)x+bd$를 이용하면 $${exp}=${ans.slice(1, -1)}$이다.`
        };
      } else if (mode === 1) {
        const a = R.int(2, 6), d1 = R.int(2, 5);
        let d2 = R.int(2, 5);
        if (d2 === d1) d2 = d1 + 1;
        const s1 = R.pick([-1, 1]), s2 = R.pick([-1, 1]);
        const p1 = H.poly([[a, 'x'], [[s1, d1], 'y']]), p2 = H.poly([[a, 'x'], [[s2, d2], 'y']]);
        const exp = `\\left(${p1}\\right)\\left(${p2}\\right)`;
        const c2 = a * a, c1n = a * (s1 * d2 + s2 * d1), c1d = d1 * d2, c0n = s1 * s2;
        const ans = '$' + H.poly([[c2, 'x^{2}'], [[c1n, c1d], 'xy'], [[c0n, c1d], 'y^{2}']]) + '$';
        const w = [
          [[c2, 'x^{2}'], [[-c1n, c1d], 'xy'], [[c0n, c1d], 'y^{2}']],
          [[c2, 'x^{2}'], [[c1n, c1d], 'xy'], [[-c0n, c1d], 'y^{2}']],
          [[c2, 'x^{2}'], [[s1 * d2 + s2 * d1, c1d], 'xy'], [[c0n, c1d], 'y^{2}']],
          [[c2, 'x^{2}'], [[c1n + 1, c1d], 'xy'], [[c0n, c1d], 'y^{2}']],
          [[c2, 'x^{2}'], [[c1n - 1, c1d], 'xy'], [[c0n, c1d], 'y^{2}']],
          [[a, 'x^{2}'], [[c1n, c1d], 'xy'], [[c0n, c1d], 'y^{2}']]
        ].map(t => '$' + H.poly(t) + '$');
        const ch = H.choices(R, ans, w);
        return {
          question: `${H.m(exp, '을를')} 전개한 식을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `전개하면 $${c2}x^{2}+${a}\\left(${H.frac(s1, d1)}${H.sign(H.frac(s2, d2))}\\right)xy${H.sign(H.frac(c0n, c1d))}y^{2}=${ans.slice(1, -1)}$이다.`
        };
      } else {
        const a = R.int(2, 5), b = R.nz(-5, 5), c = R.int(2, 5), d = R.nz(-6, 6);
        const p1 = H.poly([[a, 'x'], [b, '']]), p2 = H.poly([[c, 'x'], [d, '']]);
        const exp = `\\left(${p1}\\right)\\left(${p2}\\right)`;
        const A = a * c, B = a * d + b * c, C = b * d, ans = A + B + C;
        return {
          question: `${H.m(exp, '을를')} 전개한 식이 $Ax^{2}+Bx+C$일 때, 상수 $A$, $B$, $C$에 대하여 $A+B+C$의 값을 구하세요.`,
          answer: ans,
          solution: `$${exp}=${H.poly([[A, 'x^{2}'], [B, 'x'], [C, '']])}$이므로 $A=${A}$, $B=${B}$, $C=${C}$이다. 따라서 $A+B+C=${ans}$이다.`
        };
      }
    }
  });


  ;


  ;


  T.push({
    id: 'm3expand09', gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const sub = R.int(0, 1);
        if (sub === 0) {
          const base = R.pick([50, 100, 200, 300]), d = R.pick([-3, -2, -1, 1, 2, 3, 4, 5, 6, 9]);
          const n = base + d, ans = n * n;
          return {
            question: `곱셈 공식을 이용하여 $${n}^{2}$을 계산한 값을 구하세요.`,
            answer: ans,
            solution: `$${n}^{2}=(${base}${H.sign(d)})^{2}=${base * base}${H.sign(2 * base * d)}+${d * d}=${ans}$이다.`
          };
        } else {
          const base = R.pick([20, 30, 40, 50]), d = R.pick([-1, 1]);
          const n10 = base * 10 + d, nStr = (n10 / 10).toFixed(1), ans = (n10 * n10) / 100;
          return {
            question: `곱셈 공식을 이용하여 $${nStr}^{2}$을 계산한 값을 구하세요.`,
            answer: ans,
            solution: `$${nStr}^{2}=(${base}${d > 0 ? '+0.1' : '-0.1'})^{2}=${base * base}${H.sign(2 * base * d * 0.1)}+0.01=${ans}$이다.`
          };
        }
      } else if (mode === 1) {
        const base = R.pick([20, 30, 40, 50, 60, 70, 80, 90, 100]), d = R.int(1, 6);
        const n1 = base - d, n2 = base + d, swap = R.int(0, 1);
        const exp = swap ? `${n2}\\times ${n1}` : `${n1}\\times ${n2}`;
        const ans = base * base - d * d;
        return {
          question: `곱셈 공식을 이용하여 $${exp}$을 계산한 값을 구하세요.`,
          answer: ans,
          solution: `$${exp}=(${base}-${d})(${base}+${d})=${base}^{2}-${d}^{2}=${base * base}-${d * d}=${ans}$이다.`
        };
      } else if (mode === 2) {
        const base = R.pick([50, 60, 70, 80, 90, 100]);
        const d1 = R.nz(-5, 5);
        let d2 = R.nz(-5, 5);
        if (d2 === d1 || d2 === -d1) d2 = d1 > 0 ? d1 + 1 : d1 - 1;
        const n1 = base + d1, n2 = base + d2, ans = n1 * n2;
        return {
          question: `곱셈 공식을 이용하여 $${n1}\\times ${n2}$을 계산한 값을 구하세요.`,
          answer: ans,
          solution: `$${n1}\\times ${n2}=(${base}${H.sign(d1)})(${base}${H.sign(d2)})=${base * base}${H.sign((d1 + d2) * base)}${H.sign(d1 * d2)}=${ans}$이다.`
        };
      } else {
        const kind = R.int(0, 3);
        const base = R.pick([30, 50, 60, 70, 80, 100]);
        let exp, ans, sol;
        const F = [
          '$(a+b)^{2}=a^{2}+2ab+b^{2}$',
          '$(a-b)^{2}=a^{2}-2ab+b^{2}$',
          '$(a+b)(a-b)=a^{2}-b^{2}$',
          '$(x+a)(x+b)=x^{2}+(a+b)x+ab$',
          '$(ax+b)(cx+d)=acx^{2}+(ad+bc)x+bd$'
        ];
        if (kind === 0) {
          const d = R.int(1, 4); exp = `${base + d}^{2}`; ans = F[0];
          sol = `$${base + d}^{2}=(${base}+${d})^{2}$으로 변형하므로 ${ans}을 이용하는 것이 가장 편리하다.`;
        } else if (kind === 1) {
          const d = R.int(1, 4); exp = `${base - d}^{2}`; ans = F[1];
          sol = `$${base - d}^{2}=(${base}-${d})^{2}$으로 변형하므로 ${ans}을 이용하는 것이 가장 편리하다.`;
        } else if (kind === 2) {
          const d = R.int(1, 4); exp = `${base - d}\\times ${base + d}`; ans = F[2];
          sol = `$${exp}=(${base}-${d})(${base}+${d})$로 변형하므로 ${ans}을 이용하는 것이 가장 편리하다.`;
        } else {
          const d1 = R.int(1, 3), d2 = d1 + R.int(1, 3); exp = `${base + d1}\\times ${base + d2}`; ans = F[3];
          sol = `$${exp}=(${base}+${d1})(${base}+${d2})$로 변형하므로 ${ans}을 이용하는 것이 가장 편리하다.`;
        }
        const ch = H.choices(R, ans, F);
        return {
          question: `${H.m(exp, '의')} 계산을 가장 편리하게 할 수 있는 곱셈 공식을 고르세요. (단, $a$, $b$, $c$, $d$는 서로 다른 양수이다.)`,
          choices: ch.choices, answer: ch.answer,
          solution: sol
        };
      }
    }
  });


  T.push({
    id: 'm3expand10', gen(R) {
      const mode = R.int(0, 1);
      const Ps = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15];
      if (mode === 0) {
        const sub = R.int(0, 2);
        let exp, ans, sol;
        if (sub === 0) {
          const [a, b] = R.sample(Ps, 2);
          exp = `\\left(\\sqrt{${a}}+\\sqrt{${b}}\\right)\\left(\\sqrt{${a}}-\\sqrt{${b}}\\right)`;
          ans = a - b;
          sol = `$(\\sqrt{${a}})^{2}-(\\sqrt{${b}})^{2}=${a}-${b}=${ans}$이다.`;
        } else if (sub === 1) {
          const a = R.pick(Ps), b = R.int(1, 5);
          exp = `\\left(\\sqrt{${a}}+${b}\\right)\\left(\\sqrt{${a}}-${b}\\right)`;
          ans = a - b * b;
          sol = `$(\\sqrt{${a}})^{2}-${b}^{2}=${a}-${b * b}=${ans}$이다.`;
        } else {
          const a = R.int(2, 6), b = R.pick(Ps);
          exp = `\\left(${a}+\\sqrt{${b}}\\right)\\left(${a}-\\sqrt{${b}}\\right)`;
          ans = a * a - b;
          sol = `$${a}^{2}-(\\sqrt{${b}})^{2}=${a * a}-${b}=${ans}$이다.`;
        }
        return {
          question: `곱셈 공식을 이용하여 ${H.m(exp, '을를')} 계산한 값을 구하세요.`,
          answer: ans,
          solution: `합과 차의 곱 공식을 이용하면 ${sol}`
        };
      } else {
        const sub = R.int(0, 1);
        const sgn = R.pick([-1, 1]);
        if (sub === 0) {
          const a = R.pick(Ps), b = R.int(1, 5), swap = R.int(0, 1);
          const exp = swap && sgn > 0
            ? `\\left(${b}+\\sqrt{${a}}\\right)^{2}`
            : `\\left(\\sqrt{${a}}${sgn > 0 ? '+' : '-'}${b}\\right)^{2}`;
          const p = a + b * b, q = 2 * b;
          const rPart = (k) => (k === 1 ? '' : k === -1 ? '-' : String(k)) + `\\sqrt{${a}}`;
          const fmt = (x, y) => `$${x}${y > 0 ? '+' + rPart(y) : rPart(y)}$`;
          const ans = fmt(p, sgn * q);
          const w = [
            fmt(p, -sgn * q), fmt(p, sgn * b), fmt(a - b * b, sgn * q),
            fmt(p + 1, sgn * q), fmt(p - 1, sgn * q), fmt(p, sgn * (q + 2)), `$${p}$`
          ];
          const ch = H.choices(R, ans, w);
          return {
            question: `${H.m(exp, '을를')} 계산한 값을 고르세요.`,
            choices: ch.choices, answer: ch.answer,
            solution: `전개하면 $${a}${H.sign(sgn * q)}\\sqrt{${a}}+${b * b}=${ans.slice(1, -1)}$이다.`
          };
        } else {
          const pairs = [[2, 3, 1, 6], [2, 5, 1, 10], [3, 5, 1, 15], [3, 6, 3, 2], [2, 6, 2, 3], [5, 15, 5, 3], [3, 15, 3, 5], [2, 10, 2, 5]];
          const [a, b, k, r] = R.pick(pairs);
          const exp = `\\left(\\sqrt{${a}}${sgn > 0 ? '+' : '-'}\\sqrt{${b}}\\right)^{2}`;
          const p = a + b, q = 2 * k;
          const fmt = (x, y) => `$${x}${y > 0 ? '+' + y : y}\\sqrt{${r}}$`;
          const ans = fmt(p, sgn * q);
          const w = [
            fmt(p, -sgn * q), fmt(p, sgn * k), fmt(Math.abs(a - b), sgn * q),
            fmt(p + 2, sgn * q), fmt(p - 2, sgn * q), fmt(p, sgn * (q + 1)), `$${p}$`
          ];
          const ch = H.choices(R, ans, w);
          return {
            question: `${H.m(exp, '을를')} 계산한 값을 고르세요.`,
            choices: ch.choices, answer: ch.answer,
            solution: `전개하면 $${a}${sgn > 0 ? '+' : '-'}2\\sqrt{${a * b}}+${b}=${ans.slice(1, -1)}$이다.`
          };
        }
      }
    }
  });


  ;


  T.push({
    id: 'm3expand12', gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const sub = R.int(0, 1);
        const pairs = [[3, 1], [5, 2], [6, 2], [6, 3], [7, 2], [7, 3], [10, 3], [11, 3]];
        const [p, q] = R.pick(pairs);
        if (sub === 0) {
          const ans = p - q * q;
          return {
            question: `$a=\\sqrt{${p}}+${q}$, $b=\\sqrt{${p}}-${q}$일 때, $ab$의 값을 구하세요.`,
            answer: ans,
            solution: `$ab=(\\sqrt{${p}}+${q})(\\sqrt{${p}}-${q})=(\\sqrt{${p}})^{2}-${q}^{2}=${p}-${q * q}=${ans}$이다.`
          };
        } else {
          const ans = `$2\\sqrt{${p}}$`;
          const w = [`$${2 * q}$`, `$\\sqrt{${p}}$`, `$${p - q * q}$`, `$2\\sqrt{${p}}+${2 * q}$`, `$2\\sqrt{${p}}-${2 * q}$`, `$4\\sqrt{${p}}$`];
          const ch = H.choices(R, ans, w);
          return {
            question: `$a=\\sqrt{${p}}+${q}$, $b=\\sqrt{${p}}-${q}$일 때, $a+b$의 값을 고르세요.`,
            choices: ch.choices, answer: ch.answer,
            solution: `$a+b=(\\sqrt{${p}}+${q})+(\\sqrt{${p}}-${q})=2\\sqrt{${p}}$이다.`
          };
        }
      } else if (mode === 1) {
        const askSum = R.int(0, 1);
        const items = [
          ['\\sqrt{5}', '2', 5, 4, '2\\sqrt{5}'],
          ['\\sqrt{10}', '3', 10, 9, '2\\sqrt{10}'],
          ['2', '\\sqrt{3}', 4, 3, '4'],
          ['3', '2\\sqrt{2}', 9, 8, '6'],
          ['7', '4\\sqrt{3}', 49, 48, '14'],
          ['6', '4\\sqrt{2}', 36, 32, '3'],
          ['3', '\\sqrt{7}', 9, 7, '3'],
          ['4', '\\sqrt{14}', 16, 14, '4']
        ];
        if (askSum) {
          const [A, B, a2, b2] = R.pick(items.slice(2));
          const d = a2 - b2, ans = (2 * Number(A)) / d;
          return {
            question: `$x=\\frac{1}{${A}+${B}}$, $y=\\frac{1}{${A}-${B}}$일 때, $x+y$의 값을 구하세요.`,
            answer: ans,
            solution: `통분하면 $x+y=\\frac{(${A}-${B})+(${A}+${B})}{(${A}+${B})(${A}-${B})}=\\frac{${2 * Number(A)}}{${a2}-${b2}}=${ans}$이다.`
          };
        } else {
          const [A, B, a2, b2] = R.pick(items.slice(0, 5));
          const ans = a2 - b2;
          return {
            question: `$x=\\frac{1}{${A}+${B}}$, $y=\\frac{1}{${A}-${B}}$일 때, $xy$의 값을 구하세요.`,
            answer: ans,
            solution: `$xy=\\frac{1}{(${A}+${B})(${A}-${B})}=\\frac{1}{${a2}-${b2}}=${ans}$이다.`
          };
        }
      } else if (mode === 2) {
        const d1 = R.int(2, 5), d2 = R.int(2, 6);
        const n1 = R.pick([1, 2]), n2 = 1;
        const f1 = H.gcd(n1, d1) === 1 ? [n1, d1] : [1, d1];
        const f2 = [n2, d2];
        const k1 = R.int(1, 5), k2 = R.int(1, 4);
        const A = k1 * f1[1] * f1[1], B = k2 * f2[1] * f2[1];
        const p1 = H.poly([[f1, 'a'], [f2, 'b']]), p2 = H.poly([[f1, 'a'], [[-f2[0], f2[1]], 'b']]);
        const exp = `\\left(${p1}\\right)\\left(${p2}\\right)`;
        const v1 = f1[0] * f1[0] * k1, v2 = f2[0] * f2[0] * k2, ans = v1 - v2;
        return {
          question: `$a^{2}=${A}$, $b^{2}=${B}$일 때, ${H.m(exp, '의')} 값을 구하세요.`,
          answer: ans,
          solution: `$${exp}=${H.frac(f1[0] * f1[0], f1[1] * f1[1])}a^{2}-${H.frac(f2[0] * f2[0], f2[1] * f2[1])}b^{2}=${v1}-${v2}=${ans}$이다.`
        };
      } else {
        const sub = R.int(0, 1);
        const pairs = [[2, 1], [3, 1], [5, 1], [5, 2], [6, 2], [7, 2], [10, 3], [11, 3]];
        const [p, q] = R.pick(pairs);
        if (sub === 0) {
          const [v1, v2] = R.pick([['a', 'b'], ['x', 'y']]);
          const swap = R.int(0, 1);
          const s1 = `\\sqrt{${p}}${swap ? '-' : '+'}${q}`, s2 = `\\sqrt{${p}}${swap ? '+' : '-'}${q}`;
          const ans = 2 * (p + q * q);
          return {
            question: `$${v1}=${s1}$, $${v2}=${s2}$일 때, $${v1}^{2}+${v2}^{2}$의 값을 구하세요.`,
            answer: ans,
            solution: `$${v1}+${v2}=2\\sqrt{${p}}$, $${v1}${v2}=${p}-${q * q}=${p - q * q}$이므로 $${v1}^{2}+${v2}^{2}=(${v1}+${v2})^{2}-2${v1}${v2}=${4 * p}-2\\times(${p - q * q})=${ans}$이다.`
          };
        } else {
          const d = p - q * q;
          const g = H.gcd(2, d), k = 2 / g, m = d / g;
          const fmt = (num, den) => den === 1 ? `$${num === 1 ? '' : num}\\sqrt{${p}}$` : `$\\frac{${num === 1 ? '' : num}\\sqrt{${p}}}{${den}}$`;
          const ans = fmt(k, m);
          const w = [
            fmt(k + 1, m), fmt(k, m + 1), fmt(2 * k, m),
            `$\\frac{${2 * q}}{${d}}$`, `$${p + q * q}$`, `$2\\sqrt{${p}}+${2 * q}$`
          ];
          const ch = H.choices(R, ans, w);
          return {
            question: `$a=\\sqrt{${p}}+${q}$, $b=\\sqrt{${p}}-${q}$일 때, $\\frac{1}{a}+\\frac{1}{b}$의 값을 고르세요.`,
            choices: ch.choices, answer: ch.answer,
            solution: `$a+b=2\\sqrt{${p}}$, $ab=${d}$이므로 $\\frac{1}{a}+\\frac{1}{b}=\\frac{a+b}{ab}=${ans.slice(1, -1)}$이다.`
          };
        }
      }
    }
  });


  ;


  ;

  return {
    unit: 'm3_expand',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m3expand01","m3expand02","m3expand03","m3expand04","m3expand05","m3expand06","m3expand09","m3expand10","m3expand12"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

