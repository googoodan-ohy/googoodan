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

