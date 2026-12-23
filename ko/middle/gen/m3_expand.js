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


/*F1_LINKED*/;(function(R0,H){const keep=new Set(["f1_91_03_01_m3_f3a_u2_1_1_001", "f1_91_03_01_m3_f3a_u2_1_1_002", "f1_91_03_01_m3_f3a_u2_1_1_003", "f1_91_03_01_m3_f3a_u2_1_1_004", "f1_91_03_01_m3_f3a_u2_1_1_005", "f1_91_03_01_m3_f3a_u2_1_1_007", "f1_91_03_01_m3_f3a_u2_1_1_008", "f1_91_03_01_m3_f3a_u2_1_1_011", "f1_91_03_01_m3_f3a_u2_1_1_018", "f1_91_03_01_m3_f3a_u2_1_1_019", "f1_91_03_01_m3_f3a_u2_1_2_001", "f1_91_03_01_m3_f3a_u2_1_2_002", "f1_91_03_01_m3_f3a_u2_1_2_003", "f1_91_03_01_m3_f3a_u2_1_2_004", "f1_91_03_01_m3_f3a_u2_1_2_005", "f1_91_03_01_m3_f3a_u2_1_2_006", "f1_91_03_01_m3_f3a_u2_1_2_008", "f1_91_03_01_m3_f3a_u2_1_2_011", "f1_91_03_01_m3_f3a_u2_1_2_014", "f1_91_03_01_m3_f3a_u2_1_2_020", "f1_91_03_01_m3_f3a_u2_1_3_001", "f1_91_03_01_m3_f3a_u2_1_3_002", "f1_91_03_01_m3_f3a_u2_1_3_003", "f1_91_03_01_m3_f3a_u2_1_3_004", "f1_91_03_01_m3_f3a_u2_1_3_005", "f1_91_03_01_m3_f3a_u2_1_3_006", "f1_91_03_01_m3_f3a_u2_1_3_008", "f1_91_03_01_m3_f3a_u2_1_3_011", "f1_91_03_01_m3_f3a_u2_1_3_015", "f1_91_03_01_m3_f3a_u2_1_3_018", "f1_91_03_01_m3_f3b_u2_1_1_001", "f1_91_03_01_m3_f3b_u2_1_1_003", "f1_91_03_01_m3_f3b_u2_1_1_005", "f1_91_03_01_m3_f3b_u2_1_1_006", "f1_91_03_01_m3_f3b_u2_1_1_008", "f1_91_03_01_m3_f3b_u2_1_1_012", "f1_91_03_01_m3_f3b_u2_1_1_013", "f1_91_03_01_m3_f3b_u2_1_1_014", "f1_91_03_01_m3_f3b_u2_1_1_016", "f1_91_03_01_m3_f3b_u2_1_2_001", "f1_91_03_01_m3_f3b_u2_1_2_002", "f1_91_03_01_m3_f3b_u2_1_2_004", "f1_91_03_01_m3_f3b_u2_1_2_005", "f1_91_03_01_m3_f3b_u2_1_2_016", "f1_91_03_01_m3_f3b_u2_1_2_017", "f1_91_03_01_m3_f3b_u2_1_3_002", "f1_91_03_01_m3_f3b_u2_1_3_018", "f1_91_03_01_m3_f3c_u2_1_1_001", "f1_91_03_01_m3_f3c_u2_1_1_002", "f1_91_03_01_m3_f3c_u2_1_1_003", "f1_91_03_01_m3_f3c_u2_1_1_004", "f1_91_03_01_m3_f3c_u2_1_1_007", "f1_91_03_01_m3_f3c_u2_1_1_008", "f1_91_03_01_m3_f3c_u2_1_1_018", "f1_91_03_01_m3_f3c_u2_1_2_001", "f1_91_03_01_m3_f3c_u2_1_2_002", "f1_91_03_01_m3_f3c_u2_1_2_004", "f1_91_03_01_m3_f3c_u2_1_2_007", "f1_91_03_01_m3_f3c_u2_1_2_008", "f1_91_03_01_m3_f3c_u2_1_2_009", "f1_91_03_01_m3_f3c_u2_1_2_013", "f1_91_03_01_m3_f3c_u2_1_3_001", "f1_91_03_01_m3_f3c_u2_1_3_007", "f1_91_03_01_m3_f3c_u2_1_3_008", "f1_91_03_01_m3_f3c_u2_1_3_009", "f1_91_03_01_m3_f3c_u2_1_3_012", "f1_91_03_01_m3_f3c_u2_1_3_016", "f1_91_03_01_m3_f3d_u2_1_1_001", "f1_91_03_01_m3_f3d_u2_1_1_002", "f1_91_03_01_m3_f3d_u2_1_1_005", "f1_91_03_01_m3_f3d_u2_1_1_006", "f1_91_03_01_m3_f3d_u2_1_1_007", "f1_91_03_01_m3_f3d_u2_1_1_009", "f1_91_03_01_m3_f3d_u2_1_2_001", "f1_91_03_01_m3_f3d_u2_1_2_004", "f1_91_03_01_m3_f3d_u2_1_2_005", "f1_91_03_01_m3_f3d_u2_1_2_006", "f1_91_03_01_m3_f3d_u2_1_2_007", "f1_91_03_01_m3_f3d_u2_1_2_008", "f1_91_03_01_m3_f3d_u2_1_2_010", "f1_91_03_01_m3_f3d_u2_1_3_001", "f1_91_03_01_m3_f3d_u2_1_3_002", "f1_91_03_01_m3_f3d_u2_1_3_003", "f1_91_03_01_m3_f3d_u2_1_3_006", "f1_91_03_01_m3_f3d_u2_1_3_010", "f1_91_03_01_m3_f3d_u2_1_3_011", "f1_91_03_01_m3_f3e_u2_1_1_001", "f1_91_03_01_m3_f3e_u2_1_1_002", "f1_91_03_01_m3_f3e_u2_1_1_004", "f1_91_03_01_m3_f3e_u2_1_1_006", "f1_91_03_01_m3_f3e_u2_1_1_009", "f1_91_03_01_m3_f3e_u2_1_1_010", "f1_91_03_01_m3_f3e_u2_1_1_013", "f1_91_03_01_m3_f3e_u2_1_2_005", "f1_91_03_01_m3_f3e_u2_1_2_006", "f1_91_03_01_m3_f3e_u2_1_2_010", "f1_91_03_01_m3_f3e_u2_1_2_011", "f1_91_03_01_m3_f3e_u2_1_2_016", "f1_91_03_01_m3_f3e_u2_1_3_006", "f1_91_03_01_m3_f3e_u2_1_3_009", "f1_91_03_01_m3_f3e_u2_1_3_017", "f1_91_03_01_m3_f3f_u2_1_1_001", "f1_91_03_01_m3_f3f_u2_1_1_002", "f1_91_03_01_m3_f3f_u2_1_1_003", "f1_91_03_01_m3_f3f_u2_1_1_005", "f1_91_03_01_m3_f3f_u2_1_1_006", "f1_91_03_01_m3_f3f_u2_1_1_007", "f1_91_03_01_m3_f3f_u2_1_2_001", "f1_91_03_01_m3_f3f_u2_1_2_002", "f1_91_03_01_m3_f3f_u2_1_2_004", "f1_91_03_01_m3_f3f_u2_1_2_007", "f1_91_03_01_m3_f3f_u2_1_3_002", "f1_91_03_01_m3_f3f_u2_1_3_003", "f1_91_03_01_m3_f3f_u2_1_3_004", "f1_91_03_01_m3_f3f_u2_1_3_006", "f1_91_03_01_m3_f3g_u2_1_1_001", "f1_91_03_01_m3_f3g_u2_1_1_003", "f1_91_03_01_m3_f3g_u2_1_1_004", "f1_91_03_01_m3_f3g_u2_1_1_007", "f1_91_03_01_m3_f3g_u2_1_1_009", "f1_91_03_01_m3_f3g_u2_1_1_012", "f1_91_03_01_m3_f3g_u2_1_1_016", "f1_91_03_01_m3_f3g_u2_1_1_018", "f1_91_03_01_m3_f3g_u2_1_2_002", "f1_91_03_01_m3_f3g_u2_1_2_004", "f1_91_03_01_m3_f3g_u2_1_2_005", "f1_91_03_01_m3_f3g_u2_1_2_006", "f1_91_03_01_m3_f3g_u2_1_2_007", "f1_91_03_01_m3_f3g_u2_1_2_018", "f1_91_03_01_m3_f3g_u2_1_2_019", "f1_91_03_01_m3_f3g_u2_1_3_001", "f1_91_03_01_m3_f3g_u2_1_3_002", "f1_91_03_01_m3_f3g_u2_1_3_003", "f1_91_03_01_m3_f3g_u2_1_3_008", "f1_91_03_01_m3_f3g_u2_1_3_020", "f1_91_03_01_m3_f3h_u2_1_1_001", "f1_91_03_01_m3_f3h_u2_1_1_002", "f1_91_03_01_m3_f3h_u2_1_1_003", "f1_91_03_01_m3_f3h_u2_1_1_007", "f1_91_03_01_m3_f3h_u2_1_1_010", "f1_91_03_01_m3_f3h_u2_1_1_020", "f1_91_03_01_m3_f3h_u2_1_2_002", "f1_91_03_01_m3_f3h_u2_1_2_005", "f1_91_03_01_m3_f3h_u2_1_2_009", "f1_91_03_01_m3_f3h_u2_1_2_017", "f1_91_03_01_m3_f3h_u2_1_3_001", "f1_91_03_01_m3_f3h_u2_1_3_002", "f1_91_03_01_m3_f3h_u2_1_3_005", "f1_91_03_01_m3_f3h_u2_1_3_006", "f1_91_03_01_m3_f3h_u2_1_3_007", "f1_91_03_01_m3_f3h_u2_1_3_010", "f1_91_03_01_m3_f3h_u2_1_3_016", "f1_91_03_01_m3_f3h_u2_1_3_017", "f1_91_03_01_m3_f3i_u2_1_1_001", "f1_91_03_01_m3_f3i_u2_1_1_003", "f1_91_03_01_m3_f3i_u2_1_1_004", "f1_91_03_01_m3_f3i_u2_1_1_008", "f1_91_03_01_m3_f3i_u2_1_1_019", "f1_91_03_01_m3_f3i_u2_1_2_001", "f1_91_03_01_m3_f3i_u2_1_2_003", "f1_91_03_01_m3_f3i_u2_1_2_004", "f1_91_03_01_m3_f3i_u2_1_2_005", "f1_91_03_01_m3_f3i_u2_1_2_007", "f1_91_03_01_m3_f3i_u2_1_2_011", "f1_91_03_01_m3_f3i_u2_1_2_016", "f1_91_03_01_m3_f3i_u2_1_2_020", "f1_91_03_01_m3_f3i_u2_1_3_002", "f1_91_03_01_m3_f3i_u2_1_3_009", "f1_91_03_01_m3_f3i_u2_1_3_015", "f1_91_03_01_m3_f3j_u2_1_1_001", "f1_91_03_01_m3_f3j_u2_1_1_003", "f1_91_03_01_m3_f3j_u2_1_1_006", "f1_91_03_01_m3_f3j_u2_1_1_007", "f1_91_03_01_m3_f3j_u2_1_1_008", "f1_91_03_01_m3_f3j_u2_1_1_010", "f1_91_03_01_m3_f3j_u2_1_1_017", "f1_91_03_01_m3_f3j_u2_1_1_018", "f1_91_03_01_m3_f3j_u2_1_2_001", "f1_91_03_01_m3_f3j_u2_1_2_006", "f1_91_03_01_m3_f3j_u2_1_2_019", "f1_91_03_01_m3_f3j_u2_1_3_001", "f1_91_03_01_m3_f3j_u2_1_3_006", "f1_91_03_01_m3_f3j_u2_1_3_017"]);const R=g=>{g.types=g.types.filter(t=>keep.has(t.id));if(g.types.length)R0(g)};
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
"f1_91_03_01_m3_f3a_u2_1_1_001":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), b = pick([2, 3, 4, 5]);
  const c = randInt(2, 6), d = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const e = randInt(1, 5);
  const coef = a * d + b * c;
  const ds = d === 1 ? '+y' : (d === -1 ? '-y' : (d > 0 ? `+${d}y` : `${d}y`));
  const stem = `$(${a}x+${b}y)(${c}x${ds}-${e})$의 전개식에서 $xy$의 계수를 고르시오.`;
  const { choices, answer } = makeChoices(`$${coef}$`, [
    `$${a * d - b * c}$`, `$${-coef}$`, `$${a * d}$`, `$${b * c}$`, `$${coef + 2}$`, `$${coef - 2}$`
  ]);
  const solution = `$xy$항은 $(${a}x)\\times(${d}y)+(${b}y)\\times(${c}x)=(${a * d}+${b * c})xy=${coef}xy$이므로 계수는 $${coef}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_1_002":function() {
  const _l_res = (function() {
  const a = randInt(2, 6), b = randInt(1, 5), s = pick([1, -1]);
  const A = a * a, B = 2 * a * b * s, C = b * b;
  const sign = s > 0 ? '+' : '-';
  const bs = B > 0 ? `+${B}` : `${B}`;
  const corr = `$${A}x^{2}${bs}x+${C}$`;
  const stem = `$(${a}x${sign}${b})^{2}$을 전개한 식을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$${A}x^{2}-${C}$`,
    `$${A}x^{2}+${C}$`,
    `$${A}x^{2}${-B > 0 ? '+' + (-B) : -B}x+${C}$`,
    `$${a}x^{2}${bs}x+${C}$`
  ]);
  const solution = `$(${a}x${sign}${b})^{2}=(${a}x)^{2}${s > 0 ? '+' : '-'}2\\cdot ${a}x\\cdot ${b}+${b}^{2}=${A}x^{2}${bs}x+${C}$`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_1_003":function() {
  const _l_res = (function() {
  const p = randInt(2, 6), q = randInt(1, 5), r = randInt(2, 5);
  const c1 = `$(a+${p})(a-${p})=a^{2}-${p * p}$`;
  const c2 = `$(x+${q})(x+${q + 1})=x^{2}+${2 * q + 1}x+${q * (q + 1)}$`;
  const c3 = `$(x-${q})(x+${q + r})=x^{2}+${r}x-${q * (q + r)}$`;
  const c4 = `$(a-b)(c+d)=ac+ad-bc-bd$`;
  const k = randInt(2, 4), m = randInt(1, 3);
  const wrongCoef = k * m + 1;
  const wrong = `$(${k}x+1)(${m}x-1)=${k * m}x^{2}+${wrongCoef === 1 ? '' : wrongCoef}x-1$`;
  const { choices, answer } = makeChoices(wrong, [c1, c2, c3, c4]);
  const realMid = m - k;
  const realMidStr = realMid === 0 ? '' : (realMid === 1 ? '+x' : (realMid === -1 ? '-x' : (realMid > 0 ? `+${realMid}x` : `${realMid}x`)));
  const solution = `$(${k}x+1)(${m}x-1)=${k * m}x^{2}${realMidStr}-1$이므로 옳지 않다.`;
  return { stem: "다음 중 식의 전개가 옳지 않은 것을 고르시오.", choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_1_004":function() {
  const _l_res = (function() {
  const p = randInt(2, 6), a = randInt(3, 9);
  const c = p * a, b = p + a, ans = a * b;
  const stem = `상수 $a$, $b$에 대하여 다항식 $(x-${p})(x-a)$를 전개하면 $x^{2}-bx+${c}$일 때, $ab$의 값을 구하시오.`;
  const solution = `$(x-${p})(x-a)=x^{2}-(${p}+a)x+${p}a=x^{2}-bx+${c}$이므로 $${p}a=${c}$에서 $a=${a}$, $b=${p}+${a}=${b}$이다. 따라서 $ab=${a}\\times ${b}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_1_005":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), d = randInt(2, 4), p = randInt(2, 6), b = randInt(2, 5);
  const A = a * d, C = p * d - a * b, E = p * b;
  const ansVal = a + b + C;
  const stem = `$(ax+${p})(${d}x-b)=${A}x^{2}+cx-${E}$일 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${ansVal + 4}$`, `$${ansVal - 4}$`
  ]);
  const solution = `$${d}a=${A}$에서 $a=${a}$, $${p}b=${E}$에서 $b=${b}$, $c=${p}\\times ${d}-${a}\\times ${b}=${C}$이다. 따라서 $a+b+c=${a}+${b}+(${C})=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_1_006":function() {
  const _l_res = (function() {
  const primes = [2, 3, 5, 6, 7, 10, 11, 13];
  const a = pick([5, 6, 7, 10, 11]), b = pick([2, 3]);
  const ansVal = 2 * (a + b);
  const stem = `$(\\sqrt{${a}}+\\sqrt{${b}})^{2}+(\\sqrt{${a}}-\\sqrt{${b}})^{2}$을 계산한 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$-${ansVal}$`, `$${a + b}$`, `$4\\sqrt{${a * b}}$`, `$-2\\sqrt{${a * b}}$`
  ]);
  const solution = `$(\\sqrt{${a}}+\\sqrt{${b}})^{2}+(\\sqrt{${a}}-\\sqrt{${b}})^{2}=2(${a}+${b})=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_1_007":function() {
  const _l_res = (function() {
  const base = pick([100, 200, 300, 400, 500]);
  const d = randInt(2, 8);
  const x = d * d, y = base * base - x, ans = base * base;
  const stem = `$${base + d}\\times ${base - d}=${base}^{2}-x=y$일 때, 자연수 $x$, $y$에 대하여 $x+y$의 값을 구하시오.`;
  const solution = `$(${base}+${d})(${base}-${d})=${base}^{2}-${d}^{2}$이므로 $x=${x}$, $y=${base}^{2}-${x}=${y}$이다. 따라서 $x+y=${base}^{2}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_1_008":function() {
  const _l_res = (function() {
  const a = randInt(3, 6), b = randInt(1, 4), c = randInt(2, 5), d = randInt(1, 4);
  const A = (a - 1) * (c - 1);
  const B = (a - 1) * d + b * (c - 1);
  const C = b * d;
  const corr = `$${A}x^{2}+${B}x+${C}$`;
  const stem = `다음 그림에서 색칠한 부분의 넓이를 나타낸 식을 고르시오.`;
  const w = 260, h = 170;
  let body = `<rect x="35" y="20" width="180" height="110" fill="#cbd5e1" stroke="#111" stroke-width="1.5"/>`;
  body += `<rect x="35" y="65" width="180" height="18" fill="#ffffff" stroke="#111" stroke-width="1"/>`;
  body += `<rect x="115" y="20" width="18" height="110" fill="#ffffff" stroke="#111" stroke-width="1"/>`;
  body += PT.text(125, 146, `${a}x+${b}`, { fs: 12 });
  body += PT.text(234, 75, `${c}x+${d}`, { fs: 12 });
  body += PT.text(124, 12, `x`, { fs: 11, italic: true });
  body += PT.text(23, 74, `x`, { fs: 11, italic: true });
  const figure = PT.svg(w, h, body);
  const { choices, answer } = makeChoices(corr, [
    `$${a * c}x^{2}+${a * d + b * c}x+${C}$`,
    `$${A}x^{2}+${B - 2}x+${C}$`,
    `$${A}x^{2}+${B}x+${C + 2}$`,
    `$${A - 1}x^{2}+${B}x+${C}$`
  ]);
  const solution = `길을 제외한 네 직사각형을 모으면 가로가 $(${a}x+${b})-x=${a - 1}x+${b}$, 세로가 $(${c}x+${d})-x=${c - 1}x+${d}$인 직사각형이므로 넓이는 $(${a - 1}x+${b})(${c - 1}x+${d})=${A}x^{2}+${B}x+${C}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_1_009":function() {
  const _l_res = (function() {
  const pairs = [[6, 2, 2, 4], [7, 2, 3, 6], [10, 3, 2, 4], [11, 3, 2, 4]];
  const [n, m, k1, k2] = pick(pairs);
  const den = n - m * m;
  // k1/(sqrt(n)+m) + k2/(sqrt(n)-m) = (k1(sqrt(n)-m)+k2(sqrt(n)+m))/den
  const p = pick([1, 2]), q = pick([1, 2]);
  const num1 = p * den, num2 = q * den;
  const a = (q - p) * m, b = p + q;
  const ans = a + b;
  const stem = `분모의 유리화를 이용하여 다음 식을 계산한 결과가 $a+b\\sqrt{${n}}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.\n$\\dfrac{${num1}}{\\sqrt{${n}}+${m}}+\\dfrac{${num2}}{\\sqrt{${n}}-${m}}$`;
  const solution = `$\\dfrac{${num1}(\\sqrt{${n}}-${m})}{${den}}+\\dfrac{${num2}(\\sqrt{${n}}+${m})}{${den}}=${p}(\\sqrt{${n}}-${m})+${q}(\\sqrt{${n}}+${m})=${a}+${b}\\sqrt{${n}}$이므로 $a=${a}$, $b=${b}$, $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_1_010":function() {
  const _l_res = (function() {
  const cands = [
    { n: 3, k: 1, a: 2, b: 1 },
    { n: 5, k: 2, a: 9, b: 4 },
    { n: 6, k: 2, a: 5, b: 2 },
    { n: 10, k: 3, a: 19, b: 6 }
  ];
  const c = pick(cands);
  const ansVal = c.a - c.b;
  const stem = `분모의 유리화를 이용하여 $\\dfrac{\\sqrt{${c.n}}-${c.k}}{\\sqrt{${c.n}}+${c.k}}$을 계산하면 $a-b\\sqrt{${c.n}}$일 때, 유리수 $a$, $b$에 대하여 $a-b$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 2}$`, `$${ansVal - 1}$`, `$${ansVal + 1}$`, `$${ansVal + 2}$`
  ]);
  const solution = `$\\dfrac{(\\sqrt{${c.n}}-${c.k})^{2}}{${c.n}-${c.k * c.k}}=${c.a}-${c.b === 1 ? '' : c.b}\\sqrt{${c.n}}$이므로 $a=${c.a}$, $b=${c.b}$, $a-b=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_1_011":function() {
  const _l_res = (function() {
  const m = randInt(2, 5), rad = m * m - 1, c = randInt(4, 12);
  const ans = c - (m * m - rad);
  const stem = `$x=\\dfrac{1}{${m}-\\sqrt{${rad}}}$일 때, $x^{2}-${2 * m}x+${c}$의 값을 구하시오.`;
  const solution = `$x=${m}+\\sqrt{${rad}}$에서 $(x-${m})^{2}=${rad}$이므로 $x^{2}-${2 * m}x=-1$이다. 따라서 $x^{2}-${2 * m}x+${c}=-1+${c}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_1_018":function() {
  const _l_res = (function() {
  const a = randInt(2, 6), r = pick([2, 3, 5, 6, 7]);
  const ansVal = 4 * a * a;
  const stem = `$x=${a}+\\sqrt{${r}}$, $y=${a}-\\sqrt{${r}}$일 때, $x^{2}+2xy+y^{2}$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${a * a}$`, `$${2 * a * a}$`, `$${4 * r}$`, `$${ansVal + 4}$`
  ]);
  const solution = `$x^{2}+2xy+y^{2}=(x+y)^{2}=(${2 * a})^{2}=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_1_019":function() {
  const _l_res = (function() {
  const s = randInt(5, 12), d = randInt(2, 8);
  const prod = s * d;
  const stem = `$a+b=${s}$, $a^{2}-b^{2}=${prod}$일 때, $a-b$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${d}$`, [
    `$${d - 1}$`, `$${d + 1}$`, `$${d + 2}$`, `$${d + 3}$`
  ]);
  const solution = `$a^{2}-b^{2}=(a+b)(a-b)=${s}(a-b)=${prod}$이므로 $a-b=${d}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_2_001":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 5), r = randInt(1, 4);
  const ab = p * q - 1;
  const corr = `$${p}a^{2}+${ab}ab-${q}b^{2}-${p * r}a+${r}b$`;
  const stem = `다항식 $(${p}a-b)(a+${q}b-${r})$를 전개한 식을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$${p}a^{2}+${ab + 2}ab-${q}b^{2}-${p * r}a+${r}b$`,
    `$${p}a^{2}+${ab}ab+${q}b^{2}-${p * r}a+${r}b$`,
    `$${p}a^{2}+${ab}ab-${q}b^{2}-${p * r}a-${r}b$`,
    `$${p}a^{2}+${ab}ab-${q}b^{2}+${p * r}a+${r}b$`
  ]);
  const solution = `$(${p}a-b)(a+${q}b-${r})=${p}a^{2}+${p * q}ab-${p * r}a-ab-${q}b^{2}+${r}b=${p}a^{2}+${ab}ab-${q}b^{2}-${p * r}a+${r}b$`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_2_002":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 6);
  const mid = 2 * p * q, a = p * p, b = q * q, ansVal = a + b;
  const stem = `상수 $a$, $b$에 대하여 $(${p}x+${q}y)^{2}=ax^{2}+${mid}xy+by^{2}$일 때, $a+b$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$-${ansVal}$`, `$${Math.abs(a - b)}$`, `$${p + q}$`, `$${ansVal + 2}$`
  ]);
  const solution = `$(${p}x+${q}y)^{2}=${a}x^{2}+${mid}xy+${b}y^{2}$이므로 $a=${a}$, $b=${b}$, $a+b=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_2_003":function() {
  const _l_res = (function() {
  const a = randInt(2, 6), b = randInt(2, 6);
  const A = a * a, B = b * b, M = 2 * a * b;
  const corr = `$-${A}x^{2}+${B}y^{2}$`;
  const stem = `$(${a}x+${b}y)(-${a}x+${b}y)$를 전개한 식을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$-${A}x^{2}-${B}y^{2}$`,
    `$${A}x^{2}-${B}y^{2}$`,
    `$${A}x^{2}+${M}xy+${B}y^{2}$`,
    `$${A}x^{2}-${M}xy+${B}y^{2}$`
  ]);
  const solution = `$(${b}y+${a}x)(${b}y-${a}x)=${B}y^{2}-${A}x^{2}=-${A}x^{2}+${B}y^{2}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_2_004":function() {
  const _l_res = (function() {
  const p = randInt(4, 9), A = -randInt(1, p - 1);
  const b = p + A, c = p * A;
  const bs = b === 1 ? '+x' : `+${b}x`;
  const stem = `다항식 $(x+${p})(x+A)$를 전개하면 $x^{2}${bs}${c}$일 때, 상수 $A$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${A}$`, [
    `$${A + 1}$`, `$${-A}$`, `$${A - 1}$`, `$${p}$`
  ]);
  const solution = `$${p}A=${c}$이므로 $A=${A}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_2_005":function() {
  const _l_res = (function() {
  const a = randInt(2, 6), b = randInt(1, 5), c = randInt(2, 5), d = randInt(1, 4);
  const coef = -a * d + b * c;
  const stem = `$(${a}x+${b})(${c}x-${d})$을 전개하였을 때, $x$의 계수를 고르시오.`;
  const { choices, answer } = makeChoices(`$${coef}$`, [
    `$${-coef}$`, `$${a * d + b * c}$`, `$${coef + 1}$`, `$${a * c}$`
  ]);
  const solution = `$x$항은 $(${a}x)\\times(-${d})+${b}\\times(${c}x)=${coef}x$이므로 계수는 $${coef}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_2_006":function() {
  const _l_res = (function() {
  const c1 = randInt(1, 3), c2 = randInt(2, 5), d1 = randInt(2, 4), d2 = randInt(1, 3);
  const p = 3, q = 2;
  const a = 3 * c1 * d1 - 2 * c2 * d2;
  const b = c2 * d1 - c1 * d2;
  const ansVal = b - a;
  const s1 = c1 === 1 ? '' : c1, s2 = d1 === 1 ? '' : d1, s3 = d2 === 1 ? '' : d2;
  const stem = `유리수 $a$, $b$에 대하여 $(${s1}\\sqrt{3}+${c2}\\sqrt{2})(${s2}\\sqrt{3}-${s3}\\sqrt{2})$를 계산하면 $a+b\\sqrt{6}$일 때, $b-a$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 2}$`, `$${ansVal - 1}$`, `$${ansVal + 1}$`, `$${ansVal + 2}$`
  ]);
  const solution = `전개하면 $${3 * c1 * d1}-${c1 * d2}\\sqrt{6}+${c2 * d1}\\sqrt{6}-${2 * c2 * d2}=${a}+${b}\\sqrt{6}$이므로 $a=${a}$, $b=${b}$, $b-a=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_2_007":function() {
  const _l_res = (function() {
  const base = pick([100, 200]), d = randInt(2, 7);
  const n = base - d, mid = 2 * base * d, sq = n * n;
  const stem = `다음은 $${n}^{2}$을 곱셈 공식을 이용하여 계산한 것이다. □ 안에 들어갈 수를 구하시오.\n$${n}^{2}=(${base}-${d})^{2}=${base}^{2}-□+${d * d}=${sq}$`;
  const solution = `$(${base}-${d})^{2}=${base}^{2}-2\\times ${base}\\times ${d}+${d}^{2}$이므로 □ 안의 수는 $${mid}$이다.`;
  return { stem, choices: [], answer: String(mid), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_2_008":function() {
  const _l_res = (function() {
  const k = randInt(2, 5), a = randInt(1, 3), b = randInt(1, 3);
  const A = k * k, B = k * (a - b), C = -a * b;
  const bs = B === 0 ? '' : (B > 0 ? `+${B}x` : `${B}x`);
  const corr = `$${A}x^{2}${bs}${C}$`;
  const stem = `다음 그림에서 색칠한 부분의 넓이를 나타낸 식을 고르시오.`;
  let body = `<rect x="35" y="25" width="130" height="130" fill="none" stroke="#111" stroke-width="1.4" stroke-dasharray="4,3"/>`;
  body += `<rect x="35" y="25" width="105" height="155" fill="#cbd5e1" fill-opacity="0.7" stroke="#111" stroke-width="1.5"/>`;
  body += PT.text(100, 15, `${k}x`, { fs: 12 });
  body += PT.text(152, 15, `${b}`, { fs: 12 });
  body += PT.text(20, 90, `${k}x`, { fs: 12 });
  body += PT.text(20, 168, `${a}`, { fs: 12 });
  const figure = PT.svg(210, 200, body);
  const { choices, answer } = makeChoices(corr, [
    `$${A}x^{2}+${k * (a + b)}x${C}$`,
    `$${A}x^{2}${B > 0 ? '-' + B + 'x' : '+' + (-B) + 'x'}+${-C}$`,
    `$${A}x^{2}${bs}+${-C}$`,
    `$${A}x^{2}${C}$`
  ]);
  const solution = `색칠한 직사각형의 가로 길이는 $${k}x-${b}$, 세로 길이는 $${k}x+${a}$이므로 넓이는 $(${k}x-${b})(${k}x+${a})=${A}x^{2}${bs}${C}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_2_009":function() {
  const _l_res = (function() {
  const m = randInt(2, 6), n = m * m + 1;
  const a = -m, b = -1, ans = a + b;
  const stem = `$\\dfrac{1}{${m}-\\sqrt{${n}}}$의 분모를 유리화한 결과가 $a+b\\sqrt{${n}}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  const solution = `$\\dfrac{${m}+\\sqrt{${n}}}{${m * m}-${n}}=-${m}-\\sqrt{${n}}$이므로 $a=-${m}$, $b=-1$, $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_2_010":function() {
  const _l_res = (function() {
  const pairs = [[5, 3, 4, 1, 15], [7, 5, 6, 1, 35], [6, 2, 2, 1, 3], [11, 7, 9, 2, 77]];
  const [p, q, a, b_num, rad] = pick(pairs);
  // (sqrt(p)-sqrt(q))/(sqrt(p)+sqrt(q)) = (p+q - 2sqrt(pq))/(p-q)
  const den = p - q, s = p + q;
  const g1 = gcd(s, den), g2 = gcd(2, den);
  const aa = s / g1, ad = den / g1;
  const bb = 2 / g2, bd = den / g2;
  // Choose pairs where den divides s and 2 -> p-q = 2 -> p=q+2, odd q: (3,1)->2, (5,3)->2, (7,5)->2, (9,7)->2, (11,9)->2
  const oddPairs = [[5, 3], [7, 5], [11, 9], [13, 11]];
  const [pp, qq] = pick(oddPairs);
  const A = (pp + qq) / 2, B = 1, R = pp * qq, ansVal = A + B;
  const stem = `분모의 유리화를 이용하여 $\\dfrac{\\sqrt{${pp}}-\\sqrt{${qq}}}{\\sqrt{${pp}}+\\sqrt{${qq}}}$를 계산하면 $a-b\\sqrt{${R}}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 2}$`, `$${ansVal - 1}$`, `$${ansVal + 1}$`, `$${ansVal + 2}$`
  ]);
  const solution = `$\\dfrac{(\\sqrt{${pp}}-\\sqrt{${qq}})^{2}}{${pp}-${qq}}=\\dfrac{${pp + qq}-2\\sqrt{${R}}}{2}=${A}-\\sqrt{${R}}$이므로 $a=${A}$, $b=1$, $a+b=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_2_011":function() {
  const _l_res = (function() {
  const m = randInt(2, 4), rad = m * m - 1;
  // x = (m - sqrt(rad))/(m + sqrt(rad)) = 2m^2 - 1 - 2m sqrt(rad)
  const A = 2 * m * m - 1, K = 2 * A, c = randInt(2, 9);
  const ansVal = c - 1;
  const stem = `$x=\\dfrac{${m}-\\sqrt{${rad}}}{${m}+\\sqrt{${rad}}}$일 때, $x^{2}-${K}x+${c}$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${-ansVal}$`, `$${ansVal - 2}$`, `$${ansVal + 1}$`, `$${c}$`
  ]);
  const solution = `$x=${A}-${2 * m}\\sqrt{${rad}}$에서 $(x-${A})^{2}=${4 * m * m * rad}$이므로 $x^{2}-${K}x=-1$이다. 따라서 $x^{2}-${K}x+${c}=-1+${c}=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_2_014":function() {
  const _l_res = (function() {
  const b = randInt(2, 8), c = randInt(2, 7);
  const prod = b * c, a = b + c, ansVal = a - b;
  const stem = `$x^{2}-ax+${prod}=(x-b)(x-${c})$일 때, 상수 $a$, $b$에 대하여 $a-b$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${-ansVal}$`, `$${b - a}$`, `$${b}$`, `$${a + b}$`
  ]);
  const solution = `$${c}b=${prod}$에서 $b=${b}$, $a=${b}+${c}=${a}$이므로 $a-b=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_2_019":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), r = pick([2, 3, 5, 7]);
  const k = -4 * a;
  const stem = `$x=${a}-\\sqrt{${r}}$, $y=${a}+\\sqrt{${r}}$이고 $x^{2}-y^{2}=k\\sqrt{${r}}$일 때, 유리수 $k$의 값을 구하시오.`;
  const solution = `$x^{2}-y^{2}=(x+y)(x-y)=${2 * a}\\times(-2\\sqrt{${r}})=${k}\\sqrt{${r}}$이므로 $k=${k}$이다.`;
  return { stem, choices: [], answer: String(k), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_2_020":function() {
  const _l_res = (function() {
  const a = randInt(20, 40) + 0.5;
  const d = randInt(2, 5);
  const b = a - d;
  const ans = Math.round((a + b) * (a - b));
  const stem = `다음 그림과 같이 한 변의 길이가 $${a}\\,\\mathrm{m}$인 정사각형 모양의 땅에 폭이 일정한 길을 만들고, 길이 아닌 부분에는 꽃밭을 가꾸려고 한다. 꽃밭은 한 변의 길이가 $${b}\\,\\mathrm{m}$인 정사각형 모양일 때, 꽃밭을 제외한 길의 넓이는 몇 $\\mathrm{m}^{2}$인지 구하시오. (단, 단위는 제외하고 숫자만 쓰시오.)`;
  let body = `<rect x="40" y="20" width="140" height="140" fill="#cbd5e1" stroke="#111" stroke-width="1.5"/>`;
  body += `<rect x="40" y="20" width="56" height="56" fill="#bbf7d0" stroke="#111" stroke-width="1"/>`;
  body += `<rect x="124" y="20" width="56" height="56" fill="#bbf7d0" stroke="#111" stroke-width="1"/>`;
  body += `<rect x="40" y="104" width="56" height="56" fill="#bbf7d0" stroke="#111" stroke-width="1"/>`;
  body += `<rect x="124" y="104" width="56" height="56" fill="#bbf7d0" stroke="#111" stroke-width="1"/>`;
  body += PT.text(110, 174, `${a} m`, { fs: 12 });
  body += `<rect x="215" y="34" width="112" height="112" fill="#bbf7d0" stroke="#111" stroke-width="1.4"/>`;
  body += PT.text(271, 160, `${b} m`, { fs: 12 });
  const figure = PT.svg(360, 195, body);
  const solution = `길의 넓이는 $${a}^{2}-${b}^{2}=(${a}+${b})(${a}-${b})=${a + b}\\times ${d}=${ans}\\,\\mathrm{m}^{2}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_3_001":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), b = randInt(2, 5), c = randInt(2, 5), d = randInt(1, 4), e = randInt(2, 6);
  const coef = -a * d + b * c;
  const stem = `$(${a}a+${b}b)(${c}a-${d === 1 ? '' : d}b-${e})$를 전개하였을 때, $ab$의 계수를 고르시오.`;
  const { choices, answer } = makeChoices(`$${coef}$`, [
    `$${a * d + b * c}$`, `$${-coef}$`, `$${b * c}$`, `$${a * c}$`
  ]);
  const solution = `$ab$항은 $(${a}a)\\times(-${d === 1 ? '' : d}b)+(${b}b)\\times(${c}a)=${coef}ab$이므로 계수는 $${coef}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_3_002":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 6);
  const a = -q, b = q * q, mid = 2 * p * q, ansVal = a + b;
  const stem = `상수 $a$, $b$에 대하여 $(${p}x+a)^{2}=${p * p}x^{2}-${mid}x+b$일 때, $a+b$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${-ansVal}$`, `$${b - a}$`, `$${a - b}$`, `$${ansVal + 4}$`
  ]);
  const solution = `$2\\cdot ${p}a=-${mid}$에서 $a=-${q}$, $b=a^{2}=${b}$이므로 $a+b=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_3_003":function() {
  const _l_res = (function() {
  const a = randInt(2, 9), k = randInt(2, 5);
  const stem = `$(a-${k}x)(a+${k}x)=-${k * k}x^{2}+${a * a}$일 때, 양수 $a$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${a}$`, [
    `$${a * a}$`, `$${k}$`, `$${a + 1}$`, `$${a - 1}$`
  ]);
  const solution = `$a^{2}-${k * k}x^{2}=-${k * k}x^{2}+${a * a}$에서 $a^{2}=${a * a}$이고 $a>0$이므로 $a=${a}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_3_004":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), a = randInt(p + 1, p + 6);
  const xCoef = p - a;
  const q = randInt(2, 6), b = -randInt(2, 7), c = -b * q;
  const ans = a + b;
  const stem = `다항식 $(x+${p})(x-a)$를 전개하면 $x$의 계수가 $${xCoef}$이고, 다항식 $(x+b)(x-${q})$를 전개하면 상수항이 $${c}$이다. 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  const solution = `$${p}-a=${xCoef}$에서 $a=${a}$, $-${q}b=${c}$에서 $b=${b}$이므로 $a+b=${a}+(${b})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_3_005":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 5), r = randInt(1, 4);
  const A = r - p * q;
  const stem = `다항식 $(x-${p}y)(${q}x+${r}y)$를 전개하면 $${q}x^{2}+Axy-${p * r}y^{2}$일 때, 상수 $A$의 값을 구하시오.`;
  const solution = `$(x-${p}y)(${q}x+${r}y)=${q}x^{2}+(${r}-${p * q})xy-${p * r}y^{2}$이므로 $A=${A}$이다.`;
  return { stem, choices: [], answer: String(A), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_3_006":function() {
  const _l_res = (function() {
  const a = randInt(2, 6), b = randInt(a + 2, 9);
  const n1 = 100 - a, n2 = 100 - b;
  const corr = `$(x+a)(x+b)=x^{2}+(a+b)x+ab$`;
  const stem = `$${n1}\\times ${n2}$을 계산할 때, 다음 중 가장 편리한 곱셈 공식을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$(a+b)^{2}=a^{2}+2ab+b^{2}$`,
    `$(a-b)^{2}=a^{2}-2ab+b^{2}$`,
    `$(a+b)(a-b)=a^{2}-b^{2}$`,
    `$(ax+b)(cx+d)=acx^{2}+(ad+bc)x+bd$`
  ]);
  const solution = `$${n1}\\times ${n2}=(100-${a})(100-${b})$이므로 $(x+a)(x+b)=x^{2}+(a+b)x+ab$를 이용하는 것이 가장 편리하다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_3_007":function() {
  const _l_res = (function() {
  const k = randInt(2, 5), kk = k * k;
  const corr = `$a^{2}-${kk}b^{2}$`;
  const stem = `다음 그림에서 색칠한 부분의 넓이를 $a$, $b$에 대한 식으로 나타내어 전개한 것을 고르시오.`;
  let body = `<rect x="40" y="20" width="120" height="120" fill="#cbd5e1" stroke="#111" stroke-width="1.5"/>`;
  body += `<rect x="115" y="20" width="45" height="45" fill="#ffffff" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(100, 154, `a`, { fs: 13, italic: true });
  body += PT.text(26, 80, `a`, { fs: 13, italic: true });
  body += PT.text(138, 12, `${k}b`, { fs: 12 });
  body += PT.text(174, 42, `${k}b`, { fs: 12 });
  const figure = PT.svg(210, 175, body);
  const { choices, answer } = makeChoices(corr, [
    `$a^{2}+${kk}b^{2}$`,
    `$a^{2}-${2 * k}ab+${kk}b^{2}$`,
    `$a^{2}+${2 * k}ab-${kk}b^{2}$`,
    `$a^{2}-${k}b^{2}$`
  ]);
  const solution = `큰 정사각형의 넓이에서 작은 정사각형의 넓이를 빼면 $a^{2}-(${k}b)^{2}=a^{2}-${kk}b^{2}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_3_008":function() {
  const _l_res = (function() {
  const p = randInt(1, 3), q = p + randInt(1, 3), r = q + randInt(1, 3);
  // L-shape: left rect x by (x+p), right rect (x+q) by (x+r)
  // Area = x(x+p) + (x+q)(x+r) = 2x^2 + (p+q+r)x + q*r
  const B = p + q + r, C = q * r;
  const corr = `$2x^{2}+${B}x+${C}$`;
  const stem = `다음 그림과 같은 도형의 넓이를 고르시오.`;
  let body = `<polygon points="35,70 95,70 95,25 175,25 175,140 35,140" fill="#cbd5e1" stroke="#111" stroke-width="1.5"/>`;
  body += PT.text(65, 58, `x`, { fs: 12, italic: true });
  body += PT.text(20, 105, `x+${p}`, { fs: 12 });
  body += PT.text(135, 14, `x+${q}`, { fs: 12 });
  body += PT.text(196, 82, `x+${r}`, { fs: 12 });
  const figure = PT.svg(230, 165, body);
  const { choices, answer } = makeChoices(corr, [
    `$2x^{2}-${B}x+${C}$`,
    `$2x^{2}-${B}x-${C}$`,
    `$-2x^{2}+${B}x+${C}$`,
    `$2x^{2}+${B + 2}x+${C}$`
  ]);
  const solution = `도형을 두 직사각형으로 나누어 더하면 $x(x+${p})+(x+${q})(x+${r})=2x^{2}+${B}x+${C}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_3_009":function() {
  const _l_res = (function() {
  const m = randInt(2, 5), rad = m * m + 1;
  // x = 1/(sqrt(rad)+m) = sqrt(rad)-m, y = 1/(sqrt(rad)-m) = sqrt(rad)+m => x-y = -2m
  const ansVal = -2 * m;
  const stem = `$x=\\dfrac{1}{\\sqrt{${rad}}+${m}}$, $y=\\dfrac{1}{\\sqrt{${rad}}-${m}}$일 때, $x-y$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${-ansVal}$`, `$${-m}$`, `$\\sqrt{${rad}}$`, `$2\\sqrt{${rad}}$`
  ]);
  const solution = `$x=\\sqrt{${rad}}-${m}$, $y=\\sqrt{${rad}}+${m}$이므로 $x-y=-${2 * m}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_3_010":function() {
  const _l_res = (function() {
  const cands = [
    { r: 7, m: 1, n: 3 }, // (sqrt(7)-1)/6 + (3-sqrt(7))/2? let's use k/(m+sqrt(r)) + k/(sqrt(r)+n)
    { r: 5, m: 1, n: 3 },
    { r: 6, m: 2, n: 4 },
    { r: 10, m: 2, n: 4 }
  ];
  // Use r=7, m=1, n=3 -> den1=6, den2=2, lcm=6
  // Or general: den1 = r - m^2 > 0, den2 = n^2 - r > 0, K = lcm(den1, den2)
  const sets = [
    { r: 7, m: 1, n: 3 },
    { r: 5, m: 1, n: 3 },
    { r: 6, m: 2, n: 3 },
    { r: 11, m: 2, n: 4 }
  ];
  const s = pick(sets);
  const d1 = s.r - s.m * s.m, d2 = s.n * s.n - s.r;
  const K = lcm(d1, d2);
  const c1 = K / d1, c2 = K / d2;
  const a = -c1 * s.m + c2 * s.n;
  const b = c1 - c2;
  const ans = a + b;
  const stem = `유리수 $a$, $b$에 대하여 $\\dfrac{${K}}{${s.m}+\\sqrt{${s.r}}}+\\dfrac{${K}}{\\sqrt{${s.r}}+${s.n}}$을 계산하면 $a+b\\sqrt{${s.r}}$일 때, $a+b$의 값을 구하시오.`;
  const solution = `분모를 유리화하면 $${c1}(\\sqrt{${s.r}}-${s.m})+${c2}(${s.n}-\\sqrt{${s.r}})=${a}+${b}\\sqrt{${s.r}}$이므로 $a=${a}$, $b=${b}$, $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_3_011":function() {
  const _l_res = (function() {
  const m = randInt(2, 5), rad = m * m + 1, c = randInt(2, 9);
  // x = 1/(m + sqrt(m^2+1)) = sqrt(m^2+1) - m => (x+m)^2 = m^2+1 => x^2 + 2mx = 1
  const ans = 1 + c;
  const stem = `$x=\\dfrac{1}{${m}+\\sqrt{${rad}}}$일 때, $x^{2}+${2 * m}x+${c}$의 값을 구하시오.`;
  const solution = `$x=\\sqrt{${rad}}-${m}$에서 $(x+${m})^{2}=${rad}$이므로 $x^{2}+${2 * m}x=1$이다. 따라서 $x^{2}+${2 * m}x+${c}=1+${c}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_3_015":function() {
  const _l_res = (function() {
  const A = randInt(2, 6), B = randInt(3, 9);
  if (A === B) { }
  const BB = A === B ? B + 1 : B;
  const ansVal = BB - A;
  const stem = `$${A * A}x^{2}-${BB * BB}=(Ax-B)(Ax+B)$일 때, 자연수 $A$, $B$에 대하여 $B-A$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${-ansVal}$`, `$${A}$`, `$${BB}$`, `$${A + BB}$`
  ]);
  const solution = `$${A * A}x^{2}-${BB * BB}=(${A}x-${BB})(${A}x+${BB})$이므로 $A=${A}$, $B=${BB}$, $B-A=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_3_018":function() {
  const _l_res = (function() {
  const a = randInt(2, 6), c = randInt(2, 4), r = pick([2, 3, 5]);
  const s = c + 1, ans = s * s * r;
  const stem = `$x=${a}+\\sqrt{${r}}$, $y=${c}\\sqrt{${r}}-${a}$일 때, $x^{2}+2xy+y^{2}$의 값을 구하시오.`;
  const solution = `$x^{2}+2xy+y^{2}=(x+y)^{2}=(${s}\\sqrt{${r}})^{2}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3a_u2_1_3_019":function() {
  const _l_res = (function() {
  const pairs = [[6, 2, 3], [10, 2, 5], [15, 3, 5], [14, 2, 7]];
  const [p, q, r] = pick(pairs);
  // x = sqrt(p)-sqrt(q), y = sqrt(p)+sqrt(q) => x^2-y^2 = -4 sqrt(pq)
  const c = Math.round(Math.sqrt((p * q) / r));
  const k = -4 * c;
  const stem = `$x=\\sqrt{${p}}-\\sqrt{${q}}$, $y=\\sqrt{${p}}+\\sqrt{${q}}$이고 $x^{2}-y^{2}=k\\sqrt{${r}}$일 때, 유리수 $k$의 값을 구하시오.`;
  const solution = `$x^{2}-y^{2}=(x+y)(x-y)=2\\sqrt{${p}}\\times(-2\\sqrt{${q}})=-4\\sqrt{${p * q}}=${k}\\sqrt{${r}}$이므로 $k=${k}$이다.`;
  return { stem, choices: [], answer: String(k), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_1_001":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), k = randInt(2, 4), a = -k;
  const q = randInt(1, 5);
  // (x - ay + q)(px - 1) -> xy coef is -p*a, x^2 coef is p -> -p*a = k*p => a = -k
  const stem = `$(x-ay+${q})(${p}x-1)$의 전개식에서 $xy$의 계수가 $x^{2}$의 계수의 $${k}$배일 때, 상수 $a$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${a}$`, [
    `$${k}$`, `$${k + 1}$`, `$${a - 1}$`, `$${-2 * k}$`
  ]);
  const solution = `$xy$의 계수는 $-${p}a$, $x^{2}$의 계수는 $${p}$이므로 $-${p}a=${k}\\times ${p}$에서 $a=${a}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_1_002":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(1, 4);
  const qs = q === 1 ? 'b' : `${q}b`;
  const corr = `$(-${p}a-${qs})^{2}$`;
  const stem = `다음 중 $(${p}a+${qs})^{2}$과 같은 것을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$(${p}a-${qs})^{2}$`,
    `$-(${p}a-${qs})^{2}$`,
    `$(-${p}a+${qs})^{2}$`,
    `$${p * p}a^{2}+${q * q}b^{2}$`
  ]);
  const solution = `$(-${p}a-${qs})^{2}=\\{-(${p}a+${qs})\\}^{2}=(${p}a+${qs})^{2}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_1_003":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(2, 4), r = randInt(2, 5);
  // (a+b)(pa-b) - 2(a-b)(qa+rb) = (p-2q)a^2 + (p-1-2r+2q)ab + (-1+2r)b^2
  const A = p - 2 * q, B = (p - 1) - 2 * (r - q), C = -1 + 2 * r;
  const ans = A + B + C;
  const stem = `상수 $A$, $B$, $C$에 대하여 $(a+b)(${p}a-b)-2(a-b)(${q}a+${r}b)=Aa^{2}+Bab+Cb^{2}$일 때, $A+B+C$의 값을 구하시오.`;
  const solution = `좌변을 전개하면 $${A}a^{2}+(${B})ab+${C}b^{2}$이므로 $A=${A}$, $B=${B}$, $C=${C}$, $A+B+C=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_1_004":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), b = randInt(a + 2, 9);
  const corr = `$(x-${a})(x+${b})=x^{2}+${b - a}x-${a * b}$`;
  const stem = `다음 중 옳은 것을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$(${a}x-${b}y)^{2}=${a * a}x^{2}-${b * b}y^{2}$`,
    `$\\left(-\\dfrac{1}{2}a-b\\right)^{2}=\\dfrac{1}{4}a^{2}-ab+b^{2}$`,
    `$(-a+${b})(${b}+a)=a^{2}-${b * b}$`,
    `$(5-2x)(3x-2)=-6x^{2}+19x+10$`
  ]);
  const solution = `$(x-${a})(x+${b})=x^{2}+(${b}-${a})x-${a * b}=x^{2}+${b - a}x-${a * b}$이 옳다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_1_005":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), b = randInt(2, 4), q = randInt(3, 6), a = -randInt(2, 5);
  const A = p * b, B = p * q + a * b, c = a * q;
  const ans = a + b + c;
  const stem = `세 정수 $a$, $b$, $c$에 대하여 $(${p}x+a)(bx+${q})$를 전개하면 $${A}x^{2}+(${B})x+c$라고 할 때, $a+b+c$의 값을 구하시오.`;
  const solution = `$${p}b=${A}$에서 $b=${b}$, $${p * q}+${b}a=${B}$에서 $a=${a}$, $c=${a}\\times ${q}=${c}$이므로 $a+b+c=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_1_006":function() {
  const _l_res = (function() {
  const n = randInt(2015, 2035), d = randInt(2, 5);
  const stem = `$${n - d}\\times ${n + d}+${d * d}$가 어떤 자연수의 제곱일 때, 어떤 자연수를 구하시오.`;
  const solution = `$${n - d}\\times ${n + d}+${d * d}=(${n}-${d})(${n}+${d})+${d}^{2}=${n}^{2}$이므로 구하는 자연수는 $${n}$이다.`;
  return { stem, choices: [], answer: String(n), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_1_007":function() {
  const _l_res = (function() {
  const cands = [
    { r: 3, k: 1, ans: '-2\\sqrt{3}' },
    { r: 5, k: 2, ans: '-4\\sqrt{5}' },
    { r: 6, k: 2, ans: '-2\\sqrt{6}' },
    { r: 10, k: 3, ans: '-6\\sqrt{10}' }
  ];
  const c = pick(cands);
  const den = c.r - c.k * c.k;
  const ansStr = `$${c.ans}$`;
  const stem = `$x=\\dfrac{\\sqrt{${c.r}}-${c.k}}{\\sqrt{${c.r}}+${c.k}}$일 때, $x-\\dfrac{1}{x}$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(ansStr, [
    `$${c.ans.replace('-', '')}$`, `$-${2 * c.k}$`, `$${2 * c.k}$`, `$0$`
  ]);
  const solution = `$x=\\dfrac{(\\sqrt{${c.r}}-${c.k})^{2}}{${den}}$, $\\dfrac{1}{x}=\\dfrac{(\\sqrt{${c.r}}+${c.k})^{2}}{${den}}$이므로 $x-\\dfrac{1}{x}=\\dfrac{-4\\cdot ${c.k}\\sqrt{${c.r}}}{${den}}=${c.ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_1_008":function() {
  const _l_res = (function() {
  const s = randInt(3, 8), ab = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5]);
  const sq = s * s - 2 * ab;
  const stem = `$a+b=${s}$, $a^{2}+b^{2}=${sq}$일 때, $ab$의 값을 구하시오.`;
  const solution = `$a^{2}+b^{2}=(a+b)^{2}-2ab$에서 $${sq}=${s * s}-2ab$이므로 $ab=${ab}$이다.`;
  return { stem, choices: [], answer: String(ab), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_1_012":function() {
  const _l_res = (function() {
  const a = randInt(2, 6), b = randInt(3, 9);
  const ansVal = a + b;
  const stem = `$${a * a}x^{2}-${b * b}=(ax+b)(ax-b)$일 때, 자연수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 2}$`, `$${ansVal - 1}$`, `$${ansVal + 1}$`, `$${ansVal + 3}$`
  ]);
  const solution = `$${a * a}x^{2}-${b * b}=(${a}x+${b})(${a}x-${b})$이므로 $a=${a}$, $b=${b}$, $a+b=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_1_013":function() {
  const _l_res = (function() {
  const N = pick([12, 18, 20, 24, 30]);
  const possible = new Set();
  for (let i = 1; i <= N; i++) {
    if (N % i === 0) {
      possible.add(i - N / i);
      possible.add(N / i - i);
    }
  }
  const cand = Array.from(possible).filter(v => v !== 0);
  const picked = shuffle(cand).slice(0, 4);
  let wrong = 1;
  while (possible.has(wrong) || picked.includes(wrong)) wrong++;
  const stem = `두 정수 $a$, $b$에 대하여 $x^{2}+Ax-${N}=(x+a)(x+b)$일 때, 다음 중 상수 $A$의 값이 될 수 없는 것을 고르시오.`;
  const { choices, answer } = makeChoices(`$${wrong}$`, picked.map(v => `$${v}$`));
  const solution = `$ab=-${N}$인 두 정수 $a$, $b$의 합 $A=a+b$가 될 수 없는 값은 $${wrong}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_1_014":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(2, 5), a = randInt(2, 4), b = -randInt(1, 4);
  // (px-q)(ax+b) = pa x^2 + (pb - qa)x - qb
  const A = p * a, B = p * b - q * a, C = -q * b, ans = a + b;
  const bs = B >= 0 ? `+${B}x` : `${B}x`;
  const cs = C >= 0 ? `+${C}` : `${C}`;
  const stem = `다음 그림과 같이 가로의 길이가 $${p}x-${q}$인 직사각형 모양의 액자가 있다. 이 액자의 넓이가 $${A}x^{2}${bs}${cs}$이고 세로의 길이가 $ax+b$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  let body = `<rect x="40" y="25" width="160" height="100" fill="#f8fafc" stroke="#111" stroke-width="1.6"/>`;
  body += `<rect x="52" y="37" width="136" height="76" fill="#e2e8f0" stroke="#111" stroke-width="1"/>`;
  body += PT.text(120, 142, `${p}x-${q}`, { fs: 13 });
  const figure = PT.svg(240, 165, body);
  const solution = `$(${p}x-${q})(ax+b)=${A}x^{2}${bs}${cs}$에서 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_1_016":function() {
  const _l_res = (function() {
  // (ax+b)(x+c) = a x^2 + (ac+b)x + bc
  const a = randInt(1, 3), b = randInt(1, 3), c = randInt(1, 3);
  const n2 = a, n1 = a * c + b, n0 = b * c;
  const total = n2 + n1 + n0;
  const perim = 2 * (a + 1), constP = 2 * (b + c);
  const corr = `$${perim}x+${constP}$`;
  const stem = `다음 그림과 같이 넓이가 $x^{2}$, $x$, $1$인 대수 막대 $${total}$개를 빈틈없이 겹치지 않게 이어 붙여 하나의 큰 직사각형을 만들려고 한다. 이 큰 직사각형의 둘레의 길이를 고르시오.`;
  let body = '';
  let cx = 15;
  for (let i = 0; i < n2; i++) {
    body += `<rect x="${cx}" y="20" width="36" height="36" fill="#93c5fd" stroke="#111" stroke-width="1.2"/>`;
    body += PT.text(cx + 18, 38, 'x²', { fs: 11 });
    cx += 42;
  }
  for (let i = 0; i < Math.min(n1, 5); i++) {
    body += `<rect x="${cx}" y="20" width="14" height="36" fill="#fde68a" stroke="#111" stroke-width="1.2"/>`;
    body += PT.text(cx + 7, 38, 'x', { fs: 10 });
    cx += 18;
  }
  body += PT.text(15, 72, `x²: ${n2}개, x: ${n1}개, 1: ${n0}개`, { fs: 11, anchor: 'start' });
  const figure = PT.svg(Math.max(260, cx + 20), 90, body);
  const { choices, answer } = makeChoices(corr, [
    `$${a + 1}x+${b + c}$`,
    `$${perim}x+${constP - 2}$`,
    `$${perim}x+${constP + 2}$`,
    `$${perim + 2}x+${constP}$`
  ]);
  const solution = `넓이의 합은 $${n2 === 1 ? '' : n2}x^{2}+${n1}x+${n0}=(${a === 1 ? '' : a}x+${b})(x+${c})$이므로 둘레는 $2\\{(${a === 1 ? '' : a}x+${b})+(x+${c})\\}=${perim}x+${constP}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_2_001":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), A = randInt(3, 9);
  const B = 2 * p * A, ans = B - A;
  const stem = `$(${p}x+A)^{2}=${p * p}x^{2}+Bx+${A * A}$일 때, 양수 $A$, $B$에 대하여 $B-A$의 값을 구하시오.`;
  const solution = `$A^{2}=${A * A}$($A>0$)에서 $A=${A}$, $B=2\\cdot ${p}\\cdot ${A}=${B}$이므로 $B-A=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_2_002":function() {
  const _l_res = (function() {
  const p = randInt(2, 6), q = randInt(3, 8);
  const A = 1, B = p + q, C = p * q, ans = A + B + C;
  const stem = `다음 그림과 같이 한 변의 길이가 $a$인 정사각형의 가로의 길이를 $${p}$만큼, 세로의 길이를 $${q}$만큼 늘여서 만든 직사각형이 있다. 이 직사각형의 넓이의 전개식에서 이차항의 계수를 $A$, 일차항의 계수를 $B$, 상수항을 $C$라고 할 때, $A+B+C$의 값을 구하시오.`;
  let body = `<rect x="40" y="25" width="90" height="90" fill="#e2e8f0" stroke="#111" stroke-width="1.3"/>`;
  body += `<rect x="40" y="25" width="130" height="125" fill="none" stroke="#111" stroke-width="1.5" stroke-dasharray="4,3"/>`;
  body += PT.text(85, 15, `a`, { fs: 12, italic: true });
  body += PT.text(150, 15, `${p}`, { fs: 12 });
  body += PT.text(24, 70, `a`, { fs: 12, italic: true });
  body += PT.text(24, 132, `${q}`, { fs: 12 });
  const figure = PT.svg(210, 175, body);
  const solution = `넓이는 $(a+${p})(a+${q})=a^{2}+${B}a+${C}$이므로 $A=1$, $B=${B}$, $C=${C}$, $A+B+C=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_2_003":function() {
  const _l_res = (function() {
  const a = randInt(2, 4), b = randInt(2, 5);
  const corr = `$(${a}x-y)(3x+${b}y)=${3 * a}x^{2}+${a * b - 3}xy-${b}y^{2}$`;
  const stem = `다음 중 옳은 것을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$(${a}x-${b}y)^{2}=${a * a}x^{2}-${b * b}y^{2}$`,
    `$(x+1)(x-${b})=x^{2}-${b}$`,
    `$(-x-y)^{2}=x^{2}-2xy+y^{2}$`,
    `$(-x-${a})(-x+${a})=-x^{2}-${a * a}$`
  ]);
  const solution = `$(${a}x-y)(3x+${b}y)=${3 * a}x^{2}+(${a * b}-3)xy-${b}y^{2}$이 옳다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_2_004":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), p = randInt(3, 6), q = randInt(2, 5), b = randInt(2, 6);
  // (ax - q)(px + b) = c x^2 + (ab - pq)x - qb
  const c = a * p, mid = a * b - p * q, E = q * b, ansVal = a + b + c;
  const ms = mid >= 0 ? `+${mid}x` : `${mid}x`;
  const stem = `$(ax-${q})(${p}x+b)$를 전개한 식이 $cx^{2}${ms}-${E}$일 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 4}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${ansVal + 4}$`
  ]);
  const solution = `$-${q}b=-${E}$에서 $b=${b}$, $${b}a-${p * q}=${mid}$에서 $a=${a}$, $c=${a}\\times ${p}=${c}$이므로 $a+b+c=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_2_005":function() {
  const _l_res = (function() {
  const x = randInt(110, 150), p = randInt(2, 4), q = randInt(3, 6);
  // (x - p)(x + q) - x^2 = (q-p)x - pq
  const ans = (x - p) * (x + q) - x * x;
  const stem = `곱셈 공식을 이용하여 $${x - p}\\times ${x + q}-${x}^{2}$을 계산한 값을 구하시오.`;
  const solution = `$x=${x}$로 놓으면 $(x-${p})(x+${q})-x^{2}=${q - p}x-${p * q}=${(q - p) * x}-${p * q}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_2_007":function() {
  const _l_res = (function() {
  const m = randInt(2, 5), rad = m * m + 1, k = randInt(2, 5);
  // x = sqrt(rad)+m, y = sqrt(rad)-m => x-y = 2m, xy = 1
  // x^2 - k xy + y^2 = (x-y)^2 + (2-k)xy = 4m^2 + 2 - k
  const ansVal = 4 * m * m + 2 - k;
  const stem = `$x=\\sqrt{${rad}}+${m}$, $y=\\sqrt{${rad}}-${m}$일 때, $x^{2}-${k}xy+y^{2}$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${4 * m * m}$`, `$${ansVal - 4}$`, `$${ansVal + 4}$`, `$4\\sqrt{${rad}}$`
  ]);
  const solution = `$x-y=${2 * m}$, $xy=1$이므로 $x^{2}-${k}xy+y^{2}=(x-y)^{2}-${k - 2}xy=${4 * m * m}-${k - 2}=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_2_010":function() {
  const _l_res = (function() {
  const a = randInt(3, 9);
  const corr = `$\\pm ${2 * a}$, $\\pm ${a}$`;
  const stem = `$x^{2}+\\square x+${a * a}=(x+\\square)^{2}$에서 $\\square$ 안에 알맞은 수를 차례로 나열한 것을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$${a}$, $${a}$`,
    `$-${a}$, $-${a}$`,
    `$${a}$, $${2 * a}$`,
    `$\\pm ${a}$, $\\pm ${a}$`
  ]);
  const solution = `$(x\\pm ${a})^{2}=x^{2}\\pm ${2 * a}x+${a * a}$이므로 차례로 $\\pm ${2 * a}$, $\\pm ${a}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_2_016":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(3, 6), r = randInt(2, q - 1);
  // (px+q)^2 - r^2 = (px+q-r)(px+q+r)
  const wAns = q + r, h = q - r;
  const corr = `$${p}x+${wAns}$`;
  const stem = `다음 그림에서 두 도형 (가), (나)의 넓이가 서로 같을 때, 도형 (나)의 가로의 길이를 고르시오.`;
  let body = `<rect x="20" y="20" width="90" height="90" fill="#cbd5e1" stroke="#111" stroke-width="1.4"/>`;
  body += `<rect x="80" y="20" width="30" height="30" fill="#ffffff" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(65, 124, `${p}x+${q}`, { fs: 12 });
  body += PT.text(95, 12, `${r}`, { fs: 11 });
  body += PT.text(55, 65, `(가)`, { fs: 12 });
  body += `<rect x="145" y="40" width="110" height="60" fill="#cbd5e1" stroke="#111" stroke-width="1.4"/>`;
  body += PT.text(200, 70, `(나)`, { fs: 12 });
  body += PT.text(275, 70, `${p}x+${h}`, { fs: 12 });
  const figure = PT.svg(310, 145, body);
  const { choices, answer } = makeChoices(corr, [
    `$${p}x+${wAns - 2}$`,
    `$${p}x+${wAns + 2}$`,
    `$${p}x+${wAns + 4}$`,
    `$${p}x-${wAns}$`
  ]);
  const solution = `(가)의 넓이는 $(${p}x+${q})^{2}-${r}^{2}=(${p}x+${h})(${p}x+${wAns})$이므로 (나)의 가로의 길이는 $${p}x+${wAns}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_2_017":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(1, 3), r = randInt(2, 5), d = randInt(1, 3);
  // height = pa+q, half-sum of bases = a+r, bases: a+(r-d), a+(r+d)
  const A = p, B = p * r + q, C = q * r, ans = p + q;
  const b1 = r - d === 0 ? 'a' : (r - d > 0 ? `a+${r - d}` : `a${r - d}`);
  const b2 = `a+${r + d}`;
  const stem = `다음 그림과 같은 사다리꼴의 넓이가 $${A}a^{2}+${B}a+${C}$이고 이 사다리꼴의 높이가 $pa+q$일 때, 상수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`;
  let body = `<polygon points="60,30 140,30 175,110 25,110" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/>`;
  body += PT.text(100, 18, b1, { fs: 12 });
  body += PT.text(100, 125, b2, { fs: 12 });
  const figure = PT.svg(200, 145, body);
  const solution = `$(${b1}+${b2})\\div 2=a+${r}$이고 넓이 $${A}a^{2}+${B}a+${C}=(a+${r})(${p}a+${q})$이므로 높이는 $${p}a+${q}$이다. 따라서 $p+q=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_2_019":function() {
  const _l_res = (function() {
  const n = pick([200, 300, 400, 500]), k = pick([99, 98, 101]);
  // (n^2 - 1)/(n - 1) * k + (n + 1) = (n + 1)(k + 1)
  const ans = (n + 1) * (k + 1);
  const stem = `$\\dfrac{${n}^{2}-1}{${n - 1}}\\times ${k}+${n + 1}$을 계산한 값을 구하시오.`;
  const solution = `$\\dfrac{(${n}+1)(${n}-1)}{${n - 1}}\\times ${k}+${n + 1}=(${n}+1)(${k}+1)=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_3_001":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(3, 6);
  // max xy coef: (x + py)(qx - 2y) -> pq - 2
  const c1 = `$(3x-2y)^{2}$`; // -12
  const c2 = `$(2x+3y)(2x-3y)$`; // 0
  const c3 = `$(x-2y)(x+6y)$`; // 4
  const c4 = `$(4x-y)(3x-5y)$`; // -23
  const corr = `$(x+${p}y)(${q}x-2y)$`; // pq - 2 >= 4
  const { choices, answer } = makeChoices(corr, [c1, c2, c3, c4]);
  const solution = `각 식의 $xy$의 계수는 차례로 $-12$, $0$, $4$, $-23$, $${p * q - 2}$(단, 선택지 순서 무관) 중 가장 큰 것은 $${p * q - 2}$인 $(x+${p}y)(${q}x-2y)$이다.`;
  return { stem: "다음 중 전개하였을 때, $xy$의 계수가 가장 큰 식을 고르시오.", choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_3_002":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(1, 3), r = randInt(2, 5);
  // edges: x+p, 2x-q, 2x+r
  const e1a = 1, e1b = p, e2a = 2, e2b = -q, e3a = 2, e3b = r;
  const a = 2 * (e1a * e2a + e2a * e3a + e3a * e1a);
  const b = 2 * (e1a * e2b + e1b * e2a + e2a * e3b + e2b * e3a + e3a * e1b + e3b * e1a);
  const c = 2 * (e1b * e2b + e2b * e3b + e3b * e1b);
  const ans = a + b + c;
  const stem = `다음 그림과 같이 세 모서리의 길이가 $x+${p}$, $2x-${q}$, $2x+${r}$인 직육면체의 겉넓이를 $ax^{2}+bx+c$로 나타낼 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오.`;
  let body = `<rect x="40" y="55" width="110" height="75" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>`;
  body += `<polygon points="40,55 75,30 185,30 150,55" fill="#f1f5f9" stroke="#111" stroke-width="1.4"/>`;
  body += `<polygon points="150,55 185,30 185,105 150,130" fill="#cbd5e1" stroke="#111" stroke-width="1.4"/>`;
  body += PT.text(95, 145, `2x+${r}`, { fs: 12 });
  body += PT.text(178, 122, `2x-${q}`, { fs: 12 });
  body += PT.text(22, 92, `x+${p}`, { fs: 12 });
  const figure = PT.svg(220, 165, body);
  const solution = `겉넓이는 $2\\{(x+${p})(2x-${q})+(2x-${q})(2x+${r})+(2x+${r})(x+${p})\\}=${a}x^{2}+${b}x+${c}$이므로 $a+b+c=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_3_003":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), k = randInt(2, 5);
  // (px - a)^2 - (x-2)(2x-3) -> const = a^2 - 6 => set const = k^2 - 6 so a = -k
  const cVal = k * k - 6;
  const a = -k;
  // x coef: -2pa + 7
  const xCoef = -2 * p * a + 7;
  const stem = `음수 $a$에 대하여 $(${p}x-a)^{2}-(x-2)(2x-3)$을 전개한 식에서 상수항이 $${cVal}$일 때, $x$의 계수를 구하시오.`;
  const solution = `상수항은 $a^{2}-6=${cVal}$이므로 $a^{2}=${k * k}$, $a=${a}$($a<0$)이다. 따라서 $x$의 계수는 $-2\\cdot ${p}a+7=${xCoef}$이다.`;
  return { stem, choices: [], answer: String(xCoef), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3b_u2_1_3_018":function() {
  const _l_res = (function() {
  const s = randInt(3, 7), d = randInt(4, 9);
  const prod = s * d, ansVal = d * d;
  const stem = `$a+b=${s}$이고 $ax+bx-ay-by=${prod}$일 때, $x^{2}-2xy+y^{2}$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${d}$`, `$${prod}$`, `$${s * s}$`, `$${ansVal - 4}$`
  ]);
  const solution = `$(a+b)(x-y)=${prod}$에서 $x-y=${d}$이므로 $x^{2}-2xy+y^{2}=(x-y)^{2}=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_1_001":function() {
  const _l_res = (function() {
  const a = randInt(2, 6), b = randInt(2, 5), c = randInt(2, 5);
  // (ax + b)(y - c) = axy - ac x + by - bc => x coef: -ac, y coef: b, sum = b - ac
  const ansVal = b - a * c;
  const stem = `$(${a}x+${b})(y-${c})$를 전개할 때, $x$의 계수와 $y$의 계수의 합을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${-ansVal}$`, `$${b + a * c}$`, `$${a - b}$`, `$${ansVal + 4}$`
  ]);
  const solution = `전개식은 $${a}xy-${a * c}x+${b}y-${b * c}$이므로 $x$의 계수는 $-${a * c}$, $y$의 계수는 $${b}$이고 합은 $${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_1_002":function() {
  const _l_res = (function() {
  const k1 = randInt(1, 3), k2 = randInt(2, 4), k3 = randInt(2, 5);
  // edges: a+k1 b, k2 a+b, k3 a-b
  // At a=1, b=1: p+q+r = 2*((1+k1)*(k2+1) + (k2+1)*(k3-1) + (k3-1)*(1+k1))
  const v1 = 1 + k1, v2 = k2 + 1, v3 = k3 - 1;
  const ans = 2 * (v1 * v2 + v2 * v3 + v3 * v1);
  const s1 = k1 === 1 ? 'a+b' : `a+${k1}b`;
  const stem = `다음 그림과 같이 밑면의 가로의 길이가 $${s1}$, 세로의 길이가 $${k2}a+b$, 높이가 $${k3}a-b$인 직육면체 모양의 상자의 겉넓이를 $pa^{2}+qab+rb^{2}$으로 나타낼 때, 상수 $p$, $q$, $r$에 대하여 $p+q+r$의 값을 구하시오.`;
  let body = `<rect x="40" y="55" width="110" height="75" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>`;
  body += `<polygon points="40,55 75,30 185,30 150,55" fill="#f1f5f9" stroke="#111" stroke-width="1.4"/>`;
  body += `<polygon points="150,55 185,30 185,105 150,130" fill="#cbd5e1" stroke="#111" stroke-width="1.4"/>`;
  body += PT.text(95, 145, s1, { fs: 12 });
  body += PT.text(178, 122, `${k2}a+b`, { fs: 12 });
  body += PT.text(22, 92, `${k3}a-b`, { fs: 12 });
  const figure = PT.svg(220, 165, body);
  const solution = `겉넓이 식에 $a=1$, $b=1$을 대입하면 $p+q+r=2(${v1}\\cdot ${v2}+${v2}\\cdot ${v3}+${v3}\\cdot ${v1})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_1_003":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), a = randInt(2, 6);
  const mid = 2 * p * a, b = a * a, ansVal = a + b;
  const stem = `$a$, $b$가 상수이고 $(${p}x+a)^{2}=${p * p}x^{2}+${mid}x+b$일 때, $a+b$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${a}$`, `$${b}$`, `$${b - a}$`, `$${ansVal + 2}$`
  ]);
  const solution = `$2\\cdot ${p}a=${mid}$에서 $a=${a}$, $b=a^{2}=${b}$이므로 $a+b=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_1_004":function() {
  const _l_res = (function() {
  const a = randInt(2, 6), b = randInt(1, 5);
  const bs = b === 1 ? 'y' : `${b}y`;
  const bb = b === 1 ? 'y^{2}' : `${b * b}y^{2}`;
  const corr = `$-${a * a}x^{2}+${bb}$`;
  const stem = `$(-${a}x+${bs})(${a}x+${bs})$를 전개한 것을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$-${a}x^{2}+${bb}$`,
    `$-${a * a}x^{2}-${bb}$`,
    `$${a * a}x^{2}-${bb}$`,
    `$${a * a}x^{2}+${bb}$`
  ]);
  const solution = `$(${bs}-${a}x)(${bs}+${a}x)=${bb}-${a * a}x^{2}=-${a * a}x^{2}+${bb}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_1_005":function() {
  const _l_res = (function() {
  const cands = [
    { r: 3, k: 1, ans: 2 },  // sqrt(3)/(sqrt(3)-1) = (3+sqrt(3))/2 => a+b = 2
    { r: 5, k: 2, ans: 7 },  // sqrt(5)/(sqrt(5)-2) = 5+2sqrt(5) => a+b = 7
    { r: 6, k: 2, ans: 4 },  // sqrt(6)/(sqrt(6)-2) = (6+2sqrt(6))/2 = 3+sqrt(6) => a+b = 4
    { r: 10, k: 3, ans: 13 } // sqrt(10)/(sqrt(10)-3) = 10+3sqrt(10) => a+b = 13
  ];
  const c = pick(cands);
  const stem = `$\\dfrac{\\sqrt{${c.r}}}{\\sqrt{${c.r}}-${c.k}}$의 분모를 유리화하면 $a+b\\sqrt{${c.r}}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  const den = c.r - c.k * c.k;
  const solution = `$\\dfrac{\\sqrt{${c.r}}(\\sqrt{${c.r}}+${c.k})}{${den}}=\\dfrac{${c.r}+${c.k}\\sqrt{${c.r}}}{${den}}$이므로 $a+b=\\dfrac{${c.r + c.k}}{${den}}=${c.ans}$이다.`;
  return { stem, choices: [], answer: String(c.ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_1_006":function() {
  const _l_res = (function() {
  const base = pick([10, 20, 30, 50]);
  const d = pick([0.1, 0.2, 0.3, 0.4]);
  const n1 = (base - d).toFixed(1), n2 = (base + d).toFixed(1);
  const corr = `$(a+b)(a-b)=a^{2}-b^{2}$`;
  const stem = `$${n1}\\times ${n2}$를 계산하려고 할 때, 다음 중 가장 편리한 곱셈 공식을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$(a+b)^{2}=a^{2}+2ab+b^{2}$`,
    `$(a-b)^{2}=a^{2}-2ab+b^{2}$`,
    `$(x+a)(x+b)=x^{2}+(a+b)x+ab$`,
    `$(ax+b)(cx+d)=acx^{2}+(ad+bc)x+bd$`
  ]);
  const solution = `$${n1}\\times ${n2}=(${base}-${d})(${base}+${d})$이므로 $(a+b)(a-b)=a^{2}-b^{2}$이 가장 편리하다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_1_007":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(2, 5), r = randInt(2, 4), A = randInt(2, 6);
  // (px+q)(rx-A) = pr x^2 + (qr - pA)x - qA
  const B = q * r - p * A, E = q * A, ansVal = A + B;
  const stem = `$(${p}x+${q})(${r}x-A)=${p * r}x^{2}+Bx-${E}$일 때, $A+B$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 2}$`, `$${ansVal - 1}$`, `$${ansVal + 1}$`, `$${ansVal + 2}$`
  ]);
  const solution = `$-${q}A=-${E}$에서 $A=${A}$, $B=${q}\\times ${r}-${p}\\times ${A}=${B}$이므로 $A+B=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_1_008":function() {
  const _l_res = (function() {
  const p = randInt(2, 3), a = pick([-4, -3, -2, 2, 3, 4]);
  const q = randInt(2, 4), r = randInt(1, 5);
  // (px+a)^2 - (qx+1)(x-r) -> x coef = 2pa - (-qr + 1) = 2pa + qr - 1
  const xCoef = 2 * p * a + q * r - 1;
  const stem = `$(${p}x+a)^{2}-(${q}x+1)(x-${r})$을 간단히 하면 $x$의 계수가 $${xCoef}$일 때, 상수 $a$의 값을 구하시오.`;
  const solution = `$x$의 계수는 $2\\cdot ${p}a+(${q * r - 1})=${xCoef}$이므로 $${2 * p}a=${2 * p * a}$에서 $a=${a}$이다.`;
  return { stem, choices: [], answer: String(a), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_1_018":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), b = randInt(1, 4), c = randInt(2, 5);
  // (x+c)(ax+b) = ax^2 + (ac+b)x + bc
  const B = a * c + b, C = b * c;
  const corr = `$${a}x+${b}$`;
  const stem = `윗면의 넓이가 $${a}x^{2}+${B}x+${C}$이고, 가로의 길이가 $x+${c}$인 직사각형 모양의 식탁이 있다. 이 식탁의 세로의 길이를 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$${a}x+${b + 1}$`, `$${a}x+${b + 2}$`, `$${a + 1}x+${b}$`, `$${a - 1}x+${b + 1}$`
  ]);
  const solution = `$${a}x^{2}+${B}x+${C}=(x+${c})(${a}x+${b})$이므로 세로의 길이는 $${a}x+${b}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_2_001":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 4), r = randInt(2, 6);
  // (a + pb)(qa - b + r) = q a^2 + (pq - 1)ab + r a + p r b - p b^2
  const ab = p * q - 1, pr = p * r;
  const corr = `$${q}a^{2}+${ab}ab+${r}a+${pr}b-${p}b^{2}$`;
  const stem = `$(a+${p}b)(${q}a-b+${r})$을 전개한 식을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$${q}a^{2}+${ab + 2}ab+${r}a+${pr}b-${p}b^{2}$`,
    `$${q}a^{2}+${ab}ab+${r}a+${pr}b+${p}b^{2}$`,
    `$${q}a^{2}+${ab}ab+${r}a-${pr}b-${p}b^{2}$`,
    `$${q}a^{2}-${ab}ab+${r}a+${pr}b-${p}b^{2}$`
  ]);
  const solution = `전개하여 동류항을 정리하면 $${q}a^{2}+${ab}ab+${r}a+${pr}b-${p}b^{2}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_2_002":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), b = randInt(2, 5), c = randInt(2, 5), d = randInt(2, 4);
  // (ax + y)(bx - cy - d) -> xy coef = b - ac
  const coef = b - a * c;
  const stem = `$(${a}x+y)(${b}x-${c}y-${d})$을 전개할 때, $xy$의 계수를 고르시오.`;
  const { choices, answer } = makeChoices(`$${coef}$`, [
    `$${-coef}$`, `$${b + a * c}$`, `$${-a * c}$`, `$${b}$`
  ]);
  const solution = `$xy$항은 $(${a}x)\\times(-${c}y)+y\\times(${b}x)=${coef}xy$이므로 계수는 $${coef}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_2_003":function() {
  const _l_res = (function() {
  const a = randInt(3, 9), b = 2 * a, ans = a + b;
  const stem = `$a>0$인 상수 $a$, $b$에 대하여 $(x+a)^{2}=x^{2}+bx+${a * a}$일 때, $a+b$의 값을 구하시오.`;
  const solution = `$a^{2}=${a * a}$($a>0$)에서 $a=${a}$, $b=2a=${b}$이므로 $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_2_004":function() {
  const _l_res = (function() {
  const A = randInt(2, 9), k = randInt(2, 5);
  const stem = `$(A-${k}x)(${k}x+A)=-${k * k}x^{2}+${A * A}$일 때, 양수 $A$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${A}$`, [
    `$${A - 1}$`, `$${A + 1}$`, `$${A + 2}$`, `$${k}$`
  ]);
  const solution = `$A^{2}-${k * k}x^{2}=-${k * k}x^{2}+${A * A}$에서 $A^{2}=${A * A}$($A>0$)이므로 $A=${A}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_2_005":function() {
  const _l_res = (function() {
  const base = pick([100, 200, 300]), d = randInt(2, 7);
  const ans = base * base - d * d;
  const stem = `곱셈 공식을 이용하여 $${base - d}\\times ${base + d}$의 값을 구하시오.`;
  const solution = `$(${base}-${d})(${base}+${d})=${base}^{2}-${d}^{2}=${base * base}-${d * d}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_2_006":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const corr = `$${k * k}a^{2}-b^{2}$`;
  const stem = `다음 그림과 같이 한 변의 길이가 $${k}a$인 정사각형에서 세로의 길이를 $b$만큼 늘이고, 가로의 길이를 $b$만큼 줄여서 직사각형을 만들었다. 이 직사각형의 넓이를 전개한 식을 고르시오.`;
  let body = `<rect x="40" y="25" width="110" height="110" fill="none" stroke="#111" stroke-width="1.3" stroke-dasharray="4,3"/>`;
  body += `<rect x="40" y="25" width="85" height="135" fill="#cbd5e1" fill-opacity="0.7" stroke="#111" stroke-width="1.5"/>`;
  body += PT.text(95, 15, `${k}a`, { fs: 12 });
  body += PT.text(138, 15, `b`, { fs: 12, italic: true });
  body += PT.text(24, 80, `${k}a`, { fs: 12 });
  body += PT.text(24, 148, `b`, { fs: 12, italic: true });
  const figure = PT.svg(190, 180, body);
  const { choices, answer } = makeChoices(corr, [
    `$${k * k}a^{2}+b^{2}$`,
    `$${k * k}a^{2}-${2 * k}ab+b^{2}$`,
    `$${k * k}a^{2}+${2 * k}ab-b^{2}$`,
    `$${k}a^{2}-b^{2}$`
  ]);
  const solution = `직사각형의 넓이는 $(${k}a-b)(${k}a+b)=${k * k}a^{2}-b^{2}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_2_007":function() {
  const _l_res = (function() {
  const p = randInt(1, 5), q = randInt(2, 5), r = randInt(1, 4);
  const a = q, b = p * q - r, c = -p * r, ansVal = a + b + c;
  const stem = `상수 $a$, $b$, $c$에 대하여 $(x+${p})(${q}x-${r})$을 전개하였더니 $ax^{2}+bx+c$가 되었다. 이때 $a+b+c$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${-ansVal}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${a + b - c}$`
  ]);
  const solution = `전개하면 $${a}x^{2}+${b}x${c}$이므로 $a+b+c=${a}+(${b})+(${c})=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_2_008":function() {
  const _l_res = (function() {
  const p = randInt(1, 4), q = randInt(2, 6), r = randInt(1, 3), s = randInt(2, 5);
  // 2(x+p)(x+q) - (x-r)(x-s) = x^2 + (2(p+q)+(r+s))x + (2pq - rs)
  const a = 2 * (p + q) + (r + s);
  const b = 2 * p * q - r * s;
  const ans = a + b;
  const stem = `$2(x+${p})(x+${q})-(x-${r})(x-${s})$을 계산하면 $x^{2}+ax+b$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  const solution = `전개하여 정리하면 $x^{2}+${a}x+${b}$이므로 $a=${a}$, $b=${b}$, $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_2_009":function() {
  const _l_res = (function() {
  const p = randInt(2, 6), q = randInt(2, 5), num = pick([-3, -1, 1, 3]);
  // (px + a)(-qx - 1) -> x coef = -p - qa = num => a = -(num + p)/q
  const aNum = -(num + p), g = gcd(Math.abs(aNum), q);
  const aStr = frac(aNum, q);
  const stem = `$(${p}x+a)(-${q}x-1)$의 전개식에서 $x$의 계수가 $${num}$일 때, 상수 $a$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${aStr}$`, [
    `$${frac(-aNum, q)}$`, `$${frac(num - p, q)}$`, `$${frac(p - num, q)}$`, `$${frac(aNum + 1, q)}$`
  ]);
  const solution = `$x$의 계수는 $-${p}-${q}a=${num}$이므로 $a=${aStr}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_2_013":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), c = randInt(2, 4), r = pick([2, 3, 5]);
  const ansVal = (c + 1) * (c + 1) * r;
  const stem = `$x=${a}+\\sqrt{${r}}$, $y=${c}\\sqrt{${r}}-${a}$일 때, $x^{2}+2xy+y^{2}$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 12}$`, `$${4 * a * a}$`, `$${ansVal + 4}$`, `$${(c + 1) * r}\\sqrt{${r}}$`
  ]);
  const solution = `$x^{2}+2xy+y^{2}=(x+y)^{2}=(${c + 1}\\sqrt{${r}})^{2}=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_2_016":function() {
  const _l_res = (function() {
  const m = randInt(2, 5), r = pick([3, 5, 6, 7]);
  const k = -4 * m;
  const stem = `$a=${m}-\\sqrt{${r}}$, $b=${m}+\\sqrt{${r}}$일 때, $a^{2}-b^{2}$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${k}\\sqrt{${r}}$`, [
    `$${-2 * m}\\sqrt{${r}}$`, `$-\\sqrt{${r}}$`, `$${2 * m}\\sqrt{${r}}$`, `$${-k}\\sqrt{${r}}$`
  ]);
  const solution = `$a^{2}-b^{2}=(a+b)(a-b)=${2 * m}\\times(-2\\sqrt{${r}})=${k}\\sqrt{${r}}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_2_017":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(p + 2, 9);
  // (x+p)(x-q) = x^2 + (p-q)x - pq; sum = 2x + (p-q) => a=2, b=p-q, a+b = 2+p-q
  const diff = p - q, prod = p * q, ans = 2 + diff;
  const stem = `일차항의 계수가 $1$인 두 일차식의 곱이 $x^{2}${diff}x-${prod}$이다. 두 일차식의 합이 $ax+b$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  const solution = `$x^{2}${diff}x-${prod}=(x+${p})(x-${q})$이므로 두 일차식의 합은 $2x${diff}$이다. 따라서 $a=2$, $b=${diff}$, $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_3_001":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 4), r = randInt(2, 6), s = randInt(1, 3);
  // (a - p)(qa - rb - s) = q a^2 - r ab + (-s - pq)a + pr b + ps
  // coef(a) = -s - pq, coef(ab) = -r => sum = -s - pq - r
  const ansVal = -s - p * q - r;
  const stem = `$(a-${p})(${q}a-${r}b-${s})$을 전개하였을 때, $a$의 계수와 $ab$의 계수의 합을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${-ansVal}$`, `$${p * r - r}$`
  ]);
  const solution = `$a$의 계수는 $-${s}-${p * q}=-${s + p * q}$, $ab$의 계수는 $-${r}$이므로 합은 $${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_3_002":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(2, 4);
  // (3a + 2b)(a + 2b) -> generalized: (p a + b)(a + q b) = p a^2 + (pq+1)ab + q b^2
  const mid = p * q + 1;
  const corr = `$${p}a^{2}+${mid}ab+${q}b^{2}$`;
  const stem = `다음 그림과 같은 직사각형 $ABCD$의 넓이를 두 다항식의 곱으로 나타내어 전개한 식을 고르시오.`;
  let body = `<rect x="35" y="25" width="160" height="100" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>`;
  body += PT.line(135, 25, 135, 125, { sw: 1 });
  body += PT.line(35, 70, 195, 70, { sw: 1 });
  body += PT.text(85, 15, `${p}a`, { fs: 12 });
  body += PT.text(165, 15, `b`, { fs: 12, italic: true });
  body += PT.text(20, 48, `a`, { fs: 12, italic: true });
  body += PT.text(20, 98, `${q}b`, { fs: 12 });
  body += PT.text(26, 20, `A`, { fs: 11 });
  body += PT.text(204, 20, `D`, { fs: 11 });
  body += PT.text(26, 134, `B`, { fs: 11 });
  body += PT.text(204, 134, `C`, { fs: 11 });
  const figure = PT.svg(230, 155, body);
  const { choices, answer } = makeChoices(corr, [
    `$${p}a^{2}+${mid - 2}ab+${q}b^{2}$`,
    `$${p}a^{2}+${mid - 1}ab+${q}b^{2}$`,
    `$${p}a^{2}+${mid}ab+${q + 1}b^{2}$`,
    `$${p + 1}a^{2}+${mid}ab+${q}b^{2}$`
  ]);
  const solution = `직사각형의 넓이는 $(${p}a+b)(a+${q}b)=${p}a^{2}+${mid}ab+${q}b^{2}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_3_003":function() {
  const _l_res = (function() {
  const a = randInt(3, 8), b = a * a, ansVal = b - a;
  const stem = `상수 $a$, $b$에 대하여 $(x-a)^{2}=x^{2}-${2 * a}x+b$일 때, $b-a$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${-ansVal}$`, `$${a - b}$`, `$${a + b}$`, `$${2 * a}$`
  ]);
  const solution = `$2a=${2 * a}$에서 $a=${a}$, $b=a^{2}=${b}$이므로 $b-a=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_3_004":function() {
  const _l_res = (function() {
  const p = pick([2, 3, 5]), q = pick([3, 4, 7]);
  const a2 = `\\dfrac{1}{${p * p}}a^{2}`, b2 = `\\dfrac{4}{${q * q}}b^{2}`;
  const corr = `$-${a2}+${b2}$`;
  const stem = `$\\left(-\\dfrac{1}{${p}}a+\\dfrac{2}{${q}}b\\right)\\left(\\dfrac{1}{${p}}a+\\dfrac{2}{${q}}b\\right)$를 전개한 식을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$${a2}-${b2}$`,
    `$-${a2}-${b2}$`,
    `$-\\dfrac{1}{${p}}a^{2}+\\dfrac{2}{${q}}b^{2}$`,
    `$-${a2}+\\dfrac{4}{${p * q}}ab+${b2}$`
  ]);
  const solution = `$\\left(\\dfrac{2}{${q}}b-\\dfrac{1}{${p}}a\\right)\\left(\\dfrac{2}{${q}}b+\\dfrac{1}{${p}}a\\right)=${b2}-${a2}=-${a2}+${b2}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_3_005":function() {
  const _l_res = (function() {
  const pairs = [[7, 3, 21], [5, 3, 15], [11, 7, 77], [13, 5, 65]];
  const [p, q, r] = pick(pairs);
  const den = p - q;
  // (-4 sqrt(pq))/den -> pick pairs with p-q=4 or 2: (7,3)->4 -> -sqrt(21); (11,7)->4 -> -sqrt(77)
  const f4 = [[7, 3], [11, 7], [15, 11]];
  const [pp, qq] = pick(f4);
  const rr = pp * qq;
  const stem = `$\\dfrac{\\sqrt{${pp}}-\\sqrt{${qq}}}{\\sqrt{${pp}}+\\sqrt{${qq}}}-\\dfrac{\\sqrt{${pp}}+\\sqrt{${qq}}}{\\sqrt{${pp}}-\\sqrt{${qq}}}$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$-\\sqrt{${rr}}$`, [
    `$-2\\sqrt{${rr}}$`, `$-\\sqrt{${pp}}$`, `$\\sqrt{${rr}}$`, `$2\\sqrt{${rr}}$`
  ]);
  const solution = `통분하여 분자를 계산하면 $\\dfrac{(\\sqrt{${pp}}-\\sqrt{${qq}})^{2}-(\\sqrt{${pp}}+\\sqrt{${qq}})^{2}}{${pp}-${qq}}=\\dfrac{-4\\sqrt{${rr}}}{4}=-\\sqrt{${rr}}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_3_006":function() {
  const _l_res = (function() {
  const corr = `$(a+b)(a-b)=a^{2}-b^{2}$`;
  const stem = `다음 그림과 같이 한 변의 길이가 $a$인 정사각형에서 세로의 길이를 $b$만큼 늘이고, 가로의 길이를 $b$만큼 줄여서 만든 직사각형의 넓이를 설명할 수 있는 곱셈 공식을 고르시오.`;
  let body = `<rect x="40" y="25" width="110" height="110" fill="none" stroke="#111" stroke-width="1.3" stroke-dasharray="4,3"/>`;
  body += `<rect x="40" y="25" width="85" height="135" fill="#cbd5e1" fill-opacity="0.7" stroke="#111" stroke-width="1.5"/>`;
  body += PT.text(95, 15, `a`, { fs: 12, italic: true });
  body += PT.text(138, 15, `b`, { fs: 12, italic: true });
  body += PT.text(24, 80, `a`, { fs: 12, italic: true });
  body += PT.text(24, 148, `b`, { fs: 12, italic: true });
  const figure = PT.svg(190, 180, body);
  const { choices, answer } = makeChoices(corr, [
    `$(a+b)^{2}=a^{2}+2ab+b^{2}$`,
    `$(a-b)^{2}=a^{2}-2ab+b^{2}$`,
    `$(x+a)(x+b)=x^{2}+(a+b)x+ab$`,
    `$(ax+b)(cx+d)=acx^{2}+(ad+bc)x+bd$`
  ]);
  const solution = `가로가 $a-b$, 세로가 $a+b$인 직사각형의 넓이는 $(a+b)(a-b)=a^{2}-b^{2}$으로 설명할 수 있다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_3_007":function() {
  const _l_res = (function() {
  const p = randInt(1, 4), q = randInt(2, 6), r = randInt(2, 3), s = randInt(2, 5);
  // (x-p)^2 - (x-q)(rx-s) at x=1 gives A+B+C
  const ans = (1 - p) * (1 - p) - (1 - q) * (r - s);
  const A = 1 - r, B = -2 * p + r * q + s, C = p * p - q * s;
  const stem = `상수 $A$, $B$, $C$에 대하여 $(x-${p})^{2}-(x-${q})(${r}x-${s})=Ax^{2}+Bx+C$일 때, $A+B+C$의 값을 구하시오.`;
  const solution = `좌변을 전개하면 $${A}x^{2}+(${B})x+(${C})$이므로 $A+B+C=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_3_008":function() {
  const _l_res = (function() {
  const p = randInt(2, 6), q = randInt(2, 5);
  // (x - p)(qx + a) -> x coef = a - pq, const = -pa => a - pq = -pa => a(p+1) = pq => a = pq/(p+1)
  const num = p * q, den = p + 1;
  const ansStr = frac(num, den);
  const stem = `$(x-${p})(${q}x+a)$의 전개식에서 $x$의 계수와 상수항이 같을 때, 상수 $a$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansStr}$`, [
    `$${frac(-num, den)}$`, `$${frac(num + 1, den)}$`, `$${frac(num - 1, den)}$`, `$${frac(num, den + 1)}$`
  ]);
  const solution = `$a-${p * q}=-${p}a$이므로 $${p + 1}a=${num}$에서 $a=${ansStr}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_3_009":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(1, 4), r = randInt(2, 4), s = randInt(3, 8);
  const a = p * r, b = q * r - p * s, c = -q * s, ansVal = a + b - c;
  const stem = `상수 $a$, $b$, $c$에 대하여 가로의 길이가 $${p}x+${q}$, 세로의 길이가 $${r}x-${s}$인 직사각형의 넓이가 $ax^{2}+bx+c$일 때, $a+b-c$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${a + b + c}$`, `$${-ansVal}$`, `$${ansVal - 4}$`, `$${ansVal + 4}$`
  ]);
  const solution = `$(${p}x+${q})(${r}x-${s})=${a}x^{2}+(${b})x+(${c})$이므로 $a+b-c=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_3_012":function() {
  const _l_res = (function() {
  const p = pick([2, 3]), a = pick([2, 3, 5]), b = pick([2, 3, 5, 7]);
  const r1 = a === b ? 2 : a, r2 = a === b ? 3 : b;
  const k = randInt(2, 4);
  // x = sqrt(r1) + sqrt(r2), y = k*sqrt(r1) + sqrt(r2) => kx - y = (k-1)sqrt(r2) => (kx-y)^2 = (k-1)^2 * r2
  const ans = (k - 1) * (k - 1) * r2;
  const stem = `$x=\\sqrt{${r1}}+\\sqrt{${r2}}$, $y=${k}\\sqrt{${r1}}+\\sqrt{${r2}}$일 때, $${k * k}x^{2}-${2 * k}xy+y^{2}$의 값을 구하시오.`;
  const solution = `$${k * k}x^{2}-${2 * k}xy+y^{2}=(${k}x-y)^{2}=(${k - 1}\\sqrt{${r2}})^{2}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3c_u2_1_3_016":function() {
  const _l_res = (function() {
  const a = randInt(2015, 2035), d = randInt(3, 8);
  const stem = `$${a + d}\\times ${a - d}+${d * d}=a^{2}$일 때, 자연수 $a$의 값을 구하시오.`;
  const solution = `$(${a}+${d})(${a}-${d})+${d}^{2}=${a}^{2}$이므로 $a=${a}$이다.`;
  return { stem, choices: [], answer: String(a), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_1_001":function() {
  const _l_res = (function() {
  const a = randInt(2, 6), b = randInt(1, 4), c = randInt(2, 5), d = randInt(2, 6);
  const ans = (a - b) * (c + d);
  const bs = b === 1 ? 'b' : `${b}b`;
  const stem = `다음 식 $(${a}a-${bs})(${c}c+${d}d)$를 전개하였을 때, 모든 항의 계수의 합을 구하시오.`;
  const solution = `모든 문자의 값에 $1$을 대입한 값과 같으므로 $(${a}-${b})(${c}+${d})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_1_002":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), a = randInt(2, 6);
  const b = a * a, ansVal = a + b;
  const stem = `상수 $a$, $b$에 대하여 $(${p}x-a)^{2}=${p * p}x^{2}-${2 * p * a}x+b$일 때, $a+b$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 4}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${b}$`
  ]);
  const solution = `$2\\cdot ${p}a=${2 * p * a}$에서 $a=${a}$, $b=a^{2}=${b}$이므로 $a+b=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_1_003":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const wrong = `$(-${k}x-y)(y-${k}x)=${k * k}x^{2}-${2 * k}xy+y^{2}$`;
  const { choices, answer } = makeChoices(wrong, [
    `$\\left(x-\\dfrac{1}{2}\\right)\\left(x+\\dfrac{1}{2}\\right)=x^{2}-\\dfrac{1}{4}$`,
    `$(-a+b)^{2}=a^{2}-2ab+b^{2}$`,
    `$\\left(-\\dfrac{1}{3}a+b\\right)\\left(\\dfrac{1}{3}a+b\\right)=-\\dfrac{1}{9}a^{2}+b^{2}$`,
    `$(x-2)(2-x)=-x^{2}+4x-4$`
  ]);
  const solution = `$(-${k}x-y)(-${k}x+y)=(-${k}x)^{2}-y^{2}=${k * k}x^{2}-y^{2}$이므로 옳지 않다.`;
  return { stem: "다음 중 옳지 않은 것을 고르시오.", choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_1_004":function() {
  const _l_res = (function() {
  const p = randInt(1, 3), q = randInt(2, 4);
  const ps = p === 1 ? 'b' : `${p}b`;
  const mid = p - q, prod = p * q;
  const ms = mid === 0 ? '' : (mid === 1 ? '+ab' : (mid === -1 ? '-ab' : (mid > 0 ? `+${mid}ab` : `${mid}ab`)));
  const corr = `$a^{2}${ms}-${prod}b^{2}$`;
  const stem = `다음 그림에서 색칠한 직사각형의 넓이를 고르시오.`;
  let body = `<rect x="40" y="25" width="110" height="110" fill="none" stroke="#111" stroke-width="1.3" stroke-dasharray="4,3"/>`;
  body += `<rect x="40" y="25" width="80" height="140" fill="#cbd5e1" fill-opacity="0.7" stroke="#111" stroke-width="1.5"/>`;
  body += PT.text(95, 15, `a`, { fs: 12, italic: true });
  body += PT.text(135, 15, `${q}b`, { fs: 12 });
  body += PT.text(24, 80, `a`, { fs: 12, italic: true });
  body += PT.text(24, 150, ps, { fs: 12 });
  const figure = PT.svg(185, 185, body);
  const { choices, answer } = makeChoices(corr, [
    `$a^{2}+${p + q}ab+${prod}b^{2}$`,
    `$a^{2}-${p + q}ab+${prod}b^{2}$`,
    `$a^{2}-${prod}b^{2}$`,
    `$a^{2}+${q - p}ab-${prod}b^{2}$`
  ]);
  const solution = `가로가 $a-${q}b$, 세로가 $a+${ps}$이므로 넓이는 $(a-${q}b)(a+${ps})=a^{2}${ms}-${prod}b^{2}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_1_005":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), b = randInt(2, 4), c = randInt(2, 6);
  const a = p * c - b, ans = a + b + c;
  const stem = `$(${p}x-1)(bx+c)=${p * b}x^{2}+ax-${c}$일 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오.`;
  const solution = `$${p}b=${p * b}$에서 $b=${b}$, $-c=-${c}$에서 $c=${c}$, $a=${p}c-b=${a}$이므로 $a+b+c=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_1_006":function() {
  const _l_res = (function() {
  const p = randInt(3, 6), q = randInt(1, 3), r = randInt(2, 5);
  // 2(x+p)(x-q) - (x-r)^2 = x^2 + (2(p-q)+2r)x + (-2pq - r^2)
  const a = 2 * (p - q) + 2 * r;
  const c = -2 * p * q - r * r;
  const stem = `$2(x+${p})(x-${q})-(x-${r})^{2}=x^{2}+ax${c}$일 때, 상수 $a$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${a}$`, [
    `$${a - 2}$`, `$${a - 1}$`, `$${a + 1}$`, `$${a + 2}$`
  ]);
  const solution = `좌변을 전개하면 $x^{2}+${a}x${c}$이므로 $a=${a}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_1_007":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 5), r = randInt(2, 6);
  const a = p * q, b = q - p * r, c = -r, ansVal = a - b - c;
  const stem = `$(${p}x+y)(${q}x-${r}y)=ax^{2}+bxy+cy^{2}$일 때, $a-b-c$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${a + b + c}$`, `$${ansVal - 4}$`, `$${ansVal + 2}$`, `$${-ansVal}$`
  ]);
  const solution = `전개하면 $${a}x^{2}+(${b})xy+(${c})y^{2}$이므로 $a-b-c=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_1_008":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), b = randInt(2, 5);
  const corr = `$(-${a}x+${b}y)^{2}=(${a}x-${b}y)^{2}$`;
  const stem = `다음 중 옳은 것을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$(-${a}x-${b}y)^{2}=(${a}x-${b}y)^{2}$`,
    `$-(${a}x+${b}y)^{2}=(-${a}x-${b}y)^{2}$`,
    `$(${a}x+${b}y)^{2}=${a * a}x^{2}+${b * b}y^{2}$`,
    `$(${a}x-${b}y)^{2}=${a * a}x^{2}-${b * b}y^{2}$`
  ]);
  const solution = `$(-${a}x+${b}y)^{2}=\\{-(${a}x-${b}y)\\}^{2}=(${a}x-${b}y)^{2}$이 옳다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_1_009":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 5), r = randInt(2, 5);
  const a = -randInt(2, 5);
  // (px+a)(qx+r) = pq x^2 + (pr + qa)x + ra; set x coef = 2b - 1 (must be odd so b is integer)
  let xCoef = p * r + q * a;
  if ((xCoef + 1) % 2 !== 0) {
    // adjust r by 1
    const r2 = r + 1;
    const xc2 = p * r2 + q * a;
    const b = (xc2 + 1) / 2;
    const ans = b - a;
    const stem = `상수 $a$, $b$에 대하여 $(${p}x+a)(${q}x+${r2})=${p * q}x^{2}+(2b-1)x${a * r2}$일 때, $b-a$의 값을 구하시오.`;
    const solution = `$${r2}a=${a * r2}$에서 $a=${a}$, $2b-1=${xc2}$에서 $b=${b}$이므로 $b-a=${ans}$이다.`;
    return { stem, choices: [], answer: String(ans), solution, figure: "" };
  }
  const b = (xCoef + 1) / 2, ans = b - a;
  const stem = `상수 $a$, $b$에 대하여 $(${p}x+a)(${q}x+${r})=${p * q}x^{2}+(2b-1)x${a * r}$일 때, $b-a$의 값을 구하시오.`;
  const solution = `$${r}a=${a * r}$에서 $a=${a}$, $2b-1=${xCoef}$에서 $b=${b}$이므로 $b-a=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_1_010":function() {
  const _l_res = (function() {
  const base = pick([200, 300, 400]), d = randInt(1, 3);
  const wrong = `$${base - d}\\times ${base + d}=(${base + d}-${base - d})^{2}$`;
  const { choices, answer } = makeChoices(wrong, [
    `$97^{2}=(100-3)^{2}$`,
    `$105^{2}=(100+5)^{2}$`,
    `$62\\times 63=(60+2)(60+3)$`,
    `$103\\times 97=(100+3)(100-3)$`
  ]);
  const solution = `$${base - d}\\times ${base + d}=(${base}-${d})(${base}+${d})$로 합차 공식을 적용해야 한다.`;
  return { stem: "다음 수를 계산하는데 곱셈 공식이 잘못 적용된 것을 고르시오.", choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_2_001":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 6), r = randInt(2, 5), s = randInt(2, 5);
  // (px+q)(ry-s) = pr xy - ps x + qr y - qs
  const a = p * r, b = -p * s, c = q * r, d = q * s, ansVal = a + b + c;
  const stem = `상수 $a$, $b$, $c$에 대하여 $(${p}x+${q})(${r}y-${s})=axy+bx+cy-${d}$일 때, $a+b+c$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${-ansVal}$`, `$${a - b + c}$`, `$${a + b - c}$`, `$${ansVal + 4}$`
  ]);
  const solution = `전개하면 $${a}xy${b}x+${c}y-${d}$이므로 $a+b+c=${a}+(${b})+${c}=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_2_002":function() {
  const _l_res = (function() {
  const p = randInt(2, 5);
  const corr = `$-\\dfrac{1}{${p * p}}x^{2}+y^{2}$`;
  const stem = `$\\left(\\dfrac{1}{${p}}x+y\\right)\\left(-\\dfrac{1}{${p}}x+y\\right)$를 전개한 것을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$-\\dfrac{1}{${p * p}}x^{2}-y^{2}$`,
    `$\\dfrac{1}{${p * p}}x^{2}-y^{2}$`,
    `$\\dfrac{1}{${p * p}}x^{2}+xy+y^{2}$`,
    `$\\dfrac{1}{${p * p}}x^{2}-xy+y^{2}$`
  ]);
  const solution = `$\\left(y+\\dfrac{1}{${p}}x\\right)\\left(y-\\dfrac{1}{${p}}x\\right)=y^{2}-\\dfrac{1}{${p * p}}x^{2}=-\\dfrac{1}{${p * p}}x^{2}+y^{2}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_2_003":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 4);
  const ans = 2; // ㄴ, ㅁ are true; ㄱ, ㄷ, ㄹ are false
  const stem = `다음 보기 중 옳은 것의 개수를 구하시오.\nㄱ. $(-x+${p})(x+${p})=x^{2}-${p * p}$\nㄴ. $(-x+${q}y)^{2}=x^{2}-${2 * q}xy+${q * q}y^{2}$\nㄷ. $(${q}x-${p}y)^{2}=${q * q}x^{2}+${p * p}y^{2}$\nㄹ. $(x+${p})(x-${p - 1})=x^{2}-x-${p * (p - 1)}$\nㅁ. $(2x+1)(${q}x-${q})=${2 * q}x^{2}-${q}x-${q}$`;
  const solution = `옳은 것은 ㄴ, ㅁ의 $2$개이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_2_004":function() {
  const _l_res = (function() {
  const p = randInt(2, 6), q = randInt(2, 6);
  const corr = `$ab-${p}a-${q}b+${p * q}$`;
  const stem = `다음 그림은 가로의 길이가 $a$이고, 세로의 길이가 $b$인 직사각형을 $4$개의 작은 직사각형으로 나눈 것이다. 색칠한 부분의 넓이를 고르시오.`;
  let body = `<rect x="35" y="25" width="150" height="100" fill="none" stroke="#111" stroke-width="1.4"/>`;
  body += `<rect x="35" y="25" width="105" height="70" fill="#cbd5e1" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(110, 140, `a`, { fs: 12, italic: true });
  body += PT.text(162, 112, `${q}`, { fs: 12 });
  body += PT.text(20, 75, `b`, { fs: 12, italic: true });
  body += PT.text(196, 110, `${p}`, { fs: 12 });
  const figure = PT.svg(220, 160, body);
  const { choices, answer } = makeChoices(corr, [
    `$ab-${p}a+${q}b-${p * q}$`,
    `$ab+${p}a-${q}b+${p * q}$`,
    `$ab-${q}a-${p}b+${p * q}$`,
    `$ab+${p}a+${q}b-${p * q}$`
  ]);
  const solution = `색칠한 부분의 가로 길이는 $a-${q}$, 세로 길이는 $b-${p}$이므로 넓이는 $(a-${q})(b-${p})=ab-${p}a-${q}b+${p * q}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_2_005":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), B = randInt(2, 5), diff = randInt(2, 5);
  const x2Coef = B + diff;
  // make x2Coef divisible by p: choose A first, then B = p*A - diff (if >=1)
  const A = randInt(2, 4), B2 = randInt(2, 5);
  const cVal = B2, dVal = p * A - B2;
  const xCoef = p * B2 + A;
  const stem = `$(${p}x+1)(Ax+B)$를 전개하여 간단히 하였을 때, 상수항은 $${cVal}$이고, $x^{2}$의 계수는 상수항보다 $${dVal}$만큼 크다. 이때 $x$의 계수를 구하시오.`;
  const solution = `$B=${cVal}$, $${p}A=${cVal}+(${dVal})=${p * A}$에서 $A=${A}$이므로 $x$의 계수는 $${p}B+A=${xCoef}$이다.`;
  return { stem, choices: [], answer: String(xCoef), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_2_006":function() {
  const _l_res = (function() {
  const p = randInt(1, 5), q = randInt(2, 6);
  // (x+p)(x-p) + (x-q)^2 = 2x^2 - 2qx + (q^2 - p^2)
  const a = 2, b = -2 * q, c = q * q - p * p, ans = a + b + c;
  const stem = `상수 $a$, $b$, $c$에 대하여 $(x+${p})(x-${p})+(x-${q})^{2}=ax^{2}+bx+c$일 때, $a+b+c$의 값을 구하시오.`;
  const solution = `전개하면 $2x^{2}-${2 * q}x+(${c})$이므로 $a+b+c=2-(${2 * q})+(${c})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_2_007":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 5), r = randInt(2, 5), s = randInt(2, 5);
  const ans = (p - q) * (r + s);
  const stem = `$(${p}x-${q}y)(${r}x+${s}y)=ax^{2}+bxy+cy^{2}$일 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오.`;
  const solution = `$x=1$, $y=1$을 대입하면 $a+b+c=(${p}-${q})(${r}+${s})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_2_008":function() {
  const _l_res = (function() {
  const p = randInt(3, 7), q = randInt(2, 5), r = randInt(2, 5), c = randInt(1, 4);
  // (x-p)^2 = x^2 - Ax + p^2 => A = 2p
  // (3y+q)^2 = 9y^2 + 6qy + B => B = q^2
  // (x-r)(x+C) = x^2 + (C-r)x + D => let C = c, D = -r*c
  const A = 2 * p, B = q * q, C = c, D = -r * c;
  const mid = C - r;
  const ms = mid === 0 ? '' : (mid === 1 ? '+x' : (mid === -1 ? '-x' : (mid > 0 ? `+${mid}x` : `${mid}x`)));
  const ans = A + B + C + D;
  const stem = `다음은 곱셈 공식을 이용하여 식을 전개한 것이다. 상수 $A$, $B$, $C$, $D$에 대하여 $A+B+C+D$의 값을 구하시오.\n$(x-${p})^{2}=x^{2}-Ax+${p * p}$, $(3y+${q})^{2}=9y^{2}+${6 * q}y+B$, $(x-${r})(x+C)=x^{2}${ms}+D$`;
  const solution = `$A=${A}$, $B=${B}$, $C=${C}$, $D=${D}$이므로 $A+B+C+D=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_2_009":function() {
  const _l_res = (function() {
  const a = randInt(3, 6);
  const corr = `$(-${a}x+y)^{2}=${a * a}x^{2}+\\square xy+y^{2}$`; // -2a
  const d1 = `$(a-2b)(a-6b)=a^{2}+\\square ab+12b^{2}$`; // -8
  const d2 = `$(-3x-2y)^{2}=9x^{2}+\\square xy+4y^{2}$`; // 12
  const d3 = `$(2a-3b)(-2a-3b)=-4a^{2}+\\square b^{2}$`; // 9
  const d4 = `$(2x+y)(-x+3y)=-2x^{2}+\\square xy+3y^{2}$`; // 5
  // Ensure -2a < -8 => a >= 5
  const k = randInt(5, 8);
  const c0 = `$(-${k}x+y)^{2}=${k * k}x^{2}+\\square xy+y^{2}$`;
  const { choices, answer } = makeChoices(c0, [d1, d2, d3, d4]);
  const solution = `각 식의 $\\square$ 안에 들어갈 수는 $-${2 * k}$, $-8$, $12$, $9$, $5$(순서 무관) 중 가장 작은 것은 $-${2 * k}$이다.`;
  return { stem: "다음 중 $\\square$ 안에 들어갈 수가 가장 작은 것을 고르시오.", choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_2_010":function() {
  const _l_res = (function() {
  const base = pick([60, 70, 80, 90]), d = randInt(2, 6);
  const corr = `$(a+b)(a-b)=a^{2}-b^{2}$`;
  const stem = `$${base + d}\\times ${base - d}$을 곱셈 공식을 이용하여 계산할 때, 다음 중 가장 편리한 곱셈 공식을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$(a+b)^{2}=a^{2}+2ab+b^{2}$`,
    `$(a-b)^{2}=a^{2}-2ab+b^{2}$`,
    `$(x+a)(x+b)=x^{2}+(a+b)x+ab$`,
    `$(ax+b)(cx+d)=acx^{2}+(ad+bc)x+bd$`
  ]);
  const solution = `$${base + d}\\times ${base - d}=(${base}+${d})(${base}-${d})$이므로 $(a+b)(a-b)=a^{2}-b^{2}$이 가장 편리하다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_3_001":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 5), r = randInt(2, 5), s = randInt(2, 5);
  const a = p * r, b = p * s, ansVal = b - a;
  const stem = `$(${p}x+${q})(${r}y+${s})$를 전개한 식에서 $xy$의 계수를 $a$, $x$의 계수를 $b$라 할 때, $b-a$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${-ansVal}$`, `$${a + b}$`, `$${q * r - a}$`, `$${ansVal + 2}$`
  ]);
  const solution = `$a=${a}$, $b=${b}$이므로 $b-a=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_3_002":function() {
  const _l_res = (function() {
  const a = pick([-4, -3, -2, 2, 3, 4]), p = randInt(2, 4), q = randInt(2, 5);
  // (ax + py)(2x - qy + 1) -> xy coef = -qa + 2p
  const xy = -q * a + 2 * p;
  const stem = `$(ax+${p}y)(2x-${q}y+1)$을 전개하여 간단히 하였을 때, $xy$의 계수가 $${xy}$이다. 이때 상수 $a$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${a}$`, [
    `$${a - 1}$`, `$${a + 1}$`, `$${-a}$`, `$${a + 2}$`
  ]);
  const solution = `$xy$의 계수는 $-${q}a+${2 * p}=${xy}$이므로 $a=${a}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_3_003":function() {
  const _l_res = (function() {
  const a = randInt(2, 4), b = randInt(3, 6), c = randInt(2, 5);
  const corr = `$(-${a}x+${b})(x-${c})=-${a}x^{2}+${a * c + b}x-${b * c}$`;
  const stem = `다음 중 옳은 것을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$(x-${b})^{2}=x^{2}-${b * b}$`,
    `$(-x+${c})(-x-${c})=-x^{2}-${c * c}$`,
    `$(x+${b}y)(x-${a}y)=x^{2}-${a}xy-${a * b}y^{2}$`,
    `$(${c}x-${b})(x-1)=${c}x^{2}+${b + c}x+${b}$`
  ]);
  const solution = `$(-${a}x+${b})(x-${c})=-${a}x^{2}+(${a * c}+${b})x-${b * c}$이 옳다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_3_005":function() {
  const _l_res = (function() {
  const p = randInt(1, 4), q = randInt(p + 2, 8);
  // (x - p)(x + q) = x^2 + (q-p)x - pq => a = q-p, b = -pq => a+b = q-p-pq
  const a = q - p, b = -p * q, ans = a + b;
  const stem = `다음 그림은 한 변의 길이가 $x$인 정사각형을 가로의 길이는 $${p}$만큼 줄이고, 세로의 길이는 $${q}$만큼 늘인 것이다. 색칠한 직사각형의 넓이를 $x^{2}+ax+b$로 나타낼 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  let body = `<rect x="40" y="25" width="100" height="100" fill="none" stroke="#111" stroke-width="1.3" stroke-dasharray="4,3"/>`;
  body += `<rect x="40" y="25" width="75" height="135" fill="#cbd5e1" fill-opacity="0.7" stroke="#111" stroke-width="1.5"/>`;
  body += PT.text(90, 15, `x`, { fs: 12, italic: true });
  body += PT.text(128, 15, `${p}`, { fs: 12 });
  body += PT.text(24, 75, `x`, { fs: 12, italic: true });
  body += PT.text(24, 142, `${q}`, { fs: 12 });
  const figure = PT.svg(180, 175, body);
  const solution = `넓이는 $(x-${p})(x+${q})=x^{2}+${a}x${b}$이므로 $a+b=${a}+(${b})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_3_006":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 4), A = -randInt(2, 5), B = randInt(2, 5);
  const y2 = q * B, xy = p * B + q * A, x2 = p * A;
  const stem = `$(${p}x+${q}y)(Ax+By)$를 전개하여 간단히 하였을 때, $y^{2}$의 계수는 $${y2}$이고, $xy$의 계수는 $${xy}$이다. 이때 $x^{2}$의 계수를 구하시오.`;
  const solution = `$${q}B=${y2}$에서 $B=${B}$, $${p}B+${q}A=${xy}$에서 $A=${A}$이므로 $x^{2}$의 계수는 $${p}A=${x2}$이다.`;
  return { stem, choices: [], answer: String(x2), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_3_007":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 5);
  // (x-p)^2 + (2x+q)(x-1) - (-2x-1)(-2x+1) = -x^2 + (-2p+q-2)x + (p^2-q+1)
  const a = -1, b = -2 * p + q - 2, c = p * p - q + 1, ans = a - b - c;
  const stem = `$(x-${p})^{2}+(2x+${q})(x-1)-(-2x-1)(-2x+1)=ax^{2}+bx+c$일 때, $a-b-c$의 값을 구하시오.`;
  const solution = `좌변을 전개하면 $-x^{2}+(${b})x+(${c})$이므로 $a-b-c=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_3_008":function() {
  const _l_res = (function() {
  const k = pick([1, 2]);
  const corr = k === 1 ? `$(a+b)^{2}=a^{2}+2ab+b^{2}$` : `$(a-b)^{2}=a^{2}-2ab+b^{2}$`;
  const stem = `다음 그림을 이용하여 증명할 수 있는 곱셈 공식을 고르시오.`;
  let body = `<rect x="35" y="25" width="120" height="120" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>`;
  body += PT.line(115, 25, 115, 145, { sw: 1.1 });
  body += PT.line(35, 105, 155, 105, { sw: 1.1 });
  if (k === 1) {
    body += PT.text(75, 15, `a`, { fs: 12, italic: true });
    body += PT.text(135, 15, `b`, { fs: 12, italic: true });
    body += PT.text(22, 65, `a`, { fs: 12, italic: true });
    body += PT.text(22, 125, `b`, { fs: 12, italic: true });
    body += PT.text(75, 65, `a²`, { fs: 12 });
    body += PT.text(135, 65, `ab`, { fs: 12 });
    body += PT.text(75, 125, `ab`, { fs: 12 });
    body += PT.text(135, 125, `b²`, { fs: 12 });
  } else {
    body += `<rect x="35" y="25" width="80" height="80" fill="#cbd5e1" stroke="#111" stroke-width="1.2"/>`;
    body += PT.text(95, 15, `a`, { fs: 12, italic: true });
    body += PT.text(135, 158, `b`, { fs: 12, italic: true });
    body += PT.text(22, 85, `a`, { fs: 12, italic: true });
    body += PT.text(168, 125, `b`, { fs: 12, italic: true });
  }
  const figure = PT.svg(195, 175, body);
  const { choices, answer } = makeChoices(corr, [
    k === 1 ? `$(a-b)^{2}=a^{2}-2ab+b^{2}$` : `$(a+b)^{2}=a^{2}+2ab+b^{2}$`,
    `$(a+b)(a-b)=a^{2}-b^{2}$`,
    `$(x+a)(x+b)=x^{2}+(a+b)x+ab$`,
    `$(ax+b)(cx+d)=acx^{2}+(ad+bc)x+bd$`
  ]);
  const solution = `정사각형의 넓이를 분할하여 합하면 ${corr}을 유도할 수 있다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_3_009":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const c1 = `$(x+${k})^{2}$`; // 2k
  const c2 = `$(x-1)(x+${2 * k + 1})$`; // 2k
  const c3 = `$(2x+2)(x+${k - 1})$`; // 2k
  const c4 = `$(x+${2 * k - 1})(x+1)$`; // 2k
  const wrong = `$(x+${k + 1})(2x-1)$`; // 2k+1
  const { choices, answer } = makeChoices(wrong, [c1, c2, c3, c4]);
  const solution = `나머지 넷의 $x$의 계수는 모두 $${2 * k}$이고, $(x+${k + 1})(2x-1)$의 $x$의 계수는 $${2 * k + 1}$이다.`;
  return { stem: "다음 중 전개하였을 때, $x$의 계수가 나머지 넷과 다른 것을 고르시오.", choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_3_010":function() {
  const _l_res = (function() {
  const base = pick([200, 300, 400, 500]), p = randInt(2, 5), q = randInt(p + 1, 9);
  const n1 = base + p, n2 = base + q, prod = n1 * n2;
  const ans = base + base + (p + q);
  const stem = `다음은 $${n1}\\times ${n2}$을 곱셈 공식을 이용하여 계산하는 과정이다. $\\square$ 안에 들어갈 수의 합을 구하시오.\n$${n1}\\times ${n2}=(\\square+${p})(\\square+${q})=${base}^{2}+\\square\\times ${base}+${p * q}=${prod}$`;
  const solution = `세 $\\square$ 안에 들어갈 수는 차례로 $${base}$, $${base}$, $${p + q}$이므로 합은 $${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_3_011":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), b = -randInt(3, 8);
  const c = p * b, a = p + b, ansVal = a + b;
  const stem = `$x^{2}+ax${c}=(x+${p})(x+b)$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal + 1}$`, `$${b}$`, `$${a}$`, `$${-ansVal}$`
  ]);
  const solution = `$${p}b=${c}$에서 $b=${b}$, $a=${p}+(${b})=${a}$이므로 $a+b=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3d_u2_1_3_018":function() {
  const _l_res = (function() {
  const m = randInt(2, 5), rad = m * m - 1;
  // Wait: x = (sqrt(r)+1)/(sqrt(r)-1) or (m + sqrt(rad))/(m - sqrt(rad)) -> x+y = 2(m^2+rad)/(m^2-rad) = 2(2m^2-1)
  // Better: x = (sqrt(r)+k)/(sqrt(r)-k), y = (sqrt(r)-k)/(sqrt(r)+k) with r - k^2 = 2 -> x+y = r+k^2
  const cands = [
    { r: 3, k: 1, s: 4 },  // (sqrt(3)+1)/(sqrt(3)-1) + inv = 4 => sq=16
    { r: 5, k: 2, s: 18 }, // 5+4+5+4 = 18 => sq=324
    { r: 6, k: 2, s: 10 }, // (6+4)/1 = 10 => sq=100
    { r: 7, k: 2, s: 6 }   // (2*(7+4))/3 -> not int; use (7,1)->den=6? no
  ];
  const c = pick(cands.slice(0, 3));
  const ans = c.s * c.s;
  const stem = `$x=\\dfrac{\\sqrt{${c.r}}+${c.k}}{\\sqrt{${c.r}}-${c.k}}$, $y=\\dfrac{\\sqrt{${c.r}}-${c.k}}{\\sqrt{${c.r}}+${c.k}}$일 때, $x^{2}+2xy+y^{2}$의 값을 구하시오.`;
  const solution = `$x+y=${c.s}$이므로 $x^{2}+2xy+y^{2}=(x+y)^{2}=${c.s}^{2}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_1_001":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 5), r = randInt(2, 5), s = randInt(2, 6);
  // (x - y)(p x + q y - s) -> xy coef a = q - p, y^2 coef b = -q => a - b = 2q - p
  const a = q - p, b = -q, ansVal = a - b;
  const stem = `$(x-y)(${p}x+${q}y-${s})$를 전개한 식에서 $xy$의 계수를 $a$, $y^{2}$의 계수를 $b$라고 할 때, $a-b$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${a + b}$`, `$${-ansVal}$`, `$${a}$`, `$${ansVal + 2}$`
  ]);
  const solution = `전개식에서 $a=${q}-${p}=${a}$, $b=-${q}$이므로 $a-b=${a}-(${b})=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_1_002":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(1, 4), r = randInt(2, 4);
  // (px + qy)^2 - (rx + y)(rx - y) -> a = p^2 - r^2, b = q^2 + 1
  const a = p * p - r * r, b = q * q + 1, ans = a + b;
  const qs = q === 1 ? 'y' : `${q}y`;
  const stem = `$(${p}x+${qs})^{2}-(${r}x+y)(${r}x-y)$를 계산할 때, $x^{2}$의 계수를 $a$, $y^{2}$의 계수를 $b$라고 하자. 이때 $a+b$의 값을 구하시오.`;
  const solution = `전개하면 $(${p * p}-${r * r})x^{2}+${2 * p * q}xy+(${q * q}+1)y^{2}$이므로 $a=${a}$, $b=${b}$, $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_1_004":function() {
  const _l_res = (function() {
  const p = randInt(3, 8), q = randInt(1, p - 2);
  const wrong = `$(y+${p})(y-${q})=y^{2}-${p - q}y-${p * q}$`;
  const { choices, answer } = makeChoices(wrong, [
    `$(2a+1)^{2}=4a^{2}+4a+1$`,
    `$(3x-2)^{2}=9x^{2}-12x+4$`,
    `$(x+4)(x-4)=x^{2}-16$`,
    `$(2a-1)(3a+1)=6a^{2}-a-1$`
  ]);
  const solution = `$(y+${p})(y-${q})=y^{2}+${p - q}y-${p * q}$이므로 부호가 옳지 않다.`;
  return { stem: "다음 중 옳지 않은 것을 고르시오.", choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_1_006":function() {
  const _l_res = (function() {
  const p = randInt(3, 6), q = randInt(3, 6), r = randInt(2, 4), s = randInt(4, 8), wPath = pick([1, 2]);
  // (px + q - wPath)(rx + s - wPath)
  const q2 = q - wPath, s2 = s - wPath;
  const a = p * r, b = p * s2 + q2 * r, c = q2 * s2, ans = a + b + c;
  const stem = `다음 그림과 같이 가로의 길이가 $(${p}x+${q})\\,\\mathrm{m}$, 세로의 길이가 $(${r}x+${s})\\,\\mathrm{m}$인 직사각형 모양의 공원에 폭이 $${wPath}\\,\\mathrm{m}$로 일정한 산책로를 만들었다. 산책로를 제외한 공원의 넓이가 $(ax^{2}+bx+c)\\,\\mathrm{m}^{2}$일 때, $a+b+c$의 값을 구하시오. (단, $a, b, c$는 상수이다.)`;
  let body = `<rect x="35" y="20" width="170" height="105" fill="#bbf7d0" stroke="#111" stroke-width="1.5"/>`;
  body += `<rect x="35" y="65" width="170" height="16" fill="#ffffff" stroke="#111" stroke-width="1"/>`;
  body += `<rect x="110" y="20" width="16" height="105" fill="#ffffff" stroke="#111" stroke-width="1"/>`;
  body += PT.text(120, 140, `(${p}x+${q}) m`, { fs: 12 });
  body += PT.text(228, 72, `(${r}x+${s}) m`, { fs: 12 });
  body += PT.text(118, 11, `${wPath} m`, { fs: 11 });
  body += PT.text(20, 73, `${wPath} m`, { fs: 11 });
  const figure = PT.svg(260, 160, body);
  const solution = `산책로를 제외한 넓이는 $(${p}x+${q2})(${r}x+${s2})=${a}x^{2}+${b}x+${c}$이므로 $a+b+c=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_1_009":function() {
  const _l_res = (function() {
  const p = randInt(1, 4), q = randInt(2, 6);
  // -p < x < q => sqrt((x-q)^2) - sqrt((x+p)^2) = (q-x) - (x+p) = -2x + (q-p)
  const d = q - p;
  const ds = d === 0 ? '' : (d > 0 ? `+${d}` : `${d}`);
  const corr = `$-2x${ds}$`;
  const stem = `$-${p}<x<${q}$일 때, $\\sqrt{x^{2}-${2 * q}x+${q * q}}-\\sqrt{x^{2}+${2 * p}x+${p * p}}$를 간단히 한 것을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$2x${-d >= 0 ? '+' + (-d) : -d}$`, `$-${p + q}$`, `$${p + q}$`, `$2x+${p + q}$`
  ]);
  const solution = `$x-${q}<0$, $x+${p}>0$이므로 $(${q}-x)-(x+${p})=-2x${ds}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_1_010":function() {
  const _l_res = (function() {
  const a = randInt(2015, 2035);
  const stem = `$${a - 1}\\times ${a + 1}+1$이 어떤 자연수 $a$의 제곱일 때, $a$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${a}$`, [
    `$${a - 2}$`, `$${a - 1}$`, `$${a + 1}$`, `$${a + 2}$`
  ]);
  const solution = `$(${a}-1)(${a}+1)+1=${a}^{2}$이므로 $a=${a}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_1_013":function() {
  const _l_res = (function() {
  const d = randInt(3, 9), b = randInt(6, 15);
  const a = b + d;
  const perimSum = 4 * (a + b), areaDiff = a * a - b * b;
  const stem = `다음 그림과 같이 한 변의 길이가 각각 $a$와 $b$인 두 정사각형이 있다. 두 정사각형의 둘레의 길이의 합이 $${perimSum}$이고 넓이의 차가 $${areaDiff}$일 때, $a-b$의 값을 구하시오. (단, $a>b$)`;
  let body = `<rect x="30" y="25" width="90" height="90" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/>`;
  body += `<rect x="145" y="55" width="60" height="60" fill="#cbd5e1" stroke="#111" stroke-width="1.5"/>`;
  body += PT.text(75, 130, `a`, { fs: 13, italic: true });
  body += PT.text(175, 130, `b`, { fs: 13, italic: true });
  const figure = PT.svg(235, 150, body);
  const solution = `$4(a+b)=${perimSum}$에서 $a+b=${a + b}$이고, $a^{2}-b^{2}=(a+b)(a-b)=${areaDiff}$이므로 $a-b=${d}$이다.`;
  return { stem, choices: [], answer: String(d), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_2_001":function() {
  const _l_res = (function() {
  const k = pick([8, 16]);
  const a = k, b = 1, ans = a + b;
  const expr = k === 8 ? `(x^{4}+1)(x^{2}+1)(x+1)(x-1)` : `(x^{8}+1)(x^{4}+1)(x^{2}+1)(x+1)(x-1)`;
  const stem = `$${expr}=x^{a}-b$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  const solution = `합차 공식을 차례로 적용하면 $x^{${k}}-1$이므로 $a=${k}$, $b=1$, $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_2_002":function() {
  const _l_res = (function() {
  const cands = [
    { a: 6, b: 2, d: 4 },
    { a: 7, b: 3, d: 4 },
    { a: 10, b: 6, d: 4 },
    { a: 5, b: 2, d: 3 }
  ];
  const c = pick(cands);
  const corr = `$\\dfrac{${c.d}}{\\sqrt{${c.a}}-\\sqrt{${c.b}}}=\\sqrt{${c.a}}+\\sqrt{${c.b}}$`;
  const stem = `다음 중 분모를 유리화한 것으로 옳은 것을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$\\dfrac{2}{\\sqrt{3}}=\\dfrac{2}{3}$`,
    `$\\dfrac{1}{\\sqrt{5}-2}=-\\sqrt{5}+2$`,
    `$\\dfrac{1}{\\sqrt{6}+\\sqrt{2}}=\\sqrt{6}-\\sqrt{2}$`,
    `$\\dfrac{2-\\sqrt{3}}{2+\\sqrt{3}}=7-\\sqrt{3}$`
  ]);
  const solution = `$\\dfrac{${c.d}(\\sqrt{${c.a}}+\\sqrt{${c.b}})}{${c.a}-${c.b}}=\\sqrt{${c.a}}+\\sqrt{${c.b}}$이 옳다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_2_003":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const c1 = `$(x+${k})^{2}$`; // 2k
  const c2 = `$(x+${3 * k})(x-${k})$`; // 2k
  const c3 = `$(2x-${k})(2x+${2 * k})$`; // 2k
  const c4 = `$(x+1)(2x+${2 * k - 2})$`; // 2k
  const wrong = `$(x-${2 * k + 1})(x+1)$`; // -2k
  const { choices, answer } = makeChoices(wrong, [c1, c2, c3, c4]);
  const solution = `나머지 넷의 $x$의 계수는 모두 $${2 * k}$이고, $(x-${2 * k + 1})(x+1)$의 $x$의 계수는 $-${2 * k}$이다.`;
  return { stem: "다음 중에서 전개한 식의 $x$의 계수가 나머지 넷과 다른 하나를 고르시오.", choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_2_004":function() {
  const _l_res = (function() {
  const a = randInt(2, 5);
  const corr = `$(-x+${a}y)(-x-${a}y)=x^{2}-${a * a}y^{2}$`;
  const stem = `다음 중 식을 바르게 전개한 것을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$(-x+${a}y)^{2}=x^{2}+${2 * a}xy+${a * a}y^{2}$`,
    `$(x-${a})(${a}-x)=x^{2}-${a * a}$`,
    `$\\left(3x-\\dfrac{1}{3}\\right)^{2}=9x^{2}-x+\\dfrac{1}{9}$`,
    `$(3x+1)(2x-3)=6x^{2}-5x-3$`
  ]);
  const solution = `$(-x+${a}y)(-x-${a}y)=(-x)^{2}-(${a}y)^{2}=x^{2}-${a * a}y^{2}$이 옳다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_2_005":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(2, 5), a = randInt(2, 5);
  // (px - a)(qx + 4) = pq x^2 + (4p - aq)x - 4a
  const r = randInt(3, 6);
  const b = p * r - a * q, c = a * r, ans = a - b;
  const bs = b >= 0 ? `+${b}x` : `${b}x`;
  const stem = `$(${p}x-a)(${q}x+${r})$을 전개한 식이 $${p * q}x^{2}${bs}-${c}$일 때, $a-b$의 값을 구하시오. (단, $a, b$는 상수)`;
  const solution = `$-${r}a=-${c}$에서 $a=${a}$, $b=${p}\\times ${r}-${a}\\times ${q}=${b}$이므로 $a-b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_2_006":function() {
  const _l_res = (function() {
  const p = randInt(4, 7), q = randInt(2, 4), r = randInt(1, 3), s = randInt(1, 3);
  // (pa - rb)(qa - sb) = pq a^2 - (ps + qr)ab + rs b^2
  const A = p * q, B = p * s + q * r, C = r * s;
  const rs = r === 1 ? 'b' : `${r}b`, ss = s === 1 ? 'b' : `${s}b`;
  const corr = `$${A}a^{2}-${B}ab+${C}b^{2}$`;
  const stem = `다음 그림과 같이 가로와 세로의 길이가 각각 $${p}a$, $${q}a$인 직사각형을 네 개의 작은 직사각형으로 나누었을 때, 어두운 부분의 넓이를 고르시오.`;
  let body = `<rect x="35" y="25" width="150" height="90" fill="#ffffff" stroke="#111" stroke-width="1.4"/>`;
  body += `<rect x="35" y="25" width="110" height="62" fill="#94a3b8" stroke="#111" stroke-width="1.2"/>`;
  body += PT.line(145, 25, 145, 115, { sw: 1 });
  body += PT.line(35, 87, 185, 87, { sw: 1 });
  body += PT.text(110, 15, `${p}a`, { fs: 12 });
  body += PT.text(165, 128, rs, { fs: 12 });
  body += PT.text(20, 70, `${q}a`, { fs: 12 });
  body += PT.text(198, 100, ss, { fs: 12 });
  const figure = PT.svg(220, 145, body);
  const { choices, answer } = makeChoices(corr, [
    `$${A}a^{2}-${B}ab+${C - 2}b^{2}$`,
    `$${A}a^{2}-${B - 2}ab+${C}b^{2}$`,
    `$${A}a^{2}+${B}ab+${C}b^{2}$`,
    `$${A}a^{2}-${B}ab$`
  ]);
  const solution = `어두운 부분의 넓이는 $(${p}a-${rs})(${q}a-${ss})=${A}a^{2}-${B}ab+${C}b^{2}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_2_008":function() {
  const _l_res = (function() {
  const pairs = [[6, 2], [7, 3], [5, 2], [7, 2]];
  const [a, b] = pick(pairs);
  const k = randInt(2, 5);
  // x = sqrt(a)+sqrt(b), y = sqrt(a)-sqrt(b) => x+y = 2 sqrt(a), xy = a-b
  // x^2 + y^2 + k xy = (x+y)^2 + (k-2)xy = 4a + (k-2)(a-b)
  const ans = 4 * a + (k - 2) * (a - b);
  const stem = `$x=\\sqrt{${a}}+\\sqrt{${b}}$, $y=\\sqrt{${a}}-\\sqrt{${b}}$일 때, $x^{2}+y^{2}+${k}xy$의 값을 구하시오.`;
  const solution = `$x+y=2\\sqrt{${a}}$, $xy=${a - b}$이므로 $x^{2}+y^{2}+${k}xy=(x+y)^{2}+${k - 2}xy=${4 * a}+${(k - 2) * (a - b)}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_2_010":function() {
  const _l_res = (function() {
  const a = randInt(35, 65), b = randInt(5, 12);
  const ansVal = a - b;
  const stem = `$\\sqrt{${a}^{2}-${2 * b}\\times ${a}+${b}^{2}}$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 10}$`, `$${ansVal - 5}$`, `$${ansVal + 5}$`, `$${a + b}$`
  ]);
  const solution = `$\\sqrt{(${a}-${b})^{2}}=${a}-${b}=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_2_011":function() {
  const _l_res = (function() {
  const p = randInt(1, 4), q = randInt(3, 8);
  // -p < x < q => sqrt((x-q)^2) + sqrt((x+p)^2) = (q-x) + (x+p) = p+q
  const ansVal = p + q;
  const stem = `$-${p}<x<${q}$일 때, $\\sqrt{x^{2}-${2 * q}x+${q * q}}+\\sqrt{x^{2}+${2 * p}x+${p * p}}$을 간단히 한 것을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$-2x-${ansVal}$`, `$-2x+${ansVal}$`, `$2x-${ansVal}$`, `$2x+${ansVal}$`
  ]);
  const solution = `$x-${q}<0$, $x+${p}>0$이므로 $(${q}-x)+(x+${p})=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_2_016":function() {
  const _l_res = (function() {
  const p = randInt(2, 6), q = randInt(p + 1, 8);
  const s = p + q, prod = p * q;
  const corr = `$2x-${s}$`;
  const stem = `$x$의 계수가 $1$인 두 일차식의 곱이 $x^{2}-${s}x+${prod}$일 때, 이 두 일차식의 합을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$2x-${s + 2}$`, `$2x-${s + 1}$`, `$2x-${s - 2}$`, `$2x+${s}$`
  ]);
  const solution = `$x^{2}-${s}x+${prod}=(x-${p})(x-${q})$이므로 합은 $(x-${p})+(x-${q})=2x-${s}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_3_001":function() {
  const _l_res = (function() {
  const k = randInt(16, 22);
  // (4-x)(3x-5) = -3x^2 + 17x - 20 -> max box!
  const p = randInt(4, 6), q = randInt(3, 5);
  // (p-x)(3x-q) -> x coef = 3p + q >= 15
  const maxBox = 3 * p + q;
  const corr = `$(${p}-x)(3x-${q})=-3x^{2}+\\square x-${p * q}$`;
  const { choices, answer } = makeChoices(corr, [
    `$(4x-y)^{2}=\\square x^{2}-8xy+y^{2}$`,
    `$(-x-5y)^{2}=x^{2}+\\square xy+25y^{2}$`,
    `$(x+12)(x+3)=x^{2}+\\square x+36$`,
    `$(2x+4)(3x-2)=6x^{2}+\\square x-8$`
  ]);
  const solution = `각 식의 $\\square$에 들어갈 수는 $16$, $10$, $15$, $8$, $${maxBox}$(순서 무관) 중 가장 큰 것은 $${maxBox}$이다.`;
  return { stem: "다음 중에서 $\\square$ 안에 들어갈 수가 가장 큰 것을 고르시오.", choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_3_004":function() {
  const _l_res = (function() {
  const a = randInt(2, 6);
  const b = -2 * a, c = 2 * a * a, ans = a - b;
  const stem = `한 변의 길이가 $2x$인 정사각형에서 가로의 길이를 $a$만큼 늘리고 세로의 길이를 $2a$만큼 줄여서 만든 직사각형의 넓이가 $4x^{2}+bx-${c}$일 때, $a-b$의 값을 구하시오. (단, $a$와 $b$는 수이고 $a>0$이다.)`;
  const solution = `$(2x+a)(2x-2a)=4x^{2}-2ax-2a^{2}$이므로 $-2a^{2}=-${c}$에서 $a=${a}$, $b=-2a=${b}$이다. 따라서 $a-b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_3_006":function() {
  const _l_res = (function() {
  const x = randInt(6, 10), y = randInt(2, x - 2);
  const perimSum = 4 * (x + y), areaSum = x * x + y * y;
  const xy = x * y, ansVal = 16 * xy;
  const stem = `다음 그림과 같이 한 변의 길이가 각각 $x$와 $y$인 두 정사각형이 있다. 두 정사각형의 둘레의 길이의 합은 $${perimSum}$이고, 넓이의 합은 $${areaSum}$이다. 두 정사각형의 둘레의 길이의 곱을 고르시오.`;
  let body = `<rect x="30" y="25" width="80" height="80" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/>`;
  body += `<rect x="135" y="55" width="50" height="50" fill="#cbd5e1" stroke="#111" stroke-width="1.5"/>`;
  body += PT.text(70, 120, `x`, { fs: 13, italic: true });
  body += PT.text(160, 120, `y`, { fs: 13, italic: true });
  const figure = PT.svg(215, 140, body);
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 16}$`, `$${ansVal - 8}$`, `$${ansVal + 16}$`, `$${ansVal + 32}$`
  ]);
  const solution = `$x+y=${x + y}$, $x^{2}+y^{2}=${areaSum}$에서 $2xy=${(x + y) * (x + y) - areaSum}$이므로 $xy=${xy}$이다. 따라서 둘레의 곱은 $16xy=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_3_007":function() {
  const _l_res = (function() {
  const x = randInt(3, 6), y = randInt(1, x - 1);
  const d = x - y, s2 = x * x + y * y, ans = x * x * x * x + y * y * y * y;
  const stem = `$x-y=${d}$, $x^{2}+y^{2}=${s2}$일 때, $x^{4}+y^{4}$의 값을 구하시오.`;
  const solution = `$xy=\\dfrac{(x^{2}+y^{2})-(x-y)^{2}}{2}=${x * y}$이므로 $x^{4}+y^{4}=(x^{2}+y^{2})^{2}-2x^{2}y^{2}=${s2}^{2}-2(${x * y})^{2}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_3_009":function() {
  const _l_res = (function() {
  const a = randInt(2, 4), b = randInt(2, 5), c = randInt(a + 1, a + 3), d = randInt(b + 1, b + 4);
  // A = (ax+b)^2, B = (cx+d)^2, B - A = (c^2-a^2)x^2 + 2(cd-ab)x + (d^2-b^2)
  const A2 = a * a, A1 = 2 * a * b, A0 = b * b;
  const D2 = c * c - a * a, D1 = 2 * (c * d - a * b), D0 = d * d - b * b;
  const corr = `$${c}x+${d}$`;
  const stem = `다음 그림과 같이 색과 크기가 다른 정사각형 모양의 두 색종이 $A$, $B$를 겹쳐 놓았다. 색종이 $A$의 넓이는 $${A2}x^{2}+${A1}x+${A0}$이고, 색종이 $B$에서 색종이 $A$와 겹쳐지지 않은 부분의 넓이는 $${D2}x^{2}+${D1}x+${D0}$이다. 색종이 $B$의 한 변의 길이를 고르시오.`;
  let body = `<rect x="35" y="30" width="90" height="90" fill="#cbd5e1" stroke="#111" stroke-width="1.4"/>`;
  body += `<rect x="75" y="45" width="70" height="70" fill="#fde68a" stroke="#111" stroke-width="1.4"/>`;
  body += PT.text(55, 50, `B`, { fs: 12 });
  body += PT.text(115, 80, `A`, { fs: 12 });
  const figure = PT.svg(185, 140, body);
  const { choices, answer } = makeChoices(corr, [
    `$${c}x+${d - 1}$`, `$${c}x+${d + 1}$`, `$${c - 1}x+${d}$`, `$${c * c}x+${d}$`
  ]);
  const solution = `색종이 $B$의 넓이는 두 넓이의 합인 $${c * c}x^{2}+${2 * c * d}x+${d * d}=(${c}x+${d})^{2}$이므로 한 변의 길이는 $${c}x+${d}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3e_u2_1_3_017":function() {
  const _l_res = (function() {
  const N = pick([16, 20, 28, 32]);
  const poss = new Set();
  for (let i = 1; i <= N; i++) {
    if (N % i === 0) {
      poss.add(i - N / i);
      poss.add(N / i - i);
    }
  }
  const vals = shuffle(Array.from(poss).filter(v => v !== 0)).slice(0, 4);
  let wrong = 3;
  while (poss.has(wrong) || vals.includes(wrong)) wrong++;
  const stem = `$a$와 $b$가 정수일 때, 등식 $x^{2}+mx-${N}=(x+a)(x+b)$를 만족시키는 상수 $m$의 값이 될 수 없는 것을 고르시오.`;
  const { choices, answer } = makeChoices(`$${wrong}$`, vals.map(v => `$${v}$`));
  const solution = `$ab=-${N}$인 두 정수 $a$, $b$에 대하여 $m=a+b$가 될 수 없는 값은 $${wrong}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_1_001":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 6), r = randInt(2, 5);
  // (x - p y + q)(x + r y) = x^2 + (r-p)xy - pr y^2 + q x + qr y
  const A = q, B = r - p, C = q * r, ansVal = A + B + C;
  const stem = `$(x-${p}y+${q})(x+${r}y)$를 전개한 식에서 $x$의 계수를 $A$, $xy$의 계수를 $B$, $y$의 계수를 $C$라 할 때, $A+B+C$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 4}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${ansVal + 4}$`
  ]);
  const solution = `$A=${A}$, $B=${r}-${p}=${B}$, $C=${C}$이므로 $A+B+C=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_1_002":function() {
  const _l_res = (function() {
  const a = randInt(6, 12), b = randInt(2, 5);
  const ans = a * a - b * b;
  const stem = `다음 그림과 같이 한 변의 길이가 $${a}$인 정사각형을 대각선을 따라 자른 후 직각을 낀 변의 길이가 $${b}$인 직각이등변삼각형 $2$개를 잘라 내어 새로운 직사각형을 만들었다. 이때 새로 만든 직사각형의 넓이를 구하시오.`;
  let body = `<rect x="30" y="25" width="90" height="90" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>`;
  body += PT.line(30, 115, 120, 25, { sw: 1.2, dash: '4,3' });
  body += PT.text(75, 128, `${a}`, { fs: 12 });
  body += PT.text(18, 70, `${a}`, { fs: 12 });
  body += PT.text(135, 70, `→`, { fs: 16 });
  body += `<rect x="155" y="45" width="95" height="55" fill="#cbd5e1" stroke="#111" stroke-width="1.4"/>`;
  const figure = PT.svg(270, 145, body);
  const solution = `새 직사각형의 넓이는 $${a}^{2}-2\\times\\left(\\dfrac{1}{2}\\times ${b}^{2}\\right)=${a}^{2}-${b}^{2}=(${a}+${b})(${a}-${b})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_1_003":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(1, 3), r = randInt(2, 4), s = randInt(2, 5);
  // (px - qy)^2 - (rx + sy)(rx - sy) -> x=1, y=1 gives a+b+c = (p-q)^2 - (r^2-s^2)
  const ans = (p - q) * (p - q) - (r * r - s * s);
  const qs = q === 1 ? 'y' : `${q}y`;
  const stem = `다항식 $(${p}x-${qs})^{2}-(${r}x+${s}y)(${r}x-${s}y)$를 계산하면 $ax^{2}+bxy+cy^{2}$일 때, $a+b+c$의 값을 구하시오. (단, $a, b, c$는 상수이다.)`;
  const solution = `$x=1$, $y=1$을 대입하면 $a+b+c=(${p}-${q})^{2}-(${r * r}-${s * s})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_1_004":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(2, 5);
  // (px + a/2)(x + 1/q) -> x coef: p/q + a/2, const: a/(2q)
  // p/q + a/2 = 2 * a/(2q) = a/q => a(1/q - 1/2) = p/q
  // Choose q = 4: p/4 + a/2 = 2 * a/8 = a/4 => a/4 = -p/4 => a = -p!
  const a = -p;
  const stem = `$\\left(${p}x+\\dfrac{1}{2}a\\right)\\left(x+\\dfrac{1}{4}\\right)$의 전개식에서 $x$의 계수가 상수항의 $2$배일 때, 상수 $a$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${a}$`, [
    `$${-a}$`, `$${a + 1}$`, `$${a - 1}$`, `$${2 * p}$`
  ]);
  const solution = `$\\dfrac{${p}}{4}+\\dfrac{a}{2}=2\\cdot\\dfrac{a}{8}$이므로 $\\dfrac{a}{4}=-\\dfrac{${p}}{4}$에서 $a=${a}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_1_005":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(1, 3), r = randInt(1, 3), s = randInt(1, 3);
  // edges: 2x+p, 3x-q, x-r -> at x=1: a+b+c = 2*((2+p)*(3-q) + (3-q)*(1-r) + (1-r)*(2+p))
  const v1 = 2 + p, v2 = 3 - q, v3 = 1 - r;
  const ans = 2 * (v1 * v2 + v2 * v3 + v3 * v1);
  const stem = `다음 그림과 같은 직육면체의 겉넓이를 $ax^{2}+bx+c$라 할 때, $a+b+c$의 값을 구하시오. (단, $a, b, c$는 상수이다.)`;
  let body = `<rect x="40" y="55" width="110" height="75" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>`;
  body += `<polygon points="40,55 75,30 185,30 150,55" fill="#f1f5f9" stroke="#111" stroke-width="1.4"/>`;
  body += `<polygon points="150,55 185,30 185,105 150,130" fill="#cbd5e1" stroke="#111" stroke-width="1.4"/>`;
  body += PT.text(95, 145, `2x+${p}`, { fs: 12 });
  body += PT.text(178, 122, `3x-${q}`, { fs: 12 });
  body += PT.text(22, 92, `x-${r}`, { fs: 12 });
  const figure = PT.svg(220, 165, body);
  const solution = `겉넓이 식에 $x=1$을 대입하면 $a+b+c=2(${v1}\\cdot ${v2}+${v2}\\cdot ${v3}+${v3}\\cdot ${v1})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_1_006":function() {
  const _l_res = (function() {
  const p = randInt(3, 6), q = randInt(2, 4), wPath = pick([1, 2]);
  // (p a - w)(q a - w) = pq a^2 - w(p+q)a + w^2
  const A = p * q, B = wPath * (p + q), C = wPath * wPath;
  const corr = `$(${A}a^{2}-${B}a+${C})\\,\\mathrm{m}^{2}$`;
  const stem = `다음 그림과 같이 가로의 길이가 $${p}a\\,\\mathrm{m}$, 세로의 길이가 $${q}a\\,\\mathrm{m}$인 직사각형 모양의 화단 안에 폭이 $${wPath}\\,\\mathrm{m}$인 길을 만들었다. 길을 제외한 화단의 넓이를 고르시오.`;
  let body = `<rect x="35" y="20" width="160" height="95" fill="#bbf7d0" stroke="#111" stroke-width="1.4"/>`;
  body += `<rect x="35" y="60" width="160" height="16" fill="#ffffff" stroke="#111" stroke-width="1"/>`;
  body += `<rect x="105" y="20" width="16" height="95" fill="#ffffff" stroke="#111" stroke-width="1"/>`;
  body += PT.text(115, 130, `${p}a m`, { fs: 12 });
  body += PT.text(215, 68, `${q}a m`, { fs: 12 });
  body += PT.text(113, 11, `${wPath} m`, { fs: 11 });
  const figure = PT.svg(245, 145, body);
  const { choices, answer } = makeChoices(corr, [
    `$(${A}a^{2}+${B}a+${C})\\,\\mathrm{m}^{2}$`,
    `$(${A}a^{2}-${B}a-${C})\\,\\mathrm{m}^{2}$`,
    `$(${A - 2}a^{2}+${B - 2}a+${C + 4})\\,\\mathrm{m}^{2}$`,
    `$(${A - 2}a^{2}-${B - 2}a+${C + 4})\\,\\mathrm{m}^{2}$`
  ]);
  const solution = `길을 제외한 넓이는 $(${p}a-${wPath})(${q}a-${wPath})=${A}a^{2}-${B}a+${C}\\,\\mathrm{m}^{2}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_1_007":function() {
  const _l_res = (function() {
  const n = randInt(2005, 2025), d = randInt(2, 5);
  const stem = `$${n - d}\\times ${n + d}+${d * d}$는 어떤 자연수를 제곱한 수와 같을 때, 이 자연수를 구하시오.`;
  const solution = `$(${n}-${d})(${n}+${d})+${d}^{2}=${n}^{2}$이므로 구하는 자연수는 $${n}$이다.`;
  return { stem, choices: [], answer: String(n), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_1_008":function() {
  const _l_res = (function() {
  const cands = [
    { r: 3, k: 1, s: 4 },  // (sqrt(3)-1)/(sqrt(3)+1) + inv = 4 => s^2-2 = 14
    { r: 6, k: 2, s: 10 }, // 98
    { r: 5, k: 2, s: 18 }  // 322
  ];
  const c = pick(cands);
  const ansVal = c.s * c.s - 2;
  const stem = `$x=\\dfrac{\\sqrt{${c.r}}-${c.k}}{\\sqrt{${c.r}}+${c.k}}$, $y=\\dfrac{\\sqrt{${c.r}}+${c.k}}{\\sqrt{${c.r}}-${c.k}}$일 때, $\\dfrac{y}{x}+\\dfrac{x}{y}$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${ansVal + 4}$`, `$${c.s * c.s}$`
  ]);
  const solution = `$xy=1$, $x+y=${c.s}$이므로 $\\dfrac{y}{x}+\\dfrac{x}{y}=\\dfrac{x^{2}+y^{2}}{xy}=(x+y)^{2}-2xy=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_1_018":function() {
  const _l_res = (function() {
  const m = randInt(2, 5), rad = m * m - 1;
  // x - y = 2 sqrt(rad) => (x-y)^2 = 4*rad
  const ans = 4 * rad;
  const stem = `$x=\\dfrac{1}{${m}-\\sqrt{${rad}}}$, $y=\\dfrac{1}{${m}+\\sqrt{${rad}}}$일 때, $x^{2}-2xy+y^{2}$의 값을 구하시오.`;
  const solution = `$x=${m}+\\sqrt{${rad}}$, $y=${m}-\\sqrt{${rad}}$이므로 $x^{2}-2xy+y^{2}=(x-y)^{2}=(2\\sqrt{${rad}})^{2}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_2_001":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 6);
  // (a+p)(b+q) ->Wait: in figure, a, b, 3, 2 -> (a-3)(b-2)? No: p+q+r = 7 -> -3 - 2 + 6? Wait: if (a+3)(b+2) = ab + 2a + 3b + 6 -> 2+3+6=11; if (a-3)(b+2)? 2-3-6=-7; if (a+3)(b-2)? -2+3-6=-5; if (a+2)(b-3)? No, let's check: 3+2+2=7? If (a+3)(b+2)-...
  // Actually, if shaded is (a+p)(b+q) with p>0, q>0: ab + qa + pb + pq => p+q+r = q+p+pq!
  const ans = p + q + p * q;
  const stem = `다음 그림과 같은 직사각형에서 색칠한 부분의 넓이가 $ab+pa+qb+r$일 때, $p+q+r$의 값을 구하시오. (단, $p, q, r$는 상수이다.)`;
  let body = `<rect x="35" y="25" width="150" height="100" fill="#cbd5e1" stroke="#111" stroke-width="1.5"/>`;
  body += PT.line(135, 25, 135, 125, { sw: 1 });
  body += PT.line(35, 85, 185, 85, { sw: 1 });
  body += PT.text(85, 15, `a`, { fs: 12, italic: true });
  body += PT.text(160, 15, `${p}`, { fs: 12 });
  body += PT.text(22, 55, `b`, { fs: 12, italic: true });
  body += PT.text(22, 105, `${q}`, { fs: 12 });
  const figure = PT.svg(215, 145, body);
  const solution = `직사각형의 넓이는 $(a+${p})(b+${q})=ab+${q}a+${p}b+${p * q}$이므로 $p+q+r=${q}+${p}+${p * q}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_2_002":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(2, 5), r = randInt(1, 3);
  // (x+py)(x-py) - (qx-ry)(qx+ry) = (1-q^2)x^2 + (r^2-p^2)y^2
  const a = 1 - q * q, b = r * r - p * p, ans = a + b;
  const rs = r === 1 ? 'y' : `${r}y`;
  const stem = `$(x+${p}y)(x-${p}y)-(${q}x-${rs})(${q}x+${rs})$를 전개하면 $ax^{2}+by^{2}$일 때, $a+b$의 값을 구하시오. (단, $a, b$는 상수이다.)`;
  const solution = `$(x^{2}-${p * p}y^{2})-(${q * q}x^{2}-${r * r}y^{2})=${a}x^{2}+(${b})y^{2}$이므로 $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_2_003":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 5);
  const wrong = `$(${p}x-${q})^{2}=${p * p}x^{2}-${p * q}x+${q * q}$`;
  const { choices, answer } = makeChoices(wrong, [
    `$(a+5)^{2}=a^{2}+10a+25$`,
    `$(2a+7b)(2a-7b)=4a^{2}-49b^{2}$`,
    `$(2x+1)(x-3)=2x^{2}-5x-3$`,
    `$\\left(x-\\dfrac{1}{2}\\right)\\left(x+\\dfrac{1}{4}\\right)=x^{2}-\\dfrac{1}{4}x-\\dfrac{1}{8}$`
  ]);
  const solution = `$(${p}x-${q})^{2}=${p * p}x^{2}-${2 * p * q}x+${q * q}$이므로 $x$의 계수가 틀렸다.`;
  return { stem: "다음 식 중에서 바르게 전개되지 않은 것을 고르시오.", choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_2_004":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), a = randInt(2, 5), b = randInt(2, 5), q = randInt(2, 4);
  // (px - a)(bx + q) = pb x^2 + (pq - ab)x - aq = pb x^2 - c x - aq => c = ab - pq
  const c = a * b - p * q, ans = a + b + c;
  const cs = c >= 0 ? `-${c}x` : `+${-c}x`;
  const stem = `$(${p}x-a)(bx+${q})$를 전개한 식이 $${p * b}x^{2}${cs}-${a * q}$일 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오.`;
  const solution = `$${p}b=${p * b}$에서 $b=${b}$, $-${q}a=-${a * q}$에서 $a=${a}$, $c=${a}\\times ${b}-${p}\\times ${q}=${c}$이므로 $a+b+c=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_2_007":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 4), k = randInt(2, 5), r = pick([2, 3, 5]);
  // (p + q sqrt(r))(a - k sqrt(r)) is rational => -pk + qa = 0 => choose p = q*m so a = m*k
  const m = randInt(1, 3), pp = q * m, a = m * k;
  const A = pp * a - q * k * r;
  const stem = `$a$가 유리수이고 $A=(${pp}+${q}\\sqrt{${r}})(a-${k}\\sqrt{${r}})$이 유리수일 때, $A$의 값을 구하시오.`;
  const solution = `무리수 부분이 $0$이어야 하므로 $(-${pp * k}+${q}a)\\sqrt{${r}}=0$에서 $a=${a}$이다. 따라서 $A=${pp * a}-${q * k * r}=${A}$이다.`;
  return { stem, choices: [], answer: String(A), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_2_008":function() {
  const _l_res = (function() {
  const cands = [
    { c: 4, r: 3, k: 7 },  // 48 - 49 = -1 => -1/(4sqrt(3)+7) = 4sqrt(3)-7 => a=-7, b=4, a+b=-3
    { c: 2, r: 3, k: 3 },  // 12 - 9 = 3 -> no, want |c^2 r - k^2| = 1: (2,5,4)->20-16=4; (3,2,4)->18-16=2
    { c: 2, r: 2, k: 3 },  // 8 - 9 = -1 => a=-3, b=2, a+b=-1
    { c: 3, r: 2, k: 4 }   // 18 - 16 = 2 -> skip; (4,2,5)->32-25=7
  ];
  const s = pick([
    { c: 4, r: 3, k: 7 }, // 48 - 49 = -1 => a=-7, b=4, sum=-3
    { c: 2, r: 2, k: 3 }, // 8 - 9 = -1 => a=-3, b=2, sum=-1
    { c: 5, r: 2, k: 7 }  // 50 - 49 = 1 -> -1/(...) = -(5sqrt(2)-7) = 7-5sqrt(2) => a=7, b=-5, sum=2
  ]);
  const den = s.c * s.c * s.r - s.k * s.k; // -1 or 1
  const a = s.k / den, b = -s.c / den;
  const ansVal = a + b;
  const stem = `$a$, $b$가 유리수이고 $-\\dfrac{1}{${s.c}\\sqrt{${s.r}}+${s.k}}=a+b\\sqrt{${s.r}}$일 때, $a+b$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${-ansVal}$`, `$${a - b}$`, `$${b - a}$`, `$${ansVal + 4}$`
  ]);
  const solution = `분모를 유리화하면 $a=${a}$, $b=${b}$이므로 $a+b=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_2_017":function() {
  const _l_res = (function() {
  // 2x^2 + 5x + 2 = 9 tiles -> (2x+1)(x+2) -> perim 6x+6
  // 2x^2 + 4x + 3 = 9 tiles? no; x^2 + 5x + 3? no -> (x+2)(x+2) = x^2+4x+4 = 9 tiles -> perim 4x+8
  const s = pick([
    { a: 2, b: 1, c: 2 }, // 2x^2 + 5x + 2 = 9 tiles, perim = 6x+6
    { a: 1, b: 2, c: 2 }  // x^2 + 4x + 4 = 9 tiles, perim = 4x+8
  ]);
  const n2 = s.a, n1 = s.a * s.c + s.b, n0 = s.b * s.c;
  const px = 2 * (s.a + 1), pc = 2 * (s.b + s.c);
  const corr = `$${px}x+${pc}$`;
  const stem = `다음 그림과 같이 넓이가 $x^{2}$, $x$, $1$인 대수 막대 $9$개를 빈틈없이 겹치지 않게 이어 붙여 하나의 직사각형을 만들려고 한다. 이 직사각형의 둘레의 길이를 고르시오.`;
  let body = PT.text(15, 25, `x²: ${n2}개, x: ${n1}개, 1: ${n0}개`, { fs: 12, anchor: 'start' });
  body += `<rect x="20" y="45" width="36" height="36" fill="#93c5fd" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(38, 63, `x²`, { fs: 11 });
  body += `<rect x="70" y="45" width="14" height="36" fill="#fde68a" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(77, 63, `x`, { fs: 10 });
  body += `<rect x="98" y="56" width="14" height="14" fill="#fca5a5" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(105, 63, `1`, { fs: 10 });
  const figure = PT.svg(250, 95, body);
  const { choices, answer } = makeChoices(corr, [
    `$${px}x+${pc - 3}$`, `$${px}x+${pc + 3}$`, `$${s.a + 1}x+${pc}$`, `$${px}x+${pc + 6}$`
  ]);
  const solution = `넓이의 합이 $${n2 === 1 ? '' : n2}x^{2}+${n1}x+${n0}=(${s.a === 1 ? '' : s.a}x+${s.b})(x+${s.c})$이므로 둘레는 $${px}x+${pc}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_2_018":function() {
  const _l_res = (function() {
  const k = pick([1000, 2000, 3000]), d = randInt(3, 8);
  const x = k + d, ansVal = k * k;
  const stem = `$x=${x}$일 때, $x^{2}-${2 * d}x+${d * d}$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal / 10}$`, `$${ansVal - 10000}$`, `$${ansVal + 1000}$`, `$${ansVal + 10000}$`
  ]);
  const solution = `$x^{2}-${2 * d}x+${d * d}=(x-${d})^{2}=${k}^{2}=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_3_001":function() {
  const _l_res = (function() {
  const a = randInt(2, 5);
  const ans = 2; // ㄷ, ㅁ true
  const stem = `다음 중에서 옳은 것의 개수를 구하시오.\nㄱ. $(-x-${a}y)^{2}=x^{2}-${2 * a}xy+${a * a}y^{2}$\nㄴ. $(-a+7)(7+a)=a^{2}-49$\nㄷ. $\\left(4a+\\dfrac{1}{2}b\\right)\\left(2a+\\dfrac{1}{4}b\\right)=8a^{2}+2ab+\\dfrac{1}{8}b^{2}$\nㄹ. $\\left(x-\\dfrac{1}{3}\\right)^{2}=x^{2}-\\dfrac{1}{3}x+\\dfrac{1}{9}$\nㅁ. $(-3x+2)(4x-1)=-12x^{2}+11x-2$`;
  const solution = `옳은 것은 ㄷ, ㅁ의 $2$개이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_3_002":function() {
  const _l_res = (function() {
  const N = pick([18, 20, 24, 30]);
  const poss = new Set();
  for (let i = 1; i <= N; i++) {
    if (N % i === 0) {
      poss.add(i - N / i);
      poss.add(N / i - i);
    }
  }
  const vals = shuffle(Array.from(poss).filter(v => v !== 0)).slice(0, 4);
  let wrong = 4;
  while (poss.has(wrong) || vals.includes(wrong)) wrong++;
  const stem = `$A$, $B$, $C$가 정수이고 $(x+A)(x+B)$를 전개하였더니 $x^{2}+Cx-${N}$이 되었다. 다음 중에서 $C$의 값이 될 수 없는 것을 고르시오.`;
  const { choices, answer } = makeChoices(`$${wrong}$`, vals.map(v => `$${v}$`));
  const solution = `$AB=-${N}$인 두 정수 $A$, $B$에 대하여 $C=A+B$가 될 수 없는 값은 $${wrong}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_3_003":function() {
  const _l_res = (function() {
  const p = randInt(4, 8), A = -randInt(2, 5);
  const B = -p * A, xc1 = A - p;
  const q = randInt(2, 4), C = randInt(3, 6);
  // (qx-1)(Cx+5) = qC x^2 + (5q - C)x - 5
  const xc2 = 5 * q - C;
  const ans = A + B + C;
  const stem = `원준이는 $(x-${p})(x+3)$을 전개하는데 $x+3$의 상수항 $3$을 $A$로 잘못 보고 풀어서 $x^{2}${xc1}x+B$로 전개하였고, 서윤이는 $(${q}x-1)(2x+5)$를 전개하는데 $2x+5$의 $x$의 계수 $2$를 $C$로 잘못 보고 풀어서 $${q}Cx^{2}+${xc2}x-5$로 전개하였다. 이때 상수 $A$, $B$, $C$에 대하여 $A+B+C$의 값을 구하시오.`;
  const solution = `$A-${p}=${xc1}$에서 $A=${A}$, $B=-${p}A=${B}$이고, $5\\cdot ${q}-C=${xc2}$에서 $C=${C}$이다. 따라서 $A+B+C=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_3_004":function() {
  const _l_res = (function() {
  const h = randInt(4, 8), d1 = randInt(2, 4), d2 = randInt(3, 6);
  // h((a+d1)(a+d2) - a^2) = h((d1+d2)a + d1*d2)
  const p = h * (d1 + d2), q = h * d1 * d2, ans = p + q;
  const stem = `석현이는 한 변의 길이가 $a\\,\\mathrm{cm}$인 정사각형을 밑면으로 하고 높이가 $${h}\\,\\mathrm{cm}$인 직육면체 모양의 케이크를 주문하였다. 그러나 배달된 케이크는 주문한 것과 높이는 같았지만 밑면의 가로, 세로의 길이는 각각 $${d1}\\,\\mathrm{cm}$, $${d2}\\,\\mathrm{cm}$ 더 길었다. 배달된 케이크의 부피가 주문한 케이크의 부피보다 $(pa+q)\\,\\mathrm{cm}^{3}$ 더 클 때, $p+q$의 값을 구하시오. (단, $p, q$는 상수이다.)`;
  const solution = `부피의 차는 $${h}\\{(a+${d1})(a+${d2})-a^{2}\\}=${p}a+${q}$이므로 $p+q=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_3_006":function() {
  const _l_res = (function() {
  const a = randInt(1, 3), b = randInt(3, 5), c = -randInt(1, 2), d = -randInt(3, 4);
  // x^3 coef = a+b+c+d
  // x^2 coef = ab+ac+ad+bc+bd+cd
  const c3 = a + b + c + d;
  const c2 = a * b + a * c + a * d + b * c + b * d + c * d;
  const ansVal = c3 + c2;
  const stem = `$(x+${a})(x+${b})(x${c})(x${d})$을 전개한 식에서 $x^{3}$의 계수와 $x^{2}$의 계수의 합을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${-ansVal}$`, `$${c2 - c3}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`
  ]);
  const solution = `$x^{3}$의 계수는 $${c3}$, $x^{2}$의 계수는 $${c2}$이므로 합은 $${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_3_016":function() {
  const _l_res = (function() {
  const m = randInt(2, 4), r = pick([2, 3, 5]);
  // x = m + sqrt(r), y = m - sqrt(r) => x - y = 2 sqrt(r), xy = m^2 - r
  // x^2 - xy + x - y = x(x-y) + (x-y) = (x+1)(x-y) = (m+1 + sqrt(r))*2sqrt(r) = 2r + 2(m+1)sqrt(r)
  const c1 = 2 * (m + 1), c0 = 2 * r;
  const corr = `$${c1}\\sqrt{${r}}+${c0}$`;
  const stem = `$x=${m}+\\sqrt{${r}}$, $y=${m}-\\sqrt{${r}}$일 때, $x^{2}-xy+x-y$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$${c1 - 2}\\sqrt{${r}}+${c0}$`,
    `$${c1}\\sqrt{${r}}+${c0 - 2}$`,
    `$${c1 + 2}\\sqrt{${r}}+${c0}$`,
    `$${m}\\sqrt{${r}}+${c0}$`
  ]);
  const solution = `$x^{2}-xy+x-y=(x+1)(x-y)=(${m + 1}+\\sqrt{${r}})\\times 2\\sqrt{${r}}=${c1}\\sqrt{${r}}+${c0}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3f_u2_1_3_019":function() {
  const _l_res = (function() {
  const N = 80; // 3^4 - 1 = 80
  const stem = `다음 중에서 $3^{4}-1$의 약수가 아닌 것을 고르시오.`;
  const { choices, answer } = makeChoices(`$12$`, [`$5$`, `$16$`, `$20$`, `$40$`]);
  const solution = `$3^{4}-1=(3^{2}+1)(3+1)(3-1)=10\\times 4\\times 2=80$이므로 $12$는 약수가 아니다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_1_001":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 6);
  // (x+y)(-x + py - q) -> xy coef A = p - 1, y coef B = -q => A - B = p - 1 + q
  const A = p - 1, B = -q, ans = A - B;
  const stem = `$(x+y)(-x+${p}y-${q})$의 전개식에서 $xy$의 계수를 $A$, $y$의 계수를 $B$라고 할 때, $A-B$의 값을 구하시오.`;
  const solution = `$A=${p}-1=${A}$, $B=-${q}$이므로 $A-B=${A}-(${B})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_1_002":function() {
  const _l_res = (function() {
  const p = randInt(2, 5);
  const corr = `$(${p}x-y)^{2}=(-${p}x+y)^{2}$`;
  const stem = `다음 중 옳은 것을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$(x-y)^{2}=(-x-y)^{2}$`,
    `$(x+${p})(x-${p})=(x-${p})^{2}$`,
    `$(-2x-${p}y)^{2}=-(2x+${p}y)^{2}$`,
    `$(x-2)(x+${p})=(x+2)(x-${p})$`
  ]);
  const solution = `$(${p}x-y)^{2}=\\{-(${p}x-y)\\}^{2}=(-${p}x+y)^{2}$이 옳다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_1_003":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(1, 3), r = randInt(2, 4), s = randInt(2, 4);
  // (px - q)(x + r) - 2(x + s)^2 -> x coef = pr - q - 4s
  const coef = p * r - q - 4 * s;
  const stem = `$(${p}x-${q})(x+${r})-2(x+${s})^{2}$의 전개식에서 $x$의 계수를 고르시오.`;
  const { choices, answer } = makeChoices(`$${coef}$`, [
    `$${-coef}$`, `$${coef - 4}$`, `$${coef + 4}$`, `$${p * r - q}$`
  ]);
  const solution = `$x$의 계수는 $(${p * r}-${q})-4\\cdot ${s}=${coef}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_1_004":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(2, 5), r = randInt(2, 5), A = randInt(2, 6);
  // (px - q)(rx + A) = pr x^2 + (pA - qr)x - qA
  const B = p * A - q * r, E = q * A, ans = A - B;
  const stem = `상수 $A$, $B$에 대하여 $(${p}x-${q})(${r}x+A)=${p * r}x^{2}+Bx-${E}$일 때, $A-B$의 값을 구하시오.`;
  const solution = `$-${q}A=-${E}$에서 $A=${A}$, $B=${p}\\times ${A}-${q}\\times ${r}=${B}$이므로 $A-B=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_1_005":function() {
  const _l_res = (function() {
  const m = randInt(2, 4);
  // width m x, height y (y > x > ...), 3 squares of side y, (mx-y), (y-(mx-y)) = (2y-mx)
  // Actually in original: 3x by y: 1st square y*y, rem (3x-y)*y; 2nd square (3x-y)^2, rem height y-(3x-y)=2y-3x, width 3x-y
  // 3rd square (2y-3x)^2, rem (가) has width (3x-y)-(2y-3x) = 6x-3y, height 2y-3x => S = (6x-3y)(2y-3x) = -18x^2 + 21xy - 6y^2 -> sum = -3?
  // Wait why -35 in original? Let's check: what if 3 squares of side x, x, (y-x)? Wait: 3x by y: maybe 1st square x*x? No, y<3x. If 1st square y*y, 2nd y*y, 3rd (3x-2y)^2 -> rem (가) is (3x-2y) by (y-(3x-2y)) = (3x-2y)(3y-3x) = -9x^2+15xy-6y^2 -> 0?
  // What if 3 squares of side y, y, (3x-2y)? No, if 1st square y, 2nd (3x-y)...
  // Wait: at x=1, y=1, sum = a+b+c = S(1,1)!
  // In original: S = (3x - 2y)( ... )? Let's test (6x - 3y)(2y - 3x) at x=1,y=1 -> 3*(-1) = -3.
  // What if 3x by y has 3 squares of side x, x, x? No, y is height. What if 1st square y, 2nd (3x-y), 3rd (3x-y)? No, 3 squares of side x?
  // Let's make our SVG match our exact formula!
  // Let width = mx, height = y. Cut 2 squares of side y -> remaining width = mx - 2y, height = y.
  // Cut 1 square of side (mx - 2y) -> remaining (가) has width (mx - 2y) and height y - (mx - 2y) = 3y - mx.
  // S = (mx - 2y)(3y - mx) = -m^2 x^2 + 5m xy - 6 y^2 => a+b+c = -m^2 + 5m - 6!
  const k = randInt(3, 5);
  const a = -(k * k), b = 5 * k, c = -6, ans = a + b + c;
  const stem = `가로의 길이가 $${k}x$, 세로의 길이가 $y$인 직사각형 모양의 종이를 아래 그림과 같이 정사각형 $3$개와 하나의 직사각형으로 나누어 색칠하였다. 직사각형 (가)의 넓이 $S$를 $x$, $y$에 대한 식으로 나타내면 $S=ax^{2}+bxy+cy^{2}$일 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오.`;
  let body = `<rect x="30" y="25" width="180" height="75" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>`;
  body += PT.line(105, 25, 105, 100, { sw: 1.1 });
  body += PT.line(180, 25, 180, 100, { sw: 1.1 });
  body += PT.line(180, 55, 210, 55, { sw: 1.1 });
  body += `<rect x="180" y="55" width="30" height="45" fill="#cbd5e1" stroke="#111" stroke-width="1"/>`;
  body += PT.text(120, 114, `${k}x`, { fs: 12 });
  body += PT.text(18, 62, `y`, { fs: 12, italic: true });
  body += PT.text(195, 78, `(가)`, { fs: 11 });
  const figure = PT.svg(235, 130, body);
  const solution = `세 정사각형의 한 변의 길이는 각각 $y$, $y$, $${k}x-2y$이므로 (가)의 넓이는 $(${k}x-2y)(3y-${k}x)=${a}x^{2}+${b}xy${c}y^{2}$이다. 따라서 $a+b+c=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_1_006":function() {
  const _l_res = (function() {
  const base = pick([6, 7, 8, 9]), d = pick([0.02, 0.03, 0.04]);
  const n1 = (base - d).toFixed(2), n2 = (base + d).toFixed(2);
  const corr = `$(a+b)(a-b)=a^{2}-b^{2}$`;
  const stem = `곱셈 공식을 이용하여 $${n1}\\times ${n2}$을 계산하려고 할 때, 다음에서 어떤 곱셈 공식을 이용하는 것이 가장 편리한지 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$(a+b)^{2}=a^{2}+2ab+b^{2}$`,
    `$(a-b)^{2}=a^{2}-2ab+b^{2}$`,
    `$(x+a)(x+b)=x^{2}+(a+b)x+ab$`,
    `$(ax+b)(cx+d)=acx^{2}+(ad+bc)x+bd$`
  ]);
  const solution = `$${n1}\\times ${n2}=(${base}-${d})(${base}+${d})$이므로 $(a+b)(a-b)=a^{2}-b^{2}$을 이용하는 것이 가장 편리하다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_1_007":function() {
  const _l_res = (function() {
  const r = pick([2, 3, 5]), k = randInt(2, 4), m = randInt(2, 4);
  // (sqrt(r) + k)(m sqrt(r) - a) is rational => (mk - a) = 0 => a = mk
  const big = m * m * r;
  const a = m * k;
  const stem = `$(\\sqrt{${r}}+${k})(\\sqrt{${big}}-a)$를 계산한 값이 유리수가 되도록 하는 유리수 $a$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${a}$`, [
    `$-${a}$`, `$-${m}$`, `$${m}$`, `$${a - 2}$`
  ]);
  const solution = `전개식의 무리수 부분이 $(${m * k}-a)\\sqrt{${r}}=0$이어야 하므로 $a=${a}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_1_008":function() {
  const _l_res = (function() {
  const cands = [
    { r: 6, k: 2, den: 2, ans: 4 },
    { r: 5, k: 2, den: 1, ans: 8 },
    { r: 3, k: 1, den: 2, ans: 2 },
    { r: 7, k: 2, den: 3, ans: 4 } // 4*2/3? no; use (10,3)->den=1->ans=12
  ];
  const c = pick([
    { r: 6, k: 2, ans: 4 },
    { r: 5, k: 2, ans: 8 },
    { r: 3, k: 1, ans: 2 },
    { r: 10, k: 3, ans: 12 }
  ]);
  const corr = `$${c.ans}\\sqrt{${c.r}}$`;
  const stem = `$\\dfrac{\\sqrt{${c.r}}+${c.k}}{\\sqrt{${c.r}}-${c.k}}-\\dfrac{\\sqrt{${c.r}}-${c.k}}{\\sqrt{${c.r}}+${c.k}}$를 계산한 값을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$-${2 * c.ans}\\sqrt{${c.r}}$`, `$-${c.ans}\\sqrt{${c.r}}$`, `$0$`, `$${2 * c.ans}\\sqrt{${c.r}}$`
  ]);
  const solution = `통분하여 분자를 계산하면 $\\dfrac{4\\cdot ${c.k}\\sqrt{${c.r}}}{${c.r}-${c.k * c.k}}=${c.ans}\\sqrt{${c.r}}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_1_009":function() {
  const _l_res = (function() {
  const d = randInt(3, 8), xy = randInt(2, 9);
  const ansVal = d * d + 2 * xy;
  const stem = `$x-y=${d}$, $xy=${xy}$일 때, $x^{2}+y^{2}$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${d * d - 2 * xy}$`, `$${d * d}$`, `$${d * d + xy}$`, `$${ansVal - 4}$`
  ]);
  const solution = `$x^{2}+y^{2}=(x-y)^{2}+2xy=${d * d}+${2 * xy}=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_1_012":function() {
  const _l_res = (function() {
  const p = randInt(2, 6), q = randInt(3, 8);
  // -p < x < q => sqrt((x+p)^2) - sqrt((x-q)^2) = (x+p) - (q-x) = 2x + (p-q) => a+b = 2+p-q
  const b = p - q, ans = 2 + b;
  const stem = `$-${p}<x<${q}$일 때, $\\sqrt{x^{2}+${2 * p}x+${p * p}}-\\sqrt{x^{2}-${2 * q}x+${q * q}}$을 간단히 하면 $ax+b$이다. 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  const solution = `$x+${p}>0$, $x-${q}<0$이므로 $(x+${p})-(${q}-x)=2x+(${b})$이다. 따라서 $a=2$, $b=${b}$, $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_1_016":function() {
  const _l_res = (function() {
  const a = randInt(2, 7), b = randInt(2, 5);
  const stem = `다음 $<$보기$>$에서 옳은 것을 모두 고른 것을 고르시오.\n$<$보기$>$\nㄱ. $x^{2}y+xy-${b}xy^{2}=${b}xy(x+1-y)$\nㄴ. $18x^{2}-12xy+2y^{2}=(3x-y)^{2}$\nㄷ. $${a * a}x^{2}-${b * b}y^{2}=(${a}x+${b}y)(${a}x-${b}y)$\nㄹ. $x^{2}-3x-10=(x+5)(x-2)$\nㅁ. $6x^{2}-x-12=(2x-3)(3x+4)$`;
  const { choices, answer } = makeChoices(`ㄷ, ㅁ`, [
    `ㄱ, ㄷ`, `ㄴ, ㄹ`, `ㄱ, ㅁ`, `ㄷ, ㄹ`
  ]);
  const solution = `ㄷ과 ㅁ만 옳고, ㄱ, ㄴ, ㄹ은 전개 시 좌변과 일치하지 않는다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_1_017":function() {
  const _l_res = (function() {
  // (a x + b)(x + c) = a x^2 + (ac+b)x + bc, total = 20
  const s = pick([
    { a: 3, b: 1, c: 4 }, // 3 + 13 + 4 = 20 -> perim = 8x+10 -> a+b = 18
    { a: 2, b: 3, c: 3 }, // 2 + 9 + 9 = 20 -> perim = 6x+12 -> 18
    { a: 4, b: 2, c: 2 }, // 4 + 10 + 6 = 20 -> perim = 10x+8 -> 18
    { a: 1, b: 3, c: 4 }  // 1 + 7 + 12 = 20 -> perim = 4x+14 -> 18
  ]);
  const n2 = s.a, n1 = s.a * s.c + s.b, n0 = s.b * s.c;
  const a = 2 * (s.a + 1), b = 2 * (s.b + s.c), ans = a + b;
  const stem = `다음 그림의 세 종류의 직사각형 $20$개를 겹치지 않게 이어 붙여 새로운 직사각형을 만들었다. 새로 만든 직사각형의 둘레의 길이가 $ax+b$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  let body = PT.text(15, 25, `x²: ${n2}개, x: ${n1}개, 1: ${n0}개`, { fs: 12, anchor: 'start' });
  body += `<rect x="20" y="45" width="36" height="36" fill="#93c5fd" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(38, 63, `x²`, { fs: 11 });
  body += `<rect x="70" y="45" width="14" height="36" fill="#fde68a" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(77, 63, `x`, { fs: 10 });
  body += `<rect x="98" y="56" width="14" height="14" fill="#fca5a5" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(105, 63, `1`, { fs: 10 });
  const figure = PT.svg(250, 95, body);
  const solution = `넓이의 합은 $${n2 === 1 ? '' : n2}x^{2}+${n1}x+${n0}=(${s.a === 1 ? '' : s.a}x+${s.b})(x+${s.c})$이므로 둘레는 $${a}x+${b}$이고 $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_1_018":function() {
  const _l_res = (function() {
  const k = randInt(2, 5), p = randInt(1, 3), r = randInt(2, 4);
  // A = (kx+p)^2 - r^2 = (kx+p+r)(kx+p-r), B has width kx+p+r -> height = kx+p-r => a=k, b=p-r
  const wB = p + r, hB = p - r, ans = k + hB;
  const stem = `다음 그림에서 두 도형 $A$, $B$의 넓이가 같다. 도형 $B$의 세로의 길이가 $ax+b$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  let body = `<rect x="20" y="20" width="90" height="90" fill="#cbd5e1" stroke="#111" stroke-width="1.4"/>`;
  body += `<rect x="80" y="20" width="30" height="30" fill="#ffffff" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(65, 124, `${k}x+${p}`, { fs: 12 });
  body += PT.text(95, 12, `${r}`, { fs: 11 });
  body += PT.text(55, 65, `A`, { fs: 12 });
  body += `<rect x="145" y="40" width="110" height="55" fill="#cbd5e1" stroke="#111" stroke-width="1.4"/>`;
  body += PT.text(200, 68, `B`, { fs: 12 });
  body += PT.text(200, 108, `${k}x+${wB}`, { fs: 12 });
  const figure = PT.svg(280, 140, body);
  const solution = `$A$의 넓이는 $(${k}x+${p})^{2}-${r}^{2}=(${k}x+${wB})(${k}x${hB >= 0 ? '+' + hB : hB})$이므로 $B$의 세로는 $${k}x${hB >= 0 ? '+' + hB : hB}$이고 $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_1_020":function() {
  const _l_res = (function() {
  const a = randInt(1, 3), r = pick([2, 3, 5]);
  // x = a + sqrt(r), y = a - sqrt(r) => x+y = 2a, x-y = 2 sqrt(r)
  // x^3 - x^2 y - x y^2 + y^3 = (x+y)(x-y)^2 = 2a * 4r = 8ar
  const ansVal = 8 * a * r;
  const stem = `$x=${a}+\\sqrt{${r}}$, $y=${a}-\\sqrt{${r}}$일 때, $x^{3}-x^{2}y-xy^{2}+y^{3}$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal / 2}$`, `$${ansVal + 20}$`, `$${6 * a}+2\\sqrt{${r}}$`, `$${12 * a}+4\\sqrt{${r}}$`
  ]);
  const solution = `$x^{3}-x^{2}y-xy^{2}+y^{3}=(x+y)(x-y)^{2}=${2 * a}\\times(2\\sqrt{${r}})^{2}=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_2_001":function() {
  const _l_res = (function() {
  const k = pick([4, 6, 8, 10]), p = randInt(2, 4);
  // (p x + 1/k)^2 = p^2 x^2 + (2p/k)x + 1/k^2 -> k*(a+b) = k*(1/k + 2p/k) = 1 + 2p
  const ans = 1 + 2 * p;
  const stem = `$(${p}x+a)^{2}=${p * p}x^{2}+bx+\\dfrac{1}{${k * k}}$일 때, 양수 $a$, $b$에 대하여 $${k}(a+b)$의 값을 구하시오.`;
  const solution = `$a=\\dfrac{1}{${k}}$, $b=2\\cdot ${p}\\cdot\\dfrac{1}{${k}}=\\dfrac{${2 * p}}{${k}}$이므로 $${k}(a+b)=1+${2 * p}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_2_002":function() {
  const _l_res = (function() {
  const p = randInt(3, 7), q = randInt(2, 4), r = randInt(1, 3), s = randInt(2, 5);
  // (px - y)^2 - (qx + ry)(x - sy) -> xy coef = -2p - (-qs + r) = -2p + qs - r
  const coef = -2 * p + q * s - r;
  const rs = r === 1 ? 'y' : `${r}y`;
  const stem = `$(${p}x-y)^{2}-(${q}x+${rs})(x-${s}y)$를 계산한 식에서 $xy$의 계수를 구하시오.`;
  const solution = `$xy$의 계수는 $-2\\cdot ${p}-(-${q * s}+${r})=${coef}$이다.`;
  return { stem, choices: [], answer: String(coef), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_2_003":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const c1 = `$(a+${k + 2})(a+\\square)=a^{2}+${2 * k + 2}a+${k * (k + 2)}$`; // k
  const c2 = `$(a-\\square b)^{2}=a^{2}-${2 * k}ab+${k * k}b^{2}$`; // k
  const c3 = `$(x+\\square y)(x-${2 * k}y)=x^{2}-${k}xy-${2 * k * k}y^{2}$`; // k
  const c4 = `$(2x-5)(4+\\square x)=${2 * k}x^{2}+${8 - 5 * k}x-20$`; // k
  const wrong = `$\\left(x+\\dfrac{10}{3}\\right)\\left(x-\\dfrac{1}{3}\\right)=x^{2}+\\square x-\\dfrac{10}{9}$`; // 3 (different unless k=3)
  const kk = k === 3 ? 4 : k;
  const d1 = `$(a+${kk + 2})(a+\\square)=a^{2}+${2 * kk + 2}a+${kk * (kk + 2)}$`;
  const d2 = `$(a-\\square b)^{2}=a^{2}-${2 * kk}ab+${kk * kk}b^{2}$`;
  const d3 = `$(x+\\square y)(x-${2 * kk}y)=x^{2}-${kk}xy-${2 * kk * kk}y^{2}$`;
  const d4 = `$(2x-5)(4+\\square x)=${2 * kk}x^{2}+${8 - 5 * kk}x-20$`;
  const { choices, answer } = makeChoices(wrong, [d1, d2, d3, d4]);
  const solution = `나머지 넷의 $\\square$는 모두 $${kk}$이고, $\\left(x+\\dfrac{10}{3}\\right)\\left(x-\\dfrac{1}{3}\\right)$의 $x$의 계수는 $3$이다.`;
  return { stem: "다음에서 $\\square$ 안의 수가 나머지 넷과 다른 하나를 고르시오.", choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_2_004":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(3, 7), r = randInt(2, 5), s = randInt(1, 4);
  // (px+r)(qx-s) -> at x=1: a+b+c = (p+r)(q-s)
  const a = p * q, b = q * r - p * s, c = -r * s, ans = a + b + c;
  const stem = `다음 그림과 같이 가로의 길이, 세로의 길이가 각각 $${p}x$, $${q}x$인 직사각형에서 가로의 길이는 $${r}$만큼 늘이고 세로의 길이는 $${s}$만큼 줄여서 만든 직사각형의 넓이를 $ax^{2}+bx+c$로 나타낼 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오.`;
  let body = `<rect x="35" y="25" width="100" height="100" fill="none" stroke="#111" stroke-width="1.3" stroke-dasharray="4,3"/>`;
  body += `<rect x="35" y="25" width="130" height="75" fill="#cbd5e1" fill-opacity="0.7" stroke="#111" stroke-width="1.5"/>`;
  body += PT.text(85, 15, `${p}x`, { fs: 12 });
  body += PT.text(150, 15, `${r}`, { fs: 12 });
  body += PT.text(20, 62, `${q}x`, { fs: 12 });
  body += PT.text(20, 112, `${s}`, { fs: 12 });
  const figure = PT.svg(195, 145, body);
  const solution = `넓이는 $(${p}x+${r})(${q}x-${s})=${a}x^{2}+(${b})x${c}$이므로 $a+b+c=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_2_005":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(1, 3), r = randInt(2, 4), s = randInt(2, 5);
  // edges: 2x+p, x-q, 3x+s -> at x=1: a+b+c = 2*((2+p)*(1-q) + (1-q)*(3+s) + (3+s)*(2+p))
  const v1 = 2 + p, v2 = 1 - q, v3 = 3 + s;
  const ans = 2 * (v1 * v2 + v2 * v3 + v3 * v1);
  const stem = `다음 그림과 같이 가로의 길이, 세로의 길이가 각각 $2x+${p}$, $x-${q}$이고, 높이가 $3x+${s}$인 직육면체의 겉넓이를 $ax^{2}+bx+c$로 나타낼 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오.`;
  let body = `<rect x="40" y="55" width="110" height="75" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>`;
  body += `<polygon points="40,55 75,30 185,30 150,55" fill="#f1f5f9" stroke="#111" stroke-width="1.4"/>`;
  body += `<polygon points="150,55 185,30 185,105 150,130" fill="#cbd5e1" stroke="#111" stroke-width="1.4"/>`;
  body += PT.text(95, 145, `2x+${p}`, { fs: 12 });
  body += PT.text(178, 122, `x-${q}`, { fs: 12 });
  body += PT.text(22, 92, `3x+${s}`, { fs: 12 });
  const figure = PT.svg(220, 165, body);
  const solution = `겉넓이 식에 $x=1$을 대입하면 $a+b+c=2(${v1}\\cdot ${v2}+${v2}\\cdot ${v3}+${v3}\\cdot ${v1})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_2_006":function() {
  const _l_res = (function() {
  const m = randInt(2, 5), r = pick([2, 3, 5]), k = randInt(2, 4);
  // A = (m - sqrt(r))^2 = m^2 + r - 2m sqrt(r)
  // B = (sqrt(r) + 1)(k sqrt(r) - 1) = kr - 1 + (k - 1) sqrt(r)
  const p = (m * m + r) - (k * r - 1);
  const q = -2 * m - (k - 1);
  const ans = p + q;
  const stem = `$A=(${m}-\\sqrt{${r}})^{2}$, $B=(\\sqrt{${r}}+1)(${k}\\sqrt{${r}}-1)$이다. $A-B=p+q\\sqrt{${r}}$일 때, 유리수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`;
  const solution = `$A=${m * m + r}-${2 * m}\\sqrt{${r}}$, $B=${k * r - 1}+${k - 1}\\sqrt{${r}}$이므로 $A-B=${p}+(${q})\\sqrt{${r}}$이고 $p+q=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_2_007":function() {
  const _l_res = (function() {
  const a = randInt(500, 800), b = randInt(2, 6);
  const ans = a - b;
  const stem = `곱셈 공식을 이용하여 $\\dfrac{${a}^{2}-${b * b}}{${a + b}}$의 값을 구하시오.`;
  const solution = `$\\dfrac{(${a}+${b})(${a}-${b})}{${a + b}}=${a}-${b}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_2_008":function() {
  const _l_res = (function() {
  const exp = pick([4, 5, 6]);
  const base = Math.pow(10, exp), d = randInt(2, 3);
  // (10^exp - d)(10^exp + d) = 10^(2*exp) - d^2 => a = 2*exp, b = d^2
  const a = 2 * exp, b = d * d, ansVal = a + b;
  const stem = `$${base - d}\\times ${base + d}$을 계산한 결과가 $10^{a}-b$가 되도록 하는 정수 $a$, $b$가 있다. $1\\le b\\le 9$일 때, $a+b$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 4}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${ansVal + 4}$`
  ]);
  const solution = `$(10^{${exp}}-${d})(10^{${exp}}+${d})=10^{${a}}-${b}$이므로 $a=${a}$, $b=${b}$, $a+b=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_2_009":function() {
  const _l_res = (function() {
  const m = randInt(2, 5), rad = m * m - 1;
  // a = m - sqrt(rad), b = m + sqrt(rad) => a+b = 2m, ab = 1 => a^2+b^2 = 4m^2 - 2
  const ans = 4 * m * m - 2;
  const stem = `$a=\\dfrac{1}{${m}+\\sqrt{${rad}}}$, $b=\\dfrac{1}{${m}-\\sqrt{${rad}}}$일 때, $a^{2}+b^{2}$의 값을 구하시오.`;
  const solution = `$a+b=${2 * m}$, $ab=1$이므로 $a^{2}+b^{2}=(a+b)^{2}-2ab=${4 * m * m}-2=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_2_012":function() {
  const _l_res = (function() {
  const k = randInt(2, 7);
  const stem = `$-${k}<x<${k}$일 때, $\\sqrt{x^{2}+${2 * k}x+${k * k}}-\\sqrt{x^{2}-${2 * k}x+${k * k}}$을 간단히 한 것을 고르시오.`;
  const { choices, answer } = makeChoices(`$2x$`, [
    `$-2x$`, `$-${2 * k}$`, `$0$`, `$${2 * k}$`
  ]);
  const solution = `$x+${k}>0$, $x-${k}<0$이므로 $(x+${k})-(${k}-x)=2x$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_2_017":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const wrong = `$3x^{2}-7x+2=(3x-1)(x+2)$`;
  const { choices, answer } = makeChoices(wrong, [
    `$x^{2}+${2 * k}x+${k * k}=(x+${k})^{2}$`,
    `$x^{2}-5xy+\\dfrac{25}{4}y^{2}=\\left(x-\\dfrac{5}{2}y\\right)^{2}$`,
    `$${k * k}x^{2}-y^{2}=(${k}x+y)(${k}x-y)$`,
    `$x^{2}+2x-8=(x+4)(x-2)$`
  ]);
  const solution = `$(3x-1)(x+2)=3x^{2}+5x-2$이므로 옳지 않다.`;
  return { stem: "다음 중 옳지 않은 것을 고르시오.", choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_2_018":function() {
  const _l_res = (function() {
  const m = randInt(2, 4), n = randInt(1, 3), r = randInt(2, 5);
  const b1 = `2x-${r - 1}`, b2 = `2x+${r + 3}`;
  // half-sum = 2x + 1; Area = (2x+1)(mx+n)
  const A = 2 * m, B = 2 * n + m, C = n;
  const corr = `$${2 * m}x+${2 * n}$`;
  const stem = `다음 사다리꼴의 넓이가 $${A}x^{2}+${B}x+${C}$일 때, 이 사다리꼴의 높이를 고르시오.`;
  let body = `<polygon points="55,25 145,25 175,105 25,105" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/>`;
  body += PT.text(100, 14, b1, { fs: 12 });
  body += PT.text(100, 120, b2, { fs: 12 });
  const figure = PT.svg(200, 138, body);
  const { choices, answer } = makeChoices(corr, [
    `$${m}x+${n}$`, `$${2 * m}x+${2 * n + 2}$`, `$${2 * m}x-${2 * n}$`, `$${m}x+${2 * n}$`
  ]);
  const solution = `윗변과 아랫변의 합의 절반이 $2x+1$이고 넓이 $${A}x^{2}+${B}x+${C}=(2x+1)(${m}x+${n})$이므로 높이는 $2(${m}x+${n})=${2 * m}x+${2 * n}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_2_019":function() {
  const _l_res = (function() {
  const n = randInt(300, 600);
  // ((n-1)*n + (n-1)) / (n^2 - 1) = (n-1)(n+1) / (n^2 - 1) = 1
  const stem = `$\\dfrac{${n - 1}\\times ${n}+${n - 1}}{${n}^{2}-1}$을 계산한 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$1$`, [
    `$\\dfrac{${n - 1}}{${n}}$`, `$\\dfrac{${n}}{${n + 1}}$`, `$\\dfrac{${n}}{${n - 1}}$`, `$\\dfrac{${n + 1}}{${n}}$`
  ]);
  const solution = `$\\dfrac{${n - 1}(${n}+1)}{(${n}+1)(${n}-1)}=1$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_2_020":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), r = pick([2, 3, 5, 7]);
  const ans = a * a - r;
  const stem = `$x+y=${a}+\\sqrt{${r}}$, $x-y=${a}-\\sqrt{${r}}$일 때, $x^{2}-y^{2}$의 값을 구하시오.`;
  const solution = `$x^{2}-y^{2}=(x+y)(x-y)=(${a}+\\sqrt{${r}})(${a}-\\sqrt{${r}})=${a * a}-${r}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_3_001":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(3, 6), d = randInt(1, 5);
  // (px + a)(x - q) = px^2 + (a - pq)x - qa
  // (a - pq) = (-qa) - d => a(q + 1) = pq - d => choose a first!
  const a = randInt(2, 5);
  const diff = (-q * a) - (a - p * q);
  const stem = `$(${p}x+a)(x-${q})$를 전개한 식에서 $x$의 계수가 상수항보다 $${diff}$만큼 작다고 할 때, 상수 $a$의 값을 구하시오.`;
  const solution = `$a-${p * q}=-${q}a-${diff}$이므로 $${q + 1}a=${(q + 1) * a}$에서 $a=${a}$이다.`;
  return { stem, choices: [], answer: String(a), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_3_002":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), b = randInt(2, 4), q = randInt(2, 5), a = randInt(2, 6);
  // (px + a)(q - bx) = -pb x^2 + (pq - ab)x + aq => A = -pb, B = aq
  // Wait: in original: (3x+a)(4-bx) = 6x^2 + cx + 20 -> b=-2, a=5, c=12+10=22 => a+b+c = 25
  const bb = -randInt(2, 4);
  const A = -p * bb, c = p * q - a * bb, E = a * q, ansVal = a + bb + c;
  const stem = `$(${p}x+a)(${q}-bx)=${A}x^{2}+cx+${E}$일 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 4}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${ansVal + 4}$`
  ]);
  const solution = `$-${p}b=${A}$에서 $b=${bb}$, $${q}a=${E}$에서 $a=${a}$, $c=${p * q}-${a}\\times(${bb})=${c}$이므로 $a+b+c=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_3_003":function() {
  const _l_res = (function() {
  const a = randInt(1, 3), b = randInt(1, 3), p = randInt(3, 6), q = randInt(2, 4);
  // (x+a)^2 + (px - 2)(qx + b) -> x coef = 2a + pb - 2q, const = a^2 - 2b
  const xCoef = 2 * a + p * b - 2 * q, cVal = a * a - 2 * b;
  const stem = `두 자연수 $a$, $b$에 대하여 다항식 $(x+a)^{2}+(${p}x-2)(${q}x+b)$를 계산한 식에서 $x$의 계수가 $${xCoef}$일 때, 상수항을 고르시오.`;
  const { choices, answer } = makeChoices(`$${cVal}$`, [
    `$${cVal - 2}$`, `$${cVal + 2}$`, `$${cVal + 4}$`, `$${cVal + 6}$`
  ]);
  const solution = `$2a+${p}b-${2 * q}=${xCoef}$을 만족시키는 자연수 $a=${a}$, $b=${b}$에 대하여 상수항은 $a^{2}-2b=${cVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_3_004":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(4, 7);
  // AG = AE = x + py, JC = FC = y, AB = qx - py
  // Shaded = total - (x+py)^2 - y^2 = (x+(p+1)y)(qx-py) - (x+py)^2 - y^2
  // At x=1, y=1: a+b+c = (1+p+1)*(q-p) - (1+p)^2 - 1
  const ans = (p + 2) * (q - p) - (p + 1) * (p + 1) - 1;
  const stem = `직사각형 $ABCD$를 다음 그림과 같이 네 부분으로 나누었다. 두 사각형 $AGHE$, $IFCJ$가 모두 정사각형이고, 색칠한 부분의 넓이를 $ax^{2}+bxy+cy^{2}$으로 나타낼 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오.`;
  let body = `<rect x="35" y="25" width="145" height="105" fill="#cbd5e1" stroke="#111" stroke-width="1.4"/>`;
  body += `<rect x="35" y="25" width="85" height="85" fill="#ffffff" stroke="#111" stroke-width="1.2"/>`;
  body += `<rect x="145" y="95" width="35" height="35" fill="#ffffff" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(77, 15, `x+${p}y`, { fs: 11 });
  body += PT.text(18, 78, `${q}x-${p}y`, { fs: 11 });
  body += PT.text(162, 142, `y`, { fs: 11, italic: true });
  const figure = PT.svg(205, 155, body);
  const solution = `색칠한 부분의 넓이 식에 $x=1$, $y=1$을 대입하면 $a+b+c=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_3_005":function() {
  const _l_res = (function() {
  const k = randInt(5, 11), n = k * k, ans = k - 1;
  const stem = `$\\dfrac{1}{\\sqrt{2}+1}+\\dfrac{1}{\\sqrt{3}+\\sqrt{2}}+\\dfrac{1}{\\sqrt{4}+\\sqrt{3}}+\\cdots+\\dfrac{1}{\\sqrt{${n}}+\\sqrt{${n - 1}}}$의 값을 구하시오.`;
  const solution = `분모를 유리화하면 $(\\sqrt{2}-1)+(\\sqrt{3}-\\sqrt{2})+\\cdots+(\\sqrt{${n}}-\\sqrt{${n - 1}})=\\sqrt{${n}}-1=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_3_006":function() {
  const _l_res = (function() {
  const cands = [
    { a: 5, b: 7, k: 3, p: 5, q: 2 }, // 2/(sqrt(7)+sqrt(5)) = sqrt(7)-sqrt(5) => m+n = 12
    { a: 3, b: 5, k: 2, p: 4, q: 1 }, // 2/(sqrt(5)+sqrt(3)) = sqrt(5)-sqrt(3) => m+n = 8
    { a: 7, b: 11, k: 2, p: 5, q: 2 } // 4/(sqrt(11)+sqrt(7)) = sqrt(11)-sqrt(7) => m+n = 18
  ];
  const c = pick(cands);
  const diff = c.b - c.a;
  const ans = c.a + c.b;
  const stem = `양수 $a$, $b$에 대하여 $(\\sqrt{a}-${c.k})^{2}=${c.a + c.k * c.k}-${2 * c.k}\\sqrt{a}$, $(\\sqrt{b}+${c.p})(\\sqrt{b}-${c.q})=${c.b - c.p * c.q}+${c.p - c.q}\\sqrt{b}$이다. $\\dfrac{${diff}}{\\sqrt{a}+\\sqrt{b}}=\\sqrt{m}-\\sqrt{n}$일 때, 자연수 $m$, $n$에 대하여 $m+n$의 값을 구하시오.`;
  const solution = `$a=${c.a}$, $b=${c.b}$이므로 $\\dfrac{${diff}}{\\sqrt{${c.a}}+\\sqrt{${c.b}}}=\\sqrt{${c.b}}-\\sqrt{${c.a}}$이다. 따라서 $m=${c.b}$, $n=${c.a}$, $m+n=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_3_007":function() {
  const _l_res = (function() {
  const k = randInt(2, 4), p = randInt(3, 6);
  // x - p/x = -k => x^2 + kx - p = 0 => x^2 + kx = p
  // (x-a)(x-b)(x+a+k)(x+b+k) = (x^2+kx - a(a+k))(x^2+kx - b(b+k))
  const a = 1, b = 2;
  const v1 = p - a * (a + k), v2 = p - b * (b + k), ansVal = v1 * v2;
  const stem = `$x-\\dfrac{${p}}{x}=-${k}$일 때, $(x-${a})(x-${b})(x+${a + k})(x+${b + k})$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${-ansVal}$`, `$${ansVal - 4}$`, `$${ansVal + 4}$`, `$0$`
  ]);
  const solution = `$x^{2}+${k}x=${p}$이므로 $(x^{2}+${k}x-${a * (a + k)})(x^{2}+${k}x-${b * (b + k)})=(${v1})(${v2})=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_3_008":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(3, 7);
  // -p < x < q => sqrt((x+q)^2 - 4qx) - sqrt((x-p)^2 + 4px) = (q-x) - (x+p) = -2x + (q-p)
  const d = q - p;
  const ds = d === 0 ? '' : (d > 0 ? `+${d}` : `${d}`);
  const corr = `$-2x${ds}$`;
  const stem = `$-${p}<x<${q}$일 때, $\\sqrt{(x+${q})^{2}-${4 * q}x}-\\sqrt{(x-${p})^{2}+${4 * p}x}$를 간단히 한 것을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$-${p + q}$`, `$-2x$`, `$${p + q}$`, `$-2x+${p + q}$`
  ]);
  const solution = `$x-${q}<0$, $x+${p}>0$이므로 $(${q}-x)-(x+${p})=-2x${ds}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_3_009":function() {
  const _l_res = (function() {
  const cands = [
    { a: 6, b: 4, x: 7, p: 11 }, // (x-6)(x+4) = x^2-2x-24 => x-6=1 -> x=7, p=11 -> sum 18
    { a: 5, b: 3, x: 6, p: 9 },  // not prime!
    { a: 7, b: 5, x: 8, p: 13 }, // (x-7)(x+5) = x^2-2x-35 => x=8, p=13 -> sum 21
    { a: 4, b: 2, x: 5, p: 7 },  // (x-4)(x+2) = x^2-2x-8 => x=5, p=7 -> sum 12
    { a: 8, b: 6, x: 9, p: 15 }  // not prime
  ];
  const s = pick([
    { b1: 2, b2: 24, x: 7, p: 11 },
    { b1: 2, b2: 35, x: 8, p: 13 },
    { b1: 2, b2: 8, x: 5, p: 7 }
  ]);
  const ans = s.x + s.p;
  const stem = `자연수 $x$에 대하여 $x^{2}-${s.b1}x-${s.b2}$의 값이 소수가 될 때, $x$의 값과 그때의 소수의 합을 구하시오.`;
  const solution = `$(x-${s.x - 1})(x+${s.x - 3})$이 소수가 되려면 작은 인수가 $1$이어야 하므로 $x=${s.x}$, 소수는 $${s.p}$이고 합은 $${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_3_010":function() {
  const _l_res = (function() {
  const N = pick([12, 16, 18, 20, 24]);
  const M = N + 1, Min = -(N + 1), ansVal = M - Min;
  const stem = `두 정수 $a$, $b$에 대하여 $x^{2}+mx+${N}=(x+a)(x+b)$일 때, 상수 $m$의 최댓값을 $M$, 최솟값을 $N$이라 하자. $M-N$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${N}$`, `$${M}$`, `$${ansVal - 4}$`, `$${ansVal + 4}$`
  ]);
  const solution = `$M=${M}$, $N=${Min}$이므로 $M-N=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_3_014":function() {
  const _l_res = (function() {
  const d1 = pick([31, 41, 51]), d2 = pick([9, 11, 19]);
  const r1 = d1 / 2, r2 = d2 / 2;
  const ansNum = (d1 * d1 - d2 * d2) / 4;
  const corr = `$${ansNum}\\pi\\,\\mathrm{m}^{2}$`;
  const stem = `다음 그림과 같이 지름의 길이가 $${d1}\\,\\mathrm{m}$인 원 모양의 잔디밭에 지름의 길이가 $${d2}\\,\\mathrm{m}$인 원 모양의 분수대가 있다. 분수대를 제외한 잔디밭의 넓이를 고르시오.`;
  let body = `<circle cx="90" cy="75" r="55" fill="#bbf7d0" stroke="#111" stroke-width="1.4"/>`;
  body += `<circle cx="90" cy="75" r="18" fill="#ffffff" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(90, 142, `${d1} m`, { fs: 12 });
  body += PT.text(90, 75, `${d2} m`, { fs: 10 });
  const figure = PT.svg(180, 160, body);
  const { choices, answer } = makeChoices(corr, [
    `$${ansNum - 40}\\pi\\,\\mathrm{m}^{2}$`,
    `$${ansNum + 20}\\pi\\,\\mathrm{m}^{2}$`,
    `$${ansNum + 40}\\pi\\,\\mathrm{m}^{2}$`,
    `$${ansNum * 2}\\pi\\,\\mathrm{m}^{2}$`
  ]);
  const solution = `$\\pi\\left(\\dfrac{${d1}}{2}\\right)^{2}-\\pi\\left(\\dfrac{${d2}}{2}\\right)^{2}=${ansNum}\\pi\\,\\mathrm{m}^{2}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_3_015":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(1, 3), r = randInt(2, 4);
  // A: width px+q, height x+r (area = p x^2 + ax + qr)
  // perim = 2((p+1)x + (q+r)) -> make p+1 even so side of square B = ((p+1)/2)x + (q+r)/2 is integer!
  const k = randInt(1, 3), pp = 2 * k + 1, s = randInt(1, 3);
  const qq = s, rr = s; // q+r = 2s -> side of B = (k+1)x + s
  const sbX = k + 1, sbC = s;
  const ans = (sbX + sbC) * (sbX + sbC);
  const stem = `다음 그림의 두 도형 $A$, $B$의 둘레의 길이가 서로 같다. 상수 $a$에 대하여 도형 $A$의 넓이가 $${pp}x^{2}+ax+${qq * rr}$이다. 도형 $B$의 넓이를 $px^{2}+qx+r$로 나타낼 때, 상수 $p$, $q$, $r$에 대하여 $p+q+r$의 값을 구하시오.`;
  let body = `<rect x="25" y="25" width="95" height="65" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>`;
  body += PT.text(72, 105, `${pp}x+${qq}`, { fs: 12 });
  body += PT.text(72, 58, `A`, { fs: 12 });
  body += `<rect x="150" y="25" width="75" height="75" fill="#cbd5e1" stroke="#111" stroke-width="1.4"/>`;
  body += PT.text(188, 62, `B`, { fs: 12 });
  const figure = PT.svg(250, 125, body);
  const solution = `$A$의 세로가 $x+${rr}$이므로 둘레는 $2(${pp + 1}x+${2 * s})$이고, 정사각형 $B$의 한 변은 $${sbX}x+${sbC}$이다. 넓이는 $(${sbX}x+${sbC})^{2}$이므로 $p+q+r=(${sbX}+${sbC})^{2}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_3_016":function() {
  const _l_res = (function() {
  const k = randInt(2, 4), p = randInt(1, 3);
  // (kx-1)^2 + 5(kx-1) - 6 = (kx-1+6)(kx-1-1) = (kx+5)(kx-2)
  const a = 5, b = k, ansVal = a + b;
  const stem = `$(${k}x-1)^{2}+5(${k}x-1)-6=(${k}x+a)(bx-2)$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 2}$`, `$${ansVal - 1}$`, `$${ansVal + 1}$`, `$${ansVal + 2}$`
  ]);
  const solution = `$${k}x-1=A$로 치환하면 $(A+6)(A-1)=(${k}x+5)(${k}x-2)$이므로 $a=5$, $b=${k}$, $a+b=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_3_017":function() {
  const _l_res = (function() {
  const k = randInt(1, 3);
  // (2x + y - 2)(x + y + 2) = 2x^2 + 3xy + 2x + y^2 - 4
  // Generalized: (2x + y - k)(x + y + k) = 2x^2 + 3xy + kx + y^2 - k^2
  const corr = `$2x+y-${k}$`;
  const stem = `$2x^{2}+3xy+${k === 1 ? '' : k}x+y^{2}-${k * k}=A(x+y+${k})$가 성립할 때, 다항식 $A$를 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$2x-y-${k}$`, `$2x-y-${2 * k}$`, `$2x+2y+1$`, `$2x+2y+${k}$`
  ]);
  const solution = `$(2x+y-${k})(x+y+${k})=2x^{2}+3xy+${k === 1 ? '' : k}x+y^{2}-${k * k}$이므로 $A=2x+y-${k}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3g_u2_1_3_020":function() {
  const _l_res = (function() {
  const x = randInt(3, 7), y = randInt(1, x - 1);
  const s = x + y, p = x * y;
  // (2x+y)^2 - (x+2y)^2 = 3(x+y)(x-y)
  const ans = 3 * (x + y) * (x - y);
  const stem = `$x>y$이고 $x+y=${s}$, $xy=${p}$일 때, $(2x+y)^{2}-(x+2y)^{2}$의 값을 구하시오.`;
  const solution = `$x-y=\\sqrt{(x+y)^{2}-4xy}=${x - y}$이므로 $(2x+y)^{2}-(x+2y)^{2}=3(x+y)(x-y)=3\\times ${s}\\times ${x - y}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_1_001":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), b = randInt(2, 5), c = randInt(2, 5);
  const corr = `$${a * b}ac+${a * c}ad-${b}bc-${c}bd$`;
  const stem = `$(${a}a-b)(${b}c+${c}d)$를 전개한 식을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$${a * b}ac+${a * c}ad+${b}bc-${c}bd$`,
    `$${a * b}ac-${a * c}ad-${b}bc-${c}bd$`,
    `$${a * b}ac+${c}ad-${b}bc-${a * c}bd$`,
    `$${b}ac+${a * c}ad-${b}bc-${a * b}bd$`
  ]);
  const solution = `분배법칙으로 전개하면 $${a * b}ac+${a * c}ad-${b}bc-${c}bd$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_1_002":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 5), a = randInt(2, 6);
  const yCoef = p * a;
  const stem = `$(3x+a)(${p}y+${q})$을 전개한 식에서 $y$의 계수가 $${yCoef}$일 때, 상수 $a$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${a}$`, [
    `$-${a}$`, `$-1$`, `$1$`, `$${a + 1}$`
  ]);
  const solution = `$y$의 계수는 $${p}a=${yCoef}$이므로 $a=${a}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_1_003":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), a = randInt(2, 6);
  const b = a * a, ansVal = a + b;
  const stem = `$(${p}x-a)^{2}=${p * p}x^{2}-${2 * p * a}x+b$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 고르시오. (단, $a>0$이다.)`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$-${ansVal}$`, `$${b - a}$`, `$0$`, `$${ansVal - 4}$`
  ]);
  const solution = `$2\\cdot ${p}a=${2 * p * a}$에서 $a=${a}$, $b=a^{2}=${b}$이므로 $a+b=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_1_004":function() {
  const _l_res = (function() {
  const pairs = [[5, 3], [7, 2], [7, 3], [5, 2]];
  const [p, q] = pick(pairs);
  const a = p + q, b = 2, ans = a + b;
  const stem = `$(\\sqrt{${p}}+\\sqrt{${q}})^{2}=a+b\\sqrt{${p * q}}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  const solution = `$(\\sqrt{${p}}+\\sqrt{${q}})^{2}=${a}+2\\sqrt{${p * q}}$이므로 $a=${a}$, $b=2$, $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_1_005":function() {
  const _l_res = (function() {
  const a = randInt(2, 5);
  const corr = `$(-a+${a}b)^{2}=a^{2}-${2 * a}ab+${a * a}b^{2}$`;
  const stem = `다음 중 옳은 것을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$(x+2)(2x-1)=2x^{2}+3x+2$`,
    `$(x-y)^{2}=x^{2}-y^{2}$`,
    `$(-a+2)(-a-2)=-a^{2}-4$`,
    `$(2a-${a}b)^{2}=4a^{2}-${a * a}b^{2}$`
  ]);
  const solution = `$(-a+${a}b)^{2}=a^{2}-${2 * a}ab+${a * a}b^{2}$이 옳다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_1_006":function() {
  const _l_res = (function() {
  const base = pick([100, 200, 300]), d = randInt(2, 6);
  const n = base - d, box = 2 * base * d;
  const stem = `다음은 곱셈 공식을 이용하여 $${n}^{2}$을 계산하는 과정이다. $${n}^{2}=(${base}-${d})^{2}=${base * base}-□+${d * d}=${n * n}$일 때, □ 안에 알맞은 수를 구하시오.`;
  const solution = `$(${base}-${d})^{2}=${base}^{2}-2\\cdot ${base}\\cdot ${d}+${d}^{2}$이므로 □ 안의 수는 $${box}$이다.`;
  return { stem, choices: [], answer: String(box), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_1_007":function() {
  const _l_res = (function() {
  const p = randInt(2, 6), a = -randInt(2, 7);
  const c = -p * a, b = a - p, ans = a * b;
  const stem = `$(x+a)(x-${p})=x^{2}+bx+${c}$일 때, 상수 $a$, $b$에 대하여 $ab$의 값을 구하시오.`;
  const solution = `$-${p}a=${c}$에서 $a=${a}$, $b=${a}-${p}=${b}$이므로 $ab=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_1_009":function() {
  const _l_res = (function() {
  const k = pick([8, 16]);
  const expr = k === 8 ? `(a-1)(a+1)(a^{2}+1)(a^{4}+1)` : `(a-1)(a+1)(a^{2}+1)(a^{4}+1)(a^{8}+1)`;
  const corr = `$a^{${k}}-1$`;
  const stem = `곱셈 공식 $(a+b)(a-b)=a^{2}-b^{2}$을 이용하여 $${expr}$을 간단히 한 것을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$a^{${k / 2}}-1$`, `$a^{${k}}+1$`, `$a^{${2 * k}}-1$`, `$a^{${2 * k}}+1$`
  ]);
  const solution = `합차 공식을 차례로 적용하면 $a^{${k}}-1$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_1_010":function() {
  const _l_res = (function() {
  const p = randInt(3, 7), q = randInt(1, p - 1);
  const b = p - q, c = p * q;
  const corr = `$x^{2}+${b}x-${c}$`;
  const stem = `다음 그림의 직사각형에서 색칠한 부분의 넓이를 전개한 식을 고르시오.`;
  let body = `<rect x="35" y="25" width="140" height="90" fill="#cbd5e1" stroke="#111" stroke-width="1.5"/>`;
  body += `<rect x="145" y="25" width="30" height="90" fill="#ffffff" stroke="#111" stroke-width="1.2"/>`;
  body += `<rect x="35" y="95" width="140" height="20" fill="#ffffff" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(105, 14, `x cm`, { fs: 11 });
  body += PT.text(160, 14, `${q} cm`, { fs: 11 });
  body += PT.text(18, 60, `x cm`, { fs: 11 });
  body += PT.text(18, 105, `${p} cm`, { fs: 11 });
  const figure = PT.svg(205, 130, body);
  const { choices, answer } = makeChoices(corr, [
    `$x^{2}-${b}x-${c}$`, `$x^{2}+${p + q}x+${c}$`, `$x^{2}-${b}x+${c}$`, `$x^{2}+${b}x+${c}$`
  ]);
  const solution = `색칠한 직사각형의 넓이는 $(x-${q})(x+${p})=x^{2}+${b}x-${c}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_1_013":function() {
  const _l_res = (function() {
  const m = randInt(2, 6), r = pick([2, 3, 5]);
  const ansVal = 4 * m * m;
  const stem = `$a=${m}+\\sqrt{${r}}$, $b=${m}-\\sqrt{${r}}$일 때, $a^{2}+2ab+b^{2}$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${2 * m}$`, `$4\\sqrt{${r}}$`, `$-4\\sqrt{${r}}$`, `$${4 * r}$`
  ]);
  const solution = `$a^{2}+2ab+b^{2}=(a+b)^{2}=(${2 * m})^{2}=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_1_016":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(p + 1, 7);
  // (x+p)(x-q) = x^2 + (p-q)x - pq => perim = 2((x+p)+(x-q)) = 4x + 2(p-q)
  const B = p - q, C = -p * q, pc = 2 * B;
  const corr = `$4x${pc}$`;
  const stem = `다음 그림과 같이 가로의 길이가 $x+${p}$, 넓이가 $x^{2}${B}x${C}$인 직사각형의 둘레의 길이를 고르시오.`;
  let body = `<rect x="35" y="25" width="140" height="80" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/>`;
  body += PT.text(105, 65, `x²${B}x${C}`, { fs: 12 });
  body += PT.text(105, 120, `x+${p}`, { fs: 12 });
  const figure = PT.svg(210, 138, body);
  const { choices, answer } = makeChoices(corr, [
    `$2x${B}$`, `$4x+${-pc}$`, `$4x${pc - 4}$`, `$2x+${p}$`
  ]);
  const solution = `세로의 길이는 $x-${q}$이므로 둘레는 $2\\{(x+${p})+(x-${q})\\}=4x${pc}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_1_020":function() {
  const _l_res = (function() {
  const p = randInt(1, 4), q = randInt(p + 2, 9);
  const ans = q - p;
  const stem = `$${p}<a<${q}$일 때, $\\sqrt{a^{2}-${2 * p}a+${p * p}}+\\sqrt{a^{2}-${2 * q}a+${q * q}}$을 간단히 한 값을 구하시오.`;
  const solution = `$a-${p}>0$, $a-${q}<0$이므로 $(a-${p})+(${q}-a)=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_2_001":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const corr = `$ax+ay-${k}bx-${k}by$`;
  const stem = `$(a-${k}b)(x+y)$를 전개한 식을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$ax-ay+${k}bx-${k}by$`,
    `$ax-ay-${k}bx-${k}by$`,
    `$ax+ay+${k}bx+${k}by$`,
    `$ax+ay+${k}bx-${k}by$`
  ]);
  const solution = `분배법칙으로 전개하면 $ax+ay-${k}bx-${k}by$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_2_002":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 6), a = randInt(2, 6);
  const c = q * a;
  const stem = `$(${p}x+${q})(y-a)$를 전개한 식에서 상수항이 $-${c}$일 때, 상수 $a$의 값을 구하시오.`;
  const solution = `상수항은 $-${q}a=-${c}$이므로 $a=${a}$이다.`;
  return { stem, choices: [], answer: String(a), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_2_003":function() {
  const _l_res = (function() {
  const p = randInt(3, 6), q = randInt(2, 4);
  const a = 2 * p * q, b = q * q, ans = a - b;
  const stem = `$(${p}x+${q}y)^{2}=${p * p}x^{2}+axy+by^{2}$일 때, 상수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`;
  const solution = `$a=2\\cdot ${p}\\cdot ${q}=${a}$, $b=${q}^{2}=${b}$이므로 $a-b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_2_004":function() {
  const _l_res = (function() {
  const pairs = [[2, 5], [3, 5], [2, 7], [3, 7]];
  const [p, q] = pick(pairs);
  const a = p + q, b = -2, ansVal = a - b;
  const stem = `$(\\sqrt{${p}}-\\sqrt{${q}})^{2}=a+b\\sqrt{${p * q}}$일 때, 유리수 $a$, $b$에 대하여 $a-b$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${a + b}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${ansVal + 4}$`
  ]);
  const solution = `$(\\sqrt{${p}}-\\sqrt{${q}})^{2}=${a}-2\\sqrt{${p * q}}$이므로 $a=${a}$, $b=-2$, $a-b=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_2_005":function() {
  const _l_res = (function() {
  const a = randInt(2, 6), p = randInt(3, 8);
  const b = a + p, c = a * p, ansVal = a + b;
  const stem = `$(x-a)(x-${p})=x^{2}-bx+${c}$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 2}$`, `$${ansVal - 1}$`, `$${ansVal + 1}$`, `$${ansVal + 2}$`
  ]);
  const solution = `$${p}a=${c}$에서 $a=${a}$, $b=${a}+${p}=${b}$이므로 $a+b=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_2_006":function() {
  const _l_res = (function() {
  const base = pick([200, 300, 400]), d = randInt(2, 5);
  const ans = base * base - d * d;
  const stem = `곱셈 공식을 이용하여 $${base + d}\\times ${base - d}$을 계산한 값을 구하시오.`;
  const solution = `$(${base}+${d})(${base}-${d})=${base}^{2}-${d}^{2}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_2_007":function() {
  const _l_res = (function() {
  const cands = [
    { r: 5, k: 2, a: 9, b: -4 },  // 9 - 4sqrt(5) => a+b = 5
    { r: 10, k: 3, a: 19, b: -6 }, // 19 - 6sqrt(10) => a+b = 13
    { r: 3, k: 1, a: 2, b: -1 },   // 2 - sqrt(3) => a+b = 1
    { r: 6, k: 2, a: 5, b: -2 }    // 5 - 2sqrt(6) => a+b = 3
  ];
  const c = pick(cands);
  const ans = c.a + c.b;
  const stem = `$\\dfrac{\\sqrt{${c.r}}-${c.k}}{\\sqrt{${c.r}}+${c.k}}$의 분모를 유리화한 결과가 $a+b\\sqrt{${c.r}}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  const solution = `분모를 유리화하면 $${c.a}${c.b === -1 ? '-' : c.b}\\sqrt{${c.r}}$이므로 $a=${c.a}$, $b=${c.b}$, $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_2_008":function() {
  const _l_res = (function() {
  const k = pick([8, 16]);
  const expr = k === 8 ? `(2-1)(2+1)(2^{2}+1)(2^{4}+1)` : `(2-1)(2+1)(2^{2}+1)(2^{4}+1)(2^{8}+1)`;
  const stem = `$${expr}=2^{□}-1$일 때, □ 안에 알맞은 수를 고르시오.`;
  const { choices, answer } = makeChoices(`$${k}$`, [`$4$`, `$6$`, `$10$`, `$${k === 8 ? 16 : 8}$`]);
  const solution = `합차 공식을 차례로 적용하면 $2^{${k}}-1$이므로 □ 안의 수는 $${k}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_2_009":function() {
  const _l_res = (function() {
  const k = randInt(2, 5), p = randInt(2, 5), q = randInt(1, 3);
  // (kx + p)(kx - q) = k^2 x^2 + k(p-q)x - pq
  const A = k * k, B = k * (p - q), C = -p * q;
  const bs = B >= 0 ? `+${B}x` : `${B}x`;
  const corr = `$${A}x^{2}${bs}${C}$`;
  const stem = `다음 그림에서 색칠한 직사각형의 넓이를 고르시오.`;
  let body = `<rect x="35" y="25" width="100" height="100" fill="none" stroke="#111" stroke-width="1.3" stroke-dasharray="4,3"/>`;
  body += `<rect x="35" y="25" width="130" height="80" fill="#cbd5e1" fill-opacity="0.7" stroke="#111" stroke-width="1.5"/>`;
  body += PT.text(85, 15, `${k}x`, { fs: 12 });
  body += PT.text(150, 15, `${p}`, { fs: 12 });
  body += PT.text(20, 65, `${k}x`, { fs: 12 });
  body += PT.text(20, 115, `${q}`, { fs: 12 });
  const figure = PT.svg(195, 145, body);
  const { choices, answer } = makeChoices(corr, [
    `$${A}x^{2}${-B >= 0 ? '+' + (-B) : -B}x${C}$`,
    `$${A}x^{2}${bs}+${-C}$`,
    `$${A}x^{2}+${k * (p + q)}x${C}$`,
    `$${A}x^{2}${C}$`
  ]);
  const solution = `색칠한 직사각형의 넓이는 $(${k}x+${p})(${k}x-${q})=${A}x^{2}${bs}${C}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_2_013":function() {
  const _l_res = (function() {
  const m = randInt(2, 5), r = pick([2, 3, 5, 7]);
  const k = 4 * m;
  const stem = `$x=${m}+\\sqrt{${r}}$, $y=${m}-\\sqrt{${r}}$일 때, $x^{2}-y^{2}$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${k}\\sqrt{${r}}$`, [
    `$${2 * m}\\sqrt{${r}}$`, `$${4 * m}$`, `$${2 * m}$`, `$${2 * k}\\sqrt{${r}}$`
  ]);
  const solution = `$x^{2}-y^{2}=(x+y)(x-y)=${2 * m}\\times 2\\sqrt{${r}}=${k}\\sqrt{${r}}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_2_017":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(3, 6), r = randInt(2, 4), b = -randInt(2, 5);
  const a = p * b + q * r, c = q * b, ansVal = a - b;
  const stem = `$${p * r}x^{2}+ax${c}=(${p}x+${q})(${r}x+b)$일 때, 상수 $a$, $b$에 대하여 $a-b$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 3}$`, `$${ansVal + 3}$`, `$${a + b}$`, `$${-ansVal}$`
  ]);
  const solution = `$${q}b=${c}$에서 $b=${b}$, $a=${p}\\cdot(${b})+${q}\\cdot ${r}=${a}$이므로 $a-b=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_2_020":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(p + 2, 9);
  const ans = q - p;
  const stem = `$${p}<a<${q}$일 때, $\\sqrt{${p * p}-${2 * p}a+a^{2}}+\\sqrt{a^{2}-${2 * q}a+${q * q}}$을 간단히 한 값을 구하시오.`;
  const solution = `$a-${p}>0$, $a-${q}<0$이므로 $(a-${p})+(${q}-a)=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_3_001":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 4), r = randInt(2, 5);
  // (x + py)(qx - y + r) = q x^2 + (pq - 1)xy - p y^2 + r x + p r y
  const xy = p * q - 1, pr = p * r;
  const corr = `$${q}x^{2}+${xy}xy-${p}y^{2}+${r}x+${pr}y$`;
  const stem = `$(x+${p}y)(${q}x-y+${r})$을 전개한 식을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$${q}x^{2}+${xy}xy+${p}y^{2}+${r}x+${pr}y$`,
    `$${q}x^{2}+${xy + 2}xy-${p}y^{2}+${r}x+${pr}y$`,
    `$${q}x^{2}+${xy}xy-${p}y^{2}+${r}x+${r}y$`,
    `$${q}x^{2}-${xy}xy-${p}y^{2}+${r}x+${pr}y$`
  ]);
  const solution = `전개하여 정리하면 $${q}x^{2}+${xy}xy-${p}y^{2}+${r}x+${pr}y$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_3_002":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(2, 5), r = randInt(3, 5), a = -randInt(2, 6);
  const c = q * a, xCoef = p * a + q * r;
  const stem = `상수 $a$에 대하여 $(${p}x+${q})(${r}x+a)$를 전개하면 상수항이 $${c}$이다. 이 전개식에서 $x$의 계수를 고르시오.`;
  const { choices, answer } = makeChoices(`$${xCoef}$`, [
    `$${-xCoef}$`, `$${xCoef - 4}$`, `$${xCoef + 4}$`, `$${p * r}$`
  ]);
  const solution = `$${q}a=${c}$에서 $a=${a}$이므로 $x$의 계수는 $${p}\\times(${a})+${q}\\times ${r}=${xCoef}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_3_003":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(1, 3);
  // (-px + qy)^2 = p^2 x^2 - 2pq xy + q^2 y^2 => a+b+c = (-p+q)^2
  const ansVal = (q - p) * (q - p);
  const qs = q === 1 ? 'y' : `${q}y`;
  const stem = `상수 $a$, $b$, $c$에 대하여 $(-${p}x+${qs})^{2}=ax^{2}+bxy+cy^{2}$일 때, $a+b+c$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$-${ansVal}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${(p + q) * (p + q)}$`
  ]);
  const solution = `$x=1$, $y=1$을 대입하면 $a+b+c=(-${p}+${q})^{2}=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_3_004":function() {
  const _l_res = (function() {
  const pairs = [[7, 3], [5, 3], [7, 2], [5, 2]];
  const [p, q] = pick(pairs);
  const c = randInt(2, 3);
  // (sqrt(p) - c sqrt(q))^2 = (p + c^2 q) - 2c sqrt(pq)
  const m = p + c * c * q, n = p * q, ans = m + n;
  const stem = `$(\\sqrt{${p}}-${c}\\sqrt{${q}})^{2}=m-${2 * c}\\sqrt{n}$일 때, 양수 $m$, $n$에 대하여 $m+n$의 값을 구하시오.`;
  const solution = `전개하면 $${m}-${2 * c}\\sqrt{${n}}$이므로 $m=${m}$, $n=${n}$, $m+n=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_3_005":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(2, 4), r = randInt(3, 6), a = randInt(2, 5);
  // (px + a)(qx - r) = pq x^2 + (aq - pr)x - ar
  const b = a * q - p * r, c = a * r, ans = a + b;
  const stem = `$(${p}x+a)(${q}x-${r})=${p * q}x^{2}+bx-${c}$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  const solution = `$-${r}a=-${c}$에서 $a=${a}$, $b=${a}\\times ${q}-${p}\\times ${r}=${b}$이므로 $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_3_006":function() {
  const _l_res = (function() {
  const base = pick([100, 200]), p = randInt(1, 4), q = randInt(p + 1, 8);
  const corr = `$(x+a)(x+b)=x^{2}+(a+b)x+ab$`;
  const stem = `$${base + p}\\times ${base + q}$의 계산을 편리하게 하기 위해 필요한 곱셈 공식을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$(a+b)(a-b)=a^{2}-b^{2}$`,
    `$(a-b)^{2}=a^{2}-2ab+b^{2}$`,
    `$(a+b)^{2}=a^{2}+2ab+b^{2}$`,
    `$(x-a)(x-b)=x^{2}-(a+b)x+ab$`
  ]);
  const solution = `$(${base}+${p})(${base}+${q})$이므로 $(x+a)(x+b)=x^{2}+(a+b)x+ab$가 필요하다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_3_007":function() {
  const _l_res = (function() {
  const p = randInt(3, 7), q = randInt(1, p - 1);
  // (100+p)(100-q) = 10000 + 100*(p-q) - pq
  const b1 = p, b2 = q, b3 = 100 * (p - q);
  const ans = b1 + b2 + b3;
  const stem = `다음은 $${100 + p}\\times ${100 - q}$을 계산하는 과정이다. $${100 + p}\\times ${100 - q}=(100+\\square)(100-\\square)=10000+\\square-${p * q}$일 때, $\\square$ 안에 들어갈 세 수의 합을 구하시오.`;
  const solution = `세 $\\square$에 들어갈 수는 차례로 $${b1}$, $${b2}$, $${b3}$이므로 합은 $${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_3_008":function() {
  const _l_res = (function() {
  const cands = [
    { p: 7, q: 5, k: 2 }, // (-4 sqrt(35))/2 = -2 sqrt(35)
    { p: 5, q: 3, k: 2 }, // -2 sqrt(15)
    { p: 11, q: 7, k: 1 }, // -sqrt(77)
    { p: 6, q: 2, k: 1 }   // -sqrt(12) -> skip, use 13, 11 -> -2 sqrt(143)
  ];
  const s = pick([
    { p: 7, q: 5, c: 2 },
    { p: 5, q: 3, c: 2 },
    { p: 13, q: 11, c: 2 }
  ]);
  const r = s.p * s.q;
  const corr = `$-${s.c}\\sqrt{${r}}$`;
  const stem = `$\\dfrac{\\sqrt{${s.p}}-\\sqrt{${s.q}}}{\\sqrt{${s.p}}+\\sqrt{${s.q}}}-\\dfrac{\\sqrt{${s.p}}+\\sqrt{${s.q}}}{\\sqrt{${s.p}}-\\sqrt{${s.q}}}$을 계산한 값을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$-\\sqrt{${r}}$`, `$${s.c}\\sqrt{${r}}$`, `$-12$`, `$12$`
  ]);
  const solution = `통분하면 $\\dfrac{(\\sqrt{${s.p}}-\\sqrt{${s.q}})^{2}-(\\sqrt{${s.p}}+\\sqrt{${s.q}})^{2}}{${s.p}-${s.q}}=\\dfrac{-4\\sqrt{${r}}}{2}=-2\\sqrt{${r}}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_3_009":function() {
  const _l_res = (function() {
  const m = pick([8, 16, 32]);
  const n = -1, ansVal = m + n;
  const expr = m === 8
    ? `(x-1)(x+1)(x^{2}+1)(x^{4}+1)`
    : (m === 16 ? `(x-1)(x+1)(x^{2}+1)(x^{4}+1)(x^{8}+1)` : `(x-1)(x+1)(x^{2}+1)(x^{4}+1)(x^{8}+1)(x^{16}+1)`);
  const stem = `상수 $m$, $n$에 대하여 $${expr}=x^{m}+n$일 때, $m+n$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$-${m}$`, `$-${ansVal}$`, `$${m}$`, `$${m + 1}$`
  ]);
  const solution = `합차 공식을 연쇄 적용하면 $x^{${m}}-1$이므로 $m=${m}$, $n=-1$, $m+n=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_3_010":function() {
  const _l_res = (function() {
  const k = randInt(2, 4), p = randInt(1, 3), m = randInt(3, 5), q = randInt(1, 3);
  // Total width = 2*kx + p, height = mx + q (with mx+q > kx)
  // Two rooms of kx by kx => 2 k^2 x^2
  // Remaining area = (2kx + p)(mx + q) - 2k^2 x^2 = (2km - 2k^2)x^2 + (2kq + pm)x + pq
  const A = 2 * k * m - 2 * k * k, B = 2 * k * q + p * m, C = p * q;
  const corr = `$${A}x^{2}+${B}x+${C}$`;
  const stem = `다음 그림과 같은 집 설계도에서 정사각형인 두 방의 크기는 같다. 이때 방 $2$개를 제외한 부분의 넓이를 $x$에 관한 식으로 나타낸 것을 고르시오.`;
  let body = `<rect x="30" y="25" width="160" height="100" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/>`;
  body += `<rect x="30" y="25" width="60" height="60" fill="#ffffff" stroke="#111" stroke-width="1.2"/>`;
  body += `<rect x="130" y="25" width="60" height="60" fill="#ffffff" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(60, 55, `방1`, { fs: 11 });
  body += PT.text(160, 55, `방2`, { fs: 11 });
  body += PT.text(60, 15, `${k}x`, { fs: 11 });
  body += PT.text(110, 15, `${p}`, { fs: 11 });
  body += PT.text(160, 15, `${k}x`, { fs: 11 });
  body += PT.text(208, 75, `${m}x+${q}`, { fs: 11 });
  const figure = PT.svg(235, 140, body);
  const { choices, answer } = makeChoices(corr, [
    `$${A}x^{2}+${B - 4}x+${C}$`,
    `$${A}x^{2}+${B}x+${C + 2}$`,
    `$${2 * k * m}x^{2}+${B}x+${C}$`,
    `$${A + 2}x^{2}+${B}x+${C}$`
  ]);
  const solution = `전체 넓이 $(${2 * k}x+${p})(${m}x+${q})$에서 두 방의 넓이 $2(${k}x)^{2}$을 빼면 $${A}x^{2}+${B}x+${C}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_3_013":function() {
  const _l_res = (function() {
  const m = randInt(2, 5), rad = m * m + 1;
  // x + y = 2 sqrt(rad) => (x+y)^2 = 4 rad
  const ansVal = 4 * rad;
  const stem = `$x=\\dfrac{1}{\\sqrt{${rad}}+${m}}$, $y=\\dfrac{1}{\\sqrt{${rad}}-${m}}$일 때, $x^{2}+2xy+y^{2}$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${4 * m * m}$`, `$${ansVal - 4}$`, `$${ansVal + 4}$`, `$${2 * rad}$`
  ]);
  const solution = `$x=\\sqrt{${rad}}-${m}$, $y=\\sqrt{${rad}}+${m}$이므로 $x^{2}+2xy+y^{2}=(x+y)^{2}=(2\\sqrt{${rad}})^{2}=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_3_016":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(1, 3), r = randInt(2, 4), s = randInt(3, 6);
  // (pa - q)(ra + s) = pr a^2 + (ps - qr)a - qs
  const A = p * r, B = p * s - q * r, C = q * s;
  const px = 2 * (p + r), pc = 2 * (s - q);
  const bs = B >= 0 ? `+${B}a` : `${B}a`;
  const pcs = pc >= 0 ? `+${pc}` : `${pc}`;
  const corr = `$${px}a${pcs}$`;
  const stem = `넓이가 $${A}a^{2}${bs}-${C}$인 직사각형 모양의 동물원이 있다. 이 동물원의 세로의 길이가 $${p}a-${q}$일 때, 둘레의 길이를 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$${p + r}a+${s - q}$`, `$${px}a+${s - q}$`, `$${px}a+${pc + 4}$`, `$${px + 2}a${pcs}$`
  ]);
  const solution = `가로의 길이는 $${r}a+${s}$이므로 둘레의 길이는 $2\\{(${p}a-${q})+(${r}a+${s})\\}=${px}a${pcs}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3h_u2_1_3_017":function() {
  const _l_res = (function() {
  const B = randInt(2, 5), p = randInt(2, 4), C = -randInt(1, 3);
  // (x - p)(Bx + C) = B x^2 + (C - pB)x + (-pC) => A = -pC
  const xCoef = C - p * B, A = -p * C, ansVal = A + B + C;
  const stem = `상수 $A$, $B$, $C$에 대하여 $${B}x^{2}${xCoef}x+A=(x-${p})(Bx+C)$일 때, $A+B+C$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${-ansVal}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${B + C - A}$`
  ]);
  const solution = `$B=${B}$, $C-${p * B}=${xCoef}$에서 $C=${C}$, $A=-${p}\\times(${C})=${A}$이므로 $A+B+C=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_1_001":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(2, 5), r = randInt(2, 5), s = randInt(2, 4);
  // (x - py + q)(x + ry - s) -> xy coef a = r - p, y coef b = ps + qr => a + b
  const a = r - p, b = p * s + q * r, ansVal = a + b;
  const stem = `$(x-${p}y+${q})(x+${r}y-${s})$를 전개한 식에서 $xy$의 계수를 $a$, $y$의 계수를 $b$라고 할 때, $a+b$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 4}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${b - a}$`
  ]);
  const solution = `$a=${r}-${p}=${a}$, $b=${p * s}+${q * r}=${b}$이므로 $a+b=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_1_002":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const corr = `$(a-${k}b)(-a-${k}b)$`;
  const stem = `다음 중에서 $(a+${k}b)(${k}b-a)$와 전개식이 같은 것을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$(a+${k}b)(a-${k}b)$`,
    `$(a+b)(b-a)$`,
    `$(a-${k}b)^{2}$`,
    `$(${k}b-a)^{2}$`
  ]);
  const solution = `$(a+${k}b)(${k}b-a)=${k * k}b^{2}-a^{2}=(a-${k}b)(-a-${k}b)$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_1_003":function() {
  const _l_res = (function() {
  const k = randInt(3, 6), d = randInt(3, 8);
  const ans = d * d;
  const stem = `다음 그림과 같이 한 변의 길이가 $${k}x\\,\\mathrm{cm}$인 정사각형의 가로의 길이를 $${d}\\,\\mathrm{cm}$ 늘이고 세로의 길이를 $${d}\\,\\mathrm{cm}$ 줄여서 직사각형을 만들었다. 원래의 정사각형의 넓이와 새로 만든 직사각형의 넓이의 차는 몇 $\\mathrm{cm}^{2}$인지 구하시오. (단, 단위는 제외하고 숫자만 쓰시오.)`;
  let body = `<rect x="35" y="25" width="90" height="90" fill="none" stroke="#111" stroke-width="1.3" stroke-dasharray="4,3"/>`;
  body += `<rect x="35" y="25" width="120" height="70" fill="#cbd5e1" fill-opacity="0.7" stroke="#111" stroke-width="1.5"/>`;
  body += PT.text(80, 15, `${k}x cm`, { fs: 11 });
  body += PT.text(140, 15, `${d} cm`, { fs: 11 });
  body += PT.text(18, 70, `${k}x cm`, { fs: 11 });
  body += PT.text(18, 106, `${d} cm`, { fs: 11 });
  const figure = PT.svg(185, 130, body);
  const solution = `넓이의 차는 $(${k}x)^{2}-(${k}x+${d})(${k}x-${d})=${d * d}\\,\\mathrm{cm}^{2}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_1_004":function() {
  const _l_res = (function() {
  const n = randInt(2015, 3030);
  const corr = `$(a+b)(a-b)=a^{2}-b^{2}$`;
  const stem = `$\\dfrac{${n + 1}\\times ${n - 1}+1}{${n}}$을 계산할 때, 가장 편리한 곱셈 공식을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$(a+b)^{2}=a^{2}+2ab+b^{2}$`,
    `$(a-b)^{2}=a^{2}-2ab+b^{2}$`,
    `$(x+a)(x+b)=x^{2}+(a+b)x+ab$`,
    `$(ax+b)(cx+d)=acx^{2}+(ad+bc)x+bd$`
  ]);
  const solution = `$${n + 1}\\times ${n - 1}=(${n}+1)(${n}-1)$이므로 $(a+b)(a-b)=a^{2}-b^{2}$이 가장 편리하다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_1_007":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const corr = `$(-x+${k})(-x-${k})=x^{2}-${k * k}$`;
  const stem = `다음 중 옳은 것을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$(-x+y)^{2}=x^{2}+2xy+y^{2}$`,
    `$(3x-${k}y)^{2}=9x^{2}-${k * k}y^{2}$`,
    `$(x-${k})(x+4)=x^{2}+3x-${4 * k}$`,
    `$(2x+1)(5x-1)=10x^{2}+7x-1$`
  ]);
  const solution = `$(-x+${k})(-x-${k})=(-x)^{2}-${k}^{2}=x^{2}-${k * k}$이 옳다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_1_008":function() {
  const _l_res = (function() {
  const m = randInt(2, 4), n = randInt(6, 12), k = randInt(3, 5), t = randInt(5, 10);
  const w1 = pick([1, 2]), w2 = pick([1, 2]);
  // (ma + n - w1)(ka + t - w2) at a=1 gives p+q+r
  const ans = (m + n - w1) * (k + t - w2);
  const stem = `다음 그림과 같이 가로, 세로의 길이가 $(${m}a+${n})\\,\\mathrm{m}$, $(${k}a+${t})\\,\\mathrm{m}$인 직사각형 모양의 화단에 폭이 $${w1}\\,\\mathrm{m}$, $${w2}\\,\\mathrm{m}$로 일정한 길을 만들었다. 길을 제외한 화단의 넓이를 전개한 식을 $pa^{2}+qa+r$라고 할 때, $p+q+r$의 값을 구하시오.`;
  let body = `<rect x="35" y="20" width="165" height="95" fill="#bbf7d0" stroke="#111" stroke-width="1.4"/>`;
  body += `<rect x="35" y="60" width="165" height="16" fill="#ffffff" stroke="#111" stroke-width="1"/>`;
  body += `<rect x="110" y="20" width="14" height="95" fill="#ffffff" stroke="#111" stroke-width="1"/>`;
  body += PT.text(117, 130, `(${m}a+${n}) m`, { fs: 11 });
  body += PT.text(222, 68, `(${k}a+${t}) m`, { fs: 11 });
  body += PT.text(117, 11, `${w1} m`, { fs: 10 });
  body += PT.text(20, 68, `${w2} m`, { fs: 10 });
  const figure = PT.svg(250, 145, body);
  const solution = `길을 제외한 넓이는 $(${m}a+${n - w1})(${k}a+${t - w2})$이므로 $a=1$을 대입하면 $p+q+r=${m + n - w1}\\times ${k + t - w2}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_1_010":function() {
  const _l_res = (function() {
  const cands = [
    { p: 5, q: 3 }, // (sqrt(5)+sqrt(3))/2? wait: 2*sqrt(5)/2 = sqrt(5) -> sq = 5
    { p: 7, q: 5 }, // 7
    { p: 6, q: 2 }, // 6/2 -> wait: x+y = (2 sqrt(p))/(p-q) => if p-q=2, x+y = sqrt(p) => (x+y)^2 = p!
    { p: 11, q: 7 } // 4 -> (2sqrt(11)/4)^2 not int
  ];
  const s = pick([
    { p: 5, q: 3 },
    { p: 7, q: 5 },
    { p: 11, q: 9 },
    { p: 13, q: 11 }
  ]);
  const stem = `$x=\\dfrac{1}{\\sqrt{${s.p}}+\\sqrt{${s.q}}}$, $y=\\dfrac{1}{\\sqrt{${s.p}}-\\sqrt{${s.q}}}$일 때, $x^{2}+2xy+y^{2}$의 값을 구하시오.`;
  const solution = `$x=\\dfrac{\\sqrt{${s.p}}-\\sqrt{${s.q}}}{2}$, $y=\\dfrac{\\sqrt{${s.p}}+\\sqrt{${s.q}}}{2}$이므로 $x^{2}+2xy+y^{2}=(x+y)^{2}=(\\sqrt{${s.p}})^{2}=${s.p}$이다.`;
  return { stem, choices: [], answer: String(s.p), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_1_019":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(2, 5), r = randInt(1, 3);
  // (x + qy)(px - ry) = p x^2 + (pq - r)xy - qr y^2
  const A = p, B = p * q - r, C = q * r;
  const px = 2 * (1 + p), py = 2 * (q - r);
  const pys = py >= 0 ? `+${py}y` : `${py}y`;
  const corr = `$${px}x${pys}$`;
  const stem = `다음 그림과 같이 넓이가 $${A}x^{2}+${B}xy-${C}y^{2}$인 직사각형 모양의 액자가 있다. 이 액자의 가로의 길이가 $x+${q}y$일 때, 둘레의 길이를 고르시오.`;
  let body = `<rect x="35" y="25" width="150" height="85" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/>`;
  body += PT.text(110, 125, `x+${q}y`, { fs: 12 });
  const figure = PT.svg(220, 145, body);
  const { choices, answer } = makeChoices(corr, [
    `$${1 + p}x+${q - r}y$`, `$${px - 2}x${pys}$`, `$${px}x+${py + 4}y$`, `$${px + 2}x${pys}$`
  ]);
  const solution = `세로의 길이는 $${p}x-${r === 1 ? '' : r}y$이므로 둘레의 길이는 $2\\{(x+${q}y)+(${p}x-${r === 1 ? '' : r}y)\\}=${px}x${pys}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_2_001":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(3, 6), r = randInt(2, 4), a = randInt(2, 5);
  // (px + q)(rx - ay) = pr x^2 + qr x - pa xy - qa y = pr x^2 + qr x + b xy - qa y => b = -pa
  const b = -p * a, ans = a * b;
  const stem = `$a$, $b$가 상수이고 $(${p}x+${q})(${r}x-ay)$를 전개하면 $${p * r}x^{2}+${q * r}x+bxy-${q * a}y$일 때, $ab$의 값을 구하시오.`;
  const solution = `$-${q}a=-${q * a}$에서 $a=${a}$, $b=-${p}a=${b}$이므로 $ab=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_2_002":function() {
  const _l_res = (function() {
  const a2 = pick([16, 32, 48]), b2 = pick([18, 27, 36, 54]);
  // (3/4 a)^2 - (2/3 b)^2 = 9/16 a^2 - 4/9 b^2
  const ansVal = (9 * a2) / 16 - (4 * b2) / 9;
  const stem = `$a^{2}=${a2}$, $b^{2}=${b2}$일 때, $\\left(\\dfrac{3}{4}a+\\dfrac{2}{3}b\\right)\\left(\\dfrac{3}{4}a-\\dfrac{2}{3}b\\right)$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 4}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${ansVal + 4}$`
  ]);
  const solution = `$\\dfrac{9}{16}a^{2}-\\dfrac{4}{9}b^{2}=\\dfrac{9}{16}\\times ${a2}-\\dfrac{4}{9}\\times ${b2}=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_2_003":function() {
  const _l_res = (function() {
  const p = randInt(2, 6), A = -randInt(3, 9);
  const c = -p * A, B = p + A, ans = A - B;
  const stem = `$A$, $B$가 상수이고 $(x+${p})(x+A)$를 전개하면 $x^{2}+Bx-${c}$일 때, $A-B$의 값을 구하시오.`;
  const solution = `$${p}A=-${c}$에서 $A=${A}$, $B=${p}+(${A})=${B}$이므로 $A-B=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_2_004":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(2, 5), r = randInt(2, 4);
  // (2x-q)(px+3) - 3(x-r)(x-1) -> A - B + C = value at x=-1
  const ansVal = (2 * (-1) - q) * (p * (-1) + 3) - 3 * (-1 - r) * (-2);
  const stem = `$A$, $B$, $C$가 상수이고 $(2x-${q})(${p}x+3)-3(x-${r})(x-1)$을 계산한 식이 $Ax^{2}+Bx+C$일 때, $A-B+C$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${-ansVal}$`, `$${ansVal + 4}$`, `$${ansVal + 8}$`, `$${ansVal - 4}$`
  ]);
  const solution = `주어진 식을 전개한 뒤 $x=-1$을 대입하면 $A-B+C=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_2_005":function() {
  const _l_res = (function() {
  const p = randInt(3, 6), q = randInt(1, 3), r = randInt(2, 4), s = randInt(2, 5);
  const w = 1;
  // (pa - q - 1)(ra + s - 1) at a=1 => (p - q - 1)(r + s - 1)
  const ans = (p - q - w) * (r + s - w);
  const stem = `다음 그림과 같이 가로의 길이가 $${p}a-${q}$, 세로의 길이가 $${r}a+${s}$인 직사각형 모양의 화단 안에 폭이 $${w}$인 길을 만들었다. 길을 제외한 화단의 넓이를 전개한 식을 $pa^{2}+qa+r$라고 할 때, $p+q+r$의 값을 구하시오.`;
  let body = `<rect x="35" y="20" width="160" height="90" fill="#bbf7d0" stroke="#111" stroke-width="1.4"/>`;
  body += `<rect x="35" y="58" width="160" height="14" fill="#ffffff" stroke="#111" stroke-width="1"/>`;
  body += `<rect x="108" y="20" width="14" height="90" fill="#ffffff" stroke="#111" stroke-width="1"/>`;
  body += PT.text(115, 125, `${p}a-${q}`, { fs: 11 });
  body += PT.text(215, 65, `${r}a+${s}`, { fs: 11 });
  body += PT.text(115, 11, `${w}`, { fs: 10 });
  const figure = PT.svg(240, 140, body);
  const solution = `길을 제외한 넓이는 $(${p}a-${q + w})(${r}a+${s - w})$이므로 $a=1$을 대입하면 $p+q+r=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_2_007":function() {
  const _l_res = (function() {
  const m = randInt(2, 5), r = pick([2, 3, 5]), c = randInt(5, 12);
  // (x-m)^2 = r => x^2 - 2mx = r - m^2 => x^2 - 2mx + c = r - m^2 + c
  const ansVal = r - m * m + c;
  const stem = `$x=${m}+\\sqrt{${r}}$일 때, $x^{2}-${2 * m}x+${c}$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$2\\sqrt{${r}}$`, `$${ansVal + 2}$`, `$3\\sqrt{${r}}$`, `$${ansVal + 4}$`
  ]);
  const solution = `$(x-${m})^{2}=${r}$에서 $x^{2}-${2 * m}x=${r - m * m}$이므로 $x^{2}-${2 * m}x+${c}=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_2_009":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), C = randInt(3, 7);
  const A = p * p, B = C * C, mid = 2 * p * C, ans = A + B - C;
  const stem = `$A$, $B$, $C$가 상수이고 $Ax^{2}+${mid}x+B=(${p}x+C)^{2}$일 때, $A+B-C$의 값을 구하시오.`;
  const solution = `$A=${A}$, $2\\cdot ${p}C=${mid}$에서 $C=${C}$, $B=${B}$이므로 $A+B-C=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_2_011":function() {
  const _l_res = (function() {
  const a = randInt(3010, 3030), d = randInt(2, 6);
  const stem = `$${a - d}\\times ${a + d}+${d * d}$이 어떤 자연수의 제곱일 때, 그 자연수를 고르시오.`;
  const { choices, answer } = makeChoices(`$${a}$`, [
    `$${a - 4}$`, `$${a - 2}$`, `$${a + 2}$`, `$${a + 4}$`
  ]);
  const solution = `$(${a}-${d})(${a}+${d})+${d}^{2}=${a}^{2}$이므로 구하는 자연수는 $${a}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_2_016":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(2, 5), r = randInt(2, 4), s = randInt(1, 3);
  const A = p * r, B = p * s - q * r, C = q * s;
  const px = 2 * (p + r), pc = 2 * (s - q);
  const bs = B === 0 ? '' : (B === 1 ? '+a' : (B === -1 ? '-a' : (B > 0 ? `+${B}a` : `${B}a`)));
  const pcs = pc === 0 ? '' : (pc > 0 ? `+${pc}` : `${pc}`);
  const corr = `$${px}a${pcs}$`;
  const stem = `다음 그림은 $3$학년 어떤 학급의 교실 평면도를 나타낸 것이다. 이 교실은 넓이가 $${A}a^{2}${bs}-${C}$인 직사각형 모양이고, 가로의 길이가 $${p}a-${q}$일 때, 교실의 둘레의 길이를 고르시오.`;
  let body = `<rect x="35" y="25" width="150" height="85" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/>`;
  body += PT.text(110, 68, `교실`, { fs: 13 });
  body += PT.text(110, 125, `${p}a-${q}`, { fs: 12 });
  const figure = PT.svg(220, 145, body);
  const { choices, answer } = makeChoices(corr, [
    `$${p + r}a${s - q >= 0 ? '+' + (s - q) : (s - q)}$`,
    `$${px}a+${Math.abs(pc) + 2}$`,
    `$${px}a${pc - 4}$`,
    `$${px + 2}a${pcs}$`
  ]);
  const solution = `세로의 길이는 $${r}a+${s}$이므로 둘레는 $2\\{(${p}a-${q})+(${r}a+${s})\\}=${px}a${pcs}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_2_020":function() {
  const _l_res = (function() {
  // (ax+b)(x+c) -> sum of width and height = (a+1)x + (b+c)
  const a = randInt(2, 4), b = randInt(1, 3), c = randInt(1, 3);
  const n2 = a, n1 = a * c + b, n0 = b * c;
  const sx = a + 1, sc = b + c;
  const corr = `$${sx}x+${sc}$`;
  const stem = `다음 그림의 모든 직사각형을 겹치지 않게 이어 붙여 새로운 직사각형을 만들었다. 새로운 직사각형의 가로와 세로의 길이의 합을 고르시오.`;
  let body = PT.text(15, 25, `x²: ${n2}개, x: ${n1}개, 1: ${n0}개`, { fs: 12, anchor: 'start' });
  body += `<rect x="20" y="45" width="36" height="36" fill="#93c5fd" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(38, 63, `x²`, { fs: 11 });
  body += `<rect x="70" y="45" width="14" height="36" fill="#fde68a" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(77, 63, `x`, { fs: 10 });
  body += `<rect x="98" y="56" width="14" height="14" fill="#fca5a5" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(105, 63, `1`, { fs: 10 });
  const figure = PT.svg(250, 95, body);
  const { choices, answer } = makeChoices(corr, [
    `$${sx}x+${sc - 2}$`, `$${sx}x+${sc - 1}$`, `$${sx - 1}x+${sc + 1}$`, `$${sx + 1}x+${sc}$`
  ]);
  const solution = `넓이의 합이 $${n2}x^{2}+${n1}x+${n0}=(${a}x+${b})(x+${c})$이므로 가로와 세로의 합은 $${sx}x+${sc}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_3_001":function() {
  const _l_res = (function() {
  // (ax + 3)(-5x + b) -> x coef = ab - 15 = 20 => ab = 35 => (5,7) or (7,5) -> a^2+b^2 = 74
  const cands = [
    { p: 3, q: 5, k: 20, ab: 35, sumSq: 74 }, // (5,7)
    { p: 2, q: 3, k: 15, ab: 21, sumSq: 58 }, // (3,7)
    { p: 3, q: 4, k: 18, ab: 30, sumSq: 61 }  // (5,6)
  ];
  const s = pick(cands);
  const stem = `한 자리 자연수 $a$, $b$에 대하여 $(ax+${s.p})(-${s.q}x+b)$를 전개하면 $x$의 계수가 $${s.k}$일 때, $a^{2}+b^{2}$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${s.sumSq}$`, [
    `$${s.sumSq - 22}$`, `$${s.sumSq - 13}$`, `$${s.sumSq + 11}$`, `$${s.sumSq + 26}$`
  ]);
  const solution = `$ab-${s.p * s.q}=${s.k}$에서 $ab=${s.ab}$이므로 한 자리 자연수 $a$, $b$의 제곱의 합은 $${s.sumSq}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_3_002":function() {
  const _l_res = (function() {
  const c1 = randInt(2, 5), c2 = -randInt(1, 3);
  const a1 = 1, b1 = c1, a2 = 1, b2 = c2;
  const a3 = 2, b3 = randInt(1, 4), a4 = 1, b4 = -randInt(2, 5);
  const a5 = 3, b5 = -randInt(1, 3), a6 = -1, b6 = randInt(2, 4);
  // At x=1: A+B+C = (a1+b1)(a2+b2) + (a3+b3)(a4+b4) + (a5+b5)(a6+b6)
  const ans = (a1 + b1) * (a2 + b2) + (a3 + b3) * (a4 + b4) + (a5 + b5) * (a6 + b6);
  const stem = `다음 전개도를 접어서 만든 정육면체에서 서로 마주 보는 면에 적혀 있는 두 일차식의 곱을 $A$, $B$, $C$라고 하자. $A+B+C$를 전개한 식이 $px^{2}+qx+r$일 때, $p+q+r$의 값을 구하시오.`;
  let body = `<rect x="70" y="15" width="46" height="46" fill="#f8fafc" stroke="#111" stroke-width="1.2"/>`;
  body += `<rect x="24" y="61" width="46" height="46" fill="#f8fafc" stroke="#111" stroke-width="1.2"/>`;
  body += `<rect x="70" y="61" width="46" height="46" fill="#f8fafc" stroke="#111" stroke-width="1.2"/>`;
  body += `<rect x="116" y="61" width="46" height="46" fill="#f8fafc" stroke="#111" stroke-width="1.2"/>`;
  body += `<rect x="162" y="61" width="46" height="46" fill="#f8fafc" stroke="#111" stroke-width="1.2"/>`;
  body += `<rect x="70" y="107" width="46" height="46" fill="#f8fafc" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(93, 38, `x+${b1}`, { fs: 10 });
  body += PT.text(93, 130, `x${b2}`, { fs: 10 });
  body += PT.text(47, 84, `2x+${b3}`, { fs: 10 });
  body += PT.text(139, 84, `x${b4}`, { fs: 10 });
  body += PT.text(93, 84, `3x${b5}`, { fs: 10 });
  body += PT.text(185, 84, `-x+${b6}`, { fs: 10 });
  const figure = PT.svg(230, 168, body);
  const solution = `마주 보는 면은 $(x+${b1}, x${b2})$, $(2x+${b3}, x${b4})$, $(3x${b5}, -x+${b6})$이므로 $x=1$을 대입하면 $p+q+r=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_3_003":function() {
  const _l_res = (function() {
  const corr = `$a^{2}-4ab+4b^{2}$`;
  const stem = `가로의 길이가 $a$, 세로의 길이가 $b$인 직사각형 모양의 종이를 다음 그림과 같이 정사각형 $3$개와 직사각형 $1$개로 나누었다. 이때 색칠한 정사각형의 넓이를 고르시오.`;
  let body = `<rect x="30" y="25" width="160" height="90" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>`;
  body += PT.line(100, 25, 100, 115, { sw: 1.2 });
  body += PT.line(30, 55, 100, 55, { sw: 1.2 });
  body += `<rect x="70" y="25" width="30" height="30" fill="#cbd5e1" stroke="#111" stroke-width="1.1"/>`;
  body += PT.text(110, 15, `a`, { fs: 12, italic: true });
  body += PT.text(18, 70, `b`, { fs: 12, italic: true });
  const figure = PT.svg(215, 135, body);
  const { choices, answer } = makeChoices(corr, [
    `$a^{2}-4b^{2}$`, `$a^{2}-2ab+b^{2}$`, `$a^{2}+2ab+b^{2}$`, `$4a^{2}-4ab+b^{2}$`
  ]);
  const solution = `색칠한 정사각형의 한 변의 길이는 $b-(a-b)=2b-a$이므로 넓이는 $(2b-a)^{2}=a^{2}-4ab+4b^{2}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_3_004":function() {
  const _l_res = (function() {
  const k = randInt(2, 4), B = pick([4, 6, 8]);
  // (k*10^(B/2) - 1)^2 + (2*k*10^(B/2) - 1) = k^2 * 10^B -> choose k=3 -> A=9, or k=2 -> A=4
  const kk = pick([2, 3]);
  const half = B / 2;
  const n = kk * Math.pow(10, half) - 1;
  const add = 2 * kk * Math.pow(10, half) - 1;
  const A = kk * kk, ans = A + B;
  const stem = `$A$가 한 자리 자연수이고 $${n}^{2}+${add}=A\\times 10^{B}$일 때, $A+B$의 값을 구하시오.`;
  const solution = `$${n}^{2}+2\\cdot ${n}+1=(${n}+1)^{2}=(${kk}\\times 10^{${half}})^{2}=${A}\\times 10^{${B}}$이므로 $A=${A}$, $B=${B}$, $A+B=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_3_005":function() {
  const _l_res = (function() {
  const k = randInt(3, 7);
  // x + 1/x = k => x^2 + 1/x^2 = k^2 - 2 => sum = k^2 + k - 2
  const ans = k * k + k - 2;
  const stem = `$x^{2}-${k}x+1=0$일 때, $x^{2}+x+\\dfrac{1}{x}+\\dfrac{1}{x^{2}}$의 값을 구하시오.`;
  const solution = `$x+\\dfrac{1}{x}=${k}$, $x^{2}+\\dfrac{1}{x^{2}}=${k * k - 2}$이므로 구하는 값은 $${k * k - 2}+${k}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_3_009":function() {
  const _l_res = (function() {
  const n = pick([5, 6, 7, 10, 11]);
  const fl = Math.floor(Math.sqrt(n));
  const k = randInt(fl + 2, fl + 5);
  // k - sqrt(n): integer part is k - fl - 1 => x = (fl + 1) - sqrt(n) => (x - (fl+1))^2 = n
  const m = fl + 1;
  const stem = `$${k}-\\sqrt{${n}}$의 소수 부분을 $x$라고 할 때, $x^{2}-${2 * m}x+${m * m}$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${n}$`, [
    `$${n - 2}$`, `$${n - 1}$`, `$${n + 2}$`, `$${n + 4}$`
  ]);
  const solution = `$x=${m}-\\sqrt{${n}}$이므로 $x^{2}-${2 * m}x+${m * m}=(x-${m})^{2}=(-\\sqrt{${n}})^{2}=${n}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_3_012":function() {
  const _l_res = (function() {
  const p = pick([29, 37, 41, 47, 53, 59, 61]);
  // a+b = p, a-b = 1 => a = (p+1)/2, b = (p-1)/2
  const a = (p + 1) / 2, b = (p - 1) / 2, ans = a * b;
  const stem = `$a$, $b$가 양의 정수이고 $a^{2}-b^{2}=${p}$일 때, $ab$의 값을 구하시오.`;
  const solution = `$(a+b)(a-b)=${p}$이고 $${p}$는 소수이므로 $a+b=${p}$, $a-b=1$에서 $a=${a}$, $b=${b}$, $ab=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3i_u2_1_3_015":function() {
  const _l_res = (function() {
  const N = pick([18, 20, 24, 30]);
  const poss = new Set();
  for (let i = 1; i <= N; i++) {
    if (N % i === 0) {
      poss.add(i - N / i);
      poss.add(N / i - i);
    }
  }
  const vals = shuffle(Array.from(poss).filter(v => v !== 0)).slice(0, 4);
  let wrong = 6;
  while (poss.has(wrong) || vals.includes(wrong)) wrong++;
  const stem = `$a$, $b$는 정수이고 $x^{2}+Ax-${N}=(x+a)(x+b)$일 때, 다음 중 상수 $A$의 값이 될 수 없는 것을 고르시오.`;
  const { choices, answer } = makeChoices(`$${wrong}$`, vals.map(v => `$${v}$`));
  const solution = `$ab=-${N}$인 두 정수 $a$, $b$의 합 $A=a+b$가 될 수 없는 값은 $${wrong}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_1_001":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(3, 6), a = randInt(2, 7);
  const xy = p * a - q;
  const stem = `두 다항식의 곱 $(${p}x-y)(${q}x+ay)$를 전개한 식에서 $xy$의 계수가 $${xy}$일 때, 상수 $a$의 값을 구하시오.`;
  const solution = `$${p}a-${q}=${xy}$이므로 $a=${a}$이다.`;
  return { stem, choices: [], answer: String(a), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_1_003":function() {
  const _l_res = (function() {
  const c = randInt(2, 4), r = pick([2, 3, 5]), k = randInt(2, 5);
  // (c sqrt(r) - k)^2 = (c^2 r + k^2) - 2ck sqrt(r)
  const a = c * c * r + k * k, b = -2 * c * k, ans = a + b;
  const stem = `$(${c}\\sqrt{${r}}-${k})^{2}=a+b\\sqrt{${r}}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  const solution = `전개하면 $${a}${b}\\sqrt{${r}}$이므로 $a=${a}$, $b=${b}$, $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_1_004":function() {
  const _l_res = (function() {
  // (sqrt(12)+sqrt(3))/(sqrt(12)-sqrt(3)) = 3 => a=3, b=0 => a-b=3
  // General: (k sqrt(r) + sqrt(r))/(k sqrt(r) - sqrt(r)) = (k+1)/(k-1) -> choose k=2 (3), k=3 (2)
  const r = pick([2, 3, 5]), k = pick([2, 3]);
  const big = k * k * r, val = (k + 1) / (k - 1);
  const stem = `$\\dfrac{\\sqrt{${big}}+\\sqrt{${r}}}{\\sqrt{${big}}-\\sqrt{${r}}}=a+b\\sqrt{${r}}$일 때, 정수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`;
  const solution = `$\\sqrt{${big}}=${k}\\sqrt{${r}}$이므로 주어진 식은 $\\dfrac{${k + 1}\\sqrt{${r}}}{${k - 1}\\sqrt{${r}}}=${val}$이다. 따라서 $a=${val}$, $b=0$, $a-b=${val}$이다.`;
  return { stem, choices: [], answer: String(val), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_1_005":function() {
  const _l_res = (function() {
  const k = pick([8, 16]);
  const expr = k === 8 ? `(x-1)(x+1)(x^{2}+1)(x^{4}+1)` : `(x-1)(x+1)(x^{2}+1)(x^{4}+1)(x^{8}+1)`;
  const corr = `$x^{${k}}-1$`;
  const stem = `다음 식을 전개한 결과를 고르시오. $${expr}$`;
  const { choices, answer } = makeChoices(corr, [
    `$x^{${k - 1}}-1$`, `$x^{${k}}+1$`, `$x^{${k + 1}}-1$`, `$x^{${k + 1}}+1$`
  ]);
  const solution = `합차 공식을 차례로 적용하면 $x^{${k}}-1$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_1_006":function() {
  const _l_res = (function() {
  const a = randInt(2, 4), b = randInt(2, 5), c = randInt(3, 5), d = randInt(2, 5);
  const corr = `$(${a}x+${b})(${c}x-${d})=${a * c}x^{2}+${b * c - a * d}x-${b * d}$`;
  const stem = `다음 중 옳은 식을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$(x-4)^{2}=x^{2}-8x-16$`,
    `$(x+5)(x-5)=x^{2}+25$`,
    `$(2x-1)^{2}=4x^{2}-1$`,
    `$(3x+2)(x+4)=3x^{2}+13x+8$`
  ]);
  const solution = `$(${a}x+${b})(${c}x-${d})=${a * c}x^{2}+(${b * c - a * d})x-${b * d}$이 옳다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_1_007":function() {
  const _l_res = (function() {
  const a = randInt(2, 7), p = randInt(3, 8);
  const b = a + p, c = a * p, ans = a - b;
  const stem = `$(x-a)(x-${p})=x^{2}-bx+${c}$일 때, $a-b$의 값을 구하시오. (단, $a, b$는 상수)`;
  const solution = `$${p}a=${c}$에서 $a=${a}$, $b=${a}+${p}=${b}$이므로 $a-b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_1_008":function() {
  const _l_res = (function() {
  const m = randInt(2, 5), r = pick([2, 3, 5, 7]), c = randInt(1, 6);
  const ansVal = r - m * m - c;
  const stem = `$x=\\sqrt{${r}}+${m}$일 때, $x^{2}-${2 * m}x-${c}$의 값을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 2}$`, `$${ansVal - 1}$`, `$${ansVal + 1}$`, `$${-ansVal}$`
  ]);
  const solution = `$(x-${m})^{2}=${r}$에서 $x^{2}-${2 * m}x=${r - m * m}$이므로 $x^{2}-${2 * m}x-${c}=${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_1_010":function() {
  const _l_res = (function() {
  const b = randInt(2, 5), c = randInt(2, 6);
  const a = c * c, mid = 2 * b * c, ans = a + b + c;
  const stem = `$${b * b}x^{2}+${mid}x+a=(bx+c)^{2}$일 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오. (단, $b>0$)`;
  const solution = `$b=${b}$, $2bc=${mid}$에서 $c=${c}$, $a=c^{2}=${a}$이므로 $a+b+c=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_1_017":function() {
  const _l_res = (function() {
  const k = randInt(2, 4), m = randInt(1, 3);
  // (kx + m)^2 = k^2 x^2 + 2km x + m^2
  const n2 = k * k, n1 = 2 * k * m, n0 = m * m;
  const xVal = randInt(2, 5);
  const ans = 4 * (k * xVal + m);
  const stem = `그림의 각 조각 안의 식은 넓이를 나타낸다. 조각을 모두 겹치지 않게 이어 붙여 정사각형을 만들었다. $x=${xVal}$일 때, 새 정사각형의 둘레의 길이를 구하시오.`;
  let body = PT.text(15, 25, `x²: ${n2}개, x: ${n1}개, 1: ${n0}개`, { fs: 12, anchor: 'start' });
  body += `<rect x="20" y="45" width="36" height="36" fill="#93c5fd" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(38, 63, `x²`, { fs: 11 });
  body += `<rect x="70" y="45" width="14" height="36" fill="#fde68a" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(77, 63, `x`, { fs: 10 });
  body += `<rect x="98" y="56" width="14" height="14" fill="#fca5a5" stroke="#111" stroke-width="1.2"/>`;
  body += PT.text(105, 63, `1`, { fs: 10 });
  const figure = PT.svg(250, 95, body);
  const solution = `넓이의 합은 $${n2}x^{2}+${n1}x+${n0}=(${k}x+${m})^{2}$이므로 한 변의 길이는 $${k}x+${m}$이다. $x=${xVal}$일 때 둘레는 $4(${k}\\cdot ${xVal}+${m})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_1_018":function() {
  const _l_res = (function() {
  const m = randInt(2, 6), r = pick([2, 3, 5, 7]);
  const ans = 4 * m * m;
  const stem = `$a=${m}-\\sqrt{${r}}$, $b=${m}+\\sqrt{${r}}$일 때, $a^{2}+2ab+b^{2}$의 값을 구하시오.`;
  const solution = `$a^{2}+2ab+b^{2}=(a+b)^{2}=(${2 * m})^{2}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_2_001":function() {
  const _l_res = (function() {
  const p = randInt(2, 5), q = randInt(2, 6), r = randInt(1, q - 1);
  // (px - y + q)(px + y + r) -> y coef = -r + q = q - r
  const coef = q - r;
  const stem = `$(${p}x-y+${q})(${p}x+y+${r})$를 전개한 식에서 $y$의 계수를 구하시오.`;
  const solution = `$y$항은 $(-y)\\times ${r}+${q}\\times y=${coef}y$이므로 계수는 $${coef}$이다.`;
  return { stem, choices: [], answer: String(coef), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_2_002":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const corr = `$\\dfrac{1}{${k * k}}(x+${k}y)^{2}$`;
  const stem = `다음 중 $\\left(-\\dfrac{1}{${k}}x-y\\right)^{2}$과 전개식이 같은 것을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$\\dfrac{1}{${k * k}}(x-${k}y)^{2}$`,
    `$\\dfrac{1}{${k}}(x+${k}y)^{2}$`,
    `$\\dfrac{1}{${k}}(x-${k}y)^{2}$`,
    `$-\\dfrac{1}{${k * k}}(x+${k}y)^{2}$`
  ]);
  const solution = `$\\left(-\\dfrac{1}{${k}}x-y\\right)^{2}=\\left\\{-\\dfrac{1}{${k}}(x+${k}y)\\right\\}^{2}=\\dfrac{1}{${k * k}}(x+${k}y)^{2}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_2_003":function() {
  const _l_res = (function() {
  const k = randInt(4, 7);
  // (k - 2x)(2x - 3) -> x coef = 2k + 6 >= 14
  const c1 = `$(2x-3)^{2}$`; // -12
  const c2 = `$(-3x-4)(-3x+4)$`; // 0
  const c3 = `$(x+8)(x+5)$`; // 13
  const c4 = `$(3x-2)(5x+1)$`; // -7
  const corr = `$(${k}-2x)(2x-3)$`; // 2k+6 >= 14
  const { choices, answer } = makeChoices(corr, [c1, c2, c3, c4]);
  const solution = `각 식의 $x$의 계수는 $-12$, $0$, $13$, $-7$, $${2 * k + 6}$(순서 무관) 중 가장 큰 것은 $${2 * k + 6}$이다.`;
  return { stem: "다음 중 전개했을 때 $x$의 계수가 가장 큰 것을 고르시오.", choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_2_004":function() {
  const _l_res = (function() {
  const cands = [
    { m: 5, c: 2, r: 6, b: -40 },  // 25 - 24 = 1 => -4*5*2 = -40 => a-b = 40
    { m: 3, c: 2, r: 2, b: -24 },  // 9 - 8 = 1 => -4*3*2 = -24 => a-b = 24
    { m: 7, c: 4, r: 3, b: -112 }  // 49 - 48 = 1 => -4*7*4 = -112 => a-b = 112
  ];
  const s = pick(cands);
  const ans = -s.b;
  const stem = `$\\dfrac{${s.m}-${s.c}\\sqrt{${s.r}}}{${s.m}+${s.c}\\sqrt{${s.r}}}-\\dfrac{${s.m}+${s.c}\\sqrt{${s.r}}}{${s.m}-${s.c}\\sqrt{${s.r}}}=a+b\\sqrt{${s.r}}$일 때, 유리수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`;
  const solution = `분모를 유리화하여 빼면 $a=0$, $b=${s.b}$이므로 $a-b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_2_006":function() {
  const _l_res = (function() {
  const a = randInt(2020, 2035), d = randInt(2, 5);
  const stem = `곱셈 공식을 이용하여 $\\dfrac{${a - d}\\times ${a + d}+${d * d}}{${a}}$의 값을 구하시오.`;
  const solution = `분자가 $(${a}-${d})(${a}+${d})+${d}^{2}=${a}^{2}$이므로 $\\dfrac{${a}^{2}}{${a}}=${a}$이다.`;
  return { stem, choices: [], answer: String(a), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_2_019":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(2, 5), r = randInt(2, 4), s = randInt(2, 5);
  const A = p * r, B = p * s + q * r, C = q * s;
  const corr = `$${r}x+${s}$`;
  const stem = `다음 그림은 선우네 집의 평면도를 나타낸 것이다. 이 평면도는 넓이가 $${A}x^{2}+${B}x+${C}$이고, 가로의 길이가 $${p}x+${q}$인 직사각형 모양이다. 이 평면도의 세로의 길이를 고르시오.`;
  let body = `<rect x="35" y="25" width="150" height="90" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/>`;
  body += PT.line(105, 25, 105, 115, { sw: 1 });
  body += PT.line(35, 70, 185, 70, { sw: 1 });
  body += PT.text(70, 48, `거실`, { fs: 11 });
  body += PT.text(145, 48, `주방`, { fs: 11 });
  body += PT.text(70, 92, `침실`, { fs: 11 });
  body += PT.text(145, 92, `욕실`, { fs: 11 });
  body += PT.text(110, 130, `가로 ${p}x+${q}`, { fs: 11 });
  const figure = PT.svg(220, 148, body);
  const { choices, answer } = makeChoices(corr, [
    `$${p}x+${s}$`, `$${r}x+${s - 1}$`, `$${r + 1}x+${s}$`, `$${r}x+${q}$`
  ]);
  const solution = `$${A}x^{2}+${B}x+${C}=(${p}x+${q})(${r}x+${s})$이므로 세로의 길이는 $${r}x+${s}$이다.`;
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_3_001":function() {
  const _l_res = (function() {
  const N = pick([12, 16, 18, 20]);
  const poss = new Set();
  for (let i = 1; i <= N; i++) {
    if (N % i === 0) {
      poss.add(i + N / i);
      poss.add(-(i + N / i));
    }
  }
  const vals = shuffle(Array.from(poss)).slice(0, 4);
  let wrong = 5;
  while (poss.has(wrong) || vals.includes(wrong)) wrong++;
  const stem = `$(x+a)(x+b)=x^{2}+cx+${N}$이고 $a$, $b$, $c$가 정수일 때, 다음 중 $c$의 값이 될 수 없는 것을 고르시오.`;
  const { choices, answer } = makeChoices(`$${wrong}$`, vals.map(v => `$${v}$`));
  const solution = `$ab=${N}$인 두 정수 $a$, $b$의 합 $c=a+b$가 될 수 없는 값은 $${wrong}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_3_002":function() {
  const _l_res = (function() {
  const p = randInt(3, 5), a = randInt(2, 6);
  // (px + a)(2x - 3) = 2p x^2 + (2a - 3p)x - 3a
  // correct: (px + a)(3x - 2) -> const = -2a
  const xc = 2 * a - 3 * p, c1 = 3 * a, ans = -2 * a;
  const xcs = xc === 0 ? '' : (xc > 0 ? `+${xc}x` : `${xc}x`);
  const stem = `$(${p}x+a)$에 $3x-2$를 곱해야 할 것을 잘못하여 $2x-3$을 곱했더니 $${2 * p}x^{2}${xcs}-${c1}$이 되었다. 바르게 계산한 식의 상수항을 구하시오. (단, $a$는 상수)`;
  const solution = `$-3a=-${c1}$에서 $a=${a}$이므로 바르게 계산한 식의 상수항은 $-2a=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_3_003":function() {
  const _l_res = (function() {
  const k = pick([2, 3]);
  const n = pick([6, 8]);
  const half = n / 2;
  const m = k * Math.pow(10, half) - 1;
  const add = 2 * m + 1;
  const a = k * k, ans = a + n;
  const stem = `한 자리 자연수 $a$, $n$에 대하여 $${m}^{2}+${add}=a\\times 10^{n}$일 때, $a+n$의 값을 구하시오.`;
  const solution = `$(${m}+1)^{2}=(${k}\\times 10^{${half}})^{2}=${a}\\times 10^{${n}}$이므로 $a=${a}$, $n=${n}$, $a+n=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_3_004":function() {
  const _l_res = (function() {
  const m = randInt(2, 5), r = pick([2, 3, 5]);
  // x = sqrt(r) - m => (x+m)^2 = r => x^2 + 2mx = r - m^2 (rational!)
  const corr = `$x^{2}+${2 * m}x$`;
  const stem = `$x=\\sqrt{${r}}-${m}$일 때, 다음 중 유리수인 것을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$x^{2}$`, `$\\sqrt{${r}}x$`, `$x-\\dfrac{1}{x}$`, `$x+${m + 1}$`
  ]);
  const solution = `$(x+${m})^{2}=${r}$에서 $x^{2}+${2 * m}x=${r - m * m}$이므로 유리수이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_3_005":function() {
  const _l_res = (function() {
  const h = randInt(5, 8), w = h + randInt(3, h - 2);
  // Fold 1: h x h square, rem (w-h) x h; Fold 2: (w-h) x (w-h) square, rem FECG is (w-h) x (2h-w)
  // Ensure 2h - w > 0 => w < 2h
  const s1 = w - h, s2 = 2 * h - w, ans = s1 * s2;
  const stem = `가로의 길이가 $${w}\\,\\mathrm{cm}$, 세로의 길이가 $${h}\\,\\mathrm{cm}$인 직사각형 모양의 종이를 그림과 같이 두 번 접었다. 접힌 부분인 사각형 $FECG$의 넓이를 구하시오. (단, 단위는 제외하고 숫자만 쓰시오.)`;
  let body = `<rect x="30" y="25" width="170" height="100" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>`;
  body += PT.line(130, 25, 130, 125, { sw: 1.2 });
  body += PT.line(130, 85, 200, 85, { sw: 1.2 });
  body += `<rect x="130" y="85" width="70" height="40" fill="#cbd5e1" stroke="#111" stroke-width="1.1"/>`;
  body += PT.text(115, 15, `${w} cm`, { fs: 11 });
  body += PT.text(16, 75, `${h} cm`, { fs: 11 });
  body += PT.text(122, 82, `F`, { fs: 10 });
  body += PT.text(130, 134, `E`, { fs: 10 });
  body += PT.text(204, 134, `C`, { fs: 10 });
  body += PT.text(208, 85, `G`, { fs: 10 });
  const figure = PT.svg(230, 150, body);
  const solution = `사각형 $FECG$의 가로 길이는 $${w}-${h}=${s1}$, 세로 길이는 $${h}-${s1}=${s2}$이므로 넓이는 $${s1}\\times ${s2}=${ans}\\,\\mathrm{cm}^{2}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_3_006":function() {
  const _l_res = (function() {
  const a = randInt(1, 3), b = randInt(2, 4), c = -randInt(1, 2), d = -randInt(3, 5);
  // x^3 coef = a+b+c+d, x coef = abc+abd+acd+bcd
  const c3 = a + b + c + d;
  const c1 = a * b * c + a * b * d + a * c * d + b * c * d;
  const ansVal = c3 + c1;
  const stem = `$(x+${a})(x+${b})(x${c})(x${d})$을 전개한 식에서 $x^{3}$의 계수와 $x$의 계수의 합을 고르시오.`;
  const { choices, answer } = makeChoices(`$${ansVal}$`, [
    `$${ansVal - 4}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${ansVal + 4}$`
  ]);
  const solution = `$x^{3}$의 계수는 $${c3}$, $x$의 계수는 $${c1}$이므로 합은 $${ansVal}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_3_009":function() {
  const _l_res = (function() {
  const p = randInt(2, 4), q = randInt(p + 2, 8);
  // p < x < q => sqrt((x-q)^2) - sqrt((x-p)^2) = (q-x) - (x-p) = (p+q) - 2x
  const s = p + q;
  const corr = `$${s}-2x$`;
  const stem = `$${p}<x<${q}$일 때, $\\sqrt{x^{2}-${2 * q}x+${q * q}}-\\sqrt{x^{2}-${2 * p}x+${p * p}}$을 간단히 한 식을 고르시오.`;
  const { choices, answer } = makeChoices(corr, [
    `$2x-${s}$`, `$2x+${s}$`, `$${q - p}-2x$`, `$2x-${q - p}$`
  ]);
  const solution = `$x-${q}<0$, $x-${p}>0$이므로 $(${q}-x)-(x-${p})=${s}-2x$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_3_011":function() {
  const _l_res = (function() {
  // 2^12 - 1 = 4095 = 3^2 * 5 * 7 * 13
  const stem = `다음 중 $2^{12}-1$의 약수가 아닌 것을 고르시오.`;
  const { choices, answer } = makeChoices(`$11$`, [`$3$`, `$5$`, `$7$`, `$13$`]);
  const solution = `$2^{12}-1=(2^{6}+1)(2^{3}+1)(2^{3}-1)=65\\times 9\\times 7=3^{2}\\times 5\\times 7\\times 13$이므로 $11$은 약수가 아니다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_3_013":function() {
  const _l_res = (function() {
  const N = pick([18, 20, 24, 30, 36]);
  const M = N + 1, m = -(N + 1), ans = M - m;
  const stem = `정수 $a$, $b$, $c$에 대하여 $x^{2}+ax+${N}=(x+b)(x+c)$일 때, $a$의 최댓값과 최솟값의 차를 구하시오.`;
  const solution = `$a$의 최댓값은 $${M}$, 최솟값은 $${m}$이므로 차는 $${M}-(${m})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_3_017":function() {
  const _l_res = (function() {
  const m = randInt(3, 5), rad = m * m - 1, c = randInt(4, 12);
  // x = m - sqrt(rad) => (x-m)^2 = rad => x^2 - 2mx = rad - m^2 = -1
  const ans = c - 1;
  const stem = `$x=${m}-\\sqrt{${rad}}$일 때, $x^{2}-${2 * m}x+${c}$의 값을 구하시오.`;
  const solution = `$(x-${m})^{2}=${rad}$에서 $x^{2}-${2 * m}x=-1$이므로 $x^{2}-${2 * m}x+${c}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_03_01_m3_f3j_u2_1_3_018":function() {
  const _l_res = (function() {
  // (x-y)/(x^2-3xy+2y^2) = 1/(x-2y)
  const k = randInt(2, 5), r = pick([2, 3, 5]);
  // y = k + sqrt(r), x = 2y + 1 => x - 2y = 1 => ans = 1!
  const xC = 2 * k + 1, xR = 2;
  const stem = `$x=${xC}+${xR}\\sqrt{${r}}$, $y=${k}+\\sqrt{${r}}$일 때, $\\dfrac{x-y}{x^{2}-3xy+2y^{2}}$의 값을 구하시오.`;
  const solution = `분모를 인수분해하면 $(x-y)(x-2y)$이므로 주어진 식은 $\\dfrac{1}{x-2y}=\\dfrac{1}{1}=1$이다.`;
  return { stem, choices: [], answer: "1", solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_91_03_01_m3_f3a_u2_1_1_001": 2, "f1_91_03_01_m3_f3a_u2_1_1_002": 2, "f1_91_03_01_m3_f3a_u2_1_1_003": 2, "f1_91_03_01_m3_f3a_u2_1_1_004": 3, "f1_91_03_01_m3_f3a_u2_1_1_005": 3, "f1_91_03_01_m3_f3a_u2_1_1_006": 2, "f1_91_03_01_m3_f3a_u2_1_1_007": 2, "f1_91_03_01_m3_f3a_u2_1_1_008": 3, "f1_91_03_01_m3_f3a_u2_1_1_009": 3, "f1_91_03_01_m3_f3a_u2_1_1_010": 3, "f1_91_03_01_m3_f3a_u2_1_1_011": 4, "f1_91_03_01_m3_f3a_u2_1_1_018": 3, "f1_91_03_01_m3_f3a_u2_1_1_019": 3, "f1_91_03_01_m3_f3a_u2_1_2_001": 2, "f1_91_03_01_m3_f3a_u2_1_2_002": 2, "f1_91_03_01_m3_f3a_u2_1_2_003": 2, "f1_91_03_01_m3_f3a_u2_1_2_004": 2, "f1_91_03_01_m3_f3a_u2_1_2_005": 2, "f1_91_03_01_m3_f3a_u2_1_2_006": 3, "f1_91_03_01_m3_f3a_u2_1_2_007": 2, "f1_91_03_01_m3_f3a_u2_1_2_008": 3, "f1_91_03_01_m3_f3a_u2_1_2_009": 2, "f1_91_03_01_m3_f3a_u2_1_2_010": 3, "f1_91_03_01_m3_f3a_u2_1_2_011": 4, "f1_91_03_01_m3_f3a_u2_1_2_014": 3, "f1_91_03_01_m3_f3a_u2_1_2_019": 3, "f1_91_03_01_m3_f3a_u2_1_2_020": 3, "f1_91_03_01_m3_f3a_u2_1_3_001": 2, "f1_91_03_01_m3_f3a_u2_1_3_002": 2, "f1_91_03_01_m3_f3a_u2_1_3_003": 2, "f1_91_03_01_m3_f3a_u2_1_3_004": 3, "f1_91_03_01_m3_f3a_u2_1_3_005": 2, "f1_91_03_01_m3_f3a_u2_1_3_006": 2, "f1_91_03_01_m3_f3a_u2_1_3_007": 3, "f1_91_03_01_m3_f3a_u2_1_3_008": 3, "f1_91_03_01_m3_f3a_u2_1_3_009": 3, "f1_91_03_01_m3_f3a_u2_1_3_010": 4, "f1_91_03_01_m3_f3a_u2_1_3_011": 4, "f1_91_03_01_m3_f3a_u2_1_3_015": 2, "f1_91_03_01_m3_f3a_u2_1_3_018": 3, "f1_91_03_01_m3_f3a_u2_1_3_019": 3, "f1_91_03_01_m3_f3b_u2_1_1_001": 3, "f1_91_03_01_m3_f3b_u2_1_1_002": 2, "f1_91_03_01_m3_f3b_u2_1_1_003": 3, "f1_91_03_01_m3_f3b_u2_1_1_004": 3, "f1_91_03_01_m3_f3b_u2_1_1_005": 4, "f1_91_03_01_m3_f3b_u2_1_1_006": 4, "f1_91_03_01_m3_f3b_u2_1_1_007": 4, "f1_91_03_01_m3_f3b_u2_1_1_008": 3, "f1_91_03_01_m3_f3b_u2_1_1_012": 2, "f1_91_03_01_m3_f3b_u2_1_1_013": 4, "f1_91_03_01_m3_f3b_u2_1_1_014": 3, "f1_91_03_01_m3_f3b_u2_1_1_016": 4, "f1_91_03_01_m3_f3b_u2_1_2_001": 3, "f1_91_03_01_m3_f3b_u2_1_2_002": 3, "f1_91_03_01_m3_f3b_u2_1_2_003": 3, "f1_91_03_01_m3_f3b_u2_1_2_004": 4, "f1_91_03_01_m3_f3b_u2_1_2_005": 3, "f1_91_03_01_m3_f3b_u2_1_2_007": 4, "f1_91_03_01_m3_f3b_u2_1_2_010": 2, "f1_91_03_01_m3_f3b_u2_1_2_016": 4, "f1_91_03_01_m3_f3b_u2_1_2_017": 4, "f1_91_03_01_m3_f3b_u2_1_2_019": 4, "f1_91_03_01_m3_f3b_u2_1_3_001": 3, "f1_91_03_01_m3_f3b_u2_1_3_002": 4, "f1_91_03_01_m3_f3b_u2_1_3_003": 4, "f1_91_03_01_m3_f3b_u2_1_3_018": 4, "f1_91_03_01_m3_f3c_u2_1_1_001": 2, "f1_91_03_01_m3_f3c_u2_1_1_002": 4, "f1_91_03_01_m3_f3c_u2_1_1_003": 3, "f1_91_03_01_m3_f3c_u2_1_1_004": 2, "f1_91_03_01_m3_f3c_u2_1_1_005": 4, "f1_91_03_01_m3_f3c_u2_1_1_006": 2, "f1_91_03_01_m3_f3c_u2_1_1_007": 4, "f1_91_03_01_m3_f3c_u2_1_1_008": 4, "f1_91_03_01_m3_f3c_u2_1_1_018": 3, "f1_91_03_01_m3_f3c_u2_1_2_001": 3, "f1_91_03_01_m3_f3c_u2_1_2_002": 3, "f1_91_03_01_m3_f3c_u2_1_2_003": 3, "f1_91_03_01_m3_f3c_u2_1_2_004": 3, "f1_91_03_01_m3_f3c_u2_1_2_005": 3, "f1_91_03_01_m3_f3c_u2_1_2_006": 3, "f1_91_03_01_m3_f3c_u2_1_2_007": 3, "f1_91_03_01_m3_f3c_u2_1_2_008": 4, "f1_91_03_01_m3_f3c_u2_1_2_009": 4, "f1_91_03_01_m3_f3c_u2_1_2_013": 4, "f1_91_03_01_m3_f3c_u2_1_2_016": 4, "f1_91_03_01_m3_f3c_u2_1_2_017": 4, "f1_91_03_01_m3_f3c_u2_1_3_001": 3, "f1_91_03_01_m3_f3c_u2_1_3_002": 3, "f1_91_03_01_m3_f3c_u2_1_3_003": 3, "f1_91_03_01_m3_f3c_u2_1_3_004": 3, "f1_91_03_01_m3_f3c_u2_1_3_005": 4, "f1_91_03_01_m3_f3c_u2_1_3_006": 2, "f1_91_03_01_m3_f3c_u2_1_3_007": 4, "f1_91_03_01_m3_f3c_u2_1_3_008": 4, "f1_91_03_01_m3_f3c_u2_1_3_009": 4, "f1_91_03_01_m3_f3c_u2_1_3_012": 4, "f1_91_03_01_m3_f3c_u2_1_3_016": 4, "f1_91_03_01_m3_f3d_u2_1_1_001": 2, "f1_91_03_01_m3_f3d_u2_1_1_002": 3, "f1_91_03_01_m3_f3d_u2_1_1_003": 3, "f1_91_03_01_m3_f3d_u2_1_1_004": 3, "f1_91_03_01_m3_f3d_u2_1_1_005": 3, "f1_91_03_01_m3_f3d_u2_1_1_006": 3, "f1_91_03_01_m3_f3d_u2_1_1_007": 3, "f1_91_03_01_m3_f3d_u2_1_1_008": 2, "f1_91_03_01_m3_f3d_u2_1_1_009": 4, "f1_91_03_01_m3_f3d_u2_1_1_010": 3, "f1_91_03_01_m3_f3d_u2_1_2_001": 3, "f1_91_03_01_m3_f3d_u2_1_2_002": 2, "f1_91_03_01_m3_f3d_u2_1_2_003": 3, "f1_91_03_01_m3_f3d_u2_1_2_004": 3, "f1_91_03_01_m3_f3d_u2_1_2_005": 4, "f1_91_03_01_m3_f3d_u2_1_2_006": 3, "f1_91_03_01_m3_f3d_u2_1_2_007": 3, "f1_91_03_01_m3_f3d_u2_1_2_008": 3, "f1_91_03_01_m3_f3d_u2_1_2_009": 4, "f1_91_03_01_m3_f3d_u2_1_2_010": 2, "f1_91_03_01_m3_f3d_u2_1_3_001": 2, "f1_91_03_01_m3_f3d_u2_1_3_002": 3, "f1_91_03_01_m3_f3d_u2_1_3_003": 2, "f1_91_03_01_m3_f3d_u2_1_3_005": 2, "f1_91_03_01_m3_f3d_u2_1_3_006": 3, "f1_91_03_01_m3_f3d_u2_1_3_007": 3, "f1_91_03_01_m3_f3d_u2_1_3_008": 2, "f1_91_03_01_m3_f3d_u2_1_3_009": 3, "f1_91_03_01_m3_f3d_u2_1_3_010": 3, "f1_91_03_01_m3_f3d_u2_1_3_011": 2, "f1_91_03_01_m3_f3d_u2_1_3_018": 4, "f1_91_03_01_m3_f3e_u2_1_1_001": 3, "f1_91_03_01_m3_f3e_u2_1_1_002": 3, "f1_91_03_01_m3_f3e_u2_1_1_004": 2, "f1_91_03_01_m3_f3e_u2_1_1_006": 4, "f1_91_03_01_m3_f3e_u2_1_1_009": 4, "f1_91_03_01_m3_f3e_u2_1_1_010": 4, "f1_91_03_01_m3_f3e_u2_1_1_013": 4, "f1_91_03_01_m3_f3e_u2_1_2_001": 4, "f1_91_03_01_m3_f3e_u2_1_2_002": 3, "f1_91_03_01_m3_f3e_u2_1_2_003": 3, "f1_91_03_01_m3_f3e_u2_1_2_004": 2, "f1_91_03_01_m3_f3e_u2_1_2_005": 3, "f1_91_03_01_m3_f3e_u2_1_2_006": 4, "f1_91_03_01_m3_f3e_u2_1_2_008": 4, "f1_91_03_01_m3_f3e_u2_1_2_010": 4, "f1_91_03_01_m3_f3e_u2_1_2_011": 4, "f1_91_03_01_m3_f3e_u2_1_2_016": 3, "f1_91_03_01_m3_f3e_u2_1_3_001": 3, "f1_91_03_01_m3_f3e_u2_1_3_004": 4, "f1_91_03_01_m3_f3e_u2_1_3_006": 4, "f1_91_03_01_m3_f3e_u2_1_3_007": 4, "f1_91_03_01_m3_f3e_u2_1_3_009": 4, "f1_91_03_01_m3_f3e_u2_1_3_017": 4, "f1_91_03_01_m3_f3f_u2_1_1_001": 3, "f1_91_03_01_m3_f3f_u2_1_1_002": 4, "f1_91_03_01_m3_f3f_u2_1_1_003": 3, "f1_91_03_01_m3_f3f_u2_1_1_004": 4, "f1_91_03_01_m3_f3f_u2_1_1_005": 4, "f1_91_03_01_m3_f3f_u2_1_1_006": 4, "f1_91_03_01_m3_f3f_u2_1_1_007": 3, "f1_91_03_01_m3_f3f_u2_1_1_008": 4, "f1_91_03_01_m3_f3f_u2_1_1_018": 4, "f1_91_03_01_m3_f3f_u2_1_2_001": 4, "f1_91_03_01_m3_f3f_u2_1_2_002": 3, "f1_91_03_01_m3_f3f_u2_1_2_003": 2, "f1_91_03_01_m3_f3f_u2_1_2_004": 4, "f1_91_03_01_m3_f3f_u2_1_2_007": 4, "f1_91_03_01_m3_f3f_u2_1_2_008": 4, "f1_91_03_01_m3_f3f_u2_1_2_017": 4, "f1_91_03_01_m3_f3f_u2_1_2_018": 3, "f1_91_03_01_m3_f3f_u2_1_3_001": 3, "f1_91_03_01_m3_f3f_u2_1_3_002": 4, "f1_91_03_01_m3_f3f_u2_1_3_003": 4, "f1_91_03_01_m3_f3f_u2_1_3_004": 4, "f1_91_03_01_m3_f3f_u2_1_3_006": 4, "f1_91_03_01_m3_f3f_u2_1_3_016": 4, "f1_91_03_01_m3_f3f_u2_1_3_019": 4, "f1_91_03_01_m3_f3g_u2_1_1_001": 3, "f1_91_03_01_m3_f3g_u2_1_1_002": 2, "f1_91_03_01_m3_f3g_u2_1_1_003": 3, "f1_91_03_01_m3_f3g_u2_1_1_004": 3, "f1_91_03_01_m3_f3g_u2_1_1_005": 4, "f1_91_03_01_m3_f3g_u2_1_1_006": 2, "f1_91_03_01_m3_f3g_u2_1_1_007": 4, "f1_91_03_01_m3_f3g_u2_1_1_008": 3, "f1_91_03_01_m3_f3g_u2_1_1_009": 3, "f1_91_03_01_m3_f3g_u2_1_1_012": 4, "f1_91_03_01_m3_f3g_u2_1_1_016": 3, "f1_91_03_01_m3_f3g_u2_1_1_017": 4, "f1_91_03_01_m3_f3g_u2_1_1_018": 4, "f1_91_03_01_m3_f3g_u2_1_1_020": 4, "f1_91_03_01_m3_f3g_u2_1_2_001": 3, "f1_91_03_01_m3_f3g_u2_1_2_002": 3, "f1_91_03_01_m3_f3g_u2_1_2_003": 3, "f1_91_03_01_m3_f3g_u2_1_2_004": 3, "f1_91_03_01_m3_f3g_u2_1_2_005": 4, "f1_91_03_01_m3_f3g_u2_1_2_006": 4, "f1_91_03_01_m3_f3g_u2_1_2_007": 3, "f1_91_03_01_m3_f3g_u2_1_2_008": 3, "f1_91_03_01_m3_f3g_u2_1_2_009": 4, "f1_91_03_01_m3_f3g_u2_1_2_012": 3, "f1_91_03_01_m3_f3g_u2_1_2_017": 2, "f1_91_03_01_m3_f3g_u2_1_2_018": 4, "f1_91_03_01_m3_f3g_u2_1_2_019": 3, "f1_91_03_01_m3_f3g_u2_1_2_020": 3, "f1_91_03_01_m3_f3g_u2_1_3_001": 3, "f1_91_03_01_m3_f3g_u2_1_3_002": 3, "f1_91_03_01_m3_f3g_u2_1_3_003": 4, "f1_91_03_01_m3_f3g_u2_1_3_004": 4, "f1_91_03_01_m3_f3g_u2_1_3_005": 4, "f1_91_03_01_m3_f3g_u2_1_3_006": 4, "f1_91_03_01_m3_f3g_u2_1_3_007": 4, "f1_91_03_01_m3_f3g_u2_1_3_008": 4, "f1_91_03_01_m3_f3g_u2_1_3_009": 4, "f1_91_03_01_m3_f3g_u2_1_3_010": 4, "f1_91_03_01_m3_f3g_u2_1_3_014": 3, "f1_91_03_01_m3_f3g_u2_1_3_015": 4, "f1_91_03_01_m3_f3g_u2_1_3_016": 3, "f1_91_03_01_m3_f3g_u2_1_3_017": 4, "f1_91_03_01_m3_f3g_u2_1_3_020": 4, "f1_91_03_01_m3_f3h_u2_1_1_001": 2, "f1_91_03_01_m3_f3h_u2_1_1_002": 3, "f1_91_03_01_m3_f3h_u2_1_1_003": 3, "f1_91_03_01_m3_f3h_u2_1_1_004": 3, "f1_91_03_01_m3_f3h_u2_1_1_005": 3, "f1_91_03_01_m3_f3h_u2_1_1_006": 3, "f1_91_03_01_m3_f3h_u2_1_1_007": 4, "f1_91_03_01_m3_f3h_u2_1_1_009": 4, "f1_91_03_01_m3_f3h_u2_1_1_010": 4, "f1_91_03_01_m3_f3h_u2_1_1_013": 3, "f1_91_03_01_m3_f3h_u2_1_1_016": 4, "f1_91_03_01_m3_f3h_u2_1_1_020": 4, "f1_91_03_01_m3_f3h_u2_1_2_001": 2, "f1_91_03_01_m3_f3h_u2_1_2_002": 3, "f1_91_03_01_m3_f3h_u2_1_2_003": 3, "f1_91_03_01_m3_f3h_u2_1_2_004": 3, "f1_91_03_01_m3_f3h_u2_1_2_005": 3, "f1_91_03_01_m3_f3h_u2_1_2_006": 2, "f1_91_03_01_m3_f3h_u2_1_2_007": 4, "f1_91_03_01_m3_f3h_u2_1_2_008": 4, "f1_91_03_01_m3_f3h_u2_1_2_009": 4, "f1_91_03_01_m3_f3h_u2_1_2_013": 4, "f1_91_03_01_m3_f3h_u2_1_2_017": 4, "f1_91_03_01_m3_f3h_u2_1_2_020": 4, "f1_91_03_01_m3_f3h_u2_1_3_001": 2, "f1_91_03_01_m3_f3h_u2_1_3_002": 3, "f1_91_03_01_m3_f3h_u2_1_3_003": 3, "f1_91_03_01_m3_f3h_u2_1_3_004": 3, "f1_91_03_01_m3_f3h_u2_1_3_005": 4, "f1_91_03_01_m3_f3h_u2_1_3_006": 2, "f1_91_03_01_m3_f3h_u2_1_3_007": 3, "f1_91_03_01_m3_f3h_u2_1_3_008": 4, "f1_91_03_01_m3_f3h_u2_1_3_009": 4, "f1_91_03_01_m3_f3h_u2_1_3_010": 4, "f1_91_03_01_m3_f3h_u2_1_3_013": 4, "f1_91_03_01_m3_f3h_u2_1_3_016": 4, "f1_91_03_01_m3_f3h_u2_1_3_017": 4, "f1_91_03_01_m3_f3i_u2_1_1_001": 3, "f1_91_03_01_m3_f3i_u2_1_1_002": 3, "f1_91_03_01_m3_f3i_u2_1_1_003": 3, "f1_91_03_01_m3_f3i_u2_1_1_004": 3, "f1_91_03_01_m3_f3i_u2_1_1_007": 2, "f1_91_03_01_m3_f3i_u2_1_1_008": 4, "f1_91_03_01_m3_f3i_u2_1_1_010": 4, "f1_91_03_01_m3_f3i_u2_1_1_019": 4, "f1_91_03_01_m3_f3i_u2_1_2_001": 3, "f1_91_03_01_m3_f3i_u2_1_2_002": 4, "f1_91_03_01_m3_f3i_u2_1_2_003": 3, "f1_91_03_01_m3_f3i_u2_1_2_004": 4, "f1_91_03_01_m3_f3i_u2_1_2_005": 4, "f1_91_03_01_m3_f3i_u2_1_2_007": 4, "f1_91_03_01_m3_f3i_u2_1_2_009": 3, "f1_91_03_01_m3_f3i_u2_1_2_011": 4, "f1_91_03_01_m3_f3i_u2_1_2_016": 4, "f1_91_03_01_m3_f3i_u2_1_2_020": 4, "f1_91_03_01_m3_f3i_u2_1_3_001": 4, "f1_91_03_01_m3_f3i_u2_1_3_002": 4, "f1_91_03_01_m3_f3i_u2_1_3_003": 4, "f1_91_03_01_m3_f3i_u2_1_3_004": 4, "f1_91_03_01_m3_f3i_u2_1_3_005": 4, "f1_91_03_01_m3_f3i_u2_1_3_009": 4, "f1_91_03_01_m3_f3i_u2_1_3_012": 4, "f1_91_03_01_m3_f3i_u2_1_3_015": 4, "f1_91_03_01_m3_f3j_u2_1_1_001": 2, "f1_91_03_01_m3_f3j_u2_1_1_003": 3, "f1_91_03_01_m3_f3j_u2_1_1_004": 4, "f1_91_03_01_m3_f3j_u2_1_1_005": 3, "f1_91_03_01_m3_f3j_u2_1_1_006": 2, "f1_91_03_01_m3_f3j_u2_1_1_007": 3, "f1_91_03_01_m3_f3j_u2_1_1_008": 3, "f1_91_03_01_m3_f3j_u2_1_1_010": 3, "f1_91_03_01_m3_f3j_u2_1_1_017": 4, "f1_91_03_01_m3_f3j_u2_1_1_018": 3, "f1_91_03_01_m3_f3j_u2_1_2_001": 3, "f1_91_03_01_m3_f3j_u2_1_2_002": 2, "f1_91_03_01_m3_f3j_u2_1_2_003": 3, "f1_91_03_01_m3_f3j_u2_1_2_004": 4, "f1_91_03_01_m3_f3j_u2_1_2_006": 4, "f1_91_03_01_m3_f3j_u2_1_2_019": 3, "f1_91_03_01_m3_f3j_u2_1_3_001": 3, "f1_91_03_01_m3_f3j_u2_1_3_002": 3, "f1_91_03_01_m3_f3j_u2_1_3_003": 4, "f1_91_03_01_m3_f3j_u2_1_3_004": 4, "f1_91_03_01_m3_f3j_u2_1_3_005": 4, "f1_91_03_01_m3_f3j_u2_1_3_006": 3, "f1_91_03_01_m3_f3j_u2_1_3_009": 3, "f1_91_03_01_m3_f3j_u2_1_3_011": 4, "f1_91_03_01_m3_f3j_u2_1_3_013": 4, "f1_91_03_01_m3_f3j_u2_1_3_017": 3, "f1_91_03_01_m3_f3j_u2_1_3_018": 4};
const __F1_NAMES={"f1_91_03_01_m3_f3a_u2_1_1_001": "추가 변형 f1_91_03_01_m3_f3a_u2_1_1_001", "f1_91_03_01_m3_f3a_u2_1_1_002": "추가 변형 f1_91_03_01_m3_f3a_u2_1_1_002", "f1_91_03_01_m3_f3a_u2_1_1_003": "추가 변형 f1_91_03_01_m3_f3a_u2_1_1_003", "f1_91_03_01_m3_f3a_u2_1_1_004": "추가 변형 f1_91_03_01_m3_f3a_u2_1_1_004", "f1_91_03_01_m3_f3a_u2_1_1_005": "추가 변형 f1_91_03_01_m3_f3a_u2_1_1_005", "f1_91_03_01_m3_f3a_u2_1_1_006": "추가 변형 f1_91_03_01_m3_f3a_u2_1_1_006", "f1_91_03_01_m3_f3a_u2_1_1_007": "추가 변형 f1_91_03_01_m3_f3a_u2_1_1_007", "f1_91_03_01_m3_f3a_u2_1_1_008": "추가 변형 f1_91_03_01_m3_f3a_u2_1_1_008", "f1_91_03_01_m3_f3a_u2_1_1_009": "추가 변형 f1_91_03_01_m3_f3a_u2_1_1_009", "f1_91_03_01_m3_f3a_u2_1_1_010": "추가 변형 f1_91_03_01_m3_f3a_u2_1_1_010", "f1_91_03_01_m3_f3a_u2_1_1_011": "추가 변형 f1_91_03_01_m3_f3a_u2_1_1_011", "f1_91_03_01_m3_f3a_u2_1_1_018": "추가 변형 f1_91_03_01_m3_f3a_u2_1_1_018", "f1_91_03_01_m3_f3a_u2_1_1_019": "추가 변형 f1_91_03_01_m3_f3a_u2_1_1_019", "f1_91_03_01_m3_f3a_u2_1_2_001": "추가 변형 f1_91_03_01_m3_f3a_u2_1_2_001", "f1_91_03_01_m3_f3a_u2_1_2_002": "추가 변형 f1_91_03_01_m3_f3a_u2_1_2_002", "f1_91_03_01_m3_f3a_u2_1_2_003": "추가 변형 f1_91_03_01_m3_f3a_u2_1_2_003", "f1_91_03_01_m3_f3a_u2_1_2_004": "추가 변형 f1_91_03_01_m3_f3a_u2_1_2_004", "f1_91_03_01_m3_f3a_u2_1_2_005": "추가 변형 f1_91_03_01_m3_f3a_u2_1_2_005", "f1_91_03_01_m3_f3a_u2_1_2_006": "추가 변형 f1_91_03_01_m3_f3a_u2_1_2_006", "f1_91_03_01_m3_f3a_u2_1_2_007": "추가 변형 f1_91_03_01_m3_f3a_u2_1_2_007", "f1_91_03_01_m3_f3a_u2_1_2_008": "추가 변형 f1_91_03_01_m3_f3a_u2_1_2_008", "f1_91_03_01_m3_f3a_u2_1_2_009": "추가 변형 f1_91_03_01_m3_f3a_u2_1_2_009", "f1_91_03_01_m3_f3a_u2_1_2_010": "추가 변형 f1_91_03_01_m3_f3a_u2_1_2_010", "f1_91_03_01_m3_f3a_u2_1_2_011": "추가 변형 f1_91_03_01_m3_f3a_u2_1_2_011", "f1_91_03_01_m3_f3a_u2_1_2_014": "추가 변형 f1_91_03_01_m3_f3a_u2_1_2_014", "f1_91_03_01_m3_f3a_u2_1_2_019": "추가 변형 f1_91_03_01_m3_f3a_u2_1_2_019", "f1_91_03_01_m3_f3a_u2_1_2_020": "추가 변형 f1_91_03_01_m3_f3a_u2_1_2_020", "f1_91_03_01_m3_f3a_u2_1_3_001": "추가 변형 f1_91_03_01_m3_f3a_u2_1_3_001", "f1_91_03_01_m3_f3a_u2_1_3_002": "추가 변형 f1_91_03_01_m3_f3a_u2_1_3_002", "f1_91_03_01_m3_f3a_u2_1_3_003": "추가 변형 f1_91_03_01_m3_f3a_u2_1_3_003", "f1_91_03_01_m3_f3a_u2_1_3_004": "추가 변형 f1_91_03_01_m3_f3a_u2_1_3_004", "f1_91_03_01_m3_f3a_u2_1_3_005": "추가 변형 f1_91_03_01_m3_f3a_u2_1_3_005", "f1_91_03_01_m3_f3a_u2_1_3_006": "추가 변형 f1_91_03_01_m3_f3a_u2_1_3_006", "f1_91_03_01_m3_f3a_u2_1_3_007": "추가 변형 f1_91_03_01_m3_f3a_u2_1_3_007", "f1_91_03_01_m3_f3a_u2_1_3_008": "추가 변형 f1_91_03_01_m3_f3a_u2_1_3_008", "f1_91_03_01_m3_f3a_u2_1_3_009": "추가 변형 f1_91_03_01_m3_f3a_u2_1_3_009", "f1_91_03_01_m3_f3a_u2_1_3_010": "추가 변형 f1_91_03_01_m3_f3a_u2_1_3_010", "f1_91_03_01_m3_f3a_u2_1_3_011": "추가 변형 f1_91_03_01_m3_f3a_u2_1_3_011", "f1_91_03_01_m3_f3a_u2_1_3_015": "추가 변형 f1_91_03_01_m3_f3a_u2_1_3_015", "f1_91_03_01_m3_f3a_u2_1_3_018": "추가 변형 f1_91_03_01_m3_f3a_u2_1_3_018", "f1_91_03_01_m3_f3a_u2_1_3_019": "추가 변형 f1_91_03_01_m3_f3a_u2_1_3_019", "f1_91_03_01_m3_f3b_u2_1_1_001": "추가 변형 f1_91_03_01_m3_f3b_u2_1_1_001", "f1_91_03_01_m3_f3b_u2_1_1_002": "추가 변형 f1_91_03_01_m3_f3b_u2_1_1_002", "f1_91_03_01_m3_f3b_u2_1_1_003": "추가 변형 f1_91_03_01_m3_f3b_u2_1_1_003", "f1_91_03_01_m3_f3b_u2_1_1_004": "추가 변형 f1_91_03_01_m3_f3b_u2_1_1_004", "f1_91_03_01_m3_f3b_u2_1_1_005": "추가 변형 f1_91_03_01_m3_f3b_u2_1_1_005", "f1_91_03_01_m3_f3b_u2_1_1_006": "추가 변형 f1_91_03_01_m3_f3b_u2_1_1_006", "f1_91_03_01_m3_f3b_u2_1_1_007": "추가 변형 f1_91_03_01_m3_f3b_u2_1_1_007", "f1_91_03_01_m3_f3b_u2_1_1_008": "추가 변형 f1_91_03_01_m3_f3b_u2_1_1_008", "f1_91_03_01_m3_f3b_u2_1_1_012": "추가 변형 f1_91_03_01_m3_f3b_u2_1_1_012", "f1_91_03_01_m3_f3b_u2_1_1_013": "추가 변형 f1_91_03_01_m3_f3b_u2_1_1_013", "f1_91_03_01_m3_f3b_u2_1_1_014": "추가 변형 f1_91_03_01_m3_f3b_u2_1_1_014", "f1_91_03_01_m3_f3b_u2_1_1_016": "추가 변형 f1_91_03_01_m3_f3b_u2_1_1_016", "f1_91_03_01_m3_f3b_u2_1_2_001": "추가 변형 f1_91_03_01_m3_f3b_u2_1_2_001", "f1_91_03_01_m3_f3b_u2_1_2_002": "추가 변형 f1_91_03_01_m3_f3b_u2_1_2_002", "f1_91_03_01_m3_f3b_u2_1_2_003": "추가 변형 f1_91_03_01_m3_f3b_u2_1_2_003", "f1_91_03_01_m3_f3b_u2_1_2_004": "추가 변형 f1_91_03_01_m3_f3b_u2_1_2_004", "f1_91_03_01_m3_f3b_u2_1_2_005": "추가 변형 f1_91_03_01_m3_f3b_u2_1_2_005", "f1_91_03_01_m3_f3b_u2_1_2_007": "추가 변형 f1_91_03_01_m3_f3b_u2_1_2_007", "f1_91_03_01_m3_f3b_u2_1_2_010": "추가 변형 f1_91_03_01_m3_f3b_u2_1_2_010", "f1_91_03_01_m3_f3b_u2_1_2_016": "추가 변형 f1_91_03_01_m3_f3b_u2_1_2_016", "f1_91_03_01_m3_f3b_u2_1_2_017": "추가 변형 f1_91_03_01_m3_f3b_u2_1_2_017", "f1_91_03_01_m3_f3b_u2_1_2_019": "추가 변형 f1_91_03_01_m3_f3b_u2_1_2_019", "f1_91_03_01_m3_f3b_u2_1_3_001": "추가 변형 f1_91_03_01_m3_f3b_u2_1_3_001", "f1_91_03_01_m3_f3b_u2_1_3_002": "추가 변형 f1_91_03_01_m3_f3b_u2_1_3_002", "f1_91_03_01_m3_f3b_u2_1_3_003": "추가 변형 f1_91_03_01_m3_f3b_u2_1_3_003", "f1_91_03_01_m3_f3b_u2_1_3_018": "추가 변형 f1_91_03_01_m3_f3b_u2_1_3_018", "f1_91_03_01_m3_f3c_u2_1_1_001": "추가 변형 f1_91_03_01_m3_f3c_u2_1_1_001", "f1_91_03_01_m3_f3c_u2_1_1_002": "추가 변형 f1_91_03_01_m3_f3c_u2_1_1_002", "f1_91_03_01_m3_f3c_u2_1_1_003": "추가 변형 f1_91_03_01_m3_f3c_u2_1_1_003", "f1_91_03_01_m3_f3c_u2_1_1_004": "추가 변형 f1_91_03_01_m3_f3c_u2_1_1_004", "f1_91_03_01_m3_f3c_u2_1_1_005": "추가 변형 f1_91_03_01_m3_f3c_u2_1_1_005", "f1_91_03_01_m3_f3c_u2_1_1_006": "추가 변형 f1_91_03_01_m3_f3c_u2_1_1_006", "f1_91_03_01_m3_f3c_u2_1_1_007": "추가 변형 f1_91_03_01_m3_f3c_u2_1_1_007", "f1_91_03_01_m3_f3c_u2_1_1_008": "추가 변형 f1_91_03_01_m3_f3c_u2_1_1_008", "f1_91_03_01_m3_f3c_u2_1_1_018": "추가 변형 f1_91_03_01_m3_f3c_u2_1_1_018", "f1_91_03_01_m3_f3c_u2_1_2_001": "추가 변형 f1_91_03_01_m3_f3c_u2_1_2_001", "f1_91_03_01_m3_f3c_u2_1_2_002": "추가 변형 f1_91_03_01_m3_f3c_u2_1_2_002", "f1_91_03_01_m3_f3c_u2_1_2_003": "추가 변형 f1_91_03_01_m3_f3c_u2_1_2_003", "f1_91_03_01_m3_f3c_u2_1_2_004": "추가 변형 f1_91_03_01_m3_f3c_u2_1_2_004", "f1_91_03_01_m3_f3c_u2_1_2_005": "추가 변형 f1_91_03_01_m3_f3c_u2_1_2_005", "f1_91_03_01_m3_f3c_u2_1_2_006": "추가 변형 f1_91_03_01_m3_f3c_u2_1_2_006", "f1_91_03_01_m3_f3c_u2_1_2_007": "추가 변형 f1_91_03_01_m3_f3c_u2_1_2_007", "f1_91_03_01_m3_f3c_u2_1_2_008": "추가 변형 f1_91_03_01_m3_f3c_u2_1_2_008", "f1_91_03_01_m3_f3c_u2_1_2_009": "추가 변형 f1_91_03_01_m3_f3c_u2_1_2_009", "f1_91_03_01_m3_f3c_u2_1_2_013": "추가 변형 f1_91_03_01_m3_f3c_u2_1_2_013", "f1_91_03_01_m3_f3c_u2_1_2_016": "추가 변형 f1_91_03_01_m3_f3c_u2_1_2_016", "f1_91_03_01_m3_f3c_u2_1_2_017": "추가 변형 f1_91_03_01_m3_f3c_u2_1_2_017", "f1_91_03_01_m3_f3c_u2_1_3_001": "추가 변형 f1_91_03_01_m3_f3c_u2_1_3_001", "f1_91_03_01_m3_f3c_u2_1_3_002": "추가 변형 f1_91_03_01_m3_f3c_u2_1_3_002", "f1_91_03_01_m3_f3c_u2_1_3_003": "추가 변형 f1_91_03_01_m3_f3c_u2_1_3_003", "f1_91_03_01_m3_f3c_u2_1_3_004": "추가 변형 f1_91_03_01_m3_f3c_u2_1_3_004", "f1_91_03_01_m3_f3c_u2_1_3_005": "추가 변형 f1_91_03_01_m3_f3c_u2_1_3_005", "f1_91_03_01_m3_f3c_u2_1_3_006": "추가 변형 f1_91_03_01_m3_f3c_u2_1_3_006", "f1_91_03_01_m3_f3c_u2_1_3_007": "추가 변형 f1_91_03_01_m3_f3c_u2_1_3_007", "f1_91_03_01_m3_f3c_u2_1_3_008": "추가 변형 f1_91_03_01_m3_f3c_u2_1_3_008", "f1_91_03_01_m3_f3c_u2_1_3_009": "추가 변형 f1_91_03_01_m3_f3c_u2_1_3_009", "f1_91_03_01_m3_f3c_u2_1_3_012": "추가 변형 f1_91_03_01_m3_f3c_u2_1_3_012", "f1_91_03_01_m3_f3c_u2_1_3_016": "추가 변형 f1_91_03_01_m3_f3c_u2_1_3_016", "f1_91_03_01_m3_f3d_u2_1_1_001": "추가 변형 f1_91_03_01_m3_f3d_u2_1_1_001", "f1_91_03_01_m3_f3d_u2_1_1_002": "추가 변형 f1_91_03_01_m3_f3d_u2_1_1_002", "f1_91_03_01_m3_f3d_u2_1_1_003": "추가 변형 f1_91_03_01_m3_f3d_u2_1_1_003", "f1_91_03_01_m3_f3d_u2_1_1_004": "추가 변형 f1_91_03_01_m3_f3d_u2_1_1_004", "f1_91_03_01_m3_f3d_u2_1_1_005": "추가 변형 f1_91_03_01_m3_f3d_u2_1_1_005", "f1_91_03_01_m3_f3d_u2_1_1_006": "추가 변형 f1_91_03_01_m3_f3d_u2_1_1_006", "f1_91_03_01_m3_f3d_u2_1_1_007": "추가 변형 f1_91_03_01_m3_f3d_u2_1_1_007", "f1_91_03_01_m3_f3d_u2_1_1_008": "추가 변형 f1_91_03_01_m3_f3d_u2_1_1_008", "f1_91_03_01_m3_f3d_u2_1_1_009": "추가 변형 f1_91_03_01_m3_f3d_u2_1_1_009", "f1_91_03_01_m3_f3d_u2_1_1_010": "추가 변형 f1_91_03_01_m3_f3d_u2_1_1_010", "f1_91_03_01_m3_f3d_u2_1_2_001": "추가 변형 f1_91_03_01_m3_f3d_u2_1_2_001", "f1_91_03_01_m3_f3d_u2_1_2_002": "추가 변형 f1_91_03_01_m3_f3d_u2_1_2_002", "f1_91_03_01_m3_f3d_u2_1_2_003": "추가 변형 f1_91_03_01_m3_f3d_u2_1_2_003", "f1_91_03_01_m3_f3d_u2_1_2_004": "추가 변형 f1_91_03_01_m3_f3d_u2_1_2_004", "f1_91_03_01_m3_f3d_u2_1_2_005": "추가 변형 f1_91_03_01_m3_f3d_u2_1_2_005", "f1_91_03_01_m3_f3d_u2_1_2_006": "추가 변형 f1_91_03_01_m3_f3d_u2_1_2_006", "f1_91_03_01_m3_f3d_u2_1_2_007": "추가 변형 f1_91_03_01_m3_f3d_u2_1_2_007", "f1_91_03_01_m3_f3d_u2_1_2_008": "추가 변형 f1_91_03_01_m3_f3d_u2_1_2_008", "f1_91_03_01_m3_f3d_u2_1_2_009": "추가 변형 f1_91_03_01_m3_f3d_u2_1_2_009", "f1_91_03_01_m3_f3d_u2_1_2_010": "추가 변형 f1_91_03_01_m3_f3d_u2_1_2_010", "f1_91_03_01_m3_f3d_u2_1_3_001": "추가 변형 f1_91_03_01_m3_f3d_u2_1_3_001", "f1_91_03_01_m3_f3d_u2_1_3_002": "추가 변형 f1_91_03_01_m3_f3d_u2_1_3_002", "f1_91_03_01_m3_f3d_u2_1_3_003": "추가 변형 f1_91_03_01_m3_f3d_u2_1_3_003", "f1_91_03_01_m3_f3d_u2_1_3_005": "추가 변형 f1_91_03_01_m3_f3d_u2_1_3_005", "f1_91_03_01_m3_f3d_u2_1_3_006": "추가 변형 f1_91_03_01_m3_f3d_u2_1_3_006", "f1_91_03_01_m3_f3d_u2_1_3_007": "추가 변형 f1_91_03_01_m3_f3d_u2_1_3_007", "f1_91_03_01_m3_f3d_u2_1_3_008": "추가 변형 f1_91_03_01_m3_f3d_u2_1_3_008", "f1_91_03_01_m3_f3d_u2_1_3_009": "추가 변형 f1_91_03_01_m3_f3d_u2_1_3_009", "f1_91_03_01_m3_f3d_u2_1_3_010": "추가 변형 f1_91_03_01_m3_f3d_u2_1_3_010", "f1_91_03_01_m3_f3d_u2_1_3_011": "추가 변형 f1_91_03_01_m3_f3d_u2_1_3_011", "f1_91_03_01_m3_f3d_u2_1_3_018": "추가 변형 f1_91_03_01_m3_f3d_u2_1_3_018", "f1_91_03_01_m3_f3e_u2_1_1_001": "추가 변형 f1_91_03_01_m3_f3e_u2_1_1_001", "f1_91_03_01_m3_f3e_u2_1_1_002": "추가 변형 f1_91_03_01_m3_f3e_u2_1_1_002", "f1_91_03_01_m3_f3e_u2_1_1_004": "추가 변형 f1_91_03_01_m3_f3e_u2_1_1_004", "f1_91_03_01_m3_f3e_u2_1_1_006": "추가 변형 f1_91_03_01_m3_f3e_u2_1_1_006", "f1_91_03_01_m3_f3e_u2_1_1_009": "추가 변형 f1_91_03_01_m3_f3e_u2_1_1_009", "f1_91_03_01_m3_f3e_u2_1_1_010": "추가 변형 f1_91_03_01_m3_f3e_u2_1_1_010", "f1_91_03_01_m3_f3e_u2_1_1_013": "추가 변형 f1_91_03_01_m3_f3e_u2_1_1_013", "f1_91_03_01_m3_f3e_u2_1_2_001": "추가 변형 f1_91_03_01_m3_f3e_u2_1_2_001", "f1_91_03_01_m3_f3e_u2_1_2_002": "추가 변형 f1_91_03_01_m3_f3e_u2_1_2_002", "f1_91_03_01_m3_f3e_u2_1_2_003": "추가 변형 f1_91_03_01_m3_f3e_u2_1_2_003", "f1_91_03_01_m3_f3e_u2_1_2_004": "추가 변형 f1_91_03_01_m3_f3e_u2_1_2_004", "f1_91_03_01_m3_f3e_u2_1_2_005": "추가 변형 f1_91_03_01_m3_f3e_u2_1_2_005", "f1_91_03_01_m3_f3e_u2_1_2_006": "추가 변형 f1_91_03_01_m3_f3e_u2_1_2_006", "f1_91_03_01_m3_f3e_u2_1_2_008": "추가 변형 f1_91_03_01_m3_f3e_u2_1_2_008", "f1_91_03_01_m3_f3e_u2_1_2_010": "추가 변형 f1_91_03_01_m3_f3e_u2_1_2_010", "f1_91_03_01_m3_f3e_u2_1_2_011": "추가 변형 f1_91_03_01_m3_f3e_u2_1_2_011", "f1_91_03_01_m3_f3e_u2_1_2_016": "추가 변형 f1_91_03_01_m3_f3e_u2_1_2_016", "f1_91_03_01_m3_f3e_u2_1_3_001": "추가 변형 f1_91_03_01_m3_f3e_u2_1_3_001", "f1_91_03_01_m3_f3e_u2_1_3_004": "추가 변형 f1_91_03_01_m3_f3e_u2_1_3_004", "f1_91_03_01_m3_f3e_u2_1_3_006": "추가 변형 f1_91_03_01_m3_f3e_u2_1_3_006", "f1_91_03_01_m3_f3e_u2_1_3_007": "추가 변형 f1_91_03_01_m3_f3e_u2_1_3_007", "f1_91_03_01_m3_f3e_u2_1_3_009": "추가 변형 f1_91_03_01_m3_f3e_u2_1_3_009", "f1_91_03_01_m3_f3e_u2_1_3_017": "추가 변형 f1_91_03_01_m3_f3e_u2_1_3_017", "f1_91_03_01_m3_f3f_u2_1_1_001": "추가 변형 f1_91_03_01_m3_f3f_u2_1_1_001", "f1_91_03_01_m3_f3f_u2_1_1_002": "추가 변형 f1_91_03_01_m3_f3f_u2_1_1_002", "f1_91_03_01_m3_f3f_u2_1_1_003": "추가 변형 f1_91_03_01_m3_f3f_u2_1_1_003", "f1_91_03_01_m3_f3f_u2_1_1_004": "추가 변형 f1_91_03_01_m3_f3f_u2_1_1_004", "f1_91_03_01_m3_f3f_u2_1_1_005": "추가 변형 f1_91_03_01_m3_f3f_u2_1_1_005", "f1_91_03_01_m3_f3f_u2_1_1_006": "추가 변형 f1_91_03_01_m3_f3f_u2_1_1_006", "f1_91_03_01_m3_f3f_u2_1_1_007": "추가 변형 f1_91_03_01_m3_f3f_u2_1_1_007", "f1_91_03_01_m3_f3f_u2_1_1_008": "추가 변형 f1_91_03_01_m3_f3f_u2_1_1_008", "f1_91_03_01_m3_f3f_u2_1_1_018": "추가 변형 f1_91_03_01_m3_f3f_u2_1_1_018", "f1_91_03_01_m3_f3f_u2_1_2_001": "추가 변형 f1_91_03_01_m3_f3f_u2_1_2_001", "f1_91_03_01_m3_f3f_u2_1_2_002": "추가 변형 f1_91_03_01_m3_f3f_u2_1_2_002", "f1_91_03_01_m3_f3f_u2_1_2_003": "추가 변형 f1_91_03_01_m3_f3f_u2_1_2_003", "f1_91_03_01_m3_f3f_u2_1_2_004": "추가 변형 f1_91_03_01_m3_f3f_u2_1_2_004", "f1_91_03_01_m3_f3f_u2_1_2_007": "추가 변형 f1_91_03_01_m3_f3f_u2_1_2_007", "f1_91_03_01_m3_f3f_u2_1_2_008": "추가 변형 f1_91_03_01_m3_f3f_u2_1_2_008", "f1_91_03_01_m3_f3f_u2_1_2_017": "추가 변형 f1_91_03_01_m3_f3f_u2_1_2_017", "f1_91_03_01_m3_f3f_u2_1_2_018": "추가 변형 f1_91_03_01_m3_f3f_u2_1_2_018", "f1_91_03_01_m3_f3f_u2_1_3_001": "추가 변형 f1_91_03_01_m3_f3f_u2_1_3_001", "f1_91_03_01_m3_f3f_u2_1_3_002": "추가 변형 f1_91_03_01_m3_f3f_u2_1_3_002", "f1_91_03_01_m3_f3f_u2_1_3_003": "추가 변형 f1_91_03_01_m3_f3f_u2_1_3_003", "f1_91_03_01_m3_f3f_u2_1_3_004": "추가 변형 f1_91_03_01_m3_f3f_u2_1_3_004", "f1_91_03_01_m3_f3f_u2_1_3_006": "추가 변형 f1_91_03_01_m3_f3f_u2_1_3_006", "f1_91_03_01_m3_f3f_u2_1_3_016": "추가 변형 f1_91_03_01_m3_f3f_u2_1_3_016", "f1_91_03_01_m3_f3f_u2_1_3_019": "추가 변형 f1_91_03_01_m3_f3f_u2_1_3_019", "f1_91_03_01_m3_f3g_u2_1_1_001": "추가 변형 f1_91_03_01_m3_f3g_u2_1_1_001", "f1_91_03_01_m3_f3g_u2_1_1_002": "추가 변형 f1_91_03_01_m3_f3g_u2_1_1_002", "f1_91_03_01_m3_f3g_u2_1_1_003": "추가 변형 f1_91_03_01_m3_f3g_u2_1_1_003", "f1_91_03_01_m3_f3g_u2_1_1_004": "추가 변형 f1_91_03_01_m3_f3g_u2_1_1_004", "f1_91_03_01_m3_f3g_u2_1_1_005": "추가 변형 f1_91_03_01_m3_f3g_u2_1_1_005", "f1_91_03_01_m3_f3g_u2_1_1_006": "추가 변형 f1_91_03_01_m3_f3g_u2_1_1_006", "f1_91_03_01_m3_f3g_u2_1_1_007": "추가 변형 f1_91_03_01_m3_f3g_u2_1_1_007", "f1_91_03_01_m3_f3g_u2_1_1_008": "추가 변형 f1_91_03_01_m3_f3g_u2_1_1_008", "f1_91_03_01_m3_f3g_u2_1_1_009": "추가 변형 f1_91_03_01_m3_f3g_u2_1_1_009", "f1_91_03_01_m3_f3g_u2_1_1_012": "추가 변형 f1_91_03_01_m3_f3g_u2_1_1_012", "f1_91_03_01_m3_f3g_u2_1_1_016": "추가 변형 f1_91_03_01_m3_f3g_u2_1_1_016", "f1_91_03_01_m3_f3g_u2_1_1_017": "추가 변형 f1_91_03_01_m3_f3g_u2_1_1_017", "f1_91_03_01_m3_f3g_u2_1_1_018": "추가 변형 f1_91_03_01_m3_f3g_u2_1_1_018", "f1_91_03_01_m3_f3g_u2_1_1_020": "추가 변형 f1_91_03_01_m3_f3g_u2_1_1_020", "f1_91_03_01_m3_f3g_u2_1_2_001": "추가 변형 f1_91_03_01_m3_f3g_u2_1_2_001", "f1_91_03_01_m3_f3g_u2_1_2_002": "추가 변형 f1_91_03_01_m3_f3g_u2_1_2_002", "f1_91_03_01_m3_f3g_u2_1_2_003": "추가 변형 f1_91_03_01_m3_f3g_u2_1_2_003", "f1_91_03_01_m3_f3g_u2_1_2_004": "추가 변형 f1_91_03_01_m3_f3g_u2_1_2_004", "f1_91_03_01_m3_f3g_u2_1_2_005": "추가 변형 f1_91_03_01_m3_f3g_u2_1_2_005", "f1_91_03_01_m3_f3g_u2_1_2_006": "추가 변형 f1_91_03_01_m3_f3g_u2_1_2_006", "f1_91_03_01_m3_f3g_u2_1_2_007": "추가 변형 f1_91_03_01_m3_f3g_u2_1_2_007", "f1_91_03_01_m3_f3g_u2_1_2_008": "추가 변형 f1_91_03_01_m3_f3g_u2_1_2_008", "f1_91_03_01_m3_f3g_u2_1_2_009": "추가 변형 f1_91_03_01_m3_f3g_u2_1_2_009", "f1_91_03_01_m3_f3g_u2_1_2_012": "추가 변형 f1_91_03_01_m3_f3g_u2_1_2_012", "f1_91_03_01_m3_f3g_u2_1_2_017": "추가 변형 f1_91_03_01_m3_f3g_u2_1_2_017", "f1_91_03_01_m3_f3g_u2_1_2_018": "추가 변형 f1_91_03_01_m3_f3g_u2_1_2_018", "f1_91_03_01_m3_f3g_u2_1_2_019": "추가 변형 f1_91_03_01_m3_f3g_u2_1_2_019", "f1_91_03_01_m3_f3g_u2_1_2_020": "추가 변형 f1_91_03_01_m3_f3g_u2_1_2_020", "f1_91_03_01_m3_f3g_u2_1_3_001": "추가 변형 f1_91_03_01_m3_f3g_u2_1_3_001", "f1_91_03_01_m3_f3g_u2_1_3_002": "추가 변형 f1_91_03_01_m3_f3g_u2_1_3_002", "f1_91_03_01_m3_f3g_u2_1_3_003": "추가 변형 f1_91_03_01_m3_f3g_u2_1_3_003", "f1_91_03_01_m3_f3g_u2_1_3_004": "추가 변형 f1_91_03_01_m3_f3g_u2_1_3_004", "f1_91_03_01_m3_f3g_u2_1_3_005": "추가 변형 f1_91_03_01_m3_f3g_u2_1_3_005", "f1_91_03_01_m3_f3g_u2_1_3_006": "추가 변형 f1_91_03_01_m3_f3g_u2_1_3_006", "f1_91_03_01_m3_f3g_u2_1_3_007": "추가 변형 f1_91_03_01_m3_f3g_u2_1_3_007", "f1_91_03_01_m3_f3g_u2_1_3_008": "추가 변형 f1_91_03_01_m3_f3g_u2_1_3_008", "f1_91_03_01_m3_f3g_u2_1_3_009": "추가 변형 f1_91_03_01_m3_f3g_u2_1_3_009", "f1_91_03_01_m3_f3g_u2_1_3_010": "추가 변형 f1_91_03_01_m3_f3g_u2_1_3_010", "f1_91_03_01_m3_f3g_u2_1_3_014": "추가 변형 f1_91_03_01_m3_f3g_u2_1_3_014", "f1_91_03_01_m3_f3g_u2_1_3_015": "추가 변형 f1_91_03_01_m3_f3g_u2_1_3_015", "f1_91_03_01_m3_f3g_u2_1_3_016": "추가 변형 f1_91_03_01_m3_f3g_u2_1_3_016", "f1_91_03_01_m3_f3g_u2_1_3_017": "추가 변형 f1_91_03_01_m3_f3g_u2_1_3_017", "f1_91_03_01_m3_f3g_u2_1_3_020": "추가 변형 f1_91_03_01_m3_f3g_u2_1_3_020", "f1_91_03_01_m3_f3h_u2_1_1_001": "추가 변형 f1_91_03_01_m3_f3h_u2_1_1_001", "f1_91_03_01_m3_f3h_u2_1_1_002": "추가 변형 f1_91_03_01_m3_f3h_u2_1_1_002", "f1_91_03_01_m3_f3h_u2_1_1_003": "추가 변형 f1_91_03_01_m3_f3h_u2_1_1_003", "f1_91_03_01_m3_f3h_u2_1_1_004": "추가 변형 f1_91_03_01_m3_f3h_u2_1_1_004", "f1_91_03_01_m3_f3h_u2_1_1_005": "추가 변형 f1_91_03_01_m3_f3h_u2_1_1_005", "f1_91_03_01_m3_f3h_u2_1_1_006": "추가 변형 f1_91_03_01_m3_f3h_u2_1_1_006", "f1_91_03_01_m3_f3h_u2_1_1_007": "추가 변형 f1_91_03_01_m3_f3h_u2_1_1_007", "f1_91_03_01_m3_f3h_u2_1_1_009": "추가 변형 f1_91_03_01_m3_f3h_u2_1_1_009", "f1_91_03_01_m3_f3h_u2_1_1_010": "추가 변형 f1_91_03_01_m3_f3h_u2_1_1_010", "f1_91_03_01_m3_f3h_u2_1_1_013": "추가 변형 f1_91_03_01_m3_f3h_u2_1_1_013", "f1_91_03_01_m3_f3h_u2_1_1_016": "추가 변형 f1_91_03_01_m3_f3h_u2_1_1_016", "f1_91_03_01_m3_f3h_u2_1_1_020": "추가 변형 f1_91_03_01_m3_f3h_u2_1_1_020", "f1_91_03_01_m3_f3h_u2_1_2_001": "추가 변형 f1_91_03_01_m3_f3h_u2_1_2_001", "f1_91_03_01_m3_f3h_u2_1_2_002": "추가 변형 f1_91_03_01_m3_f3h_u2_1_2_002", "f1_91_03_01_m3_f3h_u2_1_2_003": "추가 변형 f1_91_03_01_m3_f3h_u2_1_2_003", "f1_91_03_01_m3_f3h_u2_1_2_004": "추가 변형 f1_91_03_01_m3_f3h_u2_1_2_004", "f1_91_03_01_m3_f3h_u2_1_2_005": "추가 변형 f1_91_03_01_m3_f3h_u2_1_2_005", "f1_91_03_01_m3_f3h_u2_1_2_006": "추가 변형 f1_91_03_01_m3_f3h_u2_1_2_006", "f1_91_03_01_m3_f3h_u2_1_2_007": "추가 변형 f1_91_03_01_m3_f3h_u2_1_2_007", "f1_91_03_01_m3_f3h_u2_1_2_008": "추가 변형 f1_91_03_01_m3_f3h_u2_1_2_008", "f1_91_03_01_m3_f3h_u2_1_2_009": "추가 변형 f1_91_03_01_m3_f3h_u2_1_2_009", "f1_91_03_01_m3_f3h_u2_1_2_013": "추가 변형 f1_91_03_01_m3_f3h_u2_1_2_013", "f1_91_03_01_m3_f3h_u2_1_2_017": "추가 변형 f1_91_03_01_m3_f3h_u2_1_2_017", "f1_91_03_01_m3_f3h_u2_1_2_020": "추가 변형 f1_91_03_01_m3_f3h_u2_1_2_020", "f1_91_03_01_m3_f3h_u2_1_3_001": "추가 변형 f1_91_03_01_m3_f3h_u2_1_3_001", "f1_91_03_01_m3_f3h_u2_1_3_002": "추가 변형 f1_91_03_01_m3_f3h_u2_1_3_002", "f1_91_03_01_m3_f3h_u2_1_3_003": "추가 변형 f1_91_03_01_m3_f3h_u2_1_3_003", "f1_91_03_01_m3_f3h_u2_1_3_004": "추가 변형 f1_91_03_01_m3_f3h_u2_1_3_004", "f1_91_03_01_m3_f3h_u2_1_3_005": "추가 변형 f1_91_03_01_m3_f3h_u2_1_3_005", "f1_91_03_01_m3_f3h_u2_1_3_006": "추가 변형 f1_91_03_01_m3_f3h_u2_1_3_006", "f1_91_03_01_m3_f3h_u2_1_3_007": "추가 변형 f1_91_03_01_m3_f3h_u2_1_3_007", "f1_91_03_01_m3_f3h_u2_1_3_008": "추가 변형 f1_91_03_01_m3_f3h_u2_1_3_008", "f1_91_03_01_m3_f3h_u2_1_3_009": "추가 변형 f1_91_03_01_m3_f3h_u2_1_3_009", "f1_91_03_01_m3_f3h_u2_1_3_010": "추가 변형 f1_91_03_01_m3_f3h_u2_1_3_010", "f1_91_03_01_m3_f3h_u2_1_3_013": "추가 변형 f1_91_03_01_m3_f3h_u2_1_3_013", "f1_91_03_01_m3_f3h_u2_1_3_016": "추가 변형 f1_91_03_01_m3_f3h_u2_1_3_016", "f1_91_03_01_m3_f3h_u2_1_3_017": "추가 변형 f1_91_03_01_m3_f3h_u2_1_3_017", "f1_91_03_01_m3_f3i_u2_1_1_001": "추가 변형 f1_91_03_01_m3_f3i_u2_1_1_001", "f1_91_03_01_m3_f3i_u2_1_1_002": "추가 변형 f1_91_03_01_m3_f3i_u2_1_1_002", "f1_91_03_01_m3_f3i_u2_1_1_003": "추가 변형 f1_91_03_01_m3_f3i_u2_1_1_003", "f1_91_03_01_m3_f3i_u2_1_1_004": "추가 변형 f1_91_03_01_m3_f3i_u2_1_1_004", "f1_91_03_01_m3_f3i_u2_1_1_007": "추가 변형 f1_91_03_01_m3_f3i_u2_1_1_007", "f1_91_03_01_m3_f3i_u2_1_1_008": "추가 변형 f1_91_03_01_m3_f3i_u2_1_1_008", "f1_91_03_01_m3_f3i_u2_1_1_010": "추가 변형 f1_91_03_01_m3_f3i_u2_1_1_010", "f1_91_03_01_m3_f3i_u2_1_1_019": "추가 변형 f1_91_03_01_m3_f3i_u2_1_1_019", "f1_91_03_01_m3_f3i_u2_1_2_001": "추가 변형 f1_91_03_01_m3_f3i_u2_1_2_001", "f1_91_03_01_m3_f3i_u2_1_2_002": "추가 변형 f1_91_03_01_m3_f3i_u2_1_2_002", "f1_91_03_01_m3_f3i_u2_1_2_003": "추가 변형 f1_91_03_01_m3_f3i_u2_1_2_003", "f1_91_03_01_m3_f3i_u2_1_2_004": "추가 변형 f1_91_03_01_m3_f3i_u2_1_2_004", "f1_91_03_01_m3_f3i_u2_1_2_005": "추가 변형 f1_91_03_01_m3_f3i_u2_1_2_005", "f1_91_03_01_m3_f3i_u2_1_2_007": "추가 변형 f1_91_03_01_m3_f3i_u2_1_2_007", "f1_91_03_01_m3_f3i_u2_1_2_009": "추가 변형 f1_91_03_01_m3_f3i_u2_1_2_009", "f1_91_03_01_m3_f3i_u2_1_2_011": "추가 변형 f1_91_03_01_m3_f3i_u2_1_2_011", "f1_91_03_01_m3_f3i_u2_1_2_016": "추가 변형 f1_91_03_01_m3_f3i_u2_1_2_016", "f1_91_03_01_m3_f3i_u2_1_2_020": "추가 변형 f1_91_03_01_m3_f3i_u2_1_2_020", "f1_91_03_01_m3_f3i_u2_1_3_001": "추가 변형 f1_91_03_01_m3_f3i_u2_1_3_001", "f1_91_03_01_m3_f3i_u2_1_3_002": "추가 변형 f1_91_03_01_m3_f3i_u2_1_3_002", "f1_91_03_01_m3_f3i_u2_1_3_003": "추가 변형 f1_91_03_01_m3_f3i_u2_1_3_003", "f1_91_03_01_m3_f3i_u2_1_3_004": "추가 변형 f1_91_03_01_m3_f3i_u2_1_3_004", "f1_91_03_01_m3_f3i_u2_1_3_005": "추가 변형 f1_91_03_01_m3_f3i_u2_1_3_005", "f1_91_03_01_m3_f3i_u2_1_3_009": "추가 변형 f1_91_03_01_m3_f3i_u2_1_3_009", "f1_91_03_01_m3_f3i_u2_1_3_012": "추가 변형 f1_91_03_01_m3_f3i_u2_1_3_012", "f1_91_03_01_m3_f3i_u2_1_3_015": "추가 변형 f1_91_03_01_m3_f3i_u2_1_3_015", "f1_91_03_01_m3_f3j_u2_1_1_001": "추가 변형 f1_91_03_01_m3_f3j_u2_1_1_001", "f1_91_03_01_m3_f3j_u2_1_1_003": "추가 변형 f1_91_03_01_m3_f3j_u2_1_1_003", "f1_91_03_01_m3_f3j_u2_1_1_004": "추가 변형 f1_91_03_01_m3_f3j_u2_1_1_004", "f1_91_03_01_m3_f3j_u2_1_1_005": "추가 변형 f1_91_03_01_m3_f3j_u2_1_1_005", "f1_91_03_01_m3_f3j_u2_1_1_006": "추가 변형 f1_91_03_01_m3_f3j_u2_1_1_006", "f1_91_03_01_m3_f3j_u2_1_1_007": "추가 변형 f1_91_03_01_m3_f3j_u2_1_1_007", "f1_91_03_01_m3_f3j_u2_1_1_008": "추가 변형 f1_91_03_01_m3_f3j_u2_1_1_008", "f1_91_03_01_m3_f3j_u2_1_1_010": "추가 변형 f1_91_03_01_m3_f3j_u2_1_1_010", "f1_91_03_01_m3_f3j_u2_1_1_017": "추가 변형 f1_91_03_01_m3_f3j_u2_1_1_017", "f1_91_03_01_m3_f3j_u2_1_1_018": "추가 변형 f1_91_03_01_m3_f3j_u2_1_1_018", "f1_91_03_01_m3_f3j_u2_1_2_001": "추가 변형 f1_91_03_01_m3_f3j_u2_1_2_001", "f1_91_03_01_m3_f3j_u2_1_2_002": "추가 변형 f1_91_03_01_m3_f3j_u2_1_2_002", "f1_91_03_01_m3_f3j_u2_1_2_003": "추가 변형 f1_91_03_01_m3_f3j_u2_1_2_003", "f1_91_03_01_m3_f3j_u2_1_2_004": "추가 변형 f1_91_03_01_m3_f3j_u2_1_2_004", "f1_91_03_01_m3_f3j_u2_1_2_006": "추가 변형 f1_91_03_01_m3_f3j_u2_1_2_006", "f1_91_03_01_m3_f3j_u2_1_2_019": "추가 변형 f1_91_03_01_m3_f3j_u2_1_2_019", "f1_91_03_01_m3_f3j_u2_1_3_001": "추가 변형 f1_91_03_01_m3_f3j_u2_1_3_001", "f1_91_03_01_m3_f3j_u2_1_3_002": "추가 변형 f1_91_03_01_m3_f3j_u2_1_3_002", "f1_91_03_01_m3_f3j_u2_1_3_003": "추가 변형 f1_91_03_01_m3_f3j_u2_1_3_003", "f1_91_03_01_m3_f3j_u2_1_3_004": "추가 변형 f1_91_03_01_m3_f3j_u2_1_3_004", "f1_91_03_01_m3_f3j_u2_1_3_005": "추가 변형 f1_91_03_01_m3_f3j_u2_1_3_005", "f1_91_03_01_m3_f3j_u2_1_3_006": "추가 변형 f1_91_03_01_m3_f3j_u2_1_3_006", "f1_91_03_01_m3_f3j_u2_1_3_009": "추가 변형 f1_91_03_01_m3_f3j_u2_1_3_009", "f1_91_03_01_m3_f3j_u2_1_3_011": "추가 변형 f1_91_03_01_m3_f3j_u2_1_3_011", "f1_91_03_01_m3_f3j_u2_1_3_013": "추가 변형 f1_91_03_01_m3_f3j_u2_1_3_013", "f1_91_03_01_m3_f3j_u2_1_3_017": "추가 변형 f1_91_03_01_m3_f3j_u2_1_3_017", "f1_91_03_01_m3_f3j_u2_1_3_018": "추가 변형 f1_91_03_01_m3_f3j_u2_1_3_018"};
const __F1_IDS=["f1_91_03_01_m3_f3a_u2_1_1_001", "f1_91_03_01_m3_f3a_u2_1_1_002", "f1_91_03_01_m3_f3a_u2_1_1_003", "f1_91_03_01_m3_f3a_u2_1_1_004", "f1_91_03_01_m3_f3a_u2_1_1_005", "f1_91_03_01_m3_f3a_u2_1_1_006", "f1_91_03_01_m3_f3a_u2_1_1_007", "f1_91_03_01_m3_f3a_u2_1_1_008", "f1_91_03_01_m3_f3a_u2_1_1_009", "f1_91_03_01_m3_f3a_u2_1_1_010", "f1_91_03_01_m3_f3a_u2_1_1_011", "f1_91_03_01_m3_f3a_u2_1_1_018", "f1_91_03_01_m3_f3a_u2_1_1_019", "f1_91_03_01_m3_f3a_u2_1_2_001", "f1_91_03_01_m3_f3a_u2_1_2_002", "f1_91_03_01_m3_f3a_u2_1_2_003", "f1_91_03_01_m3_f3a_u2_1_2_004", "f1_91_03_01_m3_f3a_u2_1_2_005", "f1_91_03_01_m3_f3a_u2_1_2_006", "f1_91_03_01_m3_f3a_u2_1_2_007", "f1_91_03_01_m3_f3a_u2_1_2_008", "f1_91_03_01_m3_f3a_u2_1_2_009", "f1_91_03_01_m3_f3a_u2_1_2_010", "f1_91_03_01_m3_f3a_u2_1_2_011", "f1_91_03_01_m3_f3a_u2_1_2_014", "f1_91_03_01_m3_f3a_u2_1_2_019", "f1_91_03_01_m3_f3a_u2_1_2_020", "f1_91_03_01_m3_f3a_u2_1_3_001", "f1_91_03_01_m3_f3a_u2_1_3_002", "f1_91_03_01_m3_f3a_u2_1_3_003", "f1_91_03_01_m3_f3a_u2_1_3_004", "f1_91_03_01_m3_f3a_u2_1_3_005", "f1_91_03_01_m3_f3a_u2_1_3_006", "f1_91_03_01_m3_f3a_u2_1_3_007", "f1_91_03_01_m3_f3a_u2_1_3_008", "f1_91_03_01_m3_f3a_u2_1_3_009", "f1_91_03_01_m3_f3a_u2_1_3_010", "f1_91_03_01_m3_f3a_u2_1_3_011", "f1_91_03_01_m3_f3a_u2_1_3_015", "f1_91_03_01_m3_f3a_u2_1_3_018", "f1_91_03_01_m3_f3a_u2_1_3_019", "f1_91_03_01_m3_f3b_u2_1_1_001", "f1_91_03_01_m3_f3b_u2_1_1_002", "f1_91_03_01_m3_f3b_u2_1_1_003", "f1_91_03_01_m3_f3b_u2_1_1_004", "f1_91_03_01_m3_f3b_u2_1_1_005", "f1_91_03_01_m3_f3b_u2_1_1_006", "f1_91_03_01_m3_f3b_u2_1_1_007", "f1_91_03_01_m3_f3b_u2_1_1_008", "f1_91_03_01_m3_f3b_u2_1_1_012", "f1_91_03_01_m3_f3b_u2_1_1_013", "f1_91_03_01_m3_f3b_u2_1_1_014", "f1_91_03_01_m3_f3b_u2_1_1_016", "f1_91_03_01_m3_f3b_u2_1_2_001", "f1_91_03_01_m3_f3b_u2_1_2_002", "f1_91_03_01_m3_f3b_u2_1_2_003", "f1_91_03_01_m3_f3b_u2_1_2_004", "f1_91_03_01_m3_f3b_u2_1_2_005", "f1_91_03_01_m3_f3b_u2_1_2_007", "f1_91_03_01_m3_f3b_u2_1_2_010", "f1_91_03_01_m3_f3b_u2_1_2_016", "f1_91_03_01_m3_f3b_u2_1_2_017", "f1_91_03_01_m3_f3b_u2_1_2_019", "f1_91_03_01_m3_f3b_u2_1_3_001", "f1_91_03_01_m3_f3b_u2_1_3_002", "f1_91_03_01_m3_f3b_u2_1_3_003", "f1_91_03_01_m3_f3b_u2_1_3_018", "f1_91_03_01_m3_f3c_u2_1_1_001", "f1_91_03_01_m3_f3c_u2_1_1_002", "f1_91_03_01_m3_f3c_u2_1_1_003", "f1_91_03_01_m3_f3c_u2_1_1_004", "f1_91_03_01_m3_f3c_u2_1_1_005", "f1_91_03_01_m3_f3c_u2_1_1_006", "f1_91_03_01_m3_f3c_u2_1_1_007", "f1_91_03_01_m3_f3c_u2_1_1_008", "f1_91_03_01_m3_f3c_u2_1_1_018", "f1_91_03_01_m3_f3c_u2_1_2_001", "f1_91_03_01_m3_f3c_u2_1_2_002", "f1_91_03_01_m3_f3c_u2_1_2_003", "f1_91_03_01_m3_f3c_u2_1_2_004", "f1_91_03_01_m3_f3c_u2_1_2_005", "f1_91_03_01_m3_f3c_u2_1_2_006", "f1_91_03_01_m3_f3c_u2_1_2_007", "f1_91_03_01_m3_f3c_u2_1_2_008", "f1_91_03_01_m3_f3c_u2_1_2_009", "f1_91_03_01_m3_f3c_u2_1_2_013", "f1_91_03_01_m3_f3c_u2_1_2_016", "f1_91_03_01_m3_f3c_u2_1_2_017", "f1_91_03_01_m3_f3c_u2_1_3_001", "f1_91_03_01_m3_f3c_u2_1_3_002", "f1_91_03_01_m3_f3c_u2_1_3_003", "f1_91_03_01_m3_f3c_u2_1_3_004", "f1_91_03_01_m3_f3c_u2_1_3_005", "f1_91_03_01_m3_f3c_u2_1_3_006", "f1_91_03_01_m3_f3c_u2_1_3_007", "f1_91_03_01_m3_f3c_u2_1_3_008", "f1_91_03_01_m3_f3c_u2_1_3_009", "f1_91_03_01_m3_f3c_u2_1_3_012", "f1_91_03_01_m3_f3c_u2_1_3_016", "f1_91_03_01_m3_f3d_u2_1_1_001", "f1_91_03_01_m3_f3d_u2_1_1_002", "f1_91_03_01_m3_f3d_u2_1_1_003", "f1_91_03_01_m3_f3d_u2_1_1_004", "f1_91_03_01_m3_f3d_u2_1_1_005", "f1_91_03_01_m3_f3d_u2_1_1_006", "f1_91_03_01_m3_f3d_u2_1_1_007", "f1_91_03_01_m3_f3d_u2_1_1_008", "f1_91_03_01_m3_f3d_u2_1_1_009", "f1_91_03_01_m3_f3d_u2_1_1_010", "f1_91_03_01_m3_f3d_u2_1_2_001", "f1_91_03_01_m3_f3d_u2_1_2_002", "f1_91_03_01_m3_f3d_u2_1_2_003", "f1_91_03_01_m3_f3d_u2_1_2_004", "f1_91_03_01_m3_f3d_u2_1_2_005", "f1_91_03_01_m3_f3d_u2_1_2_006", "f1_91_03_01_m3_f3d_u2_1_2_007", "f1_91_03_01_m3_f3d_u2_1_2_008", "f1_91_03_01_m3_f3d_u2_1_2_009", "f1_91_03_01_m3_f3d_u2_1_2_010", "f1_91_03_01_m3_f3d_u2_1_3_001", "f1_91_03_01_m3_f3d_u2_1_3_002", "f1_91_03_01_m3_f3d_u2_1_3_003", "f1_91_03_01_m3_f3d_u2_1_3_005", "f1_91_03_01_m3_f3d_u2_1_3_006", "f1_91_03_01_m3_f3d_u2_1_3_007", "f1_91_03_01_m3_f3d_u2_1_3_008", "f1_91_03_01_m3_f3d_u2_1_3_009", "f1_91_03_01_m3_f3d_u2_1_3_010", "f1_91_03_01_m3_f3d_u2_1_3_011", "f1_91_03_01_m3_f3d_u2_1_3_018", "f1_91_03_01_m3_f3e_u2_1_1_001", "f1_91_03_01_m3_f3e_u2_1_1_002", "f1_91_03_01_m3_f3e_u2_1_1_004", "f1_91_03_01_m3_f3e_u2_1_1_006", "f1_91_03_01_m3_f3e_u2_1_1_009", "f1_91_03_01_m3_f3e_u2_1_1_010", "f1_91_03_01_m3_f3e_u2_1_1_013", "f1_91_03_01_m3_f3e_u2_1_2_001", "f1_91_03_01_m3_f3e_u2_1_2_002", "f1_91_03_01_m3_f3e_u2_1_2_003", "f1_91_03_01_m3_f3e_u2_1_2_004", "f1_91_03_01_m3_f3e_u2_1_2_005", "f1_91_03_01_m3_f3e_u2_1_2_006", "f1_91_03_01_m3_f3e_u2_1_2_008", "f1_91_03_01_m3_f3e_u2_1_2_010", "f1_91_03_01_m3_f3e_u2_1_2_011", "f1_91_03_01_m3_f3e_u2_1_2_016", "f1_91_03_01_m3_f3e_u2_1_3_001", "f1_91_03_01_m3_f3e_u2_1_3_004", "f1_91_03_01_m3_f3e_u2_1_3_006", "f1_91_03_01_m3_f3e_u2_1_3_007", "f1_91_03_01_m3_f3e_u2_1_3_009", "f1_91_03_01_m3_f3e_u2_1_3_017", "f1_91_03_01_m3_f3f_u2_1_1_001", "f1_91_03_01_m3_f3f_u2_1_1_002", "f1_91_03_01_m3_f3f_u2_1_1_003", "f1_91_03_01_m3_f3f_u2_1_1_004", "f1_91_03_01_m3_f3f_u2_1_1_005", "f1_91_03_01_m3_f3f_u2_1_1_006", "f1_91_03_01_m3_f3f_u2_1_1_007", "f1_91_03_01_m3_f3f_u2_1_1_008", "f1_91_03_01_m3_f3f_u2_1_1_018", "f1_91_03_01_m3_f3f_u2_1_2_001", "f1_91_03_01_m3_f3f_u2_1_2_002", "f1_91_03_01_m3_f3f_u2_1_2_003", "f1_91_03_01_m3_f3f_u2_1_2_004", "f1_91_03_01_m3_f3f_u2_1_2_007", "f1_91_03_01_m3_f3f_u2_1_2_008", "f1_91_03_01_m3_f3f_u2_1_2_017", "f1_91_03_01_m3_f3f_u2_1_2_018", "f1_91_03_01_m3_f3f_u2_1_3_001", "f1_91_03_01_m3_f3f_u2_1_3_002", "f1_91_03_01_m3_f3f_u2_1_3_003", "f1_91_03_01_m3_f3f_u2_1_3_004", "f1_91_03_01_m3_f3f_u2_1_3_006", "f1_91_03_01_m3_f3f_u2_1_3_016", "f1_91_03_01_m3_f3f_u2_1_3_019", "f1_91_03_01_m3_f3g_u2_1_1_001", "f1_91_03_01_m3_f3g_u2_1_1_002", "f1_91_03_01_m3_f3g_u2_1_1_003", "f1_91_03_01_m3_f3g_u2_1_1_004", "f1_91_03_01_m3_f3g_u2_1_1_005", "f1_91_03_01_m3_f3g_u2_1_1_006", "f1_91_03_01_m3_f3g_u2_1_1_007", "f1_91_03_01_m3_f3g_u2_1_1_008", "f1_91_03_01_m3_f3g_u2_1_1_009", "f1_91_03_01_m3_f3g_u2_1_1_012", "f1_91_03_01_m3_f3g_u2_1_1_016", "f1_91_03_01_m3_f3g_u2_1_1_017", "f1_91_03_01_m3_f3g_u2_1_1_018", "f1_91_03_01_m3_f3g_u2_1_1_020", "f1_91_03_01_m3_f3g_u2_1_2_001", "f1_91_03_01_m3_f3g_u2_1_2_002", "f1_91_03_01_m3_f3g_u2_1_2_003", "f1_91_03_01_m3_f3g_u2_1_2_004", "f1_91_03_01_m3_f3g_u2_1_2_005", "f1_91_03_01_m3_f3g_u2_1_2_006", "f1_91_03_01_m3_f3g_u2_1_2_007", "f1_91_03_01_m3_f3g_u2_1_2_008", "f1_91_03_01_m3_f3g_u2_1_2_009", "f1_91_03_01_m3_f3g_u2_1_2_012", "f1_91_03_01_m3_f3g_u2_1_2_017", "f1_91_03_01_m3_f3g_u2_1_2_018", "f1_91_03_01_m3_f3g_u2_1_2_019", "f1_91_03_01_m3_f3g_u2_1_2_020", "f1_91_03_01_m3_f3g_u2_1_3_001", "f1_91_03_01_m3_f3g_u2_1_3_002", "f1_91_03_01_m3_f3g_u2_1_3_003", "f1_91_03_01_m3_f3g_u2_1_3_004", "f1_91_03_01_m3_f3g_u2_1_3_005", "f1_91_03_01_m3_f3g_u2_1_3_006", "f1_91_03_01_m3_f3g_u2_1_3_007", "f1_91_03_01_m3_f3g_u2_1_3_008", "f1_91_03_01_m3_f3g_u2_1_3_009", "f1_91_03_01_m3_f3g_u2_1_3_010", "f1_91_03_01_m3_f3g_u2_1_3_014", "f1_91_03_01_m3_f3g_u2_1_3_015", "f1_91_03_01_m3_f3g_u2_1_3_016", "f1_91_03_01_m3_f3g_u2_1_3_017", "f1_91_03_01_m3_f3g_u2_1_3_020", "f1_91_03_01_m3_f3h_u2_1_1_001", "f1_91_03_01_m3_f3h_u2_1_1_002", "f1_91_03_01_m3_f3h_u2_1_1_003", "f1_91_03_01_m3_f3h_u2_1_1_004", "f1_91_03_01_m3_f3h_u2_1_1_005", "f1_91_03_01_m3_f3h_u2_1_1_006", "f1_91_03_01_m3_f3h_u2_1_1_007", "f1_91_03_01_m3_f3h_u2_1_1_009", "f1_91_03_01_m3_f3h_u2_1_1_010", "f1_91_03_01_m3_f3h_u2_1_1_013", "f1_91_03_01_m3_f3h_u2_1_1_016", "f1_91_03_01_m3_f3h_u2_1_1_020", "f1_91_03_01_m3_f3h_u2_1_2_001", "f1_91_03_01_m3_f3h_u2_1_2_002", "f1_91_03_01_m3_f3h_u2_1_2_003", "f1_91_03_01_m3_f3h_u2_1_2_004", "f1_91_03_01_m3_f3h_u2_1_2_005", "f1_91_03_01_m3_f3h_u2_1_2_006", "f1_91_03_01_m3_f3h_u2_1_2_007", "f1_91_03_01_m3_f3h_u2_1_2_008", "f1_91_03_01_m3_f3h_u2_1_2_009", "f1_91_03_01_m3_f3h_u2_1_2_013", "f1_91_03_01_m3_f3h_u2_1_2_017", "f1_91_03_01_m3_f3h_u2_1_2_020", "f1_91_03_01_m3_f3h_u2_1_3_001", "f1_91_03_01_m3_f3h_u2_1_3_002", "f1_91_03_01_m3_f3h_u2_1_3_003", "f1_91_03_01_m3_f3h_u2_1_3_004", "f1_91_03_01_m3_f3h_u2_1_3_005", "f1_91_03_01_m3_f3h_u2_1_3_006", "f1_91_03_01_m3_f3h_u2_1_3_007", "f1_91_03_01_m3_f3h_u2_1_3_008", "f1_91_03_01_m3_f3h_u2_1_3_009", "f1_91_03_01_m3_f3h_u2_1_3_010", "f1_91_03_01_m3_f3h_u2_1_3_013", "f1_91_03_01_m3_f3h_u2_1_3_016", "f1_91_03_01_m3_f3h_u2_1_3_017", "f1_91_03_01_m3_f3i_u2_1_1_001", "f1_91_03_01_m3_f3i_u2_1_1_002", "f1_91_03_01_m3_f3i_u2_1_1_003", "f1_91_03_01_m3_f3i_u2_1_1_004", "f1_91_03_01_m3_f3i_u2_1_1_007", "f1_91_03_01_m3_f3i_u2_1_1_008", "f1_91_03_01_m3_f3i_u2_1_1_010", "f1_91_03_01_m3_f3i_u2_1_1_019", "f1_91_03_01_m3_f3i_u2_1_2_001", "f1_91_03_01_m3_f3i_u2_1_2_002", "f1_91_03_01_m3_f3i_u2_1_2_003", "f1_91_03_01_m3_f3i_u2_1_2_004", "f1_91_03_01_m3_f3i_u2_1_2_005", "f1_91_03_01_m3_f3i_u2_1_2_007", "f1_91_03_01_m3_f3i_u2_1_2_009", "f1_91_03_01_m3_f3i_u2_1_2_011", "f1_91_03_01_m3_f3i_u2_1_2_016", "f1_91_03_01_m3_f3i_u2_1_2_020", "f1_91_03_01_m3_f3i_u2_1_3_001", "f1_91_03_01_m3_f3i_u2_1_3_002", "f1_91_03_01_m3_f3i_u2_1_3_003", "f1_91_03_01_m3_f3i_u2_1_3_004", "f1_91_03_01_m3_f3i_u2_1_3_005", "f1_91_03_01_m3_f3i_u2_1_3_009", "f1_91_03_01_m3_f3i_u2_1_3_012", "f1_91_03_01_m3_f3i_u2_1_3_015", "f1_91_03_01_m3_f3j_u2_1_1_001", "f1_91_03_01_m3_f3j_u2_1_1_003", "f1_91_03_01_m3_f3j_u2_1_1_004", "f1_91_03_01_m3_f3j_u2_1_1_005", "f1_91_03_01_m3_f3j_u2_1_1_006", "f1_91_03_01_m3_f3j_u2_1_1_007", "f1_91_03_01_m3_f3j_u2_1_1_008", "f1_91_03_01_m3_f3j_u2_1_1_010", "f1_91_03_01_m3_f3j_u2_1_1_017", "f1_91_03_01_m3_f3j_u2_1_1_018", "f1_91_03_01_m3_f3j_u2_1_2_001", "f1_91_03_01_m3_f3j_u2_1_2_002", "f1_91_03_01_m3_f3j_u2_1_2_003", "f1_91_03_01_m3_f3j_u2_1_2_004", "f1_91_03_01_m3_f3j_u2_1_2_006", "f1_91_03_01_m3_f3j_u2_1_2_019", "f1_91_03_01_m3_f3j_u2_1_3_001", "f1_91_03_01_m3_f3j_u2_1_3_002", "f1_91_03_01_m3_f3j_u2_1_3_003", "f1_91_03_01_m3_f3j_u2_1_3_004", "f1_91_03_01_m3_f3j_u2_1_3_005", "f1_91_03_01_m3_f3j_u2_1_3_006", "f1_91_03_01_m3_f3j_u2_1_3_009", "f1_91_03_01_m3_f3j_u2_1_3_011", "f1_91_03_01_m3_f3j_u2_1_3_013", "f1_91_03_01_m3_f3j_u2_1_3_017", "f1_91_03_01_m3_f3j_u2_1_3_018"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m3_expand",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();

})(R,H);
})(REGISTER,H);

/* TASK_F9_ATTACH_BEGIN */
(()=>{const P="middle_code_f4381f6b8ae7f01ff247",A=window.TASK_CODE_PARTS&&window.TASK_CODE_PARTS[P];if(!A)throw Error('middle shared code not loaded: '+P);try{new Function('REGISTER',A.join(''))(REGISTER);}finally{delete window.TASK_CODE_PARTS[P];}})();
/* TASK_F9_ATTACH_END */
// ==BLOCK C2-start==
// dynamic class adapter
(function(REGISTER){
  const __source=(window.__FC2_HELPERS||Object.create(null))["e80de24801c756ff647018241c37e3cbc7e1732566a1f0cb53442ae5568430f6"];if(typeof __source!=="string")throw Error("shared helper missing");
  const __entries = {"fc2_311":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), b = pick([2, 3, 4, 5]);\n  const c = randInt(2, 6), d = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const e = randInt(1, 5);\n  const coef = a * d + b * c;\n  const ds = d === 1 ? '+y' : (d === -1 ? '-y' : (d > 0 ? `+${d}y` : `${d}y`));\n  const stem = `$(${a}x+${b}y)(${c}x${ds}-${e})$의 전개식에서 $xy$의 계수를 고르시오.`;\n  const { choices, answer } = makeChoices(`$${coef}$`, [\n    `$${a * d - b * c}$`, `$${-coef}$`, `$${a * d}$`, `$${b * c}$`, `$${coef + 2}$`, `$${coef - 2}$`\n  ]);\n  const solution = `$xy$항은 $(${a}x)\\\\times(${d}y)+(${b}y)\\\\times(${c}x)=(${a * d}+${b * c})xy=${coef}xy$이므로 계수는 $${coef}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_312":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 6), b = randInt(1, 5), s = pick([1, -1]);\n  const A = a * a, B = 2 * a * b * s, C = b * b;\n  const sign = s > 0 ? '+' : '-';\n  const bs = B > 0 ? `+${B}` : `${B}`;\n  const corr = `$${A}x^{2}${bs}x+${C}$`;\n  const stem = `$(${a}x${sign}${b})^{2}$을 전개한 식을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$${A}x^{2}-${C}$`,\n    `$${A}x^{2}+${C}$`,\n    `$${A}x^{2}${-B > 0 ? '+' + (-B) : -B}x+${C}$`,\n    `$${a}x^{2}${bs}x+${C}$`\n  ]);\n  const solution = `$(${a}x${sign}${b})^{2}=(${a}x)^{2}${s > 0 ? '+' : '-'}2\\\\cdot ${a}x\\\\cdot ${b}+${b}^{2}=${A}x^{2}${bs}x+${C}$`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_313":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 6), q = randInt(1, 5), r = randInt(2, 5);\n  const c1 = `$(a+${p})(a-${p})=a^{2}-${p * p}$`;\n  const c2 = `$(x+${q})(x+${q + 1})=x^{2}+${2 * q + 1}x+${q * (q + 1)}$`;\n  const c3 = `$(x-${q})(x+${q + r})=x^{2}+${r}x-${q * (q + r)}$`;\n  const c4 = `$(a-b)(c+d)=ac+ad-bc-bd$`;\n  const k = randInt(2, 4), m = randInt(1, 3);\n  const wrongCoef = k * m + 1;\n  const wrong = `$(${k}x+1)(${m}x-1)=${k * m}x^{2}+${wrongCoef === 1 ? '' : wrongCoef}x-1$`;\n  const { choices, answer } = makeChoices(wrong, [c1, c2, c3, c4]);\n  const realMid = m - k;\n  const realMidStr = realMid === 0 ? '' : (realMid === 1 ? '+x' : (realMid === -1 ? '-x' : (realMid > 0 ? `+${realMid}x` : `${realMid}x`)));\n  const solution = `$(${k}x+1)(${m}x-1)=${k * m}x^{2}${realMidStr}-1$이므로 옳지 않다.`;\n  return { stem: \"다음 중 식의 전개가 옳지 않은 것을 고르시오.\", choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_314":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 6), a = randInt(3, 9);\n  const c = p * a, b = p + a, ans = a * b;\n  const stem = `상수 $a$, $b$에 대하여 다항식 $(x-${p})(x-a)$를 전개하면 $x^{2}-bx+${c}$일 때, $ab$의 값을 구하시오.`;\n  const solution = `$(x-${p})(x-a)=x^{2}-(${p}+a)x+${p}a=x^{2}-bx+${c}$이므로 $${p}a=${c}$에서 $a=${a}$, $b=${p}+${a}=${b}$이다. 따라서 $ab=${a}\\\\times ${b}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_315":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), d = randInt(2, 4), p = randInt(2, 6), b = randInt(2, 5);\n  const A = a * d, C = p * d - a * b, E = p * b;\n  const ansVal = a + b + C;\n  const stem = `$(ax+${p})(${d}x-b)=${A}x^{2}+cx-${E}$일 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${ansVal + 4}$`, `$${ansVal - 4}$`\n  ]);\n  const solution = `$${d}a=${A}$에서 $a=${a}$, $${p}b=${E}$에서 $b=${b}$, $c=${p}\\\\times ${d}-${a}\\\\times ${b}=${C}$이다. 따라서 $a+b+c=${a}+${b}+(${C})=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_316":"return (function() {\n  const _l_res = (function() {\n  const primes = [2, 3, 5, 6, 7, 10, 11, 13];\n  const a = pick([5, 6, 7, 10, 11]), b = pick([2, 3]);\n  const ansVal = 2 * (a + b);\n  const stem = `$(\\\\sqrt{${a}}+\\\\sqrt{${b}})^{2}+(\\\\sqrt{${a}}-\\\\sqrt{${b}})^{2}$을 계산한 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$-${ansVal}$`, `$${a + b}$`, `$4\\\\sqrt{${a * b}}$`, `$-2\\\\sqrt{${a * b}}$`\n  ]);\n  const solution = `$(\\\\sqrt{${a}}+\\\\sqrt{${b}})^{2}+(\\\\sqrt{${a}}-\\\\sqrt{${b}})^{2}=2(${a}+${b})=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_318":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(3, 6), b = randInt(1, 4), c = randInt(2, 5), d = randInt(1, 4);\n  const A = (a - 1) * (c - 1);\n  const B = (a - 1) * d + b * (c - 1);\n  const C = b * d;\n  const corr = `$${A}x^{2}+${B}x+${C}$`;\n  const stem = `다음 그림에서 색칠한 부분의 넓이를 나타낸 식을 고르시오.`;\n  const w = 260, h = 170;\n  let body = `<rect x=\"35\" y=\"20\" width=\"180\" height=\"110\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += `<rect x=\"35\" y=\"65\" width=\"180\" height=\"18\" fill=\"#ffffff\" stroke=\"#111\" stroke-width=\"1\"/>`;\n  body += `<rect x=\"115\" y=\"20\" width=\"18\" height=\"110\" fill=\"#ffffff\" stroke=\"#111\" stroke-width=\"1\"/>`;\n  body += PT.text(125, 146, `${a}x+${b}`, { fs: 12 });\n  body += PT.text(234, 75, `${c}x+${d}`, { fs: 12 });\n  body += PT.text(124, 12, `x`, { fs: 11, italic: true });\n  body += PT.text(23, 74, `x`, { fs: 11, italic: true });\n  const figure = PT.svg(w, h, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$${a * c}x^{2}+${a * d + b * c}x+${C}$`,\n    `$${A}x^{2}+${B - 2}x+${C}$`,\n    `$${A}x^{2}+${B}x+${C + 2}$`,\n    `$${A - 1}x^{2}+${B}x+${C}$`\n  ]);\n  const solution = `길을 제외한 네 직사각형을 모으면 가로가 $(${a}x+${b})-x=${a - 1}x+${b}$, 세로가 $(${c}x+${d})-x=${c - 1}x+${d}$인 직사각형이므로 넓이는 $(${a - 1}x+${b})(${c - 1}x+${d})=${A}x^{2}+${B}x+${C}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_319":"return (function() {\n  const _l_res = (function() {\n  const pairs = [[6, 2, 2, 4], [7, 2, 3, 6], [10, 3, 2, 4], [11, 3, 2, 4]];\n  const [n, m, k1, k2] = pick(pairs);\n  const den = n - m * m;\n                                                                        \n  const p = pick([1, 2]), q = pick([1, 2]);\n  const num1 = p * den, num2 = q * den;\n  const a = (q - p) * m, b = p + q;\n  const ans = a + b;\n  const stem = `분모의 유리화를 이용하여 다음 식을 계산한 결과가 $a+b\\\\sqrt{${n}}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.\\n$\\\\dfrac{${num1}}{\\\\sqrt{${n}}+${m}}+\\\\dfrac{${num2}}{\\\\sqrt{${n}}-${m}}$`;\n  const solution = `$\\\\dfrac{${num1}(\\\\sqrt{${n}}-${m})}{${den}}+\\\\dfrac{${num2}(\\\\sqrt{${n}}+${m})}{${den}}=${p}(\\\\sqrt{${n}}-${m})+${q}(\\\\sqrt{${n}}+${m})=${a}+${b}\\\\sqrt{${n}}$이므로 $a=${a}$, $b=${b}$, $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_320":"return (function() {\n  const _l_res = (function() {\n  const cands = [\n    { n: 3, k: 1, a: 2, b: 1 },\n    { n: 5, k: 2, a: 9, b: 4 },\n    { n: 6, k: 2, a: 5, b: 2 },\n    { n: 10, k: 3, a: 19, b: 6 }\n  ];\n  const c = pick(cands);\n  const ansVal = c.a - c.b;\n  const stem = `분모의 유리화를 이용하여 $\\\\dfrac{\\\\sqrt{${c.n}}-${c.k}}{\\\\sqrt{${c.n}}+${c.k}}$을 계산하면 $a-b\\\\sqrt{${c.n}}$일 때, 유리수 $a$, $b$에 대하여 $a-b$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 2}$`, `$${ansVal - 1}$`, `$${ansVal + 1}$`, `$${ansVal + 2}$`\n  ]);\n  const solution = `$\\\\dfrac{(\\\\sqrt{${c.n}}-${c.k})^{2}}{${c.n}-${c.k * c.k}}=${c.a}-${c.b === 1 ? '' : c.b}\\\\sqrt{${c.n}}$이므로 $a=${c.a}$, $b=${c.b}$, $a-b=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_321":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 5), rad = m * m - 1, c = randInt(4, 12);\n  const ans = c - (m * m - rad);\n  const stem = `$x=\\\\dfrac{1}{${m}-\\\\sqrt{${rad}}}$일 때, $x^{2}-${2 * m}x+${c}$의 값을 구하시오.`;\n  const solution = `$x=${m}+\\\\sqrt{${rad}}$에서 $(x-${m})^{2}=${rad}$이므로 $x^{2}-${2 * m}x=-1$이다. 따라서 $x^{2}-${2 * m}x+${c}=-1+${c}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_322":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 6), r = pick([2, 3, 5, 6, 7]);\n  const ansVal = 4 * a * a;\n  const stem = `$x=${a}+\\\\sqrt{${r}}$, $y=${a}-\\\\sqrt{${r}}$일 때, $x^{2}+2xy+y^{2}$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${a * a}$`, `$${2 * a * a}$`, `$${4 * r}$`, `$${ansVal + 4}$`\n  ]);\n  const solution = `$x^{2}+2xy+y^{2}=(x+y)^{2}=(${2 * a})^{2}=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_323":"return (function() {\n  const _l_res = (function() {\n  const s = randInt(5, 12), d = randInt(2, 8);\n  const prod = s * d;\n  const stem = `$a+b=${s}$, $a^{2}-b^{2}=${prod}$일 때, $a-b$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${d}$`, [\n    `$${d - 1}$`, `$${d + 1}$`, `$${d + 2}$`, `$${d + 3}$`\n  ]);\n  const solution = `$a^{2}-b^{2}=(a+b)(a-b)=${s}(a-b)=${prod}$이므로 $a-b=${d}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_324":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 5), r = randInt(1, 4);\n  const ab = p * q - 1;\n  const corr = `$${p}a^{2}+${ab}ab-${q}b^{2}-${p * r}a+${r}b$`;\n  const stem = `다항식 $(${p}a-b)(a+${q}b-${r})$를 전개한 식을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$${p}a^{2}+${ab + 2}ab-${q}b^{2}-${p * r}a+${r}b$`,\n    `$${p}a^{2}+${ab}ab+${q}b^{2}-${p * r}a+${r}b$`,\n    `$${p}a^{2}+${ab}ab-${q}b^{2}-${p * r}a-${r}b$`,\n    `$${p}a^{2}+${ab}ab-${q}b^{2}+${p * r}a+${r}b$`\n  ]);\n  const solution = `$(${p}a-b)(a+${q}b-${r})=${p}a^{2}+${p * q}ab-${p * r}a-ab-${q}b^{2}+${r}b=${p}a^{2}+${ab}ab-${q}b^{2}-${p * r}a+${r}b$`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_325":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 6);\n  const mid = 2 * p * q, a = p * p, b = q * q, ansVal = a + b;\n  const stem = `상수 $a$, $b$에 대하여 $(${p}x+${q}y)^{2}=ax^{2}+${mid}xy+by^{2}$일 때, $a+b$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$-${ansVal}$`, `$${Math.abs(a - b)}$`, `$${p + q}$`, `$${ansVal + 2}$`\n  ]);\n  const solution = `$(${p}x+${q}y)^{2}=${a}x^{2}+${mid}xy+${b}y^{2}$이므로 $a=${a}$, $b=${b}$, $a+b=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_326":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 6), b = randInt(2, 6);\n  const A = a * a, B = b * b, M = 2 * a * b;\n  const corr = `$-${A}x^{2}+${B}y^{2}$`;\n  const stem = `$(${a}x+${b}y)(-${a}x+${b}y)$를 전개한 식을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$-${A}x^{2}-${B}y^{2}$`,\n    `$${A}x^{2}-${B}y^{2}$`,\n    `$${A}x^{2}+${M}xy+${B}y^{2}$`,\n    `$${A}x^{2}-${M}xy+${B}y^{2}$`\n  ]);\n  const solution = `$(${b}y+${a}x)(${b}y-${a}x)=${B}y^{2}-${A}x^{2}=-${A}x^{2}+${B}y^{2}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_327":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(4, 9), A = -randInt(1, p - 1);\n  const b = p + A, c = p * A;\n  const bs = b === 1 ? '+x' : `+${b}x`;\n  const stem = `다항식 $(x+${p})(x+A)$를 전개하면 $x^{2}${bs}${c}$일 때, 상수 $A$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${A}$`, [\n    `$${A + 1}$`, `$${-A}$`, `$${A - 1}$`, `$${p}$`\n  ]);\n  const solution = `$${p}A=${c}$이므로 $A=${A}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_328":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 6), b = randInt(1, 5), c = randInt(2, 5), d = randInt(1, 4);\n  const coef = -a * d + b * c;\n  const stem = `$(${a}x+${b})(${c}x-${d})$을 전개하였을 때, $x$의 계수를 고르시오.`;\n  const { choices, answer } = makeChoices(`$${coef}$`, [\n    `$${-coef}$`, `$${a * d + b * c}$`, `$${coef + 1}$`, `$${a * c}$`\n  ]);\n  const solution = `$x$항은 $(${a}x)\\\\times(-${d})+${b}\\\\times(${c}x)=${coef}x$이므로 계수는 $${coef}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_329":"return (function() {\n  const _l_res = (function() {\n  const c1 = randInt(1, 3), c2 = randInt(2, 5), d1 = randInt(2, 4), d2 = randInt(1, 3);\n  const p = 3, q = 2;\n  const a = 3 * c1 * d1 - 2 * c2 * d2;\n  const b = c2 * d1 - c1 * d2;\n  const ansVal = b - a;\n  const s1 = c1 === 1 ? '' : c1, s2 = d1 === 1 ? '' : d1, s3 = d2 === 1 ? '' : d2;\n  const stem = `유리수 $a$, $b$에 대하여 $(${s1}\\\\sqrt{3}+${c2}\\\\sqrt{2})(${s2}\\\\sqrt{3}-${s3}\\\\sqrt{2})$를 계산하면 $a+b\\\\sqrt{6}$일 때, $b-a$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 2}$`, `$${ansVal - 1}$`, `$${ansVal + 1}$`, `$${ansVal + 2}$`\n  ]);\n  const solution = `전개하면 $${3 * c1 * d1}-${c1 * d2}\\\\sqrt{6}+${c2 * d1}\\\\sqrt{6}-${2 * c2 * d2}=${a}+${b}\\\\sqrt{6}$이므로 $a=${a}$, $b=${b}$, $b-a=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_330":"return (function() {\n  const _l_res = (function() {\n  const base = pick([100, 200]), d = randInt(2, 7);\n  const n = base - d, mid = 2 * base * d, sq = n * n;\n  const stem = `다음은 $${n}^{2}$을 곱셈 공식을 이용하여 계산한 것이다. □ 안에 들어갈 수를 구하시오.\\n$${n}^{2}=(${base}-${d})^{2}=${base}^{2}-□+${d * d}=${sq}$`;\n  const solution = `$(${base}-${d})^{2}=${base}^{2}-2\\\\times ${base}\\\\times ${d}+${d}^{2}$이므로 □ 안의 수는 $${mid}$이다.`;\n  return { stem, choices: [], answer: String(mid), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_332":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 6), n = m * m + 1;\n  const a = -m, b = -1, ans = a + b;\n  const stem = `$\\\\dfrac{1}{${m}-\\\\sqrt{${n}}}$의 분모를 유리화한 결과가 $a+b\\\\sqrt{${n}}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  const solution = `$\\\\dfrac{${m}+\\\\sqrt{${n}}}{${m * m}-${n}}=-${m}-\\\\sqrt{${n}}$이므로 $a=-${m}$, $b=-1$, $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_333":"return (function() {\n  const _l_res = (function() {\n  const pairs = [[5, 3, 4, 1, 15], [7, 5, 6, 1, 35], [6, 2, 2, 1, 3], [11, 7, 9, 2, 77]];\n  const [p, q, a, b_num, rad] = pick(pairs);\n                                                                  \n  const den = p - q, s = p + q;\n  const g1 = gcd(s, den), g2 = gcd(2, den);\n  const aa = s / g1, ad = den / g1;\n  const bb = 2 / g2, bd = den / g2;\n                                                                                                                         \n  const oddPairs = [[5, 3], [7, 5], [11, 9], [13, 11]];\n  const [pp, qq] = pick(oddPairs);\n  const A = (pp + qq) / 2, B = 1, R = pp * qq, ansVal = A + B;\n  const stem = `분모의 유리화를 이용하여 $\\\\dfrac{\\\\sqrt{${pp}}-\\\\sqrt{${qq}}}{\\\\sqrt{${pp}}+\\\\sqrt{${qq}}}$를 계산하면 $a-b\\\\sqrt{${R}}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 2}$`, `$${ansVal - 1}$`, `$${ansVal + 1}$`, `$${ansVal + 2}$`\n  ]);\n  const solution = `$\\\\dfrac{(\\\\sqrt{${pp}}-\\\\sqrt{${qq}})^{2}}{${pp}-${qq}}=\\\\dfrac{${pp + qq}-2\\\\sqrt{${R}}}{2}=${A}-\\\\sqrt{${R}}$이므로 $a=${A}$, $b=1$, $a+b=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_334":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 4), rad = m * m - 1;\n                                                                  \n  const A = 2 * m * m - 1, K = 2 * A, c = randInt(2, 9);\n  const ansVal = c - 1;\n  const stem = `$x=\\\\dfrac{${m}-\\\\sqrt{${rad}}}{${m}+\\\\sqrt{${rad}}}$일 때, $x^{2}-${K}x+${c}$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${-ansVal}$`, `$${ansVal - 2}$`, `$${ansVal + 1}$`, `$${c}$`\n  ]);\n  const solution = `$x=${A}-${2 * m}\\\\sqrt{${rad}}$에서 $(x-${A})^{2}=${4 * m * m * rad}$이므로 $x^{2}-${K}x=-1$이다. 따라서 $x^{2}-${K}x+${c}=-1+${c}=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_335":"return (function() {\n  const _l_res = (function() {\n  const b = randInt(2, 8), c = randInt(2, 7);\n  const prod = b * c, a = b + c, ansVal = a - b;\n  const stem = `$x^{2}-ax+${prod}=(x-b)(x-${c})$일 때, 상수 $a$, $b$에 대하여 $a-b$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${-ansVal}$`, `$${b - a}$`, `$${b}$`, `$${a + b}$`\n  ]);\n  const solution = `$${c}b=${prod}$에서 $b=${b}$, $a=${b}+${c}=${a}$이므로 $a-b=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_336":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), r = pick([2, 3, 5, 7]);\n  const k = -4 * a;\n  const stem = `$x=${a}-\\\\sqrt{${r}}$, $y=${a}+\\\\sqrt{${r}}$이고 $x^{2}-y^{2}=k\\\\sqrt{${r}}$일 때, 유리수 $k$의 값을 구하시오.`;\n  const solution = `$x^{2}-y^{2}=(x+y)(x-y)=${2 * a}\\\\times(-2\\\\sqrt{${r}})=${k}\\\\sqrt{${r}}$이므로 $k=${k}$이다.`;\n  return { stem, choices: [], answer: String(k), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_337":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(20, 40) + 0.5;\n  const d = randInt(2, 5);\n  const b = a - d;\n  const ans = Math.round((a + b) * (a - b));\n  const stem = `다음 그림과 같이 한 변의 길이가 $${a}\\\\,\\\\mathrm{m}$인 정사각형 모양의 땅에 폭이 일정한 길을 만들고, 길이 아닌 부분에는 꽃밭을 가꾸려고 한다. 꽃밭은 한 변의 길이가 $${b}\\\\,\\\\mathrm{m}$인 정사각형 모양일 때, 꽃밭을 제외한 길의 넓이는 몇 $\\\\mathrm{m}^{2}$인지 구하시오. (단, 단위는 제외하고 숫자만 쓰시오.)`;\n  let body = `<rect x=\"40\" y=\"20\" width=\"140\" height=\"140\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += `<rect x=\"40\" y=\"20\" width=\"56\" height=\"56\" fill=\"#bbf7d0\" stroke=\"#111\" stroke-width=\"1\"/>`;\n  body += `<rect x=\"124\" y=\"20\" width=\"56\" height=\"56\" fill=\"#bbf7d0\" stroke=\"#111\" stroke-width=\"1\"/>`;\n  body += `<rect x=\"40\" y=\"104\" width=\"56\" height=\"56\" fill=\"#bbf7d0\" stroke=\"#111\" stroke-width=\"1\"/>`;\n  body += `<rect x=\"124\" y=\"104\" width=\"56\" height=\"56\" fill=\"#bbf7d0\" stroke=\"#111\" stroke-width=\"1\"/>`;\n  body += PT.text(110, 174, `${a} m`, { fs: 12 });\n  body += `<rect x=\"215\" y=\"34\" width=\"112\" height=\"112\" fill=\"#bbf7d0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.text(271, 160, `${b} m`, { fs: 12 });\n  const figure = PT.svg(360, 195, body);\n  const solution = `길의 넓이는 $${a}^{2}-${b}^{2}=(${a}+${b})(${a}-${b})=${a + b}\\\\times ${d}=${ans}\\\\,\\\\mathrm{m}^{2}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_338":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), b = randInt(2, 5), c = randInt(2, 5), d = randInt(1, 4), e = randInt(2, 6);\n  const coef = -a * d + b * c;\n  const stem = `$(${a}a+${b}b)(${c}a-${d === 1 ? '' : d}b-${e})$를 전개하였을 때, $ab$의 계수를 고르시오.`;\n  const { choices, answer } = makeChoices(`$${coef}$`, [\n    `$${a * d + b * c}$`, `$${-coef}$`, `$${b * c}$`, `$${a * c}$`\n  ]);\n  const solution = `$ab$항은 $(${a}a)\\\\times(-${d === 1 ? '' : d}b)+(${b}b)\\\\times(${c}a)=${coef}ab$이므로 계수는 $${coef}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_339":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 6);\n  const a = -q, b = q * q, mid = 2 * p * q, ansVal = a + b;\n  const stem = `상수 $a$, $b$에 대하여 $(${p}x+a)^{2}=${p * p}x^{2}-${mid}x+b$일 때, $a+b$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${-ansVal}$`, `$${b - a}$`, `$${a - b}$`, `$${ansVal + 4}$`\n  ]);\n  const solution = `$2\\\\cdot ${p}a=-${mid}$에서 $a=-${q}$, $b=a^{2}=${b}$이므로 $a+b=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_340":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 9), k = randInt(2, 5);\n  const stem = `$(a-${k}x)(a+${k}x)=-${k * k}x^{2}+${a * a}$일 때, 양수 $a$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${a}$`, [\n    `$${a * a}$`, `$${k}$`, `$${a + 1}$`, `$${a - 1}$`\n  ]);\n  const solution = `$a^{2}-${k * k}x^{2}=-${k * k}x^{2}+${a * a}$에서 $a^{2}=${a * a}$이고 $a>0$이므로 $a=${a}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_341":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), a = randInt(p + 1, p + 6);\n  const xCoef = p - a;\n  const q = randInt(2, 6), b = -randInt(2, 7), c = -b * q;\n  const ans = a + b;\n  const stem = `다항식 $(x+${p})(x-a)$를 전개하면 $x$의 계수가 $${xCoef}$이고, 다항식 $(x+b)(x-${q})$를 전개하면 상수항이 $${c}$이다. 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  const solution = `$${p}-a=${xCoef}$에서 $a=${a}$, $-${q}b=${c}$에서 $b=${b}$이므로 $a+b=${a}+(${b})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_342":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 5), r = randInt(1, 4);\n  const A = r - p * q;\n  const stem = `다항식 $(x-${p}y)(${q}x+${r}y)$를 전개하면 $${q}x^{2}+Axy-${p * r}y^{2}$일 때, 상수 $A$의 값을 구하시오.`;\n  const solution = `$(x-${p}y)(${q}x+${r}y)=${q}x^{2}+(${r}-${p * q})xy-${p * r}y^{2}$이므로 $A=${A}$이다.`;\n  return { stem, choices: [], answer: String(A), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_343":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 6), b = randInt(a + 2, 9);\n  const n1 = 100 - a, n2 = 100 - b;\n  const corr = `$(x+a)(x+b)=x^{2}+(a+b)x+ab$`;\n  const stem = `$${n1}\\\\times ${n2}$을 계산할 때, 다음 중 가장 편리한 곱셈 공식을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$(a+b)^{2}=a^{2}+2ab+b^{2}$`,\n    `$(a-b)^{2}=a^{2}-2ab+b^{2}$`,\n    `$(a+b)(a-b)=a^{2}-b^{2}$`,\n    `$(ax+b)(cx+d)=acx^{2}+(ad+bc)x+bd$`\n  ]);\n  const solution = `$${n1}\\\\times ${n2}=(100-${a})(100-${b})$이므로 $(x+a)(x+b)=x^{2}+(a+b)x+ab$를 이용하는 것이 가장 편리하다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_344":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5), kk = k * k;\n  const corr = `$a^{2}-${kk}b^{2}$`;\n  const stem = `다음 그림에서 색칠한 부분의 넓이를 $a$, $b$에 대한 식으로 나타내어 전개한 것을 고르시오.`;\n  let body = `<rect x=\"40\" y=\"20\" width=\"120\" height=\"120\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += `<rect x=\"115\" y=\"20\" width=\"45\" height=\"45\" fill=\"#ffffff\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(100, 154, `a`, { fs: 13, italic: true });\n  body += PT.text(26, 80, `a`, { fs: 13, italic: true });\n  body += PT.text(138, 12, `${k}b`, { fs: 12 });\n  body += PT.text(174, 42, `${k}b`, { fs: 12 });\n  const figure = PT.svg(210, 175, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$a^{2}+${kk}b^{2}$`,\n    `$a^{2}-${2 * k}ab+${kk}b^{2}$`,\n    `$a^{2}+${2 * k}ab-${kk}b^{2}$`,\n    `$a^{2}-${k}b^{2}$`\n  ]);\n  const solution = `큰 정사각형의 넓이에서 작은 정사각형의 넓이를 빼면 $a^{2}-(${k}b)^{2}=a^{2}-${kk}b^{2}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_345":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(1, 3), q = p + randInt(1, 3), r = q + randInt(1, 3);\n                                                             \n                                                       \n  const B = p + q + r, C = q * r;\n  const corr = `$2x^{2}+${B}x+${C}$`;\n  const stem = `다음 그림과 같은 도형의 넓이를 고르시오.`;\n  let body = `<polygon points=\"35,70 95,70 95,25 175,25 175,140 35,140\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.text(65, 58, `x`, { fs: 12, italic: true });\n  body += PT.text(20, 105, `x+${p}`, { fs: 12 });\n  body += PT.text(135, 14, `x+${q}`, { fs: 12 });\n  body += PT.text(196, 82, `x+${r}`, { fs: 12 });\n  const figure = PT.svg(230, 165, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$2x^{2}-${B}x+${C}$`,\n    `$2x^{2}-${B}x-${C}$`,\n    `$-2x^{2}+${B}x+${C}$`,\n    `$2x^{2}+${B + 2}x+${C}$`\n  ]);\n  const solution = `도형을 두 직사각형으로 나누어 더하면 $x(x+${p})+(x+${q})(x+${r})=2x^{2}+${B}x+${C}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_346":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 5), rad = m * m + 1;\n                                                                                      \n  const ansVal = -2 * m;\n  const stem = `$x=\\\\dfrac{1}{\\\\sqrt{${rad}}+${m}}$, $y=\\\\dfrac{1}{\\\\sqrt{${rad}}-${m}}$일 때, $x-y$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${-ansVal}$`, `$${-m}$`, `$\\\\sqrt{${rad}}$`, `$2\\\\sqrt{${rad}}$`\n  ]);\n  const solution = `$x=\\\\sqrt{${rad}}-${m}$, $y=\\\\sqrt{${rad}}+${m}$이므로 $x-y=-${2 * m}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_347":"return (function() {\n  const _l_res = (function() {\n  const cands = [\n    { r: 7, m: 1, n: 3 },                                                                          \n    { r: 5, m: 1, n: 3 },\n    { r: 6, m: 2, n: 4 },\n    { r: 10, m: 2, n: 4 }\n  ];\n                                               \n                                                                            \n  const sets = [\n    { r: 7, m: 1, n: 3 },\n    { r: 5, m: 1, n: 3 },\n    { r: 6, m: 2, n: 3 },\n    { r: 11, m: 2, n: 4 }\n  ];\n  const s = pick(sets);\n  const d1 = s.r - s.m * s.m, d2 = s.n * s.n - s.r;\n  const K = lcm(d1, d2);\n  const c1 = K / d1, c2 = K / d2;\n  const a = -c1 * s.m + c2 * s.n;\n  const b = c1 - c2;\n  const ans = a + b;\n  const stem = `유리수 $a$, $b$에 대하여 $\\\\dfrac{${K}}{${s.m}+\\\\sqrt{${s.r}}}+\\\\dfrac{${K}}{\\\\sqrt{${s.r}}+${s.n}}$을 계산하면 $a+b\\\\sqrt{${s.r}}$일 때, $a+b$의 값을 구하시오.`;\n  const solution = `분모를 유리화하면 $${c1}(\\\\sqrt{${s.r}}-${s.m})+${c2}(${s.n}-\\\\sqrt{${s.r}})=${a}+${b}\\\\sqrt{${s.r}}$이므로 $a=${a}$, $b=${b}$, $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_348":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 5), rad = m * m + 1, c = randInt(2, 9);\n                                                                                  \n  const ans = 1 + c;\n  const stem = `$x=\\\\dfrac{1}{${m}+\\\\sqrt{${rad}}}$일 때, $x^{2}+${2 * m}x+${c}$의 값을 구하시오.`;\n  const solution = `$x=\\\\sqrt{${rad}}-${m}$에서 $(x+${m})^{2}=${rad}$이므로 $x^{2}+${2 * m}x=1$이다. 따라서 $x^{2}+${2 * m}x+${c}=1+${c}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_349":"return (function() {\n  const _l_res = (function() {\n  const A = randInt(2, 6), B = randInt(3, 9);\n  if (A === B) { }\n  const BB = A === B ? B + 1 : B;\n  const ansVal = BB - A;\n  const stem = `$${A * A}x^{2}-${BB * BB}=(Ax-B)(Ax+B)$일 때, 자연수 $A$, $B$에 대하여 $B-A$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${-ansVal}$`, `$${A}$`, `$${BB}$`, `$${A + BB}$`\n  ]);\n  const solution = `$${A * A}x^{2}-${BB * BB}=(${A}x-${BB})(${A}x+${BB})$이므로 $A=${A}$, $B=${BB}$, $B-A=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_350":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 6), c = randInt(2, 4), r = pick([2, 3, 5]);\n  const s = c + 1, ans = s * s * r;\n  const stem = `$x=${a}+\\\\sqrt{${r}}$, $y=${c}\\\\sqrt{${r}}-${a}$일 때, $x^{2}+2xy+y^{2}$의 값을 구하시오.`;\n  const solution = `$x^{2}+2xy+y^{2}=(x+y)^{2}=(${s}\\\\sqrt{${r}})^{2}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_351":"return (function() {\n  const _l_res = (function() {\n  const pairs = [[6, 2, 3], [10, 2, 5], [15, 3, 5], [14, 2, 7]];\n  const [p, q, r] = pick(pairs);\n                                                                      \n  const c = Math.round(Math.sqrt((p * q) / r));\n  const k = -4 * c;\n  const stem = `$x=\\\\sqrt{${p}}-\\\\sqrt{${q}}$, $y=\\\\sqrt{${p}}+\\\\sqrt{${q}}$이고 $x^{2}-y^{2}=k\\\\sqrt{${r}}$일 때, 유리수 $k$의 값을 구하시오.`;\n  const solution = `$x^{2}-y^{2}=(x+y)(x-y)=2\\\\sqrt{${p}}\\\\times(-2\\\\sqrt{${q}})=-4\\\\sqrt{${p * q}}=${k}\\\\sqrt{${r}}$이므로 $k=${k}$이다.`;\n  return { stem, choices: [], answer: String(k), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_352":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), k = randInt(2, 4), a = -k;\n  const q = randInt(1, 5);\n                                                                                   \n  const stem = `$(x-ay+${q})(${p}x-1)$의 전개식에서 $xy$의 계수가 $x^{2}$의 계수의 $${k}$배일 때, 상수 $a$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${a}$`, [\n    `$${k}$`, `$${k + 1}$`, `$${a - 1}$`, `$${-2 * k}$`\n  ]);\n  const solution = `$xy$의 계수는 $-${p}a$, $x^{2}$의 계수는 $${p}$이므로 $-${p}a=${k}\\\\times ${p}$에서 $a=${a}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_353":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(1, 4);\n  const qs = q === 1 ? 'b' : `${q}b`;\n  const corr = `$(-${p}a-${qs})^{2}$`;\n  const stem = `다음 중 $(${p}a+${qs})^{2}$과 같은 것을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$(${p}a-${qs})^{2}$`,\n    `$-(${p}a-${qs})^{2}$`,\n    `$(-${p}a+${qs})^{2}$`,\n    `$${p * p}a^{2}+${q * q}b^{2}$`\n  ]);\n  const solution = `$(-${p}a-${qs})^{2}=\\\\{-(${p}a+${qs})\\\\}^{2}=(${p}a+${qs})^{2}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_354":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(2, 4), r = randInt(2, 5);\n                                                                         \n  const A = p - 2 * q, B = (p - 1) - 2 * (r - q), C = -1 + 2 * r;\n  const ans = A + B + C;\n  const stem = `상수 $A$, $B$, $C$에 대하여 $(a+b)(${p}a-b)-2(a-b)(${q}a+${r}b)=Aa^{2}+Bab+Cb^{2}$일 때, $A+B+C$의 값을 구하시오.`;\n  const solution = `좌변을 전개하면 $${A}a^{2}+(${B})ab+${C}b^{2}$이므로 $A=${A}$, $B=${B}$, $C=${C}$, $A+B+C=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_355":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), b = randInt(a + 2, 9);\n  const corr = `$(x-${a})(x+${b})=x^{2}+${b - a}x-${a * b}$`;\n  const stem = `다음 중 옳은 것을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$(${a}x-${b}y)^{2}=${a * a}x^{2}-${b * b}y^{2}$`,\n    `$\\\\left(-\\\\dfrac{1}{2}a-b\\\\right)^{2}=\\\\dfrac{1}{4}a^{2}-ab+b^{2}$`,\n    `$(-a+${b})(${b}+a)=a^{2}-${b * b}$`,\n    `$(5-2x)(3x-2)=-6x^{2}+19x+10$`\n  ]);\n  const solution = `$(x-${a})(x+${b})=x^{2}+(${b}-${a})x-${a * b}=x^{2}+${b - a}x-${a * b}$이 옳다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_356":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), b = randInt(2, 4), q = randInt(3, 6), a = -randInt(2, 5);\n  const A = p * b, B = p * q + a * b, c = a * q;\n  const ans = a + b + c;\n  const stem = `세 정수 $a$, $b$, $c$에 대하여 $(${p}x+a)(bx+${q})$를 전개하면 $${A}x^{2}+(${B})x+c$라고 할 때, $a+b+c$의 값을 구하시오.`;\n  const solution = `$${p}b=${A}$에서 $b=${b}$, $${p * q}+${b}a=${B}$에서 $a=${a}$, $c=${a}\\\\times ${q}=${c}$이므로 $a+b+c=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_357":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(2015, 2035), d = randInt(2, 5);\n  const stem = `$${n - d}\\\\times ${n + d}+${d * d}$가 어떤 자연수의 제곱일 때, 어떤 자연수를 구하시오.`;\n  const solution = `$${n - d}\\\\times ${n + d}+${d * d}=(${n}-${d})(${n}+${d})+${d}^{2}=${n}^{2}$이므로 구하는 자연수는 $${n}$이다.`;\n  return { stem, choices: [], answer: String(n), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_358":"return (function() {\n  const candidates = [\n    { r: 3, k: 1 },\n    { r: 5, k: 2 },\n    { r: 6, k: 2 },\n    { r: 10, k: 3 }\n  ];\n  const { r, k } = candidates[Math.floor(Math.random() * candidates.length)];\n  const den = r - k * k;\n  const coef = 4 * k / den;\n  const result = `-${coef}\\\\sqrt{${r}}`;\n\n  const options = [\n    { text: `$${result}$`, correct: true },\n    { text: `$${coef}\\\\sqrt{${r}}$`, correct: false },\n    { text: `$-${2 * k}$`, correct: false },\n    { text: `$${2 * k}$`, correct: false },\n    { text: '$0$', correct: false }\n  ];\n  for (let i = options.length - 1; i > 0; i--) {\n    const j = Math.floor(Math.random() * (i + 1));\n    [options[i], options[j]] = [options[j], options[i]];\n  }\n\n  return {\n    stem: `$x=\\\\dfrac{\\\\sqrt{${r}}-${k}}{\\\\sqrt{${r}}+${k}}$일 때, $x-\\\\dfrac{1}{x}$의 값을 고르시오.`,\n    choices: options.map(option => option.text),\n    answer: '①②③④⑤'[options.findIndex(option => option.correct)],\n    solution: `$x=\\\\dfrac{(\\\\sqrt{${r}}-${k})^2}{${den}}$, $\\\\dfrac{1}{x}=\\\\dfrac{(\\\\sqrt{${r}}+${k})^2}{${den}}$이므로 $x-\\\\dfrac{1}{x}=\\\\dfrac{-4\\\\cdot${k}\\\\sqrt{${r}}}{${den}}=${result}$이다.`\n  };\n})();","fc2_359":"return (function() {\n  const _l_res = (function() {\n  const s = randInt(3, 8), ab = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5]);\n  const sq = s * s - 2 * ab;\n  const stem = `$a+b=${s}$, $a^{2}+b^{2}=${sq}$일 때, $ab$의 값을 구하시오.`;\n  const solution = `$a^{2}+b^{2}=(a+b)^{2}-2ab$에서 $${sq}=${s * s}-2ab$이므로 $ab=${ab}$이다.`;\n  return { stem, choices: [], answer: String(ab), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_360":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 6), b = randInt(3, 9);\n  const ansVal = a + b;\n  const stem = `$${a * a}x^{2}-${b * b}=(ax+b)(ax-b)$일 때, 자연수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 2}$`, `$${ansVal - 1}$`, `$${ansVal + 1}$`, `$${ansVal + 3}$`\n  ]);\n  const solution = `$${a * a}x^{2}-${b * b}=(${a}x+${b})(${a}x-${b})$이므로 $a=${a}$, $b=${b}$, $a+b=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_361":"return (function() {\n  const _l_res = (function() {\n  const N = pick([12, 18, 20, 24, 30]);\n  const possible = new Set();\n  for (let i = 1; i <= N; i++) {\n    if (N % i === 0) {\n      possible.add(i - N / i);\n      possible.add(N / i - i);\n    }\n  }\n  const cand = Array.from(possible).filter(v => v !== 0);\n  const picked = shuffle(cand).slice(0, 4);\n  let wrong = 1;\n  while (possible.has(wrong) || picked.includes(wrong)) wrong++;\n  const stem = `두 정수 $a$, $b$에 대하여 $x^{2}+Ax-${N}=(x+a)(x+b)$일 때, 다음 중 상수 $A$의 값이 될 수 없는 것을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${wrong}$`, picked.map(v => `$${v}$`));\n  const solution = `$ab=-${N}$인 두 정수 $a$, $b$의 합 $A=a+b$가 될 수 없는 값은 $${wrong}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_362":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(2, 5), a = randInt(2, 4), b = -randInt(1, 4);\n                                            \n  const A = p * a, B = p * b - q * a, C = -q * b, ans = a + b;\n  const bs = B >= 0 ? `+${B}x` : `${B}x`;\n  const cs = C >= 0 ? `+${C}` : `${C}`;\n  const stem = `다음 그림과 같이 가로의 길이가 $${p}x-${q}$인 직사각형 모양의 액자가 있다. 이 액자의 넓이가 $${A}x^{2}${bs}${cs}$이고 세로의 길이가 $ax+b$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  let body = `<rect x=\"40\" y=\"25\" width=\"160\" height=\"100\" fill=\"#f8fafc\" stroke=\"#111\" stroke-width=\"1.6\"/>`;\n  body += `<rect x=\"52\" y=\"37\" width=\"136\" height=\"76\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1\"/>`;\n  body += PT.text(120, 142, `${p}x-${q}`, { fs: 13 });\n  const figure = PT.svg(240, 165, body);\n  const solution = `$(${p}x-${q})(ax+b)=${A}x^{2}${bs}${cs}$에서 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_363":"return (function() {\n  const _l_res = (function() {\n                                       \n  const a = randInt(1, 3), b = randInt(1, 3), c = randInt(1, 3);\n  const n2 = a, n1 = a * c + b, n0 = b * c;\n  const total = n2 + n1 + n0;\n  const perim = 2 * (a + 1), constP = 2 * (b + c);\n  const corr = `$${perim}x+${constP}$`;\n  const stem = `다음 그림과 같이 넓이가 $x^{2}$, $x$, $1$인 대수 막대 $${total}$개를 빈틈없이 겹치지 않게 이어 붙여 하나의 큰 직사각형을 만들려고 한다. 이 큰 직사각형의 둘레의 길이를 고르시오.`;\n  let body = '';\n  let cx = 15;\n  for (let i = 0; i < n2; i++) {\n    body += `<rect x=\"${cx}\" y=\"20\" width=\"36\" height=\"36\" fill=\"#93c5fd\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n    body += PT.text(cx + 18, 38, 'x²', { fs: 11 });\n    cx += 42;\n  }\n  for (let i = 0; i < Math.min(n1, 5); i++) {\n    body += `<rect x=\"${cx}\" y=\"20\" width=\"14\" height=\"36\" fill=\"#fde68a\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n    body += PT.text(cx + 7, 38, 'x', { fs: 10 });\n    cx += 18;\n  }\n  body += PT.text(15, 72, `x²: ${n2}개, x: ${n1}개, 1: ${n0}개`, { fs: 11, anchor: 'start' });\n  const figure = PT.svg(Math.max(260, cx + 20), 90, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$${a + 1}x+${b + c}$`,\n    `$${perim}x+${constP - 2}$`,\n    `$${perim}x+${constP + 2}$`,\n    `$${perim + 2}x+${constP}$`\n  ]);\n  const solution = `넓이의 합은 $${n2 === 1 ? '' : n2}x^{2}+${n1}x+${n0}=(${a === 1 ? '' : a}x+${b})(x+${c})$이므로 둘레는 $2\\\\{(${a === 1 ? '' : a}x+${b})+(x+${c})\\\\}=${perim}x+${constP}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_364":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), A = randInt(3, 9);\n  const B = 2 * p * A, ans = B - A;\n  const stem = `$(${p}x+A)^{2}=${p * p}x^{2}+Bx+${A * A}$일 때, 양수 $A$, $B$에 대하여 $B-A$의 값을 구하시오.`;\n  const solution = `$A^{2}=${A * A}$($A>0$)에서 $A=${A}$, $B=2\\\\cdot ${p}\\\\cdot ${A}=${B}$이므로 $B-A=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_365":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 6), q = randInt(3, 8);\n  const A = 1, B = p + q, C = p * q, ans = A + B + C;\n  const stem = `다음 그림과 같이 한 변의 길이가 $a$인 정사각형의 가로의 길이를 $${p}$만큼, 세로의 길이를 $${q}$만큼 늘여서 만든 직사각형이 있다. 이 직사각형의 넓이의 전개식에서 이차항의 계수를 $A$, 일차항의 계수를 $B$, 상수항을 $C$라고 할 때, $A+B+C$의 값을 구하시오.`;\n  let body = `<rect x=\"40\" y=\"25\" width=\"90\" height=\"90\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.3\"/>`;\n  body += `<rect x=\"40\" y=\"25\" width=\"130\" height=\"125\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/>`;\n  body += PT.text(85, 15, `a`, { fs: 12, italic: true });\n  body += PT.text(150, 15, `${p}`, { fs: 12 });\n  body += PT.text(24, 70, `a`, { fs: 12, italic: true });\n  body += PT.text(24, 132, `${q}`, { fs: 12 });\n  const figure = PT.svg(210, 175, body);\n  const solution = `넓이는 $(a+${p})(a+${q})=a^{2}+${B}a+${C}$이므로 $A=1$, $B=${B}$, $C=${C}$, $A+B+C=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_366":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4), b = randInt(2, 5);\n  const corr = `$(${a}x-y)(3x+${b}y)=${3 * a}x^{2}+${a * b - 3}xy-${b}y^{2}$`;\n  const stem = `다음 중 옳은 것을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$(${a}x-${b}y)^{2}=${a * a}x^{2}-${b * b}y^{2}$`,\n    `$(x+1)(x-${b})=x^{2}-${b}$`,\n    `$(-x-y)^{2}=x^{2}-2xy+y^{2}$`,\n    `$(-x-${a})(-x+${a})=-x^{2}-${a * a}$`\n  ]);\n  const solution = `$(${a}x-y)(3x+${b}y)=${3 * a}x^{2}+(${a * b}-3)xy-${b}y^{2}$이 옳다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_367":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), p = randInt(3, 6), q = randInt(2, 5), b = randInt(2, 6);\n                                               \n  const c = a * p, mid = a * b - p * q, E = q * b, ansVal = a + b + c;\n  const ms = mid >= 0 ? `+${mid}x` : `${mid}x`;\n  const stem = `$(ax-${q})(${p}x+b)$를 전개한 식이 $cx^{2}${ms}-${E}$일 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 4}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${ansVal + 4}$`\n  ]);\n  const solution = `$-${q}b=-${E}$에서 $b=${b}$, $${b}a-${p * q}=${mid}$에서 $a=${a}$, $c=${a}\\\\times ${p}=${c}$이므로 $a+b+c=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_368":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(110, 150), p = randInt(2, 4), q = randInt(3, 6);\n                                       \n  const ans = (x - p) * (x + q) - x * x;\n  const stem = `곱셈 공식을 이용하여 $${x - p}\\\\times ${x + q}-${x}^{2}$을 계산한 값을 구하시오.`;\n  const solution = `$x=${x}$로 놓으면 $(x-${p})(x+${q})-x^{2}=${q - p}x-${p * q}=${(q - p) * x}-${p * q}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_369":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 5), rad = m * m + 1, k = randInt(2, 5);\n                                                         \n                                                        \n  const ansVal = 4 * m * m + 2 - k;\n  const stem = `$x=\\\\sqrt{${rad}}+${m}$, $y=\\\\sqrt{${rad}}-${m}$일 때, $x^{2}-${k}xy+y^{2}$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${4 * m * m}$`, `$${ansVal - 4}$`, `$${ansVal + 4}$`, `$4\\\\sqrt{${rad}}$`\n  ]);\n  const solution = `$x-y=${2 * m}$, $xy=1$이므로 $x^{2}-${k}xy+y^{2}=(x-y)^{2}-${k - 2}xy=${4 * m * m}-${k - 2}=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_370":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(3, 9);\n  const corr = `$\\\\pm ${2 * a}$, $\\\\pm ${a}$`;\n  const stem = `$x^{2}+\\\\square x+${a * a}=(x+\\\\square)^{2}$에서 $\\\\square$ 안에 알맞은 수를 차례로 나열한 것을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$${a}$, $${a}$`,\n    `$-${a}$, $-${a}$`,\n    `$${a}$, $${2 * a}$`,\n    `$\\\\pm ${a}$, $\\\\pm ${a}$`\n  ]);\n  const solution = `$(x\\\\pm ${a})^{2}=x^{2}\\\\pm ${2 * a}x+${a * a}$이므로 차례로 $\\\\pm ${2 * a}$, $\\\\pm ${a}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_371":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(3, 6), r = randInt(2, q - 1);\n                                      \n  const wAns = q + r, h = q - r;\n  const corr = `$${p}x+${wAns}$`;\n  const stem = `다음 그림에서 두 도형 (가), (나)의 넓이가 서로 같을 때, 도형 (나)의 가로의 길이를 고르시오.`;\n  let body = `<rect x=\"20\" y=\"20\" width=\"90\" height=\"90\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<rect x=\"80\" y=\"20\" width=\"30\" height=\"30\" fill=\"#ffffff\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(65, 124, `${p}x+${q}`, { fs: 12 });\n  body += PT.text(95, 12, `${r}`, { fs: 11 });\n  body += PT.text(55, 65, `(가)`, { fs: 12 });\n  body += `<rect x=\"145\" y=\"40\" width=\"110\" height=\"60\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.text(200, 70, `(나)`, { fs: 12 });\n  body += PT.text(275, 70, `${p}x+${h}`, { fs: 12 });\n  const figure = PT.svg(310, 145, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$${p}x+${wAns - 2}$`,\n    `$${p}x+${wAns + 2}$`,\n    `$${p}x+${wAns + 4}$`,\n    `$${p}x-${wAns}$`\n  ]);\n  const solution = `(가)의 넓이는 $(${p}x+${q})^{2}-${r}^{2}=(${p}x+${h})(${p}x+${wAns})$이므로 (나)의 가로의 길이는 $${p}x+${wAns}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_372":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(1, 3), r = randInt(2, 5), d = randInt(1, 3);\n                                                                    \n  const A = p, B = p * r + q, C = q * r, ans = p + q;\n  const b1 = r - d === 0 ? 'a' : (r - d > 0 ? `a+${r - d}` : `a${r - d}`);\n  const b2 = `a+${r + d}`;\n  const stem = `다음 그림과 같은 사다리꼴의 넓이가 $${A}a^{2}+${B}a+${C}$이고 이 사다리꼴의 높이가 $pa+q$일 때, 상수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`;\n  let body = `<polygon points=\"60,30 140,30 175,110 25,110\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.text(100, 18, b1, { fs: 12 });\n  body += PT.text(100, 125, b2, { fs: 12 });\n  const figure = PT.svg(200, 145, body);\n  const solution = `$(${b1}+${b2})\\\\div 2=a+${r}$이고 넓이 $${A}a^{2}+${B}a+${C}=(a+${r})(${p}a+${q})$이므로 높이는 $${p}a+${q}$이다. 따라서 $p+q=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_373":"return (function() {\n  const _l_res = (function() {\n  const n = pick([200, 300, 400, 500]), k = pick([99, 98, 101]);\n                                                     \n  const ans = (n + 1) * (k + 1);\n  const stem = `$\\\\dfrac{${n}^{2}-1}{${n - 1}}\\\\times ${k}+${n + 1}$을 계산한 값을 구하시오.`;\n  const solution = `$\\\\dfrac{(${n}+1)(${n}-1)}{${n - 1}}\\\\times ${k}+${n + 1}=(${n}+1)(${k}+1)=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_374":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(3, 6);\n                                             \n  const c1 = `$(3x-2y)^{2}$`;       \n  const c2 = `$(2x+3y)(2x-3y)$`;     \n  const c3 = `$(x-2y)(x+6y)$`;     \n  const c4 = `$(4x-y)(3x-5y)$`;       \n  const corr = `$(x+${p}y)(${q}x-2y)$`;               \n  const { choices, answer } = makeChoices(corr, [c1, c2, c3, c4]);\n  const solution = `각 식의 $xy$의 계수는 차례로 $-12$, $0$, $4$, $-23$, $${p * q - 2}$(단, 선택지 순서 무관) 중 가장 큰 것은 $${p * q - 2}$인 $(x+${p}y)(${q}x-2y)$이다.`;\n  return { stem: \"다음 중 전개하였을 때, $xy$의 계수가 가장 큰 식을 고르시오.\", choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_375":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(1, 3), r = randInt(2, 5);\n                           \n  const e1a = 1, e1b = p, e2a = 2, e2b = -q, e3a = 2, e3b = r;\n  const a = 2 * (e1a * e2a + e2a * e3a + e3a * e1a);\n  const b = 2 * (e1a * e2b + e1b * e2a + e2a * e3b + e2b * e3a + e3a * e1b + e3b * e1a);\n  const c = 2 * (e1b * e2b + e2b * e3b + e3b * e1b);\n  const ans = a + b + c;\n  const stem = `다음 그림과 같이 세 모서리의 길이가 $x+${p}$, $2x-${q}$, $2x+${r}$인 직육면체의 겉넓이를 $ax^{2}+bx+c$로 나타낼 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오.`;\n  let body = `<rect x=\"40\" y=\"55\" width=\"110\" height=\"75\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<polygon points=\"40,55 75,30 185,30 150,55\" fill=\"#f1f5f9\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<polygon points=\"150,55 185,30 185,105 150,130\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.text(95, 145, `2x+${r}`, { fs: 12 });\n  body += PT.text(178, 122, `2x-${q}`, { fs: 12 });\n  body += PT.text(22, 92, `x+${p}`, { fs: 12 });\n  const figure = PT.svg(220, 165, body);\n  const solution = `겉넓이는 $2\\\\{(x+${p})(2x-${q})+(2x-${q})(2x+${r})+(2x+${r})(x+${p})\\\\}=${a}x^{2}+${b}x+${c}$이므로 $a+b+c=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_376":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), k = randInt(2, 5);\n                                                                                 \n  const cVal = k * k - 6;\n  const a = -k;\n                     \n  const xCoef = -2 * p * a + 7;\n  const stem = `음수 $a$에 대하여 $(${p}x-a)^{2}-(x-2)(2x-3)$을 전개한 식에서 상수항이 $${cVal}$일 때, $x$의 계수를 구하시오.`;\n  const solution = `상수항은 $a^{2}-6=${cVal}$이므로 $a^{2}=${k * k}$, $a=${a}$($a<0$)이다. 따라서 $x$의 계수는 $-2\\\\cdot ${p}a+7=${xCoef}$이다.`;\n  return { stem, choices: [], answer: String(xCoef), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_377":"return (function() {\n  const _l_res = (function() {\n  const s = randInt(3, 7), d = randInt(4, 9);\n  const prod = s * d, ansVal = d * d;\n  const stem = `$a+b=${s}$이고 $ax+bx-ay-by=${prod}$일 때, $x^{2}-2xy+y^{2}$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${d}$`, `$${prod}$`, `$${s * s}$`, `$${ansVal - 4}$`\n  ]);\n  const solution = `$(a+b)(x-y)=${prod}$에서 $x-y=${d}$이므로 $x^{2}-2xy+y^{2}=(x-y)^{2}=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_378":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 6), b = randInt(2, 5), c = randInt(2, 5);\n                                                                                   \n  const ansVal = b - a * c;\n  const stem = `$(${a}x+${b})(y-${c})$를 전개할 때, $x$의 계수와 $y$의 계수의 합을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${-ansVal}$`, `$${b + a * c}$`, `$${a - b}$`, `$${ansVal + 4}$`\n  ]);\n  const solution = `전개식은 $${a}xy-${a * c}x+${b}y-${b * c}$이므로 $x$의 계수는 $-${a * c}$, $y$의 계수는 $${b}$이고 합은 $${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_379":"return (function() {\n  const _l_res = (function() {\n  const k1 = randInt(1, 3), k2 = randInt(2, 4), k3 = randInt(2, 5);\n                                  \n                                                                           \n  const v1 = 1 + k1, v2 = k2 + 1, v3 = k3 - 1;\n  const ans = 2 * (v1 * v2 + v2 * v3 + v3 * v1);\n  const s1 = k1 === 1 ? 'a+b' : `a+${k1}b`;\n  const stem = `다음 그림과 같이 밑면의 가로의 길이가 $${s1}$, 세로의 길이가 $${k2}a+b$, 높이가 $${k3}a-b$인 직육면체 모양의 상자의 겉넓이를 $pa^{2}+qab+rb^{2}$으로 나타낼 때, 상수 $p$, $q$, $r$에 대하여 $p+q+r$의 값을 구하시오.`;\n  let body = `<rect x=\"40\" y=\"55\" width=\"110\" height=\"75\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<polygon points=\"40,55 75,30 185,30 150,55\" fill=\"#f1f5f9\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<polygon points=\"150,55 185,30 185,105 150,130\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.text(95, 145, s1, { fs: 12 });\n  body += PT.text(178, 122, `${k2}a+b`, { fs: 12 });\n  body += PT.text(22, 92, `${k3}a-b`, { fs: 12 });\n  const figure = PT.svg(220, 165, body);\n  const solution = `겉넓이 식에 $a=1$, $b=1$을 대입하면 $p+q+r=2(${v1}\\\\cdot ${v2}+${v2}\\\\cdot ${v3}+${v3}\\\\cdot ${v1})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_381":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 6), b = randInt(1, 5);\n  const bs = b === 1 ? 'y' : `${b}y`;\n  const bb = b === 1 ? 'y^{2}' : `${b * b}y^{2}`;\n  const corr = `$-${a * a}x^{2}+${bb}$`;\n  const stem = `$(-${a}x+${bs})(${a}x+${bs})$를 전개한 것을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$-${a}x^{2}+${bb}$`,\n    `$-${a * a}x^{2}-${bb}$`,\n    `$${a * a}x^{2}-${bb}$`,\n    `$${a * a}x^{2}+${bb}$`\n  ]);\n  const solution = `$(${bs}-${a}x)(${bs}+${a}x)=${bb}-${a * a}x^{2}=-${a * a}x^{2}+${bb}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_382":"return (function() {\n  const _l_res = (function() {\n  const cands = [\n    { r: 3, k: 1, ans: 2 },                                                   \n    { r: 5, k: 2, ans: 7 },                                                \n    { r: 6, k: 2, ans: 4 },                                                                \n    { r: 10, k: 3, ans: 13 }                                                    \n  ];\n  const c = pick(cands);\n  const stem = `$\\\\dfrac{\\\\sqrt{${c.r}}}{\\\\sqrt{${c.r}}-${c.k}}$의 분모를 유리화하면 $a+b\\\\sqrt{${c.r}}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  const den = c.r - c.k * c.k;\n  const solution = `$\\\\dfrac{\\\\sqrt{${c.r}}(\\\\sqrt{${c.r}}+${c.k})}{${den}}=\\\\dfrac{${c.r}+${c.k}\\\\sqrt{${c.r}}}{${den}}$이므로 $a+b=\\\\dfrac{${c.r + c.k}}{${den}}=${c.ans}$이다.`;\n  return { stem, choices: [], answer: String(c.ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_383":"return (function() {\n  const _l_res = (function() {\n  const base = pick([10, 20, 30, 50]);\n  const d = pick([0.1, 0.2, 0.3, 0.4]);\n  const n1 = (base - d).toFixed(1), n2 = (base + d).toFixed(1);\n  const corr = `$(a+b)(a-b)=a^{2}-b^{2}$`;\n  const stem = `$${n1}\\\\times ${n2}$를 계산하려고 할 때, 다음 중 가장 편리한 곱셈 공식을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$(a+b)^{2}=a^{2}+2ab+b^{2}$`,\n    `$(a-b)^{2}=a^{2}-2ab+b^{2}$`,\n    `$(x+a)(x+b)=x^{2}+(a+b)x+ab$`,\n    `$(ax+b)(cx+d)=acx^{2}+(ad+bc)x+bd$`\n  ]);\n  const solution = `$${n1}\\\\times ${n2}=(${base}-${d})(${base}+${d})$이므로 $(a+b)(a-b)=a^{2}-b^{2}$이 가장 편리하다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_384":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(2, 5), r = randInt(2, 4), A = randInt(2, 6);\n                                            \n  const B = q * r - p * A, E = q * A, ansVal = A + B;\n  const stem = `$(${p}x+${q})(${r}x-A)=${p * r}x^{2}+Bx-${E}$일 때, $A+B$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 2}$`, `$${ansVal - 1}$`, `$${ansVal + 1}$`, `$${ansVal + 2}$`\n  ]);\n  const solution = `$-${q}A=-${E}$에서 $A=${A}$, $B=${q}\\\\times ${r}-${p}\\\\times ${A}=${B}$이므로 $A+B=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_385":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 3), a = pick([-4, -3, -2, 2, 3, 4]);\n  const q = randInt(2, 4), r = randInt(1, 5);\n                                                                      \n  const xCoef = 2 * p * a + q * r - 1;\n  const stem = `$(${p}x+a)^{2}-(${q}x+1)(x-${r})$을 간단히 하면 $x$의 계수가 $${xCoef}$일 때, 상수 $a$의 값을 구하시오.`;\n  const solution = `$x$의 계수는 $2\\\\cdot ${p}a+(${q * r - 1})=${xCoef}$이므로 $${2 * p}a=${2 * p * a}$에서 $a=${a}$이다.`;\n  return { stem, choices: [], answer: String(a), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_386":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), b = randInt(1, 4), c = randInt(2, 5);\n                                      \n  const B = a * c + b, C = b * c;\n  const corr = `$${a}x+${b}$`;\n  const stem = `윗면의 넓이가 $${a}x^{2}+${B}x+${C}$이고, 가로의 길이가 $x+${c}$인 직사각형 모양의 식탁이 있다. 이 식탁의 세로의 길이를 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$${a}x+${b + 1}$`, `$${a}x+${b + 2}$`, `$${a + 1}x+${b}$`, `$${a - 1}x+${b + 1}$`\n  ]);\n  const solution = `$${a}x^{2}+${B}x+${C}=(x+${c})(${a}x+${b})$이므로 세로의 길이는 $${a}x+${b}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_387":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 4), r = randInt(2, 6);\n                                                                    \n  const ab = p * q - 1, pr = p * r;\n  const corr = `$${q}a^{2}+${ab}ab+${r}a+${pr}b-${p}b^{2}$`;\n  const stem = `$(a+${p}b)(${q}a-b+${r})$을 전개한 식을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$${q}a^{2}+${ab + 2}ab+${r}a+${pr}b-${p}b^{2}$`,\n    `$${q}a^{2}+${ab}ab+${r}a+${pr}b+${p}b^{2}$`,\n    `$${q}a^{2}+${ab}ab+${r}a-${pr}b-${p}b^{2}$`,\n    `$${q}a^{2}-${ab}ab+${r}a+${pr}b-${p}b^{2}$`\n  ]);\n  const solution = `전개하여 동류항을 정리하면 $${q}a^{2}+${ab}ab+${r}a+${pr}b-${p}b^{2}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_388":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), b = randInt(2, 5), c = randInt(2, 5), d = randInt(2, 4);\n                                              \n  const coef = b - a * c;\n  const stem = `$(${a}x+y)(${b}x-${c}y-${d})$을 전개할 때, $xy$의 계수를 고르시오.`;\n  const { choices, answer } = makeChoices(`$${coef}$`, [\n    `$${-coef}$`, `$${b + a * c}$`, `$${-a * c}$`, `$${b}$`\n  ]);\n  const solution = `$xy$항은 $(${a}x)\\\\times(-${c}y)+y\\\\times(${b}x)=${coef}xy$이므로 계수는 $${coef}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_389":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(3, 9), b = 2 * a, ans = a + b;\n  const stem = `$a>0$인 상수 $a$, $b$에 대하여 $(x+a)^{2}=x^{2}+bx+${a * a}$일 때, $a+b$의 값을 구하시오.`;\n  const solution = `$a^{2}=${a * a}$($a>0$)에서 $a=${a}$, $b=2a=${b}$이므로 $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_390":"return (function() {\n  const _l_res = (function() {\n  const A = randInt(2, 9), k = randInt(2, 5);\n  const stem = `$(A-${k}x)(${k}x+A)=-${k * k}x^{2}+${A * A}$일 때, 양수 $A$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${A}$`, [\n    `$${A - 1}$`, `$${A + 1}$`, `$${A + 2}$`, `$${k}$`\n  ]);\n  const solution = `$A^{2}-${k * k}x^{2}=-${k * k}x^{2}+${A * A}$에서 $A^{2}=${A * A}$($A>0$)이므로 $A=${A}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_391":"return (function() {\n  const _l_res = (function() {\n  const base = pick([100, 200, 300]), d = randInt(2, 7);\n  const ans = base * base - d * d;\n  const stem = `곱셈 공식을 이용하여 $${base - d}\\\\times ${base + d}$의 값을 구하시오.`;\n  const solution = `$(${base}-${d})(${base}+${d})=${base}^{2}-${d}^{2}=${base * base}-${d * d}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_392":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const corr = `$${k * k}a^{2}-b^{2}$`;\n  const stem = `다음 그림과 같이 한 변의 길이가 $${k}a$인 정사각형에서 세로의 길이를 $b$만큼 늘이고, 가로의 길이를 $b$만큼 줄여서 직사각형을 만들었다. 이 직사각형의 넓이를 전개한 식을 고르시오.`;\n  let body = `<rect x=\"40\" y=\"25\" width=\"110\" height=\"110\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/>`;\n  body += `<rect x=\"40\" y=\"25\" width=\"85\" height=\"135\" fill=\"#cbd5e1\" fill-opacity=\"0.7\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.text(95, 15, `${k}a`, { fs: 12 });\n  body += PT.text(138, 15, `b`, { fs: 12, italic: true });\n  body += PT.text(24, 80, `${k}a`, { fs: 12 });\n  body += PT.text(24, 148, `b`, { fs: 12, italic: true });\n  const figure = PT.svg(190, 180, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$${k * k}a^{2}+b^{2}$`,\n    `$${k * k}a^{2}-${2 * k}ab+b^{2}$`,\n    `$${k * k}a^{2}+${2 * k}ab-b^{2}$`,\n    `$${k}a^{2}-b^{2}$`\n  ]);\n  const solution = `직사각형의 넓이는 $(${k}a-b)(${k}a+b)=${k * k}a^{2}-b^{2}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_393":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(1, 5), q = randInt(2, 5), r = randInt(1, 4);\n  const a = q, b = p * q - r, c = -p * r, ansVal = a + b + c;\n  const stem = `상수 $a$, $b$, $c$에 대하여 $(x+${p})(${q}x-${r})$을 전개하였더니 $ax^{2}+bx+c$가 되었다. 이때 $a+b+c$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${-ansVal}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${a + b - c}$`\n  ]);\n  const solution = `전개하면 $${a}x^{2}+${b}x${c}$이므로 $a+b+c=${a}+(${b})+(${c})=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_394":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(1, 4), q = randInt(2, 6), r = randInt(1, 3), s = randInt(2, 5);\n                                                                  \n  const a = 2 * (p + q) + (r + s);\n  const b = 2 * p * q - r * s;\n  const ans = a + b;\n  const stem = `$2(x+${p})(x+${q})-(x-${r})(x-${s})$을 계산하면 $x^{2}+ax+b$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  const solution = `전개하여 정리하면 $x^{2}+${a}x+${b}$이므로 $a=${a}$, $b=${b}$, $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_395":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 6), q = randInt(2, 5), num = pick([-3, -1, 1, 3]);\n                                                                    \n  const aNum = -(num + p), g = gcd(Math.abs(aNum), q);\n  const aStr = frac(aNum, q);\n  const stem = `$(${p}x+a)(-${q}x-1)$의 전개식에서 $x$의 계수가 $${num}$일 때, 상수 $a$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${aStr}$`, [\n    `$${frac(-aNum, q)}$`, `$${frac(num - p, q)}$`, `$${frac(p - num, q)}$`, `$${frac(aNum + 1, q)}$`\n  ]);\n  const solution = `$x$의 계수는 $-${p}-${q}a=${num}$이므로 $a=${aStr}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_396":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), c = randInt(2, 4), r = pick([2, 3, 5]);\n  const ansVal = (c + 1) * (c + 1) * r;\n  const stem = `$x=${a}+\\\\sqrt{${r}}$, $y=${c}\\\\sqrt{${r}}-${a}$일 때, $x^{2}+2xy+y^{2}$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 12}$`, `$${4 * a * a}$`, `$${ansVal + 4}$`, `$${(c + 1) * r}\\\\sqrt{${r}}$`\n  ]);\n  const solution = `$x^{2}+2xy+y^{2}=(x+y)^{2}=(${c + 1}\\\\sqrt{${r}})^{2}=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_397":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 5), r = pick([3, 5, 6, 7]);\n  const k = -4 * m;\n  const stem = `$a=${m}-\\\\sqrt{${r}}$, $b=${m}+\\\\sqrt{${r}}$일 때, $a^{2}-b^{2}$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${k}\\\\sqrt{${r}}$`, [\n    `$${-2 * m}\\\\sqrt{${r}}$`, `$-\\\\sqrt{${r}}$`, `$${2 * m}\\\\sqrt{${r}}$`, `$${-k}\\\\sqrt{${r}}$`\n  ]);\n  const solution = `$a^{2}-b^{2}=(a+b)(a-b)=${2 * m}\\\\times(-2\\\\sqrt{${r}})=${k}\\\\sqrt{${r}}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_398":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(p + 2, 9);\n                                                                                \n  const diff = p - q, prod = p * q, ans = 2 + diff;\n  const stem = `일차항의 계수가 $1$인 두 일차식의 곱이 $x^{2}${diff}x-${prod}$이다. 두 일차식의 합이 $ax+b$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  const solution = `$x^{2}${diff}x-${prod}=(x+${p})(x-${q})$이므로 두 일차식의 합은 $2x${diff}$이다. 따라서 $a=2$, $b=${diff}$, $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_399":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 4), r = randInt(2, 6), s = randInt(1, 3);\n                                                                 \n                                                          \n  const ansVal = -s - p * q - r;\n  const stem = `$(a-${p})(${q}a-${r}b-${s})$을 전개하였을 때, $a$의 계수와 $ab$의 계수의 합을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${-ansVal}$`, `$${p * r - r}$`\n  ]);\n  const solution = `$a$의 계수는 $-${s}-${p * q}=-${s + p * q}$, $ab$의 계수는 $-${r}$이므로 합은 $${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_400":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(2, 4);\n                                                                                    \n  const mid = p * q + 1;\n  const corr = `$${p}a^{2}+${mid}ab+${q}b^{2}$`;\n  const stem = `다음 그림과 같은 직사각형 $ABCD$의 넓이를 두 다항식의 곱으로 나타내어 전개한 식을 고르시오.`;\n  let body = `<rect x=\"35\" y=\"25\" width=\"160\" height=\"100\" fill=\"#f8fafc\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.line(135, 25, 135, 125, { sw: 1 });\n  body += PT.line(35, 70, 195, 70, { sw: 1 });\n  body += PT.text(85, 15, `${p}a`, { fs: 12 });\n  body += PT.text(165, 15, `b`, { fs: 12, italic: true });\n  body += PT.text(20, 48, `a`, { fs: 12, italic: true });\n  body += PT.text(20, 98, `${q}b`, { fs: 12 });\n  body += PT.text(26, 20, `A`, { fs: 11 });\n  body += PT.text(204, 20, `D`, { fs: 11 });\n  body += PT.text(26, 134, `B`, { fs: 11 });\n  body += PT.text(204, 134, `C`, { fs: 11 });\n  const figure = PT.svg(230, 155, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$${p}a^{2}+${mid - 2}ab+${q}b^{2}$`,\n    `$${p}a^{2}+${mid - 1}ab+${q}b^{2}$`,\n    `$${p}a^{2}+${mid}ab+${q + 1}b^{2}$`,\n    `$${p + 1}a^{2}+${mid}ab+${q}b^{2}$`\n  ]);\n  const solution = `직사각형의 넓이는 $(${p}a+b)(a+${q}b)=${p}a^{2}+${mid}ab+${q}b^{2}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_401":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(3, 8), b = a * a, ansVal = b - a;\n  const stem = `상수 $a$, $b$에 대하여 $(x-a)^{2}=x^{2}-${2 * a}x+b$일 때, $b-a$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${-ansVal}$`, `$${a - b}$`, `$${a + b}$`, `$${2 * a}$`\n  ]);\n  const solution = `$2a=${2 * a}$에서 $a=${a}$, $b=a^{2}=${b}$이므로 $b-a=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_402":"return (function() {\n  const _l_res = (function() {\n  const p = pick([2, 3, 5]), q = pick([3, 4, 7]);\n  const a2 = `\\\\dfrac{1}{${p * p}}a^{2}`, b2 = `\\\\dfrac{4}{${q * q}}b^{2}`;\n  const corr = `$-${a2}+${b2}$`;\n  const stem = `$\\\\left(-\\\\dfrac{1}{${p}}a+\\\\dfrac{2}{${q}}b\\\\right)\\\\left(\\\\dfrac{1}{${p}}a+\\\\dfrac{2}{${q}}b\\\\right)$를 전개한 식을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$${a2}-${b2}$`,\n    `$-${a2}-${b2}$`,\n    `$-\\\\dfrac{1}{${p}}a^{2}+\\\\dfrac{2}{${q}}b^{2}$`,\n    `$-${a2}+\\\\dfrac{4}{${p * q}}ab+${b2}$`\n  ]);\n  const solution = `$\\\\left(\\\\dfrac{2}{${q}}b-\\\\dfrac{1}{${p}}a\\\\right)\\\\left(\\\\dfrac{2}{${q}}b+\\\\dfrac{1}{${p}}a\\\\right)=${b2}-${a2}=-${a2}+${b2}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_403":"return (function() {\n  const _l_res = (function() {\n  const pairs = [[7, 3, 21], [5, 3, 15], [11, 7, 77], [13, 5, 65]];\n  const [p, q, r] = pick(pairs);\n  const den = p - q;\n                                                                                                   \n  const f4 = [[7, 3], [11, 7], [15, 11]];\n  const [pp, qq] = pick(f4);\n  const rr = pp * qq;\n  const stem = `$\\\\dfrac{\\\\sqrt{${pp}}-\\\\sqrt{${qq}}}{\\\\sqrt{${pp}}+\\\\sqrt{${qq}}}-\\\\dfrac{\\\\sqrt{${pp}}+\\\\sqrt{${qq}}}{\\\\sqrt{${pp}}-\\\\sqrt{${qq}}}$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$-\\\\sqrt{${rr}}$`, [\n    `$-2\\\\sqrt{${rr}}$`, `$-\\\\sqrt{${pp}}$`, `$\\\\sqrt{${rr}}$`, `$2\\\\sqrt{${rr}}$`\n  ]);\n  const solution = `통분하여 분자를 계산하면 $\\\\dfrac{(\\\\sqrt{${pp}}-\\\\sqrt{${qq}})^{2}-(\\\\sqrt{${pp}}+\\\\sqrt{${qq}})^{2}}{${pp}-${qq}}=\\\\dfrac{-4\\\\sqrt{${rr}}}{4}=-\\\\sqrt{${rr}}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_404":"return (function() {\n  const _l_res = (function() {\n  const corr = `$(a+b)(a-b)=a^{2}-b^{2}$`;\n  const stem = `다음 그림과 같이 한 변의 길이가 $a$인 정사각형에서 세로의 길이를 $b$만큼 늘이고, 가로의 길이를 $b$만큼 줄여서 만든 직사각형의 넓이를 설명할 수 있는 곱셈 공식을 고르시오.`;\n  let body = `<rect x=\"40\" y=\"25\" width=\"110\" height=\"110\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/>`;\n  body += `<rect x=\"40\" y=\"25\" width=\"85\" height=\"135\" fill=\"#cbd5e1\" fill-opacity=\"0.7\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.text(95, 15, `a`, { fs: 12, italic: true });\n  body += PT.text(138, 15, `b`, { fs: 12, italic: true });\n  body += PT.text(24, 80, `a`, { fs: 12, italic: true });\n  body += PT.text(24, 148, `b`, { fs: 12, italic: true });\n  const figure = PT.svg(190, 180, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$(a+b)^{2}=a^{2}+2ab+b^{2}$`,\n    `$(a-b)^{2}=a^{2}-2ab+b^{2}$`,\n    `$(x+a)(x+b)=x^{2}+(a+b)x+ab$`,\n    `$(ax+b)(cx+d)=acx^{2}+(ad+bc)x+bd$`\n  ]);\n  const solution = `가로가 $a-b$, 세로가 $a+b$인 직사각형의 넓이는 $(a+b)(a-b)=a^{2}-b^{2}$으로 설명할 수 있다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_405":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(1, 4), q = randInt(2, 6), r = randInt(2, 3), s = randInt(2, 5);\n                                             \n  const ans = (1 - p) * (1 - p) - (1 - q) * (r - s);\n  const A = 1 - r, B = -2 * p + r * q + s, C = p * p - q * s;\n  const stem = `상수 $A$, $B$, $C$에 대하여 $(x-${p})^{2}-(x-${q})(${r}x-${s})=Ax^{2}+Bx+C$일 때, $A+B+C$의 값을 구하시오.`;\n  const solution = `좌변을 전개하면 $${A}x^{2}+(${B})x+(${C})$이므로 $A+B+C=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_406":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 6), q = randInt(2, 5);\n                                                                                                   \n  const num = p * q, den = p + 1;\n  const ansStr = frac(num, den);\n  const stem = `$(x-${p})(${q}x+a)$의 전개식에서 $x$의 계수와 상수항이 같을 때, 상수 $a$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansStr}$`, [\n    `$${frac(-num, den)}$`, `$${frac(num + 1, den)}$`, `$${frac(num - 1, den)}$`, `$${frac(num, den + 1)}$`\n  ]);\n  const solution = `$a-${p * q}=-${p}a$이므로 $${p + 1}a=${num}$에서 $a=${ansStr}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_407":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(1, 4), r = randInt(2, 4), s = randInt(3, 8);\n  const a = p * r, b = q * r - p * s, c = -q * s, ansVal = a + b - c;\n  const stem = `상수 $a$, $b$, $c$에 대하여 가로의 길이가 $${p}x+${q}$, 세로의 길이가 $${r}x-${s}$인 직사각형의 넓이가 $ax^{2}+bx+c$일 때, $a+b-c$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${a + b + c}$`, `$${-ansVal}$`, `$${ansVal - 4}$`, `$${ansVal + 4}$`\n  ]);\n  const solution = `$(${p}x+${q})(${r}x-${s})=${a}x^{2}+(${b})x+(${c})$이므로 $a+b-c=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_408":"return (function() {\n  const _l_res = (function() {\n  const p = pick([2, 3]), a = pick([2, 3, 5]), b = pick([2, 3, 5, 7]);\n  const r1 = a === b ? 2 : a, r2 = a === b ? 3 : b;\n  const k = randInt(2, 4);\n                                                                                                            \n  const ans = (k - 1) * (k - 1) * r2;\n  const stem = `$x=\\\\sqrt{${r1}}+\\\\sqrt{${r2}}$, $y=${k}\\\\sqrt{${r1}}+\\\\sqrt{${r2}}$일 때, $${k * k}x^{2}-${2 * k}xy+y^{2}$의 값을 구하시오.`;\n  const solution = `$${k * k}x^{2}-${2 * k}xy+y^{2}=(${k}x-y)^{2}=(${k - 1}\\\\sqrt{${r2}})^{2}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_409":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2015, 2035), d = randInt(3, 8);\n  const stem = `$${a + d}\\\\times ${a - d}+${d * d}=a^{2}$일 때, 자연수 $a$의 값을 구하시오.`;\n  const solution = `$(${a}+${d})(${a}-${d})+${d}^{2}=${a}^{2}$이므로 $a=${a}$이다.`;\n  return { stem, choices: [], answer: String(a), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_410":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 6), b = randInt(1, 4), c = randInt(2, 5), d = randInt(2, 6);\n  const ans = (a - b) * (c + d);\n  const bs = b === 1 ? 'b' : `${b}b`;\n  const stem = `다음 식 $(${a}a-${bs})(${c}c+${d}d)$를 전개하였을 때, 모든 항의 계수의 합을 구하시오.`;\n  const solution = `모든 문자의 값에 $1$을 대입한 값과 같으므로 $(${a}-${b})(${c}+${d})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_411":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), a = randInt(2, 6);\n  const b = a * a, ansVal = a + b;\n  const stem = `상수 $a$, $b$에 대하여 $(${p}x-a)^{2}=${p * p}x^{2}-${2 * p * a}x+b$일 때, $a+b$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 4}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${b}$`\n  ]);\n  const solution = `$2\\\\cdot ${p}a=${2 * p * a}$에서 $a=${a}$, $b=a^{2}=${b}$이므로 $a+b=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_412":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const wrong = `$(-${k}x-y)(y-${k}x)=${k * k}x^{2}-${2 * k}xy+y^{2}$`;\n  const { choices, answer } = makeChoices(wrong, [\n    `$\\\\left(x-\\\\dfrac{1}{2}\\\\right)\\\\left(x+\\\\dfrac{1}{2}\\\\right)=x^{2}-\\\\dfrac{1}{4}$`,\n    `$(-a+b)^{2}=a^{2}-2ab+b^{2}$`,\n    `$\\\\left(-\\\\dfrac{1}{3}a+b\\\\right)\\\\left(\\\\dfrac{1}{3}a+b\\\\right)=-\\\\dfrac{1}{9}a^{2}+b^{2}$`,\n    `$(x-2)(2-x)=-x^{2}+4x-4$`\n  ]);\n  const solution = `$(-${k}x-y)(-${k}x+y)=(-${k}x)^{2}-y^{2}=${k * k}x^{2}-y^{2}$이므로 옳지 않다.`;\n  return { stem: \"다음 중 옳지 않은 것을 고르시오.\", choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_413":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(1, 3), q = randInt(2, 4);\n  const ps = p === 1 ? 'b' : `${p}b`;\n  const mid = p - q, prod = p * q;\n  const ms = mid === 0 ? '' : (mid === 1 ? '+ab' : (mid === -1 ? '-ab' : (mid > 0 ? `+${mid}ab` : `${mid}ab`)));\n  const corr = `$a^{2}${ms}-${prod}b^{2}$`;\n  const stem = `다음 그림에서 색칠한 직사각형의 넓이를 고르시오.`;\n  let body = `<rect x=\"40\" y=\"25\" width=\"110\" height=\"110\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/>`;\n  body += `<rect x=\"40\" y=\"25\" width=\"80\" height=\"140\" fill=\"#cbd5e1\" fill-opacity=\"0.7\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.text(95, 15, `a`, { fs: 12, italic: true });\n  body += PT.text(135, 15, `${q}b`, { fs: 12 });\n  body += PT.text(24, 80, `a`, { fs: 12, italic: true });\n  body += PT.text(24, 150, ps, { fs: 12 });\n  const figure = PT.svg(185, 185, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$a^{2}+${p + q}ab+${prod}b^{2}$`,\n    `$a^{2}-${p + q}ab+${prod}b^{2}$`,\n    `$a^{2}-${prod}b^{2}$`,\n    `$a^{2}+${q - p}ab-${prod}b^{2}$`\n  ]);\n  const solution = `가로가 $a-${q}b$, 세로가 $a+${ps}$이므로 넓이는 $(a-${q}b)(a+${ps})=a^{2}${ms}-${prod}b^{2}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_414":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), b = randInt(2, 4), c = randInt(2, 6);\n  const a = p * c - b, ans = a + b + c;\n  const stem = `$(${p}x-1)(bx+c)=${p * b}x^{2}+ax-${c}$일 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오.`;\n  const solution = `$${p}b=${p * b}$에서 $b=${b}$, $-c=-${c}$에서 $c=${c}$, $a=${p}c-b=${a}$이므로 $a+b+c=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_415":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(3, 6), q = randInt(1, 3), r = randInt(2, 5);\n                                                              \n  const a = 2 * (p - q) + 2 * r;\n  const c = -2 * p * q - r * r;\n  const stem = `$2(x+${p})(x-${q})-(x-${r})^{2}=x^{2}+ax${c}$일 때, 상수 $a$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${a}$`, [\n    `$${a - 2}$`, `$${a - 1}$`, `$${a + 1}$`, `$${a + 2}$`\n  ]);\n  const solution = `좌변을 전개하면 $x^{2}+${a}x${c}$이므로 $a=${a}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_416":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 5), r = randInt(2, 6);\n  const a = p * q, b = q - p * r, c = -r, ansVal = a - b - c;\n  const stem = `$(${p}x+y)(${q}x-${r}y)=ax^{2}+bxy+cy^{2}$일 때, $a-b-c$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${a + b + c}$`, `$${ansVal - 4}$`, `$${ansVal + 2}$`, `$${-ansVal}$`\n  ]);\n  const solution = `전개하면 $${a}x^{2}+(${b})xy+(${c})y^{2}$이므로 $a-b-c=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_417":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), b = randInt(2, 5);\n  const corr = `$(-${a}x+${b}y)^{2}=(${a}x-${b}y)^{2}$`;\n  const stem = `다음 중 옳은 것을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$(-${a}x-${b}y)^{2}=(${a}x-${b}y)^{2}$`,\n    `$-(${a}x+${b}y)^{2}=(-${a}x-${b}y)^{2}$`,\n    `$(${a}x+${b}y)^{2}=${a * a}x^{2}+${b * b}y^{2}$`,\n    `$(${a}x-${b}y)^{2}=${a * a}x^{2}-${b * b}y^{2}$`\n  ]);\n  const solution = `$(-${a}x+${b}y)^{2}=\\\\{-(${a}x-${b}y)\\\\}^{2}=(${a}x-${b}y)^{2}$이 옳다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_418":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 5), r = randInt(2, 5);\n  const a = -randInt(2, 5);\n                                                                                               \n  let xCoef = p * r + q * a;\n  if ((xCoef + 1) % 2 !== 0) {\n                    \n    const r2 = r + 1;\n    const xc2 = p * r2 + q * a;\n    const b = (xc2 + 1) / 2;\n    const ans = b - a;\n    const stem = `상수 $a$, $b$에 대하여 $(${p}x+a)(${q}x+${r2})=${p * q}x^{2}+(2b-1)x${a * r2}$일 때, $b-a$의 값을 구하시오.`;\n    const solution = `$${r2}a=${a * r2}$에서 $a=${a}$, $2b-1=${xc2}$에서 $b=${b}$이므로 $b-a=${ans}$이다.`;\n    return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n  }\n  const b = (xCoef + 1) / 2, ans = b - a;\n  const stem = `상수 $a$, $b$에 대하여 $(${p}x+a)(${q}x+${r})=${p * q}x^{2}+(2b-1)x${a * r}$일 때, $b-a$의 값을 구하시오.`;\n  const solution = `$${r}a=${a * r}$에서 $a=${a}$, $2b-1=${xCoef}$에서 $b=${b}$이므로 $b-a=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_419":"return (function() {\n  const _l_res = (function() {\n  const base = pick([200, 300, 400]), d = randInt(1, 3);\n  const wrong = `$${base - d}\\\\times ${base + d}=(${base + d}-${base - d})^{2}$`;\n  const { choices, answer } = makeChoices(wrong, [\n    `$97^{2}=(100-3)^{2}$`,\n    `$105^{2}=(100+5)^{2}$`,\n    `$62\\\\times 63=(60+2)(60+3)$`,\n    `$103\\\\times 97=(100+3)(100-3)$`\n  ]);\n  const solution = `$${base - d}\\\\times ${base + d}=(${base}-${d})(${base}+${d})$로 합차 공식을 적용해야 한다.`;\n  return { stem: \"다음 수를 계산하는데 곱셈 공식이 잘못 적용된 것을 고르시오.\", choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_421":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5);\n  const corr = `$-\\\\dfrac{1}{${p * p}}x^{2}+y^{2}$`;\n  const stem = `$\\\\left(\\\\dfrac{1}{${p}}x+y\\\\right)\\\\left(-\\\\dfrac{1}{${p}}x+y\\\\right)$를 전개한 것을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$-\\\\dfrac{1}{${p * p}}x^{2}-y^{2}$`,\n    `$\\\\dfrac{1}{${p * p}}x^{2}-y^{2}$`,\n    `$\\\\dfrac{1}{${p * p}}x^{2}+xy+y^{2}$`,\n    `$\\\\dfrac{1}{${p * p}}x^{2}-xy+y^{2}$`\n  ]);\n  const solution = `$\\\\left(y+\\\\dfrac{1}{${p}}x\\\\right)\\\\left(y-\\\\dfrac{1}{${p}}x\\\\right)=y^{2}-\\\\dfrac{1}{${p * p}}x^{2}=-\\\\dfrac{1}{${p * p}}x^{2}+y^{2}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_422":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 4);\n  const ans = 2;                                    \n  const stem = `다음 보기 중 옳은 것의 개수를 구하시오.\\nㄱ. $(-x+${p})(x+${p})=x^{2}-${p * p}$\\nㄴ. $(-x+${q}y)^{2}=x^{2}-${2 * q}xy+${q * q}y^{2}$\\nㄷ. $(${q}x-${p}y)^{2}=${q * q}x^{2}+${p * p}y^{2}$\\nㄹ. $(x+${p})(x-${p - 1})=x^{2}-x-${p * (p - 1)}$\\nㅁ. $(2x+1)(${q}x-${q})=${2 * q}x^{2}-${q}x-${q}$`;\n  const solution = `옳은 것은 ㄴ, ㅁ의 $2$개이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_423":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 6), q = randInt(2, 6);\n  const corr = `$ab-${p}a-${q}b+${p * q}$`;\n  const stem = `다음 그림은 가로의 길이가 $a$이고, 세로의 길이가 $b$인 직사각형을 $4$개의 작은 직사각형으로 나눈 것이다. 색칠한 부분의 넓이를 고르시오.`;\n  let body = `<rect x=\"35\" y=\"25\" width=\"150\" height=\"100\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<rect x=\"35\" y=\"25\" width=\"105\" height=\"70\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(110, 140, `a`, { fs: 12, italic: true });\n  body += PT.text(162, 112, `${q}`, { fs: 12 });\n  body += PT.text(20, 75, `b`, { fs: 12, italic: true });\n  body += PT.text(196, 110, `${p}`, { fs: 12 });\n  const figure = PT.svg(220, 160, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$ab-${p}a+${q}b-${p * q}$`,\n    `$ab+${p}a-${q}b+${p * q}$`,\n    `$ab-${q}a-${p}b+${p * q}$`,\n    `$ab+${p}a+${q}b-${p * q}$`\n  ]);\n  const solution = `색칠한 부분의 가로 길이는 $a-${q}$, 세로 길이는 $b-${p}$이므로 넓이는 $(a-${q})(b-${p})=ab-${p}a-${q}b+${p * q}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_424":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), B = randInt(2, 5), diff = randInt(2, 5);\n  const x2Coef = B + diff;\n                                                                             \n  const A = randInt(2, 4), B2 = randInt(2, 5);\n  const cVal = B2, dVal = p * A - B2;\n  const xCoef = p * B2 + A;\n  const stem = `$(${p}x+1)(Ax+B)$를 전개하여 간단히 하였을 때, 상수항은 $${cVal}$이고, $x^{2}$의 계수는 상수항보다 $${dVal}$만큼 크다. 이때 $x$의 계수를 구하시오.`;\n  const solution = `$B=${cVal}$, $${p}A=${cVal}+(${dVal})=${p * A}$에서 $A=${A}$이므로 $x$의 계수는 $${p}B+A=${xCoef}$이다.`;\n  return { stem, choices: [], answer: String(xCoef), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_425":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(1, 5), q = randInt(2, 6);\n                                                    \n  const a = 2, b = -2 * q, c = q * q - p * p, ans = a + b + c;\n  const stem = `상수 $a$, $b$, $c$에 대하여 $(x+${p})(x-${p})+(x-${q})^{2}=ax^{2}+bx+c$일 때, $a+b+c$의 값을 구하시오.`;\n  const solution = `전개하면 $2x^{2}-${2 * q}x+(${c})$이므로 $a+b+c=2-(${2 * q})+(${c})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_426":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 5), r = randInt(2, 5), s = randInt(2, 5);\n  const ans = (p - q) * (r + s);\n  const stem = `$(${p}x-${q}y)(${r}x+${s}y)=ax^{2}+bxy+cy^{2}$일 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오.`;\n  const solution = `$x=1$, $y=1$을 대입하면 $a+b+c=(${p}-${q})(${r}+${s})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_427":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(3, 7), q = randInt(2, 5), r = randInt(2, 5), c = randInt(1, 4);\n                                       \n                                         \n                                                         \n  const A = 2 * p, B = q * q, C = c, D = -r * c;\n  const mid = C - r;\n  const ms = mid === 0 ? '' : (mid === 1 ? '+x' : (mid === -1 ? '-x' : (mid > 0 ? `+${mid}x` : `${mid}x`)));\n  const ans = A + B + C + D;\n  const stem = `다음은 곱셈 공식을 이용하여 식을 전개한 것이다. 상수 $A$, $B$, $C$, $D$에 대하여 $A+B+C+D$의 값을 구하시오.\\n$(x-${p})^{2}=x^{2}-Ax+${p * p}$, $(3y+${q})^{2}=9y^{2}+${6 * q}y+B$, $(x-${r})(x+C)=x^{2}${ms}+D$`;\n  const solution = `$A=${A}$, $B=${B}$, $C=${C}$, $D=${D}$이므로 $A+B+C+D=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_428":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(3, 6);\n  const corr = `$(-${a}x+y)^{2}=${a * a}x^{2}+\\\\square xy+y^{2}$`;       \n  const d1 = `$(a-2b)(a-6b)=a^{2}+\\\\square ab+12b^{2}$`;      \n  const d2 = `$(-3x-2y)^{2}=9x^{2}+\\\\square xy+4y^{2}$`;      \n  const d3 = `$(2a-3b)(-2a-3b)=-4a^{2}+\\\\square b^{2}$`;     \n  const d4 = `$(2x+y)(-x+3y)=-2x^{2}+\\\\square xy+3y^{2}$`;     \n                              \n  const k = randInt(5, 8);\n  const c0 = `$(-${k}x+y)^{2}=${k * k}x^{2}+\\\\square xy+y^{2}$`;\n  const { choices, answer } = makeChoices(c0, [d1, d2, d3, d4]);\n  const solution = `각 식의 $\\\\square$ 안에 들어갈 수는 $-${2 * k}$, $-8$, $12$, $9$, $5$(순서 무관) 중 가장 작은 것은 $-${2 * k}$이다.`;\n  return { stem: \"다음 중 $\\\\square$ 안에 들어갈 수가 가장 작은 것을 고르시오.\", choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_429":"return (function() {\n  const _l_res = (function() {\n  const base = pick([60, 70, 80, 90]), d = randInt(2, 6);\n  const corr = `$(a+b)(a-b)=a^{2}-b^{2}$`;\n  const stem = `$${base + d}\\\\times ${base - d}$을 곱셈 공식을 이용하여 계산할 때, 다음 중 가장 편리한 곱셈 공식을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$(a+b)^{2}=a^{2}+2ab+b^{2}$`,\n    `$(a-b)^{2}=a^{2}-2ab+b^{2}$`,\n    `$(x+a)(x+b)=x^{2}+(a+b)x+ab$`,\n    `$(ax+b)(cx+d)=acx^{2}+(ad+bc)x+bd$`\n  ]);\n  const solution = `$${base + d}\\\\times ${base - d}=(${base}+${d})(${base}-${d})$이므로 $(a+b)(a-b)=a^{2}-b^{2}$이 가장 편리하다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_430":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 5), r = randInt(2, 5), s = randInt(2, 5);\n  const a = p * r, b = p * s, ansVal = b - a;\n  const stem = `$(${p}x+${q})(${r}y+${s})$를 전개한 식에서 $xy$의 계수를 $a$, $x$의 계수를 $b$라 할 때, $b-a$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${-ansVal}$`, `$${a + b}$`, `$${q * r - a}$`, `$${ansVal + 2}$`\n  ]);\n  const solution = `$a=${a}$, $b=${b}$이므로 $b-a=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_431":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-4, -3, -2, 2, 3, 4]), p = randInt(2, 4), q = randInt(2, 5);\n                                                 \n  const xy = -q * a + 2 * p;\n  const stem = `$(ax+${p}y)(2x-${q}y+1)$을 전개하여 간단히 하였을 때, $xy$의 계수가 $${xy}$이다. 이때 상수 $a$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${a}$`, [\n    `$${a - 1}$`, `$${a + 1}$`, `$${-a}$`, `$${a + 2}$`\n  ]);\n  const solution = `$xy$의 계수는 $-${q}a+${2 * p}=${xy}$이므로 $a=${a}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_432":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4), b = randInt(3, 6), c = randInt(2, 5);\n  const corr = `$(-${a}x+${b})(x-${c})=-${a}x^{2}+${a * c + b}x-${b * c}$`;\n  const stem = `다음 중 옳은 것을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$(x-${b})^{2}=x^{2}-${b * b}$`,\n    `$(-x+${c})(-x-${c})=-x^{2}-${c * c}$`,\n    `$(x+${b}y)(x-${a}y)=x^{2}-${a}xy-${a * b}y^{2}$`,\n    `$(${c}x-${b})(x-1)=${c}x^{2}+${b + c}x+${b}$`\n  ]);\n  const solution = `$(-${a}x+${b})(x-${c})=-${a}x^{2}+(${a * c}+${b})x-${b * c}$이 옳다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_433":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(1, 4), q = randInt(p + 2, 8);\n                                                                           \n  const a = q - p, b = -p * q, ans = a + b;\n  const stem = `다음 그림은 한 변의 길이가 $x$인 정사각형을 가로의 길이는 $${p}$만큼 줄이고, 세로의 길이는 $${q}$만큼 늘인 것이다. 색칠한 직사각형의 넓이를 $x^{2}+ax+b$로 나타낼 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  let body = `<rect x=\"40\" y=\"25\" width=\"100\" height=\"100\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/>`;\n  body += `<rect x=\"40\" y=\"25\" width=\"75\" height=\"135\" fill=\"#cbd5e1\" fill-opacity=\"0.7\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.text(90, 15, `x`, { fs: 12, italic: true });\n  body += PT.text(128, 15, `${p}`, { fs: 12 });\n  body += PT.text(24, 75, `x`, { fs: 12, italic: true });\n  body += PT.text(24, 142, `${q}`, { fs: 12 });\n  const figure = PT.svg(180, 175, body);\n  const solution = `넓이는 $(x-${p})(x+${q})=x^{2}+${a}x${b}$이므로 $a+b=${a}+(${b})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_434":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 4), A = -randInt(2, 5), B = randInt(2, 5);\n  const y2 = q * B, xy = p * B + q * A, x2 = p * A;\n  const stem = `$(${p}x+${q}y)(Ax+By)$를 전개하여 간단히 하였을 때, $y^{2}$의 계수는 $${y2}$이고, $xy$의 계수는 $${xy}$이다. 이때 $x^{2}$의 계수를 구하시오.`;\n  const solution = `$${q}B=${y2}$에서 $B=${B}$, $${p}B+${q}A=${xy}$에서 $A=${A}$이므로 $x^{2}$의 계수는 $${p}A=${x2}$이다.`;\n  return { stem, choices: [], answer: String(x2), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_435":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 5);\n                                                                           \n  const a = -1, b = -2 * p + q - 2, c = p * p - q + 1, ans = a - b - c;\n  const stem = `$(x-${p})^{2}+(2x+${q})(x-1)-(-2x-1)(-2x+1)=ax^{2}+bx+c$일 때, $a-b-c$의 값을 구하시오.`;\n  const solution = `좌변을 전개하면 $-x^{2}+(${b})x+(${c})$이므로 $a-b-c=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_436":"return (function() {\n  const _l_res = (function() {\n  const k = pick([1, 2]);\n  const corr = k === 1 ? `$(a+b)^{2}=a^{2}+2ab+b^{2}$` : `$(a-b)^{2}=a^{2}-2ab+b^{2}$`;\n  const stem = `다음 그림을 이용하여 증명할 수 있는 곱셈 공식을 고르시오.`;\n  let body = `<rect x=\"35\" y=\"25\" width=\"120\" height=\"120\" fill=\"#f8fafc\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.line(115, 25, 115, 145, { sw: 1.1 });\n  body += PT.line(35, 105, 155, 105, { sw: 1.1 });\n  if (k === 1) {\n    body += PT.text(75, 15, `a`, { fs: 12, italic: true });\n    body += PT.text(135, 15, `b`, { fs: 12, italic: true });\n    body += PT.text(22, 65, `a`, { fs: 12, italic: true });\n    body += PT.text(22, 125, `b`, { fs: 12, italic: true });\n    body += PT.text(75, 65, `a²`, { fs: 12 });\n    body += PT.text(135, 65, `ab`, { fs: 12 });\n    body += PT.text(75, 125, `ab`, { fs: 12 });\n    body += PT.text(135, 125, `b²`, { fs: 12 });\n  } else {\n    body += `<rect x=\"35\" y=\"25\" width=\"80\" height=\"80\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n    body += PT.text(95, 15, `a`, { fs: 12, italic: true });\n    body += PT.text(135, 158, `b`, { fs: 12, italic: true });\n    body += PT.text(22, 85, `a`, { fs: 12, italic: true });\n    body += PT.text(168, 125, `b`, { fs: 12, italic: true });\n  }\n  const figure = PT.svg(195, 175, body);\n  const { choices, answer } = makeChoices(corr, [\n    k === 1 ? `$(a-b)^{2}=a^{2}-2ab+b^{2}$` : `$(a+b)^{2}=a^{2}+2ab+b^{2}$`,\n    `$(a+b)(a-b)=a^{2}-b^{2}$`,\n    `$(x+a)(x+b)=x^{2}+(a+b)x+ab$`,\n    `$(ax+b)(cx+d)=acx^{2}+(ad+bc)x+bd$`\n  ]);\n  const solution = `정사각형의 넓이를 분할하여 합하면 ${corr}을 유도할 수 있다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_437":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const c1 = `$(x+${k})^{2}$`;      \n  const c2 = `$(x-1)(x+${2 * k + 1})$`;      \n  const c3 = `$(2x+2)(x+${k - 1})$`;      \n  const c4 = `$(x+${2 * k - 1})(x+1)$`;      \n  const wrong = `$(x+${k + 1})(2x-1)$`;        \n  const { choices, answer } = makeChoices(wrong, [c1, c2, c3, c4]);\n  const solution = `나머지 넷의 $x$의 계수는 모두 $${2 * k}$이고, $(x+${k + 1})(2x-1)$의 $x$의 계수는 $${2 * k + 1}$이다.`;\n  return { stem: \"다음 중 전개하였을 때, $x$의 계수가 나머지 넷과 다른 것을 고르시오.\", choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_438":"return (function() {\n  const _l_res = (function() {\n  const base = pick([200, 300, 400, 500]), p = randInt(2, 5), q = randInt(p + 1, 9);\n  const n1 = base + p, n2 = base + q, prod = n1 * n2;\n  const ans = base + base + (p + q);\n  const stem = `다음은 $${n1}\\\\times ${n2}$을 곱셈 공식을 이용하여 계산하는 과정이다. $\\\\square$ 안에 들어갈 수의 합을 구하시오.\\n$${n1}\\\\times ${n2}=(\\\\square+${p})(\\\\square+${q})=${base}^{2}+\\\\square\\\\times ${base}+${p * q}=${prod}$`;\n  const solution = `세 $\\\\square$ 안에 들어갈 수는 차례로 $${base}$, $${base}$, $${p + q}$이므로 합은 $${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_439":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), b = -randInt(3, 8);\n  const c = p * b, a = p + b, ansVal = a + b;\n  const stem = `$x^{2}+ax${c}=(x+${p})(x+b)$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal + 1}$`, `$${b}$`, `$${a}$`, `$${-ansVal}$`\n  ]);\n  const solution = `$${p}b=${c}$에서 $b=${b}$, $a=${p}+(${b})=${a}$이므로 $a+b=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_440":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 5), rad = m * m - 1;\n                                                                                                                   \n                                                                                                     \n  const cands = [\n    { r: 3, k: 1, s: 4 },                                               \n    { r: 5, k: 2, s: 18 },                          \n    { r: 6, k: 2, s: 10 },                          \n    { r: 7, k: 2, s: 6 }                                                  \n  ];\n  const c = pick(cands.slice(0, 3));\n  const ans = c.s * c.s;\n  const stem = `$x=\\\\dfrac{\\\\sqrt{${c.r}}+${c.k}}{\\\\sqrt{${c.r}}-${c.k}}$, $y=\\\\dfrac{\\\\sqrt{${c.r}}-${c.k}}{\\\\sqrt{${c.r}}+${c.k}}$일 때, $x^{2}+2xy+y^{2}$의 값을 구하시오.`;\n  const solution = `$x+y=${c.s}$이므로 $x^{2}+2xy+y^{2}=(x+y)^{2}=${c.s}^{2}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_441":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 5), r = randInt(2, 5), s = randInt(2, 6);\n                                                                                   \n  const a = q - p, b = -q, ansVal = a - b;\n  const stem = `$(x-y)(${p}x+${q}y-${s})$를 전개한 식에서 $xy$의 계수를 $a$, $y^{2}$의 계수를 $b$라고 할 때, $a-b$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${a + b}$`, `$${-ansVal}$`, `$${a}$`, `$${ansVal + 2}$`\n  ]);\n  const solution = `전개식에서 $a=${q}-${p}=${a}$, $b=-${q}$이므로 $a-b=${a}-(${b})=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_442":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(1, 4), r = randInt(2, 4);\n                                                                 \n  const a = p * p - r * r, b = q * q + 1, ans = a + b;\n  const qs = q === 1 ? 'y' : `${q}y`;\n  const stem = `$(${p}x+${qs})^{2}-(${r}x+y)(${r}x-y)$를 계산할 때, $x^{2}$의 계수를 $a$, $y^{2}$의 계수를 $b$라고 하자. 이때 $a+b$의 값을 구하시오.`;\n  const solution = `전개하면 $(${p * p}-${r * r})x^{2}+${2 * p * q}xy+(${q * q}+1)y^{2}$이므로 $a=${a}$, $b=${b}$, $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_443":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(3, 8), q = randInt(1, p - 2);\n  const wrong = `$(y+${p})(y-${q})=y^{2}-${p - q}y-${p * q}$`;\n  const { choices, answer } = makeChoices(wrong, [\n    `$(2a+1)^{2}=4a^{2}+4a+1$`,\n    `$(3x-2)^{2}=9x^{2}-12x+4$`,\n    `$(x+4)(x-4)=x^{2}-16$`,\n    `$(2a-1)(3a+1)=6a^{2}-a-1$`\n  ]);\n  const solution = `$(y+${p})(y-${q})=y^{2}+${p - q}y-${p * q}$이므로 부호가 옳지 않다.`;\n  return { stem: \"다음 중 옳지 않은 것을 고르시오.\", choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_444":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(3, 6), q = randInt(3, 6), r = randInt(2, 4), s = randInt(4, 8), wPath = pick([1, 2]);\n                                     \n  const q2 = q - wPath, s2 = s - wPath;\n  const a = p * r, b = p * s2 + q2 * r, c = q2 * s2, ans = a + b + c;\n  const stem = `다음 그림과 같이 가로의 길이가 $(${p}x+${q})\\\\,\\\\mathrm{m}$, 세로의 길이가 $(${r}x+${s})\\\\,\\\\mathrm{m}$인 직사각형 모양의 공원에 폭이 $${wPath}\\\\,\\\\mathrm{m}$로 일정한 산책로를 만들었다. 산책로를 제외한 공원의 넓이가 $(ax^{2}+bx+c)\\\\,\\\\mathrm{m}^{2}$일 때, $a+b+c$의 값을 구하시오. (단, $a, b, c$는 상수이다.)`;\n  let body = `<rect x=\"35\" y=\"20\" width=\"170\" height=\"105\" fill=\"#bbf7d0\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += `<rect x=\"35\" y=\"65\" width=\"170\" height=\"16\" fill=\"#ffffff\" stroke=\"#111\" stroke-width=\"1\"/>`;\n  body += `<rect x=\"110\" y=\"20\" width=\"16\" height=\"105\" fill=\"#ffffff\" stroke=\"#111\" stroke-width=\"1\"/>`;\n  body += PT.text(120, 140, `(${p}x+${q}) m`, { fs: 12 });\n  body += PT.text(228, 72, `(${r}x+${s}) m`, { fs: 12 });\n  body += PT.text(118, 11, `${wPath} m`, { fs: 11 });\n  body += PT.text(20, 73, `${wPath} m`, { fs: 11 });\n  const figure = PT.svg(260, 160, body);\n  const solution = `산책로를 제외한 넓이는 $(${p}x+${q2})(${r}x+${s2})=${a}x^{2}+${b}x+${c}$이므로 $a+b+c=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_445":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(1, 4), q = randInt(2, 6);\n                                                                              \n  const d = q - p;\n  const ds = d === 0 ? '' : (d > 0 ? `+${d}` : `${d}`);\n  const corr = `$-2x${ds}$`;\n  const stem = `$-${p}<x<${q}$일 때, $\\\\sqrt{x^{2}-${2 * q}x+${q * q}}-\\\\sqrt{x^{2}+${2 * p}x+${p * p}}$를 간단히 한 것을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$2x${-d >= 0 ? '+' + (-d) : -d}$`, `$-${p + q}$`, `$${p + q}$`, `$2x+${p + q}$`\n  ]);\n  const solution = `$x-${q}<0$, $x+${p}>0$이므로 $(${q}-x)-(x+${p})=-2x${ds}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_446":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2015, 2035);\n  const stem = `$${a - 1}\\\\times ${a + 1}+1$이 어떤 자연수 $a$의 제곱일 때, $a$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${a}$`, [\n    `$${a - 2}$`, `$${a - 1}$`, `$${a + 1}$`, `$${a + 2}$`\n  ]);\n  const solution = `$(${a}-1)(${a}+1)+1=${a}^{2}$이므로 $a=${a}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_447":"return (function() {\n  const _l_res = (function() {\n  const d = randInt(3, 9), b = randInt(6, 15);\n  const a = b + d;\n  const perimSum = 4 * (a + b), areaDiff = a * a - b * b;\n  const stem = `다음 그림과 같이 한 변의 길이가 각각 $a$와 $b$인 두 정사각형이 있다. 두 정사각형의 둘레의 길이의 합이 $${perimSum}$이고 넓이의 차가 $${areaDiff}$일 때, $a-b$의 값을 구하시오. (단, $a>b$)`;\n  let body = `<rect x=\"30\" y=\"25\" width=\"90\" height=\"90\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += `<rect x=\"145\" y=\"55\" width=\"60\" height=\"60\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.text(75, 130, `a`, { fs: 13, italic: true });\n  body += PT.text(175, 130, `b`, { fs: 13, italic: true });\n  const figure = PT.svg(235, 150, body);\n  const solution = `$4(a+b)=${perimSum}$에서 $a+b=${a + b}$이고, $a^{2}-b^{2}=(a+b)(a-b)=${areaDiff}$이므로 $a-b=${d}$이다.`;\n  return { stem, choices: [], answer: String(d), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_448":"return (function() {\n  const _l_res = (function() {\n  const k = pick([8, 16]);\n  const a = k, b = 1, ans = a + b;\n  const expr = k === 8 ? `(x^{4}+1)(x^{2}+1)(x+1)(x-1)` : `(x^{8}+1)(x^{4}+1)(x^{2}+1)(x+1)(x-1)`;\n  const stem = `$${expr}=x^{a}-b$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  const solution = `합차 공식을 차례로 적용하면 $x^{${k}}-1$이므로 $a=${k}$, $b=1$, $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_449":"return (function() {\n  const _l_res = (function() {\n  const cands = [\n    { a: 6, b: 2, d: 4 },\n    { a: 7, b: 3, d: 4 },\n    { a: 10, b: 6, d: 4 },\n    { a: 5, b: 2, d: 3 }\n  ];\n  const c = pick(cands);\n  const corr = `$\\\\dfrac{${c.d}}{\\\\sqrt{${c.a}}-\\\\sqrt{${c.b}}}=\\\\sqrt{${c.a}}+\\\\sqrt{${c.b}}$`;\n  const stem = `다음 중 분모를 유리화한 것으로 옳은 것을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$\\\\dfrac{2}{\\\\sqrt{3}}=\\\\dfrac{2}{3}$`,\n    `$\\\\dfrac{1}{\\\\sqrt{5}-2}=-\\\\sqrt{5}+2$`,\n    `$\\\\dfrac{1}{\\\\sqrt{6}+\\\\sqrt{2}}=\\\\sqrt{6}-\\\\sqrt{2}$`,\n    `$\\\\dfrac{2-\\\\sqrt{3}}{2+\\\\sqrt{3}}=7-\\\\sqrt{3}$`\n  ]);\n  const solution = `$\\\\dfrac{${c.d}(\\\\sqrt{${c.a}}+\\\\sqrt{${c.b}})}{${c.a}-${c.b}}=\\\\sqrt{${c.a}}+\\\\sqrt{${c.b}}$이 옳다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_450":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const c1 = `$(x+${k})^{2}$`;      \n  const c2 = `$(x+${3 * k})(x-${k})$`;      \n  const c3 = `$(2x-${k})(2x+${2 * k})$`;      \n  const c4 = `$(x+1)(2x+${2 * k - 2})$`;      \n  const wrong = `$(x-${2 * k + 1})(x+1)$`;       \n  const { choices, answer } = makeChoices(wrong, [c1, c2, c3, c4]);\n  const solution = `나머지 넷의 $x$의 계수는 모두 $${2 * k}$이고, $(x-${2 * k + 1})(x+1)$의 $x$의 계수는 $-${2 * k}$이다.`;\n  return { stem: \"다음 중에서 전개한 식의 $x$의 계수가 나머지 넷과 다른 하나를 고르시오.\", choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_451":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5);\n  const corr = `$(-x+${a}y)(-x-${a}y)=x^{2}-${a * a}y^{2}$`;\n  const stem = `다음 중 식을 바르게 전개한 것을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$(-x+${a}y)^{2}=x^{2}+${2 * a}xy+${a * a}y^{2}$`,\n    `$(x-${a})(${a}-x)=x^{2}-${a * a}$`,\n    `$\\\\left(3x-\\\\dfrac{1}{3}\\\\right)^{2}=9x^{2}-x+\\\\dfrac{1}{9}$`,\n    `$(3x+1)(2x-3)=6x^{2}-5x-3$`\n  ]);\n  const solution = `$(-x+${a}y)(-x-${a}y)=(-x)^{2}-(${a}y)^{2}=x^{2}-${a * a}y^{2}$이 옳다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_452":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(2, 5), a = randInt(2, 5);\n                                                \n  const r = randInt(3, 6);\n  const b = p * r - a * q, c = a * r, ans = a - b;\n  const bs = b >= 0 ? `+${b}x` : `${b}x`;\n  const stem = `$(${p}x-a)(${q}x+${r})$을 전개한 식이 $${p * q}x^{2}${bs}-${c}$일 때, $a-b$의 값을 구하시오. (단, $a, b$는 상수)`;\n  const solution = `$-${r}a=-${c}$에서 $a=${a}$, $b=${p}\\\\times ${r}-${a}\\\\times ${q}=${b}$이므로 $a-b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_453":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(4, 7), q = randInt(2, 4), r = randInt(1, 3), s = randInt(1, 3);\n                                                       \n  const A = p * q, B = p * s + q * r, C = r * s;\n  const rs = r === 1 ? 'b' : `${r}b`, ss = s === 1 ? 'b' : `${s}b`;\n  const corr = `$${A}a^{2}-${B}ab+${C}b^{2}$`;\n  const stem = `다음 그림과 같이 가로와 세로의 길이가 각각 $${p}a$, $${q}a$인 직사각형을 네 개의 작은 직사각형으로 나누었을 때, 어두운 부분의 넓이를 고르시오.`;\n  let body = `<rect x=\"35\" y=\"25\" width=\"150\" height=\"90\" fill=\"#ffffff\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<rect x=\"35\" y=\"25\" width=\"110\" height=\"62\" fill=\"#94a3b8\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.line(145, 25, 145, 115, { sw: 1 });\n  body += PT.line(35, 87, 185, 87, { sw: 1 });\n  body += PT.text(110, 15, `${p}a`, { fs: 12 });\n  body += PT.text(165, 128, rs, { fs: 12 });\n  body += PT.text(20, 70, `${q}a`, { fs: 12 });\n  body += PT.text(198, 100, ss, { fs: 12 });\n  const figure = PT.svg(220, 145, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$${A}a^{2}-${B}ab+${C - 2}b^{2}$`,\n    `$${A}a^{2}-${B - 2}ab+${C}b^{2}$`,\n    `$${A}a^{2}+${B}ab+${C}b^{2}$`,\n    `$${A}a^{2}-${B}ab$`\n  ]);\n  const solution = `어두운 부분의 넓이는 $(${p}a-${rs})(${q}a-${ss})=${A}a^{2}-${B}ab+${C}b^{2}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_454":"return (function() {\n  const _l_res = (function() {\n  const pairs = [[6, 2], [7, 3], [5, 2], [7, 2]];\n  const [a, b] = pick(pairs);\n  const k = randInt(2, 5);\n                                                                          \n                                                           \n  const ans = 4 * a + (k - 2) * (a - b);\n  const stem = `$x=\\\\sqrt{${a}}+\\\\sqrt{${b}}$, $y=\\\\sqrt{${a}}-\\\\sqrt{${b}}$일 때, $x^{2}+y^{2}+${k}xy$의 값을 구하시오.`;\n  const solution = `$x+y=2\\\\sqrt{${a}}$, $xy=${a - b}$이므로 $x^{2}+y^{2}+${k}xy=(x+y)^{2}+${k - 2}xy=${4 * a}+${(k - 2) * (a - b)}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_455":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(35, 65), b = randInt(5, 12);\n  const ansVal = a - b;\n  const stem = `$\\\\sqrt{${a}^{2}-${2 * b}\\\\times ${a}+${b}^{2}}$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 10}$`, `$${ansVal - 5}$`, `$${ansVal + 5}$`, `$${a + b}$`\n  ]);\n  const solution = `$\\\\sqrt{(${a}-${b})^{2}}=${a}-${b}=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_456":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(1, 4), q = randInt(3, 8);\n                                                                      \n  const ansVal = p + q;\n  const stem = `$-${p}<x<${q}$일 때, $\\\\sqrt{x^{2}-${2 * q}x+${q * q}}+\\\\sqrt{x^{2}+${2 * p}x+${p * p}}$을 간단히 한 것을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$-2x-${ansVal}$`, `$-2x+${ansVal}$`, `$2x-${ansVal}$`, `$2x+${ansVal}$`\n  ]);\n  const solution = `$x-${q}<0$, $x+${p}>0$이므로 $(${q}-x)+(x+${p})=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_457":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 6), q = randInt(p + 1, 8);\n  const s = p + q, prod = p * q;\n  const corr = `$2x-${s}$`;\n  const stem = `$x$의 계수가 $1$인 두 일차식의 곱이 $x^{2}-${s}x+${prod}$일 때, 이 두 일차식의 합을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$2x-${s + 2}$`, `$2x-${s + 1}$`, `$2x-${s - 2}$`, `$2x+${s}$`\n  ]);\n  const solution = `$x^{2}-${s}x+${prod}=(x-${p})(x-${q})$이므로 합은 $(x-${p})+(x-${q})=2x-${s}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_458":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(16, 22);\n                                               \n  const p = randInt(4, 6), q = randInt(3, 5);\n                                         \n  const maxBox = 3 * p + q;\n  const corr = `$(${p}-x)(3x-${q})=-3x^{2}+\\\\square x-${p * q}$`;\n  const { choices, answer } = makeChoices(corr, [\n    `$(4x-y)^{2}=\\\\square x^{2}-8xy+y^{2}$`,\n    `$(-x-5y)^{2}=x^{2}+\\\\square xy+25y^{2}$`,\n    `$(x+12)(x+3)=x^{2}+\\\\square x+36$`,\n    `$(2x+4)(3x-2)=6x^{2}+\\\\square x-8$`\n  ]);\n  const solution = `각 식의 $\\\\square$에 들어갈 수는 $16$, $10$, $15$, $8$, $${maxBox}$(순서 무관) 중 가장 큰 것은 $${maxBox}$이다.`;\n  return { stem: \"다음 중에서 $\\\\square$ 안에 들어갈 수가 가장 큰 것을 고르시오.\", choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_459":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 6);\n  const b = -2 * a, c = 2 * a * a, ans = a - b;\n  const stem = `한 변의 길이가 $2x$인 정사각형에서 가로의 길이를 $a$만큼 늘리고 세로의 길이를 $2a$만큼 줄여서 만든 직사각형의 넓이가 $4x^{2}+bx-${c}$일 때, $a-b$의 값을 구하시오. (단, $a$와 $b$는 수이고 $a>0$이다.)`;\n  const solution = `$(2x+a)(2x-2a)=4x^{2}-2ax-2a^{2}$이므로 $-2a^{2}=-${c}$에서 $a=${a}$, $b=-2a=${b}$이다. 따라서 $a-b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_460":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(6, 10), y = randInt(2, x - 2);\n  const perimSum = 4 * (x + y), areaSum = x * x + y * y;\n  const xy = x * y, ansVal = 16 * xy;\n  const stem = `다음 그림과 같이 한 변의 길이가 각각 $x$와 $y$인 두 정사각형이 있다. 두 정사각형의 둘레의 길이의 합은 $${perimSum}$이고, 넓이의 합은 $${areaSum}$이다. 두 정사각형의 둘레의 길이의 곱을 고르시오.`;\n  let body = `<rect x=\"30\" y=\"25\" width=\"80\" height=\"80\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += `<rect x=\"135\" y=\"55\" width=\"50\" height=\"50\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.text(70, 120, `x`, { fs: 13, italic: true });\n  body += PT.text(160, 120, `y`, { fs: 13, italic: true });\n  const figure = PT.svg(215, 140, body);\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 16}$`, `$${ansVal - 8}$`, `$${ansVal + 16}$`, `$${ansVal + 32}$`\n  ]);\n  const solution = `$x+y=${x + y}$, $x^{2}+y^{2}=${areaSum}$에서 $2xy=${(x + y) * (x + y) - areaSum}$이므로 $xy=${xy}$이다. 따라서 둘레의 곱은 $16xy=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_461":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(3, 6), y = randInt(1, x - 1);\n  const d = x - y, s2 = x * x + y * y, ans = x * x * x * x + y * y * y * y;\n  const stem = `$x-y=${d}$, $x^{2}+y^{2}=${s2}$일 때, $x^{4}+y^{4}$의 값을 구하시오.`;\n  const solution = `$xy=\\\\dfrac{(x^{2}+y^{2})-(x-y)^{2}}{2}=${x * y}$이므로 $x^{4}+y^{4}=(x^{2}+y^{2})^{2}-2x^{2}y^{2}=${s2}^{2}-2(${x * y})^{2}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_462":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4), b = randInt(2, 5), c = randInt(a + 1, a + 3), d = randInt(b + 1, b + 4);\n                                                                             \n  const A2 = a * a, A1 = 2 * a * b, A0 = b * b;\n  const D2 = c * c - a * a, D1 = 2 * (c * d - a * b), D0 = d * d - b * b;\n  const corr = `$${c}x+${d}$`;\n  const stem = `다음 그림과 같이 색과 크기가 다른 정사각형 모양의 두 색종이 $A$, $B$를 겹쳐 놓았다. 색종이 $A$의 넓이는 $${A2}x^{2}+${A1}x+${A0}$이고, 색종이 $B$에서 색종이 $A$와 겹쳐지지 않은 부분의 넓이는 $${D2}x^{2}+${D1}x+${D0}$이다. 색종이 $B$의 한 변의 길이를 고르시오.`;\n  let body = `<rect x=\"35\" y=\"30\" width=\"90\" height=\"90\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<rect x=\"75\" y=\"45\" width=\"70\" height=\"70\" fill=\"#fde68a\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.text(55, 50, `B`, { fs: 12 });\n  body += PT.text(115, 80, `A`, { fs: 12 });\n  const figure = PT.svg(185, 140, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$${c}x+${d - 1}$`, `$${c}x+${d + 1}$`, `$${c - 1}x+${d}$`, `$${c * c}x+${d}$`\n  ]);\n  const solution = `색종이 $B$의 넓이는 두 넓이의 합인 $${c * c}x^{2}+${2 * c * d}x+${d * d}=(${c}x+${d})^{2}$이므로 한 변의 길이는 $${c}x+${d}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_463":"return (function() {\n  const _l_res = (function() {\n  const N = pick([16, 20, 28, 32]);\n  const poss = new Set();\n  for (let i = 1; i <= N; i++) {\n    if (N % i === 0) {\n      poss.add(i - N / i);\n      poss.add(N / i - i);\n    }\n  }\n  const vals = shuffle(Array.from(poss).filter(v => v !== 0)).slice(0, 4);\n  let wrong = 3;\n  while (poss.has(wrong) || vals.includes(wrong)) wrong++;\n  const stem = `$a$와 $b$가 정수일 때, 등식 $x^{2}+mx-${N}=(x+a)(x+b)$를 만족시키는 상수 $m$의 값이 될 수 없는 것을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${wrong}$`, vals.map(v => `$${v}$`));\n  const solution = `$ab=-${N}$인 두 정수 $a$, $b$에 대하여 $m=a+b$가 될 수 없는 값은 $${wrong}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_464":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 6), r = randInt(2, 5);\n                                                                 \n  const A = q, B = r - p, C = q * r, ansVal = A + B + C;\n  const stem = `$(x-${p}y+${q})(x+${r}y)$를 전개한 식에서 $x$의 계수를 $A$, $xy$의 계수를 $B$, $y$의 계수를 $C$라 할 때, $A+B+C$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 4}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${ansVal + 4}$`\n  ]);\n  const solution = `$A=${A}$, $B=${r}-${p}=${B}$, $C=${C}$이므로 $A+B+C=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_465":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(6, 12), b = randInt(2, 5);\n  const ans = a * a - b * b;\n  const stem = `다음 그림과 같이 한 변의 길이가 $${a}$인 정사각형을 대각선을 따라 자른 후 직각을 낀 변의 길이가 $${b}$인 직각이등변삼각형 $2$개를 잘라 내어 새로운 직사각형을 만들었다. 이때 새로 만든 직사각형의 넓이를 구하시오.`;\n  let body = `<rect x=\"30\" y=\"25\" width=\"90\" height=\"90\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.line(30, 115, 120, 25, { sw: 1.2, dash: '4,3' });\n  body += PT.text(75, 128, `${a}`, { fs: 12 });\n  body += PT.text(18, 70, `${a}`, { fs: 12 });\n  body += PT.text(135, 70, `→`, { fs: 16 });\n  body += `<rect x=\"155\" y=\"45\" width=\"95\" height=\"55\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  const figure = PT.svg(270, 145, body);\n  const solution = `새 직사각형의 넓이는 $${a}^{2}-2\\\\times\\\\left(\\\\dfrac{1}{2}\\\\times ${b}^{2}\\\\right)=${a}^{2}-${b}^{2}=(${a}+${b})(${a}-${b})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_466":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(1, 3), r = randInt(2, 4), s = randInt(2, 5);\n                                                                                   \n  const ans = (p - q) * (p - q) - (r * r - s * s);\n  const qs = q === 1 ? 'y' : `${q}y`;\n  const stem = `다항식 $(${p}x-${qs})^{2}-(${r}x+${s}y)(${r}x-${s}y)$를 계산하면 $ax^{2}+bxy+cy^{2}$일 때, $a+b+c$의 값을 구하시오. (단, $a, b, c$는 상수이다.)`;\n  const solution = `$x=1$, $y=1$을 대입하면 $a+b+c=(${p}-${q})^{2}-(${r * r}-${s * s})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_467":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(2, 5);\n                                                            \n                                                       \n                                                                     \n  const a = -p;\n  const stem = `$\\\\left(${p}x+\\\\dfrac{1}{2}a\\\\right)\\\\left(x+\\\\dfrac{1}{4}\\\\right)$의 전개식에서 $x$의 계수가 상수항의 $2$배일 때, 상수 $a$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${a}$`, [\n    `$${-a}$`, `$${a + 1}$`, `$${a - 1}$`, `$${2 * p}$`\n  ]);\n  const solution = `$\\\\dfrac{${p}}{4}+\\\\dfrac{a}{2}=2\\\\cdot\\\\dfrac{a}{8}$이므로 $\\\\dfrac{a}{4}=-\\\\dfrac{${p}}{4}$에서 $a=${a}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_468":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(1, 3), r = randInt(1, 3), s = randInt(1, 3);\n                                                                                          \n  const v1 = 2 + p, v2 = 3 - q, v3 = 1 - r;\n  const ans = 2 * (v1 * v2 + v2 * v3 + v3 * v1);\n  const stem = `다음 그림과 같은 직육면체의 겉넓이를 $ax^{2}+bx+c$라 할 때, $a+b+c$의 값을 구하시오. (단, $a, b, c$는 상수이다.)`;\n  let body = `<rect x=\"40\" y=\"55\" width=\"110\" height=\"75\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<polygon points=\"40,55 75,30 185,30 150,55\" fill=\"#f1f5f9\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<polygon points=\"150,55 185,30 185,105 150,130\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.text(95, 145, `2x+${p}`, { fs: 12 });\n  body += PT.text(178, 122, `3x-${q}`, { fs: 12 });\n  body += PT.text(22, 92, `x-${r}`, { fs: 12 });\n  const figure = PT.svg(220, 165, body);\n  const solution = `겉넓이 식에 $x=1$을 대입하면 $a+b+c=2(${v1}\\\\cdot ${v2}+${v2}\\\\cdot ${v3}+${v3}\\\\cdot ${v1})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_469":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(3, 6), q = randInt(2, 4), wPath = pick([1, 2]);\n                                                \n  const A = p * q, B = wPath * (p + q), C = wPath * wPath;\n  const corr = `$(${A}a^{2}-${B}a+${C})\\\\,\\\\mathrm{m}^{2}$`;\n  const stem = `다음 그림과 같이 가로의 길이가 $${p}a\\\\,\\\\mathrm{m}$, 세로의 길이가 $${q}a\\\\,\\\\mathrm{m}$인 직사각형 모양의 화단 안에 폭이 $${wPath}\\\\,\\\\mathrm{m}$인 길을 만들었다. 길을 제외한 화단의 넓이를 고르시오.`;\n  let body = `<rect x=\"35\" y=\"20\" width=\"160\" height=\"95\" fill=\"#bbf7d0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<rect x=\"35\" y=\"60\" width=\"160\" height=\"16\" fill=\"#ffffff\" stroke=\"#111\" stroke-width=\"1\"/>`;\n  body += `<rect x=\"105\" y=\"20\" width=\"16\" height=\"95\" fill=\"#ffffff\" stroke=\"#111\" stroke-width=\"1\"/>`;\n  body += PT.text(115, 130, `${p}a m`, { fs: 12 });\n  body += PT.text(215, 68, `${q}a m`, { fs: 12 });\n  body += PT.text(113, 11, `${wPath} m`, { fs: 11 });\n  const figure = PT.svg(245, 145, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$(${A}a^{2}+${B}a+${C})\\\\,\\\\mathrm{m}^{2}$`,\n    `$(${A}a^{2}-${B}a-${C})\\\\,\\\\mathrm{m}^{2}$`,\n    `$(${A - 2}a^{2}+${B - 2}a+${C + 4})\\\\,\\\\mathrm{m}^{2}$`,\n    `$(${A - 2}a^{2}-${B - 2}a+${C + 4})\\\\,\\\\mathrm{m}^{2}$`\n  ]);\n  const solution = `길을 제외한 넓이는 $(${p}a-${wPath})(${q}a-${wPath})=${A}a^{2}-${B}a+${C}\\\\,\\\\mathrm{m}^{2}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_470":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(2005, 2025), d = randInt(2, 5);\n  const stem = `$${n - d}\\\\times ${n + d}+${d * d}$는 어떤 자연수를 제곱한 수와 같을 때, 이 자연수를 구하시오.`;\n  const solution = `$(${n}-${d})(${n}+${d})+${d}^{2}=${n}^{2}$이므로 구하는 자연수는 $${n}$이다.`;\n  return { stem, choices: [], answer: String(n), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_471":"return (function() {\n  const _l_res = (function() {\n  const cands = [\n    { r: 3, k: 1, s: 4 },                                                    \n    { r: 6, k: 2, s: 10 },      \n    { r: 5, k: 2, s: 18 }        \n  ];\n  const c = pick(cands);\n  const ansVal = c.s * c.s - 2;\n  const stem = `$x=\\\\dfrac{\\\\sqrt{${c.r}}-${c.k}}{\\\\sqrt{${c.r}}+${c.k}}$, $y=\\\\dfrac{\\\\sqrt{${c.r}}+${c.k}}{\\\\sqrt{${c.r}}-${c.k}}$일 때, $\\\\dfrac{y}{x}+\\\\dfrac{x}{y}$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${ansVal + 4}$`, `$${c.s * c.s}$`\n  ]);\n  const solution = `$xy=1$, $x+y=${c.s}$이므로 $\\\\dfrac{y}{x}+\\\\dfrac{x}{y}=\\\\dfrac{x^{2}+y^{2}}{xy}=(x+y)^{2}-2xy=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_472":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 5), rad = m * m - 1;\n                                           \n  const ans = 4 * rad;\n  const stem = `$x=\\\\dfrac{1}{${m}-\\\\sqrt{${rad}}}$, $y=\\\\dfrac{1}{${m}+\\\\sqrt{${rad}}}$일 때, $x^{2}-2xy+y^{2}$의 값을 구하시오.`;\n  const solution = `$x=${m}+\\\\sqrt{${rad}}$, $y=${m}-\\\\sqrt{${rad}}$이므로 $x^{2}-2xy+y^{2}=(x-y)^{2}=(2\\\\sqrt{${rad}})^{2}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_473":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 6);\n                                                                                                                                                                                                                                                           \n                                                                                          \n  const ans = p + q + p * q;\n  const stem = `다음 그림과 같은 직사각형에서 색칠한 부분의 넓이가 $ab+pa+qb+r$일 때, $p+q+r$의 값을 구하시오. (단, $p, q, r$는 상수이다.)`;\n  let body = `<rect x=\"35\" y=\"25\" width=\"150\" height=\"100\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.line(135, 25, 135, 125, { sw: 1 });\n  body += PT.line(35, 85, 185, 85, { sw: 1 });\n  body += PT.text(85, 15, `a`, { fs: 12, italic: true });\n  body += PT.text(160, 15, `${p}`, { fs: 12 });\n  body += PT.text(22, 55, `b`, { fs: 12, italic: true });\n  body += PT.text(22, 105, `${q}`, { fs: 12 });\n  const figure = PT.svg(215, 145, body);\n  const solution = `직사각형의 넓이는 $(a+${p})(b+${q})=ab+${q}a+${p}b+${p * q}$이므로 $p+q+r=${q}+${p}+${p * q}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_474":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(2, 5), r = randInt(1, 3);\n                                                              \n  const a = 1 - q * q, b = r * r - p * p, ans = a + b;\n  const rs = r === 1 ? 'y' : `${r}y`;\n  const stem = `$(x+${p}y)(x-${p}y)-(${q}x-${rs})(${q}x+${rs})$를 전개하면 $ax^{2}+by^{2}$일 때, $a+b$의 값을 구하시오. (단, $a, b$는 상수이다.)`;\n  const solution = `$(x^{2}-${p * p}y^{2})-(${q * q}x^{2}-${r * r}y^{2})=${a}x^{2}+(${b})y^{2}$이므로 $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_475":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 5);\n  const wrong = `$(${p}x-${q})^{2}=${p * p}x^{2}-${p * q}x+${q * q}$`;\n  const { choices, answer } = makeChoices(wrong, [\n    `$(a+5)^{2}=a^{2}+10a+25$`,\n    `$(2a+7b)(2a-7b)=4a^{2}-49b^{2}$`,\n    `$(2x+1)(x-3)=2x^{2}-5x-3$`,\n    `$\\\\left(x-\\\\dfrac{1}{2}\\\\right)\\\\left(x+\\\\dfrac{1}{4}\\\\right)=x^{2}-\\\\dfrac{1}{4}x-\\\\dfrac{1}{8}$`\n  ]);\n  const solution = `$(${p}x-${q})^{2}=${p * p}x^{2}-${2 * p * q}x+${q * q}$이므로 $x$의 계수가 틀렸다.`;\n  return { stem: \"다음 식 중에서 바르게 전개되지 않은 것을 고르시오.\", choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_476":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), a = randInt(2, 5), b = randInt(2, 5), q = randInt(2, 4);\n                                                                                   \n  const c = a * b - p * q, ans = a + b + c;\n  const cs = c >= 0 ? `-${c}x` : `+${-c}x`;\n  const stem = `$(${p}x-a)(bx+${q})$를 전개한 식이 $${p * b}x^{2}${cs}-${a * q}$일 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오.`;\n  const solution = `$${p}b=${p * b}$에서 $b=${b}$, $-${q}a=-${a * q}$에서 $a=${a}$, $c=${a}\\\\times ${b}-${p}\\\\times ${q}=${c}$이므로 $a+b+c=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_477":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 4), k = randInt(2, 5), r = pick([2, 3, 5]);\n                                                                                            \n  const m = randInt(1, 3), pp = q * m, a = m * k;\n  const A = pp * a - q * k * r;\n  const stem = `$a$가 유리수이고 $A=(${pp}+${q}\\\\sqrt{${r}})(a-${k}\\\\sqrt{${r}})$이 유리수일 때, $A$의 값을 구하시오.`;\n  const solution = `무리수 부분이 $0$이어야 하므로 $(-${pp * k}+${q}a)\\\\sqrt{${r}}=0$에서 $a=${a}$이다. 따라서 $A=${pp * a}-${q * k * r}=${A}$이다.`;\n  return { stem, choices: [], answer: String(A), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_478":"return (function() {\n  const _l_res = (function() {\n  const cands = [\n    { c: 4, r: 3, k: 7 },                                                                      \n    { c: 2, r: 3, k: 3 },                                                                                 \n    { c: 2, r: 2, k: 3 },                                    \n    { c: 3, r: 2, k: 4 }                                           \n  ];\n  const s = pick([\n    { c: 4, r: 3, k: 7 },                                     \n    { c: 2, r: 2, k: 3 },                                   \n    { c: 5, r: 2, k: 7 }                                                                             \n  ]);\n  const den = s.c * s.c * s.r - s.k * s.k;           \n  const a = s.k / den, b = -s.c / den;\n  const ansVal = a + b;\n  const stem = `$a$, $b$가 유리수이고 $-\\\\dfrac{1}{${s.c}\\\\sqrt{${s.r}}+${s.k}}=a+b\\\\sqrt{${s.r}}$일 때, $a+b$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${-ansVal}$`, `$${a - b}$`, `$${b - a}$`, `$${ansVal + 4}$`\n  ]);\n  const solution = `분모를 유리화하면 $a=${a}$, $b=${b}$이므로 $a+b=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_479":"return (function() {\n  const _l_res = (function() {\n                                                         \n                                                                                                   \n  const s = pick([\n    { a: 2, b: 1, c: 2 },                                         \n    { a: 1, b: 2, c: 2 }                                         \n  ]);\n  const n2 = s.a, n1 = s.a * s.c + s.b, n0 = s.b * s.c;\n  const px = 2 * (s.a + 1), pc = 2 * (s.b + s.c);\n  const corr = `$${px}x+${pc}$`;\n  const stem = `다음 그림과 같이 넓이가 $x^{2}$, $x$, $1$인 대수 막대 $9$개를 빈틈없이 겹치지 않게 이어 붙여 하나의 직사각형을 만들려고 한다. 이 직사각형의 둘레의 길이를 고르시오.`;\n  let body = PT.text(15, 25, `x²: ${n2}개, x: ${n1}개, 1: ${n0}개`, { fs: 12, anchor: 'start' });\n  body += `<rect x=\"20\" y=\"45\" width=\"36\" height=\"36\" fill=\"#93c5fd\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(38, 63, `x²`, { fs: 11 });\n  body += `<rect x=\"70\" y=\"45\" width=\"14\" height=\"36\" fill=\"#fde68a\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(77, 63, `x`, { fs: 10 });\n  body += `<rect x=\"98\" y=\"56\" width=\"14\" height=\"14\" fill=\"#fca5a5\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(105, 63, `1`, { fs: 10 });\n  const figure = PT.svg(250, 95, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$${px}x+${pc - 3}$`, `$${px}x+${pc + 3}$`, `$${s.a + 1}x+${pc}$`, `$${px}x+${pc + 6}$`\n  ]);\n  const solution = `넓이의 합이 $${n2 === 1 ? '' : n2}x^{2}+${n1}x+${n0}=(${s.a === 1 ? '' : s.a}x+${s.b})(x+${s.c})$이므로 둘레는 $${px}x+${pc}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_480":"return (function() {\n  const _l_res = (function() {\n  const k = pick([1000, 2000, 3000]), d = randInt(3, 8);\n  const x = k + d, ansVal = k * k;\n  const stem = `$x=${x}$일 때, $x^{2}-${2 * d}x+${d * d}$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal / 10}$`, `$${ansVal - 10000}$`, `$${ansVal + 1000}$`, `$${ansVal + 10000}$`\n  ]);\n  const solution = `$x^{2}-${2 * d}x+${d * d}=(x-${d})^{2}=${k}^{2}=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_481":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5);\n  const ans = 2;             \n  const stem = `다음 중에서 옳은 것의 개수를 구하시오.\\nㄱ. $(-x-${a}y)^{2}=x^{2}-${2 * a}xy+${a * a}y^{2}$\\nㄴ. $(-a+7)(7+a)=a^{2}-49$\\nㄷ. $\\\\left(4a+\\\\dfrac{1}{2}b\\\\right)\\\\left(2a+\\\\dfrac{1}{4}b\\\\right)=8a^{2}+2ab+\\\\dfrac{1}{8}b^{2}$\\nㄹ. $\\\\left(x-\\\\dfrac{1}{3}\\\\right)^{2}=x^{2}-\\\\dfrac{1}{3}x+\\\\dfrac{1}{9}$\\nㅁ. $(-3x+2)(4x-1)=-12x^{2}+11x-2$`;\n  const solution = `옳은 것은 ㄷ, ㅁ의 $2$개이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_482":"return (function() {\n  const _l_res = (function() {\n  const N = pick([18, 20, 24, 30]);\n  const poss = new Set();\n  for (let i = 1; i <= N; i++) {\n    if (N % i === 0) {\n      poss.add(i - N / i);\n      poss.add(N / i - i);\n    }\n  }\n  const vals = shuffle(Array.from(poss).filter(v => v !== 0)).slice(0, 4);\n  let wrong = 4;\n  while (poss.has(wrong) || vals.includes(wrong)) wrong++;\n  const stem = `$A$, $B$, $C$가 정수이고 $(x+A)(x+B)$를 전개하였더니 $x^{2}+Cx-${N}$이 되었다. 다음 중에서 $C$의 값이 될 수 없는 것을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${wrong}$`, vals.map(v => `$${v}$`));\n  const solution = `$AB=-${N}$인 두 정수 $A$, $B$에 대하여 $C=A+B$가 될 수 없는 값은 $${wrong}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_483":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(4, 8), A = -randInt(2, 5);\n  const B = -p * A, xc1 = A - p;\n  const q = randInt(2, 4), C = randInt(3, 6);\n                                          \n  const xc2 = 5 * q - C;\n  const ans = A + B + C;\n  const stem = `원준이는 $(x-${p})(x+3)$을 전개하는데 $x+3$의 상수항 $3$을 $A$로 잘못 보고 풀어서 $x^{2}${xc1}x+B$로 전개하였고, 서윤이는 $(${q}x-1)(2x+5)$를 전개하는데 $2x+5$의 $x$의 계수 $2$를 $C$로 잘못 보고 풀어서 $${q}Cx^{2}+${xc2}x-5$로 전개하였다. 이때 상수 $A$, $B$, $C$에 대하여 $A+B+C$의 값을 구하시오.`;\n  const solution = `$A-${p}=${xc1}$에서 $A=${A}$, $B=-${p}A=${B}$이고, $5\\\\cdot ${q}-C=${xc2}$에서 $C=${C}$이다. 따라서 $A+B+C=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_484":"return (function() {\n  const _l_res = (function() {\n  const h = randInt(4, 8), d1 = randInt(2, 4), d2 = randInt(3, 6);\n                                                \n  const p = h * (d1 + d2), q = h * d1 * d2, ans = p + q;\n  const stem = `석현이는 한 변의 길이가 $a\\\\,\\\\mathrm{cm}$인 정사각형을 밑면으로 하고 높이가 $${h}\\\\,\\\\mathrm{cm}$인 직육면체 모양의 케이크를 주문하였다. 그러나 배달된 케이크는 주문한 것과 높이는 같았지만 밑면의 가로, 세로의 길이는 각각 $${d1}\\\\,\\\\mathrm{cm}$, $${d2}\\\\,\\\\mathrm{cm}$ 더 길었다. 배달된 케이크의 부피가 주문한 케이크의 부피보다 $(pa+q)\\\\,\\\\mathrm{cm}^{3}$ 더 클 때, $p+q$의 값을 구하시오. (단, $p, q$는 상수이다.)`;\n  const solution = `부피의 차는 $${h}\\\\{(a+${d1})(a+${d2})-a^{2}\\\\}=${p}a+${q}$이므로 $p+q=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_485":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(1, 3), b = randInt(3, 5), c = -randInt(1, 2), d = -randInt(3, 4);\n                       \n                                 \n  const c3 = a + b + c + d;\n  const c2 = a * b + a * c + a * d + b * c + b * d + c * d;\n  const ansVal = c3 + c2;\n  const stem = `$(x+${a})(x+${b})(x${c})(x${d})$을 전개한 식에서 $x^{3}$의 계수와 $x^{2}$의 계수의 합을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${-ansVal}$`, `$${c2 - c3}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`\n  ]);\n  const solution = `$x^{3}$의 계수는 $${c3}$, $x^{2}$의 계수는 $${c2}$이므로 합은 $${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_486":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 4), r = pick([2, 3, 5]);\n                                                                        \n                                                                                                   \n  const c1 = 2 * (m + 1), c0 = 2 * r;\n  const corr = `$${c1}\\\\sqrt{${r}}+${c0}$`;\n  const stem = `$x=${m}+\\\\sqrt{${r}}$, $y=${m}-\\\\sqrt{${r}}$일 때, $x^{2}-xy+x-y$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$${c1 - 2}\\\\sqrt{${r}}+${c0}$`,\n    `$${c1}\\\\sqrt{${r}}+${c0 - 2}$`,\n    `$${c1 + 2}\\\\sqrt{${r}}+${c0}$`,\n    `$${m}\\\\sqrt{${r}}+${c0}$`\n  ]);\n  const solution = `$x^{2}-xy+x-y=(x+1)(x-y)=(${m + 1}+\\\\sqrt{${r}})\\\\times 2\\\\sqrt{${r}}=${c1}\\\\sqrt{${r}}+${c0}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_487":"return (function() {\n  const _l_res = (function() {\n  const N = 80;                \n  const stem = `다음 중에서 $3^{4}-1$의 약수가 아닌 것을 고르시오.`;\n  const { choices, answer } = makeChoices(`$12$`, [`$5$`, `$16$`, `$20$`, `$40$`]);\n  const solution = `$3^{4}-1=(3^{2}+1)(3+1)(3-1)=10\\\\times 4\\\\times 2=80$이므로 $12$는 약수가 아니다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_488":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 6);\n                                                                                \n  const A = p - 1, B = -q, ans = A - B;\n  const stem = `$(x+y)(-x+${p}y-${q})$의 전개식에서 $xy$의 계수를 $A$, $y$의 계수를 $B$라고 할 때, $A-B$의 값을 구하시오.`;\n  const solution = `$A=${p}-1=${A}$, $B=-${q}$이므로 $A-B=${A}-(${B})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_489":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5);\n  const corr = `$(${p}x-y)^{2}=(-${p}x+y)^{2}$`;\n  const stem = `다음 중 옳은 것을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$(x-y)^{2}=(-x-y)^{2}$`,\n    `$(x+${p})(x-${p})=(x-${p})^{2}$`,\n    `$(-2x-${p}y)^{2}=-(2x+${p}y)^{2}$`,\n    `$(x-2)(x+${p})=(x+2)(x-${p})$`\n  ]);\n  const solution = `$(${p}x-y)^{2}=\\\\{-(${p}x-y)\\\\}^{2}=(-${p}x+y)^{2}$이 옳다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_490":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(1, 3), r = randInt(2, 4), s = randInt(2, 4);\n                                                         \n  const coef = p * r - q - 4 * s;\n  const stem = `$(${p}x-${q})(x+${r})-2(x+${s})^{2}$의 전개식에서 $x$의 계수를 고르시오.`;\n  const { choices, answer } = makeChoices(`$${coef}$`, [\n    `$${-coef}$`, `$${coef - 4}$`, `$${coef + 4}$`, `$${p * r - q}$`\n  ]);\n  const solution = `$x$의 계수는 $(${p * r}-${q})-4\\\\cdot ${s}=${coef}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_491":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(2, 5), r = randInt(2, 5), A = randInt(2, 6);\n                                                \n  const B = p * A - q * r, E = q * A, ans = A - B;\n  const stem = `상수 $A$, $B$에 대하여 $(${p}x-${q})(${r}x+A)=${p * r}x^{2}+Bx-${E}$일 때, $A-B$의 값을 구하시오.`;\n  const solution = `$-${q}A=-${E}$에서 $A=${A}$, $B=${p}\\\\times ${A}-${q}\\\\times ${r}=${B}$이므로 $A-B=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_492":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 4);\n                                                                                         \n                                                                                                                            \n                                                                                                                                           \n                                                                                                                                                                                                                                                         \n                                                                                \n                                             \n                                                                                                \n                                                                                                                                           \n                                                \n                                                                                                  \n                                                                                                            \n                                                                                \n  const k = randInt(3, 5);\n  const a = -(k * k), b = 5 * k, c = -6, ans = a + b + c;\n  const stem = `가로의 길이가 $${k}x$, 세로의 길이가 $y$인 직사각형 모양의 종이를 아래 그림과 같이 정사각형 $3$개와 하나의 직사각형으로 나누어 색칠하였다. 직사각형 (가)의 넓이 $S$를 $x$, $y$에 대한 식으로 나타내면 $S=ax^{2}+bxy+cy^{2}$일 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오.`;\n  let body = `<rect x=\"30\" y=\"25\" width=\"180\" height=\"75\" fill=\"#f8fafc\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.line(105, 25, 105, 100, { sw: 1.1 });\n  body += PT.line(180, 25, 180, 100, { sw: 1.1 });\n  body += PT.line(180, 55, 210, 55, { sw: 1.1 });\n  body += `<rect x=\"180\" y=\"55\" width=\"30\" height=\"45\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1\"/>`;\n  body += PT.text(120, 114, `${k}x`, { fs: 12 });\n  body += PT.text(18, 62, `y`, { fs: 12, italic: true });\n  body += PT.text(195, 78, `(가)`, { fs: 11 });\n  const figure = PT.svg(235, 130, body);\n  const solution = `세 정사각형의 한 변의 길이는 각각 $y$, $y$, $${k}x-2y$이므로 (가)의 넓이는 $(${k}x-2y)(3y-${k}x)=${a}x^{2}+${b}xy${c}y^{2}$이다. 따라서 $a+b+c=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_493":"return (function() {\n  const _l_res = (function() {\n  const base = pick([6, 7, 8, 9]), d = pick([0.02, 0.03, 0.04]);\n  const n1 = (base - d).toFixed(2), n2 = (base + d).toFixed(2);\n  const corr = `$(a+b)(a-b)=a^{2}-b^{2}$`;\n  const stem = `곱셈 공식을 이용하여 $${n1}\\\\times ${n2}$을 계산하려고 할 때, 다음에서 어떤 곱셈 공식을 이용하는 것이 가장 편리한지 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$(a+b)^{2}=a^{2}+2ab+b^{2}$`,\n    `$(a-b)^{2}=a^{2}-2ab+b^{2}$`,\n    `$(x+a)(x+b)=x^{2}+(a+b)x+ab$`,\n    `$(ax+b)(cx+d)=acx^{2}+(ad+bc)x+bd$`\n  ]);\n  const solution = `$${n1}\\\\times ${n2}=(${base}-${d})(${base}+${d})$이므로 $(a+b)(a-b)=a^{2}-b^{2}$을 이용하는 것이 가장 편리하다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_494":"return (function() {\n  const _l_res = (function() {\n  const r = pick([2, 3, 5]), k = randInt(2, 4), m = randInt(2, 4);\n                                                                       \n  const big = m * m * r;\n  const a = m * k;\n  const stem = `$(\\\\sqrt{${r}}+${k})(\\\\sqrt{${big}}-a)$를 계산한 값이 유리수가 되도록 하는 유리수 $a$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${a}$`, [\n    `$-${a}$`, `$-${m}$`, `$${m}$`, `$${a - 2}$`\n  ]);\n  const solution = `전개식의 무리수 부분이 $(${m * k}-a)\\\\sqrt{${r}}=0$이어야 하므로 $a=${a}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_495":"return (function() {\n  const _l_res = (function() {\n  const cands = [\n    { r: 6, k: 2, den: 2, ans: 4 },\n    { r: 5, k: 2, den: 1, ans: 8 },\n    { r: 3, k: 1, den: 2, ans: 2 },\n    { r: 7, k: 2, den: 3, ans: 4 }                                        \n  ];\n  const c = pick([\n    { r: 6, k: 2, ans: 4 },\n    { r: 5, k: 2, ans: 8 },\n    { r: 3, k: 1, ans: 2 },\n    { r: 10, k: 3, ans: 12 }\n  ]);\n  const corr = `$${c.ans}\\\\sqrt{${c.r}}$`;\n  const stem = `$\\\\dfrac{\\\\sqrt{${c.r}}+${c.k}}{\\\\sqrt{${c.r}}-${c.k}}-\\\\dfrac{\\\\sqrt{${c.r}}-${c.k}}{\\\\sqrt{${c.r}}+${c.k}}$를 계산한 값을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$-${2 * c.ans}\\\\sqrt{${c.r}}$`, `$-${c.ans}\\\\sqrt{${c.r}}$`, `$0$`, `$${2 * c.ans}\\\\sqrt{${c.r}}$`\n  ]);\n  const solution = `통분하여 분자를 계산하면 $\\\\dfrac{4\\\\cdot ${c.k}\\\\sqrt{${c.r}}}{${c.r}-${c.k * c.k}}=${c.ans}\\\\sqrt{${c.r}}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_496":"return (function() {\n  const _l_res = (function() {\n  const d = randInt(3, 8), xy = randInt(2, 9);\n  const ansVal = d * d + 2 * xy;\n  const stem = `$x-y=${d}$, $xy=${xy}$일 때, $x^{2}+y^{2}$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${d * d - 2 * xy}$`, `$${d * d}$`, `$${d * d + xy}$`, `$${ansVal - 4}$`\n  ]);\n  const solution = `$x^{2}+y^{2}=(x-y)^{2}+2xy=${d * d}+${2 * xy}=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_497":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 6), q = randInt(3, 8);\n                                                                                            \n  const b = p - q, ans = 2 + b;\n  const stem = `$-${p}<x<${q}$일 때, $\\\\sqrt{x^{2}+${2 * p}x+${p * p}}-\\\\sqrt{x^{2}-${2 * q}x+${q * q}}$을 간단히 하면 $ax+b$이다. 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  const solution = `$x+${p}>0$, $x-${q}<0$이므로 $(x+${p})-(${q}-x)=2x+(${b})$이다. 따라서 $a=2$, $b=${b}$, $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_498":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 7), b = randInt(2, 5);\n  const stem = `다음 $<$보기$>$에서 옳은 것을 모두 고른 것을 고르시오.\\n$<$보기$>$\\nㄱ. $x^{2}y+xy-${b}xy^{2}=${b}xy(x+1-y)$\\nㄴ. $18x^{2}-12xy+2y^{2}=(3x-y)^{2}$\\nㄷ. $${a * a}x^{2}-${b * b}y^{2}=(${a}x+${b}y)(${a}x-${b}y)$\\nㄹ. $x^{2}-3x-10=(x+5)(x-2)$\\nㅁ. $6x^{2}-x-12=(2x-3)(3x+4)$`;\n  const { choices, answer } = makeChoices(`ㄷ, ㅁ`, [\n    `ㄱ, ㄷ`, `ㄴ, ㄹ`, `ㄱ, ㅁ`, `ㄷ, ㄹ`\n  ]);\n  const solution = `ㄷ과 ㅁ만 옳고, ㄱ, ㄴ, ㄹ은 전개 시 좌변과 일치하지 않는다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_499":"return (function() {\n  const _l_res = (function() {\n                                                        \n  const s = pick([\n    { a: 3, b: 1, c: 4 },                                                \n    { a: 2, b: 3, c: 3 },                                         \n    { a: 4, b: 2, c: 2 },                                          \n    { a: 1, b: 3, c: 4 }                                           \n  ]);\n  const n2 = s.a, n1 = s.a * s.c + s.b, n0 = s.b * s.c;\n  const a = 2 * (s.a + 1), b = 2 * (s.b + s.c), ans = a + b;\n  const stem = `다음 그림의 세 종류의 직사각형 $20$개를 겹치지 않게 이어 붙여 새로운 직사각형을 만들었다. 새로 만든 직사각형의 둘레의 길이가 $ax+b$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  let body = PT.text(15, 25, `x²: ${n2}개, x: ${n1}개, 1: ${n0}개`, { fs: 12, anchor: 'start' });\n  body += `<rect x=\"20\" y=\"45\" width=\"36\" height=\"36\" fill=\"#93c5fd\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(38, 63, `x²`, { fs: 11 });\n  body += `<rect x=\"70\" y=\"45\" width=\"14\" height=\"36\" fill=\"#fde68a\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(77, 63, `x`, { fs: 10 });\n  body += `<rect x=\"98\" y=\"56\" width=\"14\" height=\"14\" fill=\"#fca5a5\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(105, 63, `1`, { fs: 10 });\n  const figure = PT.svg(250, 95, body);\n  const solution = `넓이의 합은 $${n2 === 1 ? '' : n2}x^{2}+${n1}x+${n0}=(${s.a === 1 ? '' : s.a}x+${s.b})(x+${s.c})$이므로 둘레는 $${a}x+${b}$이고 $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_500":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5), p = randInt(1, 3), r = randInt(2, 4);\n                                                                                               \n  const wB = p + r, hB = p - r, ans = k + hB;\n  const stem = `다음 그림에서 두 도형 $A$, $B$의 넓이가 같다. 도형 $B$의 세로의 길이가 $ax+b$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  let body = `<rect x=\"20\" y=\"20\" width=\"90\" height=\"90\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<rect x=\"80\" y=\"20\" width=\"30\" height=\"30\" fill=\"#ffffff\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(65, 124, `${k}x+${p}`, { fs: 12 });\n  body += PT.text(95, 12, `${r}`, { fs: 11 });\n  body += PT.text(55, 65, `A`, { fs: 12 });\n  body += `<rect x=\"145\" y=\"40\" width=\"110\" height=\"55\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.text(200, 68, `B`, { fs: 12 });\n  body += PT.text(200, 108, `${k}x+${wB}`, { fs: 12 });\n  const figure = PT.svg(280, 140, body);\n  const solution = `$A$의 넓이는 $(${k}x+${p})^{2}-${r}^{2}=(${k}x+${wB})(${k}x${hB >= 0 ? '+' + hB : hB})$이므로 $B$의 세로는 $${k}x${hB >= 0 ? '+' + hB : hB}$이고 $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_501":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(1, 3), r = pick([2, 3, 5]);\n                                                                  \n                                                             \n  const ansVal = 8 * a * r;\n  const stem = `$x=${a}+\\\\sqrt{${r}}$, $y=${a}-\\\\sqrt{${r}}$일 때, $x^{3}-x^{2}y-xy^{2}+y^{3}$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal / 2}$`, `$${ansVal + 20}$`, `$${6 * a}+2\\\\sqrt{${r}}$`, `$${12 * a}+4\\\\sqrt{${r}}$`\n  ]);\n  const solution = `$x^{3}-x^{2}y-xy^{2}+y^{3}=(x+y)(x-y)^{2}=${2 * a}\\\\times(2\\\\sqrt{${r}})^{2}=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_502":"return (function() {\n  const _l_res = (function() {\n  const k = pick([4, 6, 8, 10]), p = randInt(2, 4);\n                                                                                   \n  const ans = 1 + 2 * p;\n  const stem = `$(${p}x+a)^{2}=${p * p}x^{2}+bx+\\\\dfrac{1}{${k * k}}$일 때, 양수 $a$, $b$에 대하여 $${k}(a+b)$의 값을 구하시오.`;\n  const solution = `$a=\\\\dfrac{1}{${k}}$, $b=2\\\\cdot ${p}\\\\cdot\\\\dfrac{1}{${k}}=\\\\dfrac{${2 * p}}{${k}}$이므로 $${k}(a+b)=1+${2 * p}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_503":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(3, 7), q = randInt(2, 4), r = randInt(1, 3), s = randInt(2, 5);\n                                                                               \n  const coef = -2 * p + q * s - r;\n  const rs = r === 1 ? 'y' : `${r}y`;\n  const stem = `$(${p}x-y)^{2}-(${q}x+${rs})(x-${s}y)$를 계산한 식에서 $xy$의 계수를 구하시오.`;\n  const solution = `$xy$의 계수는 $-2\\\\cdot ${p}-(-${q * s}+${r})=${coef}$이다.`;\n  return { stem, choices: [], answer: String(coef), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_504":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const c1 = `$(a+${k + 2})(a+\\\\square)=a^{2}+${2 * k + 2}a+${k * (k + 2)}$`;     \n  const c2 = `$(a-\\\\square b)^{2}=a^{2}-${2 * k}ab+${k * k}b^{2}$`;     \n  const c3 = `$(x+\\\\square y)(x-${2 * k}y)=x^{2}-${k}xy-${2 * k * k}y^{2}$`;     \n  const c4 = `$(2x-5)(4+\\\\square x)=${2 * k}x^{2}+${8 - 5 * k}x-20$`;     \n  const wrong = `$\\\\left(x+\\\\dfrac{10}{3}\\\\right)\\\\left(x-\\\\dfrac{1}{3}\\\\right)=x^{2}+\\\\square x-\\\\dfrac{10}{9}$`;                            \n  const kk = k === 3 ? 4 : k;\n  const d1 = `$(a+${kk + 2})(a+\\\\square)=a^{2}+${2 * kk + 2}a+${kk * (kk + 2)}$`;\n  const d2 = `$(a-\\\\square b)^{2}=a^{2}-${2 * kk}ab+${kk * kk}b^{2}$`;\n  const d3 = `$(x+\\\\square y)(x-${2 * kk}y)=x^{2}-${kk}xy-${2 * kk * kk}y^{2}$`;\n  const d4 = `$(2x-5)(4+\\\\square x)=${2 * kk}x^{2}+${8 - 5 * kk}x-20$`;\n  const { choices, answer } = makeChoices(wrong, [d1, d2, d3, d4]);\n  const solution = `나머지 넷의 $\\\\square$는 모두 $${kk}$이고, $\\\\left(x+\\\\dfrac{10}{3}\\\\right)\\\\left(x-\\\\dfrac{1}{3}\\\\right)$의 $x$의 계수는 $3$이다.`;\n  return { stem: \"다음에서 $\\\\square$ 안의 수가 나머지 넷과 다른 하나를 고르시오.\", choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_505":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(3, 7), r = randInt(2, 5), s = randInt(1, 4);\n                                               \n  const a = p * q, b = q * r - p * s, c = -r * s, ans = a + b + c;\n  const stem = `다음 그림과 같이 가로의 길이, 세로의 길이가 각각 $${p}x$, $${q}x$인 직사각형에서 가로의 길이는 $${r}$만큼 늘이고 세로의 길이는 $${s}$만큼 줄여서 만든 직사각형의 넓이를 $ax^{2}+bx+c$로 나타낼 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오.`;\n  let body = `<rect x=\"35\" y=\"25\" width=\"100\" height=\"100\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/>`;\n  body += `<rect x=\"35\" y=\"25\" width=\"130\" height=\"75\" fill=\"#cbd5e1\" fill-opacity=\"0.7\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.text(85, 15, `${p}x`, { fs: 12 });\n  body += PT.text(150, 15, `${r}`, { fs: 12 });\n  body += PT.text(20, 62, `${q}x`, { fs: 12 });\n  body += PT.text(20, 112, `${s}`, { fs: 12 });\n  const figure = PT.svg(195, 145, body);\n  const solution = `넓이는 $(${p}x+${r})(${q}x-${s})=${a}x^{2}+(${b})x${c}$이므로 $a+b+c=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_506":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(1, 3), r = randInt(2, 4), s = randInt(2, 5);\n                                                                                          \n  const v1 = 2 + p, v2 = 1 - q, v3 = 3 + s;\n  const ans = 2 * (v1 * v2 + v2 * v3 + v3 * v1);\n  const stem = `다음 그림과 같이 가로의 길이, 세로의 길이가 각각 $2x+${p}$, $x-${q}$이고, 높이가 $3x+${s}$인 직육면체의 겉넓이를 $ax^{2}+bx+c$로 나타낼 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오.`;\n  let body = `<rect x=\"40\" y=\"55\" width=\"110\" height=\"75\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<polygon points=\"40,55 75,30 185,30 150,55\" fill=\"#f1f5f9\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<polygon points=\"150,55 185,30 185,105 150,130\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.text(95, 145, `2x+${p}`, { fs: 12 });\n  body += PT.text(178, 122, `x-${q}`, { fs: 12 });\n  body += PT.text(22, 92, `3x+${s}`, { fs: 12 });\n  const figure = PT.svg(220, 165, body);\n  const solution = `겉넓이 식에 $x=1$을 대입하면 $a+b+c=2(${v1}\\\\cdot ${v2}+${v2}\\\\cdot ${v3}+${v3}\\\\cdot ${v1})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_507":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 5), r = pick([2, 3, 5]), k = randInt(2, 4);\n                                               \n                                                                \n  const p = (m * m + r) - (k * r - 1);\n  const q = -2 * m - (k - 1);\n  const ans = p + q;\n  const stem = `$A=(${m}-\\\\sqrt{${r}})^{2}$, $B=(\\\\sqrt{${r}}+1)(${k}\\\\sqrt{${r}}-1)$이다. $A-B=p+q\\\\sqrt{${r}}$일 때, 유리수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`;\n  const solution = `$A=${m * m + r}-${2 * m}\\\\sqrt{${r}}$, $B=${k * r - 1}+${k - 1}\\\\sqrt{${r}}$이므로 $A-B=${p}+(${q})\\\\sqrt{${r}}$이고 $p+q=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_508":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(500, 800), b = randInt(2, 6);\n  const ans = a - b;\n  const stem = `곱셈 공식을 이용하여 $\\\\dfrac{${a}^{2}-${b * b}}{${a + b}}$의 값을 구하시오.`;\n  const solution = `$\\\\dfrac{(${a}+${b})(${a}-${b})}{${a + b}}=${a}-${b}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_509":"return (function() {\n  const _l_res = (function() {\n  const exp = pick([4, 5, 6]);\n  const base = Math.pow(10, exp), d = randInt(2, 3);\n                                                                      \n  const a = 2 * exp, b = d * d, ansVal = a + b;\n  const stem = `$${base - d}\\\\times ${base + d}$을 계산한 결과가 $10^{a}-b$가 되도록 하는 정수 $a$, $b$가 있다. $1\\\\le b\\\\le 9$일 때, $a+b$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 4}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${ansVal + 4}$`\n  ]);\n  const solution = `$(10^{${exp}}-${d})(10^{${exp}}+${d})=10^{${a}}-${b}$이므로 $a=${a}$, $b=${b}$, $a+b=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_510":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 5), rad = m * m - 1;\n                                                                                   \n  const ans = 4 * m * m - 2;\n  const stem = `$a=\\\\dfrac{1}{${m}+\\\\sqrt{${rad}}}$, $b=\\\\dfrac{1}{${m}-\\\\sqrt{${rad}}}$일 때, $a^{2}+b^{2}$의 값을 구하시오.`;\n  const solution = `$a+b=${2 * m}$, $ab=1$이므로 $a^{2}+b^{2}=(a+b)^{2}-2ab=${4 * m * m}-2=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_511":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 7);\n  const stem = `$-${k}<x<${k}$일 때, $\\\\sqrt{x^{2}+${2 * k}x+${k * k}}-\\\\sqrt{x^{2}-${2 * k}x+${k * k}}$을 간단히 한 것을 고르시오.`;\n  const { choices, answer } = makeChoices(`$2x$`, [\n    `$-2x$`, `$-${2 * k}$`, `$0$`, `$${2 * k}$`\n  ]);\n  const solution = `$x+${k}>0$, $x-${k}<0$이므로 $(x+${k})-(${k}-x)=2x$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_512":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const wrong = `$3x^{2}-7x+2=(3x-1)(x+2)$`;\n  const { choices, answer } = makeChoices(wrong, [\n    `$x^{2}+${2 * k}x+${k * k}=(x+${k})^{2}$`,\n    `$x^{2}-5xy+\\\\dfrac{25}{4}y^{2}=\\\\left(x-\\\\dfrac{5}{2}y\\\\right)^{2}$`,\n    `$${k * k}x^{2}-y^{2}=(${k}x+y)(${k}x-y)$`,\n    `$x^{2}+2x-8=(x+4)(x-2)$`\n  ]);\n  const solution = `$(3x-1)(x+2)=3x^{2}+5x-2$이므로 옳지 않다.`;\n  return { stem: \"다음 중 옳지 않은 것을 고르시오.\", choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_513":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 4), n = randInt(1, 3), r = randInt(2, 5);\n  const b1 = `2x-${r - 1}`, b2 = `2x+${r + 3}`;\n                                           \n  const A = 2 * m, B = 2 * n + m, C = n;\n  const corr = `$${2 * m}x+${2 * n}$`;\n  const stem = `다음 사다리꼴의 넓이가 $${A}x^{2}+${B}x+${C}$일 때, 이 사다리꼴의 높이를 고르시오.`;\n  let body = `<polygon points=\"55,25 145,25 175,105 25,105\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.text(100, 14, b1, { fs: 12 });\n  body += PT.text(100, 120, b2, { fs: 12 });\n  const figure = PT.svg(200, 138, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$${m}x+${n}$`, `$${2 * m}x+${2 * n + 2}$`, `$${2 * m}x-${2 * n}$`, `$${m}x+${2 * n}$`\n  ]);\n  const solution = `윗변과 아랫변의 합의 절반이 $2x+1$이고 넓이 $${A}x^{2}+${B}x+${C}=(2x+1)(${m}x+${n})$이므로 높이는 $2(${m}x+${n})=${2 * m}x+${2 * n}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_514":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(300, 600);\n                                                               \n  const stem = `$\\\\dfrac{${n - 1}\\\\times ${n}+${n - 1}}{${n}^{2}-1}$을 계산한 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$1$`, [\n    `$\\\\dfrac{${n - 1}}{${n}}$`, `$\\\\dfrac{${n}}{${n + 1}}$`, `$\\\\dfrac{${n}}{${n - 1}}$`, `$\\\\dfrac{${n + 1}}{${n}}$`\n  ]);\n  const solution = `$\\\\dfrac{${n - 1}(${n}+1)}{(${n}+1)(${n}-1)}=1$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_515":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), r = pick([2, 3, 5, 7]);\n  const ans = a * a - r;\n  const stem = `$x+y=${a}+\\\\sqrt{${r}}$, $x-y=${a}-\\\\sqrt{${r}}$일 때, $x^{2}-y^{2}$의 값을 구하시오.`;\n  const solution = `$x^{2}-y^{2}=(x+y)(x-y)=(${a}+\\\\sqrt{${r}})(${a}-\\\\sqrt{${r}})=${a * a}-${r}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_516":"return (function() {\n  const randInt = (min, max) =>\n    Math.floor(Math.random() * (max - min + 1)) + min;\n  const p = randInt(2, 4);\n  const q = randInt(3, 6);\n  const chosenA = randInt(1, Math.floor((p * q - 1) / (q + 1)));\n  const diff = p * q - (q + 1) * chosenA;\n  const answer = (p * q - diff) / (q + 1);\n\n  return {\n    stem: `$(${p}x+a)(x-${q})$를 전개한 식에서 $x$의 계수가 상수항보다 $${diff}$만큼 작다고 할 때, 상수 $a$의 값을 구하시오.`,\n    choices: [],\n    answer: String(answer),\n    solution: `$x$의 계수는 $a-${p * q}$, 상수항은 $-${q}a$이다. 따라서 $a-${p * q}=-${q}a-${diff}$이므로 $${q + 1}a=${p * q - diff}$, $a=${answer}$이다.`\n  };\n})();","fc2_517":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), b = randInt(2, 4), q = randInt(2, 5), a = randInt(2, 6);\n                                                                    \n                                                                                            \n  const bb = -randInt(2, 4);\n  const A = -p * bb, c = p * q - a * bb, E = a * q, ansVal = a + bb + c;\n  const stem = `$(${p}x+a)(${q}-bx)=${A}x^{2}+cx+${E}$일 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 4}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${ansVal + 4}$`\n  ]);\n  const solution = `$-${p}b=${A}$에서 $b=${bb}$, $${q}a=${E}$에서 $a=${a}$, $c=${p * q}-${a}\\\\times(${bb})=${c}$이므로 $a+b+c=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_518":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(1, 3), b = randInt(1, 3), p = randInt(3, 6), q = randInt(2, 4);\n                                                                          \n  const xCoef = 2 * a + p * b - 2 * q, cVal = a * a - 2 * b;\n  const stem = `두 자연수 $a$, $b$에 대하여 다항식 $(x+a)^{2}+(${p}x-2)(${q}x+b)$를 계산한 식에서 $x$의 계수가 $${xCoef}$일 때, 상수항을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${cVal}$`, [\n    `$${cVal - 2}$`, `$${cVal + 2}$`, `$${cVal + 4}$`, `$${cVal + 6}$`\n  ]);\n  const solution = `$2a+${p}b-${2 * q}=${xCoef}$을 만족시키는 자연수 $a=${a}$, $b=${b}$에 대하여 상수항은 $a^{2}-2b=${cVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_519":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(4, 7);\n                                                \n                                                                         \n                                                     \n  const ans = (p + 2) * (q - p) - (p + 1) * (p + 1) - 1;\n  const stem = `직사각형 $ABCD$를 다음 그림과 같이 네 부분으로 나누었다. 두 사각형 $AGHE$, $IFCJ$가 모두 정사각형이고, 색칠한 부분의 넓이를 $ax^{2}+bxy+cy^{2}$으로 나타낼 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값을 구하시오.`;\n  let body = `<rect x=\"35\" y=\"25\" width=\"145\" height=\"105\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<rect x=\"35\" y=\"25\" width=\"85\" height=\"85\" fill=\"#ffffff\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += `<rect x=\"145\" y=\"95\" width=\"35\" height=\"35\" fill=\"#ffffff\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(77, 15, `x+${p}y`, { fs: 11 });\n  body += PT.text(18, 78, `${q}x-${p}y`, { fs: 11 });\n  body += PT.text(162, 142, `y`, { fs: 11, italic: true });\n  const figure = PT.svg(205, 155, body);\n  const solution = `색칠한 부분의 넓이 식에 $x=1$, $y=1$을 대입하면 $a+b+c=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_520":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(5, 11), n = k * k, ans = k - 1;\n  const stem = `$\\\\dfrac{1}{\\\\sqrt{2}+1}+\\\\dfrac{1}{\\\\sqrt{3}+\\\\sqrt{2}}+\\\\dfrac{1}{\\\\sqrt{4}+\\\\sqrt{3}}+\\\\cdots+\\\\dfrac{1}{\\\\sqrt{${n}}+\\\\sqrt{${n - 1}}}$의 값을 구하시오.`;\n  const solution = `분모를 유리화하면 $(\\\\sqrt{2}-1)+(\\\\sqrt{3}-\\\\sqrt{2})+\\\\cdots+(\\\\sqrt{${n}}-\\\\sqrt{${n - 1}})=\\\\sqrt{${n}}-1=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_521":"return (function() {\n  const _l_res = (function() {\n  const cands = [\n    { a: 5, b: 7, k: 3, p: 5, q: 2 },                                                     \n    { a: 3, b: 5, k: 2, p: 4, q: 1 },                                                    \n    { a: 7, b: 11, k: 2, p: 5, q: 2 }                                                       \n  ];\n  const c = pick(cands);\n  const diff = c.b - c.a;\n  const ans = c.a + c.b;\n  const stem = `양수 $a$, $b$에 대하여 $(\\\\sqrt{a}-${c.k})^{2}=${c.a + c.k * c.k}-${2 * c.k}\\\\sqrt{a}$, $(\\\\sqrt{b}+${c.p})(\\\\sqrt{b}-${c.q})=${c.b - c.p * c.q}+${c.p - c.q}\\\\sqrt{b}$이다. $\\\\dfrac{${diff}}{\\\\sqrt{a}+\\\\sqrt{b}}=\\\\sqrt{m}-\\\\sqrt{n}$일 때, 자연수 $m$, $n$에 대하여 $m+n$의 값을 구하시오.`;\n  const solution = `$a=${c.a}$, $b=${c.b}$이므로 $\\\\dfrac{${diff}}{\\\\sqrt{${c.a}}+\\\\sqrt{${c.b}}}=\\\\sqrt{${c.b}}-\\\\sqrt{${c.a}}$이다. 따라서 $m=${c.b}$, $n=${c.a}$, $m+n=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_522":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4), p = randInt(3, 6);\n                                                     \n                                                                  \n  const a = 1, b = 2;\n  const v1 = p - a * (a + k), v2 = p - b * (b + k), ansVal = v1 * v2;\n  const stem = `$x-\\\\dfrac{${p}}{x}=-${k}$일 때, $(x-${a})(x-${b})(x+${a + k})(x+${b + k})$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${-ansVal}$`, `$${ansVal - 4}$`, `$${ansVal + 4}$`, `$0$`\n  ]);\n  const solution = `$x^{2}+${k}x=${p}$이므로 $(x^{2}+${k}x-${a * (a + k)})(x^{2}+${k}x-${b * (b + k)})=(${v1})(${v2})=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_523":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(3, 7);\n                                                                                          \n  const d = q - p;\n  const ds = d === 0 ? '' : (d > 0 ? `+${d}` : `${d}`);\n  const corr = `$-2x${ds}$`;\n  const stem = `$-${p}<x<${q}$일 때, $\\\\sqrt{(x+${q})^{2}-${4 * q}x}-\\\\sqrt{(x-${p})^{2}+${4 * p}x}$를 간단히 한 것을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$-${p + q}$`, `$-2x$`, `$${p + q}$`, `$-2x+${p + q}$`\n  ]);\n  const solution = `$x-${q}<0$, $x+${p}>0$이므로 $(${q}-x)-(x+${p})=-2x${ds}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_524":"return (function() {\n  const _l_res = (function() {\n  const cands = [\n    { a: 6, b: 4, x: 7, p: 11 },                                                          \n    { a: 5, b: 3, x: 6, p: 9 },               \n    { a: 7, b: 5, x: 8, p: 13 },                                                 \n    { a: 4, b: 2, x: 5, p: 7 },                                                \n    { a: 8, b: 6, x: 9, p: 15 }              \n  ];\n  const s = pick([\n    { b1: 2, b2: 24, x: 7, p: 11 },\n    { b1: 2, b2: 35, x: 8, p: 13 },\n    { b1: 2, b2: 8, x: 5, p: 7 }\n  ]);\n  const ans = s.x + s.p;\n  const stem = `자연수 $x$에 대하여 $x^{2}-${s.b1}x-${s.b2}$의 값이 소수가 될 때, $x$의 값과 그때의 소수의 합을 구하시오.`;\n  const solution = `$(x-${s.x - 1})(x+${s.x - 3})$이 소수가 되려면 작은 인수가 $1$이어야 하므로 $x=${s.x}$, 소수는 $${s.p}$이고 합은 $${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_525":"return (function() {\n  const _l_res = (function() {\n  const N = pick([12, 16, 18, 20, 24]);\n  const M = N + 1, Min = -(N + 1), ansVal = M - Min;\n  const stem = `두 정수 $a$, $b$에 대하여 $x^{2}+mx+${N}=(x+a)(x+b)$일 때, 상수 $m$의 최댓값을 $M$, 최솟값을 $N$이라 하자. $M-N$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${N}$`, `$${M}$`, `$${ansVal - 4}$`, `$${ansVal + 4}$`\n  ]);\n  const solution = `$M=${M}$, $N=${Min}$이므로 $M-N=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_526":"return (function() {\n  const _l_res = (function() {\n  const d1 = pick([31, 41, 51]), d2 = pick([9, 11, 19]);\n  const r1 = d1 / 2, r2 = d2 / 2;\n  const ansNum = (d1 * d1 - d2 * d2) / 4;\n  const corr = `$${ansNum}\\\\pi\\\\,\\\\mathrm{m}^{2}$`;\n  const stem = `다음 그림과 같이 지름의 길이가 $${d1}\\\\,\\\\mathrm{m}$인 원 모양의 잔디밭에 지름의 길이가 $${d2}\\\\,\\\\mathrm{m}$인 원 모양의 분수대가 있다. 분수대를 제외한 잔디밭의 넓이를 고르시오.`;\n  let body = `<circle cx=\"90\" cy=\"75\" r=\"55\" fill=\"#bbf7d0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<circle cx=\"90\" cy=\"75\" r=\"18\" fill=\"#ffffff\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(90, 142, `${d1} m`, { fs: 12 });\n  body += PT.text(90, 75, `${d2} m`, { fs: 10 });\n  const figure = PT.svg(180, 160, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$${ansNum - 40}\\\\pi\\\\,\\\\mathrm{m}^{2}$`,\n    `$${ansNum + 20}\\\\pi\\\\,\\\\mathrm{m}^{2}$`,\n    `$${ansNum + 40}\\\\pi\\\\,\\\\mathrm{m}^{2}$`,\n    `$${ansNum * 2}\\\\pi\\\\,\\\\mathrm{m}^{2}$`\n  ]);\n  const solution = `$\\\\pi\\\\left(\\\\dfrac{${d1}}{2}\\\\right)^{2}-\\\\pi\\\\left(\\\\dfrac{${d2}}{2}\\\\right)^{2}=${ansNum}\\\\pi\\\\,\\\\mathrm{m}^{2}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_527":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(1, 3), r = randInt(2, 4);\n                                                       \n                                                                                                      \n  const k = randInt(1, 3), pp = 2 * k + 1, s = randInt(1, 3);\n  const qq = s, rr = s;                                      \n  const sbX = k + 1, sbC = s;\n  const ans = (sbX + sbC) * (sbX + sbC);\n  const stem = `다음 그림의 두 도형 $A$, $B$의 둘레의 길이가 서로 같다. 상수 $a$에 대하여 도형 $A$의 넓이가 $${pp}x^{2}+ax+${qq * rr}$이다. 도형 $B$의 넓이를 $px^{2}+qx+r$로 나타낼 때, 상수 $p$, $q$, $r$에 대하여 $p+q+r$의 값을 구하시오.`;\n  let body = `<rect x=\"25\" y=\"25\" width=\"95\" height=\"65\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.text(72, 105, `${pp}x+${qq}`, { fs: 12 });\n  body += PT.text(72, 58, `A`, { fs: 12 });\n  body += `<rect x=\"150\" y=\"25\" width=\"75\" height=\"75\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.text(188, 62, `B`, { fs: 12 });\n  const figure = PT.svg(250, 125, body);\n  const solution = `$A$의 세로가 $x+${rr}$이므로 둘레는 $2(${pp + 1}x+${2 * s})$이고, 정사각형 $B$의 한 변은 $${sbX}x+${sbC}$이다. 넓이는 $(${sbX}x+${sbC})^{2}$이므로 $p+q+r=(${sbX}+${sbC})^{2}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_528":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4), p = randInt(1, 3);\n                                                             \n  const a = 5, b = k, ansVal = a + b;\n  const stem = `$(${k}x-1)^{2}+5(${k}x-1)-6=(${k}x+a)(bx-2)$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 2}$`, `$${ansVal - 1}$`, `$${ansVal + 1}$`, `$${ansVal + 2}$`\n  ]);\n  const solution = `$${k}x-1=A$로 치환하면 $(A+6)(A-1)=(${k}x+5)(${k}x-2)$이므로 $a=5$, $b=${k}$, $a+b=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_529":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 3);\n                                                        \n                                                                       \n  const corr = `$2x+y-${k}$`;\n  const stem = `$2x^{2}+3xy+${k === 1 ? '' : k}x+y^{2}-${k * k}=A(x+y+${k})$가 성립할 때, 다항식 $A$를 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$2x-y-${k}$`, `$2x-y-${2 * k}$`, `$2x+2y+1$`, `$2x+2y+${k}$`\n  ]);\n  const solution = `$(2x+y-${k})(x+y+${k})=2x^{2}+3xy+${k === 1 ? '' : k}x+y^{2}-${k * k}$이므로 $A=2x+y-${k}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_530":"return (function() {\n  const _l_res = (function() {\n  const x = randInt(3, 7), y = randInt(1, x - 1);\n  const s = x + y, p = x * y;\n                                      \n  const ans = 3 * (x + y) * (x - y);\n  const stem = `$x>y$이고 $x+y=${s}$, $xy=${p}$일 때, $(2x+y)^{2}-(x+2y)^{2}$의 값을 구하시오.`;\n  const solution = `$x-y=\\\\sqrt{(x+y)^{2}-4xy}=${x - y}$이므로 $(2x+y)^{2}-(x+2y)^{2}=3(x+y)(x-y)=3\\\\times ${s}\\\\times ${x - y}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_531":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), b = randInt(2, 5), c = randInt(2, 5);\n  const corr = `$${a * b}ac+${a * c}ad-${b}bc-${c}bd$`;\n  const stem = `$(${a}a-b)(${b}c+${c}d)$를 전개한 식을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$${a * b}ac+${a * c}ad+${b}bc-${c}bd$`,\n    `$${a * b}ac-${a * c}ad-${b}bc-${c}bd$`,\n    `$${a * b}ac+${c}ad-${b}bc-${a * c}bd$`,\n    `$${b}ac+${a * c}ad-${b}bc-${a * b}bd$`\n  ]);\n  const solution = `분배법칙으로 전개하면 $${a * b}ac+${a * c}ad-${b}bc-${c}bd$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_532":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 5), a = randInt(2, 6);\n  const yCoef = p * a;\n  const stem = `$(3x+a)(${p}y+${q})$을 전개한 식에서 $y$의 계수가 $${yCoef}$일 때, 상수 $a$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${a}$`, [\n    `$-${a}$`, `$-1$`, `$1$`, `$${a + 1}$`\n  ]);\n  const solution = `$y$의 계수는 $${p}a=${yCoef}$이므로 $a=${a}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_533":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), a = randInt(2, 6);\n  const b = a * a, ansVal = a + b;\n  const stem = `$(${p}x-a)^{2}=${p * p}x^{2}-${2 * p * a}x+b$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 고르시오. (단, $a>0$이다.)`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$-${ansVal}$`, `$${b - a}$`, `$0$`, `$${ansVal - 4}$`\n  ]);\n  const solution = `$2\\\\cdot ${p}a=${2 * p * a}$에서 $a=${a}$, $b=a^{2}=${b}$이므로 $a+b=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_534":"return (function() {\n  const _l_res = (function() {\n  const pairs = [[5, 3], [7, 2], [7, 3], [5, 2]];\n  const [p, q] = pick(pairs);\n  const a = p + q, b = 2, ans = a + b;\n  const stem = `$(\\\\sqrt{${p}}+\\\\sqrt{${q}})^{2}=a+b\\\\sqrt{${p * q}}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  const solution = `$(\\\\sqrt{${p}}+\\\\sqrt{${q}})^{2}=${a}+2\\\\sqrt{${p * q}}$이므로 $a=${a}$, $b=2$, $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_535":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5);\n  const corr = `$(-a+${a}b)^{2}=a^{2}-${2 * a}ab+${a * a}b^{2}$`;\n  const stem = `다음 중 옳은 것을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$(x+2)(2x-1)=2x^{2}+3x+2$`,\n    `$(x-y)^{2}=x^{2}-y^{2}$`,\n    `$(-a+2)(-a-2)=-a^{2}-4$`,\n    `$(2a-${a}b)^{2}=4a^{2}-${a * a}b^{2}$`\n  ]);\n  const solution = `$(-a+${a}b)^{2}=a^{2}-${2 * a}ab+${a * a}b^{2}$이 옳다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_536":"return (function() {\n  const _l_res = (function() {\n  const base = pick([100, 200, 300]), d = randInt(2, 6);\n  const n = base - d, box = 2 * base * d;\n  const stem = `다음은 곱셈 공식을 이용하여 $${n}^{2}$을 계산하는 과정이다. $${n}^{2}=(${base}-${d})^{2}=${base * base}-□+${d * d}=${n * n}$일 때, □ 안에 알맞은 수를 구하시오.`;\n  const solution = `$(${base}-${d})^{2}=${base}^{2}-2\\\\cdot ${base}\\\\cdot ${d}+${d}^{2}$이므로 □ 안의 수는 $${box}$이다.`;\n  return { stem, choices: [], answer: String(box), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_537":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 6), a = -randInt(2, 7);\n  const c = -p * a, b = a - p, ans = a * b;\n  const stem = `$(x+a)(x-${p})=x^{2}+bx+${c}$일 때, 상수 $a$, $b$에 대하여 $ab$의 값을 구하시오.`;\n  const solution = `$-${p}a=${c}$에서 $a=${a}$, $b=${a}-${p}=${b}$이므로 $ab=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_538":"return (function() {\n  const _l_res = (function() {\n  const k = pick([8, 16]);\n  const expr = k === 8 ? `(a-1)(a+1)(a^{2}+1)(a^{4}+1)` : `(a-1)(a+1)(a^{2}+1)(a^{4}+1)(a^{8}+1)`;\n  const corr = `$a^{${k}}-1$`;\n  const stem = `곱셈 공식 $(a+b)(a-b)=a^{2}-b^{2}$을 이용하여 $${expr}$을 간단히 한 것을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$a^{${k / 2}}-1$`, `$a^{${k}}+1$`, `$a^{${2 * k}}-1$`, `$a^{${2 * k}}+1$`\n  ]);\n  const solution = `합차 공식을 차례로 적용하면 $a^{${k}}-1$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_539":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(3, 7), q = randInt(1, p - 1);\n  const b = p - q, c = p * q;\n  const corr = `$x^{2}+${b}x-${c}$`;\n  const stem = `다음 그림의 직사각형에서 색칠한 부분의 넓이를 전개한 식을 고르시오.`;\n  let body = `<rect x=\"35\" y=\"25\" width=\"140\" height=\"90\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += `<rect x=\"145\" y=\"25\" width=\"30\" height=\"90\" fill=\"#ffffff\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += `<rect x=\"35\" y=\"95\" width=\"140\" height=\"20\" fill=\"#ffffff\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(105, 14, `x cm`, { fs: 11 });\n  body += PT.text(160, 14, `${q} cm`, { fs: 11 });\n  body += PT.text(18, 60, `x cm`, { fs: 11 });\n  body += PT.text(18, 105, `${p} cm`, { fs: 11 });\n  const figure = PT.svg(205, 130, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$x^{2}-${b}x-${c}$`, `$x^{2}+${p + q}x+${c}$`, `$x^{2}-${b}x+${c}$`, `$x^{2}+${b}x+${c}$`\n  ]);\n  const solution = `색칠한 직사각형의 넓이는 $(x-${q})(x+${p})=x^{2}+${b}x-${c}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_540":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 6), r = pick([2, 3, 5]);\n  const ansVal = 4 * m * m;\n  const stem = `$a=${m}+\\\\sqrt{${r}}$, $b=${m}-\\\\sqrt{${r}}$일 때, $a^{2}+2ab+b^{2}$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${2 * m}$`, `$4\\\\sqrt{${r}}$`, `$-4\\\\sqrt{${r}}$`, `$${4 * r}$`\n  ]);\n  const solution = `$a^{2}+2ab+b^{2}=(a+b)^{2}=(${2 * m})^{2}=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_541":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(p + 1, 7);\n                                                                           \n  const B = p - q, C = -p * q, pc = 2 * B;\n  const corr = `$4x${pc}$`;\n  const stem = `다음 그림과 같이 가로의 길이가 $x+${p}$, 넓이가 $x^{2}${B}x${C}$인 직사각형의 둘레의 길이를 고르시오.`;\n  let body = `<rect x=\"35\" y=\"25\" width=\"140\" height=\"80\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.text(105, 65, `x²${B}x${C}`, { fs: 12 });\n  body += PT.text(105, 120, `x+${p}`, { fs: 12 });\n  const figure = PT.svg(210, 138, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$2x${B}$`, `$4x+${-pc}$`, `$4x${pc - 4}$`, `$2x+${p}$`\n  ]);\n  const solution = `세로의 길이는 $x-${q}$이므로 둘레는 $2\\\\{(x+${p})+(x-${q})\\\\}=4x${pc}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_542":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(1, 4), q = randInt(p + 2, 9);\n  const ans = q - p;\n  const stem = `$${p}<a<${q}$일 때, $\\\\sqrt{a^{2}-${2 * p}a+${p * p}}+\\\\sqrt{a^{2}-${2 * q}a+${q * q}}$을 간단히 한 값을 구하시오.`;\n  const solution = `$a-${p}>0$, $a-${q}<0$이므로 $(a-${p})+(${q}-a)=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_543":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const corr = `$ax+ay-${k}bx-${k}by$`;\n  const stem = `$(a-${k}b)(x+y)$를 전개한 식을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$ax-ay+${k}bx-${k}by$`,\n    `$ax-ay-${k}bx-${k}by$`,\n    `$ax+ay+${k}bx+${k}by$`,\n    `$ax+ay+${k}bx-${k}by$`\n  ]);\n  const solution = `분배법칙으로 전개하면 $ax+ay-${k}bx-${k}by$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_544":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 6), a = randInt(2, 6);\n  const c = q * a;\n  const stem = `$(${p}x+${q})(y-a)$를 전개한 식에서 상수항이 $-${c}$일 때, 상수 $a$의 값을 구하시오.`;\n  const solution = `상수항은 $-${q}a=-${c}$이므로 $a=${a}$이다.`;\n  return { stem, choices: [], answer: String(a), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_545":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(3, 6), q = randInt(2, 4);\n  const a = 2 * p * q, b = q * q, ans = a - b;\n  const stem = `$(${p}x+${q}y)^{2}=${p * p}x^{2}+axy+by^{2}$일 때, 상수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`;\n  const solution = `$a=2\\\\cdot ${p}\\\\cdot ${q}=${a}$, $b=${q}^{2}=${b}$이므로 $a-b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_546":"return (function() {\n  const _l_res = (function() {\n  const pairs = [[2, 5], [3, 5], [2, 7], [3, 7]];\n  const [p, q] = pick(pairs);\n  const a = p + q, b = -2, ansVal = a - b;\n  const stem = `$(\\\\sqrt{${p}}-\\\\sqrt{${q}})^{2}=a+b\\\\sqrt{${p * q}}$일 때, 유리수 $a$, $b$에 대하여 $a-b$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${a + b}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${ansVal + 4}$`\n  ]);\n  const solution = `$(\\\\sqrt{${p}}-\\\\sqrt{${q}})^{2}=${a}-2\\\\sqrt{${p * q}}$이므로 $a=${a}$, $b=-2$, $a-b=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_547":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 6), p = randInt(3, 8);\n  const b = a + p, c = a * p, ansVal = a + b;\n  const stem = `$(x-a)(x-${p})=x^{2}-bx+${c}$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 2}$`, `$${ansVal - 1}$`, `$${ansVal + 1}$`, `$${ansVal + 2}$`\n  ]);\n  const solution = `$${p}a=${c}$에서 $a=${a}$, $b=${a}+${p}=${b}$이므로 $a+b=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_548":"return (function() {\n  const _l_res = (function() {\n  const base = pick([200, 300, 400]), d = randInt(2, 5);\n  const ans = base * base - d * d;\n  const stem = `곱셈 공식을 이용하여 $${base + d}\\\\times ${base - d}$을 계산한 값을 구하시오.`;\n  const solution = `$(${base}+${d})(${base}-${d})=${base}^{2}-${d}^{2}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_549":"return (function() {\n  const _l_res = (function() {\n  const cands = [\n    { r: 5, k: 2, a: 9, b: -4 },                            \n    { r: 10, k: 3, a: 19, b: -6 },                              \n    { r: 3, k: 1, a: 2, b: -1 },                            \n    { r: 6, k: 2, a: 5, b: -2 }                              \n  ];\n  const c = pick(cands);\n  const ans = c.a + c.b;\n  const stem = `$\\\\dfrac{\\\\sqrt{${c.r}}-${c.k}}{\\\\sqrt{${c.r}}+${c.k}}$의 분모를 유리화한 결과가 $a+b\\\\sqrt{${c.r}}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  const solution = `분모를 유리화하면 $${c.a}${c.b === -1 ? '-' : c.b}\\\\sqrt{${c.r}}$이므로 $a=${c.a}$, $b=${c.b}$, $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_550":"return (function() {\n  const _l_res = (function() {\n  const k = pick([8, 16]);\n  const expr = k === 8 ? `(2-1)(2+1)(2^{2}+1)(2^{4}+1)` : `(2-1)(2+1)(2^{2}+1)(2^{4}+1)(2^{8}+1)`;\n  const stem = `$${expr}=2^{□}-1$일 때, □ 안에 알맞은 수를 고르시오.`;\n  const { choices, answer } = makeChoices(`$${k}$`, [`$4$`, `$6$`, `$10$`, `$${k === 8 ? 16 : 8}$`]);\n  const solution = `합차 공식을 차례로 적용하면 $2^{${k}}-1$이므로 □ 안의 수는 $${k}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_551":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5), p = randInt(2, 5), q = randInt(1, 3);\n                                              \n  const A = k * k, B = k * (p - q), C = -p * q;\n  const bs = B >= 0 ? `+${B}x` : `${B}x`;\n  const corr = `$${A}x^{2}${bs}${C}$`;\n  const stem = `다음 그림에서 색칠한 직사각형의 넓이를 고르시오.`;\n  let body = `<rect x=\"35\" y=\"25\" width=\"100\" height=\"100\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/>`;\n  body += `<rect x=\"35\" y=\"25\" width=\"130\" height=\"80\" fill=\"#cbd5e1\" fill-opacity=\"0.7\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.text(85, 15, `${k}x`, { fs: 12 });\n  body += PT.text(150, 15, `${p}`, { fs: 12 });\n  body += PT.text(20, 65, `${k}x`, { fs: 12 });\n  body += PT.text(20, 115, `${q}`, { fs: 12 });\n  const figure = PT.svg(195, 145, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$${A}x^{2}${-B >= 0 ? '+' + (-B) : -B}x${C}$`,\n    `$${A}x^{2}${bs}+${-C}$`,\n    `$${A}x^{2}+${k * (p + q)}x${C}$`,\n    `$${A}x^{2}${C}$`\n  ]);\n  const solution = `색칠한 직사각형의 넓이는 $(${k}x+${p})(${k}x-${q})=${A}x^{2}${bs}${C}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_552":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 5), r = pick([2, 3, 5, 7]);\n  const k = 4 * m;\n  const stem = `$x=${m}+\\\\sqrt{${r}}$, $y=${m}-\\\\sqrt{${r}}$일 때, $x^{2}-y^{2}$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${k}\\\\sqrt{${r}}$`, [\n    `$${2 * m}\\\\sqrt{${r}}$`, `$${4 * m}$`, `$${2 * m}$`, `$${2 * k}\\\\sqrt{${r}}$`\n  ]);\n  const solution = `$x^{2}-y^{2}=(x+y)(x-y)=${2 * m}\\\\times 2\\\\sqrt{${r}}=${k}\\\\sqrt{${r}}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_553":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(3, 6), r = randInt(2, 4), b = -randInt(2, 5);\n  const a = p * b + q * r, c = q * b, ansVal = a - b;\n  const stem = `$${p * r}x^{2}+ax${c}=(${p}x+${q})(${r}x+b)$일 때, 상수 $a$, $b$에 대하여 $a-b$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 3}$`, `$${ansVal + 3}$`, `$${a + b}$`, `$${-ansVal}$`\n  ]);\n  const solution = `$${q}b=${c}$에서 $b=${b}$, $a=${p}\\\\cdot(${b})+${q}\\\\cdot ${r}=${a}$이므로 $a-b=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_554":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(p + 2, 9);\n  const ans = q - p;\n  const stem = `$${p}<a<${q}$일 때, $\\\\sqrt{${p * p}-${2 * p}a+a^{2}}+\\\\sqrt{a^{2}-${2 * q}a+${q * q}}$을 간단히 한 값을 구하시오.`;\n  const solution = `$a-${p}>0$, $a-${q}<0$이므로 $(a-${p})+(${q}-a)=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_555":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 4), r = randInt(2, 5);\n                                                                    \n  const xy = p * q - 1, pr = p * r;\n  const corr = `$${q}x^{2}+${xy}xy-${p}y^{2}+${r}x+${pr}y$`;\n  const stem = `$(x+${p}y)(${q}x-y+${r})$을 전개한 식을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$${q}x^{2}+${xy}xy+${p}y^{2}+${r}x+${pr}y$`,\n    `$${q}x^{2}+${xy + 2}xy-${p}y^{2}+${r}x+${pr}y$`,\n    `$${q}x^{2}+${xy}xy-${p}y^{2}+${r}x+${r}y$`,\n    `$${q}x^{2}-${xy}xy-${p}y^{2}+${r}x+${pr}y$`\n  ]);\n  const solution = `전개하여 정리하면 $${q}x^{2}+${xy}xy-${p}y^{2}+${r}x+${pr}y$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_556":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(2, 5), r = randInt(3, 5), a = -randInt(2, 6);\n  const c = q * a, xCoef = p * a + q * r;\n  const stem = `상수 $a$에 대하여 $(${p}x+${q})(${r}x+a)$를 전개하면 상수항이 $${c}$이다. 이 전개식에서 $x$의 계수를 고르시오.`;\n  const { choices, answer } = makeChoices(`$${xCoef}$`, [\n    `$${-xCoef}$`, `$${xCoef - 4}$`, `$${xCoef + 4}$`, `$${p * r}$`\n  ]);\n  const solution = `$${q}a=${c}$에서 $a=${a}$이므로 $x$의 계수는 $${p}\\\\times(${a})+${q}\\\\times ${r}=${xCoef}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_557":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(1, 3);\n                                                                  \n  const ansVal = (q - p) * (q - p);\n  const qs = q === 1 ? 'y' : `${q}y`;\n  const stem = `상수 $a$, $b$, $c$에 대하여 $(-${p}x+${qs})^{2}=ax^{2}+bxy+cy^{2}$일 때, $a+b+c$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$-${ansVal}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${(p + q) * (p + q)}$`\n  ]);\n  const solution = `$x=1$, $y=1$을 대입하면 $a+b+c=(-${p}+${q})^{2}=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_558":"return (function() {\n  const _l_res = (function() {\n  const pairs = [[7, 3], [5, 3], [7, 2], [5, 2]];\n  const [p, q] = pick(pairs);\n  const c = randInt(2, 3);\n                                                        \n  const m = p + c * c * q, n = p * q, ans = m + n;\n  const stem = `$(\\\\sqrt{${p}}-${c}\\\\sqrt{${q}})^{2}=m-${2 * c}\\\\sqrt{n}$일 때, 양수 $m$, $n$에 대하여 $m+n$의 값을 구하시오.`;\n  const solution = `전개하면 $${m}-${2 * c}\\\\sqrt{${n}}$이므로 $m=${m}$, $n=${n}$, $m+n=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_559":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(2, 4), r = randInt(3, 6), a = randInt(2, 5);\n                                                \n  const b = a * q - p * r, c = a * r, ans = a + b;\n  const stem = `$(${p}x+a)(${q}x-${r})=${p * q}x^{2}+bx-${c}$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  const solution = `$-${r}a=-${c}$에서 $a=${a}$, $b=${a}\\\\times ${q}-${p}\\\\times ${r}=${b}$이므로 $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_560":"return (function() {\n  const _l_res = (function() {\n  const base = pick([100, 200]), p = randInt(1, 4), q = randInt(p + 1, 8);\n  const corr = `$(x+a)(x+b)=x^{2}+(a+b)x+ab$`;\n  const stem = `$${base + p}\\\\times ${base + q}$의 계산을 편리하게 하기 위해 필요한 곱셈 공식을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$(a+b)(a-b)=a^{2}-b^{2}$`,\n    `$(a-b)^{2}=a^{2}-2ab+b^{2}$`,\n    `$(a+b)^{2}=a^{2}+2ab+b^{2}$`,\n    `$(x-a)(x-b)=x^{2}-(a+b)x+ab$`\n  ]);\n  const solution = `$(${base}+${p})(${base}+${q})$이므로 $(x+a)(x+b)=x^{2}+(a+b)x+ab$가 필요하다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_561":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(3, 7), q = randInt(1, p - 1);\n                                            \n  const b1 = p, b2 = q, b3 = 100 * (p - q);\n  const ans = b1 + b2 + b3;\n  const stem = `다음은 $${100 + p}\\\\times ${100 - q}$을 계산하는 과정이다. $${100 + p}\\\\times ${100 - q}=(100+\\\\square)(100-\\\\square)=10000+\\\\square-${p * q}$일 때, $\\\\square$ 안에 들어갈 세 수의 합을 구하시오.`;\n  const solution = `세 $\\\\square$에 들어갈 수는 차례로 $${b1}$, $${b2}$, $${b3}$이므로 합은 $${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_562":"return (function() {\n  const _l_res = (function() {\n  const cands = [\n    { p: 7, q: 5, k: 2 },                                 \n    { p: 5, q: 3, k: 2 },               \n    { p: 11, q: 7, k: 1 },             \n    { p: 6, q: 2, k: 1 }                                                   \n  ];\n  const s = pick([\n    { p: 7, q: 5, c: 2 },\n    { p: 5, q: 3, c: 2 },\n    { p: 13, q: 11, c: 2 }\n  ]);\n  const r = s.p * s.q;\n  const corr = `$-${s.c}\\\\sqrt{${r}}$`;\n  const stem = `$\\\\dfrac{\\\\sqrt{${s.p}}-\\\\sqrt{${s.q}}}{\\\\sqrt{${s.p}}+\\\\sqrt{${s.q}}}-\\\\dfrac{\\\\sqrt{${s.p}}+\\\\sqrt{${s.q}}}{\\\\sqrt{${s.p}}-\\\\sqrt{${s.q}}}$을 계산한 값을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$-\\\\sqrt{${r}}$`, `$${s.c}\\\\sqrt{${r}}$`, `$-12$`, `$12$`\n  ]);\n  const solution = `통분하면 $\\\\dfrac{(\\\\sqrt{${s.p}}-\\\\sqrt{${s.q}})^{2}-(\\\\sqrt{${s.p}}+\\\\sqrt{${s.q}})^{2}}{${s.p}-${s.q}}=\\\\dfrac{-4\\\\sqrt{${r}}}{2}=-2\\\\sqrt{${r}}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_563":"return (function() {\n  const _l_res = (function() {\n  const m = pick([8, 16, 32]);\n  const n = -1, ansVal = m + n;\n  const expr = m === 8\n    ? `(x-1)(x+1)(x^{2}+1)(x^{4}+1)`\n    : (m === 16 ? `(x-1)(x+1)(x^{2}+1)(x^{4}+1)(x^{8}+1)` : `(x-1)(x+1)(x^{2}+1)(x^{4}+1)(x^{8}+1)(x^{16}+1)`);\n  const stem = `상수 $m$, $n$에 대하여 $${expr}=x^{m}+n$일 때, $m+n$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$-${m}$`, `$-${ansVal}$`, `$${m}$`, `$${m + 1}$`\n  ]);\n  const solution = `합차 공식을 연쇄 적용하면 $x^{${m}}-1$이므로 $m=${m}$, $n=-1$, $m+n=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_564":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4), p = randInt(1, 3), m = randInt(3, 5), q = randInt(1, 3);\n                                                             \n                                       \n                                                                                       \n  const A = 2 * k * m - 2 * k * k, B = 2 * k * q + p * m, C = p * q;\n  const corr = `$${A}x^{2}+${B}x+${C}$`;\n  const stem = `다음 그림과 같은 집 설계도에서 정사각형인 두 방의 크기는 같다. 이때 방 $2$개를 제외한 부분의 넓이를 $x$에 관한 식으로 나타낸 것을 고르시오.`;\n  let body = `<rect x=\"30\" y=\"25\" width=\"160\" height=\"100\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += `<rect x=\"30\" y=\"25\" width=\"60\" height=\"60\" fill=\"#ffffff\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += `<rect x=\"130\" y=\"25\" width=\"60\" height=\"60\" fill=\"#ffffff\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(60, 55, `방1`, { fs: 11 });\n  body += PT.text(160, 55, `방2`, { fs: 11 });\n  body += PT.text(60, 15, `${k}x`, { fs: 11 });\n  body += PT.text(110, 15, `${p}`, { fs: 11 });\n  body += PT.text(160, 15, `${k}x`, { fs: 11 });\n  body += PT.text(208, 75, `${m}x+${q}`, { fs: 11 });\n  const figure = PT.svg(235, 140, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$${A}x^{2}+${B - 4}x+${C}$`,\n    `$${A}x^{2}+${B}x+${C + 2}$`,\n    `$${2 * k * m}x^{2}+${B}x+${C}$`,\n    `$${A + 2}x^{2}+${B}x+${C}$`\n  ]);\n  const solution = `전체 넓이 $(${2 * k}x+${p})(${m}x+${q})$에서 두 방의 넓이 $2(${k}x)^{2}$을 빼면 $${A}x^{2}+${B}x+${C}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_565":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 5), rad = m * m + 1;\n                                           \n  const ansVal = 4 * rad;\n  const stem = `$x=\\\\dfrac{1}{\\\\sqrt{${rad}}+${m}}$, $y=\\\\dfrac{1}{\\\\sqrt{${rad}}-${m}}$일 때, $x^{2}+2xy+y^{2}$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${4 * m * m}$`, `$${ansVal - 4}$`, `$${ansVal + 4}$`, `$${2 * rad}$`\n  ]);\n  const solution = `$x=\\\\sqrt{${rad}}-${m}$, $y=\\\\sqrt{${rad}}+${m}$이므로 $x^{2}+2xy+y^{2}=(x+y)^{2}=(2\\\\sqrt{${rad}})^{2}=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_566":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(1, 3), r = randInt(2, 4), s = randInt(3, 6);\n                                                \n  const A = p * r, B = p * s - q * r, C = q * s;\n  const px = 2 * (p + r), pc = 2 * (s - q);\n  const bs = B >= 0 ? `+${B}a` : `${B}a`;\n  const pcs = pc >= 0 ? `+${pc}` : `${pc}`;\n  const corr = `$${px}a${pcs}$`;\n  const stem = `넓이가 $${A}a^{2}${bs}-${C}$인 직사각형 모양의 동물원이 있다. 이 동물원의 세로의 길이가 $${p}a-${q}$일 때, 둘레의 길이를 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$${p + r}a+${s - q}$`, `$${px}a+${s - q}$`, `$${px}a+${pc + 4}$`, `$${px + 2}a${pcs}$`\n  ]);\n  const solution = `가로의 길이는 $${r}a+${s}$이므로 둘레의 길이는 $2\\\\{(${p}a-${q})+(${r}a+${s})\\\\}=${px}a${pcs}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_567":"return (function() {\n  const _l_res = (function() {\n  const B = randInt(2, 5), p = randInt(2, 4), C = -randInt(1, 3);\n                                                           \n  const xCoef = C - p * B, A = -p * C, ansVal = A + B + C;\n  const stem = `상수 $A$, $B$, $C$에 대하여 $${B}x^{2}${xCoef}x+A=(x-${p})(Bx+C)$일 때, $A+B+C$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${-ansVal}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${B + C - A}$`\n  ]);\n  const solution = `$B=${B}$, $C-${p * B}=${xCoef}$에서 $C=${C}$, $A=-${p}\\\\times(${C})=${A}$이므로 $A+B+C=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_568":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(2, 5), r = randInt(2, 5), s = randInt(2, 4);\n                                                                               \n  const a = r - p, b = p * s + q * r, ansVal = a + b;\n  const stem = `$(x-${p}y+${q})(x+${r}y-${s})$를 전개한 식에서 $xy$의 계수를 $a$, $y$의 계수를 $b$라고 할 때, $a+b$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 4}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${b - a}$`\n  ]);\n  const solution = `$a=${r}-${p}=${a}$, $b=${p * s}+${q * r}=${b}$이므로 $a+b=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_569":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const corr = `$(a-${k}b)(-a-${k}b)$`;\n  const stem = `다음 중에서 $(a+${k}b)(${k}b-a)$와 전개식이 같은 것을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$(a+${k}b)(a-${k}b)$`,\n    `$(a+b)(b-a)$`,\n    `$(a-${k}b)^{2}$`,\n    `$(${k}b-a)^{2}$`\n  ]);\n  const solution = `$(a+${k}b)(${k}b-a)=${k * k}b^{2}-a^{2}=(a-${k}b)(-a-${k}b)$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_570":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(3, 6), d = randInt(3, 8);\n  const ans = d * d;\n  const stem = `다음 그림과 같이 한 변의 길이가 $${k}x\\\\,\\\\mathrm{cm}$인 정사각형의 가로의 길이를 $${d}\\\\,\\\\mathrm{cm}$ 늘이고 세로의 길이를 $${d}\\\\,\\\\mathrm{cm}$ 줄여서 직사각형을 만들었다. 원래의 정사각형의 넓이와 새로 만든 직사각형의 넓이의 차는 몇 $\\\\mathrm{cm}^{2}$인지 구하시오. (단, 단위는 제외하고 숫자만 쓰시오.)`;\n  let body = `<rect x=\"35\" y=\"25\" width=\"90\" height=\"90\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/>`;\n  body += `<rect x=\"35\" y=\"25\" width=\"120\" height=\"70\" fill=\"#cbd5e1\" fill-opacity=\"0.7\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.text(80, 15, `${k}x cm`, { fs: 11 });\n  body += PT.text(140, 15, `${d} cm`, { fs: 11 });\n  body += PT.text(18, 70, `${k}x cm`, { fs: 11 });\n  body += PT.text(18, 106, `${d} cm`, { fs: 11 });\n  const figure = PT.svg(185, 130, body);\n  const solution = `넓이의 차는 $(${k}x)^{2}-(${k}x+${d})(${k}x-${d})=${d * d}\\\\,\\\\mathrm{cm}^{2}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_571":"return (function() {\n  const _l_res = (function() {\n  const n = randInt(2015, 3030);\n  const corr = `$(a+b)(a-b)=a^{2}-b^{2}$`;\n  const stem = `$\\\\dfrac{${n + 1}\\\\times ${n - 1}+1}{${n}}$을 계산할 때, 가장 편리한 곱셈 공식을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$(a+b)^{2}=a^{2}+2ab+b^{2}$`,\n    `$(a-b)^{2}=a^{2}-2ab+b^{2}$`,\n    `$(x+a)(x+b)=x^{2}+(a+b)x+ab$`,\n    `$(ax+b)(cx+d)=acx^{2}+(ad+bc)x+bd$`\n  ]);\n  const solution = `$${n + 1}\\\\times ${n - 1}=(${n}+1)(${n}-1)$이므로 $(a+b)(a-b)=a^{2}-b^{2}$이 가장 편리하다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_572":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const corr = `$(-x+${k})(-x-${k})=x^{2}-${k * k}$`;\n  const stem = `다음 중 옳은 것을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$(-x+y)^{2}=x^{2}+2xy+y^{2}$`,\n    `$(3x-${k}y)^{2}=9x^{2}-${k * k}y^{2}$`,\n    `$(x-${k})(x+4)=x^{2}+3x-${4 * k}$`,\n    `$(2x+1)(5x-1)=10x^{2}+7x-1$`\n  ]);\n  const solution = `$(-x+${k})(-x-${k})=(-x)^{2}-${k}^{2}=x^{2}-${k * k}$이 옳다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_573":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 4), n = randInt(6, 12), k = randInt(3, 5), t = randInt(5, 10);\n  const w1 = pick([1, 2]), w2 = pick([1, 2]);\n                                                  \n  const ans = (m + n - w1) * (k + t - w2);\n  const stem = `다음 그림과 같이 가로, 세로의 길이가 $(${m}a+${n})\\\\,\\\\mathrm{m}$, $(${k}a+${t})\\\\,\\\\mathrm{m}$인 직사각형 모양의 화단에 폭이 $${w1}\\\\,\\\\mathrm{m}$, $${w2}\\\\,\\\\mathrm{m}$로 일정한 길을 만들었다. 길을 제외한 화단의 넓이를 전개한 식을 $pa^{2}+qa+r$라고 할 때, $p+q+r$의 값을 구하시오.`;\n  let body = `<rect x=\"35\" y=\"20\" width=\"165\" height=\"95\" fill=\"#bbf7d0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<rect x=\"35\" y=\"60\" width=\"165\" height=\"16\" fill=\"#ffffff\" stroke=\"#111\" stroke-width=\"1\"/>`;\n  body += `<rect x=\"110\" y=\"20\" width=\"14\" height=\"95\" fill=\"#ffffff\" stroke=\"#111\" stroke-width=\"1\"/>`;\n  body += PT.text(117, 130, `(${m}a+${n}) m`, { fs: 11 });\n  body += PT.text(222, 68, `(${k}a+${t}) m`, { fs: 11 });\n  body += PT.text(117, 11, `${w1} m`, { fs: 10 });\n  body += PT.text(20, 68, `${w2} m`, { fs: 10 });\n  const figure = PT.svg(250, 145, body);\n  const solution = `길을 제외한 넓이는 $(${m}a+${n - w1})(${k}a+${t - w2})$이므로 $a=1$을 대입하면 $p+q+r=${m + n - w1}\\\\times ${k + t - w2}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_574":"return (function() {\n  const _l_res = (function() {\n  const cands = [\n    { p: 5, q: 3 },                                                              \n    { p: 7, q: 5 },     \n    { p: 6, q: 2 },                                                                                   \n    { p: 11, q: 7 }                                \n  ];\n  const s = pick([\n    { p: 5, q: 3 },\n    { p: 7, q: 5 },\n    { p: 11, q: 9 },\n    { p: 13, q: 11 }\n  ]);\n  const stem = `$x=\\\\dfrac{1}{\\\\sqrt{${s.p}}+\\\\sqrt{${s.q}}}$, $y=\\\\dfrac{1}{\\\\sqrt{${s.p}}-\\\\sqrt{${s.q}}}$일 때, $x^{2}+2xy+y^{2}$의 값을 구하시오.`;\n  const solution = `$x=\\\\dfrac{\\\\sqrt{${s.p}}-\\\\sqrt{${s.q}}}{2}$, $y=\\\\dfrac{\\\\sqrt{${s.p}}+\\\\sqrt{${s.q}}}{2}$이므로 $x^{2}+2xy+y^{2}=(x+y)^{2}=(\\\\sqrt{${s.p}})^{2}=${s.p}$이다.`;\n  return { stem, choices: [], answer: String(s.p), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_575":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(2, 5), r = randInt(1, 3);\n                                                    \n  const A = p, B = p * q - r, C = q * r;\n  const px = 2 * (1 + p), py = 2 * (q - r);\n  const pys = py >= 0 ? `+${py}y` : `${py}y`;\n  const corr = `$${px}x${pys}$`;\n  const stem = `다음 그림과 같이 넓이가 $${A}x^{2}+${B}xy-${C}y^{2}$인 직사각형 모양의 액자가 있다. 이 액자의 가로의 길이가 $x+${q}y$일 때, 둘레의 길이를 고르시오.`;\n  let body = `<rect x=\"35\" y=\"25\" width=\"150\" height=\"85\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.text(110, 125, `x+${q}y`, { fs: 12 });\n  const figure = PT.svg(220, 145, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$${1 + p}x+${q - r}y$`, `$${px - 2}x${pys}$`, `$${px}x+${py + 4}y$`, `$${px + 2}x${pys}$`\n  ]);\n  const solution = `세로의 길이는 $${p}x-${r === 1 ? '' : r}y$이므로 둘레의 길이는 $2\\\\{(x+${q}y)+(${p}x-${r === 1 ? '' : r}y)\\\\}=${px}x${pys}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_576":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(3, 6), r = randInt(2, 4), a = randInt(2, 5);\n                                                                                              \n  const b = -p * a, ans = a * b;\n  const stem = `$a$, $b$가 상수이고 $(${p}x+${q})(${r}x-ay)$를 전개하면 $${p * r}x^{2}+${q * r}x+bxy-${q * a}y$일 때, $ab$의 값을 구하시오.`;\n  const solution = `$-${q}a=-${q * a}$에서 $a=${a}$, $b=-${p}a=${b}$이므로 $ab=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_577":"return (function() {\n  const _l_res = (function() {\n  const a2 = pick([16, 32, 48]), b2 = pick([18, 27, 36, 54]);\n                                               \n  const ansVal = (9 * a2) / 16 - (4 * b2) / 9;\n  const stem = `$a^{2}=${a2}$, $b^{2}=${b2}$일 때, $\\\\left(\\\\dfrac{3}{4}a+\\\\dfrac{2}{3}b\\\\right)\\\\left(\\\\dfrac{3}{4}a-\\\\dfrac{2}{3}b\\\\right)$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 4}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${ansVal + 4}$`\n  ]);\n  const solution = `$\\\\dfrac{9}{16}a^{2}-\\\\dfrac{4}{9}b^{2}=\\\\dfrac{9}{16}\\\\times ${a2}-\\\\dfrac{4}{9}\\\\times ${b2}=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_578":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 6), A = -randInt(3, 9);\n  const c = -p * A, B = p + A, ans = A - B;\n  const stem = `$A$, $B$가 상수이고 $(x+${p})(x+A)$를 전개하면 $x^{2}+Bx-${c}$일 때, $A-B$의 값을 구하시오.`;\n  const solution = `$${p}A=-${c}$에서 $A=${A}$, $B=${p}+(${A})=${B}$이므로 $A-B=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_579":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(2, 5), r = randInt(2, 4);\n                                                            \n  const ansVal = (2 * (-1) - q) * (p * (-1) + 3) - 3 * (-1 - r) * (-2);\n  const stem = `$A$, $B$, $C$가 상수이고 $(2x-${q})(${p}x+3)-3(x-${r})(x-1)$을 계산한 식이 $Ax^{2}+Bx+C$일 때, $A-B+C$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${-ansVal}$`, `$${ansVal + 4}$`, `$${ansVal + 8}$`, `$${ansVal - 4}$`\n  ]);\n  const solution = `주어진 식을 전개한 뒤 $x=-1$을 대입하면 $A-B+C=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_580":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(3, 6), q = randInt(1, 3), r = randInt(2, 4), s = randInt(2, 5);\n  const w = 1;\n                                                              \n  const ans = (p - q - w) * (r + s - w);\n  const stem = `다음 그림과 같이 가로의 길이가 $${p}a-${q}$, 세로의 길이가 $${r}a+${s}$인 직사각형 모양의 화단 안에 폭이 $${w}$인 길을 만들었다. 길을 제외한 화단의 넓이를 전개한 식을 $pa^{2}+qa+r$라고 할 때, $p+q+r$의 값을 구하시오.`;\n  let body = `<rect x=\"35\" y=\"20\" width=\"160\" height=\"90\" fill=\"#bbf7d0\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<rect x=\"35\" y=\"58\" width=\"160\" height=\"14\" fill=\"#ffffff\" stroke=\"#111\" stroke-width=\"1\"/>`;\n  body += `<rect x=\"108\" y=\"20\" width=\"14\" height=\"90\" fill=\"#ffffff\" stroke=\"#111\" stroke-width=\"1\"/>`;\n  body += PT.text(115, 125, `${p}a-${q}`, { fs: 11 });\n  body += PT.text(215, 65, `${r}a+${s}`, { fs: 11 });\n  body += PT.text(115, 11, `${w}`, { fs: 10 });\n  const figure = PT.svg(240, 140, body);\n  const solution = `길을 제외한 넓이는 $(${p}a-${q + w})(${r}a+${s - w})$이므로 $a=1$을 대입하면 $p+q+r=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_581":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 5), r = pick([2, 3, 5]), c = randInt(5, 12);\n                                                                      \n  const ansVal = r - m * m + c;\n  const stem = `$x=${m}+\\\\sqrt{${r}}$일 때, $x^{2}-${2 * m}x+${c}$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$2\\\\sqrt{${r}}$`, `$${ansVal + 2}$`, `$3\\\\sqrt{${r}}$`, `$${ansVal + 4}$`\n  ]);\n  const solution = `$(x-${m})^{2}=${r}$에서 $x^{2}-${2 * m}x=${r - m * m}$이므로 $x^{2}-${2 * m}x+${c}=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_582":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), C = randInt(3, 7);\n  const A = p * p, B = C * C, mid = 2 * p * C, ans = A + B - C;\n  const stem = `$A$, $B$, $C$가 상수이고 $Ax^{2}+${mid}x+B=(${p}x+C)^{2}$일 때, $A+B-C$의 값을 구하시오.`;\n  const solution = `$A=${A}$, $2\\\\cdot ${p}C=${mid}$에서 $C=${C}$, $B=${B}$이므로 $A+B-C=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_583":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(3010, 3030), d = randInt(2, 6);\n  const stem = `$${a - d}\\\\times ${a + d}+${d * d}$이 어떤 자연수의 제곱일 때, 그 자연수를 고르시오.`;\n  const { choices, answer } = makeChoices(`$${a}$`, [\n    `$${a - 4}$`, `$${a - 2}$`, `$${a + 2}$`, `$${a + 4}$`\n  ]);\n  const solution = `$(${a}-${d})(${a}+${d})+${d}^{2}=${a}^{2}$이므로 구하는 자연수는 $${a}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_584":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(2, 5), r = randInt(2, 4), s = randInt(1, 3);\n  const A = p * r, B = p * s - q * r, C = q * s;\n  const px = 2 * (p + r), pc = 2 * (s - q);\n  const bs = B === 0 ? '' : (B === 1 ? '+a' : (B === -1 ? '-a' : (B > 0 ? `+${B}a` : `${B}a`)));\n  const pcs = pc === 0 ? '' : (pc > 0 ? `+${pc}` : `${pc}`);\n  const corr = `$${px}a${pcs}$`;\n  const stem = `다음 그림은 $3$학년 어떤 학급의 교실 평면도를 나타낸 것이다. 이 교실은 넓이가 $${A}a^{2}${bs}-${C}$인 직사각형 모양이고, 가로의 길이가 $${p}a-${q}$일 때, 교실의 둘레의 길이를 고르시오.`;\n  let body = `<rect x=\"35\" y=\"25\" width=\"150\" height=\"85\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.text(110, 68, `교실`, { fs: 13 });\n  body += PT.text(110, 125, `${p}a-${q}`, { fs: 12 });\n  const figure = PT.svg(220, 145, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$${p + r}a${s - q >= 0 ? '+' + (s - q) : (s - q)}$`,\n    `$${px}a+${Math.abs(pc) + 2}$`,\n    `$${px}a${pc - 4}$`,\n    `$${px + 2}a${pcs}$`\n  ]);\n  const solution = `세로의 길이는 $${r}a+${s}$이므로 둘레는 $2\\\\{(${p}a-${q})+(${r}a+${s})\\\\}=${px}a${pcs}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_585":"return (function() {\n  const _l_res = (function() {\n                                                            \n  const a = randInt(2, 4), b = randInt(1, 3), c = randInt(1, 3);\n  const n2 = a, n1 = a * c + b, n0 = b * c;\n  const sx = a + 1, sc = b + c;\n  const corr = `$${sx}x+${sc}$`;\n  const stem = `다음 그림의 모든 직사각형을 겹치지 않게 이어 붙여 새로운 직사각형을 만들었다. 새로운 직사각형의 가로와 세로의 길이의 합을 고르시오.`;\n  let body = PT.text(15, 25, `x²: ${n2}개, x: ${n1}개, 1: ${n0}개`, { fs: 12, anchor: 'start' });\n  body += `<rect x=\"20\" y=\"45\" width=\"36\" height=\"36\" fill=\"#93c5fd\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(38, 63, `x²`, { fs: 11 });\n  body += `<rect x=\"70\" y=\"45\" width=\"14\" height=\"36\" fill=\"#fde68a\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(77, 63, `x`, { fs: 10 });\n  body += `<rect x=\"98\" y=\"56\" width=\"14\" height=\"14\" fill=\"#fca5a5\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(105, 63, `1`, { fs: 10 });\n  const figure = PT.svg(250, 95, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$${sx}x+${sc - 2}$`, `$${sx}x+${sc - 1}$`, `$${sx - 1}x+${sc + 1}$`, `$${sx + 1}x+${sc}$`\n  ]);\n  const solution = `넓이의 합이 $${n2}x^{2}+${n1}x+${n0}=(${a}x+${b})(x+${c})$이므로 가로와 세로의 합은 $${sx}x+${sc}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_586":"return (function() {\n  const _l_res = (function() {\n                                                                                            \n  const cands = [\n    { p: 3, q: 5, k: 20, ab: 35, sumSq: 74 },         \n    { p: 2, q: 3, k: 15, ab: 21, sumSq: 58 },         \n    { p: 3, q: 4, k: 18, ab: 30, sumSq: 61 }          \n  ];\n  const s = pick(cands);\n  const stem = `한 자리 자연수 $a$, $b$에 대하여 $(ax+${s.p})(-${s.q}x+b)$를 전개하면 $x$의 계수가 $${s.k}$일 때, $a^{2}+b^{2}$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${s.sumSq}$`, [\n    `$${s.sumSq - 22}$`, `$${s.sumSq - 13}$`, `$${s.sumSq + 11}$`, `$${s.sumSq + 26}$`\n  ]);\n  const solution = `$ab-${s.p * s.q}=${s.k}$에서 $ab=${s.ab}$이므로 한 자리 자연수 $a$, $b$의 제곱의 합은 $${s.sumSq}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_587":"return (function() {\n  const _l_res = (function() {\n  const c1 = randInt(2, 5), c2 = -randInt(1, 3);\n  const a1 = 1, b1 = c1, a2 = 1, b2 = c2;\n  const a3 = 2, b3 = randInt(1, 4), a4 = 1, b4 = -randInt(2, 5);\n  const a5 = 3, b5 = -randInt(1, 3), a6 = -1, b6 = randInt(2, 4);\n                                                                     \n  const ans = (a1 + b1) * (a2 + b2) + (a3 + b3) * (a4 + b4) + (a5 + b5) * (a6 + b6);\n  const stem = `다음 전개도를 접어서 만든 정육면체에서 서로 마주 보는 면에 적혀 있는 두 일차식의 곱을 $A$, $B$, $C$라고 하자. $A+B+C$를 전개한 식이 $px^{2}+qx+r$일 때, $p+q+r$의 값을 구하시오.`;\n  let body = `<rect x=\"70\" y=\"15\" width=\"46\" height=\"46\" fill=\"#f8fafc\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += `<rect x=\"24\" y=\"61\" width=\"46\" height=\"46\" fill=\"#f8fafc\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += `<rect x=\"70\" y=\"61\" width=\"46\" height=\"46\" fill=\"#f8fafc\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += `<rect x=\"116\" y=\"61\" width=\"46\" height=\"46\" fill=\"#f8fafc\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += `<rect x=\"162\" y=\"61\" width=\"46\" height=\"46\" fill=\"#f8fafc\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += `<rect x=\"70\" y=\"107\" width=\"46\" height=\"46\" fill=\"#f8fafc\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(93, 38, `x+${b1}`, { fs: 10 });\n  body += PT.text(93, 130, `x${b2}`, { fs: 10 });\n  body += PT.text(47, 84, `2x+${b3}`, { fs: 10 });\n  body += PT.text(139, 84, `x${b4}`, { fs: 10 });\n  body += PT.text(93, 84, `3x${b5}`, { fs: 10 });\n  body += PT.text(185, 84, `-x+${b6}`, { fs: 10 });\n  const figure = PT.svg(230, 168, body);\n  const solution = `마주 보는 면은 $(x+${b1}, x${b2})$, $(2x+${b3}, x${b4})$, $(3x${b5}, -x+${b6})$이므로 $x=1$을 대입하면 $p+q+r=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_588":"return (function() {\n  const _l_res = (function() {\n  const corr = `$a^{2}-4ab+4b^{2}$`;\n  const stem = `가로의 길이가 $a$, 세로의 길이가 $b$인 직사각형 모양의 종이를 다음 그림과 같이 정사각형 $3$개와 직사각형 $1$개로 나누었다. 이때 색칠한 정사각형의 넓이를 고르시오.`;\n  let body = `<rect x=\"30\" y=\"25\" width=\"160\" height=\"90\" fill=\"#f8fafc\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.line(100, 25, 100, 115, { sw: 1.2 });\n  body += PT.line(30, 55, 100, 55, { sw: 1.2 });\n  body += `<rect x=\"70\" y=\"25\" width=\"30\" height=\"30\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.1\"/>`;\n  body += PT.text(110, 15, `a`, { fs: 12, italic: true });\n  body += PT.text(18, 70, `b`, { fs: 12, italic: true });\n  const figure = PT.svg(215, 135, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$a^{2}-4b^{2}$`, `$a^{2}-2ab+b^{2}$`, `$a^{2}+2ab+b^{2}$`, `$4a^{2}-4ab+b^{2}$`\n  ]);\n  const solution = `색칠한 정사각형의 한 변의 길이는 $b-(a-b)=2b-a$이므로 넓이는 $(2b-a)^{2}=a^{2}-4ab+4b^{2}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_589":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4), B = pick([4, 6, 8]);\n                                                                                             \n  const kk = pick([2, 3]);\n  const half = B / 2;\n  const n = kk * Math.pow(10, half) - 1;\n  const add = 2 * kk * Math.pow(10, half) - 1;\n  const A = kk * kk, ans = A + B;\n  const stem = `$A$가 한 자리 자연수이고 $${n}^{2}+${add}=A\\\\times 10^{B}$일 때, $A+B$의 값을 구하시오.`;\n  const solution = `$${n}^{2}+2\\\\cdot ${n}+1=(${n}+1)^{2}=(${kk}\\\\times 10^{${half}})^{2}=${A}\\\\times 10^{${B}}$이므로 $A=${A}$, $B=${B}$, $A+B=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_590":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(3, 7);\n                                                              \n  const ans = k * k + k - 2;\n  const stem = `$x^{2}-${k}x+1=0$일 때, $x^{2}+x+\\\\dfrac{1}{x}+\\\\dfrac{1}{x^{2}}$의 값을 구하시오.`;\n  const solution = `$x+\\\\dfrac{1}{x}=${k}$, $x^{2}+\\\\dfrac{1}{x^{2}}=${k * k - 2}$이므로 구하는 값은 $${k * k - 2}+${k}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_591":"return (function() {\n  const _l_res = (function() {\n  const n = pick([5, 6, 7, 10, 11]);\n  const fl = Math.floor(Math.sqrt(n));\n  const k = randInt(fl + 2, fl + 5);\n                                                                                            \n  const m = fl + 1;\n  const stem = `$${k}-\\\\sqrt{${n}}$의 소수 부분을 $x$라고 할 때, $x^{2}-${2 * m}x+${m * m}$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${n}$`, [\n    `$${n - 2}$`, `$${n - 1}$`, `$${n + 2}$`, `$${n + 4}$`\n  ]);\n  const solution = `$x=${m}-\\\\sqrt{${n}}$이므로 $x^{2}-${2 * m}x+${m * m}=(x-${m})^{2}=(-\\\\sqrt{${n}})^{2}=${n}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_592":"return (function() {\n  const _l_res = (function() {\n  const p = pick([29, 37, 41, 47, 53, 59, 61]);\n                                                 \n  const a = (p + 1) / 2, b = (p - 1) / 2, ans = a * b;\n  const stem = `$a$, $b$가 양의 정수이고 $a^{2}-b^{2}=${p}$일 때, $ab$의 값을 구하시오.`;\n  const solution = `$(a+b)(a-b)=${p}$이고 $${p}$는 소수이므로 $a+b=${p}$, $a-b=1$에서 $a=${a}$, $b=${b}$, $ab=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_593":"return (function() {\n  const _l_res = (function() {\n  const N = pick([18, 20, 24, 30]);\n  const poss = new Set();\n  for (let i = 1; i <= N; i++) {\n    if (N % i === 0) {\n      poss.add(i - N / i);\n      poss.add(N / i - i);\n    }\n  }\n  const vals = shuffle(Array.from(poss).filter(v => v !== 0)).slice(0, 4);\n  let wrong = 6;\n  while (poss.has(wrong) || vals.includes(wrong)) wrong++;\n  const stem = `$a$, $b$는 정수이고 $x^{2}+Ax-${N}=(x+a)(x+b)$일 때, 다음 중 상수 $A$의 값이 될 수 없는 것을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${wrong}$`, vals.map(v => `$${v}$`));\n  const solution = `$ab=-${N}$인 두 정수 $a$, $b$의 합 $A=a+b$가 될 수 없는 값은 $${wrong}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_594":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(3, 6), a = randInt(2, 7);\n  const xy = p * a - q;\n  const stem = `두 다항식의 곱 $(${p}x-y)(${q}x+ay)$를 전개한 식에서 $xy$의 계수가 $${xy}$일 때, 상수 $a$의 값을 구하시오.`;\n  const solution = `$${p}a-${q}=${xy}$이므로 $a=${a}$이다.`;\n  return { stem, choices: [], answer: String(a), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_595":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(2, 4), r = pick([2, 3, 5]), k = randInt(2, 5);\n                                                    \n  const a = c * c * r + k * k, b = -2 * c * k, ans = a + b;\n  const stem = `$(${c}\\\\sqrt{${r}}-${k})^{2}=a+b\\\\sqrt{${r}}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  const solution = `전개하면 $${a}${b}\\\\sqrt{${r}}$이므로 $a=${a}$, $b=${b}$, $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_596":"return (function() {\n  const _l_res = (function() {\n                                                                   \n                                                                                                  \n  const r = pick([2, 3, 5]), k = pick([2, 3]);\n  const big = k * k * r, val = (k + 1) / (k - 1);\n  const stem = `$\\\\dfrac{\\\\sqrt{${big}}+\\\\sqrt{${r}}}{\\\\sqrt{${big}}-\\\\sqrt{${r}}}=a+b\\\\sqrt{${r}}$일 때, 정수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`;\n  const solution = `$\\\\sqrt{${big}}=${k}\\\\sqrt{${r}}$이므로 주어진 식은 $\\\\dfrac{${k + 1}\\\\sqrt{${r}}}{${k - 1}\\\\sqrt{${r}}}=${val}$이다. 따라서 $a=${val}$, $b=0$, $a-b=${val}$이다.`;\n  return { stem, choices: [], answer: String(val), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_597":"return (function() {\n  const _l_res = (function() {\n  const k = pick([8, 16]);\n  const expr = k === 8 ? `(x-1)(x+1)(x^{2}+1)(x^{4}+1)` : `(x-1)(x+1)(x^{2}+1)(x^{4}+1)(x^{8}+1)`;\n  const corr = `$x^{${k}}-1$`;\n  const stem = `다음 식을 전개한 결과를 고르시오. $${expr}$`;\n  const { choices, answer } = makeChoices(corr, [\n    `$x^{${k - 1}}-1$`, `$x^{${k}}+1$`, `$x^{${k + 1}}-1$`, `$x^{${k + 1}}+1$`\n  ]);\n  const solution = `합차 공식을 차례로 적용하면 $x^{${k}}-1$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_598":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4), b = randInt(2, 5), c = randInt(3, 5), d = randInt(2, 5);\n  const corr = `$(${a}x+${b})(${c}x-${d})=${a * c}x^{2}+${b * c - a * d}x-${b * d}$`;\n  const stem = `다음 중 옳은 식을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$(x-4)^{2}=x^{2}-8x-16$`,\n    `$(x+5)(x-5)=x^{2}+25$`,\n    `$(2x-1)^{2}=4x^{2}-1$`,\n    `$(3x+2)(x+4)=3x^{2}+13x+8$`\n  ]);\n  const solution = `$(${a}x+${b})(${c}x-${d})=${a * c}x^{2}+(${b * c - a * d})x-${b * d}$이 옳다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_599":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 7), p = randInt(3, 8);\n  const b = a + p, c = a * p, ans = a - b;\n  const stem = `$(x-a)(x-${p})=x^{2}-bx+${c}$일 때, $a-b$의 값을 구하시오. (단, $a, b$는 상수)`;\n  const solution = `$${p}a=${c}$에서 $a=${a}$, $b=${a}+${p}=${b}$이므로 $a-b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_600":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 5), r = pick([2, 3, 5, 7]), c = randInt(1, 6);\n  const ansVal = r - m * m - c;\n  const stem = `$x=\\\\sqrt{${r}}+${m}$일 때, $x^{2}-${2 * m}x-${c}$의 값을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 2}$`, `$${ansVal - 1}$`, `$${ansVal + 1}$`, `$${-ansVal}$`\n  ]);\n  const solution = `$(x-${m})^{2}=${r}$에서 $x^{2}-${2 * m}x=${r - m * m}$이므로 $x^{2}-${2 * m}x-${c}=${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_602":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4), m = randInt(1, 3);\n                                       \n  const n2 = k * k, n1 = 2 * k * m, n0 = m * m;\n  const xVal = randInt(2, 5);\n  const ans = 4 * (k * xVal + m);\n  const stem = `그림의 각 조각 안의 식은 넓이를 나타낸다. 조각을 모두 겹치지 않게 이어 붙여 정사각형을 만들었다. $x=${xVal}$일 때, 새 정사각형의 둘레의 길이를 구하시오.`;\n  let body = PT.text(15, 25, `x²: ${n2}개, x: ${n1}개, 1: ${n0}개`, { fs: 12, anchor: 'start' });\n  body += `<rect x=\"20\" y=\"45\" width=\"36\" height=\"36\" fill=\"#93c5fd\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(38, 63, `x²`, { fs: 11 });\n  body += `<rect x=\"70\" y=\"45\" width=\"14\" height=\"36\" fill=\"#fde68a\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(77, 63, `x`, { fs: 10 });\n  body += `<rect x=\"98\" y=\"56\" width=\"14\" height=\"14\" fill=\"#fca5a5\" stroke=\"#111\" stroke-width=\"1.2\"/>`;\n  body += PT.text(105, 63, `1`, { fs: 10 });\n  const figure = PT.svg(250, 95, body);\n  const solution = `넓이의 합은 $${n2}x^{2}+${n1}x+${n0}=(${k}x+${m})^{2}$이므로 한 변의 길이는 $${k}x+${m}$이다. $x=${xVal}$일 때 둘레는 $4(${k}\\\\cdot ${xVal}+${m})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_603":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 6), r = pick([2, 3, 5, 7]);\n  const ans = 4 * m * m;\n  const stem = `$a=${m}-\\\\sqrt{${r}}$, $b=${m}+\\\\sqrt{${r}}$일 때, $a^{2}+2ab+b^{2}$의 값을 구하시오.`;\n  const solution = `$a^{2}+2ab+b^{2}=(a+b)^{2}=(${2 * m})^{2}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_604":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 5), q = randInt(2, 6), r = randInt(1, q - 1);\n                                                        \n  const coef = q - r;\n  const stem = `$(${p}x-y+${q})(${p}x+y+${r})$를 전개한 식에서 $y$의 계수를 구하시오.`;\n  const solution = `$y$항은 $(-y)\\\\times ${r}+${q}\\\\times y=${coef}y$이므로 계수는 $${coef}$이다.`;\n  return { stem, choices: [], answer: String(coef), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_605":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const corr = `$\\\\dfrac{1}{${k * k}}(x+${k}y)^{2}$`;\n  const stem = `다음 중 $\\\\left(-\\\\dfrac{1}{${k}}x-y\\\\right)^{2}$과 전개식이 같은 것을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$\\\\dfrac{1}{${k * k}}(x-${k}y)^{2}$`,\n    `$\\\\dfrac{1}{${k}}(x+${k}y)^{2}$`,\n    `$\\\\dfrac{1}{${k}}(x-${k}y)^{2}$`,\n    `$-\\\\dfrac{1}{${k * k}}(x+${k}y)^{2}$`\n  ]);\n  const solution = `$\\\\left(-\\\\dfrac{1}{${k}}x-y\\\\right)^{2}=\\\\left\\\\{-\\\\dfrac{1}{${k}}(x+${k}y)\\\\right\\\\}^{2}=\\\\dfrac{1}{${k * k}}(x+${k}y)^{2}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_606":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(4, 7);\n                                              \n  const c1 = `$(2x-3)^{2}$`;       \n  const c2 = `$(-3x-4)(-3x+4)$`;     \n  const c3 = `$(x+8)(x+5)$`;      \n  const c4 = `$(3x-2)(5x+1)$`;      \n  const corr = `$(${k}-2x)(2x-3)$`;              \n  const { choices, answer } = makeChoices(corr, [c1, c2, c3, c4]);\n  const solution = `각 식의 $x$의 계수는 $-12$, $0$, $13$, $-7$, $${2 * k + 6}$(순서 무관) 중 가장 큰 것은 $${2 * k + 6}$이다.`;\n  return { stem: \"다음 중 전개했을 때 $x$의 계수가 가장 큰 것을 고르시오.\", choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_607":"return (function() {\n  const _l_res = (function() {\n  const cands = [\n    { m: 5, c: 2, r: 6, b: -40 },                                            \n    { m: 3, c: 2, r: 2, b: -24 },                                          \n    { m: 7, c: 4, r: 3, b: -112 }                                              \n  ];\n  const s = pick(cands);\n  const ans = -s.b;\n  const stem = `$\\\\dfrac{${s.m}-${s.c}\\\\sqrt{${s.r}}}{${s.m}+${s.c}\\\\sqrt{${s.r}}}-\\\\dfrac{${s.m}+${s.c}\\\\sqrt{${s.r}}}{${s.m}-${s.c}\\\\sqrt{${s.r}}}=a+b\\\\sqrt{${s.r}}$일 때, 유리수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`;\n  const solution = `분모를 유리화하여 빼면 $a=0$, $b=${s.b}$이므로 $a-b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_608":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2020, 2035), d = randInt(2, 5);\n  const stem = `곱셈 공식을 이용하여 $\\\\dfrac{${a - d}\\\\times ${a + d}+${d * d}}{${a}}$의 값을 구하시오.`;\n  const solution = `분자가 $(${a}-${d})(${a}+${d})+${d}^{2}=${a}^{2}$이므로 $\\\\dfrac{${a}^{2}}{${a}}=${a}$이다.`;\n  return { stem, choices: [], answer: String(a), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_609":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(2, 5), r = randInt(2, 4), s = randInt(2, 5);\n  const A = p * r, B = p * s + q * r, C = q * s;\n  const corr = `$${r}x+${s}$`;\n  const stem = `다음 그림은 선우네 집의 평면도를 나타낸 것이다. 이 평면도는 넓이가 $${A}x^{2}+${B}x+${C}$이고, 가로의 길이가 $${p}x+${q}$인 직사각형 모양이다. 이 평면도의 세로의 길이를 고르시오.`;\n  let body = `<rect x=\"35\" y=\"25\" width=\"150\" height=\"90\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.line(105, 25, 105, 115, { sw: 1 });\n  body += PT.line(35, 70, 185, 70, { sw: 1 });\n  body += PT.text(70, 48, `거실`, { fs: 11 });\n  body += PT.text(145, 48, `주방`, { fs: 11 });\n  body += PT.text(70, 92, `침실`, { fs: 11 });\n  body += PT.text(145, 92, `욕실`, { fs: 11 });\n  body += PT.text(110, 130, `가로 ${p}x+${q}`, { fs: 11 });\n  const figure = PT.svg(220, 148, body);\n  const { choices, answer } = makeChoices(corr, [\n    `$${p}x+${s}$`, `$${r}x+${s - 1}$`, `$${r + 1}x+${s}$`, `$${r}x+${q}$`\n  ]);\n  const solution = `$${A}x^{2}+${B}x+${C}=(${p}x+${q})(${r}x+${s})$이므로 세로의 길이는 $${r}x+${s}$이다.`;\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_610":"return (function() {\n  const _l_res = (function() {\n  const N = pick([12, 16, 18, 20]);\n  const poss = new Set();\n  for (let i = 1; i <= N; i++) {\n    if (N % i === 0) {\n      poss.add(i + N / i);\n      poss.add(-(i + N / i));\n    }\n  }\n  const vals = shuffle(Array.from(poss)).slice(0, 4);\n  let wrong = 5;\n  while (poss.has(wrong) || vals.includes(wrong)) wrong++;\n  const stem = `$(x+a)(x+b)=x^{2}+cx+${N}$이고 $a$, $b$, $c$가 정수일 때, 다음 중 $c$의 값이 될 수 없는 것을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${wrong}$`, vals.map(v => `$${v}$`));\n  const solution = `$ab=${N}$인 두 정수 $a$, $b$의 합 $c=a+b$가 될 수 없는 값은 $${wrong}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_611":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(3, 5), a = randInt(2, 6);\n                                                \n                                             \n  const xc = 2 * a - 3 * p, c1 = 3 * a, ans = -2 * a;\n  const xcs = xc === 0 ? '' : (xc > 0 ? `+${xc}x` : `${xc}x`);\n  const stem = `$(${p}x+a)$에 $3x-2$를 곱해야 할 것을 잘못하여 $2x-3$을 곱했더니 $${2 * p}x^{2}${xcs}-${c1}$이 되었다. 바르게 계산한 식의 상수항을 구하시오. (단, $a$는 상수)`;\n  const solution = `$-3a=-${c1}$에서 $a=${a}$이므로 바르게 계산한 식의 상수항은 $-2a=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_612":"return (function() {\n  const _l_res = (function() {\n  const k = pick([2, 3]);\n  const n = pick([6, 8]);\n  const half = n / 2;\n  const m = k * Math.pow(10, half) - 1;\n  const add = 2 * m + 1;\n  const a = k * k, ans = a + n;\n  const stem = `한 자리 자연수 $a$, $n$에 대하여 $${m}^{2}+${add}=a\\\\times 10^{n}$일 때, $a+n$의 값을 구하시오.`;\n  const solution = `$(${m}+1)^{2}=(${k}\\\\times 10^{${half}})^{2}=${a}\\\\times 10^{${n}}$이므로 $a=${a}$, $n=${n}$, $a+n=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_613":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(2, 5), r = pick([2, 3, 5]);\n                                                                      \n  const corr = `$x^{2}+${2 * m}x$`;\n  const stem = `$x=\\\\sqrt{${r}}-${m}$일 때, 다음 중 유리수인 것을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$x^{2}$`, `$\\\\sqrt{${r}}x$`, `$x-\\\\dfrac{1}{x}$`, `$x+${m + 1}$`\n  ]);\n  const solution = `$(x+${m})^{2}=${r}$에서 $x^{2}+${2 * m}x=${r - m * m}$이므로 유리수이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_614":"return (function() {\n  const _l_res = (function() {\n  const h = randInt(5, 8), w = h + randInt(3, h - 2);\n                                                                                                  \n                                \n  const s1 = w - h, s2 = 2 * h - w, ans = s1 * s2;\n  const stem = `가로의 길이가 $${w}\\\\,\\\\mathrm{cm}$, 세로의 길이가 $${h}\\\\,\\\\mathrm{cm}$인 직사각형 모양의 종이를 그림과 같이 두 번 접었다. 접힌 부분인 사각형 $FECG$의 넓이를 구하시오. (단, 단위는 제외하고 숫자만 쓰시오.)`;\n  let body = `<rect x=\"30\" y=\"25\" width=\"170\" height=\"100\" fill=\"#f8fafc\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.line(130, 25, 130, 125, { sw: 1.2 });\n  body += PT.line(130, 85, 200, 85, { sw: 1.2 });\n  body += `<rect x=\"130\" y=\"85\" width=\"70\" height=\"40\" fill=\"#cbd5e1\" stroke=\"#111\" stroke-width=\"1.1\"/>`;\n  body += PT.text(115, 15, `${w} cm`, { fs: 11 });\n  body += PT.text(16, 75, `${h} cm`, { fs: 11 });\n  body += PT.text(122, 82, `F`, { fs: 10 });\n  body += PT.text(130, 134, `E`, { fs: 10 });\n  body += PT.text(204, 134, `C`, { fs: 10 });\n  body += PT.text(208, 85, `G`, { fs: 10 });\n  const figure = PT.svg(230, 150, body);\n  const solution = `사각형 $FECG$의 가로 길이는 $${w}-${h}=${s1}$, 세로 길이는 $${h}-${s1}=${s2}$이므로 넓이는 $${s1}\\\\times ${s2}=${ans}\\\\,\\\\mathrm{cm}^{2}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_615":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(1, 3), b = randInt(2, 4), c = -randInt(1, 2), d = -randInt(3, 5);\n                                                 \n  const c3 = a + b + c + d;\n  const c1 = a * b * c + a * b * d + a * c * d + b * c * d;\n  const ansVal = c3 + c1;\n  const stem = `$(x+${a})(x+${b})(x${c})(x${d})$을 전개한 식에서 $x^{3}$의 계수와 $x$의 계수의 합을 고르시오.`;\n  const { choices, answer } = makeChoices(`$${ansVal}$`, [\n    `$${ansVal - 4}$`, `$${ansVal - 2}$`, `$${ansVal + 2}$`, `$${ansVal + 4}$`\n  ]);\n  const solution = `$x^{3}$의 계수는 $${c3}$, $x$의 계수는 $${c1}$이므로 합은 $${ansVal}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_616":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4), q = randInt(p + 2, 8);\n                                                                            \n  const s = p + q;\n  const corr = `$${s}-2x$`;\n  const stem = `$${p}<x<${q}$일 때, $\\\\sqrt{x^{2}-${2 * q}x+${q * q}}-\\\\sqrt{x^{2}-${2 * p}x+${p * p}}$을 간단히 한 식을 고르시오.`;\n  const { choices, answer } = makeChoices(corr, [\n    `$2x-${s}$`, `$2x+${s}$`, `$${q - p}-2x$`, `$2x-${q - p}$`\n  ]);\n  const solution = `$x-${q}<0$, $x-${p}>0$이므로 $(${q}-x)-(x-${p})=${s}-2x$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_617":"return (function() {\n  const _l_res = (function() {\n                                       \n  const stem = `다음 중 $2^{12}-1$의 약수가 아닌 것을 고르시오.`;\n  const { choices, answer } = makeChoices(`$11$`, [`$3$`, `$5$`, `$7$`, `$13$`]);\n  const solution = `$2^{12}-1=(2^{6}+1)(2^{3}+1)(2^{3}-1)=65\\\\times 9\\\\times 7=3^{2}\\\\times 5\\\\times 7\\\\times 13$이므로 $11$은 약수가 아니다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_618":"return (function() {\n  const _l_res = (function() {\n  const N = pick([18, 20, 24, 30, 36]);\n  const M = N + 1, m = -(N + 1), ans = M - m;\n  const stem = `정수 $a$, $b$, $c$에 대하여 $x^{2}+ax+${N}=(x+b)(x+c)$일 때, $a$의 최댓값과 최솟값의 차를 구하시오.`;\n  const solution = `$a$의 최댓값은 $${M}$, 최솟값은 $${m}$이므로 차는 $${M}-(${m})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_619":"return (function() {\n  const _l_res = (function() {\n  const m = randInt(3, 5), rad = m * m - 1, c = randInt(4, 12);\n                                                                     \n  const ans = c - 1;\n  const stem = `$x=${m}-\\\\sqrt{${rad}}$일 때, $x^{2}-${2 * m}x+${c}$의 값을 구하시오.`;\n  const solution = `$(x-${m})^{2}=${rad}$에서 $x^{2}-${2 * m}x=-1$이므로 $x^{2}-${2 * m}x+${c}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_620":"return (function() {\n  const _l_res = (function() {\n                                    \n  const k = randInt(2, 5), r = pick([2, 3, 5]);\n                                                          \n  const xC = 2 * k + 1, xR = 2;\n  const stem = `$x=${xC}+${xR}\\\\sqrt{${r}}$, $y=${k}+\\\\sqrt{${r}}$일 때, $\\\\dfrac{x-y}{x^{2}-3xy+2y^{2}}$의 값을 구하시오.`;\n  const solution = `분모를 인수분해하면 $(x-y)(x-2y)$이므로 주어진 식은 $\\\\dfrac{1}{x-2y}=\\\\dfrac{1}{1}=1$이다.`;\n  return { stem, choices: [], answer: \"1\", solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();"};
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
  const __SH = {"fc2_311":1249769237,"fc2_312":3024554442,"fc2_313":4274928688,"fc2_314":1187708995,"fc2_315":3834609946,"fc2_316":3450272439,"fc2_318":614520985,"fc2_319":54978157,"fc2_320":1901180896,"fc2_321":2702636218,"fc2_322":3451358086,"fc2_323":1091472027,"fc2_324":946861376,"fc2_325":559303886,"fc2_326":3769816037,"fc2_327":2561849907,"fc2_328":2552277935,"fc2_329":316866025,"fc2_330":6594019,"fc2_332":2282534587,"fc2_333":806570194,"fc2_334":767162763,"fc2_335":3220245496,"fc2_336":2794054940,"fc2_337":2980853928,"fc2_338":1301655286,"fc2_339":1403029786,"fc2_340":3855467274,"fc2_341":4227409766,"fc2_342":700602073,"fc2_343":1836192183,"fc2_344":38487350,"fc2_345":1178912363,"fc2_346":2654130681,"fc2_347":3749727458,"fc2_348":3108511886,"fc2_349":853139882,"fc2_350":2917916473,"fc2_351":663180689,"fc2_352":49313559,"fc2_353":433653908,"fc2_354":3243214813,"fc2_355":3175192575,"fc2_356":1242358247,"fc2_357":2379728036,"fc2_358":539708487,"fc2_359":819907145,"fc2_360":1187030869,"fc2_361":3662795919,"fc2_362":1154729470,"fc2_363":3570565001,"fc2_364":1683756336,"fc2_365":4235101181,"fc2_366":3997805198,"fc2_367":1836755517,"fc2_368":4249549317,"fc2_369":1168835930,"fc2_370":3656591373,"fc2_371":2944491223,"fc2_372":887825060,"fc2_373":4156885943,"fc2_374":2836466833,"fc2_375":930243985,"fc2_376":2463966295,"fc2_377":807540564,"fc2_378":1021864028,"fc2_379":3348468250,"fc2_381":1297621784,"fc2_382":2665539617,"fc2_383":1992684901,"fc2_384":2299091519,"fc2_385":2023532842,"fc2_386":1025198771,"fc2_387":143723472,"fc2_388":2182838990,"fc2_389":532344607,"fc2_390":1908329052,"fc2_391":301799223,"fc2_392":58483323,"fc2_393":236078509,"fc2_394":4263131992,"fc2_395":2086737090,"fc2_396":2606045714,"fc2_397":1945508745,"fc2_398":1264313337,"fc2_399":1747515286,"fc2_400":283587161,"fc2_401":158027844,"fc2_402":452050089,"fc2_403":3521014691,"fc2_404":3185833034,"fc2_405":2306910540,"fc2_406":121682500,"fc2_407":4014732798,"fc2_408":1368069392,"fc2_409":2126400960,"fc2_410":3026858187,"fc2_411":3650569698,"fc2_412":3831456967,"fc2_413":2781658377,"fc2_414":2185755795,"fc2_415":504986620,"fc2_416":3805072991,"fc2_417":3841863389,"fc2_418":950847257,"fc2_419":515714539,"fc2_421":1256469703,"fc2_422":1880668634,"fc2_423":2507272476,"fc2_424":1213541490,"fc2_425":2438116578,"fc2_426":3118925997,"fc2_427":2441650375,"fc2_428":727965388,"fc2_429":2760047584,"fc2_430":3872002889,"fc2_431":3839997475,"fc2_432":2197600986,"fc2_433":2506129408,"fc2_434":285305388,"fc2_435":1860823252,"fc2_436":3646717671,"fc2_437":2734413620,"fc2_438":668791259,"fc2_439":1042923401,"fc2_440":1171733286,"fc2_441":4077806822,"fc2_442":3251549981,"fc2_443":1218860602,"fc2_444":205780394,"fc2_445":2723991404,"fc2_446":3810068241,"fc2_447":2187228107,"fc2_448":581707136,"fc2_449":2098853889,"fc2_450":3175292695,"fc2_451":1086187674,"fc2_452":60600451,"fc2_453":2520699559,"fc2_454":2724152258,"fc2_455":3008729122,"fc2_456":2838716920,"fc2_457":1277735404,"fc2_458":2718029372,"fc2_459":3373408981,"fc2_460":2492400655,"fc2_461":1734417371,"fc2_462":423228630,"fc2_463":3226956540,"fc2_464":964644464,"fc2_465":1270270425,"fc2_466":1902139216,"fc2_467":3281433570,"fc2_468":2495872869,"fc2_469":2690825614,"fc2_470":877213963,"fc2_471":2552176975,"fc2_472":3013900929,"fc2_473":2605928725,"fc2_474":2221543224,"fc2_475":2879111259,"fc2_476":303091829,"fc2_477":1463496773,"fc2_478":1665818580,"fc2_479":527312466,"fc2_480":2780285754,"fc2_481":1285684290,"fc2_482":845230673,"fc2_483":1213074785,"fc2_484":1111902143,"fc2_485":2746707377,"fc2_486":925170863,"fc2_487":3370177491,"fc2_488":1831777979,"fc2_489":3760041201,"fc2_490":157150839,"fc2_491":301905176,"fc2_492":1549663156,"fc2_493":2398236014,"fc2_494":2356992873,"fc2_495":4205314299,"fc2_496":298143224,"fc2_497":2373915531,"fc2_498":3101059304,"fc2_499":306126646,"fc2_500":1062101531,"fc2_501":3981022825,"fc2_502":2501077826,"fc2_503":4137410287,"fc2_504":48955218,"fc2_505":1592397151,"fc2_506":700791515,"fc2_507":248214011,"fc2_508":776482051,"fc2_509":1870638445,"fc2_510":487038900,"fc2_511":192768740,"fc2_512":2439074908,"fc2_513":1780943671,"fc2_514":1258456157,"fc2_515":730462818,"fc2_516":2618232230,"fc2_517":1577333868,"fc2_518":37303655,"fc2_519":2225403689,"fc2_520":35381843,"fc2_521":778203817,"fc2_522":1121203150,"fc2_523":1242702569,"fc2_524":2412795589,"fc2_525":2225995195,"fc2_526":2795977465,"fc2_527":2771075231,"fc2_528":943218611,"fc2_529":4109253228,"fc2_530":3042537238,"fc2_531":1679095078,"fc2_532":2252839147,"fc2_533":2108449580,"fc2_534":350127097,"fc2_535":77926337,"fc2_536":3107614428,"fc2_537":3042651896,"fc2_538":1079891352,"fc2_539":2105893098,"fc2_540":885817892,"fc2_541":3254061776,"fc2_542":1925335830,"fc2_543":3596127870,"fc2_544":2748614261,"fc2_545":3442325907,"fc2_546":3486646197,"fc2_547":220198137,"fc2_548":45984680,"fc2_549":3511683239,"fc2_550":2353507605,"fc2_551":3826937229,"fc2_552":3729552300,"fc2_553":1801603500,"fc2_554":2706209566,"fc2_555":2127734466,"fc2_556":1070686568,"fc2_557":894222653,"fc2_558":3018613733,"fc2_559":4117903184,"fc2_560":1270900511,"fc2_561":149790761,"fc2_562":1777710390,"fc2_563":1635858167,"fc2_564":3315804005,"fc2_565":667232707,"fc2_566":2095609871,"fc2_567":3355597660,"fc2_568":4008560800,"fc2_569":2084015681,"fc2_570":2364162097,"fc2_571":374511808,"fc2_572":2664884517,"fc2_573":1461638314,"fc2_574":3398001079,"fc2_575":1823505559,"fc2_576":1959594987,"fc2_577":664629698,"fc2_578":1395719809,"fc2_579":331750407,"fc2_580":1090338931,"fc2_581":1255041463,"fc2_582":3269318030,"fc2_583":3153767759,"fc2_584":73370312,"fc2_585":3224461769,"fc2_586":1554816812,"fc2_587":1284951167,"fc2_588":3573475007,"fc2_589":1557544017,"fc2_590":1979127180,"fc2_591":928274684,"fc2_592":2482873259,"fc2_593":1172616071,"fc2_594":2325363384,"fc2_595":279887632,"fc2_596":3118970846,"fc2_597":997183345,"fc2_598":3393853218,"fc2_599":317594569,"fc2_600":1291440349,"fc2_602":2659624359,"fc2_603":2618211378,"fc2_604":1817098610,"fc2_605":3203330743,"fc2_606":2250811175,"fc2_607":579020069,"fc2_608":1164821229,"fc2_609":4215804608,"fc2_610":3580119123,"fc2_611":475893468,"fc2_612":2805335680,"fc2_613":2231624682,"fc2_614":1731337773,"fc2_615":326475868,"fc2_616":2713401774,"fc2_617":1419089771,"fc2_618":562721154,"fc2_619":3748754810,"fc2_620":2228904821};
  REGISTER({unit:"m3_expand", types:__ids.map(id=>({id})), make(id,seed){ const key=String(id); if(!__fns[key]) throw Error('unknown class type '+key); const __callSeed=((Math.imul(seed>>>0,0x9e3779b1)^(__SH[key]>>>0))>>>0); __M.random=__rng(__callSeed); if(__H&&typeof __H.setSeed==='function')__H.setSeed(__callSeed); let raw=null; for(let attempt=0;attempt<20;attempt++){raw=__fns[key](__PT,__H,__G,seed);if(raw)break;} if(!raw) throw Error('empty class output after 20 attempts '+key); const make=()=>{const c0=raw.c??raw.choices??null,c=Array.isArray(c0)&&c0.length?c0.map(String):null;let a=raw.a??raw.answer;if(c){const s=String(a??'').trim(),ix='①②③④⑤'.indexOf(s);if(ix>=0)a=ix+1;else if(Number.isInteger(Number(a))&&Number(a)>=1&&Number(a)<=c.length)a=Number(a);else{const j=c.findIndex(x=>x.trim()===s);a=j>=0?j+1:a;}}else a=String(a??'');const f=raw.figure??raw.figure_svg??raw.svg??null;return {question:String(raw.q??raw.stem??raw.question??''),choices:c,answer:a,solution:String(raw.e??raw.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(f):f)};}; const g=__H&&typeof __H.guard==='function'?__H.guard({make:()=>make()}):null; return g?g.make(key,seed):make(); }});
}) (REGISTER);

// ==BLOCK C2-end==

;
/* PILOT_BANK */
(function(REGISTER,H){
(function(){const S={};new Function('S','globalThis','with(S){'+"(function(root) {\n  'use strict';\n\n  // ===== Seeded PRNG (Mulberry32) =====\n  let _state = 123456789;\n  function setSeed(s) {\n    _state = (Number(s) >>> 0) || 1;\n  }\n  function rand() {\n    let t = (_state += 0x6D2B79F5);\n    t = Math.imul(t ^ (t >>> 15), t | 1);\n    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);\n    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;\n  }\n  function randInt(min, max) {\n    min = Math.ceil(min); max = Math.floor(max);\n    if (max < min) { const t = min; min = max; max = t; }\n    return Math.floor(rand() * (max - min + 1)) + min;\n  }\n  function pick(arr) {\n    return arr[Math.floor(rand() * arr.length)];\n  }\n  function shuffle(arr) {\n    const a = arr.slice();\n    for (let i = a.length - 1; i > 0; i--) {\n      const j = Math.floor(rand() * (i + 1));\n      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;\n    }\n    return a;\n  }\n  function sample(arr, k) {\n    return shuffle(arr).slice(0, k);\n  }\n  function randNonZero(min, max) {\n    let v = 0;\n    for (let i = 0; i < 50; i++) {\n      v = randInt(min, max);\n      if (v !== 0) return v;\n    }\n    return 1;\n  }\n\n  // ===== Number Theory & Rational Math =====\n  function gcd(a, b) {\n    a = Math.abs(Math.trunc(a)); b = Math.abs(Math.trunc(b));\n    while (b) { const t = a % b; a = b; b = t; }\n    return a || 1;\n  }\n  function lcm(a, b) {\n    a = Math.abs(Math.trunc(a)); b = Math.abs(Math.trunc(b));\n    if (!a || !b) return 0;\n    return (a / gcd(a, b)) * b;\n  }\n  function gcdArr(arr) { return arr.reduce((acc, x) => gcd(acc, x)); }\n  function lcmArr(arr) { return arr.reduce((acc, x) => lcm(acc, x)); }\n  function isPrime(n) {\n    n = Math.trunc(n);\n    if (n < 2) return false;\n    if (n === 2 || n === 3) return true;\n    if (n % 2 === 0 || n % 3 === 0) return false;\n    for (let i = 5; i * i <= n; i += 6) {\n      if (n % i === 0 || n % (i + 2) === 0) return false;\n    }\n    return true;\n  }\n  function primeFactors(n) {\n    n = Math.abs(Math.trunc(n));\n    const map = {};\n    let d = 2;\n    while (d * d <= n) {\n      while (n % d === 0) { map[d] = (map[d] || 0) + 1; n = Math.trunc(n / d); }\n      d += (d === 2 ? 1 : 2);\n    }\n    if (n > 1) map[n] = (map[n] || 0) + 1;\n    return map; // { prime: exp }\n  }\n  function fmtPrimeFactors(map) {\n    const keys = Object.keys(map).map(Number).sort((a, b) => a - b);\n    return keys.map(p => map[p] === 1 ? `${p}` : `${p}^{${map[p]}}`).join('\\\\times ');\n  }\n  function divisorCount(n) {\n    const pf = primeFactors(n);\n    return Object.values(pf).reduce((acc, e) => acc * (e + 1), 1);\n  }\n  function divisors(n) {\n    n = Math.abs(Math.trunc(n));\n    const res = [];\n    for (let i = 1; i * i <= n; i++) {\n      if (n % i === 0) { res.push(i); if (i * i !== n) res.push(n / i); }\n    }\n    return res.sort((a, b) => a - b);\n  }\n\n  // Rational fraction helpers: { n, d } with d > 0\n  function frac(n, d = 1) {\n    if (d === 0) throw new Error('Zero denominator');\n    if (d < 0) { n = -n; d = -d; }\n    if (n === 0) return { n: 0, d: 1 };\n    const g = gcd(n, d);\n    return { n: n / g, d: d / g };\n  }\n  function fAdd(a, b) { return frac(a.n * b.d + b.n * a.d, a.d * b.d); }\n  function fSub(a, b) { return frac(a.n * b.d - b.n * a.d, a.d * b.d); }\n  function fMul(a, b) { return frac(a.n * b.n, a.d * b.d); }\n  function fDiv(a, b) { return frac(a.n * b.d, a.d * b.n); }\n  function fNeg(a) { return { n: -a.n, d: a.d }; }\n  function fAbs(a) { return { n: Math.abs(a.n), d: a.d }; }\n  function fInv(a) { return frac(a.d, a.n); }\n  function fEq(a, b) { return a.n === b.n && a.d === b.d; }\n  function fCmp(a, b) { return a.n * b.d - b.n * a.d; }\n  function fmtFrac(f, forceSign = false) {\n    const r = frac(f.n, f.d);\n    const sign = r.n < 0 ? '-' : (forceSign && r.n > 0 ? '+' : '');\n    const an = Math.abs(r.n);\n    if (r.d === 1) return `${sign}${an}`;\n    return `${sign}\\\\dfrac{${an}}{${r.d}}`;\n  }\n  function fmtSignedNum(x) {\n    return x > 0 ? `+${x}` : `${x}`;\n  }\n  function fmtParenNum(x) {\n    return x < 0 ? `(${x})` : `(+${x})`;\n  }\n  function fmtParenFrac(f, showPlus = true) {\n    const r = frac(f.n, f.d);\n    if (r.n < 0) return `(${fmtFrac(r, false)})`;\n    return `(${showPlus ? '+' : ''}${fmtFrac(r, false)})`;\n  }\n  function fmtLinear(a, b, v = 'x') {\n    let s = '';\n    if (a !== 0) {\n      if (a === 1) s += v;\n      else if (a === -1) s += `-${v}`;\n      else s += `${a}${v}`;\n    }\n    if (b !== 0) {\n      if (s === '') s += `${b}`;\n      else s += (b > 0 ? `+${b}` : `${b}`);\n    }\n    return s || '0';\n  }\n  function fmtFracLinear(fa, fb, v = 'x') {\n    const a = frac(fa.n, fa.d), b = frac(fb.n, fb.d);\n    let s = '';\n    if (a.n !== 0) {\n      if (a.n === 1 && a.d === 1) s += v;\n      else if (a.n === -1 && a.d === 1) s += `-${v}`;\n      else s += `${fmtFrac(a)}${v}`;\n    }\n    if (b.n !== 0) {\n      if (s === '') s += fmtFrac(b);\n      else s += (b.n > 0 ? `+${fmtFrac(b)}` : fmtFrac(b));\n    }\n    return s || '0';\n  }\n\n  // ===== Korean Postposition (조사) =====\n  function hasBatchim(str) {\n    const s = String(str).replace(/[\\s\\$\\\\\\{\\}\\(\\)\\[\\]\\.,]/g, '');\n    const ch = s[s.length - 1];\n    if (!ch) return false;\n    const code = ch.charCodeAt(0);\n    if (code >= 0xAC00 && code <= 0xD7A3) return (code - 0xAC00) % 28 !== 0;\n    if ('013678'.includes(ch)) return true; // 영,일,삼,육,칠,팔\n    if ('2459'.includes(ch)) return false; // 이,사,오,구\n    if ('lmnrLMNR'.includes(ch)) return true;\n    return false;\n  }\n  function josa(word, pair) {\n    const [withB, withoutB] = pair.split('/');\n    return hasBatchim(word) ? withB : withoutB;\n  }\n\n  // ===== 5-Choice Auto-Gradable Builder =====\n  function buildMC(correctStr, distractors) {\n    const seen = new Set([String(correctStr).trim()]);\n    const pool = [String(correctStr).trim()];\n    for (const d of distractors) {\n      const s = String(d).trim();\n      if (s && !seen.has(s)) {\n        seen.add(s);\n        pool.push(s);\n        if (pool.length === 5) break;\n      }\n    }\n    if (pool.length < 5) {\n      throw new Error(`buildMC needs 5 unique choices, got ${pool.length}: ${pool.join(' | ')}`);\n    }\n    const choices = shuffle(pool);\n    const ansIdx = choices.indexOf(String(correctStr).trim()) + 1;\n    return { choices, answer: String(ansIdx) };\n  }\n\n  function makeIntChoices5(correct, customDistractors = [], wrapMath = true) {\n    const c = Math.trunc(correct);\n    const cand = [...customDistractors];\n    const deltas = [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 10, -10];\n    for (const d of shuffle(deltas)) cand.push(c + d);\n    const fmt = x => wrapMath ? `$${x}$` : `${x}`;\n    const cStr = fmt(c);\n    const dStrs = [];\n    const seen = new Set([cStr]);\n    for (const x of cand) {\n      const s = fmt(Math.trunc(x));\n      if (!seen.has(s)) { seen.add(s); dStrs.push(s); if (dStrs.length >= 4) break; }\n    }\n    return buildMC(cStr, dStrs);\n  }\n\n  function makeFracChoices5(correctFrac, customDistractors = []) {\n    const c = frac(correctFrac.n, correctFrac.d);\n    const cStr = `$${fmtFrac(c)}$`;\n    const seen = new Set([cStr]);\n    const dStrs = [];\n    const tryAdd = f => {\n      if (!f || f.d === 0) return;\n      const r = frac(f.n, f.d);\n      const s = `$${fmtFrac(r)}$`;\n      if (!seen.has(s)) { seen.add(s); dStrs.push(s); }\n    };\n    for (const d of customDistractors) tryAdd(d);\n    tryAdd(fNeg(c));\n    if (c.n !== 0) tryAdd(fInv(c));\n    tryAdd(frac(c.n + 1, c.d));\n    tryAdd(frac(c.n - 1, c.d));\n    tryAdd(frac(c.n + 2, c.d));\n    tryAdd(frac(c.n, c.d + 1));\n    tryAdd(frac(c.n - 2, c.d));\n    tryAdd(frac(c.n + 3, c.d));\n    return buildMC(cStr, dStrs);\n  }\n\n  root.H = {\n    setSeed, rand, randInt, pick, shuffle, sample, randNonZero,\n    gcd, lcm, gcdArr, lcmArr, isPrime, primeFactors, fmtPrimeFactors, divisorCount, divisors,\n    frac, fAdd, fSub, fMul, fDiv, fNeg, fAbs, fInv, fEq, fCmp,\n    fmtFrac, fmtSignedNum, fmtParenNum, fmtParenFrac, fmtLinear, fmtFracLinear,\n    hasBatchim, josa, buildMC, makeIntChoices5, makeFracChoices5\n  };\n  if (!root.PT) root.PT = {};\n})(typeof globalThis !== 'undefined' ? globalThis : window);\n\n\n// ===== Official Picture_Tool Bundles (drawGeometryScene, drawPolyhedron__v3) =====\n;(function(){\n  var __g = (typeof globalThis !== 'undefined' ? globalThis : this);\n  var __prev = __g.PT || null;\n  try { delete __g.PT; } catch(_) { __g.PT = undefined; }\n  var module = undefined, exports = undefined;\n  /* Picture_Tool standalone slim bundle. AST 도달 가능성 · 외부 파일/패키지 불필요.\n * Browser: PT.drawXxx(input); Node: const PT = require('./bundle.js');\n * 버전 확정 호출: PT.render('목록 버전', input), PT.manifest 참조.\n * 서로 다른 문맥은 상태와 보조 함수 이름이 달라 합치지 않는다.\n * HTML의 script 본문 또는 HELPERS_JS에 이 파일 전체를 붙일 수 있다.\n */\n(function(root, hostModule) {\n  const factories = Object.create(null);\nfactories[\"units/m3_trig_plus/figure_tools.js\"] = function(globalThis, window, self, global, console, setTimeout, clearTimeout, Buffer) {\nreturn function(exports, require, module, __filename, __dirname) {\n\n'use strict';\nvar FIGSTYLE = (function () {\nconst FONT = \"'Times New Roman', Georgia, 'Noto Serif KR', 'Malgun Gothic', serif\";\nconst SIZE = {label: 13,side: 13,point: 16,min: 11,max: 19};\nconst STROKE = {main: 2,mark: 1.5,dim: 0.9};\nconst SCREEN_STROKE = [[0.55, 0.85, 0.75], [0.85, 1.2, 1.0], [1.2, 1.6, 1.35], [1.6, 2.75, 1.9]];\nconst DASH = {dim: '3,2.4',hidden: '4,3.3'};\nconst SCREEN_DASH = {dim: [4, 3.2],hidden: [5.5, 4.5]};\nconst SCALE = {figure: 1.35,text: 0.8,stroke: 0.85};\nconst SERIF_FONT = FONT;\nconst DEFAULT_STROKE = '#000000';\nconst MARK_STROKE_WIDTH = STROKE.mark;\nconst TEXT_K = SCALE.text;\nconst BW = {mode: 'bw',isColor: false,outline: '#000000',unknown: '#000000',given: '#000000',pointText: '#000000',rightAngle: '#000000',shade: '#D4D4D8',getGroupColor: () => '#000000',classifyLabel: () => '#000000'};\nconst createTheme = () => BW;\nlet __LABEL_BOXES = [];\nlet __HAS_DOT = false;\nfunction renderFraction(num, den, x, y, options) {\nconst o = options || {},fs = o.fontSize || SIZE.label,fill = o.fill || DEFAULT_STROKE;\nconst w = Math.max(String(num).length, String(den).length) * fs * 0.55 + 2;\nconst one = (t, yy) => `<text x=\"${fmt(x)}\" y=\"${fmt(yy)}\" font-family=\"${FONT}\" font-size=\"${fs}\" fill=\"${fill}\" text-anchor=\"middle\" dominant-baseline=\"central\"${/^[a-z]$/.test(t) ? ' font-style=\"italic\"' : ''}>${escapeXml(t)}</text>`;\nconst sign = o.sign ? `<text x=\"${fmt(x - w / 2 - fs * 0.4)}\" y=\"${fmt(y)}\" font-family=\"${FONT}\" font-size=\"${fs}\" fill=\"${fill}\" text-anchor=\"middle\" dominant-baseline=\"central\">−</text>` : '';\nreturn sign + one(String(num), y - fs * 0.58) + `<line x1=\"${fmt(x - w / 2)}\" y1=\"${fmt(y)}\" x2=\"${fmt(x + w / 2)}\" y2=\"${fmt(y)}\" stroke=\"${fill}\" stroke-width=\"${STROKE.dim}\" />` + one(String(den), y + fs * 0.62);\n}\nfunction fmt(n) {\nreturn Number(n.toFixed(2));\n}\nfunction escapeXml(str) {\nreturn String(str)\n.replace(/&/g, '&amp;')\n.replace(/</g, '&lt;')\n.replace(/>/g, '&gt;')\n.replace(/\"/g, '&quot;');\n}\nfunction vecSub(a, b) {\nreturn {x: a.x - b.x,y: a.y - b.y};\n}\nfunction vecLen(v) {\nreturn Math.hypot(v.x, v.y);\n}\nfunction vecUnit(v) {\nconst l = vecLen(v) || 1;\nreturn {x: v.x / l,y: v.y / l};\n}\nfunction vecAdd(a, b) {\nreturn {x: a.x + b.x,y: a.y + b.y};\n}\nfunction vecScale(v, s) {\nreturn {x: v.x * s,y: v.y * s};\n}\nfunction normalizeAngle(a) {\nconst twoPi = Math.PI * 2;\nreturn ((a % twoPi) + twoPi) % twoPi;\n}\nfunction renderMathText(text, x, y, options) {\nconst opts = options || {};\nconst fontSize = opts.fontSize || 16;\nconst anchor = opts.anchor || 'middle';\nconst baseline = opts.baseline || 'central';\nconst forceItalic = Boolean(opts.italic);\nconst fill = opts.fill || DEFAULT_STROKE;\nconst fr = /^\\s*([-−]?)\\s*(?:\\((\\d+|[a-z])\\)|(\\d+))\\s*\\/\\s*(?:\\((\\d+|[a-z])\\)|(\\d+))\\s*$/.exec(String(text));\nif (fr && !opts.rotate) return renderFraction(fr[2] || fr[3], fr[4] || fr[5], x, y, {fontSize,fill,sign: fr[1]});\nconst raw = String(text).replace(/ /g, String.fromCharCode(160));\nlet inner = '';\nif (forceItalic) {\ninner = `<tspan font-style=\"italic\">${escapeXml(raw)}</tspan>`;\n} else {\nconst tokenRegex = /(cm|mm|[A-Za-z]+|[^A-Za-z]+)/g;\nconst tokens = raw.match(tokenRegex) || [raw];\ninner = tokens\n.map((tok) => {\nif (tok === 'cm' || tok === 'mm' || tok === 'm') {\nreturn `<tspan font-style=\"normal\">${escapeXml(tok)}</tspan>`;\n}\nif (/^[A-Za-z]+$/.test(tok)) {\nreturn `<tspan font-style=\"italic\">${escapeXml(tok)}</tspan>`;\n}\nreturn `<tspan font-style=\"normal\">${escapeXml(tok)}</tspan>`;\n})\n.join('');\n}\nif (inner.indexOf('font-style=\"italic\"') < 0) inner = escapeXml(raw);\nlet tx = x,ta = anchor;\nif (anchor === 'middle' && inner.indexOf('<tspan') >= 0 && /[^A-Za-z]/.test(raw)) {\nconst W = {' ': 0.25,c: 0.44,m: 0.78,i: 0.28,l: 0.28,r: 0.35,t: 0.28};\nlet w = 0;\nfor (const ch of raw) w += ch.charCodeAt(0) === 160 ? 0.25 : W[ch] != null ? W[ch] : /[A-Z]/.test(ch) ? 0.66 : 0.5;\ntx = x - (w * fontSize) / 2; ta = 'start';\n}\nreturn `<text x=\"${fmt(tx)}\" y=\"${fmt(y)}\" font-family=\"${SERIF_FONT}\" font-size=\"${fontSize}\" fill=\"${fill}\" text-anchor=\"${ta}\" dominant-baseline=\"${baseline}\"${opts.rotate ? ` transform=\"rotate(${fmt(opts.rotate)} ${fmt(x)} ${fmt(y)})\"` : ''}>${inner}</text>`;\n}\nfunction resolvePoint(pt, pointMap) {\nif (typeof pt === 'string') {\nif (!pointMap[pt]) {\nthrow new Error(`알 수 없는 점 이름입니다: \"${pt}\"`);\n}\nreturn pointMap[pt];\n}\nif (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {\nreturn pt;\n}\nthrow new Error('점 좌표 또는 점 이름이 올바르지 않습니다.');\n}\nfunction renderTicks(p1, p2, count, tickLen, color) {\nconst n = count || 1;\nconst half = (tickLen || 10) / 2;\nconst strokeCol = color || DEFAULT_STROKE;\nconst dir = vecUnit(vecSub(p2, p1));\nconst perp = {x: -dir.y,y: dir.x};\nconst mid = {x: (p1.x + p2.x) / 2,y: (p1.y + p2.y) / 2};\nconst spacing = 4.5;\nconst out = [];\nfor (let i = 0; i < n; i++) {\nconst offset = (i - (n - 1) / 2) * spacing;\nconst c = vecAdd(mid, vecScale(dir, offset));\nconst a = vecAdd(c, vecScale(perp, half));\nconst b = vecAdd(c, vecScale(perp, -half));\nout.push(\n`<line x1=\"${fmt(a.x)}\" y1=\"${fmt(a.y)}\" x2=\"${fmt(b.x)}\" y2=\"${fmt(b.y)}\" stroke=\"${strokeCol}\" stroke-width=\"${MARK_STROKE_WIDTH}\" stroke-linecap=\"round\" />`\n);\n}\nreturn out.join('\\n  ');\n}\nfunction renderParallelMarks(p1, p2, count, reverse, color) {\nconst n = count || 1;\nconst strokeCol = color || DEFAULT_STROKE;\nlet dir = vecUnit(vecSub(p2, p1));\nif (reverse) dir = vecScale(dir, -1);\nconst perp = {x: -dir.y,y: dir.x};\nconst mid = {x: (p1.x + p2.x) / 2,y: (p1.y + p2.y) / 2};\nconst spacing = 6;\nconst size = 6;\nconst out = [];\nfor (let i = 0; i < n; i++) {\nconst offset = (i - (n - 1) / 2) * spacing;\nconst tip = vecAdd(mid, vecScale(dir, offset + size * 0.4));\nconst left = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, size * 0.75));\nconst right = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, -size * 0.75));\nout.push(\n`<polyline points=\"${fmt(left.x)},${fmt(left.y)} ${fmt(tip.x)},${fmt(tip.y)} ${fmt(right.x)},${fmt(right.y)}\" fill=\"none\" stroke=\"${strokeCol}\" stroke-width=\"${MARK_STROKE_WIDTH}\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />`\n);\n}\nreturn out.join('\\n  ');\n}\nfunction collectSegments(els) {\nconst segs = [];\nconst flat = [].concat(els).join('\\n');\nlet m;\nconst reL = /<line [^>]*?x1=\"([-\\d.]+)\" y1=\"([-\\d.]+)\" x2=\"([-\\d.]+)\" y2=\"([-\\d.]+)\"/g;\nwhile ((m = reL.exec(flat))) segs.push([+m[1], +m[2], +m[3], +m[4]]);\nconst reC = /<circle cx=\"([-\\d.]+)\" cy=\"([-\\d.]+)\" r=\"([-\\d.]+)\"/g;\nwhile ((m = reC.exec(flat))) {\nconst cx0 = +m[1],cy0 = +m[2],rr = +m[3];\nif (rr > 6) for (let k = 0; k < 48; k++) { const t1 = (k * Math.PI) / 24,t2 = ((k + 1) * Math.PI) / 24; segs.push([cx0 + rr * Math.cos(t1), cy0 + rr * Math.sin(t1), cx0 + rr * Math.cos(t2), cy0 + rr * Math.sin(t2)]); }\n}\nconst reP = /<(polygon|polyline) [^>]*?points=\"([^\"]+)\"/g;\nwhile ((m = reP.exec(flat))) {\nconst pts = m[2].trim().split(/\\s+/).map((t) => t.split(',').map(Number));\nfor (let i = 0; i + 1 < pts.length; i++) segs.push([pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]]);\nif (m[1] === 'polygon' && pts.length > 2) segs.push([pts[pts.length - 1][0], pts[pts.length - 1][1], pts[0][0], pts[0][1]]);\n}\nreturn segs;\n}\nfunction boxHits(x0, y0, x1, y1) {\nreturn __LABEL_BOXES.some((q) => x0 < q.x1 && x1 > q.x0 && y0 < q.y1 && y1 > q.y0);\n}\nfunction segHitsRect(sg, x0, y0, x1, y1) {\nconst n = Math.max(2, Math.ceil(Math.hypot(sg[2] - sg[0], sg[3] - sg[1]) / 2));\nfor (let i = 0; i <= n; i++) {\nconst x = sg[0] + ((sg[2] - sg[0]) * i) / n,y = sg[1] + ((sg[3] - sg[1]) * i) / n;\nif (x >= x0 && x <= x1 && y >= y0 && y <= y1) return true;\n}\nreturn false;\n}\nfunction renderAngle(vertex, pFrom, pTo, angleSpec, bounds, theme, allEls) {\nconst spec = Object.assign({}, angleSpec || {});\nconst th = theme || createTheme();\nconst u1 = vecUnit(vecSub(pFrom, vertex));\nconst u2 = vecUnit(vecSub(pTo, vertex));\nif (spec.type === 'right') {\nconst s = spec.size || 12;\nconst c1 = vecAdd(vertex, vecScale(u1, s));\nconst c2 = vecAdd(c1, vecScale(u2, s));\nconst c3 = vecAdd(vertex, vecScale(u2, s));\nreturn `<polyline points=\"${fmt(c1.x)},${fmt(c1.y)} ${fmt(c2.x)},${fmt(c2.y)} ${fmt(c3.x)},${fmt(c3.y)}\" fill=\"none\" stroke=\"${th.rightAngle}\" stroke-width=\"${MARK_STROKE_WIDTH}\" stroke-linejoin=\"miter\" />`;\n}\nlet a1 = Math.atan2(u1.y, u1.x);\nlet a2 = Math.atan2(u2.y, u2.x);\nlet diff = normalizeAngle(a2 - a1);\nif (!spec.reflex && diff > Math.PI) {\nconst tmp = a1;\na1 = a2;\na2 = tmp;\ndiff = normalizeAngle(a2 - a1);\n} else if (spec.reflex && diff <= Math.PI) {\nconst tmp = a1;\na1 = a2;\na2 = tmp;\ndiff = normalizeAngle(a2 - a1);\n}\nconst sideMin = Math.min(Math.hypot(pFrom.x - vertex.x, pFrom.y - vertex.y), Math.hypot(pTo.x - vertex.x, pTo.y - vertex.y));\nconst r = Math.max(6, Math.min((spec.radius || 20) * 0.72, sideMin * 0.28));\nconst markCount = spec.markCount || 1;\nconst out = [];\nconst largeArc = diff > Math.PI ? 1 : 0;\nconst labelColor = spec.label ? th.classifyLabel(spec.label) : null;\nlet markColor = null;\nif (spec.mark) {\nconst groupKey =\nspec.colorGroup != null\n? `angle-custom-${spec.colorGroup}`\n: spec.mark === 'arc' && markCount > 1\n? `angle-arc-${markCount}`\n: `angle-${spec.mark}`;\nmarkColor = th.getGroupColor(groupKey);\n}\nconst arcColor = markColor || labelColor || th.outline;\nconst symColor = markColor || th.outline;\nif (spec.showArc !== false) {\nconst arcs = spec.mark === 'double-arc' ? 2 : spec.mark === 'triple-arc' ? 3 : spec.mark === 'arc' ? markCount : 1;\nfor (let i = 0; i < arcs; i++) {\nconst ri = r - i * 4;\nif (ri <= 4) continue;\nconst sx = vertex.x + ri * Math.cos(a1);\nconst sy = vertex.y + ri * Math.sin(a1);\nconst ex = vertex.x + ri * Math.cos(a1 + diff);\nconst ey = vertex.y + ri * Math.sin(a1 + diff);\nout.push(\n`<path d=\"M ${fmt(sx)} ${fmt(sy)} A ${fmt(ri)} ${fmt(ri)} 0 ${largeArc} 1 ${fmt(ex)} ${fmt(ey)}\" fill=\"none\" stroke=\"${arcColor}\" stroke-width=\"${MARK_STROKE_WIDTH}\" />`\n);\n}\n}\nconst midAngle = a1 + diff / 2;\nconst many = markCount > 1 && spec.mark && spec.mark !== 'arc';\nconst markR = spec.markRadius || (many ? r + 7 : r * 0.65);\nif (spec.mark === 'circle' && !__HAS_DOT) spec.mark = 'dot';\nif (spec.mark === 'dot' || spec.mark === 'circle' || spec.mark === 'cross' || spec.mark === 'triangle') {\nconst spread = many ? Math.min(6.5 / markR, diff / (markCount + 0.3)) : diff > 0.45 ? 0.22 : 0.16;\nfor (let i = 0; i < markCount; i++) {\nconst ang = midAngle + (i - (markCount - 1) / 2) * spread;\nconst mx = vertex.x + markR * Math.cos(ang);\nconst my = vertex.y + markR * Math.sin(ang);\nif (spec.mark === 'dot') {\nout.push(`<circle cx=\"${fmt(mx)}\" cy=\"${fmt(my)}\" r=\"2.3\" fill=\"${symColor}\" />`);\n} else if (spec.mark === 'circle') {\nout.push(\n`<circle cx=\"${fmt(mx)}\" cy=\"${fmt(my)}\" r=\"2.6\" fill=\"#FFFFFF\" stroke=\"${symColor}\" stroke-width=\"1.3\" />`\n);\n} else if (spec.mark === 'cross') {\nconst d = 2.6;\nout.push(\n`<line x1=\"${fmt(mx - d)}\" y1=\"${fmt(my - d)}\" x2=\"${fmt(mx + d)}\" y2=\"${fmt(my + d)}\" stroke=\"${symColor}\" stroke-width=\"1.3\" />`,\n`<line x1=\"${fmt(mx - d)}\" y1=\"${fmt(my + d)}\" x2=\"${fmt(mx + d)}\" y2=\"${fmt(my - d)}\" stroke=\"${symColor}\" stroke-width=\"1.3\" />`\n);\n} else if (spec.mark === 'triangle') {\nconst sz = 3.2;\nconst pA = {x: mx,y: my - sz};\nconst pB = {x: mx - sz * 0.87,y: my + sz * 0.6};\nconst pC = {x: mx + sz * 0.87,y: my + sz * 0.6};\nout.push(\n`<polygon points=\"${fmt(pA.x)},${fmt(pA.y)} ${fmt(pB.x)},${fmt(pB.y)} ${fmt(pC.x)},${fmt(pC.y)}\" fill=\"#FFFFFF\" stroke=\"${symColor}\" stroke-width=\"1.2\" />`\n);\n}\n}\n}\nif (spec.label) {\nconst labelDist = Math.min(spec.labelDistance || r + 14, r + 16);\nlet lx = vertex.x + labelDist * Math.cos(midAngle) + (spec.dx || 0);\nlet ly = vertex.y + labelDist * Math.sin(midAngle) + (spec.dy || 0);\nlet leader = null;\nlet smallFs = null;\nif (allEls && spec.dx == null && spec.dy == null) {\nconst segs = collectSegments(allEls);\nconst fs = Math.min(spec.fontSize || 13, 13);\nlet bw = Math.max(14, String(spec.label).length * fs * 0.6) / 2 + 3;\nlet bh = fs * 0.55 + 2.5;\nconst hit = (x, y) => segs.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);\nconst tryList = (dists, offs) => {\nfor (const d of dists) for (const o of offs) {\nconst a = midAngle + o;\nconst x = vertex.x + d * Math.cos(a),y = vertex.y + d * Math.sin(a);\nif (!hit(x, y)) return {x,y,a,d};\n}\nreturn null;\n};\nlet best = null;\nfor (const [wk, hk, pad, gap, far] of [[0.5, 0.4, 2.8, 5, 20], [0.48, 0.34, 2, 3.5, 42], [0.43, 0.32, 0.6, 3, 46]]) {\nif (best) break;\nconst hw = (Math.max(1.4, String(spec.label).length) * fs * TEXT_K * wk) / 2,hh = fs * TEXT_K * hk;\nconst offs = [0, 0.05, -0.05, 0.1, -0.1, 0.16, -0.16, 0.22, -0.22, 0.28, -0.28].filter((o) => Math.abs(o) < diff / 2 - 0.1);\nfor (let d = r + 7; d <= Math.min(r + far, sideMin - 9) && !best; d += 1) {\nfor (const o of offs) {\nconst a = midAngle + o;\nif (d - r < Math.abs(Math.cos(a)) * hw + Math.abs(Math.sin(a)) * hh + gap) continue;\nconst x = vertex.x + d * Math.cos(a),y = vertex.y + d * Math.sin(a);\nconst W = hw + pad,H = hh + pad;\nif (segs.some((sg) => segHitsRect(sg, x - W, y - H, x + W, y + H)) || boxHits(x - W, y - H, x + W, y + H)) continue;\nbest = {x,y,a,d};\nbreak;\n}\n}\n}\nif (!best && hit(lx, ly)) {\nconst inside = [];\nfor (let d = r + 10; d <= Math.min(r + 46, sideMin - 11); d += 4) inside.push(d);\nbest = tryList(inside, [0, 0.12, -0.12, 0.25, -0.25, 0.4, -0.4].filter((o) => Math.abs(o) < diff / 2 + 0.01));\nif (!best) {\nconst bw0 = bw,bh0 = bh; bw -= 1.5; bh -= 1;\nconst deeper = [];\nfor (let d = r + 10; d <= Math.min(r + 62, sideMin - 11); d += 2) deeper.push(d);\nbest = tryList(deeper, [0, 0.04, -0.04, 0.08, -0.08, 0.14, -0.14, 0.22, -0.22].filter((o) => Math.abs(o) < diff / 2 - 0.02));\nbw = bw0; bh = bh0;\n}\nif (!best) {\nconst bw1 = bw,bh1 = bh,len = Math.max(1.4, String(spec.label).length);\nfor (const f of [11, 10, 9]) {\nbw = (len * f * 0.55) / 2 + 0.5; bh = f * 0.42 + 0.3;\nconst ds = [];\nfor (let d = r + 4; d <= Math.min(r + 55, sideMin - 5); d += 1) ds.push(d);\nbest = tryList(ds, [0, 0.03, -0.03, 0.07, -0.07, 0.12, -0.12, 0.18, -0.18, 0.26, -0.26].filter((o) => Math.abs(o) < diff / 2 - 0.02));\nif (best) { smallFs = f; break; }\n}\nbw = bw1; bh = bh1;\n}\nif (!best) {\nconst far = [];\nfor (let d = r + 16; d <= r + 70; d += 4) far.push(d);\nbest = tryList(far, [0, 0.3, -0.3, 0.6, -0.6, 0.9, -0.9, 1.2, -1.2, 1.6, -1.6, 2.2, -2.2, Math.PI]);\nif (best) leader = best;\n}\n}\nif (best) { lx = best.x; ly = best.y; }\n}\nif (allEls) {\nconst fs3 = Math.min(spec.fontSize || 13, 13);\nconst bw3 = Math.max(14, String(spec.label).length * fs3 * 0.62) / 2 + 3,bh3 = fs3 * 0.55 + 3;\n__LABEL_BOXES.push({x0: lx - bw3,y0: ly - bh3,x1: lx + bw3,y1: ly + bh3});\n}\nif (bounds) {\nexpandBounds(bounds, lx, ly, 18);\n}\nif (leader) {\nconst ux = Math.cos(leader.a),uy = Math.sin(leader.a);\nconst sx = vertex.x + r * 0.55 * Math.cos(midAngle),sy = vertex.y + r * 0.55 * Math.sin(midAngle);\nconst ex = lx - ux * 12,ey = ly - uy * 9;\nconst lc = labelColor || th.outline;\nout.push(`<line data-leader=\"1\" x1=\"${fmt(ex)}\" y1=\"${fmt(ey)}\" x2=\"${fmt(sx)}\" y2=\"${fmt(sy)}\" stroke=\"${lc}\" stroke-width=\"1\" />`);\nconst g = Math.atan2(sy - ey, sx - ex);\nconst hx = (t) => sx - 6 * Math.cos(g + t),hy = (t) => sy - 6 * Math.sin(g + t);\nout.push(`<polyline points=\"${fmt(hx(0.4))},${fmt(hy(0.4))} ${fmt(sx)},${fmt(sy)} ${fmt(hx(-0.4))},${fmt(hy(-0.4))}\" fill=\"none\" stroke=\"${lc}\" stroke-width=\"1\" />`);\n}\nout.push(renderMathText(spec.label, lx, ly, {fontSize: smallFs || Math.min(spec.fontSize || 13, 13),fill: labelColor}));\n}\nreturn out.join('\\n  ');\n}\nfunction createBounds() {\nreturn {minX: Infinity,minY: Infinity,maxX: -Infinity,maxY: -Infinity};\n}\nfunction expandBounds(b, x, y, pad) {\nconst p = pad || 0;\nif (x - p < b.minX) b.minX = x - p;\nif (y - p < b.minY) b.minY = y - p;\nif (x + p > b.maxX) b.maxX = x + p;\nif (y + p > b.maxY) b.maxY = y + p;\n}\nfunction wrapSvg(elements, bounds, options) {\nconst opts = options || {};\nconst pad = opts.padding != null ? opts.padding : 28;\nconst minX = isFinite(bounds.minX) ? bounds.minX - pad : 0;\nconst minY = isFinite(bounds.minY) ? bounds.minY - pad : 0;\nconst maxX = isFinite(bounds.maxX) ? bounds.maxX + pad : 260;\nconst maxY = isFinite(bounds.maxY) ? bounds.maxY + pad : 220;\nconst vbW = Math.max(80, fmt(maxX - minX));\nconst vbH = Math.max(80, fmt(maxY - minY));\nconst width = opts.width || vbW;\nconst height = opts.height || vbH;\nconst bg = opts.background ? `<rect x=\"${fmt(minX)}\" y=\"${fmt(minY)}\" width=\"${vbW}\" height=\"${vbH}\" fill=\"${opts.background}\" />` : '';\nreturn `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"${fmt(minX)} ${fmt(minY)} ${vbW} ${vbH}\" width=\"${width}\" height=\"${height}\">\n  ${bg}\n  ${elements.filter(Boolean).join('\\n  ')}\n</svg>`;\n}\nfunction renderSideLength(p1, p2, label, pts, bounds, th, opt) {\nconst o = opt || {},out = [],t = String(label);\nconst dx = p2.x - p1.x,dy = p2.y - p1.y,L = Math.hypot(dx, dy) || 1;\nconst mx = (p1.x + p2.x) / 2,my = (p1.y + p2.y) / 2;\nlet nx = -dy / L,ny = dx / L;\nconst side = pts.map((q) => (q.x - mx) * nx + (q.y - my) * ny);\nconst pos = side.filter((v) => v > 4).length,neg = side.filter((v) => v < -4).length;\nif (pos > neg) { nx = -nx; ny = -ny; }\nconst outer = pos === 0 || neg === 0;\nconst half = Math.max(8, t.length * 3.4);\nif (outer && L >= half * 2 + 18) {\nconst b = o.bulge || Math.max(14, Math.min(24, L * 0.15));\nconst cx = mx + nx * b * 2,cy = my + ny * b * 2,lx = mx + nx * b + (o.dx || 0),ly = my + ny * b + (o.dy || 0);\nout.push(`<path d=\"M ${fmt(p1.x)} ${fmt(p1.y)} Q ${fmt(cx)} ${fmt(cy)} ${fmt(p2.x)} ${fmt(p2.y)}\" fill=\"none\" stroke=\"${th.outline}\" stroke-width=\"0.9\" stroke-dasharray=\"${DASH.dim}\" />`);\nout.push(`<rect x=\"${fmt(lx - half)}\" y=\"${fmt(ly - 7.5)}\" width=\"${fmt(half * 2)}\" height=\"15\" fill=\"#FFFFFF\" stroke=\"none\" />`);\nout.push(renderMathText(t, lx, ly, {fontSize: 13,fill: th.pointText}));\n__LABEL_BOXES.push({x0: lx - half,y0: ly - 9,x1: lx + half,y1: ly + 9});\nexpandBounds(bounds, lx, ly, half + 4);\n} else {\nlet ang = (Math.atan2(dy, dx) * 180) / Math.PI;\nif (ang > 90) ang -= 180;\nif (ang <= -90) ang += 180;\nconst d = o.ticks ? 12 : 9,lx = mx + nx * d + (o.dx || 0),ly = my + ny * d + (o.dy || 0);\nout.push(renderMathText(t, lx, ly, {fontSize: 13,fill: th.pointText,rotate: ang}));\n__LABEL_BOXES.push({x0: lx - 9,y0: ly - 9,x1: lx + 9,y1: ly + 9});\nexpandBounds(bounds, lx, ly, half);\n}\nreturn out.join('\\n  ');\n}\nfunction renderPointLabels(pointMap, labelSpecs, center, bounds, theme, allEls) {\nconst th = theme || createTheme();\nconst out = [];\nconst specs = labelSpecs || [];\nconst seen = {};\nconst segs = allEls ? collectSegments(allEls) : null;\nfor (let i = 0; i < specs.length; i++) {\nconst item = typeof specs[i] === 'string' ? {point: specs[i]} : specs[i];\nconst nameKey = String(item.text || item.label || item.point) + '@' + item.point;\nif (seen[nameKey]) continue;\nseen[nameKey] = true;\nconst pt = !pointMap[item.point] && item.x != null && item.y != null ? {x: item.x,y: item.y} : resolvePoint(item.point, pointMap);\nconst dir = vecUnit(vecSub(pt, center));\nconst offset = item.distance != null ? item.distance : 15;\nlet lx = item.x != null ? item.x : pt.x + dir.x * offset + (item.dx || 0);\nlet ly = item.y != null ? item.y : pt.y + dir.y * offset + (item.dy || 0);\nif (segs && item.auto) {\nlx = item.ax; ly = item.ay;\nconst bwA = 11,bhA = 10;\nconst badA = (x, y) => segs.some((sg) => segHitsRect(sg, x - bwA, y - bhA, x + bwA, y + bhA)) || boxHits(x - bwA, y - bhA, x + bwA, y + bhA);\nif (badA(lx, ly)) {\nconst baseA = Math.atan2(item.ay - pt.y, item.ax - pt.x);\nlet foundA = null;\nfor (const d of [14, 18, 23, 29]) {\nfor (let k = 0; k < 16 && !foundA; k++) {\nconst o = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.PI / 8);\nconst x = pt.x + d * Math.cos(baseA + o),y = pt.y + d * Math.sin(baseA + o);\nif (!badA(x, y)) foundA = {x,y};\n}\nif (foundA) break;\n}\nif (foundA) { lx = foundA.x; ly = foundA.y; }\n}\n__LABEL_BOXES.push({x0: lx - bwA,y0: ly - bhA,x1: lx + bwA,y1: ly + bhA});\n} else if (segs && item.x == null && item.y == null && item.dx == null && item.dy == null) {\nconst txt = String(item.text || item.label || item.point);\nconst bw = Math.max(8, txt.length * 9) / 2 + 2,bh = 10;\nconst bad = (x, y) => segs.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);\nif (bad(lx, ly)) {\nconst base = Math.atan2(dir.y, dir.x);\nlet found = null;\nconst others = Object.keys(pointMap).filter((k) => k !== item.point).map((k) => pointMap[k]);\nconst farness = (c) => Math.min(...others.map((q) => Math.hypot(q.x - c.x, q.y - c.y)), 999);\nconst roomy = (x, y, m) => !segs.some((sg) => segHitsRect(sg, x - bw - m, y - bh - m, x + bw + m, y + bh + m)) && !boxHits(x - bw - m, y - bh - m, x + bw + m, y + bh + m);\nconst dist0 = Math.hypot(pt.x - center.x, pt.y - center.y);\nconst outward = (c) => Math.hypot(c.x - center.x, c.y - center.y) >= dist0 + 4;\nfor (const [margin, onlyOut] of [[4, true], [0, true], [4, false], [0, false]]) {\nfor (const o of [0.4, 0.7, 1.0, 1.3, 1.7, 2.2]) {\nconst cands = [];\nfor (const d of onlyOut ? [offset, offset + 4, offset + 8, offset + 13, offset + 18] : [offset, offset + 4, offset + 8]) {\nfor (const sg of [1, -1]) {\nconst c = {x: pt.x + d * Math.cos(base + sg * o),y: pt.y + d * Math.sin(base + sg * o)};\nif (roomy(c.x, c.y, margin) && (!onlyOut || outward(c))) cands.push(c);\n}\nif (cands.length) break;\n}\nif (cands.length) { found = cands.sort((u, v) => farness(v) - farness(u))[0]; break; }\n}\nif (found) break;\n}\nif (found) { lx = found.x; ly = found.y; }\n}\n__LABEL_BOXES.push({x0: lx - bw,y0: ly - bh,x1: lx + bw,y1: ly + bh});\n}\nexpandBounds(bounds, lx, ly, 12);\nout.push(\nrenderMathText(item.text || item.label || item.point, lx, ly, {fontSize: item.fontSize || 16,italic: item.italic != null ? item.italic : /^[A-Za-z]$/.test(item.text || item.label || item.point),fill: item.fill || th.pointText})\n);\n}\nreturn out.join('\\n  ');\n}\nfunction normalize(svg) {\nsvg = String(svg);\nconst root = /<svg\\b[^>]*>/.exec(svg);\nif (!root || root[0].indexOf('data-figstyle') >= 0) return svg;\nconst vb = /viewBox=[\"']\\s*[-\\d.]+[ ,]+[-\\d.]+[ ,]+([\\d.]+)/.exec(root[0]),w = /\\swidth=[\"']([\\d.]+)(?:px)?[\"']/.exec(root[0]);\nconst k = vb && w && +vb[1] > 0 && +w[1] > 0 ? w[1] / vb[1] : 1;\nconst n = (v) => String(Math.round(v * 100) / 100);\nconst attr = (s, name) => { const m = new RegExp('(?:^|\\\\s)' + name + '=([\"\\'])(.*?)\\\\1').exec(s); return m ? m[2] : null; };\nsvg = svg.replace(/<([a-zA-Z][\\w-]*)((?:\\s+[^\\s<>=\\/]+(?:\\s*=\\s*(?:\"[^\"]*\"|'[^']*'))?)*)(\\s*\\/?)>/g, (all, tag, a, end) => {\nif (!a) return all;\na = a.replace(/(\\sfont-family=)(?:\"([^\"]*)\"|'([^']*)')/g, (m, p, v1, v2) => (/mono|courier|consolas/i.test(v1 || v2) ? m : `${p}\"${FONT}\"`));\na = a.replace(/(font-family:\\s*)(?![^;\"]*(?:mono|ourier|onsolas))[^;\"]+/g, '$1Times New Roman, Georgia, Malgun Gothic, serif');\na = a.replace(/(\\sfont-size=[\"']|font-size:\\s*)([\\d.]+)(?=(?:px)?\\s*[\"';])/g, (m, p, v) => {\nconst e = v * k;\nif (e < SIZE.min - 0.05) return p + n(Math.min(SIZE.min / k, v * 1.2));\nif (e > SIZE.max + 0.05) return p + n(SIZE.max / k);\nreturn m;\n});\nif (tag !== 'text' && tag !== 'tspan' && !/^(#fff(fff)?|white)$/i.test(attr(a, 'stroke') || '')) {\na = a.replace(/(\\sstroke-width=[\"']|stroke-width:\\s*)([\\d.]+)(?=(?:px)?\\s*[\"';])/g, (m, p, v) => {\nconst e = v * k,b = SCREEN_STROKE.find((r) => e >= r[0] && e < r[1]);\nreturn b ? p + n(b[2] / k) : m;\n});\n}\na = a.replace(/(\\sstroke-dasharray=[\"']|stroke-dasharray:\\s*)([\\d.]+)[ ,]+([\\d.]+)(?=\\s*[\"';])/g, (m, p, d1, d2) => {\nconst e = d1 * k;\nif (e <= 2.2 || e > 7.5 || d2 * k > 10) return m;\nconst t = e <= 4.7 ? SCREEN_DASH.dim : SCREEN_DASH.hidden;\nreturn p + n(t[0] / k) + ',' + n(t[1] / k);\n});\na = a.replace(/(\\s(?:fill|stroke)=[\"'])#(?:000|111|111111|111827|222|222222)(?=[\"'])/g, '$1#000000');\nif (tag === 'line' && /marker-(start|mid|end)=/.test(a) && attr(a, 'data-leader') == null) {\nconst len = Math.hypot(attr(a, 'x2') - attr(a, 'x1'), attr(a, 'y2') - attr(a, 'y1')) * k;\nif (len < 14) a = a.replace(/\\smarker-(start|mid|end)=(?:\"[^\"]*\"|'[^']*')/g, '');\n}\nreturn '<' + tag + a + end + '>';\n});\nconst hasFamily = /(?:^|\\s)font-family=/.test(root[0]);\nreturn svg.replace(/<svg\\b/, `<svg data-figstyle=\"1\"${hasFamily ? '' : ` font-family=\"${FONT}\"`}`);\n}\nfunction declutter(svg) {\nif (/transform=\\s*[\"'](?!rotate)|<pattern\\b|<mask|clip-path/.test(svg) || svg.indexOf('<svg', 5) > 0) return svg;\nconst at = (s, k) => { const m = new RegExp('(?:^|[ \\\\t\\\\n])' + k + '=\"([^\"]*)\"').exec(s); return m ? m[1] : null; };\nconst root = /<svg\\b[^>]*>/.exec(svg)[0];\nconst vb = (at(root, 'viewBox') || '').split(/[ ,]+/).map(Number);\nif (vb.length !== 4) return svg;\nconst k = parseFloat(at(root, 'width')) / vb[2] || 1;\nconst blank = svg.replace(/<(defs|marker)\\b[\\s\\S]*?<\\/\\1>/g, (m) => ' '.repeat(m.length));\nconst T = [],twins = [];\nfor (const m of blank.matchAll(/<text\\b([^>]*)>([\\s\\S]*?)<\\/text>/g)) {\nconst a = m[1],t = m[2].replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, 'x').trim();\nconst fs = +(at(a, 'font-size') || 13),x = +at(a, 'x'),y = +at(a, 'y');\nif (!t || at(a, 'x') == null || !isFinite(x) || !isFinite(y)) continue;\nif (/stroke(=\"|:\\s*)#fff/i.test(a) && /fill(=\"|:\\s*)#fff/i.test(a)) { twins.push({i: m.index,all: m[0],key: x + ',' + y + t}); continue; }\nconst w = [...t].reduce((s, ch) => s + (/[ .,°()\\-+−]/.test(ch) ? 0.36 : /[가-힣]/.test(ch) ? 0.95 : 0.52), 0) * fs;\nconst an = at(a, 'text-anchor') || 'start';\nconst cx = an === 'middle' ? x : an === 'end' ? x - w / 2 : x + w / 2;\nconst cy = /central|middle/.test(a) ? y : y - fs * 0.33;\nconst r = /rotate\\(\\s*(-?[\\d.]+)(?:[ ,]+(-?[\\d.]+)[ ,]+(-?[\\d.]+))?/.exec(a);\nconst th = r ? (r[1] * Math.PI) / 180 : 0,ox = r ? +(r[2] || 0) : 0,oy = r ? +(r[3] || 0) : 0;\nconst wx = r ? ox + (cx - ox) * Math.cos(th) - (cy - oy) * Math.sin(th) : cx;\nconst wy = r ? oy + (cx - ox) * Math.sin(th) + (cy - oy) * Math.cos(th) : cy;\nconst target = /\\d.*(°|cm|(?<![a-z])m(?![a-z]))|[xy]\\s*°|°\\s*[+\\-−]/.test(t);\nT.push({i: m.index,all: m[0],key: x + ',' + y + t,t,x: wx,y: wy,hw: w / 2,hh: fs * 0.3,th,target});\n}\nif (!T.some((b) => b.target)) return svg;\nconst seg = [];\nconst push = (p, q, dash) => { if (p.concat(q).every(isFinite)) seg.push({p,q,dash}); };\nfor (const m of blank.matchAll(/<(line|polygon|polyline|path|circle)\\b([^>]*)>/g)) {\nconst tag = m[1],a = m[2],st = at(a, 'stroke');\nif (!st || st === 'none' || /^(#fff(fff)?|white)$/i.test(st) || /transform=/.test(a)) continue;\nconst d = /dasharray/.test(a);\nif (tag === 'line') push([+at(a, 'x1'), +at(a, 'y1')], [+at(a, 'x2'), +at(a, 'y2')], d);\nelse if (tag === 'circle') {\nconst c = [+at(a, 'cx'), +at(a, 'cy')],r = +at(a, 'r');\nfor (let j = 0; j < 36; j++) push([c[0] + r * Math.cos(j / 36 * 2 * Math.PI), c[1] + r * Math.sin(j / 36 * 2 * Math.PI)], [c[0] + r * Math.cos((j + 1) / 36 * 2 * Math.PI), c[1] + r * Math.sin((j + 1) / 36 * 2 * Math.PI)], d);\n} else if (tag !== 'path') {\nconst P = (at(a, 'points') || '').trim().split(/\\s+/).map((s) => s.split(',').map(Number));\nfor (let i = 0; i + 1 < P.length; i++) push(P[i], P[i + 1], d);\nif (tag === 'polygon' && P.length > 2) push(P[P.length - 1], P[0], d);\n} else {\nlet cur = null,start = null;\nfor (const c of (at(a, 'd') || '').matchAll(/([MLQAZHVCmlqazhvc])([^MLQAZHVCmlqazhvc]*)/g)) {\nconst v = (c[2].match(/-?[\\d.]+/g) || []).map(Number),op = c[1];\nif (op === 'M') { cur = [v[0], v[1]]; start = cur; for (let i = 2; i + 1 < v.length; i += 2) { push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; } }\nelse if (op === 'L') for (let i = 0; i + 1 < v.length; i += 2) { if (cur) push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; }\nelse if (op === 'Q' && cur) { const s = cur; for (let j = 1; j <= 12; j++) { const u = j / 12,n = [0, 1].map((e) => (1 - u) * (1 - u) * s[e] + 2 * u * (1 - u) * v[e] + u * u * v[2 + e]); push(cur, n, d); cur = n; } }\nelse if (op === 'Z' && cur && start) { push(cur, start, d); cur = start; }\nelse cur = v.length >= 2 ? [v[v.length - 2], v[v.length - 1]] : null;\n}\n}\n}\nconst inside = (s, cx, cy, hw, hh, th) => {\nconst f = (p) => { const dx = p[0] - cx,dy = p[1] - cy; return [dx * Math.cos(th) + dy * Math.sin(th), -dx * Math.sin(th) + dy * Math.cos(th)]; };\nconst A = f(s.p),B = f(s.q); let lo = 0,hi = 1;\nfor (const e of [0, 1]) {\nconst h = e ? hh : hw,v = B[e] - A[e];\nif (Math.abs(v) < 1e-9) { if (Math.abs(A[e]) > h) return 0; continue; }\nlet t0 = (-h - A[e]) / v,t1 = (h - A[e]) / v; if (t0 > t1) [t0, t1] = [t1, t0];\nlo = Math.max(lo, t0); hi = Math.min(hi, t1);\n}\nreturn hi > lo ? (hi - lo) * Math.hypot(B[0] - A[0], B[1] - A[1]) : 0;\n};\nconst cross = (a, b, c, d) => {\nconst o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));\nreturn o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0;\n};\nconst edits = [];\nfor (const b of T) {\nif (!b.target) continue;\nconst hit = seg.filter((s) => inside(s, b.x, b.y, b.hw, b.hh, b.th) > 1.5 / k);\nif (!hit.length) continue;\nif (hit.every((s) => s.dash)) {\nif (!/paint-order/.test(b.all) && !twins.some((w) => w.key === b.key)) edits.push({b,halo: true});\ncontinue;\n}\nconst g = 1 / k;\nlet best = null;\nfor (let d = 2; d <= 18 && !best; d += 1) {\nfor (let j = 0; j < 24 && !best; j++) {\nconst x = b.x + d * g * Math.cos(j / 24 * 2 * Math.PI),y = b.y + d * g * Math.sin(j / 24 * 2 * Math.PI);\nif (x - b.hw < vb[0] || x + b.hw > vb[0] + vb[2] || y - b.hh < vb[1] || y + b.hh > vb[1] + vb[3]) continue;\nif (seg.some((s) => inside(s, x, y, b.hw + g, b.hh + g, b.th) > 0)) continue;\nif (T.some((o) => o !== b && Math.abs(o.x - x) < o.hw + b.hw && Math.abs(o.y - y) < o.hh + b.hh + 2 * g)) continue;\nif (seg.some((s) => inside(s, b.x, b.y, 1.5 * g, 1.5 * g, 0) === 0 && cross([b.x, b.y], [x, y], s.p, s.q))) continue;\nbest = {x,y};\n}\n}\nif (best) { edits.push({b,dx: best.x - b.x,dy: best.y - b.y}); b.x = best.x; b.y = best.y; }\n}\nconst n = (v) => String(Math.round(v * 100) / 100);\nconst whites = [];\nfor (const e of edits.slice()) if (!e.halo) for (const w of twins) if (w.key === e.b.key) edits.push({b: w,dx: e.dx,dy: e.dy,twin: true});\nfor (const e of edits.sort((p, q) => q.b.i - p.b.i)) {\nconst b = e.b;\nlet s = b.all;\nif (e.halo) {\nconst css = `paint-order:stroke;stroke:#ffffff;stroke-width:${n(5 / k)}px;stroke-linejoin:round;`;\ns = /^<text\\b[^>]*\\sstyle=\"/.test(s) ? s.replace(/(\\sstyle=\")/, '$1' + css) : s.replace('<text', `<text style=\"${css}\"`);\n} else {\ns = s.replace(/(<(?:text|tspan)\\b[^>]*?\\sx=\")(-?[\\d.]+)/g, (m, p, v) => p + n(+v + e.dx))\n.replace(/(<(?:text|tspan)\\b[^>]*?\\sy=\")(-?[\\d.]+)/g, (m, p, v) => p + n(+v + e.dy))\n.replace(/rotate\\(\\s*(-?[\\d.]+)[ ,]+(-?[\\d.]+)[ ,]+(-?[\\d.]+)/, (m, r, ox, oy) => `rotate(${r} ${n(+ox + e.dx)} ${n(+oy + e.dy)}`);\nif (!e.twin) whites.push({x: b.x - e.dx,y: b.y - e.dy,dx: e.dx,dy: e.dy});\n}\nsvg = svg.slice(0, b.i) + s + svg.slice(b.i + b.all.length);\n}\nif (whites.length) svg = svg.replace(/<rect\\b[^>]*>/g, (r) => {\nif (!/fill=\"(#fff(fff)?|white)\"/i.test(r)) return r;\nconst x = +at(r, 'x'),y = +at(r, 'y'),w = +at(r, 'width'),h = +at(r, 'height');\nconst m = whites.find((q) => h < 30 && Math.abs(x + w / 2 - q.x) < 3 && Math.abs(y + h / 2 - q.y) < 4);\nreturn m ? r.replace(/(\\sx=\")[^\"]*/, '$1' + n(x + m.dx)).replace(/(\\sy=\")[^\"]*/, '$1' + n(y + m.dy)) : r;\n});\nreturn svg;\n}\nfunction install(mod) {\nconst base = mod.exports && mod.exports.renderFigure;\nif (!base || base.__figstyle) return;\nconst wrapped = function () { const s = normalize(base.apply(this, arguments)); return api.declutterOn ? declutter(s) : s; };\nwrapped.__figstyle = true;\nmod.exports.renderFigure = wrapped;\n}\nconst using = (boxes, fn) => { __LABEL_BOXES = boxes || []; return fn(); };\nconst core = {text: renderMathText,ticks: renderTicks,parallel: renderParallelMarks,segments: collectSegments,segHitsRect,createBounds,expandBounds,wrapSvg,angle: (b, hasDot, ...args) => { __HAS_DOT = hasDot; return using(b, () => renderAngle(...args)); },sideLength: (b, ...args) => using(b, () => renderSideLength(...args)),pointLabels: (b, ...args) => using(b, () => renderPointLabels(...args))};\nconst api = {install,core};\nreturn api;\n})();\nFIGSTYLE.declutterOn = true;\nconst DEFAULT_STROKE = '#000000';\nconst DEFAULT_STROKE_WIDTH = 2;\nconst MARK_STROKE_WIDTH = 1.5;\nconst SHADE_GRAY = '#D4D4D8';\nconst SERIF_FONT = \"'Times New Roman', Georgia, 'Noto Serif KR', serif\";\nconst COLOR_PALETTE = {outline: '#1e3a8a',unknown: '#dc2626',given: '#2563eb',pointText: '#000000',shade: '#bfdbfe',groups: ['#16a34a', '#ea580c', '#7c3aed']};\nfunction createTheme(spec) {\nconst mode = spec && spec.theme === 'color' ? 'color' : 'bw';\nconst isColor = mode === 'color';\nconst groupMap = {};\nlet groupIndex = 0;\nreturn {mode,isColor,outline: isColor ? COLOR_PALETTE.outline : DEFAULT_STROKE,unknown: isColor ? COLOR_PALETTE.unknown : DEFAULT_STROKE,given: isColor ? COLOR_PALETTE.given : DEFAULT_STROKE,pointText: isColor ? COLOR_PALETTE.pointText : DEFAULT_STROKE,rightAngle: isColor ? COLOR_PALETTE.outline : DEFAULT_STROKE,shade: isColor ? COLOR_PALETTE.shade : SHADE_GRAY,getGroupColor(key) {\nif (!isColor) return DEFAULT_STROKE;\nif (!groupMap[key]) {\ngroupMap[key] = COLOR_PALETTE.groups[groupIndex % COLOR_PALETTE.groups.length];\ngroupIndex += 1;\n}\nreturn groupMap[key];\n},resolveShadeFill(shade, fill) {\nif (shade === 'gray' || shade === true) {\nreturn isColor ? COLOR_PALETTE.shade : SHADE_GRAY;\n}\nif (isColor && (fill === SHADE_GRAY || fill === 'gray' || fill === 'lightgray')) {\nreturn COLOR_PALETTE.shade;\n}\nreturn fill || 'none';\n},classifyLabel(label) {\nif (!isColor) return DEFAULT_STROKE;\nconst s = String(label == null ? '' : label).trim();\nif (!s) return DEFAULT_STROKE;\nconst stripped = s\n.replace(/(?:^|[\\d\\s.])(cm²|mm²|m²|cm|mm|m)(?![A-Za-z])/g, '')\n.replace(/π/g, '');\nreturn /[A-Za-z]/.test(stripped) ? COLOR_PALETTE.unknown : COLOR_PALETTE.given;\n}};\n}\nfunction rad(deg) {\nreturn (deg * Math.PI) / 180;\n}\nfunction deg(radVal) {\nreturn (radVal * 180) / Math.PI;\n}\nfunction fmt(n) {\nreturn Number(n.toFixed(2));\n}\nfunction escapeXml(str) {\nreturn String(str)\n.replace(/&/g, '&amp;')\n.replace(/</g, '&lt;')\n.replace(/>/g, '&gt;')\n.replace(/\"/g, '&quot;');\n}\nfunction vecSub(a, b) {\nreturn {x: a.x - b.x,y: a.y - b.y};\n}\nfunction vecLen(v) {\nreturn Math.hypot(v.x, v.y);\n}\nfunction vecUnit(v) {\nconst l = vecLen(v) || 1;\nreturn {x: v.x / l,y: v.y / l};\n}\nfunction vecAdd(a, b) {\nreturn {x: a.x + b.x,y: a.y + b.y};\n}\nfunction vecScale(v, s) {\nreturn {x: v.x * s,y: v.y * s};\n}\nfunction dist(a, b) {\nreturn Math.hypot(a.x - b.x, a.y - b.y);\n}\nfunction normalizeAngle(a) {\nconst twoPi = Math.PI * 2;\nreturn ((a % twoPi) + twoPi) % twoPi;\n}\nfunction renderMathText(text, x, y, options) { return FIGSTYLE.core.text(text, x, y, options); }\nfunction resolvePoint(pt, pointMap) {\nif (typeof pt === 'string') {\nif (!pointMap[pt]) {\nthrow new Error(`알 수 없는 점 이름입니다: \"${pt}\"`);\n}\nreturn pointMap[pt];\n}\nif (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {\nreturn pt;\n}\nthrow new Error('점 좌표 또는 점 이름이 올바르지 않습니다.');\n}\nfunction centroidOf(pts) {\nif (!pts.length) return {x: 0,y: 0};\nlet sx = 0;\nlet sy = 0;\nfor (let i = 0; i < pts.length; i++) {\nsx += pts[i].x;\nsy += pts[i].y;\n}\nreturn {x: sx / pts.length,y: sy / pts.length};\n}\nfunction renderTicks(p1, p2, count, tickLen, color) { return FIGSTYLE.core.ticks(p1, p2, count, tickLen, color); }\nfunction renderParallelMarks(p1, p2, count, reverse, color) { return FIGSTYLE.core.parallel(p1, p2, count, reverse, color); }\nfunction collectSegments(els) { return FIGSTYLE.core.segments(els); }\nlet __LABEL_BOXES = [];\nlet __HAS_DOT = false;\nfunction boxHits(x0, y0, x1, y1) {\nreturn __LABEL_BOXES.some((q) => x0 < q.x1 && x1 > q.x0 && y0 < q.y1 && y1 > q.y0);\n}\nfunction segHitsRect(sg, x0, y0, x1, y1) { return FIGSTYLE.core.segHitsRect(sg, x0, y0, x1, y1); }\nfunction renderAngle(vertex, pFrom, pTo, angleSpec, bounds, theme, allEls) { return FIGSTYLE.core.angle(__LABEL_BOXES, __HAS_DOT, vertex, pFrom, pTo, angleSpec, bounds, theme || createTheme(), allEls); }\nfunction createBounds() { return FIGSTYLE.core.createBounds(); }\nfunction expandBounds(b, x, y, pad) { return FIGSTYLE.core.expandBounds(b, x, y, pad); }\nfunction wrapSvg(elements, bounds, options) { return FIGSTYLE.core.wrapSvg(elements, bounds, options); }\nfunction renderSideLength(p1, p2, label, pts, bounds, th, opt) { return FIGSTYLE.core.sideLength(__LABEL_BOXES, p1, p2, label, pts, bounds, th, opt); }\nfunction renderPointLabels(pointMap, labelSpecs, center, bounds, theme, allEls) { return FIGSTYLE.core.pointLabels(__LABEL_BOXES, pointMap, labelSpecs, center, bounds, theme || createTheme(), allEls); }\nfunction drawGeometryScene(data) {\nconst spec = data || {};\nconst th = createTheme(spec);\nconst sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;\nconst pointMap = Object.assign({}, spec.points || {});\nconst bounds = createBounds();\nconst els = [];\nconst keys = Object.keys(pointMap);\nfor (let i = 0; i < keys.length; i++) {\nconst p = pointMap[keys[i]];\nexpandBounds(bounds, p.x, p.y, 4);\n}\nconst fills = spec.polygons || [];\nfor (let i = 0; i < fills.length; i++) {\nconst poly = fills[i];\nconst pts = (poly.points || []).map((pt) => resolvePoint(pt, pointMap));\nconst ptStr = pts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ');\nconst fillCol = th.resolveShadeFill(poly.shade, poly.fill);\nconst dash = poly.dashed ? ' stroke-dasharray=\"5,4\"' : '';\nels.push(\n`<polygon points=\"${ptStr}\" fill=\"${fillCol}\" stroke=\"${th.outline}\" stroke-width=\"${poly.strokeWidth || sw}\" stroke-linejoin=\"round\"${dash} />`\n);\n}\nconst circles = spec.circles || [];\nfor (let i = 0; i < circles.length; i++) {\nconst c = circles[i];\nconst center = c.center ? resolvePoint(c.center, pointMap) : {x: c.cx,y: c.cy};\nexpandBounds(bounds, center.x - c.r, center.y - c.r, 4);\nexpandBounds(bounds, center.x + c.r, center.y + c.r, 4);\nconst fillCol = th.resolveShadeFill(c.shade, c.fill);\nconst dash = c.dashed ? ' stroke-dasharray=\"5,4\"' : '';\nels.push(\n`<circle cx=\"${fmt(center.x)}\" cy=\"${fmt(center.y)}\" r=\"${fmt(c.r)}\" fill=\"${fillCol}\" stroke=\"${th.outline}\" stroke-width=\"${c.strokeWidth || sw}\"${dash} />`\n);\n}\nconst lines = spec.lines || [];\nfor (let i = 0; i < lines.length; i++) {\nconst ln = lines[i];\nconst p1 = resolvePoint(ln.from, pointMap);\nconst p2 = resolvePoint(ln.to, pointMap);\nexpandBounds(bounds, p1.x, p1.y, 4);\nexpandBounds(bounds, p2.x, p2.y, 4);\nconst dash = ln.dashed ? ' stroke-dasharray=\"5,4\"' : '';\nels.push(\n`<line x1=\"${fmt(p1.x)}\" y1=\"${fmt(p1.y)}\" x2=\"${fmt(p2.x)}\" y2=\"${fmt(p2.y)}\" stroke=\"${th.outline}\" stroke-width=\"${ln.strokeWidth || sw}\" stroke-linecap=\"round\"${dash} />`\n);\nif (ln.ticks) {\nels.push(renderTicks(p1, p2, ln.ticks, undefined, th.getGroupColor(`ticks-${ln.ticks}`)));\n}\nif (ln.parallel) {\nels.push(renderParallelMarks(p1, p2, ln.parallel, ln.parallelReverse, th.getGroupColor(`parallel-${ln.parallel}`)));\n}\nif (ln.label) {\nels.push(renderSideLength(resolvePoint(ln.from, pointMap), resolvePoint(ln.to, pointMap), ln.label, Object.keys(pointMap).map((q) => pointMap[q]), bounds, th, {bulge: ln.bulge,dx: ln.labelDx,dy: ln.labelDy,ticks: ln.ticks}));\n}\n}\nconst dots = spec.dots || [];\nfor (let i = 0; i < dots.length; i++) {\nconst p = resolvePoint(dots[i], pointMap);\nels.push(`<circle cx=\"${fmt(p.x)}\" cy=\"${fmt(p.y)}\" r=\"2.6\" fill=\"${th.pointText}\" />`);\n}\nconst angles = spec.angles || [];\nfor (let i = 0; i < angles.length; i++) {\nconst ang = angles[i];\nconst v = resolvePoint(ang.vertex, pointMap);\nconst p1 = resolvePoint(ang.from, pointMap);\nconst p2 = resolvePoint(ang.to, pointMap);\nels.push(renderAngle(v, p1, p2, ang, bounds, th, els));\n}\nif (spec.labels && spec.labels.length) {\nconst center = centroidOf(keys.map((k) => pointMap[k]));\nels.push(renderPointLabels(pointMap, spec.labels, center, bounds, th, els));\n}\nconst extraTexts = spec.texts || [];\nfor (let i = 0; i < extraTexts.length; i++) {\nconst t = extraTexts[i];\nexpandBounds(bounds, t.x, t.y, 14);\nels.push(renderMathText(t.text, t.x, t.y, {fontSize: t.fontSize || 15,fill: t.fill || th.classifyLabel(t.text)}));\n}\nreturn wrapSvg(els, bounds, spec);\n}\nconst TEXT_K = 0.8;\nfunction enlargeFigure(svg) {\nconst k = 1.35,lk = 0.85;\nconst n = (v) => String(Math.round(v * 100) / 100);\nreturn svg\n.replace(/(<svg [^>]*?width=\")([0-9.]+)(\" height=\")([0-9.]+)\"/, (m, a, w, b, h) => a + n(w * k) + b + n(h * k) + '\"')\n.replace(/font-size=\"([0-9.]+)\"/g, (m, v) => `font-size=\"${n(v * TEXT_K)}\"`)\n.replace(/stroke-width=\"([0-9.]+)\"/g, (m, v) => `stroke-width=\"${n(v * lk)}\"`);\n}\nfunction renderFigure(toolName, data) {\n__HAS_DOT = JSON.stringify(arguments[1] || '').includes('\"mark\":\"dot\"');\n__LABEL_BOXES = [];\nconst map = {drawGeometryScene};\nif (!map[toolName]) {\nthrow new Error(`존재하지 않는 그림 도구입니다: \"${toolName}\"`);\n}\nreturn enlargeFigure(map[toolName](data));\n}\nmodule.exports = {drawGeometryScene,renderFigure};\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;\n;FIGSTYLE.install(module);\n\n};\n};\nconst links = {\"units/m3_trig_plus/figure_tools.js\":{}};\nconst assets = {};\nconst manifest = {\"drawGeometryScene\":{\"name\":\"drawGeometryScene\",\"version\":\"drawGeometryScene\",\"source\":\"units/m3_trig_plus/figure_tools.js\",\"caller\":\"drawGeometryScene\",\"component\":false,\"verified\":true,\"sha256\":\"d128b5ef690fe759ca743aaa20ebacf56f1097f1ce582a502a3231df4db20e17\",\"example\":{\"points\":{\"A\":{\"x\":235,\"y\":55},\"B\":{\"x\":165,\"y\":165},\"C\":{\"x\":255,\"y\":165},\"D\":{\"x\":85,\"y\":165},\"E\":{\"x\":189,\"y\":127},\"F\":{\"x\":243,\"y\":103}},\"lines\":[{\"from\":\"A\",\"to\":\"B\"},{\"from\":\"A\",\"to\":\"C\"},{\"from\":\"D\",\"to\":\"C\"},{\"from\":\"D\",\"to\":\"F\"}],\"angles\":[{\"vertex\":\"A\",\"from\":\"B\",\"to\":\"C\",\"label\":\"40°\",\"radius\":18,\"labelDistance\":32},{\"vertex\":\"C\",\"from\":\"A\",\"to\":\"B\",\"label\":\"80°\",\"radius\":18,\"labelDistance\":32},{\"vertex\":\"D\",\"from\":\"F\",\"to\":\"C\",\"label\":\"x\",\"radius\":22,\"labelDistance\":36},{\"vertex\":\"E\",\"from\":\"B\",\"to\":\"F\",\"label\":\"5x+20°\",\"radius\":18,\"labelDistance\":38}],\"labels\":[\"A\",\"B\",\"C\",\"D\",\"E\"]}}};\n\n  const quiet = {log(){}, info(){}, warn(){}, error(){}, debug(){}};\n  const roots = new Map();\n  function loadRoot(source) {\n    if (roots.has(source)) return roots.get(source);\n    const cache = new Map(), isolated = Object.create(root);\n    isolated.console = quiet;\n    function local(id) {\n      if (cache.has(id)) return cache.get(id).exports;\n      if (Object.prototype.hasOwnProperty.call(assets, id)) return assets[id];\n      if (!factories[id]) throw Error('Unknown bundled context: ' + id);\n      const mod = {exports: {}};\n      cache.set(id, mod);\n      function req(ref) {\n        const dep = links[id] && links[id][ref];\n        if (!dep) throw Error('Unresolved bundled dependency: ' + id + ': ' + ref);\n        return local(dep);\n      }\n      const execute = factories[id](isolated, undefined, undefined, undefined,\n        quiet, root.setTimeout, root.clearTimeout, root.Buffer);\n      const slash = id.lastIndexOf('/');\n      execute.call(isolated, mod.exports, req, mod, 'registry/' + id,\n        slash < 0 ? 'registry' : 'registry/' + id.slice(0, slash));\n      return mod.exports;\n    }\n    const result = local(source);\n    roots.set(source, result);\n    return result;\n  }\n  // 여러 묶음을 함께 읽어도 공개 전역은 PT 하나. 버전 키 충돌은 명시적으로 거부.\n  const previous = root.PT;\n  if (previous && previous.__pictureToolBundle !== 1) throw Error('PT namespace already in use');\n  const api = previous || Object.create(null);\n  if (!previous) {\n    Object.defineProperty(api, '__pictureToolBundle', {value: 1});\n    api.manifest = Object.create(null);\n    api.tools = Object.create(null);\n    api.aliases = Object.create(null);\n    api.render = function(version, input) {\n      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);\n      return api.tools[version](input);\n    };\n  }\n  for (const version of Object.keys(manifest)) {\n    const m = manifest[version], old = api.manifest[version];\n    if (old && (old.sha256 !== m.sha256 || old.caller !== m.caller)) throw Error('Tool version collision: ' + version);\n    if (old) continue;\n    if (Object.prototype.hasOwnProperty.call(api, version) && !api.aliases[version]) throw Error('Reserved PT key: ' + version);\n    const fn = function(input) {\n      const mod = loadRoot(m.source);\n      if (typeof mod.renderFigure !== 'function') throw Error('No renderFigure: ' + m.source);\n      const svg = mod.renderFigure(m.caller, input);\n      if (typeof svg !== 'string' || !/^\\s*<svg\\b/.test(svg)) throw Error('SVG 문자열이 아님: ' + version);\n      return svg;\n    };\n    api.manifest[version] = m;\n    api.tools[version] = fn;\n    api[version] = fn;\n    delete api.aliases[version];\n  }\n  for (const version of Object.keys(manifest)) {\n    const name = manifest[version].name;\n    if (!Object.prototype.hasOwnProperty.call(api, name)) {\n      api[name] = api.tools[version];\n      api.aliases[name] = version;\n    }\n  }\n  root.PT = api;\n  if (hostModule) hostModule.exports = api;\n})(typeof globalThis !== 'undefined' ? globalThis : this,\n   typeof module === 'object' && module && module.exports ? module : null);\n\n  var __cur = __g.PT || {};\n  if (__prev) {\n    var __merged = Object.assign({}, __prev, __cur);\n    __merged.tools = Object.assign({}, __prev.tools || {}, __cur.tools || {});\n    __merged.aliases = Object.assign({}, __prev.aliases || {}, __cur.aliases || {});\n    __g.PT = __merged;\n  }\n})();\n;(function(){\n  var __g = (typeof globalThis !== 'undefined' ? globalThis : this);\n  var __prev = __g.PT || null;\n  try { delete __g.PT; } catch(_) { __g.PT = undefined; }\n  var module = undefined, exports = undefined;\n  /* Picture_Tool standalone slim bundle. AST 도달 가능성 · 외부 파일/패키지 불필요.\n * Browser: PT.drawXxx(input); Node: const PT = require('./bundle.js');\n * 버전 확정 호출: PT.render('목록 버전', input), PT.manifest 참조.\n * 서로 다른 문맥은 상태와 보조 함수 이름이 달라 합치지 않는다.\n * HTML의 script 본문 또는 HELPERS_JS에 이 파일 전체를 붙일 수 있다.\n */\n(function(root, hostModule) {\n  const factories = Object.create(null);\nfactories[\"units/m1_solid/figure_tools.js\"] = function(globalThis, window, self, global, console, setTimeout, clearTimeout, Buffer) {\nreturn function(exports, require, module, __filename, __dirname) {\n\n'use strict';\nvar FIGSTYLE = (function () {\nconst FONT = \"'Times New Roman', Georgia, 'Noto Serif KR', 'Malgun Gothic', serif\";\nconst SIZE = {label: 13,side: 13,point: 16,min: 11,max: 19};\nconst SCREEN_STROKE = [[0.55, 0.85, 0.75], [0.85, 1.2, 1.0], [1.2, 1.6, 1.35], [1.6, 2.75, 1.9]];\nconst SCREEN_DASH = {dim: [4, 3.2],hidden: [5.5, 4.5]};\nfunction normalize(svg) {\nsvg = String(svg);\nconst root = /<svg\\b[^>]*>/.exec(svg);\nif (!root || root[0].indexOf('data-figstyle') >= 0) return svg;\nconst vb = /viewBox=[\"']\\s*[-\\d.]+[ ,]+[-\\d.]+[ ,]+([\\d.]+)/.exec(root[0]),w = /\\swidth=[\"']([\\d.]+)(?:px)?[\"']/.exec(root[0]);\nconst k = vb && w && +vb[1] > 0 && +w[1] > 0 ? w[1] / vb[1] : 1;\nconst n = (v) => String(Math.round(v * 100) / 100);\nconst attr = (s, name) => { const m = new RegExp('(?:^|\\\\s)' + name + '=([\"\\'])(.*?)\\\\1').exec(s); return m ? m[2] : null; };\nsvg = svg.replace(/<([a-zA-Z][\\w-]*)((?:\\s+[^\\s<>=\\/]+(?:\\s*=\\s*(?:\"[^\"]*\"|'[^']*'))?)*)(\\s*\\/?)>/g, (all, tag, a, end) => {\nif (!a) return all;\na = a.replace(/(\\sfont-family=)(?:\"([^\"]*)\"|'([^']*)')/g, (m, p, v1, v2) => (/mono|courier|consolas/i.test(v1 || v2) ? m : `${p}\"${FONT}\"`));\na = a.replace(/(font-family:\\s*)(?![^;\"]*(?:mono|ourier|onsolas))[^;\"]+/g, '$1Times New Roman, Georgia, Malgun Gothic, serif');\na = a.replace(/(\\sfont-size=[\"']|font-size:\\s*)([\\d.]+)(?=(?:px)?\\s*[\"';])/g, (m, p, v) => {\nconst e = v * k;\nif (e < SIZE.min - 0.05) return p + n(Math.min(SIZE.min / k, v * 1.2));\nif (e > SIZE.max + 0.05) return p + n(SIZE.max / k);\nreturn m;\n});\nif (tag !== 'text' && tag !== 'tspan' && !/^(#fff(fff)?|white)$/i.test(attr(a, 'stroke') || '')) {\na = a.replace(/(\\sstroke-width=[\"']|stroke-width:\\s*)([\\d.]+)(?=(?:px)?\\s*[\"';])/g, (m, p, v) => {\nconst e = v * k,b = SCREEN_STROKE.find((r) => e >= r[0] && e < r[1]);\nreturn b ? p + n(b[2] / k) : m;\n});\n}\na = a.replace(/(\\sstroke-dasharray=[\"']|stroke-dasharray:\\s*)([\\d.]+)[ ,]+([\\d.]+)(?=\\s*[\"';])/g, (m, p, d1, d2) => {\nconst e = d1 * k;\nif (e <= 2.2 || e > 7.5 || d2 * k > 10) return m;\nconst t = e <= 4.7 ? SCREEN_DASH.dim : SCREEN_DASH.hidden;\nreturn p + n(t[0] / k) + ',' + n(t[1] / k);\n});\na = a.replace(/(\\s(?:fill|stroke)=[\"'])#(?:000|111|111111|111827|222|222222)(?=[\"'])/g, '$1#000000');\nif (tag === 'line' && /marker-(start|mid|end)=/.test(a) && attr(a, 'data-leader') == null) {\nconst len = Math.hypot(attr(a, 'x2') - attr(a, 'x1'), attr(a, 'y2') - attr(a, 'y1')) * k;\nif (len < 14) a = a.replace(/\\smarker-(start|mid|end)=(?:\"[^\"]*\"|'[^']*')/g, '');\n}\nreturn '<' + tag + a + end + '>';\n});\nconst hasFamily = /(?:^|\\s)font-family=/.test(root[0]);\nreturn svg.replace(/<svg\\b/, `<svg data-figstyle=\"1\"${hasFamily ? '' : ` font-family=\"${FONT}\"`}`);\n}\nfunction declutter(svg) {\nif (/transform=\\s*[\"'](?!rotate)|<pattern\\b|<mask|clip-path/.test(svg) || svg.indexOf('<svg', 5) > 0) return svg;\nconst at = (s, k) => { const m = new RegExp('(?:^|[ \\\\t\\\\n])' + k + '=\"([^\"]*)\"').exec(s); return m ? m[1] : null; };\nconst root = /<svg\\b[^>]*>/.exec(svg)[0];\nconst vb = (at(root, 'viewBox') || '').split(/[ ,]+/).map(Number);\nif (vb.length !== 4) return svg;\nconst k = parseFloat(at(root, 'width')) / vb[2] || 1;\nconst blank = svg.replace(/<(defs|marker)\\b[\\s\\S]*?<\\/\\1>/g, (m) => ' '.repeat(m.length));\nconst T = [],twins = [];\nfor (const m of blank.matchAll(/<text\\b([^>]*)>([\\s\\S]*?)<\\/text>/g)) {\nconst a = m[1],t = m[2].replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, 'x').trim();\nconst fs = +(at(a, 'font-size') || 13),x = +at(a, 'x'),y = +at(a, 'y');\nif (!t || at(a, 'x') == null || !isFinite(x) || !isFinite(y)) continue;\nif (/stroke(=\"|:\\s*)#fff/i.test(a) && /fill(=\"|:\\s*)#fff/i.test(a)) { twins.push({i: m.index,all: m[0],key: x + ',' + y + t}); continue; }\nconst w = [...t].reduce((s, ch) => s + (/[ .,°()\\-+−]/.test(ch) ? 0.36 : /[가-힣]/.test(ch) ? 0.95 : 0.52), 0) * fs;\nconst an = at(a, 'text-anchor') || 'start';\nconst cx = an === 'middle' ? x : an === 'end' ? x - w / 2 : x + w / 2;\nconst cy = /central|middle/.test(a) ? y : y - fs * 0.33;\nconst r = /rotate\\(\\s*(-?[\\d.]+)(?:[ ,]+(-?[\\d.]+)[ ,]+(-?[\\d.]+))?/.exec(a);\nconst th = r ? (r[1] * Math.PI) / 180 : 0,ox = r ? +(r[2] || 0) : 0,oy = r ? +(r[3] || 0) : 0;\nconst wx = r ? ox + (cx - ox) * Math.cos(th) - (cy - oy) * Math.sin(th) : cx;\nconst wy = r ? oy + (cx - ox) * Math.sin(th) + (cy - oy) * Math.cos(th) : cy;\nconst target = /\\d.*(°|cm|(?<![a-z])m(?![a-z]))|[xy]\\s*°|°\\s*[+\\-−]/.test(t);\nT.push({i: m.index,all: m[0],key: x + ',' + y + t,t,x: wx,y: wy,hw: w / 2,hh: fs * 0.3,th,target});\n}\nif (!T.some((b) => b.target)) return svg;\nconst seg = [];\nconst push = (p, q, dash) => { if (p.concat(q).every(isFinite)) seg.push({p,q,dash}); };\nfor (const m of blank.matchAll(/<(line|polygon|polyline|path|circle)\\b([^>]*)>/g)) {\nconst tag = m[1],a = m[2],st = at(a, 'stroke');\nif (!st || st === 'none' || /^(#fff(fff)?|white)$/i.test(st) || /transform=/.test(a)) continue;\nconst d = /dasharray/.test(a);\nif (tag === 'line') push([+at(a, 'x1'), +at(a, 'y1')], [+at(a, 'x2'), +at(a, 'y2')], d);\nelse if (tag === 'circle') {\nconst c = [+at(a, 'cx'), +at(a, 'cy')],r = +at(a, 'r');\nfor (let j = 0; j < 36; j++) push([c[0] + r * Math.cos(j / 36 * 2 * Math.PI), c[1] + r * Math.sin(j / 36 * 2 * Math.PI)], [c[0] + r * Math.cos((j + 1) / 36 * 2 * Math.PI), c[1] + r * Math.sin((j + 1) / 36 * 2 * Math.PI)], d);\n} else if (tag !== 'path') {\nconst P = (at(a, 'points') || '').trim().split(/\\s+/).map((s) => s.split(',').map(Number));\nfor (let i = 0; i + 1 < P.length; i++) push(P[i], P[i + 1], d);\nif (tag === 'polygon' && P.length > 2) push(P[P.length - 1], P[0], d);\n} else {\nlet cur = null,start = null;\nfor (const c of (at(a, 'd') || '').matchAll(/([MLQAZHVCmlqazhvc])([^MLQAZHVCmlqazhvc]*)/g)) {\nconst v = (c[2].match(/-?[\\d.]+/g) || []).map(Number),op = c[1];\nif (op === 'M') { cur = [v[0], v[1]]; start = cur; for (let i = 2; i + 1 < v.length; i += 2) { push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; } }\nelse if (op === 'L') for (let i = 0; i + 1 < v.length; i += 2) { if (cur) push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; }\nelse if (op === 'Q' && cur) { const s = cur; for (let j = 1; j <= 12; j++) { const u = j / 12,n = [0, 1].map((e) => (1 - u) * (1 - u) * s[e] + 2 * u * (1 - u) * v[e] + u * u * v[2 + e]); push(cur, n, d); cur = n; } }\nelse if (op === 'Z' && cur && start) { push(cur, start, d); cur = start; }\nelse cur = v.length >= 2 ? [v[v.length - 2], v[v.length - 1]] : null;\n}\n}\n}\nconst inside = (s, cx, cy, hw, hh, th) => {\nconst f = (p) => { const dx = p[0] - cx,dy = p[1] - cy; return [dx * Math.cos(th) + dy * Math.sin(th), -dx * Math.sin(th) + dy * Math.cos(th)]; };\nconst A = f(s.p),B = f(s.q); let lo = 0,hi = 1;\nfor (const e of [0, 1]) {\nconst h = e ? hh : hw,v = B[e] - A[e];\nif (Math.abs(v) < 1e-9) { if (Math.abs(A[e]) > h) return 0; continue; }\nlet t0 = (-h - A[e]) / v,t1 = (h - A[e]) / v; if (t0 > t1) [t0, t1] = [t1, t0];\nlo = Math.max(lo, t0); hi = Math.min(hi, t1);\n}\nreturn hi > lo ? (hi - lo) * Math.hypot(B[0] - A[0], B[1] - A[1]) : 0;\n};\nconst cross = (a, b, c, d) => {\nconst o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));\nreturn o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0;\n};\nconst edits = [];\nfor (const b of T) {\nif (!b.target) continue;\nconst hit = seg.filter((s) => inside(s, b.x, b.y, b.hw, b.hh, b.th) > 1.5 / k);\nif (!hit.length) continue;\nif (hit.every((s) => s.dash)) {\nif (!/paint-order/.test(b.all) && !twins.some((w) => w.key === b.key)) edits.push({b,halo: true});\ncontinue;\n}\nconst g = 1 / k;\nlet best = null;\nfor (let d = 2; d <= 18 && !best; d += 1) {\nfor (let j = 0; j < 24 && !best; j++) {\nconst x = b.x + d * g * Math.cos(j / 24 * 2 * Math.PI),y = b.y + d * g * Math.sin(j / 24 * 2 * Math.PI);\nif (x - b.hw < vb[0] || x + b.hw > vb[0] + vb[2] || y - b.hh < vb[1] || y + b.hh > vb[1] + vb[3]) continue;\nif (seg.some((s) => inside(s, x, y, b.hw + g, b.hh + g, b.th) > 0)) continue;\nif (T.some((o) => o !== b && Math.abs(o.x - x) < o.hw + b.hw && Math.abs(o.y - y) < o.hh + b.hh + 2 * g)) continue;\nif (seg.some((s) => inside(s, b.x, b.y, 1.5 * g, 1.5 * g, 0) === 0 && cross([b.x, b.y], [x, y], s.p, s.q))) continue;\nbest = {x,y};\n}\n}\nif (best) { edits.push({b,dx: best.x - b.x,dy: best.y - b.y}); b.x = best.x; b.y = best.y; }\n}\nconst n = (v) => String(Math.round(v * 100) / 100);\nconst whites = [];\nfor (const e of edits.slice()) if (!e.halo) for (const w of twins) if (w.key === e.b.key) edits.push({b: w,dx: e.dx,dy: e.dy,twin: true});\nfor (const e of edits.sort((p, q) => q.b.i - p.b.i)) {\nconst b = e.b;\nlet s = b.all;\nif (e.halo) {\nconst css = `paint-order:stroke;stroke:#ffffff;stroke-width:${n(5 / k)}px;stroke-linejoin:round;`;\ns = /^<text\\b[^>]*\\sstyle=\"/.test(s) ? s.replace(/(\\sstyle=\")/, '$1' + css) : s.replace('<text', `<text style=\"${css}\"`);\n} else {\ns = s.replace(/(<(?:text|tspan)\\b[^>]*?\\sx=\")(-?[\\d.]+)/g, (m, p, v) => p + n(+v + e.dx))\n.replace(/(<(?:text|tspan)\\b[^>]*?\\sy=\")(-?[\\d.]+)/g, (m, p, v) => p + n(+v + e.dy))\n.replace(/rotate\\(\\s*(-?[\\d.]+)[ ,]+(-?[\\d.]+)[ ,]+(-?[\\d.]+)/, (m, r, ox, oy) => `rotate(${r} ${n(+ox + e.dx)} ${n(+oy + e.dy)}`);\nif (!e.twin) whites.push({x: b.x - e.dx,y: b.y - e.dy,dx: e.dx,dy: e.dy});\n}\nsvg = svg.slice(0, b.i) + s + svg.slice(b.i + b.all.length);\n}\nif (whites.length) svg = svg.replace(/<rect\\b[^>]*>/g, (r) => {\nif (!/fill=\"(#fff(fff)?|white)\"/i.test(r)) return r;\nconst x = +at(r, 'x'),y = +at(r, 'y'),w = +at(r, 'width'),h = +at(r, 'height');\nconst m = whites.find((q) => h < 30 && Math.abs(x + w / 2 - q.x) < 3 && Math.abs(y + h / 2 - q.y) < 4);\nreturn m ? r.replace(/(\\sx=\")[^\"]*/, '$1' + n(x + m.dx)).replace(/(\\sy=\")[^\"]*/, '$1' + n(y + m.dy)) : r;\n});\nreturn svg;\n}\nfunction install(mod) {\nconst base = mod.exports && mod.exports.renderFigure;\nif (!base || base.__figstyle) return;\nconst wrapped = function () { const s = normalize(base.apply(this, arguments)); return api.declutterOn ? declutter(s) : s; };\nwrapped.__figstyle = true;\nmod.exports.renderFigure = wrapped;\n}\nconst api = {install};\nreturn api;\n})();\nFIGSTYLE.declutterOn = true;\nconst DEFAULT_STROKE = '#000000';\nconst DEFAULT_STROKE_WIDTH = 2;\nconst MARK_STROKE_WIDTH = 1.4;\nconst HIDDEN_STROKE_WIDTH = 1.5;\nconst SHADE_GRAY = '#D4D4D8';\nconst WATER_GRAY = '#CBD5E1';\nconst SERIF_FONT = \"'Times New Roman', Georgia, 'Noto Serif KR', serif\";\nconst COLOR_PALETTE = {outline: '#1e3a8a',unknown: '#dc2626',given: '#2563eb',pointText: '#000000',shade: '#bfdbfe',shadeDeep: '#93c5fd',groups: ['#16a34a', '#ea580c', '#7c3aed']};\nfunction createTheme(spec) {\nconst mode = spec && spec.theme === 'color' ? 'color' : 'bw';\nconst isColor = mode === 'color';\nconst groupMap = {};\nlet groupIndex = 0;\nreturn {mode,isColor,outline: isColor ? COLOR_PALETTE.outline : DEFAULT_STROKE,unknown: isColor ? COLOR_PALETTE.unknown : DEFAULT_STROKE,given: isColor ? COLOR_PALETTE.given : DEFAULT_STROKE,pointText: isColor ? COLOR_PALETTE.pointText : DEFAULT_STROKE,rightAngle: isColor ? COLOR_PALETTE.outline : DEFAULT_STROKE,shade: isColor ? COLOR_PALETTE.shade : SHADE_GRAY,shadeWater: isColor ? COLOR_PALETTE.shadeDeep : WATER_GRAY,getGroupColor(key) {\nif (!isColor) return DEFAULT_STROKE;\nif (!groupMap[key]) {\ngroupMap[key] = COLOR_PALETTE.groups[groupIndex % COLOR_PALETTE.groups.length];\ngroupIndex += 1;\n}\nreturn groupMap[key];\n},resolveFill(shade, fill) {\nif (shade === 'water') {\nreturn isColor ? COLOR_PALETTE.shadeDeep : WATER_GRAY;\n}\nif (shade === 'gray' || shade === true) {\nreturn isColor ? COLOR_PALETTE.shade : SHADE_GRAY;\n}\nif (isColor && (fill === SHADE_GRAY || fill === 'gray' || fill === 'lightgray')) {\nreturn COLOR_PALETTE.shade;\n}\nreturn fill || 'none';\n},classifyLabel(label) {\nif (!isColor) return DEFAULT_STROKE;\nconst s = String(label == null ? '' : label).trim();\nif (!s) return DEFAULT_STROKE;\nconst stripped = s\n.replace(/(?:^|[\\d\\s.])(cm³|cm²|mm³|mm²|m³|m²|cm|mm|m)(?![A-Za-z])/g, '')\n.replace(/π/g, '');\nreturn /[A-Za-z]/.test(stripped) ? COLOR_PALETTE.unknown : COLOR_PALETTE.given;\n}};\n}\nfunction rad(deg) {\nreturn (deg * Math.PI) / 180;\n}\nfunction fmt(n) {\nreturn Number(Number(n).toFixed(2));\n}\nfunction escapeXml(str) {\nreturn String(str)\n.replace(/&/g, '&amp;')\n.replace(/</g, '&lt;')\n.replace(/>/g, '&gt;')\n.replace(/\"/g, '&quot;');\n}\nfunction vecSub(a, b) {\nreturn {x: a.x - b.x,y: a.y - b.y};\n}\nfunction vecAdd(a, b) {\nreturn {x: a.x + b.x,y: a.y + b.y};\n}\nfunction vecScale(v, s) {\nreturn {x: v.x * s,y: v.y * s};\n}\nfunction vecLen(v) {\nreturn Math.hypot(v.x, v.y);\n}\nfunction vecUnit(v) {\nconst l = vecLen(v) || 1;\nreturn {x: v.x / l,y: v.y / l};\n}\nfunction createBounds() {\nreturn {minX: Infinity,minY: Infinity,maxX: -Infinity,maxY: -Infinity};\n}\nfunction expandBounds(b, x, y, pad) {\nconst p = pad || 0;\nif (!isFinite(x) || !isFinite(y)) return;\nif (x - p < b.minX) b.minX = x - p;\nif (y - p < b.minY) b.minY = y - p;\nif (x + p > b.maxX) b.maxX = x + p;\nif (y + p > b.maxY) b.maxY = y + p;\n}\nfunction wrapSvg(elements, bounds, options) {\nconst opts = options || {};\nconst pad = opts.padding != null ? opts.padding : 24;\nconst minX = isFinite(bounds.minX) ? bounds.minX - pad : 0;\nconst minY = isFinite(bounds.minY) ? bounds.minY - pad : 0;\nconst maxX = isFinite(bounds.maxX) ? bounds.maxX + pad : 260;\nconst maxY = isFinite(bounds.maxY) ? bounds.maxY + pad : 220;\nconst vbW = Math.max(80, fmt(maxX - minX));\nconst vbH = Math.max(80, fmt(maxY - minY));\nconst width = vbW;\nconst height = vbH;\nconst bg = opts.background\n? `<rect x=\"${fmt(minX)}\" y=\"${fmt(minY)}\" width=\"${vbW}\" height=\"${vbH}\" fill=\"${opts.background}\" />`\n: '';\nreturn `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"${fmt(minX)} ${fmt(minY)} ${vbW} ${vbH}\" width=\"${width}\" height=\"${height}\">\n  ${bg}\n  ${elements.filter(Boolean).join('\\n  ')}\n</svg>`;\n}\nfunction renderMathText(text, x, y, options) {\nconst opts = options || {};\nconst fontSize = opts.fontSize || 15;\nconst anchor = opts.anchor || 'middle';\nconst baseline = opts.baseline || 'central';\nconst forceItalic = Boolean(opts.italic);\nconst fill = opts.fill || DEFAULT_STROKE;\nconst raw = String(text).replace(/ /g, String.fromCharCode(160));\nlet inner = '';\nif (forceItalic) {\ninner = `<tspan font-style=\"italic\">${escapeXml(raw)}</tspan>`;\n} else {\nconst tokenRegex = /(cm³|cm²|mm³|mm²|m³|m²|cm|mm|m|[A-Za-z]+|[^A-Za-z]+)/g;\nconst tokens = raw.match(tokenRegex) || [raw];\ninner = tokens\n.map((tok) => {\nif (/^(cm³|cm²|mm³|mm²|m³|m²|cm|mm|m)$/.test(tok)) {\nreturn `<tspan font-style=\"normal\">${escapeXml(tok)}</tspan>`;\n}\nif (/^[A-Za-z]+$/.test(tok)) {\nreturn `<tspan font-style=\"italic\">${escapeXml(tok)}</tspan>`;\n}\nreturn `<tspan font-style=\"normal\">${escapeXml(tok)}</tspan>`;\n})\n.join('');\n}\nif (inner.indexOf('font-style=\"italic\"') < 0) inner = escapeXml(raw);\nlet tx = x,ta = anchor;\nif (anchor === 'middle' && inner.indexOf('<tspan') >= 0 && /[^A-Za-z]/.test(raw)) {\nconst W = {' ': 0.25,c: 0.44,m: 0.78,i: 0.28,l: 0.28,r: 0.35,t: 0.28};\nlet w = 0;\nfor (const ch of raw) w += ch.charCodeAt(0) === 160 ? 0.25 : W[ch] != null ? W[ch] : /[A-Z]/.test(ch) ? 0.66 : 0.5;\ntx = x - (w * fontSize) / 2; ta = 'start';\n}\nconst common = `x=\"${fmt(tx)}\" y=\"${fmt(y)}\" font-family=\"${SERIF_FONT}\" font-size=\"${fontSize}\" text-anchor=\"${ta}\" dominant-baseline=\"${baseline}\"`;\nreturn `<text ${common} fill=\"#FFFFFF\" stroke=\"#FFFFFF\" stroke-width=\"4\" stroke-linejoin=\"round\">${inner}</text><text ${common} fill=\"${fill}\">${inner}</text>`;\n}\nfunction renderLine(p1, p2, color, sw, dashed) {\nconst dash = dashed ? ' stroke-dasharray=\"4,4\"' : '';\nreturn `<line x1=\"${fmt(p1.x)}\" y1=\"${fmt(p1.y)}\" x2=\"${fmt(p2.x)}\" y2=\"${fmt(p2.y)}\" stroke=\"${color}\" stroke-width=\"${sw}\" stroke-linecap=\"round\"${dash} />`;\n}\nfunction renderPolygonShape(pts, fill, stroke, sw, dashed) {\nconst str = pts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ');\nconst dash = dashed ? ' stroke-dasharray=\"4,4\"' : '';\nreturn `<polygon points=\"${str}\" fill=\"${fill}\" stroke=\"${stroke}\" stroke-width=\"${sw}\" stroke-linejoin=\"round\"${dash} />`;\n}\nfunction renderTicks(p1, p2, count, color) {\nconst n = count || 1;\nconst half = 5;\nconst strokeCol = color || DEFAULT_STROKE;\nconst dir = vecUnit(vecSub(p2, p1));\nconst perp = {x: -dir.y,y: dir.x};\nconst mid = {x: (p1.x + p2.x) / 2,y: (p1.y + p2.y) / 2};\nconst spacing = 4.5;\nconst out = [];\nfor (let i = 0; i < n; i++) {\nconst offset = (i - (n - 1) / 2) * spacing;\nconst c = vecAdd(mid, vecScale(dir, offset));\nconst a = vecAdd(c, vecScale(perp, half));\nconst b = vecAdd(c, vecScale(perp, -half));\nout.push(renderLine(a, b, strokeCol, MARK_STROKE_WIDTH, false));\n}\nreturn out.join('\\n  ');\n}\nfunction renderParallelMarks(p1, p2, count, reverse, color) {\nconst n = count || 1;\nconst strokeCol = color || DEFAULT_STROKE;\nlet dir = vecUnit(vecSub(p2, p1));\nif (reverse) dir = vecScale(dir, -1);\nconst perp = {x: -dir.y,y: dir.x};\nconst mid = {x: (p1.x + p2.x) / 2,y: (p1.y + p2.y) / 2};\nconst spacing = 6;\nconst size = 6;\nconst out = [];\nfor (let i = 0; i < n; i++) {\nconst offset = (i - (n - 1) / 2) * spacing;\nconst tip = vecAdd(mid, vecScale(dir, offset + size * 0.4));\nconst left = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, size * 0.75));\nconst right = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, -size * 0.75));\nout.push(\n`<polyline points=\"${fmt(left.x)},${fmt(left.y)} ${fmt(tip.x)},${fmt(tip.y)} ${fmt(right.x)},${fmt(right.y)}\" fill=\"none\" stroke=\"${strokeCol}\" stroke-width=\"${MARK_STROKE_WIDTH}\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />`\n);\n}\nreturn out.join('\\n  ');\n}\nfunction renderRightAngle(vertex, p1, p2, size, color) {\nconst s = size || 9;\nconst u1 = vecUnit(vecSub(p1, vertex));\nconst u2 = vecUnit(vecSub(p2, vertex));\nconst c1 = vecAdd(vertex, vecScale(u1, s));\nconst c2 = vecAdd(c1, vecScale(u2, s));\nconst c3 = vecAdd(vertex, vecScale(u2, s));\nreturn `<polyline points=\"${fmt(c1.x)},${fmt(c1.y)} ${fmt(c2.x)},${fmt(c2.y)} ${fmt(c3.x)},${fmt(c3.y)}\" fill=\"none\" stroke=\"${color}\" stroke-width=\"${MARK_STROKE_WIDTH}\" stroke-linejoin=\"miter\" />`;\n}\nfunction renderCurvedDim(p1, p2, label, curveOffset, labelOffset, bounds, th, opts) {\nconst o = opts || {};\nconst d = vecUnit(vecSub(p2, p1));\nconst perp = {x: -d.y,y: d.x};\nconst mid = {x: (p1.x + p2.x) / 2,y: (p1.y + p2.y) / 2};\nconst cOff = curveOffset != null ? curveOffset : 16;\nconst ctrl = vecAdd(mid, vecScale(perp, cOff));\nconst apex = vecAdd(mid, vecScale(perp, cOff * 0.5));\nconst lOff = labelOffset != null ? labelOffset : (cOff >= 0 ? 12 : -12);\nconst lPos = {x: apex.x + perp.x * lOff + (o.dx || 0),y: apex.y + perp.y * lOff + (o.dy || 0)};\nconst col = o.color || th.classifyLabel(label);\nexpandBounds(bounds, ctrl.x, ctrl.y, 12);\nexpandBounds(bounds, lPos.x, lPos.y, 18);\nconst path = `<path d=\"M ${fmt(p1.x)} ${fmt(p1.y)} Q ${fmt(ctrl.x)} ${fmt(ctrl.y)} ${fmt(p2.x)} ${fmt(p2.y)}\" fill=\"none\" stroke=\"${col}\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\" />`;\nreturn path + '\\n  ' + renderMathText(label, lPos.x, lPos.y, {fontSize: o.fontSize || 14,fill: col});\n}\nfunction drawPolyhedron(data) {\nconst spec = data || {};\nconst th = createTheme(spec);\nconst sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;\nconst cx = spec.cx != null ? spec.cx : 140;\nconst cy = spec.cy != null ? spec.cy : 120;\nconst bounds = createBounds();\nconst els = [];\nconst kind = spec.kind || 'prism';\nconst shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);\nconst pointMap = {};\nif (kind === 'cube' || kind === 'cuboid') {\nconst w = spec.width || (kind === 'cube' ? 88 : 104);\nconst h = spec.height || (kind === 'cube' ? 88 : 74);\nconst dx = spec.depthX != null ? spec.depthX : 34;\nconst dy = spec.depthY != null ? spec.depthY : -24;\nconst x0 = cx - w / 2 - dx / 2;\nconst y0 = cy - h / 2 - dy / 2;\nconst FBL = {x: x0,y: y0 + h};\nconst FBR = {x: x0 + w,y: y0 + h};\nconst FTR = {x: x0 + w,y: y0};\nconst FTL = {x: x0,y: y0};\nconst BBL = {x: FBL.x + dx,y: FBL.y + dy};\nconst BBR = {x: FBR.x + dx,y: FBR.y + dy};\nconst BTR = {x: FTR.x + dx,y: FTR.y + dy};\nconst BTL = {x: FTL.x + dx,y: FTL.y + dy};\nObject.assign(pointMap, {A: BTL,B: FTL,C: FTR,D: BTR,E: BBL,F: FBL,G: FBR,H: BBR});\n[FBL, FBR, FTR, FTL, BBL, BBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 8));\nif (shadeFill !== 'none') {\nels.push(\nrenderPolygonShape([FTL, FTR, FBR, FBL], shadeFill, 'none', 0, false),\nrenderPolygonShape([FTL, BTL, BTR, FTR], shadeFill, 'none', 0, false),\nrenderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, 'none', 0, false)\n);\n}\nels.push(\nrenderLine(BTL, BBL, th.outline, HIDDEN_STROKE_WIDTH, true),\nrenderLine(BBL, FBL, th.outline, HIDDEN_STROKE_WIDTH, true),\nrenderLine(BBL, BBR, th.outline, HIDDEN_STROKE_WIDTH, true)\n);\nels.push(\nrenderPolygonShape([FTL, FTR, FBR, FBL], 'none', th.outline, sw, false),\nrenderLine(FTL, BTL, th.outline, sw, false),\nrenderLine(FTR, BTR, th.outline, sw, false),\nrenderLine(FBR, BBR, th.outline, sw, false),\nrenderLine(BTL, BTR, th.outline, sw, false),\nrenderLine(BTR, BBR, th.outline, sw, false)\n);\n} else {\nconst sides = spec.sides || 4;\nconst rx = spec.radiusX || 68;\nconst ry = spec.radiusY || 22;\nconst h = spec.height || 92;\nconst startDeg = spec.startAngle != null ? spec.startAngle : sides === 4 ? 135 : sides === 3 ? 115 : 180 / sides + 90;\nfunction ringPts(centerX, centerY, rX, rY) {\nif (Array.isArray(spec.baseOffsets) && spec.baseOffsets.length >= 3) {\nreturn spec.baseOffsets.map((o) => ({x: centerX + o.x,y: centerY + o.y}));\n}\nconst arr = [];\nfor (let i = 0; i < sides; i++) {\nconst a = rad(startDeg + (360 * i) / sides);\narr.push({x: centerX + rX * Math.cos(a),y: centerY + rY * Math.sin(a)});\n}\nreturn arr;\n}\nconst effectiveSides = Array.isArray(spec.baseOffsets) && spec.baseOffsets.length >= 3 ? spec.baseOffsets.length : sides;\nconst botY = cy + h / 2;\nconst topY = cy - h / 2;\nconst bot = ringPts(cx, botY, rx, ry);\nconst isFrontEdge = (p1, p2, allPts) => {\nconst minY = Math.min(...allPts.map((p) => p.y));\nconst midY = (p1.y + p2.y) / 2;\nconst cY = allPts.reduce((s, p) => s + p.y, 0) / allPts.length;\nreturn midY >= cY - (cY - minY) * 0.25;\n};\nif (kind === 'pyramid') {\nconst apex = {x: cx + (spec.apexDx || 0),y: topY};\npointMap.O = apex;\nbot.forEach((p, idx) => {\npointMap[`B${idx + 1}`] = p;\nexpandBounds(bounds, p.x, p.y, 8);\n});\nexpandBounds(bounds, apex.x, apex.y, 8);\nlet minIdx = 0;\nlet maxIdx = 0;\nbot.forEach((p, i) => {\nif (p.x < bot[minIdx].x) minIdx = i;\nif (p.x > bot[maxIdx].x) maxIdx = i;\n});\nif (shadeFill !== 'none') {\nfor (let i = 0; i < effectiveSides; i++) {\nconst j = (i + 1) % effectiveSides;\nif (isFrontEdge(bot[i], bot[j], bot)) {\nels.push(renderPolygonShape([apex, bot[i], bot[j]], shadeFill, 'none', 0, false));\n}\n}\n}\nfor (let i = 0; i < effectiveSides; i++) {\nconst j = (i + 1) % effectiveSides;\nconst front = isFrontEdge(bot[i], bot[j], bot);\nels.push(renderLine(bot[i], bot[j], th.outline, front ? sw : HIDDEN_STROKE_WIDTH, !front));\n}\nconst cY = bot.reduce((s, p) => s + p.y, 0) / effectiveSides;\nfor (let i = 0; i < effectiveSides; i++) {\nconst visible = i === minIdx || i === maxIdx || bot[i].y >= cY;\nels.push(renderLine(apex, bot[i], th.outline, visible ? sw : HIDDEN_STROKE_WIDTH, !visible));\n}\nif (spec.showHeight) {\nconst foot = {x: cx,y: botY};\npointMap.H = foot;\nels.push(\nrenderLine(apex, foot, th.outline, HIDDEN_STROKE_WIDTH, false),\nrenderRightAngle(foot, apex, bot[maxIdx], 9, th.rightAngle)\n);\nif (spec.heightLabel) {\nels.push(renderCurvedDim(apex, foot, spec.heightLabel, -16, -14, bounds, th));\n}\n}\nif (spec.slantHeightLabel) {\nconst iA = 0;\nconst iB = 1 % effectiveSides;\nconst foot = {x: (bot[iA].x + bot[iB].x) / 2,y: (bot[iA].y + bot[iB].y) / 2};\nels.push(\nrenderLine(apex, foot, th.outline, HIDDEN_STROKE_WIDTH, false),\nrenderRightAngle(foot, apex, bot[iB], 8, th.rightAngle),\nrenderCurvedDim(apex, foot, spec.slantHeightLabel, 14, 14, bounds, th)\n);\n}\n} else {\nconst topScale = kind === 'frustum' ? (spec.topScale || 0.62) : 1;\nconst top = ringPts(cx, topY, rx * topScale, ry * topScale);\nbot.forEach((p, i) => {\npointMap[`B${i + 1}`] = p;\npointMap[`T${i + 1}`] = top[i];\nexpandBounds(bounds, p.x, p.y, 8);\nexpandBounds(bounds, top[i].x, top[i].y, 8);\n});\nlet minIdx = 0;\nlet maxIdx = 0;\nbot.forEach((p, i) => {\nif (p.x < bot[minIdx].x) minIdx = i;\nif (p.x > bot[maxIdx].x) maxIdx = i;\n});\nif (shadeFill !== 'none') {\nels.push(renderPolygonShape(top, shadeFill, 'none', 0, false));\nfor (let i = 0; i < effectiveSides; i++) {\nconst j = (i + 1) % effectiveSides;\nif (isFrontEdge(bot[i], bot[j], bot)) {\nels.push(renderPolygonShape([top[i], top[j], bot[j], bot[i]], shadeFill, 'none', 0, false));\n}\n}\n}\nfor (let i = 0; i < effectiveSides; i++) {\nconst j = (i + 1) % effectiveSides;\nconst front = isFrontEdge(bot[i], bot[j], bot);\nels.push(renderLine(bot[i], bot[j], th.outline, front ? sw : HIDDEN_STROKE_WIDTH, !front));\n}\nconst cY = bot.reduce((s, p) => s + p.y, 0) / effectiveSides;\nfor (let i = 0; i < effectiveSides; i++) {\nconst visible = i === minIdx || i === maxIdx || bot[i].y >= cY;\nels.push(renderLine(top[i], bot[i], th.outline, visible ? sw : HIDDEN_STROKE_WIDTH, !visible));\n}\nels.push(renderPolygonShape(top, 'none', th.outline, sw, false));\n}\n}\nconst rAngles = spec.rightAngles || [];\nfor (let i = 0; i < rAngles.length; i++) {\nconst ra = rAngles[i];\nconst v = pointMap[ra.vertex] || ra.vertex;\nconst p1 = pointMap[ra.from] || ra.from;\nconst p2 = pointMap[ra.to] || ra.to;\nif (v && p1 && p2) {\nels.push(renderRightAngle(v, p1, p2, ra.size || 9, th.rightAngle));\n}\n}\nconst dims = spec.dimensions || [];\nfor (let i = 0; i < dims.length; i++) {\nconst dm = dims[i];\nconst p1 = typeof dm.from === 'string' ? pointMap[dm.from] : dm.from;\nconst p2 = typeof dm.to === 'string' ? pointMap[dm.to] : dm.to;\nif (p1 && p2) {\nels.push(renderCurvedDim(p1, p2, dm.label, dm.curveOffset, dm.labelOffset, bounds, th, dm));\n}\n}\nconst labels = spec.labels || [];\nfor (let i = 0; i < labels.length; i++) {\nconst lb = labels[i];\nconst p = typeof lb.point === 'string' ? pointMap[lb.point] : lb.point;\nif (p) {\nlet lx = p.x + (lb.dx || 0);\nlet ly = p.y + (lb.dy || 0);\nif (lb.dx == null && lb.dy == null) {\nconst all = Object.keys(pointMap).map((k) => pointMap[k]);\nif (all.length) {\nconst c = {x: all.reduce((s, q) => s + q.x, 0) / all.length,y: all.reduce((s, q) => s + q.y, 0) / all.length};\nconst o = vecUnit(vecSub(p, c));\nlx += o.x * 13; ly += o.y * 13;\n}\n}\nexpandBounds(bounds, lx, ly, 12);\nels.push(renderMathText(lb.text || lb.point, lx, ly, {fontSize: 15,italic: true,fill: th.pointText}));\n}\n}\nreturn wrapSvg(els, bounds, spec);\n}\nfunction enlargeFigure(svg) {\nconst k = 1.6,tk = 0.6,lk = 0.75;\nconst n = (v) => String(Math.round(v * 100) / 100);\nreturn svg\n.replace(/(<svg [^>]*?width=\")([\\d.]+)(\" height=\")([\\d.]+)\"/, (m, a, w, b, h) => a + n(w * k) + b + n(h * k) + '\"')\n.replace(/font-size=\"([\\d.]+)\"/g, (m, v) => `font-size=\"${n(v * tk)}\"`)\n.replace(/stroke-width=\"([\\d.]+)\"/g, (m, v) => `stroke-width=\"${n(v * lk)}\"`);\n}\nfunction renderFigure(toolName, data) {\nconst map = {drawPolyhedron};\nif (!map[toolName]) {\nthrow new Error(`존재하지 않는 입체도형 그림 도구입니다: \"${toolName}\"`);\n}\nreturn enlargeFigure(map[toolName](data));\n}\nmodule.exports = {drawPolyhedron,renderFigure};\n;FIGSTYLE.install(module);\n\n};\n};\nconst links = {\"units/m1_solid/figure_tools.js\":{}};\nconst assets = {};\nconst manifest = {\"drawPolyhedron__v3\":{\"name\":\"drawPolyhedron\",\"version\":\"drawPolyhedron__v3\",\"source\":\"units/m1_solid/figure_tools.js\",\"caller\":\"drawPolyhedron\",\"component\":false,\"verified\":true,\"sha256\":\"06c441ac321ba35233653fd7dd1c1b58f67ea80f82b010430a87e6d944af4bea\",\"example\":{\"kind\":\"prism\",\"sides\":6}}};\n\n  const quiet = {log(){}, info(){}, warn(){}, error(){}, debug(){}};\n  const roots = new Map();\n  function loadRoot(source) {\n    if (roots.has(source)) return roots.get(source);\n    const cache = new Map(), isolated = Object.create(root);\n    isolated.console = quiet;\n    function local(id) {\n      if (cache.has(id)) return cache.get(id).exports;\n      if (Object.prototype.hasOwnProperty.call(assets, id)) return assets[id];\n      if (!factories[id]) throw Error('Unknown bundled context: ' + id);\n      const mod = {exports: {}};\n      cache.set(id, mod);\n      function req(ref) {\n        const dep = links[id] && links[id][ref];\n        if (!dep) throw Error('Unresolved bundled dependency: ' + id + ': ' + ref);\n        return local(dep);\n      }\n      const execute = factories[id](isolated, undefined, undefined, undefined,\n        quiet, root.setTimeout, root.clearTimeout, root.Buffer);\n      const slash = id.lastIndexOf('/');\n      execute.call(isolated, mod.exports, req, mod, 'registry/' + id,\n        slash < 0 ? 'registry' : 'registry/' + id.slice(0, slash));\n      return mod.exports;\n    }\n    const result = local(source);\n    roots.set(source, result);\n    return result;\n  }\n  // 여러 묶음을 함께 읽어도 공개 전역은 PT 하나. 버전 키 충돌은 명시적으로 거부.\n  const previous = root.PT;\n  if (previous && previous.__pictureToolBundle !== 1) throw Error('PT namespace already in use');\n  const api = previous || Object.create(null);\n  if (!previous) {\n    Object.defineProperty(api, '__pictureToolBundle', {value: 1});\n    api.manifest = Object.create(null);\n    api.tools = Object.create(null);\n    api.aliases = Object.create(null);\n    api.render = function(version, input) {\n      if (!Object.prototype.hasOwnProperty.call(api.tools, version)) throw Error('Unknown exported tool: ' + version);\n      return api.tools[version](input);\n    };\n  }\n  for (const version of Object.keys(manifest)) {\n    const m = manifest[version], old = api.manifest[version];\n    if (old && (old.sha256 !== m.sha256 || old.caller !== m.caller)) throw Error('Tool version collision: ' + version);\n    if (old) continue;\n    if (Object.prototype.hasOwnProperty.call(api, version) && !api.aliases[version]) throw Error('Reserved PT key: ' + version);\n    const fn = function(input) {\n      const mod = loadRoot(m.source);\n      if (typeof mod.renderFigure !== 'function') throw Error('No renderFigure: ' + m.source);\n      const svg = mod.renderFigure(m.caller, input);\n      if (typeof svg !== 'string' || !/^\\s*<svg\\b/.test(svg)) throw Error('SVG 문자열이 아님: ' + version);\n      return svg;\n    };\n    api.manifest[version] = m;\n    api.tools[version] = fn;\n    api[version] = fn;\n    delete api.aliases[version];\n  }\n  for (const version of Object.keys(manifest)) {\n    const name = manifest[version].name;\n    if (!Object.prototype.hasOwnProperty.call(api, name)) {\n      api[name] = api.tools[version];\n      api.aliases[name] = version;\n    }\n  }\n  root.PT = api;\n  if (hostModule) hostModule.exports = api;\n})(typeof globalThis !== 'undefined' ? globalThis : this,\n   typeof module === 'object' && module && module.exports ? module : null);\n\n  var __cur = __g.PT || {};\n  if (__prev) {\n    var __merged = Object.assign({}, __prev, __cur);\n    __merged.tools = Object.assign({}, __prev.tools || {}, __cur.tools || {});\n    __merged.aliases = Object.assign({}, __prev.aliases || {}, __cur.aliases || {});\n    __g.PT = __merged;\n  }\n})();\n\n// ===== Unit 91-03-01 Shared Family Engines =====\n(function _FAMILIES_91_03_01() {\n  globalThis._P31 = {\n    // Format a polynomial from array of [coeff, varStr] where coeff is integer or {n, d}\n    fmtPoly(terms, H) {\n      let s = '';\n      for (const [rawC, v] of terms) {\n        if (typeof rawC === 'number') {\n          const c = Math.trunc(rawC);\n          if (c === 0) continue;\n          const absC = Math.abs(c);\n          const sign = c < 0 ? '-' : (s ? '+' : '');\n          if (!v) s += `${sign}${absC}`;\n          else s += `${sign}${absC === 1 ? '' : absC}${v}`;\n        } else {\n          const f = H.frac(rawC.n, rawC.d);\n          if (f.n === 0) continue;\n          const sign = f.n < 0 ? '-' : (s ? '+' : '');\n          const af = { n: Math.abs(f.n), d: f.d };\n          if (!v) {\n            s += `${sign}${H.fmtFrac(af)}`;\n          } else if (af.d === 1) {\n            s += `${sign}${af.n === 1 ? '' : af.n}${v}`;\n          } else {\n            s += `${sign}\\\\dfrac{${af.n}}{${af.d}}${v}`;\n          }\n        }\n      }\n      return s || '0';\n    },\n\n    // Simplify k * sqrt(r) -> { k, r } with square-free r >= 1\n    simpRad(k, r) {\n      let kk = Math.trunc(k);\n      let rr = Math.trunc(r);\n      if (kk === 0 || rr === 0) return { k: 0, r: 1 };\n      for (let d = 2; d * d <= rr; d++) {\n        while (rr % (d * d) === 0) {\n          rr = Math.trunc(rr / (d * d));\n          kk *= d;\n        }\n      }\n      return { k: kk, r: rr };\n    },\n\n    // Format a + b*sqrt(r) cleanly (a, b integers, r > 1)\n    fmtRadBin(a, b, r) {\n      const sr = _P31.simpRad(b, r);\n      if (sr.r === 1) return `${a + sr.k}`;\n      const parts = [];\n      if (a !== 0) parts.push(`${a}`);\n      if (sr.k !== 0) {\n        const ak = Math.abs(sr.k);\n        const term = `${ak === 1 ? '' : ak}\\\\sqrt{${sr.r}}`;\n        if (parts.length === 0) parts.push(sr.k < 0 ? `-${term}` : term);\n        else parts.push(sr.k < 0 ? `-${term}` : `+${term}`);\n      }\n      return parts.join('') || '0';\n    },\n\n    // Format (a + b*sqrt(r)) / den cleanly\n    fmtRadFrac(a, b, r, den, H) {\n      const sr = _P31.simpRad(b, r);\n      let A = a, B = sr.k, R = sr.r, D = den;\n      if (R === 1) { A += B; B = 0; }\n      if (D < 0) { A = -A; B = -B; D = -D; }\n      if (B === 0) return H.fmtFrac(H.frac(A, D));\n      const g = H.gcd(H.gcd(Math.abs(A), Math.abs(B)), D);\n      A = Math.trunc(A / g); B = Math.trunc(B / g); D = Math.trunc(D / g);\n      const numStr = _P31.fmtRadBin(A, B, R);\n      if (D === 1) return numStr;\n      return `\\\\dfrac{${numStr}}{${D}}`;\n    },\n\n    // Format a*sqrt(r1) + b*sqrt(r2)\n    fmtTwoRad(a, r1, b, r2) {\n      const s1 = _P31.simpRad(a, r1);\n      const s2 = _P31.simpRad(b, r2);\n      if (s1.r === s2.r) return _P31.fmtRadBin(0, s1.k + s2.k, s1.r);\n      const t1 = s1.r === 1 ? `${s1.k}` : `${s1.k === 1 ? '' : s1.k === -1 ? '-' : s1.k}\\\\sqrt{${s1.r}}`;\n      if (s2.k === 0) return t1;\n      const sign = s2.k > 0 ? '+' : '-';\n      const ak2 = Math.abs(s2.k);\n      const t2 = s2.r === 1 ? `${ak2}` : `${ak2 === 1 ? '' : ak2}\\\\sqrt{${s2.r}}`;\n      if (s1.k === 0) return s2.k < 0 ? `-${t2}` : t2;\n      return `${t1}${sign}${t2}`;\n    },\n\n    // Format (a*sqrt(r1) + b*sqrt(r2)) / den\n    fmtTwoRadFrac(a, r1, b, r2, den, H) {\n      const s1 = _P31.simpRad(a, r1);\n      const s2 = _P31.simpRad(b, r2);\n      let A = s1.k, B = s2.k, D = den;\n      if (D < 0) { A = -A; B = -B; D = -D; }\n      const g = H.gcd(H.gcd(Math.abs(A), Math.abs(B)), D);\n      A = Math.trunc(A / g); B = Math.trunc(B / g); D = Math.trunc(D / g);\n      const numStr = _P31.fmtTwoRad(A, s1.r, B, s2.r);\n      if (D === 1) return numStr;\n      return `\\\\dfrac{${numStr}}{${D}}`;\n    },\n\n    // Clean SVG text escape\n    esc(s) {\n      return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');\n    },\n\n    // Figure 1: 3D Cuboid with dynamic labels (w, d, h) via PT.drawPolyhedron__v3\n    svgCuboid(wLbl, dLbl, hLbl) {\n      return PT.drawPolyhedron__v3({\n        kind: 'cuboid',\n        width: 112,\n        height: 76,\n        depthX: 38,\n        depthY: -26,\n        shade: 'gray',\n        dimensions: [\n          { from: 'F', to: 'G', label: String(wLbl), curveOffset: 16 },\n          { from: 'G', to: 'H', label: String(dLbl), curveOffset: 14 },\n          { from: 'H', to: 'D', label: String(hLbl), curveOffset: 16 }\n        ]\n      });\n    },\n\n    // Figure 2: Partitioned 2x2 rectangle with top-left & bottom-right shaded via PT.drawGeometryScene\n    svgRectPart(totW, totH, cutW, cutH) {\n      return PT.drawGeometryScene({\n        points: {\n          A: { x: 50, y: 40 }, B: { x: 182, y: 40 }, C: { x: 240, y: 40 },\n          D: { x: 50, y: 128 }, E: { x: 182, y: 128 }, F: { x: 240, y: 128 },\n          G: { x: 50, y: 172 }, H: { x: 182, y: 172 }, I: { x: 240, y: 172 }\n        },\n        polygons: [\n          { points: ['A', 'B', 'E', 'D'], shade: true, strokeWidth: 1.5 },\n          { points: ['B', 'C', 'F', 'E'], fill: '#ffffff', strokeWidth: 1.5 },\n          { points: ['D', 'E', 'H', 'G'], fill: '#ffffff', strokeWidth: 1.5 },\n          { points: ['E', 'F', 'I', 'H'], shade: true, strokeWidth: 1.5 },\n          { points: ['A', 'C', 'I', 'G'], fill: 'none', strokeWidth: 2.2 }\n        ],\n        texts: [\n          { x: 145, y: 22, text: String(totW), fontSize: 15 },\n          { x: 26, y: 106, text: String(totH), fontSize: 15 },\n          { x: 211, y: 190, text: String(cutW), fontSize: 14 },\n          { x: 262, y: 150, text: String(cutH), fontSize: 14 }\n        ]\n      });\n    },\n\n    // Figure 3: Square modified (horizontal +dx, vertical -dy) via PT.drawGeometryScene\n    svgSquareMod(sideLbl, incLbl, decLbl) {\n      return PT.drawGeometryScene({\n        points: {\n          O0: { x: 52, y: 40 }, O1: { x: 182, y: 40 }, O2: { x: 182, y: 170 }, O3: { x: 52, y: 170 },\n          N1: { x: 237, y: 40 }, N2: { x: 237, y: 132 }, N3: { x: 52, y: 132 }\n        },\n        polygons: [\n          { points: ['O0', 'O1', 'O2', 'O3'], fill: '#f8fafc', dashed: true, strokeWidth: 1.5 },\n          { points: ['O0', 'N1', 'N2', 'N3'], shade: true, strokeWidth: 2.0 }\n        ],\n        texts: [\n          { x: 117, y: 22, text: String(sideLbl), fontSize: 15 },\n          { x: 210, y: 22, text: '+' + String(incLbl), fontSize: 15 },\n          { x: 26, y: 105, text: String(sideLbl), fontSize: 15 },\n          { x: 204, y: 151, text: '-' + String(decLbl), fontSize: 14 }\n        ]\n      });\n    },\n\n    // Figure 4: Garden with cross paths via PT.drawGeometryScene\n    svgGardenPaths(wLbl, hLbl, pwLbl, nV, nH) {\n      const x0 = 52, y0 = 40, rw = 200, rh = 130, pw = 16;\n      const points = {\n        A: { x: x0, y: y0 }, B: { x: x0 + rw, y: y0 },\n        C: { x: x0 + rw, y: y0 + rh }, D: { x: x0, y: y0 + rh }\n      };\n      const polygons = [{ points: ['A', 'B', 'C', 'D'], shade: true, strokeWidth: 2.0 }];\n      for (let i = 1; i <= nV; i++) {\n        const px = x0 + (rw * i) / (nV + 1) - pw / 2;\n        const k = 'V' + i;\n        points[k + '1'] = { x: px, y: y0 };\n        points[k + '2'] = { x: px + pw, y: y0 };\n        points[k + '3'] = { x: px + pw, y: y0 + rh };\n        points[k + '4'] = { x: px, y: y0 + rh };\n        polygons.push({ points: [k + '1', k + '2', k + '3', k + '4'], fill: '#ffffff', strokeWidth: 1.1 });\n      }\n      for (let j = 1; j <= nH; j++) {\n        const py = y0 + (rh * j) / (nH + 1) - pw / 2;\n        const k = 'H' + j;\n        points[k + '1'] = { x: x0, y: py };\n        points[k + '2'] = { x: x0 + rw, y: py };\n        points[k + '3'] = { x: x0 + rw, y: py + pw };\n        points[k + '4'] = { x: x0, y: py + pw };\n        polygons.push({ points: [k + '1', k + '2', k + '3', k + '4'], fill: '#ffffff', strokeWidth: 1.1 });\n      }\n      polygons.push({ points: ['A', 'B', 'C', 'D'], fill: 'none', strokeWidth: 2.2 });\n      return PT.drawGeometryScene({\n        points,\n        polygons,\n        texts: [\n          { x: x0 + rw / 2, y: y0 - 18, text: String(wLbl), fontSize: 15 },\n          { x: x0 - 24, y: y0 + rh / 2, text: String(hLbl), fontSize: 15 },\n          { x: x0 + rw / 2, y: y0 + rh + 22, text: '길 폭: ' + String(pwLbl) + ' (세로 ' + nV + ', 가로 ' + nH + ')', fontSize: 13 }\n        ]\n      });\n    },\n\n    // Figure 5: Paper fold rectangle PQRS -> square GSRT + small square + target UQTH via PT.drawGeometryScene\n    svgPaperFold(wLbl, hLbl, targetLbl) {\n      const x0 = 52, y0 = 40, rw = 218, rh = 128;\n      const gx = x0 + rw - rh;\n      const sm = gx - x0;\n      return PT.drawGeometryScene({\n        points: {\n          P: { x: x0, y: y0 },\n          Q: { x: x0, y: y0 + rh },\n          R: { x: x0 + rw, y: y0 + rh },\n          S: { x: x0 + rw, y: y0 },\n          G: { x: gx, y: y0 },\n          T: { x: gx, y: y0 + rh },\n          U: { x: x0, y: y0 + sm },\n          H: { x: gx, y: y0 + sm }\n        },\n        polygons: [\n          { points: ['G', 'S', 'R', 'T'], fill: '#f1f5f9', strokeWidth: 1.6 },\n          { points: ['P', 'G', 'H', 'U'], fill: '#ffffff', strokeWidth: 1.6 },\n          { points: ['U', 'H', 'T', 'Q'], shade: true, strokeWidth: 2.0 },\n          { points: ['P', 'S', 'R', 'Q'], fill: 'none', strokeWidth: 2.2 }\n        ],\n        lines: [\n          { from: 'G', to: 'R', dashed: true, strokeWidth: 1.2 },\n          { from: 'P', to: 'H', dashed: true, strokeWidth: 1.2 }\n        ],\n        labels: ['P', 'Q', 'R', 'S', 'G', 'T', 'U', 'H'],\n        texts: [\n          { x: x0 + rw / 2, y: y0 - 20, text: String(wLbl), fontSize: 15 },\n          { x: x0 + rw + 26, y: y0 + rh / 2, text: String(hLbl), fontSize: 15 },\n          { x: x0 + sm / 2, y: y0 + sm + (rh - sm) / 2, text: String(targetLbl), fontSize: 13 }\n        ]\n      });\n    }\n  };\n\n  globalThis.F = {\n    // 1. 일반 다항식의 곱셈 (a+b)(c+d), (x+p)(y+q), (pa+qb)(ra+sb+c)\n    expandGeneral(PT, H, v) {\n      const mode = v.mode || 'bi4';\n      const P = _P31;\n      let expr, corr, dists, sol;\n      if (mode === 'bi4') {\n        const a = H.pick([1, 1, 2, 3]);\n        const b = H.randNonZero(-5, 5);\n        const c = H.pick([1, 1, 2, 3]);\n        const d = H.randNonZero(-5, 5);\n        const f1 = P.fmtPoly([[a, 'a'], [b, 'b']], H);\n        const f2 = P.fmtPoly([[c, 'c'], [d, 'd']], H);\n        expr = `(${f1})(${f2})`;\n        const ac = a * c, ad = a * d, bc = b * c, bd = b * d;\n        corr = `$${P.fmtPoly([[ac, 'ac'], [ad, 'ad'], [bc, 'bc'], [bd, 'bd']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[ac, 'ac'], [-ad, 'ad'], [bc, 'bc'], [bd, 'bd']], H)}$`,\n          `$${P.fmtPoly([[ac, 'ac'], [ad, 'ad'], [-bc, 'bc'], [bd, 'bd']], H)}$`,\n          `$${P.fmtPoly([[ac, 'ac'], [ad, 'ad'], [bc, 'bc'], [-bd, 'bd']], H)}$`,\n          `$${P.fmtPoly([[ac, 'ac'], [-ad, 'ad'], [-bc, 'bc'], [-bd, 'bd']], H)}$`,\n          `$${P.fmtPoly([[ac, 'ac'], [ad + 1, 'ad'], [bc, 'bc'], [bd, 'bd']], H)}$`\n        ];\n        sol = `분배법칙을 이용하여 전개하면 $${expr}=${corr.slice(1, -1)}$이다.`;\n      } else if (mode === 'biConst') {\n        const [v1, v2] = H.pick([['x', 'y'], ['a', 'b']]);\n        const a = H.pick([1, 1, 2, 3]);\n        const p = H.randNonZero(-6, 6);\n        const b = H.pick([1, 1, 2, 3]);\n        const q = H.randNonZero(-6, 6);\n        expr = `(${P.fmtPoly([[a, v1], [p, '']], H)})(${P.fmtPoly([[b, v2], [q, '']], H)})`;\n        const ab = a * b, aq = a * q, bp = b * p, pq = p * q;\n        corr = `$${P.fmtPoly([[ab, v1 + v2], [aq, v1], [bp, v2], [pq, '']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[ab, v1 + v2], [-aq, v1], [bp, v2], [pq, '']], H)}$`,\n          `$${P.fmtPoly([[ab, v1 + v2], [aq, v1], [-bp, v2], [pq, '']], H)}$`,\n          `$${P.fmtPoly([[ab, v1 + v2], [aq, v1], [bp, v2], [-pq, '']], H)}$`,\n          `$${P.fmtPoly([[ab, v1 + v2], [bp, v1], [aq, v2], [pq, '']], H)}$`,\n          `$${P.fmtPoly([[ab, v1 + v2], [aq, v1], [bp, v2], [pq + 2, '']], H)}$`\n        ];\n        sol = `전개하면 $${expr}=${corr.slice(1, -1)}$이다.`;\n      } else {\n        const p = H.randInt(1, 4), q = H.randNonZero(-4, 4);\n        const r = H.randInt(1, 3), s = H.randNonZero(-4, 4), t = H.randNonZero(-3, 3);\n        expr = `(${P.fmtPoly([[p, 'a'], [q, 'b']], H)})(${P.fmtPoly([[r, 'a'], [s, 'b'], [t, 'c']], H)})`;\n        const cA2 = p * r, cAB = p * s + q * r, cAC = p * t, cB2 = q * s, cBC = q * t;\n        corr = `$${P.fmtPoly([[cA2, 'a^{2}'], [cAB, 'ab'], [cB2, 'b^{2}'], [cAC, 'ac'], [cBC, 'bc']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[cA2, 'a^{2}'], [p * s - q * r, 'ab'], [cB2, 'b^{2}'], [cAC, 'ac'], [cBC, 'bc']], H)}$`,\n          `$${P.fmtPoly([[cA2, 'a^{2}'], [cAB, 'ab'], [-cB2, 'b^{2}'], [cAC, 'ac'], [cBC, 'bc']], H)}$`,\n          `$${P.fmtPoly([[cA2, 'a^{2}'], [cAB, 'ab'], [cB2, 'b^{2}'], [-cAC, 'ac'], [cBC, 'bc']], H)}$`,\n          `$${P.fmtPoly([[cA2, 'a^{2}'], [cAB, 'ab'], [cB2, 'b^{2}'], [cAC, 'ac'], [-cBC, 'bc']], H)}$`,\n          `$${P.fmtPoly([[cA2, 'a^{2}'], [cAB + 2, 'ab'], [cB2, 'b^{2}'], [cAC, 'ac'], [cBC, 'bc']], H)}$`\n        ];\n        sol = `각 항을 분배하여 동류항을 정리하면 $${corr.slice(1, -1)}$이다.`;\n      }\n      const mc = H.buildMC(corr, dists);\n      return { stem: `다음 식을 전개한 결과를 고르시오.\\n$${expr}$`, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n    },\n\n    // 2. 완전제곱식 전개 (ax ± by)^2, (x/p ± q)^2, (x/p ± y/q)^2\n    expandSquare(PT, H, v) {\n      const mode = v.mode || 'x';\n      const P = _P31;\n      let expr, corr, dists, sol;\n      if (mode === 'x') {\n        const vr = H.pick(['x', 'y', 'a']);\n        const a = H.pick([1, 1, 2, 3, 4]);\n        const b = H.randNonZero(-9, 9);\n        expr = `(${P.fmtPoly([[a, vr], [b, '']], H)})^{2}`;\n        const c2 = a * a, c1 = 2 * a * b, c0 = b * b;\n        corr = `$${P.fmtPoly([[c2, vr + '^{2}'], [c1, vr], [c0, '']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[c2, vr + '^{2}'], [-c1, vr], [c0, '']], H)}$`,\n          `$${P.fmtPoly([[c2, vr + '^{2}'], [a * b, vr], [c0, '']], H)}$`,\n          `$${P.fmtPoly([[c2, vr + '^{2}'], [c1, vr], [-c0, '']], H)}$`,\n          `$${P.fmtPoly([[c2, vr + '^{2}'], [0, vr], [c0, '']], H)}$`,\n          `$${P.fmtPoly([[c2, vr + '^{2}'], [c1 + 2, vr], [c0, '']], H)}$`\n        ];\n        sol = `곱셈 공식 $(A+B)^{2}=A^{2}+2AB+B^{2}$을 이용하면 $${expr}=${corr.slice(1, -1)}$이다.`;\n      } else if (mode === 'xy') {\n        const [v1, v2] = H.pick([['x', 'y'], ['a', 'b']]);\n        const a = H.randInt(1, 5), b = H.randNonZero(-6, 6);\n        expr = `(${P.fmtPoly([[a, v1], [b, v2]], H)})^{2}`;\n        const c2 = a * a, c1 = 2 * a * b, c0 = b * b;\n        corr = `$${P.fmtPoly([[c2, v1 + '^{2}'], [c1, v1 + v2], [c0, v2 + '^{2}']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [-c1, v1 + v2], [c0, v2 + '^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [a * b, v1 + v2], [c0, v2 + '^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [c1, v1 + v2], [-c0, v2 + '^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [0, v1 + v2], [c0, v2 + '^{2}']], H)}$`,\n          `$${P.fmtPoly([[a, v1 + '^{2}'], [c1, v1 + v2], [c0, v2 + '^{2}']], H)}$`\n        ];\n        sol = `$(A+B)^{2}=A^{2}+2AB+B^{2}$에 의해 $${expr}=${corr.slice(1, -1)}$이다.`;\n      } else if (mode === 'fracX') {\n        const vr = H.pick(['x', 'a']);\n        const d = H.pick([2, 3, 4, 5]);\n        const b = H.randNonZero(-6, 6);\n        const fa = H.frac(1, d);\n        expr = `(${P.fmtPoly([[fa, vr], [b, '']], H)})^{2}`;\n        const c2 = H.frac(1, d * d), c1 = H.frac(2 * b, d), c0 = H.frac(b * b, 1);\n        corr = `$${P.fmtPoly([[c2, vr + '^{2}'], [c1, vr], [c0, '']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[c2, vr + '^{2}'], [H.fNeg(c1), vr], [c0, '']], H)}$`,\n          `$${P.fmtPoly([[c2, vr + '^{2}'], [H.frac(b, d), vr], [c0, '']], H)}$`,\n          `$${P.fmtPoly([[c2, vr + '^{2}'], [c1, vr], [H.fNeg(c0), '']], H)}$`,\n          `$${P.fmtPoly([[fa, vr + '^{2}'], [c1, vr], [c0, '']], H)}$`,\n          `$${P.fmtPoly([[c2, vr + '^{2}'], [H.frac(2 * b, d * d), vr], [c0, '']], H)}$`\n        ];\n        sol = `완전제곱식 공식으로 전개하면 $${expr}=${corr.slice(1, -1)}$이다.`;\n      } else {\n        const [v1, v2] = H.pick([['x', 'y'], ['a', 'b']]);\n        const d1 = H.pick([1, 2, 3, 4, 5]), d2 = H.pick([2, 3, 4, 5, 7]);\n        const sgn = H.pick([1, -1]);\n        const f1 = H.frac(1, d1), f2 = H.frac(sgn, d2);\n        expr = `(${P.fmtPoly([[f1, v1], [f2, v2]], H)})^{2}`;\n        const c2 = H.frac(1, d1 * d1), c1 = H.frac(2 * sgn, d1 * d2), c0 = H.frac(1, d2 * d2);\n        corr = `$${P.fmtPoly([[c2, v1 + '^{2}'], [c1, v1 + v2], [c0, v2 + '^{2}']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [H.fNeg(c1), v1 + v2], [c0, v2 + '^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [H.frac(sgn, d1 * d2), v1 + v2], [c0, v2 + '^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [c1, v1 + v2], [H.fNeg(c0), v2 + '^{2}']], H)}$`,\n          `$${P.fmtPoly([[f1, v1 + '^{2}'], [c1, v1 + v2], [c0, v2 + '^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [H.frac(4 * sgn, d1 * d2), v1 + v2], [c0, v2 + '^{2}']], H)}$`\n        ];\n        sol = `완전제곱식 공식으로 전개하면 $${expr}=${corr.slice(1, -1)}$이다.`;\n      }\n      const mc = H.buildMC(corr, dists);\n      return { stem: `다음 식을 전개한 결과를 고르시오.\\n$${expr}$`, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n    },\n\n    // 3. 합차공식 (a-b)(a+b), (-a+b)(a+b), 분수, 연속 합차\n    expandDiffSq(PT, H, v) {\n      const mode = v.mode || 'basic';\n      const P = _P31;\n      let expr, corr, dists, sol;\n      if (mode === 'basic' || mode === 'swap') {\n        const vr = H.pick(['x', 'a']);\n        const a = H.pick([1, 1, 2, 3, 4]), b = H.randInt(2, 9);\n        const tA = a === 1 ? vr : `${a}${vr}`;\n        expr = mode === 'swap' ? `(-${tA}+${b})(${tA}+${b})` : `(${tA}-${b})(${tA}+${b})`;\n        const c2 = mode === 'swap' ? -(a * a) : a * a;\n        const c0 = mode === 'swap' ? b * b : -(b * b);\n        corr = `$${P.fmtPoly([[c2, vr + '^{2}'], [c0, '']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[-c2, vr + '^{2}'], [-c0, '']], H)}$`,\n          `$${P.fmtPoly([[c2, vr + '^{2}'], [-c0, '']], H)}$`,\n          `$${P.fmtPoly([[c2, vr + '^{2}'], [2 * a * b, vr], [c0, '']], H)}$`,\n          `$${P.fmtPoly([[c2, vr + '^{2}'], [-2 * a * b, vr], [c0, '']], H)}$`,\n          `$${P.fmtPoly([[a, vr + '^{2}'], [-b, '']], H)}$`\n        ];\n        sol = `합차 공식 $(A+B)(A-B)=A^{2}-B^{2}$을 이용하면 $${corr.slice(1, -1)}$이다.`;\n      } else if (mode === 'xy' || mode === 'swapXY') {\n        const [v1, v2] = H.pick([['x', 'y'], ['a', 'b']]);\n        const a = H.randInt(1, 5), b = H.randInt(2, 8);\n        const t1 = a === 1 ? v1 : `${a}${v1}`, t2 = `${b}${v2}`;\n        expr = mode === 'swapXY' ? `(-${t1}+${t2})(${t1}+${t2})` : `(${t1}-${t2})(${t1}+${t2})`;\n        const c2 = mode === 'swapXY' ? -(a * a) : a * a;\n        const c0 = mode === 'swapXY' ? b * b : -(b * b);\n        corr = `$${P.fmtPoly([[c2, v1 + '^{2}'], [c0, v2 + '^{2}']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[-c2, v1 + '^{2}'], [-c0, v2 + '^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [-c0, v2 + '^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [2 * a * b, v1 + v2], [c0, v2 + '^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [-2 * a * b, v1 + v2], [c0, v2 + '^{2}']], H)}$`,\n          `$${P.fmtPoly([[a, v1 + '^{2}'], [-b, v2 + '^{2}']], H)}$`\n        ];\n        sol = `합차 공식을 적용하면 $${corr.slice(1, -1)}$이다.`;\n      } else if (mode === 'pow2') {\n        const vr = H.pick(['a', 'x']);\n        const a = H.randInt(1, 4), b = H.randInt(2, 9);\n        const tA = a === 1 ? `${vr}^{2}` : `${a}${vr}^{2}`;\n        expr = `(${tA}-${b})(${tA}+${b})`;\n        corr = `$${P.fmtPoly([[a * a, vr + '^{4}'], [-b * b, '']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[a * a, vr + '^{4}'], [b * b, '']], H)}$`,\n          `$${P.fmtPoly([[a * a, vr + '^{2}'], [-b * b, '']], H)}$`,\n          `$${P.fmtPoly([[a * a, vr + '^{4}'], [-2 * a * b, vr + '^{2}'], [b * b, '']], H)}$`,\n          `$${P.fmtPoly([[a, vr + '^{4}'], [-b * b, '']], H)}$`,\n          `$${P.fmtPoly([[-a * a, vr + '^{4}'], [b * b, '']], H)}$`\n        ];\n        sol = `$(${tA})^{2}-${b}^{2}=${corr.slice(1, -1)}$이다.`;\n      } else if (mode === 'frac' || mode === 'fracXY') {\n        const [v1, v2] = mode === 'fracXY' ? H.pick([['x', 'y'], ['a', 'b']]) : [H.pick(['x', 'a']), ''];\n        const d1 = H.pick([1, 2, 3, 4, 5]), n2 = H.pick([1, 2, 3, 5, 7]), d2 = H.pick([2, 3, 4, 5, 7]);\n        const f1 = H.frac(1, d1), f2 = H.frac(n2, d2);\n        const negFirst = mode === 'fracXY' && H.randInt(0, 1) === 1;\n        const t1 = P.fmtPoly([[f1, v1]], H), t2 = P.fmtPoly([[f2, v2]], H);\n        expr = negFirst ? `(-${t1}+${t2})(${t1}+${t2})` : `(${t1}-${t2})(${t1}+${t2})`;\n        const c1 = H.fMul(f1, f1), c2 = H.fMul(f2, f2);\n        const s1 = negFirst ? H.fNeg(c1) : c1;\n        const s2 = negFirst ? c2 : H.fNeg(c2);\n        const v1sq = v1 + '^{2}', v2sq = v2 ? v2 + '^{2}' : '';\n        corr = `$${P.fmtPoly([[s1, v1sq], [s2, v2sq]], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[H.fNeg(s1), v1sq], [H.fNeg(s2), v2sq]], H)}$`,\n          `$${P.fmtPoly([[s1, v1sq], [H.fNeg(s2), v2sq]], H)}$`,\n          `$${P.fmtPoly([[f1, v1sq], [H.fNeg(f2), v2sq]], H)}$`,\n          `$${P.fmtPoly([[s1, v1sq], [H.fMul(H.frac(2, 1), H.fMul(f1, f2)), v1 + v2], [s2, v2sq]], H)}$`,\n          `$${P.fmtPoly([[s1, v1sq], [H.fNeg(H.fMul(H.frac(2, 1), H.fMul(f1, f2))), v1 + v2], [c2, v2sq]], H)}$`\n        ];\n        sol = `합차 공식을 이용하면 $${corr.slice(1, -1)}$이다.`;\n      } else {\n        const vr = H.pick(['a', 'x']);\n        const useFrac = H.randInt(0, 1) === 1;\n        const d = useFrac ? H.pick([2, 3, 4]) : 1;\n        const n = useFrac ? 1 : H.randInt(1, 3);\n        const f = H.frac(n, d), f2 = H.fMul(f, f), f4 = H.fMul(f2, f2);\n        const fs = H.fmtFrac(f), f2s = H.fmtFrac(f2);\n        expr = `(${vr}-${fs})(${vr}+${fs})(${vr}^{2}+${f2s})`;\n        corr = `$${P.fmtPoly([[H.frac(1, 1), vr + '^{4}'], [H.fNeg(f4), '']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[H.frac(1, 1), vr + '^{4}'], [f4, '']], H)}$`,\n          `$${P.fmtPoly([[H.frac(1, 1), vr + '^{4}'], [H.fNeg(f2), '']], H)}$`,\n          `$${P.fmtPoly([[H.frac(1, 1), vr + '^{2}'], [H.fNeg(f4), '']], H)}$`,\n          `$${P.fmtPoly([[H.frac(1, 1), vr + '^{4}'], [H.fMul(H.frac(-2, 1), f2), vr + '^{2}'], [f4, '']], H)}$`,\n          `$${P.fmtPoly([[H.frac(1, 1), vr + '^{4}'], [H.fMul(H.frac(2, 1), f2), vr + '^{2}'], [H.fNeg(f4), '']], H)}$`\n        ];\n        sol = `$(${vr}^{2}-${f2s})(${vr}^{2}+${f2s})=${corr.slice(1, -1)}$이다.`;\n      }\n      const mc = H.buildMC(corr, dists);\n      return { stem: `다음 식을 전개한 결과를 고르시오.\\n$${expr}$`, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n    },\n\n    // 4. (x+a)(x+b), (x+ay)(x+by), 분수형\n    expandQuadMonic(PT, H, v) {\n      const mode = v.mode || 'x';\n      const P = _P31;\n      let expr, corr, dists, sol;\n      if (mode === 'x' || mode === 'xy') {\n        const [v1, v2] = mode === 'xy' ? H.pick([['x', 'y'], ['a', 'b']]) : [H.pick(['x', 'a']), ''];\n        let a = H.randNonZero(-9, 9), b = H.randNonZero(-9, 9);\n        if (a === -b) b = b > 0 ? b + 1 : b - 1;\n        expr = `(${P.fmtPoly([[1, v1], [a, v2]], H)})(${P.fmtPoly([[1, v1], [b, v2]], H)})`;\n        const s = a + b, pr = a * b;\n        const v2sq = v2 ? v2 + '^{2}' : '';\n        corr = `$${P.fmtPoly([[1, v1 + '^{2}'], [s, v1 + v2], [pr, v2sq]], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[1, v1 + '^{2}'], [-s, v1 + v2], [pr, v2sq]], H)}$`,\n          `$${P.fmtPoly([[1, v1 + '^{2}'], [s, v1 + v2], [-pr, v2sq]], H)}$`,\n          `$${P.fmtPoly([[1, v1 + '^{2}'], [a - b, v1 + v2], [pr, v2sq]], H)}$`,\n          `$${P.fmtPoly([[1, v1 + '^{2}'], [s + 2, v1 + v2], [pr, v2sq]], H)}$`,\n          `$${P.fmtPoly([[1, v1 + '^{2}'], [s, v1 + v2], [pr + 1, v2sq]], H)}$`\n        ];\n        sol = `$(${v1}+a)(${v1}+b)$ 꼴의 공식으로 전개하면 $${corr.slice(1, -1)}$이다.`;\n      } else {\n        const [v1, v2] = mode === 'fracXY' ? ['x', 'y'] : ['x', ''];\n        const d1 = H.pick([2, 3, 4, 5]), d2 = H.pick([2, 3, 4, 5]);\n        const n1 = H.randNonZero(-3, 3), n2 = H.randNonZero(-3, 3);\n        const f1 = H.frac(n1, d1), f2 = H.frac(n2, d2);\n        expr = `(${P.fmtPoly([[H.frac(1, 1), v1], [f1, v2]], H)})(${P.fmtPoly([[H.frac(1, 1), v1], [f2, v2]], H)})`;\n        const sumF = H.fAdd(f1, f2), prodF = H.fMul(f1, f2);\n        const v2sq = v2 ? v2 + '^{2}' : '';\n        corr = `$${P.fmtPoly([[H.frac(1, 1), v1 + '^{2}'], [sumF, v1 + v2], [prodF, v2sq]], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[H.frac(1, 1), v1 + '^{2}'], [H.fNeg(sumF), v1 + v2], [prodF, v2sq]], H)}$`,\n          `$${P.fmtPoly([[H.frac(1, 1), v1 + '^{2}'], [sumF, v1 + v2], [H.fNeg(prodF), v2sq]], H)}$`,\n          `$${P.fmtPoly([[H.frac(1, 1), v1 + '^{2}'], [H.fSub(f1, f2), v1 + v2], [prodF, v2sq]], H)}$`,\n          `$${P.fmtPoly([[H.frac(1, 1), v1 + '^{2}'], [H.fAdd(sumF, H.frac(1, 2)), v1 + v2], [prodF, v2sq]], H)}$`,\n          `$${P.fmtPoly([[H.frac(1, 1), v1 + '^{2}'], [sumF, v1 + v2], [H.fAdd(prodF, H.frac(1, 3)), v2sq]], H)}$`\n        ];\n        sol = `합은 $${H.fmtFrac(sumF)}$, 곱은 $${H.fmtFrac(prodF)}$이므로 $${corr.slice(1, -1)}$이다.`;\n      }\n      const mc = H.buildMC(corr, dists);\n      return { stem: `다음 식을 전개한 결과를 고르시오.\\n$${expr}$`, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n    },\n\n    // 5. (ax+b)(cx+d), (ax+by)(cx+dy), 음수계수, 분수계수\n    expandQuadGen(PT, H, v) {\n      const mode = v.mode || 'x';\n      const P = _P31;\n      let expr, corr, dists, sol;\n      if (mode === 'fracXY') {\n        const [v1, v2] = H.pick([['a', 'b'], ['x', 'y']]);\n        const d1 = H.pick([2, 3, 4]), d2 = H.pick([2, 3, 5]);\n        const b = H.randNonZero(-5, 5), d = H.randNonZero(-5, 5);\n        const fa = H.frac(1, d1), fc = H.frac(1, d2);\n        expr = `(${P.fmtPoly([[fa, v1], [H.frac(b, 1), v2]], H)})(${P.fmtPoly([[fc, v1], [H.frac(d, 1), v2]], H)})`;\n        const c2 = H.fMul(fa, fc);\n        const c1 = H.fAdd(H.fMul(fa, H.frac(d, 1)), H.fMul(fc, H.frac(b, 1)));\n        const c0 = H.frac(b * d, 1);\n        corr = `$${P.fmtPoly([[c2, v1 + '^{2}'], [c1, v1 + v2], [c0, v2 + '^{2}']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [H.fNeg(c1), v1 + v2], [c0, v2 + '^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [c1, v1 + v2], [H.fNeg(c0), v2 + '^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [H.fAdd(c1, H.frac(1, d1)), v1 + v2], [c0, v2 + '^{2}']], H)}$`,\n          `$${P.fmtPoly([[H.fAdd(fa, fc), v1 + '^{2}'], [c1, v1 + v2], [c0, v2 + '^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [H.fSub(c1, H.frac(1, d2)), v1 + v2], [c0, v2 + '^{2}']], H)}$`\n        ];\n        sol = `분배법칙으로 각 항을 전개하여 정리하면 $${corr.slice(1, -1)}$이다.`;\n      } else {\n        const hasY = mode === 'xy' || mode === 'negXY';\n        const isNeg = mode === 'neg' || mode === 'negXY';\n        const [v1, v2] = hasY ? H.pick([['x', 'y'], ['a', 'b']]) : [H.pick(['x', 'a']), ''];\n        const a = isNeg ? -H.randInt(2, 4) : H.randInt(2, 5);\n        const c = isNeg ? H.pick([-3, -2, 2, 3]) : H.randInt(1, 5);\n        const b = H.randNonZero(-7, 7), d = H.randNonZero(-7, 7);\n        expr = `(${P.fmtPoly([[a, v1], [b, v2]], H)})(${P.fmtPoly([[c, v1], [d, v2]], H)})`;\n        const c2 = a * c, c1 = a * d + b * c, c0 = b * d;\n        const v2sq = v2 ? v2 + '^{2}' : '';\n        corr = `$${P.fmtPoly([[c2, v1 + '^{2}'], [c1, v1 + v2], [c0, v2sq]], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [-c1, v1 + v2], [c0, v2sq]], H)}$`,\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [a * d - b * c, v1 + v2], [c0, v2sq]], H)}$`,\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [c1, v1 + v2], [-c0, v2sq]], H)}$`,\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [c1 + 2, v1 + v2], [c0, v2sq]], H)}$`,\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [c1 - 2, v1 + v2], [c0, v2sq]], H)}$`\n        ];\n        sol = `$ac=${c2}$, $ad+bc=${c1}$, $bd=${c0}$이므로 $${corr.slice(1, -1)}$이다.`;\n      }\n      const mc = H.buildMC(corr, dists);\n      return { stem: `다음 식을 전개한 결과를 고르시오.\\n$${expr}$`, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n    },\n\n    // 6. 복잡한 다항식의 전개 (치환, 삼항 제곱, 혼합 식)\n    expandComplex(PT, H, v) {\n      const mode = v.mode || 'kSq';\n      const P = _P31;\n      let expr, corr, dists, sol;\n      if (mode === 'kSq') {\n        const k = H.randInt(2, 5), a = H.randInt(2, 4), b = H.randNonZero(-4, 4);\n        expr = `${k}(${P.fmtPoly([[a, 'a'], [b, 'b']], H)})^{2}`;\n        const c2 = k * a * a, c1 = 2 * k * a * b, c0 = k * b * b;\n        corr = `$${P.fmtPoly([[c2, 'a^{2}'], [c1, 'ab'], [c0, 'b^{2}']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[c2, 'a^{2}'], [2 * a * b, 'ab'], [c0, 'b^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [-c1, 'ab'], [c0, 'b^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [c1, 'ab'], [-c0, 'b^{2}']], H)}$`,\n          `$${P.fmtPoly([[k * a, 'a^{2}'], [c1, 'ab'], [c0, 'b^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [c1 + k, 'ab'], [c0, 'b^{2}']], H)}$`\n        ];\n        sol = `$${k}(${P.fmtPoly([[a * a, 'a^{2}'], [2 * a * b, 'ab'], [b * b, 'b^{2}']], H)})=${corr.slice(1, -1)}$이다.`;\n      } else if (mode === 'diffSq2') {\n        const a = H.randInt(2, 6);\n        const sgn = H.pick([1, -1]);\n        expr = sgn > 0 ? `(x-${a}y)^{2}-(x+${a}y)^{2}` : `(x+${a}y)^{2}-(x-${a}y)^{2}`;\n        const c = sgn > 0 ? -4 * a : 4 * a;\n        corr = `$${c}xy$`;\n        dists = [`$${-c}xy$`, `$${c / 2}xy$`, `$${-c / 2}xy$`, `$2x^{2}+${2 * a * a}y^{2}$`, `$${c}xy+${2 * a * a}y^{2}$`];\n        sol = `두 완전제곱식을 전개하여 빼면 $${corr.slice(1, -1)}$이다.`;\n      } else if (mode === 'subPair') {\n        const a = H.randInt(1, 4), b = H.randNonZero(-4, 4), c = H.randNonZero(-4, 4);\n        expr = `(${P.fmtPoly([[1, 'x'], [a, 'y'], [b, '']], H)})(${P.fmtPoly([[1, 'x'], [-a, 'y'], [c, '']], H)})`;\n        const cX2 = 1, cY2 = -a * a, cX = b + c, cY = a * (c - b), c0 = b * c;\n        corr = `$${P.fmtPoly([[cX2, 'x^{2}'], [cY2, 'y^{2}'], [cX, 'x'], [cY, 'y'], [c0, '']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[cX2, 'x^{2}'], [-cY2, 'y^{2}'], [cX, 'x'], [cY, 'y'], [c0, '']], H)}$`,\n          `$${P.fmtPoly([[cX2, 'x^{2}'], [cY2, 'y^{2}'], [cX, 'x'], [-cY, 'y'], [c0, '']], H)}$`,\n          `$${P.fmtPoly([[cX2, 'x^{2}'], [cY2, 'y^{2}'], [cX, 'x'], [cY, 'y'], [-c0, '']], H)}$`,\n          `$${P.fmtPoly([[cX2, 'x^{2}'], [cY2, 'y^{2}'], [b - c, 'x'], [cY, 'y'], [c0, '']], H)}$`,\n          `$${P.fmtPoly([[cX2, 'x^{2}'], [cY2, 'y^{2}'], [cX + 1, 'x'], [cY, 'y'], [c0, '']], H)}$`\n        ];\n        sol = `분배법칙으로 전개하여 동류항을 정리하면 $${corr.slice(1, -1)}$이다.`;\n      } else if (mode === 'triSq') {\n        const a = H.randNonZero(-4, 4), b = H.randNonZero(-4, 4);\n        expr = `(${P.fmtPoly([[1, 'x'], [a, 'y'], [b, '']], H)})^{2}`;\n        corr = `$${P.fmtPoly([[1, 'x^{2}'], [a * a, 'y^{2}'], [2 * a, 'xy'], [2 * b, 'x'], [2 * a * b, 'y'], [b * b, '']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[1, 'x^{2}'], [a * a, 'y^{2}'], [2 * a, 'xy'], [2 * b, 'x'], [-2 * a * b, 'y'], [b * b, '']], H)}$`,\n          `$${P.fmtPoly([[1, 'x^{2}'], [a * a, 'y^{2}'], [-2 * a, 'xy'], [2 * b, 'x'], [2 * a * b, 'y'], [b * b, '']], H)}$`,\n          `$${P.fmtPoly([[1, 'x^{2}'], [a * a, 'y^{2}'], [a, 'xy'], [b, 'x'], [a * b, 'y'], [b * b, '']], H)}$`,\n          `$${P.fmtPoly([[1, 'x^{2}'], [a * a, 'y^{2}'], [2 * a, 'xy'], [2 * b, 'x'], [2 * a * b, 'y'], [-b * b, '']], H)}$`,\n          `$${P.fmtPoly([[1, 'x^{2}'], [a * a, 'y^{2}'], [2 * a, 'xy'], [-2 * b, 'x'], [2 * a * b, 'y'], [b * b, '']], H)}$`\n        ];\n        sol = `$x${a > 0 ? '+' : ''}${a === 1 ? '' : a === -1 ? '-' : a}y=A$로 치환하여 전개하면 $${corr.slice(1, -1)}$이다.`;\n      } else {\n        const a1 = H.randInt(1, 3), b1 = H.randNonZero(-5, 5);\n        const sgn = H.pick([1, -1]);\n        const k = H.pick([1, 1, 2, 3]);\n        const c1 = H.randInt(1, 3), d1 = H.randNonZero(-4, 4);\n        const e1 = H.randInt(1, 3), f1 = H.randNonZero(-4, 4);\n        const p1 = `(${P.fmtPoly([[a1, 'x'], [b1, '']], H)})^{2}`;\n        const p2 = `${k === 1 ? '' : k}(${P.fmtPoly([[c1, 'x'], [d1, '']], H)})(${P.fmtPoly([[e1, 'x'], [f1, '']], H)})`;\n        expr = `${p1}${sgn > 0 ? '+' : '-'}${p2}`;\n        const r2 = a1 * a1 + sgn * k * c1 * e1;\n        const r1 = 2 * a1 * b1 + sgn * k * (c1 * f1 + d1 * e1);\n        const r0 = b1 * b1 + sgn * k * d1 * f1;\n        corr = `$${P.fmtPoly([[r2, 'x^{2}'], [r1, 'x'], [r0, '']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[r2, 'x^{2}'], [-r1, 'x'], [r0, '']], H)}$`,\n          `$${P.fmtPoly([[r2, 'x^{2}'], [r1 + 2, 'x'], [r0, '']], H)}$`,\n          `$${P.fmtPoly([[r2, 'x^{2}'], [r1 - 2, 'x'], [r0, '']], H)}$`,\n          `$${P.fmtPoly([[r2, 'x^{2}'], [r1, 'x'], [-r0, '']], H)}$`,\n          `$${P.fmtPoly([[r2 + 1, 'x^{2}'], [r1, 'x'], [r0, '']], H)}$`\n        ];\n        sol = `각각을 전개하여 동류항끼리 정리하면 $${corr.slice(1, -1)}$이다.`;\n      }\n      const mc = H.buildMC(corr, dists);\n      return { stem: `다음 식을 전개한 결과를 고르시오.\\n$${expr}$`, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n    },\n\n    // 7. 전개식의 계수 조건 구하기 (단답)\n    coeffSolve(PT, H, v) {\n      const mode = v.mode || 'findA';\n      const P = _P31;\n      if (mode === 'natConst') {\n        const pair = H.pick([[1, 1], [2, 1], [1, 2]]);\n        const [a, b] = pair;\n        const p = H.randInt(3, 6), r = H.randInt(1, 3);\n        const q = 3;\n        const xCoeff = 2 * a + q * b - p * r;\n        const c0 = a * a - b * r;\n        const stem = `두 자연수 $a, b$에 대하여 $(x+a)^{2}+(${p}x+b)(${q}x-${r})$을 전개한 식에서 $x$의 계수가 $${xCoeff}$일 때, 상수항을 구하시오.`;\n        const sol = `$x$의 계수는 $2a+${q}b-${p * r}=${xCoeff}$이므로 $2a+${q}b=${2 * a + q * b}$이다. 이를 만족하는 자연수는 $a=${a}, b=${b}$뿐이므로 상수항은 $a^{2}-${r}b=${a * a}-${b * r}=${c0}$이다.`;\n        return { stem, choices: [], answer: String(c0), solution: sol, svg: '' };\n      }\n      if (mode === 'findA') {\n        const a = H.randNonZero(-6, 6);\n        const p = H.randInt(1, 7), q = H.randInt(1, 7);\n        const xCoeff = 2 * a + p + q;\n        const stem = `$(x+a)^{2}-(x-${p})(x-${q})$을 전개하여 간단히 한 식에서 $x$의 계수가 $${xCoeff}$일 때, 상수 $a$의 값을 구하시오.`;\n        const sol = `$x$의 계수는 $2a+(${p}+${q})=${xCoeff}$이므로 $2a=${2 * a}$, $a=${a}$이다.`;\n        return { stem, choices: [], answer: String(a), solution: sol, svg: '' };\n      }\n      if (mode === 'xyCoeff') {\n        const a = H.randInt(2, 5), b = H.randNonZero(-5, 5);\n        const c = H.randInt(2, 5), d = H.randNonZero(-4, 4);\n        const e = H.randInt(1, 3), f = H.randNonZero(-4, 4);\n        const sgn = H.pick([1, -1]);\n        const ask = v.ask || 'xy';\n        const expr = `(${P.fmtPoly([[a, 'x'], [b, 'y']], H)})^{2}${sgn > 0 ? '+' : '-'}(${P.fmtPoly([[c, 'x'], [d, 'y']], H)})(${P.fmtPoly([[e, 'x'], [f, 'y']], H)})`;\n        const cX2 = a * a + sgn * c * e;\n        const cXY = 2 * a * b + sgn * (c * f + d * e);\n        const cY2 = b * b + sgn * d * f;\n        if (ask === 'xy') {\n          const stem = `$${expr}$를 전개한 식에서 $xy$의 계수를 구하시오.`;\n          const sol = `$xy$의 계수는 $2(${a})(${b})${sgn > 0 ? '+' : '-'}(${c * f + d * e})=${cXY}$이다.`;\n          return { stem, choices: [], answer: String(cXY), solution: sol, svg: '' };\n        }\n        if (ask === 'x2y2') {\n          const ans = cX2 + cY2;\n          const stem = `$${expr}$를 전개했을 때 $x^{2}$의 계수와 $y^{2}$의 계수의 합을 구하시오.`;\n          const sol = `$x^{2}$의 계수는 $${cX2}$, $y^{2}$의 계수는 $${cY2}$이므로 합은 $${ans}$이다.`;\n          return { stem, choices: [], answer: String(ans), solution: sol, svg: '' };\n        }\n        const ans = cX2 + cXY + cY2;\n        const stem = `$${expr}=ax^{2}+bxy+cy^{2}$일 때, $a+b+c$의 값을 구하시오.`;\n        const sol = `$a=${cX2}, b=${cXY}, c=${cY2}$이므로 $a+b+c=${ans}$이다.`;\n        return { stem, choices: [], answer: String(ans), solution: sol, svg: '' };\n      }\n      const a = H.randInt(2, 5), b = H.randNonZero(-5, 5);\n      const k = H.randInt(1, 3), c = H.randInt(1, 3), d = H.randNonZero(-4, 4), e = H.randNonZero(-4, 4);\n      const expr = `(${P.fmtPoly([[a, 'x'], [b, '']], H)})^{2}-${k === 1 ? '' : k}(${P.fmtPoly([[c, 'x'], [d, '']], H)})(x${e > 0 ? '+' + e : e})`;\n      const A = a * a - k * c, B = 2 * a * b - k * (c * e + d), C = b * b - k * d * e;\n      const ans = A + B + C;\n      const stem = `$${expr}=ax^{2}+bx+c$일 때, $a+b+c$의 값을 구하시오.`;\n      const sol = `$a=${A}, b=${B}, c=${C}$이므로 $a+b+c=${ans}$이다.`;\n      return { stem, choices: [], answer: String(ans), solution: sol, svg: '' };\n    },\n\n    // 8. 잘못 보고 전개한 식에서 P, Q, R 구하기 (단답)\n    misreadExpand(PT, H, v) {\n      const m = H.randNonZero(-8, 8);\n      let origB = H.randNonZero(-8, 8);\n      let Pval = H.randNonZero(-7, 7);\n      if (Pval === origB) Pval = origB > 0 ? origB - 1 : origB + 1;\n      const s1 = m + Pval, Qval = m * Pval;\n      const d = H.randNonZero(-5, 5), e = H.randNonZero(-5, 5);\n      const Rval = H.randNonZero(-6, 6);\n      const mid2 = Rval * e + d;\n      const c2 = d * e;\n      const origA = Rval === 2 ? 3 : 2;\n      const askMode = v.askMode || 0;\n      let askStr, ans;\n      if (askMode === 0) { askStr = 'P+Q+R'; ans = Pval + Qval + Rval; }\n      else if (askMode === 1) { askStr = 'P-Q+R'; ans = Pval - Qval + Rval; }\n      else if (askMode === 2) { askStr = '-P+Q+R'; ans = -Pval + Qval + Rval; }\n      else { askStr = 'P-2Q+3R'; ans = Pval - 2 * Qval + 3 * Rval; }\n      const P = _P31;\n      const f1 = `(x${m > 0 ? '+' + m : m})(x${origB > 0 ? '+' + origB : origB})`;\n      const f2 = `(${origA}x${d > 0 ? '+' + d : d})(x${e > 0 ? '+' + e : e})`;\n      const res1 = P.fmtPoly([[1, 'x^{2}'], [s1, 'x']], H) + '+Q';\n      const res2 = `Rx^{2}${mid2 === 0 ? '' : (mid2 > 0 ? '+' : '') + (Math.abs(mid2) === 1 ? (mid2 < 0 ? '-' : '') : mid2) + 'x'}${c2 > 0 ? '+' + c2 : c2}`;\n      const stem = `$${f1}$에서 $${origB}$${H.josa(String(origB), '을/를')} $P$로 잘못 보아 $${res1}$로 전개하고, $${f2}$에서 $x$의 계수 $${origA}$${H.josa(String(origA), '을/를')} $R$로 잘못 보아 $${res2}$로 전개하였다. 이때 $${askStr}$의 값을 구하시오.`;\n      const sol = `$${m}+P=${s1}$에서 $P=${Pval}$, $Q=${m}\\\\times(${Pval})=${Qval}$이고, $${e}R+(${d})=${mid2}$에서 $R=${Rval}$이므로 $${askStr}=${ans}$이다.`;\n      return { stem, choices: [], answer: String(ans), solution: sol, svg: '' };\n    },\n\n    // 9. 도형(SVG): 직육면체 겉넓이 / 부피\n    figCuboid(PT, H, v) {\n      const mode = v.mode || 'surface';\n      const P = _P31;\n      let svg, stem, corr, dists, sol;\n      if (mode === 'surface') {\n        const useAB = H.randInt(0, 1) === 1;\n        const [v1, v2] = useAB ? ['a', 'b'] : ['x', ''];\n        const a1 = H.randInt(2, 4), b1 = H.randInt(1, 3);\n        const a2 = H.randInt(1, 3), b2 = -b1;\n        const a3 = H.randInt(1, 3), b3 = H.randNonZero(-4, 4);\n        const s1 = P.fmtPoly([[a1, v1], [b1, v2]], H);\n        const s2 = P.fmtPoly([[a2, v1], [b2, v2]], H);\n        const s3 = P.fmtPoly([[a3, v1], [b3, v2]], H);\n        const c2 = 2 * (a1 * a2 + a1 * a3 + a2 * a3);\n        const c1 = 2 * (a1 * b2 + b1 * a2 + a1 * b3 + b1 * a3 + a2 * b3 + b2 * a3);\n        const c0 = 2 * (b1 * b2 + b1 * b3 + b2 * b3);\n        const v2sq = v2 ? v2 + '^{2}' : '';\n        svg = P.svgCuboid(s1, s2, s3);\n        stem = '다음 그림과 같은 직육면체의 겉넓이를 전개한 식을 고르시오.';\n        corr = `$${P.fmtPoly([[c2, v1 + '^{2}'], [c1, v1 + v2], [c0, v2sq]], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[c2 / 2, v1 + '^{2}'], [c1 / 2, v1 + v2], [c0 / 2, v2sq]], H)}$`,\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [-c1, v1 + v2], [c0, v2sq]], H)}$`,\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [c1, v1 + v2], [-c0, v2sq]], H)}$`,\n          `$${P.fmtPoly([[c2, v1 + '^{2}'], [c1 + 4, v1 + v2], [c0, v2sq]], H)}$`,\n          `$${P.fmtPoly([[c2 + 2, v1 + '^{2}'], [c1, v1 + v2], [c0, v2sq]], H)}$`\n        ];\n        sol = `겉넓이는 $2\\\\{(${s1})(${s2})+(${s1})(${s3})+(${s2})(${s3})\\\\}=${corr.slice(1, -1)}$이다.`;\n      } else {\n        const a1 = H.randInt(2, 4), b1 = H.randNonZero(-4, 4);\n        const a2 = H.randInt(2, 4), b2 = H.randNonZero(-4, 4);\n        const h = H.randInt(2, 6);\n        const s1 = P.fmtPoly([[a1, 'x'], [b1, '']], H);\n        const s2 = P.fmtPoly([[a2, 'x'], [b2, '']], H);\n        const c2 = h * a1 * a2, c1 = h * (a1 * b2 + b1 * a2), c0 = h * b1 * b2;\n        svg = P.svgCuboid(s1, s2, String(h));\n        stem = '다음 그림과 같은 직육면체의 부피를 전개한 식을 고르시오.';\n        corr = `$${P.fmtPoly([[c2, 'x^{2}'], [c1, 'x'], [c0, '']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[a1 * a2, 'x^{2}'], [a1 * b2 + b1 * a2, 'x'], [b1 * b2, '']], H)}$`,\n          `$${P.fmtPoly([[c2, 'x^{2}'], [-c1, 'x'], [c0, '']], H)}$`,\n          `$${P.fmtPoly([[c2, 'x^{2}'], [c1, 'x'], [-c0, '']], H)}$`,\n          `$${P.fmtPoly([[c2, 'x^{2}'], [c1 + h, 'x'], [c0, '']], H)}$`,\n          `$${P.fmtPoly([[2 * c2, 'x^{2}'], [2 * c1, 'x'], [2 * c0, '']], H)}$`\n        ];\n        sol = `부피는 $(${s1})(${s2})\\\\times ${h}=${corr.slice(1, -1)}$이다.`;\n      }\n      const mc = H.buildMC(corr, dists);\n      return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg };\n    },\n\n    // 10. 도형(SVG): 4분할 직사각형 색칠한 두 부분 넓이의 합\n    figRectArea(PT, H, v) {\n      const mode = v.mode || 'ab';\n      const P = _P31;\n      let svg, stem, corr, dists, sol;\n      if (mode === 'ab') {\n        const p = H.randInt(1, 5), q = H.randInt(1, 5);\n        svg = P.svgRectPart('a', 'b', String(p), String(q));\n        stem = '다음 직사각형에서 색칠한 두 부분의 넓이의 합을 전개한 식을 고르시오.';\n        corr = `$${P.fmtPoly([[1, 'ab'], [-q, 'a'], [-p, 'b'], [2 * p * q, '']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[1, 'ab'], [-q, 'a'], [-p, 'b'], [p * q, '']], H)}$`,\n          `$${P.fmtPoly([[1, 'ab'], [-q, 'a'], [-p, 'b'], [-2 * p * q, '']], H)}$`,\n          `$${P.fmtPoly([[1, 'ab'], [q, 'a'], [p, 'b'], [2 * p * q, '']], H)}$`,\n          `$${P.fmtPoly([[1, 'ab'], [-p, 'a'], [-q, 'b'], [2 * p * q, '']], H)}$`,\n          `$${P.fmtPoly([[1, 'ab'], [-q, 'a'], [-p, 'b']], H)}$`\n        ];\n        sol = `색칠한 넓이의 합은 $(a-${p})(b-${q})+${p}\\\\times ${q}=${corr.slice(1, -1)}$이다.`;\n      } else if (mode === 'linAB') {\n        const m = H.randInt(3, 6), n = H.randInt(2, 5);\n        const p = H.randInt(1, 3), q = H.randInt(1, 3);\n        svg = P.svgRectPart(`${m}a`, `${n}a`, `${p}b`, `${q}b`);\n        stem = '다음 직사각형에서 색칠한 부분의 넓이를 전개한 식을 고르시오.';\n        const c2 = m * n, c1 = -(m * q + n * p), c0 = 2 * p * q;\n        corr = `$${P.fmtPoly([[c2, 'a^{2}'], [c1, 'ab'], [c0, 'b^{2}']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[c2, 'a^{2}'], [c1, 'ab'], [p * q, 'b^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [-c1, 'ab'], [c0, 'b^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [c1, 'ab'], [-c0, 'b^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [c1 + 2, 'ab'], [c0, 'b^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [-(m * p + n * q), 'ab'], [c0, 'b^{2}']], H)}$`\n        ];\n        sol = `$(${m}a-${p}b)(${n}a-${q}b)+(${p}b)(${q}b)=${corr.slice(1, -1)}$이다.`;\n      } else {\n        const p = H.pick([2, 3, 4, 5]), q = H.pick([2, 3, 4, 5]);\n        const fp = H.frac(1, p), fq = H.frac(1, q);\n        svg = P.svgRectPart('a', 'a', `1/${p}`, `1/${q}`);\n        stem = '한 변의 길이가 $a$인 정사각형을 네 직사각형으로 나누었다. 다음 그림에서 색칠한 부분의 넓이를 전개한 식을 고르시오.';\n        const c1 = H.fNeg(H.fAdd(fp, fq)), c0 = H.fMul(H.frac(2, 1), H.fMul(fp, fq));\n        corr = `$${P.fmtPoly([[H.frac(1, 1), 'a^{2}'], [c1, 'a'], [c0, '']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[H.frac(1, 1), 'a^{2}'], [c1, 'a'], [H.fMul(fp, fq), '']], H)}$`,\n          `$${P.fmtPoly([[H.frac(1, 1), 'a^{2}'], [H.fNeg(c1), 'a'], [c0, '']], H)}$`,\n          `$${P.fmtPoly([[H.frac(1, 1), 'a^{2}'], [c1, 'a'], [H.fNeg(c0), '']], H)}$`,\n          `$${P.fmtPoly([[H.frac(1, 1), 'a^{2}'], [H.fSub(fq, fp), 'a'], [c0, '']], H)}$`,\n          `$${P.fmtPoly([[H.frac(1, 1), 'a^{2}'], [H.fNeg(fp), 'a'], [c0, '']], H)}$`\n        ];\n        sol = `$(a-\\\\dfrac{1}{${p}})(a-\\\\dfrac{1}{${q}})+\\\\dfrac{1}{${p}}\\\\times\\\\dfrac{1}{${q}}=${corr.slice(1, -1)}$이다.`;\n      }\n      const mc = H.buildMC(corr, dists);\n      return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg };\n    },\n\n    // 11. 도형(SVG/비도형): 정사각형 가로/세로 변형 넓이\n    figSquareMod(PT, H, v) {\n      const mode = v.mode || 'figX';\n      const P = _P31;\n      if (mode === 'findAB') {\n        const a = H.randInt(2, 6);\n        const k = H.pick([2, 3]);\n        const xCoeff = (k - 1) * a;\n        const b = -k * a * a;\n        const ans = a * b;\n        const stem = `한 변의 길이가 $x$인 정사각형에서 가로의 길이를 $${k}a$만큼 늘이고 세로의 길이를 $a$만큼 줄였다. 새 직사각형의 넓이가 $x^{2}+${xCoeff}x+b$일 때, $ab$의 값을 구하시오. (단, $a>0$)`;\n        const sol = `$(x+${k}a)(x-a)=x^{2}+${k - 1}ax-${k}a^{2}$이므로 $${k - 1}a=${xCoeff}$에서 $a=${a}$, $b=-${k}\\\\times ${a}^{2}=${b}$이다. 따라서 $ab=${ans}$이다.`;\n        return { stem, choices: [], answer: String(ans), solution: sol, svg: '' };\n      }\n      if (mode === 'areaInc') {\n        const s = H.randInt(4, 12);\n        const stem = `넓이가 $${s * s}$인 정사각형의 각 변의 길이를 $a$만큼 늘려 새 정사각형을 만들었다. 새 정사각형의 넓이를 전개한 식을 고르시오.`;\n        const corr = `$a^{2}+${2 * s}a+${s * s}$`;\n        const dists = [\n          `$a^{2}+${s}a+${s * s}$`,\n          `$a^{2}-${2 * s}a+${s * s}$`,\n          `$a^{2}+${2 * s}a-${s * s}$`,\n          `$a^{2}+${s * s}$`,\n          `$a^{2}+${2 * s}a+${2 * s}$`\n        ];\n        const mc = H.buildMC(corr, dists);\n        return { stem, choices: mc.choices, answer: mc.answer, solution: `한 변의 길이가 $${s}$이므로 새 정사각형의 넓이는 $(a+${s})^{2}=a^{2}+${2 * s}a+${s * s}$이다.`, svg: '' };\n      }\n      if (mode === 'figAB') {\n        const k = H.randInt(2, 5), m = H.randInt(2, 4);\n        let n = H.randInt(1, 3);\n        if (n === m) n = m === 1 ? 2 : m - 1;\n        const svg = P.svgSquareMod(`${k}a`, `${m}b`, n === 1 ? 'b' : `${n}b`);\n        const stem = `다음 그림과 같이 한 변의 길이가 $${k}a$인 정사각형에서 가로의 길이를 $${m}b$만큼 늘이고 세로의 길이를 $${n === 1 ? 'b' : n + 'b'}$만큼 줄였다. 새 직사각형의 넓이를 전개한 식을 고르시오.`;\n        const c2 = k * k, c1 = k * (m - n), c0 = -m * n;\n        const corr = `$${P.fmtPoly([[c2, 'a^{2}'], [c1, 'ab'], [c0, 'b^{2}']], H)}$`;\n        const dists = [\n          `$${P.fmtPoly([[c2, 'a^{2}'], [-c1, 'ab'], [c0, 'b^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [c1, 'ab'], [-c0, 'b^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [k * (m + n), 'ab'], [c0, 'b^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [c1 + k, 'ab'], [c0, 'b^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [c1 - k, 'ab'], [c0, 'b^{2}']], H)}$`\n        ];\n        const mc = H.buildMC(corr, dists);\n        return { stem, choices: mc.choices, answer: mc.answer, solution: `$(${k}a+${m}b)(${k}a-${n === 1 ? 'b' : n + 'b'})=${corr.slice(1, -1)}$이다.`, svg };\n      }\n      const p = H.randInt(3, 8);\n      let q = H.randInt(1, 5);\n      if (q === p) q = p === 1 ? 2 : p - 1;\n      const svg = P.svgSquareMod('x', String(p), String(q));\n      const stem = `한 변의 길이가 $x\\\\mathrm{m}$인 정사각형 모양의 풀밭이 있다. 다음 그림과 같이 가로의 길이를 $${p}\\\\mathrm{m}$만큼 늘이고 세로의 길이를 $${q}\\\\mathrm{m}$만큼 줄여 농장을 만들었다. 농장의 넓이를 나타내는 식을 고르시오. (단위: $\\\\mathrm{m}^{2}$)`;\n      const corr = `$${P.fmtPoly([[1, 'x^{2}'], [p - q, 'x'], [-p * q, '']], H)}$`;\n      const dists = [\n        `$${P.fmtPoly([[1, 'x^{2}'], [q - p, 'x'], [-p * q, '']], H)}$`,\n        `$${P.fmtPoly([[1, 'x^{2}'], [p + q, 'x'], [-p * q, '']], H)}$`,\n        `$${P.fmtPoly([[1, 'x^{2}'], [p - q, 'x'], [p * q, '']], H)}$`,\n        `$${P.fmtPoly([[1, 'x^{2}'], [0, 'x'], [-p * q, '']], H)}$`,\n        `$${P.fmtPoly([[1, 'x^{2}'], [p - q + 2, 'x'], [-p * q, '']], H)}$`,\n        `$${P.fmtPoly([[1, 'x^{2}'], [p - q - 2, 'x'], [-p * q, '']], H)}$`,\n        `$${P.fmtPoly([[1, 'x^{2}'], [p - q + 3, 'x'], [-p * q, '']], H)}$`\n      ];\n      const mc = H.buildMC(corr, dists);\n      return { stem, choices: mc.choices, answer: mc.answer, solution: `$(x+${p})(x-${q})=${corr.slice(1, -1)}$이다.`, svg };\n    },\n\n    // 12. 도형(SVG): 화단/꽃밭에 길을 낸 남은 넓이\n    figGardenPath(PT, H, v) {\n      const mode = v.mode || 'rectPaths';\n      const P = _P31;\n      let svg, stem, corr, dists, sol;\n      if (mode === 'squarePaths') {\n        const k = H.randInt(2, 5), n = H.randInt(2, 3);\n        svg = P.svgGardenPaths(`${k}a`, `${k}a`, 'b', n, n);\n        stem = `한 변의 길이가 $${k}a$인 정사각형 모양의 꽃밭에 다음 그림과 같이 폭이 $b$인 길을 가로와 세로로 각각 $${n}$개씩 내었다. 남은 꽃밭의 넓이를 전개한 식을 고르시오.`;\n        const c2 = k * k, c1 = -2 * k * n, c0 = n * n;\n        corr = `$${P.fmtPoly([[c2, 'a^{2}'], [c1, 'ab'], [c0, 'b^{2}']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[c2, 'a^{2}'], [-c1, 'ab'], [c0, 'b^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [c1, 'ab'], [-c0, 'b^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [-k * n, 'ab'], [c0, 'b^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [0, 'ab'], [-c0, 'b^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [c1, 'ab'], [n, 'b^{2}']], H)}$`\n        ];\n        sol = `남은 꽃밭을 모으면 한 변의 길이가 $${k}a-${n}b$인 정사각형이므로 $(${k}a-${n}b)^{2}=${corr.slice(1, -1)}$이다.`;\n      } else {\n        const m = H.randInt(5, 9), n = H.randInt(3, 6), w = H.randInt(1, 3);\n        const nV = H.pick([1, 2]), nH = 1;\n        svg = P.svgGardenPaths(`${m}a`, `${n}a`, String(w), nV, nH);\n        stem = `가로의 길이가 $${m}a$, 세로의 길이가 $${n}a$인 직사각형 모양의 화단에 다음 그림과 같이 폭이 $${w}$인 길을 내었다. 길을 제외한 화단의 넓이를 전개한 식을 고르시오.`;\n        const subW = nV * w, subH = nH * w;\n        const c2 = m * n, c1 = -(m * subH + n * subW), c0 = subW * subH;\n        corr = `$${P.fmtPoly([[c2, 'a^{2}'], [c1, 'a'], [c0, '']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[c2, 'a^{2}'], [-c1, 'a'], [c0, '']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [c1, 'a'], [-c0, '']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [c1 + w, 'a'], [c0, '']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [c1, 'a'], [c0 + 2, '']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [c1 - w, 'a'], [c0, '']], H)}$`\n        ];\n        sol = `남은 화단의 넓이는 $(${m}a-${subW})(${n}a-${subH})=${corr.slice(1, -1)}$이다.`;\n      }\n      const mc = H.buildMC(corr, dists);\n      return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg };\n    },\n\n    // 13. 도형(SVG): 직사각형 종이 접기 (정사각형 잘라내기)\n    figPaperFold(PT, H, v) {\n      const ask = v.ask || 'area';\n      const P = _P31;\n      const p = H.randInt(1, 4), q = H.randInt(1, 3);\n      const wLbl = p === 1 ? 'a' : `${p}a`;\n      const hLbl = q === 1 ? 'b' : `${q}b`;\n      const svg = P.svgPaperFold(wLbl, hLbl, 'UQTH');\n      const cond = `$${hLbl}<${wLbl}<${2 * q}b$`;\n      let stem, corr, dists, sol;\n      if (ask === 'width') {\n        stem = `가로의 길이가 $${wLbl}$, 세로의 길이가 $${hLbl}$인 직사각형 모양의 종이 $PQRS$를 다음 그림과 같이 접었다. 사각형 $UQTH$의 가로의 길이를 고르시오. (단, ${cond})`;\n        corr = `$${P.fmtPoly([[p, 'a'], [-q, 'b']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[p, 'a'], [q, 'b']], H)}$`,\n          `$${P.fmtPoly([[-p, 'a'], [2 * q, 'b']], H)}$`,\n          `$${P.fmtPoly([[-p, 'a'], [q, 'b']], H)}$`,\n          `$${P.fmtPoly([[p, 'a'], [-2 * q, 'b']], H)}$`,\n          `$${P.fmtPoly([[2 * p, 'a'], [-q, 'b']], H)}$`\n        ];\n        sol = `사각형 $GSRT$가 한 변의 길이가 $${hLbl}$인 정사각형이므로 가로의 길이는 $${corr.slice(1, -1)}$이다.`;\n      } else if (ask === 'height') {\n        stem = `가로의 길이가 $${wLbl}$, 세로의 길이가 $${hLbl}$인 직사각형 모양의 종이 $PQRS$를 다음 그림과 같이 접었다. 사각형 $UQTH$의 세로의 길이를 고르시오. (단, ${cond})`;\n        corr = `$${P.fmtPoly([[-p, 'a'], [2 * q, 'b']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[p, 'a'], [-q, 'b']], H)}$`,\n          `$${P.fmtPoly([[p, 'a'], [-2 * q, 'b']], H)}$`,\n          `$${P.fmtPoly([[-p, 'a'], [q, 'b']], H)}$`,\n          `$${P.fmtPoly([[p, 'a'], [2 * q, 'b']], H)}$`,\n          `$${P.fmtPoly([[-2 * p, 'a'], [2 * q, 'b']], H)}$`\n        ];\n        sol = `세로의 길이는 $${hLbl}-(${P.fmtPoly([[p, 'a'], [-q, 'b']], H)})=${corr.slice(1, -1)}$이다.`;\n      } else {\n        stem = `가로의 길이가 $${wLbl}$, 세로의 길이가 $${hLbl}$인 직사각형 모양의 종이 $PQRS$를 다음 그림과 같이 접었다. 사각형 $UQTH$의 넓이를 전개한 식을 고르시오. (단, ${cond})`;\n        const c2 = -p * p, c1 = 3 * p * q, c0 = -2 * q * q;\n        corr = `$${P.fmtPoly([[c2, 'a^{2}'], [c1, 'ab'], [c0, 'b^{2}']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[-c2, 'a^{2}'], [-c1, 'ab'], [-c0, 'b^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [c1, 'ab'], [-c0, 'b^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [p * q, 'ab'], [c0, 'b^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [c1, 'ab'], [-q * q, 'b^{2}']], H)}$`,\n          `$${P.fmtPoly([[c2, 'a^{2}'], [2 * p * q, 'ab'], [c0, 'b^{2}']], H)}$`\n        ];\n        sol = `가로 $${P.fmtPoly([[p, 'a'], [-q, 'b']], H)}$, 세로 $${P.fmtPoly([[-p, 'a'], [2 * q, 'b']], H)}$이므로 넓이는 $${corr.slice(1, -1)}$이다.`;\n      }\n      const mc = H.buildMC(corr, dists);\n      return { stem, choices: mc.choices, answer: mc.answer, solution: sol, svg };\n    },\n\n    // 14. 곱셈 공식을 이용한 수의 계산 (단답)\n    numCalcFormula(PT, H, v) {\n      const mode = v.mode || 'sqPlus';\n      if (mode === 'sqPlus') {\n        const base = H.pick([20, 30, 40, 50, 60, 70, 80, 90, 100, 200]);\n        const d = H.randInt(1, 5);\n        const n = base + d, ans = n * n;\n        return {\n          stem: `곱셈 공식을 이용하여 $${n}^{2}$의 값을 구하시오.`,\n          choices: [], answer: String(ans),\n          solution: `$${n}^{2}=(${base}+${d})^{2}=${base * base}+${2 * base * d}+${d * d}=${ans}$이다.`,\n          svg: ''\n        };\n      }\n      if (mode === 'sqMinus') {\n        const base = H.pick([30, 40, 50, 60, 70, 80, 90, 100, 200, 300]);\n        const d = H.randInt(1, 4);\n        const n = base - d, ans = n * n;\n        return {\n          stem: `곱셈 공식을 이용하여 $${n}^{2}$의 값을 구하시오.`,\n          choices: [], answer: String(ans),\n          solution: `$${n}^{2}=(${base}-${d})^{2}=${base * base}-${2 * base * d}+${d * d}=${ans}$이다.`,\n          svg: ''\n        };\n      }\n      if (mode === 'sqDec') {\n        const base = H.randInt(3, 12);\n        const d = H.pick([-2, -1, 1, 2]);\n        const n10 = base * 10 + d;\n        const nStr = (n10 / 10).toFixed(1);\n        const ansStr = ((n10 * n10) / 100).toFixed(2);\n        const sign = d > 0 ? '+' : '-';\n        const ad = Math.abs(d) / 10;\n        return {\n          stem: `곱셈 공식을 이용하여 $${nStr}^{2}$의 값을 구하시오.`,\n          choices: [], answer: ansStr,\n          solution: `$${nStr}^{2}=(${base}${sign}${ad})^{2}=${ansStr}$이다.`,\n          svg: ''\n        };\n      }\n      if (mode === 'diffSq') {\n        const base = H.pick([30, 40, 50, 60, 70, 80, 90, 100, 200, 300]);\n        const d = H.randInt(1, 5);\n        const a = base + d, b = base - d, ans = a * b;\n        return {\n          stem: `곱셈 공식을 이용하여 $${a}\\\\times ${b}$의 값을 구하시오.`,\n          choices: [], answer: String(ans),\n          solution: `$(${base}+${d})(${base}-${d})=${base}^{2}-${d}^{2}=${base * base}-${d * d}=${ans}$이다.`,\n          svg: ''\n        };\n      }\n      const base = H.pick([30, 40, 50, 60, 80, 100, 200]);\n      const p = H.randNonZero(-4, 4);\n      let q = H.randNonZero(-4, 4);\n      if (q === -p) q = q > 0 ? q + 1 : q - 1;\n      const a = base + p, b = base + q, ans = a * b;\n      return {\n        stem: `곱셈 공식을 이용하여 $${a}\\\\times ${b}$의 값을 구하시오.`,\n        choices: [], answer: String(ans),\n        solution: `$(${base}${p > 0 ? '+' + p : p})(${base}${q > 0 ? '+' + q : q})=${base * base}+(${p + q})\\\\times ${base}+(${p * q})=${ans}$이다.`,\n        svg: ''\n      };\n    },\n\n    // 15. 분모의 유리화 (5지선다 객관식)\n    rationalizeDenom(PT, H, v) {\n      const mode = v.mode || 'kOverSum';\n      const P = _P31;\n      let expr, corr, dists, sol;\n      if (mode === 'kOverSum') {\n        const r = H.pick([2, 3, 5, 6, 7]);\n        const b = H.randInt(1, 4);\n        const sgn = H.pick([1, -1]);\n        const den = r - b * b;\n        const k = Math.abs(den) === 1 ? H.randInt(1, 5) : H.pick([1, 2, Math.abs(den), 2 * Math.abs(den)]);\n        const denExpr = `\\\\sqrt{${r}}${sgn > 0 ? '+' : '-'}${b}`;\n        expr = `\\\\dfrac{${k}}{${denExpr}}`;\n        corr = `$${P.fmtRadFrac(-k * sgn * b, k, r, den, H)}$`;\n        dists = [\n          `$${P.fmtRadFrac(k * sgn * b, k, r, den, H)}$`,\n          `$${P.fmtRadFrac(-k * sgn * b, -k, r, den, H)}$`,\n          `$${P.fmtRadFrac(-k * sgn * b, k, r, r + b * b, H)}$`,\n          `$${P.fmtRadFrac(-k * sgn * b, k, r, -den, H)}$`,\n          `$${P.fmtRadFrac(-k * sgn * (b + 1), k, r, den, H)}$`\n        ];\n        sol = `분자·분모에 $\\\\sqrt{${r}}${sgn > 0 ? '-' : '+'}${b}$을 곱하면 $${corr.slice(1, -1)}$이다.`;\n      } else if (mode === 'kOverRadDiff') {\n        const pairs = [[3, 2], [5, 2], [5, 3], [6, 2], [6, 3], [6, 5], [7, 2], [7, 3], [7, 5], [7, 6], [10, 7]];\n        const [r1, r2] = H.pick(pairs);\n        const sgn = H.pick([1, -1]);\n        const den = r1 - r2;\n        const k = H.pick([1, 2, den, 2 * den]);\n        expr = `\\\\dfrac{${k}}{\\\\sqrt{${r1}}${sgn > 0 ? '+' : '-'}\\\\sqrt{${r2}}}`;\n        corr = `$${P.fmtTwoRadFrac(k, r1, -k * sgn, r2, den, H)}$`;\n        dists = [\n          `$${P.fmtTwoRadFrac(k, r1, k * sgn, r2, den, H)}$`,\n          `$${P.fmtTwoRadFrac(-k, r1, k * sgn, r2, den, H)}$`,\n          `$${P.fmtTwoRadFrac(k, r1, -k * sgn, r2, r1 + r2, H)}$`,\n          `$${P.fmtTwoRadFrac(k + 1, r1, -k * sgn, r2, den, H)}$`,\n          `$${P.fmtTwoRadFrac(k, r1, -(k + 1) * sgn, r2, den, H)}$`\n        ];\n        sol = `분자·분모에 $\\\\sqrt{${r1}}${sgn > 0 ? '-' : '+'}\\\\sqrt{${r2}}$를 곱하면 $${corr.slice(1, -1)}$이다.`;\n      } else if (mode === 'linOverLin') {\n        const r = H.pick([2, 3, 5, 6]);\n        const p = H.randInt(1, 5), q = H.randInt(1, 4);\n        if (q * q === r) return F.rationalizeDenom(PT, H, { mode: 'kOverSum' });\n        const s1 = H.pick([1, -1]), s2 = H.pick([1, -1]);\n        const den = q * q - r;\n        const numA = p * q - s1 * s2 * r;\n        const numB = s1 * q - s2 * p;\n        if (numB === 0) return F.rationalizeDenom(PT, H, { mode: 'kOverSum' });\n        expr = `\\\\dfrac{${p}${s1 > 0 ? '+' : '-'}\\\\sqrt{${r}}}{${q}${s2 > 0 ? '+' : '-'}\\\\sqrt{${r}}}`;\n        corr = `$${P.fmtRadFrac(numA, numB, r, den, H)}$`;\n        dists = [\n          `$${P.fmtRadFrac(numA, -numB, r, den, H)}$`,\n          `$${P.fmtRadFrac(-numA, numB, r, den, H)}$`,\n          `$${P.fmtRadFrac(p * q + s1 * s2 * r, numB, r, den, H)}$`,\n          `$${P.fmtRadFrac(numA, numB, r, q * q + r, H)}$`,\n          `$${P.fmtRadFrac(numA + 2, numB, r, den, H)}$`\n        ];\n        sol = `분자·분모에 $${q}${s2 > 0 ? '-' : '+'}\\\\sqrt{${r}}$을 곱하여 정리하면 $${corr.slice(1, -1)}$이다.`;\n      } else {\n        const r = H.pick([2, 3, 5, 6, 7]);\n        const q = H.pick([2, 3, 4, 5]);\n        if (q * q === r) return F.rationalizeDenom(PT, H, { mode: 'kOverSum' });\n        const sgn = H.pick([1, -1]);\n        const den = q * q - r;\n        const numA = -sgn * r, numB = q;\n        expr = `\\\\dfrac{\\\\sqrt{${r}}}{${q}${sgn > 0 ? '+' : '-'}\\\\sqrt{${r}}}`;\n        corr = `$${P.fmtRadFrac(numA, numB, r, den, H)}$`;\n        dists = [\n          `$${P.fmtRadFrac(-numA, numB, r, den, H)}$`,\n          `$${P.fmtRadFrac(numA, -numB, r, den, H)}$`,\n          `$${P.fmtRadFrac(numA, numB, r, q * q + r, H)}$`,\n          `$${P.fmtRadFrac(-numA, -numB, r, den, H)}$`,\n          `$${P.fmtRadFrac(numA + 1, numB, r, den, H)}$`\n        ];\n        sol = `분자·분모에 $${q}${sgn > 0 ? '-' : '+'}\\\\sqrt{${r}}$을 곱하면 $${corr.slice(1, -1)}$이다.`;\n      }\n      const mc = H.buildMC(corr, dists);\n      return { stem: `분수 $${expr}$의 분모를 유리화한 결과를 고르시오.`, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n    },\n\n    // 16. 제곱근이 포함된 곱셈 공식 전개\n    radicalExpand(PT, H, v) {\n      const mode = v.mode || 'sq';\n      const P = _P31;\n      if (mode === 'diffSqInt') {\n        const useTwoRad = H.randInt(0, 1) === 1;\n        if (useTwoRad) {\n          const r1 = H.pick([2, 3, 5, 6, 7, 10, 11, 13]);\n          let r2 = H.pick([2, 3, 5, 6, 7, 10, 11, 13]);\n          if (r1 === r2) r2 = r1 + 1;\n          const ans = r1 - r2;\n          return {\n            stem: `곱셈 공식을 이용하여 식 $(\\\\sqrt{${r1}}+\\\\sqrt{${r2}})(\\\\sqrt{${r1}}-\\\\sqrt{${r2}})$의 값을 구하시오.`,\n            choices: [], answer: String(ans),\n            solution: `$(\\\\sqrt{${r1}})^{2}-(\\\\sqrt{${r2}})^{2}=${r1}-${r2}=${ans}$이다.`,\n            svg: ''\n          };\n        }\n        const a = H.randInt(2, 5), r = H.pick([2, 3, 5, 6, 7]), b = H.randInt(1, 6);\n        const ans = a * a * r - b * b;\n        return {\n          stem: `곱셈 공식을 이용하여 식 $(${a}\\\\sqrt{${r}}+${b})(${a}\\\\sqrt{${r}}-${b})$의 값을 구하시오.`,\n          choices: [], answer: String(ans),\n          solution: `$(${a}\\\\sqrt{${r}})^{2}-${b}^{2}=${a * a * r}-${b * b}=${ans}$이다.`,\n          svg: ''\n        };\n      }\n      let expr, corr, dists, sol;\n      if (mode === 'sq') {\n        const r = H.pick([2, 3, 5, 6, 7]);\n        const a = H.randInt(1, 4), b = H.randNonZero(-5, 5);\n        const t1 = a === 1 ? `\\\\sqrt{${r}}` : `${a}\\\\sqrt{${r}}`;\n        expr = `(${t1}${b > 0 ? '+' + b : b})^{2}`;\n        const rat = a * a * r + b * b, irr = 2 * a * b;\n        corr = `$${P.fmtRadBin(rat, irr, r)}$`;\n        dists = [\n          `$${P.fmtRadBin(rat, -irr, r)}$`,\n          `$${P.fmtRadBin(rat, a * b, r)}$`,\n          `$${P.fmtRadBin(a * a * r - b * b, irr, r)}$`,\n          `$${P.fmtRadBin(rat + 2, irr, r)}$`,\n          `$${P.fmtRadBin(rat - 2, irr, r)}$`\n        ];\n        sol = `전개하면 $${a * a * r}${irr > 0 ? '+' : ''}${irr}\\\\sqrt{${r}}+${b * b}=${corr.slice(1, -1)}$이다.`;\n      } else if (mode === 'prodRad') {\n        const r = H.pick([2, 3, 5, 6, 7]);\n        const a = H.randInt(1, 4), b = H.randNonZero(-6, 6);\n        const c = H.randInt(1, 3), d = H.randNonZero(-6, 6);\n        let rat = a * c * r + b * d, irr = a * d + b * c;\n        if (irr === 0) { return F.radicalExpand(PT, H, { mode: 'sq' }); }\n        const t1 = a === 1 ? `\\\\sqrt{${r}}` : `${a}\\\\sqrt{${r}}`;\n        const t2 = c === 1 ? `\\\\sqrt{${r}}` : `${c}\\\\sqrt{${r}}`;\n        expr = `(${t1}${b > 0 ? '+' + b : b})(${t2}${d > 0 ? '+' + d : d})`;\n        corr = `$${P.fmtRadBin(rat, irr, r)}$`;\n        dists = [\n          `$${P.fmtRadBin(rat, -irr, r)}$`,\n          `$${P.fmtRadBin(a * c * r - b * d, irr, r)}$`,\n          `$${P.fmtRadBin(rat + 2, irr, r)}$`,\n          `$${P.fmtRadBin(rat, irr + 2, r)}$`,\n          `$${P.fmtRadBin(rat - 2, irr, r)}$`,\n          `$${P.fmtRadBin(rat, irr - 2, r)}$`,\n          `$${P.fmtRadBin(rat + 4, irr, r)}$`,\n          `$${P.fmtRadBin(rat, irr + 3, r)}$`\n        ];\n        sol = `전개하여 정리하면 $${corr.slice(1, -1)}$이다.`;\n      } else {\n        const r = H.pick([2, 3, 5, 6, 7]), a = H.randInt(1, 5);\n        const b = H.randInt(2, 5), c = H.randInt(1, 3), d = H.pick([2, 3, 5]);\n        expr = `(\\\\sqrt{${r}}+${a})^{2}-(${b}+${c === 1 ? '' : c}\\\\sqrt{${d}})(${b}-${c === 1 ? '' : c}\\\\sqrt{${d}})`;\n        const rat = (r + a * a) - (b * b - c * c * d);\n        const irr = 2 * a;\n        corr = `$${P.fmtRadBin(rat, irr, r)}$`;\n        dists = [\n          `$${P.fmtRadBin(rat, -irr, r)}$`,\n          `$${P.fmtRadBin(rat + 2 * c * c * d, irr, r)}$`,\n          `$${P.fmtRadBin((r + a * a) + (b * b - c * c * d), irr, r)}$`,\n          `$${P.fmtRadBin(rat + 2, irr, r)}$`,\n          `$${P.fmtRadBin(rat - 2, irr, r)}$`,\n          `$${P.fmtRadBin(rat + 4, irr, r)}$`\n        ];\n        sol = `$(${r + a * a}+${irr}\\\\sqrt{${r}})-(${b * b - c * c * d})=${corr.slice(1, -1)}$이다.`;\n      }\n      const mc = H.buildMC(corr, dists);\n      return { stem: `식 $${expr}$의 값을 고르시오.`, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n    },\n\n    // 17. 유리수가 될 조건 (단답)\n    rationalCond(PT, H, v) {\n      const mode = v.mode || 'prod';\n      const r = H.pick([2, 3, 5, 6, 7, 11]);\n      if (mode === 'linear') {\n        const aVal = H.randNonZero(-8, 8);\n        const k = H.randInt(1, 4), c = H.randNonZero(-9, 9);\n        const b = -k * aVal;\n        const stem = `식 $${c}+(${k === 1 ? '' : k}a${b > 0 ? '+' + b : b})\\\\sqrt{${r}}$의 값이 유리수가 되도록 하는 유리수 $a$의 값을 구하시오.`;\n        const sol = `$\\\\sqrt{${r}}$의 계수가 $0$이어야 하므로 $${k === 1 ? '' : k}a${b > 0 ? '+' + b : b}=0$에서 $a=${aVal}$이다.`;\n        return { stem, choices: [], answer: String(aVal), solution: sol, svg: '' };\n      }\n      if (mode === 'frac') {\n        const b = H.pick([1, -1, 2, -2]), c = H.randInt(1, 6);\n        const aVal = b * c;\n        const num = b === 1 ? `a+\\\\sqrt{${r}}` : (b === -1 ? `a-\\\\sqrt{${r}}` : `a${b > 0 ? '+' + b : b}\\\\sqrt{${r}}`);\n        const stem = `식 $\\\\dfrac{${num}}{${c}+\\\\sqrt{${r}}}$의 값이 유리수가 되도록 하는 유리수 $a$의 값을 구하시오.`;\n        const sol = `분모를 유리화했을 때 $\\\\sqrt{${r}}$의 계수는 $${b}\\\\times ${c}-a=0$이어야 하므로 $a=${aVal}$이다.`;\n        return { stem, choices: [], answer: String(aVal), solution: sol, svg: '' };\n      }\n      if (mode === 'sqDiff') {\n        const k = H.randInt(2, 8), m = H.randInt(3, 9);\n        const stem = `식 $(\\\\sqrt{${r}}-${k})^{2}-a(${m}-2\\\\sqrt{${r}})$의 값이 유리수가 되도록 하는 유리수 $a$의 값을 구하시오.`;\n        const sol = `전개하면 $(${r + k * k}-${m}a)+(-${2 * k}+2a)\\\\sqrt{${r}}$이므로 $-${2 * k}+2a=0$에서 $a=${k}$이다.`;\n        return { stem, choices: [], answer: String(k), solution: sol, svg: '' };\n      }\n      const aVal = H.randNonZero(-7, 7);\n      const q = H.randInt(2, 5);\n      const p = aVal * q;\n      const stem = `식 $(${p}+a\\\\sqrt{${r}})(${q}-\\\\sqrt{${r}})$의 값이 유리수가 되도록 하는 유리수 $a$의 값을 구하시오.`;\n      const sol = `전개했을 때 $\\\\sqrt{${r}}$의 계수는 $${q}a-(${p})=0$이어야 하므로 $a=${aVal}$이다.`;\n      return { stem, choices: [], answer: String(aVal), solution: sol, svg: '' };\n    },\n\n    // 18. 곱셈 공식의 변형 (단답)\n    formulaTransform(PT, H, v) {\n      const mode = v.mode || 'sumProdToSq';\n      if (mode === 'sumProdToSq') {\n        const s = H.randNonZero(-10, 10);\n        let p = H.randNonZero(-12, 12);\n        while (s * s - 4 * p < 0) p = H.randNonZero(-12, 12);\n        const askDiff = v.ask === 'diffSq';\n        const ans = askDiff ? s * s - 4 * p : s * s - 2 * p;\n        const target = askDiff ? '(x-y)^{2}' : 'x^{2}+y^{2}';\n        const stem = `$x+y=${s}$, $xy=${p}$일 때, $${target}$의 값을 구하시오.`;\n        const sol = askDiff\n          ? `$(x-y)^{2}=(x+y)^{2}-4xy=${s * s}-4(${p})=${ans}$이다.`\n          : `$x^{2}+y^{2}=(x+y)^{2}-2xy=${s * s}-2(${p})=${ans}$이다.`;\n        return { stem, choices: [], answer: String(ans), solution: sol, svg: '' };\n      }\n      if (mode === 'diffProdToSq') {\n        const d = H.randNonZero(-10, 10);\n        let p = H.randNonZero(-12, 12);\n        while (d * d + 4 * p < 0) p = H.randNonZero(-12, 12);\n        const askSum = v.ask === 'sumSq';\n        const ans = askSum ? d * d + 4 * p : d * d + 2 * p;\n        const target = askSum ? '(x+y)^{2}' : 'x^{2}+y^{2}';\n        const stem = `$x-y=${d}$, $xy=${p}$일 때, $${target}$의 값을 구하시오.`;\n        const sol = askSum\n          ? `$(x+y)^{2}=(x-y)^{2}+4xy=${d * d}+4(${p})=${ans}$이다.`\n          : `$x^{2}+y^{2}=(x-y)^{2}+2xy=${d * d}+2(${p})=${ans}$이다.`;\n        return { stem, choices: [], answer: String(ans), solution: sol, svg: '' };\n      }\n      if (mode === 'recip') {\n        const k = H.randInt(3, 12);\n        const sub = v.sub || 'sumToSq';\n        if (sub === 'sumToSq') {\n          const ans = k * k - 2;\n          return {\n            stem: `$x+\\\\dfrac{1}{x}=${k}$일 때, $x^{2}+\\\\dfrac{1}{x^{2}}$의 값을 구하시오.`,\n            choices: [], answer: String(ans),\n            solution: `$x^{2}+\\\\dfrac{1}{x^{2}}=\\\\left(x+\\\\dfrac{1}{x}\\\\right)^{2}-2=${k * k}-2=${ans}$이다.`,\n            svg: ''\n          };\n        }\n        if (sub === 'diffToSq') {\n          const ans = k * k + 2;\n          return {\n            stem: `$x-\\\\dfrac{1}{x}=${k}$일 때, $x^{2}+\\\\dfrac{1}{x^{2}}$의 값을 구하시오.`,\n            choices: [], answer: String(ans),\n            solution: `$x^{2}+\\\\dfrac{1}{x^{2}}=\\\\left(x-\\\\dfrac{1}{x}\\\\right)^{2}+2=${k * k}+2=${ans}$이다.`,\n            svg: ''\n          };\n        }\n        if (sub === 'sqToSumSq') {\n          const m = H.randInt(3, 25);\n          const ans = m + 2;\n          return {\n            stem: `$x^{2}+\\\\dfrac{1}{x^{2}}=${m}$일 때, $\\\\left(x+\\\\dfrac{1}{x}\\\\right)^{2}$의 값을 구하시오.`,\n            choices: [], answer: String(ans),\n            solution: `$\\\\left(x+\\\\dfrac{1}{x}\\\\right)^{2}=x^{2}+\\\\dfrac{1}{x^{2}}+2=${m}+2=${ans}$이다.`,\n            svg: ''\n          };\n        }\n        const r = H.pick([5, 6, 7, 10, 11, 13, 14, 15]);\n        const ans = r - 4;\n        return {\n          stem: `$x+\\\\dfrac{1}{x}=\\\\sqrt{${r}}$일 때, $\\\\left(x-\\\\dfrac{1}{x}\\\\right)^{2}$의 값을 구하시오.`,\n          choices: [], answer: String(ans),\n          solution: `$\\\\left(x-\\\\dfrac{1}{x}\\\\right)^{2}=\\\\left(x+\\\\dfrac{1}{x}\\\\right)^{2}-4=${r}-4=${ans}$이다.`,\n          svg: ''\n        };\n      }\n      if (mode === 'findProd') {\n        const useDiff = H.randInt(0, 1) === 1;\n        const a = H.randNonZero(-6, 6), b = H.randNonZero(-6, 6);\n        const s = useDiff ? a - b : a + b;\n        const sq = a * a + b * b;\n        const ans = a * b;\n        const cond = useDiff ? `a-b=${s}` : `x+y=${s}`;\n        const cond2 = useDiff ? `a^{2}+b^{2}=${sq}` : `x^{2}+y^{2}=${sq}`;\n        const ask = useDiff ? 'ab' : 'xy';\n        return {\n          stem: `$${cond}$, $${cond2}$일 때, $${ask}$의 값을 구하시오.`,\n          choices: [], answer: String(ans),\n          solution: useDiff\n            ? `$2ab=(a^{2}+b^{2})-(a-b)^{2}=${sq}-${s * s}=${2 * ans}$이므로 $ab=${ans}$이다.`\n            : `$2xy=(x+y)^{2}-(x^{2}+y^{2})=${s * s}-${sq}=${2 * ans}$이므로 $xy=${ans}$이다.`,\n          svg: ''\n        };\n      }\n      if (mode === 'radSumProd') {\n        const r = H.pick([6, 7, 10, 11, 13, 14, 15]);\n        const p = H.randInt(1, Math.floor(r / 4));\n        const ans = r - 2 * p;\n        return {\n          stem: `$x+y=\\\\sqrt{${r}}$, $xy=${p}$일 때, $x^{2}+y^{2}$의 값을 구하시오.`,\n          choices: [], answer: String(ans),\n          solution: `$x^{2}+y^{2}=(x+y)^{2}-2xy=${r}-${2 * p}=${ans}$이다.`,\n          svg: ''\n        };\n      }\n      let p = H.pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n      let k = H.randNonZero(-4, 4);\n      let s = p * k;\n      let useDiff = H.randInt(0, 1) === 1;\n      let tries = 0;\n      while ((useDiff ? s * s + 4 * p < 0 : s * s - 4 * p < 0) && tries++ < 50) { p = H.pick([-4, -3, -2, -1, 1, 2, 3, 4]); k = H.randNonZero(-4, 4); s = p * k; useDiff = H.randInt(0, 1) === 1; }\n      const ans = useDiff ? (s * s) / p + 2 : (s * s) / p - 2;\n      const cond = useDiff ? `x-y=${s}` : `x+y=${s}`;\n      return {\n        stem: `$${cond}$, $xy=${p}$일 때, $\\\\dfrac{y}{x}+\\\\dfrac{x}{y}$의 값을 구하시오.`,\n        choices: [], answer: String(ans),\n        solution: `$\\\\dfrac{x^{2}+y^{2}}{xy}=\\\\dfrac{${s * s}${useDiff ? '+' : '-'}${2 * Math.abs(p) * (p < 0 ? -1 : 1)}}{${p}}=${ans}$이다.`,\n        svg: ''\n      };\n    },\n\n    // 19. 무리수 대입 이차식의 값 (x = a ± b√r 또는 1/(a ± b√r))\n    radEvalPoly(PT, H, v) {\n      const useMC = !!v.mc;\n      const useFrac = !!v.frac;\n      const P = _P31;\n      if (useMC) {\n        const pairs = [[2, 1], [5, 2], [10, 3], [17, 4], [26, 5]];\n        const [r, a] = H.pick(pairs);\n        const p = H.randNonZero(-4, 4), q = H.randNonZero(-5, 5);\n        const rat = (r + a * a) - p * a + q;\n        const irr = -2 * a + p;\n        const poly = P.fmtPoly([[1, 'x^{2}'], [p, 'x'], [q, '']], H);\n        const corr = `$${P.fmtRadBin(rat, irr, r)}$`;\n        const dists = [\n          `$${P.fmtRadBin(rat, -irr, r)}$`,\n          `$${P.fmtRadBin(rat + 2, irr, r)}$`,\n          `$${P.fmtRadBin(rat - 2, irr, r)}$`,\n          `$${P.fmtRadBin(rat, irr + 2, r)}$`,\n          `$${P.fmtRadBin(rat, irr - 2, r)}$`,\n          `$${P.fmtRadBin(rat + 4, irr, r)}$`\n        ];\n        const mc = H.buildMC(corr, dists);\n        return {\n          stem: `$x=\\\\dfrac{1}{\\\\sqrt{${r}}+${a}}$일 때, $${poly}$의 값을 고르시오.`,\n          choices: mc.choices, answer: mc.answer,\n          solution: `$x=\\\\sqrt{${r}}-${a}$이므로 대입하여 정리하면 $${corr.slice(1, -1)}$이다.`,\n          svg: ''\n        };\n      }\n      let a, b, r, xStr;\n      if (useFrac) {\n        const cands = [[2, 1, 3, 1], [3, 2, 2, 1], [2, 1, 5, -1], [3, 1, 10, -1], [4, 1, 15, 1], [5, 2, 6, 1]];\n        const [aa, bb, rr, d] = H.pick(cands);\n        const bStr = bb === 1 ? `\\\\sqrt{${rr}}` : `${bb}\\\\sqrt{${rr}}`;\n        xStr = `\\\\dfrac{1}{${aa}-${bStr}}`;\n        a = d > 0 ? aa : -aa;\n        b = d > 0 ? bb : -bb;\n        r = rr;\n      } else {\n        a = H.randNonZero(-5, 5);\n        b = H.pick([1, -1, 2, -2]);\n        r = H.pick([2, 3, 5, 6, 7]);\n        xStr = P.fmtRadBin(a, b, r);\n      }\n      const c = H.randInt(-10, 12);\n      const ans = b * b * r - a * a + c;\n      const poly = P.fmtPoly([[1, 'x^{2}'], [-2 * a, 'x'], [c, '']], H);\n      return {\n        stem: `$x=${xStr}$일 때, $${poly}$의 값을 구하시오.`,\n        choices: [], answer: String(ans),\n        solution: `$(x${-a > 0 ? '+' + (-a) : -a})^{2}=${b * b * r}$이므로 $x^{2}${-2 * a > 0 ? '+' : ''}${-2 * a}x=${b * b * r - a * a}$이고, 구하는 값은 $${ans}$이다.`,\n        svg: ''\n      };\n    },\n\n    // 20. 켤레 무리수 / 두 무리수 x, y의 식의 값\n    conjugatePairEval(PT, H, v) {\n      const mode = v.mode || 'conjBasic';\n      const P = _P31;\n      if (mode === 'twoRadMC') {\n        const pairs = [[2, 5], [2, 7], [3, 5], [3, 7], [3, 10], [5, 7], [6, 11], [5, 11]];\n        const [r1, r2] = H.pick(pairs);\n        const sub = v.sub || 'xy';\n        let expr, corr, dists, sol;\n        if (sub === 'diff') {\n          expr = 'x(y+1)-y(x+1)';\n          corr = `$${P.fmtTwoRad(1, r1, -1, r2)}$`;\n          dists = [`$${P.fmtTwoRad(1, r1, 1, r2)}$`, `$${P.fmtTwoRad(-1, r1, 1, r2)}$`, `$${P.fmtTwoRad(2, r1, -1, r2)}$`, `$${r1 - r2}$`, `$${r2 - r1}$`];\n          sol = `전개하면 $x-y=${corr.slice(1, -1)}$이다.`;\n        } else {\n          expr = '(x+y)^{2}-(x-y)^{2}';\n          corr = `$${P.fmtRadBin(0, 4, r1 * r2)}$`;\n          dists = [`$${P.fmtRadBin(0, 2, r1 * r2)}$`, `$${P.fmtRadBin(0, -4, r1 * r2)}$`, `$${2 * (r1 + r2)}$`, `$${4 * r1 * r2}$`, `$${P.fmtRadBin(0, 8, r1 * r2)}$`];\n          sol = `전개하면 $4xy=${corr.slice(1, -1)}$이다.`;\n        }\n        const mc = H.buildMC(corr, dists);\n        return { stem: `$x=\\\\sqrt{${r1}}$, $y=\\\\sqrt{${r2}}$일 때, $${expr}$의 값을 고르시오.`, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n      }\n      if (mode === 'twoRadInt') {\n        const pairs = [[2, 5], [2, 7], [3, 5], [3, 7], [3, 11], [5, 7], [6, 11], [7, 13]];\n        const [r1, r2] = H.pick(pairs);\n        const sub = v.sub || 'diffSq';\n        if (sub === 'prod4') {\n          const ans = (r1 - 1) * (r2 - 1);\n          return {\n            stem: `$x=\\\\sqrt{${r1}}$, $y=\\\\sqrt{${r2}}$일 때, $(x+1)(y+1)(x-1)(y-1)$의 값을 구하시오.`,\n            choices: [], answer: String(ans),\n            solution: `$(x^{2}-1)(y^{2}-1)=(${r1}-1)(${r2}-1)=${ans}$이다.`,\n            svg: ''\n          };\n        }\n        const k = H.randInt(1, 3);\n        const ans = k * k * r1 - r2;\n        const kx = k === 1 ? 'x' : `${k}x`;\n        return {\n          stem: `$x=\\\\sqrt{${r1}}$, $y=\\\\sqrt{${r2}}$일 때, $(${kx}+y)(${kx}-y)$의 값을 구하시오.`,\n          choices: [], answer: String(ans),\n          solution: `$${k * k === 1 ? '' : k * k}x^{2}-y^{2}=${k * k * r1}-${r2}=${ans}$이다.`,\n          svg: ''\n        };\n      }\n      const cands = [[2, 3], [2, 5], [3, 5], [3, 7], [3, 10], [4, 7], [4, 11], [4, 15], [5, 11], [5, 13]];\n      const [a, r] = H.pick(cands);\n      const s = 2 * a, p = a * a - r;\n      const ask = v.ask || 'sqSum';\n      const useFrac = !!v.frac && Math.abs(p) === 1;\n      const xStr = useFrac ? `\\\\dfrac{1}{${a}-\\\\sqrt{${r}}}` : `${a}+\\\\sqrt{${r}}`;\n      const yStr = useFrac ? `\\\\dfrac{1}{${a}+\\\\sqrt{${r}}}` : `${a}-\\\\sqrt{${r}}`;\n      const S = useFrac ? (p > 0 ? s : -s) : s;\n      const Pval = useFrac ? (p > 0 ? 1 : -1) : p;\n      let target, ans, sol;\n      if (ask === 'sum') {\n        target = 'x+y'; ans = S;\n        sol = `$x+y=${S}$이다.`;\n      } else if (ask === 'prod') {\n        target = 'xy'; ans = Pval;\n        sol = `$xy=${Pval}$이다.`;\n      } else if (ask === 'sqSum') {\n        target = 'x^{2}+y^{2}'; ans = S * S - 2 * Pval;\n        sol = `$x+y=${S}$, $xy=${Pval}$이므로 $x^{2}+y^{2}=${S}^{2}-2(${Pval})=${ans}$이다.`;\n      } else if (ask === 'sqSumPlus') {\n        const k = H.pick([1, 2, 3, -1]);\n        target = k === 1 ? 'x^{2}+xy+y^{2}' : (k === -1 ? 'x^{2}-xy+y^{2}' : `x^{2}+${k}xy+y^{2}`);\n        ans = S * S - 2 * Pval + k * Pval;\n        sol = `$x+y=${S}$, $xy=${Pval}$이므로 구하는 값은 $${ans}$이다.`;\n      } else {\n        const cands1 = [[2, 3], [2, 5], [3, 10], [4, 15], [5, 26], [6, 35]];\n        const [a1, r1] = H.pick(cands1);\n        const s1 = 2 * a1, p1 = a1 * a1 - r1;\n        const ans1 = (s1 * s1 - 2 * p1) / p1;\n        return {\n          stem: `$x=${a1}+\\\\sqrt{${r1}}$, $y=${a1}-\\\\sqrt{${r1}}$일 때, $\\\\dfrac{y}{x}+\\\\dfrac{x}{y}$의 값을 구하시오.`,\n          choices: [], answer: String(ans1),\n          solution: `$x+y=${s1}$, $xy=${p1}$이므로 $\\\\dfrac{x^{2}+y^{2}}{xy}=\\\\dfrac{${s1 * s1 - 2 * p1}}{${p1}}=${ans1}$이다.`,\n          svg: ''\n        };\n      }\n      return {\n        stem: `$x=${xStr}$, $y=${yStr}$일 때, $${target}$의 값을 구하시오.`,\n        choices: [], answer: String(ans), solution: sol, svg: ''\n      };\n    }\n  };\n})();"+'\n}')(S,S);
const FN={};
FN["y91030001"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandGeneral\"](PT, H, {\"mode\":\"bi4\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030002"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandGeneral\"](PT, H, {\"mode\":\"biConst\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030003"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandGeneral\"](PT, H, {\"mode\":\"bi2x3\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030004"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandSquare\"](PT, H, {\"mode\":\"x\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030005"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandSquare\"](PT, H, {\"mode\":\"xy\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030006"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandSquare\"](PT, H, {\"mode\":\"fracXY\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030007"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandSquare\"](PT, H, {\"mode\":\"fracX\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030008"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandDiffSq\"](PT, H, {\"mode\":\"basic\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030009"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandDiffSq\"](PT, H, {\"mode\":\"xy\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030010"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandDiffSq\"](PT, H, {\"mode\":\"swap\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030011"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandDiffSq\"](PT, H, {\"mode\":\"swapXY\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030012"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandDiffSq\"](PT, H, {\"mode\":\"pow2\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030013"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandDiffSq\"](PT, H, {\"mode\":\"frac\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030014"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandDiffSq\"](PT, H, {\"mode\":\"fracXY\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030015"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandDiffSq\"](PT, H, {\"mode\":\"chain\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030016"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandQuadMonic\"](PT, H, {\"mode\":\"x\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030017"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandQuadMonic\"](PT, H, {\"mode\":\"xy\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030018"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandQuadMonic\"](PT, H, {\"mode\":\"fracX\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030019"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandQuadMonic\"](PT, H, {\"mode\":\"fracXY\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030020"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandQuadGen\"](PT, H, {\"mode\":\"x\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030021"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandQuadGen\"](PT, H, {\"mode\":\"neg\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030022"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandQuadGen\"](PT, H, {\"mode\":\"xy\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030023"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandQuadGen\"](PT, H, {\"mode\":\"negXY\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030024"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandQuadGen\"](PT, H, {\"mode\":\"fracXY\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030025"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandComplex\"](PT, H, {\"mode\":\"kSq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030026"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandComplex\"](PT, H, {\"mode\":\"subPair\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030027"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandComplex\"](PT, H, {\"mode\":\"mixGen\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030028"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandComplex\"](PT, H, {\"mode\":\"diffSq2\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030029"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"expandComplex\"](PT, H, {\"mode\":\"triSq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030030"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"coeffSolve\"](PT, H, {\"mode\":\"natConst\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030031"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"coeffSolve\"](PT, H, {\"mode\":\"findA\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030032"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"coeffSolve\"](PT, H, {\"mode\":\"xyCoeff\",\"ask\":\"xy\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030033"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"coeffSolve\"](PT, H, {\"mode\":\"xyCoeff\",\"ask\":\"sum\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030034"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"coeffSolve\"](PT, H, {\"mode\":\"xyCoeff\",\"ask\":\"x2y2\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030035"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"coeffSolve\"](PT, H, {\"mode\":\"sumABC\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030036"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"misreadExpand\"](PT, H, {\"askMode\":0});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030037"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"misreadExpand\"](PT, H, {\"askMode\":1});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030038"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"misreadExpand\"](PT, H, {\"askMode\":2});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030039"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"misreadExpand\"](PT, H, {\"askMode\":3});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030040"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"figCuboid\"](PT, H, {\"mode\":\"surface\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030041"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"figCuboid\"](PT, H, {\"mode\":\"volume\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030042"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"figRectArea\"](PT, H, {\"mode\":\"ab\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030043"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"figRectArea\"](PT, H, {\"mode\":\"linAB\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030044"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"figRectArea\"](PT, H, {\"mode\":\"fracSq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030045"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"figSquareMod\"](PT, H, {\"mode\":\"figAB\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030046"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"figSquareMod\"](PT, H, {\"mode\":\"figX\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030047"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"figSquareMod\"](PT, H, {\"mode\":\"areaInc\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030048"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"figSquareMod\"](PT, H, {\"mode\":\"findAB\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030049"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"figGardenPath\"](PT, H, {\"mode\":\"rectPaths\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030050"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"figGardenPath\"](PT, H, {\"mode\":\"squarePaths\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030051"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"figPaperFold\"](PT, H, {\"ask\":\"width\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030052"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"figPaperFold\"](PT, H, {\"ask\":\"height\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030053"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"figPaperFold\"](PT, H, {\"ask\":\"area\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030054"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"numCalcFormula\"](PT, H, {\"mode\":\"sqDec\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030055"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"rationalizeDenom\"](PT, H, {\"mode\":\"kOverSum\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030056"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"rationalizeDenom\"](PT, H, {\"mode\":\"linOverLin\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030057"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"rationalizeDenom\"](PT, H, {\"mode\":\"kOverRadDiff\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030058"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"rationalizeDenom\"](PT, H, {\"mode\":\"radOverLin\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030059"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"radicalExpand\"](PT, H, {\"mode\":\"sq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030060"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"radicalExpand\"](PT, H, {\"mode\":\"diffSqInt\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030061"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"radicalExpand\"](PT, H, {\"mode\":\"prodRad\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030062"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"radicalExpand\"](PT, H, {\"mode\":\"combo\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030063"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"rationalCond\"](PT, H, {\"mode\":\"linear\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030064"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"rationalCond\"](PT, H, {\"mode\":\"frac\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030065"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"rationalCond\"](PT, H, {\"mode\":\"prod\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030066"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"rationalCond\"](PT, H, {\"mode\":\"sqDiff\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030067"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"formulaTransform\"](PT, H, {\"mode\":\"sumProdToSq\",\"ask\":\"sq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030068"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"formulaTransform\"](PT, H, {\"mode\":\"diffProdToSq\",\"ask\":\"diffSq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030069"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"formulaTransform\"](PT, H, {\"mode\":\"diffProdToSq\",\"ask\":\"sq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030070"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"formulaTransform\"](PT, H, {\"mode\":\"diffProdToSq\",\"ask\":\"sumSq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030071"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"formulaTransform\"](PT, H, {\"mode\":\"recip\",\"sub\":\"sumToSq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030072"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"formulaTransform\"](PT, H, {\"mode\":\"recip\",\"sub\":\"diffToSq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030073"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"formulaTransform\"](PT, H, {\"mode\":\"recip\",\"sub\":\"sqToSumSq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030074"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"formulaTransform\"](PT, H, {\"mode\":\"findProd\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030075"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"formulaTransform\"](PT, H, {\"mode\":\"fracSum\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030076"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"radEvalPoly\"](PT, H, {\"mc\":false,\"frac\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030077"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"radEvalPoly\"](PT, H, {\"mc\":false,\"frac\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030078"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"radEvalPoly\"](PT, H, {\"mc\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030079"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"formulaTransform\"](PT, H, {\"mode\":\"radSumProd\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030080"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"formulaTransform\"](PT, H, {\"mode\":\"recip\",\"sub\":\"radRecip\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030081"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"conjugatePairEval\"](PT, H, {\"mode\":\"conjBasic\",\"ask\":\"sum\",\"frac\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030082"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"conjugatePairEval\"](PT, H, {\"mode\":\"conjBasic\",\"ask\":\"prod\",\"frac\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030083"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"conjugatePairEval\"](PT, H, {\"mode\":\"conjBasic\",\"ask\":\"sqSum\",\"frac\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030084"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"conjugatePairEval\"](PT, H, {\"mode\":\"conjBasic\",\"ask\":\"fracSum\",\"frac\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030085"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"conjugatePairEval\"](PT, H, {\"mode\":\"conjBasic\",\"ask\":\"sum\",\"frac\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030086"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"conjugatePairEval\"](PT, H, {\"mode\":\"conjBasic\",\"ask\":\"prod\",\"frac\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030087"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"conjugatePairEval\"](PT, H, {\"mode\":\"conjBasic\",\"ask\":\"sqSum\",\"frac\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030088"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"conjugatePairEval\"](PT, H, {\"mode\":\"conjBasic\",\"ask\":\"fracSum\",\"frac\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030089"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"conjugatePairEval\"](PT, H, {\"mode\":\"conjBasic\",\"ask\":\"sqSumPlus\",\"frac\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030090"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"conjugatePairEval\"](PT, H, {\"mode\":\"twoRadInt\",\"sub\":\"diffSq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030091"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"conjugatePairEval\"](PT, H, {\"mode\":\"twoRadMC\",\"sub\":\"diff\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030092"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"conjugatePairEval\"](PT, H, {\"mode\":\"twoRadInt\",\"sub\":\"prod4\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
const T=Object.keys(FN).map(id=>({id}));const NUM='①②③④⑤';
REGISTER({unit:"m3_expand",types:T,make(t,seed){S.H.setSeed(seed);const q=FN[t]();
 const r={question:String(q.stem||q.question||'').replace(/\$\$/g,'$'),solution:String(q.solution||'').replace(/\$\$/g,'$'),answer:q.answer};
 const fig=q.figure||q.svg;if(fig)r.figure=fig;
 if(q.choices&&q.choices.length){r.choices=q.choices;const a=String(q.answer).split(',').map(x=>NUM.indexOf(x.trim())+1);r.answer=a.length===1?a[0]:String(q.answer);}
 else if(/^-?\d+(\.\d+)?$/.test(String(q.answer)))r.answer=Number(q.answer);
 return r;}});})();
(function(){const S={};new Function('S','globalThis','with(S){'+"(function(root) {\n  'use strict';\n\n  // ===== Seeded PRNG (Mulberry32) =====\n  let _state = 123456789;\n  function setSeed(s) {\n    _state = (Number(s) >>> 0) || 1;\n  }\n  function rand() {\n    let t = (_state += 0x6D2B79F5);\n    t = Math.imul(t ^ (t >>> 15), t | 1);\n    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);\n    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;\n  }\n  function randInt(min, max) {\n    min = Math.ceil(min); max = Math.floor(max);\n    if (max < min) { const t = min; min = max; max = t; }\n    return Math.floor(rand() * (max - min + 1)) + min;\n  }\n  function pick(arr) {\n    return arr[Math.floor(rand() * arr.length)];\n  }\n  function shuffle(arr) {\n    const a = arr.slice();\n    for (let i = a.length - 1; i > 0; i--) {\n      const j = Math.floor(rand() * (i + 1));\n      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;\n    }\n    return a;\n  }\n  function sample(arr, k) {\n    return shuffle(arr).slice(0, k);\n  }\n  function randNonZero(min, max) {\n    let v = 0;\n    for (let i = 0; i < 50; i++) {\n      v = randInt(min, max);\n      if (v !== 0) return v;\n    }\n    return 1;\n  }\n\n  // ===== Number Theory & Rational Math =====\n  function gcd(a, b) {\n    a = Math.abs(Math.trunc(a)); b = Math.abs(Math.trunc(b));\n    while (b) { const t = a % b; a = b; b = t; }\n    return a || 1;\n  }\n  function lcm(a, b) {\n    a = Math.abs(Math.trunc(a)); b = Math.abs(Math.trunc(b));\n    if (!a || !b) return 0;\n    return (a / gcd(a, b)) * b;\n  }\n  function gcdArr(arr) { return arr.reduce((acc, x) => gcd(acc, x)); }\n  function lcmArr(arr) { return arr.reduce((acc, x) => lcm(acc, x)); }\n  function isPrime(n) {\n    n = Math.trunc(n);\n    if (n < 2) return false;\n    if (n === 2 || n === 3) return true;\n    if (n % 2 === 0 || n % 3 === 0) return false;\n    for (let i = 5; i * i <= n; i += 6) {\n      if (n % i === 0 || n % (i + 2) === 0) return false;\n    }\n    return true;\n  }\n  function primeFactors(n) {\n    n = Math.abs(Math.trunc(n));\n    const map = {};\n    let d = 2;\n    while (d * d <= n) {\n      while (n % d === 0) { map[d] = (map[d] || 0) + 1; n = Math.trunc(n / d); }\n      d += (d === 2 ? 1 : 2);\n    }\n    if (n > 1) map[n] = (map[n] || 0) + 1;\n    return map; // { prime: exp }\n  }\n  function fmtPrimeFactors(map) {\n    const keys = Object.keys(map).map(Number).sort((a, b) => a - b);\n    return keys.map(p => map[p] === 1 ? `${p}` : `${p}^{${map[p]}}`).join('\\\\times ');\n  }\n  function divisorCount(n) {\n    const pf = primeFactors(n);\n    return Object.values(pf).reduce((acc, e) => acc * (e + 1), 1);\n  }\n  function divisors(n) {\n    n = Math.abs(Math.trunc(n));\n    const res = [];\n    for (let i = 1; i * i <= n; i++) {\n      if (n % i === 0) { res.push(i); if (i * i !== n) res.push(n / i); }\n    }\n    return res.sort((a, b) => a - b);\n  }\n\n  // Rational fraction helpers: { n, d } with d > 0\n  function frac(n, d = 1) {\n    if (d === 0) throw new Error('Zero denominator');\n    if (d < 0) { n = -n; d = -d; }\n    if (n === 0) return { n: 0, d: 1 };\n    const g = gcd(n, d);\n    return { n: n / g, d: d / g };\n  }\n  function fAdd(a, b) { return frac(a.n * b.d + b.n * a.d, a.d * b.d); }\n  function fSub(a, b) { return frac(a.n * b.d - b.n * a.d, a.d * b.d); }\n  function fMul(a, b) { return frac(a.n * b.n, a.d * b.d); }\n  function fDiv(a, b) { return frac(a.n * b.d, a.d * b.n); }\n  function fNeg(a) { return { n: -a.n, d: a.d }; }\n  function fAbs(a) { return { n: Math.abs(a.n), d: a.d }; }\n  function fInv(a) { return frac(a.d, a.n); }\n  function fEq(a, b) { return a.n === b.n && a.d === b.d; }\n  function fCmp(a, b) { return a.n * b.d - b.n * a.d; }\n  function fmtFrac(f, forceSign = false) {\n    const r = frac(f.n, f.d);\n    const sign = r.n < 0 ? '-' : (forceSign && r.n > 0 ? '+' : '');\n    const an = Math.abs(r.n);\n    if (r.d === 1) return `${sign}${an}`;\n    return `${sign}\\\\dfrac{${an}}{${r.d}}`;\n  }\n  function fmtSignedNum(x) {\n    return x > 0 ? `+${x}` : `${x}`;\n  }\n  function fmtParenNum(x) {\n    return x < 0 ? `(${x})` : `(+${x})`;\n  }\n  function fmtParenFrac(f, showPlus = true) {\n    const r = frac(f.n, f.d);\n    if (r.n < 0) return `(${fmtFrac(r, false)})`;\n    return `(${showPlus ? '+' : ''}${fmtFrac(r, false)})`;\n  }\n  function fmtLinear(a, b, v = 'x') {\n    let s = '';\n    if (a !== 0) {\n      if (a === 1) s += v;\n      else if (a === -1) s += `-${v}`;\n      else s += `${a}${v}`;\n    }\n    if (b !== 0) {\n      if (s === '') s += `${b}`;\n      else s += (b > 0 ? `+${b}` : `${b}`);\n    }\n    return s || '0';\n  }\n  function fmtFracLinear(fa, fb, v = 'x') {\n    const a = frac(fa.n, fa.d), b = frac(fb.n, fb.d);\n    let s = '';\n    if (a.n !== 0) {\n      if (a.n === 1 && a.d === 1) s += v;\n      else if (a.n === -1 && a.d === 1) s += `-${v}`;\n      else s += `${fmtFrac(a)}${v}`;\n    }\n    if (b.n !== 0) {\n      if (s === '') s += fmtFrac(b);\n      else s += (b.n > 0 ? `+${fmtFrac(b)}` : fmtFrac(b));\n    }\n    return s || '0';\n  }\n\n  // ===== Korean Postposition (조사) =====\n  function hasBatchim(str) {\n    const s = String(str).replace(/[\\s\\$\\\\\\{\\}\\(\\)\\[\\]\\.,]/g, '');\n    const ch = s[s.length - 1];\n    if (!ch) return false;\n    const code = ch.charCodeAt(0);\n    if (code >= 0xAC00 && code <= 0xD7A3) return (code - 0xAC00) % 28 !== 0;\n    if ('013678'.includes(ch)) return true; // 영,일,삼,육,칠,팔\n    if ('2459'.includes(ch)) return false; // 이,사,오,구\n    if ('lmnrLMNR'.includes(ch)) return true;\n    return false;\n  }\n  function josa(word, pair) {\n    const [withB, withoutB] = pair.split('/');\n    return hasBatchim(word) ? withB : withoutB;\n  }\n\n  // ===== 5-Choice Auto-Gradable Builder =====\n  function mcEquivalent(a, b) {\n    const parse = (s) => {\n      let t = String(s).replace(/\\$/g, '').replace(/\\\\(?:left|right|,|;|!|quad)/g, '').replace(/\\\\cdot/g, '*').replace(/\\\\times/g, '*').replace(/\\\\pm/g, 'PM');\n      for (let n = 0; n < 12; n++) { const u = t.replace(/\\\\(?:dfrac|frac)\\{([^{}]+)\\}\\{([^{}]+)\\}/g, '(($1)/($2))').replace(/\\\\sqrt\\{([^{}]+)\\}/g, 'S($1)'); if (u === t) break; t = u; }\n      t = t.replace(/\\^\\{([^{}]+)\\}/g, '**($1)').replace(/\\^([0-9]+)/g, '**$1').replace(/[{}]/g, '').replace(/\\s+/g, '');\n      t = t.replace(/(\\d|[xyab])(?=[xyabS(])/g, '$1*').replace(/\\)(?=[xyabS\\d(])/g, ')*').replace(/([xyabS])(?=\\d)/g, '$1*');\n      const pm = t.includes('PM'), expr = t.replace(/PM/g, '');\n      if (!/^[0-9xyabS()+*/.\\-]+$/i.test(expr)) return null;\n      try { const f = new Function('x','y','a','b','S','return (' + expr + ')'); const vals = [[2,3,5,7],[-2,3,7,5],[5,-3,2,11],[3,7,-2,5]]; return {pm, vals: vals.map(v => [f(...v,Math.sqrt), pm ? f(...v,Math.sqrt) : null])}; } catch { return null; }\n    };\n    const x = parse(a), y = parse(b);\n    if (!x || !y || x.pm !== y.pm) return String(a).trim() === String(b).trim();\n    return x.vals.every((v,i) => Math.abs(v[0]-y.vals[i][0]) < 1e-8*Math.max(1,Math.abs(v[0])) && (!x.pm || Math.abs(v[1]-y.vals[i][1]) < 1e-8*Math.max(1,Math.abs(v[1]))));\n  }\n  function buildMC(correctStr, distractors) {\n    const correct = String(correctStr).trim();\n    const pool = [correct];\n    for (const d of distractors) {\n      const s = String(d).trim();\n      if (s && !pool.some(x => mcEquivalent(s, x))) pool.push(s);\n      if (pool.length === 5) break;\n    }\n    const perturb = (s, step) => {\n      const matches = [...s.matchAll(/-?\\d+(?:\\.\\d+)?/g)];\n      for (let i = matches.length - 1; i >= 0; i--) {\n        const m = matches[i]; if (s[m.index - 1] === '^') continue;\n        const n = Number(m[0]) + step; if (!Number.isFinite(n)) continue;\n        const candidate = s.slice(0, m.index) + String(n) + s.slice(m.index + m[0].length);\n        if (!pool.some(x => mcEquivalent(candidate, x))) return candidate;\n      }\n      return null;\n    };\n    for (const d of distractors) { if (pool.length >= 5) break; const s=String(d).trim(); for (const step of [1,-1,2,-2,3,-3]) { const candidate=perturb(s,step); if(candidate&&!pool.some(x=>mcEquivalent(candidate,x))){pool.push(candidate);break;} } }\n    if (pool.length < 5) throw new Error('buildMC needs five distinct choices');\n    const choices = shuffle(pool);\n    const ansIdx = choices.indexOf(correct) + 1;\n    return { choices, answer: String(ansIdx) };\n  }\n\n  function makeIntChoices5(correct, customDistractors = [], wrapMath = true) {\n    const c = Math.trunc(correct);\n    const cand = [...customDistractors];\n    const deltas = [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 10, -10];\n    for (const d of shuffle(deltas)) cand.push(c + d);\n    const fmt = x => wrapMath ? `$${x}$` : `${x}`;\n    const cStr = fmt(c);\n    const dStrs = [];\n    const seen = new Set([cStr]);\n    for (const x of cand) {\n      const s = fmt(Math.trunc(x));\n      if (!seen.has(s)) { seen.add(s); dStrs.push(s); if (dStrs.length >= 4) break; }\n    }\n    return buildMC(cStr, dStrs);\n  }\n\n  function makeFracChoices5(correctFrac, customDistractors = []) {\n    const c = frac(correctFrac.n, correctFrac.d);\n    const cStr = `$${fmtFrac(c)}$`;\n    const seen = new Set([cStr]);\n    const dStrs = [];\n    const tryAdd = f => {\n      if (!f || f.d === 0) return;\n      const r = frac(f.n, f.d);\n      const s = `$${fmtFrac(r)}$`;\n      if (!seen.has(s)) { seen.add(s); dStrs.push(s); }\n    };\n    for (const d of customDistractors) tryAdd(d);\n    tryAdd(fNeg(c));\n    if (c.n !== 0) tryAdd(fInv(c));\n    tryAdd(frac(c.n + 1, c.d));\n    tryAdd(frac(c.n - 1, c.d));\n    tryAdd(frac(c.n + 2, c.d));\n    tryAdd(frac(c.n, c.d + 1));\n    tryAdd(frac(c.n - 2, c.d));\n    tryAdd(frac(c.n + 3, c.d));\n    return buildMC(cStr, dStrs);\n  }\n\n  root.H = {\n    setSeed, rand, randInt, pick, shuffle, sample, randNonZero,\n    gcd, lcm, gcdArr, lcmArr, isPrime, primeFactors, fmtPrimeFactors, divisorCount, divisors,\n    frac, fAdd, fSub, fMul, fDiv, fNeg, fAbs, fInv, fEq, fCmp,\n    fmtFrac, fmtSignedNum, fmtParenNum, fmtParenFrac, fmtLinear, fmtFracLinear,\n    hasBatchim, josa, buildMC, makeIntChoices5, makeFracChoices5\n  };\n  if (!root.PT) root.PT = {};\n})(typeof globalThis !== 'undefined' ? globalThis : window);\n\n\n// ===== Unit 91-03-02 Shared Family Engines =====\n(function _FAMILIES_91_03_02() {\n  globalThis._P32 = {\n    fmtPoly(terms, H) {\n      let s = '';\n      for (const [rawC, v] of terms) {\n        if (typeof rawC === 'number') {\n          const c = Math.trunc(rawC);\n          if (c === 0) continue;\n          const absC = Math.abs(c);\n          const sign = c < 0 ? '-' : (s ? '+' : '');\n          if (!v) s += `${sign}${absC}`;\n          else s += `${sign}${absC === 1 ? '' : absC}${v}`;\n        } else {\n          const f = H.frac(rawC.n, rawC.d);\n          if (f.n === 0) continue;\n          const sign = f.n < 0 ? '-' : (s ? '+' : '');\n          const af = { n: Math.abs(f.n), d: f.d };\n          if (!v) s += `${sign}${H.fmtFrac(af)}`;\n          else if (af.d === 1) s += `${sign}${af.n === 1 ? '' : af.n}${v}`;\n          else s += `${sign}\\\\dfrac{${af.n}}{${af.d}}${v}`;\n        }\n      }\n      return s || '0';\n    },\n\n    fmtLin(a, v1, b, v2, H) {\n      return _P32.fmtPoly([[a, v1], [b, v2]], H);\n    },\n\n    fmtFactPair(f1, f2, k = 1) {\n      const pfx = k === 1 ? '' : (k === -1 ? '-' : String(k));\n      if (f1 === f2) return `${pfx}(${f1})^{2}`;\n      return `${pfx}(${f1})(${f2})`;\n    },\n\n    simpRad(k, r) {\n      let kk = Math.trunc(k), rr = Math.trunc(r);\n      if (kk === 0 || rr === 0) return { k: 0, r: 1 };\n      for (let d = 2; d * d <= rr; d++) {\n        while (rr % (d * d) === 0) { rr = Math.trunc(rr / (d * d)); kk *= d; }\n      }\n      return { k: kk, r: rr };\n    },\n\n    fmtRadBin(a, b, r) {\n      const sr = _P32.simpRad(b, r);\n      if (sr.r === 1) return `${a + sr.k}`;\n      const parts = [];\n      if (a !== 0) parts.push(`${a}`);\n      if (sr.k !== 0) {\n        const ak = Math.abs(sr.k);\n        const term = `${ak === 1 ? '' : ak}\\\\sqrt{${sr.r}}`;\n        if (!parts.length) parts.push(sr.k < 0 ? `-${term}` : term);\n        else parts.push(sr.k < 0 ? `-${term}` : `+${term}`);\n      }\n      return parts.join('') || '0';\n    }\n  };\n\n  globalThis.F = {\n    // 1. 단원 도입 전개 복습 (2_1-001..007, MC)\n    introExpand(PT, H, v) {\n      const mode = v.mode || 'mono';\n      const P = _P32;\n      let expr, corr, dists, sol;\n      if (mode === 'mono') {\n        const k = H.randInt(2, 6), c = H.randNonZero(-6, 6);\n        expr = `${k}a(b${c > 0 ? '+' + c : c})`;\n        corr = `$${P.fmtPoly([[k, 'ab'], [k * c, 'a']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[k, 'ab'], [c, 'a']], H)}$`,\n          `$${P.fmtPoly([[k, 'ab'], [-k * c, 'a']], H)}$`,\n          `$${P.fmtPoly([[k, 'ab'], [k * c, 'b']], H)}$`,\n          `$${P.fmtPoly([[k, 'ab'], [k * c, '']], H)}$`,\n          `$${P.fmtPoly([[k + 1, 'ab'], [k * c, 'a']], H)}$`\n        ];\n        sol = `분배법칙으로 전개하면 $${corr.slice(1, -1)}$이다.`;\n      } else if (mode === 'sq') {\n        const a = H.randInt(1, 4), b = H.randNonZero(-5, 5);\n        const vr = H.pick(['a', 'x', 'y']);\n        expr = `(${P.fmtLin(a, vr, b, '', H)})^{2}`;\n        corr = `$${P.fmtPoly([[a * a, vr + '^{2}'], [2 * a * b, vr], [b * b, '']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[a * a, vr + '^{2}'], [-2 * a * b, vr], [b * b, '']], H)}$`,\n          `$${P.fmtPoly([[a * a, vr + '^{2}'], [a * b, vr], [b * b, '']], H)}$`,\n          `$${P.fmtPoly([[a * a, vr + '^{2}'], [2 * a * b, vr], [-b * b, '']], H)}$`,\n          `$${P.fmtPoly([[a * a, vr + '^{2}'], [0, vr], [b * b, '']], H)}$`,\n          `$${P.fmtPoly([[a * a, vr + '^{2}'], [2 * a * b + 2, vr], [b * b, '']], H)}$`\n        ];\n        sol = `완전제곱식을 전개하면 $${corr.slice(1, -1)}$이다.`;\n      } else {\n        const p = H.randNonZero(-6, 6);\n        let q = H.randNonZero(-6, 6);\n        if (q === -p) q = q > 0 ? q + 1 : q - 1;\n        expr = `(${P.fmtLin(1, 'x', p, 'y', H)})(${P.fmtLin(1, 'x', q, 'y', H)})`;\n        corr = `$${P.fmtPoly([[1, 'x^{2}'], [p + q, 'xy'], [p * q, 'y^{2}']], H)}$`;\n        dists = [\n          `$${P.fmtPoly([[1, 'x^{2}'], [-(p + q), 'xy'], [p * q, 'y^{2}']], H)}$`,\n          `$${P.fmtPoly([[1, 'x^{2}'], [p + q, 'xy'], [-p * q, 'y^{2}']], H)}$`,\n          `$${P.fmtPoly([[1, 'x^{2}'], [p - q, 'xy'], [p * q, 'y^{2}']], H)}$`,\n          `$${P.fmtPoly([[1, 'x^{2}'], [p + q + 2, 'xy'], [p * q, 'y^{2}']], H)}$`,\n          `$${P.fmtPoly([[1, 'x^{2}'], [p + q - 2, 'xy'], [p * q, 'y^{2}']], H)}$`\n        ];\n        sol = `전개하면 $${corr.slice(1, -1)}$이다.`;\n      }\n      const mc = H.buildMC(corr, dists);\n      return { stem: `다음 식을 전개한 결과를 고르시오.\\n$${expr}$`, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n    },\n\n    // 2. 인수의 개수 찾기 (<보기>, 단답)\n    factorCount(PT, H, v) {\n      const mode = v.mode || 'basic';\n      const P = _P32;\n      const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'];\n      let expr, trueList, falseList, solHint;\n      if (mode === 'basic') {\n        const k = H.randInt(2, 6), m = H.randInt(2, 5), c = H.randNonZero(-4, 4);\n        const lin = P.fmtLin(m, 'a', c, '', H);\n        expr = `${k}a(${lin})`;\n        trueList = [`${k}`, `a`, lin, `${P.fmtPoly([[m, 'a^{2}'], [c, 'a']], H)}`, `${k}a`, `${k}a(${lin})`];\n        falseList = [`a^{2}`, P.fmtLin(k, 'a', c, '', H), P.fmtLin(m, 'a', -c, '', H), `${k + 1}a`];\n        solHint = `주어진 식은 $${k}\\\\times a\\\\times (${lin})$이므로 이들의 곱으로 이루어진 식이 인수이다.`;\n      } else if (mode === 'diffSq') {\n        const c = H.randInt(2, 5);\n        expr = `x(x+${c}y)(x-${c}y)`;\n        trueList = [`x`, `x+${c}y`, `x-${c}y`, `x^{2}-${c * c}y^{2}`, `x^{2}+${c}xy`, `x(x+${c}y)(x-${c}y)`];\n        falseList = [`x^{2}+${c * c}y^{2}`, `y`, `x^{2}-${c}y^{2}`, `x+${c * c}y`];\n        solHint = `인수는 $x$, $x+${c}y$, $x-${c}y$ 및 이들의 곱으로 표현되는 식이다.`;\n      } else {\n        const k = H.randInt(2, 5), c = H.randInt(1, 4);\n        expr = `${k}x(x-y)+${c}y(x-y)`;\n        const f2 = P.fmtLin(k, 'x', c, 'y', H);\n        trueList = [`x-y`, f2, `(${f2})(x-y)`];\n        falseList = [`xy`, `x+y`, P.fmtLin(1, 'x', k, 'y', H), P.fmtLin(k, 'x', -c, 'y', H)];\n        solHint = `공통인수 $(x-y)$로 묶으면 $(x-y)(${f2})$이다.`;\n      }\n      const nTrue = H.randInt(2, Math.min(5, trueList.length));\n      const nFalse = Math.min(6 - nTrue, falseList.length);\n      const picked = H.shuffle([\n        ...H.sample(trueList, nTrue).map(t => ({ t, ok: true })),\n        ...H.sample(falseList, nFalse).map(t => ({ t, ok: false }))\n      ]);\n      const bogi = picked.map((x, i) => `${labels[i]}. $${x.t}$`).join('  ');\n      const okLabels = picked.map((x, i) => x.ok ? labels[i] : null).filter(Boolean).join(', ');\n      const stem = `다음 식의 인수를 <보기>에서 모두 고를 때, 그 개수를 구하시오.\\n$${expr}$\\n<보기> ${bogi}`;\n      const sol = `${solHint} 따라서 인수는 ${okLabels}의 총 $${nTrue}$개이다.`;\n      return { stem, choices: [], answer: String(nTrue), solution: sol, svg: '' };\n    },\n\n    // 3. 공통인수 인수분해 (2_1-020..091, MC)\n    commonFactor(PT, H, v) {\n      const mode = v.mode || 'mono2';\n      const P = _P32;\n      let expr, corr, dists, sol;\n      if (mode === 'mono2') {\n        const g = H.randInt(2, 6);\n        const a = H.pick([1, 2, 3]), b = H.randNonZero(-5, 5);\n        if (H.gcd(a, Math.abs(b)) !== 1) return F.commonFactor(PT, H, { mode: 'mono3' });\n        const vr = H.pick([['x', 'y'], ['a', 'b']]);\n        expr = P.fmtPoly([[g * a, vr[0] + '^{2}'], [g * b, vr[0] + vr[1]]], H);\n        const inner = P.fmtLin(a, vr[0], b, vr[1], H);\n        corr = `$${g}${vr[0]}(${inner})$`;\n        dists = [\n          `$${g}${vr[0]}(${P.fmtLin(a, vr[0], -b, vr[1], H)})$`,\n          `$${g}${vr[1]}(${inner})$`,\n          `$${vr[0]}(${P.fmtLin(g * a, vr[0], g * b, vr[1], H)})$`,\n          `$${g}${vr[0]}(${P.fmtLin(a, vr[0], g * b, vr[1], H)})$`,\n          `$${g}${vr[0]}^{2}(${inner})$`\n        ];\n        sol = `공통인수 $${g}${vr[0]}$로 묶으면 $${corr.slice(1, -1)}$이다.`;\n      } else if (mode === 'mono3') {\n        const g = H.randInt(2, 5);\n        const a = 1, b = H.randNonZero(-4, 4), c = H.randNonZero(-4, 4);\n        expr = P.fmtPoly([[g * a, 'x^{2}'], [g * b, 'xy'], [g * c, 'x']], H);\n        const inner = P.fmtPoly([[a, 'x'], [b, 'y'], [c, '']], H);\n        corr = `$${g}x(${inner})$`;\n        dists = [\n          `$${g}x(${P.fmtPoly([[a, 'x'], [-b, 'y'], [c, '']], H)})$`,\n          `$${g}x(${P.fmtPoly([[a, 'x'], [b, 'y'], [-c, '']], H)})$`,\n          `$${g}x(${P.fmtPoly([[a, 'x'], [b, 'y']], H)})$`,\n          `$x(${P.fmtPoly([[g * a, 'x'], [g * b, 'y'], [g * c, '']], H)})$`,\n          `$${g}x(${P.fmtPoly([[a, 'x'], [b, 'y'], [g * c, '']], H)})$`\n        ];\n        sol = `공통인수 $${g}x$로 묶으면 $${corr.slice(1, -1)}$이다.`;\n      } else if (mode === 'polyCommon') {\n        const k = H.randNonZero(-5, 5);\n        const p = H.randInt(1, 4), q = H.randNonZero(-5, 5);\n        const common = P.fmtLin(1, 'x', k, 'y', H);\n        const pStr = p === 1 ? 'a' : `${p}a`;\n        const qStr = q === 1 ? '+b' : (q === -1 ? '-b' : (q > 0 ? `+${q}b` : `${q}b`));\n        expr = `${pStr}(${common})${qStr}(${common})`;\n        const f2 = P.fmtLin(p, 'a', q, 'b', H);\n        corr = `$(${common})(${f2})$`;\n        dists = [\n          `$(${common})(${P.fmtLin(p, 'a', -q, 'b', H)})$`,\n          `$(${P.fmtLin(1, 'x', -k, 'y', H)})(${f2})$`,\n          `$(${common})(${P.fmtLin(p, 'a', q + 1, 'b', H)})$`,\n          `$(${common})^{2}(${f2})$`,\n          `$(${common})(${P.fmtLin(p + 1, 'a', q, 'b', H)})$`\n        ];\n        sol = `공통인수 $(${common})$로 묶으면 $${corr.slice(1, -1)}$이다.`;\n      } else {\n        // x(y - k) - m*y + m*k = (y - k)(x - m)\n        const k = H.randInt(2, 6), m = H.randInt(2, 6);\n        expr = `x(y-${k})-${m}y+${m * k}`;\n        corr = `$(x-${m})(y-${k})$`;\n        dists = [\n          `$(x+${m})(y-${k})$`,\n          `$(x-${m})(y+${k})$`,\n          `$(x+${m})(y+${k})$`,\n          `$(x-${k})(y-${m})$`,\n          `$(x-${m})(y-${k + 1})$`\n        ];\n        sol = `$x(y-${k})-${m}(y-${k})=(x-${m})(y-${k})$이다.`;\n      }\n      const mc = H.buildMC(corr, dists);\n      return { stem: `다음 식을 인수분해한 결과를 고르시오.\\n$${expr}$`, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n    },\n\n    // 4. 완전제곱식이 될 조건 □ 찾기 (2_2-001..024, MC)\n    perfectSqBlank(PT, H, v) {\n      const mode = v.mode || 'const';\n      let expr, corr, dists, sol;\n      if (mode === 'const') {\n        const b = H.randInt(2, 12);\n        const sgn = H.pick(['+', '-']);\n        const hasY = H.randInt(0, 1) === 1;\n        expr = hasY ? `x^{2}${sgn}${2 * b}xy+\\\\square y^{2}` : `x^{2}${sgn}${2 * b}x+\\\\square`;\n        const ans = b * b;\n        corr = `$${ans}$`;\n        dists = [`$\\\\pm ${ans}$`, `$${2 * b}$`, `$${b}$`, `$${ans * 2}$`, `$${(b + 1) * (b + 1)}$`];\n        sol = `상수항(또는 $y^{2}$의 계수)은 $\\\\left(\\\\dfrac{${2 * b}}{2}\\\\right)^{2}=${ans}$이다.`;\n      } else if (mode === 'midInt') {\n        const a = H.randInt(1, 5), b = H.randInt(2, 8);\n        const hasY = H.randInt(0, 1) === 1;\n        const a2 = a * a, b2 = b * b, mid = 2 * a * b;\n        expr = hasY\n          ? `${a2 === 1 ? '' : a2}x^{2}+\\\\square xy+${b2}y^{2}`\n          : `${a2 === 1 ? '' : a2}x^{2}+\\\\square x+${b2}`;\n        corr = `$\\\\pm ${mid}$`;\n        dists = [`$${mid}$`, `$-${mid}$`, `$\\\\pm ${a * b}$`, `$\\\\pm ${mid + 2}$`, `$${a * b}$`];\n        sol = `일차항의 계수는 $\\\\pm 2\\\\times ${a}\\\\times ${b}=\\\\pm ${mid}$이다.`;\n      } else {\n        // fractional constant: x^2 + □x + 1/d^2 -> ±2/d\n        const d = H.pick([2, 3, 4, 5, 6, 7]);\n        const f = H.frac(2, d);\n        expr = `x^{2}+\\\\square x+\\\\dfrac{1}{${d * d}}`;\n        corr = `$\\\\pm ${H.fmtFrac(f)}$`;\n        dists = [\n          `$${H.fmtFrac(f)}$`,\n          `$-${H.fmtFrac(f)}$`,\n          `$\\\\pm ${H.fmtFrac(H.frac(1, d))}$`,\n          `$\\\\pm ${H.fmtFrac(H.frac(1, d * d))}$`,\n          `$\\\\pm ${H.fmtFrac(H.frac(4, d))}$`\n        ];\n        sol = `$\\\\square = \\\\pm 2\\\\times 1\\\\times \\\\dfrac{1}{${d}}=\\\\pm ${H.fmtFrac(f)}$이다.`;\n      }\n      const mc = H.buildMC(corr, dists);\n      return { stem: `다음 식이 완전제곱식이 되도록 $\\\\square$ 안에 들어갈 수를 빠짐없이 나타낸 것을 고르시오.\\n$${expr}$`, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n    },\n\n    // 5. 완전제곱식 인수분해 (2_2-025..070, MC)\n    factorPerfectSq(PT, H, v) {\n      const mode = v.mode || 'monic';\n      const P = _P32;\n      let expr, corr, dists, sol;\n      if (mode === 'monic' || mode === 'negMonic') {\n        const hasY = H.randInt(0, 1) === 1;\n        const [v1, v2] = hasY ? H.pick([['x', 'y'], ['a', 'b']]) : [H.pick(['x', 'a']), ''];\n        const b = H.randNonZero(-9, 9);\n        const k = mode === 'negMonic' ? -1 : 1;\n        const v2sq = v2 ? v2 + '^{2}' : '';\n        expr = P.fmtPoly([[k, v1 + '^{2}'], [k * 2 * b, v1 + v2], [k * b * b, v2sq]], H);\n        const lin = P.fmtLin(1, v1, b, v2, H);\n        const linNeg = P.fmtLin(1, v1, -b, v2, H);\n        const pfx = k < 0 ? '-' : '';\n        corr = `$${pfx}(${lin})^{2}$`;\n        dists = [\n          `$${pfx}(${linNeg})^{2}$`,\n          `$${k < 0 ? '' : '-'}(${lin})^{2}$`,\n          `$${pfx}(${lin})(${linNeg})$`,\n          `$${pfx}(${P.fmtLin(1, v1, 2 * b, v2, H)})^{2}$`,\n          `$${pfx}(${P.fmtLin(1, v1, b > 0 ? b + 1 : b - 1, v2, H)})^{2}$`\n        ];\n        sol = `완전제곱식 공식에 의해 $${corr.slice(1, -1)}$로 인수분해된다.`;\n      } else if (mode === 'gen') {\n        const hasY = H.randInt(0, 1) === 1;\n        const [v1, v2] = hasY ? H.pick([['x', 'y'], ['a', 'b']]) : [H.pick(['x', 'a']), ''];\n        let a = H.randInt(2, 7), b = H.randNonZero(-7, 7);\n        while (H.gcd(a, Math.abs(b)) !== 1) b = H.randNonZero(-7, 7);\n        const v2sq = v2 ? v2 + '^{2}' : '';\n        expr = P.fmtPoly([[a * a, v1 + '^{2}'], [2 * a * b, v1 + v2], [b * b, v2sq]], H);\n        const lin = P.fmtLin(a, v1, b, v2, H);\n        const linNeg = P.fmtLin(a, v1, -b, v2, H);\n        corr = `$(${lin})^{2}$`;\n        dists = [\n          `$(${linNeg})^{2}$`,\n          `$(${lin})(${linNeg})$`,\n          `$(${P.fmtLin(a * a, v1, b, v2, H)})^{2}$`,\n          `$(${P.fmtLin(a, v1, b * b, v2, H)})^{2}$`,\n          `$(${P.fmtLin(a, v1, b > 0 ? b + 1 : b - 1, v2, H)})^{2}$`\n        ];\n        sol = `$(${a}${v1})^{2}${b > 0 ? '+' : '-'}2(${a}${v1})(${Math.abs(b)}${v2})+(${Math.abs(b)}${v2})^{2}=(${lin})^{2}$이다.`;\n      } else if (mode === 'commonPerf') {\n        const g = H.pick([2, 3, 4, 5, 9]);\n        const a = H.randInt(1, 3), b = H.randNonZero(-4, 4);\n        const lin = P.fmtLin(a, 'x', b, 'y', H);\n        const linNeg = P.fmtLin(a, 'x', -b, 'y', H);\n        expr = P.fmtPoly([[g * a * a, 'x^{2}'], [g * 2 * a * b, 'xy'], [g * b * b, 'y^{2}']], H);\n        corr = `$${g}(${lin})^{2}$`;\n        dists = [\n          `$${g}(${linNeg})^{2}$`,\n          `$(${lin})^{2}$`,\n          `$${g}(${lin})(${linNeg})$`,\n          `$${g}(${P.fmtLin(a, 'x', 2 * b, 'y', H)})^{2}$`,\n          `$${g * 2}(${lin})^{2}$`\n        ];\n        sol = `공통인수 $${g}$로 묶으면 $${g}(${lin})^{2}$이다.`;\n      } else {\n        // frac: (n1/d1 x ± n2/d2 y)^2\n        const d1 = H.pick([2, 3, 4, 5]), d2 = H.pick([2, 3, 5]);\n        const n1 = H.pick([1, 2]), n2 = H.pick([1, 2, 3]);\n        const f1 = H.frac(n1, d1), f2 = H.frac(H.pick([1, -1]) * n2, d2);\n        const c2 = H.fMul(f1, f1), c1 = H.fMul(H.frac(2, 1), H.fMul(f1, f2)), c0 = H.fMul(f2, f2);\n        expr = P.fmtPoly([[c2, 'x^{2}'], [c1, 'xy'], [c0, 'y^{2}']], H);\n        const lin = P.fmtPoly([[f1, 'x'], [f2, 'y']], H);\n        const linNeg = P.fmtPoly([[f1, 'x'], [H.fNeg(f2), 'y']], H);\n        corr = `$(${lin})^{2}$`;\n        dists = [\n          `$(${linNeg})^{2}$`,\n          `$(${lin})(${linNeg})$`,\n          `$(${P.fmtPoly([[c2, 'x'], [c0, 'y']], H)})^{2}$`,\n          `$(${P.fmtPoly([[f1, 'x'], [H.fMul(H.frac(2, 1), f2), 'y']], H)})^{2}$`,\n          `$(${P.fmtPoly([[H.fMul(H.frac(2, 1), f1), 'x'], [f2, 'y']], H)})^{2}$`\n        ];\n        sol = `완전제곱식 공식으로 인수분해하면 $${corr.slice(1, -1)}$이다.`;\n      }\n      const mc = H.buildMC(corr, dists);\n      return { stem: `다음 식을 인수분해한 것으로 옳은 것을 고르시오.\\n$${expr}$`, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n    },\n\n    // 6. 합차공식 인수분해 (2_2-071..120, MC)\n    factorDiffSq(PT, H, v) {\n      const mode = v.mode || 'basic';\n      const P = _P32;\n      let expr, corr, dists, sol;\n      if (mode === 'basic' || mode === 'xy') {\n        const [v1, v2] = mode === 'xy' ? H.pick([['x', 'y'], ['a', 'b']]) : [H.pick(['x', 'a']), ''];\n        let a = H.pick([1, 1, 2, 3, 4, 5, 7, 9]), b = H.randInt(2, 9);\n        while (H.gcd(a, b) !== 1) b = H.randInt(2, 9);\n        const v2sq = v2 ? v2 + '^{2}' : '';\n        expr = P.fmtPoly([[a * a, v1 + '^{2}'], [-b * b, v2sq]], H);\n        const f1 = P.fmtLin(a, v1, b, v2, H), f2 = P.fmtLin(a, v1, -b, v2, H);\n        corr = `$(${f1})(${f2})$`;\n        dists = [\n          `$(${f1})^{2}$`,\n          `$(${f2})^{2}$`,\n          `$(${P.fmtLin(a * a, v1, b, v2, H)})(${P.fmtLin(a * a, v1, -b, v2, H)})$`,\n          `$(${P.fmtLin(a, v1, b * b, v2, H)})(${P.fmtLin(a, v1, -b * b, v2, H)})$`,\n          `$(${P.fmtLin(a, v1, b + 1, v2, H)})(${P.fmtLin(a, v1, -(b + 1), v2, H)})$`\n        ];\n        sol = `$A^{2}-B^{2}=(A+B)(A-B)$에 의해 $${corr.slice(1, -1)}$이다.`;\n      } else if (mode === 'common') {\n        const k = H.pick([2, 3, 4, 5]);\n        const a = H.randInt(1, 3), b = H.randInt(2, 5);\n        if (H.gcd(a, b) !== 1) return F.factorDiffSq(PT, H, { mode: 'xy' });\n        const useVarK = H.randInt(0, 1) === 1;\n        if (useVarK) {\n          // a^2 x^3 - b^2 x = x(ax+b)(ax-b)\n          expr = P.fmtPoly([[a * a, 'a^{3}'], [-b * b, 'a']], H);\n          const f1 = P.fmtLin(a, 'a', b, '', H), f2 = P.fmtLin(a, 'a', -b, '', H);\n          corr = `$a(${f1})(${f2})$`;\n          dists = [\n            `$a(${f1})^{2}$`,\n            `$a(${f2})^{2}$`,\n            `$(${f1})(${f2})$`,\n            `$a^{2}(${f1})(${f2})$`,\n            `$-a(${f1})(${f2})$`\n          ];\n          sol = `$a(${a * a === 1 ? '' : a * a}a^{2}-${b * b})=a(${f1})(${f2})$이다.`;\n        } else {\n          expr = P.fmtPoly([[k * a * a, 'x^{2}'], [-k * b * b, 'y^{2}']], H);\n          const f1 = P.fmtLin(a, 'x', b, 'y', H), f2 = P.fmtLin(a, 'x', -b, 'y', H);\n          corr = `$${k}(${f1})(${f2})$`;\n          dists = [\n            `$${k}(${f1})^{2}$`,\n            `$${k}(${f2})^{2}$`,\n            `$(${f1})(${f2})$`,\n            `$${k}(${P.fmtLin(a, 'x', b * b, 'y', H)})(${P.fmtLin(a, 'x', -b * b, 'y', H)})$`,\n            `$${k * 2}(${f1})(${f2})$`\n          ];\n          sol = `공통인수 $${k}$로 묶고 합차 공식을 적용하면 $${corr.slice(1, -1)}$이다.`;\n        }\n      } else if (mode === 'shift') {\n        const p = H.randNonZero(-5, 5), b = H.randInt(2, 6);\n        expr = `(x${p > 0 ? '+' + p : p})^{2}-${b * b}y^{2}`;\n        const f1 = P.fmtPoly([[1, 'x'], [b, 'y'], [p, '']], H);\n        const f2 = P.fmtPoly([[1, 'x'], [-b, 'y'], [p, '']], H);\n        corr = `$(${f1})(${f2})$`;\n        dists = [\n          `$(${f1})^{2}$`,\n          `$(${f2})^{2}$`,\n          `$(${P.fmtPoly([[1, 'x'], [b * b, 'y'], [p, '']], H)})(${P.fmtPoly([[1, 'x'], [-b * b, 'y'], [p, '']], H)})$`,\n          `$(${P.fmtPoly([[1, 'x'], [b, 'y'], [-p, '']], H)})(${P.fmtPoly([[1, 'x'], [-b, 'y'], [-p, '']], H)})$`,\n          `$(${P.fmtPoly([[1, 'x'], [b, 'y'], [p, '']], H)})(${P.fmtPoly([[1, 'x'], [-b, 'y'], [-p, '']], H)})$`\n        ];\n        sol = `$(x${p > 0 ? '+' + p : p})^{2}-(${b}y)^{2}=(${f1})(${f2})$이다.`;\n      } else {\n        // frac: (n1/d1 x)^2 - (n2/d2 y)^2\n        const d1 = H.pick([2, 3, 4, 5]), d2 = H.pick([3, 4, 5, 7]);\n        const n1 = d1 === 2 ? 1 : H.pick([1, 2]);\n        const n2 = d2 === 3 ? H.pick([1, 2]) : H.pick([1, 2, 3]);\n        const f1 = H.frac(n1, d1), f2 = H.frac(n2, d2);\n        const c1 = H.fMul(f1, f1), c2 = H.fMul(f2, f2);\n        expr = P.fmtPoly([[c1, 'x^{2}'], [H.fNeg(c2), 'y^{2}']], H);\n        const t1 = P.fmtPoly([[f1, 'x'], [f2, 'y']], H);\n        const t2 = P.fmtPoly([[f1, 'x'], [H.fNeg(f2), 'y']], H);\n        corr = `$(${t1})(${t2})$`;\n        dists = [\n          `$(${t1})^{2}$`,\n          `$(${t2})^{2}$`,\n          `$(${P.fmtPoly([[c1, 'x'], [c2, 'y']], H)})(${P.fmtPoly([[c1, 'x'], [H.fNeg(c2), 'y']], H)})$`,\n          `$(${P.fmtPoly([[f1, 'x'], [c2, 'y']], H)})(${P.fmtPoly([[f1, 'x'], [H.fNeg(c2), 'y']], H)})$`,\n          `$(${P.fmtPoly([[c1, 'x'], [f2, 'y']], H)})(${P.fmtPoly([[c1, 'x'], [H.fNeg(f2), 'y']], H)})$`\n        ];\n        sol = `합차 공식으로 인수분해하면 $${corr.slice(1, -1)}$이다.`;\n      }\n      const mc = H.buildMC(corr, dists);\n      return { stem: `다음 식을 인수분해한 것으로 옳은 것을 고르시오.\\n$${expr}$`, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n    },\n\n    // 7. 합과 곱으로 두 정수 찾기 (2_3-001..006, MC)\n    sumProdPair(PT, H, v) {\n      let a = H.randInt(-8, 8), b = H.randInt(-8, 8);\n      if (a > b) { const t = a; a = b; b = t; }\n      const S = a + b, Pval = a * b;\n      const fmt = (x, y) => { const lo = Math.min(x, y), hi = Math.max(x, y); return `$${lo}, ${hi}$`; };\n      const corr = fmt(a, b);\n      const dists = [\n        fmt(-a, -b),\n        fmt(a, -b),\n        fmt(-a, b),\n        fmt(a + 1, b - 1),\n        fmt(a - 1, b + 1),\n        fmt(a + 2, b - 2),\n        fmt(a, b + 1),\n        fmt(a + 2, b + 1),\n        fmt(a - 2, b),\n        fmt(a, b - 2)\n      ];\n      const mc = H.buildMC(corr, dists);\n      return {\n        stem: `합이 $${S}$, 곱이 $${Pval}$인 두 정수의 쌍을 고르시오.`,\n        choices: mc.choices, answer: mc.answer,\n        solution: `$(${a})+(${b})=${S}$, $(${a})\\\\times(${b})=${Pval}$이므로 두 정수는 $${a}, ${b}$이다.`,\n        svg: ''\n      };\n    },\n\n    // 8. 이차식 인수분해: x^2+(a+b)x+ab 및 acx^2+(ad+bc)x+bd (2_3-007..120, MC)\n    factorQuadratic(PT, H, v) {\n      const mode = v.mode || 'monic';\n      const P = _P32;\n      let expr, corr, dists, sol;\n      const hasY = mode === 'monicXY' || mode === 'genXY' || mode === 'commonXY';\n      const [v1, v2] = hasY ? ['x', 'y'] : ['x', ''];\n      const v2sq = v2 ? v2 + '^{2}' : '';\n\n      if (mode === 'monic' || mode === 'monicXY') {\n        let p = H.randNonZero(-9, 9), q = H.randNonZero(-9, 9);\n        if (p === -q) q = q > 0 ? q + 1 : q - 1;\n        if (p > q) { const t = p; p = q; q = t; }\n        expr = P.fmtPoly([[1, v1 + '^{2}'], [p + q, v1 + v2], [p * q, v2sq]], H);\n        const f1 = P.fmtLin(1, v1, p, v2, H), f2 = P.fmtLin(1, v1, q, v2, H);\n        corr = `$${P.fmtFactPair(f1, f2)}$`;\n        dists = [\n          `$${P.fmtFactPair(P.fmtLin(1, v1, -p, v2, H), P.fmtLin(1, v1, -q, v2, H))}$`,\n          `$${P.fmtFactPair(P.fmtLin(1, v1, p, v2, H), P.fmtLin(1, v1, -q, v2, H))}$`,\n          `$${P.fmtFactPair(P.fmtLin(1, v1, -p, v2, H), P.fmtLin(1, v1, q, v2, H))}$`,\n          `$${P.fmtFactPair(P.fmtLin(1, v1, p + 1, v2, H), P.fmtLin(1, v1, q - 1, v2, H))}$`,\n          `$${P.fmtFactPair(P.fmtLin(1, v1, p - 1, v2, H), P.fmtLin(1, v1, q + 1, v2, H))}$`,\n          `$${P.fmtFactPair(P.fmtLin(1, v1, p + 2, v2, H), P.fmtLin(1, v1, q, v2, H))}$`\n        ];\n        sol = `합이 $${p + q}$, 곱이 $${p * q}$인 두 수는 $${p}, ${q}$이므로 $${corr.slice(1, -1)}$이다.`;\n      } else if (mode === 'common' || mode === 'commonXY') {\n        const k = H.pick([-3, -2, 2, 3, 4]);\n        let p = H.randNonZero(-6, 6), q = H.randNonZero(-6, 6);\n        if (p === -q) q = q > 0 ? q + 1 : q - 1;\n        if (p > q) { const t = p; p = q; q = t; }\n        expr = P.fmtPoly([[k, v1 + '^{2}'], [k * (p + q), v1 + v2], [k * p * q, v2sq]], H);\n        const f1 = P.fmtLin(1, v1, p, v2, H), f2 = P.fmtLin(1, v1, q, v2, H);\n        corr = `$${P.fmtFactPair(f1, f2, k)}$`;\n        dists = [\n          `$${P.fmtFactPair(P.fmtLin(1, v1, -p, v2, H), P.fmtLin(1, v1, -q, v2, H), k)}$`,\n          `$${P.fmtFactPair(f1, f2, -k)}$`,\n          `$${P.fmtFactPair(P.fmtLin(1, v1, p, v2, H), P.fmtLin(1, v1, -q, v2, H), k)}$`,\n          `$${P.fmtFactPair(P.fmtLin(1, v1, -p, v2, H), P.fmtLin(1, v1, q, v2, H), k)}$`,\n          `$${P.fmtFactPair(f1, f2, 1)}$`\n        ];\n        sol = `공통인수 $${k}$로 묶은 뒤 인수분해하면 $${corr.slice(1, -1)}$이다.`;\n      } else {\n        // gen / genXY: (ax+b)(cx+d) with gcd(a,b)=gcd(c,d)=1, a>=2\n        let a = H.randInt(2, 5), c = H.randInt(1, 4);\n        let b = H.randNonZero(-6, 6), d = H.randNonZero(-6, 6);\n        for (let t = 0; t < 30; t++) {\n          if (H.gcd(a, Math.abs(b)) === 1 && H.gcd(c, Math.abs(d)) === 1 && (a * d + b * c) !== 0) break;\n          b = H.randNonZero(-6, 6); d = H.randNonZero(-6, 6);\n        }\n        if (H.gcd(a, Math.abs(b)) !== 1) b = 1;\n        if (H.gcd(c, Math.abs(d)) !== 1) d = -1;\n        expr = P.fmtPoly([[a * c, v1 + '^{2}'], [a * d + b * c, v1 + v2], [b * d, v2sq]], H);\n        const f1 = P.fmtLin(a, v1, b, v2, H), f2 = P.fmtLin(c, v1, d, v2, H);\n        corr = `$${P.fmtFactPair(f1, f2)}$`;\n        dists = [\n          `$${P.fmtFactPair(P.fmtLin(a, v1, -b, v2, H), P.fmtLin(c, v1, -d, v2, H))}$`,\n          `$${P.fmtFactPair(P.fmtLin(a, v1, d, v2, H), P.fmtLin(c, v1, b, v2, H))}$`,\n          `$${P.fmtFactPair(P.fmtLin(a, v1, b, v2, H), P.fmtLin(c, v1, -d, v2, H))}$`,\n          `$${P.fmtFactPair(P.fmtLin(a, v1, -b, v2, H), P.fmtLin(c, v1, d, v2, H))}$`,\n          `$${P.fmtFactPair(P.fmtLin(a, v1, b + 1, v2, H), P.fmtLin(c, v1, d, v2, H))}$`,\n          `$${P.fmtFactPair(P.fmtLin(a, v1, b, v2, H), P.fmtLin(c, v1, d + 1, v2, H))}$`\n        ];\n        sol = `대각선 곱의 합이 $${a * d + b * c}$이 되도록 분해하면 $${corr.slice(1, -1)}$이다.`;\n      }\n      const mc = H.buildMC(corr, dists);\n      return { stem: `다음 식을 인수분해한 것으로 옳은 것을 고르시오.\\n$${expr}$`, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n    },\n\n    // 9. 항이 4개 이상인 복잡한 식의 인수분해 (2+2 묶기, 3+1 합차) (2_4, MC)\n    factorGrouping(PT, H, v) {\n      const mode = v.mode || 'g22';\n      const P = _P32;\n      let expr, corr, dists, sol;\n      if (mode === 'g22') {\n        // (ax + by)(cx + dz) = ac x^2 + bc xy + ad xz + bd yz\n        const a = H.randInt(1, 3), b = H.randNonZero(-4, 4);\n        const c = H.randInt(1, 3), d = H.randNonZero(-4, 4);\n        if (H.gcd(a, Math.abs(b)) !== 1 || H.gcd(c, Math.abs(d)) !== 1) {\n          return F.factorGrouping(PT, H, { mode: 'diffLin' });\n        }\n        expr = P.fmtPoly([[a * c, 'x^{2}'], [b * c, 'xy'], [a * d, 'xz'], [b * d, 'yz']], H);\n        const f1 = P.fmtLin(a, 'x', b, 'y', H), f2 = P.fmtLin(c, 'x', d, 'z', H);\n        corr = `$(${f1})(${f2})$`;\n        dists = [\n          `$(${P.fmtLin(a, 'x', -b, 'y', H)})(${f2})$`,\n          `$(${f1})(${P.fmtLin(c, 'x', -d, 'z', H)})$`,\n          `$(${P.fmtLin(a, 'x', -b, 'y', H)})(${P.fmtLin(c, 'x', -d, 'z', H)})$`,\n          `$(${P.fmtLin(a, 'x', d, 'y', H)})(${P.fmtLin(c, 'x', b, 'z', H)})$`,\n          `$(${P.fmtLin(a, 'x', b + 1, 'y', H)})(${f2})$`\n        ];\n        sol = `두 항씩 묶어 공통인수를 뽑아내면 $${corr.slice(1, -1)}$이다.`;\n      } else if (mode === 'diffLin') {\n        // x^2 - y^2 + k*x - k*y = (x - y)(x + y + k)\n        const k = H.randNonZero(-7, 7);\n        expr = P.fmtPoly([[1, 'x^{2}'], [-1, 'y^{2}'], [k, 'x'], [-k, 'y']], H);\n        const f1 = 'x-y', f2 = P.fmtPoly([[1, 'x'], [1, 'y'], [k, '']], H);\n        corr = `$(${f1})(${f2})$`;\n        dists = [\n          `$(x+y)(${P.fmtPoly([[1, 'x'], [-1, 'y'], [k, '']], H)})$`,\n          `$(${f1})(${P.fmtPoly([[1, 'x'], [1, 'y'], [-k, '']], H)})$`,\n          `$(x+y)(${f2})$`,\n          `$(${f1})(${P.fmtPoly([[1, 'x'], [-1, 'y'], [k, '']], H)})$`,\n          `$(${f1})(${P.fmtPoly([[1, 'x'], [1, 'y'], [k + 2, '']], H)})$`\n        ];\n        sol = `$(x-y)(x+y)${k > 0 ? '+' + k : k}(x-y)=(x-y)(${f2})$이다.`;\n      } else if (mode === 'cubic') {\n        // a^3 + k*a^2 - m^2*a - k*m^2 = (a+k)(a+m)(a-m)\n        const k = H.randNonZero(-4, 4), m = H.randInt(1, 4);\n        expr = P.fmtPoly([[1, 'a^{3}'], [k, 'a^{2}'], [-m * m, 'a'], [-k * m * m, '']], H);\n        const fk = P.fmtLin(1, 'a', k, '', H);\n        const fm1 = P.fmtLin(1, 'a', m, '', H), fm2 = P.fmtLin(1, 'a', -m, '', H);\n        corr = k === m ? `$(${fm1})^{2}(${fm2})$` : (k === -m ? `$(${fm1})(${fm2})^{2}$` : `$(${fk})(${fm1})(${fm2})$`);\n        dists = [\n          `$(${P.fmtLin(1, 'a', -k, '', H)})(${fm1})(${fm2})$`,\n          `$(${fk})(${fm1})^{2}$`,\n          `$(${fk})(${fm2})^{2}$`,\n          `$(${fk})(a^{2}+${m * m})$`,\n          `$(${P.fmtLin(1, 'a', k + 1, '', H)})(${fm1})(${fm2})$`\n        ];\n        sol = `$a^{2}(${fk})-${m * m}(${fk})=(${fk})(a^{2}-${m * m})=${corr.slice(1, -1)}$이다.`;\n      } else {\n        // 3+1: a^2 + 2ka + k^2 - b^2 = (a + b + k)(a - b + k)\n        const k = H.randNonZero(-6, 6);\n        const m = H.randInt(1, 4);\n        expr = P.fmtPoly([[1, 'a^{2}'], [2 * k, 'a'], [-m * m, 'b^{2}'], [k * k, '']], H);\n        const f1 = P.fmtPoly([[1, 'a'], [m, 'b'], [k, '']], H);\n        const f2 = P.fmtPoly([[1, 'a'], [-m, 'b'], [k, '']], H);\n        corr = `$(${f1})(${f2})$`;\n        dists = [\n          `$(${P.fmtPoly([[1, 'a'], [m, 'b'], [-k, '']], H)})(${P.fmtPoly([[1, 'a'], [-m, 'b'], [-k, '']], H)})$`,\n          `$(${f1})^{2}$`,\n          `$(${f2})^{2}$`,\n          `$(${P.fmtPoly([[1, 'a'], [m, 'b'], [k, '']], H)})(${P.fmtPoly([[1, 'a'], [-m, 'b'], [-k, '']], H)})$`,\n          `$(${P.fmtPoly([[1, 'a'], [m * m, 'b'], [k, '']], H)})(${P.fmtPoly([[1, 'a'], [-m * m, 'b'], [k, '']], H)})$`\n        ];\n        sol = `$(a${k > 0 ? '+' + k : k})^{2}-(${m === 1 ? '' : m}b)^{2}=(${f1})(${f2})$이다.`;\n      }\n      const mc = H.buildMC(corr, dists);\n      return { stem: `다음 식을 인수분해한 것으로 옳은 것을 고르시오.\\n$${expr}$`, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n    },\n\n    // 10. 치환을 이용한 인수분해 (2_4, MC)\n    factorSubst(PT, H, v) {\n      const mode = v.mode || 'subQuad';\n      const P = _P32;\n      let expr, corr, dists, sol;\n      if (mode === 'subDiffSq') {\n        const a = H.randInt(2, 4), b = H.randNonZero(-4, 4);\n        const c = H.randInt(1, a - 1), d = H.randNonZero(-4, 4);\n        expr = `(${P.fmtLin(a, 'x', b, '', H)})^{2}-(${P.fmtLin(c, 'x', d, '', H)})^{2}`;\n        const f1 = P.fmtLin(a + c, 'x', b + d, '', H);\n        const f2 = P.fmtLin(a - c, 'x', b - d, '', H);\n        // Check if common factor can be factored out; keep coprime\n        const g1 = H.gcd(a + c, Math.abs(b + d)), g2 = H.gcd(a - c, Math.abs(b - d));\n        const gTot = g1 * g2;\n        const rf1 = P.fmtLin((a + c) / g1, 'x', (b + d) / g1, '', H);\n        const rf2 = P.fmtLin((a - c) / g2, 'x', (b - d) / g2, '', H);\n        corr = `$${P.fmtFactPair(rf1, rf2, gTot)}$`;\n        dists = [\n          `$${P.fmtFactPair(P.fmtLin((a + c) / g1, 'x', -(b + d) / g1, '', H), rf2, gTot)}$`,\n          `$${P.fmtFactPair(rf1, P.fmtLin((a - c) / g2, 'x', -(b - d) / g2, '', H), gTot)}$`,\n          `$${P.fmtFactPair(rf1, rf2, gTot === 1 ? 2 : 1)}$`,\n          `$${P.fmtFactPair(P.fmtLin((a + c) / g1, 'x', (b - d) / g1, '', H), P.fmtLin((a - c) / g2, 'x', (b + d) / g2, '', H), gTot)}$`,\n          `$${P.fmtFactPair(rf1, P.fmtLin((a - c) / g2, 'x', (b - d) / g2 + 1, '', H), gTot)}$`\n        ];\n        sol = `합차 공식으로 정리하면 $${corr.slice(1, -1)}$이다.`;\n      } else if (mode === 'subQuad') {\n        // (x+y)^2 + (p+q)(x+y) + pq = (x+y+p)(x+y+q)\n        let p = H.randNonZero(-6, 6), q = H.randNonZero(-6, 6);\n        if (p === -q) q = q > 0 ? q + 1 : q - 1;\n        if (p > q) { const t = p; p = q; q = t; }\n        const s = p + q, pr = p * q;\n        expr = `(x+y)^{2}${s > 0 ? '+' + (s === 1 ? '' : s) : (s === -1 ? '-' : s)}(x+y)${pr > 0 ? '+' + pr : pr}`;\n        const f1 = P.fmtPoly([[1, 'x'], [1, 'y'], [p, '']], H);\n        const f2 = P.fmtPoly([[1, 'x'], [1, 'y'], [q, '']], H);\n        corr = `$${P.fmtFactPair(f1, f2)}$`;\n        dists = [\n          `$${P.fmtFactPair(P.fmtPoly([[1, 'x'], [1, 'y'], [-p, '']], H), P.fmtPoly([[1, 'x'], [1, 'y'], [-q, '']], H))}$`,\n          `$${P.fmtFactPair(f1, P.fmtPoly([[1, 'x'], [1, 'y'], [-q, '']], H))}$`,\n          `$${P.fmtFactPair(P.fmtPoly([[1, 'x'], [1, 'y'], [-p, '']], H), f2)}$`,\n          `$${P.fmtFactPair(P.fmtPoly([[1, 'x'], [1, 'y'], [p + 1, '']], H), P.fmtPoly([[1, 'x'], [1, 'y'], [q - 1, '']], H))}$`,\n          `$${P.fmtFactPair(P.fmtPoly([[1, 'x'], [-1, 'y'], [p, '']], H), P.fmtPoly([[1, 'x'], [-1, 'y'], [q, '']], H))}$`\n        ];\n        sol = `$x+y=A$로 치환하면 $A^{2}${s > 0 ? '+' + s : s}A${pr > 0 ? '+' + pr : pr}=(A${p > 0 ? '+' + p : p})(A${q > 0 ? '+' + q : q})=${corr.slice(1, -1)}$이다.`;\n      } else if (mode === 'subProd') {\n        // (a+b)(a+b+s) + pr = (a+b+p)(a+b+q)\n        let p = H.randNonZero(-6, 6), q = H.randNonZero(-6, 6);\n        if (p === -q || p === q) q = q > 0 ? q + 1 : q - 1;\n        if (p > q) { const t = p; p = q; q = t; }\n        const s = p + q, pr = p * q;\n        expr = `(a+b)(a+b${s > 0 ? '+' + s : s})${pr > 0 ? '+' + pr : pr}`;\n        const f1 = P.fmtPoly([[1, 'a'], [1, 'b'], [p, '']], H);\n        const f2 = P.fmtPoly([[1, 'a'], [1, 'b'], [q, '']], H);\n        corr = `$(${f1})(${f2})$`;\n        dists = [\n          `$(${P.fmtPoly([[1, 'a'], [1, 'b'], [-p, '']], H)})(${P.fmtPoly([[1, 'a'], [1, 'b'], [-q, '']], H)})$`,\n          `$(${f1})(${P.fmtPoly([[1, 'a'], [1, 'b'], [-q, '']], H)})$`,\n          `$(${P.fmtPoly([[1, 'a'], [1, 'b'], [-p, '']], H)})(${f2})$`,\n          `$(${P.fmtPoly([[1, 'a'], [1, 'b'], [p + 1, '']], H)})(${P.fmtPoly([[1, 'a'], [1, 'b'], [q - 1, '']], H)})$`,\n          `$(${P.fmtPoly([[1, 'a'], [-1, 'b'], [p, '']], H)})(${P.fmtPoly([[1, 'a'], [-1, 'b'], [q, '']], H)})$`\n        ];\n        sol = `$a+b=A$로 치환하여 정리하면 $(A${p > 0 ? '+' + p : p})(A${q > 0 ? '+' + q : q})=${corr.slice(1, -1)}$이다.`;\n      } else if (mode === 'fourLin') {\n        // (a+k)(a+k+1)(a+k+2)(a+k+3) + 1 = (a^2 + (2k+3)a + k^2+3k+1)^2\n        const k = H.randInt(-4, 4);\n        const f = t => t === 0 ? 'a' : `(a${t > 0 ? '+' + t : t})`;\n        expr = `${f(k)}${f(k + 1)}${f(k + 2)}${f(k + 3)}+1`;\n        const b1 = 2 * k + 3, c1 = k * k + 3 * k + 1;\n        const inner = P.fmtPoly([[1, 'a^{2}'], [b1, 'a'], [c1, '']], H);\n        corr = `$(${inner})^{2}$`;\n        dists = [\n          `$(${P.fmtPoly([[1, 'a^{2}'], [b1, 'a'], [c1 + 1, '']], H)})^{2}$`,\n          `$(${P.fmtPoly([[1, 'a^{2}'], [b1, 'a'], [c1 - 1, '']], H)})^{2}$`,\n          `$(${P.fmtPoly([[1, 'a^{2}'], [-b1, 'a'], [c1, '']], H)})^{2}$`,\n          `$(${P.fmtPoly([[1, 'a^{2}'], [b1 + 2, 'a'], [c1, '']], H)})^{2}$`,\n          `$(${P.fmtPoly([[1, 'a^{2}'], [b1, 'a'], [c1 + 2, '']], H)})^{2}$`\n        ];\n        sol = `양 끝과 가운데를 짝지어 치환하면 $(${inner})^{2}$이다.`;\n      } else {\n        // twoVarQuad: (x + ay + b)(x + cy + d)\n        let a = H.randNonZero(-3, 3), c = H.randNonZero(-3, 3);\n        if (a === c) c = c > 0 ? c + 1 : c - 1;\n        const b = H.randNonZero(-4, 4), d = H.randNonZero(-4, 4);\n        expr = P.fmtPoly([\n          [1, 'x^{2}'], [a + c, 'xy'], [a * c, 'y^{2}'],\n          [b + d, 'x'], [a * d + b * c, 'y'], [b * d, '']\n        ], H);\n        const f1 = P.fmtPoly([[1, 'x'], [a, 'y'], [b, '']], H);\n        const f2 = P.fmtPoly([[1, 'x'], [c, 'y'], [d, '']], H);\n        corr = `$(${f1})(${f2})$`;\n        dists = [\n          `$(${P.fmtPoly([[1, 'x'], [a, 'y'], [-b, '']], H)})(${P.fmtPoly([[1, 'x'], [c, 'y'], [-d, '']], H)})$`,\n          `$(${P.fmtPoly([[1, 'x'], [a, 'y'], [d, '']], H)})(${P.fmtPoly([[1, 'x'], [c, 'y'], [b, '']], H)})$`,\n          `$(${P.fmtPoly([[1, 'x'], [-a, 'y'], [b, '']], H)})(${P.fmtPoly([[1, 'x'], [-c, 'y'], [d, '']], H)})$`,\n          `$(${P.fmtPoly([[1, 'x'], [a, 'y'], [b, '']], H)})(${P.fmtPoly([[1, 'x'], [c, 'y'], [-d, '']], H)})$`,\n          `$(${P.fmtPoly([[1, 'x'], [a, 'y'], [b + 1, '']], H)})(${f2})$`\n        ];\n        sol = `$x$에 대하여 내림차순으로 정리한 뒤 인수분해하면 $${corr.slice(1, -1)}$이다.`;\n      }\n      const mc = H.buildMC(corr, dists);\n      return { stem: `다음 식을 인수분해한 것으로 옳은 것을 고르시오.\\n$${expr}$`, choices: mc.choices, answer: mc.answer, solution: sol, svg: '' };\n    },\n\n    // 11. 인수분해 공식을 이용한 수의 계산 (2_5-001..050)\n    numCalcFactor(PT, H, v) {\n      const mode = v.mode || 'common';\n      if (mode === 'common') {\n        const k = H.randInt(12, 89);\n        const isPlus = H.randInt(0, 1) === 1;\n        if (isPlus) {\n          const a = H.randInt(15, 85), b = 100 - a;\n          const ans = k * 100;\n          return {\n            stem: `인수분해 공식을 이용하여 $${k}\\\\times ${a}+${k}\\\\times ${b}$의 값을 구하시오.`,\n            choices: [], answer: String(ans),\n            solution: `$${k}\\\\times(${a}+${b})=${k}\\\\times 100=${ans}$이다.`,\n            svg: ''\n          };\n        }\n        const b = H.randInt(12, 55), a = b + 100;\n        const ans = k * 100;\n        return {\n          stem: `인수분해 공식을 이용하여 $${k}\\\\times ${a}-${k}\\\\times ${b}$의 값을 구하시오.`,\n          choices: [], answer: String(ans),\n          solution: `$${k}\\\\times(${a}-${b})=${k}\\\\times 100=${ans}$이다.`,\n          svg: ''\n        };\n      }\n      if (mode === 'diffSq') {\n        const base = H.pick([50, 60, 70, 80, 90, 100, 150, 200]);\n        const d = H.randInt(2, 9);\n        const a = base + d, b = base - d;\n        const ans = 2 * base * 2 * d;\n        return {\n          stem: `인수분해 공식을 이용하여 $${a}^{2}-${b}^{2}$의 값을 구하시오.`,\n          choices: [], answer: String(ans),\n          solution: `$(${a}+${b})(${a}-${b})=${2 * base}\\\\times ${2 * d}=${ans}$이다.`,\n          svg: ''\n        };\n      }\n      if (mode === 'sqrtDiffSq') {\n        // sqrt(a^2 - b^2) = integer using Pythagorean triples scaled\n        const triples = [[5, 3, 4], [10, 6, 8], [13, 5, 12], [15, 9, 12], [17, 8, 15], [20, 12, 16], [25, 7, 24], [25, 15, 20], [26, 10, 24], [29, 21, 20], [34, 16, 30]];\n        const [a, b, ans] = H.pick(triples);\n        return {\n          stem: `인수분해 공식을 이용하여 $\\\\sqrt{${a}^{2}-${b}^{2}}$의 값을 구하시오.`,\n          choices: [], answer: String(ans),\n          solution: `$\\\\sqrt{(${a}+${b})(${a}-${b})}=\\\\sqrt{${a + b}\\\\times ${a - b}}=\\\\sqrt{${ans * ans}}=${ans}$이다.`,\n          svg: ''\n        };\n      }\n      if (mode === 'perfSq') {\n        const isPlus = H.randInt(0, 1) === 1;\n        const d = H.randInt(2, 9);\n        const base = H.pick([30, 40, 50, 60, 70, 80, 90, 100]);\n        const a = isPlus ? base - d : base + d;\n        const ans = base * base;\n        const expr = isPlus\n          ? `${a}^{2}+2\\\\times ${a}\\\\times ${d}+${d}^{2}`\n          : `${a}^{2}-2\\\\times ${a}\\\\times ${d}+${d}^{2}`;\n        return {\n          stem: `인수분해 공식을 이용하여 $${expr}$의 값을 구하시오.`,\n          choices: [], answer: String(ans),\n          solution: `$(${a}${isPlus ? '+' : '-'}${d})^{2}=${base}^{2}=${ans}$이다.`,\n          svg: ''\n        };\n      }\n      if (mode === 'altSumSq') {\n        // n^2 - (n-1)^2 + (n-2)^2 - (n-3)^2 + (n-4)^2 - (n-5)^2 = 6n - 15\n        const n = H.randInt(10, 25);\n        const ans = 6 * n - 15;\n        const expr = `${n}^{2}-${n - 1}^{2}+${n - 2}^{2}-${n - 3}^{2}+${n - 4}^{2}-${n - 5}^{2}`;\n        return {\n          stem: `인수분해 공식을 이용하여 $${expr}$의 값을 구하시오.`,\n          choices: [], answer: String(ans),\n          solution: `$(${n}+${n - 1})+(${n - 2}+${n - 3})+(${n - 4}+${n - 5})=${ans}$이다.`,\n          svg: ''\n        };\n      }\n      // fracNumMC: (n^2 - 1) / (n*(n+1) + n + 1) = (n-1)(n+1) / ((n+1)^2) = (n-1)/(n+1)\n      const n = H.randInt(2002, 2026);\n      const f = H.frac(n - 1, n + 1);\n      const corr = `$${H.fmtFrac(f)}$`;\n      const dists = [\n        `$${H.fmtFrac(H.frac(n, n + 1))}$`,\n        `$${H.fmtFrac(H.frac(n - 1, n))}$`,\n        `$${H.fmtFrac(H.frac(n + 1, n - 1))}$`,\n        `$${H.fmtFrac(H.frac(n - 2, n + 1))}$`,\n        `$1$`\n      ];\n      const mc = H.buildMC(corr, dists);\n      return {\n        stem: `인수분해 공식을 이용하여 $\\\\dfrac{${n}^{2}-1}{${n}\\\\times ${n + 1}+${n}+1}$의 값을 고르시오.`,\n        choices: mc.choices, answer: mc.answer,\n        solution: `$\\\\dfrac{(${n}-1)(${n}+1)}{(${n}+1)^{2}}=\\\\dfrac{${n - 1}}{${n + 1}}=${H.fmtFrac(f)}$이다.`,\n        svg: ''\n      };\n    },\n\n    // 12. 인수분해를 이용한 식의 값 (2_5-051..096)\n    evalByFactor(PT, H, v) {\n      const mode = v.mode || 'perfSqInt';\n      const P = _P32;\n      if (mode === 'perfSqInt') {\n        const useRad = H.randInt(0, 1) === 1;\n        if (useRad) {\n          const a = H.randInt(1, 6), r = H.pick([2, 3, 5, 6, 7, 10]);\n          const sgn = H.pick([1, -1]);\n          const c = H.randInt(-5, 5);\n          // x = a + sgn*sqrt(r) -> (x - a)^2 + c = r + c\n          const poly = P.fmtPoly([[1, 'x^{2}'], [-2 * a, 'x'], [a * a + c, '']], H);\n          const ans = r + c;\n          return {\n            stem: `$x=${a}${sgn > 0 ? '+' : '-'}\\\\sqrt{${r}}$일 때, $${poly}$의 값을 구하시오.`,\n            choices: [], answer: String(ans),\n            solution: `$(x-${a})^{2}${c === 0 ? '' : (c > 0 ? '+' + c : c)}=(${sgn > 0 ? '' : '-'}\\\\sqrt{${r}})^{2}${c === 0 ? '' : (c > 0 ? '+' + c : c)}=${ans}$이다.`,\n            svg: ''\n          };\n        }\n        const base = H.pick([50, 60, 70, 80, 90, 100]);\n        const d = H.randNonZero(-6, 6);\n        const x = base - d;\n        const poly = P.fmtPoly([[1, 'x^{2}'], [2 * d, 'x'], [d * d, '']], H);\n        const ans = base * base;\n        return {\n          stem: `$x=${x}$일 때, $${poly}$의 값을 구하시오.`,\n          choices: [], answer: String(ans),\n          solution: `$(x${d > 0 ? '+' + d : d})^{2}=${base}^{2}=${ans}$이다.`,\n          svg: ''\n        };\n      }\n      if (mode === 'xyPerfSq') {\n        // x = sqrt(r) + d, y = sqrt(r) - d -> x^2 - 2xy + y^2 = (x-y)^2 = 4d^2\n        const r = H.pick([2, 3, 5, 6, 7, 10]), d = H.randInt(2, 8);\n        const ans = 4 * d * d;\n        return {\n          stem: `$x=\\\\sqrt{${r}}+${d}$, $y=\\\\sqrt{${r}}-${d}$일 때, $x^{2}-2xy+y^{2}$의 값을 구하시오.`,\n          choices: [], answer: String(ans),\n          solution: `$(x-y)^{2}=(${2 * d})^{2}=${ans}$이다.`,\n          svg: ''\n        };\n      }\n      if (mode === 'xyDiffSqMC') {\n        const a = H.randInt(2, 7), r = H.pick([2, 3, 5, 6, 7]);\n        // x = a + sqrt(r), y = a - sqrt(r) -> x^2 - y^2 = (2a)(2sqrt(r)) = 4a*sqrt(r)\n        const corr = `$${P.fmtRadBin(0, 4 * a, r)}$`;\n        const dists = [\n          `$${P.fmtRadBin(0, 2 * a, r)}$`,\n          `$${P.fmtRadBin(0, -4 * a, r)}$`,\n          `$${4 * a * r}$`,\n          `$${P.fmtRadBin(0, 4 * a + 2, r)}$`,\n          `$${P.fmtRadBin(0, 8 * a, r)}$`\n        ];\n        const mc = H.buildMC(corr, dists);\n        return {\n          stem: `$x=${a}+\\\\sqrt{${r}}$, $y=${a}-\\\\sqrt{${r}}$일 때, $x^{2}-y^{2}$의 값을 고르시오.`,\n          choices: mc.choices, answer: mc.answer,\n          solution: `$(x+y)(x-y)=${2 * a}\\\\times 2\\\\sqrt{${r}}=${corr.slice(1, -1)}$이다.`,\n          svg: ''\n        };\n      }\n      if (mode === 'groupSum') {\n        const S = H.randInt(4, 15), D = H.randInt(2, 10), k = H.randNonZero(-6, 6);\n        const ans = S * (D + k);\n        const expr = P.fmtPoly([[1, 'x^{2}'], [-1, 'y^{2}'], [k, 'x'], [k, 'y']], H);\n        return {\n          stem: `$x+y=${S}$, $x-y=${D}$일 때, $${expr}$의 값을 구하시오.`,\n          choices: [], answer: String(ans),\n          solution: `$(x+y)(x-y${k > 0 ? '+' + k : k})=${S}\\\\times(${D + k})=${ans}$이다.`,\n          svg: ''\n        };\n      }\n      if (mode === 'solveDiff') {\n        // x^2 + 2kx + k^2 - y^2 = (x+y+k)(x-y+k) = M, x+y = A -> x-y = M/(A+k) - k\n        const k = H.randInt(1, 5), A = H.randInt(2, 8);\n        const diff = H.randInt(2, 12);\n        const M = (A + k) * (diff + k);\n        const expr = P.fmtPoly([[1, 'x^{2}'], [2 * k, 'x'], [k * k, ''], [-1, 'y^{2}']], H);\n        return {\n          stem: `$${expr}=${M}$, $x+y=${A}$일 때, $x-y$의 값을 구하시오.`,\n          choices: [], answer: String(diff),\n          solution: `$(x+y+${k})(x-y+${k})=${M}$이므로 $${A + k}(x-y+${k})=${M}$에서 $x-y+${k}=${diff + k}$, 즉 $x-y=${diff}$이다.`,\n          svg: ''\n        };\n      }\n      // pmMC: a+b = S, ab = P -> a^2 - b^2 + k(a - b) = (a-b)(a+b+k), where (a-b)^2 = S^2 - 4P = m^2\n      const a = H.randInt(3, 10), b = H.randInt(1, a - 1);\n      const S = a + b, Pval = a * b, k = H.randInt(1, 6);\n      const val = (a - b) * (S + k);\n      const corr = `$\\\\pm ${val}$`;\n      const dists = [`$${val}$`, `$-${val}$`, `$\\\\pm ${(a - b) * S}$`, `$\\\\pm ${val + S}$`, `$\\\\pm ${Math.abs(val - k)}$`];\n      const mc = H.buildMC(corr, dists);\n      return {\n        stem: `$a+b=${S}$, $ab=${Pval}$일 때, $a^{2}-b^{2}+${k}a-${k}b$의 값으로 가능한 것을 모두 나타낸 것을 고르시오.`,\n        choices: mc.choices, answer: mc.answer,\n        solution: `$(a-b)^{2}=${S}^{2}-4\\\\times ${Pval}=${(a - b) * (a - b)}$이므로 $a-b=\\\\pm ${a - b}$이고, $(a-b)(a+b+${k})=\\\\pm ${val}$이다.`,\n        svg: ''\n      };\n    }\n  };\n})();"+'\n}')(S,S);
const FN={};
FN["y91030093"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"introExpand\"](PT, H, {\"mode\":\"mono\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030094"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"introExpand\"](PT, H, {\"mode\":\"sq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030095"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"introExpand\"](PT, H, {\"mode\":\"bi\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030096"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorCount\"](PT, H, {\"mode\":\"basic\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030097"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorCount\"](PT, H, {\"mode\":\"diffSq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030098"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorCount\"](PT, H, {\"mode\":\"group\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030099"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"commonFactor\"](PT, H, {\"mode\":\"mono2\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030100"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"commonFactor\"](PT, H, {\"mode\":\"mono3\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030101"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"commonFactor\"](PT, H, {\"mode\":\"group2\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030102"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"commonFactor\"](PT, H, {\"mode\":\"polyCommon\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030103"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"perfectSqBlank\"](PT, H, {\"mode\":\"const\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030104"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"perfectSqBlank\"](PT, H, {\"mode\":\"midInt\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030105"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"perfectSqBlank\"](PT, H, {\"mode\":\"midFrac\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030106"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorPerfectSq\"](PT, H, {\"mode\":\"monic\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030107"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorPerfectSq\"](PT, H, {\"mode\":\"negMonic\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030108"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorPerfectSq\"](PT, H, {\"mode\":\"frac\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030109"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorPerfectSq\"](PT, H, {\"mode\":\"gen\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030110"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorPerfectSq\"](PT, H, {\"mode\":\"commonPerf\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030111"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorDiffSq\"](PT, H, {\"mode\":\"basic\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030112"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorDiffSq\"](PT, H, {\"mode\":\"xy\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030113"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorDiffSq\"](PT, H, {\"mode\":\"frac\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030114"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorDiffSq\"](PT, H, {\"mode\":\"common\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030115"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorDiffSq\"](PT, H, {\"mode\":\"shift\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030116"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"sumProdPair\"](PT, H, {});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030117"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorQuadratic\"](PT, H, {\"mode\":\"monic\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030118"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorQuadratic\"](PT, H, {\"mode\":\"monicXY\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030119"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorQuadratic\"](PT, H, {\"mode\":\"common\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030120"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorQuadratic\"](PT, H, {\"mode\":\"genXY\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030121"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorQuadratic\"](PT, H, {\"mode\":\"gen\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030122"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorQuadratic\"](PT, H, {\"mode\":\"commonXY\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030123"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorGrouping\"](PT, H, {\"mode\":\"g22\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030124"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorGrouping\"](PT, H, {\"mode\":\"cubic\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030125"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorGrouping\"](PT, H, {\"mode\":\"g31\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030126"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorGrouping\"](PT, H, {\"mode\":\"diffLin\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030127"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorSubst\"](PT, H, {\"mode\":\"subDiffSq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030128"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorSubst\"](PT, H, {\"mode\":\"subQuad\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030129"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorSubst\"](PT, H, {\"mode\":\"subProd\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030130"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorSubst\"](PT, H, {\"mode\":\"fourLin\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030131"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"factorSubst\"](PT, H, {\"mode\":\"twoVarQuad\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030132"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"numCalcFactor\"](PT, H, {\"mode\":\"common\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030133"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"numCalcFactor\"](PT, H, {\"mode\":\"diffSq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030134"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"numCalcFactor\"](PT, H, {\"mode\":\"sqrtDiffSq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030135"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"numCalcFactor\"](PT, H, {\"mode\":\"perfSq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030136"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"numCalcFactor\"](PT, H, {\"mode\":\"fracNumMC\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030137"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"numCalcFactor\"](PT, H, {\"mode\":\"altSumSq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030138"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"evalByFactor\"](PT, H, {\"mode\":\"perfSqInt\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030139"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"evalByFactor\"](PT, H, {\"mode\":\"xyDiffSqMC\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030140"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"evalByFactor\"](PT, H, {\"mode\":\"xyPerfSq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030141"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"evalByFactor\"](PT, H, {\"mode\":\"groupSum\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030142"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"evalByFactor\"](PT, H, {\"mode\":\"pmMC\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91030143"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"evalByFactor\"](PT, H, {\"mode\":\"solveDiff\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
const T=Object.keys(FN).map(id=>({id}));const NUM='①②③④⑤';
REGISTER({unit:"m3_expand",types:T,make(t,seed){S.H.setSeed(seed);const q=FN[t]();
 const r={question:String(q.stem||q.question||'').replace(/\$\$/g,'$'),solution:String(q.solution||'').replace(/\$\$/g,'$'),answer:q.answer};
 const fig=q.figure||q.svg;if(fig)r.figure=fig;
 if(q.choices&&q.choices.length){r.choices=q.choices;const a=String(q.answer).split(',').map(x=>NUM.indexOf(x.trim())+1);r.answer=a.length===1?a[0]:String(q.answer);}
 else if(/^-?\d+(\.\d+)?$/.test(String(q.answer)))r.answer=Number(q.answer);
 return r;}});})();
})(REGISTER,H);
