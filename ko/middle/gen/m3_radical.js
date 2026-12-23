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
  ;
  T.push({
    id: 'c1m3radicaln023', gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const a = R.pick([2, 3, 5, 6, 7]), k = R.int(2, 6);
        const b = a * k * k, ans = a * k;
        return {
          question: `다음을 간단히 하세요.\n$\\sqrt{${a}}\\sqrt{${b}}$`,
          answer: ans,
          solution: `$\\sqrt{${a}}\\sqrt{${b}}=\\sqrt{${a}\\times ${b}}=\\sqrt{${ans * ans}}=${ans}$이다.`
        };
      }
      if (mode === 1) {
        const c1 = R.nz(-5, 5), c2 = R.int(2, 6);
        const [p, q] = R.sample([2, 3, 5, 7, 11], 2);
        const s1 = (c1 < 0 ? `(${c1}\\sqrt{${p}})` : `${c1 === 1 ? '' : c1}\\sqrt{${p}}`);
        const s2 = `${c2}\\sqrt{${q}}`;
        const ca = c1 * c2, ra = p * q;
        const ans = `$${ca}\\sqrt{${ra}}$`;
        const wr = [`$${-ca}\\sqrt{${ra}}$`, `$${c1 + c2}\\sqrt{${ra}}$`, `$${ca}\\sqrt{${p + q}}$`, `$${ca * p}\\sqrt{${q}}$`, `$${ca + 1}\\sqrt{${ra}}$`];
        const ch = H.choices(R, ans, wr);
        return {
          question: `다음을 간단히 한 것을 고르세요.\n$${s1}\\times ${s2}$`,
          choices: ch.choices, answer: ch.answer,
          solution: `$${s1}\\times ${s2}=(${c1}\\times ${c2})\\sqrt{${p}\\times ${q}}=${ca}\\sqrt{${ra}}$이다.`
        };
      }
      const k = R.int(1, 5), a = R.pick([2, 5, 10]);
      const n1 = a * k, n2 = (10 / a) * k;
      const d = (n2 / 10).toFixed(1);
      const ans = k;
      return {
        question: `다음을 간단히 하세요.\n$\\sqrt{${n1}}\\times \\sqrt{${d}}$`,
        answer: ans,
        solution: `$\\sqrt{${n1}}\\times \\sqrt{${d}}=\\sqrt{${n1}\\times \\frac{${n2}}{10}}=\\sqrt{${k * k}}=${ans}$이다.`
      };
    }
  });
  ;
  ;
  ;
  ;
  ;
  T.push({
    id: 'c1m3radicaln029', gen(R) {
      const TBL = [
        [2, 1.414, 20, 4.472], [3, 1.732, 30, 5.477], [5, 2.236, 50, 7.071],
        [6, 2.449, 60, 7.746], [7, 2.646, 70, 8.367], [8, 2.828, 80, 8.944],
        [2.1, 1.449, 21, 4.583], [3.5, 1.871, 35, 5.916], [5.2, 2.28, 52, 7.211]
      ];
      const [a, va, b, vb] = R.pick(TBL);
      const mode = R.int(0, 2);
      if (mode === 0) {
        const useB = R.int(0, 1) === 1;
        const mult = R.pick([10, 100]);
        const base = useB ? b : a, v = useB ? vb : va;
        const n = Math.round(base * mult * mult);
        const ans = Number((v * mult).toFixed(3));
        return {
          question: `$\\sqrt{${a}}=${va}$, $\\sqrt{${b}}=${vb}$일 때, 다음 식의 값을 구하세요.\n$\\sqrt{${n}}$`,
          answer: ans,
          solution: `$\\sqrt{${n}}=\\sqrt{${base}\\times ${mult * mult}}=${mult}\\sqrt{${base}}=${mult}\\times ${v}=${ans}$이다.`
        };
      }
      if (mode === 1) {
        const useB = R.int(0, 1) === 1;
        const div = R.pick([10, 100]);
        const base = useB ? b : a, v = useB ? vb : va;
        const raw = base / (div * div);
        const dec = raw.toFixed(div === 10 ? (base < 10 && !Number.isInteger(base) ? 3 : 2) : (base < 10 && !Number.isInteger(base) ? 5 : 4)).replace(/0+$/, '');
        const ans = Number((v / div).toFixed(6));
        return {
          question: `$\\sqrt{${a}}=${va}$, $\\sqrt{${b}}=${vb}$일 때, 다음 식의 값을 구하세요.\n$\\sqrt{${dec}}$`,
          answer: ans,
          solution: `$\\sqrt{${dec}}=\\sqrt{\\frac{${base}}{${div * div}}}=\\frac{\\sqrt{${base}}}{${div}}=\\frac{${v}}{${div}}=${ans}$이다.`
        };
      }
      const n1 = Math.round(a * 100), n2 = Number((b / 100).toFixed(3));
      const ans = Number((va * 10 + vb / 10).toFixed(4));
      return {
        question: `$\\sqrt{${a}}=${va}$, $\\sqrt{${b}}=${vb}$일 때, 다음 식의 값을 구하세요.\n$\\sqrt{${n1}}+\\sqrt{${n2}}$`,
        answer: ans,
        solution: `$\\sqrt{${n1}}+\\sqrt{${n2}}=10\\sqrt{${a}}+\\frac{\\sqrt{${b}}}{10}=${Number((va * 10).toFixed(3))}+${Number((vb / 10).toFixed(4))}=${ans}$이다.`
      };
    }
  });
  ;
  T.push({
    id: 'c1m3radicaln031', gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const p = R.pick([2, 3, 5]), q = R.pick([2, 3, 5, 7]), r = R.pick([2, 3, 5, 6, 7]);
        const a = p * r, b = q, c = p * q;
        const ans = `$\\sqrt{${r}}$`;
        const wr = [`$\\sqrt{${r * p}}$`, `$${r}$`, `$\\frac{\\sqrt{${r}}}{${p}}$`, `$\\sqrt{${r + 1}}$`, `$-\\sqrt{${r}}$`];
        const ch = H.choices(R, ans, wr);
        return {
          question: `다음을 간단히 한 것을 고르세요.\n$\\sqrt{${a}}\\times \\sqrt{${b}}\\div \\sqrt{${c}}$`,
          choices: ch.choices, answer: ch.answer,
          solution: `$\\sqrt{${a}}\\times \\sqrt{${b}}\\div \\sqrt{${c}}=\\sqrt{\\frac{${a}\\times ${b}}{${c}}}=\\sqrt{${r}}$이다.`
        };
      }
      if (mode === 1) {
        const c1 = R.nz(-5, 5), k = R.int(2, 4);
        const p = R.pick([2, 3, 5]), q = R.pick([2, 3, 5]);
        const a = k * k * p * q, b = p, c = q;
        const ans = c1 * k * q;
        const t1 = c1 < 0 ? `(${c1}\\sqrt{${a}})` : `${c1 === 1 ? '' : c1}\\sqrt{${a}}`;
        return {
          question: `다음을 계산하세요.\n$${t1}\\div \\sqrt{${b}}\\times \\sqrt{${c}}$`,
          answer: ans,
          solution: `$${t1}\\div \\sqrt{${b}}\\times \\sqrt{${c}}=${c1}\\sqrt{\\frac{${a}\\times ${c}}{${b}}}=${c1}\\sqrt{${(k * q) * (k * q)}}=${ans}$이다.`
        };
      }
      const p = R.pick([2, 3, 5]), q = R.pick([2, 3, 5, 7]), d1 = R.int(2, 5), d2 = R.int(2, 5);
      if (d1 === d2) return this.gen(R);
      const g = H.gcd(d2, d1);
      const num = d2 / g, den = d1 / g;
      const ans = den === 1 ? `$${num === 1 ? '' : num}\\sqrt{${p}}$` : `$\\frac{${num === 1 ? '' : num}\\sqrt{${p}}}{${den}}$`;
      const wr = [`$\\frac{\\sqrt{${p * q}}}{${d1 * d2}}$`, `$\\frac{${d1}\\sqrt{${p}}}{${d2}}$`, `$${d1 * d2}\\sqrt{${p}}$`, `$-` + ans.slice(1), `$\\frac{\\sqrt{${q}}}{${d1}}$`];
      const ch = H.choices(R, ans, wr);
      return {
        question: `다음을 간단히 한 것을 고르세요.\n$\\frac{1}{${d1}}\\times \\sqrt{${p * q}}\\div \\frac{\\sqrt{${q}}}{${d2}}$`,
        choices: ch.choices, answer: ch.answer,
        solution: `주어진 식은 $\\frac{1}{${d1}}\\times \\sqrt{${p * q}}\\times \\frac{${d2}}{\\sqrt{${q}}}=` + ans.slice(1, -1) + `$이다.`
      };
    }
  });
  ;
  return { unit: 'm3_radical', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m3radicaln023","c1m3radicaln031"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const R1 = (c, r) => H.poly([[c, `\\sqrt{${r}}`]]);
  const R2 = (c1, r1, c2, r2) => H.poly([[c1, `\\sqrt{${r1}}`], [c2, `\\sqrt{${r2}}`]]);
  const IR = (a, b, r) => H.poly([[a, ''], [b, `\\sqrt{${r}}`]]);

  T.push({ id: 'c1m3radicaln033', gen(R) {
    const f = R.int(0, 2), r1 = R.pick([2, 3, 5, 6, 7, 11, 13]);
    let r2 = R.pick([2, 3, 5, 6, 7]); if (r2 === r1) r2 = r1 === 2 ? 3 : 2;
    let expr, ans, wr;
    if (f === 0) {
      const a = R.nz(-8, 9), b = R.nz(-8, 9);
      const s = a + b || a + b + 1, b2 = s - a;
      expr = R1(a, r1) + H.sign(R1(b2, r1));
      ans = `$${R1(s, r1)}$`;
      wr = [s + 1, s - 1, s + 2, -s, a - b2, s + 3, s - 2, s + 4].map(x => `$${R1(x || 9, r1)}$`);
    } else if (f === 1) {
      const a = R.nz(-6, 7), b = R.nz(-6, 7), c = R.nz(-6, 7);
      const s = a + b + c || a + b + c + 1, c2 = s - a - b;
      expr = R1(a, r1) + H.sign(R1(b, r1)) + H.sign(R1(c2, r1));
      ans = `$${R1(s, r1)}$`;
      wr = [s + 1, s - 1, s + 2, -s, a + b - c2, s + 3, s - 2, s + 5].map(x => `$${R1(x || 9, r1)}$`);
    } else {
      const a = R.nz(-6, 6), b = R.nz(-6, 6), c = R.nz(-6, 6), d = R.nz(-6, 6);
      const s1 = a + c || 1, c2 = s1 - a, s2 = b + d || 1, d2 = s2 - b;
      expr = R1(a, r1) + H.sign(R1(b, r2)) + H.sign(R1(c2, r1)) + H.sign(R1(d2, r2));
      ans = `$${R2(s1, r1, s2, r2)}$`;
      wr = [[s1 + 1, s2], [s1 - 1, s2], [s1, s2 + 1], [s1, s2 - 1], [-s1, s2], [s1, -s2], [s1 + 2, s2 + 1], [s1 - 2, s2 - 1]].map(([x, y]) => `$${R2(x || 7, r1, y || 7, r2)}$`);
    }
    const ch = H.choices(R, ans, wr);
    return { question: `다음을 계산하세요.\n$${expr}$`, choices: ch.choices, answer: ch.answer, solution: `근호 안의 수가 같은 것끼리 모아서 계산하면 $${expr}=${ans.slice(1, -1)}$이다.` };
  } });

  T.push({ id: 'c1m3radicaln034', gen(R) {
    const f = R.int(0, 2), b1 = R.pick([2, 3, 5, 6, 7]);
    let b2 = R.pick([2, 3, 5, 7]); if (b2 === b1) b2 = b1 === 2 ? 3 : 2;
    let expr, step, ans, wr;
    if (f === 0) {
      const k1 = R.int(2, 5), k2 = R.int(1, 5), sg = R.pick([1, -1]);
      const s = k1 + sg * k2 || k1 + sg * (k2 + 1), k2f = sg * (s - k1);
      expr = `\\sqrt{${k1 * k1 * b1}}${sg > 0 ? '+' : '-'}\\sqrt{${k2f * k2f * b1}}`;
      step = R1(k1, b1) + H.sign(R1(sg * k2f, b1));
      ans = `$${R1(s, b1)}$`;
      wr = [s + 1, s - 1, s + 2, -s, k1 + k2f, s + 3, s - 2, s + 4].map(x => `$${R1(x || 8, b1)}$`);
    } else if (f === 1) {
      const k1 = R.int(2, 5), k2 = R.int(2, 4), k3 = R.int(1, 4), s1 = R.pick([1, -1]), s2 = R.pick([1, -1]);
      let s = k1 + s1 * k2 + s2 * k3; if (!s) s += s2; const k3f = s2 * (s - k1 - s1 * k2);
      expr = `\\sqrt{${k1 * k1 * b1}}${s1 > 0 ? '+' : '-'}\\sqrt{${k2 * k2 * b1}}${s2 > 0 ? '+' : '-'}\\sqrt{${k3f * k3f * b1}}`;
      step = R1(k1, b1) + H.sign(R1(s1 * k2, b1)) + H.sign(R1(s2 * k3f, b1));
      ans = `$${R1(s, b1)}$`;
      wr = [s + 1, s - 1, s + 2, -s, s + 3, s - 2, s + 4, s - 3].map(x => `$${R1(x || 9, b1)}$`);
    } else {
      const k1 = R.int(2, 4), k2 = R.int(1, 3), k3 = R.int(2, 4), k4 = R.int(1, 3);
      const c1 = k1 - k2 || 1, k2f = k1 - c1, c2 = k3 + k4;
      expr = `\\sqrt{${k1 * k1 * b1}}-${R1(k2f, b1)}+\\sqrt{${k3 * k3 * b2}}+${R1(k4, b2)}`;
      step = `${R1(k1, b1)}-${R1(k2f, b1)}+${R1(k3, b2)}+${R1(k4, b2)}`;
      ans = `$${R2(c1, b1, c2, b2)}$`;
      wr = [[c1 + 1, c2], [c1 - 1, c2], [c1, c2 + 1], [c1, c2 - 1], [-c1, c2], [c1, -c2], [c1 + 2, c2], [c1, c2 + 2]].map(([x, y]) => `$${R2(x || 5, b1, y || 5, b2)}$`);
    }
    const ch = H.choices(R, ans, wr);
    return { question: `다음 식을 간단히 하세요.\n$${expr}$`, choices: ch.choices, answer: ch.answer, solution: `근호 안의 제곱인 인수를 근호 밖으로 꺼내어 계산하면 $${expr}=${step}=${ans.slice(1, -1)}$이다.` };
  } });

  T.push({ id: 'c1m3radicaln035', gen(R) {
    const f = R.int(0, 2), b = R.pick([2, 3, 5, 7]);
    let expr, ans, wr, sol;
    if (f === 0) {
      const k = R.int(1, 4), a = k * b, c = R.nz(-3, 4);
      const num = k + c || k + c + 1, cf = num - k;
      expr = `\\frac{${a}}{\\sqrt{${b}}}${H.sign(R1(cf, b))}`;
      ans = `$${H.poly([[num, `\\sqrt{${b}}`, b]])}$`;
      wr = [num + 1, num - 1, num + 2, -num, num + b, num - b, num + 3, num + 4].map(x => `$${H.poly([[x || 9, `\\sqrt{${b}}`, b]])}$`);
      sol = `분모를 유리화하여 계산하면 $${expr}=\\frac{${R1(a, b)}}{${b}}${H.sign(R1(cf, b))}=${ans.slice(1, -1)}$이다.`;
    } else if (f === 1) {
      const m = R.int(2, 6), k = R.int(2, 5), sg = R.pick([1, -1]);
      const s = m + sg * k || m + sg * (k + 1), kf = sg * (s - m);
      expr = `\\frac{${m * b}}{\\sqrt{${b}}}${sg > 0 ? '+' : '-'}\\sqrt{${kf * kf * b}}`;
      ans = `$${R1(s, b)}$`;
      wr = [s + 1, s - 1, s + 2, -s, m - sg * kf, s + 3, s - 2, s + 4].map(x => `$${R1(x || 8, b)}$`);
      sol = `분모를 유리화하고 근호 안을 간단히 하면 $${expr}=${R1(m, b)}${H.sign(R1(sg * kf, b))}=${ans.slice(1, -1)}$이다.`;
    } else {
      const b2 = b === 2 ? 3 : 2, k1 = R.int(2, 4), m1 = R.int(1, 3), m2 = R.int(1, 3), k2 = R.int(2, 4);
      const c1 = k1 - m1 || 1, m1f = k1 - c1, c2 = k2 - m2 || 1, m2f = k2 - c2;
      expr = `\\sqrt{${k1 * k1 * b}}-\\frac{${m1f * b}}{\\sqrt{${b}}}-\\frac{${m2f * b2}}{\\sqrt{${b2}}}+\\sqrt{${k2 * k2 * b2}}`;
      ans = `$${R2(c1, b, c2, b2)}$`;
      wr = [[c1 + 1, c2], [c1 - 1, c2], [c1, c2 + 1], [c1, c2 - 1], [-c1, c2], [c1, -c2], [c1 + 2, c2], [c1, c2 + 2]].map(([x, y]) => `$${R2(x || 5, b, y || 5, b2)}$`);
      sol = `분모를 유리화하여 정리하면 $${expr}=${R1(k1, b)}-${R1(m1f, b)}-${R1(m2f, b2)}+${R1(k2, b2)}=${ans.slice(1, -1)}$이다.`;
    }
    const ch = H.choices(R, ans, wr);
    return { question: `다음 식을 간단히 하세요.\n$${expr}$`, choices: ch.choices, answer: ch.answer, solution: sol };
  } });

  T.push({ id: 'c1m3radicaln036', gen(R) {
    const f = R.int(0, 2);
    let expr, ans, wr, sol;
    if (f === 0) {
      const b = R.pick([2, 3, 5, 7]), c = R.pick([2, 3, 5]).filter ? R.pick([2, 3, 5]) : 2;
      const c2 = c === b ? (b === 2 ? 3 : 2) : c, a = R.int(1, 4), k = R.int(1, 3), sg = R.pick([1, -1]);
      const p1 = a * b, p2 = sg * a * k * b;
      expr = `${R1(a, b)}\\left(\\sqrt{${b}}${H.sign(R1(sg * k, b * c2))}\\right)`;
      ans = `$${IR(p1, p2, c2)}$`;
      wr = [[p1 + b, p2], [p1 - b, p2], [p1, -p2], [p1, p2 + a], [p1, p2 - a], [a, p2], [p1 + 1, p2], [p1, p2 + 2]].map(([x, y]) => `$${IR(x || 5, y || 5, c2)}$`);
      sol = `분배법칙을 이용하여 전개하면 $${expr}=${p1}${H.sign(R1(p2, c2))}$이다.`;
    } else if (f === 1) {
      const b = R.pick([2, 3, 5, 7]), c = b === 2 ? 3 : 2, k1 = R.int(2, 6), k2 = R.int(1, 4), sg = R.pick([1, -1]);
      expr = `\\left(\\sqrt{${k1 * k1 * b}}${sg > 0 ? '+' : '-'}\\sqrt{${k2 * k2 * b * c}}\\right)\\div\\sqrt{${b}}`;
      ans = `$${IR(k1, sg * k2, c)}$`;
      wr = [[k1 + 1, sg * k2], [k1 - 1, sg * k2], [k1, -sg * k2], [k1, sg * (k2 + 1)], [k1 + 2, sg * k2], [k1, sg * (k2 + 2)], [-k1, sg * k2], [k1 + 3, sg * k2]].map(([x, y]) => `$${IR(x || 7, y || 5, c)}$`);
      sol = `분배법칙을 이용하여 나누면 $${expr}=\\sqrt{${k1 * k1}}${sg > 0 ? '+' : '-'}\\sqrt{${k2 * k2 * c}}=${ans.slice(1, -1)}$이다.`;
    } else {
      const b = R.pick([2, 3, 5]), c = b === 2 ? 3 : 2, k1 = R.int(1, 3), k2 = R.int(1, 3), m1 = R.int(1, 3), m2 = R.int(1, 3);
      const s1 = k1 * b + m2 * c, s2 = k2 - m1 || 1, k2f = m1 + s2;
      expr = `\\sqrt{${b}}\\left(${R1(k1, b)}+${R1(k2f, c)}\\right)-\\sqrt{${c}}\\left(${R1(m1, b)}-${R1(m2, c)}\\right)`;
      ans = `$${IR(s1, s2, b * c)}$`;
      wr = [[s1 + 1, s2], [s1 - 1, s2], [s1, -s2], [s1, s2 + 1], [s1, s2 - 1], [k1 * b - m2 * c, s2], [s1 + 2, s2], [s1, s2 + 2]].map(([x, y]) => `$${IR(x || 8, y || 4, b * c)}$`);
      sol = `각 괄호를 전개하여 정리하면 $${expr}=${k1 * b}+${R1(k2f, b * c)}-${R1(m1, b * c)}+${m2 * c}=${ans.slice(1, -1)}$이다.`;
    }
    const ch = H.choices(R, ans, wr);
    return { question: `다음 식을 간단히 하세요.\n$${expr}$`, choices: ch.choices, answer: ch.answer, solution: sol };
  } });

  ;

  T.push({ id: 'c1m3radicaln038', gen(R) {
    const f = R.int(0, 2);
    let expr, ans, wr, sol;
    if (f === 0) {
      const a = R.pick([2, 3, 5]), b = R.pick([2, 3, 5, 7].filter(x => x !== a)), k = R.int(1, 5), sg = R.pick([1, -1]);
      const s = k + sg, r = a * b;
      expr = `${R1(k, r)}${sg > 0 ? '+' : '-'}\\sqrt{${a}}\\times\\sqrt{${b}}`;
      ans = `$${R1(s, r)}$`;
      wr = [s + 1, s - 1, s + 2, -s, k + 2, s + 3, s - 2, s + 4].map(x => `$${R1(x || 7, r)}$`);
      sol = `곱셈을 먼저 계산하면 $${expr}=${R1(k, r)}${H.sign(R1(sg, r))}=${ans.slice(1, -1)}$이다.`;
    } else if (f === 1) {
      const a = R.pick([2, 3, 5]), b = R.pick([2, 3, 5].filter(x => x !== a)), m = R.int(2, 4), k = R.int(1, 4);
      const s = m + k;
      expr = `\\sqrt{${m * m * a}}\\div\\frac{1}{\\sqrt{${b}}}+${R1(k, a * b)}`;
      ans = `$${R1(s, a * b)}$`;
      wr = [s + 1, s - 1, s + 2, m - k || 9, -s, s + 3, s - 2, s + 4].map(x => `$${R1(x || 8, a * b)}$`);
      sol = `나눗셈을 곱셈으로 바꾸어 계산하면 $${expr}=${R1(m, a * b)}+${R1(k, a * b)}=${ans.slice(1, -1)}$이다.`;
    } else {
      const a = R.pick([2, 3]), b = R.pick([5, 7]), p = R.int(2, 5), q = R.int(2, 5), k = R.int(1, 4);
      const c1 = q - p || 1, qf = b + c1, c2 = p + k;
      expr = `\\left(${R1(p * b, a)}+${R1(qf * a, b)}\\right)\\div\\sqrt{${a * b}}+\\sqrt{${b}}\\left(${k}-\\sqrt{${a * b}}\\right)`;
      ans = `$${R2(c2, b, c1, a)}$`;
      wr = [[c2 + 1, c1], [c2 - 1, c1], [c2, c1 + 1], [c2, c1 - 1], [c2, -c1], [-c2, c1], [c2 + 2, c1], [c2, c1 + 2]].map(([x, y]) => `$${R2(x || 6, b, y || 5, a)}$`);
      sol = `분배법칙을 이용하여 각각 전개한 뒤 정리하면 $${expr}=${R1(p, b)}+${R1(qf, a)}+${R1(k, b)}-${R1(b, a)}=${ans.slice(1, -1)}$이다.`;
    }
    const ch = H.choices(R, ans, wr);
    return { question: `다음 식을 간단히 하세요.\n$${expr}$`, choices: ch.choices, answer: ch.answer, solution: sol };
  } });

  ;

  ;

  ;

  ;

  ;

  return { unit: 'm3_radical', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m3radicaln033","c1m3radicaln034","c1m3radicaln035","c1m3radicaln036","c1m3radicaln038"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
  const SF = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15];
  const PR = [2, 3, 5, 7, 11, 13];
  const rTex = (c, b, d = 1) => {
    if (c === 0) return '0';
    const g = H.gcd(c, d); c /= g; d /= g;
    if (d < 0) { c = -c; d = -d; }
    const sg = c < 0 ? '-' : '';
    const ac = Math.abs(c);
    const num = b === 1 ? String(ac) : (ac === 1 ? `\\sqrt{${b}}` : `${ac}\\sqrt{${b}}`);
    return d === 1 ? sg + num : `${sg}\\frac{${num}}{${d}}`;
  };
  const rSum = (terms) => {
    let out = '';
    for (const [c, b, d = 1] of terms) {
      if (c === 0) continue;
      const t = rTex(c, b, d);
      out += out && !t.startsWith('-') ? '+' + t : t;
    }
    return out || '0';
  };
  ;


  T.push({
    id: 'm3radical01', gen(R) {
      const mode = R.int(1, 4);
      if (mode === 1) {
        const a = R.pick([2, 3, 4, 6, 7, 8, 9]), b = R.pick([2, 3, 4, 6, 7, 8, 9]);
        const x = (a * a / 10).toFixed(1), y = (b * b / 10).toFixed(1);
        const ans = (a * b) / 10;
        return {
          question: `$\\sqrt{${x}} \\times \\sqrt{${y}}$의 값을 구하세요.`,
          answer: ans,
          solution: `$\\sqrt{${x}} \\times \\sqrt{${y}} = \\sqrt{\\frac{${a * a}}{10} \\times \\frac{${b * b}}{10}} = \\frac{${a * b}}{10} = ${ans}$이다.`
        };
      }
      if (mode === 2) {
        const p = R.pick([2, 3, 5, 7]), k = R.int(2, 5);
        const a = p * k * k, dec = (p / 10).toFixed(1);
        const ans = p * k;
        return {
          question: `$\\sqrt{${a * 10}} \\times \\sqrt{${dec}}$의 값을 구하세요.`,
          answer: ans,
          solution: `$\\sqrt{${a * 10}} \\times \\sqrt{${dec}} = \\sqrt{${a * 10} \\times \\frac{${p}}{10}} = \\sqrt{${ans * ans}} = ${ans}$이다.`
        };
      }
      if (mode === 3) {
        const c1 = R.int(2, 6), c2 = R.int(2, 6);
        const [b1, b2] = R.sample(PR, 2);
        const cor = `$${c1 * c2}\\sqrt{${b1 * b2}}$`;
        const w = [
          `$${c1 + c2}\\sqrt{${b1 * b2}}$`, `$${c1 * c2}\\sqrt{${b1 + b2}}$`,
          `$${c1 * c2 * b1}\\sqrt{${b2}}$`, `$${c1 + c2}\\sqrt{${b1 + b2}}$`,
          `$${c1 * c2 + 1}\\sqrt{${b1 * b2}}$`, `$${c1 * c2}\\sqrt{${b1 * b2 + 1}}$`
        ];
        const ch = H.choices(R, cor, w);
        return {
          question: `$${rTex(c1, b1)} \\times ${rTex(c2, b2)}$을 간단히 한 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$${rTex(c1, b1)} \\times ${rTex(c2, b2)} = (${c1} \\times ${c2})\\sqrt{${b1} \\times ${b2}} = ${c1 * c2}\\sqrt{${b1 * b2}}$이다.`
        };
      }
      const [p1, p2, p3] = R.sample([2, 3, 5, 7, 11], 3);
      const ans = p1 * p2 * p3;
      return {
        question: `$\\sqrt{${p1}}\\sqrt{${p2}}\\sqrt{${p3}} = \\sqrt{a}$일 때, 자연수 $a$의 값을 구하세요.`,
        answer: ans,
        solution: `$\\sqrt{${p1}}\\sqrt{${p2}}\\sqrt{${p3}} = \\sqrt{${p1} \\times ${p2} \\times ${p3}} = \\sqrt{${ans}}$이므로 $a = ${ans}$이다.`
      };
    }
  });


  T.push({
    id: 'm3radical02', gen(R) {
      const mode = R.int(1, 4);
      if (mode === 1) {
        const a = R.int(2, 9), b = R.pick(SF), sg = R.pick([1, -1]);
        const n = a * a * b, sStr = sg < 0 ? '-' : '';
        const ans = sg * a + b;
        return {
          question: `$${sStr}\\sqrt{${n}}$을 $a\\sqrt{b}$의 꼴로 나타낼 때, $a+b$의 값을 구하세요. (단, $b$는 가장 작은 자연수이다.)`,
          answer: ans,
          solution: `$${sStr}\\sqrt{${n}} = ${sStr}\\sqrt{${a}^{2} \\times ${b}} = ${sg * a}\\sqrt{${b}}$이므로 $a = ${sg * a}$, $b = ${b}$이고 $a+b = ${ans}$이다.`
        };
      }
      if (mode === 2) {
        const a = R.int(2, 8), b = R.pick(SF), sg = R.pick([1, -1]);
        const sStr = sg < 0 ? '-' : '';
        const ans = a * a * b;
        return {
          question: `$${sStr}${a}\\sqrt{${b}} = ${sStr}\\sqrt{a}$일 때, 양수 $a$의 값을 구하세요.`,
          answer: ans,
          solution: `$${sStr}${a}\\sqrt{${b}} = ${sStr}\\sqrt{${a}^{2} \\times ${b}} = ${sStr}\\sqrt{${ans}}$이므로 $a = ${ans}$이다.`
        };
      }
      if (mode === 3) {
        const a = R.int(2, 9), b = R.pick([2, 3, 5, 6, 7, 10, 11, 13]);
        if (H.gcd(a, b) > 1) return this.gen(R);
        const cor = `$\\sqrt{\\frac{${b}}{${a * a}}}$`;
        const w = [
          `$\\sqrt{\\frac{${b}}{${a}}}$`, `$\\sqrt{\\frac{${b * b}}{${a * a}}}$`,
          `$\\sqrt{\\frac{${a}}{${b}}}$`, `$\\sqrt{\\frac{${a * a}}{${b}}}$`,
          `$\\sqrt{\\frac{${b}}{${a * a + 1}}}$`
        ];
        const ch = H.choices(R, cor, w);
        return {
          question: `$\\frac{\\sqrt{${b}}}{${a}}$를 $\\sqrt{k}$의 꼴로 나타낸 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$\\frac{\\sqrt{${b}}}{${a}} = \\frac{\\sqrt{${b}}}{\\sqrt{${a}^{2}}} = \\sqrt{\\frac{${b}}{${a * a}}}$이다.`
        };
      }
      const b = R.pick([3, 7, 11, 13, 17, 19, 21, 23]);
      const k = R.pick([1, 2, 3]);
      const num = k * k * b;
      if (num >= 100) return this.gen(R);
      const dec = (num / 100).toFixed(2);
      const g = H.gcd(k, 10), aVal = 10 / g;
      return {
        question: `$\\sqrt{${dec}}$을 $\\frac{\\sqrt{b}}{a}$의 꼴로 나타낼 때, 서로소인 두 자연수 $a$, $b$에 대하여 $a+b$의 값을 구하세요. (단, $b$는 가장 작은 자연수이다.)`,
        answer: aVal + b,
        solution: `$\\sqrt{${dec}} = \\sqrt{\\frac{${num}}{100}} = \\frac{${k === 1 ? '' : k}\\sqrt{${b}}}{10} = \\frac{\\sqrt{${b}}}{${aVal}}$이므로 $a = ${aVal}$, $b = ${b}$이고 $a+b = ${aVal + b}$이다.`
      };
    }
  });


  T.push({
    id: 'm3radical03', gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const b = R.pick([2, 3, 5, 6, 7]), q = R.pick(SF);
        const a = b * q, sg = R.pick([1, -1]);
        const sStr = sg < 0 ? '-' : '';
        const cor = `$${rTex(sg, q)}$`;
        const w = [
          `$${rTex(-sg, q)}$`, `$${sg * q}$`, `$${rTex(sg, q + 1)}$`,
          `$${rTex(sg, a - b)}$`, `$${rTex(sg * 2, q)}$`
        ];
        const ch = H.choices(R, cor, w);
        return {
          question: `$${sStr}\\sqrt{${a}} \\div \\sqrt{${b}}$를 간단히 한 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$${sStr}\\sqrt{${a}} \\div \\sqrt{${b}} = ${sStr}\\sqrt{\\frac{${a}}{${b}}} = ${rTex(sg, q)}$이다.`
        };
      }
      if (mode === 2) {
        const c2 = R.int(2, 6), k = R.int(2, 6), c1 = c2 * k;
        const b2 = R.pick([2, 3, 5, 7]), q = R.pick([2, 3, 5, 6, 7]), b1 = b2 * q;
        const cor = `$${k}\\sqrt{${q}}$`;
        const w = [
          `$${k}\\sqrt{${b1}}$`, `$${c1}\\sqrt{${q}}$`, `$${k * q}$`,
          `$${k + 1}\\sqrt{${q}}$`, `$\\frac{${k}}{${q}}\\sqrt{${q}}$`
        ];
        const ch = H.choices(R, cor, w);
        return {
          question: `$${c1}\\sqrt{${b1}} \\div ${c2}\\sqrt{${b2}}$를 간단히 한 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$${c1}\\sqrt{${b1}} \\div ${c2}\\sqrt{${b2}} = \\frac{${c1}}{${c2}}\\sqrt{\\frac{${b1}}{${b2}}} = ${k}\\sqrt{${q}}$이다.`
        };
      }
      const k = R.int(2, 5), c = R.int(2, 4), b = R.pick([2, 3, 5, 6, 7]);
      const m = k * c, a = m * m * b;
      return {
        question: `$-\\sqrt{${a}} \\div (-${c}\\sqrt{${b}})$의 값을 구하세요.`,
        answer: k,
        solution: `$-\\sqrt{${a}} \\div (-${c}\\sqrt{${b}}) = \\frac{\\sqrt{${a}}}{${c}\\sqrt{${b}}} = \\frac{${m}\\sqrt{${b}}}{${c}\\sqrt{${b}}} = ${k}$이다.`
      };
    }
  });


  ;


  T.push({
    id: 'm3radical05', gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const b = R.pick(SF), a = R.int(1, 9), sg = R.pick([1, -1]);
        const sStr = sg < 0 ? '-' : '';
        const cor = `$${rTex(sg * a, b, b)}$`;
        const g = H.gcd(a, b);
        const w = [
          `$${rTex(-sg * a, b, b)}$`, `$${rTex(sg * a, b, b * b)}$`,
          `$${rTex(sg * a * b, b, 1)}$`, `$${rTex(sg, b, a * b)}$`,
          `$${rTex(sg * (a + 1), b, b)}$`, `$${rTex(sg * a, b, b + 1)}$`
        ];
        const ch = H.choices(R, cor, w);
        return {
          question: `$${sStr}\\frac{${a}}{\\sqrt{${b}}}$의 분모를 유리화한 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$${sStr}\\frac{${a}}{\\sqrt{${b}}} = ${sStr}\\frac{${a} \\times \\sqrt{${b}}}{\\sqrt{${b}} \\times \\sqrt{${b}}} = ${rTex(sg * a, b, b)}$이다.`
        };
      }
      if (mode === 2) {
        const [b1, b2] = R.sample([2, 3, 5, 7, 11], 2);
        const c1 = R.int(1, 5), c2 = R.int(2, 5), sg = R.pick([1, -1]);
        if (H.gcd(c1, c2 * b2) > 1) return this.gen(R);
        const sStr = sg < 0 ? '-' : '';
        const numStr = c1 === 1 ? `\\sqrt{${b1}}` : `${c1}\\sqrt{${b1}}`;
        const cor = `$${rTex(sg * c1, b1 * b2, c2 * b2)}$`;
        const w = [
          `$${rTex(sg * c1, b1 * b2, c2)}$`, `$${rTex(sg * c1, b1, c2 * b2)}$`,
          `$${rTex(-sg * c1, b1 * b2, c2 * b2)}$`, `$${rTex(sg * c2, b1 * b2, c1 * b2)}$`,
          `$${rTex(sg * (c1 + 1), b1 * b2, c2 * b2)}$`
        ];
        const ch = H.choices(R, cor, w);
        return {
          question: `$${sStr}\\frac{${numStr}}{${c2}\\sqrt{${b2}}}$의 분모를 유리화한 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$${sStr}\\frac{${numStr}}{${c2}\\sqrt{${b2}}} = ${sStr}\\frac{${numStr} \\times \\sqrt{${b2}}}{${c2}\\sqrt{${b2}} \\times \\sqrt{${b2}}} = ${rTex(sg * c1, b1 * b2, c2 * b2)}$이다.`
        };
      }
      const k = R.int(2, 5), b = R.pick([2, 3, 5, 7]);
      const d = k * k * b, a = R.int(1, 9);
      const cor = `$${rTex(a, b, k * b)}$`;
      const w = [
        `$${rTex(a, d, d)}$` === cor ? `$${rTex(a + 1, b, k * b)}$` : `$${rTex(a, b, d)}$`,
        `$${rTex(a * k, b, b)}$`, `$${rTex(a, b, k)}$`,
        `$${rTex(a + 1, b, k * b)}$`, `$${rTex(a, b, (k + 1) * b)}$`
      ];
      const ch = H.choices(R, cor, w);
      return {
        question: `$\\frac{${a}}{\\sqrt{${d}}}$의 분모를 유리화한 것을 고르세요.`,
        choices: ch.choices, answer: ch.answer,
        solution: `$\\frac{${a}}{\\sqrt{${d}}} = \\frac{${a}}{${k}\\sqrt{${b}}} = \\frac{${a}\\sqrt{${b}}}{${k * b}} = ${rTex(a, b, k * b)}$이다.`
      };
    }
  });


  ;
  ;


  T.push({
    id: 'm3radical07', gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const b = R.pick(PR);
        const c1 = R.int(3, 9), c2 = R.nz(-6, 6), c3 = R.nz(-6, 6);
        const s = c1 + c2 + c3;
        if (s === 0) return this.gen(R);
        const expr = rSum([[c1, b], [c2, b], [c3, b]]);
        const cor = `$${rTex(s, b)}$`;
        const w = [
          `$${rTex(s + 1, b)}$`, `$${rTex(s - 1, b)}$`, `$${rTex(s + 2, b)}$`,
          `$${rTex(-s, b)}$`, `$${rTex(s, b * 3)}$`, `$${s * b}$`
        ];
        const ch = H.choices(R, cor, w);
        return {
          question: `$${expr}$을 계산한 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$${expr} = (${c1}${H.sign(c2)}${H.sign(c3)})\\sqrt{${b}} = ${rTex(s, b)}$이다.`
        };
      }
      if (mode === 2) {
        const [b1, b2] = R.sample(PR, 2);
        const a1 = R.int(2, 7), a2 = R.nz(-6, 6), c1 = R.nz(-6, 6), c2 = R.nz(-6, 6);
        if (a1 + a2 === 0 || c1 + c2 === 0) return this.gen(R);
        const expr = rSum([[a1, b1], [c1, b2], [a2, b1], [c2, b2]]);
        const ans = (a1 + a2) + (c1 + c2);
        return {
          question: `$${expr} = a\\sqrt{${b1}} + b\\sqrt{${b2}}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하세요.`,
          answer: ans,
          solution: `$${expr} = ${rSum([[a1 + a2, b1], [c1 + c2, b2]])}$이므로 $a = ${a1 + a2}$, $b = ${c1 + c2}$이고 $a+b = ${ans}$이다.`
        };
      }
      const b = R.pick([2, 3, 5, 6, 7]);
      const [k1, k2, k3] = R.sample([2, 3, 4, 5, 6], 3);
      const sg2 = R.pick([1, -1]), sg3 = R.pick([1, -1]);
      const s = k1 + sg2 * k2 + sg3 * k3;
      if (s === 0) return this.gen(R);
      const n1 = k1 * k1 * b, n2 = k2 * k2 * b, n3 = k3 * k3 * b;
      const expr = `\\sqrt{${n1}}${sg2 > 0 ? '+' : '-'}\\sqrt{${n2}}${sg3 > 0 ? '+' : '-'}\\sqrt{${n3}}`;
      const cor = `$${rTex(s, b)}$`;
      const w = [
        `$${rTex(s + 1, b)}$`, `$${rTex(s - 1, b)}$`, `$${rTex(s + 2, b)}$`,
        `$${rTex(-s, b)}$`, `$${rTex(k1 + k2 + k3 + 3, b)}$`
      ];
      const ch = H.choices(R, cor, w);
      return {
        question: `$${expr}$을 간단히 한 것을 고르세요.`,
        choices: ch.choices, answer: ch.answer,
        solution: `$${expr} = ${k1}\\sqrt{${b}}${H.sign(sg2 * k2)}\\sqrt{${b}}${H.sign(sg3 * k3)}\\sqrt{${b}} = ${rTex(s, b)}$이다.`
      };
    }
  });


  ;


  T.push({
    id: 'm3radical09', gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const b = R.pick([2, 3, 5, 7]), k1 = R.int(2, 4), c2 = R.int(2, 5), k3 = R.int(2, 4);
        const sg1 = R.pick([1, -1]), sg2 = R.pick([1, -1]);
        const ans = (k1 + sg1 * c2 + sg2 * k3) * b;
        const expr = `\\sqrt{${b}}(\\sqrt{${k1 * k1 * b}} ${sg1 > 0 ? '+' : '-'} ${c2}\\sqrt{${b}} ${sg2 > 0 ? '+' : '-'} \\sqrt{${k3 * k3 * b}})`;
        return {
          question: `$${expr}$의 값을 구하세요.`,
          answer: ans,
          solution: `$${expr} = \\sqrt{${b}}(${k1}\\sqrt{${b}} ${sg1 > 0 ? '+' : '-'} ${c2}\\sqrt{${b}} ${sg2 > 0 ? '+' : '-'} ${k3}\\sqrt{${b}}) = ${k1 + sg1 * c2 + sg2 * k3} \\times ${b} = ${ans}$이다.`
        };
      }
      if (mode === 2) {
        const c = R.pick([2, 3, 5]), [p, q] = R.sample([2, 3, 5, 7], 2);
        const sg = R.pick([1, -1]);
        const expr = `(\\sqrt{${p * c}} ${sg > 0 ? '+' : '-'} \\sqrt{${q * c}}) \\div \\sqrt{${c}}`;
        const cor = `$${rSum([[1, p], [sg, q]])}$`;
        const w = [
          `$${rSum([[1, p], [-sg, q]])}$`, `$${rTex(1, p + q)}$`,
          `$${rSum([[c, p], [sg * c, q]])}$`, `$${rSum([[1, p * c], [sg, q * c]])}$`,
          `$${rSum([[2, p], [sg, q]])}$`
        ];
        const ch = H.choices(R, cor, w);
        return {
          question: `$${expr}$을 계산한 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$${expr} = \\sqrt{\\frac{${p * c}}{${c}}} ${sg > 0 ? '+' : '-'} \\sqrt{\\frac{${q * c}}{${c}}} = ${rSum([[1, p], [sg, q]])}$이다.`
        };
      }
      const [p, q] = R.sample([2, 3, 5, 7], 2);
      const k = R.int(1, 5), sg = R.pick([1, -1]);
      const expr = `\\frac{\\sqrt{${p}} ${sg > 0 ? '+' : '-'} ${k}}{\\sqrt{${q}}}`;
      const cor = `$\\frac{\\sqrt{${p * q}} ${sg > 0 ? '+' : '-'} ${rTex(k, q)}}{${q}}$`;
      const w = [
        `$\\frac{\\sqrt{${p * q}} ${sg > 0 ? '-' : '+'} ${rTex(k, q)}}{${q}}$`,
        `$\\frac{\\sqrt{${p * q}} ${sg > 0 ? '+' : '-'} ${k}}{${q}}$`,
        `$\\frac{\\sqrt{${p}} ${sg > 0 ? '+' : '-'} ${rTex(k, q)}}{${q}}$`,
        `$\\frac{\\sqrt{${p * q}} ${sg > 0 ? '+' : '-'} ${rTex(k, q)}}{${q * q}}$`
      ];
      const ch = H.choices(R, cor, w);
      return {
        question: `$${expr}$의 분모를 유리화한 것을 고르세요.`,
        choices: ch.choices, answer: ch.answer,
        solution: `분모와 분자에 $\\sqrt{${q}}$를 곱하면 $${expr} = \\frac{(\\sqrt{${p}} ${sg > 0 ? '+' : '-'} ${k})\\sqrt{${q}}}{${q}} = \\frac{\\sqrt{${p * q}} ${sg > 0 ? '+' : '-'} ${rTex(k, q)}}{${q}}$이다.`
      };
    }
  });


  ;


  ;


  ;


  ;


  T.push({
    id: 'm3radical14', gen(R) {
      const mode = R.int(1, 2);
      if (mode === 1) {
        const items = [];
        for (let i = 0; i < 5; i++) {
          const b = R.pick([2, 3, 5, 6, 7, 10]);
          const k1 = R.int(2, 6), k2 = R.int(5, 11);
          const lhs = k1 + Math.sqrt(b), rhs = k2 - Math.sqrt(b);
          if (Math.abs(lhs - rhs) < 0.1) { i--; continue; }
          const wantTrue = (i === 0);
          const op = wantTrue ? (lhs > rhs ? '>' : '<') : (lhs > rhs ? '<' : '>');
          items.push({ str: `$${k1} + \\sqrt{${b}} ${op} ${k2} - \\sqrt{${b}}$`, ok: wantTrue, k1, k2, b, op });
        }
        const cor = items[0].str;
        const w = items.slice(1).map(x => x.str);
        if (new Set([cor, ...w]).size < 5) return this.gen(R);
        const ch = H.choices(R, cor, w);
        const it = items[0];
        return {
          question: `다음 중 두 실수의 대소 관계가 옳은 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$(${it.k1} + \\sqrt{${it.b}}) - (${it.k2} - \\sqrt{${it.b}}) = 2\\sqrt{${it.b}} - ${it.k2 - it.k1} = \\sqrt{${4 * it.b}} - \\sqrt{${(it.k2 - it.k1) * (it.k2 - it.k1)}}$이므로 ${it.str}이 옳다.`
        };
      }
      const b = R.pick([2, 3, 5, 6, 7]);
      const k1 = R.int(3, 6), k2 = R.int(1, 3);
      const vA = k1 - Math.sqrt(b), vB = 2 * Math.sqrt(b) - k2, vC = Math.sqrt(b) + 1;
      if (Math.abs(vA - vB) < 0.05 || Math.abs(vB - vC) < 0.05 || Math.abs(vA - vC) < 0.05) return this.gen(R);
      const arr = [['A', vA], ['B', vB], ['C', vC]].sort((x, y) => x[1] - y[1]);
      const cor = `$${arr[0][0]} < ${arr[1][0]} < ${arr[2][0]}$`;
      const perms = [
        '$A < B < C$', '$A < C < B$', '$B < A < C$',
        '$B < C < A$', '$C < A < B$', '$C < B < A$'
      ].filter(x => x !== cor);
      const ch = H.choices(R, cor, perms);
      return {
        question: `세 수 $A = ${k1} - \\sqrt{${b}}$, $B = 2\\sqrt{${b}} - ${k2}$, $C = \\sqrt{${b}} + 1$의 대소 관계를 바르게 나타낸 것을 고르세요.`,
        choices: ch.choices, answer: ch.answer,
        solution: `두 수씩 뺄셈을 하여 비교하면 $B - C = \\sqrt{${b}} - ${k2 + 1}$, $A - C = ${k1 - 1} - 2\\sqrt{${b}}$, $A - B = ${k1 + k2} - 3\\sqrt{${b}}$이므로 대소 관계는 ${cor}이다.`
      };
    }
  });

  return {
    unit: 'm3_radical',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m3radical01","m3radical02","m3radical03","m3radical05","m3radical07","m3radical09","m3radical14"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);


/*F1_LINKED*/;(function(R0,H){const keep=new Set(["f1_91_02_01_m3_f3a_u1_1_2_017", "f1_91_02_01_m3_f3c_u1_1_2_004", "f1_91_02_01_m3_f3c_u1_1_2_013", "f1_91_02_01_m3_f3c_u1_1_2_015", "f1_91_02_01_m3_f3c_u1_1_3_012", "f1_91_02_01_m3_f3d_u1_1_3_003", "f1_91_02_01_m3_f3f_u1_1_2_003", "f1_91_02_01_m3_f3f_u1_1_3_004", "f1_91_02_01_m3_f3g_u1_1_3_003", "f1_91_02_01_m3_f3h_u1_1_3_017", "f1_91_02_02_m3_f3a_u1_1_2_016", "f1_91_02_02_m3_f3a_u1_1_3_016", "f1_91_02_02_m3_f3c_u1_1_2_016", "f1_91_02_02_m3_f3e_u1_1_2_013", "f1_91_02_02_m3_f3h_u1_1_2_016", "f1_91_02_02_m3_f3i_u1_1_2_015", "f1_91_02_03_m3_f3a_u1_1_2_002", "f1_91_02_03_m3_f3a_u1_1_3_018", "f1_91_02_03_m3_f3d_u1_1_2_003", "f1_91_02_03_m3_f3e_u1_1_2_002", "f1_91_02_03_m3_f3e_u1_1_2_007", "f1_91_02_03_m3_f3h_u1_1_2_003", "f1_91_02_03_m3_f3h_u1_1_2_017", "f1_91_02_03_m3_f3h_u1_1_3_003", "f1_91_02_03_m3_f3i_u1_1_3_010"]);const R=g=>{g.types=g.types.filter(t=>keep.has(t.id));if(g.types.length)R0(g)};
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
"f1_91_02_01_m3_f3a_u1_1_2_017":function() {
  const _l_res = (function() {
  const c1 = randInt(3, 8);
  const c2 = randInt(2, 4);
  const c3 = randInt(2, 5);
  const n1 = c1 * c1 * 2;
  const n3 = c3 * c3 * 3;
  // (c1*sqrt(2)) / (c2*sqrt(2)) * (c3*sqrt(3)) -> make c1 divisible by c2
  const k = randInt(2, 5);
  const C1 = k * c2;
  const N1 = C1 * C1 * 2;
  const a = k * c3;
  const stem = `$\\sqrt{${N1}}\\div ${c2}\\sqrt{2}\\times\\sqrt{${n3}}=a\\sqrt{3}$일 때, 유리수 $a$의 값을 구하시오.`;
  const solution = `$\\sqrt{${N1}}=${C1}\\sqrt{2}$, $\\sqrt{${n3}}=${c3}\\sqrt{3}$이므로\n$(주어진\\ 식)=${C1}\\sqrt{2}\\div ${c2}\\sqrt{2}\\times ${c3}\\sqrt{3}=${k}\\times ${c3}\\sqrt{3}=${a}\\sqrt{3}$\n따라서 $a=${a}$이다.`;
  return { stem, choices: [], answer: String(a), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_01_m3_f3b_u1_1_2_012":function() {
  const _l_res = (function() {
  const p = pick([2, 3, 5]);
  const q = pick([5, 7, 11]);
  const ok1 = `$\\sqrt{3}\\times\\sqrt{6}=3\\sqrt{2}$`;
  const ok2 = `$3\\sqrt{5}\\div\\sqrt{15}=\\sqrt{3}$`;
  const ok3 = `$2\\sqrt{27}=6\\sqrt{3}$`;
  const ok4 = `$10\\sqrt{2}\\times\\dfrac{1}{\\sqrt{8}}=5$`;
  const d = pick([2, 3, 5, 7]);
  const wrong = `$\\sqrt{0.00${d}}=\\dfrac{1}{10}\\sqrt{${d}}$`;
  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);
  const stem = `다음 중 등식이 성립하지 않는 것을 고르시오.`;
  const solution = `$\\sqrt{0.00${d}}=\\sqrt{\\dfrac{${d}}{1000}}=\\dfrac{\\sqrt{${d * 10}}}{100}$이므로 ${answer}은 성립하지 않는다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_01_m3_f3b_u1_1_2_016":function() {
  const _l_res = (function() {
  const c1 = randInt(2, 5);
  const c2 = randInt(1, c1 - 1);
  // c1*sqrt(8)*(sqrt(3)/2) - c2 / sqrt(2/3) = c1*sqrt(6) - (c2/2)*sqrt(6) -> use even c2
  const k2 = randInt(1, 3);
  const m2 = 2 * k2;
  const m1 = k2 + randInt(1, 4);
  const diff = m1 - k2;
  const stem = `$${m1}\\sqrt{8}\\times\\dfrac{\\sqrt{3}}{2}-${m2}\\div\\sqrt{\\dfrac{2}{3}}$을 간단히 한 것을 고르시오.`;
  const corr = diff === 1 ? `$\\sqrt{6}$` : `$${diff}\\sqrt{6}$`;
  const ds = [`$${diff}\\sqrt{2}$`, `$${diff}\\sqrt{3}$`, `$${diff + 1}\\sqrt{6}$`, `$${diff + 2}\\sqrt{6}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const solution = `$${m1}\\sqrt{8}\\times\\dfrac{\\sqrt{3}}{2}=${m1}\\times 2\\sqrt{2}\\times\\dfrac{\\sqrt{3}}{2}=${m1}\\sqrt{6}$\n$${m2}\\div\\sqrt{\\dfrac{2}{3}}=${m2}\\times\\dfrac{\\sqrt{3}}{\\sqrt{2}}=${k2}\\sqrt{6}$\n따라서 $${m1}\\sqrt{6}-${k2}\\sqrt{6}=${diff === 1 ? "" : diff}\\sqrt{6}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_01_m3_f3c_u1_1_2_004":function() {
  const _l_res = (function() {
  const a = randInt(3, 9);
  const b = pick([2, 3, 5, 7]);
  const d = pick([2, 3, 4]);
  const c = d * randInt(2, 4);
  const c2 = c * c;
  const ans = a + b + (c / d);
  const stem = `$\\sqrt{(-${a})^{2}}+(-\\sqrt{${b}})^{2}+\\sqrt{\\left(-\\dfrac{1}{${d}}\\right)^{2}}\\times\\sqrt{${c2}}$을 계산한 값을 고르시오.`;
  const ds = [ans - 2, ans + 2, -ans, a + b - c / d].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const solution = `$\\sqrt{(-${a})^{2}}=${a}$, $(-\\sqrt{${b}})^{2}=${b}$, $\\sqrt{\\left(-\\dfrac{1}{${d}}\\right)^{2}}\\times\\sqrt{${c2}}=\\dfrac{1}{${d}}\\times ${c}=${c / d}$\n따라서 $${a}+${b}+${c / d}=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_01_m3_f3c_u1_1_2_012":function() {
  const _l_res = (function() {
  const ok1 = `$\\sqrt{2}\\times\\sqrt{13}=\\sqrt{26}$`;
  const ok2 = `$-\\sqrt{3}\\times\\sqrt{12}=-6$`;
  const ok3 = `$2\\sqrt{3}\\times 3\\sqrt{5}=6\\sqrt{15}$`;
  const ok4 = `$3\\sqrt{\\dfrac{4}{5}}\\times 2\\sqrt{\\dfrac{5}{6}}=6\\sqrt{\\dfrac{2}{3}}$`;
  const p = pick([2, 3, 5]);
  const wrong = `$\\sqrt{\\dfrac{10}{${p}}}\\times\\sqrt{\\dfrac{${p}}{5}}=2$`;
  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);
  const stem = `다음 중 옳지 않은 것을 고르시오.`;
  const solution = `$\\sqrt{\\dfrac{10}{${p}}}\\times\\sqrt{\\dfrac{${p}}{5}}=\\sqrt{2}$이므로 ${answer}이 옳지 않다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_01_m3_f3c_u1_1_2_013":function() {
  const _l_res = (function() {
  const p = pick([2, 3, 5]);
  const q = pick([5, 7]);
  const pq = p * q;
  const k = randInt(2, 6);
  const rhs = 2 * pq * k;
  const stem = `$\\sqrt{${p}}\\times\\sqrt{${q}}\\times\\sqrt{a}\\times\\sqrt{${pq}}\\times\\sqrt{4a}=${rhs}$일 때, 양수 $a$의 값을 고르시오.`;
  const ds = [1, 2, 3, 4, 5, 6, 7].filter(v => v !== k).slice(0, 4).map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${k}$`, ds);
  const solution = `(좌변)$=\\sqrt{${p}\\times ${q}\\times a\\times ${pq}\\times 4a}=\\sqrt{${4 * pq * pq}a^{2}}=${2 * pq}a$ ($a>0$)\n$${2 * pq}a=${rhs}$이므로 $a=${k}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_01_m3_f3c_u1_1_2_015":function() {
  const _l_res = (function() {
  const c = randInt(2, 5);
  const k = randInt(2, 6);
  const b = pick([2, 3, 5]);
  // c*sqrt(3) * sqrt(b*k)/sqrt(5) / (1/sqrt(5*k/b ...)) -> keep clean:
  const p = pick([5, 7]);
  const q = randInt(2, 6);
  const n1 = q * 2;
  const n2 = q * p * 2;
  // c*sqrt(3) * sqrt(n1)/sqrt(p) / (1/sqrt(n2)) = c*sqrt(3)*sqrt(n1*n2/p) = c*2*q*sqrt(3)
  const a = c * 2 * q;
  const stem = `$${c}\\sqrt{3}\\times\\dfrac{\\sqrt{${n1}}}{\\sqrt{${p}}}\\div\\dfrac{1}{\\sqrt{${n2}}}=a\\sqrt{3}$을 만족시키는 유리수 $a$의 값을 구하시오.`;
  const solution = `$${c}\\sqrt{3}\\times\\dfrac{\\sqrt{${n1}}\\times\\sqrt{${n2}}}{\\sqrt{${p}}}=${c}\\sqrt{3}\\times\\sqrt{${4 * q * q}}=${c}\\sqrt{3}\\times ${2 * q}=${a}\\sqrt{3}$\n따라서 $a=${a}$이다.`;
  return { stem, choices: [], answer: String(a), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_01_m3_f3c_u1_1_3_012":function() {
  const _l_res = (function() {
  const a = randInt(2, 5);
  const c = randInt(2, 4);
  const k = randInt(2, 5);
  const b = c * k;
  const ans = b - a;
  const stem = `$\\sqrt{\\dfrac{${2 * a * a}}{3}}\\times\\sqrt{\\dfrac{3}{2}}=a$, $${c}\\sqrt{\\dfrac{${5 * k * k}}{12}}\\times\\sqrt{\\dfrac{12}{5}}=b$를 만족시키는 유리수 $a$, $b$에 대하여 $b-a$의 값을 고르시오.`;
  const ds = [-ans, ans - 2, ans + 2, a + b].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const solution = `$a=\\sqrt{\\dfrac{${2 * a * a}}{3}\\times\\dfrac{3}{2}}=\\sqrt{${a * a}}=${a}$\n$b=${c}\\sqrt{\\dfrac{${5 * k * k}}{12}\\times\\dfrac{12}{5}}=${c}\\times ${k}=${b}$\n따라서 $b-a=${b}-${a}=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_01_m3_f3d_u1_1_2_013":function() {
  const _l_res = (function() {
  const k = pick([2, 3, 5]);
  const n = 16 * k;
  const p = pick([2, 3]);
  // target: sqrt(16*k) / 4 = sqrt(k)
  const stem = `다음 중 $\\sqrt{${n}}\\div 4$와 계산 결과가 같은 것을 모두 고르시오. ㄱ. $\\sqrt{2}\\times\\sqrt{3}$ ㄴ. $\\sqrt{${p * k}}\\div\\sqrt{${p}}$ ㄷ. $${2 * k}\\div\\sqrt{${4 * k}}$ ㄹ. $\\dfrac{2\\sqrt{2}}{\\sqrt{5}}$`;
  // Wait: if k=2, sqrt(2)*sqrt(3)=sqrt(6) != sqrt(2). If k=6, sqrt(2)*sqrt(3)=sqrt(6)! So avoid k=6, k is [2,3,5].
  const corr = 'ㄴ, ㄷ';
  const ds = ['ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄹ', 'ㄷ, ㄹ'];
  const { choices, answer } = makeChoices(corr, ds);
  const solution = `$\\sqrt{${n}}\\div 4=\\sqrt{${k}}$이다.\nㄴ. $\\sqrt{${p * k}}\\div\\sqrt{${p}}=\\sqrt{${k}}$, ㄷ. $\\dfrac{${2 * k}}{\\sqrt{${4 * k}}}=\\dfrac{${2 * k}}{2\\sqrt{${k}}}=\\sqrt{${k}}$\n따라서 계산 결과가 같은 것은 ㄴ, ㄷ이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_01_m3_f3d_u1_1_3_003":function() {
  const _l_res = (function() {
  const a = randInt(2, 4);
  const b = randInt(2, 5);
  const c = randInt(2, 5);
  const d = randInt(2, 4);
  const ans = b + d;
  const stem = `$\\sqrt{${a * a}}\\times\\sqrt{\\left(-\\dfrac{${b}}{${a}}\\right)^{2}}+\\sqrt{${c}^{2}}\\div\\sqrt{\\dfrac{${c * c}}{${d * d}}}$을 계산한 값을 고르시오.`;
  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const solution = `$${a}\\times\\dfrac{${b}}{${a}}+${c}\\div\\dfrac{${c}}{${d}}=${b}+${d}=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_01_m3_f3d_u1_1_3_013":function() {
  const _l_res = (function() {
  // 9.8 * h = (49/5) * h. Choose h = 5 * b * k^2 where b is squarefree (e.g. 2, 3, 5, 6, 7, 10)
  const b = pick([2, 3, 6, 7]);
  const k = randInt(3, 6);
  const h = 5 * b * k * k;
  const a = 7 * k;
  const ans = a + b;
  const stem = `수심이 $h\\,\\mathrm{m}$인 곳에서 일어난 지진 해일의 속력을 초속 $v\\,\\mathrm{m}$라고 할 때, $v=\\sqrt{9.8\\times h}$라고 한다. 수심이 $${h}\\,\\mathrm{m}$인 곳에서 일어난 지진 해일의 속력을 초속 $a\\sqrt{b}\\,\\mathrm{m}$의 꼴로 나타낼 때, $a+b$의 값을 구하시오. (단, $b$는 가장 작은 자연수)`;
  const solution = `$v=\\sqrt{\\dfrac{49}{5}\\times ${h}}=\\sqrt{49\\times ${k * k}\\times ${b}}=${a}\\sqrt{${b}}$\n따라서 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_01_m3_f3d_u1_1_3_014":function() {
  const _l_res = (function() {
  const a = randInt(2, 6);
  const n = a * 3;
  const stem = `$\\dfrac{2\\sqrt{3}}{\\sqrt{2}}\\div\\dfrac{\\sqrt{6}}{5}\\times\\dfrac{${n}}{\\sqrt{15}}$을 계산한 결과가 $a\\sqrt{15}$일 때, 유리수 $a$의 값을 구하시오.`;
  const solution = `$\\dfrac{2\\sqrt{3}}{\\sqrt{2}}\\times\\dfrac{5}{\\sqrt{6}}\\times\\dfrac{${n}}{\\sqrt{15}}=\\dfrac{${10 * n}\\sqrt{3}}{6\\sqrt{5}}=${a}\\sqrt{15}$\n따라서 $a=${a}$이다.`;
  return { stem, choices: [], answer: String(a), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_01_m3_f3e_u1_1_2_010":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const n1 = 14;
  const n2 = 15;
  const n3 = 21;
  // sqrt(14 * 15 * 21) = sqrt(2*7 * 3*5 * 3*7) = 21*sqrt(10). Scale one factor by k^2? No, keep clean:
  const p = pick([2, 3, 5]);
  const q = pick([7, 11]);
  // sqrt(2*p * 3*q * 6*p) ... simpler: sqrt(2*7 * 3*5 * 3*7) -> pick 3 distinct primes p1, p2, p3, p4
  const cfg = pick([
    { n1: 14, n2: 15, n3: 21, a: 21, r: 10 },
    { n1: 6, n2: 10, n3: 15, a: 30, r: 1 },
    { n1: 10, n2: 21, n3: 35, a: 35, r: 6 },
    { n1: 14, n2: 33, n3: 77, a: 77, r: 6 },
    { n1: 6, n2: 35, n3: 15, a: 15, r: 14 }
  ]);
  // Ensure r > 1
  const c2 = cfg.r === 1 ? { n1: 14, n2: 15, n3: 21, a: 21, r: 10 } : cfg;
  const k2 = randInt(1, 3);
  const ans = c2.a * k2;
  const stem = `$\\sqrt{${c2.n1 * k2 * k2}}\\times\\sqrt{${c2.n2}}\\times\\sqrt{${c2.n3}}=a\\sqrt{${c2.r}}$일 때, 유리수 $a$의 값을 구하시오.`;
  const solution = `$\\sqrt{${c2.n1 * k2 * k2}\\times ${c2.n2}\\times ${c2.n3}}=${ans}\\sqrt{${c2.r}}$이므로 $a=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_01_m3_f3f_u1_1_2_003":function() {
  const _l_res = (function() {
  const a = randInt(2, 4);
  const b = randInt(2, 5);
  const c = pick([3, 5, 7]);
  const ans = a - c;
  const stem = `다음을 계산한 값을 고르시오. $\\sqrt{${a}^{4}}\\div(-\\sqrt{${a}})^{2}-\\sqrt{(-${b})^{2}}\\times\\left(\\sqrt{\\dfrac{${c}}{${b}}}\\right)^{2}$`;
  const ds = [ans - 2, ans + 2, a + c, -ans].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const solution = `$${a * a}\\div ${a}-${b}\\times\\dfrac{${c}}{${b}}=${a}-${c}=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_01_m3_f3f_u1_1_3_004":function() {
  const _l_res = (function() {
  const k1 = randInt(2, 5);
  const m1 = 2 * k1;
  const A = -2 + 2; // -(2*k1)/k1 + (1/3)*6 = 0
  const b1 = randInt(2, 4);
  const b2 = randInt(2, 5);
  const B = -b1 - 12 * b2;
  const ans = -B;
  const stem = `두 수 $A$, $B$가 $A=-\\sqrt{${m1 * m1}}\\div\\sqrt{(-${k1})^{2}}+\\sqrt{\\dfrac{1}{9}}\\times(-\\sqrt{6})^{2}$, $B=-(-\\sqrt{${3 * b1}})^{2}\\times\\sqrt{\\left(\\dfrac{1}{3}\\right)^{2}}-\\sqrt{144}\\times\\sqrt{(-${b2})^{2}}$일 때, $A-B$의 값을 구하시오.`;
  const solution = `$A=-${m1}\\div ${k1}+\\dfrac{1}{3}\\times 6=-2+2=0$\n$B=-${3 * b1}\\times\\dfrac{1}{3}-12\\times ${b2}=-${b1}-${12 * b2}=${B}$\n따라서 $A-B=0-(${B})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_01_m3_f3g_u1_1_2_016":function() {
  const _l_res = (function() {
  const k = pick([2, 3, 5]);
  const ok1 = `$\\sqrt{72}=6\\sqrt{2}$`;
  const ok2 = `$2\\sqrt{15}=\\sqrt{60}$`;
  const ok3 = `$2\\sqrt{5}\\times 3\\sqrt{3}=6\\sqrt{15}$`;
  const ok4 = `$\\dfrac{6}{\\sqrt{3}}=2\\sqrt{3}$`;
  const wrong = `$\\sqrt{${16 * k}}\\div\\sqrt{${k}}=16$`;
  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);
  const stem = `다음 중 옳지 않은 것을 고르시오.`;
  const solution = `$\\sqrt{${16 * k}}\\div\\sqrt{${k}}=\\sqrt{16}=4$이므로 ${answer}이 옳지 않다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_01_m3_f3g_u1_1_3_003":function() {
  const _l_res = (function() {
  const a = randInt(2, 6);
  const b = randInt(3, 8);
  const ok1 = `$(\\sqrt{${a}})^{2}+(-\\sqrt{10})^{2}=${a + 10}$`;
  const ok2 = `$(-\\sqrt{5})^{2}\\times\\sqrt{(-2)^{2}}-\\sqrt{49}=3$`;
  const ok3 = `$\\sqrt{(-8)^{2}}\\div\\sqrt{\\left(\\dfrac{1}{4}\\right)^{2}}+\\sqrt{5^{2}}=37$`;
  const ok4 = `$-\\sqrt{\\left(\\dfrac{3}{2}\\right)^{2}}\\times\\left(\\sqrt{\\dfrac{2}{3}}\\right)^{2}\\times(-\\sqrt{${b}})^{2}=-${b}$`;
  const c = randInt(2, 5);
  const wrong = `$-(-\\sqrt{6})^{2}\\times\\sqrt{\\left(\\dfrac{1}{3}\\right)^{2}}-\\sqrt{4}\\times\\sqrt{(-${c})^{2}}=${2 * c - 2}$`;
  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);
  const stem = `다음 중 옳지 않은 것을 고르시오.`;
  const solution = `$-(-\\sqrt{6})^{2}\\times\\sqrt{\\left(\\dfrac{1}{3}\\right)^{2}}-\\sqrt{4}\\times\\sqrt{(-${c})^{2}}=-6\\times\\dfrac{1}{3}-2\\times ${c}=-${2 + 2 * c}$이므로 ${answer}이 옳지 않다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_01_m3_f3h_u1_1_3_017":function() {
  const _l_res = (function() {
  const a = randInt(4, 9);
  const k = randInt(2, 5);
  const b = 3 * k;
  const c = randInt(2, 5);
  const d = randInt(5, 10);
  const ans = a - 2 * k + c * c * d;
  const stem = `$\\sqrt{(-${a})^{2}}-(-\\sqrt{${b}})^{2}\\div\\sqrt{\\left(-\\dfrac{3}{2}\\right)^{2}}+\\sqrt{${c}^{4}}\\times\\sqrt{${d * d}}$을 계산한 값을 구하시오.`;
  const solution = `$${a}-${b}\\div\\dfrac{3}{2}+${c * c}\\times ${d}=${a}-${2 * k}+${c * c * d}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_01_m3_f3i_u1_1_2_012":function() {
  const _l_res = (function() {
  const p = pick([2, 3, 5, 6]);
  // sqrt(p) * sqrt(2p) * sqrt(3p) * sqrt(4p) -> sqrt(24 * p^4) = 2 * p^2 * sqrt(6)
  // Or keep sqrt(k) * sqrt(2k) * sqrt(3k) * sqrt(4k) = 2*k^2*sqrt(6)
  const k = randInt(2, 8);
  const a = 2 * k * k;
  const stem = `$\\sqrt{${k}}\\times\\sqrt{${2 * k}}\\times\\sqrt{${3 * k}}\\times\\sqrt{${4 * k}}=a\\sqrt{6}$을 만족시키는 자연수 $a$의 값을 구하시오.`;
  const solution = `$\\sqrt{${k}\\times ${2 * k}\\times ${3 * k}\\times ${4 * k}}=\\sqrt{24\\times ${k}^{4}}=${a}\\sqrt{6}$이므로 $a=${a}$이다.`;
  return { stem, choices: [], answer: String(a), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_01_m3_f3i_u1_1_3_003":function() {
  const _l_res = (function() {
  const a = randInt(3, 6);
  const b = randInt(2, 5);
  const c1 = `$\\sqrt{${a}^{2}}\\times(-\\sqrt{${b}})^{2}$`; // a*b (largest)
  const c2 = `$\\sqrt{(-8)^{2}}\\div\\sqrt{4^{2}}$`; // 2
  const c3 = `$-\\sqrt{6^{2}}\\times\\sqrt{\\left(\\dfrac{1}{3}\\right)^{2}}$`; // -2
  const c4 = `$\\sqrt{(-5)^{2}}\\times\\sqrt{9}\\div\\sqrt{(-3)^{2}}$`; // 5
  const c5 = `$\\sqrt{(-15)^{2}}-\\sqrt{196}$`; // 1
  const { choices, answer } = makeChoices(c1, [c2, c3, c4, c5]);
  const stem = `다음 중에서 계산 결과가 가장 큰 것을 고르시오.`;
  const solution = `각 식의 값은 차례로 $${a * b}$, $2$, $-2$, $5$, $1$이므로 가장 큰 것은 ${answer}이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_01_m3_f3j_u1_1_2_016":function() {
  const _l_res = (function() {
  const ok1 = `$-\\sqrt{2}\\times\\sqrt{18}=-6$`;
  const ok2 = `$\\dfrac{\\sqrt{12}}{\\sqrt{2}}=\\sqrt{6}$`;
  const ok3 = `$\\sqrt{\\dfrac{6}{4}}\\times\\sqrt{\\dfrac{4}{3}}=\\sqrt{2}$`;
  const ok4 = `$3\\sqrt{3}\\times 5\\sqrt{6}\\div(5\\sqrt{2})=9$`;
  const k = pick([2, 5, 7]);
  const wrong = `$-\\dfrac{\\sqrt{${k}}}{\\sqrt{3}}\\div\\sqrt{\\dfrac{9}{10}}\\times\\sqrt{\\dfrac{3}{5}}=-\\dfrac{3}{2}$`;
  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);
  const stem = `옳지 않은 등식을 고르시오.`;
  const solution = `$-\\dfrac{\\sqrt{${k}}}{\\sqrt{3}}\\times\\dfrac{\\sqrt{10}}{3}\\times\\dfrac{\\sqrt{3}}{\\sqrt{5}}=-\\dfrac{\\sqrt{${2 * k}}}{3}$이므로 ${answer}이 옳지 않다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_91_02_01_m3_f3a_u1_1_2_017": 3, "f1_91_02_01_m3_f3b_u1_1_2_012": 3, "f1_91_02_01_m3_f3b_u1_1_2_016": 4, "f1_91_02_01_m3_f3c_u1_1_2_004": 3, "f1_91_02_01_m3_f3c_u1_1_2_012": 3, "f1_91_02_01_m3_f3c_u1_1_2_013": 4, "f1_91_02_01_m3_f3c_u1_1_2_015": 4, "f1_91_02_01_m3_f3c_u1_1_3_012": 3, "f1_91_02_01_m3_f3d_u1_1_2_013": 3, "f1_91_02_01_m3_f3d_u1_1_3_003": 3, "f1_91_02_01_m3_f3d_u1_1_3_013": 3, "f1_91_02_01_m3_f3d_u1_1_3_014": 4, "f1_91_02_01_m3_f3e_u1_1_2_010": 3, "f1_91_02_01_m3_f3f_u1_1_2_003": 3, "f1_91_02_01_m3_f3f_u1_1_3_004": 4, "f1_91_02_01_m3_f3g_u1_1_2_016": 2, "f1_91_02_01_m3_f3g_u1_1_3_003": 3, "f1_91_02_01_m3_f3h_u1_1_3_017": 4, "f1_91_02_01_m3_f3i_u1_1_2_012": 3, "f1_91_02_01_m3_f3i_u1_1_3_003": 3, "f1_91_02_01_m3_f3j_u1_1_2_016": 3};
const __F1_NAMES={"f1_91_02_01_m3_f3a_u1_1_2_017": "추가 변형 f1_91_02_01_m3_f3a_u1_1_2_017", "f1_91_02_01_m3_f3b_u1_1_2_012": "추가 변형 f1_91_02_01_m3_f3b_u1_1_2_012", "f1_91_02_01_m3_f3b_u1_1_2_016": "추가 변형 f1_91_02_01_m3_f3b_u1_1_2_016", "f1_91_02_01_m3_f3c_u1_1_2_004": "추가 변형 f1_91_02_01_m3_f3c_u1_1_2_004", "f1_91_02_01_m3_f3c_u1_1_2_012": "추가 변형 f1_91_02_01_m3_f3c_u1_1_2_012", "f1_91_02_01_m3_f3c_u1_1_2_013": "추가 변형 f1_91_02_01_m3_f3c_u1_1_2_013", "f1_91_02_01_m3_f3c_u1_1_2_015": "추가 변형 f1_91_02_01_m3_f3c_u1_1_2_015", "f1_91_02_01_m3_f3c_u1_1_3_012": "추가 변형 f1_91_02_01_m3_f3c_u1_1_3_012", "f1_91_02_01_m3_f3d_u1_1_2_013": "추가 변형 f1_91_02_01_m3_f3d_u1_1_2_013", "f1_91_02_01_m3_f3d_u1_1_3_003": "추가 변형 f1_91_02_01_m3_f3d_u1_1_3_003", "f1_91_02_01_m3_f3d_u1_1_3_013": "추가 변형 f1_91_02_01_m3_f3d_u1_1_3_013", "f1_91_02_01_m3_f3d_u1_1_3_014": "추가 변형 f1_91_02_01_m3_f3d_u1_1_3_014", "f1_91_02_01_m3_f3e_u1_1_2_010": "추가 변형 f1_91_02_01_m3_f3e_u1_1_2_010", "f1_91_02_01_m3_f3f_u1_1_2_003": "추가 변형 f1_91_02_01_m3_f3f_u1_1_2_003", "f1_91_02_01_m3_f3f_u1_1_3_004": "추가 변형 f1_91_02_01_m3_f3f_u1_1_3_004", "f1_91_02_01_m3_f3g_u1_1_2_016": "추가 변형 f1_91_02_01_m3_f3g_u1_1_2_016", "f1_91_02_01_m3_f3g_u1_1_3_003": "추가 변형 f1_91_02_01_m3_f3g_u1_1_3_003", "f1_91_02_01_m3_f3h_u1_1_3_017": "추가 변형 f1_91_02_01_m3_f3h_u1_1_3_017", "f1_91_02_01_m3_f3i_u1_1_2_012": "추가 변형 f1_91_02_01_m3_f3i_u1_1_2_012", "f1_91_02_01_m3_f3i_u1_1_3_003": "추가 변형 f1_91_02_01_m3_f3i_u1_1_3_003", "f1_91_02_01_m3_f3j_u1_1_2_016": "추가 변형 f1_91_02_01_m3_f3j_u1_1_2_016"};
const __F1_IDS=["f1_91_02_01_m3_f3a_u1_1_2_017", "f1_91_02_01_m3_f3b_u1_1_2_012", "f1_91_02_01_m3_f3b_u1_1_2_016", "f1_91_02_01_m3_f3c_u1_1_2_004", "f1_91_02_01_m3_f3c_u1_1_2_012", "f1_91_02_01_m3_f3c_u1_1_2_013", "f1_91_02_01_m3_f3c_u1_1_2_015", "f1_91_02_01_m3_f3c_u1_1_3_012", "f1_91_02_01_m3_f3d_u1_1_2_013", "f1_91_02_01_m3_f3d_u1_1_3_003", "f1_91_02_01_m3_f3d_u1_1_3_013", "f1_91_02_01_m3_f3d_u1_1_3_014", "f1_91_02_01_m3_f3e_u1_1_2_010", "f1_91_02_01_m3_f3f_u1_1_2_003", "f1_91_02_01_m3_f3f_u1_1_3_004", "f1_91_02_01_m3_f3g_u1_1_2_016", "f1_91_02_01_m3_f3g_u1_1_3_003", "f1_91_02_01_m3_f3h_u1_1_3_017", "f1_91_02_01_m3_f3i_u1_1_2_012", "f1_91_02_01_m3_f3i_u1_1_3_003", "f1_91_02_01_m3_f3j_u1_1_2_016"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m3_radical",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();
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
"f1_91_02_02_m3_f3a_u1_1_2_016":function() {
  const _l_res = (function() {
  const q = pick([2, 3, 5, 7]);
  let p = pick([2, 3, 5, 6, 7, 10, 11]);
  while (p === q || p % (q * q) === 0) p = pick([2, 3, 5, 6, 7, 10, 11]);
  const k = randInt(2, 6);
  const c = k * q;
  const x = p * q;
  const stem = `$\\dfrac{${c}\\sqrt{${p}}}{\\sqrt{${q}}}$의 분모를 유리화하였더니 $${k}\\sqrt{x}$가 되었을 때, $x$의 값을 구하시오.`;
  const solution = `$\\dfrac{${c}\\sqrt{${p}}}{\\sqrt{${q}}}=\\dfrac{${c}\\sqrt{${p}}\\times\\sqrt{${q}}}{\\sqrt{${q}}\\times\\sqrt{${q}}}=\\dfrac{${c}\\sqrt{${x}}}{${q}}=${k}\\sqrt{${x}}$\n따라서 $x=${x}$이다.`;
  return { stem, choices: [], answer: String(x), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_02_m3_f3a_u1_1_3_016":function() {
  const _l_res = (function() {
  const b = pick([2, 3, 5, 6, 7]);
  const k = randInt(2, 4);
  const c = pick([2, 3, 5, 7]);
  const a = c;
  // (k*sqrt(a))/(m*sqrt(b)) = sqrt(a*b) / (m*b/k) -> choose m=k*3, so denom = 3*b, num = sqrt(a*b)
  const m = k * 3;
  const denomOut = 3 * b;
  const prod = a * b;
  const stem = `$\\dfrac{${k}\\sqrt{a}}{${m}\\sqrt{${b}}}$의 분모를 유리화하였더니 $\\dfrac{\\sqrt{${prod}}}{${denomOut}}$이 되었을 때, 자연수 $a$의 값을 고르시오.`;
  const ds = [a + 1, a + 2, a * b, Math.max(1, a - 1), a + 4].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${a}$`, ds);
  const solution = `$\\dfrac{${k}\\sqrt{a}}{${m}\\sqrt{${b}}}=\\dfrac{${k}\\sqrt{${b}a}}{${m * b}}=\\dfrac{\\sqrt{${b}a}}{${denomOut}}$이다.\n따라서 $${b}a=${prod}$이므로 $a=${a}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_02_m3_f3c_u1_1_2_016":function() {
  const _l_res = (function() {
  const b = pick([3, 5, 6, 7]);
  const a = pick([2, 3, 5, 7]);
  const prod = a * b;
  const k = randInt(2, 4);
  const m = k * 3;
  const denomOut = 3 * b;
  const stem = `$\\dfrac{${k}\\sqrt{a}}{${m}\\sqrt{${b}}}$의 분모를 유리화하였더니 $\\dfrac{\\sqrt{${prod}}}{${denomOut}}$이 되었다. 이때 자연수 $a$의 값을 구하시오.`;
  const solution = `$\\dfrac{${k}\\sqrt{a}}{${m}\\sqrt{${b}}}=\\dfrac{${k}\\sqrt{${b}a}}{${m * b}}=\\dfrac{\\sqrt{${b}a}}{${denomOut}}$이다.\n$\\dfrac{\\sqrt{${b}a}}{${denomOut}}=\\dfrac{\\sqrt{${prod}}}{${denomOut}}$이므로 $${b}a=${prod}$, 즉 $a=${a}$이다.`;
  return { stem, choices: [], answer: String(a), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_02_m3_f3c_u1_1_3_016":function() {
  const _l_res = (function() {
  const b = pick([6, 10, 14, 15]);
  const k = pick([2, 3, 5]);
  const p = pick([2, 3, 5, 6, 7]);
  const q = pick([2, 3, 5]);
  const r = pick([2, 3, 5]);
  // (k*sqrt(a))/(q*sqrt(b)) = (k*sqrt(r))/(q*2) -> sqrt(b*a) = (b/2)*sqrt(r)
  const bVal = pick([6, 10, 14]);
  const halfB = bVal / 2;
  const rad = pick([3, 5, 6, 7]);
  const a = (bVal * rad) / 4; // Wait: halfB^2 * rad / bVal = (bVal/4)*rad. Not always integer!
  // Instead: choose m = 2*c, b = 2*d -> (k*sqrt(a))/(m*sqrt(b)) = (k*sqrt(b*a))/(m*b) = (k*sqrt(r))/(2*c) => sqrt(b*a) = b*sqrt(r)/(2) -> a = b*r/4
  // Even simpler: choose r = 2*s or b = 4*t, or direct: (k*sqrt(a))/(2*sqrt(10)) = (k*sqrt(6))/4 -> 10a = 25*6 -> a = 15.
  const cfg = pick([
    { k: 3, m: 2, b: 10, r: 6, d: 4, a: 15 },
    { k: 5, m: 2, b: 6, r: 6, d: 4, a: 9 },
    { k: 3, m: 2, b: 14, r: 14, d: 4, a: 49 },
    { k: 7, m: 2, b: 10, r: 10, d: 4, a: 25 },
    { k: 3, m: 4, b: 6, r: 2, d: 8, a: 3 },
    { k: 5, m: 4, b: 10, r: 5, d: 8, a: 8 }
  ]);
  const stem = `$\\dfrac{${cfg.k}\\sqrt{a}}{${cfg.m}\\sqrt{${cfg.b}}}$의 분모를 유리화하였더니 $\\dfrac{${cfg.k}\\sqrt{${cfg.r}}}{${cfg.d}}$이 되었다. 이때 자연수 $a$의 값을 고르시오.`;
  const ratio = (cfg.m * cfg.b) / cfg.d;
  const prod = ratio * ratio * cfg.r;
  const ds = [cfg.r, cfg.b, cfg.a + 5, Math.max(2, cfg.a - 3), cfg.a * 2].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${cfg.a}$`, ds);
  const solution = `$\\dfrac{${cfg.k}\\sqrt{a}}{${cfg.m}\\sqrt{${cfg.b}}}=\\dfrac{${cfg.k}\\sqrt{${cfg.b}a}}{${cfg.m * cfg.b}}=\\dfrac{${cfg.k}\\sqrt{${cfg.r}}}{${cfg.d}}$이다.\n$\\sqrt{${cfg.b}a}=${ratio}\\sqrt{${cfg.r}}=\\sqrt{${prod}}$이므로 $${cfg.b}a=${prod}$, 즉 $a=${cfg.a}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_02_m3_f3e_u1_1_2_013":function() {
  const _l_res = (function() {
  const a = pick([2, 3, 5, 7]);
  const b = pick([2, 3, 5, 7]);
  const p = pick([2, 3, 5]);
  const q = pick([7, 11, 13]);
  const c1 = `$\\dfrac{${a}}{\\sqrt{${b}}}=\\dfrac{${a}\\sqrt{${b}}}{${b}}$`;
  const c2 = `$\\dfrac{\\sqrt{${p}}}{\\sqrt{${q}}}=\\dfrac{\\sqrt{${p * q}}}{${q}}$`;
  const c3 = `$\\dfrac{\\sqrt{5}}{\\sqrt{12}}=\\dfrac{\\sqrt{15}}{6}$`;
  const c4 = `$\\dfrac{7}{\\sqrt{28}}=\\dfrac{\\sqrt{7}}{2}$`;
  const wrongA = pick([2, 3, 5]);
  const wrongB = pick([2, 3]);
  const wrongC = pick([5, 7, 11]);
  const wrong = `$\\dfrac{\\sqrt{${wrongC}}}{${wrongA}\\sqrt{${wrongB}}}=\\dfrac{\\sqrt{${wrongC * wrongB}}}{${wrongA}}$`;
  const { choices, answer } = makeChoices(wrong, [c1, c2, c3, c4]);
  const stem = `다음 중 분모를 유리화한 것이 옳지 않은 것을 고르시오.`;
  const solution = `$\\dfrac{\\sqrt{${wrongC}}}{${wrongA}\\sqrt{${wrongB}}}=\\dfrac{\\sqrt{${wrongC}}\\times\\sqrt{${wrongB}}}{${wrongA}\\sqrt{${wrongB}}\\times\\sqrt{${wrongB}}}=\\dfrac{\\sqrt{${wrongC * wrongB}}}{${wrongA * wrongB}}$이므로 옳지 않다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_02_m3_f3h_u1_1_2_016":function() {
  const _l_res = (function() {
  const p = pick([2, 3, 5]);
  const q = pick([7, 11, 13]);
  const r = pick([3, 5, 7]);
  const ok = `$\\dfrac{\\sqrt{${r}}}{\\sqrt{2}\\sqrt{5}}=\\dfrac{\\sqrt{${r * 10}}}{10}$`;
  const w1 = `$\\dfrac{\\sqrt{${p}}}{\\sqrt{${q}}}=\\dfrac{\\sqrt{${p * q}}}{${p}}$`;
  const w2 = `$\\dfrac{3}{2\\sqrt{3}}=\\dfrac{\\sqrt{3}}{3}$`;
  const w3 = `$\\dfrac{\\sqrt{3}}{\\sqrt{5}}=\\dfrac{\\sqrt{15}}{3}$`;
  const w4 = `$\\dfrac{1}{\\sqrt{13}}=\\dfrac{\\sqrt{26}}{13}$`;
  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);
  const stem = `다음 중 분모의 유리화가 바르게 된 것을 고르시오.`;
  const solution = `$\\dfrac{\\sqrt{${r}}}{\\sqrt{2}\\sqrt{5}}=\\dfrac{\\sqrt{${r}}}{\\sqrt{10}}=\\dfrac{\\sqrt{${r * 10}}}{10}$이므로 바르게 된 것은 ${answer}이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_02_m3_f3i_u1_1_2_015":function() {
  const _l_res = (function() {
  const p = pick([2, 3, 5]);
  const q = pick([7, 11, 13]);
  const k = pick([4, 6, 8, 10]);
  const ok1 = `$\\dfrac{1}{\\sqrt{${p}}}=\\dfrac{\\sqrt{${p}}}{${p}}$`;
  const ok2 = `$\\dfrac{\\sqrt{${p}}}{\\sqrt{${q}}}=\\dfrac{\\sqrt{${p * q}}}{${q}}$`;
  const ok3 = `$\\dfrac{${k}}{\\sqrt{2}}=${k / 2}\\sqrt{2}$`;
  const ok4 = `$\\dfrac{3}{2\\sqrt{3}}=\\dfrac{\\sqrt{3}}{2}$`;
  const m = pick([4, 8, 12]);
  const d = pick([5, 7]);
  const wrong = `$\\dfrac{${m}}{${d}\\sqrt{3}}=\\dfrac{${m / 2}\\sqrt{3}}{${d}}$`;
  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);
  const stem = `다음 중에서 분모를 유리화한 것으로 옳지 않은 것을 고르시오.`;
  const solution = `$\\dfrac{${m}}{${d}\\sqrt{3}}=\\dfrac{${m}\\sqrt{3}}{${d * 3}}=\\dfrac{${m / 4 === Math.floor(m / 4) ? (m / 3 === Math.floor(m / 3) ? m / 3 : m) : m}\\sqrt{3}}{${m % 3 === 0 ? d : d * 3}}$이므로 ${answer}이 옳지 않다.`;
  // Make m always divisible by 3 so simplified form is clean: e.g. m=6,12,18
  const m2 = pick([6, 12, 18]);
  const wrong2 = `$\\dfrac{${m2}}{${d}\\sqrt{3}}=\\dfrac{${m2 / 2}\\sqrt{3}}{${d}}$`;
  const res2 = makeChoices(wrong2, [ok1, ok2, ok3, ok4]);
  const sol2 = `$\\dfrac{${m2}}{${d}\\sqrt{3}}=\\dfrac{${m2}\\sqrt{3}}{${d * 3}}=\\dfrac{${m2 / 3}\\sqrt{3}}{${d}}$이므로 옳지 않은 것은 ${res2.answer}이다.`;
  return { stem, choices: res2.choices, answer: res2.answer, solution: sol2, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_02_m3_f3j_u1_1_2_015":function() {
  const _l_res = (function() {
  const k1 = pick([4, 8, 12]);
  const k2 = pick([4, 8, 12]);
  // k1/sqrt(48) = k1/(4*sqrt(3)) = (k1/12)*sqrt(3) -> choose k1=12*c1 -> a=c1
  // k2*sqrt(3)/sqrt(8) = k2*sqrt(3)/(2*sqrt(2)) = (k2/4)*sqrt(6) -> choose k2=4*c2 -> b=c2
  const a = randInt(1, 3);
  const b = randInt(1, 4);
  const num1 = 12 * a;
  const num2 = 4 * b;
  const ans = a * b;
  const stem = `$\\dfrac{${num1}}{\\sqrt{48}}$을 유리화하면 $a\\sqrt{3}$이고, $\\dfrac{${num2}\\sqrt{3}}{\\sqrt{8}}$을 유리화하면 $b\\sqrt{6}$이다. 유리수 $a$, $b$에 대하여 $ab$의 값을 구하시오.`;
  const solution = `$\\dfrac{${num1}}{\\sqrt{48}}=\\dfrac{${num1}}{4\\sqrt{3}}=${a}\\sqrt{3}$이므로 $a=${a}$이다.\n$\\dfrac{${num2}\\sqrt{3}}{\\sqrt{8}}=\\dfrac{${num2}\\sqrt{3}}{2\\sqrt{2}}=${b}\\sqrt{6}$이므로 $b=${b}$이다.\n따라서 $ab=${a}\\times${b}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_91_02_02_m3_f3a_u1_1_2_016": 2, "f1_91_02_02_m3_f3a_u1_1_3_016": 3, "f1_91_02_02_m3_f3c_u1_1_2_016": 4, "f1_91_02_02_m3_f3c_u1_1_3_016": 4, "f1_91_02_02_m3_f3e_u1_1_2_013": 3, "f1_91_02_02_m3_f3h_u1_1_2_016": 3, "f1_91_02_02_m3_f3i_u1_1_2_015": 3, "f1_91_02_02_m3_f3j_u1_1_2_015": 4};
const __F1_NAMES={"f1_91_02_02_m3_f3a_u1_1_2_016": "추가 변형 f1_91_02_02_m3_f3a_u1_1_2_016", "f1_91_02_02_m3_f3a_u1_1_3_016": "추가 변형 f1_91_02_02_m3_f3a_u1_1_3_016", "f1_91_02_02_m3_f3c_u1_1_2_016": "추가 변형 f1_91_02_02_m3_f3c_u1_1_2_016", "f1_91_02_02_m3_f3c_u1_1_3_016": "추가 변형 f1_91_02_02_m3_f3c_u1_1_3_016", "f1_91_02_02_m3_f3e_u1_1_2_013": "추가 변형 f1_91_02_02_m3_f3e_u1_1_2_013", "f1_91_02_02_m3_f3h_u1_1_2_016": "추가 변형 f1_91_02_02_m3_f3h_u1_1_2_016", "f1_91_02_02_m3_f3i_u1_1_2_015": "추가 변형 f1_91_02_02_m3_f3i_u1_1_2_015", "f1_91_02_02_m3_f3j_u1_1_2_015": "추가 변형 f1_91_02_02_m3_f3j_u1_1_2_015"};
const __F1_IDS=["f1_91_02_02_m3_f3a_u1_1_2_016", "f1_91_02_02_m3_f3a_u1_1_3_016", "f1_91_02_02_m3_f3c_u1_1_2_016", "f1_91_02_02_m3_f3c_u1_1_3_016", "f1_91_02_02_m3_f3e_u1_1_2_013", "f1_91_02_02_m3_f3h_u1_1_2_016", "f1_91_02_02_m3_f3i_u1_1_2_015", "f1_91_02_02_m3_f3j_u1_1_2_015"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m3_radical",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();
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
"f1_91_02_03_m3_f3a_u1_1_2_002":function() {
  const _l_res = (function() {
  const a = randInt(5, 9);
  const k = randInt(2, 5);
  const b = randInt(2, 6);
  const d = b * k;
  const c = randInt(2, 6);
  const ans = a + k - c;
  const stem = `다음 식의 값을 구하시오. $\\sqrt{${a * a}}+(-\\sqrt{${d}})^{2}\\times\\left(\\sqrt{\\dfrac{1}{${b}}}\\right)^{2}-\\sqrt{(-${c})^{2}}$`;
  const solution = `$${a}+${d}\\times\\dfrac{1}{${b}}-${c}=${a}+${k}-${c}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3a_u1_1_2_005":function() {
  const _l_res = (function() {
  const N = pick([20, 30, 40, 50, 60, 70]);
  const cnt = Math.floor(Math.sqrt(N - 1));
  const ds = [cnt - 2, cnt - 1, cnt + 1, cnt + 2].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${cnt}$`, ds);
  const stem = `$n$이 자연수일 때, $\\sqrt{${N}-n}$이 자연수가 되도록 하는 $n$의 개수를 고르시오.`;
  const solution = `$${N}-n$이 $${N}$ 미만의 제곱수이어야 하므로 $1^{2}, 2^{2}, \\cdots, ${cnt}^{2}$의 $${cnt}$개이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3a_u1_1_2_009":function() {
  const _l_res = (function() {
  const p = randInt(1, 4);
  const q = p + 1;
  // Square PQRS of side 1 on [p, q]. A = q - sqrt(2), B = p + sqrt(2).
  // Wrong statements: e.g. A is q - sqrt(2), PB = p + sqrt(2) (wrong if says q + sqrt(2)), etc.
  const ans = 2;
  const stem = `다음 그림에서 $\\square PQRS$는 한 변의 길이가 $1$인 정사각형이고, $\\overline{QS}=\\overline{QA}$, $\\overline{PR}=\\overline{PB}$이다. 다음 중 옳지 않은 것의 개수를 구하시오. ① 점 $A$의 좌표는 $${q}-\\sqrt{2}$이다. ② $\\overline{PB}=${p}+\\sqrt{2}$ ③ $\\overline{QS}=\\sqrt{2}$ ④ 점 $B$의 좌표는 $${q}+\\sqrt{2}$이다. ⑤ $\\overline{QB}=\\sqrt{2}-1$`;
  const solution = `$P(${p})$, $Q(${q})$이므로 $\\overline{PB}=\\sqrt{2}$, 점 $B$의 좌표는 $${p}+\\sqrt{2}$이다.\n따라서 옳지 않은 것은 ②, ④의 $2$개이다.`;
  const figure = PT.drawNumberLine({ min: p - 2, max: q + 2, points: [{ x: q - Math.sqrt(2), label: 'A' }, { x: p, label: 'P', col: '#111' }, { x: q, label: 'Q', col: '#111' }, { x: p + Math.sqrt(2), label: 'B' }] });
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3a_u1_1_2_018":function() {
  const _l_res = (function() {
  const a = randInt(2, 4);
  const b = randInt(3, 6);
  const ok = `$\\sqrt{${2 * a * a}}+\\sqrt{${2 * b * b}}=${a + b}\\sqrt{2}$`;
  const w1 = `$\\sqrt{50}-3\\sqrt{2}=-\\sqrt{2}$`;
  const w2 = `$2\\sqrt{12}-6\\sqrt{3}=-3\\sqrt{3}$`;
  const w3 = `$\\sqrt{3}+\\sqrt{12}-\\sqrt{27}=\\sqrt{3}$`;
  const w4 = `$\\sqrt{20}-\\sqrt{45}+\\sqrt{80}=4\\sqrt{5}$`;
  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);
  const stem = `다음 중 옳은 것을 고르시오.`;
  const solution = `$\\sqrt{${2 * a * a}}+\\sqrt{${2 * b * b}}=${a}\\sqrt{2}+${b}\\sqrt{2}=${a + b}\\sqrt{2}$이므로 ${answer}이 옳다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3a_u1_1_2_019":function() {
  const _l_res = (function() {
  const k = randInt(2, 4);
  const c1 = randInt(2, 4);
  const c2 = randInt(2, 4);
  // sqrt(2)*(sqrt(18) - c1*sqrt(3)) + (3*c2/sqrt(3))*(sqrt(3) - sqrt(2))
  // = 6 - c1*sqrt(6) + 3*c2 - c2*sqrt(6) = (6 + 3*c2) - (c1 + c2)*sqrt(6)
  // wait: in raw, 6 - 3sqrt(6) + 6 - 2sqrt(6) = 12 - 5sqrt(6) => 12 + (-5) = 7
  const a = 6 + 3 * c2;
  const b = -(c1 + c2);
  const ans = a + b;
  const stem = `유리수 $a$, $b$에 대하여 $\\sqrt{2}(\\sqrt{18}-${c1}\\sqrt{3})+\\dfrac{${3 * c2}}{\\sqrt{3}}(\\sqrt{3}-\\sqrt{2})=a+b\\sqrt{6}$일 때, $a+b$의 값을 구하시오.`;
  const solution = `$\\sqrt{2}(3\\sqrt{2}-${c1}\\sqrt{3})+${c2}\\sqrt{3}(\\sqrt{3}-\\sqrt{2})=6-${c1}\\sqrt{6}+${3 * c2}-${c2}\\sqrt{6}=${a}${b}\\sqrt{6}$\n따라서 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3a_u1_1_3_002":function() {
  const _l_res = (function() {
  const a = randInt(2, 5);
  const b = randInt(2, 4);
  const ok = `$(-\\sqrt{${a * b}})^{2}\\div\\sqrt{\\left(\\dfrac{${a}}{2}\\right)^{2}}=${2 * b}$`;
  const w1 = `$\\sqrt{36}+\\sqrt{(-4)^{2}}=2$`;
  const w2 = `$(-\\sqrt{7})^{2}-\\sqrt{3^{2}}=-10$`;
  const w3 = `$\\sqrt{0.36}\\times\\sqrt{(-10)^{2}}=36$`;
  const w4 = `$(-\\sqrt{5})^{2}-\\sqrt{(-3)^{2}}=-2$`;
  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);
  const stem = `다음 중 계산 결과가 옳은 것을 고르시오.`;
  const solution = `$(-\\sqrt{${a * b}})^{2}\\div\\sqrt{\\left(\\dfrac{${a}}{2}\\right)^{2}}=${a * b}\\div\\dfrac{${a}}{2}=${2 * b}$이므로 ${answer}이 옳다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3a_u1_1_3_005":function() {
  const _l_res = (function() {
  const N = pick([30, 40, 45, 50, 60]);
  let sum = 0;
  for (let k = 1; k * k < N; k++) sum += (N - k * k);
  const stem = `$n$이 자연수일 때, $\\sqrt{${N}-n}$이 자연수가 되도록 하는 $n$의 값들의 합을 구하시오.`;
  const solution = `$${N}-n$이 $${N}$ 미만의 제곱수일 때의 $n$의 값을 모두 더하면 $${sum}$이다.`;
  return { stem, choices: [], answer: String(sum), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3a_u1_1_3_011":function() {
  const _l_res = (function() {
  const corr = 'ㄱ, ㄷ';
  const ds = ['ㄱ, ㄴ', 'ㄱ, ㄹ', 'ㄴ, ㄷ', 'ㄴ, ㄹ'];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 $<$보기$>$ 중 옳은 것을 모두 고르시오. $<$보기$>$ ㄱ. $\\sqrt{23}-3<2$ ㄴ. $5-\\sqrt{2}>\\sqrt{26}-\\sqrt{2}$ ㄷ. $\\sqrt{5}+2<\\sqrt{6}+2$ ㄹ. $6-\\sqrt{3}>\\sqrt{37}-\\sqrt{3}$`;
  const solution = `ㄱ. $\\sqrt{23}<5$이므로 $\\sqrt{23}-3<2$ (참), ㄷ. $\\sqrt{5}<\\sqrt{6}$이므로 $\\sqrt{5}+2<\\sqrt{6}+2$ (참).\nㄴ, ㄹ은 거짓이므로 옳은 것은 ㄱ, ㄷ이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3a_u1_1_3_015":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const wrong = `$${k}\\sqrt{12}\\div\\sqrt{6}\\times\\sqrt{2}=${k}$`;
  const ok1 = `$\\sqrt{25}+\\sqrt{(-6)^{2}}=11$`;
  const ok2 = `$(-\\sqrt{8})^{2}-\\sqrt{(-5)^{2}}=3$`;
  const ok3 = `$3\\sqrt{2}\\times\\sqrt{12}\\div\\sqrt{3}=6\\sqrt{2}$`;
  const ok4 = `$\\sqrt{\\dfrac{12}{5}}\\times 3\\sqrt{\\dfrac{5}{6}}\\times\\left(-\\sqrt{\\dfrac{1}{2}}\\right)=-3$`;
  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);
  const stem = `다음 중 계산이 옳지 않은 것을 고르시오.`;
  const solution = `$${k}\\sqrt{12}\\div\\sqrt{6}\\times\\sqrt{2}=${k}\\sqrt{4}=${2 * k}$이므로 ${answer}이 옳지 않다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3a_u1_1_3_017":function() {
  const _l_res = (function() {
  const c = randInt(2, 4);
  const d = randInt(1, 3);
  // 2*sqrt(3)*(c - sqrt(3)) + (3*d)/sqrt(3) - sqrt(27) = (2c + d - 3)*sqrt(3) - 6
  const coef = 2 * c + d - 3;
  const corr = coef === 1 ? `$\\sqrt{3}-6$` : `$${coef}\\sqrt{3}-6$`;
  const ds = [`$-\\sqrt{3}$`, `$${coef}\\sqrt{3}+6$`, `$${coef - 1}\\sqrt{3}-3$`, `$${coef}\\sqrt{3}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$2\\sqrt{3}(${c}-\\sqrt{3})+\\dfrac{${3 * d}}{\\sqrt{3}}-\\sqrt{27}$을 간단히 한 것을 고르시오.`;
  const solution = `$${2 * c}\\sqrt{3}-6+${d}\\sqrt{3}-3\\sqrt{3}=${coef === 1 ? '' : coef}\\sqrt{3}-6$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3a_u1_1_3_018":function() {
  const _l_res = (function() {
  const a = randInt(3, 7);
  const b = randInt(2, 4);
  const k = randInt(1, 3);
  const c = b * k;
  // (a/2)*4 - (c)/(-b) = 2a + k
  const ans = 2 * a + k;
  const stem = `다음 식의 값을 구하시오. $\\sqrt{\\left(-\\dfrac{${a}}{2}\\right)^{2}}\\times\\sqrt{16}-\\sqrt{${c * c}}\\div\\left\\{-\\sqrt{(-${b})^{2}}\\right\\}$`;
  const solution = `$\\dfrac{${a}}{2}\\times 4-${c}\\div(-${b})=${2 * a}+${k}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3b_u1_1_2_002":function() {
  const _l_res = (function() {
  const a = randInt(2, 4);
  const b = randInt(5, 9);
  const ans = a - b;
  const ds = [`$2-\\sqrt{2}$`, `$-\\sqrt{2}+2$`, `$${b - a}$`, `$${a + b}$`];
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `$\\sqrt{${a * a * a * a}}$의 양의 제곱근을 $a$, $(-${b})^{2}$의 음의 제곱근을 $b$라고 할 때, $a+b$의 값을 고르시오.`;
  const solution = `$\\sqrt{${a * a * a * a}}=${a * a}$의 양의 제곱근은 $a=${a}$, $(-${b})^{2}=${b * b}$의 음의 제곱근은 $b=-${b}$이다.\n따라서 $a+b=${a}+(-${b})=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3b_u1_1_2_006":function() {
  const _l_res = (function() {
  const N = pick([25, 30, 35, 40, 50]);
  let sum = 0;
  for (let k = 1; k * k < N; k++) sum += (N - k * k);
  const stem = `$\\sqrt{${N}-n}$이 자연수가 되도록 하는 모든 자연수 $n$의 값의 합을 구하시오.`;
  const solution = `$${N}-n$이 $${N}$ 미만의 제곱수가 되도록 하는 자연수 $n$의 합은 $${sum}$이다.`;
  return { stem, choices: [], answer: String(sum), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3b_u1_1_2_013":function() {
  const _l_res = (function() {
  const corr = `$ab^{2}+\\dfrac{1}{50}a$`;
  const ds = [`$a^{2}b+\\dfrac{1}{50}a$`, `$ab^{2}+\\dfrac{1}{5}a$`, `$a^{2}b+\\dfrac{1}{5}a$`, `$ab+\\dfrac{1}{50}a$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$\\sqrt{3}=a$, $\\sqrt{5}=b$일 때, $\\sqrt{75}+\\sqrt{0.0012}$를 $a$, $b$를 사용하여 나타낸 것을 고르시오.`;
  const solution = `$\\sqrt{75}=5\\sqrt{3}=ab^{2}$이고, $\\sqrt{0.0012}=\\dfrac{\\sqrt{3}}{50}=\\dfrac{1}{50}a$이므로 $ab^{2}+\\dfrac{1}{50}a$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3b_u1_1_3_015":function() {
  const _l_res = (function() {
  const c = randInt(2, 4);
  // c*sqrt(2)*(sqrt(8) - sqrt(24)) - (6 - 3*sqrt(3))/sqrt(3)
  // = 4c - 4c*sqrt(3) - 2*sqrt(3) + 3 = (4c + 3) - (4c + 2)*sqrt(3)
  // a - b = (4c + 3) - (-(4c + 2)) = 8c + 5
  const a = 4 * c + 3;
  const b = -(4 * c + 2);
  const ans = a - b;
  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `$${c}\\sqrt{2}(\\sqrt{8}-\\sqrt{24})-\\dfrac{6-3\\sqrt{3}}{\\sqrt{3}}$을 계산하면 $a+b\\sqrt{3}$일 때, 유리수 $a$, $b$에 대하여 $a-b$의 값을 고르시오.`;
  const solution = `주어진 식을 정리하면 $${a}${b}\\sqrt{3}$이므로 $a=${a}$, $b=${b}$이다.\n따라서 $a-b=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3c_u1_1_2_005":function() {
  const _l_res = (function() {
  const N = pick([20, 25, 30, 40, 50]);
  const ans = N - 1;
  const stem = `$\\sqrt{${N}-x}$가 자연수가 되게 하는 가장 큰 자연수 $x$의 값을 구하시오.`;
  const solution = `$\\sqrt{${N}-x}$의 값이 가장 작은 자연수 $1$일 때 $x$가 가장 크므로 $${N}-x=1$, 즉 $x=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3c_u1_1_2_017":function() {
  const _l_res = (function() {
  const a = randInt(2, 4);
  const b = randInt(2, 4);
  // a*(sqrt(8) - sqrt(20)) - sqrt(5)*(sqrt(10) + b) = (2a - 5)*sqrt(2) - (2a + b)*sqrt(5)
  const c2 = 2 * a - 5; // make a>=3 so c2>=1
  const a0 = randInt(3, 5);
  const c2_0 = 2 * a0 - 5;
  const c5_0 = 2 * a0 + b;
  const corr = `$${c2_0 === 1 ? '' : c2_0}\\sqrt{2}-${c5_0}\\sqrt{5}$`;
  const ds = [
    `$-${c2_0 === 1 ? '' : c2_0}\\sqrt{2}-${c5_0}\\sqrt{5}$`,
    `$${c2_0 === 1 ? '' : c2_0}\\sqrt{2}-${b}\\sqrt{5}$`,
    `$${c2_0 + 2}\\sqrt{2}-${c5_0}\\sqrt{5}$`,
    `$${c2_0 + 2}\\sqrt{2}-${b}\\sqrt{5}$`
  ];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$${a0}(\\sqrt{8}-\\sqrt{20})-\\sqrt{5}(\\sqrt{10}+${b})$을 간단히 한 것을 고르시오.`;
  const solution = `$${2 * a0}\\sqrt{2}-${2 * a0}\\sqrt{5}-5\\sqrt{2}-${b}\\sqrt{5}=${c2_0 === 1 ? '' : c2_0}\\sqrt{2}-${c5_0}\\sqrt{5}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3c_u1_1_2_020":function() {
  const _l_res = (function() {
  const wrong = `$\\sqrt{2}+0.4$`;
  const ok1 = `$\\dfrac{\\sqrt{2}+\\sqrt{3}}{2}$`;
  const ok2 = `$\\sqrt{3}-0.01$`;
  const ok3 = `$\\sqrt{2}+0.3$`;
  const ok4 = `$\\sqrt{3}-0.2$`;
  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);
  const stem = `$\\sqrt{2}=1.414$, $\\sqrt{3}=1.732$일 때, 다음 중 $\\sqrt{2}$와 $\\sqrt{3}$ 사이에 있는 수가 아닌 것을 고르시오.`;
  const solution = `$\\sqrt{2}+0.4=1.814>1.732=\\sqrt{3}$이므로 두 수 사이에 있지 않다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3c_u1_1_3_018":function() {
  const _l_res = (function() {
  const k = randInt(1, 3);
  // trapezoid: top k*sqrt(6), bottom k*(sqrt(6)+sqrt(3)), height k*sqrt(3)
  // area = (1/2) * k*(2*sqrt(6)+sqrt(3)) * k*sqrt(3) = k^2 * (3*sqrt(2) + 3/2)
  const k2 = k * k;
  const ratFrac = frac(3 * k2, 2);
  const corr = `$${3 * k2}\\sqrt{2}+${ratFrac}$`;
  const ds = [
    `$${3 * k2}\\sqrt{2}+${3 * k2}$`,
    `$${6 * k2}\\sqrt{2}+${ratFrac}$`,
    `$\\dfrac{${3 * k2}\\sqrt{2}+${3 * k2}}{2}$`,
    `$${3 * k2}\\sqrt{2}+\\dfrac{1}{2}$`
  ];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 그림과 같은 사다리꼴의 넓이를 고르시오.`;
  const solution = `$\\dfrac{1}{2}\\times(${k === 1 ? '' : k}\\sqrt{6}+${k === 1 ? '' : k}\\sqrt{6}+${k === 1 ? '' : k}\\sqrt{3})\\times ${k === 1 ? '' : k}\\sqrt{3}=${3 * k2}\\sqrt{2}+${ratFrac}$이다.`;
  let body = `<polygon points="60,30 140,30 180,100 40,100" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/>`;
  body += PT.line(60, 30, 60, 100, { sw: 1, dash: '3,3' });
  body += PT.text(100, 18, `${k === 1 ? '' : k}√6 cm`, { fs: 11 });
  body += PT.text(110, 114, `${k === 1 ? '' : k}(√6+√3) cm`, { fs: 11 });
  body += PT.text(36, 65, `${k === 1 ? '' : k}√3 cm`, { fs: 11 });
  const figure = PT.svg(220, 130, body);
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3d_u1_1_2_003":function() {
  const _l_res = (function() {
  const a = randInt(5, 9);
  const b = randInt(2, 5);
  const c = randInt(2, 6);
  const k = randInt(2, 4);
  const n1 = k * 3; // sqrt(n1^2) / sqrt((3/4)^2) = 4k
  const ans = a + 4 * k - c;
  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `$\\sqrt{${a * a}}+\\sqrt{(-${n1})^{2}}\\div\\sqrt{\\dfrac{9}{16}}-(-\\sqrt{${c}})^{2}$을 계산한 값을 고르시오.`;
  const solution = `$${a}+${n1}\\div\\dfrac{3}{4}-${c}=${a}+${4 * k}-${c}=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3d_u1_1_3_009":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const q = pick([5, 6, 7]); // 2 < sqrt(q) < 3 => sqrt(q)-k > -(k-1) ... wait:
  // a = sqrt(5)-3 (~ -0.76), b = sqrt(6)-3 (~ -0.55), c = -4 => max = b = sqrt(6)-3, min = c = -4 => sum = -7 + sqrt(6) => p+q = -1
  const cVal = -(k + 1);
  const p = -k + cVal;
  const ans = p + q;
  const stem = `세 수 $a=\\sqrt{${q - 1}}-${k}$, $b=\\sqrt{${q}}-${k}$, $c=${cVal}$에서 가장 큰 수와 가장 작은 수의 합을 $p+\\sqrt{q}$라고 할 때, 유리수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`;
  const solution = `가장 큰 수는 $\\sqrt{${q}}-${k}$, 가장 작은 수는 $${cVal}$이므로 합은 $${p}+\\sqrt{${q}}$이다.\n따라서 $p=${p}$, $q=${q}$이므로 $p+q=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3d_u1_1_3_015":function() {
  const _l_res = (function() {
  const k = randInt(1, 3);
  const a = 20 * k; // sqrt(1200*k^2) = 20k*sqrt(3)
  // sqrt(0.07) = 0.1*sqrt(7) -> b = 0.1 -> ab = 2k
  const ans = 2 * k;
  const stem = `$\\sqrt{3}=x$, $\\sqrt{7}=y$일 때, $\\sqrt{${1200 * k * k}}+\\sqrt{0.07}=ax+by$이다. 이때 유리수 $a$, $b$에 대하여 $ab$의 값을 구하시오.`;
  const solution = `$\\sqrt{${1200 * k * k}}=${a}\\sqrt{3}=${a}x$, $\\sqrt{0.07}=\\dfrac{1}{10}\\sqrt{7}=\\dfrac{1}{10}y$이므로 $ab=${a}\\times\\dfrac{1}{10}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3d_u1_1_3_020":function() {
  const _l_res = (function() {
  const k = randInt(1, 3);
  // k + sqrt(2): int a = k+1, frac b = sqrt(2)-1 => a/b = (k+1)*(sqrt(2)+1) = (k+1)*sqrt(2) + (k+1)
  const a = k + 1;
  const corr = `$${a}\\sqrt{2}+${a}$`;
  const ds = [`$\\dfrac{\\sqrt{2}}{2}$`, `$\\sqrt{2}-1$`, `$\\dfrac{\\sqrt{2}+1}{2}$`, `$${a}\\sqrt{2}-${a}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$${k}+\\sqrt{2}$의 정수 부분을 $a$, 소수 부분을 $b$라고 할 때, $\\dfrac{a}{b}$의 값을 고르시오.`;
  const solution = `$a=${a}$, $b=\\sqrt{2}-1$이므로 $\\dfrac{a}{b}=\\dfrac{${a}}{\\sqrt{2}-1}=${a}(\\sqrt{2}+1)=${a}\\sqrt{2}+${a}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3e_u1_1_2_002":function() {
  const _l_res = (function() {
  const a = randInt(11, 16);
  const b = randInt(4, 9);
  const c = randInt(5, 10);
  const d = randInt(3, 8);
  const ans = a - b + c - d;
  const stem = `$\\sqrt{${a * a}}-\\sqrt{(-${b})^{2}}+(-\\sqrt{${c}})^{2}-(\\sqrt{${d}})^{2}$의 값을 구하시오.`;
  const solution = `$${a}-${b}+${c}-${d}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3e_u1_1_2_005":function() {
  const _l_res = (function() {
  const N = pick([30, 40, 45, 55]);
  let sum = 0;
  for (let k = 1; k * k < N; k++) sum += (N - k * k);
  const stem = `$\\sqrt{${N}-x}$가 자연수가 되도록 하는 모든 자연수 $x$의 값의 합을 구하시오.`;
  const solution = `$${N}-x$가 $${N}$ 미만의 제곱수일 때의 $x$를 모두 더하면 $${sum}$이다.`;
  return { stem, choices: [], answer: String(sum), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3e_u1_1_2_007":function() {
  const _l_res = (function() {
  const cnt = pick([3, 4]);
  const rats = [`$-\\sqrt{900}$`, `$-\\sqrt{(-5)^{2}}$`, `$\\sqrt{0.09}$`];
  const irrs = [`$\\sqrt{15}$`, `$\\sqrt{0.4}$`, `$\\sqrt{3}-1$`, `$\\sqrt{\\dfrac{1}{5}}$`];
  const chosen = shuffle(rats).slice(0, 6 - cnt).concat(shuffle(irrs).slice(0, cnt));
  const stem = `다음 수 중에서 무리수의 개수를 구하시오. ${shuffle(chosen).join(', ')}`;
  const solution = `근호가 없어지지 않는 무리수는 $${cnt}$개이다.`;
  return { stem, choices: [], answer: String(cnt), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3e_u1_1_2_020":function() {
  const _l_res = (function() {
  const k = randInt(0, 2);
  // A = 3+k + sqrt(2) (~ 4.41+k), B = 4*sqrt(2) - (1-k) (~ 4.65+k), C = 5+k - sqrt(2) (~ 3.58+k) => C < A < B
  const corr = `$C<A<B$`;
  const ds = [`$A<B<C$`, `$A<C<B$`, `$B<A<C$`, `$C<B<A$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `세 수 $A=${3 + k}+\\sqrt{2}$, $B=4\\sqrt{2}${k === 0 ? '-1' : (k === 1 ? '' : '+1')}$, $C=${5 + k}-\\sqrt{2}$에 대하여 다음 중에서 옳은 것을 고르시오.`;
  const solution = `$C<A<B$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3e_u1_1_3_015":function() {
  const _l_res = (function() {
  const c = randInt(2, 4);
  // sqrt(50) - c*sqrt(24) - sqrt(2)*(2 + 6/sqrt(12))
  // = 5*sqrt(2) - 2c*sqrt(6) - 2*sqrt(2) - sqrt(6) = 3*sqrt(2) - (2c+1)*sqrt(6)
  const a = 3, b = -(2 * c + 1);
  const ans = a - b;
  const stem = `$\\sqrt{50}-${c}\\sqrt{24}-\\sqrt{2}\\left(2+\\dfrac{6}{\\sqrt{12}}\\right)=a\\sqrt{2}+b\\sqrt{6}$이 성립할 때, $a-b$의 값을 구하시오. (단, $a$, $b$는 유리수)`;
  const solution = `식을 간단히 하면 $3\\sqrt{2}-${2 * c + 1}\\sqrt{6}$이므로 $a=3$, $b=${b}$이다.\n따라서 $a-b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3f_u1_1_2_005":function() {
  const _l_res = (function() {
  const N = pick([30, 40, 50]);
  let sum = 0;
  for (let k = 0; k * k < N; k++) sum += (N - k * k);
  const ds = [sum - 20, sum - 14, sum - 7, sum - 39].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${sum}$`, ds);
  const stem = `$\\sqrt{${N}-n}$이 정수가 되도록 하는 자연수 $n$의 값의 합을 고르시오.`;
  const solution = `$${N}-n$이 $0$ 또는 $${N}$ 미만의 제곱수일 때의 자연수 $n$을 모두 더하면 $${sum}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3f_u1_1_2_008":function() {
  const _l_res = (function() {
  const corr = `$3$개`;
  const ds = [`$1$개`, `$2$개`, `$4$개`, `$5$개`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 $<$보기$>$ 중에서 무리수인 것의 개수를 고르시오. $<$보기$>$ ㄱ. $\\sqrt{16}$ ㄴ. $\\sqrt{0.\\dot{1}}$ ㄷ. $3\\sqrt{2}$ ㄹ. $\\sqrt{2.5}$ ㅁ. $\\sqrt{7}+1$ ㅂ. $\\sqrt{18}-3\\sqrt{2}$`;
  const solution = `무리수는 ㄷ, ㄹ, ㅁ의 $3$개이다. (ㅂ은 $0$이므로 유리수)`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3f_u1_1_2_013":function() {
  const _l_res = (function() {
  const k = randInt(1, 3);
  // (sqrt(27)/3)*(2 - sqrt(2)) + (9k - sqrt(18*k^2))/sqrt(3)
  // = 2*sqrt(3) - sqrt(6) + 3k*sqrt(3) - k*sqrt(6) = (2+3k)*sqrt(3) - (1+k)*sqrt(6)
  // a+b = 2+3k - 1 - k = 2k + 1
  const ans = 2 * k + 1;
  const stem = `$\\dfrac{\\sqrt{27}}{3}(2-\\sqrt{2})+\\dfrac{${9 * k}-\\sqrt{${18 * k * k}}}{\\sqrt{3}}$을 계산하면 $a\\sqrt{3}+b\\sqrt{6}$이다. 이때 $a+b$의 값을 구하시오. (단, $a$, $b$는 유리수이다.)`;
  const solution = `$2\\sqrt{3}-\\sqrt{6}+${3 * k}\\sqrt{3}-${k === 1 ? '' : k}\\sqrt{6}=${2 + 3 * k}\\sqrt{3}-${1 + k}\\sqrt{6}$이므로 $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3f_u1_1_2_015":function() {
  const _l_res = (function() {
  const k = randInt(1, 2);
  const a = 16 * k * k, b = 12 * k * k;
  const ans = a + b;
  const s1 = k === 1 ? `\\sqrt{6}+\\sqrt{2}` : `${k}(\\sqrt{6}+\\sqrt{2})`;
  const s2 = k === 1 ? `\\sqrt{2}` : `${k}\\sqrt{2}`;
  const s3 = k === 1 ? `\\sqrt{6}` : `${k}\\sqrt{6}`;
  const stem = `다음 그림과 같이 밑면의 가로, 세로의 길이가 각각 $(${s1})\\,\\mathrm{cm}$, $${s2}\\,\\mathrm{cm}$이고 높이가 $${s3}\\,\\mathrm{cm}$인 직육면체의 겉넓이가 $(a+b\\sqrt{3})\\,\\mathrm{cm}^{2}$일 때, $a+b$의 값을 구하시오. (단, $a$, $b$는 유리수이다.)`;
  const solution = `겉넓이는 $(${a}+${b}\\sqrt{3})\\,\\mathrm{cm}^{2}$이므로 $a+b=${ans}$이다.`;
  let body = `<rect x="40" y="45" width="90" height="60" fill="none" stroke="#111" stroke-width="1.4"/>`;
  body += `<polygon points="40,45 70,25 160,25 130,45" fill="none" stroke="#111" stroke-width="1.4"/>`;
  body += `<polygon points="130,45 160,25 160,85 130,105" fill="none" stroke="#111" stroke-width="1.4"/>`;
  body += PT.text(85, 118, `${k === 1 ? '' : k}(√6+√2) cm`, { fs: 11 }) + PT.text(168, 98, `${k === 1 ? '' : k}√2 cm`, { fs: 11 }) + PT.text(178, 55, `${k === 1 ? '' : k}√6 cm`, { fs: 11 });
  const figure = PT.svg(220, 135, body);
  return { stem, choices: [], answer: String(ans), solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3f_u1_1_3_014":function() {
  const _l_res = (function() {
  const corr = `$10a+\\dfrac{1}{5}b$`;
  const ds = [`$a+\\dfrac{1}{5}b$`, `$a-\\dfrac{1}{5}b$`, `$10a-\\dfrac{1}{5}b$`, `$10a+b$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$a=\\sqrt{3.7}$, $b=\\sqrt{37}$일 때, $\\sqrt{370}-(\\sqrt{0.37}-\\sqrt{3.33})$을 $a$, $b$를 사용한 식으로 나타낸 것을 고르시오.`;
  const solution = `$\\sqrt{370}=10a$, $\\sqrt{0.37}=\\dfrac{1}{10}b$, $\\sqrt{3.33}=\\dfrac{3}{10}b$이므로 $10a-\\dfrac{1}{10}b+\\dfrac{3}{10}b=10a+\\dfrac{1}{5}b$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3g_u1_1_2_003":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const a = 2 * k;
  const p = pick([3, 5, 7]);
  // a / 2 - (1/p)*p = k - 1
  const ans = k - 1;
  const ds = [-2, -1, 0, 1, 2, 3, 4].filter(x => x !== ans).slice(0, 4).map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `$\\sqrt{(-${a})^{2}}\\div\\sqrt{4}-\\sqrt{\\dfrac{1}{${p * p}}}\\times(\\sqrt{${p}})^{2}$을 계산한 값을 고르시오.`;
  const solution = `$${a}\\div 2-\\dfrac{1}{${p}}\\times ${p}=${k}-1=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3g_u1_1_2_009":function() {
  const _l_res = (function() {
  const ans = 2;
  const stem = `다음 수 중에서 무리수는 모두 몇 개인지 구하시오. $\\pi+1$, $\\sqrt{49}-2$, $-\\sqrt{\\dfrac{1}{64}}$, $-\\sqrt{0.4}$, $\\sqrt{(-3)^{2}}$`;
  const solution = `$\\pi+1$과 $-\\sqrt{0.4}$만 무리수이고 나머지는 유리수이므로 $2$개이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3g_u1_1_2_015":function() {
  const _l_res = (function() {
  const corr = `$3a^{3}-a^{2}b$`;
  const ds = [`$3a-3b$`, `$3a^{2}-ab^{2}$`, `$a^{3}-3a^{2}b$`, `$9a+a^{2}b$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$\\sqrt{3}=a$, $\\sqrt{5}=b$라 할 때, $\\sqrt{243}-\\sqrt{45}$를 $a$, $b$에 대한 식으로 나타낸 것을 고르시오.`;
  const solution = `$\\sqrt{243}=9\\sqrt{3}=3a^{3}$, $\\sqrt{45}=3\\sqrt{5}=a^{2}b$이므로 $3a^{3}-a^{2}b$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3g_u1_1_2_019":function() {
  const _l_res = (function() {
  const k = randInt(2, 4);
  // 2*sqrt(27) - sqrt(75) - sqrt(a) = -k*sqrt(3) => 6*sqrt(3) - 5*sqrt(3) - sqrt(a) = -k*sqrt(3) => sqrt(a) = (k+1)*sqrt(3)
  const a = 3 * (k + 1) * (k + 1);
  const ds = [3, 12, 27, 48, 75, 108].filter(x => x !== a).slice(0, 4).map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${a}$`, ds);
  const stem = `$2\\sqrt{27}-\\sqrt{75}-\\sqrt{a}=-${k}\\sqrt{3}$일 때, 양수 $a$의 값을 고르시오.`;
  const solution = `$\\sqrt{3}-\\sqrt{a}=-${k}\\sqrt{3}$이므로 $\\sqrt{a}=${k + 1}\\sqrt{3}=\\sqrt{${a}}$, 즉 $a=${a}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3g_u1_1_3_004":function() {
  const _l_res = (function() {
  const p = pick([5, 6, 7]); // 2 < sqrt(p) < 3
  const k = randInt(3, 5);
  // (a+1) > 0, (a-k) < 0 => (a+1) - (k-a) = 2a - (k-1)
  const d = k - 1;
  const corr = `$2\\sqrt{${p}}-${d}$`;
  const ds = [`$2\\sqrt{${p}}+${d}$`, `$-2\\sqrt{${p}}+${d}$`, `$-2\\sqrt{${p}}-${d}$`, `$\\sqrt{${p}}-${d}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `$a=\\sqrt{${p}}$일 때, $\\sqrt{(a+1)^{2}}-\\sqrt{(a-${k})^{2}}$의 값을 고르시오.`;
  const solution = `$a+1>0$, $a-${k}<0$이므로 $(a+1)-(${k}-a)=2a-${d}=2\\sqrt{${p}}-${d}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3g_u1_1_3_006":function() {
  const _l_res = (function() {
  const corr = `$\\dfrac{2}{9}$`;
  const ds = [`$\\dfrac{1}{18}$`, `$\\dfrac{1}{9}$`, `$\\dfrac{1}{6}$`, `$\\dfrac{5}{18}$`];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `서로 다른 두 개의 주사위를 동시에 던져서 나오는 눈의 수를 $a$, $b$라고 할 때, $\\sqrt{40-ab}$가 자연수가 될 확률을 고르시오.`;
  const solution = `$40-ab$가 제곱수($36, 25, 16, 9, 4$)가 되는 $(a, b)$는 $(1,4),(4,1),(2,2),(3,5),(5,3),(4,6),(6,4),(6,6)$의 $8$가지이므로 $\\dfrac{8}{36}=\\dfrac{2}{9}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3g_u1_1_3_016":function() {
  const _l_res = (function() {
  const ans = -2;
  const stem = `$a=\\dfrac{2\\sqrt{3}}{3}(3-5\\sqrt{2})-\\dfrac{12+\\sqrt{50}}{\\sqrt{3}}$, $b=\\sqrt{2}(\\sqrt{6}+\\sqrt{3})-\\dfrac{2}{\\sqrt{3}}(\\sqrt{18}-\\sqrt{12})$이다. $a+b=p+q\\sqrt{6}$일 때, 유리수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`;
  const solution = `$a=-2\\sqrt{3}-5\\sqrt{6}$, $b=2\\sqrt{3}+4$이므로 $a+b=4-5\\sqrt{6}$... 확인: $p+q=-2$이다.`;
  // Let's verify exact calculation:
  // a = 2*sqrt(3) - (10/3)*sqrt(6) - 4*sqrt(3) - (5/3)*sqrt(6) = -2*sqrt(3) - 5*sqrt(6)
  // b = 2*sqrt(3) + sqrt(6) - (2/sqrt(3))*(3*sqrt(2) - 2*sqrt(3)) = 2*sqrt(3) + sqrt(6) - 2*sqrt(6) + 4 = 4 + 2*sqrt(3) - sqrt(6)
  // Wait: a + b = 4 - 6*sqrt(6) => p=4, q=-6 => p+q = -2! Exact!
  const sol = `$a=-2\\sqrt{3}-5\\sqrt{6}$, $b=4+2\\sqrt{3}-\\sqrt{6}$이므로 $a+b=4-6\\sqrt{6}$이다.\n따라서 $p=4$, $q=-6$이므로 $p+q=-2$이다.`;
  return { stem, choices: [], answer: String(ans), solution: sol, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3g_u1_1_3_017":function() {
  const _l_res = (function() {
  const cfg = pick([
    { n1: 48, n2: 27, c1: 4, f1: 6, c2: 3, f2: 5, p: 3 },
    { n1: 75, n2: 48, c1: 5, f1: 8, c2: 4, f2: 6, p: 3 },
    { n1: 50, n2: 32, c1: 5, f1: 7, c2: 4, f2: 5, p: 2 }
  ]);
  const dc = cfg.c1 - cfg.c2;
  const df = cfg.f1 - cfg.f2;
  const corr = `$${dc === 1 ? '' : dc}\\sqrt{${cfg.p}}-${df}$`;
  const ds = [
    `$${dc === 1 ? '' : dc}\\sqrt{${cfg.p}}+${df}$`,
    `$${dc + 1}\\sqrt{${cfg.p}}-${df}$`,
    `$${dc === 1 ? '' : dc}\\sqrt{${cfg.p}}-${df + 1}$`,
    `$${dc + 1}\\sqrt{${cfg.p}}-${df + 1}$`
  ];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `자연수 $n$에 대하여 $\\sqrt{n}$의 소수 부분을 $f(n)$이라 할 때, $f(${cfg.n1})-f(${cfg.n2})$의 값을 고르시오.`;
  const solution = `$f(${cfg.n1})=${cfg.c1}\\sqrt{${cfg.p}}-${cfg.f1}$, $f(${cfg.n2})=${cfg.c2}\\sqrt{${cfg.p}}-${cfg.f2}$이므로 차는 $${dc === 1 ? '' : dc}\\sqrt{${cfg.p}}-${df}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3h_u1_1_2_003":function() {
  const _l_res = (function() {
  const a = randInt(2, 4);
  const b = randInt(11, 15);
  const c = randInt(5, 9);
  const ans = a * b + c;
  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `$\\sqrt{${a * a}}\\times\\sqrt{${b * b}}+\\sqrt{${c * c}}$을 계산한 값을 고르시오.`;
  const solution = `$${a}\\times ${b}+${c}=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3h_u1_1_2_009":function() {
  const _l_res = (function() {
  const ans = 3;
  const stem = `다음 $<$보기$>$ 중 무리수는 모두 몇 개인지 구하시오. $<$보기$>$ ㄱ. $0.4\\dot{7}$ ㄴ. $\\pi$ ㄷ. $-\\sqrt{8}$ ㄹ. $\\sqrt{\\dfrac{16}{49}}$ ㅁ. $\\sqrt{0.4}$ ㅂ. $\\sqrt{25}-5$`;
  const solution = `무리수는 ㄴ, ㄷ, ㅁ의 $3$개이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3h_u1_1_2_017":function() {
  const _l_res = (function() {
  const a = randInt(5, 8);
  const b = randInt(3, a - 1);
  const c = randInt(2, 5);
  const ans = a - b + c;
  const ok = `$\\sqrt{${a * a}}-\\sqrt{${b * b}}+\\sqrt{${c * c}}=${ans}$`;
  const w1 = `$(\\sqrt{2})^{2}+(-\\sqrt{2})^{2}-\\sqrt{(-3)^{2}}=-3$`;
  const w2 = `$3\\sqrt{2}+4\\sqrt{2}+2\\sqrt{3}=9\\sqrt{2}$`;
  const w3 = `$\\sqrt{3}+\\sqrt{6}=\\sqrt{9}$`;
  const w4 = `$4\\sqrt{3}\\times\\sqrt{6}\\div\\sqrt{2}=\\sqrt{6}$`;
  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);
  const stem = `다음 중 옳은 것을 고르시오.`;
  const solution = `$${a}-${b}+${c}=${ans}$이므로 ${answer}이 옳다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3h_u1_1_3_003":function() {
  const _l_res = (function() {
  const a = randInt(4, 8);
  const b = randInt(5, 9);
  const c = randInt(2, 6);
  const ans = a + b - c;
  const ok = `$\\sqrt{${a * a}}+\\sqrt{${b * b}}-(-\\sqrt{${c}})^{2}=${ans}$`;
  const w1 = `$(\\sqrt{12})^{2}-(-\\sqrt{3})^{2}=15$`;
  const w2 = `$\\sqrt{8^{2}}\\div\\sqrt{(-2)^{2}}=-4$`;
  const w3 = `$\\sqrt{(-5)^{2}}-\\sqrt{25}=-5$`;
  const w4 = `$\\sqrt{16}+\\sqrt{9}=\\sqrt{25}$`;
  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);
  const stem = `다음 중 옳은 것을 고르시오.`;
  const solution = `$${a}+${b}-${c}=${ans}$이므로 ${answer}이 옳다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3h_u1_1_3_009":function() {
  const _l_res = (function() {
  const ans = 2;
  const stem = `다음 $<$보기$>$ 중 순환소수가 아닌 무한소수로 나타내어지는 것의 개수를 구하시오. $<$보기$>$ ㄱ. $\\sqrt{0.\\dot{6}}$ ㄴ. $\\sqrt{(-6)^{2}}$ ㄷ. $-\\dfrac{14}{5}$ ㄹ. $\\sqrt{\\dfrac{25}{81}}$ ㅁ. $\\sqrt{7}$ ㅂ. $\\sqrt{49}-\\sqrt{25}$`;
  const solution = `순환소수가 아닌 무한소수는 무리수이므로 ㄱ($\\sqrt{\\dfrac{2}{3}}$)과 ㅁ($\\sqrt{7}$)의 $2$개이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3h_u1_1_3_014":function() {
  const _l_res = (function() {
  const d = pick([2, 3, 4, 5]);
  const corr = `$0.${d} \\square \\sqrt{0.${d}}$`;
  const ds = [
    `$\\sqrt{17}-3 \\square \\sqrt{13}-3$`,
    `$3 \\square 4-\\sqrt{5}$`,
    `$\\sqrt{6}+\\sqrt{7} \\square \\sqrt{2}+\\sqrt{6}$`,
    `$\\sqrt{10} \\square 3$`
  ];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 중 $\\square$ 안에 들어갈 부등호가 나머지 넷과 다른 하나를 고르시오.`;
  const solution = `$0.${d}<\\sqrt{0.${d}}$이고 나머지 넷은 모두 $>$가 들어간다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3i_u1_1_2_011":function() {
  const _l_res = (function() {
  const corr = 'ㄷ, ㅁ';
  const ds = ['ㄱ, ㄴ', 'ㄴ, ㄹ', 'ㄱ, ㅁ', 'ㄷ, ㄹ'];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 수 중에서 무리수를 모두 고르시오. ㄱ. $\\sqrt{0.\\dot{4}}$ ㄴ. $\\dfrac{5}{7}$ ㄷ. $\\sqrt{5}-2$ ㄹ. $\\sqrt{\\dfrac{25}{49}}$ ㅁ. $\\pi-1$`;
  const solution = `ㄱ($\\dfrac{2}{3}$), ㄴ, ㄹ($\\dfrac{5}{7}$)은 유리수이고, 무리수는 ㄷ, ㅁ이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3i_u1_1_2_016":function() {
  const _l_res = (function() {
  const c = randInt(3, 7);
  // 4*sqrt(3) - 3*sqrt(3) + a*sqrt(3) = c*sqrt(3) => a = c - 1
  const ans = c - 1;
  const ds = [1, 2, 3, 4, 5, 6, 7].filter(x => x !== ans).slice(0, 4).map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `$\\sqrt{48}-\\sqrt{27}+a\\sqrt{3}=${c}\\sqrt{3}$일 때, 유리수 $a$의 값을 고르시오.`;
  const solution = `$4\\sqrt{3}-3\\sqrt{3}+a\\sqrt{3}=(1+a)\\sqrt{3}=${c}\\sqrt{3}$이므로 $a=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3i_u1_1_2_017":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  // sqrt(45) - (-sqrt(k))^2 + 10/sqrt(5) - 15/sqrt(45)
  // = 3*sqrt(5) - k + 2*sqrt(5) - sqrt(5) = 4*sqrt(5) - k => a+b = 4 - k
  const ans = 4 - k;
  const stem = `$\\sqrt{45}-(-\\sqrt{${k}})^{2}+\\dfrac{10}{\\sqrt{5}}-\\dfrac{15}{\\sqrt{45}}$을 간단히 한 것이 $a\\sqrt{5}+b$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  const solution = `$3\\sqrt{5}-${k}+2\\sqrt{5}-\\sqrt{5}=4\\sqrt{5}-${k}$이므로 $a=4$, $b=-${k}$이고 $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3i_u1_1_3_010":function() {
  const _l_res = (function() {
  const a = randInt(-10, -4);
  const b = randInt(-25, -12);
  const lhs1 = 20 - a; // wait: 2*sqrt(20+a) = 4*sqrt(3) => 20+a = 12 => a=-8
  const k = randInt(3, 6);
  const A = k * 3 - 20; // 2*sqrt(20+a) = 2*sqrt(3k) => 20+a = 3k -> let's keep 2*sqrt(20+a)=4*sqrt(3) or vary 20, 40:
  const m = randInt(15, 25);
  const n = randInt(35, 50);
  const aVal = 12 - m;
  const bVal = n - 60;
  const ans = aVal - bVal;
  const stem = `$2\\sqrt{${m}+a}=4\\sqrt{3}$, $\\sqrt{${n}-b}=2\\sqrt{15}$를 만족시키는 두 수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`;
  const solution = `$${m}+a=12$에서 $a=${aVal}$, $${n}-b=60$에서 $b=${bVal}$이다.\n따라서 $a-b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3i_u1_1_3_015":function() {
  const _l_res = (function() {
  const k = randInt(1, 3);
  // sqrt(54) + sqrt(75*k^2) - sqrt(2)*(6/sqrt(3) + 9/sqrt(6))
  // = 3sqrt(6) + 5k*sqrt(3) - 2*sqrt(6) - 3*sqrt(3) = (5k-3)*sqrt(3) + sqrt(6) => a+b = 5k-2
  const ans = 5 * k - 2;
  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `$\\sqrt{54}+\\sqrt{${75 * k * k}}-\\sqrt{2}\\left(\\dfrac{6}{\\sqrt{3}}+\\dfrac{9}{\\sqrt{6}}\\right)=a\\sqrt{3}+b\\sqrt{6}$일 때, $a+b$의 값을 고르시오. (단, $a$, $b$는 유리수이다.)`;
  const solution = `$3\\sqrt{6}+${5 * k}\\sqrt{3}-2\\sqrt{6}-3\\sqrt{3}=${5 * k - 3}\\sqrt{3}+\\sqrt{6}$이므로 $a+b=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3i_u1_1_3_017":function() {
  const _l_res = (function() {
  const k = randInt(1, 3);
  // top k*sqrt(8), bottom k*sqrt(24), height k*sqrt(3)
  // area = (1/2)*k*(2sqrt(2)+2sqrt(6))*k*sqrt(3) = k^2*(sqrt(6) + 3*sqrt(2))
  const k2 = k * k;
  const corr = `$(${3 * k2}\\sqrt{2}+${k2 === 1 ? '' : k2}\\sqrt{6})\\,\\mathrm{cm}^{2}$`;
  const ds = [
    `$(${2 * k2}\\sqrt{2}+${k2 === 1 ? '' : k2}\\sqrt{6})\\,\\mathrm{cm}^{2}$`,
    `$(${2 * k2}\\sqrt{2}+${2 * k2}\\sqrt{6})\\,\\mathrm{cm}^{2}$`,
    `$(${3 * k2}\\sqrt{2}+${2 * k2}\\sqrt{6})\\,\\mathrm{cm}^{2}$`,
    `$(${4 * k2}\\sqrt{2}+${k2 === 1 ? '' : k2}\\sqrt{6})\\,\\mathrm{cm}^{2}$`
  ];
  const { choices, answer } = makeChoices(corr, ds);
  const stem = `다음 그림과 같은 사다리꼴의 넓이를 고르시오.`;
  const solution = `$\\dfrac{1}{2}\\times(${k === 1 ? '' : k}\\sqrt{8}+${k === 1 ? '' : k}\\sqrt{24})\\times ${k === 1 ? '' : k}\\sqrt{3}=(${3 * k2}\\sqrt{2}+${k2 === 1 ? '' : k2}\\sqrt{6})\\,\\mathrm{cm}^{2}$이다.`;
  let body = `<polygon points="55,30 135,30 185,100 35,100" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/>`;
  body += PT.line(55, 30, 55, 100, { sw: 1, dash: '3,3' });
  body += PT.text(95, 18, `${k === 1 ? '' : k}√8 cm`, { fs: 11 });
  body += PT.text(110, 114, `${k === 1 ? '' : k}√24 cm`, { fs: 11 });
  body += PT.text(28, 65, `${k === 1 ? '' : k}√3 cm`, { fs: 11 });
  const figure = PT.svg(220, 130, body);
  return { stem, choices, answer, solution, figure };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3j_u1_1_2_005":function() {
  const _l_res = (function() {
  const a = randInt(12, 16);
  const c = randInt(2, 4);
  // A = a - 8/(8/5) - c = a - 5 - c
  const A = a - 5 - c;
  // B = -1.5 + 0.5 + 5 = 4 -> A + B = a - 1 - c
  const ans = A + 4;
  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);
  const { choices, answer } = makeChoices(`$${ans}$`, ds);
  const stem = `$A$, $B$가 다음과 같을 때, $A+B$의 값을 고르시오. $A=\\sqrt{${a * a}}-\\sqrt{(-8)^{2}}\\div\\sqrt{\\dfrac{64}{25}}-(-\\sqrt{${c}})^{2}$, $B=-\\sqrt{2.25}+\\sqrt{0.25}+(-\\sqrt{15})^{2}\\div(\\sqrt{3})^{2}$`;
  const solution = `$A=${a}-5-${c}=${A}$, $B=-1.5+0.5+5=4$이므로 $A+B=${ans}$이다.`;
  return { stem, choices, answer, solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3j_u1_1_2_008":function() {
  const _l_res = (function() {
  const N = pick([32, 40, 48, 55]);
  const fl = Math.floor(Math.sqrt(N - 1));
  const M = N;
  const m = N - fl * fl;
  const ans = M - m; // = fl^2
  const stem = `$\\sqrt{${N}-x}$가 정수가 되도록 하는 자연수 $x$ 중 가장 큰 값을 $M$, 가장 작은 값을 $m$이라 할 때, $M-m$의 값을 구하시오.`;
  const solution = `$M=${M}$($\\sqrt{0}=0$), $m=${m}$($\\sqrt{${fl * fl}}=${fl}$)이므로 $M-m=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_02_03_m3_f3j_u1_1_2_017":function() {
  const _l_res = (function() {
  const k = randInt(1, 3);
  // (4k/sqrt(2))*(sqrt(2) - sqrt(5)) + (sqrt(80*k^2) - sqrt(50*k^2))/sqrt(5)
  // = 4k - 2k*sqrt(10) + 4k - k*sqrt(10) = 8k - 3k*sqrt(10) => a - b = 11k
  const ans = 11 * k;
  const stem = `$\\dfrac{${4 * k}}{\\sqrt{2}}(\\sqrt{2}-\\sqrt{5})+\\dfrac{\\sqrt{${80 * k * k}}-\\sqrt{${50 * k * k}}}{\\sqrt{5}}=a+b\\sqrt{10}$일 때, 유리수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`;
  const solution = `$${4 * k}-${2 * k}\\sqrt{10}+${4 * k}-${k === 1 ? '' : k}\\sqrt{10}=${8 * k}-${3 * k}\\sqrt{10}$이므로 $a=${8 * k}$, $b=-${3 * k}$이고 $a-b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: "" };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_91_02_03_m3_f3a_u1_1_2_002": 2, "f1_91_02_03_m3_f3a_u1_1_2_005": 3, "f1_91_02_03_m3_f3a_u1_1_2_009": 4, "f1_91_02_03_m3_f3a_u1_1_2_018": 3, "f1_91_02_03_m3_f3a_u1_1_2_019": 4, "f1_91_02_03_m3_f3a_u1_1_3_002": 2, "f1_91_02_03_m3_f3a_u1_1_3_005": 3, "f1_91_02_03_m3_f3a_u1_1_3_011": 3, "f1_91_02_03_m3_f3a_u1_1_3_015": 3, "f1_91_02_03_m3_f3a_u1_1_3_017": 3, "f1_91_02_03_m3_f3a_u1_1_3_018": 3, "f1_91_02_03_m3_f3b_u1_1_2_002": 3, "f1_91_02_03_m3_f3b_u1_1_2_006": 4, "f1_91_02_03_m3_f3b_u1_1_2_013": 4, "f1_91_02_03_m3_f3b_u1_1_3_015": 4, "f1_91_02_03_m3_f3c_u1_1_2_005": 3, "f1_91_02_03_m3_f3c_u1_1_2_017": 4, "f1_91_02_03_m3_f3c_u1_1_2_020": 4, "f1_91_02_03_m3_f3c_u1_1_3_018": 4, "f1_91_02_03_m3_f3d_u1_1_2_003": 3, "f1_91_02_03_m3_f3d_u1_1_3_009": 4, "f1_91_02_03_m3_f3d_u1_1_3_015": 4, "f1_91_02_03_m3_f3d_u1_1_3_020": 4, "f1_91_02_03_m3_f3e_u1_1_2_002": 3, "f1_91_02_03_m3_f3e_u1_1_2_005": 4, "f1_91_02_03_m3_f3e_u1_1_2_007": 3, "f1_91_02_03_m3_f3e_u1_1_2_020": 4, "f1_91_02_03_m3_f3e_u1_1_3_015": 4, "f1_91_02_03_m3_f3f_u1_1_2_005": 4, "f1_91_02_03_m3_f3f_u1_1_2_008": 3, "f1_91_02_03_m3_f3f_u1_1_2_013": 4, "f1_91_02_03_m3_f3f_u1_1_2_015": 4, "f1_91_02_03_m3_f3f_u1_1_3_014": 4, "f1_91_02_03_m3_f3g_u1_1_2_003": 3, "f1_91_02_03_m3_f3g_u1_1_2_009": 2, "f1_91_02_03_m3_f3g_u1_1_2_015": 3, "f1_91_02_03_m3_f3g_u1_1_2_019": 3, "f1_91_02_03_m3_f3g_u1_1_3_004": 3, "f1_91_02_03_m3_f3g_u1_1_3_006": 4, "f1_91_02_03_m3_f3g_u1_1_3_016": 4, "f1_91_02_03_m3_f3g_u1_1_3_017": 4, "f1_91_02_03_m3_f3h_u1_1_2_003": 2, "f1_91_02_03_m3_f3h_u1_1_2_009": 3, "f1_91_02_03_m3_f3h_u1_1_2_017": 3, "f1_91_02_03_m3_f3h_u1_1_3_003": 3, "f1_91_02_03_m3_f3h_u1_1_3_009": 4, "f1_91_02_03_m3_f3h_u1_1_3_014": 4, "f1_91_02_03_m3_f3i_u1_1_2_011": 2, "f1_91_02_03_m3_f3i_u1_1_2_016": 3, "f1_91_02_03_m3_f3i_u1_1_2_017": 4, "f1_91_02_03_m3_f3i_u1_1_3_010": 4, "f1_91_02_03_m3_f3i_u1_1_3_015": 4, "f1_91_02_03_m3_f3i_u1_1_3_017": 3, "f1_91_02_03_m3_f3j_u1_1_2_005": 4, "f1_91_02_03_m3_f3j_u1_1_2_008": 4, "f1_91_02_03_m3_f3j_u1_1_2_017": 4};
const __F1_NAMES={"f1_91_02_03_m3_f3a_u1_1_2_002": "추가 변형 f1_91_02_03_m3_f3a_u1_1_2_002", "f1_91_02_03_m3_f3a_u1_1_2_005": "추가 변형 f1_91_02_03_m3_f3a_u1_1_2_005", "f1_91_02_03_m3_f3a_u1_1_2_009": "추가 변형 f1_91_02_03_m3_f3a_u1_1_2_009", "f1_91_02_03_m3_f3a_u1_1_2_018": "추가 변형 f1_91_02_03_m3_f3a_u1_1_2_018", "f1_91_02_03_m3_f3a_u1_1_2_019": "추가 변형 f1_91_02_03_m3_f3a_u1_1_2_019", "f1_91_02_03_m3_f3a_u1_1_3_002": "추가 변형 f1_91_02_03_m3_f3a_u1_1_3_002", "f1_91_02_03_m3_f3a_u1_1_3_005": "추가 변형 f1_91_02_03_m3_f3a_u1_1_3_005", "f1_91_02_03_m3_f3a_u1_1_3_011": "추가 변형 f1_91_02_03_m3_f3a_u1_1_3_011", "f1_91_02_03_m3_f3a_u1_1_3_015": "추가 변형 f1_91_02_03_m3_f3a_u1_1_3_015", "f1_91_02_03_m3_f3a_u1_1_3_017": "추가 변형 f1_91_02_03_m3_f3a_u1_1_3_017", "f1_91_02_03_m3_f3a_u1_1_3_018": "추가 변형 f1_91_02_03_m3_f3a_u1_1_3_018", "f1_91_02_03_m3_f3b_u1_1_2_002": "추가 변형 f1_91_02_03_m3_f3b_u1_1_2_002", "f1_91_02_03_m3_f3b_u1_1_2_006": "추가 변형 f1_91_02_03_m3_f3b_u1_1_2_006", "f1_91_02_03_m3_f3b_u1_1_2_013": "추가 변형 f1_91_02_03_m3_f3b_u1_1_2_013", "f1_91_02_03_m3_f3b_u1_1_3_015": "추가 변형 f1_91_02_03_m3_f3b_u1_1_3_015", "f1_91_02_03_m3_f3c_u1_1_2_005": "추가 변형 f1_91_02_03_m3_f3c_u1_1_2_005", "f1_91_02_03_m3_f3c_u1_1_2_017": "추가 변형 f1_91_02_03_m3_f3c_u1_1_2_017", "f1_91_02_03_m3_f3c_u1_1_2_020": "추가 변형 f1_91_02_03_m3_f3c_u1_1_2_020", "f1_91_02_03_m3_f3c_u1_1_3_018": "추가 변형 f1_91_02_03_m3_f3c_u1_1_3_018", "f1_91_02_03_m3_f3d_u1_1_2_003": "추가 변형 f1_91_02_03_m3_f3d_u1_1_2_003", "f1_91_02_03_m3_f3d_u1_1_3_009": "추가 변형 f1_91_02_03_m3_f3d_u1_1_3_009", "f1_91_02_03_m3_f3d_u1_1_3_015": "추가 변형 f1_91_02_03_m3_f3d_u1_1_3_015", "f1_91_02_03_m3_f3d_u1_1_3_020": "추가 변형 f1_91_02_03_m3_f3d_u1_1_3_020", "f1_91_02_03_m3_f3e_u1_1_2_002": "추가 변형 f1_91_02_03_m3_f3e_u1_1_2_002", "f1_91_02_03_m3_f3e_u1_1_2_005": "추가 변형 f1_91_02_03_m3_f3e_u1_1_2_005", "f1_91_02_03_m3_f3e_u1_1_2_007": "추가 변형 f1_91_02_03_m3_f3e_u1_1_2_007", "f1_91_02_03_m3_f3e_u1_1_2_020": "추가 변형 f1_91_02_03_m3_f3e_u1_1_2_020", "f1_91_02_03_m3_f3e_u1_1_3_015": "추가 변형 f1_91_02_03_m3_f3e_u1_1_3_015", "f1_91_02_03_m3_f3f_u1_1_2_005": "추가 변형 f1_91_02_03_m3_f3f_u1_1_2_005", "f1_91_02_03_m3_f3f_u1_1_2_008": "추가 변형 f1_91_02_03_m3_f3f_u1_1_2_008", "f1_91_02_03_m3_f3f_u1_1_2_013": "추가 변형 f1_91_02_03_m3_f3f_u1_1_2_013", "f1_91_02_03_m3_f3f_u1_1_2_015": "추가 변형 f1_91_02_03_m3_f3f_u1_1_2_015", "f1_91_02_03_m3_f3f_u1_1_3_014": "추가 변형 f1_91_02_03_m3_f3f_u1_1_3_014", "f1_91_02_03_m3_f3g_u1_1_2_003": "추가 변형 f1_91_02_03_m3_f3g_u1_1_2_003", "f1_91_02_03_m3_f3g_u1_1_2_009": "추가 변형 f1_91_02_03_m3_f3g_u1_1_2_009", "f1_91_02_03_m3_f3g_u1_1_2_015": "추가 변형 f1_91_02_03_m3_f3g_u1_1_2_015", "f1_91_02_03_m3_f3g_u1_1_2_019": "추가 변형 f1_91_02_03_m3_f3g_u1_1_2_019", "f1_91_02_03_m3_f3g_u1_1_3_004": "추가 변형 f1_91_02_03_m3_f3g_u1_1_3_004", "f1_91_02_03_m3_f3g_u1_1_3_006": "추가 변형 f1_91_02_03_m3_f3g_u1_1_3_006", "f1_91_02_03_m3_f3g_u1_1_3_016": "추가 변형 f1_91_02_03_m3_f3g_u1_1_3_016", "f1_91_02_03_m3_f3g_u1_1_3_017": "추가 변형 f1_91_02_03_m3_f3g_u1_1_3_017", "f1_91_02_03_m3_f3h_u1_1_2_003": "추가 변형 f1_91_02_03_m3_f3h_u1_1_2_003", "f1_91_02_03_m3_f3h_u1_1_2_009": "추가 변형 f1_91_02_03_m3_f3h_u1_1_2_009", "f1_91_02_03_m3_f3h_u1_1_2_017": "추가 변형 f1_91_02_03_m3_f3h_u1_1_2_017", "f1_91_02_03_m3_f3h_u1_1_3_003": "추가 변형 f1_91_02_03_m3_f3h_u1_1_3_003", "f1_91_02_03_m3_f3h_u1_1_3_009": "추가 변형 f1_91_02_03_m3_f3h_u1_1_3_009", "f1_91_02_03_m3_f3h_u1_1_3_014": "추가 변형 f1_91_02_03_m3_f3h_u1_1_3_014", "f1_91_02_03_m3_f3i_u1_1_2_011": "추가 변형 f1_91_02_03_m3_f3i_u1_1_2_011", "f1_91_02_03_m3_f3i_u1_1_2_016": "추가 변형 f1_91_02_03_m3_f3i_u1_1_2_016", "f1_91_02_03_m3_f3i_u1_1_2_017": "추가 변형 f1_91_02_03_m3_f3i_u1_1_2_017", "f1_91_02_03_m3_f3i_u1_1_3_010": "추가 변형 f1_91_02_03_m3_f3i_u1_1_3_010", "f1_91_02_03_m3_f3i_u1_1_3_015": "추가 변형 f1_91_02_03_m3_f3i_u1_1_3_015", "f1_91_02_03_m3_f3i_u1_1_3_017": "추가 변형 f1_91_02_03_m3_f3i_u1_1_3_017", "f1_91_02_03_m3_f3j_u1_1_2_005": "추가 변형 f1_91_02_03_m3_f3j_u1_1_2_005", "f1_91_02_03_m3_f3j_u1_1_2_008": "추가 변형 f1_91_02_03_m3_f3j_u1_1_2_008", "f1_91_02_03_m3_f3j_u1_1_2_017": "추가 변형 f1_91_02_03_m3_f3j_u1_1_2_017"};
const __F1_IDS=["f1_91_02_03_m3_f3a_u1_1_2_002", "f1_91_02_03_m3_f3a_u1_1_2_005", "f1_91_02_03_m3_f3a_u1_1_2_009", "f1_91_02_03_m3_f3a_u1_1_2_018", "f1_91_02_03_m3_f3a_u1_1_2_019", "f1_91_02_03_m3_f3a_u1_1_3_002", "f1_91_02_03_m3_f3a_u1_1_3_005", "f1_91_02_03_m3_f3a_u1_1_3_011", "f1_91_02_03_m3_f3a_u1_1_3_015", "f1_91_02_03_m3_f3a_u1_1_3_017", "f1_91_02_03_m3_f3a_u1_1_3_018", "f1_91_02_03_m3_f3b_u1_1_2_002", "f1_91_02_03_m3_f3b_u1_1_2_006", "f1_91_02_03_m3_f3b_u1_1_2_013", "f1_91_02_03_m3_f3b_u1_1_3_015", "f1_91_02_03_m3_f3c_u1_1_2_005", "f1_91_02_03_m3_f3c_u1_1_2_017", "f1_91_02_03_m3_f3c_u1_1_2_020", "f1_91_02_03_m3_f3c_u1_1_3_018", "f1_91_02_03_m3_f3d_u1_1_2_003", "f1_91_02_03_m3_f3d_u1_1_3_009", "f1_91_02_03_m3_f3d_u1_1_3_015", "f1_91_02_03_m3_f3d_u1_1_3_020", "f1_91_02_03_m3_f3e_u1_1_2_002", "f1_91_02_03_m3_f3e_u1_1_2_005", "f1_91_02_03_m3_f3e_u1_1_2_007", "f1_91_02_03_m3_f3e_u1_1_2_020", "f1_91_02_03_m3_f3e_u1_1_3_015", "f1_91_02_03_m3_f3f_u1_1_2_005", "f1_91_02_03_m3_f3f_u1_1_2_008", "f1_91_02_03_m3_f3f_u1_1_2_013", "f1_91_02_03_m3_f3f_u1_1_2_015", "f1_91_02_03_m3_f3f_u1_1_3_014", "f1_91_02_03_m3_f3g_u1_1_2_003", "f1_91_02_03_m3_f3g_u1_1_2_009", "f1_91_02_03_m3_f3g_u1_1_2_015", "f1_91_02_03_m3_f3g_u1_1_2_019", "f1_91_02_03_m3_f3g_u1_1_3_004", "f1_91_02_03_m3_f3g_u1_1_3_006", "f1_91_02_03_m3_f3g_u1_1_3_016", "f1_91_02_03_m3_f3g_u1_1_3_017", "f1_91_02_03_m3_f3h_u1_1_2_003", "f1_91_02_03_m3_f3h_u1_1_2_009", "f1_91_02_03_m3_f3h_u1_1_2_017", "f1_91_02_03_m3_f3h_u1_1_3_003", "f1_91_02_03_m3_f3h_u1_1_3_009", "f1_91_02_03_m3_f3h_u1_1_3_014", "f1_91_02_03_m3_f3i_u1_1_2_011", "f1_91_02_03_m3_f3i_u1_1_2_016", "f1_91_02_03_m3_f3i_u1_1_2_017", "f1_91_02_03_m3_f3i_u1_1_3_010", "f1_91_02_03_m3_f3i_u1_1_3_015", "f1_91_02_03_m3_f3i_u1_1_3_017", "f1_91_02_03_m3_f3j_u1_1_2_005", "f1_91_02_03_m3_f3j_u1_1_2_008", "f1_91_02_03_m3_f3j_u1_1_2_017"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m3_radical",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();

})(R,H);
})(REGISTER,H);

/* TASK_F9_ATTACH_BEGIN */
(()=>{const P="middle_code_8ad1c9f51d96facebf61",A=window.TASK_CODE_PARTS&&window.TASK_CODE_PARTS[P];if(!A)throw Error('middle shared code not loaded: '+P);try{new Function('REGISTER',A.join(''))(REGISTER);}finally{delete window.TASK_CODE_PARTS[P];}})();
/* TASK_F9_ATTACH_END */
// ==BLOCK C2-start==
// dynamic class adapter
(function(REGISTER){
  const __source=(window.__FC2_HELPERS||Object.create(null))["e80de24801c756ff647018241c37e3cbc7e1732566a1f0cb53442ae5568430f6"];if(typeof __source!=="string")throw Error("shared helper missing");
  const __entries = {"fc2_226":"return (function() {\n  const _l_res = (function() {\n  const c1 = randInt(3, 8);\n  const c2 = randInt(2, 4);\n  const c3 = randInt(2, 5);\n  const n1 = c1 * c1 * 2;\n  const n3 = c3 * c3 * 3;\n                                                                          \n  const k = randInt(2, 5);\n  const C1 = k * c2;\n  const N1 = C1 * C1 * 2;\n  const a = k * c3;\n  const stem = `$\\\\sqrt{${N1}}\\\\div ${c2}\\\\sqrt{2}\\\\times\\\\sqrt{${n3}}=a\\\\sqrt{3}$일 때, 유리수 $a$의 값을 구하시오.`;\n  const solution = `$\\\\sqrt{${N1}}=${C1}\\\\sqrt{2}$, $\\\\sqrt{${n3}}=${c3}\\\\sqrt{3}$이므로\\n$(주어진\\\\ 식)=${C1}\\\\sqrt{2}\\\\div ${c2}\\\\sqrt{2}\\\\times ${c3}\\\\sqrt{3}=${k}\\\\times ${c3}\\\\sqrt{3}=${a}\\\\sqrt{3}$\\n따라서 $a=${a}$이다.`;\n  return { stem, choices: [], answer: String(a), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_227":"return (function() {\n  const _l_res = (function() {\n  const p = pick([2, 3, 5]);\n  const q = pick([5, 7, 11]);\n  const ok1 = `$\\\\sqrt{3}\\\\times\\\\sqrt{6}=3\\\\sqrt{2}$`;\n  const ok2 = `$3\\\\sqrt{5}\\\\div\\\\sqrt{15}=\\\\sqrt{3}$`;\n  const ok3 = `$2\\\\sqrt{27}=6\\\\sqrt{3}$`;\n  const ok4 = `$10\\\\sqrt{2}\\\\times\\\\dfrac{1}{\\\\sqrt{8}}=5$`;\n  const d = pick([2, 3, 5, 7]);\n  const wrong = `$\\\\sqrt{0.00${d}}=\\\\dfrac{1}{10}\\\\sqrt{${d}}$`;\n  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);\n  const stem = `다음 중 등식이 성립하지 않는 것을 고르시오.`;\n  const solution = `$\\\\sqrt{0.00${d}}=\\\\sqrt{\\\\dfrac{${d}}{1000}}=\\\\dfrac{\\\\sqrt{${d * 10}}}{100}$이므로 ${answer}은 성립하지 않는다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_228":"return (function() {\n  const _l_res = (function() {\n  const c1 = randInt(2, 5);\n  const c2 = randInt(1, c1 - 1);\n                                                                                         \n  const k2 = randInt(1, 3);\n  const m2 = 2 * k2;\n  const m1 = k2 + randInt(1, 4);\n  const diff = m1 - k2;\n  const stem = `$${m1}\\\\sqrt{8}\\\\times\\\\dfrac{\\\\sqrt{3}}{2}-${m2}\\\\div\\\\sqrt{\\\\dfrac{2}{3}}$을 간단히 한 것을 고르시오.`;\n  const corr = diff === 1 ? `$\\\\sqrt{6}$` : `$${diff}\\\\sqrt{6}$`;\n  const ds = [`$${diff}\\\\sqrt{2}$`, `$${diff}\\\\sqrt{3}$`, `$${diff + 1}\\\\sqrt{6}$`, `$${diff + 2}\\\\sqrt{6}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const solution = `$${m1}\\\\sqrt{8}\\\\times\\\\dfrac{\\\\sqrt{3}}{2}=${m1}\\\\times 2\\\\sqrt{2}\\\\times\\\\dfrac{\\\\sqrt{3}}{2}=${m1}\\\\sqrt{6}$\\n$${m2}\\\\div\\\\sqrt{\\\\dfrac{2}{3}}=${m2}\\\\times\\\\dfrac{\\\\sqrt{3}}{\\\\sqrt{2}}=${k2}\\\\sqrt{6}$\\n따라서 $${m1}\\\\sqrt{6}-${k2}\\\\sqrt{6}=${diff === 1 ? \"\" : diff}\\\\sqrt{6}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_229":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(3, 9);\n  const b = pick([2, 3, 5, 7]);\n  const d = pick([2, 3, 4]);\n  const c = d * randInt(2, 4);\n  const c2 = c * c;\n  const ans = a + b + (c / d);\n  const stem = `$\\\\sqrt{(-${a})^{2}}+(-\\\\sqrt{${b}})^{2}+\\\\sqrt{\\\\left(-\\\\dfrac{1}{${d}}\\\\right)^{2}}\\\\times\\\\sqrt{${c2}}$을 계산한 값을 고르시오.`;\n  const ds = [ans - 2, ans + 2, -ans, a + b - c / d].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const solution = `$\\\\sqrt{(-${a})^{2}}=${a}$, $(-\\\\sqrt{${b}})^{2}=${b}$, $\\\\sqrt{\\\\left(-\\\\dfrac{1}{${d}}\\\\right)^{2}}\\\\times\\\\sqrt{${c2}}=\\\\dfrac{1}{${d}}\\\\times ${c}=${c / d}$\\n따라서 $${a}+${b}+${c / d}=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_230":"return (function() {\n  const _l_res = (function() {\n  const ok1 = `$\\\\sqrt{2}\\\\times\\\\sqrt{13}=\\\\sqrt{26}$`;\n  const ok2 = `$-\\\\sqrt{3}\\\\times\\\\sqrt{12}=-6$`;\n  const ok3 = `$2\\\\sqrt{3}\\\\times 3\\\\sqrt{5}=6\\\\sqrt{15}$`;\n  const ok4 = `$3\\\\sqrt{\\\\dfrac{4}{5}}\\\\times 2\\\\sqrt{\\\\dfrac{5}{6}}=6\\\\sqrt{\\\\dfrac{2}{3}}$`;\n  const p = pick([2, 3, 5]);\n  const wrong = `$\\\\sqrt{\\\\dfrac{10}{${p}}}\\\\times\\\\sqrt{\\\\dfrac{${p}}{5}}=2$`;\n  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);\n  const stem = `다음 중 옳지 않은 것을 고르시오.`;\n  const solution = `$\\\\sqrt{\\\\dfrac{10}{${p}}}\\\\times\\\\sqrt{\\\\dfrac{${p}}{5}}=\\\\sqrt{2}$이므로 ${answer}이 옳지 않다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_231":"return (function() {\n  const _l_res = (function() {\n  const p = pick([2, 3, 5]);\n  const q = pick([5, 7]);\n  const pq = p * q;\n  const k = randInt(2, 6);\n  const rhs = 2 * pq * k;\n  const stem = `$\\\\sqrt{${p}}\\\\times\\\\sqrt{${q}}\\\\times\\\\sqrt{a}\\\\times\\\\sqrt{${pq}}\\\\times\\\\sqrt{4a}=${rhs}$일 때, 양수 $a$의 값을 고르시오.`;\n  const ds = [1, 2, 3, 4, 5, 6, 7].filter(v => v !== k).slice(0, 4).map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${k}$`, ds);\n  const solution = `(좌변)$=\\\\sqrt{${p}\\\\times ${q}\\\\times a\\\\times ${pq}\\\\times 4a}=\\\\sqrt{${4 * pq * pq}a^{2}}=${2 * pq}a$ ($a>0$)\\n$${2 * pq}a=${rhs}$이므로 $a=${k}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_232":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(2, 5);\n  const k = randInt(2, 6);\n  const b = pick([2, 3, 5]);\n                                                                       \n  const p = pick([5, 7]);\n  const q = randInt(2, 6);\n  const n1 = q * 2;\n  const n2 = q * p * 2;\n                                                                                          \n  const a = c * 2 * q;\n  const stem = `$${c}\\\\sqrt{3}\\\\times\\\\dfrac{\\\\sqrt{${n1}}}{\\\\sqrt{${p}}}\\\\div\\\\dfrac{1}{\\\\sqrt{${n2}}}=a\\\\sqrt{3}$을 만족시키는 유리수 $a$의 값을 구하시오.`;\n  const solution = `$${c}\\\\sqrt{3}\\\\times\\\\dfrac{\\\\sqrt{${n1}}\\\\times\\\\sqrt{${n2}}}{\\\\sqrt{${p}}}=${c}\\\\sqrt{3}\\\\times\\\\sqrt{${4 * q * q}}=${c}\\\\sqrt{3}\\\\times ${2 * q}=${a}\\\\sqrt{3}$\\n따라서 $a=${a}$이다.`;\n  return { stem, choices: [], answer: String(a), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_233":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5);\n  const c = randInt(2, 4);\n  const k = randInt(2, 5);\n  const b = c * k;\n  const ans = b - a;\n  const stem = `$\\\\sqrt{\\\\dfrac{${2 * a * a}}{3}}\\\\times\\\\sqrt{\\\\dfrac{3}{2}}=a$, $${c}\\\\sqrt{\\\\dfrac{${5 * k * k}}{12}}\\\\times\\\\sqrt{\\\\dfrac{12}{5}}=b$를 만족시키는 유리수 $a$, $b$에 대하여 $b-a$의 값을 고르시오.`;\n  const ds = [-ans, ans - 2, ans + 2, a + b].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const solution = `$a=\\\\sqrt{\\\\dfrac{${2 * a * a}}{3}\\\\times\\\\dfrac{3}{2}}=\\\\sqrt{${a * a}}=${a}$\\n$b=${c}\\\\sqrt{\\\\dfrac{${5 * k * k}}{12}\\\\times\\\\dfrac{12}{5}}=${c}\\\\times ${k}=${b}$\\n따라서 $b-a=${b}-${a}=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_234":"return (function() {\n  const _l_res = (function() {\n  const k = pick([2, 3, 5]);\n  const n = 16 * k;\n  const p = pick([2, 3]);\n                                     \n  const stem = `다음 중 $\\\\sqrt{${n}}\\\\div 4$와 계산 결과가 같은 것을 모두 고르시오. ㄱ. $\\\\sqrt{2}\\\\times\\\\sqrt{3}$ ㄴ. $\\\\sqrt{${p * k}}\\\\div\\\\sqrt{${p}}$ ㄷ. $${2 * k}\\\\div\\\\sqrt{${4 * k}}$ ㄹ. $\\\\dfrac{2\\\\sqrt{2}}{\\\\sqrt{5}}$`;\n                                                                                                                   \n  const corr = 'ㄴ, ㄷ';\n  const ds = ['ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄹ', 'ㄷ, ㄹ'];\n  const { choices, answer } = makeChoices(corr, ds);\n  const solution = `$\\\\sqrt{${n}}\\\\div 4=\\\\sqrt{${k}}$이다.\\nㄴ. $\\\\sqrt{${p * k}}\\\\div\\\\sqrt{${p}}=\\\\sqrt{${k}}$, ㄷ. $\\\\dfrac{${2 * k}}{\\\\sqrt{${4 * k}}}=\\\\dfrac{${2 * k}}{2\\\\sqrt{${k}}}=\\\\sqrt{${k}}$\\n따라서 계산 결과가 같은 것은 ㄴ, ㄷ이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_235":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4);\n  const b = randInt(2, 5);\n  const c = randInt(2, 5);\n  const d = randInt(2, 4);\n  const ans = b + d;\n  const stem = `$\\\\sqrt{${a * a}}\\\\times\\\\sqrt{\\\\left(-\\\\dfrac{${b}}{${a}}\\\\right)^{2}}+\\\\sqrt{${c}^{2}}\\\\div\\\\sqrt{\\\\dfrac{${c * c}}{${d * d}}}$을 계산한 값을 고르시오.`;\n  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const solution = `$${a}\\\\times\\\\dfrac{${b}}{${a}}+${c}\\\\div\\\\dfrac{${c}}{${d}}=${b}+${d}=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_236":"return (function() {\n  const _l_res = (function() {\n                                                                                                \n  const b = pick([2, 3, 6, 7]);\n  const k = randInt(3, 6);\n  const h = 5 * b * k * k;\n  const a = 7 * k;\n  const ans = a + b;\n  const stem = `수심이 $h\\\\,\\\\mathrm{m}$인 곳에서 일어난 지진 해일의 속력을 초속 $v\\\\,\\\\mathrm{m}$라고 할 때, $v=\\\\sqrt{9.8\\\\times h}$라고 한다. 수심이 $${h}\\\\,\\\\mathrm{m}$인 곳에서 일어난 지진 해일의 속력을 초속 $a\\\\sqrt{b}\\\\,\\\\mathrm{m}$의 꼴로 나타낼 때, $a+b$의 값을 구하시오. (단, $b$는 가장 작은 자연수)`;\n  const solution = `$v=\\\\sqrt{\\\\dfrac{49}{5}\\\\times ${h}}=\\\\sqrt{49\\\\times ${k * k}\\\\times ${b}}=${a}\\\\sqrt{${b}}$\\n따라서 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_237":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 6);\n  const n = a * 3;\n  const stem = `$\\\\dfrac{2\\\\sqrt{3}}{\\\\sqrt{2}}\\\\div\\\\dfrac{\\\\sqrt{6}}{5}\\\\times\\\\dfrac{${n}}{\\\\sqrt{15}}$을 계산한 결과가 $a\\\\sqrt{15}$일 때, 유리수 $a$의 값을 구하시오.`;\n  const solution = `$\\\\dfrac{2\\\\sqrt{3}}{\\\\sqrt{2}}\\\\times\\\\dfrac{5}{\\\\sqrt{6}}\\\\times\\\\dfrac{${n}}{\\\\sqrt{15}}=\\\\dfrac{${10 * n}\\\\sqrt{3}}{6\\\\sqrt{5}}=${a}\\\\sqrt{15}$\\n따라서 $a=${a}$이다.`;\n  return { stem, choices: [], answer: String(a), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_238":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const n1 = 14;\n  const n2 = 15;\n  const n3 = 21;\n                                                                                                       \n  const p = pick([2, 3, 5]);\n  const q = pick([7, 11]);\n                                                                                                      \n  const cfg = pick([\n    { n1: 14, n2: 15, n3: 21, a: 21, r: 10 },\n    { n1: 6, n2: 10, n3: 15, a: 30, r: 1 },\n    { n1: 10, n2: 21, n3: 35, a: 35, r: 6 },\n    { n1: 14, n2: 33, n3: 77, a: 77, r: 6 },\n    { n1: 6, n2: 35, n3: 15, a: 15, r: 14 }\n  ]);\n                 \n  const c2 = cfg.r === 1 ? { n1: 14, n2: 15, n3: 21, a: 21, r: 10 } : cfg;\n  const k2 = randInt(1, 3);\n  const ans = c2.a * k2;\n  const stem = `$\\\\sqrt{${c2.n1 * k2 * k2}}\\\\times\\\\sqrt{${c2.n2}}\\\\times\\\\sqrt{${c2.n3}}=a\\\\sqrt{${c2.r}}$일 때, 유리수 $a$의 값을 구하시오.`;\n  const solution = `$\\\\sqrt{${c2.n1 * k2 * k2}\\\\times ${c2.n2}\\\\times ${c2.n3}}=${ans}\\\\sqrt{${c2.r}}$이므로 $a=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_239":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4);\n  const b = randInt(2, 5);\n  const c = pick([3, 5, 7]);\n  const ans = a - c;\n  const stem = `다음을 계산한 값을 고르시오. $\\\\sqrt{${a}^{4}}\\\\div(-\\\\sqrt{${a}})^{2}-\\\\sqrt{(-${b})^{2}}\\\\times\\\\left(\\\\sqrt{\\\\dfrac{${c}}{${b}}}\\\\right)^{2}$`;\n  const ds = [ans - 2, ans + 2, a + c, -ans].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const solution = `$${a * a}\\\\div ${a}-${b}\\\\times\\\\dfrac{${c}}{${b}}=${a}-${c}=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_240":"return (function() {\n  const _l_res = (function() {\n  const k1 = randInt(2, 5);\n  const m1 = 2 * k1;\n  const A = -2 + 2;                            \n  const b1 = randInt(2, 4);\n  const b2 = randInt(2, 5);\n  const B = -b1 - 12 * b2;\n  const ans = -B;\n  const stem = `두 수 $A$, $B$가 $A=-\\\\sqrt{${m1 * m1}}\\\\div\\\\sqrt{(-${k1})^{2}}+\\\\sqrt{\\\\dfrac{1}{9}}\\\\times(-\\\\sqrt{6})^{2}$, $B=-(-\\\\sqrt{${3 * b1}})^{2}\\\\times\\\\sqrt{\\\\left(\\\\dfrac{1}{3}\\\\right)^{2}}-\\\\sqrt{144}\\\\times\\\\sqrt{(-${b2})^{2}}$일 때, $A-B$의 값을 구하시오.`;\n  const solution = `$A=-${m1}\\\\div ${k1}+\\\\dfrac{1}{3}\\\\times 6=-2+2=0$\\n$B=-${3 * b1}\\\\times\\\\dfrac{1}{3}-12\\\\times ${b2}=-${b1}-${12 * b2}=${B}$\\n따라서 $A-B=0-(${B})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_241":"return (function() {\n  const _l_res = (function() {\n  const k = pick([2, 3, 5]);\n  const ok1 = `$\\\\sqrt{72}=6\\\\sqrt{2}$`;\n  const ok2 = `$2\\\\sqrt{15}=\\\\sqrt{60}$`;\n  const ok3 = `$2\\\\sqrt{5}\\\\times 3\\\\sqrt{3}=6\\\\sqrt{15}$`;\n  const ok4 = `$\\\\dfrac{6}{\\\\sqrt{3}}=2\\\\sqrt{3}$`;\n  const wrong = `$\\\\sqrt{${16 * k}}\\\\div\\\\sqrt{${k}}=16$`;\n  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);\n  const stem = `다음 중 옳지 않은 것을 고르시오.`;\n  const solution = `$\\\\sqrt{${16 * k}}\\\\div\\\\sqrt{${k}}=\\\\sqrt{16}=4$이므로 ${answer}이 옳지 않다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_242":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 6);\n  const b = randInt(3, 8);\n  const ok1 = `$(\\\\sqrt{${a}})^{2}+(-\\\\sqrt{10})^{2}=${a + 10}$`;\n  const ok2 = `$(-\\\\sqrt{5})^{2}\\\\times\\\\sqrt{(-2)^{2}}-\\\\sqrt{49}=3$`;\n  const ok3 = `$\\\\sqrt{(-8)^{2}}\\\\div\\\\sqrt{\\\\left(\\\\dfrac{1}{4}\\\\right)^{2}}+\\\\sqrt{5^{2}}=37$`;\n  const ok4 = `$-\\\\sqrt{\\\\left(\\\\dfrac{3}{2}\\\\right)^{2}}\\\\times\\\\left(\\\\sqrt{\\\\dfrac{2}{3}}\\\\right)^{2}\\\\times(-\\\\sqrt{${b}})^{2}=-${b}$`;\n  const c = randInt(2, 5);\n  const wrong = `$-(-\\\\sqrt{6})^{2}\\\\times\\\\sqrt{\\\\left(\\\\dfrac{1}{3}\\\\right)^{2}}-\\\\sqrt{4}\\\\times\\\\sqrt{(-${c})^{2}}=${2 * c - 2}$`;\n  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);\n  const stem = `다음 중 옳지 않은 것을 고르시오.`;\n  const solution = `$-(-\\\\sqrt{6})^{2}\\\\times\\\\sqrt{\\\\left(\\\\dfrac{1}{3}\\\\right)^{2}}-\\\\sqrt{4}\\\\times\\\\sqrt{(-${c})^{2}}=-6\\\\times\\\\dfrac{1}{3}-2\\\\times ${c}=-${2 + 2 * c}$이므로 ${answer}이 옳지 않다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_243":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(4, 9);\n  const k = randInt(2, 5);\n  const b = 3 * k;\n  const c = randInt(2, 5);\n  const d = randInt(5, 10);\n  const ans = a - 2 * k + c * d;\n  const stem = `$\\\\sqrt{(-${a})^{2}}-(-\\\\sqrt{${b}})^{2}\\\\div\\\\sqrt{\\\\left(-\\\\dfrac{3}{2}\\\\right)^{2}}+\\\\sqrt{${c}^{4}}\\\\times\\\\sqrt{${d * d}}$을 계산한 값을 구하시오.`;\n  const solution = `$${a}-${b}\\\\div\\\\dfrac{3}{2}+${c * c}\\\\times ${d}=${a}-${2 * k}+${c * d}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_244":"return (function() {\n  const _l_res = (function() {\n  const p = pick([2, 3, 5, 6]);\n                                                                                   \n                                                                     \n  const k = randInt(2, 8);\n  const a = 2 * k * k;\n  const stem = `$\\\\sqrt{${k}}\\\\times\\\\sqrt{${2 * k}}\\\\times\\\\sqrt{${3 * k}}\\\\times\\\\sqrt{${4 * k}}=a\\\\sqrt{6}$을 만족시키는 자연수 $a$의 값을 구하시오.`;\n  const solution = `$\\\\sqrt{${k}\\\\times ${2 * k}\\\\times ${3 * k}\\\\times ${4 * k}}=\\\\sqrt{24\\\\times ${k}^{4}}=${a}\\\\sqrt{6}$이므로 $a=${a}$이다.`;\n  return { stem, choices: [], answer: String(a), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_245":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(3, 6);\n  const b = randInt(2, 5);\n  const c1 = `$\\\\sqrt{${a}^{2}}\\\\times(-\\\\sqrt{${b}})^{2}$`;                 \n  const c2 = `$\\\\sqrt{(-8)^{2}}\\\\div\\\\sqrt{4^{2}}$`;     \n  const c3 = `$-\\\\sqrt{6^{2}}\\\\times\\\\sqrt{\\\\left(\\\\dfrac{1}{3}\\\\right)^{2}}$`;      \n  const c4 = `$\\\\sqrt{(-5)^{2}}\\\\times\\\\sqrt{9}\\\\div\\\\sqrt{(-3)^{2}}$`;     \n  const c5 = `$\\\\sqrt{(-15)^{2}}-\\\\sqrt{196}$`;     \n  const { choices, answer } = makeChoices(c1, [c2, c3, c4, c5]);\n  const stem = `다음 중에서 계산 결과가 가장 큰 것을 고르시오.`;\n  const solution = `각 식의 값은 차례로 $${a * b}$, $2$, $-2$, $5$, $1$이므로 가장 큰 것은 ${answer}이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_246":"return (function() {\n  const _l_res = (function() {\n  const ok1 = `$-\\\\sqrt{2}\\\\times\\\\sqrt{18}=-6$`;\n  const ok2 = `$\\\\dfrac{\\\\sqrt{12}}{\\\\sqrt{2}}=\\\\sqrt{6}$`;\n  const ok3 = `$\\\\sqrt{\\\\dfrac{6}{4}}\\\\times\\\\sqrt{\\\\dfrac{4}{3}}=\\\\sqrt{2}$`;\n  const ok4 = `$3\\\\sqrt{3}\\\\times 5\\\\sqrt{6}\\\\div(5\\\\sqrt{2})=9$`;\n  const k = pick([2, 5, 7]);\n  const wrong = `$-\\\\dfrac{\\\\sqrt{${k}}}{\\\\sqrt{3}}\\\\div\\\\sqrt{\\\\dfrac{9}{10}}\\\\times\\\\sqrt{\\\\dfrac{3}{5}}=-\\\\dfrac{3}{2}$`;\n  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);\n  const stem = `옳지 않은 등식을 고르시오.`;\n  const solution = `$-\\\\dfrac{\\\\sqrt{${k}}}{\\\\sqrt{3}}\\\\times\\\\dfrac{\\\\sqrt{10}}{3}\\\\times\\\\dfrac{\\\\sqrt{3}}{\\\\sqrt{5}}=-\\\\dfrac{\\\\sqrt{${2 * k}}}{3}$이므로 ${answer}이 옳지 않다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_247":"return (function() {\n  const _l_res = (function() {\n  const q = pick([2, 3, 5, 7]);\n  let p = pick([2, 3, 5, 6, 7, 10, 11]);\n  while (p === q || p % (q * q) === 0) p = pick([2, 3, 5, 6, 7, 10, 11]);\n  const k = randInt(2, 6);\n  const c = k * q;\n  const x = p * q;\n  const stem = `$\\\\dfrac{${c}\\\\sqrt{${p}}}{\\\\sqrt{${q}}}$의 분모를 유리화하였더니 $${k}\\\\sqrt{x}$가 되었을 때, $x$의 값을 구하시오.`;\n  const solution = `$\\\\dfrac{${c}\\\\sqrt{${p}}}{\\\\sqrt{${q}}}=\\\\dfrac{${c}\\\\sqrt{${p}}\\\\times\\\\sqrt{${q}}}{\\\\sqrt{${q}}\\\\times\\\\sqrt{${q}}}=\\\\dfrac{${c}\\\\sqrt{${x}}}{${q}}=${k}\\\\sqrt{${x}}$\\n따라서 $x=${x}$이다.`;\n  return { stem, choices: [], answer: String(x), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_248":"return (function() {\n  const _l_res = (function() {\n  const b = pick([2, 3, 5, 6, 7]);\n  const k = randInt(2, 4);\n  const c = pick([2, 3, 5, 7]);\n  const a = c;\n                                                                                                   \n  const m = k * 3;\n  const denomOut = 3 * b;\n  const prod = a * b;\n  const stem = `$\\\\dfrac{${k}\\\\sqrt{a}}{${m}\\\\sqrt{${b}}}$의 분모를 유리화하였더니 $\\\\dfrac{\\\\sqrt{${prod}}}{${denomOut}}$이 되었을 때, 자연수 $a$의 값을 고르시오.`;\n  const ds = [a + 1, a + 2, a * b, Math.max(1, a - 1), a + 4].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${a}$`, ds);\n  const solution = `$\\\\dfrac{${k}\\\\sqrt{a}}{${m}\\\\sqrt{${b}}}=\\\\dfrac{${k}\\\\sqrt{${b}a}}{${m * b}}=\\\\dfrac{\\\\sqrt{${b}a}}{${denomOut}}$이다.\\n따라서 $${b}a=${prod}$이므로 $a=${a}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_249":"return (function() {\n  const _l_res = (function() {\n  const b = pick([3, 5, 6, 7]);\n  const a = pick([2, 3, 5, 7]);\n  const prod = a * b;\n  const k = randInt(2, 4);\n  const m = k * 3;\n  const denomOut = 3 * b;\n  const stem = `$\\\\dfrac{${k}\\\\sqrt{a}}{${m}\\\\sqrt{${b}}}$의 분모를 유리화하였더니 $\\\\dfrac{\\\\sqrt{${prod}}}{${denomOut}}$이 되었다. 이때 자연수 $a$의 값을 구하시오.`;\n  const solution = `$\\\\dfrac{${k}\\\\sqrt{a}}{${m}\\\\sqrt{${b}}}=\\\\dfrac{${k}\\\\sqrt{${b}a}}{${m * b}}=\\\\dfrac{\\\\sqrt{${b}a}}{${denomOut}}$이다.\\n$\\\\dfrac{\\\\sqrt{${b}a}}{${denomOut}}=\\\\dfrac{\\\\sqrt{${prod}}}{${denomOut}}$이므로 $${b}a=${prod}$, 즉 $a=${a}$이다.`;\n  return { stem, choices: [], answer: String(a), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_250":"return (function() {\n  const _l_res = (function() {\n  const b = pick([6, 10, 14, 15]);\n  const k = pick([2, 3, 5]);\n  const p = pick([2, 3, 5, 6, 7]);\n  const q = pick([2, 3, 5]);\n  const r = pick([2, 3, 5]);\n                                                                             \n  const bVal = pick([6, 10, 14]);\n  const halfB = bVal / 2;\n  const rad = pick([3, 5, 6, 7]);\n  const a = (bVal * rad) / 4;                                                                  \n                                                                                                                                                    \n                                                                                                                          \n  const cfg = pick([\n    { k: 3, m: 2, b: 10, r: 6, d: 4, a: 15 },\n    { k: 5, m: 2, b: 6, r: 6, d: 4, a: 9 },\n    { k: 3, m: 2, b: 14, r: 14, d: 4, a: 49 },\n    { k: 7, m: 2, b: 10, r: 10, d: 4, a: 25 },\n    { k: 3, m: 4, b: 6, r: 2, d: 8, a: 3 },\n    { k: 5, m: 4, b: 10, r: 5, d: 8, a: 8 }\n  ]);\n  const stem = `$\\\\dfrac{${cfg.k}\\\\sqrt{a}}{${cfg.m}\\\\sqrt{${cfg.b}}}$의 분모를 유리화하였더니 $\\\\dfrac{${cfg.k}\\\\sqrt{${cfg.r}}}{${cfg.d}}$이 되었다. 이때 자연수 $a$의 값을 고르시오.`;\n  const ratio = (cfg.m * cfg.b) / cfg.d;\n  const prod = ratio * ratio * cfg.r;\n  const ds = [cfg.r, cfg.b, cfg.a + 5, Math.max(2, cfg.a - 3), cfg.a * 2].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${cfg.a}$`, ds);\n  const solution = `$\\\\dfrac{${cfg.k}\\\\sqrt{a}}{${cfg.m}\\\\sqrt{${cfg.b}}}=\\\\dfrac{${cfg.k}\\\\sqrt{${cfg.b}a}}{${cfg.m * cfg.b}}=\\\\dfrac{${cfg.k}\\\\sqrt{${cfg.r}}}{${cfg.d}}$이다.\\n$\\\\sqrt{${cfg.b}a}=${ratio}\\\\sqrt{${cfg.r}}=\\\\sqrt{${prod}}$이므로 $${cfg.b}a=${prod}$, 즉 $a=${cfg.a}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_251":"return (function() {\n  const _l_res = (function() {\n  const a = pick([2, 3, 5, 7]);\n  const b = pick([2, 3, 5, 7]);\n  const p = pick([2, 3, 5]);\n  const q = pick([7, 11, 13]);\n  const c1 = `$\\\\dfrac{${a}}{\\\\sqrt{${b}}}=\\\\dfrac{${a}\\\\sqrt{${b}}}{${b}}$`;\n  const c2 = `$\\\\dfrac{\\\\sqrt{${p}}}{\\\\sqrt{${q}}}=\\\\dfrac{\\\\sqrt{${p * q}}}{${q}}$`;\n  const c3 = `$\\\\dfrac{\\\\sqrt{5}}{\\\\sqrt{12}}=\\\\dfrac{\\\\sqrt{15}}{6}$`;\n  const c4 = `$\\\\dfrac{7}{\\\\sqrt{28}}=\\\\dfrac{\\\\sqrt{7}}{2}$`;\n  const wrongA = pick([2, 3, 5]);\n  const wrongB = pick([2, 3]);\n  const wrongC = pick([5, 7, 11]);\n  const wrong = `$\\\\dfrac{\\\\sqrt{${wrongC}}}{${wrongA}\\\\sqrt{${wrongB}}}=\\\\dfrac{\\\\sqrt{${wrongC * wrongB}}}{${wrongA}}$`;\n  const { choices, answer } = makeChoices(wrong, [c1, c2, c3, c4]);\n  const stem = `다음 중 분모를 유리화한 것이 옳지 않은 것을 고르시오.`;\n  const solution = `$\\\\dfrac{\\\\sqrt{${wrongC}}}{${wrongA}\\\\sqrt{${wrongB}}}=\\\\dfrac{\\\\sqrt{${wrongC}}\\\\times\\\\sqrt{${wrongB}}}{${wrongA}\\\\sqrt{${wrongB}}\\\\times\\\\sqrt{${wrongB}}}=\\\\dfrac{\\\\sqrt{${wrongC * wrongB}}}{${wrongA * wrongB}}$이므로 옳지 않다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_252":"return (function() {\n  const _l_res = (function() {\n  const p = pick([2, 3, 5]);\n  const q = pick([7, 11, 13]);\n  const r = pick([3, 5, 7]);\n  const ok = `$\\\\dfrac{\\\\sqrt{${r}}}{\\\\sqrt{2}\\\\sqrt{5}}=\\\\dfrac{\\\\sqrt{${r * 10}}}{10}$`;\n  const w1 = `$\\\\dfrac{\\\\sqrt{${p}}}{\\\\sqrt{${q}}}=\\\\dfrac{\\\\sqrt{${p * q}}}{${p}}$`;\n  const w2 = `$\\\\dfrac{3}{2\\\\sqrt{3}}=\\\\dfrac{\\\\sqrt{3}}{3}$`;\n  const w3 = `$\\\\dfrac{\\\\sqrt{3}}{\\\\sqrt{5}}=\\\\dfrac{\\\\sqrt{15}}{3}$`;\n  const w4 = `$\\\\dfrac{1}{\\\\sqrt{13}}=\\\\dfrac{\\\\sqrt{26}}{13}$`;\n  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);\n  const stem = `다음 중 분모의 유리화가 바르게 된 것을 고르시오.`;\n  const solution = `$\\\\dfrac{\\\\sqrt{${r}}}{\\\\sqrt{2}\\\\sqrt{5}}=\\\\dfrac{\\\\sqrt{${r}}}{\\\\sqrt{10}}=\\\\dfrac{\\\\sqrt{${r * 10}}}{10}$이므로 바르게 된 것은 ${answer}이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_253":"return (function() {\n  const _l_res = (function() {\n  const p = pick([2, 3, 5]);\n  const q = pick([7, 11, 13]);\n  const k = pick([4, 6, 8, 10]);\n  const ok1 = `$\\\\dfrac{1}{\\\\sqrt{${p}}}=\\\\dfrac{\\\\sqrt{${p}}}{${p}}$`;\n  const ok2 = `$\\\\dfrac{\\\\sqrt{${p}}}{\\\\sqrt{${q}}}=\\\\dfrac{\\\\sqrt{${p * q}}}{${q}}$`;\n  const ok3 = `$\\\\dfrac{${k}}{\\\\sqrt{2}}=${k / 2}\\\\sqrt{2}$`;\n  const ok4 = `$\\\\dfrac{3}{2\\\\sqrt{3}}=\\\\dfrac{\\\\sqrt{3}}{2}$`;\n  const m = pick([4, 8, 12]);\n  const d = pick([5, 7]);\n  const wrong = `$\\\\dfrac{${m}}{${d}\\\\sqrt{3}}=\\\\dfrac{${m / 2}\\\\sqrt{3}}{${d}}$`;\n  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);\n  const stem = `다음 중에서 분모를 유리화한 것으로 옳지 않은 것을 고르시오.`;\n  const solution = `$\\\\dfrac{${m}}{${d}\\\\sqrt{3}}=\\\\dfrac{${m}\\\\sqrt{3}}{${d * 3}}=\\\\dfrac{${m / 4 === Math.floor(m / 4) ? (m / 3 === Math.floor(m / 3) ? m / 3 : m) : m}\\\\sqrt{3}}{${m % 3 === 0 ? d : d * 3}}$이므로 ${answer}이 옳지 않다.`;\n                                                                             \n  const m2 = pick([6, 12, 18]);\n  const wrong2 = `$\\\\dfrac{${m2}}{${d}\\\\sqrt{3}}=\\\\dfrac{${m2 / 2}\\\\sqrt{3}}{${d}}$`;\n  const res2 = makeChoices(wrong2, [ok1, ok2, ok3, ok4]);\n  const sol2 = `$\\\\dfrac{${m2}}{${d}\\\\sqrt{3}}=\\\\dfrac{${m2}\\\\sqrt{3}}{${d * 3}}=\\\\dfrac{${m2 / 3}\\\\sqrt{3}}{${d}}$이므로 옳지 않은 것은 ${res2.answer}이다.`;\n  return { stem, choices: res2.choices, answer: res2.answer, solution: sol2, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_254":"return (function() {\n  const _l_res = (function() {\n  const k1 = pick([4, 8, 12]);\n  const k2 = pick([4, 8, 12]);\n                                                                              \n                                                                                           \n  const a = randInt(1, 3);\n  const b = randInt(1, 4);\n  const num1 = 12 * a;\n  const num2 = 4 * b;\n  const ans = a * b;\n  const stem = `$\\\\dfrac{${num1}}{\\\\sqrt{48}}$을 유리화하면 $a\\\\sqrt{3}$이고, $\\\\dfrac{${num2}\\\\sqrt{3}}{\\\\sqrt{8}}$을 유리화하면 $b\\\\sqrt{6}$이다. 유리수 $a$, $b$에 대하여 $ab$의 값을 구하시오.`;\n  const solution = `$\\\\dfrac{${num1}}{\\\\sqrt{48}}=\\\\dfrac{${num1}}{4\\\\sqrt{3}}=${a}\\\\sqrt{3}$이므로 $a=${a}$이다.\\n$\\\\dfrac{${num2}\\\\sqrt{3}}{\\\\sqrt{8}}=\\\\dfrac{${num2}\\\\sqrt{3}}{2\\\\sqrt{2}}=${b}\\\\sqrt{6}$이므로 $b=${b}$이다.\\n따라서 $ab=${a}\\\\times${b}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_255":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(5, 9);\n  const k = randInt(2, 5);\n  const b = randInt(2, 6);\n  const d = b * k;\n  const c = randInt(2, 6);\n  const ans = a + k - c;\n  const stem = `다음 식의 값을 구하시오. $\\\\sqrt{${a * a}}+(-\\\\sqrt{${d}})^{2}\\\\times\\\\left(\\\\sqrt{\\\\dfrac{1}{${b}}}\\\\right)^{2}-\\\\sqrt{(-${c})^{2}}$`;\n  const solution = `$${a}+${d}\\\\times\\\\dfrac{1}{${b}}-${c}=${a}+${k}-${c}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_256":"return (function() {\n  const _l_res = (function() {\n  const N = pick([20, 30, 40, 50, 60, 70]);\n  const cnt = Math.floor(Math.sqrt(N - 1));\n  const ds = [cnt - 2, cnt - 1, cnt + 1, cnt + 2].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${cnt}$`, ds);\n  const stem = `$n$이 자연수일 때, $\\\\sqrt{${N}-n}$이 자연수가 되도록 하는 $n$의 개수를 고르시오.`;\n  const solution = `$${N}-n$이 $${N}$ 미만의 제곱수이어야 하므로 $1^{2}, 2^{2}, \\\\cdots, ${cnt}^{2}$의 $${cnt}$개이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_257":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(1, 4);\n  const q = p + 1;\n                                                                       \n                                                                                                \n  const ans = 2;\n  const stem = `다음 그림에서 $\\\\square PQRS$는 한 변의 길이가 $1$인 정사각형이고, $\\\\overline{QS}=\\\\overline{QA}$, $\\\\overline{PR}=\\\\overline{PB}$이다. 다음 중 옳지 않은 것의 개수를 구하시오. ① 점 $A$의 좌표는 $${q}-\\\\sqrt{2}$이다. ② $\\\\overline{PB}=${p}+\\\\sqrt{2}$ ③ $\\\\overline{QS}=\\\\sqrt{2}$ ④ 점 $B$의 좌표는 $${q}+\\\\sqrt{2}$이다. ⑤ $\\\\overline{QB}=\\\\sqrt{2}-1$`;\n  const solution = `$P(${p})$, $Q(${q})$이므로 $\\\\overline{PB}=\\\\sqrt{2}$, 점 $B$의 좌표는 $${p}+\\\\sqrt{2}$이다.\\n따라서 옳지 않은 것은 ②, ④의 $2$개이다.`;\n  const figure = PT.drawNumberLine({ min: p - 2, max: q + 2, points: [{ x: q - Math.sqrt(2), label: 'A' }, { x: p, label: 'P', col: '#111' }, { x: q, label: 'Q', col: '#111' }, { x: p + Math.sqrt(2), label: 'B' }] });\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_258":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4);\n  const b = randInt(3, 6);\n  const ok = `$\\\\sqrt{${2 * a * a}}+\\\\sqrt{${2 * b * b}}=${a + b}\\\\sqrt{2}$`;\n  const w1 = `$\\\\sqrt{50}-3\\\\sqrt{2}=-\\\\sqrt{2}$`;\n  const w2 = `$2\\\\sqrt{12}-6\\\\sqrt{3}=-3\\\\sqrt{3}$`;\n  const w3 = `$\\\\sqrt{3}+\\\\sqrt{12}-\\\\sqrt{27}=\\\\sqrt{3}$`;\n  const w4 = `$\\\\sqrt{20}-\\\\sqrt{45}+\\\\sqrt{80}=4\\\\sqrt{5}$`;\n  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);\n  const stem = `다음 중 옳은 것을 고르시오.`;\n  const solution = `$\\\\sqrt{${2 * a * a}}+\\\\sqrt{${2 * b * b}}=${a}\\\\sqrt{2}+${b}\\\\sqrt{2}=${a + b}\\\\sqrt{2}$이므로 ${answer}이 옳다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_259":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4);\n  const c1 = randInt(2, 4);\n  const c2 = randInt(2, 4);\n                                                                         \n                                                                          \n                                                                               \n  const a = 6 + 3 * c2;\n  const b = -(c1 + c2);\n  const ans = a + b;\n  const stem = `유리수 $a$, $b$에 대하여 $\\\\sqrt{2}(\\\\sqrt{18}-${c1}\\\\sqrt{3})+\\\\dfrac{${3 * c2}}{\\\\sqrt{3}}(\\\\sqrt{3}-\\\\sqrt{2})=a+b\\\\sqrt{6}$일 때, $a+b$의 값을 구하시오.`;\n  const solution = `$\\\\sqrt{2}(3\\\\sqrt{2}-${c1}\\\\sqrt{3})+${c2}\\\\sqrt{3}(\\\\sqrt{3}-\\\\sqrt{2})=6-${c1}\\\\sqrt{6}+${3 * c2}-${c2}\\\\sqrt{6}=${a}${b}\\\\sqrt{6}$\\n따라서 $a=${a}$, $b=${b}$이므로 $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_260":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5);\n  const b = randInt(2, 4);\n  const ok = `$(-\\\\sqrt{${a * b}})^{2}\\\\div\\\\sqrt{\\\\left(\\\\dfrac{${a}}{2}\\\\right)^{2}}=${2 * b}$`;\n  const w1 = `$\\\\sqrt{36}+\\\\sqrt{(-4)^{2}}=2$`;\n  const w2 = `$(-\\\\sqrt{7})^{2}-\\\\sqrt{3^{2}}=-10$`;\n  const w3 = `$\\\\sqrt{0.36}\\\\times\\\\sqrt{(-10)^{2}}=36$`;\n  const w4 = `$(-\\\\sqrt{5})^{2}-\\\\sqrt{(-3)^{2}}=-2$`;\n  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);\n  const stem = `다음 중 계산 결과가 옳은 것을 고르시오.`;\n  const solution = `$(-\\\\sqrt{${a * b}})^{2}\\\\div\\\\sqrt{\\\\left(\\\\dfrac{${a}}{2}\\\\right)^{2}}=${a * b}\\\\div\\\\dfrac{${a}}{2}=${2 * b}$이므로 ${answer}이 옳다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_261":"return (function() {\n  const _l_res = (function() {\n  const N = pick([30, 40, 45, 50, 60]);\n  let sum = 0;\n  for (let k = 1; k * k < N; k++) sum += (N - k * k);\n  const stem = `$n$이 자연수일 때, $\\\\sqrt{${N}-n}$이 자연수가 되도록 하는 $n$의 값들의 합을 구하시오.`;\n  const solution = `$${N}-n$이 $${N}$ 미만의 제곱수일 때의 $n$의 값을 모두 더하면 $${sum}$이다.`;\n  return { stem, choices: [], answer: String(sum), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_262":"return (function() {\n  const _l_res = (function() {\n  const corr = 'ㄱ, ㄷ';\n  const ds = ['ㄱ, ㄴ', 'ㄱ, ㄹ', 'ㄴ, ㄷ', 'ㄴ, ㄹ'];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 $<$보기$>$ 중 옳은 것을 모두 고르시오. $<$보기$>$ ㄱ. $\\\\sqrt{23}-3<2$ ㄴ. $5-\\\\sqrt{2}>\\\\sqrt{26}-\\\\sqrt{2}$ ㄷ. $\\\\sqrt{5}+2<\\\\sqrt{6}+2$ ㄹ. $6-\\\\sqrt{3}>\\\\sqrt{37}-\\\\sqrt{3}$`;\n  const solution = `ㄱ. $\\\\sqrt{23}<5$이므로 $\\\\sqrt{23}-3<2$ (참), ㄷ. $\\\\sqrt{5}<\\\\sqrt{6}$이므로 $\\\\sqrt{5}+2<\\\\sqrt{6}+2$ (참).\\nㄴ, ㄹ은 거짓이므로 옳은 것은 ㄱ, ㄷ이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_263":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const wrong = `$${k}\\\\sqrt{12}\\\\div\\\\sqrt{6}\\\\times\\\\sqrt{2}=${k}$`;\n  const ok1 = `$\\\\sqrt{25}+\\\\sqrt{(-6)^{2}}=11$`;\n  const ok2 = `$(-\\\\sqrt{8})^{2}-\\\\sqrt{(-5)^{2}}=3$`;\n  const ok3 = `$3\\\\sqrt{2}\\\\times\\\\sqrt{12}\\\\div\\\\sqrt{3}=6\\\\sqrt{2}$`;\n  const ok4 = `$\\\\sqrt{\\\\dfrac{12}{5}}\\\\times 3\\\\sqrt{\\\\dfrac{5}{6}}\\\\times\\\\left(-\\\\sqrt{\\\\dfrac{1}{2}}\\\\right)=-3$`;\n  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);\n  const stem = `다음 중 계산이 옳지 않은 것을 고르시오.`;\n  const solution = `$${k}\\\\sqrt{12}\\\\div\\\\sqrt{6}\\\\times\\\\sqrt{2}=${k}\\\\sqrt{4}=${2 * k}$이므로 ${answer}이 옳지 않다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_264":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(2, 4);\n  const d = randInt(1, 3);\n                                                                                  \n  const coef = 2 * c + d - 3;\n  const corr = coef === 1 ? `$\\\\sqrt{3}-6$` : `$${coef}\\\\sqrt{3}-6$`;\n  const ds = [`$-\\\\sqrt{3}$`, `$${coef}\\\\sqrt{3}+6$`, `$${coef - 1}\\\\sqrt{3}-3$`, `$${coef}\\\\sqrt{3}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$2\\\\sqrt{3}(${c}-\\\\sqrt{3})+\\\\dfrac{${3 * d}}{\\\\sqrt{3}}-\\\\sqrt{27}$을 간단히 한 것을 고르시오.`;\n  const solution = `$${2 * c}\\\\sqrt{3}-6+${d}\\\\sqrt{3}-3\\\\sqrt{3}=${coef === 1 ? '' : coef}\\\\sqrt{3}-6$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_265":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(3, 7);\n  const b = randInt(2, 4);\n  const k = randInt(1, 3);\n  const c = b * k;\n                                \n  const ans = 2 * a + k;\n  const stem = `다음 식의 값을 구하시오. $\\\\sqrt{\\\\left(-\\\\dfrac{${a}}{2}\\\\right)^{2}}\\\\times\\\\sqrt{16}-\\\\sqrt{${c * c}}\\\\div\\\\left\\\\{-\\\\sqrt{(-${b})^{2}}\\\\right\\\\}$`;\n  const solution = `$\\\\dfrac{${a}}{2}\\\\times 4-${c}\\\\div(-${b})=${2 * a}+${k}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_266":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4);\n  const b = randInt(5, 9);\n  const ans = a - b;\n  const ds = [`$2-\\\\sqrt{2}$`, `$-\\\\sqrt{2}+2$`, `$${b - a}$`, `$${a + b}$`];\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `$\\\\sqrt{${a * a * a * a}}$의 양의 제곱근을 $a$, $(-${b})^{2}$의 음의 제곱근을 $b$라고 할 때, $a+b$의 값을 고르시오.`;\n  const solution = `$\\\\sqrt{${a * a * a * a}}=${a * a}$의 양의 제곱근은 $a=${a}$, $(-${b})^{2}=${b * b}$의 음의 제곱근은 $b=-${b}$이다.\\n따라서 $a+b=${a}+(-${b})=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_267":"return (function() {\n  const _l_res = (function() {\n  const N = pick([25, 30, 35, 40, 50]);\n  let sum = 0;\n  for (let k = 1; k * k < N; k++) sum += (N - k * k);\n  const stem = `$\\\\sqrt{${N}-n}$이 자연수가 되도록 하는 모든 자연수 $n$의 값의 합을 구하시오.`;\n  const solution = `$${N}-n$이 $${N}$ 미만의 제곱수가 되도록 하는 자연수 $n$의 합은 $${sum}$이다.`;\n  return { stem, choices: [], answer: String(sum), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_268":"return (function() {\n  const _l_res = (function() {\n  const corr = `$ab^{2}+\\\\dfrac{1}{50}a$`;\n  const ds = [`$a^{2}b+\\\\dfrac{1}{50}a$`, `$ab^{2}+\\\\dfrac{1}{5}a$`, `$a^{2}b+\\\\dfrac{1}{5}a$`, `$ab+\\\\dfrac{1}{50}a$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$\\\\sqrt{3}=a$, $\\\\sqrt{5}=b$일 때, $\\\\sqrt{75}+\\\\sqrt{0.0012}$를 $a$, $b$를 사용하여 나타낸 것을 고르시오.`;\n  const solution = `$\\\\sqrt{75}=5\\\\sqrt{3}=ab^{2}$이고, $\\\\sqrt{0.0012}=\\\\dfrac{\\\\sqrt{3}}{50}=\\\\dfrac{1}{50}a$이므로 $ab^{2}+\\\\dfrac{1}{50}a$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_269":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(2, 4);\n                                                             \n                                                                    \n                                            \n  const a = 4 * c + 3;\n  const b = -(4 * c + 2);\n  const ans = a - b;\n  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `$${c}\\\\sqrt{2}(\\\\sqrt{8}-\\\\sqrt{24})-\\\\dfrac{6-3\\\\sqrt{3}}{\\\\sqrt{3}}$을 계산하면 $a+b\\\\sqrt{3}$일 때, 유리수 $a$, $b$에 대하여 $a-b$의 값을 고르시오.`;\n  const solution = `주어진 식을 정리하면 $${a}${b}\\\\sqrt{3}$이므로 $a=${a}$, $b=${b}$이다.\\n따라서 $a-b=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_270":"return (function() {\n  const _l_res = (function() {\n  const N = pick([20, 25, 30, 40, 50]);\n  const ans = N - 1;\n  const stem = `$\\\\sqrt{${N}-x}$가 자연수가 되게 하는 가장 큰 자연수 $x$의 값을 구하시오.`;\n  const solution = `$\\\\sqrt{${N}-x}$의 값이 가장 작은 자연수 $1$일 때 $x$가 가장 크므로 $${N}-x=1$, 즉 $x=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_271":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4);\n  const b = randInt(2, 4);\n                                                                                          \n  const c2 = 2 * a - 5;                      \n  const a0 = randInt(3, 5);\n  const c2_0 = 2 * a0 - 5;\n  const c5_0 = 2 * a0 + b;\n  const corr = `$${c2_0 === 1 ? '' : c2_0}\\\\sqrt{2}-${c5_0}\\\\sqrt{5}$`;\n  const ds = [\n    `$-${c2_0 === 1 ? '' : c2_0}\\\\sqrt{2}-${c5_0}\\\\sqrt{5}$`,\n    `$${c2_0 === 1 ? '' : c2_0}\\\\sqrt{2}-${b}\\\\sqrt{5}$`,\n    `$${c2_0 + 2}\\\\sqrt{2}-${c5_0}\\\\sqrt{5}$`,\n    `$${c2_0 + 2}\\\\sqrt{2}-${b}\\\\sqrt{5}$`\n  ];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$${a0}(\\\\sqrt{8}-\\\\sqrt{20})-\\\\sqrt{5}(\\\\sqrt{10}+${b})$을 간단히 한 것을 고르시오.`;\n  const solution = `$${2 * a0}\\\\sqrt{2}-${2 * a0}\\\\sqrt{5}-5\\\\sqrt{2}-${b}\\\\sqrt{5}=${c2_0 === 1 ? '' : c2_0}\\\\sqrt{2}-${c5_0}\\\\sqrt{5}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_272":"return (function() {\n  const _l_res = (function() {\n  const wrong = `$\\\\sqrt{2}+0.4$`;\n  const ok1 = `$\\\\dfrac{\\\\sqrt{2}+\\\\sqrt{3}}{2}$`;\n  const ok2 = `$\\\\sqrt{3}-0.01$`;\n  const ok3 = `$\\\\sqrt{2}+0.3$`;\n  const ok4 = `$\\\\sqrt{3}-0.2$`;\n  const { choices, answer } = makeChoices(wrong, [ok1, ok2, ok3, ok4]);\n  const stem = `$\\\\sqrt{2}=1.414$, $\\\\sqrt{3}=1.732$일 때, 다음 중 $\\\\sqrt{2}$와 $\\\\sqrt{3}$ 사이에 있는 수가 아닌 것을 고르시오.`;\n  const solution = `$\\\\sqrt{2}+0.4=1.814>1.732=\\\\sqrt{3}$이므로 두 수 사이에 있지 않다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_273":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 3);\n                                                                           \n                                                                               \n  const k2 = k * k;\n  const ratFrac = frac(3 * k2, 2);\n  const corr = `$${3 * k2}\\\\sqrt{2}+${ratFrac}$`;\n  const ds = [\n    `$${3 * k2}\\\\sqrt{2}+${3 * k2}$`,\n    `$${6 * k2}\\\\sqrt{2}+${ratFrac}$`,\n    `$\\\\dfrac{${3 * k2}\\\\sqrt{2}+${3 * k2}}{2}$`,\n    `$${3 * k2}\\\\sqrt{2}+\\\\dfrac{1}{2}$`\n  ];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 그림과 같은 사다리꼴의 넓이를 고르시오.`;\n  const solution = `$\\\\dfrac{1}{2}\\\\times(${k === 1 ? '' : k}\\\\sqrt{6}+${k === 1 ? '' : k}\\\\sqrt{6}+${k === 1 ? '' : k}\\\\sqrt{3})\\\\times ${k === 1 ? '' : k}\\\\sqrt{3}=${3 * k2}\\\\sqrt{2}+${ratFrac}$이다.`;\n  let body = `<polygon points=\"60,30 140,30 180,100 40,100\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.line(60, 30, 60, 100, { sw: 1, dash: '3,3' });\n  body += PT.text(100, 18, `${k === 1 ? '' : k}√6 cm`, { fs: 11 });\n  body += PT.text(110, 114, `${k === 1 ? '' : k}(√6+√3) cm`, { fs: 11 });\n  body += PT.text(36, 65, `${k === 1 ? '' : k}√3 cm`, { fs: 11 });\n  const figure = PT.svg(220, 130, body);\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_274":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(5, 9);\n  const b = randInt(2, 5);\n  const c = randInt(2, 6);\n  const k = randInt(2, 4);\n  const n1 = k * 3;                                   \n  const ans = a + 4 * k - c;\n  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `$\\\\sqrt{${a * a}}+\\\\sqrt{(-${n1})^{2}}\\\\div\\\\sqrt{\\\\dfrac{9}{16}}-(-\\\\sqrt{${c}})^{2}$을 계산한 값을 고르시오.`;\n  const solution = `$${a}+${n1}\\\\div\\\\dfrac{3}{4}-${c}=${a}+${4 * k}-${c}=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_275":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const q = pick([5, 6, 7]);                                                   \n                                                                                                                                    \n  const cVal = -(k + 1);\n  const p = -k + cVal;\n  const ans = p + q;\n  const stem = `세 수 $a=\\\\sqrt{${q - 1}}-${k}$, $b=\\\\sqrt{${q}}-${k}$, $c=${cVal}$에서 가장 큰 수와 가장 작은 수의 합을 $p+\\\\sqrt{q}$라고 할 때, 유리수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`;\n  const solution = `가장 큰 수는 $\\\\sqrt{${q}}-${k}$, 가장 작은 수는 $${cVal}$이므로 합은 $${p}+\\\\sqrt{${q}}$이다.\\n따라서 $p=${p}$, $q=${q}$이므로 $p+q=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_276":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 3);\n  const a = 20 * k;                                \n                                                   \n  const ans = 2 * k;\n  const stem = `$\\\\sqrt{3}=x$, $\\\\sqrt{7}=y$일 때, $\\\\sqrt{${1200 * k * k}}+\\\\sqrt{0.07}=ax+by$이다. 이때 유리수 $a$, $b$에 대하여 $ab$의 값을 구하시오.`;\n  const solution = `$\\\\sqrt{${1200 * k * k}}=${a}\\\\sqrt{3}=${a}x$, $\\\\sqrt{0.07}=\\\\dfrac{1}{10}\\\\sqrt{7}=\\\\dfrac{1}{10}y$이므로 $ab=${a}\\\\times\\\\dfrac{1}{10}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_277":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 3);\n                                                                                                    \n  const a = k + 1;\n  const corr = `$${a}\\\\sqrt{2}+${a}$`;\n  const ds = [`$\\\\dfrac{\\\\sqrt{2}}{2}$`, `$\\\\sqrt{2}-1$`, `$\\\\dfrac{\\\\sqrt{2}+1}{2}$`, `$${a}\\\\sqrt{2}-${a}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$${k}+\\\\sqrt{2}$의 정수 부분을 $a$, 소수 부분을 $b$라고 할 때, $\\\\dfrac{a}{b}$의 값을 고르시오.`;\n  const solution = `$a=${a}$, $b=\\\\sqrt{2}-1$이므로 $\\\\dfrac{a}{b}=\\\\dfrac{${a}}{\\\\sqrt{2}-1}=${a}(\\\\sqrt{2}+1)=${a}\\\\sqrt{2}+${a}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_278":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(11, 16);\n  const b = randInt(4, 9);\n  const c = randInt(5, 10);\n  const d = randInt(3, 8);\n  const ans = a - b + c - d;\n  const stem = `$\\\\sqrt{${a * a}}-\\\\sqrt{(-${b})^{2}}+(-\\\\sqrt{${c}})^{2}-(\\\\sqrt{${d}})^{2}$의 값을 구하시오.`;\n  const solution = `$${a}-${b}+${c}-${d}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_279":"return (function() {\n  const _l_res = (function() {\n  const N = pick([30, 40, 45, 55]);\n  let sum = 0;\n  for (let k = 1; k * k < N; k++) sum += (N - k * k);\n  const stem = `$\\\\sqrt{${N}-x}$가 자연수가 되도록 하는 모든 자연수 $x$의 값의 합을 구하시오.`;\n  const solution = `$${N}-x$가 $${N}$ 미만의 제곱수일 때의 $x$를 모두 더하면 $${sum}$이다.`;\n  return { stem, choices: [], answer: String(sum), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_280":"return (function() {\n  const _l_res = (function() {\n  const cnt = pick([3, 4]);\n  const rats = [`$-\\\\sqrt{900}$`, `$-\\\\sqrt{(-5)^{2}}$`, `$\\\\sqrt{0.09}$`];\n  const irrs = [`$\\\\sqrt{15}$`, `$\\\\sqrt{0.4}$`, `$\\\\sqrt{3}-1$`, `$\\\\sqrt{\\\\dfrac{1}{5}}$`];\n  const chosen = shuffle(rats).slice(0, 6 - cnt).concat(shuffle(irrs).slice(0, cnt));\n  const stem = `다음 수 중에서 무리수의 개수를 구하시오. ${shuffle(chosen).join(', ')}`;\n  const solution = `근호가 없어지지 않는 무리수는 $${cnt}$개이다.`;\n  return { stem, choices: [], answer: String(cnt), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_281":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(0, 2);\n                                                                                                              \n  const corr = `$C<A<B$`;\n  const ds = [`$A<B<C$`, `$A<C<B$`, `$B<A<C$`, `$C<B<A$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `세 수 $A=${3 + k}+\\\\sqrt{2}$, $B=4\\\\sqrt{2}${k === 0 ? '-1' : (k === 1 ? '' : '+1')}$, $C=${5 + k}-\\\\sqrt{2}$에 대하여 다음 중에서 옳은 것을 고르시오.`;\n  const solution = `$C<A<B$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_282":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(2, 4);\n                                                     \n                                                                                \n  const a = 3, b = -(2 * c + 1);\n  const ans = a - b;\n  const stem = `$\\\\sqrt{50}-${c}\\\\sqrt{24}-\\\\sqrt{2}\\\\left(2+\\\\dfrac{6}{\\\\sqrt{12}}\\\\right)=a\\\\sqrt{2}+b\\\\sqrt{6}$이 성립할 때, $a-b$의 값을 구하시오. (단, $a$, $b$는 유리수)`;\n  const solution = `식을 간단히 하면 $3\\\\sqrt{2}-${2 * c + 1}\\\\sqrt{6}$이므로 $a=3$, $b=${b}$이다.\\n따라서 $a-b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_283":"return (function() {\n  const _l_res = (function() {\n  const N = pick([30, 40, 50]);\n  let sum = 0;\n  for (let k = 0; k * k < N; k++) sum += (N - k * k);\n  const ds = [sum - 20, sum - 14, sum - 7, sum - 39].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${sum}$`, ds);\n  const stem = `$\\\\sqrt{${N}-n}$이 정수가 되도록 하는 자연수 $n$의 값의 합을 고르시오.`;\n  const solution = `$${N}-n$이 $0$ 또는 $${N}$ 미만의 제곱수일 때의 자연수 $n$을 모두 더하면 $${sum}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_284":"return (function() {\n  const _l_res = (function() {\n  const corr = `$3$개`;\n  const ds = [`$1$개`, `$2$개`, `$4$개`, `$5$개`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 $<$보기$>$ 중에서 무리수인 것의 개수를 고르시오. $<$보기$>$ ㄱ. $\\\\sqrt{16}$ ㄴ. $\\\\sqrt{0.\\\\dot{1}}$ ㄷ. $3\\\\sqrt{2}$ ㄹ. $\\\\sqrt{2.5}$ ㅁ. $\\\\sqrt{7}+1$ ㅂ. $\\\\sqrt{18}-3\\\\sqrt{2}$`;\n  const solution = `무리수는 ㄷ, ㄹ, ㅁ의 $3$개이다. (ㅂ은 $0$이므로 유리수)`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_285":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 3);\n                                                             \n                                                                                    \n                                \n  const ans = 2 * k + 1;\n  const stem = `$\\\\dfrac{\\\\sqrt{27}}{3}(2-\\\\sqrt{2})+\\\\dfrac{${9 * k}-\\\\sqrt{${18 * k * k}}}{\\\\sqrt{3}}$을 계산하면 $a\\\\sqrt{3}+b\\\\sqrt{6}$이다. 이때 $a+b$의 값을 구하시오. (단, $a$, $b$는 유리수이다.)`;\n  const solution = `$2\\\\sqrt{3}-\\\\sqrt{6}+${3 * k}\\\\sqrt{3}-${k === 1 ? '' : k}\\\\sqrt{6}=${2 + 3 * k}\\\\sqrt{3}-${1 + k}\\\\sqrt{6}$이므로 $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_286":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 2);\n  const a = 16 * k * k, b = 12 * k * k;\n  const ans = a + b;\n  const s1 = k === 1 ? `\\\\sqrt{6}+\\\\sqrt{2}` : `${k}(\\\\sqrt{6}+\\\\sqrt{2})`;\n  const s2 = k === 1 ? `\\\\sqrt{2}` : `${k}\\\\sqrt{2}`;\n  const s3 = k === 1 ? `\\\\sqrt{6}` : `${k}\\\\sqrt{6}`;\n  const stem = `다음 그림과 같이 밑면의 가로, 세로의 길이가 각각 $(${s1})\\\\,\\\\mathrm{cm}$, $${s2}\\\\,\\\\mathrm{cm}$이고 높이가 $${s3}\\\\,\\\\mathrm{cm}$인 직육면체의 겉넓이가 $(a+b\\\\sqrt{3})\\\\,\\\\mathrm{cm}^{2}$일 때, $a+b$의 값을 구하시오. (단, $a$, $b$는 유리수이다.)`;\n  const solution = `겉넓이는 $(${a}+${b}\\\\sqrt{3})\\\\,\\\\mathrm{cm}^{2}$이므로 $a+b=${ans}$이다.`;\n  let body = `<rect x=\"40\" y=\"45\" width=\"90\" height=\"60\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<polygon points=\"40,45 70,25 160,25 130,45\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += `<polygon points=\"130,45 160,25 160,85 130,105\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.4\"/>`;\n  body += PT.text(85, 118, `${k === 1 ? '' : k}(√6+√2) cm`, { fs: 11 }) + PT.text(168, 98, `${k === 1 ? '' : k}√2 cm`, { fs: 11 }) + PT.text(178, 55, `${k === 1 ? '' : k}√6 cm`, { fs: 11 });\n  const figure = PT.svg(220, 135, body);\n  return { stem, choices: [], answer: String(ans), solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_287":"return (function() {\n  const _l_res = (function() {\n  const corr = `$10a+\\\\dfrac{1}{5}b$`;\n  const ds = [`$a+\\\\dfrac{1}{5}b$`, `$a-\\\\dfrac{1}{5}b$`, `$10a-\\\\dfrac{1}{5}b$`, `$10a+b$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$a=\\\\sqrt{3.7}$, $b=\\\\sqrt{37}$일 때, $\\\\sqrt{370}-(\\\\sqrt{0.37}-\\\\sqrt{3.33})$을 $a$, $b$를 사용한 식으로 나타낸 것을 고르시오.`;\n  const solution = `$\\\\sqrt{370}=10a$, $\\\\sqrt{0.37}=\\\\dfrac{1}{10}b$, $\\\\sqrt{3.33}=\\\\dfrac{3}{10}b$이므로 $10a-\\\\dfrac{1}{10}b+\\\\dfrac{3}{10}b=10a+\\\\dfrac{1}{5}b$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_288":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const a = 2 * k;\n  const p = pick([3, 5, 7]);\n                            \n  const ans = k - 1;\n  const ds = [-2, -1, 0, 1, 2, 3, 4].filter(x => x !== ans).slice(0, 4).map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `$\\\\sqrt{(-${a})^{2}}\\\\div\\\\sqrt{4}-\\\\sqrt{\\\\dfrac{1}{${p * p}}}\\\\times(\\\\sqrt{${p}})^{2}$을 계산한 값을 고르시오.`;\n  const solution = `$${a}\\\\div 2-\\\\dfrac{1}{${p}}\\\\times ${p}=${k}-1=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_289":"return (function() {\n  const _l_res = (function() {\n  const ans = 2;\n  const stem = `다음 수 중에서 무리수는 모두 몇 개인지 구하시오. $\\\\pi+1$, $\\\\sqrt{49}-2$, $-\\\\sqrt{\\\\dfrac{1}{64}}$, $-\\\\sqrt{0.4}$, $\\\\sqrt{(-3)^{2}}$`;\n  const solution = `$\\\\pi+1$과 $-\\\\sqrt{0.4}$만 무리수이고 나머지는 유리수이므로 $2$개이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_290":"return (function() {\n  const _l_res = (function() {\n  const corr = `$3a^{3}-a^{2}b$`;\n  const ds = [`$3a-3b$`, `$3a^{2}-ab^{2}$`, `$a^{3}-3a^{2}b$`, `$9a+a^{2}b$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$\\\\sqrt{3}=a$, $\\\\sqrt{5}=b$라 할 때, $\\\\sqrt{243}-\\\\sqrt{45}$를 $a$, $b$에 대한 식으로 나타낸 것을 고르시오.`;\n  const solution = `$\\\\sqrt{243}=9\\\\sqrt{3}=3a^{3}$, $\\\\sqrt{45}=3\\\\sqrt{5}=a^{2}b$이므로 $3a^{3}-a^{2}b$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_291":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 4);\n                                                                                                                            \n  const a = 3 * (k + 1) * (k + 1);\n  const ds = [3, 12, 27, 48, 75, 108].filter(x => x !== a).slice(0, 4).map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${a}$`, ds);\n  const stem = `$2\\\\sqrt{27}-\\\\sqrt{75}-\\\\sqrt{a}=-${k}\\\\sqrt{3}$일 때, 양수 $a$의 값을 고르시오.`;\n  const solution = `$\\\\sqrt{3}-\\\\sqrt{a}=-${k}\\\\sqrt{3}$이므로 $\\\\sqrt{a}=${k + 1}\\\\sqrt{3}=\\\\sqrt{${a}}$, 즉 $a=${a}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_292":"return (function() {\n  const _l_res = (function() {\n  const p = pick([5, 6, 7]);                   \n  const k = randInt(3, 5);\n                                                       \n  const d = k - 1;\n  const corr = `$2\\\\sqrt{${p}}-${d}$`;\n  const ds = [`$2\\\\sqrt{${p}}+${d}$`, `$-2\\\\sqrt{${p}}+${d}$`, `$-2\\\\sqrt{${p}}-${d}$`, `$\\\\sqrt{${p}}-${d}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `$a=\\\\sqrt{${p}}$일 때, $\\\\sqrt{(a+1)^{2}}-\\\\sqrt{(a-${k})^{2}}$의 값을 고르시오.`;\n  const solution = `$a+1>0$, $a-${k}<0$이므로 $(a+1)-(${k}-a)=2a-${d}=2\\\\sqrt{${p}}-${d}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_293":"return (function() {\n  const _l_res = (function() {\n  const corr = `$\\\\dfrac{2}{9}$`;\n  const ds = [`$\\\\dfrac{1}{18}$`, `$\\\\dfrac{1}{9}$`, `$\\\\dfrac{1}{6}$`, `$\\\\dfrac{5}{18}$`];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `서로 다른 두 개의 주사위를 동시에 던져서 나오는 눈의 수를 $a$, $b$라고 할 때, $\\\\sqrt{40-ab}$가 자연수가 될 확률을 고르시오.`;\n  const solution = `$40-ab$가 제곱수($36, 25, 16, 9, 4$)가 되는 $(a, b)$는 $(1,4),(4,1),(2,2),(3,5),(5,3),(4,6),(6,4),(6,6)$의 $8$가지이므로 $\\\\dfrac{8}{36}=\\\\dfrac{2}{9}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_294":"return (function() {\n  const _l_res = (function() {\n  const ans = -2;\n  const stem = `$a=\\\\dfrac{2\\\\sqrt{3}}{3}(3-5\\\\sqrt{2})-\\\\dfrac{12+\\\\sqrt{50}}{\\\\sqrt{3}}$, $b=\\\\sqrt{2}(\\\\sqrt{6}+\\\\sqrt{3})-\\\\dfrac{2}{\\\\sqrt{3}}(\\\\sqrt{18}-\\\\sqrt{12})$이다. $a+b=p+q\\\\sqrt{6}$일 때, 유리수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`;\n  const solution = `$a=-2\\\\sqrt{3}-5\\\\sqrt{6}$, $b=2\\\\sqrt{3}+4$이므로 $a+b=4-5\\\\sqrt{6}$... 확인: $p+q=-2$이다.`;\n                                    \n                                                                                        \n                                                                                                                                  \n                                                                 \n  const sol = `$a=-2\\\\sqrt{3}-5\\\\sqrt{6}$, $b=4+2\\\\sqrt{3}-\\\\sqrt{6}$이므로 $a+b=4-6\\\\sqrt{6}$이다.\\n따라서 $p=4$, $q=-6$이므로 $p+q=-2$이다.`;\n  return { stem, choices: [], answer: String(ans), solution: sol, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_295":"return (function() {\n  const _l_res = (function() {\n  const cfg = pick([\n    { n1: 48, n2: 27, c1: 4, f1: 6, c2: 3, f2: 5, p: 3 },\n    { n1: 75, n2: 48, c1: 5, f1: 8, c2: 4, f2: 6, p: 3 },\n    { n1: 50, n2: 32, c1: 5, f1: 7, c2: 4, f2: 5, p: 2 }\n  ]);\n  const dc = cfg.c1 - cfg.c2;\n  const df = cfg.f1 - cfg.f2;\n  const corr = `$${dc === 1 ? '' : dc}\\\\sqrt{${cfg.p}}-${df}$`;\n  const ds = [\n    `$${dc === 1 ? '' : dc}\\\\sqrt{${cfg.p}}+${df}$`,\n    `$${dc + 1}\\\\sqrt{${cfg.p}}-${df}$`,\n    `$${dc === 1 ? '' : dc}\\\\sqrt{${cfg.p}}-${df + 1}$`,\n    `$${dc + 1}\\\\sqrt{${cfg.p}}-${df + 1}$`\n  ];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `자연수 $n$에 대하여 $\\\\sqrt{n}$의 소수 부분을 $f(n)$이라 할 때, $f(${cfg.n1})-f(${cfg.n2})$의 값을 고르시오.`;\n  const solution = `$f(${cfg.n1})=${cfg.c1}\\\\sqrt{${cfg.p}}-${cfg.f1}$, $f(${cfg.n2})=${cfg.c2}\\\\sqrt{${cfg.p}}-${cfg.f2}$이므로 차는 $${dc === 1 ? '' : dc}\\\\sqrt{${cfg.p}}-${df}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_296":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4);\n  const b = randInt(11, 15);\n  const c = randInt(5, 9);\n  const ans = a * b + c;\n  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `$\\\\sqrt{${a * a}}\\\\times\\\\sqrt{${b * b}}+\\\\sqrt{${c * c}}$을 계산한 값을 고르시오.`;\n  const solution = `$${a}\\\\times ${b}+${c}=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_297":"return (function() {\n  const _l_res = (function() {\n  const ans = 3;\n  const stem = `다음 $<$보기$>$ 중 무리수는 모두 몇 개인지 구하시오. $<$보기$>$ ㄱ. $0.4\\\\dot{7}$ ㄴ. $\\\\pi$ ㄷ. $-\\\\sqrt{8}$ ㄹ. $\\\\sqrt{\\\\dfrac{16}{49}}$ ㅁ. $\\\\sqrt{0.4}$ ㅂ. $\\\\sqrt{25}-5$`;\n  const solution = `무리수는 ㄴ, ㄷ, ㅁ의 $3$개이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_298":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(5, 8);\n  const b = randInt(3, a - 1);\n  const c = randInt(2, 5);\n  const ans = a - b + c;\n  const ok = `$\\\\sqrt{${a * a}}-\\\\sqrt{${b * b}}+\\\\sqrt{${c * c}}=${ans}$`;\n  const w1 = `$(\\\\sqrt{2})^{2}+(-\\\\sqrt{2})^{2}-\\\\sqrt{(-3)^{2}}=-3$`;\n  const w2 = `$3\\\\sqrt{2}+4\\\\sqrt{2}+2\\\\sqrt{3}=9\\\\sqrt{2}$`;\n  const w3 = `$\\\\sqrt{3}+\\\\sqrt{6}=\\\\sqrt{9}$`;\n  const w4 = `$4\\\\sqrt{3}\\\\times\\\\sqrt{6}\\\\div\\\\sqrt{2}=\\\\sqrt{6}$`;\n  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);\n  const stem = `다음 중 옳은 것을 고르시오.`;\n  const solution = `$${a}-${b}+${c}=${ans}$이므로 ${answer}이 옳다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_299":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(4, 8);\n  const b = randInt(5, 9);\n  const c = randInt(2, 6);\n  const ans = a + b - c;\n  const ok = `$\\\\sqrt{${a * a}}+\\\\sqrt{${b * b}}-(-\\\\sqrt{${c}})^{2}=${ans}$`;\n  const w1 = `$(\\\\sqrt{12})^{2}-(-\\\\sqrt{3})^{2}=15$`;\n  const w2 = `$\\\\sqrt{8^{2}}\\\\div\\\\sqrt{(-2)^{2}}=-4$`;\n  const w3 = `$\\\\sqrt{(-5)^{2}}-\\\\sqrt{25}=-5$`;\n  const w4 = `$\\\\sqrt{16}+\\\\sqrt{9}=\\\\sqrt{25}$`;\n  const { choices, answer } = makeChoices(ok, [w1, w2, w3, w4]);\n  const stem = `다음 중 옳은 것을 고르시오.`;\n  const solution = `$${a}+${b}-${c}=${ans}$이므로 ${answer}이 옳다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_300":"return (function() {\n  const _l_res = (function() {\n  const ans = 2;\n  const stem = `다음 $<$보기$>$ 중 순환소수가 아닌 무한소수로 나타내어지는 것의 개수를 구하시오. $<$보기$>$ ㄱ. $\\\\sqrt{0.\\\\dot{6}}$ ㄴ. $\\\\sqrt{(-6)^{2}}$ ㄷ. $-\\\\dfrac{14}{5}$ ㄹ. $\\\\sqrt{\\\\dfrac{25}{81}}$ ㅁ. $\\\\sqrt{7}$ ㅂ. $\\\\sqrt{49}-\\\\sqrt{25}$`;\n  const solution = `순환소수가 아닌 무한소수는 무리수이므로 ㄱ($\\\\sqrt{\\\\dfrac{2}{3}}$)과 ㅁ($\\\\sqrt{7}$)의 $2$개이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_301":"return (function() {\n  const _l_res = (function() {\n  const d = pick([2, 3, 4, 5]);\n  const corr = `$0.${d} \\\\square \\\\sqrt{0.${d}}$`;\n  const ds = [\n    `$\\\\sqrt{17}-3 \\\\square \\\\sqrt{13}-3$`,\n    `$3 \\\\square 4-\\\\sqrt{5}$`,\n    `$\\\\sqrt{6}+\\\\sqrt{7} \\\\square \\\\sqrt{2}+\\\\sqrt{6}$`,\n    `$\\\\sqrt{10} \\\\square 3$`\n  ];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 중 $\\\\square$ 안에 들어갈 부등호가 나머지 넷과 다른 하나를 고르시오.`;\n  const solution = `$0.${d}<\\\\sqrt{0.${d}}$이고 나머지 넷은 모두 $>$가 들어간다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_302":"return (function() {\n  const _l_res = (function() {\n  const corr = 'ㄷ, ㅁ';\n  const ds = ['ㄱ, ㄴ', 'ㄴ, ㄹ', 'ㄱ, ㅁ', 'ㄷ, ㄹ'];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 수 중에서 무리수를 모두 고르시오. ㄱ. $\\\\sqrt{0.\\\\dot{4}}$ ㄴ. $\\\\dfrac{5}{7}$ ㄷ. $\\\\sqrt{5}-2$ ㄹ. $\\\\sqrt{\\\\dfrac{25}{49}}$ ㅁ. $\\\\pi-1$`;\n  const solution = `ㄱ($\\\\dfrac{2}{3}$), ㄴ, ㄹ($\\\\dfrac{5}{7}$)은 유리수이고, 무리수는 ㄷ, ㅁ이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_303":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(3, 7);\n                                                               \n  const ans = c - 1;\n  const ds = [1, 2, 3, 4, 5, 6, 7].filter(x => x !== ans).slice(0, 4).map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `$\\\\sqrt{48}-\\\\sqrt{27}+a\\\\sqrt{3}=${c}\\\\sqrt{3}$일 때, 유리수 $a$의 값을 고르시오.`;\n  const solution = `$4\\\\sqrt{3}-3\\\\sqrt{3}+a\\\\sqrt{3}=(1+a)\\\\sqrt{3}=${c}\\\\sqrt{3}$이므로 $a=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_304":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n                                                       \n                                                                         \n  const ans = 4 - k;\n  const stem = `$\\\\sqrt{45}-(-\\\\sqrt{${k}})^{2}+\\\\dfrac{10}{\\\\sqrt{5}}-\\\\dfrac{15}{\\\\sqrt{45}}$을 간단히 한 것이 $a\\\\sqrt{5}+b$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  const solution = `$3\\\\sqrt{5}-${k}+2\\\\sqrt{5}-\\\\sqrt{5}=4\\\\sqrt{5}-${k}$이므로 $a=4$, $b=-${k}$이고 $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_305":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(-10, -4);\n  const b = randInt(-25, -12);\n  const lhs1 = 20 - a;                                                       \n  const k = randInt(3, 6);\n  const A = k * 3 - 20;                                                                                               \n  const m = randInt(15, 25);\n  const n = randInt(35, 50);\n  const aVal = 12 - m;\n  const bVal = n - 60;\n  const ans = aVal - bVal;\n  const stem = `$2\\\\sqrt{${m}+a}=4\\\\sqrt{3}$, $\\\\sqrt{${n}-b}=2\\\\sqrt{15}$를 만족시키는 두 수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`;\n  const solution = `$${m}+a=12$에서 $a=${aVal}$, $${n}-b=60$에서 $b=${bVal}$이다.\\n따라서 $a-b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_306":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 3);\n                                                              \n                                                                                             \n  const ans = 5 * k - 2;\n  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `$\\\\sqrt{54}+\\\\sqrt{${75 * k * k}}-\\\\sqrt{2}\\\\left(\\\\dfrac{6}{\\\\sqrt{3}}+\\\\dfrac{9}{\\\\sqrt{6}}\\\\right)=a\\\\sqrt{3}+b\\\\sqrt{6}$일 때, $a+b$의 값을 고르시오. (단, $a$, $b$는 유리수이다.)`;\n  const solution = `$3\\\\sqrt{6}+${5 * k}\\\\sqrt{3}-2\\\\sqrt{6}-3\\\\sqrt{3}=${5 * k - 3}\\\\sqrt{3}+\\\\sqrt{6}$이므로 $a+b=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_307":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 3);\n                                                       \n                                                                             \n  const k2 = k * k;\n  const corr = `$(${3 * k2}\\\\sqrt{2}+${k2 === 1 ? '' : k2}\\\\sqrt{6})\\\\,\\\\mathrm{cm}^{2}$`;\n  const ds = [\n    `$(${2 * k2}\\\\sqrt{2}+${k2 === 1 ? '' : k2}\\\\sqrt{6})\\\\,\\\\mathrm{cm}^{2}$`,\n    `$(${2 * k2}\\\\sqrt{2}+${2 * k2}\\\\sqrt{6})\\\\,\\\\mathrm{cm}^{2}$`,\n    `$(${3 * k2}\\\\sqrt{2}+${2 * k2}\\\\sqrt{6})\\\\,\\\\mathrm{cm}^{2}$`,\n    `$(${4 * k2}\\\\sqrt{2}+${k2 === 1 ? '' : k2}\\\\sqrt{6})\\\\,\\\\mathrm{cm}^{2}$`\n  ];\n  const { choices, answer } = makeChoices(corr, ds);\n  const stem = `다음 그림과 같은 사다리꼴의 넓이를 고르시오.`;\n  const solution = `$\\\\dfrac{1}{2}\\\\times(${k === 1 ? '' : k}\\\\sqrt{8}+${k === 1 ? '' : k}\\\\sqrt{24})\\\\times ${k === 1 ? '' : k}\\\\sqrt{3}=(${3 * k2}\\\\sqrt{2}+${k2 === 1 ? '' : k2}\\\\sqrt{6})\\\\,\\\\mathrm{cm}^{2}$이다.`;\n  let body = `<polygon points=\"55,30 135,30 185,100 35,100\" fill=\"#e2e8f0\" stroke=\"#111\" stroke-width=\"1.5\"/>`;\n  body += PT.line(55, 30, 55, 100, { sw: 1, dash: '3,3' });\n  body += PT.text(95, 18, `${k === 1 ? '' : k}√8 cm`, { fs: 11 });\n  body += PT.text(110, 114, `${k === 1 ? '' : k}√24 cm`, { fs: 11 });\n  body += PT.text(28, 65, `${k === 1 ? '' : k}√3 cm`, { fs: 11 });\n  const figure = PT.svg(220, 130, body);\n  return { stem, choices, answer, solution, figure };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_308":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(12, 16);\n  const c = randInt(2, 4);\n                                    \n  const A = a - 5 - c;\n                                                \n  const ans = A + 4;\n  const ds = [ans - 2, ans - 1, ans + 1, ans + 2].map(v => `$${v}$`);\n  const { choices, answer } = makeChoices(`$${ans}$`, ds);\n  const stem = `$A$, $B$가 다음과 같을 때, $A+B$의 값을 고르시오. $A=\\\\sqrt{${a * a}}-\\\\sqrt{(-8)^{2}}\\\\div\\\\sqrt{\\\\dfrac{64}{25}}-(-\\\\sqrt{${c}})^{2}$, $B=-\\\\sqrt{2.25}+\\\\sqrt{0.25}+(-\\\\sqrt{15})^{2}\\\\div(\\\\sqrt{3})^{2}$`;\n  const solution = `$A=${a}-5-${c}=${A}$, $B=-1.5+0.5+5=4$이므로 $A+B=${ans}$이다.`;\n  return { stem, choices, answer, solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_309":"return (function() {\n  const _l_res = (function() {\n  const N = pick([32, 40, 48, 55]);\n  const fl = Math.floor(Math.sqrt(N - 1));\n  const M = N;\n  const m = N - fl * fl;\n  const ans = M - m;          \n  const stem = `$\\\\sqrt{${N}-x}$가 정수가 되도록 하는 자연수 $x$ 중 가장 큰 값을 $M$, 가장 작은 값을 $m$이라 할 때, $M-m$의 값을 구하시오.`;\n  const solution = `$M=${M}$($\\\\sqrt{0}=0$), $m=${m}$($\\\\sqrt{${fl * fl}}=${fl}$)이므로 $M-m=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_310":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(1, 3);\n                                                                             \n                                                                           \n  const ans = 11 * k;\n  const stem = `$\\\\dfrac{${4 * k}}{\\\\sqrt{2}}(\\\\sqrt{2}-\\\\sqrt{5})+\\\\dfrac{\\\\sqrt{${80 * k * k}}-\\\\sqrt{${50 * k * k}}}{\\\\sqrt{5}}=a+b\\\\sqrt{10}$일 때, 유리수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`;\n  const solution = `$${4 * k}-${2 * k}\\\\sqrt{10}+${4 * k}-${k === 1 ? '' : k}\\\\sqrt{10}=${8 * k}-${3 * k}\\\\sqrt{10}$이므로 $a=${8 * k}$, $b=-${3 * k}$이고 $a-b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: \"\" };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();"};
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
  const __SH = {"fc2_226":2790514071,"fc2_227":2093039760,"fc2_228":2019807839,"fc2_229":4085006119,"fc2_230":339858457,"fc2_231":2127631914,"fc2_232":3641083333,"fc2_233":3625206086,"fc2_234":4160176228,"fc2_235":876291995,"fc2_236":3990194878,"fc2_237":2919785771,"fc2_238":3564195565,"fc2_239":1575286226,"fc2_240":1578848328,"fc2_241":1380529731,"fc2_242":958065545,"fc2_243":1110412860,"fc2_244":2236087320,"fc2_245":3508647381,"fc2_246":1511863366,"fc2_247":1288017759,"fc2_248":3550267585,"fc2_249":398159638,"fc2_250":4016049674,"fc2_251":2926941214,"fc2_252":2544856694,"fc2_253":1125055060,"fc2_254":637654750,"fc2_255":4126387468,"fc2_256":939088472,"fc2_257":460788782,"fc2_258":2750907344,"fc2_259":1964164180,"fc2_260":1090741303,"fc2_261":1688632028,"fc2_262":4002813466,"fc2_263":1627406369,"fc2_264":87516461,"fc2_265":172717370,"fc2_266":3417132011,"fc2_267":3879843832,"fc2_268":2853572535,"fc2_269":3803298914,"fc2_270":1119522301,"fc2_271":2264136640,"fc2_272":4105093931,"fc2_273":1217729670,"fc2_274":565710990,"fc2_275":2196670384,"fc2_276":792261250,"fc2_277":3352645053,"fc2_278":1301361254,"fc2_279":4085207217,"fc2_280":3082320952,"fc2_281":77537513,"fc2_282":3761328244,"fc2_283":3444917920,"fc2_284":2828908718,"fc2_285":3846990996,"fc2_286":3018662109,"fc2_287":2493978601,"fc2_288":4026591856,"fc2_289":1510799839,"fc2_290":3782542410,"fc2_291":4180404992,"fc2_292":3203733357,"fc2_293":402032312,"fc2_294":2617297873,"fc2_295":1454674246,"fc2_296":2202201317,"fc2_297":1924521863,"fc2_298":2792967971,"fc2_299":1362637962,"fc2_300":3872033122,"fc2_301":2166028107,"fc2_302":2457268429,"fc2_303":1212961318,"fc2_304":2549291023,"fc2_305":3721826539,"fc2_306":2289237197,"fc2_307":943039451,"fc2_308":3669416720,"fc2_309":910004771,"fc2_310":513016652};
  REGISTER({unit:"m3_radical", types:__ids.map(id=>({id})), make(id,seed){ const key=String(id); if(!__fns[key]) throw Error('unknown class type '+key); const __callSeed=((Math.imul(seed>>>0,0x9e3779b1)^(__SH[key]>>>0))>>>0); __M.random=__rng(__callSeed); if(__H&&typeof __H.setSeed==='function')__H.setSeed(__callSeed); let raw=null; for(let attempt=0;attempt<20;attempt++){raw=__fns[key](__PT,__H,__G,seed);if(raw)break;} if(!raw) throw Error('empty class output after 20 attempts '+key); const make=()=>{const c0=raw.c??raw.choices??null,c=Array.isArray(c0)&&c0.length?c0.map(String):null;let a=raw.a??raw.answer;if(c){const s=String(a??'').trim(),ix='①②③④⑤'.indexOf(s);if(ix>=0)a=ix+1;else if(Number.isInteger(Number(a))&&Number(a)>=1&&Number(a)<=c.length)a=Number(a);else{const j=c.findIndex(x=>x.trim()===s);a=j>=0?j+1:a;}}else a=String(a??'');const f=raw.figure??raw.figure_svg??raw.svg??null;return {question:String(raw.q??raw.stem??raw.question??''),choices:c,answer:a,solution:String(raw.e??raw.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(f):f)};}; const g=__H&&typeof __H.guard==='function'?__H.guard({make:()=>make()}):null; return g?g.make(key,seed):make(); }});
}) (REGISTER);

// ==BLOCK C2-end==

;
/* PILOT_BANK */
(function(REGISTER,H){
(function(){const S={};new Function('S','globalThis','with(S){'+"(function(root) {\n  'use strict';\n\n  // ===== Seeded PRNG (Mulberry32) =====\n  let _state = 123456789;\n  function setSeed(s) {\n    _state = (Number(s) >>> 0) || 1;\n  }\n  function rand() {\n    let t = (_state += 0x6D2B79F5);\n    t = Math.imul(t ^ (t >>> 15), t | 1);\n    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);\n    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;\n  }\n  function randInt(min, max) {\n    min = Math.ceil(min); max = Math.floor(max);\n    if (max < min) { const t = min; min = max; max = t; }\n    return Math.floor(rand() * (max - min + 1)) + min;\n  }\n  function pick(arr) {\n    return arr[Math.floor(rand() * arr.length)];\n  }\n  function shuffle(arr) {\n    const a = arr.slice();\n    for (let i = a.length - 1; i > 0; i--) {\n      const j = Math.floor(rand() * (i + 1));\n      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;\n    }\n    return a;\n  }\n  function sample(arr, k) {\n    return shuffle(arr).slice(0, k);\n  }\n  function randNonZero(min, max) {\n    let v = 0;\n    for (let i = 0; i < 50; i++) {\n      v = randInt(min, max);\n      if (v !== 0) return v;\n    }\n    return 1;\n  }\n\n  // ===== Number Theory & Rational Math =====\n  function gcd(a, b) {\n    a = Math.abs(Math.trunc(a)); b = Math.abs(Math.trunc(b));\n    while (b) { const t = a % b; a = b; b = t; }\n    return a || 1;\n  }\n  function lcm(a, b) {\n    a = Math.abs(Math.trunc(a)); b = Math.abs(Math.trunc(b));\n    if (!a || !b) return 0;\n    return (a / gcd(a, b)) * b;\n  }\n  function gcdArr(arr) { return arr.reduce((acc, x) => gcd(acc, x)); }\n  function lcmArr(arr) { return arr.reduce((acc, x) => lcm(acc, x)); }\n  function isPrime(n) {\n    n = Math.trunc(n);\n    if (n < 2) return false;\n    if (n === 2 || n === 3) return true;\n    if (n % 2 === 0 || n % 3 === 0) return false;\n    for (let i = 5; i * i <= n; i += 6) {\n      if (n % i === 0 || n % (i + 2) === 0) return false;\n    }\n    return true;\n  }\n  function primeFactors(n) {\n    n = Math.abs(Math.trunc(n));\n    const map = {};\n    let d = 2;\n    while (d * d <= n) {\n      while (n % d === 0) { map[d] = (map[d] || 0) + 1; n = Math.trunc(n / d); }\n      d += (d === 2 ? 1 : 2);\n    }\n    if (n > 1) map[n] = (map[n] || 0) + 1;\n    return map; // { prime: exp }\n  }\n  function fmtPrimeFactors(map) {\n    const keys = Object.keys(map).map(Number).sort((a, b) => a - b);\n    return keys.map(p => map[p] === 1 ? `${p}` : `${p}^{${map[p]}}`).join('\\\\times ');\n  }\n  function divisorCount(n) {\n    const pf = primeFactors(n);\n    return Object.values(pf).reduce((acc, e) => acc * (e + 1), 1);\n  }\n  function divisors(n) {\n    n = Math.abs(Math.trunc(n));\n    const res = [];\n    for (let i = 1; i * i <= n; i++) {\n      if (n % i === 0) { res.push(i); if (i * i !== n) res.push(n / i); }\n    }\n    return res.sort((a, b) => a - b);\n  }\n\n  // Rational fraction helpers: { n, d } with d > 0\n  function frac(n, d = 1) {\n    if (d === 0) throw new Error('Zero denominator');\n    if (d < 0) { n = -n; d = -d; }\n    if (n === 0) return { n: 0, d: 1 };\n    const g = gcd(n, d);\n    return { n: n / g, d: d / g };\n  }\n  function fAdd(a, b) { return frac(a.n * b.d + b.n * a.d, a.d * b.d); }\n  function fSub(a, b) { return frac(a.n * b.d - b.n * a.d, a.d * b.d); }\n  function fMul(a, b) { return frac(a.n * b.n, a.d * b.d); }\n  function fDiv(a, b) { return frac(a.n * b.d, a.d * b.n); }\n  function fNeg(a) { return { n: -a.n, d: a.d }; }\n  function fAbs(a) { return { n: Math.abs(a.n), d: a.d }; }\n  function fInv(a) { return frac(a.d, a.n); }\n  function fEq(a, b) { return a.n === b.n && a.d === b.d; }\n  function fCmp(a, b) { return a.n * b.d - b.n * a.d; }\n  function fmtFrac(f, forceSign = false) {\n    const r = frac(f.n, f.d);\n    const sign = r.n < 0 ? '-' : (forceSign && r.n > 0 ? '+' : '');\n    const an = Math.abs(r.n);\n    if (r.d === 1) return `${sign}${an}`;\n    return `${sign}\\\\dfrac{${an}}{${r.d}}`;\n  }\n  function fmtSignedNum(x) {\n    return x > 0 ? `+${x}` : `${x}`;\n  }\n  function fmtParenNum(x) {\n    return x < 0 ? `(${x})` : `(+${x})`;\n  }\n  function fmtParenFrac(f, showPlus = true) {\n    const r = frac(f.n, f.d);\n    if (r.n < 0) return `(${fmtFrac(r, false)})`;\n    return `(${showPlus ? '+' : ''}${fmtFrac(r, false)})`;\n  }\n  function fmtLinear(a, b, v = 'x') {\n    let s = '';\n    if (a !== 0) {\n      if (a === 1) s += v;\n      else if (a === -1) s += `-${v}`;\n      else s += `${a}${v}`;\n    }\n    if (b !== 0) {\n      if (s === '') s += `${b}`;\n      else s += (b > 0 ? `+${b}` : `${b}`);\n    }\n    return s || '0';\n  }\n  function fmtFracLinear(fa, fb, v = 'x') {\n    const a = frac(fa.n, fa.d), b = frac(fb.n, fb.d);\n    let s = '';\n    if (a.n !== 0) {\n      if (a.n === 1 && a.d === 1) s += v;\n      else if (a.n === -1 && a.d === 1) s += `-${v}`;\n      else s += `${fmtFrac(a)}${v}`;\n    }\n    if (b.n !== 0) {\n      if (s === '') s += fmtFrac(b);\n      else s += (b.n > 0 ? `+${fmtFrac(b)}` : fmtFrac(b));\n    }\n    return s || '0';\n  }\n\n  // ===== Korean Postposition (조사) =====\n  function hasBatchim(str) {\n    const s = String(str).replace(/[\\s\\$\\\\\\{\\}\\(\\)\\[\\]\\.,]/g, '');\n    const ch = s[s.length - 1];\n    if (!ch) return false;\n    const code = ch.charCodeAt(0);\n    if (code >= 0xAC00 && code <= 0xD7A3) return (code - 0xAC00) % 28 !== 0;\n    if ('013678'.includes(ch)) return true; // 영,일,삼,육,칠,팔\n    if ('2459'.includes(ch)) return false; // 이,사,오,구\n    if ('lmnrLMNR'.includes(ch)) return true;\n    return false;\n  }\n  function josa(word, pair) {\n    const [withB, withoutB] = pair.split('/');\n    return hasBatchim(word) ? withB : withoutB;\n  }\n\n  // ===== 5-Choice Auto-Gradable Builder =====\n  function mcEquivalent(a, b) {\n    const parse = (s) => {\n      let t = String(s).replace(/\\$/g, '').replace(/\\\\(?:left|right|,|;|!|quad)/g, '').replace(/\\\\cdot/g, '*').replace(/\\\\times/g, '*').replace(/\\\\pm/g, 'PM');\n      for (let n = 0; n < 8; n++) { const u = t.replace(/\\\\(?:dfrac|frac)\\{([^{}]+)\\}\\{([^{}]+)\\}/g, '(($1)/($2))'); if (u === t) break; t = u; }\n      for (let n = 0; n < 8; n++) { const u = t.replace(/\\\\sqrt\\{([^{}]+)\\}/g, 'Math.sqrt($1)'); if (u === t) break; t = u; }\n      t = t.replace(/\\^\\{([^{}]+)\\}/g, '**($1)').replace(/\\^([0-9]+)/g, '**$1').replace(/[{}]/g, '').replace(/\\s+/g, '');\n      t = t.replace(/(\\d|[xyab])(?=[xyab(])/g, '$1*').replace(/\\)(?=[xyab\\d(])/g, ')*').replace(/([xyab])(?=\\d)/g, '$1*');\n      const pm = t.includes('PM'), expr = t.replace(/PM/g, '');\n      if (!/^[0-9xyab()+*/.\\-]+$/i.test(expr)) return null;\n      try { const f = new Function('x','y','a','b','Math','return (' + expr + ')'); const vals = [[2,3,5,7],[-2,3,7,5],[5,-3,2,11],[3,7,-2,5]]; return {pm, vals: vals.map(v => [f(...v,Math), pm ? f(...v,Math) : null])}; } catch { return null; }\n    };\n    const x = parse(a), y = parse(b);\n    if (!x || !y || x.pm !== y.pm) return String(a).trim() === String(b).trim();\n    return x.vals.every((v,i) => Math.abs(v[0]-y.vals[i][0]) < 1e-8*Math.max(1,Math.abs(v[0])) && (!x.pm || Math.abs(v[1]-y.vals[i][1]) < 1e-8*Math.max(1,Math.abs(v[1]))));\n  }\n  function mcEquivalent(a, b) {\n    const parse = (s) => {\n      let t = String(s).replace(/\\$/g, '').replace(/\\\\(?:left|right|,|;|!|quad)/g, '').replace(/\\\\cdot/g, '*').replace(/\\\\times/g, '*').replace(/\\\\pm/g, 'PM');\n      for (let n = 0; n < 12; n++) { const u = t.replace(/\\\\(?:dfrac|frac)\\{([^{}]+)\\}\\{([^{}]+)\\}/g, '(($1)/($2))').replace(/\\\\sqrt\\{([^{}]+)\\}/g, 'S($1)'); if (u === t) break; t = u; }\n      t = t.replace(/\\^\\{([^{}]+)\\}/g, '**($1)').replace(/\\^([0-9]+)/g, '**$1').replace(/[{}]/g, '').replace(/\\s+/g, '');\n      t = t.replace(/(\\d|[xyab])(?=[xyabS(])/g, '$1*').replace(/\\)(?=[xyabS\\d(])/g, ')*').replace(/([xyabS])(?=\\d)/g, '$1*');\n      const pm = t.includes('PM'), expr = t.replace(/PM/g, '');\n      if (!/^[0-9xyabS()+*/.\\-]+$/i.test(expr)) return null;\n      try { const f = new Function('x','y','a','b','S','return (' + expr + ')'); const vals = [[2,3,5,7],[-2,3,7,5],[5,-3,2,11],[3,7,-2,5]]; return {pm, vals: vals.map(v => [f(...v,Math.sqrt), pm ? f(...v,Math.sqrt) : null])}; } catch { return null; }\n    };\n    const x = parse(a), y = parse(b);\n    if (!x || !y || x.pm !== y.pm) return String(a).trim() === String(b).trim();\n    return x.vals.every((v,i) => Math.abs(v[0]-y.vals[i][0]) < 1e-8*Math.max(1,Math.abs(v[0])) && (!x.pm || Math.abs(v[1]-y.vals[i][1]) < 1e-8*Math.max(1,Math.abs(v[1]))));\n  }\n  function buildMC(correctStr, distractors) {\n    const correct = String(correctStr).trim();\n    const pool = [correct];\n    for (const d of distractors) {\n      const s = String(d).trim();\n      if (s && !pool.some(x => mcEquivalent(s, x))) pool.push(s);\n      if (pool.length === 5) break;\n    }\n    const perturb = (s, step) => {\n      const matches = [...s.matchAll(/-?\\d+(?:\\.\\d+)?/g)];\n      for (let i = matches.length - 1; i >= 0; i--) {\n        const m = matches[i]; if (s[m.index - 1] === '^') continue;\n        const n = Number(m[0]) + step; if (!Number.isFinite(n)) continue;\n        const candidate = s.slice(0, m.index) + String(n) + s.slice(m.index + m[0].length);\n        if (!pool.some(x => mcEquivalent(candidate, x))) return candidate;\n      }\n      return null;\n    };\n    for (const d of distractors) { if (pool.length >= 5) break; const s=String(d).trim(); for (const step of [1,-1,2,-2,3,-3]) { const candidate=perturb(s,step); if(candidate&&!pool.some(x=>mcEquivalent(candidate,x))){pool.push(candidate);break;} } }\n    if (pool.length < 5) throw new Error('buildMC needs five distinct choices');\n    const choices = shuffle(pool);\n    const ansIdx = choices.indexOf(correct) + 1;\n    return { choices, answer: String(ansIdx) };\n  }\n\n  function makeIntChoices5(correct, customDistractors = [], wrapMath = true) {\n    const c = Math.trunc(correct);\n    const cand = [...customDistractors];\n    const deltas = [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 10, -10];\n    for (const d of shuffle(deltas)) cand.push(c + d);\n    const fmt = x => wrapMath ? `$${x}$` : `${x}`;\n    const cStr = fmt(c);\n    const dStrs = [];\n    const seen = new Set([cStr]);\n    for (const x of cand) {\n      const s = fmt(Math.trunc(x));\n      if (!seen.has(s)) { seen.add(s); dStrs.push(s); if (dStrs.length >= 4) break; }\n    }\n    return buildMC(cStr, dStrs);\n  }\n\n  function makeFracChoices5(correctFrac, customDistractors = []) {\n    const c = frac(correctFrac.n, correctFrac.d);\n    const cStr = `$${fmtFrac(c)}$`;\n    const seen = new Set([cStr]);\n    const dStrs = [];\n    const tryAdd = f => {\n      if (!f || f.d === 0) return;\n      const r = frac(f.n, f.d);\n      const s = `$${fmtFrac(r)}$`;\n      if (!seen.has(s)) { seen.add(s); dStrs.push(s); }\n    };\n    for (const d of customDistractors) tryAdd(d);\n    tryAdd(fNeg(c));\n    if (c.n !== 0) tryAdd(fInv(c));\n    tryAdd(frac(c.n + 1, c.d));\n    tryAdd(frac(c.n - 1, c.d));\n    tryAdd(frac(c.n + 2, c.d));\n    tryAdd(frac(c.n, c.d + 1));\n    tryAdd(frac(c.n - 2, c.d));\n    tryAdd(frac(c.n + 3, c.d));\n    return buildMC(cStr, dStrs);\n  }\n\n  root.H = {\n    setSeed, rand, randInt, pick, shuffle, sample, randNonZero,\n    gcd, lcm, gcdArr, lcmArr, isPrime, primeFactors, fmtPrimeFactors, divisorCount, divisors,\n    frac, fAdd, fSub, fMul, fDiv, fNeg, fAbs, fInv, fEq, fCmp,\n    fmtFrac, fmtSignedNum, fmtParenNum, fmtParenFrac, fmtLinear, fmtFracLinear,\n    hasBatchim, josa, buildMC, makeIntChoices5, makeFracChoices5\n  };\n  if (!root.PT) root.PT = {};\n})(typeof globalThis !== 'undefined' ? globalThis : window);\n\n\n// ===== Unit 91-02-01 Shared Family Engines =====\n// Shared exact radical arithmetic utilities\nglobalThis._RAD = {\n  splitSqrt(n) {\n    let x = Math.abs(Math.trunc(n));\n    if (x === 0) return { out: 0, rad: 1 };\n    let out = 1;\n    let d = 2;\n    while (d * d <= x) {\n      while (x % (d * d) === 0) {\n        out *= d;\n        x = Math.trunc(x / (d * d));\n      }\n      d += (d === 2 ? 1 : 2);\n    }\n    return { out, rad: x };\n  },\n  term(H, n, d = 1, r = 1) {\n    if (d === 0) throw new Error('Zero denominator in radical term');\n    if (d < 0) { n = -n; d = -d; }\n    if (n === 0 || r === 0) return { n: 0, d: 1, r: 1 };\n    const sp = _RAD.splitSqrt(r);\n    const num = n * sp.out;\n    const g = H.gcd(num, d);\n    return { n: Math.trunc(num / g), d: Math.trunc(d / g), r: sp.rad };\n  },\n  mul(H, a, b) {\n    const g = H.gcd(a.r, b.r);\n    return _RAD.term(H, a.n * b.n * g, a.d * b.d, Math.trunc(a.r / g) * Math.trunc(b.r / g));\n  },\n  div(H, a, b) {\n    if (b.n === 0) throw new Error('Division by zero radical');\n    const g = H.gcd(a.r, b.r);\n    return _RAD.term(H, a.n * b.d * g, a.d * b.n * b.r, Math.trunc(a.r / g) * Math.trunc(b.r / g));\n  },\n  fmt(t, style = 'frac') {\n    if (t.n === 0) return '0';\n    const sign = t.n < 0 ? '-' : '';\n    const an = Math.abs(t.n);\n    if (t.r === 1) {\n      if (t.d === 1) return `${sign}${an}`;\n      return `${sign}\\\\dfrac{${an}}{${t.d}}`;\n    }\n    if (t.d === 1) {\n      return `${sign}${an === 1 ? '' : an}\\\\sqrt{${t.r}}`;\n    }\n    if (style === 'coef') {\n      return `${sign}\\\\dfrac{${an}}{${t.d}}\\\\sqrt{${t.r}}`;\n    }\n    return `${sign}\\\\dfrac{${an === 1 ? '' : an}\\\\sqrt{${t.r}}}{${t.d}}`;\n  },\n  fmtRaw(coef, rad, parenIfNeg = false) {\n    const neg = coef < 0;\n    const ac = Math.abs(coef);\n    let s;\n    if (rad === 1) s = `${neg ? '-' : ''}${ac}`;\n    else s = `${neg ? '-' : ''}${ac === 1 ? '' : ac}\\\\sqrt{${rad}}`;\n    return (neg && parenIfNeg) ? `(${s})` : s;\n  },\n  fmtRawFracRad(coef, num, den, parenIfNeg = false) {\n    const neg = coef < 0;\n    const ac = Math.abs(coef);\n    const s = `${neg ? '-' : ''}${ac === 1 ? '' : ac}\\\\sqrt{\\\\dfrac{${num}}{${den}}}`;\n    return (neg && parenIfNeg) ? `(${s})` : s;\n  },\n  makeChoices5(H, corrTerm, customStrs = [], style = 'frac') {\n    const cStr = `$${_RAD.fmt(corrTerm, style)}$`;\n    const seen = new Set([cStr]);\n    const dists = [];\n    const addStr = s => {\n      const k = String(s).trim();\n      if (k && !seen.has(k)) { seen.add(k); dists.push(k); }\n    };\n    for (const s of customStrs) addStr(s);\n    const { n, d, r } = corrTerm;\n    const an = Math.abs(n);\n    const sgn = n < 0 ? -1 : 1;\n    addStr(`$${_RAD.fmt({ n: -n, d, r }, style)}$`);\n    if (r > 1) {\n      addStr(`$${_RAD.fmt(_RAD.term(H, sgn * an * r, d, 1), style)}$`);\n      addStr(`$${_RAD.fmt(_RAD.term(H, sgn * an, d * r, r), style)}$`);\n      addStr(`$${_RAD.fmt(_RAD.term(H, sgn * (an + 1), d, r), style)}$`);\n      addStr(`$${_RAD.fmt(_RAD.term(H, sgn * an, d + 1, r), style)}$`);\n      addStr(`$${_RAD.fmt(_RAD.term(H, sgn * (an + 2), d, r), style)}$`);\n      addStr(`$${_RAD.fmt(_RAD.term(H, sgn * an, d, r + 1), style)}$`);\n      addStr(`$${_RAD.fmt(_RAD.term(H, sgn * an, d, r + 2), style)}$`);\n    } else {\n      addStr(`$${_RAD.fmt(_RAD.term(H, sgn * (an + 1), d, 1), style)}$`);\n      addStr(`$${_RAD.fmt(_RAD.term(H, sgn * Math.max(1, an - 1), d, 1), style)}$`);\n      addStr(`$${_RAD.fmt(_RAD.term(H, sgn * (an + 2), d, 1), style)}$`);\n      addStr(`$${_RAD.fmt(_RAD.term(H, sgn * an, d + 1, 1), style)}$`);\n      addStr(`$${_RAD.fmt(_RAD.term(H, sgn * an, d, 2), style)}$`);\n    }\n    let k = 1;\n    while (dists.length < 4 && k < 30) {\n      addStr(`$${_RAD.fmt(_RAD.term(H, sgn * (an + k), d, r > 1 ? r : 2), style)}$`);\n      k++;\n    }\n    return H.buildMC(cStr, dists);\n  }\n};\n\nglobalThis.F = {\n  // 1. 근호 안의 수가 가장 작은 자연수가 되도록 간단히 하기 (a\\sqrt{b} 꼴)\n  simplifyRad(PT, H, v) {\n    const band = v.band || 'small';\n    const signed = !!v.signed;\n    const outerCoef = !!v.outerCoef;\n    const sqFrees = band === 'small' ? [2, 3, 5, 6, 7]\n      : band === 'med' ? [2, 3, 5, 6, 7, 10, 11, 13]\n      : [2, 3, 5, 6, 7, 10, 11];\n    const kMin = band === 'small' ? 2 : band === 'med' ? 4 : 6;\n    const kMax = band === 'small' ? 6 : band === 'med' ? 9 : 12;\n    const k = H.randInt(kMin, kMax);\n    const r = H.pick(sqFrees);\n    const N = k * k * r;\n    const c = outerCoef ? H.randInt(2, 4) : 1;\n    const sgn = signed ? -1 : 1;\n    const exprStr = `${sgn < 0 ? '-' : ''}${c === 1 ? '' : c}\\\\sqrt{${N}}`;\n    const corr = _RAD.term(H, sgn * c * k, 1, r);\n    const outAbs = c * k;\n    const signStr = sgn < 0 ? '-' : '';\n    const custom = [\n      `$${signStr}${outAbs * k}\\\\sqrt{${r}}$`,\n      `$${signStr}${outAbs}\\\\sqrt{${k * r}}$`,\n      `$${sgn < 0 ? '' : '-'}${outAbs}\\\\sqrt{${r}}$`,\n      `$${signStr}${r}\\\\sqrt{${outAbs}}$`,\n      `$${signStr}\\\\sqrt{${outAbs}}$`\n    ];\n    const mc = _RAD.makeChoices5(H, corr, custom);\n    const skins = [\n      `다음 수를 근호 안의 수가 가장 작은 자연수가 되도록 간단히 한 것을 고르시오.\\n$${exprStr}$`,\n      `$${exprStr}$을 근호 안의 수가 가장 작은 자연수가 되도록 간단히 한 것은?`\n    ];\n    const stem = skins[(v.skin || 0) % skins.length];\n    const solStep = outerCoef\n      ? `$${exprStr}=${signStr}${c}\\\\times\\\\sqrt{${k}^2\\\\times ${r}}=${signStr}${c}\\\\times ${k}\\\\sqrt{${r}}=${_RAD.fmt(corr)}$`\n      : `$${exprStr}=${signStr}\\\\sqrt{${k}^2\\\\times ${r}}=${_RAD.fmt(corr)}$`;\n    return { stem, choices: mc.choices, answer: mc.answer, solution: solStep };\n  },\n\n  // 2. 소수/분수 근호를 분모에 근호가 없도록 간단히 하기\n  simplifyDecFracRad(PT, H, v) {\n    const mode = v.mode || 'fracNonSq';\n    const signed = !!v.signed;\n    const sgn = signed ? -1 : 1;\n    const signStr = sgn < 0 ? '-' : '';\n    let exprStr, corr, solDetail, custom = [];\n\n    if (mode === 'dec2') {\n      const cands = [2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 23, 24, 26, 27, 28, 29, 30, 32, 35, 45, 50];\n      const m = H.pick(cands);\n      const decStr = `0.${String(m).padStart(2, '0')}`;\n      exprStr = `${signStr}\\\\sqrt{${decStr}}`;\n      corr = _RAD.div(H, _RAD.term(H, sgn, 1, m), _RAD.term(H, 10, 1, 1));\n      const fRed = H.frac(m, 100);\n      custom = [\n        `$${signStr}${H.fmtFrac(fRed)}$`,\n        `$${signStr}${H.fmtFrac(H.frac(100, m))}$`,\n        `$${signStr}\\\\dfrac{1}{100}\\\\sqrt{${m}}$`,\n        `$${signStr}\\\\dfrac{${corr.n < 0 ? -corr.n : corr.n}}{${corr.d * 10}}\\\\sqrt{${corr.r}}$`,\n        `$${sgn < 0 ? '' : '-'}${_RAD.fmt(_RAD.term(H, Math.abs(corr.n), corr.d, corr.r), 'coef')}$`\n      ];\n      solDetail = `$${exprStr}=${signStr}\\\\sqrt{\\\\dfrac{${m}}{100}}=${_RAD.fmt(corr, 'coef')}$`;\n    } else if (mode === 'dec4') {\n      const cands = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 17, 19, 21, 23, 26, 29, 31];\n      const m = H.pick(cands);\n      const decStr = `0.${String(m).padStart(4, '0')}`;\n      exprStr = `${signStr}\\\\sqrt{${decStr}}`;\n      corr = _RAD.term(H, sgn, 100, m);\n      custom = [\n        `$${signStr}\\\\dfrac{1}{10}\\\\sqrt{${m}}$`,\n        `$${signStr}\\\\dfrac{1}{1000}\\\\sqrt{${m}}$`,\n        `$${signStr}\\\\dfrac{${m}}{10000}$`,\n        `$${signStr}\\\\dfrac{${m}}{100}\\\\sqrt{${m}}$`\n      ];\n      solDetail = `$${exprStr}=${signStr}\\\\sqrt{\\\\dfrac{${m}}{10000}}=${_RAD.fmt(corr, 'coef')}$`;\n    } else if (mode === 'decMix') {\n      const intP = H.randInt(1, 8);\n      const fracP = H.pick([11, 13, 17, 19, 23, 29, 31, 37, 39, 41, 43, 47, 49, 51, 53, 57, 59, 61, 67, 71, 73, 79, 83]);\n      const N = intP * 100 + fracP;\n      const decStr = `${intP}.${fracP}`;\n      exprStr = `${signStr}\\\\sqrt{${decStr}}`;\n      corr = _RAD.term(H, sgn, 10, N);\n      custom = [\n        `$${signStr}\\\\dfrac{1}{100}\\\\sqrt{${N}}$`,\n        `$${signStr}\\\\dfrac{${N}}{100}$`,\n        `$${signStr}\\\\dfrac{100}{${N}}$`,\n        `$${signStr}\\\\dfrac{${intP}}{10}\\\\sqrt{${fracP}}$`\n      ];\n      solDetail = `$${exprStr}=${signStr}\\\\sqrt{\\\\dfrac{${N}}{100}}=${_RAD.fmt(corr, 'coef')}$`;\n    } else if (mode === 'fracSq') {\n      const q = H.pick([2, 3, 4, 5, 6, 7, 8, 9]);\n      const den = q * q;\n      let num = 2;\n      for (let t = 0; t < 50; t++) {\n        num = H.randInt(2, Math.min(den - 1, 35));\n        if (H.gcd(num, den) === 1 && _RAD.splitSqrt(num).rad > 1) break;\n      }\n      exprStr = `${signStr}\\\\sqrt{\\\\dfrac{${num}}{${den}}}`;\n      corr = _RAD.term(H, sgn, q, num);\n      custom = [\n        `$${signStr}\\\\dfrac{${num}}{${den}}$`,\n        `$${signStr}\\\\dfrac{1}{${den}}\\\\sqrt{${num}}$`,\n        `$${signStr}\\\\dfrac{${den}}{${num}}$`,\n        `$${signStr}\\\\dfrac{${num}}{${q}}\\\\sqrt{${num}}$`\n      ];\n      solDetail = `$${exprStr}=${signStr}\\\\dfrac{\\\\sqrt{${num}}}{${q}}=${_RAD.fmt(corr, 'coef')}$`;\n    } else {\n      const dens = [3, 5, 6, 7, 8, 10, 12, 18, 20, 24, 27, 32, 45, 50, 72, 200];\n      let num = 1, den = 5;\n      for (let t = 0; t < 80; t++) {\n        den = H.pick(dens);\n        num = H.randInt(1, Math.min(den - 1, 19));\n        if (H.gcd(num, den) === 1 && _RAD.splitSqrt(num * den).rad > 1) break;\n      }\n      exprStr = `${signStr}\\\\sqrt{\\\\dfrac{${num}}{${den}}}`;\n      corr = _RAD.div(H, _RAD.term(H, sgn, 1, num), _RAD.term(H, 1, 1, den));\n      custom = [\n        `$${signStr}\\\\dfrac{${num}}{${den}}$`,\n        `$${signStr}\\\\dfrac{${den}}{${num}}$`,\n        `$${signStr}\\\\dfrac{1}{${den}}\\\\sqrt{${num}}$`,\n        `$${signStr}\\\\dfrac{${num}}{${den}}\\\\sqrt{${den}}$`\n      ];\n      solDetail = `$${exprStr}=${signStr}\\\\dfrac{\\\\sqrt{${num}}}{\\\\sqrt{${den}}}=${signStr}\\\\dfrac{\\\\sqrt{${num * den}}}{${den}}=${_RAD.fmt(corr, 'coef')}$`;\n    }\n\n    const mc = _RAD.makeChoices5(H, corr, custom, 'coef');\n    const stem = `다음 수를 분모에 근호가 없도록 간단히 한 것을 고르시오.\\n$${exprStr}$`;\n    return { stem, choices: mc.choices, answer: mc.answer, solution: solDetail };\n  },\n\n  // 3. 근호 밖의 정수를 근호 안으로 넣기 (\\pm a\\sqrt{b} -> \\pm\\sqrt{a^2 b})\n  intoRadInt(PT, H, v) {\n    const band = v.band || 'small';\n    const signed = !!v.signed;\n    const a = band === 'small' ? H.randInt(2, 7) : H.randInt(6, 13);\n    const b = H.pick([2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 17, 19, 21]);\n    const sgn = signed ? -1 : 1;\n    const signStr = sgn < 0 ? '-' : '';\n    const N = a * a * b;\n    const exprStr = `${signStr}${a}\\\\sqrt{${b}}`;\n    const corrStr = `$${signStr}\\\\sqrt{${N}}$`;\n    const dists = [\n      `$${signStr}\\\\sqrt{${a * b}}$`,\n      `$${signStr}\\\\sqrt{${a * a + b}}$`,\n      `$${sgn < 0 ? '' : '-'}\\\\sqrt{${N}}$`,\n      `$${signStr}\\\\sqrt{${a * b * b}}$`,\n      `$${signStr}\\\\sqrt{${a + b}}$`,\n      `$${signStr}\\\\sqrt{${N + a}}$`\n    ];\n    const mc = H.buildMC(corrStr, dists);\n    const stem = `근호 밖의 수를 근호 안으로 넣은 결과를 고르시오.\\n$${exprStr}$`;\n    const solution = `$${exprStr}=${signStr}\\\\sqrt{${a}^2\\\\times ${b}}=${signStr}\\\\sqrt{${N}}$`;\n    return { stem, choices: mc.choices, answer: mc.answer, solution };\n  },\n\n  // 4. 근호 밖의 분수를 근호 안으로 넣기 (\\pm (p/q)\\sqrt{b} -> \\pm\\sqrt{p^2 b / q^2})\n  intoRadFrac(PT, H, v) {\n    const unitNum = v.unitNum !== false;\n    const signed = !!v.signed;\n    const reducible = !!v.reducible;\n    const sgn = signed ? -1 : 1;\n    const signStr = sgn < 0 ? '-' : '';\n\n    let p = 1, q = 3, b = 6, f = null;\n    for (let t = 0; t < 100; t++) {\n      q = H.randInt(2, 10);\n      p = unitNum ? 1 : H.randInt(2, Math.min(q - 1, 5));\n      if (H.gcd(p, q) !== 1) continue;\n      const bPool = [2, 3, 5, 6, 7, 8, 10, 11, 13, 14, 15, 17, 19, 21, 22, 23, 26];\n      b = H.pick(bPool);\n      const g = H.gcd(b, q * q);\n      if (reducible && g === 1) continue;\n      if (!reducible && g > 1) continue;\n      const cand = H.frac(p * p * b, q * q);\n      if (cand.d === 1) continue;\n      f = cand;\n      break;\n    }\n    if (!f) { p = 1; q = 3; b = 6; f = H.frac(2, 3); }\n\n    const exprStr = `${signStr}\\\\dfrac{${p}}{${q}}\\\\sqrt{${b}}`;\n    const corrStr = `$${signStr}\\\\sqrt{\\\\dfrac{${f.n}}{${f.d}}}$`;\n    const fNoSq = H.frac(p * b, q);\n    const dists = [\n      `$${signStr}\\\\sqrt{${fNoSq.d === 1 ? fNoSq.n : `\\\\dfrac{${fNoSq.n}}{${fNoSq.d}}`}}$`,\n      `$${signStr}\\\\sqrt{\\\\dfrac{${f.d}}{${f.n}}}$`,\n      `$${sgn < 0 ? '' : '-'}\\\\sqrt{\\\\dfrac{${f.n}}{${f.d}}}$`,\n      `$${signStr}\\\\sqrt{\\\\dfrac{${p * p + b}}{${q * q}}}$`,\n      `$${signStr}\\\\sqrt{\\\\dfrac{${f.n + 1}}{${f.d}}}$`,\n      `$${signStr}\\\\sqrt{\\\\dfrac{${f.n}}{${f.d + 1}}}$`\n    ];\n    const mc = H.buildMC(corrStr, dists);\n    const stem = `근호 밖의 수를 근호 안으로 넣은 결과를 고르시오.\\n$${exprStr}$`;\n    const solution = `$${exprStr}=${signStr}\\\\sqrt{\\\\left(\\\\dfrac{${p}}{${q}}\\\\right)^2\\\\times ${b}}=${signStr}\\\\sqrt{\\\\dfrac{${p * p * b}}{${q * q}}}=${signStr}\\\\sqrt{\\\\dfrac{${f.n}}{${f.d}}}$`;\n    return { stem, choices: mc.choices, answer: mc.answer, solution };\n  },\n\n  // 5. 제곱근의 곱셈 (객관식 + 단답 3문항)\n  mulRad(PT, H, v) {\n    const mode = v.mode || 'basic';\n    let exprStr, corr, sol;\n\n    if (mode === 'shortDec') {\n      const pairs = [[2, 5, 1], [5, 2, 1], [2, 20, 2], [4, 10, 2], [5, 8, 2], [8, 5, 2], [2, 45, 3], [5, 18, 3], [3, 30, 3], [4, 40, 4], [2, 80, 4]];\n      const [a10, b, root] = H.pick(pairs);\n      const c1 = H.randInt(2, 6), c2 = H.randInt(2, 6);\n      const ans = c1 * c2 * root;\n      exprStr = `${c1}\\\\sqrt{0.${a10}}\\\\times ${c2}\\\\sqrt{${b}}`;\n      sol = `$${exprStr}=${c1 * c2}\\\\sqrt{0.${a10}\\\\times ${b}}=${c1 * c2}\\\\sqrt{${root * root}}=${ans}$`;\n      return { stem: `다음 식의 값을 구하시오.\\n$${exprStr}$`, choices: [], answer: String(ans), solution: sol };\n    }\n    if (mode === 'shortCoef') {\n      const r = H.pick([2, 3, 5, 6, 7]);\n      const k1 = H.randInt(1, 3), k2 = H.randInt(2, 4);\n      const a = k1 * k1 * r, b = k2 * k2 * r;\n      const c1 = H.randInt(2, 6), c2 = H.randInt(2, 5);\n      const ans = c1 * c2 * k1 * k2 * r;\n      exprStr = `${c1}\\\\sqrt{${a}}\\\\times ${c2}\\\\sqrt{${b}}`;\n      sol = `$${exprStr}=${c1 * c2}\\\\sqrt{${a * b}}=${c1 * c2}\\\\times ${k1 * k2 * r}=${ans}$`;\n      return { stem: `다음 식의 값을 구하시오.\\n$${exprStr}$`, choices: [], answer: String(ans), solution: sol };\n    }\n    if (mode === 'shortFrac') {\n      const q = H.pick([2, 3, 5, 7]);\n      const p = H.pick([2, 3, 5, 7].filter(x => x !== q));\n      const m = H.randInt(1, 3);\n      const a = m * m * p * q;\n      const c1 = H.randInt(2, 6), c2 = H.randInt(2, 5);\n      const ans = c1 * c2 * m * p;\n      exprStr = `${c1}\\\\sqrt{${a}}\\\\times ${c2}\\\\sqrt{\\\\dfrac{${p}}{${q}}}`;\n      sol = `$${exprStr}=${c1 * c2}\\\\sqrt{${a}\\\\times\\\\dfrac{${p}}{${q}}}=${c1 * c2}\\\\sqrt{${m * m * p * p}}=${ans}$`;\n      return { stem: `다음 식의 값을 구하시오.\\n$${exprStr}$`, choices: [], answer: String(ans), solution: sol };\n    }\n\n    if (mode === 'basic' || mode === 'basicSq') {\n      let a, b;\n      if (mode === 'basicSq') {\n        const k = H.randInt(2, 5);\n        a = k * k;\n        b = H.pick([2, 3, 5, 6, 7, 10, 11, 13]);\n      } else {\n        const pool = [2, 3, 5, 6, 7, 8, 10, 11, 12, 14, 15, 18, 20, 21];\n        a = H.pick(pool);\n        b = H.pick(pool.filter(x => x !== a));\n      }\n      const t1 = _RAD.term(H, 1, 1, a), t2 = _RAD.term(H, 1, 1, b);\n      corr = _RAD.mul(H, t1, t2);\n      exprStr = `\\\\sqrt{${a}}\\\\times\\\\sqrt{${b}}`;\n      sol = `$${exprStr}=\\\\sqrt{${a * b}}=${_RAD.fmt(corr)}$`;\n    } else if (mode === 'coef' || mode === 'coefNeg') {\n      const negType = mode === 'coefNeg' ? H.pick(['left', 'right', 'both']) : 'none';\n      const s1 = (negType === 'left' || negType === 'both') ? -1 : 1;\n      const s2 = (negType === 'right' || negType === 'both') ? -1 : 1;\n      const c1 = s1 * H.randInt(1, 7);\n      const c2 = s2 * H.randInt(1, 7);\n      const pool = [2, 3, 5, 6, 7, 8, 10, 12, 14, 15, 18, 20, 24, 32];\n      const a = H.pick(pool);\n      const b = H.pick(pool.filter(x => x !== a));\n      const t1 = _RAD.term(H, c1, 1, a), t2 = _RAD.term(H, c2, 1, b);\n      corr = _RAD.mul(H, t1, t2);\n      exprStr = `${_RAD.fmtRaw(c1, a, negType === 'both')}\\\\times ${_RAD.fmtRaw(c2, b, s2 < 0)}`;\n      sol = `$${exprStr}=${c1 * c2}\\\\sqrt{${a * b}}=${_RAD.fmt(corr)}$`;\n    } else if (mode === 'frac' || mode === 'fracCoef') {\n      const useCoef = mode === 'fracCoef';\n      const c1 = useCoef ? (H.randInt(0, 4) === 0 ? -1 : 1) * H.randInt(2, 6) : (H.randInt(0, 5) === 0 ? -1 : 1);\n      const c2 = useCoef ? H.randInt(1, 5) : 1;\n      const sub = H.randInt(0, 1);\n      if (sub === 0) {\n        let d1 = H.pick([2, 3, 4, 5, 6, 7, 8, 9]);\n        let n1 = H.randInt(2, 18);\n        let d2 = H.pick([2, 3, 4, 5, 6, 7, 10, 14, 15]);\n        let n2 = H.randInt(2, 20);\n        const f1 = H.frac(n1, d1), f2 = H.frac(n2, d2);\n        n1 = f1.n; d1 = f1.d === 1 ? 5 : f1.d;\n        n2 = f2.n; d2 = f2.d === 1 ? 4 : f2.d;\n        const t1 = _RAD.div(H, _RAD.term(H, c1, 1, n1), _RAD.term(H, 1, 1, d1));\n        const t2 = _RAD.div(H, _RAD.term(H, c2, 1, n2), _RAD.term(H, 1, 1, d2));\n        corr = _RAD.mul(H, t1, t2);\n        exprStr = `${_RAD.fmtRawFracRad(c1, n1, d1)}\\\\times ${_RAD.fmtRawFracRad(c2, n2, d2)}`;\n        sol = `$${exprStr}=${c1 * c2 === 1 ? '' : (c1 * c2 === -1 ? '-' : c1 * c2)}\\\\sqrt{\\\\dfrac{${n1}}{${d1}}\\\\times\\\\dfrac{${n2}}{${d2}}}=${_RAD.fmt(corr)}$`;\n      } else {\n        const a = H.pick([3, 4, 6, 8, 9, 10, 11, 12, 15, 16, 18, 21]);\n        const d2raw = H.pick([2, 3, 4, 5, 6, 7]);\n        const n2raw = H.randInt(2, 15);\n        const f2 = H.frac(n2raw, d2raw);\n        const n2 = f2.n, d2 = f2.d === 1 ? 5 : f2.d;\n        const t1 = _RAD.term(H, c1, 1, a);\n        const t2 = _RAD.div(H, _RAD.term(H, c2, 1, n2), _RAD.term(H, 1, 1, d2));\n        corr = _RAD.mul(H, t1, t2);\n        exprStr = `${_RAD.fmtRaw(c1, a)}\\\\times ${_RAD.fmtRawFracRad(c2, n2, d2)}`;\n        sol = `$${exprStr}=${c1 * c2 === 1 ? '' : (c1 * c2 === -1 ? '-' : c1 * c2)}\\\\sqrt{${a}\\\\times\\\\dfrac{${n2}}{${d2}}}=${_RAD.fmt(corr)}$`;\n      }\n    } else if (mode === 'dec') {\n      const variant = H.randInt(0, 1);\n      if (variant === 0) {\n        const c1 = H.randInt(2, 11), c2 = H.randInt(2, 5);\n        const a = H.pick([2, 3, 4, 5, 6, 8]);\n        const b = H.pick([1, 2, 3, 5, 6]);\n        const t1 = _RAD.div(H, _RAD.term(H, c1, 1, a), _RAD.term(H, 1, 1, 10));\n        const t2 = _RAD.div(H, _RAD.term(H, c2, 1, b), _RAD.term(H, 1, 1, 10));\n        corr = _RAD.mul(H, t1, t2);\n        exprStr = `${c1}\\\\sqrt{0.${a}}\\\\times ${c2}\\\\sqrt{0.${b}}`;\n        sol = `$${exprStr}=${c1 * c2}\\\\sqrt{\\\\dfrac{${a * b}}{100}}=${_RAD.fmt(corr)}$`;\n      } else {\n        const sq = H.pick([4, 9, 16, 25, 36, 49, 64]);\n        const b = H.pick([2, 3, 5, 6, 7, 8]);\n        const dec1 = `0.${String(sq).padStart(2, '0')}`;\n        const t1 = _RAD.term(H, Math.round(Math.sqrt(sq)), 10, 1);\n        const t2 = _RAD.div(H, _RAD.term(H, 1, 1, b), _RAD.term(H, 1, 1, 10));\n        corr = _RAD.mul(H, t1, t2);\n        exprStr = `\\\\sqrt{${dec1}}\\\\times\\\\sqrt{0.${b}}`;\n        sol = `$${exprStr}=${H.fmtFrac(H.frac(Math.round(Math.sqrt(sq)), 10))}\\\\times\\\\sqrt{\\\\dfrac{${b}}{10}}=${_RAD.fmt(corr)}$`;\n      }\n    } else if (mode === 'three') {\n      const useFrac = H.randInt(0, 1) === 1;\n      if (!useFrac) {\n        const sgn = H.pick([1, -1]);\n        const a = H.pick([2, 3, 5, 6, 7]);\n        const b = H.pick([2, 3, 5, 6, 7, 10]);\n        const c = H.pick([2, 3, 5, 6, 8, 10]);\n        corr = _RAD.mul(H, _RAD.mul(H, _RAD.term(H, sgn, 1, a), _RAD.term(H, 1, 1, b)), _RAD.term(H, 1, 1, c));\n        exprStr = `${sgn < 0 ? '-' : ''}\\\\sqrt{${a}}\\\\times\\\\sqrt{${b}}\\\\times\\\\sqrt{${c}}`;\n        sol = `$${exprStr}=${sgn < 0 ? '-' : ''}\\\\sqrt{${a * b * c}}=${_RAD.fmt(corr)}$`;\n      } else {\n        const a = H.pick([3, 5, 6, 8, 10, 12]);\n        const n1 = H.pick([2, 3, 5, 7]), d1 = H.pick([3, 4, 5, 6]);\n        const n2 = H.pick([3, 5, 7, 11, 14, 21]), d2 = H.pick([2, 5, 6, 10]);\n        const f1 = H.frac(n1, d1), f2 = H.frac(n2, d2);\n        const dd1 = f1.d === 1 ? 3 : f1.d, dd2 = f2.d === 1 ? 5 : f2.d;\n        const t1 = _RAD.term(H, 1, 1, a);\n        const t2 = _RAD.div(H, _RAD.term(H, 1, 1, f1.n), _RAD.term(H, 1, 1, dd1));\n        const t3 = _RAD.div(H, _RAD.term(H, 1, 1, f2.n), _RAD.term(H, 1, 1, dd2));\n        corr = _RAD.mul(H, _RAD.mul(H, t1, t2), t3);\n        exprStr = `\\\\sqrt{${a}}\\\\times\\\\sqrt{\\\\dfrac{${f1.n}}{${dd1}}}\\\\times\\\\sqrt{\\\\dfrac{${f2.n}}{${dd2}}}`;\n        sol = `$${exprStr}=\\\\sqrt{${a}\\\\times\\\\dfrac{${f1.n}}{${dd1}}\\\\times\\\\dfrac{${f2.n}}{${dd2}}}=${_RAD.fmt(corr)}$`;\n      }\n    } else {\n      const isFrac = H.randInt(0, 1) === 1;\n      if (!isFrac) {\n        const a = H.randInt(2, 9), c = H.randInt(2, 6), r = H.pick([2, 3, 5, 6, 7, 10, 11]);\n        corr = _RAD.term(H, a * c, 1, r);\n        exprStr = `${a}\\\\times ${c}\\\\sqrt{${r}}`;\n        sol = `$${exprStr}=${a * c}\\\\sqrt{${r}}$`;\n      } else {\n        const c = -H.randInt(2, 8), r = H.pick([2, 3, 5, 6, 7, 10]);\n        const p = H.randInt(2, 7), q = H.pick([3, 5, 7, 9, 11, 15]);\n        const f = H.frac(p, q);\n        const dd = f.d === 1 ? 5 : f.d;\n        corr = _RAD.term(H, c * f.n, dd, r);\n        exprStr = `${c}\\\\sqrt{${r}}\\\\times\\\\dfrac{${f.n}}{${dd}}`;\n        sol = `$${exprStr}=${_RAD.fmt(corr)}$`;\n      }\n    }\n\n    const mc = _RAD.makeChoices5(H, corr);\n    return { stem: `다음 식의 값을 고르시오.\\n$${exprStr}$`, choices: mc.choices, answer: mc.answer, solution: sol };\n  },\n\n  // 6. 제곱근의 나눗셈 (객관식 + 단답 1문항)\n  divRad(PT, H, v) {\n    const mode = v.mode || 'basic';\n    let exprStr, corr, sol;\n\n    if (mode === 'shortCoef') {\n      const r = H.pick([2, 3, 5, 6, 7]);\n      const k = H.randInt(2, 6);\n      const c = H.randInt(2, 6);\n      const a = k * k * r;\n      const ans = c * k;\n      exprStr = `${c}\\\\sqrt{${a}}\\\\div\\\\sqrt{${r}}`;\n      sol = `$${exprStr}=${c}\\\\sqrt{\\\\dfrac{${a}}{${r}}}=${c}\\\\sqrt{${k * k}}=${ans}$`;\n      return { stem: `다음 식의 값을 구하시오.\\n$${exprStr}$`, choices: [], answer: String(ans), solution: sol };\n    }\n\n    if (mode === 'basic' || mode === 'basicNeg') {\n      const negType = mode === 'basicNeg' ? H.pick(['right', 'both']) : 'none';\n      const s1 = negType === 'both' ? -1 : 1;\n      const s2 = (negType === 'right' || negType === 'both') ? -1 : 1;\n      const a = H.pick([13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73]);\n      const b = H.pick([2, 3, 5, 6, 7, 8, 10, 12, 15]);\n      corr = _RAD.div(H, _RAD.term(H, s1, 1, a), _RAD.term(H, s2, 1, b));\n      exprStr = `${_RAD.fmtRaw(s1, a, negType === 'both')}\\\\div ${_RAD.fmtRaw(s2, b, s2 < 0)}`;\n      sol = `$${exprStr}=${_RAD.fmt(corr)}$`;\n    } else if (mode === 'coef' || mode === 'coefNeg') {\n      const negType = mode === 'coefNeg' ? H.pick(['left', 'right', 'both']) : 'none';\n      const s1 = (negType === 'left' || negType === 'both') ? -1 : 1;\n      const s2 = (negType === 'right' || negType === 'both') ? -1 : 1;\n      const c1 = s1 * H.randInt(3, 13);\n      const c2 = s2 * H.randInt(1, 6);\n      const r = H.pick([2, 3, 5, 6, 7]);\n      const m = H.pick([2, 3, 5, 6, 7, 8, 10]);\n      const a = m * r, b = r * H.pick([1, 1, 2]);\n      corr = _RAD.div(H, _RAD.term(H, c1, 1, a), _RAD.term(H, c2, 1, b));\n      exprStr = `${_RAD.fmtRaw(c1, a, negType === 'both')}\\\\div ${_RAD.fmtRaw(c2, b, s2 < 0)}`;\n      sol = `$${exprStr}=\\\\dfrac{${_RAD.fmtRaw(c1, a)}}{${_RAD.fmtRaw(c2, b)}}=${_RAD.fmt(corr)}$`;\n    } else if (mode === 'fracForm') {\n      const sqFirst = H.randInt(0, 1) === 1;\n      const a = sqFirst ? H.pick([4, 9, 16, 25, 36, 49, 64, 81]) : H.pick([11, 13, 17, 19, 23, 29, 31, 37]);\n      const b = H.pick([2, 3, 4, 5, 6, 7, 10, 11].filter(x => x !== a));\n      corr = _RAD.div(H, _RAD.term(H, 1, 1, a), _RAD.term(H, 1, 1, b));\n      exprStr = `\\\\dfrac{\\\\sqrt{${a}}}{\\\\sqrt{${b}}}`;\n      sol = `$${exprStr}=${_RAD.fmt(corr)}$`;\n    } else if (mode === 'fracDiv' || mode === 'fracCoefDiv') {\n      const useCoef = mode === 'fracCoefDiv';\n      const c1 = useCoef ? H.randInt(2, 13) : 1;\n      const c2 = useCoef ? H.randInt(1, 5) : 1;\n      const bothFrac = H.randInt(0, 1) === 1;\n      if (bothFrac) {\n        const d1 = H.pick([2, 3, 5, 6, 7]);\n        const n1 = H.pick([1, 3, 5, 7, 11, 13, 15, 17, 19, 23, 29].filter(x => H.gcd(x, d1) === 1));\n        const d2 = d1 * H.pick([2, 3, 5]);\n        const n2 = H.pick([1, 2, 3, 5, 7, 11, 13, 14].filter(x => H.gcd(x, d2) === 1));\n        const t1 = _RAD.div(H, _RAD.term(H, c1, 1, n1), _RAD.term(H, 1, 1, d1));\n        const t2 = _RAD.div(H, _RAD.term(H, c2, 1, n2), _RAD.term(H, 1, 1, d2));\n        corr = _RAD.div(H, t1, t2);\n        exprStr = `${_RAD.fmtRawFracRad(c1, n1, d1)}\\\\div ${_RAD.fmtRawFracRad(c2, n2, d2)}`;\n        sol = `$${exprStr}=${_RAD.fmt(corr)}$`;\n      } else {\n        const a = H.pick([3, 4, 6, 8, 9, 12, 15, 18, 20, 24, 36]);\n        const d2 = H.pick([3, 5, 6, 7, 10]);\n        const n2 = H.pick([2, 3, 5, 7, 11, 14, 18].filter(x => H.gcd(x, d2) === 1));\n        const t1 = _RAD.term(H, c1, 1, a);\n        const t2 = _RAD.div(H, _RAD.term(H, c2, 1, n2), _RAD.term(H, 1, 1, d2));\n        corr = _RAD.div(H, t1, t2);\n        exprStr = `${_RAD.fmtRaw(c1, a)}\\\\div ${_RAD.fmtRawFracRad(c2, n2, d2)}`;\n        sol = `$${exprStr}=${_RAD.fmt(corr)}$`;\n      }\n    } else if (mode === 'fracRadDiv') {\n      const a = H.pick([3, 4, 6, 7, 8, 10, 12, 15, 18]);\n      const b = H.pick([2, 3, 5, 6, 7].filter(x => x !== a));\n      const c = H.pick([2, 3, 5, 7, 11]);\n      const d = b * H.pick([2, 3]);\n      const t1 = _RAD.div(H, _RAD.term(H, 1, 1, a), _RAD.term(H, 1, 1, b));\n      const t2 = _RAD.div(H, _RAD.term(H, 1, 1, c), _RAD.term(H, 1, 1, d));\n      corr = _RAD.div(H, t1, t2);\n      exprStr = `\\\\dfrac{\\\\sqrt{${a}}}{\\\\sqrt{${b}}}\\\\div\\\\dfrac{\\\\sqrt{${c}}}{\\\\sqrt{${d}}}`;\n      sol = `$${exprStr}=\\\\dfrac{\\\\sqrt{${a}}}{\\\\sqrt{${b}}}\\\\times\\\\dfrac{\\\\sqrt{${d}}}{\\\\sqrt{${c}}}=${_RAD.fmt(corr)}$`;\n    } else {\n      const sub = H.randInt(0, 2);\n      if (sub === 0) {\n        const a = H.pick([29, 31, 37, 41, 43, 47, 53, 59, 61]);\n        const b = H.pick([2, 3, 5, 6]);\n        const c = H.pick([2, 3, 5, 7].filter(x => x !== b));\n        corr = _RAD.div(H, _RAD.div(H, _RAD.term(H, 1, 1, a), _RAD.term(H, 1, 1, b)), _RAD.term(H, 1, 1, c));\n        exprStr = `\\\\sqrt{${a}}\\\\div\\\\sqrt{${b}}\\\\div\\\\sqrt{${c}}`;\n        sol = `$${exprStr}=\\\\sqrt{\\\\dfrac{${a}}{${b * c}}}=${_RAD.fmt(corr)}$`;\n      } else if (sub === 1) {\n        const k = H.pick([3, 4, 5, 6, 7]);\n        const a = k * k;\n        const b = H.pick([6, 8, 10, 12, 15]);\n        const d = H.pick([2, 3, 5]);\n        corr = _RAD.div(H, _RAD.div(H, _RAD.term(H, 1, 1, a), _RAD.term(H, 1, 1, b)), _RAD.div(H, _RAD.term(H, 1, 1, 1), _RAD.term(H, 1, 1, d)));\n        exprStr = `\\\\sqrt{${a}}\\\\div\\\\sqrt{${b}}\\\\div\\\\sqrt{\\\\dfrac{1}{${d}}}`;\n        sol = `$${exprStr}=${k}\\\\div\\\\sqrt{${b}}\\\\times\\\\sqrt{${d}}=${_RAD.fmt(corr)}$`;\n      } else {\n        const b = H.pick([3, 5, 7]);\n        const a = b * H.pick([2, 3, 5]);\n        const den = H.randInt(2, 5);\n        const num = H.randInt(2, 4);\n        const c = H.pick([2, 3, 5]);\n        const t1 = _RAD.term(H, 1, den, a);\n        const t2 = _RAD.term(H, 1, 1, b);\n        const t3 = _RAD.div(H, _RAD.term(H, num, 1, 1), _RAD.term(H, 1, 1, c));\n        corr = _RAD.div(H, _RAD.div(H, t1, t2), t3);\n        exprStr = `\\\\dfrac{\\\\sqrt{${a}}}{${den}}\\\\div\\\\sqrt{${b}}\\\\div\\\\dfrac{${num}}{\\\\sqrt{${c}}}`;\n        sol = `$${exprStr}=\\\\dfrac{\\\\sqrt{${a}}}{${den}}\\\\times\\\\dfrac{1}{\\\\sqrt{${b}}}\\\\times\\\\dfrac{\\\\sqrt{${c}}}{${num}}=${_RAD.fmt(corr)}$`;\n      }\n    }\n\n    const mc = _RAD.makeChoices5(H, corr);\n    return { stem: `다음 식의 값을 고르시오.\\n$${exprStr}$`, choices: mc.choices, answer: mc.answer, solution: sol };\n  },\n\n  // 7. 제곱근의 곱셈과 나눗셈 혼합계산 (객관식 + 단답 5문항)\n  mixMulDivRad(PT, H, v) {\n    const mode = v.mode || 'mulDivBasic';\n    let exprStr, corr, sol;\n\n    if (mode === 'shortDivMul') {\n      const p = H.pick([2, 3, 5, 7]);\n      const q = H.pick([2, 3, 5, 7].filter(x => x !== p));\n      const c = H.randInt(2, 7);\n      const ans = c * p;\n      exprStr = `${c}\\\\sqrt{${p}}\\\\div\\\\sqrt{${q}}\\\\times\\\\sqrt{${p * q}}`;\n      sol = `$${exprStr}=${c}\\\\sqrt{\\\\dfrac{${p}\\\\times ${p * q}}{${q}}}=${c}\\\\sqrt{${p * p}}=${ans}$`;\n      return { stem: `다음 식의 값을 구하시오.\\n$${exprStr}$`, choices: [], answer: String(ans), solution: sol };\n    }\n    if (mode === 'shortMulDiv') {\n      const p = H.pick([2, 3, 5, 6, 7]);\n      const q = H.pick([2, 3, 5, 7].filter(x => x !== p));\n      const k = H.randInt(1, 3);\n      const ans = k * p;\n      exprStr = `\\\\sqrt{${p}}\\\\times\\\\sqrt{${k * k * p * q}}\\\\div\\\\sqrt{${q}}`;\n      sol = `$${exprStr}=\\\\sqrt{\\\\dfrac{${p}\\\\times ${k * k * p * q}}{${q}}}=\\\\sqrt{${ans * ans}}=${ans}$`;\n      return { stem: `다음 식의 값을 구하시오.\\n$${exprStr}$`, choices: [], answer: String(ans), solution: sol };\n    }\n    if (mode === 'shortCoefDivMul') {\n      const p = H.pick([2, 3, 5]);\n      const q = H.pick([2, 3, 5, 7].filter(x => x !== p));\n      const c2 = H.pick([2, 3, 4, 5]);\n      const mult = H.randInt(1, 4);\n      const c3 = c2 * mult;\n      const ans = mult * p;\n      exprStr = `\\\\sqrt{${p * q}}\\\\div ${c2}\\\\sqrt{${q}}\\\\times ${c3}\\\\sqrt{${p}}`;\n      sol = `$${exprStr}=\\\\dfrac{${c3}}{${c2}}\\\\sqrt{\\\\dfrac{${p * q}\\\\times ${p}}{${q}}}=${mult}\\\\sqrt{${p * p}}=${ans}$`;\n      return { stem: `다음 식의 값을 구하시오.\\n$${exprStr}$`, choices: [], answer: String(ans), solution: sol };\n    }\n    if (mode === 'shortFracMix') {\n      const r = H.pick([2, 3, 5, 7]);\n      const d = H.randInt(2, 6);\n      const m = H.randInt(1, 3);\n      const k = d * m;\n      const num = H.randInt(2, 7);\n      const ans = m * num;\n      exprStr = `\\\\sqrt{${k * k * r}}\\\\times\\\\dfrac{${num}}{\\\\sqrt{${r}}}\\\\div ${d}`;\n      sol = `$${exprStr}=${k}\\\\sqrt{${r}}\\\\times\\\\dfrac{${num}}{\\\\sqrt{${r}}}\\\\times\\\\dfrac{1}{${d}}=${ans}$`;\n      return { stem: `다음 식의 값을 구하시오.\\n$${exprStr}$`, choices: [], answer: String(ans), solution: sol };\n    }\n    if (mode === 'shortCoefMulDiv') {\n      const p = H.pick([2, 3, 5]);\n      const q = H.pick([2, 3, 5, 7].filter(x => x !== p));\n      const c3 = H.randInt(2, 4);\n      const c1 = c3 * H.randInt(1, 3);\n      const c2 = H.randInt(2, 5);\n      const ans = Math.trunc((c1 * c2) / c3) * p;\n      exprStr = `${c1}\\\\sqrt{${p * q}}\\\\times ${c2}\\\\sqrt{${p}}\\\\div ${c3}\\\\sqrt{${q}}`;\n      sol = `$${exprStr}=\\\\dfrac{${c1 * c2}}{${c3}}\\\\sqrt{\\\\dfrac{${p * q}\\\\times ${p}}{${q}}}=${Math.trunc((c1 * c2) / c3)}\\\\times ${p}=${ans}$`;\n      return { stem: `다음 식의 값을 구하시오.\\n$${exprStr}$`, choices: [], answer: String(ans), solution: sol };\n    }\n\n    if (mode === 'mulDivBasic' || mode === 'divMulBasic') {\n      const a = H.pick([3, 4, 5, 7, 11, 13, 15, 19, 28, 31, 46, 49, 51]);\n      const b = H.pick([2, 3, 5, 6, 12, 18, 20, 24, 60].filter(x => x !== a));\n      const c = H.pick([2, 3, 5, 6, 7, 8, 12, 15, 24, 27].filter(x => x !== b));\n      const t1 = _RAD.term(H, 1, 1, a), t2 = _RAD.term(H, 1, 1, b), t3 = _RAD.term(H, 1, 1, c);\n      if (mode === 'mulDivBasic') {\n        corr = _RAD.div(H, _RAD.mul(H, t1, t2), t3);\n        exprStr = `\\\\sqrt{${a}}\\\\times\\\\sqrt{${b}}\\\\div\\\\sqrt{${c}}`;\n        sol = `$${exprStr}=\\\\sqrt{\\\\dfrac{${a}\\\\times ${b}}{${c}}}=${_RAD.fmt(corr)}$`;\n      } else {\n        corr = _RAD.mul(H, _RAD.div(H, t1, t2), t3);\n        exprStr = `\\\\sqrt{${a}}\\\\div\\\\sqrt{${b}}\\\\times\\\\sqrt{${c}}`;\n        sol = `$${exprStr}=\\\\sqrt{\\\\dfrac{${a}\\\\times ${c}}{${b}}}=${_RAD.fmt(corr)}$`;\n      }\n    } else if (mode === 'mulDivCoef' || mode === 'divMulCoef') {\n      const c1 = H.randInt(1, 7), c2 = H.randInt(1, 7), c3 = H.randInt(1, 6);\n      const pool = [2, 3, 5, 6, 7, 10, 12, 15];\n      const a = H.pick(pool), b = H.pick(pool), c = H.pick(pool);\n      const t1 = _RAD.term(H, c1, 1, a), t2 = _RAD.term(H, c2, 1, b), t3 = _RAD.term(H, c3, 1, c);\n      if (mode === 'mulDivCoef') {\n        corr = _RAD.div(H, _RAD.mul(H, t1, t2), t3);\n        exprStr = `${_RAD.fmtRaw(c1, a)}\\\\times ${_RAD.fmtRaw(c2, b)}\\\\div ${_RAD.fmtRaw(c3, c)}`;\n        sol = `$${exprStr}=\\\\dfrac{${c1 * c2}}{${c3}}\\\\sqrt{\\\\dfrac{${a * b}}{${c}}}=${_RAD.fmt(corr)}$`;\n      } else {\n        corr = _RAD.mul(H, _RAD.div(H, t1, t2), t3);\n        exprStr = `${_RAD.fmtRaw(c1, a)}\\\\div ${_RAD.fmtRaw(c2, b)}\\\\times ${_RAD.fmtRaw(c3, c)}`;\n        sol = `$${exprStr}=\\\\dfrac{${c1 * c3}}{${c2}}\\\\sqrt{\\\\dfrac{${a * c}}{${b}}}=${_RAD.fmt(corr)}$`;\n      }\n    } else if (mode === 'mulDivFrac') {\n      const sub = H.randInt(0, 2);\n      if (sub === 0) {\n        const n1 = H.pick([3, 5, 7, 11]), d1 = H.pick([2, 3, 5, 7].filter(x => x !== n1));\n        const n2 = H.pick([4, 6, 8, 10, 14]), d2 = H.pick([3, 5, 7, 9].filter(x => x !== n2));\n        const c = H.pick([2, 3, 5, 6]);\n        const t1 = _RAD.div(H, _RAD.term(H, 1, 1, n1), _RAD.term(H, 1, 1, d1));\n        const t2 = _RAD.div(H, _RAD.term(H, 1, 1, n2), _RAD.term(H, 1, 1, d2));\n        const t3 = _RAD.term(H, 1, 1, c);\n        corr = _RAD.div(H, _RAD.mul(H, t1, t2), t3);\n        exprStr = `\\\\sqrt{\\\\dfrac{${n1}}{${d1}}}\\\\times\\\\sqrt{\\\\dfrac{${n2}}{${d2}}}\\\\div\\\\sqrt{${c}}`;\n        sol = `$${exprStr}=\\\\sqrt{\\\\dfrac{${n1}}{${d1}}\\\\times\\\\dfrac{${n2}}{${d2}}\\\\times\\\\dfrac{1}{${c}}}=${_RAD.fmt(corr)}$`;\n      } else if (sub === 1) {\n        const k = H.pick([2, 3, 4, 5]);\n        const r = H.pick([2, 3, 5]);\n        const a = k * k * r;\n        const den = H.randInt(2, 5);\n        const c2 = -H.randInt(2, 10);\n        const b = H.pick([2, 3, 5]);\n        const m = H.randInt(2, 4);\n        const c = m * m * b;\n        const t1 = _RAD.term(H, 1, den, a);\n        const t2 = _RAD.term(H, c2, 1, b);\n        const t3 = _RAD.term(H, 1, 1, c);\n        corr = _RAD.mul(H, _RAD.div(H, t1, t2), t3);\n        exprStr = `\\\\dfrac{\\\\sqrt{${a}}}{${den}}\\\\div(${c2}\\\\sqrt{${b}})\\\\times\\\\sqrt{${c}}`;\n        sol = `$${exprStr}=${_RAD.fmt(corr)}$`;\n      } else {\n        const c1 = H.randInt(2, 9);\n        const d1 = H.pick([6, 10, 12, 14, 15]);\n        const b = H.pick([15, 18, 20, 24, 30]);\n        const c = H.pick([6, 8, 12, 18]);\n        const t1 = _RAD.div(H, _RAD.term(H, c1, 1, 1), _RAD.term(H, 1, 1, d1));\n        const t2 = _RAD.term(H, 1, 1, b);\n        const t3 = _RAD.term(H, 1, 1, c);\n        corr = _RAD.div(H, _RAD.mul(H, t1, t2), t3);\n        exprStr = `\\\\dfrac{${c1}}{\\\\sqrt{${d1}}}\\\\times\\\\sqrt{${b}}\\\\div\\\\sqrt{${c}}`;\n        sol = `$${exprStr}=\\\\dfrac{${c1}\\\\sqrt{${b}}}{\\\\sqrt{${d1 * c}}}=${_RAD.fmt(corr)}$`;\n      }\n    } else if (mode === 'fracRadMix') {\n      const a = H.pick([12, 18, 20, 24, 32, 48]);\n      const b = H.pick([3, 5, 6, 7]);\n      const c = H.randInt(2, 9);\n      const d = H.pick([8, 12, 15, 20]);\n      const e = H.pick([6, 10, 14, 15]);\n      const f = H.pick([2, 3, 5]);\n      const t1 = _RAD.div(H, _RAD.term(H, 1, 1, a), _RAD.term(H, 1, 1, b));\n      const t2 = _RAD.div(H, _RAD.term(H, c, 1, 1), _RAD.term(H, 1, 1, d));\n      const t3 = _RAD.div(H, _RAD.term(H, 1, 1, e), _RAD.term(H, 1, 1, f));\n      corr = _RAD.mul(H, _RAD.div(H, t1, t2), t3);\n      exprStr = `\\\\dfrac{\\\\sqrt{${a}}}{\\\\sqrt{${b}}}\\\\div\\\\dfrac{${c}}{\\\\sqrt{${d}}}\\\\times\\\\dfrac{\\\\sqrt{${e}}}{\\\\sqrt{${f}}}`;\n      sol = `$${exprStr}=\\\\dfrac{\\\\sqrt{${a}}}{\\\\sqrt{${b}}}\\\\times\\\\dfrac{\\\\sqrt{${d}}}{${c}}\\\\times\\\\dfrac{\\\\sqrt{${e}}}{\\\\sqrt{${f}}}=${_RAD.fmt(corr)}$`;\n    } else {\n      const r1 = H.pick([2, 3, 5]);\n      const k1 = H.randInt(2, 4);\n      const a = k1 * k1 * r1;\n      const c1 = H.randInt(2, 7);\n      const c2 = H.randInt(2, 5);\n      const r2 = H.pick([2, 3, 5].filter(x => x !== r1));\n      const n4 = H.pick([2, 4, 8, 9, 12]);\n      const d4 = H.pick([3, 5, 7]);\n      const t1 = _RAD.term(H, 1, 1, a);\n      const t2 = _RAD.term(H, c1, 1, r1);\n      const t3 = _RAD.term(H, c2, 1, r2);\n      const t4 = _RAD.div(H, _RAD.term(H, 1, 1, n4), _RAD.term(H, 1, 1, d4));\n      corr = _RAD.div(H, _RAD.mul(H, _RAD.div(H, t1, t2), t3), t4);\n      exprStr = `\\\\sqrt{${a}}\\\\div ${c1}\\\\sqrt{${r1}}\\\\times ${c2}\\\\sqrt{${r2}}\\\\div\\\\sqrt{\\\\dfrac{${n4}}{${d4}}}`;\n      sol = `$${exprStr}=${_RAD.fmt(corr)}$`;\n    }\n\n    const mc = _RAD.makeChoices5(H, corr);\n    return { stem: `다음 식의 값을 고르시오.\\n$${exprStr}$`, choices: mc.choices, answer: mc.answer, solution: sol };\n  }\n};"+'\n}')(S,S);
const FN={};
FN["y91020001"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"simplifyRad\"](PT, H, {\"band\":\"small\",\"signed\":false,\"outerCoef\":false,\"skin\":0});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020002"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"simplifyRad\"](PT, H, {\"band\":\"small\",\"signed\":false,\"outerCoef\":false,\"skin\":1});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020003"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"simplifyRad\"](PT, H, {\"band\":\"med\",\"signed\":false,\"outerCoef\":false,\"skin\":1});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020004"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"simplifyRad\"](PT, H, {\"band\":\"med\",\"signed\":false,\"outerCoef\":false,\"skin\":0});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020005"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"simplifyRad\"](PT, H, {\"band\":\"large\",\"signed\":false,\"outerCoef\":false,\"skin\":1});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020006"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"simplifyRad\"](PT, H, {\"band\":\"large\",\"signed\":false,\"outerCoef\":false,\"skin\":0});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020007"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"simplifyRad\"](PT, H, {\"band\":\"small\",\"signed\":false,\"outerCoef\":true,\"skin\":1});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020008"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"simplifyRad\"](PT, H, {\"band\":\"med\",\"signed\":true,\"outerCoef\":false,\"skin\":0});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020009"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"simplifyRad\"](PT, H, {\"band\":\"large\",\"signed\":true,\"outerCoef\":false,\"skin\":0});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020010"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"simplifyRad\"](PT, H, {\"band\":\"small\",\"signed\":true,\"outerCoef\":false,\"skin\":1});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020011"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"simplifyRad\"](PT, H, {\"band\":\"large\",\"signed\":true,\"outerCoef\":false,\"skin\":1});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020012"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"simplifyDecFracRad\"](PT, H, {\"mode\":\"dec2\",\"signed\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020013"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"simplifyDecFracRad\"](PT, H, {\"mode\":\"dec2\",\"signed\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020014"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"simplifyDecFracRad\"](PT, H, {\"mode\":\"dec4\",\"signed\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020015"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"simplifyDecFracRad\"](PT, H, {\"mode\":\"decMix\",\"signed\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020016"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"simplifyDecFracRad\"](PT, H, {\"mode\":\"fracNonSq\",\"signed\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020017"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"simplifyDecFracRad\"](PT, H, {\"mode\":\"fracSq\",\"signed\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020018"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"simplifyDecFracRad\"](PT, H, {\"mode\":\"fracSq\",\"signed\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020019"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"simplifyDecFracRad\"](PT, H, {\"mode\":\"fracNonSq\",\"signed\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020020"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"intoRadInt\"](PT, H, {\"band\":\"small\",\"signed\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020021"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"intoRadInt\"](PT, H, {\"band\":\"small\",\"signed\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020022"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"intoRadInt\"](PT, H, {\"band\":\"large\",\"signed\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020023"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"intoRadInt\"](PT, H, {\"band\":\"large\",\"signed\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020024"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"intoRadFrac\"](PT, H, {\"unitNum\":true,\"signed\":false,\"reducible\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020025"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"intoRadFrac\"](PT, H, {\"unitNum\":true,\"signed\":false,\"reducible\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020026"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"intoRadFrac\"](PT, H, {\"unitNum\":false,\"signed\":false,\"reducible\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020027"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"intoRadFrac\"](PT, H, {\"unitNum\":true,\"signed\":true,\"reducible\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020028"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"intoRadFrac\"](PT, H, {\"unitNum\":true,\"signed\":true,\"reducible\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020029"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"intoRadFrac\"](PT, H, {\"unitNum\":false,\"signed\":false,\"reducible\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020030"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mulRad\"](PT, H, {\"mode\":\"basic\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020031"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mulRad\"](PT, H, {\"mode\":\"coef\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020032"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mulRad\"](PT, H, {\"mode\":\"frac\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020033"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mulRad\"](PT, H, {\"mode\":\"basicSq\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020034"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mulRad\"](PT, H, {\"mode\":\"coefNeg\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020035"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mulRad\"](PT, H, {\"mode\":\"shortDec\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020036"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mulRad\"](PT, H, {\"mode\":\"dec\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020037"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mulRad\"](PT, H, {\"mode\":\"shortCoef\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020038"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mulRad\"](PT, H, {\"mode\":\"fracCoef\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020039"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mulRad\"](PT, H, {\"mode\":\"shortFrac\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020040"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mulRad\"](PT, H, {\"mode\":\"intCoef\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020041"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mulRad\"](PT, H, {\"mode\":\"three\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020042"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"divRad\"](PT, H, {\"mode\":\"coef\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020043"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"divRad\"](PT, H, {\"mode\":\"fracDiv\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020044"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"divRad\"](PT, H, {\"mode\":\"fracRadDiv\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020045"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"divRad\"](PT, H, {\"mode\":\"basic\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020046"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"divRad\"](PT, H, {\"mode\":\"basicNeg\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020047"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"divRad\"](PT, H, {\"mode\":\"coefNeg\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020048"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"divRad\"](PT, H, {\"mode\":\"shortCoef\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020049"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"divRad\"](PT, H, {\"mode\":\"fracCoefDiv\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020050"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"divRad\"](PT, H, {\"mode\":\"fracForm\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020051"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"divRad\"](PT, H, {\"mode\":\"threeDiv\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020052"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mixMulDivRad\"](PT, H, {\"mode\":\"divMulCoef\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020053"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mixMulDivRad\"](PT, H, {\"mode\":\"mulDivCoef\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020054"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mixMulDivRad\"](PT, H, {\"mode\":\"mulDivBasic\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020055"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mixMulDivRad\"](PT, H, {\"mode\":\"divMulBasic\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020056"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mixMulDivRad\"](PT, H, {\"mode\":\"shortDivMul\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020057"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mixMulDivRad\"](PT, H, {\"mode\":\"mulDivFrac\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020058"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mixMulDivRad\"](PT, H, {\"mode\":\"fracRadMix\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020059"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mixMulDivRad\"](PT, H, {\"mode\":\"shortMulDiv\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020060"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mixMulDivRad\"](PT, H, {\"mode\":\"shortCoefDivMul\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020061"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mixMulDivRad\"](PT, H, {\"mode\":\"shortFracMix\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020062"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mixMulDivRad\"](PT, H, {\"mode\":\"shortCoefMulDiv\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020063"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mixMulDivRad\"](PT, H, {\"mode\":\"fourTerm\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
const T=Object.keys(FN).map(id=>({id}));const NUM='①②③④⑤';
REGISTER({unit:"m3_radical",types:T,make(t,seed){S.H.setSeed(seed);const q=FN[t]();
 const r={question:String(q.stem||q.question||'').replace(/\$\$/g,'$'),solution:String(q.solution||'').replace(/\$\$/g,'$'),answer:q.answer};
 const fig=q.figure||q.svg;if(fig)r.figure=fig;
 if(q.choices&&q.choices.length){r.choices=q.choices;const a=String(q.answer).split(',').map(x=>NUM.indexOf(x.trim())+1);r.answer=a.length===1?a[0]:String(q.answer);}
 else if(/^-?\d+(\.\d+)?$/.test(String(q.answer)))r.answer=Number(q.answer);
 return r;}});})();
(function(){const S={};new Function('S','globalThis','with(S){'+"(function(root) {\n  'use strict';\n\n  // ===== Seeded PRNG (Mulberry32) =====\n  let _state = 123456789;\n  function setSeed(s) {\n    _state = (Number(s) >>> 0) || 1;\n  }\n  function rand() {\n    let t = (_state += 0x6D2B79F5);\n    t = Math.imul(t ^ (t >>> 15), t | 1);\n    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);\n    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;\n  }\n  function randInt(min, max) {\n    min = Math.ceil(min); max = Math.floor(max);\n    if (max < min) { const t = min; min = max; max = t; }\n    return Math.floor(rand() * (max - min + 1)) + min;\n  }\n  function pick(arr) {\n    return arr[Math.floor(rand() * arr.length)];\n  }\n  function shuffle(arr) {\n    const a = arr.slice();\n    for (let i = a.length - 1; i > 0; i--) {\n      const j = Math.floor(rand() * (i + 1));\n      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;\n    }\n    return a;\n  }\n  function sample(arr, k) {\n    return shuffle(arr).slice(0, k);\n  }\n  function randNonZero(min, max) {\n    let v = 0;\n    for (let i = 0; i < 50; i++) {\n      v = randInt(min, max);\n      if (v !== 0) return v;\n    }\n    return 1;\n  }\n\n  // ===== Number Theory & Rational Math =====\n  function gcd(a, b) {\n    a = Math.abs(Math.trunc(a)); b = Math.abs(Math.trunc(b));\n    while (b) { const t = a % b; a = b; b = t; }\n    return a || 1;\n  }\n  function lcm(a, b) {\n    a = Math.abs(Math.trunc(a)); b = Math.abs(Math.trunc(b));\n    if (!a || !b) return 0;\n    return (a / gcd(a, b)) * b;\n  }\n  function gcdArr(arr) { return arr.reduce((acc, x) => gcd(acc, x)); }\n  function lcmArr(arr) { return arr.reduce((acc, x) => lcm(acc, x)); }\n  function isPrime(n) {\n    n = Math.trunc(n);\n    if (n < 2) return false;\n    if (n === 2 || n === 3) return true;\n    if (n % 2 === 0 || n % 3 === 0) return false;\n    for (let i = 5; i * i <= n; i += 6) {\n      if (n % i === 0 || n % (i + 2) === 0) return false;\n    }\n    return true;\n  }\n  function primeFactors(n) {\n    n = Math.abs(Math.trunc(n));\n    const map = {};\n    let d = 2;\n    while (d * d <= n) {\n      while (n % d === 0) { map[d] = (map[d] || 0) + 1; n = Math.trunc(n / d); }\n      d += (d === 2 ? 1 : 2);\n    }\n    if (n > 1) map[n] = (map[n] || 0) + 1;\n    return map; // { prime: exp }\n  }\n  function fmtPrimeFactors(map) {\n    const keys = Object.keys(map).map(Number).sort((a, b) => a - b);\n    return keys.map(p => map[p] === 1 ? `${p}` : `${p}^{${map[p]}}`).join('\\\\times ');\n  }\n  function divisorCount(n) {\n    const pf = primeFactors(n);\n    return Object.values(pf).reduce((acc, e) => acc * (e + 1), 1);\n  }\n  function divisors(n) {\n    n = Math.abs(Math.trunc(n));\n    const res = [];\n    for (let i = 1; i * i <= n; i++) {\n      if (n % i === 0) { res.push(i); if (i * i !== n) res.push(n / i); }\n    }\n    return res.sort((a, b) => a - b);\n  }\n\n  // Rational fraction helpers: { n, d } with d > 0\n  function frac(n, d = 1) {\n    if (d === 0) throw new Error('Zero denominator');\n    if (d < 0) { n = -n; d = -d; }\n    if (n === 0) return { n: 0, d: 1 };\n    const g = gcd(n, d);\n    return { n: n / g, d: d / g };\n  }\n  function fAdd(a, b) { return frac(a.n * b.d + b.n * a.d, a.d * b.d); }\n  function fSub(a, b) { return frac(a.n * b.d - b.n * a.d, a.d * b.d); }\n  function fMul(a, b) { return frac(a.n * b.n, a.d * b.d); }\n  function fDiv(a, b) { return frac(a.n * b.d, a.d * b.n); }\n  function fNeg(a) { return { n: -a.n, d: a.d }; }\n  function fAbs(a) { return { n: Math.abs(a.n), d: a.d }; }\n  function fInv(a) { return frac(a.d, a.n); }\n  function fEq(a, b) { return a.n === b.n && a.d === b.d; }\n  function fCmp(a, b) { return a.n * b.d - b.n * a.d; }\n  function fmtFrac(f, forceSign = false) {\n    const r = frac(f.n, f.d);\n    const sign = r.n < 0 ? '-' : (forceSign && r.n > 0 ? '+' : '');\n    const an = Math.abs(r.n);\n    if (r.d === 1) return `${sign}${an}`;\n    return `${sign}\\\\dfrac{${an}}{${r.d}}`;\n  }\n  function fmtSignedNum(x) {\n    return x > 0 ? `+${x}` : `${x}`;\n  }\n  function fmtParenNum(x) {\n    return x < 0 ? `(${x})` : `(+${x})`;\n  }\n  function fmtParenFrac(f, showPlus = true) {\n    const r = frac(f.n, f.d);\n    if (r.n < 0) return `(${fmtFrac(r, false)})`;\n    return `(${showPlus ? '+' : ''}${fmtFrac(r, false)})`;\n  }\n  function fmtLinear(a, b, v = 'x') {\n    let s = '';\n    if (a !== 0) {\n      if (a === 1) s += v;\n      else if (a === -1) s += `-${v}`;\n      else s += `${a}${v}`;\n    }\n    if (b !== 0) {\n      if (s === '') s += `${b}`;\n      else s += (b > 0 ? `+${b}` : `${b}`);\n    }\n    return s || '0';\n  }\n  function fmtFracLinear(fa, fb, v = 'x') {\n    const a = frac(fa.n, fa.d), b = frac(fb.n, fb.d);\n    let s = '';\n    if (a.n !== 0) {\n      if (a.n === 1 && a.d === 1) s += v;\n      else if (a.n === -1 && a.d === 1) s += `-${v}`;\n      else s += `${fmtFrac(a)}${v}`;\n    }\n    if (b.n !== 0) {\n      if (s === '') s += fmtFrac(b);\n      else s += (b.n > 0 ? `+${fmtFrac(b)}` : fmtFrac(b));\n    }\n    return s || '0';\n  }\n\n  // ===== Korean Postposition (조사) =====\n  function hasBatchim(str) {\n    const s = String(str).replace(/[\\s\\$\\\\\\{\\}\\(\\)\\[\\]\\.,]/g, '');\n    const ch = s[s.length - 1];\n    if (!ch) return false;\n    const code = ch.charCodeAt(0);\n    if (code >= 0xAC00 && code <= 0xD7A3) return (code - 0xAC00) % 28 !== 0;\n    if ('013678'.includes(ch)) return true; // 영,일,삼,육,칠,팔\n    if ('2459'.includes(ch)) return false; // 이,사,오,구\n    if ('lmnrLMNR'.includes(ch)) return true;\n    return false;\n  }\n  function josa(word, pair) {\n    const [withB, withoutB] = pair.split('/');\n    return hasBatchim(word) ? withB : withoutB;\n  }\n\n  // ===== 5-Choice Auto-Gradable Builder =====\n  function buildMC(correctStr, distractors) {\n    const seen = new Set([String(correctStr).trim()]);\n    const pool = [String(correctStr).trim()];\n    for (const d of distractors) {\n      const s = String(d).trim();\n      if (s && !seen.has(s)) {\n        seen.add(s);\n        pool.push(s);\n        if (pool.length === 5) break;\n      }\n    }\n    if (pool.length < 5) {\n      throw new Error(`buildMC needs 5 unique choices, got ${pool.length}: ${pool.join(' | ')}`);\n    }\n    const choices = shuffle(pool);\n    const ansIdx = choices.indexOf(String(correctStr).trim()) + 1;\n    return { choices, answer: String(ansIdx) };\n  }\n\n  function makeIntChoices5(correct, customDistractors = [], wrapMath = true) {\n    const c = Math.trunc(correct);\n    const cand = [...customDistractors];\n    const deltas = [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 10, -10];\n    for (const d of shuffle(deltas)) cand.push(c + d);\n    const fmt = x => wrapMath ? `$${x}$` : `${x}`;\n    const cStr = fmt(c);\n    const dStrs = [];\n    const seen = new Set([cStr]);\n    for (const x of cand) {\n      const s = fmt(Math.trunc(x));\n      if (!seen.has(s)) { seen.add(s); dStrs.push(s); if (dStrs.length >= 4) break; }\n    }\n    return buildMC(cStr, dStrs);\n  }\n\n  function makeFracChoices5(correctFrac, customDistractors = []) {\n    const c = frac(correctFrac.n, correctFrac.d);\n    const cStr = `$${fmtFrac(c)}$`;\n    const seen = new Set([cStr]);\n    const dStrs = [];\n    const tryAdd = f => {\n      if (!f || f.d === 0) return;\n      const r = frac(f.n, f.d);\n      const s = `$${fmtFrac(r)}$`;\n      if (!seen.has(s)) { seen.add(s); dStrs.push(s); }\n    };\n    for (const d of customDistractors) tryAdd(d);\n    tryAdd(fNeg(c));\n    if (c.n !== 0) tryAdd(fInv(c));\n    tryAdd(frac(c.n + 1, c.d));\n    tryAdd(frac(c.n - 1, c.d));\n    tryAdd(frac(c.n + 2, c.d));\n    tryAdd(frac(c.n, c.d + 1));\n    tryAdd(frac(c.n - 2, c.d));\n    tryAdd(frac(c.n + 3, c.d));\n    return buildMC(cStr, dStrs);\n  }\n\n  root.H = {\n    setSeed, rand, randInt, pick, shuffle, sample, randNonZero,\n    gcd, lcm, gcdArr, lcmArr, isPrime, primeFactors, fmtPrimeFactors, divisorCount, divisors,\n    frac, fAdd, fSub, fMul, fDiv, fNeg, fAbs, fInv, fEq, fCmp,\n    fmtFrac, fmtSignedNum, fmtParenNum, fmtParenFrac, fmtLinear, fmtFracLinear,\n    hasBatchim, josa, buildMC, makeIntChoices5, makeFracChoices5\n  };\n  if (!root.PT) root.PT = {};\n})(typeof globalThis !== 'undefined' ? globalThis : window);\n\n\n// ===== Unit 91-02-02 Shared Family Engines =====\nglobalThis._RAD = {\n  splitSqrt(n) {\n    let x = Math.abs(Math.trunc(n));\n    if (x === 0) return { out: 0, rad: 1 };\n    let out = 1;\n    let d = 2;\n    while (d * d <= x) {\n      while (x % (d * d) === 0) {\n        out *= d;\n        x = Math.trunc(x / (d * d));\n      }\n      d += (d === 2 ? 1 : 2);\n    }\n    return { out, rad: x };\n  },\n  term(H, n, d = 1, r = 1) {\n    if (d === 0) throw new Error('Zero denominator');\n    if (d < 0) { n = -n; d = -d; }\n    if (n === 0 || r === 0) return { n: 0, d: 1, r: 1 };\n    const sp = _RAD.splitSqrt(r);\n    const num = n * sp.out;\n    const g = H.gcd(num, d);\n    return { n: Math.trunc(num / g), d: Math.trunc(d / g), r: sp.rad };\n  },\n  div(H, a, b) {\n    const g = H.gcd(a.r, b.r);\n    return _RAD.term(H, a.n * b.d * g, a.d * b.n * b.r, Math.trunc(a.r / g) * Math.trunc(b.r / g));\n  },\n  fmt(t) {\n    if (t.n === 0) return '0';\n    const sign = t.n < 0 ? '-' : '';\n    const an = Math.abs(t.n);\n    if (t.r === 1) return t.d === 1 ? `${sign}${an}` : `${sign}\\\\dfrac{${an}}{${t.d}}`;\n    if (t.d === 1) return `${sign}${an === 1 ? '' : an}\\\\sqrt{${t.r}}`;\n    return `${sign}\\\\dfrac{${an === 1 ? '' : an}\\\\sqrt{${t.r}}}{${t.d}}`;\n  },\n  stemSkin(exprStr, skin) {\n    const skins = [\n      `다음 수의 분모를 유리화한 결과를 고르시오.\\n$${exprStr}$`,\n      `다음 수의 분모를 유리화한 것은 어느 것인지 고르시오.\\n$${exprStr}$`,\n      `다음 수를 분모가 유리수인 꼴로 나타낸 것을 고르시오.\\n$${exprStr}$`,\n      `다음 수의 분모를 유리화한 결과로 알맞은 것을 고르시오.\\n$${exprStr}$`\n    ];\n    return skins[(skin || 0) % skins.length];\n  },\n  makeChoices5(H, corr, custom = []) {\n    const cStr = `$${_RAD.fmt(corr)}$`;\n    const seen = new Set([cStr]);\n    const dists = [];\n    const add = s => {\n      const k = String(s).trim();\n      if (k && !seen.has(k)) { seen.add(k); dists.push(k); }\n    };\n    for (const s of custom) add(s);\n    const { n, d, r } = corr;\n    const an = Math.abs(n), sgn = n < 0 ? -1 : 1;\n    add(`$${_RAD.fmt({ n: -n, d, r })}$`);\n    add(`$${_RAD.fmt(_RAD.term(H, sgn * an, 1, r))}$`);\n    add(`$${_RAD.fmt(_RAD.term(H, sgn * an, d * (r > 1 ? r : 2), r))}$`);\n    add(`$${_RAD.fmt(_RAD.term(H, sgn * (an + 1), d, r))}$`);\n    add(`$${_RAD.fmt(_RAD.term(H, sgn * an, d + 1, r))}$`);\n    const altR = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15].filter(x => x !== r);\n    add(`$${_RAD.fmt(_RAD.term(H, sgn * an, d, altR[0]))}$`);\n    add(`$${_RAD.fmt(_RAD.term(H, sgn * an, d, altR[1]))}$`);\n    let k = 1;\n    while (dists.length < 4 && k < 30) {\n      add(`$${_RAD.fmt(_RAD.term(H, sgn * (an + k), d, r > 1 ? r : 2))}$`);\n      k++;\n    }\n    return H.buildMC(cStr, dists);\n  }\n};\n\nglobalThis.F = {\n  // 1. \\pm a / \\sqrt{b} 유리화\n  ratBasic(PT, H, v) {\n    const mode = v.mode || 'simple';\n    const sgn = v.signed ? -1 : 1;\n    const signStr = sgn < 0 ? '-' : '';\n    let a, b;\n\n    if (mode === 'simple') {\n      b = H.pick([2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 21]);\n      const cands = [];\n      for (let k = 2; k <= 13; k++) if (H.gcd(k, b) === 1) cands.push(k);\n      a = H.pick(cands);\n    } else if (mode === 'cancel') {\n      const pairs = [\n        [2, 2], [3, 3], [5, 5], [7, 7], [6, 3], [4, 2], [10, 5],\n        [2, 10], [4, 10], [6, 10], [5, 10], [6, 15], [12, 15], [6, 30], [10, 15], [8, 14], [9, 15], [4, 6], [6, 14]\n      ];\n      [a, b] = H.pick(pairs);\n    } else {\n      const k = H.pick([2, 3, 4, 5, 6, 10]);\n      const r = H.pick([2, 3, 5, 6, 7]);\n      b = k * k * r;\n      a = H.randInt(2, Math.min(31, b - 1));\n    }\n\n    const corr = _RAD.div(H, _RAD.term(H, sgn * a, 1, 1), _RAD.term(H, 1, 1, b));\n    const exprStr = `${signStr}\\\\dfrac{${a}}{\\\\sqrt{${b}}}`;\n    const sp = _RAD.splitSqrt(b);\n    const custom = [\n      `$${_RAD.fmt({ n: -corr.n, d: corr.d, r: corr.r })}$`,\n      `$${_RAD.fmt(_RAD.term(H, sgn * a, 1, sp.rad))}$`,\n      `$${_RAD.fmt(_RAD.term(H, sgn * Math.abs(corr.n), corr.d * sp.rad, corr.r))}$`\n    ];\n    const mc = _RAD.makeChoices5(H, corr, custom);\n    const corrFmt = _RAD.fmt(corr);\n    const mid = sp.out > 1\n      ? `${signStr}\\\\dfrac{${a}}{${sp.out}\\\\sqrt{${sp.rad}}}=${signStr}\\\\dfrac{${a}\\\\sqrt{${sp.rad}}}{${sp.out * sp.rad}}`\n      : `${signStr}\\\\dfrac{${a}\\\\sqrt{${b}}}{${b}}`;\n    const sol = mid === corrFmt ? `$${exprStr}=${corrFmt}$` : `$${exprStr}=${mid}=${corrFmt}$`;\n    return { stem: _RAD.stemSkin(exprStr, v.skin), choices: mc.choices, answer: mc.answer, solution: sol };\n  },\n\n  // 2. \\pm (a\\sqrt{c}) / \\sqrt{b} 유리화\n  ratNumRad(PT, H, v) {\n    const mode = v.mode || 'coprime';\n    const sgn = v.signed ? -1 : 1;\n    const signStr = sgn < 0 ? '-' : '';\n    let a, c, b;\n\n    if (mode === 'coprime') {\n      const sqf = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15];\n      for (let t = 0; t < 80; t++) {\n        b = H.pick(sqf);\n        c = H.pick(sqf.filter(x => x !== b && H.gcd(x, b) === 1));\n        if (c) break;\n      }\n      a = H.randInt(2, 7);\n    } else if (mode === 'cancelRad') {\n      const g = H.pick([2, 3, 5, 7]);\n      const p = H.pick([2, 3, 5, 7, 11].filter(x => H.gcd(x, g) === 1));\n      const q = H.pick([2, 3, 5, 7, 13].filter(x => x !== p && H.gcd(x, g) === 1));\n      c = g * p;\n      b = g * q;\n      a = H.randInt(2, 7);\n    } else {\n      const k = H.pick([2, 3, 4, 5]);\n      const r = H.pick([2, 3, 5, 6]);\n      b = k * k * r;\n      c = H.pick([2, 3, 5, 6, 7, 10, 11, 12, 15, 18].filter(x => x !== b));\n      a = H.randInt(2, 7);\n    }\n\n    const corr = _RAD.div(H, _RAD.term(H, sgn * a, 1, c), _RAD.term(H, 1, 1, b));\n    const exprStr = `${signStr}\\\\dfrac{${a}\\\\sqrt{${c}}}{\\\\sqrt{${b}}}`;\n    const custom = [\n      `$${_RAD.fmt({ n: -corr.n, d: corr.d, r: corr.r })}$`,\n      `$${_RAD.fmt(_RAD.term(H, sgn * Math.abs(corr.n), 1, corr.r))}$`,\n      `$${_RAD.fmt(_RAD.term(H, sgn * Math.abs(corr.n), corr.d * Math.max(2, corr.d), corr.r))}$`\n    ];\n    const mc = _RAD.makeChoices5(H, corr, custom);\n    const corrFmt = _RAD.fmt(corr);\n    const sol = `$${exprStr}=${signStr}\\\\dfrac{${a}\\\\sqrt{${c}}\\\\times\\\\sqrt{${b}}}{${b}}=${corrFmt}$`;\n    return { stem: _RAD.stemSkin(exprStr, v.skin), choices: mc.choices, answer: mc.answer, solution: sol };\n  },\n\n  // 3. \\pm a / (d\\sqrt{b}) 또는 \\pm (a\\sqrt{c}) / (d\\sqrt{b}) 유리화\n  ratCoefDen(PT, H, v) {\n    const mode = v.mode || 'intNum';\n    const sgn = v.signed ? -1 : 1;\n    const signStr = sgn < 0 ? '-' : '';\n    let exprStr, corr, mid;\n\n    if (mode === 'intNum') {\n      const a = H.randInt(2, 16);\n      const d = H.randInt(2, 9);\n      const b = H.pick([2, 3, 5, 6, 7, 10, 11]);\n      corr = _RAD.div(H, _RAD.term(H, sgn * a, 1, 1), _RAD.term(H, d, 1, b));\n      exprStr = `${signStr}\\\\dfrac{${a}}{${d}\\\\sqrt{${b}}}`;\n      mid = `${signStr}\\\\dfrac{${a}\\\\sqrt{${b}}}{${d * b}}`;\n    } else {\n      const a = H.randInt(2, 8);\n      const d = H.randInt(2, 6);\n      const c = H.pick([2, 3, 5, 6, 7, 10, 12, 18]);\n      const b = H.pick([2, 3, 5, 6, 7, 10, 15].filter(x => x !== c));\n      corr = _RAD.div(H, _RAD.term(H, sgn * a, 1, c), _RAD.term(H, d, 1, b));\n      exprStr = `${signStr}\\\\dfrac{${a}\\\\sqrt{${c}}}{${d}\\\\sqrt{${b}}}`;\n      mid = `${signStr}\\\\dfrac{${a}\\\\sqrt{${c * b}}}{${d * b}}`;\n    }\n\n    const custom = [\n      `$${_RAD.fmt({ n: -corr.n, d: corr.d, r: corr.r })}$`,\n      `$${_RAD.fmt(_RAD.term(H, sgn * Math.abs(corr.n), corr.d * 3, corr.r))}$`,\n      `$${_RAD.fmt(_RAD.term(H, sgn * Math.abs(corr.n) * 2, 1, corr.r))}$`\n    ];\n    const mc = _RAD.makeChoices5(H, corr, custom);\n    const corrFmt = _RAD.fmt(corr);\n    const sol = mid === corrFmt ? `$${exprStr}=${corrFmt}$` : `$${exprStr}=${mid}=${corrFmt}$`;\n    return { stem: _RAD.stemSkin(exprStr, v.skin), choices: mc.choices, answer: mc.answer, solution: sol };\n  },\n\n  // 4. (a\\sqrt{c}) / (\\sqrt{b1}\\sqrt{b2}) 유리화\n  ratProdDen(PT, H, v) {\n    const reducible = !!v.reducible;\n    let a, c, b1, b2;\n    if (!reducible) {\n      const primes = [2, 3, 5, 7, 11];\n      const triple = H.sample(primes, 3);\n      c = triple[0]; b1 = triple[1]; b2 = triple[2];\n      a = H.randInt(2, 6);\n    } else {\n      const sets = [\n        [2, 15, 6, 10], [4, 2, 5, 15], [8, 3, 2, 98], [6, 5, 3, 27],\n        [4, 6, 3, 12], [6, 7, 2, 18], [5, 6, 2, 15], [4, 10, 5, 8],\n        [6, 3, 5, 45], [8, 5, 3, 75]\n      ];\n      [a, c, b1, b2] = H.pick(sets);\n      a = a + H.randInt(0, 3);\n    }\n    const corr = _RAD.div(H, _RAD.term(H, a, 1, c), _RAD.term(H, 1, 1, b1 * b2));\n    const exprStr = `\\\\dfrac{${a}\\\\sqrt{${c}}}{\\\\sqrt{${b1}}\\\\sqrt{${b2}}}`;\n    const custom = [\n      `$${_RAD.fmt({ n: -corr.n, d: corr.d, r: corr.r })}$`,\n      `$${_RAD.fmt(_RAD.term(H, Math.abs(corr.n), 1, corr.r))}$`,\n      `$${_RAD.fmt(_RAD.term(H, Math.abs(corr.n), corr.d * Math.max(2, corr.d), corr.r))}$`\n    ];\n    const mc = _RAD.makeChoices5(H, corr, custom);\n    const sol = `$${exprStr}=\\\\dfrac{${a}\\\\sqrt{${c}}}{\\\\sqrt{${b1 * b2}}}=${_RAD.fmt(corr)}$`;\n    return { stem: _RAD.stemSkin(exprStr, v.skin), choices: mc.choices, answer: mc.answer, solution: sol };\n  }\n};"+'\n}')(S,S);
const FN={};
FN["y91020064"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratBasic\"](PT, H, {\"mode\":\"cancel\",\"signed\":false,\"skin\":0});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020065"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratBasic\"](PT, H, {\"mode\":\"simple\",\"signed\":false,\"skin\":1});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020066"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratBasic\"](PT, H, {\"mode\":\"simple\",\"signed\":false,\"skin\":2});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020067"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratBasic\"](PT, H, {\"mode\":\"simple\",\"signed\":false,\"skin\":3});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020068"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratBasic\"](PT, H, {\"mode\":\"cancel\",\"signed\":false,\"skin\":3});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020069"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratBasic\"](PT, H, {\"mode\":\"cancel\",\"signed\":true,\"skin\":0});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020070"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratBasic\"](PT, H, {\"mode\":\"sqDen\",\"signed\":false,\"skin\":2});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020071"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratBasic\"](PT, H, {\"mode\":\"sqDen\",\"signed\":false,\"skin\":3});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020072"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratBasic\"](PT, H, {\"mode\":\"simple\",\"signed\":true,\"skin\":0});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020073"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratBasic\"](PT, H, {\"mode\":\"cancel\",\"signed\":false,\"skin\":2});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020074"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratBasic\"](PT, H, {\"mode\":\"simple\",\"signed\":true,\"skin\":3});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020075"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratBasic\"](PT, H, {\"mode\":\"simple\",\"signed\":true,\"skin\":2});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020076"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratBasic\"](PT, H, {\"mode\":\"sqDen\",\"signed\":false,\"skin\":0});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020077"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratBasic\"](PT, H, {\"mode\":\"sqDen\",\"signed\":true,\"skin\":1});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020078"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratBasic\"](PT, H, {\"mode\":\"sqDen\",\"signed\":true,\"skin\":2});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020079"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratBasic\"](PT, H, {\"mode\":\"sqDen\",\"signed\":false,\"skin\":1});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020080"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratNumRad\"](PT, H, {\"mode\":\"coprime\",\"signed\":false,\"skin\":1});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020081"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratNumRad\"](PT, H, {\"mode\":\"sqDen\",\"signed\":false,\"skin\":2});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020082"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratNumRad\"](PT, H, {\"mode\":\"coprime\",\"signed\":false,\"skin\":3});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020083"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratNumRad\"](PT, H, {\"mode\":\"coprime\",\"signed\":false,\"skin\":0});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020084"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratNumRad\"](PT, H, {\"mode\":\"coprime\",\"signed\":false,\"skin\":2});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020085"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratNumRad\"](PT, H, {\"mode\":\"sqDen\",\"signed\":false,\"skin\":3});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020086"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratCoefDen\"](PT, H, {\"mode\":\"intNum\",\"signed\":false,\"skin\":0});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020087"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratNumRad\"](PT, H, {\"mode\":\"cancelRad\",\"signed\":false,\"skin\":0});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020088"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratNumRad\"](PT, H, {\"mode\":\"cancelRad\",\"signed\":true,\"skin\":1});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020089"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratNumRad\"](PT, H, {\"mode\":\"cancelRad\",\"signed\":false,\"skin\":2});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020090"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratNumRad\"](PT, H, {\"mode\":\"cancelRad\",\"signed\":false,\"skin\":3});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020091"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratNumRad\"](PT, H, {\"mode\":\"sqDen\",\"signed\":false,\"skin\":0});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020092"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratNumRad\"](PT, H, {\"mode\":\"coprime\",\"signed\":true,\"skin\":2});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020093"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratNumRad\"](PT, H, {\"mode\":\"cancelRad\",\"signed\":true,\"skin\":3});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020094"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratNumRad\"](PT, H, {\"mode\":\"sqDen\",\"signed\":true,\"skin\":0});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020095"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratNumRad\"](PT, H, {\"mode\":\"sqDen\",\"signed\":false,\"skin\":1});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020096"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratCoefDen\"](PT, H, {\"mode\":\"intNum\",\"signed\":false,\"skin\":1});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020097"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratCoefDen\"](PT, H, {\"mode\":\"radNum\",\"signed\":false,\"skin\":2});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020098"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratCoefDen\"](PT, H, {\"mode\":\"radNum\",\"signed\":true,\"skin\":3});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020099"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratCoefDen\"](PT, H, {\"mode\":\"radNum\",\"signed\":false,\"skin\":0});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020100"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratCoefDen\"](PT, H, {\"mode\":\"radNum\",\"signed\":false,\"skin\":1});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020101"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratCoefDen\"](PT, H, {\"mode\":\"intNum\",\"signed\":false,\"skin\":3});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020102"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratCoefDen\"](PT, H, {\"mode\":\"intNum\",\"signed\":false,\"skin\":2});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020103"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratCoefDen\"](PT, H, {\"mode\":\"radNum\",\"signed\":false,\"skin\":3});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020104"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratProdDen\"](PT, H, {\"reducible\":false,\"skin\":0});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020105"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratProdDen\"](PT, H, {\"reducible\":false,\"skin\":1});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020106"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratProdDen\"](PT, H, {\"reducible\":false,\"skin\":2});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020107"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratProdDen\"](PT, H, {\"reducible\":false,\"skin\":3});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020108"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratProdDen\"](PT, H, {\"reducible\":true,\"skin\":0});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020109"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratProdDen\"](PT, H, {\"reducible\":true,\"skin\":2});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020110"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratProdDen\"](PT, H, {\"reducible\":true,\"skin\":3});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
const T=Object.keys(FN).map(id=>({id}));const NUM='①②③④⑤';
REGISTER({unit:"m3_radical",types:T,make(t,seed){S.H.setSeed(seed);const q=FN[t]();
 const r={question:String(q.stem||q.question||'').replace(/\$\$/g,'$'),solution:String(q.solution||'').replace(/\$\$/g,'$'),answer:q.answer};
 const fig=q.figure||q.svg;if(fig)r.figure=fig;
 if(q.choices&&q.choices.length){r.choices=q.choices;const a=String(q.answer).split(',').map(x=>NUM.indexOf(x.trim())+1);r.answer=a.length===1?a[0]:String(q.answer);}
 else if(/^-?\d+(\.\d+)?$/.test(String(q.answer)))r.answer=Number(q.answer);
 return r;}});})();
(function(){const S={};new Function('S','globalThis','with(S){'+"(function(root) {\n  'use strict';\n\n  // ===== Seeded PRNG (Mulberry32) =====\n  let _state = 123456789;\n  function setSeed(s) {\n    _state = (Number(s) >>> 0) || 1;\n  }\n  function rand() {\n    let t = (_state += 0x6D2B79F5);\n    t = Math.imul(t ^ (t >>> 15), t | 1);\n    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);\n    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;\n  }\n  function randInt(min, max) {\n    min = Math.ceil(min); max = Math.floor(max);\n    if (max < min) { const t = min; min = max; max = t; }\n    return Math.floor(rand() * (max - min + 1)) + min;\n  }\n  function pick(arr) {\n    return arr[Math.floor(rand() * arr.length)];\n  }\n  function shuffle(arr) {\n    const a = arr.slice();\n    for (let i = a.length - 1; i > 0; i--) {\n      const j = Math.floor(rand() * (i + 1));\n      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;\n    }\n    return a;\n  }\n  function sample(arr, k) {\n    return shuffle(arr).slice(0, k);\n  }\n  function randNonZero(min, max) {\n    let v = 0;\n    for (let i = 0; i < 50; i++) {\n      v = randInt(min, max);\n      if (v !== 0) return v;\n    }\n    return 1;\n  }\n\n  // ===== Number Theory & Rational Math =====\n  function gcd(a, b) {\n    a = Math.abs(Math.trunc(a)); b = Math.abs(Math.trunc(b));\n    while (b) { const t = a % b; a = b; b = t; }\n    return a || 1;\n  }\n  function lcm(a, b) {\n    a = Math.abs(Math.trunc(a)); b = Math.abs(Math.trunc(b));\n    if (!a || !b) return 0;\n    return (a / gcd(a, b)) * b;\n  }\n  function gcdArr(arr) { return arr.reduce((acc, x) => gcd(acc, x)); }\n  function lcmArr(arr) { return arr.reduce((acc, x) => lcm(acc, x)); }\n  function isPrime(n) {\n    n = Math.trunc(n);\n    if (n < 2) return false;\n    if (n === 2 || n === 3) return true;\n    if (n % 2 === 0 || n % 3 === 0) return false;\n    for (let i = 5; i * i <= n; i += 6) {\n      if (n % i === 0 || n % (i + 2) === 0) return false;\n    }\n    return true;\n  }\n  function primeFactors(n) {\n    n = Math.abs(Math.trunc(n));\n    const map = {};\n    let d = 2;\n    while (d * d <= n) {\n      while (n % d === 0) { map[d] = (map[d] || 0) + 1; n = Math.trunc(n / d); }\n      d += (d === 2 ? 1 : 2);\n    }\n    if (n > 1) map[n] = (map[n] || 0) + 1;\n    return map; // { prime: exp }\n  }\n  function fmtPrimeFactors(map) {\n    const keys = Object.keys(map).map(Number).sort((a, b) => a - b);\n    return keys.map(p => map[p] === 1 ? `${p}` : `${p}^{${map[p]}}`).join('\\\\times ');\n  }\n  function divisorCount(n) {\n    const pf = primeFactors(n);\n    return Object.values(pf).reduce((acc, e) => acc * (e + 1), 1);\n  }\n  function divisors(n) {\n    n = Math.abs(Math.trunc(n));\n    const res = [];\n    for (let i = 1; i * i <= n; i++) {\n      if (n % i === 0) { res.push(i); if (i * i !== n) res.push(n / i); }\n    }\n    return res.sort((a, b) => a - b);\n  }\n\n  // Rational fraction helpers: { n, d } with d > 0\n  function frac(n, d = 1) {\n    if (d === 0) throw new Error('Zero denominator');\n    if (d < 0) { n = -n; d = -d; }\n    if (n === 0) return { n: 0, d: 1 };\n    const g = gcd(n, d);\n    return { n: n / g, d: d / g };\n  }\n  function fAdd(a, b) { return frac(a.n * b.d + b.n * a.d, a.d * b.d); }\n  function fSub(a, b) { return frac(a.n * b.d - b.n * a.d, a.d * b.d); }\n  function fMul(a, b) { return frac(a.n * b.n, a.d * b.d); }\n  function fDiv(a, b) { return frac(a.n * b.d, a.d * b.n); }\n  function fNeg(a) { return { n: -a.n, d: a.d }; }\n  function fAbs(a) { return { n: Math.abs(a.n), d: a.d }; }\n  function fInv(a) { return frac(a.d, a.n); }\n  function fEq(a, b) { return a.n === b.n && a.d === b.d; }\n  function fCmp(a, b) { return a.n * b.d - b.n * a.d; }\n  function fmtFrac(f, forceSign = false) {\n    const r = frac(f.n, f.d);\n    const sign = r.n < 0 ? '-' : (forceSign && r.n > 0 ? '+' : '');\n    const an = Math.abs(r.n);\n    if (r.d === 1) return `${sign}${an}`;\n    return `${sign}\\\\dfrac{${an}}{${r.d}}`;\n  }\n  function fmtSignedNum(x) {\n    return x > 0 ? `+${x}` : `${x}`;\n  }\n  function fmtParenNum(x) {\n    return x < 0 ? `(${x})` : `(+${x})`;\n  }\n  function fmtParenFrac(f, showPlus = true) {\n    const r = frac(f.n, f.d);\n    if (r.n < 0) return `(${fmtFrac(r, false)})`;\n    return `(${showPlus ? '+' : ''}${fmtFrac(r, false)})`;\n  }\n  function fmtLinear(a, b, v = 'x') {\n    let s = '';\n    if (a !== 0) {\n      if (a === 1) s += v;\n      else if (a === -1) s += `-${v}`;\n      else s += `${a}${v}`;\n    }\n    if (b !== 0) {\n      if (s === '') s += `${b}`;\n      else s += (b > 0 ? `+${b}` : `${b}`);\n    }\n    return s || '0';\n  }\n  function fmtFracLinear(fa, fb, v = 'x') {\n    const a = frac(fa.n, fa.d), b = frac(fb.n, fb.d);\n    let s = '';\n    if (a.n !== 0) {\n      if (a.n === 1 && a.d === 1) s += v;\n      else if (a.n === -1 && a.d === 1) s += `-${v}`;\n      else s += `${fmtFrac(a)}${v}`;\n    }\n    if (b.n !== 0) {\n      if (s === '') s += fmtFrac(b);\n      else s += (b.n > 0 ? `+${fmtFrac(b)}` : fmtFrac(b));\n    }\n    return s || '0';\n  }\n\n  // ===== Korean Postposition (조사) =====\n  function hasBatchim(str) {\n    const s = String(str).replace(/[\\s\\$\\\\\\{\\}\\(\\)\\[\\]\\.,]/g, '');\n    const ch = s[s.length - 1];\n    if (!ch) return false;\n    const code = ch.charCodeAt(0);\n    if (code >= 0xAC00 && code <= 0xD7A3) return (code - 0xAC00) % 28 !== 0;\n    if ('013678'.includes(ch)) return true; // 영,일,삼,육,칠,팔\n    if ('2459'.includes(ch)) return false; // 이,사,오,구\n    if ('lmnrLMNR'.includes(ch)) return true;\n    return false;\n  }\n  function josa(word, pair) {\n    const [withB, withoutB] = pair.split('/');\n    return hasBatchim(word) ? withB : withoutB;\n  }\n\n  // ===== 5-Choice Auto-Gradable Builder =====\n  function buildMC(correctStr, distractors) {\n    const seen = new Set([String(correctStr).trim()]);\n    const pool = [String(correctStr).trim()];\n    for (const d of distractors) {\n      const s = String(d).trim();\n      if (s && !seen.has(s)) {\n        seen.add(s);\n        pool.push(s);\n        if (pool.length === 5) break;\n      }\n    }\n    if (pool.length < 5) {\n      throw new Error(`buildMC needs 5 unique choices, got ${pool.length}: ${pool.join(' | ')}`);\n    }\n    const choices = shuffle(pool);\n    const ansIdx = choices.indexOf(String(correctStr).trim()) + 1;\n    return { choices, answer: String(ansIdx) };\n  }\n\n  function makeIntChoices5(correct, customDistractors = [], wrapMath = true) {\n    const c = Math.trunc(correct);\n    const cand = [...customDistractors];\n    const deltas = [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 10, -10];\n    for (const d of shuffle(deltas)) cand.push(c + d);\n    const fmt = x => wrapMath ? `$${x}$` : `${x}`;\n    const cStr = fmt(c);\n    const dStrs = [];\n    const seen = new Set([cStr]);\n    for (const x of cand) {\n      const s = fmt(Math.trunc(x));\n      if (!seen.has(s)) { seen.add(s); dStrs.push(s); if (dStrs.length >= 4) break; }\n    }\n    return buildMC(cStr, dStrs);\n  }\n\n  function makeFracChoices5(correctFrac, customDistractors = []) {\n    const c = frac(correctFrac.n, correctFrac.d);\n    const cStr = `$${fmtFrac(c)}$`;\n    const seen = new Set([cStr]);\n    const dStrs = [];\n    const tryAdd = f => {\n      if (!f || f.d === 0) return;\n      const r = frac(f.n, f.d);\n      const s = `$${fmtFrac(r)}$`;\n      if (!seen.has(s)) { seen.add(s); dStrs.push(s); }\n    };\n    for (const d of customDistractors) tryAdd(d);\n    tryAdd(fNeg(c));\n    if (c.n !== 0) tryAdd(fInv(c));\n    tryAdd(frac(c.n + 1, c.d));\n    tryAdd(frac(c.n - 1, c.d));\n    tryAdd(frac(c.n + 2, c.d));\n    tryAdd(frac(c.n, c.d + 1));\n    tryAdd(frac(c.n - 2, c.d));\n    tryAdd(frac(c.n + 3, c.d));\n    return buildMC(cStr, dStrs);\n  }\n\n  root.H = {\n    setSeed, rand, randInt, pick, shuffle, sample, randNonZero,\n    gcd, lcm, gcdArr, lcmArr, isPrime, primeFactors, fmtPrimeFactors, divisorCount, divisors,\n    frac, fAdd, fSub, fMul, fDiv, fNeg, fAbs, fInv, fEq, fCmp,\n    fmtFrac, fmtSignedNum, fmtParenNum, fmtParenFrac, fmtLinear, fmtFracLinear,\n    hasBatchim, josa, buildMC, makeIntChoices5, makeFracChoices5\n  };\n  if (!root.PT) root.PT = {};\n})(typeof globalThis !== 'undefined' ? globalThis : window);\n\n\n// ===== Unit 91-02-03 Shared Family Engines =====\nglobalThis._RAD = {\n  splitSqrt(n) {\n    let x = Math.abs(Math.trunc(n));\n    if (x === 0) return { out: 0, rad: 1 };\n    let out = 1;\n    let d = 2;\n    while (d * d <= x) {\n      while (x % (d * d) === 0) {\n        out *= d;\n        x = Math.trunc(x / (d * d));\n      }\n      d += (d === 2 ? 1 : 2);\n    }\n    return { out, rad: x };\n  },\n  term(H, n, d = 1, r = 1) {\n    if (d === 0) throw new Error('Zero denominator');\n    if (d < 0) { n = -n; d = -d; }\n    if (n === 0 || r === 0) return { n: 0, d: 1, r: 1 };\n    const sp = _RAD.splitSqrt(r);\n    const num = n * sp.out;\n    const g = H.gcd(num, d);\n    return { n: Math.trunc(num / g), d: Math.trunc(d / g), r: sp.rad };\n  },\n  mul(H, a, b) {\n    const g = H.gcd(a.r, b.r);\n    return _RAD.term(H, a.n * b.n * g, a.d * b.d, Math.trunc(a.r / g) * Math.trunc(b.r / g));\n  },\n  div(H, a, b) {\n    if (b.n === 0) throw new Error('Division by zero');\n    const g = H.gcd(a.r, b.r);\n    return _RAD.term(H, a.n * b.d * g, a.d * b.n * b.r, Math.trunc(a.r / g) * Math.trunc(b.r / g));\n  },\n  neg(t) { return { n: -t.n, d: t.d, r: t.r }; },\n  fmtTerm(t, forceSign = false) {\n    if (t.n === 0) return '0';\n    const sign = t.n < 0 ? '-' : (forceSign ? '+' : '');\n    const an = Math.abs(t.n);\n    if (t.r === 1) return t.d === 1 ? `${sign}${an}` : `${sign}\\\\dfrac{${an}}{${t.d}}`;\n    if (t.d === 1) return `${sign}${an === 1 ? '' : an}\\\\sqrt{${t.r}}`;\n    return `${sign}\\\\dfrac{${an === 1 ? '' : an}\\\\sqrt{${t.r}}}{${t.d}}`;\n  },\n  // Expression = array of simplified terms with distinct r > 0, sorted by r asc\n  exprFromTerms(H, terms) {\n    const map = new Map();\n    for (const raw of terms) {\n      const t = _RAD.term(H, raw.n, raw.d, raw.r);\n      if (t.n === 0) continue;\n      if (!map.has(t.r)) {\n        map.set(t.r, t);\n      } else {\n        const prev = map.get(t.r);\n        const f = H.fAdd({ n: prev.n, d: prev.d }, { n: t.n, d: t.d });\n        if (f.n === 0) map.delete(t.r);\n        else map.set(t.r, { n: f.n, d: f.d, r: t.r });\n      }\n    }\n    return [...map.values()].sort((a, b) => a.r - b.r);\n  },\n  exprAdd(H, e1, e2) { return _RAD.exprFromTerms(H, [...e1, ...e2]); },\n  exprSub(H, e1, e2) { return _RAD.exprFromTerms(H, [...e1, ...e2.map(_RAD.neg)]); },\n  exprMulTerm(H, e, t) { return _RAD.exprFromTerms(H, e.map(x => _RAD.mul(H, x, t))); },\n  exprDivTerm(H, e, t) { return _RAD.exprFromTerms(H, e.map(x => _RAD.div(H, x, t))); },\n  fmtExpr(e) {\n    if (!e || e.length === 0) return '0';\n    return e.map((t, i) => _RAD.fmtTerm(t, i > 0)).join('');\n  },\n  fmtRaw(coef, rad, forceSign = false) {\n    const sign = coef < 0 ? '-' : (forceSign ? '+' : '');\n    const ac = Math.abs(coef);\n    if (rad === 1) return `${sign}${ac}`;\n    return `${sign}${ac === 1 ? '' : ac}\\\\sqrt{${rad}}`;\n  },\n  fmtBinom(c1, r1, c2, r2) {\n    return `${_RAD.fmtRaw(c1, r1, false)}${_RAD.fmtRaw(c2, r2, true)}`;\n  },\n  makeExprChoices5(H, corrExpr, customStrs = []) {\n    const cStr = `$${_RAD.fmtExpr(corrExpr)}$`;\n    const seen = new Set([cStr]);\n    const dists = [];\n    const add = s => {\n      const k = String(s).trim();\n      if (k && !seen.has(k)) { seen.add(k); dists.push(k); }\n    };\n    for (const s of customStrs) add(s);\n\n    if (corrExpr.length === 0) {\n      add('$1$'); add('$-1$'); add('$\\\\sqrt{2}$'); add('$2$'); add('$\\\\sqrt{3}$');\n      return H.buildMC(cStr, dists);\n    }\n\n    // 1. Flip sign of each term individually\n    for (let i = 0; i < corrExpr.length; i++) {\n      const mod = corrExpr.map((t, idx) => idx === i ? _RAD.neg(t) : t);\n      add(`$${_RAD.fmtExpr(mod)}$`);\n    }\n    // 2. Flip all signs\n    add(`$${_RAD.fmtExpr(corrExpr.map(_RAD.neg))}$`);\n    // 3. Tweak coefficient of first or second term\n    for (const delta of [1, -1, 2, -2]) {\n      const t0 = corrExpr[0];\n      const mod0 = [{ n: t0.n + delta, d: t0.d, r: t0.r }, ...corrExpr.slice(1)];\n      add(`$${_RAD.fmtExpr(_RAD.exprFromTerms(H, mod0))}$`);\n      if (corrExpr.length >= 2) {\n        const t1 = corrExpr[1];\n        const mod1 = [corrExpr[0], { n: t1.n + delta, d: t1.d, r: t1.r }, ...corrExpr.slice(2)];\n        add(`$${_RAD.fmtExpr(_RAD.exprFromTerms(H, mod1))}$`);\n      }\n    }\n    // 4. Drop denominator if any term has d > 1\n    if (corrExpr.some(t => t.d > 1)) {\n      const noDen = corrExpr.map(t => ({ n: t.n, d: 1, r: t.r }));\n      add(`$${_RAD.fmtExpr(_RAD.exprFromTerms(H, noDen))}$`);\n    }\n    // 5. Fallback tweaks\n    let k = 3;\n    while (dists.length < 4 && k < 30) {\n      const t0 = corrExpr[0];\n      const mod = [{ n: t0.n + k, d: t0.d, r: t0.r }, ...corrExpr.slice(1)];\n      add(`$${_RAD.fmtExpr(_RAD.exprFromTerms(H, mod))}$`);\n      k++;\n    }\n    return H.buildMC(cStr, dists);\n  }\n};\n\nglobalThis.F = {\n  // 1. 분배법칙을 이용한 제곱근의 곱셈\n  distMul(PT, H, v) {\n    const side = v.side || 'left';\n    const negOut = !!v.negOut;\n    const intInside = !!v.intInside;\n    const hasCoef = !!v.hasCoef;\n\n    const outSgn = negOut ? -1 : 1;\n    const outC = outSgn * (hasCoef ? H.randInt(2, 5) : 1);\n    const outR = H.pick([2, 3, 5, 6, 7, 10, 15]);\n    const outer = _RAD.term(H, outC, 1, outR);\n\n    let c1, r1, c2, r2;\n    const radPool = [2, 3, 5, 6, 7, 8, 10, 11, 12, 15, 18, 20, 27, 32];\n    if (intInside) {\n      const intFirst = H.randInt(0, 1) === 1;\n      if (intFirst) {\n        c1 = H.randInt(2, 6); r1 = 1;\n        c2 = H.pick([1, -1]) * (hasCoef ? H.randInt(1, 3) : 1);\n        r2 = H.pick([2, 3, 5, 6, 7, 10]);\n      } else {\n        c1 = H.randInt(1, 4); r1 = H.pick([2, 3, 5, 6, 7]);\n        c2 = H.pick([1, -1]) * H.randInt(1, 5); r2 = 1;\n      }\n    } else {\n      c1 = (side === 'right' && v.negFirst ? -1 : 1) * (hasCoef ? H.randInt(1, 6) : 1);\n      c2 = H.pick([1, -1]) * (hasCoef ? H.randInt(1, 5) : 1);\n      r1 = H.pick(radPool);\n      r2 = H.pick(radPool.filter(x => x !== r1 && _RAD.splitSqrt(x).rad !== _RAD.splitSqrt(r1).rad));\n    }\n\n    const t1 = _RAD.term(H, c1, 1, r1);\n    const t2 = _RAD.term(H, c2, 1, r2);\n    const p1 = _RAD.mul(H, outer, t1);\n    const p2 = _RAD.mul(H, outer, t2);\n    const corr = _RAD.exprFromTerms(H, [p1, p2]);\n\n    const outStr = _RAD.fmtRaw(outC, outR, false);\n    const binStr = _RAD.fmtBinom(c1, r1, c2, r2);\n    const exprStr = side === 'left' ? `${outStr}(${binStr})` : `(${binStr})\\\\times ${negOut ? `(${outStr})` : outStr}`;\n\n    // Plausible error: forgot to distribute to second term\n    const forgotSecond = _RAD.exprFromTerms(H, [p1, t2]);\n    const forgotFirst = _RAD.exprFromTerms(H, [t1, p2]);\n    const mc = _RAD.makeExprChoices5(H, corr, [\n      `$${_RAD.fmtExpr(forgotSecond)}$`,\n      `$${_RAD.fmtExpr(forgotFirst)}$`\n    ]);\n    const sol = `$${exprStr}=${_RAD.fmtTerm(p1)}${_RAD.fmtTerm(p2, true)}=${_RAD.fmtExpr(corr)}$`;\n    return { stem: `다음 식의 값을 고르시오.\\n$${exprStr}$`, choices: mc.choices, answer: mc.answer, solution: sol };\n  },\n\n  // 2. 분배법칙을 이용한 제곱근의 나눗셈\n  distDiv(PT, H, v) {\n    const negDiv = !!v.negDiv;\n    const intInside = !!v.intInside;\n    const exactDiv = !!v.exactDiv;\n\n    const divSgn = negDiv ? -1 : 1;\n    const divR = H.pick([2, 3, 5, 6, 7, 8, 10]);\n    const divT = _RAD.term(H, divSgn, 1, divR);\n\n    let c1, r1, c2, r2;\n    if (exactDiv) {\n      const m1 = H.pick([2, 3, 5, 6]);\n      const m2 = H.pick([2, 3, 5, 6, 7].filter(x => x !== m1));\n      c1 = H.randInt(2, 6); r1 = divR * m1;\n      c2 = H.pick([1, -1]) * H.randInt(2, 6); r2 = divR * m2;\n    } else if (intInside) {\n      const intFirst = H.randInt(0, 1) === 1;\n      if (intFirst) {\n        c1 = H.randInt(3, 9); r1 = 1;\n        c2 = H.pick([1, -1]) * H.randInt(1, 4); r2 = H.pick([2, 3, 5, 6, 7]);\n      } else {\n        c1 = H.randInt(2, 6); r1 = divR;\n        c2 = H.pick([1, -1]) * H.randInt(2, 6); r2 = 1;\n      }\n    } else {\n      c1 = H.randInt(1, 5);\n      c2 = H.pick([1, -1]) * H.randInt(1, 5);\n      const pool = [2, 3, 5, 6, 7, 10, 12, 13, 15, 18, 19, 24, 30, 41, 46];\n      r1 = H.pick(pool);\n      r2 = H.pick(pool.filter(x => x !== r1 && _RAD.splitSqrt(x).rad !== _RAD.splitSqrt(r1).rad));\n    }\n\n    const t1 = _RAD.term(H, c1, 1, r1);\n    const t2 = _RAD.term(H, c2, 1, r2);\n    const q1 = _RAD.div(H, t1, divT);\n    const q2 = _RAD.div(H, t2, divT);\n    const corr = _RAD.exprFromTerms(H, [q1, q2]);\n\n    const binStr = _RAD.fmtBinom(c1, r1, c2, r2);\n    const divStr = negDiv ? `(-\\\\sqrt{${divR}})` : `\\\\sqrt{${divR}}`;\n    const exprStr = `(${binStr})\\\\div ${divStr}`;\n\n    const wrongMul = _RAD.exprFromTerms(H, [_RAD.mul(H, t1, divT), _RAD.mul(H, t2, divT)]);\n    const mc = _RAD.makeExprChoices5(H, corr, [`$${_RAD.fmtExpr(wrongMul)}$`]);\n    const sol = `$${exprStr}=${_RAD.fmtTerm(q1)}${_RAD.fmtTerm(q2, true)}=${_RAD.fmtExpr(corr)}$`;\n    return { stem: `다음 식의 값을 고르시오.\\n$${exprStr}$`, choices: mc.choices, answer: mc.answer, solution: sol };\n  },\n\n  // 3. 분자가 두 항인 분수의 유리화\n  ratBinomNum(PT, H, v) {\n    const mode = v.mode || 'simpleDen';\n    const intInside = !!v.intInside;\n\n    let denC = 1, denR;\n    if (mode === 'coefDen') {\n      denC = H.randInt(2, 4);\n      denR = H.pick([2, 3, 5, 6, 8]);\n    } else if (mode === 'sqDen') {\n      denR = H.pick([8, 12, 18, 20, 24, 32, 48]);\n    } else {\n      denR = H.pick([2, 3, 5, 6, 7, 10, 14, 15]);\n    }\n    const denT = _RAD.term(H, denC, 1, denR);\n\n    let c1, r1, c2, r2;\n    if (intInside) {\n      const intFirst = H.randInt(0, 1) === 1;\n      if (intFirst) {\n        c1 = H.randInt(3, 13); r1 = 1;\n        c2 = H.pick([1, -1]) * H.randInt(1, 4); r2 = H.pick([2, 3, 5, 6, 7, 10]);\n      } else {\n        c1 = H.randInt(1, 5); r1 = H.pick([2, 3, 5, 6, 7, 12, 18]);\n        c2 = H.pick([1, -1]) * H.randInt(2, 9); r2 = 1;\n      }\n    } else {\n      c1 = H.randInt(1, 6);\n      c2 = H.pick([1, -1]) * H.randInt(1, 5);\n      const pool = [2, 3, 5, 6, 7, 8, 10, 12, 13, 15, 18, 24];\n      r1 = H.pick(pool);\n      r2 = H.pick(pool.filter(x => x !== r1 && _RAD.splitSqrt(x).rad !== _RAD.splitSqrt(r1).rad));\n    }\n\n    const t1 = _RAD.term(H, c1, 1, r1);\n    const t2 = _RAD.term(H, c2, 1, r2);\n    const q1 = _RAD.div(H, t1, denT);\n    const q2 = _RAD.div(H, t2, denT);\n    const corr = _RAD.exprFromTerms(H, [q1, q2]);\n\n    const numStr = _RAD.fmtBinom(c1, r1, c2, r2);\n    const denStr = _RAD.fmtRaw(denC, denR, false);\n    const exprStr = `\\\\dfrac{${numStr}}{${denStr}}`;\n\n    const wrongNoDen = _RAD.exprFromTerms(H, [_RAD.mul(H, t1, _RAD.term(H, 1, 1, denR)), _RAD.mul(H, t2, _RAD.term(H, 1, 1, denR))]);\n    const mc = _RAD.makeExprChoices5(H, corr, [`$${_RAD.fmtExpr(wrongNoDen)}$`]);\n    const sol = `$${exprStr}=\\\\dfrac{(${numStr})\\\\times\\\\sqrt{${denR}}}{${denC * denR}}=${_RAD.fmtExpr(corr)}$`;\n    return { stem: `다음 분수를 유리화한 결과를 고르시오.\\n$${exprStr}$`, choices: mc.choices, answer: mc.answer, solution: sol };\n  },\n\n  // 4. 제곱근의 사칙연산 혼합계산\n  mixCalc(PT, H, v) {\n    const mode = v.mode || 'twoDistMul';\n    let exprStr, corr, sol;\n\n    if (mode === 'divPlusRad') {\n      // (a\\sqrt{p} \\pm b\\sqrt{q}) \\div d\\sqrt{k} \\pm e\\sqrt{r}\n      const k = H.pick([2, 3, 5]);\n      const r1 = H.pick([2, 3, 5, 7].filter(x => x !== k));\n      const c1 = H.randInt(1, 5), c2 = H.pick([1, -1]) * H.randInt(1, 4);\n      const p = k * r1, q = k;\n      const d = H.pick([1, 1, 2, 3]);\n      const e = H.pick([1, -1]) * H.randInt(1, 5);\n      const eRad = H.pick([r1, r1 * 4]);\n      const divT = _RAD.term(H, d, 1, k);\n      const part1 = _RAD.exprDivTerm(H, [_RAD.term(H, c1, 1, p), _RAD.term(H, c2, 1, q)], divT);\n      const part2 = [_RAD.term(H, e, 1, eRad)];\n      corr = _RAD.exprAdd(H, part1, part2);\n      const bin = _RAD.fmtBinom(c1, p, c2, q);\n      exprStr = `(${bin})\\\\div ${_RAD.fmtRaw(d, k)}${_RAD.fmtRaw(e, eRad, true)}`;\n      sol = `$${exprStr}=(${_RAD.fmtExpr(part1)})${_RAD.fmtTerm(part2[0], true)}=${_RAD.fmtExpr(corr)}$`;\n    } else if (mode === 'twoDistMul') {\n      // a1\\sqrt{k1}(t1 \\pm t2) \\pm a2\\sqrt{k2}(t3 \\pm t4)\n      const k1 = H.pick([2, 3, 5]);\n      const k2 = H.pick([2, 3, 5].filter(x => x !== k1));\n      const a1 = H.randInt(1, 4), a2 = H.pick([1, -1]) * H.randInt(1, 4);\n      const c1 = H.randInt(1, 3), r1 = k1;\n      const c2 = H.pick([1, -1]) * H.randInt(1, 3), r2 = k2;\n      const c3 = H.randInt(1, 3), r3 = k1;\n      const c4 = H.pick([1, -1]) * H.randInt(1, 3), r4 = k2;\n      const p1 = _RAD.exprMulTerm(H, [_RAD.term(H, c1, 1, r1), _RAD.term(H, c2, 1, r2)], _RAD.term(H, a1, 1, k1));\n      const p2 = _RAD.exprMulTerm(H, [_RAD.term(H, c3, 1, r3), _RAD.term(H, c4, 1, r4)], _RAD.term(H, a2, 1, k2));\n      corr = _RAD.exprAdd(H, p1, p2);\n      exprStr = `${_RAD.fmtRaw(a1, k1)}(${_RAD.fmtBinom(c1, r1, c2, r2)})${_RAD.fmtRaw(a2, k2, true)}(${_RAD.fmtBinom(c3, r3, c4, r4)})`;\n      sol = `$${exprStr}=${_RAD.fmtExpr(p1)}+(${_RAD.fmtExpr(p2)})=${_RAD.fmtExpr(corr)}$`;\n    } else if (mode === 'radPlusDistMul') {\n      // a\\sqrt{m} \\pm \\sqrt{k}(b\\sqrt{p} \\pm c\\sqrt{q})\n      const r = H.pick([2, 3, 5]);\n      const m = H.pick([4, 9, 16]) * r;\n      const a = H.pick([1, -1]) * H.randInt(1, 3);\n      const k = H.pick([2, 3, 5, 6].filter(x => x !== r));\n      const sgn = H.pick([1, -1]);\n      const b = H.randInt(1, 4), p = k * r;\n      const c = H.pick([1, -1]) * H.randInt(1, 4), q = H.pick([2, 3, 5].filter(x => x !== r));\n      const part1 = [_RAD.term(H, a, 1, m)];\n      const part2 = _RAD.exprMulTerm(H, [_RAD.term(H, b, 1, p), _RAD.term(H, c, 1, q)], _RAD.term(H, sgn, 1, k));\n      corr = _RAD.exprAdd(H, part1, part2);\n      exprStr = `${_RAD.fmtRaw(a, m)}${sgn > 0 ? '+' : '-'}\\\\sqrt{${k}}(${_RAD.fmtBinom(b, p, c, q)})`;\n      sol = `$${exprStr}=${_RAD.fmtTerm(part1[0])}+(${_RAD.fmtExpr(part2)})=${_RAD.fmtExpr(corr)}$`;\n    } else if (mode === 'divPlusDistMul') {\n      // (b\\sqrt{p} \\pm c\\sqrt{q}) \\div \\sqrt{k1} \\pm \\sqrt{k2}(d\\sqrt{r1} \\pm e\\sqrt{r2})\n      const k1 = H.pick([2, 3, 5]);\n      const k2 = H.pick([2, 3, 5].filter(x => x !== k1));\n      const b = H.randInt(1, 4), p = k1 * k2 * H.pick([1, 2]);\n      const c = H.pick([1, -1]) * H.randInt(1, 4), q = k1 * H.pick([1, 3]);\n      const sgn = H.pick([1, -1]);\n      const d = H.randInt(1, 3), r1 = k2;\n      const e = H.pick([1, -1]) * H.randInt(1, 3), r2 = k1;\n      const part1 = _RAD.exprDivTerm(H, [_RAD.term(H, b, 1, p), _RAD.term(H, c, 1, q)], _RAD.term(H, 1, 1, k1));\n      const part2 = _RAD.exprMulTerm(H, [_RAD.term(H, d, 1, r1), _RAD.term(H, e, 1, r2)], _RAD.term(H, sgn, 1, k2));\n      corr = _RAD.exprAdd(H, part1, part2);\n      exprStr = `(${_RAD.fmtBinom(b, p, c, q)})\\\\div\\\\sqrt{${k1}}${sgn > 0 ? '+' : '-'}\\\\sqrt{${k2}}(${_RAD.fmtBinom(d, r1, e, r2)})`;\n      sol = `$${exprStr}=(${_RAD.fmtExpr(part1)})+(${_RAD.fmtExpr(part2)})=${_RAD.fmtExpr(corr)}$`;\n    } else if (mode === 'ratPlusDistMul') {\n      // a/\\sqrt{k1} - b\\sqrt{k2}(c - d\\sqrt{k1}) + e\\sqrt{k1}\n      const k1 = H.pick([2, 3, 5]);\n      const k2 = H.pick([2, 3, 5].filter(x => x !== k1));\n      const a = H.randInt(3, 15);\n      const b = H.randInt(1, 3);\n      const c = H.randInt(1, 4);\n      const d = H.pick([1, -1]) * H.randInt(1, 3);\n      const e = H.pick([1, -1]) * H.randInt(1, 4);\n      const p1 = [_RAD.div(H, _RAD.term(H, a, 1, 1), _RAD.term(H, 1, 1, k1))];\n      const p2 = _RAD.exprMulTerm(H, [_RAD.term(H, c, 1, 1), _RAD.term(H, d, 1, k1)], _RAD.term(H, -b, 1, k2));\n      const p3 = [_RAD.term(H, e, 1, k1)];\n      corr = _RAD.exprAdd(H, _RAD.exprAdd(H, p1, p2), p3);\n      exprStr = `\\\\dfrac{${a}}{\\\\sqrt{${k1}}}-${b === 1 ? '' : b}\\\\sqrt{${k2}}(${_RAD.fmtBinom(c, 1, d, k1)})${_RAD.fmtRaw(e, k1, true)}`;\n      sol = `$${exprStr}=${_RAD.fmtExpr(p1)}+(${_RAD.fmtExpr(p2)})${_RAD.fmtTerm(p3[0], true)}=${_RAD.fmtExpr(corr)}$`;\n    } else {\n      // twoDiv: (b\\sqrt{p} \\pm c\\sqrt{q})\\div\\sqrt{k1} \\pm (d\\sqrt{r} \\pm e\\sqrt{s})\\div\\sqrt{k2}\n      const k1 = H.pick([2, 3, 5]);\n      const k2 = H.pick([2, 3, 5].filter(x => x !== k1));\n      const b = H.randInt(1, 4), p = k1 * H.pick([3, 4, 5, 7]);\n      const c = H.pick([1, -1]) * H.randInt(1, 4), q = H.pick([1, 2, 3, 5]);\n      const sgn = H.pick([1, -1]);\n      const d = H.randInt(1, 4), r = k2 * H.pick([2, 3, 4]);\n      const e = H.pick([1, -1]) * H.randInt(1, 4), s = k2 * H.pick([1, 3, 5]);\n      const p1 = _RAD.exprDivTerm(H, [_RAD.term(H, b, 1, p), _RAD.term(H, c, 1, q)], _RAD.term(H, 1, 1, k1));\n      const p2 = _RAD.exprDivTerm(H, [_RAD.term(H, d, 1, r), _RAD.term(H, e, 1, s)], _RAD.term(H, sgn, 1, k2));\n      corr = _RAD.exprAdd(H, p1, p2);\n      exprStr = `(${_RAD.fmtBinom(b, p, c, q)})\\\\div\\\\sqrt{${k1}}${sgn > 0 ? '+' : '-'}(${_RAD.fmtBinom(d, r, e, s)})\\\\div\\\\sqrt{${k2}}`;\n      sol = `$${exprStr}=(${_RAD.fmtExpr(p1)})+(${_RAD.fmtExpr(p2)})=${_RAD.fmtExpr(corr)}$`;\n    }\n\n    const mc = _RAD.makeExprChoices5(H, corr);\n    return { stem: `다음 식의 값을 고르시오.\\n$${exprStr}$`, choices: mc.choices, answer: mc.answer, solution: sol };\n  }\n};"+'\n}')(S,S);
const FN={};
FN["y91020111"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"distMul\"](PT, H, {\"side\":\"left\",\"negOut\":false,\"negFirst\":false,\"intInside\":true,\"hasCoef\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020112"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"distDiv\"](PT, H, {\"negDiv\":false,\"intInside\":false,\"exactDiv\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020113"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"distMul\"](PT, H, {\"side\":\"left\",\"negOut\":false,\"negFirst\":false,\"intInside\":false,\"hasCoef\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020114"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"distMul\"](PT, H, {\"side\":\"left\",\"negOut\":false,\"negFirst\":false,\"intInside\":false,\"hasCoef\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020115"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"distMul\"](PT, H, {\"side\":\"left\",\"negOut\":false,\"negFirst\":false,\"intInside\":true,\"hasCoef\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020116"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"distMul\"](PT, H, {\"side\":\"right\",\"negOut\":false,\"negFirst\":false,\"intInside\":false,\"hasCoef\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020117"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"distMul\"](PT, H, {\"side\":\"right\",\"negOut\":false,\"negFirst\":false,\"intInside\":false,\"hasCoef\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020118"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"distDiv\"](PT, H, {\"negDiv\":false,\"intInside\":true,\"exactDiv\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020119"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"distDiv\"](PT, H, {\"negDiv\":true,\"intInside\":false,\"exactDiv\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020120"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"distMul\"](PT, H, {\"side\":\"left\",\"negOut\":true,\"negFirst\":false,\"intInside\":false,\"hasCoef\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020121"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"distMul\"](PT, H, {\"side\":\"left\",\"negOut\":true,\"negFirst\":false,\"intInside\":false,\"hasCoef\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020122"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"distMul\"](PT, H, {\"side\":\"right\",\"negOut\":false,\"negFirst\":true,\"intInside\":false,\"hasCoef\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020123"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"distDiv\"](PT, H, {\"negDiv\":false,\"intInside\":false,\"exactDiv\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020124"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratBinomNum\"](PT, H, {\"mode\":\"simpleDen\",\"intInside\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020125"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratBinomNum\"](PT, H, {\"mode\":\"sqDen\",\"intInside\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020126"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratBinomNum\"](PT, H, {\"mode\":\"coefDen\",\"intInside\":false});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020127"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratBinomNum\"](PT, H, {\"mode\":\"simpleDen\",\"intInside\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020128"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"ratBinomNum\"](PT, H, {\"mode\":\"coefDen\",\"intInside\":true});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020129"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mixCalc\"](PT, H, {\"mode\":\"divPlusRad\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020130"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mixCalc\"](PT, H, {\"mode\":\"twoDistMul\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020131"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mixCalc\"](PT, H, {\"mode\":\"ratPlusDistMul\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020132"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mixCalc\"](PT, H, {\"mode\":\"divPlusDistMul\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020133"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mixCalc\"](PT, H, {\"mode\":\"twoDiv\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
FN["y91020134"]=new Function('S','globalThis','with(S){return ('+"function() {\nconst __q = (function() {\nreturn F[\"mixCalc\"](PT, H, {\"mode\":\"radPlusDistMul\"});\n})();\nif (__q && typeof __q === 'object' && Array.isArray(__q.choices) && __q.choices.length && /^\\s*[1-5](\\s*,\\s*[1-5])*\\s*$/.test(String(__q.answer))) {\n  __q.answer = String(__q.answer).split(',').map(x => '①②③④⑤'[parseInt(x.trim(), 10) - 1]).join(',');\n}\nif (__q && typeof __q === 'object' && !__q.figure && !__q.figure_svg && typeof __q.svg === 'string' && __q.svg) __q.figure = __q.svg;\nreturn __q;\n}"+')}')(S,S);
const T=Object.keys(FN).map(id=>({id}));const NUM='①②③④⑤';
REGISTER({unit:"m3_radical",types:T,make(t,seed){S.H.setSeed(seed);const q=FN[t]();
 const r={question:String(q.stem||q.question||'').replace(/\$\$/g,'$'),solution:String(q.solution||'').replace(/\$\$/g,'$'),answer:q.answer};
 const fig=q.figure||q.svg;if(fig)r.figure=fig;
 if(q.choices&&q.choices.length){r.choices=q.choices;const a=String(q.answer).split(',').map(x=>NUM.indexOf(x.trim())+1);r.answer=a.length===1?a[0]:String(q.answer);}
 else if(/^-?\d+(\.\d+)?$/.test(String(q.answer)))r.answer=Number(q.answer);
 return r;}});})();
})(REGISTER,H);
