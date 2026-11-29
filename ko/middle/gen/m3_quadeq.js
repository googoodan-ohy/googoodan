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


  ;


  ;


  ;


  ;


  ;


  ;


  T.push({
    id: 'x19m3quadeq08',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const p = R.nz(-7, 7);
        const q = R.int(2, 30);
        const c = p * p - q;
        if (c === 0) return this.gen(R);
        const eq = H.poly([[1, 'x^{2}'], [2 * p, 'x'], [c, '']]) + '=0';
        const sq = H.poly([[1, 'x'], [p, '']]);
        const isPlus = R.int(0, 1) === 0;
        const a = isPlus ? p : -p;
        const form = isPlus ? '(x+a)^{2}=b' : '(x-a)^{2}=b';
        const askProd = R.int(0, 1) === 0;
        const ans = askProd ? a * q : a + q;
        const askStr = askProd ? 'ab' : 'a+b';
        return {
          question: `이차방정식 $${eq}$${H.josa(eq, '을를')} $${form}$의 꼴로 나타낼 때, 두 상수 $a$, $b$에 대하여 $${askStr}$의 값을 구하세요.`,
          answer: ans,
          solution: `상수항을 이항한 뒤 양변에 $${p * p}$${H.josa(p * p, '을를')} 더하면 $(${sq})^{2}=${q}$이다. 따라서 $a=${a}$, $b=${q}$이므로 $${askStr}=${ans}$이다.`
        };
      } else if (mode === 1) {

        const k = R.pick([1, 2]);
        const p = R.nz(-5, 5);
        const q = R.int(3, 20);

        const n = R.nz(-5, 5);
        const m = k * (2 * p - n);
        if (m === 0) return this.gen(R);
        const c = k * (p * p - q);
        const d = m * n - c;
        const p1 = H.poly([[k, 'x'], [m, '']]), p2 = H.poly([[1, 'x'], [n, '']]);
        const eq = `(${p1})(${p2})=${d}`;
        const stdEq = H.poly([[1, 'x^{2}'], [2 * p, 'x'], [p * p - q, '']]) + '=0';
        const sq = H.poly([[1, 'x'], [p, '']]);
        const ans = q - p;
        return {
          question: `이차방정식 $${eq}$${H.josa(eq, '을를')} $(x+p)^{2}=q$의 꼴로 고칠 때, 두 상수 $p$, $q$에 대하여 $q-p$의 값을 구하세요.`,
          answer: ans,
          solution: `주어진 방정식을 전개하여 이차항의 계수를 $1$로 만들면 $${stdEq}$이다. 이를 완전제곱식 꼴로 고치면 $(${sq})^{2}=${q}$이므로 $p=${p}$, $q=${q}$이고 $q-p=${q}-${H.par(p)}=${ans}$이다.`
        };
      } else {

        const b = R.pick([-9, -7, -5, -3, 3, 5, 7, 9]);
        const c = R.nz(-6, 6);
        const eq = H.poly([[1, 'x^{2}'], [b, 'x'], [c, '']]) + '=0';

        const qNum = b * b - 4 * c;
        const ans = 2 * b + qNum;
        const pTex = H.frac(b, 2), qTex = H.frac(qNum, 4);
        const sq = `x${H.sign(pTex)}`;
        return {
          question: `이차방정식 $${eq}$${H.josa(eq, '을를')} $(x+p)^{2}=q$의 꼴로 나타낼 때, 두 상수 $p$, $q$에 대하여 $4(p+q)$의 값을 구하세요.`,
          answer: ans,
          solution: `상수항을 이항하고 양변에 $\\left(${pTex}\\right)^{2}=${H.frac(b * b, 4)}$${H.josa(H.frac(b * b, 4), '을를')} 더하면 $\\left(${sq}\\right)^{2}=${qTex}$이다. 따라서 $p=${pTex}$, $q=${qTex}$이므로 $4(p+q)=4\\times\\left(${pTex}${H.sign(qTex)}\\right)=${ans}$이다.`
        };
      }
    }
  });

  return {
    unit: 'm3_quadeq',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["x19m3quadeq08"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
    id: 'm3quadeqa4802',
    gen(R) {
      const r1 = R.nz(-6, 6);
      const m = R.pick([2, 3]);
      const k = R.nz(-5, 5);
      const d = R.nz(-4, 4);
      const b = m * k + d;
      const r2 = -b - r1;
      const c = r1 * r2;
      const bExpr = `(${H.poly([[m, 'k'], [d, '']])})x`;
      const eq = `x^{2}+${bExpr}${H.sign(c)}=0`;
      const askMode = R.int(0, 1);
      if (askMode === 0) {
        const ans = `$k=${k}$, 다른 한 근: $${r2}$`;
        const w = [
          `$k=${-k}$, 다른 한 근: $${r2}$`,
          `$k=${k}$, 다른 한 근: $${-r2}$`,
          `$k=${-k}$, 다른 한 근: $${-r2}$`,
          `$k=${k + 1}$, 다른 한 근: $${r2 - 1}$`,
          `$k=${r2}$, 다른 한 근: $${k}$`,
          `$k=${k - 1}$, 다른 한 근: $${r2 + 1}$`
        ];
        const ch = H.choices(R, ans, w);
        const question = `이차방정식 $${eq}$의 한 근이 ${H.m(r1)}일 때, 상수 $k$의 값과 다른 한 근을 바르게 짝지은 것을 고르세요.`;
        const solution = `$x=${r1}$을 대입하면 $${r1 * r1}${H.sign(r1)}(${H.poly([[m, 'k'], [d, '']])})${H.sign(c)}=0$에서 $k=${k}$이다. 따라서 방정식은 $${H.poly([[1, 'x^{2}'], [b, 'x'], [c, '']])}=0$, $(x${H.sign(-r1)})(x${H.sign(-r2)})=0$이므로 다른 한 근은 $${r2}$이다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution };
      } else {
        const sumAns = k + r2;
        const question = `이차방정식 $${eq}$의 한 근이 ${H.m(r1)}일 때, 상수 $k$의 값과 다른 한 근의 합을 구하세요.`;
        const solution = `$x=${r1}$을 대입하면 $${r1 * r1}${H.sign(r1)}(${H.poly([[m, 'k'], [d, '']])})${H.sign(c)}=0$에서 $k=${k}$이다. 방정식은 $${H.poly([[1, 'x^{2}'], [b, 'x'], [c, '']])}=0$이므로 다른 한 근은 $${r2}$이고, 구하는 합은 $${k}+${H.par(r2)}=${sumAns}$이다.`;
        return { question, answer: sumAns, solution };
      }
    }
  });

  return {
    unit: 'm3_quadeq',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m3quadeqa4802"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
    id: 'm3quadeq01', gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const a = R.int(2, 6), b = R.nz(-8, 8), c = R.nz(-9, 9);
        const d = R.nz(-7, 7), e = R.int(2, 5);
        const cor = `$${H.poly([[a, 'x^{2}'], [b, 'x'], [c, '']])}=0$`;
        const w1 = `$${H.poly([[a, 'x^{2}'], [b, 'x']])}=${a}x^{2}$`;
        const w2 = `$${H.poly([[b, 'x'], [c, '']])}=0$`;
        const w3 = `$${H.poly([[e, 'x']])}+\\frac{1}{x}=${H.poly([[a, 'x^{2}'], [e, 'x']])}$`;
        const w4 = `$${H.poly([[1, 'x^{2}'], [d, 'x'], [c, '']])}$`;
        const w5 = `$x^{3}${H.sign(b)}x^{2}=x^{3}${H.sign(c)}$`;
        const ch = H.choices(R, cor, [w1, w2, w3, w4, w5]);
        return {
          question: `다음 중 $x$에 대한 이차방정식인 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `우변의 모든 항을 좌변으로 이항하여 정리했을 때 $(x\\text{에 대한 이차식})=0$의 꼴이 되는 것은 ${cor}이다.`
        };
      }
      if (mode === 2) {
        const p = R.nz(-6, 6), q = R.nz(-6, 6);
        const r = R.int(1, 4), s = R.nz(-8, 8);
        const B = p + q - r, C = p * q - s;
        const lhs = `(${H.poly([[1, 'x'], [p, '']])})(${H.poly([[1, 'x'], [q, '']])})`;
        const rhs = H.poly([[r, 'x'], [s, '']]);
        const ans = 1 - B;
        return {
          question: `이차방정식 ${H.m(lhs + '=' + rhs, '을를')} $${H.poly([['a', 'x^{2}'], ['b', 'x'], [C, '']])}=0$의 꼴로 나타낼 때, 상수 $a$, $b$에 대하여 $a-b$의 값을 구하세요.`,
          answer: ans,
          solution: `주어진 등식을 전개하여 정리하면 $${H.poly([[1, 'x^{2}'], [B, 'x'], [C, '']])}=0$이므로 $a=1$, $b=${B}$에서 $a-b=${ans}$이다.`
        };
      }
      const k = R.nz(-8, 8), b1 = R.nz(-7, 7), c1 = R.nz(-9, 9), b2 = R.nz(-7, 7), c2 = R.nz(-9, 9);
      const lhs = `ax^{2}${H.sign(b1)}x${H.sign(c1)}`;
      const rhs = H.poly([[k, 'x^{2}'], [b2, 'x'], [c2, '']]);
      return {
        question: `${H.m(lhs + '=' + rhs, '이가')} $x$에 대한 이차방정식일 때, 상수 $a$의 값이 될 수 없는 수를 구하세요.`,
        answer: k,
        solution: `우변의 항을 모두 좌변으로 이항하여 정리하면 $(a${H.sign(-k)})x^{2}${H.sign(b1 - b2)}x${H.sign(c1 - c2)}=0$이고, 이차방정식이 되려면 $x^{2}$의 계수가 $0$이 아니어야 하므로 $a \\ne ${k}$에서 될 수 없는 수는 $${k}$이다.`
      };
    }
  });


  T.push({
    id: 'm3quadeq02', gen(R) {
      const mode = R.int(1, 2);
      if (mode === 1) {
        const r1 = R.nz(-6, 6), r2 = R.nz(-6, 6);
        const eqCor = `$${H.poly([[1, 'x^{2}'], [-(r1 + r2), 'x'], [r1 * r2, '']])}=0 \\quad [${r1}]$`;
        const wlist = [];
        for (let i = 0; i < 8; i++) {
          const a = R.nz(-6, 6), b = R.nz(-6, 6);
          let x0 = R.nz(-6, 6);
          if (x0 === a || x0 === b) x0 = a + 1 || a - 1;
          wlist.push(`$${H.poly([[1, 'x^{2}'], [-(a + b), 'x'], [a * b, '']])}=0 \\quad [${x0}]$`);
        }
        const ch = H.choices(R, eqCor, wlist);
        return {
          question: `다음 중 $[ \\quad ]$ 안의 수가 주어진 이차방정식의 해인 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `이차방정식 $${H.poly([[1, 'x^{2}'], [-(r1 + r2), 'x'], [r1 * r2, '']])}=0$에 $x=${r1}$을 대입하면 등식이 성립하므로 정답은 ${eqCor}이다.`
        };
      }
      const r1 = R.int(-3, 4);
      let r2 = R.int(-5, 5);
      while (r2 >= -3 && r2 <= 4) r2 = R.pick([-6, -5, -4, 5, 6, 7]);
      const B = -(r1 + r2), C = r1 * r2;
      const eq = `${H.poly([[1, 'x^{2}'], [B, 'x'], [C, '']])}=0`;
      const setStr = `$-3, -2, -1, 0, 1, 2, 3, 4$`;
      return {
        question: `$x$의 값이 ${setStr}일 때, 이차방정식 ${H.m(eq, '의')} 해를 구하세요.`,
        answer: r1,
        solution: `주어진 $x$의 값 중 이차방정식 $${eq}$에 대입하여 등식이 성립하는 것은 $x=${r1}$이다.`
      };
    }
  });


  T.push({
    id: 'm3quadeq03', gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const r = R.nz(-6, 6), b = R.nz(-8, 8);
        const a = -(r * r + b * r);
        const eq = `${H.poly([[1, 'x^{2}'], [b, 'x']])}+a=0`;
        return {
          question: `이차방정식 ${H.m(eq, '의')} 한 근이 $x=${r}$일 때, 상수 $a$의 값을 구하세요.`,
          answer: a,
          solution: `이차방정식 $${eq}$에 $x=${r}$을 대입하면 $${H.par(r)}^{2}${b > 0 ? '+' + b : b} \\times ${H.par(r)}+a=0$이므로 $a=${a}$이다.`
        };
      }
      if (mode === 2) {
        const r = R.nz(-5, 5), a = R.nz(-4, 4), b = R.nz(-7, 7);
        const c = -(a * r * r + b * r);
        const eq = `ax^{2}${H.sign(b)}x${c === 0 ? '' : H.sign(c)}=0`;
        return {
          question: `이차방정식 ${H.m(eq, '의')} 한 해가 $x=${r}$일 때, 상수 $a$의 값을 구하세요.`,
          answer: a,
          solution: `이차방정식 $${eq}$에 $x=${r}$을 대입하면 $${r * r}a${H.sign(b * r + c)}=0$이므로 $a=${a}$이다.`
        };
      }
      const p = R.int(1, 3), b = R.nz(-9, 9), c = R.nz(-9, 9), k = R.int(1, 3), d = R.nz(-9, 9);
      const vSym = R.pick(['a', 'p', 'k']);
      const eq = `${H.poly([[p, 'x^{2}'], [b, 'x'], [c, '']])}=0`;
      const target = `${H.poly([[p * k, vSym + '^{2}'], [b * k, vSym], [d, '']])}`;
      const ans = -c * k + d;
      return {
        question: `이차방정식 ${H.m(eq, '의')} 한 근이 ${H.m(vSym, '일')} 때, ${H.m(target, '의')} 값을 구하세요.`,
        answer: ans,
        solution: `이차방정식 $${eq}$에 $x=${vSym}$을 대입하면 $${H.poly([[p, vSym + '^{2}'], [b, vSym]])}=${-c}$이므로 $${target}=${k} \\times ${H.par(-c)}${H.sign(d)}=${ans}$이다.`
      };
    }
  });


  T.push({
    id: 'm3quadeq04', gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const a = R.int(1, 4), b = R.nz(-9, 9), c = R.nz(-9, 9);
        if (b * 1 === c * a) return this.gen(R);
        const f1 = H.poly([[a, 'x'], [-b, '']]), f2 = H.poly([[1, 'x'], [-c, '']]);
        const r1 = H.frac(b, a), r2 = String(c);
        const cor = `$x=${r1}$ 또는 $x=${r2}$`;
        const w1 = `$x=${H.frac(-b, a)}$ 또는 $x=${-c}$`;
        const w2 = `$x=${H.frac(-b, a)}$ 또는 $x=${r2}$`;
        const w3 = `$x=${r1}$ 또는 $x=${-c}$`;
        const w4 = `$x=${b}$ 또는 $x=${r2}$`;
        const w5 = `$x=${-b}$ 또는 $x=${-c}$`;
        const w6 = `$x=${H.frac(b, a + 1)}$ 또는 $x=${c + 1}$`;
        const ch = H.choices(R, cor, [w1, w2, w3, w4, w5, w6]);
        return {
          question: `이차방정식 $(${f1})(${f2})=0$의 해를 구하세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$${f1}=0$ 또는 $${f2}=0$에서 해는 ${cor}이다.`
        };
      }
      if (mode === 2) {
        const r1 = R.nz(-9, 9);
        let r2 = R.nz(-9, 9);
        while (r2 === r1 || r2 === -r1) r2 = R.nz(-9, 9);
        const eq = `${H.poly([[1, 'x^{2}'], [-(r1 + r2), 'x'], [r1 * r2, '']])}=0`;
        const cor = `$x=${r1}$ 또는 $x=${r2}$`;
        const w1 = `$x=${-r1}$ 또는 $x=${-r2}$`;
        const w2 = `$x=${-r1}$ 또는 $x=${r2}$`;
        const w3 = `$x=${r1}$ 또는 $x=${-r2}$`;
        const w4 = `$x=${r1 + 1}$ 또는 $x=${r2 - 1}$`;
        const w5 = `$x=${r1 - 1}$ 또는 $x=${r2 + 1}$`;
        const ch = H.choices(R, cor, [w1, w2, w3, w4, w5]);
        return {
          question: `이차방정식 ${H.m(eq, '의')} 해를 구하세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `좌변을 인수분해하면 $(${H.poly([[1, 'x'], [-r1, '']])})(${H.poly([[1, 'x'], [-r2, '']])})=0$이므로 해는 ${cor}이다.`
        };
      }
      const r1 = R.int(-8, 2), r2 = R.int(3, 9);
      const p = R.int(-5, 5), q = R.int(-5, 5);
      const B = -(r1 + r2), C = r1 * r2;
      const dB = p + q - B, dC = p * q - C;
      const lhs = `(${H.poly([[1, 'x'], [p, '']])})(${H.poly([[1, 'x'], [q, '']])})`;
      const rhs = H.poly([[dB, 'x'], [dC, '']]);
      return {
        question: `이차방정식 ${H.m(lhs + '=' + rhs, '의')} 두 근 중 큰 근을 구하세요.`,
        answer: r2,
        solution: `주어진 방정식을 정리하면 $${H.poly([[1, 'x^{2}'], [B, 'x'], [C, '']])}=0$, 즉 $(${H.poly([[1, 'x'], [-r1, '']])})(${H.poly([[1, 'x'], [-r2, '']])})=0$이므로 두 근 $x=${r1}$, $x=${r2}$ 중 큰 근은 $${r2}$이다.`
      };
    }
  });


  T.push({
    id: 'm3quadeq05', gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const r1 = R.nz(-8, 8);
        let r2 = R.nz(-8, 8);
        while (r2 === r1) r2 = R.nz(-8, 8);
        const B = -(r1 + r2), C = r1 * r2;
        const eq = `${H.poly([[1, 'x^{2}'], [B, 'x']])}+a=0`;
        return {
          question: `이차방정식 ${H.m(eq, '의')} 한 근이 $x=${r1}$일 때, 다른 한 근을 구하세요. (단, $a$는 상수)`,
          answer: r2,
          solution: `$x=${r1}$을 대입하면 $a=${C}$이고, $${H.poly([[1, 'x^{2}'], [B, 'x'], [C, '']])}=0$을 인수분해하면 $(${H.poly([[1, 'x'], [-r1, '']])})(${H.poly([[1, 'x'], [-r2, '']])})=0$이므로 다른 한 근은 $x=${r2}$이다.`
        };
      }
      if (mode === 2) {
        const r1 = R.nz(-7, 7), k = R.nz(-4, 4);
        let r2 = R.nz(-7, 7) * k;
        while (r2 === r1 || (r1 + r2) % k !== 0) r2 += k;
        const a = -(r1 + r2) / k, C = r1 * r2;
        const eq = `x^{2}${k === 1 ? '+a' : k === -1 ? '-a' : H.sign(k) + 'a'}x${H.sign(C)}=0`;
        return {
          question: `이차방정식 ${H.m(eq, '의')} 한 근이 $x=${r1}$일 때, 다른 한 근을 구하세요. (단, $a$는 상수)`,
          answer: r2,
          solution: `$x=${r1}$을 대입하면 $a=${a}$이므로 $${H.poly([[1, 'x^{2}'], [k * a, 'x'], [C, '']])}=0$을 풀면 다른 한 근은 $x=${r2}$이다.`
        };
      }
      const k = R.nz(-6, 6);
      const r1 = R.pick([1, 2, 3, -1, -2]);
      while (r1 === k) return this.gen(R);
      const a = (r1 * r1) / (r1 - k);
      if (!Number.isInteger(a) || a === 0) return this.gen(R);
      const r2 = -k * a / r1;
      const eq = `x^{2}-ax${H.sign(k)}a=0`;
      return {
        question: `이차방정식 ${H.m(eq, '의')} 한 근이 $x=${r1}$일 때, 다른 한 근을 구하세요. (단, $a$는 상수)`,
        answer: r2,
        solution: `$x=${r1}$을 대입하면 $a=${a}$이므로 $${H.poly([[1, 'x^{2}'], [-a, 'x'], [k * a, '']])}=0$에서 다른 한 근은 $x=${r2}$이다.`
      };
    }
  });


  T.push({
    id: 'm3quadeq06', gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const r = R.nz(-12, 12);
        const eq = `${H.poly([[1, 'x^{2}'], [-2 * r, 'x'], [r * r, '']])}=0`;
        return {
          question: `이차방정식 ${H.m(eq, '의')} 해인 중근 $x$의 값을 구하세요.`,
          answer: r,
          solution: `좌변을 인수분해하면 $(${H.poly([[1, 'x'], [-r, '']])})^{2}=0$이므로 중근은 $x=${r}$이다.`
        };
      }
      if (mode === 2) {
        const m = R.nz(-8, 8), d = R.int(-15, 15);
        const k = m * m - d;
        const eq = `${H.poly([[1, 'x^{2}'], [2 * m, 'x'], [d, '']])}+k=0`;
        return {
          question: `이차방정식 ${H.m(eq, '이가')} 중근을 가질 때, 상수 $k$의 값을 구하세요.`,
          answer: k,
          solution: `이차방정식이 중근을 가지려면 상수항이 $\\left(\\frac{${2 * m}}{2}\\right)^{2}=${m * m}$이어야 하므로 $${d}+k=${m * m}$에서 $k=${k}$이다.`
        };
      }
      const p = R.int(1, 4), q = R.int(2, 7);
      const sgn = R.pick([1, -1]);
      const a = sgn * 2 * p * q;
      const cond = sgn > 0 ? 'a > 0' : 'a < 0';
      const eq = `${H.poly([[p * p, 'x^{2}']])}+ax+${q * q}=0`;
      return {
        question: `이차방정식 ${H.m(eq, '이가')} 중근을 가질 때, 상수 $a$의 값을 구하세요. (단, $${cond}$)`,
        answer: a,
        solution: `좌변이 $(${H.poly([[p, 'x'], [sgn * q, '']])})^{2}=0$의 꼴이 되어야 하고 $${cond}$이므로 $a=${a}$이다.`
      };
    }
  });


  T.push({
    id: 'm3quadeq07', gen(R) {
      const r = R.nz(-7, 7);
      let r1 = R.nz(-7, 7), r2 = R.nz(-7, 7);
      while (r1 === r) r1 = R.nz(-8, 8);
      while (r2 === r || r2 === r1) r2 = R.nz(-8, 8);
      const a1 = R.int(1, 2), a2 = R.int(1, 3);
      const eq1 = `${H.poly([[a1, 'x^{2}'], [-a1 * (r + r1), 'x'], [a1 * r * r1, '']])}=0`;
      const eq2 = `${H.poly([[a2, 'x^{2}'], [-a2 * (r + r2), 'x'], [a2 * r * r2, '']])}=0`;
      return {
        question: `두 이차방정식 ${H.m(eq1, '과와')} ${H.m(eq2, '의')} 공통인 해를 구하세요.`,
        answer: r,
        solution: `$${eq1}$의 해는 $x=${r}$ 또는 $x=${r1}$이고, $${eq2}$의 해는 $x=${r}$ 또는 $x=${r2}$이므로 공통인 해는 $x=${r}$이다.`
      };
    }
  });


  T.push({
    id: 'm3quadeq08', gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const a = R.int(2, 5), p = R.nz(-6, 6);
        const k = R.pick([2, 3, 5, 6, 7, 10, 11]);
        const lhs = `${a * a}(${H.poly([[1, 'x'], [-p, '']])})^{2}=${k}`;
        const cor = `$x=\\frac{${a * p} \\pm \\sqrt{${k}}}{${a}}$`;
        const w1 = `$x=\\frac{${-a * p} \\pm \\sqrt{${k}}}{${a}}$`;
        const w2 = `$x=${p} \\pm \\sqrt{${k}}$`;
        const w3 = `$x=${-p} \\pm \\sqrt{${k}}$`;
        const w4 = `$x=\\frac{${p} \\pm \\sqrt{${k}}}{${a}}$`;
        const w5 = `$x=\\frac{${-p} \\pm \\sqrt{${k}}}{${a}}$`;
        const ch = H.choices(R, cor, [w1, w2, w3, w4, w5]);
        return {
          question: `이차방정식 ${H.m(lhs, '의')} 해를 구하세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$(${H.poly([[1, 'x'], [-p, '']])})^{2}=\\frac{${k}}{${a * a}}$에서 $x${H.sign(-p)}=\\pm \\frac{\\sqrt{${k}}}{${a}}$이므로 ${cor}이다.`
        };
      }
      if (mode === 2) {
        const c = R.int(2, 9), p = R.nz(-6, 6), d = R.int(1, 5);
        const a = c * d * d;
        const eq = `${c}(${H.poly([[1, 'x'], [-p, '']])})^{2}=a`;
        return {
          question: `이차방정식 ${H.m(eq, '의')} 두 근의 차가 $${2 * d}$일 때, 상수 $a$의 값을 구하세요.`,
          answer: a,
          solution: `두 근은 $x=${p} \\pm \\sqrt{\\frac{a}{${c}}}$이고 두 근의 차가 $2\\sqrt{\\frac{a}{${c}}}=${2 * d}$이므로 $\\frac{a}{${c}}=${d * d}$에서 $a=${a}$이다.`
        };
      }
      const p = R.nz(-7, 7), k = R.int(1, 25);
      const prod = p * p - k;
      const eq = `(${H.poly([[1, 'x'], [-p, '']])})^{2}=k`;
      return {
        question: `이차방정식 ${H.m(eq, '의')} 두 근의 곱이 $${prod}$일 때, 상수 $k$의 값을 구하세요.`,
        answer: k,
        solution: `두 근은 $x=${p}+\\sqrt{k}$, $x=${p}-\\sqrt{k}$이므로 두 근의 곱은 $${p * p}-k=${prod}$에서 $k=${k}$이다.`
      };
    }
  });


  T.push({
    id: 'm3quadeq09', gen(R) {
      const mode = R.int(1, 2);
      if (mode === 1) {
        const p = R.nz(-8, 8);
        let q = R.int(1, 25);
        while (q === p * p) q = R.int(1, 30);
        const c = p * p - q;
        const eq = `${H.poly([[1, 'x^{2}'], [2 * p, 'x'], [c, '']])}=0`;
        const ans = p + q;
        return {
          question: `이차방정식 ${H.m(eq, '을를')} $(x+p)^{2}=q$의 꼴로 고칠 때, 상수 $p$, $q$에 대하여 $p+q$의 값을 구하세요.`,
          answer: ans,
          solution: `상수항을 이항하고 양변에 $${p * p}$을 더하면 $(${H.poly([[1, 'x'], [p, '']])})^{2}=${q}$이므로 $p=${p}$, $q=${q}$에서 $p+q=${ans}$이다.`
        };
      }
      const a = R.nz(-6, 6), b = R.int(2, 20);
      const r1 = R.nz(-5, 5), r2 = 2 * a - r1;
      const k = r1 * r2 - (a * a - b);
      const lhs = `(${H.poly([[1, 'x'], [r1, '']])})(${H.poly([[1, 'x'], [r2, '']])})=${k}`;
      const ans = a * b;
      return {
        question: `이차방정식 ${H.m(lhs, '을를')} $(x+a)^{2}=b$의 꼴로 고칠 때, 상수 $a$, $b$에 대하여 $ab$의 값을 구하세요.`,
        answer: ans,
        solution: `주어진 식을 전개하여 정리하면 $${H.poly([[1, 'x^{2}'], [2 * a, 'x']])}=${b - a * a}$에서 $(${H.poly([[1, 'x'], [a, '']])})^{2}=${b}$이므로 $a=${a}$, $b=${b}$이고 $ab=${ans}$이다.`
      };
    }
  });


  ;


  ;


  ;


  ;


  T.push({
    id: 'm3quadeq14', gen(R) {
      const mode = R.int(1, 2);
      const k = R.nz(-6, 6);
      const A1 = R.int(-8, 1), A2 = R.int(2, 8);
      if (A1 + A2 === 0 || A1 * A2 === 0) return this.gen(R);
      const B = -(A1 + A2), C = A1 * A2;
      const t = H.poly([[1, 'x'], [k, '']]);
      const x1 = A1 - k, x2 = A2 - k;
      const eq = `(${t})^{2}${B === 1 ? '+' : B === -1 ? '-' : H.sign(B)}(${t})${H.sign(C)}=0`;
      if (mode === 1) {
        return {
          question: `이차방정식 ${H.m(eq, '의')} 두 근 중 큰 근을 구하세요.`,
          answer: x2,
          solution: `$${t}=A$로 놓으면 $${H.poly([[1, 'A^{2}'], [B, 'A'], [C, '']])}=0$에서 $(${H.poly([[1, 'A'], [-A1, '']])})(${H.poly([[1, 'A'], [-A2, '']])})=0$이므로 $A=${A1}$ 또는 $A=${A2}$이고, $${t}$를 대입하면 $x=${x1}$ 또는 $x=${x2}$이므로 큰 근은 $${x2}$이다.`
        };
      }
      const cor = `$x=${x1}$ 또는 $x=${x2}$`;
      const w1 = `$x=${A1}$ 또는 $x=${A2}$`;
      const w2 = `$x=${-x1}$ 또는 $x=${-x2}$`;
      const w3 = `$x=${A1 + k}$ 또는 $x=${A2 + k}$`;
      const w4 = `$x=${-A1}$ 또는 $x=${-A2}$`;
      const w5 = `$x=${x1 - 1}$ 또는 $x=${x2 + 1}$`;
      const ch = H.choices(R, cor, [w1, w2, w3, w4, w5]);
      return {
        question: `이차방정식 ${H.m(eq, '의')} 해를 구하세요.`,
        choices: ch.choices, answer: ch.answer,
        solution: `$${t}=A$로 놓으면 $(${H.poly([[1, 'A'], [-A1, '']])})(${H.poly([[1, 'A'], [-A2, '']])})=0$에서 $A=${A1}$ 또는 $A=${A2}$이므로 $${t}=${A1}$ 또는 $${t}=${A2}$에서 해는 ${cor}이다.`
      };
    }
  });

  return {
    unit: 'm3_quadeq',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m3quadeq01","m3quadeq02","m3quadeq03","m3quadeq04","m3quadeq06","m3quadeq07","m3quadeq08","m3quadeq09","m3quadeq14"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

