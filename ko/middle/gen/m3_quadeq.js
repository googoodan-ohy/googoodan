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


/*F1_LINKED*/;(function(R0,H){const keep=new Set(["f1_91_04_01_m3_f3a_u2_2_1_002", "f1_91_04_01_m3_f3a_u2_2_1_004", "f1_91_04_01_m3_f3a_u2_2_1_005", "f1_91_04_01_m3_f3a_u2_2_1_006", "f1_91_04_01_m3_f3a_u2_2_1_008", "f1_91_04_01_m3_f3a_u2_2_1_011", "f1_91_04_01_m3_f3a_u2_2_1_012", "f1_91_04_01_m3_f3a_u2_2_1_013", "f1_91_04_01_m3_f3a_u2_2_1_014", "f1_91_04_01_m3_f3a_u2_2_1_016", "f1_91_04_01_m3_f3a_u2_2_2_003", "f1_91_04_01_m3_f3a_u2_2_2_004", "f1_91_04_01_m3_f3a_u2_2_2_005", "f1_91_04_01_m3_f3a_u2_2_2_006", "f1_91_04_01_m3_f3a_u2_2_2_011", "f1_91_04_01_m3_f3a_u2_2_2_013", "f1_91_04_01_m3_f3a_u2_2_2_014", "f1_91_04_01_m3_f3a_u2_2_3_004", "f1_91_04_01_m3_f3a_u2_2_3_013", "f1_91_04_01_m3_f3a_u2_2_3_015", "f1_91_04_01_m3_f3b_u2_2_1_001", "f1_91_04_01_m3_f3b_u2_2_1_003", "f1_91_04_01_m3_f3b_u2_2_1_008", "f1_91_04_01_m3_f3b_u2_2_1_010", "f1_91_04_01_m3_f3b_u2_2_1_017", "f1_91_04_01_m3_f3b_u2_2_2_006", "f1_91_04_01_m3_f3b_u2_2_2_007", "f1_91_04_01_m3_f3b_u2_2_2_008", "f1_91_04_01_m3_f3b_u2_2_2_009", "f1_91_04_01_m3_f3b_u2_2_2_013", "f1_91_04_01_m3_f3b_u2_2_3_001", "f1_91_04_01_m3_f3b_u2_2_3_006", "f1_91_04_01_m3_f3b_u2_2_3_008", "f1_91_04_01_m3_f3b_u2_2_3_009", "f1_91_04_01_m3_f3c_u3_1_1_009", "f1_91_04_01_m3_f3c_u3_1_1_011", "f1_91_04_01_m3_f3c_u3_1_2_002", "f1_91_04_01_m3_f3c_u3_1_2_005", "f1_91_04_01_m3_f3c_u3_1_2_010", "f1_91_04_01_m3_f3c_u3_1_2_011", "f1_91_04_01_m3_f3c_u3_1_2_012", "f1_91_04_01_m3_f3c_u3_1_2_015", "f1_91_04_01_m3_f3c_u3_1_2_017", "f1_91_04_01_m3_f3c_u3_1_2_018", "f1_91_04_01_m3_f3c_u3_1_3_007", "f1_91_04_01_m3_f3c_u3_1_3_008", "f1_91_04_01_m3_f3c_u3_1_3_010", "f1_91_04_01_m3_f3c_u3_1_3_012", "f1_91_04_01_m3_f3d_u2_2_1_009", "f1_91_04_01_m3_f3d_u2_2_1_010", "f1_91_04_01_m3_f3d_u2_2_1_012", "f1_91_04_01_m3_f3d_u2_2_1_013", "f1_91_04_01_m3_f3d_u2_2_1_014", "f1_91_04_01_m3_f3d_u2_2_2_004", "f1_91_04_01_m3_f3d_u2_2_2_010", "f1_91_04_01_m3_f3d_u2_2_3_003", "f1_91_04_01_m3_f3d_u2_2_3_005", "f1_91_04_01_m3_f3d_u2_2_3_010", "f1_91_04_01_m3_f3d_u2_2_3_019", "f1_91_04_01_m3_f3e_u2_2_1_008", "f1_91_04_01_m3_f3e_u2_2_1_009", "f1_91_04_01_m3_f3e_u2_2_1_011", "f1_91_04_01_m3_f3e_u2_2_1_017", "f1_91_04_01_m3_f3e_u2_2_2_007", "f1_91_04_01_m3_f3e_u2_2_2_010", "f1_91_04_01_m3_f3e_u2_2_3_005", "f1_91_04_01_m3_f3e_u2_2_3_007", "f1_91_04_01_m3_f3e_u2_2_3_009", "f1_91_04_01_m3_f3e_u2_2_3_020", "f1_91_04_01_m3_f3f_u2_2_1_007", "f1_91_04_01_m3_f3f_u2_2_1_008", "f1_91_04_01_m3_f3f_u2_2_2_002", "f1_91_04_01_m3_f3f_u2_2_3_006", "f1_91_04_01_m3_f3f_u2_2_3_018", "f1_91_04_01_m3_f3g_u3_1_1_009", "f1_91_04_01_m3_f3g_u3_1_1_010", "f1_91_04_01_m3_f3g_u3_1_2_006", "f1_91_04_01_m3_f3g_u3_1_2_007", "f1_91_04_01_m3_f3g_u3_1_2_016", "f1_91_04_01_m3_f3g_u3_1_3_005", "f1_91_04_01_m3_f3h_u2_2_1_006", "f1_91_04_01_m3_f3h_u2_2_1_009", "f1_91_04_01_m3_f3h_u2_2_1_010", "f1_91_04_01_m3_f3h_u2_2_2_007", "f1_91_04_01_m3_f3h_u2_2_2_008", "f1_91_04_01_m3_f3h_u2_2_2_013", "f1_91_04_01_m3_f3h_u2_2_3_008", "f1_91_04_01_m3_f3h_u2_2_3_009", "f1_91_04_01_m3_f3i_u3_1_1_003", "f1_91_04_01_m3_f3i_u3_1_1_007", "f1_91_04_01_m3_f3i_u3_1_1_009", "f1_91_04_01_m3_f3i_u3_1_2_006", "f1_91_04_01_m3_f3j_u2_2_1_003", "f1_91_04_01_m3_f3j_u2_2_1_009", "f1_91_04_01_m3_f3j_u2_2_1_013", "f1_91_04_01_m3_f3j_u2_2_1_014", "f1_91_04_01_m3_f3j_u2_2_1_020", "f1_91_04_01_m3_f3j_u2_2_2_004", "f1_91_04_01_m3_f3j_u2_2_2_007"]);const R=g=>{g.types=g.types.filter(t=>keep.has(t.id));if(g.types.length)R0(g)};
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
"f1_91_04_01_m3_f3a_u2_2_1_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = randInt(1, 5), r2 = -randInt(1, 5);
  const b = -(r1 + r2), c = r1 * r2;
  const corr = `$${fmtPoly(1, b, c)}=0 [${r1}]$`;
  const dists = [];
  for (let k = 0; k < 15 && dists.length < 4; k++) {
    const a1 = randInt(1, 3), p = randInt(-4, 4), q = randInt(-4, 4), v = randInt(-4, 4);
    if (a1 * v * v + p * v + q !== 0) {
      const s = `$${fmtPoly(a1, p, q)}=0 [${v}]$`;
      if (s !== corr && !dists.includes(s)) dists.push(s);
    }
  }
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: "다음 중 [ ] 안의 수가 주어진 이차방정식의 해인 것을 고르시오.",
    choices, answer,
    solution: `$x=${r1}$을 $${fmtPoly(1, b, c)}=0$에 대입하면 $${r1*r1}${fmtSign(b*r1)}${fmtSign(c)}=0$이 성립한다.\n따라서 정답은 ${answer}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_1_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = randInt(-3, -1), r2 = randInt(1, 2);
  const b = -(r1 + r2), c = r1 * r2;
  const ans = r1 + r2;
  return {
    stem: `$x$의 값이 $-3$, $-2$, $-1$, $0$, $1$, $2$일 때, 이차방정식 $${fmtPoly(1, b, c)}=0$의 해를 모두 더한 값을 구하시오.`,
    choices: [], answer: String(ans),
    solution: `$(${fmtLin(1, -r1)})(${fmtLin(1, -r2)})=0$이므로 $x=${r1}$ 또는 $x=${r2}$이다.\n두 해의 합은 $${r1}+(${r2})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_1_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = randInt(1, 5);
  const r2 = r1 + randInt(2, 5);
  const b = -(r1 + r2), c = r1 * r2;
  const corr = `$x=${r1}$ 또는 $x=${r2}$`;
  const dists = [
    `$x=${-r2}$ 또는 $x=${-r1}$`,
    `$x=${-r1}$ 또는 $x=${r2}$`,
    `$x=${-r2}$ 또는 $x=${r1}$`,
    `$x=${r1+1}$ 또는 $x=${r2-1}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $${fmtPoly(1, b, c)}=0$의 해를 고르시오.`,
    choices, answer,
    solution: `$(${fmtLin(1, -r1)})(${fmtLin(1, -r2)})=0$이므로 $x=${r1}$ 또는 $x=${r2}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_1_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = pick([-2, -1, 1, 2]);
  const a = randInt(-4, 5);
  const k = randInt(2, 5);
  // r^2 + k*r*a - a - c = 0 => c = r^2 + (k*r - 1)*a
  const coef = k * r - 1;
  if (coef === 0) { /* avoid */ }
  const aVal = a === 0 ? 3 : a;
  const c = r * r + coef * aVal;
  const corr = `$${aVal}$`;
  const dists = [`$${aVal-2}$`, `$${aVal-1}$`, `$${aVal+1}$`, `$${aVal+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  const eq = `x^{2}${fmtSign(k)}ax-a${fmtSign(-c)}=0`.replace(/\+1ax/g,'+ax').replace(/-1ax/g,'-ax');
  return {
    stem: `이차방정식 $${eq}$의 한 근이 $x=${r}$일 때, 상수 $a$의 값을 고르시오.`,
    choices, answer,
    solution: `$x=${r}$을 대입하면 $${r*r}${fmtSign(coef)}a${fmtSign(-c)}=0$이므로 $a=${aVal}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_1_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(3, 7);
  const k = randInt(2, 5);
  const b1 = -(2 * p - k), b2 = k;
  const c2 = p * p - randInt(2, 8);
  const mVal = p * p + c2;
  const corr = `$${mVal}$`;
  const dists = [`$${mVal-4}$`, `$${mVal-2}$`, `$${mVal+2}$`, `$${mVal+4}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $${fmtPoly(1, b1, 0)}+m=${fmtLin(b2, c2)}$이 중근을 갖도록 하는 양수 $m$의 값을 고르시오.`,
    choices, answer,
    solution: `정리하면 $${fmtPoly(1, -2*p, 0)}+m${fmtSign(-c2)}=0$이다.\n중근을 가지려면 $m${fmtSign(-c2)}=${p*p}$이므로 $m=${mVal}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_1_008":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const w = pick([1, 2, 3, 4]);
  const a = randInt(8, 16) + w;
  const b = randInt(14, 24) + w;
  const area = (b - w) * (a - w);
  const corr = `$${w}\\,\\mathrm{m}$`;
  const dists = [1,2,3,4,5,6].filter(v => v !== w).slice(0, 4).map(v => `$${v}\\,\\mathrm{m}$`);
  const { choices, answer } = makeChoices(corr, dists);
  const W = 240, H = Math.round(W * a / b);
  const pw = Math.max(10, Math.round(W * w / b));
  const vx = Math.round(W * 0.45), hy = Math.round(H * 0.45);
  const fig = PT.svg(330, H + 56,
    `<rect x="35" y="16" width="${W}" height="${H}" fill="#d9d9d9" stroke="#111" stroke-width="1.5"/>` +
    `<rect x="${35+vx}" y="16" width="${pw}" height="${H}" fill="white" stroke="#111"/>` +
    `<rect x="35" y="${16+hy}" width="${W}" height="${pw}" fill="white" stroke="#111"/>` +
    `<rect x="${35+vx}" y="${16+hy}" width="${pw}" height="${pw}" fill="white" stroke="none"/>` +
    PT.text(35 + W/2, 16 + H + 18, `${b} m`, {fs:13}) +
    PT.text(35 + W + 22, 16 + H/2, `${a} m`, {fs:13}) +
    PT.text(35 + vx + pw/2, 16 + H - 14, `x m`, {fs:11, col:'#2563eb'}) +
    PT.text(35 + 16, 16 + hy + pw/2, `x m`, {fs:11, col:'#2563eb'})
  );
  return {
    stem: `다음 그림과 같이 가로의 길이가 $${b}\\,\\mathrm{m}$, 세로의 길이가 $${a}\\,\\mathrm{m}$인 직사각형 모양의 잔디밭에 폭이 일정한 길을 만들려고 한다. 길을 제외한 잔디밭의 넓이가 $${area}\\,\\mathrm{m}^{2}$가 되게 하려면 길의 폭을 몇 $\\mathrm{m}$로 해야 하는지 고르시오.`,
    choices, answer,
    solution: `길의 폭을 $x\\,\\mathrm{m}$라 하면 $(${b}-x)(${a}-x)=${area}$이다.\n$x^{2}-${a+b}x+${a*b-area}=0$, $(x-${w})(x-${a+b-w})=0$이고 $0<x<${a}$이므로 $x=${w}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_1_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(2, 6), p = pick([-3, -2, -1, 1, 2, 3]), d = randInt(2, 5);
  const rhs = k * d * d;
  const r1 = -p - d, r2 = -p + d;
  const corr = `$x=${r1}$ 또는 $x=${r2}$`;
  const dists = [
    `$x=${-r2}$ 또는 $x=${-r1}$`,
    `$x=${p-d}$ 또는 $x=${p+d}$`,
    `$x=${r1-1}$ 또는 $x=${r2+1}$`,
    `$x=${-d}$ 또는 $x=${d}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $${k}(${fmtLin(1, p)})^{2}=${rhs}$을 푼 것을 고르시오.`,
    choices, answer,
    solution: `$(${fmtLin(1, p)})^{2}=${d*d}$이므로 $${fmtLin(1, p)}=\\pm ${d}$이다.\n따라서 $x=${r1}$ 또는 $x=${r2}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_1_012":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = pick([-5, -4, -3, -2, 2, 3, 4, 5]);
  const q = randInt(2, 12);
  const c = p * p - q;
  const b = 2 * p;
  return {
    stem: `이차방정식 $${fmtPoly(1, b, c)}=0$을 $(x+p)^{2}=q$의 꼴로 나타낼 때, 상수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`,
    choices: [], answer: String(p + q),
    solution: `$x^{2}${fmtSign(b)}x+${p*p}=${q}$이므로 $(${fmtLin(1, p)})^{2}=${q}$이다.\n$p=${p}$, $q=${q}$이므로 $p+q=${p+q}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_1_013":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const A = pick([-4, -3, -2, 2, 3, 4]);
  const B = pick([2, 3, 5, 6, 7]);
  const b = -2 * A, c = A * A - 4 * B;
  const corr = `$${frac(B, A)}$`;
  const dists = [`$${frac(-B, A)}$`, `$${frac(A, B)}$`, `$${frac(B, A*2)}$`, `$${frac(-B, A*2)}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `유리수 $A$, $B$에 대하여 이차방정식 $${fmtPoly(1, b, c)}=0$의 해를 $x=A\\pm2\\sqrt{B}$라고 할 때, $\\dfrac{B}{A}$의 값을 고르시오.`,
    choices, answer,
    solution: `근의 공식에서 $x=${A}\\pm\\sqrt{${A*A-(c)}}=${A}\\pm2\\sqrt{${B}}$이다.\n$A=${A}$, $B=${B}$이므로 $\\dfrac{B}{A}=${frac(B, A)}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_1_014":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = pick([3, 5, 7]);
  const a = randInt(1, 3);
  const c = randInt(2, 6);
  // p x^2 - 2a x - c = 0 => (1/2)x^2 - (a/p)x - c/(2p) = 0 (multiply by 2p)
  const b = a * a + p * c;
  return {
    stem: `이차방정식 $\\dfrac{1}{2}x^{2}-${frac(a, p)}x-${frac(c, 2*p)}=0$의 해가 $x=\\dfrac{a\\pm\\sqrt{b}}{${p}}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,
    choices: [], answer: String(a + b),
    solution: `양변에 $${2*p}$을 곱하면 $${p}x^{2}-${2*a}x-${c}=0$이다.\n근의 공식에서 $x=\\dfrac{${a}\\pm\\sqrt{${b}}}{${p}}$이므로 $a=${a}$, $b=${b}$, $a+b=${a+b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_1_016":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = randInt(3, 6), r2 = -randInt(2, 5);
  const p = -(r1 + r2), a = r1 * r2;
  const coef2 = pick([2, 3]);
  const c2 = -randInt(3, 9);
  // coef2*r2^2 - b*r2 + c2 = 0 => b = (coef2*r2^2 + c2)/r2 (ensure integer)
  const b = coef2 * r2 + Math.round(c2 / r2);
  const c2Real = (b - coef2 * r2) * r2;
  return {
    stem: `상수 $a$, $b$에 대하여 이차방정식 $${fmtPoly(1, p, 0)}+a=0$의 한 근이 $${r1}$이고, 다른 한 근은 $${coef2}x^{2}-bx${fmtSign(c2Real)}=0$의 근일 때, $a-b$의 값을 구하시오.`,
    choices: [], answer: String(a - b),
    solution: `$x=${r1}$을 대입하면 $a=${a}$이고, 다른 한 근은 $x=${r2}$이다.\n$x=${r2}$를 두 번째 식에 대입하면 $b=${b}$이므로 $a-b=${a-b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_2_001":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 5), b = randInt(1, 4);
  const corr = `$(x+${a})(x-${b})=0$`;
  const dists = [
    `$\\dfrac{1}{x}+${a}=0$`,
    `$x^{2}-${a}x=x^{2}+${b}$`,
    `$${a+1}x+${b}=${a}x-1$`,
    `$x^{3}+${a}x+1=0$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: "다음 중 $x$에 대한 이차방정식인 것을 고르시오.",
    choices, answer,
    solution: `우변을 이항하여 정리했을 때 $ax^{2}+bx+c=0\\,(a\\neq0)$ 꼴인 것은 ${corr}뿐이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_2_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(1, 3), r2 = randInt(1, 3);
  const b = -(r1 + r2), c = r1 * r2;
  return {
    stem: `$x$의 값이 $0$, $1$, $2$, $3$일 때, 이차방정식 $${fmtPoly(1, b, c)}=0$의 해를 구하시오.`,
    choices: [], answer: String(r2),
    solution: `$(${fmtLin(1, -r1)})(${fmtLin(1, -r2)})=0$이므로 $x=${r1}$ 또는 $x=${r2}$이다.\n주어진 범위의 해는 $${r2}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_2_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = pick([2, 3]), k = pick([1, 3, 5]);
  const r = randInt(2, 6);
  // (ax - k)(x - r) = ax^2 - (ar+k)x + kr
  const b = -(a * r + k), c = k * r;
  return {
    stem: `이차방정식 $${fmtPoly(a, b, c)}=0$의 해 중에서 정수인 해를 구하시오.`,
    choices: [], answer: String(r),
    solution: `$(${a}x-${k})(x-${r})=0$이므로 $x=\\dfrac{${k}}{${a}}$ 또는 $x=${r}$이다.\n정수인 해는 $${r}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_2_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(1, 4), r2 = randInt(2, 6);
  const c = r1 * r2;
  const corr = `$x=${r2}$`;
  const dists = [`$x=${-r2}$`, `$x=${r1}$`, `$x=${-r1}$`, `$x=${r2+1}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `상수 $a$에 대하여 이차방정식 $x^{2}-ax${fmtSign(c)}=0$의 한 근이 $x=${r1}$일 때, 다른 한 근을 고르시오.`,
    choices, answer,
    solution: `두 근의 곱이 $${c}$이고 한 근이 $${r1}$이므로 다른 한 근은 $x=${r2}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_2_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = randInt(1, 3), r2 = r1 + randInt(1, 3);
  const k = randInt(2, 4);
  const a = randInt(-10, -3);
  // r2^2 + r2*a - k*a - c = 0 => c = r2^2 + (r2 - k)*a
  const c = r2 * r2 + (r2 - k) * a;
  const corr = `$${a}$`;
  const dists = [`$${a-2}$`, `$${a-1}$`, `$${a+1}$`, `$${-a}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $${fmtPoly(1, -(r1+r2), r1*r2)}=0$의 두 근 중에서 큰 근이 이차방정식 $x^{2}+ax-${k}a${fmtSign(-c)}=0$의 근일 때, 상수 $a$의 값을 고르시오.`,
    choices, answer,
    solution: `$(x-${r1})(x-${r2})=0$에서 큰 근은 $x=${r2}$이다.\n$x=${r2}$를 대입하면 $${r2*r2}${fmtSign(r2-k)}a${fmtSign(-c)}=0$이므로 $a=${a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_2_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(4, 8);
  const k = randInt(2, 5);
  const m = 2 * p - k;
  const corr = `$${m}$`;
  const dists = [`$${m-2}$`, `$${m-1}$`, `$${m+1}$`, `$${m+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}-(m+${k})x+${p*p}=0$이 중근을 갖도록 하는 양수 $m$의 값을 고르시오.`,
    choices, answer,
    solution: `중근을 가지려면 $m+${k}=${2*p}$이어야 하므로 양수 $m$의 값은 $${m}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_2_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = pick([2, 3]);
  const p = pick([-3, -2, 2, 3]);
  const q = randInt(3, 9);
  const c = a * (p * p - q);
  const b = 2 * a * p;
  const corr = `$${p+q}$`;
  const dists = [`$${p+q-2}$`, `$${p+q-1}$`, `$${p+q+1}$`, `$${p+q+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `상수 $p$, $q$에 대하여 이차방정식 $${fmtPoly(a, b, c)}=0$을 $(x+p)^{2}=q$의 꼴로 나타낼 때, $p+q$의 값을 고르시오.`,
    choices, answer,
    solution: `양변을 $${a}$로 나누어 정리하면 $(${fmtLin(1, p)})^{2}=${q}$이다.\n$p=${p}$, $q=${q}$이므로 $p+q=${p+q}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_2_012":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const A = randInt(1, 3);
  const c = pick([3, 5, 7]);
  const B_num = 2 * A * A + c; // (x+A)^2 = B_num / 2
  // Let's keep denominator 2: 2x^2 + 4Ax - c = 0 -> x^2 + 2Ax = c/2 -> (x+A)^2 = (2A^2+c)/2 = B
  // Wait: if B is fraction, ABC might be fraction. In raw: 2x^2+4x-3=0 -> A=1, B=5/2, C=10 => ABC = 25!
  // Let's ensure B*C is integer: B = (2A^2+c)/2, C = 2*(2A^2+c) = 4A^2+2c -> ABC = A * (2A^2+c)^2! Always integer!
  const k = 2 * A * A + c;
  const ans = A * k * k;
  return {
    stem: `다음은 이차방정식 $2x^{2}+${4*A}x-${c}=0$의 해를 완전제곱식을 이용하여 구한 것이다. $-${c}$을 우변으로 이항하면 $2x^{2}+${4*A}x=${c}$, 양변을 $2$로 나누면 $x^{2}+${2*A}x=\\dfrac{${c}}{2}$, $(x+A)^{2}=B$, 따라서 $x=-A\\pm\\dfrac{\\sqrt{C}}{2}$이다. $A$, $B$, $C$가 유리수일 때, $ABC$의 값을 구하시오.`,
    choices: [], answer: String(ans),
    solution: `$(x+${A})^{2}=\\dfrac{${k}}{2}$이므로 $A=${A}$, $B=\\dfrac{${k}}{2}$, $C=${2*k}$이다.\n따라서 $ABC=${A}\\times\\dfrac{${k}}{2}\\times${2*k}=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_2_013":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = pick([2, 3, 4]);
  const b = pick([-7, -5, 5, 7]);
  const c = pick([1, -1, 2]);
  const D = b * b - 4 * a * c;
  const corr = `$x=\\dfrac{${-b}\\pm\\sqrt{${D}}}{${2*a}}$`;
  const dists = [
    `$x=\\dfrac{${b}\\pm\\sqrt{${D}}}{${2*a}}$`,
    `$x=\\dfrac{${-b}\\pm\\sqrt{${D}}}{${a}}$`,
    `$x=\\dfrac{${b}\\pm\\sqrt{${D}}}{${a}}$`,
    `$x=\\dfrac{${-2*b}\\pm\\sqrt{${D}}}{${a}}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $${fmtPoly(a, b, c)}=0$을 풀면?`,
    choices, answer,
    solution: `근의 공식에 대입하면 $x=\\dfrac{${-b}\\pm\\sqrt{${b*b}${fmtSign(-4*a*c)}}}{${2*a}}=\\dfrac{${-b}\\pm\\sqrt{${D}}}{${2*a}}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_2_014":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = pick([3, 5, 7]);
  const A = randInt(1, 3);
  const c = randInt(1, 4);
  // p x^2 - 2A x - c = 0 => B = A^2 + p*c
  const B = A * A + p * c;
  return {
    stem: `이차방정식 $\\dfrac{1}{4}x^{2}-${frac(A, 2*p)}x-${frac(c, 4*p)}=0$의 해를 $x=\\dfrac{A\\pm\\sqrt{B}}{${p}}$라고 할 때, $A+B$의 값을 구하시오.`,
    choices: [], answer: String(A + B),
    solution: `양변에 $${4*p}$를 곱하면 $${p}x^{2}-${2*A}x-${c}=0$이다.\n근의 공식에서 $x=\\dfrac{${A}\\pm\\sqrt{${B}}}{${p}}$이므로 $A+B=${A+B}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_3_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = pick([-4, -3, -2, 2, 3, 4]);
  const corr = `$x^{2}${fmtSign(-r)}x=0$`;
  const dists = [
    `$x^{2}${fmtSign(-r+1)}x${fmtSign(r)}=0$`,
    `$x^{2}${fmtSign(r)}x-1=0$`,
    `$(x-2)^{2}=x$`,
    `$2x^{2}${fmtSign(-r)}x=1$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음 이차방정식 중 $x=${r}$를 해로 가지는 것을 고르시오.`,
    choices, answer,
    solution: `$x=${r}$을 대입하면 ${corr}이 참이 된다.\n따라서 정답은 ${answer}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_3_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = pick([-3, -2, 2, 3]);
  const r2 = pick([-5, -4, 4, 5]);
  const a = -(r1 + r2);
  const c = r1 * r2; // express as 3a + offset
  const off = c - 3 * a;
  const corr = `$a=${a}$, $x=${r2}$`;
  const dists = [
    `$a=${-a}$, $x=${r2}$`,
    `$a=${a}$, $x=${-r2}$`,
    `$a=${a-2}$, $x=${-r2}$`,
    `$a=${-a}$, $x=${-r2}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}+ax+3a${fmtSign(off)}=0$의 한 근이 $${r1}$일 때, 상수 $a$의 값과 다른 한 근을 고르시오.`,
    choices, answer,
    solution: `$x=${r1}$을 대입하면 $a=${a}$이다.\n$x^{2}${fmtSign(a)}x${fmtSign(c)}=0$에서 $(${fmtLin(1, -r1)})(${fmtLin(1, -r2)})=0$이므로 다른 한 근은 $x=${r2}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_3_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(1, 4);
  const c = randInt(3, 9);
  // 2(x-p)^2 = x^2 + c => x^2 - 4px + (2p^2 - c) = 0 => sum = 4p
  const ans = 4 * p;
  const corr = `$${ans}$`;
  const dists = [`$${-ans}$`, `$${-2*p}$`, `$${2*p}$`, `$${ans+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $2(x-${p})^{2}=x^{2}+${c}$의 두 근을 $a$, $b$라고 할 때, $a+b$의 값을 고르시오.`,
    choices, answer,
    solution: `전개하여 정리하면 $x^{2}-${4*p}x${fmtSign(2*p*p-c)}=0$이다.\n따라서 두 근의 합 $a+b=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_3_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(1, 4);
  // x^2 + (2p+3 + k)x + k + (2p+2) = 0 -> let's use (x + m)^2 = 0 where k makes it double root
  // Simpler: x^2 + (a + k)x + k + b = 0. Discriminant: (a+k)^2 - 4(k+b) = k^2 + (2a-4)k + (a^2-4b) = (k - k0)^2!
  // Choose k0 = -randInt(2,5), m = -randInt(1,3). Then (k - k0)^2 = k^2 - 2*k0*k + k0^2
  // 2a - 4 = -2*k0 => a = 2 - k0; a^2 - 4b = k0^2 => 4b = a^2 - k0^2 = 4 - 4*k0 => b = 1 - k0!
  const k0 = -randInt(2, 5);
  const a = 2 - k0, b = 1 - k0;
  const m = -(a + k0) / 2; // double root x = m
  const ans = k0 + m;
  const corr = `$${ans}$`;
  const dists = [`$${ans-2}$`, `$${ans-1}$`, `$${ans+1}$`, `$${ans+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `상수 $k$에 대하여 이차방정식 $x^{2}+(${a}+k)x+k${fmtSign(b)}=0$이 중근 $x=m$을 가질 때, $k+m$의 값을 고르시오.`,
    choices, answer,
    solution: `중근을 가지려면 $(${a}+k)^{2}=4(k${fmtSign(b)})$이므로 $(k${fmtSign(-k0)})^{2}=0$, $k=${k0}$이다.\n이때 $(x${fmtSign(-m)})^{2}=0$에서 $m=${m}$이므로 $k+m=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_3_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = pick([3, 5, 7]);
  const c = pick([1, 3, 5]);
  // 2x^2 + 2px - c = 0 => x^2 + px - c/2 = 0 => a = p^2/4, b = (p^2+2c)/4, c_val = p/2
  const bNum = p * p + 2 * c;
  const corr = `$e=\\dfrac{${p}\\pm\\sqrt{${bNum}}}{2}$`;
  const dists = [
    `$a=\\dfrac{${p*p}}{4}$`,
    `$b=\\dfrac{${bNum}}{4}$`,
    `$c=\\dfrac{${p}}{2}$`,
    `$d=\\pm\\dfrac{\\sqrt{${bNum}}}{2}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음은 완전제곱식을 이용하여 이차방정식 $2x^{2}+${2*p}x-${c}=0$을 푸는 과정이다.\n$x^{2}+${p}x=\\dfrac{${c}}{2}$, $x^{2}+${p}x+a=b$, $(x+c)^{2}=b$, $x+c=d$, $x=e$\n다음 중 옳지 않은 것을 고르시오.`,
    choices, answer,
    solution: `$x+\\dfrac{${p}}{2}=\\pm\\dfrac{\\sqrt{${bNum}}}{2}$이므로 $e=\\dfrac{-${p}\\pm\\sqrt{${bNum}}}{2}$이다.\n따라서 옳지 않은 것은 ${answer}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_3_012":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  // 2(x-1) + (x^2+k)/3 = (x+1)(x-2) -> 2x^2 - 9x - (k - ...):
  // Let's keep 2(x-1) + (x^2+k)/3 = (x+1)(x-2) => 6x-6+x^2+k = 3x^2-3x-6 => 2x^2 - 9x - k = 0
  const k = randInt(1, 4);
  const A = 9, B = 81 + 8 * k;
  const ans = B - 10 * A;
  const corr = `$${ans}$`;
  const dists = [`$${ans-2}$`, `$${ans-1}$`, `$${ans+1}$`, `$${ans+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `유리수 $A$, $B$에 대하여 이차방정식 $2(x-1)+\\dfrac{x^{2}+${k}}{3}=(x+1)(x-2)$의 해를 $x=\\dfrac{A\\pm\\sqrt{B}}{4}$라고 할 때, $B-10A$의 값을 고르시오.`,
    choices, answer,
    solution: `양변에 $3$을 곱해 정리하면 $2x^{2}-9x-${k}=0$이다.\n$x=\\dfrac{9\\pm\\sqrt{${B}}}{4}$이므로 $A=9$, $B=${B}$, $B-10A=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_3_013":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5);
  const c = randInt(2, 6);
  // 0.2 x^2 + 0.4p x - 0.2c = 0 => x^2 + 2p x - c = 0 => x = -p +- sqrt(p^2 + c)
  const rad = p * p + c;
  const [cf, rd] = simplifySqrt(rad);
  const sq = fmtSqrt(cf, rd);
  const corr = `$x=-${p}\\pm${sq}$`;
  const dists = [
    `$x=${p}\\pm${sq}$`,
    `$x=\\dfrac{-${p}\\pm${sq}}{2}$`,
    `$x=\\dfrac{${p}\\pm${sq}}{2}$`,
    `$x=-${2*p}\\pm${sq}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $0.2x^{2}+${(0.4*p).toFixed(1)}x-${(0.2*c).toFixed(1)}=0$의 해를 고르시오.`,
    choices, answer,
    solution: `양변에 $5$를 곱하면 $x^{2}+${2*p}x-${c}=0$이다.\n근의 공식에서 $x=-${p}\\pm${sq}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_3_014":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 6);
  // swapped: x^2 + (k-1)x + k = 0; x=-r => r^2 - r(k-1) + k = 0 => r^2 + r = (r-1)k
  // Pick k = r + 2? No, r=2 => k=6; r=3 => 12 = 2k => k=6; r=4 => 20 = 3k;
  // Let's pick r from [2, 3]: if r=2 -> k=6; if r=3 -> k=6; wait, let's parameterize k directly!
  // For x^2 + kx + (k-1) = 0, orig roots are -1 and -(k-1), difference is |k-2|.
  // Swapped: x^2 + (k-1)x + k = 0 = (x+1)(x+k)? No: (x+1)(x+k) = x^2 + (k+1)x + k!
  // Let's use x^2 + kx + (k+1) = 0 -> swapped x^2 + (k+1)x + k = (x+1)(x+k)=0, so swapped root is -k!
  // Wait: orig x^2 + kx + (k-1) = 0 at r=3 gives k=6, diff=4.
  const k = randInt(4, 9);
  // x^2 + kx + (k-1) = (x+1)(x+k-1) = 0 -> roots -1, -(k-1), diff = k-2!
  // swapped: x^2 + (k-1)x + k = 0 -> let's make swapped root = -3 only if (k-1)x + k = 0? No, for general k, swapped root is not always integer.
  // Better: use x^2 + kx + (k+1) = 0? No, x^2 + kx - (k+1) = 0 has roots 1, -(k+1).
  // What about x^2 + (k-1)x - k = 0 -> orig roots 1, -k; swapped x^2 - kx + k-1 = (x-1)(x-(k-1))=0 -> swapped root = k-1!
  const kVal = randInt(3, 8);
  const wRoot = kVal - 1;
  const diff = kVal + 1;
  return {
    stem: `이차방정식 $x^{2}+(k-1)x-k=0$의 일차항의 계수와 상수항을 바꾸어 풀었더니 한 근이 $${wRoot}$이었다. 처음 이차방정식의 두 근의 차를 구하시오. (단, $k$는 상수)`,
    choices: [], answer: String(diff),
    solution: `바꾼 방정식 $x^{2}-kx+(k-1)=0$에 $x=${wRoot}$을 대입하면 $k=${kVal}$이다.\n처음 방정식 $x^{2}+${kVal-1}x-${kVal}=0$에서 $(x-1)(x+${kVal})=0$이므로 두 근의 차는 $1-(-${kVal})=${diff}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3a_u2_2_3_015":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(2, 4), r2 = randInt(2, 5);
  const lead = 2;
  const a = 1 - lead * (r1 + r2);
  const c1 = lead * r1 * r2;
  const p = -randInt(3, 6);
  const b = -(r2 * r2 + p * r2);
  return {
    stem: `상수 $a$, $b$에 대하여 이차방정식 $${lead}x^{2}-(a-1)x${fmtSign(c1)}=0$의 한 근이 $${r1}$이고, 다른 한 근은 $x^{2}${fmtSign(p)}x+b=0$의 근일 때, $ab$의 값을 구하시오.`,
    choices: [], answer: String(a * b),
    solution: `$x=${r1}$을 대입하면 $a=${a}$이고 다른 한 근은 $x=${r2}$이다.\n$x=${r2}$를 두 번째 식에 대입하면 $b=${b}$이므로 $ab=${a*b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_1_001":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 5), b = randInt(2, 6);
  const q1 = `ㄱ. $x^{2}=x+${a}$`;
  const q2 = `ㄴ. $x^{2}-${b}x+${a}=x^{2}+${b}x$`;
  const q3 = `ㄷ. $x(${a}x-${b})=x$`;
  const q4 = `ㄹ. $(x+${a})^{2}=(x+${a})(x-${a})$`;
  const corr = "ㄱ, ㄷ";
  const dists = ["ㄱ, ㄴ", "ㄴ, ㄷ", "ㄴ, ㄹ", "ㄷ, ㄹ"];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음 <보기> 중에서 이차방정식인 것을 모두 짝지은 것을 고르시오.\n<보기>\n${q1}  ${q2}\n${q3}  ${q4}`,
    choices, answer,
    solution: `ㄴ, ㄹ은 $x^{2}$ 항이 소거되므로 일차방정식이다.\n따라서 이차방정식인 것은 ㄱ, ㄷ이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_1_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 5), s = -randInt(1, 4);
  const corr = `$(${fmtLin(1, -s)})(${fmtLin(1, -r)})=0 [${r}]$`;
  const dists = [
    `$x^{2}-${r}x=0 [-${r}]$`,
    `$x^{2}+${r+2}x+${r+1}=0 [1]$`,
    `$-2x^{2}+5x+${r}=0 [2]$`,
    `$3x^{2}-2x+${r+1}=0 [-1]$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: "다음 중 [ ] 안의 수가 주어진 이차방정식의 해인 것을 고르시오.",
    choices, answer,
    solution: `$x=${r}$을 대입하면 ${corr}이 성립한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_1_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = -2;
  const p = randInt(2, 5);
  const k = randInt(p + 2, p + 7);
  const c = (k - p) * r * r + k * r;
  return {
    stem: `이차방정식 $(k-${p})x^{2}+kx${fmtSign(-c)}=0$의 한 해가 $x=${r}$일 때, $k$의 값을 구하시오.`,
    choices: [], answer: String(k),
    solution: `$x=${r}$을 대입하면 $4(k-${p})-2k${fmtSign(-c)}=0$이므로 $2k=${2*k}$, $k=${k}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_1_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const c = randInt(2, 5);
  const d = c + randInt(1, 3);
  const corr = `$${c}$`;
  const dists = [`$-${c}$`, `$-${d}$`, `$${d}$`, `$1$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `두 이차방정식 $${fmtPoly(1, d-c, -c*d)}=0$, $x^{2}-${c*c}=0$을 동시에 만족하는 $x$의 값을 고르시오.`,
    choices, answer,
    solution: `$(x+${d})(x-${c})=0$과 $(x+${c})(x-${c})=0$의 공통인 해는 $x=${c}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_1_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = pick([2, 3]), p = pick([3, 5]), q = randInt(2, 4);
  const b = a * q + p, c = p * q;
  const corr = `$x=-${q}$ 또는 $x=-\\dfrac{${p}}{${a}}$`;
  const dists = [
    `$x=${q}$ 또는 $x=\\dfrac{${p}}{${a}}$`,
    `$x=${q}$ 또는 $x=-\\dfrac{${p}}{${a}}$`,
    `$x=-${p}$ 또는 $x=-\\dfrac{${q}}{${a}}$`,
    `$x=${p}$ 또는 $x=\\dfrac{${q}}{${a}}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $${fmtPoly(a, b, c)}=0$의 해를 고르시오.`,
    choices, answer,
    solution: `$(${a}x+${p})(x+${q})=0$이므로 $x=-${q}$ 또는 $x=-\\dfrac{${p}}{${a}}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_1_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), q = randInt(1, 4);
  const corr = "㉡, ㉢, ㉣";
  const dists = ["㉠, ㉣", "㉡, ㉢", "㉡, ㉣", "㉠, ㉡, ㉢"];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음 <보기> 중에서 해가 중근인 이차방정식을 모두 짝지은 것을 고르시오.\n<보기>\n㉠ $${p}x^{2}-x=x$  ㉡ $x^{2}+${2*q+1}x+\\dfrac{${(2*q+1)**2}}{4}=0$\n㉢ $(x-1)(x-3)=2-2x$  ㉣ $x(x-${2*p})+${p*p-2}=-2$`,
    choices, answer,
    solution: `㉡ $(x+\\dfrac{${2*q+1}}{2})^{2}=0$, ㉢ $(x-1)^{2}=0$, ㉣ $(x-${p})^{2}=0$이므로 중근을 갖는 것은 ㉡, ㉢, ㉣이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_1_008":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(3, 6);
  const a = randInt(6, 12);
  const c = p * p - 2 * a;
  const corr = `$${a}$`;
  const dists = [`$${a-2}$`, `$${a-1}$`, `$${a+1}$`, `$${a+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}-${2*p}x+2a${fmtSign(c)}=0$이 중근을 가질 때, 상수 $a$의 값을 고르시오.`,
    choices, answer,
    solution: `$2a${fmtSign(c)}=${p*p}$이어야 하므로 $2a=${2*a}$, $a=${a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_1_010":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(1, 4);
  const c = randInt(3, 9);
  const A = k * k, B = c + k * k;
  return {
    stem: `다음은 완전제곱식을 이용하여 이차방정식을 푸는 과정이다. $A$, $B$가 유리수일 때, $A+B$의 값을 구하시오.\n$x^{2}+${2*k}x-${c}=0$에서 $x^{2}+${2*k}x=${c}$, $x^{2}+${2*k}x+A=${c}+A$, $(x+${k})^{2}=B$`,
    choices: [], answer: String(A + B),
    solution: `양변에 $A=${A}$를 더하면 $(x+${k})^{2}=${B}$이므로 $B=${B}$, $A+B=${A+B}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_1_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const A = pick([3, 5, 7]);
  const c = randInt(1, 5);
  const B = A * A - 4 * c;
  return {
    stem: `이차방정식 $x^{2}-${A}x+${c}=0$의 근이 $x=\\dfrac{A\\pm\\sqrt{B}}{2}$이다. 유리수 $A$, $B$에 대하여 $A+B$의 값을 구하시오.`,
    choices: [], answer: String(A + B),
    solution: `근의 공식에서 $x=\\dfrac{${A}\\pm\\sqrt{${B}}}{2}$이므로 $A=${A}$, $B=${B}$, $A+B=${A+B}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_1_012":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const b = pick([3, 5, 7]);
  const c = randInt(1, 5);
  const A = -b, B = b * b + 8 * c;
  return {
    stem: `이차방정식 $2x^{2}+${b}x-${c}=0$의 근이 $x=\\dfrac{A\\pm\\sqrt{B}}{4}$이다. 유리수 $A$, $B$에 대하여 $A+B$의 값을 구하시오.`,
    choices: [], answer: String(A + B),
    solution: `근의 공식에서 $x=\\dfrac{${A}\\pm\\sqrt{${B}}}{4}$이므로 $A+B=${A+B}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_1_013":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(1, 3);
  // 5(x^2+x)+10 = 2((x+1)(x+2)+4) -> 3x^2 - x - 2 = 0 -> x=-2/3, 1
  const corr = `$x=-\\dfrac{2}{3}$ 또는 $x=1$`;
  const dists = [
    `$x=-2$ 또는 $x=\\dfrac{1}{3}$`,
    `$x=-1$ 또는 $x=\\dfrac{2}{3}$`,
    `$x=-\\dfrac{2}{3}$ 또는 $x=\\dfrac{1}{3}$`,
    `$x=-\\dfrac{1}{3}$ 또는 $x=1$`
  ];
  // Parameterize with k: (3x+2)(x-k) = 0 -> 3x^2 + (2-3k)x - 2k = 0
  // Keep 5(x^2+x) - ... or clean equation: (x^2+x)/2 + k = ((x+1)(x+2)+4+5k-5)/5? Even simpler:
  // 5(x^2+x) + 10k = 2((x+1)(x+2)+4) + 10(k-1) -> better: direct fraction eq:
  // (x^2+x)/2 + 1 = ((x+1)(x+2)+4)/5 for k=1; let's vary the constant!
  // Let eq be 3x^2 + (2-3k)x - 2k = 0 -> 5x^2 + (5-3k)x + 10 = 2x^2 + (3+?)x + (10+2k)
  // Actually: 5(x^2 + x) + 10 = 2(x^2 + (3k/2?)x + 6 + k) -> keep integer!
  // 5(x^2+x) + 10 = 2((x+k)(x+k+1) + c): 3x^2 + (5-4k-2)x + 10 - 2k(k+1) - 2c = 0.
  const c1 = randInt(2, 5);
  // Let's build from roots r1 = -2/3 (or -1/3), r2 = k in [1,2]:
  // 3x^2 + (2-3k)x - 2k = 0 => 5(x^2+x) - 2(x^2 + (3k/2)?) no, keep 5(x^2+ax)+10 = 2((x+1)(x+2)+b)
  // 3x^2 + (5a-6)x + (6-2b) = 0 -> pick a=1, b=4 -> 3x^2 - x - 2 = 0; pick a=2, b=7 -> 3x^2 + 4x - 8 = 0
  // Let's use clean: (3x+1)(x-k) = 3x^2 + (1-3k)x - k = 0 => 5(x^2+x) + 10 = 2(x^2 + ((5-1+3k)/2)x + 5 + k/2)
  // With k=2: 3x^2 - 5x - 2 = 0 -> 5x^2+5x+10 = 2(x^2+5x+6) -> 5(x^2+x)+10 = 2(x+2)(x+3)!
  // With k=4: 3x^2 - 11x - 4 = 0 -> 5x^2+5x+10 = 2(x^2+8x+7)!
  const opts = [
    {rhs: `(x+1)(x+2)+4`, r1: `-\\dfrac{2}{3}`, r2: `1`, f: `(3x+2)(x-1)=0`},
    {rhs: `(x+2)(x+3)`, r1: `-\\dfrac{1}{3}`, r2: `2`, f: `(3x+1)(x-2)=0`},
    {rhs: `(x+1)(x+4)+2`, r1: `-1`, r2: `\\dfrac{2}{3}`, f: `(x+1)(3x-2)=0`}
  ];
  const o = pick(opts);
  const cStr = `$x=${o.r1}$ 또는 $x=${o.r2}$`;
  const dList = [`$x=-2$ 또는 $x=\\dfrac{1}{3}$`, `$x=-\\dfrac{2}{3}$ 또는 $x=\\dfrac{1}{3}$`, `$x=-\\dfrac{1}{3}$ 또는 $x=1$`, `$x=-1$ 또는 $x=2$`].filter(s => s !== cStr);
  const res = makeChoices(cStr, dList);
  return {
    stem: `이차방정식 $\\dfrac{x^{2}+x}{2}+1=\\dfrac{${o.rhs}}{5}$의 해를 고르시오.`,
    choices: res.choices, answer: res.answer,
    solution: `양변에 $10$을 곱해 정리하면 $${o.f}$이므로 ${cStr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_1_017":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const w = pick([1, 2, 3, 4]);
  const a = randInt(10, 16) + w, b = randInt(16, 24) + w;
  const area = (a - w) * (b - w);
  const corr = `$${w}\\,\\mathrm{m}$`;
  const dists = [1,2,3,4,5,6].filter(v => v !== w).slice(0, 4).map(v => `$${v}\\,\\mathrm{m}$`);
  const { choices, answer } = makeChoices(corr, dists);
  const W = 220, H = Math.round(W * a / b);
  const pw = Math.max(10, Math.round(W * w / b));
  const fig = PT.svg(310, H + 56,
    `<rect x="35" y="16" width="${W}" height="${H}" fill="#ccc" stroke="#111" stroke-width="1.5"/>` +
    `<rect x="${35+Math.round(W*0.6)}" y="16" width="${pw}" height="${H}" fill="white"/>` +
    `<rect x="35" y="${16+Math.round(H*0.42)}" width="${W}" height="${pw}" fill="white"/>` +
    `<rect x="35" y="16" width="${W}" height="${H}" fill="none" stroke="#111" stroke-width="1.5"/>` +
    PT.text(35 + W/2, 16 + H + 18, `${b} m`, {fs:13}) +
    PT.text(35 + W + 22, 16 + H/2, `${a} m`, {fs:13})
  );
  return {
    stem: `다음 그림과 같이 가로의 길이가 $${b}\\,\\mathrm{m}$이고, 세로의 길이가 $${a}\\,\\mathrm{m}$인 직사각형 모양의 잔디밭에 폭이 일정한 산책로를 만들려고 한다. 잔디밭의 넓이가 $${area}\\,\\mathrm{m}^{2}$가 되도록 하려면 산책로의 폭은 얼마로 해야 하는지 고르시오.`,
    choices, answer,
    solution: `산책로의 폭을 $x\\,\\mathrm{m}$라 하면 $(${b}-x)(${a}-x)=${area}$이다.\n$x^{2}-${a+b}x+${a*b-area}=0$, $(x-${w})(x-${a+b-w})=0$이고 $0<x<${a}$이므로 $x=${w}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_2_001":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 5);
  const corr = `$(${a}x+1)^{2}=${a}x^{2}$`;
  const dists = [
    `$x^{2}+${a}=x^{2}$`,
    `$x(x^{2}-${a})=4x^{2}-x$`,
    `$5(2x-1)=7+${a}x$`,
    `$x^{2}+x=(x-2)(x+5)$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: "다음 중 $x$에 대한 이차방정식을 고르시오.",
    choices, answer,
    solution: `${corr}을 정리하면 $${a*a-a}x^{2}+${2*a}x+1=0$이므로 $x$에 대한 이차방정식이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_2_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = pick([-3, -2, 2, 3]);
  const a = pick([2, 3]);
  const corr = `$${a}x^{2}=${a*r*r} [${r}]$`;
  const dists = [
    `$2x^{2}+3x-1=0 [-1]$`,
    `$x^{2}-5x+6=0 [4]$`,
    `$x^{2}+6x+9=0 [3]$`,
    `$4x^{2}-11x-3=0 [-3]$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: "다음 중 [ ] 안의 수가 주어진 이차방정식의 해인 것을 고르시오.",
    choices, answer,
    solution: `$x=${r}$을 대입하면 $${a}\\times(${r})^{2}=${a*r*r}$이 성립한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_2_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 4);
  const a = randInt(-6, -2);
  // r^2 - r*a + 3a + c = 0 => c = (r-3)*a - r^2
  const c = (r - 3) * a - r * r;
  // Wait if r=3, a cancels! Avoid r=3!
  const rVal = pick([2, 4]);
  const cVal = (rVal - 3) * a - rVal * rVal;
  const corr = `$${a}$`;
  const dists = [`$${a-2}$`, `$${a-1}$`, `$${a+1}$`, `$${a+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}-ax+3a${fmtSign(-cVal)}=0$의 한 해가 $x=${rVal}$일 때, $a$의 값을 고르시오.`,
    choices, answer,
    solution: `$x=${rVal}$을 대입하면 $${rVal*rVal}${fmtSign(3-rVal)}a${fmtSign(-cVal)}=0$이므로 $a=${a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_2_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = randInt(3, 5);
  // r1^2 + r1*a - 2a = 0 => (r1-2)a = -r1^2. Pick r1=3 -> a=-9, other root = 6! Pick r1=4 -> 2a=-16 -> a=-8, other=4 (double).
  // Use x^2 + ax - k*a = 0 with r1 = k + 1 => a = -(k+1)^2, other root = k*(k+1)!
  const k = randInt(2, 4);
  const r = k + 1;
  const a = -r * r;
  const other = k * r;
  const corr = `$x=${other}$`;
  const dists = [`$x=${-other}$`, `$x=${-r}$`, `$x=${other-2}$`, `$x=${other+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}+ax-${k}a=0$의 한 근이 $x=${r}$일 때, 다른 한 근을 고르시오.`,
    choices, answer,
    solution: `$x=${r}$을 대입하면 $a=${a}$이고, 방정식 $x^{2}${a}x+${k*r*r}=0$에서 $(x-${r})(x-${other})=0$이므로 다른 한 근은 $x=${other}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_2_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(2, 6);
  const p = randInt(2, 6);
  // x^2 + (a - k)x + p^2 = 0 => a - k = +-2p => sum of a = 2k!
  return {
    stem: `이차방정식 $x^{2}+(a-${k})x+${p*p}=0$이 중근을 갖도록 하는 모든 $a$의 값의 합을 구하시오.`,
    choices: [], answer: String(2 * k),
    solution: `$a-${k}=\\pm${2*p}$이므로 $a=${k+2*p}$ 또는 $a=${k-2*p}$이다.\n모든 $a$의 값의 합은 $${2*k}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_2_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5);
  // (x-p)^2 = q => a=-p, b=q, c=p, d=q => ab+cd = 0!
  const q = pick([3, 5, 7, 10, 11]);
  // x^2 - 2px + p^2 - q = 0
  const b = -2 * p, c = p * p - q;
  const corr = `$0$`;
  const dists = [`$-${2*p*q}$`, `$-${p*q}$`, `$${p*q}$`, `$${2*p*q}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $${fmtPoly(1, b, c)}=0$을 $(x+a)^{2}=b$의 꼴로 고쳐서 구한 해가 $x=c\\pm\\sqrt{d}$일 때, 유리수 $a$, $b$, $c$, $d$에 대하여 $ab+cd$의 값을 고르시오.`,
    choices, answer,
    solution: `$(x-${p})^{2}=${q}$에서 $a=-${p}$, $b=${q}$이고 $x=${p}\\pm\\sqrt{${q}}$이므로 $c=${p}$, $d=${q}$이다.\n$ab+cd=${-p*q}+${p*q}=0$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_2_008":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const B = randInt(2, 5);
  const c = randInt(1, B * B - 1);
  const A = B * B, C = B * B - c;
  return {
    stem: `다음은 완전제곱식을 이용하여 이차방정식 $x^{2}+${2*B}x+${c}=0$의 해를 구하는 과정이다.\n$x^{2}+${2*B}x=-${c}$, $x^{2}+${2*B}x+A=-${c}+A$, $(x+B)^{2}=C$, $x+B=\\pm\\sqrt{C}$\n이때 $A+B+C$의 값을 구하시오.`,
    choices: [], answer: String(A + B + C),
    solution: `$A=${A}$, $B=${B}$, $C=${A}-${c}=${C}$이므로 $A+B+C=${A+B+C}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_2_009":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5);
  const q = pick([3, 5, 6, 7, 10]);
  const k = p * p - q;
  const corr = `$${k}$`;
  const dists = [`$${k-2}$`, `$${k-1}$`, `$${k+1}$`, `$${k+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}-${2*p}x+k=0$을 완전제곱식을 이용하여 풀었더니 해가 $x=${p}\\pm\\sqrt{${q}}$이었다. 이때 상수 $k$의 값을 고르시오.`,
    choices, answer,
    solution: `$(x-${p})^{2}=${q}$에서 $${fmtPoly(1, -2*p, k)}=0$이므로 $k=${k}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_2_010":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5);
  const halfA = randInt(1, 3);
  const a = 2 * halfA;
  const r1 = p - halfA, b = p + halfA;
  return {
    stem: `양수 $a$에 대하여 $4(x-${p})^{2}=a^{2}$의 해가 $x=${r1}$ 또는 $x=b$일 때, $a+b$의 값을 구하시오.`,
    choices: [], answer: String(a + b),
    solution: `$x-${p}=\\pm\\dfrac{a}{2}$에서 $${r1}=${p}-\\dfrac{a}{2}$이므로 $a=${a}$이고 $b=${p}+\\dfrac{${a}}{2}=${b}$이다.\n따라서 $a+b=${a+b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_2_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const A = pick([3, 5, 7]);
  const c = randInt(1, 5);
  // 4x^2 - 2Ax - c = 0 -> x = (A +- sqrt(A^2 + 4c))/4
  const B = A * A + 4 * c;
  return {
    stem: `이차방정식 $4x^{2}-${2*A}x-${c}=0$의 해가 $x=\\dfrac{A\\pm\\sqrt{B}}{4}$이다. 유리수 $A$, $B$에 대하여 $A+B$의 값을 구하시오.`,
    choices: [], answer: String(A + B),
    solution: `근의 공식에서 $x=\\dfrac{${A}\\pm\\sqrt{${B}}}{4}$이므로 $A+B=${A+B}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_2_012":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const b = pick([3, 5, 7]);
  const a = randInt(1, 5);
  const rad = b * b - 8 * a; // make sure > 0
  const aVal = rad > 0 ? a : 1;
  const radVal = b * b - 8 * aVal;
  return {
    stem: `이차방정식 $2x^{2}-${b}x+a=0$의 해가 $x=\\dfrac{b\\pm\\sqrt{${radVal}}}{4}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,
    choices: [], answer: String(aVal + b),
    solution: `근의 공식에서 $x=\\dfrac{${b}\\pm\\sqrt{${b*b}-8a}}{4}$이므로 $b=${b}$, $${b*b}-8a=${radVal}$에서 $a=${aVal}$이다.\n$a+b=${aVal+b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_2_013":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(2, 4), p = randInt(1, 3), c = randInt(2, 5);
  const a2 = 2 * k, b2 = -2 * p, d = randInt(1, 5);
  // k*a^2 - p*a + c = 0 => k*a^2 - p*a = -c => 2(k*a^2 - p*a) + d = -2c + d
  const ans = -2 * c + d;
  return {
    stem: `이차방정식 $${k}x^{2}-${p}x+${c}=0$의 한 해가 $a$일 때, $${a2}a^{2}${b2}a+${d}$의 값을 구하시오.`,
    choices: [], answer: String(ans),
    solution: `$${k}a^{2}-${p}a=-${c}$이므로 $${a2}a^{2}${b2}a+${d}=2(-${c})+${d}=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_2_018":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const d = randInt(5, 18);
  const sum = d * d + (d + 1) ** 2 + (d + 2) ** 2;
  return {
    stem: `가족과 함께 $1$월에 $2$박 $3$일 동안 여행을 가기로 하였다. $3$일간의 날짜를 제곱하여 모두 더하였더니 $${sum}$일 때, 출발 날짜는 $1$월 며칠인지 구하시오.`,
    choices: [], answer: String(d),
    solution: `출발 날짜를 $x$일이라 하면 $x^{2}+(x+1)^{2}+(x+2)^{2}=${sum}$이다.\n정리하면 $x^{2}+2x-${d*(d+2)}=0$, $(x+${d+2})(x-${d})=0$이므로 $x=${d}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_3_001":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(2, 4);
  const a = randInt(-5, -2), b = randInt(-4, 4);
  // k x^2 + p x = -k x^2 + q x + r => 2k(x^2 + ax + b) = 0
  const p = randInt(-3, 3), q = p - 2 * k * a, r = -2 * k * b;
  return {
    stem: `등식 $${fmtPoly(k, p, 0)}=${fmtPoly(-k, q, r)}$을 $x^{2}+ax+b=0$의 꼴로 나타낼 때, $a+b$의 값을 구하시오.`,
    choices: [], answer: String(a + b),
    solution: `모두 좌변으로 이항하고 $${2*k}$로 나누면 $${fmtPoly(1, a, b)}=0$이다.\n$a=${a}$, $b=${b}$이므로 $a+b=${a+b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_3_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), q = randInt(1, 4);
  const corr = `$1$`;
  const dists = [`$-1$`, `$0$`, `$2$`, `$3$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `$(x-${p})(x+${q})=ax^{2}-2x+1$이 $x$에 대한 이차방정식이 되도록 할 때, 다음 중 $a$의 값이 될 수 없는 것을 고르시오.`,
    choices, answer,
    solution: `좌변의 $x^{2}$의 계수는 $1$이므로 이차방정식이 되려면 $a\\neq1$이어야 한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_3_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(2, 7);
  const corr = `$-${k}$`;
  const dists = [`$-${k+2}$`, `$-${k-1}$`, `$${k-1}$`, `$${k}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}+${k}x-1=0$의 한 해를 $a$라고 할 때, $a-\\dfrac{1}{a}$의 값을 고르시오. (단, $a\\neq0$)`,
    choices, answer,
    solution: `$a^{2}+${k}a-1=0$의 양변을 $a$로 나누면 $a+${k}-\\dfrac{1}{a}=0$이므로 $a-\\dfrac{1}{a}=-${k}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_3_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(1, 3), r2 = randInt(2, 5);
  // (x+2)(2x+a)-b = 2(x-r1)(x-r2) = 2x^2 - 2(r1+r2)x + 2r1r2
  const a = -2 * (r1 + r2) - 4;
  const b = 2 * a - 2 * r1 * r2;
  const corr = `$${a+b}$`;
  const dists = [`$${a+b-3}$`, `$${a+b+3}$`, `$${a-b}$`, `$${-a-b}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $(x+2)(2x+a)=b$의 해가 $x=${r1}$ 또는 $x=${r2}$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`,
    choices, answer,
    solution: `$2(x${fmtSign(-r1)})(x${fmtSign(-r2)})=2x^{2}${fmtSign(-2*(r1+r2))}x${fmtSign(2*r1*r2)}$이므로 $a=${a}$, $b=${b}$, $a+b=${a+b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_3_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(1, 3), r2 = randInt(2, 5);
  // x^2 - ax + 2a = 0 with x = r1 -> r1^2 + (2 - r1)a = 0 -> a = -r1^2 / (2 - r1)
  // Pick r1 = -2 => 4 + 4a = 0 => a = -1! Or r1 = -4 => 16 + 6a? No, let's use k = 2 - r1:
  // If we write x^2 - ax + ka = 0, then r1^2 + (k - r1)a = 0. Choose r1 = -2, k = 2 -> a = -1!
  const k = pick([2, 3]);
  const r1v = k === 2 ? -2 : -3; // 4 + 4a = 0 -> a=-1; 9 + 6a? Use r1 = -3, k = 6 -> 9 + 9a = 0 -> a=-1
  const r1f = -2;
  const r2f = randInt(2, 6);
  return {
    stem: `이차방정식 $${fmtPoly(1, -(r1f+r2f), r1f*r2f)}=0$의 두 해 중에서 작은 해가 이차방정식 $x^{2}-ax+2a=0$의 한 해라고 할 때, $a$의 값을 구하시오.`,
    choices: [], answer: "-1",
    solution: `작은 해는 $x=-2$이므로 $x^{2}-ax+2a=0$에 대입하면 $4+4a=0$, $a=-1$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_3_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(3, 8);
  const k = randInt(1, 4);
  // x^2 + p x = m x + p m => (x - m)(x + p)? wait: x^2 + (p-m)x - pm = 0 -> D = (p+m)^2 = 0 -> m = -p!
  // mx^2 - k*m*x + 3 = 0 -> sum of roots = k!
  const corr = `$${k}$`;
  const dists = [`$-${k}$`, `$-1$`, `$${k+1}$`, `$${k+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}+${p}x=mx+${p}m$이 중근을 가질 때, 이차방정식 $mx^{2}-${k}mx+3=0$의 두 근의 합을 고르시오.`,
    choices, answer,
    solution: `$x^{2}+(${p}-m)x-${p}m=0$이 중근을 가지므로 $(${p}+m)^{2}=0$, $m=-${p}$이다.\n$-${p}x^{2}+${k*p}x+3=0$의 두 근의 합은 $${k}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_3_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = -randInt(2, 4);
  const b = randInt(3, 6); // other root > 0
  // (a - a0)(a - b) = 0 => a^2 - (a+b)a + ab = 0.
  // Line: x - 2y = a, point (a^2 - c, a) -> a^2 - c - 2a = a -> a^2 - 3a - c = 0
  const k = randInt(2, 4);
  const c = -(a * a - (k + 1) * a);
  return {
    stem: `직선 $x-${k}y=a$가 제$3$사분면 위의 점 $(a^{2}-${c},\\, a)$를 지날 때, $a$의 값을 구하시오.`,
    choices: [], answer: String(a),
    solution: `점을 대입하면 $a^{2}-${k+1}a-${c}=0$, $(a${fmtSign(-a)})(a${fmtSign(-(k+1-a))})=0$이다.\n제$3$사분면 위의 점이므로 $a<0$에서 $a=${a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_3_008":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const A = randInt(2, 6), B = pick([7, 11, 13, 15, 17]);
  const ans = B - A;
  const corr = `$${ans}$`;
  const dists = [`$${ans-2}$`, `$${ans-1}$`, `$${ans+1}$`, `$${ans+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `유리수 $A$, $B$에 대하여 이차방정식 $(x-A)^{2}=${B}$의 해가 $x=${A}\\pm\\sqrt{B}$일 때, $B-A$의 값을 고르시오.`,
    choices, answer,
    solution: `$x=A\\pm\\sqrt{${B}}$이므로 $A=${A}$, $B=${B}$, $B-A=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_3_009":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = pick([2, 3, 4]), p = randInt(2, 6), halfDiff = randInt(2, 5);
  const a = k * halfDiff * halfDiff;
  return {
    stem: `이차방정식 $${k}(x-${p})^{2}=a$의 두 해의 차가 $${2*halfDiff}$가 되기 위한 양수 $a$의 값을 구하시오.`,
    choices: [], answer: String(a),
    solution: `$x=${p}\\pm\\sqrt{\\dfrac{a}{${k}}}$에서 두 해의 차가 $2\\sqrt{\\dfrac{a}{${k}}}=${2*halfDiff}$이므로 $a=${a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_3_010":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const c = randInt(2, 5);
  // (2-k)^2 + (-2)(1+k) = -(k+c) => k^2 - 5k + (2+c) = 0; sum of k = 5!
  // Let's vary 2 -> p in [2,3]: (p-k)^2 - 2(1+k) = -(k+c) => k^2 - (2p+1)k + (p^2-2+c) = 0 => sum = 2p+1
  const p = pick([2, 3]);
  const sum = 2 * p + 1;
  const corr = `$${sum}$`;
  const dists = [`$-${sum}$`, `$-${p}$`, `$${p}$`, `$${sum-2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `$x$에 대한 이차방정식 $(${p}x-k)^{2}+(x-3)(x+k)=-x(k+${c})$의 한 근이 $x=1$일 때, 모든 상수 $k$의 값의 합을 고르시오.`,
    choices, answer,
    solution: `$x=1$을 대입해 정리하면 $k^{2}-${sum}k+${p*p-2+c}=0$이다.\n따라서 모든 $k$의 값의 합은 $${sum}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_3_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const A = randInt(2, 5);
  const p = randInt(2, 4);
  // Ax^2 - 2px - 1 = 0 => x = (p +- sqrt(p^2 + A))/A
  const B = p * p + A;
  const ans = A + B;
  const corr = `$${ans}$`;
  const dists = [`$${ans-3}$`, `$${ans-2}$`, `$${ans-1}$`, `$${ans+1}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `정수 $A$, $B$에 대하여 이차방정식 $Ax^{2}-${2*p}x-1=0$의 해가 $x=\\dfrac{${p}\\pm\\sqrt{B}}{${A}}$일 때, $A+B$의 값을 고르시오.`,
    choices, answer,
    solution: `근의 공식에서 $x=\\dfrac{${p}\\pm\\sqrt{${p*p}+A}}{A}$이므로 $A=${A}$, $B=${B}$, $A+B=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3b_u2_2_3_012":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 4), r1 = r + 1, r2 = -randInt(2, 4);
  // (1/6)(x-r)(x-r1) = 0 and 0.1(x-r)(x-r2) = 0
  return {
    stem: `두 이차방정식 $\\dfrac{1}{6}x^{2}${fmtSign(-(r+r1))=== '+0' ? '' : (-(r+r1)===0?'':`+${frac(-(r+r1),6)}x`).replace(/\+-/g,'-')}+${frac(r*r1,6)}=0$, $0.1x^{2}${fmtSign(-(r+r2))==='0'?'':`${(-(r+r2)*0.1)>=0?'+':''}${(-(r+r2)*0.1).toFixed(1)}x`}${((r*r2)*0.1)>=0?'+':''}${(r*r2*0.1).toFixed(1)}=0$의 공통인 해를 구하시오.`,
    choices: [], answer: String(r),
    solution: `두 식을 정리하면 $(x-${r})(x-${r1})=0$과 $(x-${r})(x${fmtSign(-r2)})=0$이므로 공통인 해는 $${r}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_1_001":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 5);
  const corr = "ㄱ, ㄷ, ㄹ";
  const dists = ["ㄱ, ㄴ", "ㄴ, ㄹ", "ㄱ, ㄴ, ㄷ", "ㄴ, ㄷ, ㄹ"];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음 <보기>에서 이차방정식인 것을 모두 고른 것을 고르시오.\n<보기>\nㄱ. $x^{2}-${a}x+2=0$  ㄴ. $2x-1=${a}$\nㄷ. $-${a}x+4=x^{2}$  ㄹ. $3x(x-1)=2x^{2}+${a}$`,
    choices, answer,
    solution: `ㄴ은 일차방정식이고 ㄱ, ㄷ, ㄹ은 정리하면 $x^{2}$의 계수가 $0$이 아니므로 이차방정식이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_1_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(1, 2), r2 = pick([-2, -1, 1, 2].filter(v => v !== r1));
  const b = -(r1 + r2), c = r1 * r2;
  return {
    stem: `$x$의 값이 $-2$, $-1$, $0$, $1$, $2$일 때, 이차방정식 $${fmtPoly(1, b, c)}=0$의 모든 해의 합을 구하시오.`,
    choices: [], answer: String(r1 + r2),
    solution: `$(${fmtLin(1, -r1)})(${fmtLin(1, -r2)})=0$이므로 두 해는 $${r1}$, $${r2}$이고 합은 $${r1+r2}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_1_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 4), b = randInt(2, 5);
  const a = -(r * r + b * r);
  return {
    stem: `이차방정식 $x^{2}+${b}x+a=0$의 한 근이 $x=${r}$일 때, 상수 $a$의 값을 구하시오.`,
    choices: [], answer: String(a),
    solution: `$x=${r}$을 대입하면 $${r*r}+${b*r}+a=0$이므로 $a=${a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_1_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(2, 5);
  const corr = `$${k}$`;
  const dists = [`$-${k}$`, `$0$`, `$1$`, `$${k+1}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `$ax^{2}+2x-1=${k}(x-1)^{2}$이 $x$에 관한 이차방정식이 되도록 할 때, 상수 $a$의 값이 될 수 없는 것을 고르시오.`,
    choices, answer,
    solution: `우변의 $x^{2}$의 계수가 $${k}$이므로 $a\\neq ${k}$이어야 한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_1_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = pick([2, 3, 4]), r = randInt(2, 4);
  // (ax - 1)(x + r) = ax^2 + (ar - 1)x - r = 0
  const b = a * r - 1, c = -r;
  const corr = `$x=-${r}$ 또는 $x=\\dfrac{1}{${a}}$`;
  const dists = [
    `$x=-${r}$ 또는 $x=${a}$`,
    `$x=\\dfrac{1}{${a}}$ 또는 $x=${r}$`,
    `$x=\\dfrac{2}{${a}}$ 또는 $x=${r}$`,
    `$x=-\\dfrac{1}{${a}}$ 또는 $x=${r}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $${fmtPoly(a, b, c)}=0$의 해를 고르시오.`,
    choices, answer,
    solution: `$(${a}x-1)(x+${r})=0$이므로 $x=-${r}$ 또는 $x=\\dfrac{1}{${a}}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_1_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = randInt(3, 6), r2 = randInt(1, r1 - 1);
  const a = -(r1 + r2);
  const c = r1 * r2; // express as -2a - off
  const off = -2 * a - c;
  const corr = `$x=${r2}$`;
  const dists = [`$x=-${r1}$`, `$x=-${r2}$`, `$x=${r2+2}$`, `$x=${r1+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `상수 $a$에 대하여 이차방정식 $x^{2}+ax-2a${fmtSign(-off)}=0$의 한 근이 $x=${r1}$일 때, 다른 한 근을 고르시오.`,
    choices, answer,
    solution: `$x=${r1}$을 대입하면 $a=${a}$이고 $x^{2}${a}x+${c}=0$에서 $(x-${r1})(x-${r2})=0$이므로 다른 한 근은 $x=${r2}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_1_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(3, 6);
  const m = p + 1;
  const corr = `$${m}$`;
  const dists = [`$${m-4}$`, `$${m-3}$`, `$${m-2}$`, `$${m-1}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}+2(m-1)x+${p*p}=0$이 중근을 갖도록 하는 양수 $m$의 값을 고르시오.`,
    choices, answer,
    solution: `$(m-1)^{2}=${p*p}$이므로 양수 $m=${m}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_1_008":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = pick([2, 3]);
  const r = randInt(2, 5);
  const a = -2 * k * r, b = k * r * r;
  const ans = a + b;
  const corr = `$${ans}$`;
  const dists = [`$${ans-8}$`, `$${ans-4}$`, `$${ans+4}$`, `$${ans+8}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `상수 $a$, $b$에 대하여 이차방정식 $${k}x^{2}+ax+b=0$의 중근이 $x=${r}$일 때, $a+b$의 값을 고르시오.`,
    choices, answer,
    solution: `$${k}(x-${r})^{2}=${k}x^{2}${a}x+${b}=0$이므로 $a=${a}$, $b=${b}$, $a+b=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_1_009":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 5), r1 = -randInt(1, 3), r2 = r + randInt(2, 4);
  const a = 3;
  return {
    stem: `두 이차방정식 $${fmtPoly(a, -a*(r+r1), a*r*r1)}=0$, $${fmtPoly(1, -(r+r2), r*r2)}=0$을 동시에 만족시키는 $x$의 값을 구하시오.`,
    choices: [], answer: String(r),
    solution: `두 식을 인수분해하면 $${a}(x-${r})(x${fmtSign(-r1)})=0$과 $(x-${r})(x-${r2})=0$이므로 공통인 해는 $${r}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_1_010":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const b = randInt(2, 5);
  const c = pick([3, 5, 7, 11]);
  const ga = b * b, na = b * b, da = b, ra = b * b + c;
  const ans = ga + na + da + ra;
  const fig = PT.svg(360, 195,
    `<rect x="10" y="8" width="340" height="178" fill="white" stroke="#222" stroke-width="1.3"/>` +
    PT.text(180, 36, `x² + ${2*b}x = ${c}`, {fs:15}) +
    PT.text(180, 74, `x² + ${2*b}x + (가) = ${c} + (나)`, {fs:15}) +
    PT.text(180, 112, `(x + (다))² = (라)`, {fs:15}) +
    PT.text(180, 150, `x = -(다) ± √(라)`, {fs:15})
  );
  return {
    stem: `다음은 완전제곱식을 이용하여 이차방정식 $x^{2}+${2*b}x-${c}=0$을 푸는 과정이다. (가)~(라)에 알맞은 수의 합을 구하시오.`,
    choices: [], answer: String(ans),
    solution: `(가)$=${ga}$, (나)$=${na}$, (다)$=${da}$, (라)$=${ra}$이므로 합은 $${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_1_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), q = randInt(3, 12);
  const c = q - p * p;
  return {
    stem: `상수 $a$, $b$에 대하여 이차방정식 $x^{2}-${2*p}x=${c}$을 $(x+a)^{2}=b$의 꼴로 나타낼 때, $a+b$의 값을 구하시오.`,
    choices: [], answer: String(-p + q),
    solution: `$(x-${p})^{2}=${q}$이므로 $a=-${p}$, $b=${q}$, $a+b=${-p+q}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_1_012":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), q = pick([2, 3, 5, 7]);
  const a = -2 * p, b = p * p - q;
  const ans = a + b;
  const corr = `$${ans}$`;
  const dists = [`$${ans-2}$`, `$${ans+2}$`, `$${ans+4}$`, `$${-ans}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `상수 $a$, $b$에 대하여 이차방정식 $x^{2}+ax+b=0$을 제곱근을 이용하여 풀었더니 해가 $x=${p}\\pm\\sqrt{${q}}$이었다. 이때 $a+b$의 값을 고르시오.`,
    choices, answer,
    solution: `$(x-${p})^{2}=${q}$에서 $x^{2}${a}x${fmtSign(b)}=0$이므로 $a+b=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_1_013":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = pick([2, 3]), p = -randInt(2, 4), q = pick([3, 5, 7]);
  const ans = p - q;
  const corr = `$${ans}$`;
  const dists = [`$${ans-2}$`, `$${ans+2}$`, `$${-ans}$`, `$${p+q}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `유리수 $p$, $q$에 대하여 이차방정식 $${k}(x${fmtSign(-p)})^{2}-${k*q}=0$의 해가 $x=p\\pm\\sqrt{q}$일 때, $p-q$의 값을 고르시오.`,
    choices, answer,
    solution: `$x=${p}\\pm\\sqrt{${q}}$이므로 $p=${p}$, $q=${q}$, $p-q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_1_014":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = pick([2, 3]), b = pick([5, 7]), c = -pick([1, 2]);
  const D = b * b - 4 * a * c;
  const corr = `$x=\\dfrac{-${b}\\pm\\sqrt{${D}}}{${2*a}}$`;
  const dists = [
    `$x=\\dfrac{${b}\\pm\\sqrt{${D}}}{${2*a}}$`,
    `$x=\\dfrac{${b}\\pm\\sqrt{${b*b+4*a*c}}}{${2*a}}$`,
    `$x=\\dfrac{-${b}\\pm\\sqrt{${b*b+4*a*c}}}{${2*a}}$`,
    `$x=\\dfrac{-${b}\\pm\\sqrt{${D}}}{${a}}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $${a}x^{2}+${b}x${c}=0$의 해를 고르시오.`,
    choices, answer,
    solution: `근의 공식에서 $x=\\dfrac{-${b}\\pm\\sqrt{${D}}}{${2*a}}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_1_015":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const A = -randInt(2, 4);
  const c = randInt(1, 3);
  // (x+2)(x-4) = -6x + c => x^2 + 4x - (8+c) = 0 => x = -2 +- sqrt(12+c)
  const B = 4 + 8 + c;
  return {
    stem: `유리수 $A$, $B$에 대하여 이차방정식 $(x+2)(x-4)=-6x+${c}$의 해가 $x=A\\pm\\sqrt{B}$일 때, $A+B$의 값을 구하시오.`,
    choices: [], answer: String(-2 + B),
    solution: `정리하면 $x^{2}+4x-${8+c}=0$이고 $x=-2\\pm\\sqrt{${B}}$이므로 $A+B=${-2+B}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_2_001":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 5);
  const corr = `$(x+${a})^{2}=x^{2}$`;
  const dists = [
    `$x(x-${a})=0$`,
    `$x^{2}+3x=3x+${a}$`,
    `$x^{2}=${a}(x+6)$`,
    `$2x^{2}-x-${a}=0$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: "다음 중 이차방정식이 아닌 것을 고르시오.",
    choices, answer,
    solution: `${corr}을 정리하면 $${2*a}x+${a*a}=0$으로 일차방정식이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_2_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 4), b = randInt(1, 3), c = randInt(2, 6);
  // a*x*(x-b) = x^2 + c => (a-1)x^2 - ab x - c = 0
  const p = a - 1, q = -a * b, r = -c;
  return {
    stem: `이차방정식 $${a}x(x-${b})=x^{2}+${c}$를 $px^{2}+qx+r=0$의 꼴로 나타낼 때, 상수 $p$, $q$, $r$에 대하여 $p+q+r$의 값을 구하시오.`,
    choices: [], answer: String(p + q + r),
    solution: `정리하면 $${fmtPoly(p, q, r)}=0$이므로 $p+q+r=${p+q+r}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_2_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 5);
  const corr = `$2x^{2}-${2*r+1}x+${r}=0 [${r}]$`;
  const dists = [
    `$x^{2}-6x=0 [-6]$`,
    `$x^{2}-5x-14=0 [-7]$`,
    `$x^{2}-x-20=0 [4]$`,
    `$x^{2}+7x+6=0 [-2]$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: "다음 중 [ ] 안의 수가 주어진 이차방정식의 해인 것을 고르시오.",
    choices, answer,
    solution: `$x=${r}$을 대입하면 ${corr}이 참이 된다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_2_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = pick([2, 3, 4]), b = k + 2;
  const corr = `$${b}$`;
  const dists = [`$${b-3}$`, `$${b-2}$`, `$${b-1}$`, `$${b+1}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `$(a-2)x^{2}-3=(${k}x+1)(x-3)$이 $x$에 대한 이차방정식이 되도록 하는 상수 $a$의 값이 될 수 없는 것을 고르시오.`,
    choices, answer,
    solution: `우변의 $x^{2}$ 계수가 $${k}$이므로 $a-2\\neq ${k}$, 즉 $a\\neq ${b}$이어야 한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_2_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  // (x - r1)(x - r2) = 0 -> build 2(x+1)(x-2) - (x+3)^2 = x^2 - 8x - 13 -> let's pick clean roots r1 < r2!
  const r1 = -randInt(1, 3), r2 = randInt(4, 10);
  // x^2 - (r1+r2)x + r1*r2 = 0 -> compare with 2x^2 - 2x - 4 - (x^2 + 6x + 9 + c)
  // Actually: 2(x+1)(x-2) = x^2 + ax + b -> x^2 - (a+2)x - (4+b) = 0
  const a = (r1 + r2) - 2, b = -(r1 * r2 + 4);
  return {
    stem: `이차방정식 $2(x+1)(x-2)=${fmtPoly(1, a, b)}$의 두 근 중 큰 근을 구하시오.`,
    choices: [], answer: String(r2),
    solution: `정리하면 $${fmtPoly(1, -(r1+r2), r1*r2)}=0$, $(${fmtLin(1,-r1)})(${fmtLin(1,-r2)})=0$이므로 큰 근은 $${r2}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_2_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const lead = pick([2, 3]), r1 = randInt(2, 4), num = pick([1, 3, 5]);
  // (lead*x - num)(x - r1) = lead*x^2 - (lead*r1 + num)x + num*r1 = 0
  const b = -(lead * r1 + num), c = num * r1;
  const corr = `$x=${frac(num, lead)}$`;
  const dists = [
    `$x=-${frac(num, lead)}$`,
    `$x=-1$`,
    `$x=1$`,
    `$x=${r1+1}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `상수 $a$에 대하여 이차방정식 $(a-1)x^{2}${b}x+${c}=0$의 한 근이 $x=${r1}$일 때, 다른 한 근을 고르시오.`,
    choices, answer,
    solution: `$x=${r1}$을 대입하면 $a-1=${lead}$이므로 $(${lead}x-${num})(x-${r1})=0$에서 다른 한 근은 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_2_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), q = randInt(3, 6);
  const corr = "ㄱ, ㄴ, ㅁ";
  const dists = ["ㄱ, ㄴ", "ㄱ, ㄷ", "ㄴ, ㅁ", "ㄷ, ㄹ, ㅁ"];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음 <보기>의 이차방정식 중에서 중근을 가지는 것을 모두 고른 것을 고르시오.\n<보기>\nㄱ. $x^{2}-${2*p}x+${p*p}=0$  ㄴ. $x^{2}-${2*q}x+${q*q}=0$\nㄷ. $x^{2}-5x+6=0$  ㄹ. $x^{2}+x+2=0$  ㅁ. $9x^{2}+12x+4=0$`,
    choices, answer,
    solution: `ㄱ $(x-${p})^{2}=0$, ㄴ $(x-${q})^{2}=0$, ㅁ $(3x+2)^{2}=0$이 중근을 갖는다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_2_008":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(4, 9);
  const k = 2 * p;
  const corr = `$${k}$`;
  const dists = [`$${k-2}$`, `$${k+2}$`, `$${k+4}$`, `$${k+6}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}+kx+${p*p}=0$이 중근을 갖도록 하는 양수 $k$의 값을 고르시오.`,
    choices, answer,
    solution: `$\\left(\\dfrac{k}{2}\\right)^{2}=${p*p}$이므로 양수 $k=${k}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_2_009":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = pick([-4, -3, -2, 2, 3, 4]);
  const a = -2 * r, b = r * r;
  const corr = `$${frac(a, b)}$`;
  const dists = [`$${frac(-a, b)}$`, `$1$`, `$${frac(b, a)}$`, `$2$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `상수 $a$, $b$에 대하여 이차방정식 $x^{2}+ax+b=0$의 중근이 $x=${r}$일 때, $\\dfrac{a}{b}$의 값을 고르시오.`,
    choices, answer,
    solution: `$(${fmtLin(1, -r)})^{2}=${fmtPoly(1, a, b)}=0$이므로 $a=${a}$, $b=${b}$, $\\dfrac{a}{b}=${frac(a, b)}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_2_010":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 5), b = randInt(5, 15);
  const c = b - a * a;
  return {
    stem: `이차방정식 $${fmtPoly(1, 2*a, -c)}=0$을 $(x+a)^{2}=b$의 꼴로 나타낼 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,
    choices: [], answer: String(a + b),
    solution: `$(x+${a})^{2}=${b}$이므로 $a=${a}$, $b=${b}$, $a+b=${a+b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_2_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 6), q = pick([2, 3, 5, 7, 11]);
  const c = p * p - q;
  // x^2 - (2p - k)x + c = k x
  const k = randInt(2, 5);
  return {
    stem: `이차방정식 $x^{2}-${2*p-k}x${fmtSign(c)}=${k}x$의 해가 $x=p\\pm\\sqrt{q}$일 때, 유리수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`,
    choices: [], answer: String(p + q),
    solution: `정리하면 $x^{2}-${2*p}x${fmtSign(c)}=0$, $x=${p}\\pm\\sqrt{${q}}$이므로 $p+q=${p+q}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_2_012":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = -randInt(2, 5), q = pick([2, 3, 5, 6, 7]);
  const a = -2 * p, b = p * p - q;
  const ans = a + b;
  const corr = `$${ans}$`;
  const dists = [`$${ans-4}$`, `$${ans-2}$`, `$${ans+2}$`, `$${ans+4}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `상수 $a$, $b$에 대하여 이차방정식 $x^{2}+ax+b=0$을 제곱근을 이용하여 풀었더니 해가 $x=${p}\\pm\\sqrt{${q}}$이었다. 이때 $a+b$의 값을 고르시오.`,
    choices, answer,
    solution: `$(x${fmtSign(-p)})^{2}=${q}$에서 $x^{2}+${a}x${fmtSign(b)}=0$이므로 $a+b=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_2_013":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const b = pick([3, 5, 7]);
  const c = -pick([1, 2, 3]);
  const A = -b, B = b * b - 8 * c;
  const ans = A + B;
  const corr = `$${ans}$`;
  const dists = [`$${-ans}$`, `$${B-A}$`, `$${ans-5}$`, `$${ans+5}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `유리수 $A$, $B$에 대하여 이차방정식 $2x^{2}+${b}x${c}=0$의 해가 $x=\\dfrac{A\\pm\\sqrt{B}}{4}$일 때, $A+B$의 값을 고르시오.`,
    choices, answer,
    solution: `근의 공식에서 $x=\\dfrac{${A}\\pm\\sqrt{${B}}}{4}$이므로 $A+B=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_2_014":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = randInt(1, 3), r2 = r1 + randInt(1, 3);
  const b = -(r1 + r2), c = r1 * r2;
  const corr = `$x=${r1}$ 또는 $x=${r2}$`;
  const dists = [
    `$x=-${r1}$ 또는 $x=${r2}$`,
    `$x=-${r1}$ 또는 $x=-${r2}$`,
    `$x=\\dfrac{${r1+r2}\\pm\\sqrt{17}}{2}$`,
    `$x=\\dfrac{-${r1+r2}\\pm\\sqrt{17}}{2}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $0.1x^{2}${b*0.1>=0?'+':''}${(b*0.1).toFixed(1)}x=-${frac(c, 10)}$의 해를 고르시오.`,
    choices, answer,
    solution: `양변에 $10$을 곱하면 $x^{2}${fmtSign(b)}x+${c}=0$, $(x-${r1})(x-${r2})=0$이므로 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_2_015":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const A = pick([9, 11, 13, 15]);
  const c = randInt(5, 12);
  // x^2 - Ax + c = 0 => B = A^2 - 4c
  // Express as 7(x-1)^2 + 6x = 6x^2 + (A-8+...): 7x^2 - 8x + 7 - (6x^2 + (A-8)x + 7-c) = x^2 - Ax + c
  const b2 = A - 8, c2 = 7 - c;
  const B = A * A - 4 * c;
  return {
    stem: `유리수 $A$, $B$에 대하여 이차방정식 $7(x-1)^{2}+6x=${fmtPoly(6, b2, c2)}$의 해가 $x=\\dfrac{A\\pm\\sqrt{B}}{2}$일 때, $A+B$의 값을 구하시오.`,
    choices: [], answer: String(A + B),
    solution: `좌변을 전개해 정리하면 $x^{2}-${A}x+${c}=0$이다.\n$x=\\dfrac{${A}\\pm\\sqrt{${B}}}{2}$이므로 $A+B=${A+B}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_2_017":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(15, 48);
  const prod = p * (p + 1);
  return {
    stem: `책을 펼쳤을 때, 양쪽 면의 두 쪽수의 곱이 $${prod}$이다. 이때 두 쪽수의 합을 구하시오.`,
    choices: [], answer: String(2 * p + 1),
    solution: `두 쪽수를 $x$, $x+1$이라 하면 $x(x+1)=${prod}$이다.\n$(x+${p+1})(x-${p})=0$에서 $x=${p}$이므로 합은 $${2*p+1}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_2_018":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(2, 6);
  const m = randInt(3, 7);
  // (x+k)^2 = m(x+k) => x = -k or x = m - k => sum = m - 2k
  const ans = m - 2 * k;
  return {
    stem: `어떤 수 $x$에 $${k}$을 더하여 제곱해야 할 것을 잘못하여 $x$에 $${k}$을 더하여 $${m}$배를 하였더니 그 결과가 같았다. 이때 $x$의 값이 될 수 있는 모든 수의 합을 구하시오.`,
    choices: [], answer: String(ans),
    solution: `$(x+${k})^{2}=${m}(x+${k})$에서 $(x+${k})(${fmtLin(1, k-m)})=0$이므로 $x=-${k}$ 또는 $x=${m-k}$이다.\n합은 $${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_3_001":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 5);
  const corr = "ㄱ, ㄷ";
  const dists = ["ㄱ, ㄴ", "ㄴ, ㄹ", "ㄱ, ㄷ, ㅁ", "ㄷ, ㄹ, ㅁ"];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음 <보기>에서 이차방정식인 것을 모두 고른 것을 고르시오.\n<보기>\nㄱ. $x^{2}-${a}x=${a}x-1$  ㄴ. $3x^{2}=3x(x-${a})$\nㄷ. $(x+1)(x+${a})=x+${a}$  ㄹ. $3x(x^{2}-1)=0$  ㅁ. $3x^{2}+1=3x^{3}$`,
    choices, answer,
    solution: `ㄴ은 일차방정식, ㄹ·ㅁ은 삼차방정식이므로 이차방정식은 ㄱ, ㄷ이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_3_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 5);
  const corr = "ㄱ";
  const dists = ["ㄴ", "ㄱ, ㄷ", "ㄴ, ㄹ", "ㄱ, ㄷ, ㄹ"];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음 <보기>에서 [ ] 안의 수가 주어진 이차방정식의 해인 것을 모두 고른 것을 고르시오.\n<보기>\nㄱ. $(x-1)(x+${r})=0 [1]$  ㄴ. $x^{2}+5x+6=0 [2]$\nㄷ. $(x-3)^{2}-2=0 [4]$  ㄹ. $x^{2}-3x-28=0 [-7]$`,
    choices, answer,
    solution: `각각 대입하면 참이 되는 것은 ㄱ뿐이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_3_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 4);
  const c = pick([5, 7, 11]);
  // r^2 + r*a - c = 0 => a = (c - r^2)/r
  const corr = `$${frac(c - r*r, r)}$`;
  const dists = [`$-2$`, `$${frac(r*r - c, r)}$`, `$${frac(c + r*r, r)}$`, `$1$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `$x$에 관한 이차방정식 $x^{2}+ax-${c}=0$의 한 근이 $x=${r}$일 때, 상수 $a$의 값을 고르시오.`,
    choices, answer,
    solution: `$x=${r}$을 대입하면 $${r*r}+${r}a-${c}=0$이므로 $a=${frac(c-r*r, r)}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_3_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(2, 5);
  // 2(x+k)^2 = x(x+k) => (x+k)(x+2k) = 0 => roots -k, -2k => prod = 2*k^2
  const prod = 2 * k * k;
  const corr = `$${prod}$`;
  const dists = [`$-${prod}$`, `$-${k*k}$`, `$${k*k}$`, `$${3*k*k}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $2(x+${k})^{2}=x(x+${k})$의 두 근을 $a$, $b$라고 할 때, $ab$의 값을 고르시오.`,
    choices, answer,
    solution: `$(x+${k})\\{2(x+${k})-x\\}=0$, $(x+${k})(x+${2*k})=0$이므로 두 근은 $-${k}$, $-${2*k}$이고 $ab=${prod}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_3_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r2 = randInt(1, 5);
  // (x+3)(x-r2) = x^2 + (3-r2)x - 3*r2 = 0 at a=1
  // ax^2 - (a - (3-r2 + 3))x + a - (3*r2 + 1) = 0 -> let's verify at x=-3:
  // 9a + 3(a - 6 + r2) + a - 3*r2 - 1 = 13a - 19 -> no!
  // Clean way: a=1 gives x^2 + (3-r2)x - 3*r2 = 0.
  // Make coefficient of a vanish? No, make (a-1)*(...) = 0!
  // At x=-3: 9a + 3(a - k) + a - m = 13a - (3k+m) = 0 -> set 3k+m = 13!
  // For a=1: x^2 + (1-k)x + (1-m) = 0. We want x=-3 to be root, so 9 - 3(1-k) + 1 - m = 0 -> 7 + 3k - m = 0 -> m = 3k + 7.
  // Combine 3k + m = 13 and m = 3k + 7 => 6k = 6 => k = 1, m = 10? Wait: 9+0+1-10=0 -> x^2 - 9 = 0 (other root 3).
  // To get any r2: 9a + 3(a-k) + (a-m) = 13(a-1) -> 9+3(1-k)+(1-m) = 0 -> 3k+m = 13, and 1-k = 3-r2 -> k = r2-2, m = 19-3r2!
  const r = randInt(1, 5);
  const k = r - 2, m = 19 - 3 * r;
  return {
    stem: `상수 $a$에 대하여 이차방정식 $ax^{2}-(a${fmtSign(-k)})x+a${fmtSign(-m)}=0$의 한 근이 $x=-3$일 때, 다른 한 근을 구하시오.`,
    choices: [], answer: String(r),
    solution: `$x=-3$을 대입하면 $13a=13$, $a=1$이다.\n$x^{2}${fmtSign(3-r)}x${fmtSign(-3*r)}=0$에서 $(x+3)(x-${r})=0$이므로 다른 한 근은 $${r}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_3_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 6);
  const k = randInt(1, 5);
  const c = p * p + k;
  return {
    stem: `이차방정식 $x^{2}+${2*p}x+${c}-k=0$이 중근을 가질 때, 상수 $k$의 값을 구하시오.`,
    choices: [], answer: String(k),
    solution: `$${c}-k=${p*p}$이어야 하므로 $k=${k}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_3_008":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 6), d = randInt(2, 5);
  const hyp2 = a * a + (a + d) * (a + d);
  const deg = Math.atan2(a, a + d) * 180 / Math.PI;
  const fig = PT.drawRightTri({
    deg,
    aLabel: 'B', bLabel: 'A', cLabel: 'C',
    acLabel: `a+${d}`, bcLabel: 'a', abLabel: `√${hyp2}`,
    w: 250, h: 190
  });
  return {
    stem: `다음 그림과 같이 $\\angle C=90^{\\circ}$인 직각삼각형 $ABC$에서 $\\overline{AB}=\\sqrt{${hyp2}}$, $\\overline{BC}=a+${d}$, $\\overline{CA}=a$일 때, $a$의 값을 구하시오.`,
    choices: [], answer: String(a),
    solution: `$a^{2}+(a+${d})^{2}=${hyp2}$에서 $a^{2}+${d}a-${a*(a+d)}=0$, $(a+${a+d})(a-${a})=0$이다.\n$a>0$이므로 $a=${a}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_3_009":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 6);
  const corr = `$x=-${r}$`;
  const dists = [`$x=${r}$`, `$x=1$`, `$x=\\dfrac{1}{${r}}$`, `$x=-1$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음 <보기>의 이차방정식의 공통인 해를 고르시오.\n<보기>\n㉠ $x^{2}-${r*r}=0$  ㉡ $x^{2}+${2*r}x+${r*r}=0$\n㉢ $(${r}x-1)(x+${r})=0$  ㉣ $x^{2}+${r-2}x-${2*r}=0$`,
    choices, answer,
    solution: `네 이차방정식 모두 $(x+${r})$을 인수로 가지므로 공통인 해는 $x=-${r}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_3_010":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = pick([2, 3]), A = randInt(2, 5), B = pick([3, 5, 7]);
  const ans = A + B;
  const corr = `$${ans}$`;
  const dists = [`$${ans-2}$`, `$${ans-1}$`, `$${ans+1}$`, `$${ans+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `유리수 $A$, $B$에 대하여 이차방정식 $${k}(x-${A})^{2}=${k*B}$의 해가 $x=A\\pm\\sqrt{B}$일 때, $A+B$의 값을 고르시오.`,
    choices, answer,
    solution: `$(x-${A})^{2}=${B}$이므로 $x=${A}\\pm\\sqrt{${B}}$, $A+B=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_3_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), q = pick([2, 3, 5, 7]);
  const a = -2 * p, b = p * p - q;
  const ans = a + b;
  const corr = `$${ans}$`;
  const dists = [`$${ans-4}$`, `$${ans-1}$`, `$${ans+2}$`, `$${-ans}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}+ax+b=0$을 제곱근을 이용하여 풀었더니 해가 $x=${p}\\pm\\sqrt{${q}}$이었다. 상수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`,
    choices, answer,
    solution: `$(x-${p})^{2}=${q}$에서 $x^{2}${a}x${fmtSign(b)}=0$이므로 $a+b=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_3_012":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), q = pick([5, 6, 7, 10]);
  // x + 5 > 3x - 3 => x < 4; pick threshold T = p + 2 so p - sqrt(q) < T < p + sqrt(q)
  const T = p + 2;
  // x + b1 > 3x - b2 => 2x < b1 + b2 = 2T
  const b1 = randInt(2, 5), b2 = 2 * T - b1;
  return {
    stem: `이차방정식 $(x-${p})^{2}=${q}$의 해 중 일차부등식 $x+${b1}>3x-${b2}$를 만족시키는 해가 $x=p-\\sqrt{q}$일 때, 유리수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`,
    choices: [], answer: String(p + q),
    solution: `$x=${p}\\pm\\sqrt{${q}}$이고 부등식의 해는 $x<${T}$이므로 $x=${p}-\\sqrt{${q}}$, $p+q=${p+q}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_3_014":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const b = pick([3, 5, 7]), c = -pick([1, 2]);
  const A = -b, B = b * b - 12 * c;
  const ans = B - A;
  const corr = `$${ans}$`;
  const dists = [`$${B+A}$`, `$${ans-5}$`, `$${ans-2}$`, `$${ans+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `유리수 $A$, $B$에 대하여 이차방정식 $3x^{2}+${b}x${c}=0$의 근이 $x=\\dfrac{A\\pm\\sqrt{B}}{6}$일 때, $B-A$의 값을 고르시오.`,
    choices, answer,
    solution: `근의 공식에서 $x=\\dfrac{${A}\\pm\\sqrt{${B}}}{6}$이므로 $B-A=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3c_u3_1_3_015":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const m = -randInt(2, 5);
  const n = -1;
  const rad = 1 - 8 * m;
  const ans = n - m;
  const corr = `$${ans}$`;
  const dists = [`$${-ans}$`, `$${ans-2}$`, `$${ans+2}$`, `$${ans+4}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `상수 $m$에 대하여 이차방정식 $2x^{2}+x+m=0$의 해가 $x=\\dfrac{n\\pm\\sqrt{${rad}}}{4}$일 때, $n-m$의 값을 고르시오.`,
    choices, answer,
    solution: `근의 공식에서 $x=\\dfrac{-1\\pm\\sqrt{1-8m}}{4}$이므로 $n=-1$, $1-8m=${rad}$에서 $m=${m}$, $n-m=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_1_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5);
  const corr = `$x^{2}-${2*p}x+${p*p}=0 [-${p}]$`;
  const dists = [
    `$x^{2}-${p}x=0 [0]$`,
    `$x(x-5)-24=0 [8]$`,
    `$x(x+1)-42=0 [-7]$`,
    `$2x^{2}+x-6=0 [-2]$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: "다음 중 [ ] 안의 수가 주어진 이차방정식의 해가 아닌 것을 고르시오.",
    choices, answer,
    solution: `$x=-${p}$을 대입하면 $(-${p}-${p})^{2}\\neq 0$이므로 해가 아니다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_1_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(2, 4), r2 = -randInt(1, 2);
  const r1v = r1 === r2 ? r1 - 1 : r1;
  return {
    stem: `$x$의 값이 $-4$ 이상 $1$ 이하의 정수일 때, 이차방정식 $${fmtPoly(1, -(r1v+r2), r1v*r2)}=0$의 모든 해의 합을 구하시오.`,
    choices: [], answer: String(r1v + r2),
    solution: `$(x${fmtSign(-r1v)})(x${fmtSign(-r2)})=0$에서 두 해는 $${r1v}$, $${r2}$이므로 합은 $${r1v+r2}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_1_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 5);
  const corr = `$(x-${r-2})^{2}=${4}$`;
  const dists = [
    `$(x-${r-2})(x+${r})=0$`,
    `$x^{2}+3x-${r}=0$`,
    `$2x^{2}-x-${r*3}=0$`,
    `$3x^{2}-x-6=0$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음 이차방정식 중 $x=${r}$가 해인 것을 고르시오.`,
    choices, answer,
    solution: `$x=${r}$을 대입하면 $(${r}-${r-2})^{2}=4$가 성립한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_1_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(2, 4), r2 = randInt(2, 5);
  const a = -(r1 + r2), c = r1 * r2;
  return {
    stem: `이차방정식 $x^{2}+ax${c}=0$의 한 근이 $${r1}$일 때, 상수 $a$의 값을 구하시오.`,
    choices: [], answer: String(a),
    solution: `$x=${r1}$을 대입하면 $${r1*r1}${r1}a${c}=0$이므로 $a=${a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_1_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(2, 7);
  const corr = `$${k}$`;
  const dists = [`$-${k}$`, `$-1$`, `$1$`, `$\\dfrac{1}{${k}}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}-${k}x-1=0$의 한 근을 $a$라 할 때, $a-\\dfrac{1}{a}$의 값을 고르시오.`,
    choices, answer,
    solution: `$a^{2}-${k}a-1=0$의 양변을 $a$로 나누면 $a-\\dfrac{1}{a}=${k}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_1_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(4, 11);
  return {
    stem: `이차방정식 $x(x+1)=${r*(r+1)}$의 두 해 중 양수인 해를 구하시오.`,
    choices: [], answer: String(r),
    solution: `$x^{2}+x-${r*(r+1)}=0$, $(x+${r+1})(x-${r})=0$이므로 양수인 해는 $${r}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_1_008":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(3, 7);
  const corr = "ㄷ, ㄹ";
  const dists = ["ㄱ, ㄴ", "ㄱ, ㄷ", "ㄴ, ㄷ", "ㄴ, ㄹ"];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음 <보기>에서 중근을 갖는 이차방정식을 모두 찾아 짝 지은 것을 고르시오.\n<보기>\nㄱ. $x^{2}-2x=0$  ㄴ. $x^{2}=${p*p}$\nㄷ. $3(x+2)^{2}=0$  ㄹ. $${p*p}-${2*p}x=-x^{2}$`,
    choices, answer,
    solution: `ㄷ $(x+2)^{2}=0$, ㄹ $(x-${p})^{2}=0$이 중근을 갖는다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_1_009":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(2, 4), p = randInt(1, 4), d = randInt(2, 5);
  const r1 = p - d, r2 = p + d;
  const corr = `$x=${r1}$ 또는 $x=${r2}$`;
  const dists = [
    `$x=${-r2}$ 또는 $x=${-r1}$`,
    `$x=-${d}$ 또는 $x=${d}$`,
    `$x=${r1}$ 또는 $x=${d}$`,
    `$x=${p}$ 또는 $x=${r2}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $${k}(x-${p})^{2}=${k*d*d}$의 해를 고르시오.`,
    choices, answer,
    solution: `$(x-${p})^{2}=${d*d}$에서 $x-${p}=\\pm${d}$이므로 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_1_010":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = -randInt(2, 5), b = randInt(5, 14);
  const c = a * a - b;
  return {
    stem: `이차방정식 $${fmtPoly(1, 2*a, c)}=0$을 $(x+a)^{2}=b$의 꼴로 나타낼 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,
    choices: [], answer: String(a + b),
    solution: `$(x${a})^{2}=${b}$이므로 $a=${a}$, $b=${b}$, $a+b=${a+b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_1_012":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = -randInt(2, 4);
  const a = randInt(-3, 5);
  const c = -(2 * r * r + a * r);
  return {
    stem: `이차방정식 $x^{2}+${-2*r}x+${r*r}=0$의 근이 이차방정식 $2x^{2}+ax${fmtSign(c)}=0$의 한 근일 때, 상수 $a$의 값을 구하시오.`,
    choices: [], answer: String(a),
    solution: `중근 $x=${r}$을 대입하면 $${2*r*r}${r}a${fmtSign(c)}=0$이므로 $a=${a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_1_013":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), c = -randInt(1, 5);
  const a = -2 * p, b = p * p - c;
  const ans = a + b;
  const corr = `$${ans}$`;
  const dists = [`$${ans-4}$`, `$${ans-2}$`, `$${ans+2}$`, `$${-ans}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `$a$, $b$는 유리수이다. 이차방정식 $x^{2}+ax${c}=0$의 두 근이 $x=${p}\\pm\\sqrt{b}$일 때, $a+b$의 값을 고르시오.`,
    choices, answer,
    solution: `$(x-${p})^{2}=b$에서 $x^{2}${a}x+${p*p}-b=0$이므로 $a=${a}$, $b=${b}$, $a+b=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_1_014":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = pick([3, 5, 7]), a = randInt(1, 3), c = randInt(1, 4);
  // p x^2 - 2ax - c = 0 => (p/4)x^2 - (a/2)x - c/4 = 0
  const b = a * a + p * c;
  return {
    stem: `이차방정식 $${frac(p, 4)}x^{2}-${frac(a, 2)}x-${(c*0.25).toFixed(2)}=0$의 해가 $x=\\dfrac{a\\pm\\sqrt{b}}{${p}}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,
    choices: [], answer: String(a + b),
    solution: `양변에 $4$를 곱하면 $${p}x^{2}-${2*a}x-${c}=0$이고 $x=\\dfrac{${a}\\pm\\sqrt{${b}}}{${p}}$이므로 $a+b=${a+b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_2_001":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 5);
  const corr = `$2x(x-${a})=3+2x^{2}$`;
  const dists = [
    `$(x-${a})^{2}=7$`,
    `$(x^{2}-${a})^{2}=x^{4}+2$`,
    `$x^{2}-${a}x=3$`,
    `$x^{3}-x^{2}=x^{3}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: "다음 중 이차방정식이 아닌 것을 고르시오.",
    choices, answer,
    solution: `${corr}을 정리하면 $-${2*a}x-3=0$으로 일차방정식이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_2_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = pick([2, 3]), r2 = randInt(1, 3);
  // (ax - r2)(x + 1) = ax^2 + (a - r2)x - r2 = 0 at x=-1
  const b = a - r2, c = -r2;
  const corr = `$${fmtPoly(a, b, c)}=0 [-1]$`;
  const dists = [
    `$x^{2}-3x-4=0 [1]$`,
    `$2x^{2}-3x+1=0 [3]$`,
    `$2x^{2}+3x+5=0 [-1]$`,
    `$5x^{2}-3x-8=0 [2]$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: "다음 중 [ ] 안의 수가 이차방정식의 해가 되는 것을 고르시오.",
    choices, answer,
    solution: `$x=-1$을 대입하면 $${a}${fmtSign(-b)}${fmtSign(c)}=0$이 성립한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_2_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(2, 7);
  const corr = `$a\\neq${k}$`;
  const dists = [`$a=${k}$`, `$a>${k}$`, `$a<${k}$`, `$a\\neq-${k}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `방정식 $${k}x^{2}-5x=ax^{2}+4x-1$이 $x$에 대한 이차방정식이기 위한 상수 $a$의 조건을 고르시오.`,
    choices, answer,
    solution: `$(${k}-a)x^{2}-9x+1=0$이 이차방정식이려면 $${k}-a\\neq 0$, 즉 $a\\neq ${k}$이어야 한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_2_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = pick([2, 3]), p = randInt(3, 7), c = pick([3, 5, 7]);
  const corr = `$-${frac(c, a)}$`;
  const dists = [`$-${c}$`, `$${frac(c, a)}$`, `$${a}$`, `$${c}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $${a}x^{2}-${2*a*p}x+${c}=0$의 한 근이 $x=k$일 때, $k^{2}-${2*p}k$의 값을 고르시오.`,
    choices, answer,
    solution: `$${a}k^{2}-${2*a*p}k=-${c}$의 양변을 $${a}$로 나누면 $k^{2}-${2*p}k=-${frac(c, a)}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_2_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = randInt(1, 2), r2 = r1 + randInt(2, 4);
  // (x - r1)(x - r2) = x^2 - (r1+r2)x + r1*r2 = 0 => 3x^2 - 6x - 1 - (2x^2 - (6 - (r1+r2))x - (1 + r1*r2))
  const b2 = (r1 + r2) - 6, c2 = -(1 + r1 * r2);
  const corr = `$x=${r1}$ 또는 $x=${r2}$`;
  const dists = [
    `$x=-${r2}$ 또는 $x=-${r1}$`,
    `$x=-${r1}$ 또는 $x=${r2}$`,
    `$x=${r1}$ 또는 $x=${r2+1}$`,
    `$x=${r1+1}$ 또는 $x=${r2+2}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $3x^{2}-6x-1=${fmtPoly(2, b2, c2)}$의 해를 고르시오.`,
    choices, answer,
    solution: `정리하면 $${fmtPoly(1, -(r1+r2), r1*r2)}=0$, $(x-${r1})(x-${r2})=0$이므로 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_2_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = -randInt(2, 5);
  // (2x-1)(x-r) = 2x^2 - (2r+1)x + r = 0 and (3x-1)(x-r) = 3x^2 - (3r+1)x + r = 0
  const corr = `$x=${r}$`;
  const dists = [`$x=-\\dfrac{1}{2}$`, `$x=-\\dfrac{1}{3}$`, `$x=${-r}$`, `$x=\\dfrac{1}{2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `두 이차방정식 $${fmtPoly(2, -(2*r+1), r)}=0$, $${fmtPoly(3, -(3*r+1), r)}=0$의 공통인 해를 고르시오.`,
    choices, answer,
    solution: `$(2x-1)(x${fmtSign(-r)})=0$과 $(3x-1)(x${fmtSign(-r)})=0$의 공통인 해는 $x=${r}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_2_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(2, 4), r2 = randInt(1, 3);
  const a = -2 * (r1 + r2), b = 2 * r1 * r2;
  const prod = a * b;
  const corr = `$${prod}$`;
  const dists = [`$${prod-6}$`, `$${prod+6}$`, `$${-prod}$`, `$${a+b}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $2x^{2}+ax+b=0$의 두 근이 $${r1}$, $${r2}$일 때, 상수 $a$, $b$에 대하여 $ab$의 값을 고르시오.`,
    choices, answer,
    solution: `$2(x${fmtSign(-r1)})(x${fmtSign(-r2)})=2x^{2}${fmtSign(a)}x${fmtSign(b)}=0$이므로 $a=${a}$, $b=${b}$, $ab=${prod}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_2_008":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5);
  const a = 4 * p;
  return {
    stem: `이차방정식 $x^{2}-\\dfrac{a}{2}x+${p*p}=0$이 중근을 갖기 위한 양수 $a$의 값을 구하시오.`,
    choices: [], answer: String(a),
    solution: `$\\dfrac{a}{2}=${2*p}$이어야 하므로 $a=${a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_2_009":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), c = randInt(2, 5);
  // x^2 + 2px + a - c = 0 -> a = p^2 + c, k = -p -> a + k = p^2 + c - p
  const a = p * p + c, k = -p;
  return {
    stem: `이차방정식 $x^{2}+${2*p}x+a-${c}=0$이 중근 $x=k$를 가질 때, $a+k$의 값을 구하시오.`,
    choices: [], answer: String(a + k),
    solution: `$a-${c}=${p*p}$에서 $a=${a}$이고 중근은 $k=-${p}$이므로 $a+k=${a+k}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_2_010":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(1, 4);
  const b = randInt(2, 7);
  // (x+a)^2 = b => x^2 + 2ax + a^2 - b = 0 => (x + a + 2)(x + a - 2) = x^2 + 2ax + a^2 - 4 = b - 4
  const rhs = b - 4;
  return {
    stem: `이차방정식 $(x+${a+2})(x${fmtSign(a-2)})=${rhs}$를 $(x+a)^{2}=b$의 꼴로 고칠 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,
    choices: [], answer: String(a + b),
    solution: `정리하면 $${fmtPoly(1, 2*a, a*a-b)}=0$, $(x+${a})^{2}=${b}$이므로 $a+b=${a+b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_2_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = randInt(1, 2), r2 = randInt(3, 5);
  // (x-r1)(x-r2) = 0 -> (x-5)^2 = (10 - (r1+r2))x + (25 - r1*r2)
  const a = randInt(1, 3);
  const c = r2 * r2 + r2 * (-3 * a) ? 0 : 0; // wait: x^2 - 3ax + k = 0 -> k = 3a*r2 - r2^2
  // Pick a in [1,2,3], k = 3*a*r2 - r2^2 -> wait, if we fix a=2 -> k = 6*r2 - r2^2
  const aVal = randInt(2, 4);
  const k = 3 * aVal * r2 - r2 * r2;
  const corr = `$${aVal}$`;
  const dists = [`$-${aVal}$`, `$${aVal-1}$`, `$${aVal+1}$`, `$${aVal+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $(x-5)^{2}=${fmtLin(r1+r2-10, 25-r1*r2)}$의 두 근 중 큰 근이 이차방정식 $x^{2}-3ax${fmtSign(k)}=0$의 근일 때, 상수 $a$의 값을 고르시오.`,
    choices, answer,
    solution: `큰 근은 $x=${r2}$이고 이를 대입하면 $${r2*r2}-${3*r2}a${fmtSign(k)}=0$이므로 $a=${aVal}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_2_013":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const b = pick([3, 5, 7]);
  const k = -randInt(1, 5);
  const D = b * b - 8 * k;
  return {
    stem: `이차방정식 $2x^{2}+${b}x+k=0$의 근이 $x=\\dfrac{-${b}\\pm\\sqrt{${D}}}{4}$일 때, 상수 $k$의 값을 구하시오.`,
    choices: [], answer: String(k),
    solution: `$${b*b}-8k=${D}$이므로 $k=${k}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_2_014":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(1, 3);
  // (4x - 2)^2 = 5 => 16x^2 - 16x - 1 = 0 => 4a = 2 + sqrt(5) => 4a - sqrt(5) = 2!
  // Generalize: (4x - 2k)^2 = 5 => 16x^2 - 16k x + (4k^2 - 5) = 0 => 4x^2 - 4k x + (4k^2-5)/4 = 0
  // Larger root a = (2k + sqrt(5))/4 => 4a - sqrt(5) = 2k!
  const c = 4 * k * k - 5;
  return {
    stem: `이차방정식 $4x^{2}-${4*k}x${c>=0?'+':''}${frac(c, 4)}=0$의 두 해 중 큰 해를 $a$라 할 때, $4a-\\sqrt{5}$의 값을 구하시오.`,
    choices: [], answer: String(2 * k),
    solution: `양변에 $4$를 곱하면 $(4x-${2*k})^{2}=5$이므로 $a=\\dfrac{${2*k}+\\sqrt{5}}{4}$, $4a-\\sqrt{5}=${2*k}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_3_001":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = pick([2, 3, 4]);
  const r1 = k + 1, r2 = 1 - k;
  const corr = `$a\\neq${r1}$이고 $a\\neq${r2}$`;
  const dists = [
    `$a\\neq${r1}$이고 $a\\neq${-r2}$`,
    `$a\\neq${-r1}$이고 $a\\neq${r2}$`,
    `$a\\neq${-r1}$이고 $a\\neq${-r2}$`,
    `$a\\neq 1$이고 $a\\neq${r2}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `$(x-1)(${k*k}x+2)=(a-1)^{2}x^{2}+x$가 $x$에 관한 이차방정식이 되도록 하는 $a$의 값의 조건을 고르시오.`,
    choices, answer,
    solution: `$(a-1)^{2}\\neq ${k*k}$이어야 하므로 $a-1\\neq \\pm${k}$, 즉 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_3_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(1, 3), q = randInt(2, 4);
  // 5(x+p)(x-q) - 3x(x-1) = 2x^2 + (5(p-q)+3)x - 5pq
  // Make even so divisible by 2: p-q must be odd!
  const qv = (p + 1) + 2 * randInt(0, 1); // p - qv is odd -> 5(p-qv)+3 is even!
  const a = (5 * (p - qv) + 3) / 2;
  const b = -(5 * p * qv) / 2; // wait, make p or qv even so 5*p*qv is even!
  const p2 = 2, q2 = 3; // or p=2, q=3/5 -> let's pick p=2, q in [3, 5]
  const qf = pick([3, 5]);
  const af = (5 * (2 - qf) + 3) / 2;
  const bf = -5 * qf;
  return {
    stem: `이차방정식 $5(x+2)(x-${qf})=3x(x-1)$을 $x^{2}+ax+b=0$의 꼴로 나타낼 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,
    choices: [], answer: String(af + bf),
    solution: `전개하여 정리하고 $2$로 나누면 $x^{2}${fmtSign(af)}x${fmtSign(bf)}=0$이므로 $a+b=${af+bf}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_3_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(2, 5), c = randInt(2, 6);
  // 3(x+k)^2 = 2(x^2 - c) => x^2 + 6kx + (3k^2 + 2c) = 0 => sum = -6k
  return {
    stem: `이차방정식 $3(x+${k})^{2}=2(x^{2}-${c})$의 두 해의 합을 구하시오.`,
    choices: [], answer: String(-6 * k),
    solution: `정리하면 $x^{2}+${6*k}x+${3*k*k+2*c}=0$이므로 두 해의 합은 $-${6*k}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_3_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(1, 3);
  // (x-k)^2 + 3(x+k) = 3x(kx+1) at x=1 -> (1-k)^2 + 3(1+k) = 3(k+1) -> (1-k)^2 = 0 -> k = 1!
  // For k=1, vary the linear term c: (x-k)^2 + c(x+k) = c*x*(kx+1) -> at x=1, k=1, eq becomes:
  // (1-c)x^2 + (c-2)x + (1+c) = 0? Let's check for c=3: -2x^2 + x + 4 = 0 -> wait in raw: 3x(x+1) - (x-1)^2 - 3(x+1) = 2x^2 + 2x - 4 = 0 -> x=-2, 1!
  // For any c in [3, 4, 5]: (c-1)x^2 + (2-c)x + (c-1)? No: c*x*(x+1) - (x-1)^2 - c*(x+1) = (c-1)x^2 + 2x - (c+1) = (x-1)((c-1)x + c+1) = 0!
  // So other root is -(c+1)/(c-1). When c=3 -> -4/2 = -2! When c=2 -> -3/1 = -3!
  const c = pick([2, 3]);
  const other = -(c + 1) / (c - 1);
  const corr = `$x=${other}$`;
  const dists = [`$x=-1$`, `$x=2$`, `$x=3$`, `$x=-4$`].filter(s => s !== corr);
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `$k$는 상수이다. $x$에 관한 이차방정식 $(x-k)^{2}+${c}(x+k)=${c}x(kx+1)$의 한 근이 $1$일 때, 다른 한 근을 고르시오.`,
    choices, answer,
    solution: `$x=1$을 대입하면 $(1-k)^{2}=0$에서 $k=1$이다.\n$k=1$을 대입해 정리하면 $(x-1)(x${fmtSign(-other)})=0$이므로 다른 한 근은 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_3_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(3, 7);
  // 4x^2 - 4px + (p^2 - 2k + 2k) -> 4x^2 - 4px + c + 2k = 0 -> c + 2k = p^2
  const k = randInt(4, 10);
  const c = p * p - 2 * k;
  const corr = `$${k}$`;
  const dists = [`$${k-2}$`, `$${k-1}$`, `$${k+2}$`, `$${k+4}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $4x^{2}-${4*p}x${fmtSign(c)}+2k=0$이 중근을 가질 때, 상수 $k$의 값을 고르시오.`,
    choices, answer,
    solution: `$${c}+2k=${p*p}$이어야 하므로 $k=${k}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_3_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(3, 9);
  const a = -2 * r, b = r * r;
  return {
    stem: `이차방정식 $x^{2}+ax+b=0$이 중근 $x=${r}$을 가질 때, $b-a$의 값을 구하시오.`,
    choices: [], answer: String(b - a),
    solution: `$(x-${r})^{2}=x^{2}${a}x+${b}=0$이므로 $a=${a}$, $b=${b}$, $b-a=${b-a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_3_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5);
  const c = pick([3, 5, 7]);
  // 2x^2 + 4px - c = 0 -> (x+p)^2 = (2p^2+c)/2 = q
  const qNum = 2 * p * p + c;
  const corr = `$${frac(2*p - qNum, 2)}$`;
  const dists = [
    `$${frac(2*p + qNum, 2)}$`,
    `$${frac(-2*p - qNum, 2)}$`,
    `$${frac(2*p - qNum + 4, 2)}$`,
    `$${frac(2*p - qNum - 4, 2)}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $2x^{2}+${4*p}x-${c}=0$을 $(x+p)^{2}=q$의 꼴로 고칠 때, 상수 $p$, $q$에 대하여 $p-q$의 값을 고르시오.`,
    choices, answer,
    solution: `$(x+${p})^{2}=\\dfrac{${qNum}}{2}$이므로 $p=${p}$, $q=\\dfrac{${qNum}}{2}$, $p-q=${frac(2*p-qNum, 2)}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_3_008":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(3, 9);
  return {
    stem: `이차방정식 $x^{2}-${k}x+1=0$의 한 근을 $p$라 할 때, $p+\\dfrac{1}{p}$의 값을 구하시오.`,
    choices: [], answer: String(k),
    solution: `$p^{2}-${k}p+1=0$의 양변을 $p$로 나누면 $p+\\dfrac{1}{p}=${k}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_3_009":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(3, 7);
  const k = -a * a;
  const ans = a + k;
  const corr = `$${ans}$`;
  const dists = [`$${ans+5}$`, `$${-ans}$`, `$${a-k}$`, `$${a}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}+${2*a}x-k=0$을 $(x+a)^{2}=0$의 꼴로 나타낼 때, $a+k$의 값을 고르시오.`,
    choices, answer,
    solution: `$a=${a}$, $-k=${a*a}$에서 $k=${k}$이므로 $a+k=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_3_010":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = randInt(2, 4), r2 = -randInt(2, 5);
  const a = -(r1 + r2), c1 = r1 * r2;
  const lead = pick([2, 3]);
  const p = randInt(5, 15);
  const b = -(lead * r2 * r2 + p * r2);
  return {
    stem: `이차방정식 $x^{2}+ax${fmtSign(c1)}=0$의 한 근이 $${r1}$이고, 다른 한 근이 이차방정식 $${lead}x^{2}+${p}x+b=0$의 한 근일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,
    choices: [], answer: String(a + b),
    solution: `$x=${r1}$을 대입하면 $a=${a}$이고 다른 한 근은 $x=${r2}$이다.\n$x=${r2}$를 두 번째 식에 대입하면 $b=${b}$이므로 $a+b=${a+b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_3_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const m1 = -randInt(2, 4), m2 = randInt(2, 5);
  // (1-m)m + c = 0 -> m^2 - m - c = 0 -> choose m1, m2 with m1 + m2 = 1! So m2 = 1 - m1, c = -m1*m2
  const m2v = 1 - m1, c = -m1 * m2v;
  const corr = `$${m1}$`;
  const dists = [`$-1$`, `$1$`, `$${m2v}$`, `$${m2v-1}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `$x$에 관한 일차함수 $y=(1-m)x+${c}$의 그래프가 점 $(m,\\, 0)$을 지나고 제$4$사분면을 지나지 않을 때, 상수 $m$의 값을 고르시오.`,
    choices, answer,
    solution: `$(m, 0)$을 대입하면 $m^{2}-m-${c}=0$에서 $m=${m1}$ 또는 $m=${m2v}$이다.\n제$4$사분면을 지나지 않으려면 $1-m\\ge 0$이므로 $m=${m1}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_3_013":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const c = pick([2, 4, 7]);
  // 3x^2 + 5x - c = 0 => x = (-5 +- sqrt(25 + 12c))/6
  const b = 25 + 12 * c;
  const ans = -50 + b;
  const corr = `$${ans}$`;
  const dists = [`$${ans-10}$`, `$${ans-5}$`, `$${ans+5}$`, `$${ans+10}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `$a$, $b$는 유리수이다. 이차방정식 $0.3x^{2}+\\dfrac{1}{2}x-${(0.1*c).toFixed(1)}=0$의 근이 $x=\\dfrac{a\\pm\\sqrt{b}}{6}$일 때, $10a+b$의 값을 고르시오.`,
    choices, answer,
    solution: `양변에 $10$을 곱하면 $3x^{2}+5x-${c}=0$이고 $x=\\dfrac{-5\\pm\\sqrt{${b}}}{6}$이므로 $10a+b=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_3_014":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -2, r2 = 5;
  // 3x(x-3) = 5(x+1)(x-4) => 2x^2 - 6x - 20 = 0 => x=-2, 5
  const k = randInt(1, 2);
  // Actually vary simply between 2 clean sets:
  const opts = [
    {lhs: `\\dfrac{x(x-3)}{5}`, rhs: `\\dfrac{(x+1)(x-4)}{3}`, a: -2, b: 5},
    {lhs: `\\dfrac{x(x-1)}{4}`, rhs: `\\dfrac{(x+2)(x-3)}{2}`, a: -3, b: 4}
  ];
  const o = pick(opts);
  const corr = `$x=${o.a}$ 또는 $x=${o.b}$`;
  const dists = [
    `$x=${-o.b}$ 또는 $x=${-o.a}$`,
    `$x=1$ 또는 $x=${o.b}$`,
    `$x=${o.a}$ 또는 $x=${o.b-1}$`,
    `$x=\\dfrac{1}{2}$ 또는 $x=-4$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $${o.lhs}=${o.rhs}$의 해를 고르시오.`,
    choices, answer,
    solution: `분모를 없애고 정리하면 $(x${fmtSign(-o.a)})(x-${o.b})=0$이므로 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3d_u2_2_3_019":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const x = randInt(8, 16);
  const sumSq = x * x + (x + 7) * (x + 7);
  const month = pick([3, 5, 9, 10]);
  const startDow = randInt(0, 6);
  let cells = '';
  const dows = ['일','월','화','수','목','금','토'];
  for (let c = 0; c < 7; c++) {
    const col = c === 0 ? '#dc2626' : c === 6 ? '#2563eb' : '#111';
    cells += `<rect x="${14+c*48}" y="44" width="48" height="22" fill="#f1f5f9" stroke="#94a3b8"/>`;
    cells += PT.text(38+c*48, 55, dows[c], {fs:12, col});
  }
  const days = month === 9 ? 30 : 31;
  for (let d = 1; d <= days; d++) {
    const idx = startDow + d - 1;
    const r = Math.floor(idx / 7), c = idx % 7;
    const col = c === 0 ? '#dc2626' : c === 6 ? '#2563eb' : '#111';
    cells += `<rect x="${14+c*48}" y="${66+r*26}" width="48" height="26" fill="white" stroke="#cbd5e1"/>`;
    cells += PT.text(38+c*48, 79+r*26, String(d), {fs:12, col});
  }
  const rows = Math.ceil((startDow + days) / 7);
  const fig = PT.svg(364, 80 + rows * 26, PT.text(182, 22, `${month}월`, {fs:16}) + cells);
  return {
    stem: `다음 그림은 어느 해 $${month}$월의 달력이다. 위아래로 이웃하는 두 수의 제곱의 합이 $${sumSq}$일 때, 이 두 수의 합을 구하시오.`,
    choices: [], answer: String(2 * x + 7),
    solution: `위의 수를 $x$라 하면 $x^{2}+(x+7)^{2}=${sumSq}$, $(x+${x+7})(x-${x})=0$이므로 $x=${x}$이다.\n두 수는 $${x}$, $${x+7}$이므로 합은 $${2*x+7}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_1_001":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 5);
  const corr = `$(x+${a})(x-${a})=x^{2}+x$`;
  const dists = [
    `$${a}x^{2}=0$`,
    `$x(x+${a})=0$`,
    `$x^{2}=2x+${a}$`,
    `$2x^{2}+${a}x-1=0$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: "다음 중 이차방정식이 아닌 것을 고르시오.",
    choices, answer,
    solution: `${corr}을 정리하면 $-x-${a*a}=0$으로 일차방정식이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_1_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(1, 2), r2 = randInt(2, 3);
  return {
    stem: `$x$의 값이 $-3$, $-2$, $-1$, $0$, $1$, $2$, $3$일 때, 이차방정식 $${fmtPoly(1, -(r1+r2), r1*r2)}=0$의 해를 모두 구하여 그 합을 구하시오.`,
    choices: [], answer: String(r1 + r2),
    solution: `$(x${fmtSign(-r1)})(x-${r2})=0$에서 두 해는 $${r1}$, $${r2}$이므로 합은 $${r1+r2}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_1_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = randInt(2, 4), r2 = -randInt(3, 6);
  const a = -(r1 + r2), c = r1 * r2;
  return {
    stem: `이차방정식 $x^{2}+ax${c}=0$의 한 근이 $${r1}$일 때, 수 $a$의 값을 구하시오.`,
    choices: [], answer: String(a),
    solution: `$x=${r1}$을 대입하면 $${r1*r1}+${r1}a${c}=0$이므로 $a=${a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_1_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(1, 3), r2 = randInt(2, 5);
  const corr = `$(${fmtLin(1, -r1)})(${fmtLin(1, -r2)})=0$`;
  const dists = [
    `$-(${fmtLin(1, r1)})(${fmtLin(1, r2)})=0$`,
    `$-\\dfrac{1}{2}x(${fmtLin(1, -r2)})=0$`,
    `$(${fmtLin(1, r2)})(${fmtLin(1, -r1)})=0$`,
    `$2(${fmtLin(1, -r1)})(x-${r2+1})=0$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음 중 $x=${r2}$ 또는 $x=${r1}$을 두 근으로 하는 이차방정식을 고르시오.`,
    choices, answer,
    solution: `두 근이 $${r1}$, $${r2}$인 이차방정식은 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_1_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = -randInt(3, 6), r2 = randInt(2, 4);
  const b = -(a + r2), c = a * r2;
  // 3a^2 + 3ba + 5 = -3c + 5
  const ans = -3 * c + 5;
  const corr = `$${ans}$`;
  const dists = [`$${ans-4}$`, `$${ans-2}$`, `$${ans+2}$`, `$${ans+4}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $${fmtPoly(1, b, c)}=0$의 음수인 해가 $x=a$일 때, $${fmtPoly(3, 3*b, 5, "a")}$의 값을 고르시오.`,
    choices, answer,
    solution: `$${fmtPoly(1, b, 0, "a")}=${-c}$이므로 $${fmtPoly(3, 3*b, 5, "a")}=3(${-c})+5=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_1_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), q = randInt(3, 6);
  const corr = "ㄴ, ㄹ";
  const dists = ["ㄱ, ㄴ", "ㄱ, ㄷ", "ㄴ, ㄷ", "ㄷ, ㄹ"];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음 이차방정식 중에서 중근을 갖는 것으로만 짝 지은 것을 고르시오.\nㄱ. $x^{2}+${2*p}x=0$  ㄴ. $(x-${p})^{2}=0$\nㄷ. $x^{2}-${q*q}=0$  ㄹ. $x^{2}-${2*q}x+${q*q}=0$`,
    choices, answer,
    solution: `ㄴ $(x-${p})^{2}=0$, ㄹ $(x-${q})^{2}=0$이 중근을 갖는다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_1_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 6);
  const c = 1 - 2 * a;
  const corr = `$${a}$`;
  const dists = [`$${a-2}$`, `$${a-1}$`, `$${a+1}$`, `$${a+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $4x^{2}-4x+2a${fmtSign(c)}=0$이 중근을 가질 때, 상수 $a$의 값을 고르시오.`,
    choices, answer,
    solution: `$2a${fmtSign(c)}=1$이어야 하므로 $a=${a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_1_008":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = pick([2, 3]), A = randInt(2, 5), B = pick([3, 5, 7]);
  return {
    stem: `이차방정식 $${k}(x-${A})^{2}=${k*B}$의 해가 $x=A\\pm\\sqrt{B}$일 때, $A+B$의 값을 구하시오. (단, $A$, $B$는 유리수)`,
    choices: [], answer: String(A + B),
    solution: `$x=${A}\\pm\\sqrt{${B}}$이므로 $A+B=${A+B}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_1_009":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = -randInt(2, 5), q = randInt(3, 12);
  const c = 2 * (p * p - q);
  return {
    stem: `이차방정식 $2x^{2}${4*p}x${fmtSign(c)}=0$을 $(x+p)^{2}=q$의 꼴로 변형할 때, 두 수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`,
    choices: [], answer: String(p + q),
    solution: `양변을 $2$로 나누어 정리하면 $(x${p})^{2}=${q}$이므로 $p+q=${p+q}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_1_010":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(2, 4), r2 = randInt(2, 5);
  const a = -(r1 + r2), b = r1 * r2;
  return {
    stem: `이차방정식 $x^{2}+ax+b=0$의 해가 $x=${r1}$ 또는 $x=${r2}$일 때, 두 수 $a$, $b$에 대하여 $ab$의 값을 구하시오.`,
    choices: [], answer: String(a * b),
    solution: `$(x${fmtSign(-r1)})(x-${r2})=x^{2}${fmtSign(a)}x${fmtSign(b)}=0$이므로 $ab=${a*b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_1_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const A = randInt(4, 7), c = randInt(1, 5);
  const B = A * A - 3 * c;
  const ans = A + B;
  const corr = `$${ans}$`;
  const dists = [`$-${ans}$`, `$${B-A}$`, `$${ans-2}$`, `$${ans+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $3x^{2}-${2*A}x+${c}=0$의 해가 $x=\\dfrac{A\\pm\\sqrt{B}}{3}$일 때, $A+B$의 값을 고르시오. (단, $A$, $B$는 유리수)`,
    choices, answer,
    solution: `근의 공식에서 $x=\\dfrac{${A}\\pm\\sqrt{${B}}}{3}$이므로 $A+B=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_1_012":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), rad = pick([3, 5, 6, 7]);
  const c = p * p - rad;
  const corr = `$2\\sqrt{${rad}}$`;
  const dists = [`$-${2*p}$`, `$-2\\sqrt{${rad}}$`, `$\\sqrt{${rad}}$`, `$${2*p}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}-${2*p}x${fmtSign(c)}=0$의 해가 $x=p$ 또는 $x=q$일 때, $p-q$의 값을 고르시오. (단, $p>q$)`,
    choices, answer,
    solution: `$x=${p}\\pm\\sqrt{${rad}}$이므로 $p-q=2\\sqrt{${rad}}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_1_014":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const b = pick([3, 5, 7]);
  const corr = `$x^{2}+${b}x-1=0 \\left[\\dfrac{${b}\\pm\\sqrt{${b*b+4}}}{2}\\right]$`;
  const dists = [
    `$(x+2)^{2}=3 [-2\\pm\\sqrt{3}]$`,
    `$2x^{2}=6x-1 \\left[\\dfrac{3\\pm\\sqrt{7}}{2}\\right]$`,
    `$3x^{2}+4x-2=0 \\left[\\dfrac{-2\\pm\\sqrt{10}}{3}\\right]$`,
    `$\\dfrac{1}{3}x^{2}+\\dfrac{4}{3}x-1=0 [-2\\pm\\sqrt{7}]$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: "다음 중 [ ] 안의 수가 주어진 이차방정식의 해가 아닌 것을 고르시오.",
    choices, answer,
    solution: `$x^{2}+${b}x-1=0$의 해는 $x=\\dfrac{-${b}\\pm\\sqrt{${b*b+4}}}{2}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_1_017":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const x = randInt(8, 18);
  const prod = x * (x + 7);
  const startDow = randInt(0, 6);
  const dows = ['일','월','화','수','목','금','토'];
  let cells = '';
  for (let c = 0; c < 7; c++) {
    const col = c === 0 ? '#dc2626' : c === 6 ? '#2563eb' : '#111';
    cells += `<rect x="${12+c*44}" y="40" width="44" height="24" fill="#f1f5f9" stroke="#94a3b8"/>`;
    cells += PT.text(34+c*44, 52, dows[c], {fs:12, col});
  }
  for (let d = 1; d <= 28; d++) {
    const idx = startDow + d - 1;
    const r = Math.floor(idx / 7), c = idx % 7;
    const col = c === 0 ? '#dc2626' : c === 6 ? '#2563eb' : '#111';
    cells += `<rect x="${12+c*44}" y="${64+r*26}" width="44" height="26" fill="white" stroke="#cbd5e1"/>`;
    cells += PT.text(34+c*44, 77+r*26, String(d), {fs:12, col});
  }
  const rows = Math.ceil((startDow + 28) / 7);
  const fig = PT.svg(332, 76 + rows * 26, PT.text(166, 20, `2월`, {fs:15}) + cells);
  return {
    stem: `다음 그림은 어느 해의 $2$월 달력이다. 어느 요일에 있는 수와 그 다음 주 같은 요일에 있는 수의 곱이 $${prod}$이다. 이때 처음 수를 구하시오.`,
    choices: [], answer: String(x),
    solution: `처음 수를 $x$라 하면 $x(x+7)=${prod}$, $(x+${x+7})(x-${x})=0$이므로 $x=${x}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_2_001":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(2, 6);
  const corr = `$a\\ne ${k}$`;
  const dists = [`$a\\ne -${k}$`, `$a\\ne -1$`, `$a\\ne 0$`, `$a\\ne 1$`].filter(s => s !== corr);
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `등식 $${k}x(x-1)=ax^{2}+5$가 $x$에 대한 이차방정식이 되기 위한 상수 $a$의 조건을 고르시오.`,
    choices, answer,
    solution: `$(${k}-a)x^{2}-${k}x-5=0$이 이차방정식이 되려면 $a\\neq ${k}$이어야 한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_2_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 5);
  const corr = `$\\dfrac{3}{2}(x-${r})^{2}=0$`;
  const dists = [
    `$x(x-${r})=3$`,
    `$(x+${r})^{2}=0$`,
    `$x^{2}-3x=4$`,
    `$(x+${r})(x+1)=0$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음 이차방정식 중에서 $x=${r}$를 해로 갖는 것을 고르시오.`,
    choices, answer,
    solution: `$x=${r}$을 대입하면 ${corr}이 참이 된다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_2_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 6);
  const r = 2;
  // x^2 - 3ax + 4a + c = 0 at x=2 => 4 - 6a + 4a + c = 0 => c = 2a - 4
  const c = 2 * a - 4;
  return {
    stem: `$x$에 대한 이차방정식 $x^{2}-3ax+4a${fmtSign(c)}=0$의 한 근이 $2$일 때, 상수 $a$의 값을 구하시오.`,
    choices: [], answer: String(a),
    solution: `$x=2$를 대입하면 $4-2a${fmtSign(c)}=0$이므로 $a=${a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_2_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r2 = randInt(4, 9), r1 = -(r2 + randInt(1, 3));
  return {
    stem: `인수분해를 이용하여 이차방정식 $${fmtPoly(1, -(r1+r2), r1*r2)}=0$을 풀었을 때, 두 근 중 큰 근을 구하시오.`,
    choices: [], answer: String(r2),
    solution: `$(x${fmtSign(-r1)})(x-${r2})=0$이므로 큰 근은 $${r2}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_2_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 4);
  // (x+p)(x-p) = 3x? Let's pick roots r1=-1, r2=4 -> x^2 - 3x - 4 = 0 -> (x+2)(x-2)=3x
  // General: (x+p)(x-p) = bx => x^2 - bx - p^2 = 0. Choose r1 = -1 -> p^2 = r2, b = r2 - 1!
  const r1 = -1, r2 = p * p;
  const b = r2 - 1;
  const corr = `$x=${r1}$ 또는 $x=${r2}$`;
  const dists = [
    `$x=1$ 또는 $x=${r2}$`,
    `$x=1$ 또는 $x=-${r2}$`,
    `$x=${r1}$ 또는 $x=-${r2}$`,
    `$x=2$ 또는 $x=${r2-1}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $(x+${p})(x-${p})=${b}x$를 풀었을 때의 해를 고르시오.`,
    choices, answer,
    solution: `$x^{2}-${b}x-${p*p}=0$, $(x+1)(x-${r2})=0$이므로 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_2_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5);
  const corr = "ㄴ, ㅁ";
  const dists = ["ㄱ, ㄴ", "ㄴ, ㄷ", "ㄷ, ㄹ", "ㄹ, ㅁ"];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음 이차방정식 중에서 중근을 갖는 것으로만 짝 지은 것을 고르시오.\nㄱ. $x^{2}=9$  ㄴ. $3(x+${p})^{2}=0$  ㄷ. $x^{2}+4x+3=0$\nㄹ. $8-2x^{2}=(x+2)^{2}$  ㅁ. $(x+1)(x-3)=6x-19$`,
    choices, answer,
    solution: `ㄴ $(x+${p})^{2}=0$, ㅁ $(x-4)^{2}=0$이 중근을 갖는다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_2_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 5);
  const c = r * r + randInt(2, 6);
  const k = c - r * r;
  const p = -r;
  const ans = k + p;
  const corr = `$${ans}$`;
  const dists = [`$${ans+1}$`, `$${ans+2}$`, `$${ans+3}$`, `$${ans+4}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}+${2*r}x+${c}-k=0$이 중근 $x=p$를 가질 때, $k+p$의 값을 고르시오. (단, $k$는 상수)`,
    choices, answer,
    solution: `$${c}-k=${r*r}$에서 $k=${k}$이고 $p=-${r}$이므로 $k+p=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_2_008":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 4), q = randInt(4, 8);
  const A = 2 * p * p;
  const minB = -2 * q;
  return {
    stem: `두 이차방정식 $2x^{2}-${4*p}x+A=0$, $x^{2}+Bx+${q*q}=0$이 모두 중근을 가질 때, $A+B$의 최솟값을 구하시오. (단, $A$, $B$는 수이다.)`,
    choices: [], answer: String(A + minB),
    solution: `$A=${A}$, $B=\\pm${2*q}$이므로 $A+B$의 최솟값은 $${A}+(${minB})=${A+minB}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_2_009":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = pick([3, 5, 7]), c = randInt(1, 4);
  const qNum = a * a + 4 * c;
  const corr = `$p=-\\dfrac{${a}}{2}$, $q=\\dfrac{${qNum}}{4}$`;
  const dists = [
    `$p=\\dfrac{${a}}{2}$, $q=-\\dfrac{${qNum}}{4}$`,
    `$p=-\\dfrac{${a}}{2}$, $q=\\dfrac{${a*a-4*c}}{4}$`,
    `$p=\\dfrac{${a}}{2}$, $q=\\dfrac{${qNum}}{4}$`,
    `$p=-${a}$, $q=\\dfrac{${qNum}}{4}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}-${a}x-${c}=0$을 $(x+p)^{2}=q$의 꼴로 나타낼 때, 두 수 $p$와 $q$의 값을 고르시오.`,
    choices, answer,
    solution: `$\\left(x-\\dfrac{${a}}{2}\\right)^{2}=\\dfrac{${qNum}}{4}$이므로 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_2_010":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const B = randInt(2, 5), c = randInt(5, 13);
  const A = B * B, C = c + A;
  return {
    stem: `다음은 완전제곱식을 이용하여 이차방정식 $x^{2}-${2*B}x-${c}=0$을 푸는 과정이다.\n$x^{2}-${2*B}x=${c} \\rightarrow x^{2}-${2*B}x+A=${c}+A \\rightarrow (x-B)^{2}=C \\rightarrow x=B\\pm\\sqrt{C}$\n세 수 $A$, $B$, $C$에 대하여 $A+B+C$의 값을 구하시오.`,
    choices: [], answer: String(A + B + C),
    solution: `$A=${A}$, $B=${B}$, $C=${C}$이므로 $A+B+C=${A+B+C}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_2_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(2, 5), r2 = -randInt(1, 3);
  const r2v = r1 === r2 ? r2 - 1 : r2;
  const a = -(r1 + r2v), b = r1 * r2v;
  return {
    stem: `이차방정식 $x^{2}+ax+b=0$의 두 근이 $${r1}$, $${r2v}$일 때, $a+b$의 값을 구하시오. (단, $a$, $b$는 상수)`,
    choices: [], answer: String(a + b),
    solution: `$(x${fmtSign(-r1)})(x${fmtSign(-r2v)})=x^{2}+${a}x+${b}=0$이므로 $a+b=${a+b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_2_012":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const b = pick([3, 5, 7]), p = randInt(2, 6);
  const rad = b * b + 4 * p;
  const q = 2;
  const ans = p + q;
  const corr = `$${ans}$`;
  const dists = [`$-${ans}$`, `$${p-q}$`, `$${p}$`, `$${ans+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}-${b}x-p=0$의 해가 $x=\\dfrac{${b}\\pm\\sqrt{${rad}}}{q}$일 때, $p+q$의 값을 고르시오. (단, $p$, $q$는 유리수)`,
    choices, answer,
    solution: `$q=2$, $${b*b}+4p=${rad}$에서 $p=${p}$이므로 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_2_015":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(2, 4);
  const rad = k * k + 6; // x - (x^2+2)/4 = -2 => x^2 - 4x - 6 = 0
  // Generalize: x - (x^2+2)/4 = -k => x^2 - 4x + (2 - 4k) = 0 => p = 2 + sqrt(2 + 4k) => p - 2 = sqrt(2+4k)
  const R = 2 + 4 * k;
  const [cf, rd] = simplifySqrt(R);
  const corr = `$${fmtSqrt(cf, rd)}$`;
  const dists = [`$\\sqrt{${R-4}}$`, `$\\sqrt{${R+4}}$`, `$2\\sqrt{3}$`, `$4$`].filter(s => s !== corr);
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x-\\dfrac{x^{2}+2}{4}=-${k}$의 두 근 중 큰 근을 $x=p$라 할 때, $p-2$의 값을 고르시오.`,
    choices, answer,
    solution: `양변에 $4$를 곱해 정리하면 $x^{2}-4x${fmtSign(2-4*k)}=0$이다.\n$p=2+${corr.slice(1,-1)}$이므로 $p-2=${corr.slice(1,-1)}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_3_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = -randInt(1, 3);
  const b = randInt(1, 3), c = r * r + b * r;
  const corr = `$x^{2}+${b}x=${b*0+r*r+b*r} [${r}]$`.replace(`=${r*r+b*r}`, `=${r*r} ${fmtSign(b*r)}`); // simpler:
  // x^2 + 2 = x + (-r)^2 + 2 - r
  const rhs = r * r + 2 - r;
  const corr2 = `$x^{2}+2=x+${rhs} [${r}]$`;
  const dists = [
    `$x^{2}=4 [0]$`,
    `$x(x-2)=0 [-2]$`,
    `$(x+2)^{2}=9 [2]$`,
    `$x^{2}-2x-8=0 [2]$`
  ];
  const { choices, answer } = makeChoices(corr2, dists);
  return {
    stem: "다음 이차방정식 중에서 [ ] 안의 수가 그 방정식의 해인 것을 고르시오.",
    choices, answer,
    solution: `$x=${r}$을 대입하면 ${corr2}이 성립한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_3_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(2, 5);
  // x^2 + ax + k*a = 0, x=1 => 1 + (k+1)a = 0 => a = -1/(k+1) -> prod = k*a = -k/(k+1) = other root!
  const corr = `$x=-\\dfrac{${k}}{${k+1}}$`;
  const dists = [
    `$x=\\dfrac{${k}}{${k+1}}$`,
    `$x=-2$`,
    `$x=1$`,
    `$x=2$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `$a$가 상수일 때, 이차방정식 $x^{2}+ax+${k}a=0$의 한 근이 $x=1$이다. 다른 한 근을 고르시오.`,
    choices, answer,
    solution: `$x=1$을 대입하면 $a=-\\dfrac{1}{${k+1}}$이고 두 근의 곱이 $${k}a$이므로 다른 한 근은 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_3_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = pick([2, 3]), q = pick([5, 7]);
  const corr = `$(${p}x-1)(${q}x+1)=0$`;
  const dists = [
    `$(${p}x+1)(${q*2}x-2)=0$`,
    `$(${p*2}x+2)(${q}x-1)=0$`,
    `$\\left(x+\\dfrac{1}{${p}}\\right)\\left(x-\\dfrac{1}{${q}}\\right)=0$`,
    `$\\left(\\dfrac{1}{${p}}+x\\right)(${q*2}x-2)=0$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: "다음 이차방정식 중 나머지 넷과 해가 다른 하나를 고르시오.",
    choices, answer,
    solution: `나머지는 모두 $x=-\\dfrac{1}{${p}}$ 또는 $x=\\dfrac{1}{${q}}$을 해로 갖지만 ${corr}은 부호가 반대이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_3_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 4), p = randInt(2, 5);
  const a = -(r * r + p * r);
  const b = randInt(-3, 3);
  const c = -(2 * r * r - b * r);
  return {
    stem: `$a$, $b$가 수일 때, $x=${r}$이 두 이차방정식 $x^{2}+${p}x+a=0$과 $2x^{2}-bx${fmtSign(c)}=0$의 근이다. $a+b$의 값을 구하시오.`,
    choices: [], answer: String(a + b),
    solution: `$x=${r}$을 각각 대입하면 $a=${a}$, $b=${b}$이므로 $a+b=${a+b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_3_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = pick([2, 3]), b = pick([4, 5, 7]);
  const p = 2 * a * b;
  const prod = -2 * b * b; // p * (-b/a) = 2ab * (-b/a) = -2b^2!
  return {
    stem: `이차방정식 $${a*a}x^{2}+px+${b*b}=0$이 중근 $x=m$을 가질 때, 양수 $p$에 대하여 $pm$의 값을 구하시오.`,
    choices: [], answer: String(prod),
    solution: `$(${a}x+${b})^{2}=0$에서 $p=${p}$, $m=-\\dfrac{${b}}{${a}}$이므로 $pm=${prod}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_3_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const A = randInt(3, 7), B = pick([11, 13, 15, 17]);
  const ans = B - A;
  const corr = `$${ans}$`;
  const dists = [`$${ans-2}$`, `$${ans-1}$`, `$${ans+1}$`, `$${ans+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `$A$, $B$가 유리수일 때, 이차방정식 $(x-A)^{2}=${B}$의 해가 $x=${A}\\pm\\sqrt{B}$이다. $B-A$의 값을 고르시오.`,
    choices, answer,
    solution: `$A=${A}$, $B=${B}$이므로 $B-A=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_3_008":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), c = pick([3, 5, 7]);
  const corr = "ㄷ, ㄴ, ㄹ, ㄱ";
  const dists = ["ㄴ, ㄷ, ㄹ, ㄱ", "ㄷ, ㄹ, ㄴ, ㄱ", "ㄷ, ㄴ, ㄱ, ㄹ", "ㄴ, ㄹ, ㄷ, ㄱ"];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `완전제곱식을 이용하여 이차방정식 $x^{2}-${2*p}x-${c}=0$을 풀려고 한다. 풀이 과정의 순서에 맞도록 <보기>의 기호를 차례로 나열한 것을 고르시오.\n<보기>\nㄱ. $x-${p}=\\pm\\sqrt{${p*p+c}}$  ㄴ. $x^{2}-${2*p}x+${p*p}=${c}+${p*p}$\nㄷ. $x^{2}-${2*p}x=${c}$  ㄹ. $(x-${p})^{2}=${p*p+c}$`,
    choices, answer,
    solution: `상수항 이항(ㄷ) $\\rightarrow$ 양변에 $${p*p}$ 더하기(ㄴ) $\\rightarrow$ 완전제곱식(ㄹ) $\\rightarrow$ 제곱근(ㄱ) 순서이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_3_009":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 5), b = randInt(3, 11);
  const c = 2 * (a * a - b);
  return {
    stem: `이차방정식 $2x^{2}-${4*a}x${fmtSign(c)}=0$을 $(x-a)^{2}=b$의 꼴로 나타낼 때, $a+b$의 값을 구하시오.`,
    choices: [], answer: String(a + b),
    solution: `양변을 $2$로 나누어 정리하면 $(x-${a})^{2}=${b}$이므로 $a+b=${a+b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_3_010":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(2, 4), r2 = randInt(2, 5);
  const a = -(r1 + r2), b = r1 * r2;
  return {
    stem: `$a$, $b$가 수일 때, 이차방정식 $x^{2}+ax+b=0$의 해가 $x=${r1}$ 또는 $x=${r2}$이다. $ab$의 값을 구하시오.`,
    choices: [], answer: String(a * b),
    solution: `$a=${a}$, $b=${b}$이므로 $ab=${a*b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_3_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const s = randInt(2, 5);
  // 3x^2 - 3s x + 1 = 0 -> sum = s -> s^2 - a*s + 6 = 0 => pick s=2,3,6 so 6/s is integer!
  const sv = pick([2, 3]);
  const a = sv + 6 / sv;
  const corr = `$${a}$`;
  const dists = [`$-${a}$`, `$-2$`, `$2$`, `$${a-1}$`].filter(x => x !== corr);
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $3x^{2}-${3*sv}x+1=0$의 두 근의 합이 이차방정식 $x^{2}-ax+6=0$의 한 근일 때, 수 $a$의 값을 고르시오.`,
    choices, answer,
    solution: `두 근의 합은 $${sv}$이고 $x=${sv}$를 $x^{2}-ax+6=0$에 대입하면 $a=${a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_3_012":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 5), c = randInt(1, 4);
  // (x^2 + 2)/3 = 2a/3 x + c/3 => x^2 - 2a x + (2 - c) = 0 -> b = a^2 - (2 - c)
  const b = a * a - (2 - c);
  return {
    stem: `$a$, $b$가 유리수일 때, 이차방정식 $\\dfrac{x^{2}+2}{3}=${frac(2*a, 3)}x+${frac(c, 3)}$의 해가 $x=a\\pm\\sqrt{b}$이다. $a+b$의 값을 구하시오.`,
    choices: [], answer: String(a + b),
    solution: `양변에 $3$을 곱해 정리하면 $x^{2}-${2*a}x${fmtSign(2-c)}=0$, $x=${a}\\pm\\sqrt{${b}}$이므로 $a+b=${a+b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_3_016":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(2, 5);
  // (x-k)^2 = k(x+k) -> x^2 - 3kx = 0 -> sum = 3k
  const sum = 3 * k;
  const corr = `$${sum}$`;
  const dists = [`$-${sum}$`, `$-${k}$`, `$${2*k}$`, `$${sum+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `정수 $x$에서 $${k}$를 빼서 제곱한 값과 $x$에 $${k}$를 더하여 $${k}$배한 값이 같을 때, 모든 $x$의 값들의 합을 고르시오.`,
    choices, answer,
    solution: `$(x-${k})^{2}=${k}(x+${k})$에서 $x^{2}-${sum}x=0$이므로 모든 $x$의 값의 합은 $${sum}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3e_u2_2_3_020":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const w = pick([2, 3, 4]);
  const a = randInt(14, 22) + w, b = randInt(24, 34) + w;
  const area = (a - w) * (b - w);
  const corr = `$${w}\\,\\mathrm{m}$`;
  const dists = [1,2,3,4,5,6].filter(v => v !== w).slice(0, 4).map(v => `$${v}\\,\\mathrm{m}$`);
  const { choices, answer } = makeChoices(corr, dists);
  const W = 240, H = Math.round(W * a / b);
  const pw = Math.max(10, Math.round(W * w / b));
  const fig = PT.svg(320, H + 56,
    `<rect x="35" y="16" width="${W}" height="${H}" fill="#e8b9a0" stroke="#111" stroke-width="1.2"/>` +
    `<rect x="${35+Math.round(W*0.62)}" y="16" width="${pw}" height="${H}" fill="white"/>` +
    `<rect x="35" y="${16+Math.round(H*0.45)}" width="${W}" height="${pw}" fill="white"/>` +
    `<rect x="35" y="16" width="${W}" height="${H}" fill="none" stroke="#111" stroke-width="1.2"/>` +
    PT.text(35 + W/2, 16 + H + 18, `${b} m`, {fs:13}) +
    PT.text(35 + W + 22, 16 + H/2, `${a} m`, {fs:13})
  );
  return {
    stem: `다음 그림과 같이 가로의 길이가 $${b}\\,\\mathrm{m}$, 세로의 길이가 $${a}\\,\\mathrm{m}$인 직사각형 모양의 잔디밭에 폭이 일정한 길을 만들려고 한다. 길을 제외한 잔디밭의 넓이가 $${area}\\,\\mathrm{m}^{2}$가 되도록 하려면 길의 폭을 몇 $\\mathrm{m}$로 해야 하는지 고르시오.`,
    choices, answer,
    solution: `$(${b}-x)(${a}-x)=${area}$에서 $(x-${w})(x-${a+b-w})=0$이므로 $x=${w}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_1_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 4), a = randInt(2, 5), b = randInt(-4, 4);
  const c1 = -(a * r * r - 2 * r);
  const c2 = -(2 * r * r - 7 * r + b);
  return {
    stem: `$x=${r}$이 이차방정식 $ax^{2}-2x${fmtSign(c1)}=0$의 한 해이면서 이차방정식 $2x^{2}-7x+b=0$의 한 해일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,
    choices: [], answer: String(a + (-(2 * r * r - 7 * r))),
    solution: `$x=${r}$을 각각 대입하면 $a=${a}$, $b=${-(2*r*r-7*r)}$이므로 $a+b=${a-(2*r*r-7*r)}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_1_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(3, 8);
  const ans = k * k - 2;
  const corr = `$${ans}$`;
  const dists = [`$${ans-4}$`, `$${ans-2}$`, `$${ans+2}$`, `$${ans+4}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}-${k}x+1=0$의 한 해를 $x=a$라 할 때, $a^{2}+\\dfrac{1}{a^{2}}$의 값을 고르시오.`,
    choices, answer,
    solution: `$a+\\dfrac{1}{a}=${k}$이므로 $a^{2}+\\dfrac{1}{a^{2}}=${k}^{2}-2=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_1_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 4), b = -(a + 1);
  // ax^2 + bx + 1 = (ax - 1)(x - 1) = 0 -> x = 1 or x = 1/a
  const corr = `$x=1$ 또는 $x=\\dfrac{1}{${a}}$`;
  const dists = [
    `$x=-1$ 또는 $x=-\\dfrac{1}{${a}}$`,
    `$x=1$ 또는 $x=${a}$`,
    `$x=-1$ 또는 $x=${a}$`,
    `$x=\\dfrac{1}{${a}}$ 또는 $x=${a}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x(x+1)=${a*(a+1)}$의 두 근이 $x=a$ 또는 $x=b$이고 $a>b$일 때, 이차방정식 $ax^{2}+bx+1=0$의 해를 고르시오. (단, $a$, $b$는 상수이다.)`,
    choices, answer,
    solution: `$a=${a}$, $b=-${a+1}$이므로 $${a}x^{2}-${a+1}x+1=0$, $(${a}x-1)(x-1)=0$에서 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_1_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(4, 7), r2 = randInt(2, 5);
  const b1 = -(r1 + r2);
  // -3a = r1*r2 -> ensure r1*r2 divisible by 3!
  const r1v = -6, r2v = randInt(2, 5);
  const a = -(r1v * r2v) / 3;
  const b = -(2 * r2v * r2v - 3 * r2v);
  return {
    stem: `이차방정식 $x^{2}${fmtSign(-(r1v+r2v))}x-3a=0$의 한 근이 $x=${r1v}$이고, 다른 한 근은 이차방정식 $2x^{2}-3x+b=0$의 근이다. 이때 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,
    choices: [], answer: String(a + b),
    solution: `$a=${a}$, 다른 한 근 $x=${r2v}$를 대입하면 $b=${b}$이므로 $a+b=${a+b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_1_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const b = randInt(3, 7);
  const a = b * b;
  const ans = a - 3 * b;
  const corr = `$${ans}$`;
  const dists = [`$${ans-5}$`, `$${ans+5}$`, `$${ans+10}$`, `$${a+b}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}-${2*b}x+a=0$의 중근이 $x=b$일 때, $a-3b$의 값을 고르시오.`,
    choices, answer,
    solution: `$a=${a}$, $b=${b}$이므로 $a-3b=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_1_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5);
  const k = randInt(p * p + 2, p * p + 12);
  const prod = p * p - k;
  const corr = `$${k}$`;
  const dists = [`$${k-4}$`, `$${k-2}$`, `$${k+2}$`, `$${k+4}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `$k>0$이고 이차방정식 $(x-${p})^{2}=k$의 두 근의 곱이 $${prod}$일 때, 상수 $k$의 값을 고르시오.`,
    choices, answer,
    solution: `$(${p}+\\sqrt{k})(${p}-\\sqrt{k})=${p*p}-k=${prod}$이므로 $k=${k}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_1_008":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), b = randInt(3, 10);
  // x^2 + 2px - b + p^2 = 0 -> (x+p)^2 = b => a=p, b=b -> b-a
  // Write as x^2 - 2px - c1 = 2x^2 - c2 -> x^2 + 2px + (c1 - c2) = 0 -> c1 - c2 = p^2 - b
  const c1 = 15, c2 = c1 - (p * p - b);
  return {
    stem: `이차방정식 $x^{2}-${2*p}x-${c1}=2x^{2}-${c2}$를 $(x+a)^{2}=b$의 꼴로 변형할 때, 유리수 $a$, $b$에 대하여 $b-a$의 값을 구하시오.`,
    choices: [], answer: String(b - p),
    solution: `정리하면 $(x+${p})^{2}=${b}$이므로 $a=${p}$, $b=${b}$, $b-a=${b-p}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_1_009":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const b = pick([5, 7]);
  const A = randInt(1, 3);
  const rad = b * b - 12 * A;
  const B = -b;
  const ans = A + B;
  const corr = `$${ans}$`;
  const dists = [`$${-ans}$`, `$${A-B}$`, `$${ans-2}$`, `$${ans+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `$A$, $B$가 유리수이고 이차방정식 $3x^{2}+${b}x+A=0$의 해가 $x=\\dfrac{B\\pm\\sqrt{${rad}}}{6}$일 때, $A+B$의 값을 고르시오.`,
    choices, answer,
    solution: `$B=-${b}$, $${b*b}-12A=${rad}$에서 $A=${A}$이므로 $A+B=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_1_010":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = pick([2, 4, 5, 7]);
  const c = randInt(1, 3);
  // 9x^2 - 2a x + c = 0 -> x = (a +- sqrt(a^2 - 9c))/9 -> pick c=1, a>=4
  const av = pick([4, 5, 7, 8]);
  const b = av * av - 9;
  return {
    stem: `이차방정식 $0.6x^{2}-${frac(2*av, 15)}x+\\dfrac{1}{15}=0$의 해가 $x=\\dfrac{a\\pm\\sqrt{b}}{9}$일 때, 유리수 $a$, $b$에 대하여 $ab$의 값을 구하시오.`,
    choices: [], answer: String(av * b),
    solution: `양변에 $15$를 곱하면 $9x^{2}-${2*av}x+1=0$이고 $x=\\dfrac{${av}\\pm\\sqrt{${b}}}{9}$이므로 $ab=${av*b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_1_012":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(2, 4), r2 = randInt(2, 5);
  const a = -2 * (r1 + r2), b = 2 * r1 * r2;
  return {
    stem: `이차방정식 $2x^{2}+ax+b=0$의 두 근이 $${r1}$, $${r2}$일 때, 상수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`,
    choices: [], answer: String(a - b),
    solution: `$2(x${fmtSign(-r1)})(x-${r2})=2x^{2}${fmtSign(a)}x${fmtSign(b)}=0$이므로 $a-b=${a-b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_1_014":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const n = randInt(4, 9);
  const k = randInt(2, 4);
  const diff = n * n - k * n;
  const corr = `$${n}$`;
  const dists = [`$${n-3}$`, `$${n-2}$`, `$${n-1}$`, `$${n+1}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `어떤 자연수를 제곱해야 할 것을 잘못하여 $${k}$배 하였더니 제곱한 것보다 $${diff}$만큼 작았다. 어떤 자연수를 고르시오.`,
    choices, answer,
    solution: `$x^{2}-${k}x-${diff}=0$, $(x-${n})(x+${n-k})=0$이므로 $x=${n}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_2_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), q = randInt(3, 6);
  const c1 = randInt(2, 6), c2 = randInt(2, 6);
  const ans = 2 * c1 - c2;
  return {
    stem: `이차방정식 $x^{2}+${p}x-${c1}=0$의 한 근이 $x=a$이고, 이차방정식 $3x^{2}-${q}x-${c2}=0$의 한 근이 $x=b$일 때, $2a^{2}+${2*p}a-3b^{2}+${q}b$의 값을 구하시오.`,
    choices: [], answer: String(ans),
    solution: `$a^{2}+${p}a=${c1}$, $3b^{2}-${q}b=${c2}$이므로 구하는 값은 $2(${c1})-${c2}=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_2_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = randInt(2, 4), b = -randInt(1, 3);
  const c = 2 * r1 * b;
  const a = -2 * (r1 + b);
  const ans = a - 2 * b;
  const corr = `$${ans}$`;
  const dists = [`$${ans-4}$`, `$${ans+4}$`, `$${ans+6}$`, `$${-ans}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `$a$, $b$가 상수이고 이차방정식 $2x^{2}+ax${c}=0$의 두 근이 $x=${r1}$ 또는 $x=b$일 때, $a-2b$의 값을 고르시오.`,
    choices, answer,
    solution: `$a=${a}$, $b=${b}$이므로 $a-2b=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_2_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 5), r1 = r - 1;
  return {
    stem: `두 이차방정식 $${fmtPoly(1, -(r+r1), r*r1)}=0$, $${fmtPoly(2, -(2*r-3), -3*r)}=0$의 공통인 근을 구하시오.`,
    choices: [], answer: String(r),
    solution: `$(x-${r})(x-${r1})=0$과 $(2x+3)(x-${r})=0$의 공통인 근은 $${r}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_2_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(3, 6), q = randInt(1, 4);
  // (x-p)(x+q) = a -> x^2 - (p-q)x - pq - a = 0. Make p-q even:
  const qv = (p % 2 === q % 2) ? q : q + 1;
  const h = (p - qv) / 2;
  const a = -(p * qv + h * h);
  return {
    stem: `이차방정식 $(x-${p})(x+${qv})=a$가 중근을 가질 때, 상수 $a$의 값을 구하시오.`,
    choices: [], answer: String(a),
    solution: `$x^{2}${fmtSign(-(p-qv))}x${fmtSign(-p*qv)}-a=0$이 중근을 가지려면 $-${p*qv}-a=${h*h}$이므로 $a=${a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_2_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), rhs = randInt(3, 7);
  const a = -p, b = p * p / 3 - rhs; // wait: keep b integer -> p multiple of 3!
  const pv = pick([3, 6]);
  const av = -pv, bv = (pv * pv) / 3 - rhs;
  const ans = av + bv;
  const corr = `$${ans}$`;
  const dists = [`$${ans+2}$`, `$${ans+4}$`, `$${-ans}$`, `$${pv+bv}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `$a$, $b$가 상수이고 이차방정식 $\\dfrac{1}{3}x^{2}-${2*pv/3}x+b=0$을 $\\dfrac{1}{3}(x+a)^{2}=${rhs}$의 꼴로 나타낼 때, $a+b$의 값을 고르시오.`,
    choices, answer,
    solution: `$a=-${pv}$, $${pv*pv/3}-b=${rhs}$에서 $b=${bv}$이므로 $a+b=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_2_008":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 4), p = pick([5, 7]);
  const b = p * p - 4 * a;
  return {
    stem: `이차방정식 $ax^{2}-${p}x+1=0$의 해가 $x=\\dfrac{${p}\\pm\\sqrt{b}}{${2*a}}$일 때, 유리수 $a$, $b$에 대하여 $b-a$의 값을 구하시오.`,
    choices: [], answer: String(b - a),
    solution: `$2a=${2*a}$에서 $a=${a}$, $b=${p*p}-4a=${b}$이므로 $b-a=${b-a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_2_009":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const s = randInt(3, 7), c = randInt(2, 4);
  const corr = `$${s}$`;
  const dists = [`$${s-2}$`, `$${s-1}$`, `$\\dfrac{${s}}{2}$`, `$${s+1}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $0.2x^{2}+${(0.2*c).toFixed(1)}=${(0.2*s).toFixed(1)}x$의 두 근의 합을 고르시오.`,
    choices, answer,
    solution: `양변에 $5$를 곱하면 $x^{2}-${s}x+${c}=0$이므로 두 근의 합은 $${s}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_2_010":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  // (1/2)(2x+1)^2 - 0.3(2x+1) = 0.2 -> 5t^2 - 3t - 2 = 0 -> t = -2/5 or 1 -> x = -7/10
  const k = pick([1, 3]);
  // 5t^2 - 3t - 2 = 0 => (2x+k) = -2/5 => x = (-2 - 5k)/10
  const num = -2 - 5 * k;
  const corr = `$${frac(num, 10)}$`;
  const dists = [`$-\\dfrac{3}{5}$`, `$-\\dfrac{1}{2}$`, `$-\\dfrac{2}{5}$`, `$-1$`].filter(s => s !== corr);
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $\\dfrac{1}{2}(2x+${k})^{2}-0.3(2x+${k})=0.2$의 음수인 해를 고르시오.`,
    choices, answer,
    solution: `$2x+${k}=t$로 놓으면 $5t^{2}-3t-2=0$에서 $t=-\\dfrac{2}{5}$ 또는 $t=1$이므로 음수인 해는 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_2_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5);
  const lim = p * p + 1;
  const corr = `$${lim+1}$`;
  const dists = [`$${lim-3}$`, `$${lim-2}$`, `$${lim-1}$`, `$${lim}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}-${2*p}x+k-1=0$의 해가 없을 때, 다음 중에서 상수 $k$의 값이 될 수 있는 것을 고르시오.`,
    choices, answer,
    solution: `$(x-${p})^{2}=${lim}-k$에서 해가 없으려면 $k>${lim}$이어야 하므로 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_2_012":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = pick([3, 4]), q = pick([2, 5]);
  const lead = p * q;
  // lead*(x - 1/p)(x + 1/q) = lead*x^2 + (p - q)x - 1 = 0
  const a = p - q, b = -1;
  return {
    stem: `$${lead}x^{2}+ax+b=0$의 두 근이 $\\dfrac{1}{${p}}$, $-\\dfrac{1}{${q}}$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,
    choices: [], answer: String(a + b),
    solution: `$${lead}\\left(x-\\dfrac{1}{${p}}\\right)\\left(x+\\dfrac{1}{${q}}\\right)=${lead}x^{2}${fmtSign(a)}x-1=0$이므로 $a+b=${a+b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_3_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 4);
  // (a-1)x^2 - (a^2+1)x + 3(a+1) = 0 -> x=3 => a=3 -> other root = 2
  const corr = `$x=2$`;
  const dists = [`$x=-1$`, `$x=1$`, `$x=5$`, `$x=7$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `$x$에 대한 이차방정식 $(a-1)x^{2}-(a^{2}+1)x+3(a+1)=0$의 한 근이 $x=3$일 때, 다른 한 근을 고르시오.`,
    choices, answer,
    solution: `$x=3$을 대입하면 $(a-1)(a-3)=0$이고 $a\\neq 1$이므로 $a=3$이다.\n$2x^{2}-10x+12=0$에서 다른 한 근은 $x=2$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_3_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(4, 7), r2 = -randInt(1, 3);
  const a = -(r1 + r2), c1 = r1 * r2;
  const b = -(4 * r2 * r2 + 7 * r2);
  return {
    stem: `이차방정식 $x^{2}+ax+${c1}=0$의 한 근이 $x=${r1}$이고 다른 한 근이 이차방정식 $4x^{2}+7x+b=0$의 근일 때, 상수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`,
    choices: [], answer: String(a - b),
    solution: `$a=${a}$이고 다른 한 근 $x=${r2}$를 대입하면 $b=${b}$이므로 $a-b=${a-b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_3_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const m = randInt(2, 6), p = randInt(3, 6);
  const ans = 2 * m;
  const corr = `$${ans}$`;
  const dists = [`$-${ans}$`, `$-${m}$`, `$${m}$`, `$${ans+4}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}+(k-${m})x+${p*p}=0$이 중근을 가질 때, 모든 상수 $k$의 값의 합을 고르시오.`,
    choices, answer,
    solution: `$k-${m}=\\pm${2*p}$이므로 모든 $k$의 값의 합은 $${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_3_009":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(2, 4), r2 = randInt(1, 3);
  const diff = r2 - r1;
  // 2(x+1)^2 - 4x = 2x^2 + 2; (x+1)(x-2) + 6 = x^2 - x + 4 -> diff = 3
  return {
    stem: `이차방정식 $\\dfrac{(x+1)^{2}}{2}-x=\\dfrac{(x+1)(x-2)}{4}+\\dfrac{3}{2}$의 두 근의 차를 구하시오.`,
    choices: [], answer: "3",
    solution: `양변에 $4$를 곱해 정리하면 $x^{2}+x-2=0$, $(x+2)(x-1)=0$이므로 두 근의 차는 $3$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_3_012":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = randInt(2, 6), r2 = r1 + randInt(2, 4);
  const s = r1 + r2, m = r1 * r2, d = r2 - r1;
  return {
    stem: `이차방정식 $x^{2}-${s}x+m=0$의 두 근의 차가 $${d}$일 때, 상수 $m$의 값을 구하시오.`,
    choices: [], answer: String(m),
    solution: `두 근을 $\\alpha$, $\\alpha+${d}$라 하면 $2\\alpha+${d}=${s}$에서 두 근은 $${r1}$, $${r2}$이므로 $m=${m}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3f_u2_2_3_018":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const W = randInt(6, 10), H = randInt(4, W - 1);
  const x2 = pick([2, 3, 4, 5]); // 2x in halves: x = x2/2
  const area = (2 * W + x2) * (2 * H + x2) / 4 * 4 - W * H; // wait: (W+2x)(H+2x)-WH = x2*(W+H) + x2^2
  const realArea = x2 * (W + H) + x2 * x2;
  const corr = `$${frac(x2, 2)}\\,\\mathrm{m}$`;
  const dists = [1, 2, 3, 4, 5].filter(v => v !== x2).slice(0, 4).map(v => `$${frac(v, 2)}\\,\\mathrm{m}$`);
  const { choices, answer } = makeChoices(corr, dists);
  const fig = PT.svg(330, 210,
    `<rect x="55" y="25" width="220" height="150" fill="#bfe3f2" stroke="#111" stroke-width="1.5"/>` +
    `<rect x="85" y="55" width="160" height="90" fill="white" stroke="#111" stroke-width="1.5"/>` +
    PT.text(165, 100, `무대`, {fs:14}) +
    PT.text(165, 134, `${W} m`, {fs:12}) + PT.text(104, 100, `${H} m`, {fs:12}) +
    PT.text(70, 100, `x m`, {fs:11, col:'#2563eb'})
  );
  return {
    stem: `다음 그림과 같이 가로와 세로의 길이가 각각 $${W}\\,\\mathrm{m}$, $${H}\\,\\mathrm{m}$인 직사각형 모양의 무대가 있다. 이 무대의 둘레에 색칠한 부분과 같이 폭이 $x\\,\\mathrm{m}$로 일정하고 넓이가 $${realArea}\\,\\mathrm{m}^{2}$인 통로를 만들려고 한다. 통로의 폭을 몇 $\\mathrm{m}$로 해야 하는지 고르시오.`,
    choices, answer,
    solution: `$(${W}+2x)(${H}+2x)-${W*H}=${realArea}$에서 $4x^{2}+${2*(W+H)}x-${realArea}=0$이므로 양수 $x=${frac(x2, 2)}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_1_001":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 5);
  const corr = "ㄱ, ㄷ";
  const dists = ["ㄱ, ㄴ", "ㄱ, ㅁ", "ㄱ, ㄷ, ㅁ", "ㄴ, ㄷ, ㅁ"];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `$x$에 대한 이차방정식을 <보기>에서 모두 고른 것을 고르시오.\n<보기>\nㄱ. $5x^{2}-${a}x+2=(2x-1)^{2}$  ㄴ. $(x+2)(2x-1)=2x^{2}-5$\nㄷ. $x^{3}-4x=x^{2}(x+${a})$  ㄹ. $(3x-1)(x+5)$  ㅁ. $2x^{2}+x-3=2x(x+1)$`,
    choices, answer,
    solution: `ㄴ·ㅁ은 $x^{2}$ 항이 소거되고 ㄹ은 방정식이 아니므로 이차방정식은 ㄱ, ㄷ이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_1_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = pick([2, 3]), r = randInt(2, 4);
  const b = -(a * r + 1), c = r;
  const corr = `$${fmtPoly(a, b, c)}=0 \\left[\\dfrac{1}{${a}}\\right]$`;
  const dists = [
    `$x^{2}+4x=0 [4]$`,
    `$x^{2}=16 [\\sqrt{2}]$`,
    `$(x+3)(x-2)=5 [-1]$`,
    `$(x-2)^{2}+x-4=0 [-3]$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: "다음에서 [ ] 안의 수가 주어진 이차방정식의 해인 것을 고르시오.",
    choices, answer,
    solution: `$(${a}x-1)(x-${r})=0$이므로 $x=\\dfrac{1}{${a}}$은 해가 된다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_1_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 4), a = -randInt(3, 8), b = -randInt(4, 10);
  const c1 = -(2 * r * r + a * r), c2 = -(r * r + 3 * r + b);
  return {
    stem: `$x=${r}$이 두 이차방정식 $2x^{2}+ax${fmtSign(c1)}=0$과 $x^{2}+3x+b=0$의 해일 때, 상수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`,
    choices: [], answer: String(a - (-r * r - 3 * r)),
    solution: `$x=${r}$을 각각 대입하면 $a=${a}$, $b=${-(r*r+3*r)}$이므로 $a-b=${a-(-(r*r+3*r))}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_1_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), q = randInt(2, 5);
  const corr = "ㄴ, ㄷ, ㄹ";
  const dists = ["ㄱ, ㄴ", "ㄴ, ㄷ", "ㄱ, ㄷ, ㄹ", "ㄱ, ㄴ, ㄷ, ㄹ"];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `등식 $(a-${p})(b+${q})=0$을 만족시키는 $a$, $b$의 순서쌍 $(a,\\, b)$를 <보기>에서 모두 고른 것을 고르시오.\n<보기>\nㄱ. $(-${p},\\, ${q})$  ㄴ. $(${p},\\, -1)$  ㄷ. $(0,\\, -${q})$  ㄹ. $(${p},\\, -${q})$`,
    choices, answer,
    solution: `$a=${p}$ 또는 $b=-${q}$를 만족하는 것은 ㄴ, ㄷ, ㄹ이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_1_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a1 = randInt(1, 3), a2 = a1 + randInt(2, 4);
  const s = a1 + a2, p = a1 * a2;
  // 1 + a^2 - s*a + (p - 1) = 0 -> a1, a2
  return {
    stem: `$x$에 대한 이차방정식 $x^{2}+a^{2}x-${s}a+${p-1}=0$의 한 근이 $1$이 되도록 하는 모든 상수 $a$의 값의 합을 구하시오.`,
    choices: [], answer: String(s),
    solution: `$x=1$을 대입하면 $a^{2}-${s}a+${p}=0$이므로 모든 $a$의 값의 합은 $${s}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_1_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 4), a = randInt(2, 4);
  // 2r^2 - (3r + 2)a + c = 0 => c = (3r+2)a - 2r^2
  // Simpler: 2x^2 - 3ax - 2a + 4 = 0 at x=3 => a=2, b=0
  const corr = `$2$`;
  const dists = [`$\\dfrac{1}{2}$`, `$1$`, `$\\dfrac{3}{2}$`, `$\\dfrac{5}{2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $2x^{2}-3ax-2a+4=0$의 두 근이 $x=3$ 또는 $x=b$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`,
    choices, answer,
    solution: `$x=3$을 대입하면 $a=2$이고 $2x^{2}-6x=0$에서 $b=0$이므로 $a+b=2$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_1_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = pick([2, 3]), r1 = randInt(2, 4), r2 = randInt(2, 4);
  // (px - 1)(x - r1) = 0 and (2px + 5)(px - 1) = 0 -> common = 1/p
  const corr = `$\\dfrac{1}{${p}}$`;
  const dists = [`$-\\dfrac{5}{${2*p}}$`, `$-\\dfrac{1}{${p}}$`, `$1$`, `$${r1}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `두 이차방정식 $${fmtPoly(p, -(p*r1+1), r1)}=0$, $${fmtPoly(2*p*p, 5*p-2*p, -5)}=0$을 모두 참이 되게 하는 $x$의 값을 고르시오.`,
    choices, answer,
    solution: `$(${p}x-1)(x-${r1})=0$과 $(${p}x-1)(${2*p}x+5)=0$의 공통인 해는 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_1_008":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(3, 6), q = pick([3, 5, 7]);
  const a = p * p, b = q * q;
  // a + b + p + 2*(-q/2) = p^2 + q^2 + p - q
  const ans = a + b + p - q;
  return {
    stem: `$a$, $b$는 상수이다. 이차방정식 $x^{2}-${2*p}x+a=0$이 중근 $x=p$를 갖고, 이차방정식 $4x^{2}+${4*q}x+b=0$이 중근 $x=q$를 가질 때, $a+b+p+2q$의 값을 구하시오.`,
    choices: [], answer: String(ans),
    solution: `$a=${a}$, $p=${p}$, $b=${b}$, $q=-\\dfrac{${q}}{2}$이므로 $a+b+p+2q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_1_009":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 6), k = pick([2, 3]), b = pick([2, 3, 5]);
  const ans = a + k * b;
  const corr = `$${ans}$`;
  const dists = [`$${ans-4}$`, `$${ans-2}$`, `$${ans+2}$`, `$${ans+4}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $\\dfrac{(x-${a})^{2}}{${k}}=${b}$의 해가 $x=a\\pm\\sqrt{b}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`,
    choices, answer,
    solution: `$x=${a}\\pm\\sqrt{${k*b}}$이므로 $a+b=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_1_010":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const q = randInt(2, 5), c = randInt(1, q * q - 1);
  const p = q * q, r = p - c;
  const ans = p + q + r;
  const corr = `$${ans}$`;
  const dists = [`$${ans-2}$`, `$${ans-1}$`, `$${ans+1}$`, `$${ans+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음은 완전제곱식을 이용하여 이차방정식 $x^{2}-${2*q}x+${c}=0$을 푸는 과정이다. 유리수 $p$, $q$, $r$에 대하여 $p+q+r$의 값을 고르시오.\n$x^{2}-${2*q}x+p=-${c}+p$, $(x-q)^{2}=r$, $x=q\\pm\\sqrt{r}$`,
    choices, answer,
    solution: `$p=${p}$, $q=${q}$, $r=${r}$이므로 $p+q+r=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_1_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = pick([2, 4, 5]), c = pick([1, 2]);
  const b = a * a + 9 * c;
  return {
    stem: `이차방정식 $9x^{2}-${6*a}x-${c}=0$의 해가 $x=\\dfrac{a\\pm\\sqrt{b}}{3}$일 때, 유리수 $a$, $b$에 대하여 $ab$의 값을 구하시오.`,
    choices: [], answer: String(a * b),
    solution: `$x=\\dfrac{${a}\\pm\\sqrt{${b}}}{3}$이므로 $ab=${a*b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_1_012":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = pick([2, 4, 6]), b = -randInt(2, 5);
  const p = -a / 2, q = p * p - b;
  const rx = 1 - (a + b), rc = -(12 + a * b);
  return {
    stem: `이차방정식 $(x+4)(x-3)=${fmtLin(rx, rc)}$의 두 근을 $a$, $b(a>b)$라고 하자. 이차방정식 $x^{2}+ax+b=0$의 해가 $x=p\\pm\\sqrt{q}$일 때, 유리수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`,
    choices: [], answer: String(p + q),
    solution: `$a=${a}$, $b=${b}$이므로 $x^{2}+${a}x${b}=0$에서 $x=${p}\\pm\\sqrt{${q}}$, $p+q=${p+q}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_1_013":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const c = randInt(2, 5);
  const q = 1 + 4 * c; // x^2 + x - c = 0 => x = (-1 +- sqrt(1+4c))/2
  const ans = -1 + q;
  const corr = `$${ans}$`;
  const dists = [`$${ans-2}$`, `$${ans-1}$`, `$${ans+1}$`, `$${ans+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $\\dfrac{x^{2}-1}{3}-\\dfrac{2-x}{2}=\\dfrac{${fmtLin(1, 2*c-8)}}{6}$의 근이 $x=\\dfrac{p\\pm\\sqrt{q}}{2}$일 때, 유리수 $p$, $q$에 대하여 $p+q$의 값을 고르시오.`,
    choices, answer,
    solution: `양변에 $6$을 곱해 정리하면 $x^{2}+x-${c}=0$이고 $x=\\dfrac{-1\\pm\\sqrt{${q}}}{2}$이므로 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_1_014":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const B = randInt(3, 8);
  const A = -B * B;
  return {
    stem: `$A$, $B$는 상수이다. 이차방정식 $x(x-${2*B})=A$가 중근 $x=B$를 가질 때, $\\dfrac{A}{B}$의 값을 구하시오.`,
    choices: [], answer: String(-B),
    solution: `$A=-${B*B}$, $B=${B}$이므로 $\\dfrac{A}{B}=-${B}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_1_015":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(2, 4), r2 = randInt(2, 5);
  const a = -2 * (r1 + r2), b = 2 * r1 * r2;
  return {
    stem: `이차방정식 $2x^{2}+ax+b=0$의 두 근이 $${r1}$, $${r2}$일 때, 상수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`,
    choices: [], answer: String(a - b),
    solution: `$a=${a}$, $b=${b}$이므로 $a-b=${a-b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_2_001":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(4, 8);
  const corr = `$${k}$`;
  const dists = [`$-2$`, `$2$`, `$4$`, `$8$`].filter(s => s !== corr);
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음 중 $(2x+3)(x-2)=(a-${k-2})x^{2}-x$가 $x$에 대한 이차방정식이 되도록 하는 상수 $a$의 값이 아닌 것을 고르시오.`,
    choices, answer,
    solution: `$a-${k-2}=2$이면 이차항이 소거되므로 $a=${k}$는 될 수 없다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_2_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = -randInt(2, 4), r2 = -randInt(4, 6);
  const corr = `$${fmtPoly(1, -(r+r2), r*r2)}=0$`;
  const dists = [
    `$x^{2}-x-2=0$`,
    `$x^{2}-4x+4=0$`,
    `$(x+8)^{2}=49$`,
    `$(x+3)(x-2)=4$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음 중 $x=${r}$가 해인 이차방정식을 고르시오.`,
    choices, answer,
    solution: `$(x${fmtSign(-r)})(x${fmtSign(-r2)})=0$이므로 $x=${r}$이 해이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_2_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = pick([2, 3]), q = pick([5, 7]);
  const corr = `$(2+${2*q}x)(2-${2*p}x)=0$`;
  const dists = [
    `$(${p}x+1)(${q}x-1)=0$`,
    `$(1+${p}x)(1-${q}x)=0$`,
    `$\\left(x+\\dfrac{1}{${p}}\\right)\\left(x-\\dfrac{1}{${q}}\\right)=0$`,
    `$\\left(\\dfrac{1}{${p}}+x\\right)\\left(\\dfrac{1}{${q}}-x\\right)=0$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: "다음 중 나머지 넷과 해가 다른 이차방정식을 고르시오.",
    choices, answer,
    solution: `나머지는 $x=-\\dfrac{1}{${p}}$ 또는 $x=\\dfrac{1}{${q}}$이지만 ${corr}은 해가 다르다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_2_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = 2;
  const p = randInt(4, 7);
  // 5x^2 + 3px + q = 0 -> choose q = -8 => (5x-2)(x+4) = 0 -> small = -4
  // Generalize: let small root = -s (s in [2,3,4,5]), other = 2/5 -> 5x^2 + (5s-2)x - 2s = 0 -> 3p = 5s-2 -> s=4 => p=6, q=-8!
  // Let lead2 = 5, 3p = 5s - 2 -> s = 1 + 3k -> s = 4 (p=6, q=-8) or s = 7 (p=11, q=-14)
  const k = randInt(1, 2);
  const s = 1 + 3 * k;
  const pv = (5 * s - 2) / 3, qv = -2 * s;
  const c1 = -(4 - 2 * pv), c2 = -(12 + 2 * qv);
  return {
    stem: `두 이차방정식 $x^{2}-${pv-1}x${fmtSign(c1-2)}=0$, $3x^{2}+qx${fmtSign(c2)}=0$이 모두 $x=2$를 해로 가질 때, 이차방정식 $5x^{2}+3px+q=0$의 두 근 중 작은 근을 구하시오.`,
    choices: [], answer: String(-s),
    solution: `$x=2$를 대입하면 $p=${pv}$, $q=${qv}$이다.\n$5x^{2}+${3*pv}x${qv}=0$, $(5x-2)(x+${s})=0$이므로 작은 근은 $-${s}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_2_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r2 = randInt(5, 9);
  // x^2 - (2a-2)x + 4a - 3 = 0 at x=3 => 9 - 6a + 6 + 4a - 3 = 12 - 2a = 0 => a=6 -> sum=10 -> r2=7!
  // General: at x=3, 2a = 12 -> a=6. To vary r2: x^2 - (2a-2)x + 4a - 3 -> vary 4a-3!
  // Actually: (x-3)(x-r2) = x^2 - (r2+3)x + 3r2. Set 2a-2 = r2+3 => a = (r2+5)/2 (r2 odd: 5, 7, 9).
  const r2v = pick([5, 7, 9]);
  const a = (r2v + 5) / 2;
  const c = 3 * r2v - 4 * a;
  return {
    stem: `상수 $a$에 대하여 이차방정식 $x^{2}-(2a-2)x+4a${fmtSign(c)}=0$의 한 근이 $x=3$일 때, 다른 한 근을 구하시오.`,
    choices: [], answer: String(r2v),
    solution: `$x=3$을 대입하면 $a=${a}$이고 $(x-3)(x-${r2v})=0$이므로 다른 한 근은 $${r2v}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_2_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(3, 6), r2 = randInt(2, 5);
  const a = randInt(6, 12);
  // r2^2 - r2*a + 2a + c = 0 => c = (r2 - 2)a - r2^2
  const c = (r2 - 2) * a - r2 * r2;
  return {
    stem: `이차방정식 $${fmtPoly(1, -(r1+r2), r1*r2)}=0$의 두 근 중 큰 근이 이차방정식 $x^{2}-ax+2a${fmtSign(-c)}=0$의 한 근일 때, 상수 $a$의 값을 구하시오.`,
    choices: [], answer: String(a),
    solution: `큰 근은 $x=${r2}$이고 대입하면 $a=${a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_2_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(3, 6), a = randInt(3, 8);
  const c = p * p - 3 * a;
  const b = -p;
  return {
    stem: `$a$, $b$는 상수이다. 이차방정식 $x^{2}+${2*p}x+3a${fmtSign(c)}=0$이 중근 $x=b$를 가질 때, $a-b$의 값을 구하시오.`,
    choices: [], answer: String(a - b),
    solution: `$3a${fmtSign(c)}=${p*p}$에서 $a=${a}$, $b=-${p}$이므로 $a-b=${a-b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_2_008":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(3, 6), q = pick([3, 5, 6, 7]);
  const prod = p * p - q;
  const corr = `$${prod}$`;
  const dists = [`$-${p*p+q}$`, `$-${prod}$`, `$${q}$`, `$${p*p+q}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $(x+${p})^{2}-${q}=0$의 두 근의 곱을 고르시오.`,
    choices, answer,
    solution: `$x^{2}+${2*p}x+${prod}=0$이므로 두 근의 곱은 $${prod}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_2_009":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const s = randInt(2, 5), k = randInt(2, 5);
  const a = k * s - s * s; // x^2 - kx + a = 0 at x=s => a = ks - s^2
  // Simpler: x^2 - 4x + a = 0 at x=s => a = 4s - s^2
  const sv = pick([2, 3]);
  const av = 4 * sv - sv * sv;
  const corr = `$${av}$`;
  const dists = [`$-${av+3}$`, `$-${av}$`, `$${av+1}$`, `$${av+3}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}-${sv}x-1=0$의 두 근의 합이 이차방정식 $x^{2}-4x+a=0$의 근일 때, 상수 $a$의 값을 고르시오.`,
    choices, answer,
    solution: `두 근의 합은 $${sv}$이고 $x=${sv}$를 대입하면 $a=${av}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_2_014":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = pick([3, 4]), q = pick([3, 5]);
  const lead = p * q;
  // lead*(x - 1/p)(x + 1/q) = lead*x^2 + (p-q)x - 1 = 0
  const a = p - q, b = -1;
  return {
    stem: `이차방정식 $${lead}x^{2}+ax+b=0$의 두 근이 $\\dfrac{1}{${p}}$, $-\\dfrac{1}{${q}}$일 때, 상수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`,
    choices: [], answer: String(a - b),
    solution: `$a=${a}$, $b=-1$이므로 $a-b=${a-b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_2_016":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const x = randInt(8, 15), d = randInt(2, 5);
  const wrong = x * (x - d), right = x * (x + d);
  return {
    stem: `어떤 자연수에 그 수보다 $${d}$만큼 큰 수를 곱해야 하는데 잘못하여 $${d}$만큼 작은 수를 곱하였더니 $${wrong}$이 되었다. 처음에 구하려고 했던 두 수의 곱을 구하시오.`,
    choices: [], answer: String(right),
    solution: `$x(x-${d})=${wrong}$에서 $x=${x}$이므로 처음 구하려던 곱은 $${x}\\times${x+d}=${right}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_3_001":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(4, 7);
  const sq = k * k - 2;
  const corr = `$2\\alpha^{2}-${2*k}\\alpha+3=4$`;
  const dists = [
    `$\\alpha^{2}-${k}\\alpha+1=0$`,
    `$5+${k}\\alpha-\\alpha^{2}=6$`,
    `$\\alpha+\\dfrac{1}{\\alpha}=${k}$`,
    `$\\alpha^{2}+\\dfrac{1}{\\alpha^{2}}=${sq}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}-${k}x+1=0$의 한 근을 $x=\\alpha$라 할 때, 다음 중 옳지 않은 것을 고르시오.`,
    choices, answer,
    solution: `$\\alpha^{2}-${k}\\alpha=-1$이므로 $2\\alpha^{2}-${2*k}\\alpha+3=1\\neq 4$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_3_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 4), b = randInt(3, 7);
  // x^2 - (2+b)x + 2b = 0 => at x=2: 4 - 2(2+b) + 2b = 0 (always). Express 2b as 5a + c -> c = 2b - 5a
  // ax^2 - kx + b = 0 -> choose roots b and 1/a -> k = ab + 1
  const k = a * b + 1;
  return {
    stem: `상수 $a$에 대하여 이차방정식 $x^{2}-${2+b}x+${a}a${fmtSign(2*b-a*a)}=0$의 해가 $x=2$ 또는 $x=b$일 때, 이차방정식 $ax^{2}-${k}x+b=0$의 두 근 중 큰 근을 구하시오.`,
    choices: [], answer: String(b),
    solution: `$a=${a}$, $b=${b}$이므로 $(${a}x-1)(x-${b})=0$에서 큰 근은 $${b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_3_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), k = randInt(p * p + 2, p * p + 12);
  const prod = p * p - k;
  return {
    stem: `이차방정식 $(x+${p})^{2}=k$의 두 근의 곱이 $${prod}$일 때, 양수 $k$의 값을 구하시오.`,
    choices: [], answer: String(k),
    solution: `$(-${p}+\\sqrt{k})(-${p}-\\sqrt{k})=${p*p}-k=${prod}$이므로 $k=${k}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3g_u3_1_3_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = pick([3, 5, 7]), a = randInt(1, 3);
  const rad = p * p - 4 * a;
  // a + 2*(p/2) = a + p
  return {
    stem: `이차방정식 $x^{2}-${p}x+a=0$의 근이 $x=b\\pm\\dfrac{\\sqrt{${rad}}}{2}$일 때, 유리수 $a$, $b$에 대하여 $a+2b$의 값을 구하시오.`,
    choices: [], answer: String(a + p),
    solution: `$b=\\dfrac{${p}}{2}$, $${p*p}-4a=${rad}$에서 $a=${a}$이므로 $a+2b=${a+p}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_1_001":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 5);
  const corr = "ㄱ, ㄴ";
  const dists = ["ㄱ", "ㄱ, ㄷ", "ㄴ, ㄹ", "ㄱ, ㄴ, ㄷ"];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음 <보기> 중 이차방정식인 것을 모두 고른 것을 고르시오.\n<보기>\nㄱ. $x^{2}-${a}x+2=0$  ㄴ. $3x^{2}-2x=4x^{2}+x-2$\nㄷ. $x(${a}x-2)=${a}x^{2}+5$  ㄹ. $\\dfrac{2}{x^{2}}-x+3=0$`,
    choices, answer,
    solution: `ㄷ은 $x^{2}$ 항이 소거되고 ㄹ은 분모에 미지수가 있으므로 이차방정식은 ㄱ, ㄴ이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_1_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 5);
  const corr = `$x^{2}-2x=${r*r+2}$`;
  const dists = [
    `$2x^{2}-${2*r+1}x+${r}=0$`,
    `$x^{2}-${r*r}=0$`,
    `$(x-${r})(x+5)=0$`,
    `$3(x-${r})(x+2)=0$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음 이차방정식 중에서 $x=${r}$을 해로 갖지 않는 것을 고르시오.`,
    choices, answer,
    solution: `$x=${r}$을 대입하면 ${corr}은 성립하지 않는다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_1_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(3, 8);
  // x^2 + ax + a + c = 0 at x=-3 => 9 - 3a + a + c = 0 => c = 2a - 9
  const c = 2 * a - 9;
  const corr = `$${a}$`;
  const dists = [`$${a-2}$`, `$${a-1}$`, `$${a+1}$`, `$${a+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}+ax+a${fmtSign(c)}=0$의 한 근이 $x=-3$일 때, 상수 $a$의 값을 고르시오.`,
    choices, answer,
    solution: `$x=-3$을 대입하면 $9-2a${fmtSign(c)}=0$이므로 $a=${a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_1_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = pick([3, 5]), r = randInt(2, 5);
  const b = -(2 * r + p), c = p * r;
  const corr = `$x=\\dfrac{${p}}{2}$ 또는 $x=${r}$`;
  const dists = [
    `$x=1$ 또는 $x=${r}$`,
    `$x=-\\dfrac{${p}}{2}$ 또는 $x=${r}$`,
    `$x=-${r}$ 또는 $x=\\dfrac{${p}}{2}$`,
    `$x=-${r}$ 또는 $x=-\\dfrac{${p}}{2}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $2x^{2}${b}x+${c}=0$의 해를 고르시오.`,
    choices, answer,
    solution: `$(2x-${p})(x-${r})=0$이므로 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_1_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 6);
  const corr = `$x^{2}+${2*p}x+${p*p}=0$`;
  const dists = [
    `$x^{2}-4x-5=0$`,
    `$(x-${p})^{2}=9$`,
    `$x^{2}-${p*p}=0$`,
    `$x^{2}+6x+5=0$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: "다음 중 중근을 갖는 이차방정식을 고르시오.",
    choices, answer,
    solution: `$(x+${p})^{2}=0$이므로 중근을 갖는 것은 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_1_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(3, 6), a = randInt(3, 7);
  const c = p * p - 3 * a;
  const corr = `$${a}$`;
  const dists = [`$${a-2}$`, `$${a-1}$`, `$${a+1}$`, `$${a+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}-${2*p}x+3a${fmtSign(c)}=0$이 중근을 가질 때, 상수 $a$의 값을 고르시오.`,
    choices, answer,
    solution: `$3a${fmtSign(c)}=${p*p}$이므로 $a=${a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_1_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(5, 9);
  const r2 = r - 6; // (x - (r-3))^2 = 9 => x=r or r-6
  // (3x + 4)(x - r) = 3x^2 + (4 - 3r)x - 4r = 0
  return {
    stem: `두 이차방정식 $${fmtPoly(3, 4-3*r, -4*r)}=0$, $(x-${r-3})^{2}=9$의 공통인 해를 구하시오.`,
    choices: [], answer: String(r),
    solution: `$(3x+4)(x-${r})=0$과 $(x-${r})(x${fmtSign(-r2)})=0$의 공통인 해는 $${r}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_1_008":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = 3, r2 = -randInt(4, 7);
  const b = -(r1 + r2), c = r1 * r2; // divisible by 3!
  const k = randInt(2, 5);
  // 3(a+k) = c -> a = c/3 - k
  return {
    stem: `이차방정식 $x^{2}+${b}x+3(a+${k})=0$이 $x=3$을 근으로 가질 때, 상수 $a$에 대하여 이 이차방정식의 다른 한 근을 구하시오.`,
    choices: [], answer: String(r2),
    solution: `$x=3$을 대입하면 $3(a+${k})=${c}$이고 $(x-3)(x${fmtSign(-r2)})=0$이므로 다른 한 근은 $${r2}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_1_009":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), q = randInt(3, 9);
  const c = 2 * (p * p - q);
  return {
    stem: `이차방정식 $2x^{2}-${4*p}x${fmtSign(c)}=0$을 완전제곱식을 이용하여 $(x-p)^{2}=q$의 꼴로 나타낼 때, 상수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`,
    choices: [], answer: String(p + q),
    solution: `$(x-${p})^{2}=${q}$이므로 $p+q=${p+q}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_1_010":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), rad = pick([3, 5, 7, 11, 13]);
  const c = p * p - rad;
  const corr = `$x=${p}\\pm\\sqrt{${rad}}$`;
  const dists = [
    `$x=-${p}\\pm\\sqrt{${rad}}$`,
    `$x=\\dfrac{-${2*p}\\pm\\sqrt{${rad}}}{2}$`,
    `$x=\\dfrac{${2*p}\\pm\\sqrt{${rad}}}{2}$`,
    `$x=${p-1}\\pm\\sqrt{${rad}}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}-${2*p}x${fmtSign(c)}=0$의 해를 고르시오.`,
    choices, answer,
    solution: `근의 공식에서 $x=${p}\\pm\\sqrt{${rad}}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_1_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const A = pick([5, 7, 8]);
  const B = A * A - 12;
  const ans = A + B;
  const corr = `$${ans}$`;
  const dists = [`$${ans-4}$`, `$${ans-2}$`, `$${ans+2}$`, `$${ans+4}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `유리수 $A$, $B$에 대하여 이차방정식 $\\dfrac{1}{4}x^{2}-${frac(A, 6)}x+\\dfrac{1}{3}=0$의 근이 $x=\\dfrac{A\\pm\\sqrt{B}}{3}$일 때, $A+B$의 값을 고르시오.`,
    choices, answer,
    solution: `양변에 $12$를 곱하면 $3x^{2}-${2*A}x+4=0$이고 $x=\\dfrac{${A}\\pm\\sqrt{${B}}}{3}$이므로 $A+B=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_1_012":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), rad = pick([3, 5, 7, 11]);
  const c = p * p - rad;
  // (1/4)x^2 - (p/2)x + c/4 = 0
  const corr = `$x=${p}\\pm\\sqrt{${rad}}$`;
  const dists = [
    `$x=-${p}\\pm\\sqrt{${rad}}$`,
    `$x=${p}\\pm\\sqrt{${rad+4}}$`,
    `$x=${2*p}\\pm\\sqrt{${rad}}$`,
    `$x=\\dfrac{${p}\\pm\\sqrt{${rad}}}{2}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $\\dfrac{1}{4}x^{2}-${frac(p, 2)}x${c>=0?'+':''}${frac(c, 4)}=0$의 해를 고르시오.`,
    choices, answer,
    solution: `양변에 $4$를 곱하면 $x^{2}-${2*p}x${fmtSign(c)}=0$이므로 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_1_013":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const b = pick([3, 5, 7]), m = randInt(1, 3);
  const rad = b * b - 4 * m;
  const corr = `$${m}$`;
  const dists = [`$-${m}$`, `$-1$`, `$${m+2}$`, `$${m+4}$`].filter(s => s !== corr);
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}-${b}x+m=0$의 해가 $x=\\dfrac{${b}\\pm\\sqrt{${rad}}}{2}$일 때, 상수 $m$의 값을 고르시오.`,
    choices, answer,
    solution: `$${b*b}-4m=${rad}$이므로 $m=${m}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_2_001":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 5);
  const corr = `$(${a}x-1)^{2}=${a}x^{2}$`;
  const dists = [
    `$x^{2}+${a}=x^{2}+x$`,
    `$x(x^{2}-1)=${a}x^{2}+x$`,
    `$5(2x-1)=3+${a}x$`,
    `$x^{2}+2x=(x-1)(x+5)$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: "다음 중 이차방정식인 것을 고르시오.",
    choices, answer,
    solution: `${corr}은 $x^{2}$의 계수가 $${a*a-a}\\neq 0$이므로 이차방정식이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_2_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 6);
  const corr = "ㄴ";
  const dists = ["ㄱ", "ㄷ", "ㄱ, ㄴ", "ㄴ, ㄹ"];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음 <보기>의 이차방정식 중 $x=${r}$이 해인 것을 모두 고른 것을 고르시오.\n<보기>\nㄱ. $x^{2}=${r}$  ㄴ. $x^{2}-${r}x=0$  ㄷ. $x^{2}-4x+1=0$  ㄹ. $x^{2}-${r+2}x=0$`,
    choices, answer,
    solution: `$x=${r}$을 대입하면 참이 되는 것은 ㄴ뿐이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_2_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(3, 5), r2 = randInt(2, 4);
  const a = -(r1 + r2), c = r1 * r2;
  const off = -2 * a - c;
  return {
    stem: `이차방정식 $x^{2}+ax-2a${fmtSign(-off)}=0$이 $x=${r1}$을 근으로 가질 때, 상수 $a$의 값과 다른 한 근의 합을 구하시오.`,
    choices: [], answer: String(a + r2),
    solution: `$a=${a}$이고 다른 한 근은 $x=${r2}$이므로 합은 $${a+r2}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_2_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = 1, r2 = 4; // (x-2)^2 = x -> x^2 - 5x + 4 = 0
  // Generalize: (x-p)^2 = x + p^2 - (p+1)*... -> keep (x-p)^2 = x + c -> x^2 - (2p+1)x + (p^2-c) = 0
  const p = randInt(2, 4), r = p * 2 - 1;
  // pick roots 1 and r => x^2 - (r+1)x + r = 0 => (x-p)^2 = x + (p^2 - r)
  const c = p * p - r;
  const corr = `$x=1$ 또는 $x=${r}$`;
  const dists = [
    `$x=-${r}$ 또는 $x=-1$`,
    `$x=-2$ 또는 $x=2$`,
    `$x=1$ 또는 $x=${r-1}$`,
    `$x=-1$ 또는 $x=${r}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $(x-${p})^{2}=${c===0?'x':fmtLin(1, c)}$의 해를 고르시오.`,
    choices, answer,
    solution: `정리하면 $(x-1)(x-${r})=0$이므로 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_2_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 4);
  const corr = "ㄴ, ㄷ";
  const dists = ["ㄱ, ㄴ", "ㄷ, ㄹ", "ㄱ, ㄹ", "ㄴ, ㄷ, ㄹ"];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음 <보기>에서 중근을 갖는 이차방정식을 모두 고른 것을 고르시오.\n<보기>\nㄱ. $x^{2}-8x+15=0$  ㄴ. $${p}x^{2}+${2*p}x+${p}=0$\nㄷ. $9x^{2}+6x+1=0$  ㄹ. $x^{2}+x-20=0$`,
    choices, answer,
    solution: `ㄴ $${p}(x+1)^{2}=0$, ㄷ $(3x+1)^{2}=0$이 중근을 갖는다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_2_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(3, 6), k = randInt(1, 3);
  const a = p * p + k;
  const corr = `$${a}$`;
  const dists = [`$${a-3}$`, `$${a-2}$`, `$${a-1}$`, `$${a+1}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}-${2*p-2}x+a=2x+${k}$이 중근을 가질 때, 상수 $a$의 값을 고르시오.`,
    choices, answer,
    solution: `$x^{2}-${2*p}x+a-${k}=0$이 중근을 가지려면 $a-${k}=${p*p}$이므로 $a=${a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_2_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const A = -randInt(2, 5), r2 = randInt(2, 6);
  const corr = `$${A}$`;
  const dists = [`$${A-2}$`, `$${A+1}$`, `$${-A}$`, `$${r2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `두 이차방정식 $${fmtPoly(1, -(A+r2), A*r2)}=0$, $${fmtPoly(3, -6*A, 3*A*A)}=0$의 공통인 해가 $x=A$일 때, $A$의 값을 고르시오.`,
    choices, answer,
    solution: `두 번째 식이 $3(x${fmtSign(-A)})^{2}=0$이므로 공통인 해 $A=${A}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_2_008":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 5), b = randInt(3, 9);
  const c = a * a - b;
  const ans = a + b;
  const corr = `$${ans}$`;
  const dists = [`$${ans-2}$`, `$${ans-1}$`, `$${ans+1}$`, `$${ans+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}+${2*a}x${fmtSign(c)}=0$을 $(x+a)^{2}=b$의 꼴로 나타낼 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`,
    choices, answer,
    solution: `$(x+${a})^{2}=${b}$이므로 $a=${a}$, $b=${b}$, $a+b=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_2_009":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), q = pick([3, 5, 6, 7]);
  const c = p * p - q;
  const corr = `$x=${p}\\pm\\sqrt{${q}}$`;
  const dists = [
    `$x=-${p}\\pm\\sqrt{${q}}$`,
    `$x=${p}\\pm\\sqrt{${q+2}}$`,
    `$x=${2*p}\\pm\\sqrt{${q}}$`,
    `$x=-${p}\\pm\\sqrt{${q+2}}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}-${2*p}x${fmtSign(c)}=0$을 완전제곱식을 이용하여 푼 해를 고르시오.`,
    choices, answer,
    solution: `$(x-${p})^{2}=${q}$이므로 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_2_010":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const A = randInt(2, 5);
  const c = pick([3, 5, 7]);
  // 2x^2 - 4Ax + c = 0 -> x = (2A +- sqrt(4A^2 - 2c))/2 = A +- ... wait, keep 2 in denominator!
  // 2x^2 - 4Ax + c = 0 => x = (2A +- sqrt(4A^2 - 2c))/2 -> wait: in raw 2x^2-8x+5=0 -> x = (4 +- sqrt(6))/2 (A=4, B=6)
  // General: 2x^2 - 2Ax + c = 0 (A even, c odd): x = (A +- sqrt(A^2 - 2c))/2!
  const Av = pick([2, 4, 6]);
  const B = Av * Av - 2 * c;
  // Wait if Av=4, c=5 => B = 16-10 = 6. Check A=4, B=6 -> (4+-sqrt(6))/2!
  // Wait for 2x^2 - 2Ax + c = 0, formula is x = (2A +- sqrt(4A^2 - 8c))/4 = (A +- sqrt(A^2 - 2c))/2!
  const ans = Av + B;
  const corr = `$${ans}$`;
  const dists = [`$${ans-4}$`, `$${ans-2}$`, `$${ans+2}$`, `$${ans+4}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `유리수 $A$, $B$에 대하여 이차방정식 $2x^{2}-${2*Av}x+${c}=0$의 근이 $x=\\dfrac{A\\pm\\sqrt{B}}{2}$일 때, $A+B$의 값을 고르시오.`,
    choices, answer,
    solution: `근의 공식에서 $x=\\dfrac{${Av}\\pm\\sqrt{${B}}}{2}$이므로 $A+B=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_2_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), c = randInt(1, 3);
  const rad = p * p - c;
  // 0.3(x^2 - 2x) = 0.3((2p-2)x - c) => 0.3(x^2 - 2x) = 0.6((p-1)x - c/2) -> keep 0.3 on RHS or make c even!
  const ce = 2 * c;
  const rade = p * p - ce;
  const corr = `$x=${p}\\pm\\sqrt{${rade}}$`;
  const dists = [
    `$x=\\dfrac{${2*p}\\pm\\sqrt{${rade}}}{2}$`,
    `$x=\\dfrac{-${2*p}\\pm\\sqrt{${rade}}}{2}$`,
    `$x=-${p}\\pm\\sqrt{${rade}}$`,
    `$x=${2*p}\\pm\\sqrt{${rade}}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $0.3(x^{2}-2x)=0.6(${fmtLin(p-1, -c)})$의 해를 고르시오.`,
    choices, answer,
    solution: `양변을 $0.3$으로 나누어 정리하면 $x^{2}-${2*p}x+${ce}=0$이므로 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_2_012":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const b = pick([3, 5, 7]), c = randInt(2, 5);
  // 3x^2 - bx - c = 0 -> (1/4)x^2 - (b/12)x - c/12 = 0
  const D = b * b + 12 * c;
  const corr = `$x=\\dfrac{${b}\\pm\\sqrt{${D}}}{6}$`;
  const dists = [
    `$x=\\dfrac{-${b}\\pm\\sqrt{${D}}}{6}$`,
    `$x=\\dfrac{${b}\\pm\\sqrt{${b*b+4*c}}}{6}$`,
    `$x=\\dfrac{${b}\\pm\\sqrt{${D}}}{3}$`,
    `$x=\\dfrac{-${b}\\pm\\sqrt{${b*b+4*c}}}{6}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $\\dfrac{1}{4}x^{2}-${frac(b, 12)}x-${frac(c, 12)}=0$의 해를 고르시오.`,
    choices, answer,
    solution: `양변에 $12$를 곱하면 $3x^{2}-${b}x-${c}=0$이므로 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_2_013":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const b = pick([3, 5, 7]), k = randInt(4, 9), c = randInt(2, 5);
  const D = b * b - 4 * (c - k);
  return {
    stem: `이차방정식 $x^{2}+${b}x+${c}=k$의 해가 $x=\\dfrac{-${b}\\pm\\sqrt{${D}}}{2}$일 때, 상수 $k$의 값을 구하시오.`,
    choices: [], answer: String(k),
    solution: `$${b*b}-4(${c}-k)=${D}$이므로 $k=${k}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_3_001":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 5);
  const corr = `$3x^{2}+2x=(3x+1)(x-${a})$`;
  const dists = [
    `$x^{2}+${a}x-5=0$`,
    `$3x^{2}=${a}$`,
    `$x^{2}=2x^{2}-${a}$`,
    `$3x^{2}=${a}-2x$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: "다음 중 이차방정식이 아닌 것을 고르시오.",
    choices, answer,
    solution: `${corr}은 양변의 $3x^{2}$이 소거되어 일차방정식이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_3_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = pick([2, 3]), r = randInt(2, 5);
  const corr = `$${a}x^{2}-${a*r+1}x+${r}=0 \\left[\\dfrac{1}{${a}}\\right]$`;
  const dists = [
    `$x^{2}-4x=0 [-4]$`,
    `$x^{2}=9 [\\sqrt{3}]$`,
    `$x^{2}-3x+4=0 [1]$`,
    `$3x^{2}-x-4=0 \\left[\\dfrac{1}{3}\\right]$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: "다음 중에서 [ ] 안의 수가 주어진 이차방정식의 해가 되는 것을 고르시오.",
    choices, answer,
    solution: `$(${a}x-1)(x-${r})=0$이므로 $x=\\dfrac{1}{${a}}$이 해이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_3_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = pick([3, 5, 7]), b = randInt(2, 6);
  // 2x^2 + ax - c1 = 0 at x=1/2 => 1/2 + a/2 - c1 = 0 => c1 = (1+a)/2
  const c1 = (1 + a) / 2;
  // x^2 - bx - c2 = 0 at x=-2 => 4 + 2b - c2 = 0 => c2 = 4 + 2b
  const c2 = 4 + 2 * b;
  return {
    stem: `상수 $a$, $b$에 대하여 이차방정식 $2x^{2}+ax-${c1}=0$의 한 근이 $x=\\dfrac{1}{2}$이고, 이차방정식 $x^{2}-bx-${c2}=0$의 한 근이 $x=-2$일 때, $a+b$의 값을 구하시오.`,
    choices: [], answer: String(a + b),
    solution: `$a=${a}$, $b=${b}$이므로 $a+b=${a+b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_3_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 5);
  // 2x^2 + (2r+1)x + r = (2x+1)(x+r) = 0 -> m = -1/2, n = -r -> m - n = r - 1/2 = (2r-1)/2
  const num = 2 * r - 1;
  const corr = `$${frac(num, 2)}$`;
  const dists = [`$-${r}$`, `$-${frac(num, 2)}$`, `$-\\dfrac{1}{2}$`, `$${r}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $2x^{2}+${2*r+1}x+${r}=0$의 두 근이 $x=m$ 또는 $x=n$이고 $m>n$일 때, $m-n$의 값을 고르시오.`,
    choices, answer,
    solution: `$m=-\\dfrac{1}{2}$, $n=-${r}$이므로 $m-n=${frac(num, 2)}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_3_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = randInt(2, 5), r2 = -randInt(3, 6);
  const a = -2 * (r1 + r2), b = 2 * r1 * r2;
  return {
    stem: `$x=${r1}$ 또는 $x=${r2}$를 근으로 가지는 이차방정식 $2x^{2}+ax+b=0$에 대하여 상수 $a$, $b$의 합 $a+b$의 값을 구하시오.`,
    choices: [], answer: String(a + b),
    solution: `$2(x-${r1})(x${fmtSign(-r2)})=2x^{2}${fmtSign(a)}x${fmtSign(b)}=0$이므로 $a+b=${a+b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_3_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 5), a = -randInt(1, 4);
  const c = r * r - 3 * a;
  return {
    stem: `이차방정식 $x^{2}-${2*r}x+3a+${c}=0$이 중근을 가질 때, 상수 $a$의 값과 중근의 합을 구하시오.`,
    choices: [], answer: String(a + r),
    solution: `$3a+${c}=${r*r}$에서 $a=${a}$, 중근 $x=${r}$이므로 합은 $${a+r}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_3_008":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = -randInt(2, 4), a = randInt(1, 5), b = -randInt(1, 4);
  const p = 7, c1 = -(2 * r * r + p * r + a);
  const c2 = -(r * r - b * r);
  return {
    stem: `두 이차방정식 $2x^{2}+${p}x${fmtSign(c1)}+a=0$, $x^{2}+bx${fmtSign(c2)}=0$의 공통인 해가 $x=${r}$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,
    choices: [], answer: String(a + b),
    solution: `$x=${r}$을 각각 대입하면 $a=${a}$, $b=${b}$이므로 $a+b=${a+b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_3_009":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(1, 4), q = randInt(2, 7);
  const c = 4 * (p * p - q);
  return {
    stem: `이차방정식 $4x^{2}-${8*p}x${fmtSign(c)}=0$을 $(x-p)^{2}=q$의 꼴로 나타낼 때, 상수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`,
    choices: [], answer: String(p + q),
    solution: `양변을 $4$로 나누어 정리하면 $(x-${p})^{2}=${q}$이므로 $p+q=${p+q}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_3_010":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(3, 6), q = pick([2, 3, 5, 7]);
  const c = p * p - 4 * q;
  const ans = p + q;
  const corr = `$${ans}$`;
  const dists = [`$${ans-4}$`, `$${ans-2}$`, `$${ans+2}$`, `$${ans+4}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}-${2*p}x${fmtSign(c)}=0$의 해가 $x=p\\pm2\\sqrt{q}$일 때, 유리수 $p$, $q$에 대하여 $p+q$의 값을 고르시오.`,
    choices, answer,
    solution: `근의 공식에서 $x=${p}\\pm2\\sqrt{${q}}$이므로 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_3_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const b = pick([3, 5, 7]), c = randInt(2, 5);
  const A = b * b + 8 * c;
  const corr = `$${A}$`;
  const dists = [`$${b*b-8*c}$`, `$${b*b}$`, `$${A-8}$`, `$${A-4}$`].filter(s => s !== corr);
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $2x^{2}-${b}x-${c}=0$의 근이 $x=\\dfrac{${b}\\pm\\sqrt{A}}{4}$일 때, 정수 $A$의 값을 고르시오.`,
    choices, answer,
    solution: `$A=${b*b}-4\\times 2\\times(-${c})=${A}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3h_u2_2_3_012":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const c = pick([2, 3, 5]);
  // 3x^2 - 2x - c = 0 -> x = (1 +- sqrt(1 + 3c))/3
  const rad = 1 + 3 * c;
  const corr = `$x=\\dfrac{1\\pm\\sqrt{${rad}}}{3}$`;
  const dists = [
    `$x=\\dfrac{-1\\pm\\sqrt{${rad}}}{3}$`,
    `$x=\\dfrac{-1\\pm\\sqrt{${rad+9}}}{6}$`,
    `$x=\\dfrac{1\\pm\\sqrt{${rad+9}}}{6}$`,
    `$x=\\dfrac{1\\pm\\sqrt{${rad}}}{6}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $0.2x^{2}-\\dfrac{2}{15}x-${frac(c, 15)}=0$의 해를 고르시오.`,
    choices, answer,
    solution: `양변에 $15$를 곱하면 $3x^{2}-2x-${c}=0$이므로 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3i_u3_1_1_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = -randInt(2, 4), r2 = -randInt(4, 6);
  const corr = `$${fmtPoly(1, -(r+r2), r*r2)}=0$`;
  const dists = [
    `$x^{2}-x-6=0$`,
    `$(x+3)(x-5)=4$`,
    `$(x+3)(2x-1)-3=0$`,
    `$(x+4)^{2}=4$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음 이차방정식 중에서 $x=${r}$을 해로 갖는 것을 고르시오.`,
    choices, answer,
    solution: `$(x${fmtSign(-r)})(x${fmtSign(-r2)})=0$이므로 $x=${r}$이 해이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3i_u3_1_1_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(3, 7), c1 = randInt(1, 5), q = randInt(2, 5), c2 = randInt(2, 7);
  return {
    stem: `이차방정식 $x^{2}-${p}x+${c1}=0$의 한 근이 $a$이고, 이차방정식 $x^{2}-${q}x-${c2}=0$의 한 근이 $b$일 때, $a^{2}-${p}a+b^{2}-${q}b$의 값을 구하시오.`,
    choices: [], answer: String(-c1 + c2),
    solution: `$a^{2}-${p}a=-${c1}$, $b^{2}-${q}b=${c2}$이므로 합은 $${-c1+c2}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3i_u3_1_1_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const m = randInt(3, 6), n = -randInt(3, 6);
  const c = m * n ? (4 - m * n) : 16;
  // (x+2)(x-2) = c - (m+n+...) -> x^2 + (-m-n)x + mn = 0 => rhs = (m+n)x + (4 - mn)
  const rx = m + n, rc = 4 - m * n;
  const ans = 2 * m + n;
  const corr = `$${ans}$`;
  const dists = [`$${ans-2}$`, `$${ans+2}$`, `$${ans+4}$`, `$${ans+6}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $(x+2)(x-2)=${fmtLin(rx, rc)}$의 두 근 중 큰 근을 $m$, 작은 근을 $n$이라고 할 때, $2m+n$의 값을 고르시오.`,
    choices, answer,
    solution: `$(x-${m})(x${fmtSign(-n)})=0$에서 $m=${m}$, $n=${n}$이므로 $2m+n=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3i_u3_1_1_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 5), r1 = r + 3;
  return {
    stem: `다음 두 이차방정식 $${fmtPoly(1, -(r+r1), r*r1)}=0$, $${fmtPoly(3, -(3*r-2), -2*r)}=0$의 공통인 해를 구하시오.`,
    choices: [], answer: String(r),
    solution: `$(x-${r})(x-${r1})=0$과 $(3x+2)(x-${r})=0$의 공통인 해는 $${r}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3i_u3_1_1_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(3, 6), a = randInt(4, 10);
  const c = p * p - 3 * a;
  const b = -p;
  return {
    stem: `이차방정식 $x^{2}+${2*p}x+3a=${-c}$이 $x=b$를 중근으로 가질 때, 상수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`,
    choices: [], answer: String(a - b),
    solution: `$a=${a}$, $b=-${p}$이므로 $a-b=${a-b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3i_u3_1_1_008":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), k = pick([3, 5, 7]);
  const q = 3 * k;
  const ans = p + q;
  const corr = `$${ans}$`;
  const dists = [`$${ans-3}$`, `$${ans-2}$`, `$${ans-1}$`, `$${ans+1}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `유리수 $p$, $q$에 대하여 이차방정식 $3(x-p)^{2}=q$의 해가 $x=${p}\\pm\\sqrt{${k}}$일 때, $p+q$의 값을 고르시오.`,
    choices, answer,
    solution: `$p=${p}$, $\\dfrac{q}{3}=${k}$에서 $q=${q}$이므로 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3i_u3_1_1_009":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), q = randInt(5, 11);
  // (x-p)^2 = q -> (x-(p-2))(x-(p+2)) = q - 4
  const rhs = q - 4;
  const ans = p + q;
  const corr = `$${ans}$`;
  const dists = [`$${ans-3}$`, `$${ans-2}$`, `$${ans-1}$`, `$${ans+1}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `상수 $p$, $q$에 대하여 이차방정식 $(x-${p-2})(x-${p+2})=${rhs}$를 $(x-p)^{2}=q$의 꼴로 나타낼 때, $p+q$의 값을 고르시오.`,
    choices, answer,
    solution: `$(x-${p})^{2}=${q}$이므로 $p=${p}$, $q=${q}$, $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3i_u3_1_1_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = 1, r2 = randInt(3, 7);
  const b = -(r1 + r2), c = r1 * r2;
  return {
    stem: `이차방정식 $\\dfrac{1}{5}x^{2}${b*0.2>=0?'+':''}${(b*0.2).toFixed(1)}x+${frac(c, 5)}=0$의 두 근의 차를 구하시오.`,
    choices: [], answer: String(r2 - r1),
    solution: `양변에 $5$를 곱하면 $x^{2}${fmtSign(b)}x+${c}=0$, $(x-1)(x-${r2})=0$이므로 두 근의 차는 $${r2-r1}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3i_u3_1_2_001":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(3, 6);
  const corr = `$${a}$`;
  const dists = [`$1$`, `$2$`, `$${a+1}$`, `$${a+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `등식 $(ax+2)(x-1)=${a}x^{2}+3$이 $x$에 대한 이차방정식이 되도록 할 때, 다음 중 상수 $a$의 값이 될 수 없는 것을 고르시오.`,
    choices, answer,
    solution: `좌변의 $x^{2}$ 계수는 $a$, 우변은 $${a}$이므로 $a\\neq ${a}$이어야 한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3i_u3_1_2_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(3, 6), c = randInt(2, 5);
  const a = p * p + c;
  const corr = `$${a}$`;
  const dists = [`$${a-4}$`, `$${a-2}$`, `$${a+2}$`, `$${a+4}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}-${2*p}x+a-${c}=0$이 중근을 가질 때, 상수 $a$의 값을 고르시오.`,
    choices, answer,
    solution: `$a-${c}=${p*p}$이므로 $a=${a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3i_u3_1_2_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(2, 4), p = randInt(2, 5), q = pick([3, 5, 7]);
  const corr = `$x=${p}\\pm\\sqrt{${q}}$`;
  const dists = [
    `$x=\\pm\\sqrt{${q}}$`,
    `$x=${p}\\pm\\sqrt{${q+2}}$`,
    `$x=-${p}\\pm\\sqrt{${q}}$`,
    `$x=-${p}\\pm\\sqrt{${q+2}}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $${k}(x-${p})^{2}=${k*q}$의 해를 고르시오.`,
    choices, answer,
    solution: `$(x-${p})^{2}=${q}$이므로 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3i_u3_1_2_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), q = pick([5, 6, 7, 10]);
  const a = q - p * p;
  const corr = `$${a}$`;
  const dists = [`$-${a}$`, `$${a-2}$`, `$${a+2}$`, `$${a+4}$`].filter(s => s !== corr);
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}+${2*p}x-a=0$을 완전제곱식을 이용하여 풀었더니 해가 $x=-${p}\\pm\\sqrt{${q}}$이었다. 이때 상수 $a$의 값을 고르시오.`,
    choices, answer,
    solution: `$(x+${p})^{2}=a+${p*p}=${q}$이므로 $a=${a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3i_u3_1_2_010":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const b = randInt(2, 4), c = b * b + randInt(1, 5);
  const corr = `$x^{2}-${b}x+${c}=0$`;
  const dists = [
    `$2x^{2}-x=0$`,
    `$x(x-4)=5$`,
    `$x^{2}-8x+16=0$`,
    `$3x^{2}+2x-1=0$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: "다음 이차방정식 중 근이 없는 것을 고르시오.",
    choices, answer,
    solution: `${corr}은 판별식 $(-${b})^{2}-4\\times 1\\times ${c}<0$이므로 근이 없다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3i_u3_1_2_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = randInt(2, 5), r2 = -randInt(1, 3);
  const a = -2 * (r1 + r2), b = 2 * r1 * r2;
  return {
    stem: `이차방정식 $2x^{2}+ax+b=0$의 두 근이 $${r1}$과 $${r2}$일 때, 상수 $a$, $b$에 대하여 $ab$의 값을 구하시오.`,
    choices: [], answer: String(a * b),
    solution: `$a=${a}$, $b=${b}$이므로 $ab=${a*b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3i_u3_1_2_015":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(16, 28);
  const prod = p * (p + 1), sum = 2 * p + 1;
  const corr = `$${sum}$`;
  const dists = [`$${sum-4}$`, `$${sum-2}$`, `$${sum+2}$`, `$${sum+4}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `책을 펼쳤더니 두 면의 쪽수의 곱이 $${prod}$이었다. 이때 두 면의 쪽수의 합을 고르시오.`,
    choices, answer,
    solution: `$x(x+1)=${prod}$에서 $x=${p}$이므로 두 쪽수의 합은 $${sum}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_1_001":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(2, 4);
  const corr = `$(${a}x-3)^{2}=${a*a}x^{2}+7$`;
  const dists = [
    `$x^{2}-${a}x=3$`,
    `$(x+2)(x-${a})=3x$`,
    `$x^{2}+${a}x-4=0$`,
    `$5x^{2}=20$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: "다음 등식 중에서 $x$에 대한 이차방정식이 아닌 것을 고르시오.",
    choices, answer,
    solution: `${corr}은 양변의 $${a*a}x^{2}$이 소거되어 일차방정식이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_1_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = pick([-2, -1, 1, 2]);
  const b = -(2 * r + 3), c = 3 * r;
  const corr = `$x=${r}$`;
  const dists = [-2, -1, 0, 1, 2].filter(v => v !== r).map(v => `$x=${v}$`);
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `$-2$, $-1$, $0$, $1$, $2$ 중에서 이차방정식 $${fmtPoly(2, b, c)}=0$의 해를 고르시오.`,
    choices, answer,
    solution: `$(2x-3)(${fmtLin(1, -r)})=0$이므로 주어진 수 중 해는 $x=${r}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_1_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(3, 6), c1 = randInt(3, 8), q = randInt(4, 8), c2 = randInt(3, 8);
  const ans = c1 + 2 * c2;
  const corr = `$${ans}$`;
  const dists = [`$${ans-4}$`, `$${ans-2}$`, `$${ans+2}$`, `$${ans+4}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `$m$은 이차방정식 $x^{2}-${p}x-${c1}=0$의 한 근이고, $n$은 이차방정식 $x^{2}-${q}x-${c2}=0$의 한 근일 때, $m^{2}-${p}m+2n^{2}-${2*q}n$의 값을 고르시오.`,
    choices, answer,
    solution: `$m^{2}-${p}m=${c1}$, $n^{2}-${q}n=${c2}$이므로 구하는 값은 $${c1}+2(${c2})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_1_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(1, 3), r2 = randInt(4, 7);
  // (x-r1)(x-r2) = x^2 - (r1+r2)x + r1*r2 = 0 -> (2x+1)(x-3) - (x^2 + (1+r1+r2-5)?):
  // Let's write (2x+1)(x-3) = x^2 + ax + b => x^2 - (5+a)x - (3+b) = 0
  const a = (r1 + r2) - 5, b = -(3 + r1 * r2);
  const corr = `$x=${r1}$ 또는 $x=${r2}$`;
  const dists = [
    `$x=${r1-1}$ 또는 $x=${r2-1}$`,
    `$x=${r1}$ 또는 $x=${r2-1}$`,
    `$x=${-r1}$ 또는 $x=${r2}$`,
    `$x=${r1-1}$ 또는 $x=${r2}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $(2x+1)(x-3)=${fmtPoly(1, a, b)}$의 해를 고르시오.`,
    choices, answer,
    solution: `정리하면 $(${fmtLin(1,-r1)})(${fmtLin(1,-r2)})=0$이므로 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_1_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = randInt(2, 5), r2 = randInt(1, 3);
  const c = 2 * r1 * r2;
  return {
    stem: `이차방정식 $2x^{2}+ax+${c}=0$의 한 근이 $${r1}$일 때, 다른 한 근을 구하시오. (단, $a$는 상수)`,
    choices: [], answer: String(r2),
    solution: `두 근의 곱이 $\\dfrac{${c}}{2}=${r1*r2}$이고 한 근이 $${r1}$이므로 다른 한 근은 $${r2}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_1_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 4);
  // 3x^2 - (3r + 4)x + 4r = (3x-4)(x-r) = 0 -> large = r (if r >= 2)
  // x^2 + kx - (k^2 - 1) = 0 at x=r => k^2 - r*k - (r^2 + 1)?
  // Actually for r=3: 9 + 3k - k^2 + 1 = 0 => k^2 - 3k - 10 = (k+2)(k-5) = 0 -> k=-2 or 5!
  const corr = `$k=-2$ 또는 $k=5$`;
  const dists = [
    `$k=-5$ 또는 $k=2$`,
    `$k=-2$ 또는 $k=-5$`,
    `$k=2$ 또는 $k=5$`,
    `$k=-3$ 또는 $k=4$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $3x^{2}-13x+12=0$의 두 근 중 큰 근이 이차방정식 $x^{2}+kx-(k^{2}-1)=0$의 한 근일 때, 상수 $k$의 값을 고르시오.`,
    choices, answer,
    solution: `큰 근은 $x=3$이므로 대입하면 $k^{2}-3k-10=0$, ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_1_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(3, 7);
  const corr = `$${r}$`;
  const dists = [`$-2$`, `$-\\dfrac{1}{2}$`, `$\\dfrac{1}{2}$`, `$2$`].filter(s => s !== corr);
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `다음 두 이차방정식을 동시에 만족시키는 $x$의 값을 고르시오.\n$${fmtPoly(1, -(r-2), -2*r)}=0$, $${fmtPoly(2, -(2*r+1), r)}=0$`,
    choices, answer,
    solution: `$(x+2)(x-${r})=0$과 $(2x-1)(x-${r})=0$의 공통인 해는 $${r}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_1_008":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = -randInt(2, 4);
  const a = randInt(1, 3);
  // x^2 - 2rx + 4a_const = 0 -> x^2 + 4(x-a) + c = 0 -> 4 - 4a + c = 4 -> c = 4a!
  const k = randInt(1, 3);
  const c = 4 * k - 4 * a; // Wait: if x^2 + 4(x-a) + c = 0, double root is b=-2, and -4a + c = 4 -> a = (c-4)/4
  // Let's fix b = -2, a = 1..4 -> -4a + c = 4 => c = 4a + 4
  const av = randInt(1, 4), bv = -2;
  return {
    stem: `이차방정식 $x^{2}+4(x-a)+${4*av+4}=0$이 $x=b$를 중근으로 가질 때, 상수 $a$, $b$에 대하여 $ab$의 값을 구하시오.`,
    choices: [], answer: String(av * bv),
    solution: `$-4a+${4*av+4}=4$에서 $a=${av}$이고 $(x+2)^{2}=0$에서 $b=-2$이므로 $ab=${av*bv}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_1_009":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), d = randInt(3, 7);
  // 4(x-p)^2 = a => diff = sqrt(a) = d => a = d^2!
  return {
    stem: `이차방정식 $4(x-${p})^{2}=a$의 두 근의 차가 $${d}$일 때, 상수 $a$의 값을 구하시오. (단, $a>0$)`,
    choices: [], answer: String(d * d),
    solution: `$2\\sqrt{\\dfrac{a}{4}}=\\sqrt{a}=${d}$이므로 $a=${d*d}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_1_010":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const rhs = pick([7, 11, 13]);
  // 2x^2 - 6x + b = 0 -> (x - 3/2)^2 = rhs/4 -> b = 2*(9/4 - rhs/4) = (9 - rhs)/2
  const a = `-\\dfrac{3}{2}`;
  const b = (9 - rhs) / 2;
  const ans = frac(-3 + 2 * b, 2);
  const corr = `$${ans}$`;
  const dists = [`$-3$`, `$-2$`, `$-\\dfrac{1}{2}$`, `$1$`].filter(s => s !== corr);
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $2x^{2}-6x+b=0$을 $(x+a)^{2}=\\dfrac{${rhs}}{4}$로 나타낼 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`,
    choices, answer,
    solution: `$a=-\\dfrac{3}{2}$, $\\dfrac{9}{4}-\\dfrac{b}{2}=\\dfrac{${rhs}}{4}$에서 $b=${b}$이므로 $a+b=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_1_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), q = pick([3, 5, 7]);
  const k = p * p - q;
  const corr = `$${k}$`;
  const dists = [`$${k-4}$`, `$${k-2}$`, `$${k+2}$`, `$${k+4}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}-${2*p}x+k=0$의 한 근이 $${p}+\\sqrt{${q}}$일 때, 상수 $k$의 값을 고르시오.`,
    choices, answer,
    solution: `$(x-${p})^{2}=${q}$에서 $k=${p*p}-${q}=${k}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_1_012":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(1, 3), c = randInt(2, 4);
  const rad = p * p + c;
  const corr = `$x=${p}\\pm\\sqrt{${rad}}$`;
  const dists = [
    `$x=${p}\\pm\\sqrt{${rad-1}}$`,
    `$x=${p+1}\\pm\\sqrt{${rad}}$`,
    `$x=-${p}\\pm\\sqrt{${rad}}$`,
    `$x=${p}\\pm\\sqrt{${rad+2}}$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $\\dfrac{1}{4}x^{2}-${frac(p, 2)}x=${frac(c, 4)}$의 해를 고르시오.`,
    choices, answer,
    solution: `양변에 $4$를 곱하면 $x^{2}-${2*p}x-${c}=0$이므로 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_1_013":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r1 = -randInt(3, 5), r2 = -randInt(2, 4);
  const b = r1 * r2; // seen by A
  const y1 = randInt(1, 3), y2 = randInt(2, 4);
  const a = -(y1 + y2); // seen by B
  return {
    stem: `지호와 수민이가 이차방정식 $x^{2}+ax+b=0$을 푸는데 지호는 $x$의 계수를 잘못 보고 풀어 두 근을 $${r1}$, $${r2}$로 구했고 수민이는 상수항을 잘못 보고 풀어 두 근을 $${y1}$, $${y2}$로 구했다. 이때 $b-a$의 값을 구하시오.`,
    choices: [], answer: String(b - a),
    solution: `$b=${b}$, $a=${a}$이므로 $b-a=${b-a}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_1_014":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const x = randInt(8, 13), d = randInt(3, 6);
  const diff = x * x - 4 * (x + d);
  const sum = 2 * x + d;
  const corr = `$${sum}$`;
  const dists = [`$${sum-4}$`, `$${sum-2}$`, `$${sum+2}$`, `$${sum+4}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `어떤 두 양수의 차는 $${d}$이고, 작은 수의 제곱은 큰 수의 $4$배보다 $${diff}$만큼 크다고 한다. 이때 두 수의 합을 고르시오.`,
    choices, answer,
    solution: `작은 수를 $x$라 하면 $x^{2}=4(x+${d})${fmtSign(diff)}$에서 $x=${x}$이므로 두 수의 합은 $${sum}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_1_015":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const n = randInt(8, 15);
  const games = (n * (n - 1)) / 2;
  const corr = `$${n}$팀`;
  const dists = [`$${n-3}$팀`, `$${n-2}$팀`, `$${n-1}$팀`, `$${n+1}$팀`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `리그전은 경기에 참가한 모든 팀이 서로 한 번씩 경기를 치르는 진행 방법이다. 축구 경기를 리그전으로 치렀더니 총 $${games}$경기가 치러졌다. 이때 참가한 팀은 모두 몇 팀인지 고르시오.`,
    choices, answer,
    solution: `$\\dfrac{x(x-1)}{2}=${games}$에서 $x(x-1)=${2*games}$이므로 $x=${n}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_1_020":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const t = randInt(1, 3), t2 = t + randInt(2, 4);
  const v = 5 * (t + t2);
  const h0 = 50 + randInt(1, 3) * 10;
  const target = h0 + 5 * t * t2;
  const corr = `$${t}$초`;
  const dists = [`$${t+1}$초`, `$${t+2}$초`, `$${t+3}$초`, `$${t+4}$초`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `지면으로부터 $${h0}\\,\\mathrm{m}$ 높이의 건물 옥상에서 초속 $${v}\\,\\mathrm{m}$로 쏘아 올린 폭죽의 $x$초 후 높이는 $${h0}+${v}x-5x^{2}\\,\\mathrm{m}$이다. 이 폭죽이 처음으로 지면으로부터 높이가 $${target}\\,\\mathrm{m}$인 지점에서 터지도록 하려면 쏘아 올린 지 몇 초 후에 터지도록 해야 하는지 고르시오.`,
    choices, answer,
    solution: `$${h0}+${v}x-5x^{2}=${target}$에서 $(x-${t})(x-${t2})=0$이므로 처음으로 도달하는 시간은 $${t}$초 후이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_2_001":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(2, 5);
  // (x-k)(x+k) = 2x^2 + 3x - (k^2 + 10) => x^2 + 3x - 10 = 0 -> a=1, b=3 -> a+b=4
  const b = randInt(2, 5);
  return {
    stem: `다음 이차방정식을 $ax^{2}+bx-10=0$ 꼴로 나타낼 때, $a+b$의 값을 구하시오.\n$(x-${k})(x+${k})=2x^{2}+${b}x-${k*k+10}$`,
    choices: [], answer: String(1 + b),
    solution: `정리하면 $x^{2}+${b}x-10=0$이므로 $a=1$, $b=${b}$, $a+b=${1+b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_2_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(2, 5);
  const corr = `$${k}$`;
  const dists = [`$-2$`, `$-1$`, `$0$`, `$${k+1}$`].filter(s => s !== corr);
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `$ax^{2}+6=(${k}x+1)(x-2)$가 $x$에 대한 이차방정식일 때, $a$의 값이 될 수 없는 것을 고르시오.`,
    choices, answer,
    solution: `우변의 $x^{2}$ 계수가 $${k}$이므로 $a\\neq ${k}$이어야 한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_2_003":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 5);
  const corr = `$3x^{2}-${3*r+1}x+${r}=0 [${r}]$`;
  const dists = [
    `$x^{2}-4x=0 [1]$`,
    `$x^{2}=9 [\\sqrt{2}]$`,
    `$x^{2}+1=0 [0]$`,
    `$2x^{2}-7x+3=0 [2]$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: "다음 중 [ ] 안의 수가 주어진 이차방정식의 해가 되는 것을 고르시오.",
    choices, answer,
    solution: `$(3x-1)(x-${r})=0$이므로 $x=${r}$이 해이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_2_004":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const r = randInt(2, 4), a = randInt(1, 4), b = randInt(1, 3);
  const c1 = -(r * r + a * r), c2 = -(b * r * r - 5 * r);
  return {
    stem: `두 이차방정식 $x^{2}+ax${fmtSign(c1)}=0$, $bx^{2}-5x${fmtSign(c2)}=0$의 공통인 근이 $x=${r}$일 때, $a+b$의 값을 구하시오.`,
    choices: [], answer: String(a + b),
    solution: `$x=${r}$을 각각 대입하면 $a=${a}$, $b=${b}$이므로 $a+b=${a+b}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_2_005":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = pick([4, 5]);
  // (a-3)x^2 + a^2 x + 9 = 0 at x=-1 -> a - 3 - a^2 + 9 = 0 -> a^2 - a - 6 = (a-3)(a+2) = 0? No!
  // Let's keep (a-3)x^2 + a^2 x + 9 = 0 -> if x=-1: a^2 - a - 6 = 0 => a=3 (not quadratic) or a=-2 -> -5x^2 + 4x + 9 = 0 -> (-5x+9)(x+1) = 0 -> r = 9/5 -> 5r = 9!
  return {
    stem: `이차방정식 $(a-3)x^{2}+a^{2}x+9=0$의 한 근이 $-1$일 때, 다른 한 근을 $r$라 하자. $5r$의 값을 구하시오. (단, $a$는 상수)`,
    choices: [], answer: "9",
    solution: `$x=-1$을 대입하면 $(a-3)(a+2)=0$이고 $a\\neq 3$이므로 $a=-2$이다.\n$-5x^{2}+4x+9=0$에서 $r=\\dfrac{9}{5}$이므로 $5r=9$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_2_006":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 5), k = pick([2, 3]);
  const m = k * p * p;
  const corr = `$${m}$`;
  const dists = [`$${m-4}$`, `$${m-2}$`, `$${m+2}$`, `$${m+4}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $${k}x^{2}-${2*k*p}x+m=0$이 중근을 가질 때, 상수 $m$의 값을 고르시오.`,
    choices, answer,
    solution: `$${k}(x-${p})^{2}=0$이 되어야 하므로 $m=${m}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_2_007":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const p = randInt(2, 6), d = randInt(3, 8);
  const sum = 2 * p;
  const corr = `$${sum}$`;
  const dists = [`$-${sum}$`, `$-${d}$`, `$0$`, `$${sum+2}$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $(x-${p})^{2}=${d*d}$의 두 근을 $a$, $b$라 할 때, $a+b$의 값을 고르시오.`,
    choices, answer,
    solution: `$x=${p}\\pm${d}$이므로 두 근의 합 $a+b=${sum}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_2_009":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const q = randInt(3, 8);
  // 3x^2 - 2q x + p = 0 -> x = (q +- sqrt(q^2 - 3p))/3. We want q^2 - 3p = 24 -> pick q=6 (36-24=12 -> p=4) or q=9 (81-24=57 -> p=19)
  const qv = pick([6, 9]);
  const pv = (qv * qv - 24) / 3;
  return {
    stem: `이차방정식 $3x^{2}-${2*qv}x+p=0$의 근이 $x=\\dfrac{q\\pm2\\sqrt{6}}{3}$일 때, 유리수 $p$, $q$에 대하여 $q-p$의 값을 구하시오.`,
    choices: [], answer: String(qv - pv),
    solution: `$q=${qv}$, $${qv*qv}-3p=24$에서 $p=${pv}$이므로 $q-p=${qv-pv}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_2_010":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const a = randInt(3, 6), b = -(a - 1); // x^2 + ax + b = (x + a - 1? no): pick a=3, b=-4 -> x^2 + 3x - 4 = (x+4)(x-1)
  const av = 3, bv = -4;
  const corr = `$x=-4$ 또는 $x=1$`;
  const dists = [
    `$x=-3$ 또는 $x=2$`,
    `$x=-2$ 또는 $x=3$`,
    `$x=-1$ 또는 $x=4$`,
    `$x=-5$ 또는 $x=2$`
  ];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $(x-2)(x+1)=-2x+10$의 두 근을 $a$, $b$라 할 때, $a>b$이다. 이차방정식 $x^{2}+ax+b=0$의 해를 고르시오.`,
    choices, answer,
    solution: `$a=3$, $b=-4$이므로 $x^{2}+3x-4=0$, $(x+4)(x-1)=0$에서 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_2_011":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const c = pick([1, 2, 3]);
  // 4x^2 + 5x - 10c/1? Let's keep 0.4x^2 + 0.5x - c = 0 -> 4x^2 + 5x - 10c = 0 -> x = (-5 +- sqrt(25 + 160c))/8
  const q = 25 + 160 * c;
  return {
    stem: `이차방정식 $0.4x^{2}+\\dfrac{1}{2}x-${c}=0$의 근이 $x=\\dfrac{p\\pm\\sqrt{q}}{8}$일 때, 정수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`,
    choices: [], answer: String(-5 + q),
    solution: `양변에 $10$을 곱하면 $4x^{2}+5x-${10*c}=0$, $x=\\dfrac{-5\\pm\\sqrt{${q}}}{8}$이므로 $p+q=${-5+q}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_2_012":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  // x^2 + (2k-3)x + k^2 = 0 -> D = -12k + 9 > 0 -> k < 3/4
  const corr = `$\\dfrac{1}{2}$`;
  const dists = [`$1$`, `$2$`, `$3$`, `$4$`];
  const { choices, answer } = makeChoices(corr, dists);
  return {
    stem: `이차방정식 $x^{2}+(2k-3)x+k^{2}=0$이 서로 다른 두 실근을 가질 때, 다음 중 상수 $k$의 값으로 가능한 것을 고르시오.`,
    choices, answer,
    solution: `$(2k-3)^{2}-4k^{2}=-12k+9>0$에서 $k<\\dfrac{3}{4}$이므로 가능한 것은 ${corr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_04_01_m3_f3j_u2_2_3_002":function() {
  const _l_res = (function() {
  const fmtPoly = (a, b, c, v='x') => {
  let s = '';
  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;
  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);
  return s || '0';
};
const fmtLin = (a, b, v='x') => {
  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);
  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);
  return s || '0';
};
const fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;
const sortNums = (arr) => arr.slice().sort((a, b) => a - b);
  const k = randInt(3, 7);
  // x^2 + (k+4)x - 5 = 4x - 4 => x^2 + kx - 1 = 0 -> a - 1/a = -k -> a^2 + 1/a^2 = k^2 + 2
  const ans = k * k + 2;
  return {
    stem: `이차방정식 $x^{2}+${k+4}x-5=4x-4$의 한 근을 $x=a$라고 할 때, $a^{2}+\\dfrac{1}{a^{2}}$의 값을 구하시오.`,
    choices: [], answer: String(ans),
    solution: `정리하면 $x^{2}+${k}x-1=0$에서 $a-\\dfrac{1}{a}=-${k}$이므로 $a^{2}+\\dfrac{1}{a^{2}}=${k}^{2}+2=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_91_04_01_m3_f3a_u2_2_1_002": 2, "f1_91_04_01_m3_f3a_u2_2_1_003": 2, "f1_91_04_01_m3_f3a_u2_2_1_004": 2, "f1_91_04_01_m3_f3a_u2_2_1_005": 2, "f1_91_04_01_m3_f3a_u2_2_1_006": 3, "f1_91_04_01_m3_f3a_u2_2_1_008": 3, "f1_91_04_01_m3_f3a_u2_2_1_011": 2, "f1_91_04_01_m3_f3a_u2_2_1_012": 3, "f1_91_04_01_m3_f3a_u2_2_1_013": 3, "f1_91_04_01_m3_f3a_u2_2_1_014": 4, "f1_91_04_01_m3_f3a_u2_2_1_016": 4, "f1_91_04_01_m3_f3a_u2_2_2_001": 2, "f1_91_04_01_m3_f3a_u2_2_2_002": 2, "f1_91_04_01_m3_f3a_u2_2_2_003": 2, "f1_91_04_01_m3_f3a_u2_2_2_004": 3, "f1_91_04_01_m3_f3a_u2_2_2_005": 3, "f1_91_04_01_m3_f3a_u2_2_2_006": 3, "f1_91_04_01_m3_f3a_u2_2_2_011": 3, "f1_91_04_01_m3_f3a_u2_2_2_012": 3, "f1_91_04_01_m3_f3a_u2_2_2_013": 2, "f1_91_04_01_m3_f3a_u2_2_2_014": 3, "f1_91_04_01_m3_f3a_u2_2_3_002": 2, "f1_91_04_01_m3_f3a_u2_2_3_003": 3, "f1_91_04_01_m3_f3a_u2_2_3_004": 3, "f1_91_04_01_m3_f3a_u2_2_3_006": 4, "f1_91_04_01_m3_f3a_u2_2_3_011": 3, "f1_91_04_01_m3_f3a_u2_2_3_012": 4, "f1_91_04_01_m3_f3a_u2_2_3_013": 3, "f1_91_04_01_m3_f3a_u2_2_3_014": 4, "f1_91_04_01_m3_f3a_u2_2_3_015": 4, "f1_91_04_01_m3_f3b_u2_2_1_001": 2, "f1_91_04_01_m3_f3b_u2_2_1_002": 2, "f1_91_04_01_m3_f3b_u2_2_1_003": 3, "f1_91_04_01_m3_f3b_u2_2_1_004": 3, "f1_91_04_01_m3_f3b_u2_2_1_005": 3, "f1_91_04_01_m3_f3b_u2_2_1_007": 4, "f1_91_04_01_m3_f3b_u2_2_1_008": 3, "f1_91_04_01_m3_f3b_u2_2_1_010": 3, "f1_91_04_01_m3_f3b_u2_2_1_011": 3, "f1_91_04_01_m3_f3b_u2_2_1_012": 3, "f1_91_04_01_m3_f3b_u2_2_1_013": 4, "f1_91_04_01_m3_f3b_u2_2_1_017": 4, "f1_91_04_01_m3_f3b_u2_2_2_001": 2, "f1_91_04_01_m3_f3b_u2_2_2_002": 2, "f1_91_04_01_m3_f3b_u2_2_2_003": 3, "f1_91_04_01_m3_f3b_u2_2_2_005": 3, "f1_91_04_01_m3_f3b_u2_2_2_006": 3, "f1_91_04_01_m3_f3b_u2_2_2_007": 4, "f1_91_04_01_m3_f3b_u2_2_2_008": 3, "f1_91_04_01_m3_f3b_u2_2_2_009": 3, "f1_91_04_01_m3_f3b_u2_2_2_010": 4, "f1_91_04_01_m3_f3b_u2_2_2_011": 3, "f1_91_04_01_m3_f3b_u2_2_2_012": 4, "f1_91_04_01_m3_f3b_u2_2_2_013": 4, "f1_91_04_01_m3_f3b_u2_2_2_018": 4, "f1_91_04_01_m3_f3b_u2_2_3_001": 3, "f1_91_04_01_m3_f3b_u2_2_3_002": 2, "f1_91_04_01_m3_f3b_u2_2_3_003": 3, "f1_91_04_01_m3_f3b_u2_2_3_004": 4, "f1_91_04_01_m3_f3b_u2_2_3_005": 3, "f1_91_04_01_m3_f3b_u2_2_3_006": 4, "f1_91_04_01_m3_f3b_u2_2_3_007": 4, "f1_91_04_01_m3_f3b_u2_2_3_008": 3, "f1_91_04_01_m3_f3b_u2_2_3_009": 3, "f1_91_04_01_m3_f3b_u2_2_3_010": 4, "f1_91_04_01_m3_f3b_u2_2_3_011": 4, "f1_91_04_01_m3_f3b_u2_2_3_012": 3, "f1_91_04_01_m3_f3c_u3_1_1_001": 3, "f1_91_04_01_m3_f3c_u3_1_1_002": 2, "f1_91_04_01_m3_f3c_u3_1_1_003": 2, "f1_91_04_01_m3_f3c_u3_1_1_004": 3, "f1_91_04_01_m3_f3c_u3_1_1_005": 3, "f1_91_04_01_m3_f3c_u3_1_1_006": 4, "f1_91_04_01_m3_f3c_u3_1_1_007": 4, "f1_91_04_01_m3_f3c_u3_1_1_008": 4, "f1_91_04_01_m3_f3c_u3_1_1_009": 3, "f1_91_04_01_m3_f3c_u3_1_1_010": 3, "f1_91_04_01_m3_f3c_u3_1_1_011": 4, "f1_91_04_01_m3_f3c_u3_1_1_012": 4, "f1_91_04_01_m3_f3c_u3_1_1_013": 3, "f1_91_04_01_m3_f3c_u3_1_1_014": 3, "f1_91_04_01_m3_f3c_u3_1_1_015": 4, "f1_91_04_01_m3_f3c_u3_1_2_001": 3, "f1_91_04_01_m3_f3c_u3_1_2_002": 3, "f1_91_04_01_m3_f3c_u3_1_2_003": 2, "f1_91_04_01_m3_f3c_u3_1_2_004": 3, "f1_91_04_01_m3_f3c_u3_1_2_005": 3, "f1_91_04_01_m3_f3c_u3_1_2_006": 4, "f1_91_04_01_m3_f3c_u3_1_2_007": 3, "f1_91_04_01_m3_f3c_u3_1_2_008": 4, "f1_91_04_01_m3_f3c_u3_1_2_009": 4, "f1_91_04_01_m3_f3c_u3_1_2_010": 3, "f1_91_04_01_m3_f3c_u3_1_2_011": 3, "f1_91_04_01_m3_f3c_u3_1_2_012": 4, "f1_91_04_01_m3_f3c_u3_1_2_013": 4, "f1_91_04_01_m3_f3c_u3_1_2_014": 3, "f1_91_04_01_m3_f3c_u3_1_2_015": 4, "f1_91_04_01_m3_f3c_u3_1_2_017": 4, "f1_91_04_01_m3_f3c_u3_1_2_018": 4, "f1_91_04_01_m3_f3c_u3_1_3_001": 3, "f1_91_04_01_m3_f3c_u3_1_3_002": 3, "f1_91_04_01_m3_f3c_u3_1_3_003": 2, "f1_91_04_01_m3_f3c_u3_1_3_005": 4, "f1_91_04_01_m3_f3c_u3_1_3_006": 4, "f1_91_04_01_m3_f3c_u3_1_3_007": 3, "f1_91_04_01_m3_f3c_u3_1_3_008": 4, "f1_91_04_01_m3_f3c_u3_1_3_009": 3, "f1_91_04_01_m3_f3c_u3_1_3_010": 3, "f1_91_04_01_m3_f3c_u3_1_3_011": 4, "f1_91_04_01_m3_f3c_u3_1_3_012": 4, "f1_91_04_01_m3_f3c_u3_1_3_014": 3, "f1_91_04_01_m3_f3c_u3_1_3_015": 4, "f1_91_04_01_m3_f3d_u2_2_1_002": 2, "f1_91_04_01_m3_f3d_u2_2_1_003": 2, "f1_91_04_01_m3_f3d_u2_2_1_004": 2, "f1_91_04_01_m3_f3d_u2_2_1_005": 2, "f1_91_04_01_m3_f3d_u2_2_1_006": 3, "f1_91_04_01_m3_f3d_u2_2_1_007": 2, "f1_91_04_01_m3_f3d_u2_2_1_008": 3, "f1_91_04_01_m3_f3d_u2_2_1_009": 2, "f1_91_04_01_m3_f3d_u2_2_1_010": 3, "f1_91_04_01_m3_f3d_u2_2_1_012": 3, "f1_91_04_01_m3_f3d_u2_2_1_013": 4, "f1_91_04_01_m3_f3d_u2_2_1_014": 4, "f1_91_04_01_m3_f3d_u2_2_2_001": 2, "f1_91_04_01_m3_f3d_u2_2_2_002": 2, "f1_91_04_01_m3_f3d_u2_2_2_003": 2, "f1_91_04_01_m3_f3d_u2_2_2_004": 3, "f1_91_04_01_m3_f3d_u2_2_2_005": 3, "f1_91_04_01_m3_f3d_u2_2_2_006": 3, "f1_91_04_01_m3_f3d_u2_2_2_007": 3, "f1_91_04_01_m3_f3d_u2_2_2_008": 3, "f1_91_04_01_m3_f3d_u2_2_2_009": 3, "f1_91_04_01_m3_f3d_u2_2_2_010": 3, "f1_91_04_01_m3_f3d_u2_2_2_011": 4, "f1_91_04_01_m3_f3d_u2_2_2_013": 3, "f1_91_04_01_m3_f3d_u2_2_2_014": 4, "f1_91_04_01_m3_f3d_u2_2_3_001": 3, "f1_91_04_01_m3_f3d_u2_2_3_002": 3, "f1_91_04_01_m3_f3d_u2_2_3_003": 2, "f1_91_04_01_m3_f3d_u2_2_3_004": 4, "f1_91_04_01_m3_f3d_u2_2_3_005": 3, "f1_91_04_01_m3_f3d_u2_2_3_006": 3, "f1_91_04_01_m3_f3d_u2_2_3_007": 3, "f1_91_04_01_m3_f3d_u2_2_3_008": 3, "f1_91_04_01_m3_f3d_u2_2_3_009": 3, "f1_91_04_01_m3_f3d_u2_2_3_010": 4, "f1_91_04_01_m3_f3d_u2_2_3_011": 4, "f1_91_04_01_m3_f3d_u2_2_3_013": 4, "f1_91_04_01_m3_f3d_u2_2_3_014": 3, "f1_91_04_01_m3_f3d_u2_2_3_019": 4, "f1_91_04_01_m3_f3e_u2_2_1_001": 2, "f1_91_04_01_m3_f3e_u2_2_1_002": 3, "f1_91_04_01_m3_f3e_u2_2_1_003": 2, "f1_91_04_01_m3_f3e_u2_2_1_004": 2, "f1_91_04_01_m3_f3e_u2_2_1_005": 3, "f1_91_04_01_m3_f3e_u2_2_1_006": 3, "f1_91_04_01_m3_f3e_u2_2_1_007": 3, "f1_91_04_01_m3_f3e_u2_2_1_008": 3, "f1_91_04_01_m3_f3e_u2_2_1_009": 4, "f1_91_04_01_m3_f3e_u2_2_1_010": 3, "f1_91_04_01_m3_f3e_u2_2_1_011": 3, "f1_91_04_01_m3_f3e_u2_2_1_012": 3, "f1_91_04_01_m3_f3e_u2_2_1_014": 4, "f1_91_04_01_m3_f3e_u2_2_1_017": 4, "f1_91_04_01_m3_f3e_u2_2_2_001": 3, "f1_91_04_01_m3_f3e_u2_2_2_002": 2, "f1_91_04_01_m3_f3e_u2_2_2_003": 2, "f1_91_04_01_m3_f3e_u2_2_2_004": 2, "f1_91_04_01_m3_f3e_u2_2_2_005": 2, "f1_91_04_01_m3_f3e_u2_2_2_006": 3, "f1_91_04_01_m3_f3e_u2_2_2_007": 3, "f1_91_04_01_m3_f3e_u2_2_2_008": 4, "f1_91_04_01_m3_f3e_u2_2_2_009": 3, "f1_91_04_01_m3_f3e_u2_2_2_010": 3, "f1_91_04_01_m3_f3e_u2_2_2_011": 3, "f1_91_04_01_m3_f3e_u2_2_2_012": 4, "f1_91_04_01_m3_f3e_u2_2_2_015": 4, "f1_91_04_01_m3_f3e_u2_2_3_002": 2, "f1_91_04_01_m3_f3e_u2_2_3_003": 3, "f1_91_04_01_m3_f3e_u2_2_3_004": 3, "f1_91_04_01_m3_f3e_u2_2_3_005": 3, "f1_91_04_01_m3_f3e_u2_2_3_006": 4, "f1_91_04_01_m3_f3e_u2_2_3_007": 3, "f1_91_04_01_m3_f3e_u2_2_3_008": 3, "f1_91_04_01_m3_f3e_u2_2_3_009": 4, "f1_91_04_01_m3_f3e_u2_2_3_010": 3, "f1_91_04_01_m3_f3e_u2_2_3_011": 4, "f1_91_04_01_m3_f3e_u2_2_3_012": 4, "f1_91_04_01_m3_f3e_u2_2_3_016": 4, "f1_91_04_01_m3_f3e_u2_2_3_020": 3, "f1_91_04_01_m3_f3f_u2_2_1_002": 3, "f1_91_04_01_m3_f3f_u2_2_1_003": 4, "f1_91_04_01_m3_f3f_u2_2_1_004": 4, "f1_91_04_01_m3_f3f_u2_2_1_005": 4, "f1_91_04_01_m3_f3f_u2_2_1_006": 3, "f1_91_04_01_m3_f3f_u2_2_1_007": 4, "f1_91_04_01_m3_f3f_u2_2_1_008": 3, "f1_91_04_01_m3_f3f_u2_2_1_009": 4, "f1_91_04_01_m3_f3f_u2_2_1_010": 4, "f1_91_04_01_m3_f3f_u2_2_1_012": 3, "f1_91_04_01_m3_f3f_u2_2_1_014": 3, "f1_91_04_01_m3_f3f_u2_2_2_002": 4, "f1_91_04_01_m3_f3f_u2_2_2_003": 3, "f1_91_04_01_m3_f3f_u2_2_2_004": 3, "f1_91_04_01_m3_f3f_u2_2_2_005": 4, "f1_91_04_01_m3_f3f_u2_2_2_007": 4, "f1_91_04_01_m3_f3f_u2_2_2_008": 4, "f1_91_04_01_m3_f3f_u2_2_2_009": 3, "f1_91_04_01_m3_f3f_u2_2_2_010": 4, "f1_91_04_01_m3_f3f_u2_2_2_011": 4, "f1_91_04_01_m3_f3f_u2_2_2_012": 3, "f1_91_04_01_m3_f3f_u2_2_3_003": 4, "f1_91_04_01_m3_f3f_u2_2_3_005": 4, "f1_91_04_01_m3_f3f_u2_2_3_006": 4, "f1_91_04_01_m3_f3f_u2_2_3_009": 4, "f1_91_04_01_m3_f3f_u2_2_3_012": 4, "f1_91_04_01_m3_f3f_u2_2_3_018": 4, "f1_91_04_01_m3_f3g_u3_1_1_001": 3, "f1_91_04_01_m3_f3g_u3_1_1_002": 2, "f1_91_04_01_m3_f3g_u3_1_1_003": 3, "f1_91_04_01_m3_f3g_u3_1_1_004": 2, "f1_91_04_01_m3_f3g_u3_1_1_005": 4, "f1_91_04_01_m3_f3g_u3_1_1_006": 4, "f1_91_04_01_m3_f3g_u3_1_1_007": 3, "f1_91_04_01_m3_f3g_u3_1_1_008": 4, "f1_91_04_01_m3_f3g_u3_1_1_009": 3, "f1_91_04_01_m3_f3g_u3_1_1_010": 3, "f1_91_04_01_m3_f3g_u3_1_1_011": 3, "f1_91_04_01_m3_f3g_u3_1_1_012": 4, "f1_91_04_01_m3_f3g_u3_1_1_013": 4, "f1_91_04_01_m3_f3g_u3_1_1_014": 3, "f1_91_04_01_m3_f3g_u3_1_1_015": 3, "f1_91_04_01_m3_f3g_u3_1_2_001": 3, "f1_91_04_01_m3_f3g_u3_1_2_002": 2, "f1_91_04_01_m3_f3g_u3_1_2_003": 3, "f1_91_04_01_m3_f3g_u3_1_2_004": 4, "f1_91_04_01_m3_f3g_u3_1_2_005": 4, "f1_91_04_01_m3_f3g_u3_1_2_006": 4, "f1_91_04_01_m3_f3g_u3_1_2_007": 4, "f1_91_04_01_m3_f3g_u3_1_2_008": 3, "f1_91_04_01_m3_f3g_u3_1_2_009": 4, "f1_91_04_01_m3_f3g_u3_1_2_014": 4, "f1_91_04_01_m3_f3g_u3_1_2_016": 4, "f1_91_04_01_m3_f3g_u3_1_3_001": 4, "f1_91_04_01_m3_f3g_u3_1_3_003": 4, "f1_91_04_01_m3_f3g_u3_1_3_005": 4, "f1_91_04_01_m3_f3g_u3_1_3_007": 4, "f1_91_04_01_m3_f3h_u2_2_1_001": 3, "f1_91_04_01_m3_f3h_u2_2_1_002": 2, "f1_91_04_01_m3_f3h_u2_2_1_003": 3, "f1_91_04_01_m3_f3h_u2_2_1_004": 3, "f1_91_04_01_m3_f3h_u2_2_1_005": 3, "f1_91_04_01_m3_f3h_u2_2_1_006": 4, "f1_91_04_01_m3_f3h_u2_2_1_007": 3, "f1_91_04_01_m3_f3h_u2_2_1_008": 4, "f1_91_04_01_m3_f3h_u2_2_1_009": 3, "f1_91_04_01_m3_f3h_u2_2_1_010": 3, "f1_91_04_01_m3_f3h_u2_2_1_011": 4, "f1_91_04_01_m3_f3h_u2_2_1_012": 4, "f1_91_04_01_m3_f3h_u2_2_1_013": 4, "f1_91_04_01_m3_f3h_u2_2_2_001": 3, "f1_91_04_01_m3_f3h_u2_2_2_002": 2, "f1_91_04_01_m3_f3h_u2_2_2_003": 4, "f1_91_04_01_m3_f3h_u2_2_2_004": 3, "f1_91_04_01_m3_f3h_u2_2_2_005": 3, "f1_91_04_01_m3_f3h_u2_2_2_006": 4, "f1_91_04_01_m3_f3h_u2_2_2_007": 3, "f1_91_04_01_m3_f3h_u2_2_2_008": 3, "f1_91_04_01_m3_f3h_u2_2_2_009": 3, "f1_91_04_01_m3_f3h_u2_2_2_010": 4, "f1_91_04_01_m3_f3h_u2_2_2_011": 4, "f1_91_04_01_m3_f3h_u2_2_2_012": 4, "f1_91_04_01_m3_f3h_u2_2_2_013": 4, "f1_91_04_01_m3_f3h_u2_2_3_001": 3, "f1_91_04_01_m3_f3h_u2_2_3_002": 3, "f1_91_04_01_m3_f3h_u2_2_3_003": 4, "f1_91_04_01_m3_f3h_u2_2_3_004": 3, "f1_91_04_01_m3_f3h_u2_2_3_005": 4, "f1_91_04_01_m3_f3h_u2_2_3_007": 4, "f1_91_04_01_m3_f3h_u2_2_3_008": 4, "f1_91_04_01_m3_f3h_u2_2_3_009": 4, "f1_91_04_01_m3_f3h_u2_2_3_010": 4, "f1_91_04_01_m3_f3h_u2_2_3_011": 3, "f1_91_04_01_m3_f3h_u2_2_3_012": 4, "f1_91_04_01_m3_f3i_u3_1_1_002": 3, "f1_91_04_01_m3_f3i_u3_1_1_003": 4, "f1_91_04_01_m3_f3i_u3_1_1_004": 3, "f1_91_04_01_m3_f3i_u3_1_1_006": 4, "f1_91_04_01_m3_f3i_u3_1_1_007": 4, "f1_91_04_01_m3_f3i_u3_1_1_008": 4, "f1_91_04_01_m3_f3i_u3_1_1_009": 4, "f1_91_04_01_m3_f3i_u3_1_1_011": 4, "f1_91_04_01_m3_f3i_u3_1_2_001": 3, "f1_91_04_01_m3_f3i_u3_1_2_005": 3, "f1_91_04_01_m3_f3i_u3_1_2_006": 3, "f1_91_04_01_m3_f3i_u3_1_2_007": 4, "f1_91_04_01_m3_f3i_u3_1_2_010": 4, "f1_91_04_01_m3_f3i_u3_1_2_011": 4, "f1_91_04_01_m3_f3i_u3_1_2_015": 4, "f1_91_04_01_m3_f3j_u2_2_1_001": 2, "f1_91_04_01_m3_f3j_u2_2_1_002": 2, "f1_91_04_01_m3_f3j_u2_2_1_003": 3, "f1_91_04_01_m3_f3j_u2_2_1_004": 3, "f1_91_04_01_m3_f3j_u2_2_1_005": 3, "f1_91_04_01_m3_f3j_u2_2_1_006": 4, "f1_91_04_01_m3_f3j_u2_2_1_007": 3, "f1_91_04_01_m3_f3j_u2_2_1_008": 4, "f1_91_04_01_m3_f3j_u2_2_1_009": 3, "f1_91_04_01_m3_f3j_u2_2_1_010": 4, "f1_91_04_01_m3_f3j_u2_2_1_011": 3, "f1_91_04_01_m3_f3j_u2_2_1_012": 3, "f1_91_04_01_m3_f3j_u2_2_1_013": 4, "f1_91_04_01_m3_f3j_u2_2_1_014": 4, "f1_91_04_01_m3_f3j_u2_2_1_015": 3, "f1_91_04_01_m3_f3j_u2_2_1_020": 4, "f1_91_04_01_m3_f3j_u2_2_2_001": 2, "f1_91_04_01_m3_f3j_u2_2_2_002": 3, "f1_91_04_01_m3_f3j_u2_2_2_003": 2, "f1_91_04_01_m3_f3j_u2_2_2_004": 3, "f1_91_04_01_m3_f3j_u2_2_2_005": 4, "f1_91_04_01_m3_f3j_u2_2_2_006": 2, "f1_91_04_01_m3_f3j_u2_2_2_007": 2, "f1_91_04_01_m3_f3j_u2_2_2_009": 4, "f1_91_04_01_m3_f3j_u2_2_2_010": 4, "f1_91_04_01_m3_f3j_u2_2_2_011": 4, "f1_91_04_01_m3_f3j_u2_2_2_012": 4, "f1_91_04_01_m3_f3j_u2_2_3_002": 4};
const __F1_NAMES={"f1_91_04_01_m3_f3a_u2_2_1_002": "추가 변형 f1_91_04_01_m3_f3a_u2_2_1_002", "f1_91_04_01_m3_f3a_u2_2_1_003": "추가 변형 f1_91_04_01_m3_f3a_u2_2_1_003", "f1_91_04_01_m3_f3a_u2_2_1_004": "추가 변형 f1_91_04_01_m3_f3a_u2_2_1_004", "f1_91_04_01_m3_f3a_u2_2_1_005": "추가 변형 f1_91_04_01_m3_f3a_u2_2_1_005", "f1_91_04_01_m3_f3a_u2_2_1_006": "추가 변형 f1_91_04_01_m3_f3a_u2_2_1_006", "f1_91_04_01_m3_f3a_u2_2_1_008": "추가 변형 f1_91_04_01_m3_f3a_u2_2_1_008", "f1_91_04_01_m3_f3a_u2_2_1_011": "추가 변형 f1_91_04_01_m3_f3a_u2_2_1_011", "f1_91_04_01_m3_f3a_u2_2_1_012": "추가 변형 f1_91_04_01_m3_f3a_u2_2_1_012", "f1_91_04_01_m3_f3a_u2_2_1_013": "추가 변형 f1_91_04_01_m3_f3a_u2_2_1_013", "f1_91_04_01_m3_f3a_u2_2_1_014": "추가 변형 f1_91_04_01_m3_f3a_u2_2_1_014", "f1_91_04_01_m3_f3a_u2_2_1_016": "추가 변형 f1_91_04_01_m3_f3a_u2_2_1_016", "f1_91_04_01_m3_f3a_u2_2_2_001": "추가 변형 f1_91_04_01_m3_f3a_u2_2_2_001", "f1_91_04_01_m3_f3a_u2_2_2_002": "추가 변형 f1_91_04_01_m3_f3a_u2_2_2_002", "f1_91_04_01_m3_f3a_u2_2_2_003": "추가 변형 f1_91_04_01_m3_f3a_u2_2_2_003", "f1_91_04_01_m3_f3a_u2_2_2_004": "추가 변형 f1_91_04_01_m3_f3a_u2_2_2_004", "f1_91_04_01_m3_f3a_u2_2_2_005": "추가 변형 f1_91_04_01_m3_f3a_u2_2_2_005", "f1_91_04_01_m3_f3a_u2_2_2_006": "추가 변형 f1_91_04_01_m3_f3a_u2_2_2_006", "f1_91_04_01_m3_f3a_u2_2_2_011": "추가 변형 f1_91_04_01_m3_f3a_u2_2_2_011", "f1_91_04_01_m3_f3a_u2_2_2_012": "추가 변형 f1_91_04_01_m3_f3a_u2_2_2_012", "f1_91_04_01_m3_f3a_u2_2_2_013": "추가 변형 f1_91_04_01_m3_f3a_u2_2_2_013", "f1_91_04_01_m3_f3a_u2_2_2_014": "추가 변형 f1_91_04_01_m3_f3a_u2_2_2_014", "f1_91_04_01_m3_f3a_u2_2_3_002": "추가 변형 f1_91_04_01_m3_f3a_u2_2_3_002", "f1_91_04_01_m3_f3a_u2_2_3_003": "추가 변형 f1_91_04_01_m3_f3a_u2_2_3_003", "f1_91_04_01_m3_f3a_u2_2_3_004": "추가 변형 f1_91_04_01_m3_f3a_u2_2_3_004", "f1_91_04_01_m3_f3a_u2_2_3_006": "추가 변형 f1_91_04_01_m3_f3a_u2_2_3_006", "f1_91_04_01_m3_f3a_u2_2_3_011": "추가 변형 f1_91_04_01_m3_f3a_u2_2_3_011", "f1_91_04_01_m3_f3a_u2_2_3_012": "추가 변형 f1_91_04_01_m3_f3a_u2_2_3_012", "f1_91_04_01_m3_f3a_u2_2_3_013": "추가 변형 f1_91_04_01_m3_f3a_u2_2_3_013", "f1_91_04_01_m3_f3a_u2_2_3_014": "추가 변형 f1_91_04_01_m3_f3a_u2_2_3_014", "f1_91_04_01_m3_f3a_u2_2_3_015": "추가 변형 f1_91_04_01_m3_f3a_u2_2_3_015", "f1_91_04_01_m3_f3b_u2_2_1_001": "추가 변형 f1_91_04_01_m3_f3b_u2_2_1_001", "f1_91_04_01_m3_f3b_u2_2_1_002": "추가 변형 f1_91_04_01_m3_f3b_u2_2_1_002", "f1_91_04_01_m3_f3b_u2_2_1_003": "추가 변형 f1_91_04_01_m3_f3b_u2_2_1_003", "f1_91_04_01_m3_f3b_u2_2_1_004": "추가 변형 f1_91_04_01_m3_f3b_u2_2_1_004", "f1_91_04_01_m3_f3b_u2_2_1_005": "추가 변형 f1_91_04_01_m3_f3b_u2_2_1_005", "f1_91_04_01_m3_f3b_u2_2_1_007": "추가 변형 f1_91_04_01_m3_f3b_u2_2_1_007", "f1_91_04_01_m3_f3b_u2_2_1_008": "추가 변형 f1_91_04_01_m3_f3b_u2_2_1_008", "f1_91_04_01_m3_f3b_u2_2_1_010": "추가 변형 f1_91_04_01_m3_f3b_u2_2_1_010", "f1_91_04_01_m3_f3b_u2_2_1_011": "추가 변형 f1_91_04_01_m3_f3b_u2_2_1_011", "f1_91_04_01_m3_f3b_u2_2_1_012": "추가 변형 f1_91_04_01_m3_f3b_u2_2_1_012", "f1_91_04_01_m3_f3b_u2_2_1_013": "추가 변형 f1_91_04_01_m3_f3b_u2_2_1_013", "f1_91_04_01_m3_f3b_u2_2_1_017": "추가 변형 f1_91_04_01_m3_f3b_u2_2_1_017", "f1_91_04_01_m3_f3b_u2_2_2_001": "추가 변형 f1_91_04_01_m3_f3b_u2_2_2_001", "f1_91_04_01_m3_f3b_u2_2_2_002": "추가 변형 f1_91_04_01_m3_f3b_u2_2_2_002", "f1_91_04_01_m3_f3b_u2_2_2_003": "추가 변형 f1_91_04_01_m3_f3b_u2_2_2_003", "f1_91_04_01_m3_f3b_u2_2_2_005": "추가 변형 f1_91_04_01_m3_f3b_u2_2_2_005", "f1_91_04_01_m3_f3b_u2_2_2_006": "추가 변형 f1_91_04_01_m3_f3b_u2_2_2_006", "f1_91_04_01_m3_f3b_u2_2_2_007": "추가 변형 f1_91_04_01_m3_f3b_u2_2_2_007", "f1_91_04_01_m3_f3b_u2_2_2_008": "추가 변형 f1_91_04_01_m3_f3b_u2_2_2_008", "f1_91_04_01_m3_f3b_u2_2_2_009": "추가 변형 f1_91_04_01_m3_f3b_u2_2_2_009", "f1_91_04_01_m3_f3b_u2_2_2_010": "추가 변형 f1_91_04_01_m3_f3b_u2_2_2_010", "f1_91_04_01_m3_f3b_u2_2_2_011": "추가 변형 f1_91_04_01_m3_f3b_u2_2_2_011", "f1_91_04_01_m3_f3b_u2_2_2_012": "추가 변형 f1_91_04_01_m3_f3b_u2_2_2_012", "f1_91_04_01_m3_f3b_u2_2_2_013": "추가 변형 f1_91_04_01_m3_f3b_u2_2_2_013", "f1_91_04_01_m3_f3b_u2_2_2_018": "추가 변형 f1_91_04_01_m3_f3b_u2_2_2_018", "f1_91_04_01_m3_f3b_u2_2_3_001": "추가 변형 f1_91_04_01_m3_f3b_u2_2_3_001", "f1_91_04_01_m3_f3b_u2_2_3_002": "추가 변형 f1_91_04_01_m3_f3b_u2_2_3_002", "f1_91_04_01_m3_f3b_u2_2_3_003": "추가 변형 f1_91_04_01_m3_f3b_u2_2_3_003", "f1_91_04_01_m3_f3b_u2_2_3_004": "추가 변형 f1_91_04_01_m3_f3b_u2_2_3_004", "f1_91_04_01_m3_f3b_u2_2_3_005": "추가 변형 f1_91_04_01_m3_f3b_u2_2_3_005", "f1_91_04_01_m3_f3b_u2_2_3_006": "추가 변형 f1_91_04_01_m3_f3b_u2_2_3_006", "f1_91_04_01_m3_f3b_u2_2_3_007": "추가 변형 f1_91_04_01_m3_f3b_u2_2_3_007", "f1_91_04_01_m3_f3b_u2_2_3_008": "추가 변형 f1_91_04_01_m3_f3b_u2_2_3_008", "f1_91_04_01_m3_f3b_u2_2_3_009": "추가 변형 f1_91_04_01_m3_f3b_u2_2_3_009", "f1_91_04_01_m3_f3b_u2_2_3_010": "추가 변형 f1_91_04_01_m3_f3b_u2_2_3_010", "f1_91_04_01_m3_f3b_u2_2_3_011": "추가 변형 f1_91_04_01_m3_f3b_u2_2_3_011", "f1_91_04_01_m3_f3b_u2_2_3_012": "추가 변형 f1_91_04_01_m3_f3b_u2_2_3_012", "f1_91_04_01_m3_f3c_u3_1_1_001": "추가 변형 f1_91_04_01_m3_f3c_u3_1_1_001", "f1_91_04_01_m3_f3c_u3_1_1_002": "추가 변형 f1_91_04_01_m3_f3c_u3_1_1_002", "f1_91_04_01_m3_f3c_u3_1_1_003": "추가 변형 f1_91_04_01_m3_f3c_u3_1_1_003", "f1_91_04_01_m3_f3c_u3_1_1_004": "추가 변형 f1_91_04_01_m3_f3c_u3_1_1_004", "f1_91_04_01_m3_f3c_u3_1_1_005": "추가 변형 f1_91_04_01_m3_f3c_u3_1_1_005", "f1_91_04_01_m3_f3c_u3_1_1_006": "추가 변형 f1_91_04_01_m3_f3c_u3_1_1_006", "f1_91_04_01_m3_f3c_u3_1_1_007": "추가 변형 f1_91_04_01_m3_f3c_u3_1_1_007", "f1_91_04_01_m3_f3c_u3_1_1_008": "추가 변형 f1_91_04_01_m3_f3c_u3_1_1_008", "f1_91_04_01_m3_f3c_u3_1_1_009": "추가 변형 f1_91_04_01_m3_f3c_u3_1_1_009", "f1_91_04_01_m3_f3c_u3_1_1_010": "추가 변형 f1_91_04_01_m3_f3c_u3_1_1_010", "f1_91_04_01_m3_f3c_u3_1_1_011": "추가 변형 f1_91_04_01_m3_f3c_u3_1_1_011", "f1_91_04_01_m3_f3c_u3_1_1_012": "추가 변형 f1_91_04_01_m3_f3c_u3_1_1_012", "f1_91_04_01_m3_f3c_u3_1_1_013": "추가 변형 f1_91_04_01_m3_f3c_u3_1_1_013", "f1_91_04_01_m3_f3c_u3_1_1_014": "추가 변형 f1_91_04_01_m3_f3c_u3_1_1_014", "f1_91_04_01_m3_f3c_u3_1_1_015": "추가 변형 f1_91_04_01_m3_f3c_u3_1_1_015", "f1_91_04_01_m3_f3c_u3_1_2_001": "추가 변형 f1_91_04_01_m3_f3c_u3_1_2_001", "f1_91_04_01_m3_f3c_u3_1_2_002": "추가 변형 f1_91_04_01_m3_f3c_u3_1_2_002", "f1_91_04_01_m3_f3c_u3_1_2_003": "추가 변형 f1_91_04_01_m3_f3c_u3_1_2_003", "f1_91_04_01_m3_f3c_u3_1_2_004": "추가 변형 f1_91_04_01_m3_f3c_u3_1_2_004", "f1_91_04_01_m3_f3c_u3_1_2_005": "추가 변형 f1_91_04_01_m3_f3c_u3_1_2_005", "f1_91_04_01_m3_f3c_u3_1_2_006": "추가 변형 f1_91_04_01_m3_f3c_u3_1_2_006", "f1_91_04_01_m3_f3c_u3_1_2_007": "추가 변형 f1_91_04_01_m3_f3c_u3_1_2_007", "f1_91_04_01_m3_f3c_u3_1_2_008": "추가 변형 f1_91_04_01_m3_f3c_u3_1_2_008", "f1_91_04_01_m3_f3c_u3_1_2_009": "추가 변형 f1_91_04_01_m3_f3c_u3_1_2_009", "f1_91_04_01_m3_f3c_u3_1_2_010": "추가 변형 f1_91_04_01_m3_f3c_u3_1_2_010", "f1_91_04_01_m3_f3c_u3_1_2_011": "추가 변형 f1_91_04_01_m3_f3c_u3_1_2_011", "f1_91_04_01_m3_f3c_u3_1_2_012": "추가 변형 f1_91_04_01_m3_f3c_u3_1_2_012", "f1_91_04_01_m3_f3c_u3_1_2_013": "추가 변형 f1_91_04_01_m3_f3c_u3_1_2_013", "f1_91_04_01_m3_f3c_u3_1_2_014": "추가 변형 f1_91_04_01_m3_f3c_u3_1_2_014", "f1_91_04_01_m3_f3c_u3_1_2_015": "추가 변형 f1_91_04_01_m3_f3c_u3_1_2_015", "f1_91_04_01_m3_f3c_u3_1_2_017": "추가 변형 f1_91_04_01_m3_f3c_u3_1_2_017", "f1_91_04_01_m3_f3c_u3_1_2_018": "추가 변형 f1_91_04_01_m3_f3c_u3_1_2_018", "f1_91_04_01_m3_f3c_u3_1_3_001": "추가 변형 f1_91_04_01_m3_f3c_u3_1_3_001", "f1_91_04_01_m3_f3c_u3_1_3_002": "추가 변형 f1_91_04_01_m3_f3c_u3_1_3_002", "f1_91_04_01_m3_f3c_u3_1_3_003": "추가 변형 f1_91_04_01_m3_f3c_u3_1_3_003", "f1_91_04_01_m3_f3c_u3_1_3_005": "추가 변형 f1_91_04_01_m3_f3c_u3_1_3_005", "f1_91_04_01_m3_f3c_u3_1_3_006": "추가 변형 f1_91_04_01_m3_f3c_u3_1_3_006", "f1_91_04_01_m3_f3c_u3_1_3_007": "추가 변형 f1_91_04_01_m3_f3c_u3_1_3_007", "f1_91_04_01_m3_f3c_u3_1_3_008": "추가 변형 f1_91_04_01_m3_f3c_u3_1_3_008", "f1_91_04_01_m3_f3c_u3_1_3_009": "추가 변형 f1_91_04_01_m3_f3c_u3_1_3_009", "f1_91_04_01_m3_f3c_u3_1_3_010": "추가 변형 f1_91_04_01_m3_f3c_u3_1_3_010", "f1_91_04_01_m3_f3c_u3_1_3_011": "추가 변형 f1_91_04_01_m3_f3c_u3_1_3_011", "f1_91_04_01_m3_f3c_u3_1_3_012": "추가 변형 f1_91_04_01_m3_f3c_u3_1_3_012", "f1_91_04_01_m3_f3c_u3_1_3_014": "추가 변형 f1_91_04_01_m3_f3c_u3_1_3_014", "f1_91_04_01_m3_f3c_u3_1_3_015": "추가 변형 f1_91_04_01_m3_f3c_u3_1_3_015", "f1_91_04_01_m3_f3d_u2_2_1_002": "추가 변형 f1_91_04_01_m3_f3d_u2_2_1_002", "f1_91_04_01_m3_f3d_u2_2_1_003": "추가 변형 f1_91_04_01_m3_f3d_u2_2_1_003", "f1_91_04_01_m3_f3d_u2_2_1_004": "추가 변형 f1_91_04_01_m3_f3d_u2_2_1_004", "f1_91_04_01_m3_f3d_u2_2_1_005": "추가 변형 f1_91_04_01_m3_f3d_u2_2_1_005", "f1_91_04_01_m3_f3d_u2_2_1_006": "추가 변형 f1_91_04_01_m3_f3d_u2_2_1_006", "f1_91_04_01_m3_f3d_u2_2_1_007": "추가 변형 f1_91_04_01_m3_f3d_u2_2_1_007", "f1_91_04_01_m3_f3d_u2_2_1_008": "추가 변형 f1_91_04_01_m3_f3d_u2_2_1_008", "f1_91_04_01_m3_f3d_u2_2_1_009": "추가 변형 f1_91_04_01_m3_f3d_u2_2_1_009", "f1_91_04_01_m3_f3d_u2_2_1_010": "추가 변형 f1_91_04_01_m3_f3d_u2_2_1_010", "f1_91_04_01_m3_f3d_u2_2_1_012": "추가 변형 f1_91_04_01_m3_f3d_u2_2_1_012", "f1_91_04_01_m3_f3d_u2_2_1_013": "추가 변형 f1_91_04_01_m3_f3d_u2_2_1_013", "f1_91_04_01_m3_f3d_u2_2_1_014": "추가 변형 f1_91_04_01_m3_f3d_u2_2_1_014", "f1_91_04_01_m3_f3d_u2_2_2_001": "추가 변형 f1_91_04_01_m3_f3d_u2_2_2_001", "f1_91_04_01_m3_f3d_u2_2_2_002": "추가 변형 f1_91_04_01_m3_f3d_u2_2_2_002", "f1_91_04_01_m3_f3d_u2_2_2_003": "추가 변형 f1_91_04_01_m3_f3d_u2_2_2_003", "f1_91_04_01_m3_f3d_u2_2_2_004": "추가 변형 f1_91_04_01_m3_f3d_u2_2_2_004", "f1_91_04_01_m3_f3d_u2_2_2_005": "추가 변형 f1_91_04_01_m3_f3d_u2_2_2_005", "f1_91_04_01_m3_f3d_u2_2_2_006": "추가 변형 f1_91_04_01_m3_f3d_u2_2_2_006", "f1_91_04_01_m3_f3d_u2_2_2_007": "추가 변형 f1_91_04_01_m3_f3d_u2_2_2_007", "f1_91_04_01_m3_f3d_u2_2_2_008": "추가 변형 f1_91_04_01_m3_f3d_u2_2_2_008", "f1_91_04_01_m3_f3d_u2_2_2_009": "추가 변형 f1_91_04_01_m3_f3d_u2_2_2_009", "f1_91_04_01_m3_f3d_u2_2_2_010": "추가 변형 f1_91_04_01_m3_f3d_u2_2_2_010", "f1_91_04_01_m3_f3d_u2_2_2_011": "추가 변형 f1_91_04_01_m3_f3d_u2_2_2_011", "f1_91_04_01_m3_f3d_u2_2_2_013": "추가 변형 f1_91_04_01_m3_f3d_u2_2_2_013", "f1_91_04_01_m3_f3d_u2_2_2_014": "추가 변형 f1_91_04_01_m3_f3d_u2_2_2_014", "f1_91_04_01_m3_f3d_u2_2_3_001": "추가 변형 f1_91_04_01_m3_f3d_u2_2_3_001", "f1_91_04_01_m3_f3d_u2_2_3_002": "추가 변형 f1_91_04_01_m3_f3d_u2_2_3_002", "f1_91_04_01_m3_f3d_u2_2_3_003": "추가 변형 f1_91_04_01_m3_f3d_u2_2_3_003", "f1_91_04_01_m3_f3d_u2_2_3_004": "추가 변형 f1_91_04_01_m3_f3d_u2_2_3_004", "f1_91_04_01_m3_f3d_u2_2_3_005": "추가 변형 f1_91_04_01_m3_f3d_u2_2_3_005", "f1_91_04_01_m3_f3d_u2_2_3_006": "추가 변형 f1_91_04_01_m3_f3d_u2_2_3_006", "f1_91_04_01_m3_f3d_u2_2_3_007": "추가 변형 f1_91_04_01_m3_f3d_u2_2_3_007", "f1_91_04_01_m3_f3d_u2_2_3_008": "추가 변형 f1_91_04_01_m3_f3d_u2_2_3_008", "f1_91_04_01_m3_f3d_u2_2_3_009": "추가 변형 f1_91_04_01_m3_f3d_u2_2_3_009", "f1_91_04_01_m3_f3d_u2_2_3_010": "추가 변형 f1_91_04_01_m3_f3d_u2_2_3_010", "f1_91_04_01_m3_f3d_u2_2_3_011": "추가 변형 f1_91_04_01_m3_f3d_u2_2_3_011", "f1_91_04_01_m3_f3d_u2_2_3_013": "추가 변형 f1_91_04_01_m3_f3d_u2_2_3_013", "f1_91_04_01_m3_f3d_u2_2_3_014": "추가 변형 f1_91_04_01_m3_f3d_u2_2_3_014", "f1_91_04_01_m3_f3d_u2_2_3_019": "추가 변형 f1_91_04_01_m3_f3d_u2_2_3_019", "f1_91_04_01_m3_f3e_u2_2_1_001": "추가 변형 f1_91_04_01_m3_f3e_u2_2_1_001", "f1_91_04_01_m3_f3e_u2_2_1_002": "추가 변형 f1_91_04_01_m3_f3e_u2_2_1_002", "f1_91_04_01_m3_f3e_u2_2_1_003": "추가 변형 f1_91_04_01_m3_f3e_u2_2_1_003", "f1_91_04_01_m3_f3e_u2_2_1_004": "추가 변형 f1_91_04_01_m3_f3e_u2_2_1_004", "f1_91_04_01_m3_f3e_u2_2_1_005": "추가 변형 f1_91_04_01_m3_f3e_u2_2_1_005", "f1_91_04_01_m3_f3e_u2_2_1_006": "추가 변형 f1_91_04_01_m3_f3e_u2_2_1_006", "f1_91_04_01_m3_f3e_u2_2_1_007": "추가 변형 f1_91_04_01_m3_f3e_u2_2_1_007", "f1_91_04_01_m3_f3e_u2_2_1_008": "추가 변형 f1_91_04_01_m3_f3e_u2_2_1_008", "f1_91_04_01_m3_f3e_u2_2_1_009": "추가 변형 f1_91_04_01_m3_f3e_u2_2_1_009", "f1_91_04_01_m3_f3e_u2_2_1_010": "추가 변형 f1_91_04_01_m3_f3e_u2_2_1_010", "f1_91_04_01_m3_f3e_u2_2_1_011": "추가 변형 f1_91_04_01_m3_f3e_u2_2_1_011", "f1_91_04_01_m3_f3e_u2_2_1_012": "추가 변형 f1_91_04_01_m3_f3e_u2_2_1_012", "f1_91_04_01_m3_f3e_u2_2_1_014": "추가 변형 f1_91_04_01_m3_f3e_u2_2_1_014", "f1_91_04_01_m3_f3e_u2_2_1_017": "추가 변형 f1_91_04_01_m3_f3e_u2_2_1_017", "f1_91_04_01_m3_f3e_u2_2_2_001": "추가 변형 f1_91_04_01_m3_f3e_u2_2_2_001", "f1_91_04_01_m3_f3e_u2_2_2_002": "추가 변형 f1_91_04_01_m3_f3e_u2_2_2_002", "f1_91_04_01_m3_f3e_u2_2_2_003": "추가 변형 f1_91_04_01_m3_f3e_u2_2_2_003", "f1_91_04_01_m3_f3e_u2_2_2_004": "추가 변형 f1_91_04_01_m3_f3e_u2_2_2_004", "f1_91_04_01_m3_f3e_u2_2_2_005": "추가 변형 f1_91_04_01_m3_f3e_u2_2_2_005", "f1_91_04_01_m3_f3e_u2_2_2_006": "추가 변형 f1_91_04_01_m3_f3e_u2_2_2_006", "f1_91_04_01_m3_f3e_u2_2_2_007": "추가 변형 f1_91_04_01_m3_f3e_u2_2_2_007", "f1_91_04_01_m3_f3e_u2_2_2_008": "추가 변형 f1_91_04_01_m3_f3e_u2_2_2_008", "f1_91_04_01_m3_f3e_u2_2_2_009": "추가 변형 f1_91_04_01_m3_f3e_u2_2_2_009", "f1_91_04_01_m3_f3e_u2_2_2_010": "추가 변형 f1_91_04_01_m3_f3e_u2_2_2_010", "f1_91_04_01_m3_f3e_u2_2_2_011": "추가 변형 f1_91_04_01_m3_f3e_u2_2_2_011", "f1_91_04_01_m3_f3e_u2_2_2_012": "추가 변형 f1_91_04_01_m3_f3e_u2_2_2_012", "f1_91_04_01_m3_f3e_u2_2_2_015": "추가 변형 f1_91_04_01_m3_f3e_u2_2_2_015", "f1_91_04_01_m3_f3e_u2_2_3_002": "추가 변형 f1_91_04_01_m3_f3e_u2_2_3_002", "f1_91_04_01_m3_f3e_u2_2_3_003": "추가 변형 f1_91_04_01_m3_f3e_u2_2_3_003", "f1_91_04_01_m3_f3e_u2_2_3_004": "추가 변형 f1_91_04_01_m3_f3e_u2_2_3_004", "f1_91_04_01_m3_f3e_u2_2_3_005": "추가 변형 f1_91_04_01_m3_f3e_u2_2_3_005", "f1_91_04_01_m3_f3e_u2_2_3_006": "추가 변형 f1_91_04_01_m3_f3e_u2_2_3_006", "f1_91_04_01_m3_f3e_u2_2_3_007": "추가 변형 f1_91_04_01_m3_f3e_u2_2_3_007", "f1_91_04_01_m3_f3e_u2_2_3_008": "추가 변형 f1_91_04_01_m3_f3e_u2_2_3_008", "f1_91_04_01_m3_f3e_u2_2_3_009": "추가 변형 f1_91_04_01_m3_f3e_u2_2_3_009", "f1_91_04_01_m3_f3e_u2_2_3_010": "추가 변형 f1_91_04_01_m3_f3e_u2_2_3_010", "f1_91_04_01_m3_f3e_u2_2_3_011": "추가 변형 f1_91_04_01_m3_f3e_u2_2_3_011", "f1_91_04_01_m3_f3e_u2_2_3_012": "추가 변형 f1_91_04_01_m3_f3e_u2_2_3_012", "f1_91_04_01_m3_f3e_u2_2_3_016": "추가 변형 f1_91_04_01_m3_f3e_u2_2_3_016", "f1_91_04_01_m3_f3e_u2_2_3_020": "추가 변형 f1_91_04_01_m3_f3e_u2_2_3_020", "f1_91_04_01_m3_f3f_u2_2_1_002": "추가 변형 f1_91_04_01_m3_f3f_u2_2_1_002", "f1_91_04_01_m3_f3f_u2_2_1_003": "추가 변형 f1_91_04_01_m3_f3f_u2_2_1_003", "f1_91_04_01_m3_f3f_u2_2_1_004": "추가 변형 f1_91_04_01_m3_f3f_u2_2_1_004", "f1_91_04_01_m3_f3f_u2_2_1_005": "추가 변형 f1_91_04_01_m3_f3f_u2_2_1_005", "f1_91_04_01_m3_f3f_u2_2_1_006": "추가 변형 f1_91_04_01_m3_f3f_u2_2_1_006", "f1_91_04_01_m3_f3f_u2_2_1_007": "추가 변형 f1_91_04_01_m3_f3f_u2_2_1_007", "f1_91_04_01_m3_f3f_u2_2_1_008": "추가 변형 f1_91_04_01_m3_f3f_u2_2_1_008", "f1_91_04_01_m3_f3f_u2_2_1_009": "추가 변형 f1_91_04_01_m3_f3f_u2_2_1_009", "f1_91_04_01_m3_f3f_u2_2_1_010": "추가 변형 f1_91_04_01_m3_f3f_u2_2_1_010", "f1_91_04_01_m3_f3f_u2_2_1_012": "추가 변형 f1_91_04_01_m3_f3f_u2_2_1_012", "f1_91_04_01_m3_f3f_u2_2_1_014": "추가 변형 f1_91_04_01_m3_f3f_u2_2_1_014", "f1_91_04_01_m3_f3f_u2_2_2_002": "추가 변형 f1_91_04_01_m3_f3f_u2_2_2_002", "f1_91_04_01_m3_f3f_u2_2_2_003": "추가 변형 f1_91_04_01_m3_f3f_u2_2_2_003", "f1_91_04_01_m3_f3f_u2_2_2_004": "추가 변형 f1_91_04_01_m3_f3f_u2_2_2_004", "f1_91_04_01_m3_f3f_u2_2_2_005": "추가 변형 f1_91_04_01_m3_f3f_u2_2_2_005", "f1_91_04_01_m3_f3f_u2_2_2_007": "추가 변형 f1_91_04_01_m3_f3f_u2_2_2_007", "f1_91_04_01_m3_f3f_u2_2_2_008": "추가 변형 f1_91_04_01_m3_f3f_u2_2_2_008", "f1_91_04_01_m3_f3f_u2_2_2_009": "추가 변형 f1_91_04_01_m3_f3f_u2_2_2_009", "f1_91_04_01_m3_f3f_u2_2_2_010": "추가 변형 f1_91_04_01_m3_f3f_u2_2_2_010", "f1_91_04_01_m3_f3f_u2_2_2_011": "추가 변형 f1_91_04_01_m3_f3f_u2_2_2_011", "f1_91_04_01_m3_f3f_u2_2_2_012": "추가 변형 f1_91_04_01_m3_f3f_u2_2_2_012", "f1_91_04_01_m3_f3f_u2_2_3_003": "추가 변형 f1_91_04_01_m3_f3f_u2_2_3_003", "f1_91_04_01_m3_f3f_u2_2_3_005": "추가 변형 f1_91_04_01_m3_f3f_u2_2_3_005", "f1_91_04_01_m3_f3f_u2_2_3_006": "추가 변형 f1_91_04_01_m3_f3f_u2_2_3_006", "f1_91_04_01_m3_f3f_u2_2_3_009": "추가 변형 f1_91_04_01_m3_f3f_u2_2_3_009", "f1_91_04_01_m3_f3f_u2_2_3_012": "추가 변형 f1_91_04_01_m3_f3f_u2_2_3_012", "f1_91_04_01_m3_f3f_u2_2_3_018": "추가 변형 f1_91_04_01_m3_f3f_u2_2_3_018", "f1_91_04_01_m3_f3g_u3_1_1_001": "추가 변형 f1_91_04_01_m3_f3g_u3_1_1_001", "f1_91_04_01_m3_f3g_u3_1_1_002": "추가 변형 f1_91_04_01_m3_f3g_u3_1_1_002", "f1_91_04_01_m3_f3g_u3_1_1_003": "추가 변형 f1_91_04_01_m3_f3g_u3_1_1_003", "f1_91_04_01_m3_f3g_u3_1_1_004": "추가 변형 f1_91_04_01_m3_f3g_u3_1_1_004", "f1_91_04_01_m3_f3g_u3_1_1_005": "추가 변형 f1_91_04_01_m3_f3g_u3_1_1_005", "f1_91_04_01_m3_f3g_u3_1_1_006": "추가 변형 f1_91_04_01_m3_f3g_u3_1_1_006", "f1_91_04_01_m3_f3g_u3_1_1_007": "추가 변형 f1_91_04_01_m3_f3g_u3_1_1_007", "f1_91_04_01_m3_f3g_u3_1_1_008": "추가 변형 f1_91_04_01_m3_f3g_u3_1_1_008", "f1_91_04_01_m3_f3g_u3_1_1_009": "추가 변형 f1_91_04_01_m3_f3g_u3_1_1_009", "f1_91_04_01_m3_f3g_u3_1_1_010": "추가 변형 f1_91_04_01_m3_f3g_u3_1_1_010", "f1_91_04_01_m3_f3g_u3_1_1_011": "추가 변형 f1_91_04_01_m3_f3g_u3_1_1_011", "f1_91_04_01_m3_f3g_u3_1_1_012": "추가 변형 f1_91_04_01_m3_f3g_u3_1_1_012", "f1_91_04_01_m3_f3g_u3_1_1_013": "추가 변형 f1_91_04_01_m3_f3g_u3_1_1_013", "f1_91_04_01_m3_f3g_u3_1_1_014": "추가 변형 f1_91_04_01_m3_f3g_u3_1_1_014", "f1_91_04_01_m3_f3g_u3_1_1_015": "추가 변형 f1_91_04_01_m3_f3g_u3_1_1_015", "f1_91_04_01_m3_f3g_u3_1_2_001": "추가 변형 f1_91_04_01_m3_f3g_u3_1_2_001", "f1_91_04_01_m3_f3g_u3_1_2_002": "추가 변형 f1_91_04_01_m3_f3g_u3_1_2_002", "f1_91_04_01_m3_f3g_u3_1_2_003": "추가 변형 f1_91_04_01_m3_f3g_u3_1_2_003", "f1_91_04_01_m3_f3g_u3_1_2_004": "추가 변형 f1_91_04_01_m3_f3g_u3_1_2_004", "f1_91_04_01_m3_f3g_u3_1_2_005": "추가 변형 f1_91_04_01_m3_f3g_u3_1_2_005", "f1_91_04_01_m3_f3g_u3_1_2_006": "추가 변형 f1_91_04_01_m3_f3g_u3_1_2_006", "f1_91_04_01_m3_f3g_u3_1_2_007": "추가 변형 f1_91_04_01_m3_f3g_u3_1_2_007", "f1_91_04_01_m3_f3g_u3_1_2_008": "추가 변형 f1_91_04_01_m3_f3g_u3_1_2_008", "f1_91_04_01_m3_f3g_u3_1_2_009": "추가 변형 f1_91_04_01_m3_f3g_u3_1_2_009", "f1_91_04_01_m3_f3g_u3_1_2_014": "추가 변형 f1_91_04_01_m3_f3g_u3_1_2_014", "f1_91_04_01_m3_f3g_u3_1_2_016": "추가 변형 f1_91_04_01_m3_f3g_u3_1_2_016", "f1_91_04_01_m3_f3g_u3_1_3_001": "추가 변형 f1_91_04_01_m3_f3g_u3_1_3_001", "f1_91_04_01_m3_f3g_u3_1_3_003": "추가 변형 f1_91_04_01_m3_f3g_u3_1_3_003", "f1_91_04_01_m3_f3g_u3_1_3_005": "추가 변형 f1_91_04_01_m3_f3g_u3_1_3_005", "f1_91_04_01_m3_f3g_u3_1_3_007": "추가 변형 f1_91_04_01_m3_f3g_u3_1_3_007", "f1_91_04_01_m3_f3h_u2_2_1_001": "추가 변형 f1_91_04_01_m3_f3h_u2_2_1_001", "f1_91_04_01_m3_f3h_u2_2_1_002": "추가 변형 f1_91_04_01_m3_f3h_u2_2_1_002", "f1_91_04_01_m3_f3h_u2_2_1_003": "추가 변형 f1_91_04_01_m3_f3h_u2_2_1_003", "f1_91_04_01_m3_f3h_u2_2_1_004": "추가 변형 f1_91_04_01_m3_f3h_u2_2_1_004", "f1_91_04_01_m3_f3h_u2_2_1_005": "추가 변형 f1_91_04_01_m3_f3h_u2_2_1_005", "f1_91_04_01_m3_f3h_u2_2_1_006": "추가 변형 f1_91_04_01_m3_f3h_u2_2_1_006", "f1_91_04_01_m3_f3h_u2_2_1_007": "추가 변형 f1_91_04_01_m3_f3h_u2_2_1_007", "f1_91_04_01_m3_f3h_u2_2_1_008": "추가 변형 f1_91_04_01_m3_f3h_u2_2_1_008", "f1_91_04_01_m3_f3h_u2_2_1_009": "추가 변형 f1_91_04_01_m3_f3h_u2_2_1_009", "f1_91_04_01_m3_f3h_u2_2_1_010": "추가 변형 f1_91_04_01_m3_f3h_u2_2_1_010", "f1_91_04_01_m3_f3h_u2_2_1_011": "추가 변형 f1_91_04_01_m3_f3h_u2_2_1_011", "f1_91_04_01_m3_f3h_u2_2_1_012": "추가 변형 f1_91_04_01_m3_f3h_u2_2_1_012", "f1_91_04_01_m3_f3h_u2_2_1_013": "추가 변형 f1_91_04_01_m3_f3h_u2_2_1_013", "f1_91_04_01_m3_f3h_u2_2_2_001": "추가 변형 f1_91_04_01_m3_f3h_u2_2_2_001", "f1_91_04_01_m3_f3h_u2_2_2_002": "추가 변형 f1_91_04_01_m3_f3h_u2_2_2_002", "f1_91_04_01_m3_f3h_u2_2_2_003": "추가 변형 f1_91_04_01_m3_f3h_u2_2_2_003", "f1_91_04_01_m3_f3h_u2_2_2_004": "추가 변형 f1_91_04_01_m3_f3h_u2_2_2_004", "f1_91_04_01_m3_f3h_u2_2_2_005": "추가 변형 f1_91_04_01_m3_f3h_u2_2_2_005", "f1_91_04_01_m3_f3h_u2_2_2_006": "추가 변형 f1_91_04_01_m3_f3h_u2_2_2_006", "f1_91_04_01_m3_f3h_u2_2_2_007": "추가 변형 f1_91_04_01_m3_f3h_u2_2_2_007", "f1_91_04_01_m3_f3h_u2_2_2_008": "추가 변형 f1_91_04_01_m3_f3h_u2_2_2_008", "f1_91_04_01_m3_f3h_u2_2_2_009": "추가 변형 f1_91_04_01_m3_f3h_u2_2_2_009", "f1_91_04_01_m3_f3h_u2_2_2_010": "추가 변형 f1_91_04_01_m3_f3h_u2_2_2_010", "f1_91_04_01_m3_f3h_u2_2_2_011": "추가 변형 f1_91_04_01_m3_f3h_u2_2_2_011", "f1_91_04_01_m3_f3h_u2_2_2_012": "추가 변형 f1_91_04_01_m3_f3h_u2_2_2_012", "f1_91_04_01_m3_f3h_u2_2_2_013": "추가 변형 f1_91_04_01_m3_f3h_u2_2_2_013", "f1_91_04_01_m3_f3h_u2_2_3_001": "추가 변형 f1_91_04_01_m3_f3h_u2_2_3_001", "f1_91_04_01_m3_f3h_u2_2_3_002": "추가 변형 f1_91_04_01_m3_f3h_u2_2_3_002", "f1_91_04_01_m3_f3h_u2_2_3_003": "추가 변형 f1_91_04_01_m3_f3h_u2_2_3_003", "f1_91_04_01_m3_f3h_u2_2_3_004": "추가 변형 f1_91_04_01_m3_f3h_u2_2_3_004", "f1_91_04_01_m3_f3h_u2_2_3_005": "추가 변형 f1_91_04_01_m3_f3h_u2_2_3_005", "f1_91_04_01_m3_f3h_u2_2_3_007": "추가 변형 f1_91_04_01_m3_f3h_u2_2_3_007", "f1_91_04_01_m3_f3h_u2_2_3_008": "추가 변형 f1_91_04_01_m3_f3h_u2_2_3_008", "f1_91_04_01_m3_f3h_u2_2_3_009": "추가 변형 f1_91_04_01_m3_f3h_u2_2_3_009", "f1_91_04_01_m3_f3h_u2_2_3_010": "추가 변형 f1_91_04_01_m3_f3h_u2_2_3_010", "f1_91_04_01_m3_f3h_u2_2_3_011": "추가 변형 f1_91_04_01_m3_f3h_u2_2_3_011", "f1_91_04_01_m3_f3h_u2_2_3_012": "추가 변형 f1_91_04_01_m3_f3h_u2_2_3_012", "f1_91_04_01_m3_f3i_u3_1_1_002": "추가 변형 f1_91_04_01_m3_f3i_u3_1_1_002", "f1_91_04_01_m3_f3i_u3_1_1_003": "추가 변형 f1_91_04_01_m3_f3i_u3_1_1_003", "f1_91_04_01_m3_f3i_u3_1_1_004": "추가 변형 f1_91_04_01_m3_f3i_u3_1_1_004", "f1_91_04_01_m3_f3i_u3_1_1_006": "추가 변형 f1_91_04_01_m3_f3i_u3_1_1_006", "f1_91_04_01_m3_f3i_u3_1_1_007": "추가 변형 f1_91_04_01_m3_f3i_u3_1_1_007", "f1_91_04_01_m3_f3i_u3_1_1_008": "추가 변형 f1_91_04_01_m3_f3i_u3_1_1_008", "f1_91_04_01_m3_f3i_u3_1_1_009": "추가 변형 f1_91_04_01_m3_f3i_u3_1_1_009", "f1_91_04_01_m3_f3i_u3_1_1_011": "추가 변형 f1_91_04_01_m3_f3i_u3_1_1_011", "f1_91_04_01_m3_f3i_u3_1_2_001": "추가 변형 f1_91_04_01_m3_f3i_u3_1_2_001", "f1_91_04_01_m3_f3i_u3_1_2_005": "추가 변형 f1_91_04_01_m3_f3i_u3_1_2_005", "f1_91_04_01_m3_f3i_u3_1_2_006": "추가 변형 f1_91_04_01_m3_f3i_u3_1_2_006", "f1_91_04_01_m3_f3i_u3_1_2_007": "추가 변형 f1_91_04_01_m3_f3i_u3_1_2_007", "f1_91_04_01_m3_f3i_u3_1_2_010": "추가 변형 f1_91_04_01_m3_f3i_u3_1_2_010", "f1_91_04_01_m3_f3i_u3_1_2_011": "추가 변형 f1_91_04_01_m3_f3i_u3_1_2_011", "f1_91_04_01_m3_f3i_u3_1_2_015": "추가 변형 f1_91_04_01_m3_f3i_u3_1_2_015", "f1_91_04_01_m3_f3j_u2_2_1_001": "추가 변형 f1_91_04_01_m3_f3j_u2_2_1_001", "f1_91_04_01_m3_f3j_u2_2_1_002": "추가 변형 f1_91_04_01_m3_f3j_u2_2_1_002", "f1_91_04_01_m3_f3j_u2_2_1_003": "추가 변형 f1_91_04_01_m3_f3j_u2_2_1_003", "f1_91_04_01_m3_f3j_u2_2_1_004": "추가 변형 f1_91_04_01_m3_f3j_u2_2_1_004", "f1_91_04_01_m3_f3j_u2_2_1_005": "추가 변형 f1_91_04_01_m3_f3j_u2_2_1_005", "f1_91_04_01_m3_f3j_u2_2_1_006": "추가 변형 f1_91_04_01_m3_f3j_u2_2_1_006", "f1_91_04_01_m3_f3j_u2_2_1_007": "추가 변형 f1_91_04_01_m3_f3j_u2_2_1_007", "f1_91_04_01_m3_f3j_u2_2_1_008": "추가 변형 f1_91_04_01_m3_f3j_u2_2_1_008", "f1_91_04_01_m3_f3j_u2_2_1_009": "추가 변형 f1_91_04_01_m3_f3j_u2_2_1_009", "f1_91_04_01_m3_f3j_u2_2_1_010": "추가 변형 f1_91_04_01_m3_f3j_u2_2_1_010", "f1_91_04_01_m3_f3j_u2_2_1_011": "추가 변형 f1_91_04_01_m3_f3j_u2_2_1_011", "f1_91_04_01_m3_f3j_u2_2_1_012": "추가 변형 f1_91_04_01_m3_f3j_u2_2_1_012", "f1_91_04_01_m3_f3j_u2_2_1_013": "추가 변형 f1_91_04_01_m3_f3j_u2_2_1_013", "f1_91_04_01_m3_f3j_u2_2_1_014": "추가 변형 f1_91_04_01_m3_f3j_u2_2_1_014", "f1_91_04_01_m3_f3j_u2_2_1_015": "추가 변형 f1_91_04_01_m3_f3j_u2_2_1_015", "f1_91_04_01_m3_f3j_u2_2_1_020": "추가 변형 f1_91_04_01_m3_f3j_u2_2_1_020", "f1_91_04_01_m3_f3j_u2_2_2_001": "추가 변형 f1_91_04_01_m3_f3j_u2_2_2_001", "f1_91_04_01_m3_f3j_u2_2_2_002": "추가 변형 f1_91_04_01_m3_f3j_u2_2_2_002", "f1_91_04_01_m3_f3j_u2_2_2_003": "추가 변형 f1_91_04_01_m3_f3j_u2_2_2_003", "f1_91_04_01_m3_f3j_u2_2_2_004": "추가 변형 f1_91_04_01_m3_f3j_u2_2_2_004", "f1_91_04_01_m3_f3j_u2_2_2_005": "추가 변형 f1_91_04_01_m3_f3j_u2_2_2_005", "f1_91_04_01_m3_f3j_u2_2_2_006": "추가 변형 f1_91_04_01_m3_f3j_u2_2_2_006", "f1_91_04_01_m3_f3j_u2_2_2_007": "추가 변형 f1_91_04_01_m3_f3j_u2_2_2_007", "f1_91_04_01_m3_f3j_u2_2_2_009": "추가 변형 f1_91_04_01_m3_f3j_u2_2_2_009", "f1_91_04_01_m3_f3j_u2_2_2_010": "추가 변형 f1_91_04_01_m3_f3j_u2_2_2_010", "f1_91_04_01_m3_f3j_u2_2_2_011": "추가 변형 f1_91_04_01_m3_f3j_u2_2_2_011", "f1_91_04_01_m3_f3j_u2_2_2_012": "추가 변형 f1_91_04_01_m3_f3j_u2_2_2_012", "f1_91_04_01_m3_f3j_u2_2_3_002": "추가 변형 f1_91_04_01_m3_f3j_u2_2_3_002"};
const __F1_IDS=["f1_91_04_01_m3_f3a_u2_2_1_002", "f1_91_04_01_m3_f3a_u2_2_1_003", "f1_91_04_01_m3_f3a_u2_2_1_004", "f1_91_04_01_m3_f3a_u2_2_1_005", "f1_91_04_01_m3_f3a_u2_2_1_006", "f1_91_04_01_m3_f3a_u2_2_1_008", "f1_91_04_01_m3_f3a_u2_2_1_011", "f1_91_04_01_m3_f3a_u2_2_1_012", "f1_91_04_01_m3_f3a_u2_2_1_013", "f1_91_04_01_m3_f3a_u2_2_1_014", "f1_91_04_01_m3_f3a_u2_2_1_016", "f1_91_04_01_m3_f3a_u2_2_2_001", "f1_91_04_01_m3_f3a_u2_2_2_002", "f1_91_04_01_m3_f3a_u2_2_2_003", "f1_91_04_01_m3_f3a_u2_2_2_004", "f1_91_04_01_m3_f3a_u2_2_2_005", "f1_91_04_01_m3_f3a_u2_2_2_006", "f1_91_04_01_m3_f3a_u2_2_2_011", "f1_91_04_01_m3_f3a_u2_2_2_012", "f1_91_04_01_m3_f3a_u2_2_2_013", "f1_91_04_01_m3_f3a_u2_2_2_014", "f1_91_04_01_m3_f3a_u2_2_3_002", "f1_91_04_01_m3_f3a_u2_2_3_003", "f1_91_04_01_m3_f3a_u2_2_3_004", "f1_91_04_01_m3_f3a_u2_2_3_006", "f1_91_04_01_m3_f3a_u2_2_3_011", "f1_91_04_01_m3_f3a_u2_2_3_012", "f1_91_04_01_m3_f3a_u2_2_3_013", "f1_91_04_01_m3_f3a_u2_2_3_014", "f1_91_04_01_m3_f3a_u2_2_3_015", "f1_91_04_01_m3_f3b_u2_2_1_001", "f1_91_04_01_m3_f3b_u2_2_1_002", "f1_91_04_01_m3_f3b_u2_2_1_003", "f1_91_04_01_m3_f3b_u2_2_1_004", "f1_91_04_01_m3_f3b_u2_2_1_005", "f1_91_04_01_m3_f3b_u2_2_1_007", "f1_91_04_01_m3_f3b_u2_2_1_008", "f1_91_04_01_m3_f3b_u2_2_1_010", "f1_91_04_01_m3_f3b_u2_2_1_011", "f1_91_04_01_m3_f3b_u2_2_1_012", "f1_91_04_01_m3_f3b_u2_2_1_013", "f1_91_04_01_m3_f3b_u2_2_1_017", "f1_91_04_01_m3_f3b_u2_2_2_001", "f1_91_04_01_m3_f3b_u2_2_2_002", "f1_91_04_01_m3_f3b_u2_2_2_003", "f1_91_04_01_m3_f3b_u2_2_2_005", "f1_91_04_01_m3_f3b_u2_2_2_006", "f1_91_04_01_m3_f3b_u2_2_2_007", "f1_91_04_01_m3_f3b_u2_2_2_008", "f1_91_04_01_m3_f3b_u2_2_2_009", "f1_91_04_01_m3_f3b_u2_2_2_010", "f1_91_04_01_m3_f3b_u2_2_2_011", "f1_91_04_01_m3_f3b_u2_2_2_012", "f1_91_04_01_m3_f3b_u2_2_2_013", "f1_91_04_01_m3_f3b_u2_2_2_018", "f1_91_04_01_m3_f3b_u2_2_3_001", "f1_91_04_01_m3_f3b_u2_2_3_002", "f1_91_04_01_m3_f3b_u2_2_3_003", "f1_91_04_01_m3_f3b_u2_2_3_004", "f1_91_04_01_m3_f3b_u2_2_3_005", "f1_91_04_01_m3_f3b_u2_2_3_006", "f1_91_04_01_m3_f3b_u2_2_3_007", "f1_91_04_01_m3_f3b_u2_2_3_008", "f1_91_04_01_m3_f3b_u2_2_3_009", "f1_91_04_01_m3_f3b_u2_2_3_010", "f1_91_04_01_m3_f3b_u2_2_3_011", "f1_91_04_01_m3_f3b_u2_2_3_012", "f1_91_04_01_m3_f3c_u3_1_1_001", "f1_91_04_01_m3_f3c_u3_1_1_002", "f1_91_04_01_m3_f3c_u3_1_1_003", "f1_91_04_01_m3_f3c_u3_1_1_004", "f1_91_04_01_m3_f3c_u3_1_1_005", "f1_91_04_01_m3_f3c_u3_1_1_006", "f1_91_04_01_m3_f3c_u3_1_1_007", "f1_91_04_01_m3_f3c_u3_1_1_008", "f1_91_04_01_m3_f3c_u3_1_1_009", "f1_91_04_01_m3_f3c_u3_1_1_010", "f1_91_04_01_m3_f3c_u3_1_1_011", "f1_91_04_01_m3_f3c_u3_1_1_012", "f1_91_04_01_m3_f3c_u3_1_1_013", "f1_91_04_01_m3_f3c_u3_1_1_014", "f1_91_04_01_m3_f3c_u3_1_1_015", "f1_91_04_01_m3_f3c_u3_1_2_001", "f1_91_04_01_m3_f3c_u3_1_2_002", "f1_91_04_01_m3_f3c_u3_1_2_003", "f1_91_04_01_m3_f3c_u3_1_2_004", "f1_91_04_01_m3_f3c_u3_1_2_005", "f1_91_04_01_m3_f3c_u3_1_2_006", "f1_91_04_01_m3_f3c_u3_1_2_007", "f1_91_04_01_m3_f3c_u3_1_2_008", "f1_91_04_01_m3_f3c_u3_1_2_009", "f1_91_04_01_m3_f3c_u3_1_2_010", "f1_91_04_01_m3_f3c_u3_1_2_011", "f1_91_04_01_m3_f3c_u3_1_2_012", "f1_91_04_01_m3_f3c_u3_1_2_013", "f1_91_04_01_m3_f3c_u3_1_2_014", "f1_91_04_01_m3_f3c_u3_1_2_015", "f1_91_04_01_m3_f3c_u3_1_2_017", "f1_91_04_01_m3_f3c_u3_1_2_018", "f1_91_04_01_m3_f3c_u3_1_3_001", "f1_91_04_01_m3_f3c_u3_1_3_002", "f1_91_04_01_m3_f3c_u3_1_3_003", "f1_91_04_01_m3_f3c_u3_1_3_005", "f1_91_04_01_m3_f3c_u3_1_3_006", "f1_91_04_01_m3_f3c_u3_1_3_007", "f1_91_04_01_m3_f3c_u3_1_3_008", "f1_91_04_01_m3_f3c_u3_1_3_009", "f1_91_04_01_m3_f3c_u3_1_3_010", "f1_91_04_01_m3_f3c_u3_1_3_011", "f1_91_04_01_m3_f3c_u3_1_3_012", "f1_91_04_01_m3_f3c_u3_1_3_014", "f1_91_04_01_m3_f3c_u3_1_3_015", "f1_91_04_01_m3_f3d_u2_2_1_002", "f1_91_04_01_m3_f3d_u2_2_1_003", "f1_91_04_01_m3_f3d_u2_2_1_004", "f1_91_04_01_m3_f3d_u2_2_1_005", "f1_91_04_01_m3_f3d_u2_2_1_006", "f1_91_04_01_m3_f3d_u2_2_1_007", "f1_91_04_01_m3_f3d_u2_2_1_008", "f1_91_04_01_m3_f3d_u2_2_1_009", "f1_91_04_01_m3_f3d_u2_2_1_010", "f1_91_04_01_m3_f3d_u2_2_1_012", "f1_91_04_01_m3_f3d_u2_2_1_013", "f1_91_04_01_m3_f3d_u2_2_1_014", "f1_91_04_01_m3_f3d_u2_2_2_001", "f1_91_04_01_m3_f3d_u2_2_2_002", "f1_91_04_01_m3_f3d_u2_2_2_003", "f1_91_04_01_m3_f3d_u2_2_2_004", "f1_91_04_01_m3_f3d_u2_2_2_005", "f1_91_04_01_m3_f3d_u2_2_2_006", "f1_91_04_01_m3_f3d_u2_2_2_007", "f1_91_04_01_m3_f3d_u2_2_2_008", "f1_91_04_01_m3_f3d_u2_2_2_009", "f1_91_04_01_m3_f3d_u2_2_2_010", "f1_91_04_01_m3_f3d_u2_2_2_011", "f1_91_04_01_m3_f3d_u2_2_2_013", "f1_91_04_01_m3_f3d_u2_2_2_014", "f1_91_04_01_m3_f3d_u2_2_3_001", "f1_91_04_01_m3_f3d_u2_2_3_002", "f1_91_04_01_m3_f3d_u2_2_3_003", "f1_91_04_01_m3_f3d_u2_2_3_004", "f1_91_04_01_m3_f3d_u2_2_3_005", "f1_91_04_01_m3_f3d_u2_2_3_006", "f1_91_04_01_m3_f3d_u2_2_3_007", "f1_91_04_01_m3_f3d_u2_2_3_008", "f1_91_04_01_m3_f3d_u2_2_3_009", "f1_91_04_01_m3_f3d_u2_2_3_010", "f1_91_04_01_m3_f3d_u2_2_3_011", "f1_91_04_01_m3_f3d_u2_2_3_013", "f1_91_04_01_m3_f3d_u2_2_3_014", "f1_91_04_01_m3_f3d_u2_2_3_019", "f1_91_04_01_m3_f3e_u2_2_1_001", "f1_91_04_01_m3_f3e_u2_2_1_002", "f1_91_04_01_m3_f3e_u2_2_1_003", "f1_91_04_01_m3_f3e_u2_2_1_004", "f1_91_04_01_m3_f3e_u2_2_1_005", "f1_91_04_01_m3_f3e_u2_2_1_006", "f1_91_04_01_m3_f3e_u2_2_1_007", "f1_91_04_01_m3_f3e_u2_2_1_008", "f1_91_04_01_m3_f3e_u2_2_1_009", "f1_91_04_01_m3_f3e_u2_2_1_010", "f1_91_04_01_m3_f3e_u2_2_1_011", "f1_91_04_01_m3_f3e_u2_2_1_012", "f1_91_04_01_m3_f3e_u2_2_1_014", "f1_91_04_01_m3_f3e_u2_2_1_017", "f1_91_04_01_m3_f3e_u2_2_2_001", "f1_91_04_01_m3_f3e_u2_2_2_002", "f1_91_04_01_m3_f3e_u2_2_2_003", "f1_91_04_01_m3_f3e_u2_2_2_004", "f1_91_04_01_m3_f3e_u2_2_2_005", "f1_91_04_01_m3_f3e_u2_2_2_006", "f1_91_04_01_m3_f3e_u2_2_2_007", "f1_91_04_01_m3_f3e_u2_2_2_008", "f1_91_04_01_m3_f3e_u2_2_2_009", "f1_91_04_01_m3_f3e_u2_2_2_010", "f1_91_04_01_m3_f3e_u2_2_2_011", "f1_91_04_01_m3_f3e_u2_2_2_012", "f1_91_04_01_m3_f3e_u2_2_2_015", "f1_91_04_01_m3_f3e_u2_2_3_002", "f1_91_04_01_m3_f3e_u2_2_3_003", "f1_91_04_01_m3_f3e_u2_2_3_004", "f1_91_04_01_m3_f3e_u2_2_3_005", "f1_91_04_01_m3_f3e_u2_2_3_006", "f1_91_04_01_m3_f3e_u2_2_3_007", "f1_91_04_01_m3_f3e_u2_2_3_008", "f1_91_04_01_m3_f3e_u2_2_3_009", "f1_91_04_01_m3_f3e_u2_2_3_010", "f1_91_04_01_m3_f3e_u2_2_3_011", "f1_91_04_01_m3_f3e_u2_2_3_012", "f1_91_04_01_m3_f3e_u2_2_3_016", "f1_91_04_01_m3_f3e_u2_2_3_020", "f1_91_04_01_m3_f3f_u2_2_1_002", "f1_91_04_01_m3_f3f_u2_2_1_003", "f1_91_04_01_m3_f3f_u2_2_1_004", "f1_91_04_01_m3_f3f_u2_2_1_005", "f1_91_04_01_m3_f3f_u2_2_1_006", "f1_91_04_01_m3_f3f_u2_2_1_007", "f1_91_04_01_m3_f3f_u2_2_1_008", "f1_91_04_01_m3_f3f_u2_2_1_009", "f1_91_04_01_m3_f3f_u2_2_1_010", "f1_91_04_01_m3_f3f_u2_2_1_012", "f1_91_04_01_m3_f3f_u2_2_1_014", "f1_91_04_01_m3_f3f_u2_2_2_002", "f1_91_04_01_m3_f3f_u2_2_2_003", "f1_91_04_01_m3_f3f_u2_2_2_004", "f1_91_04_01_m3_f3f_u2_2_2_005", "f1_91_04_01_m3_f3f_u2_2_2_007", "f1_91_04_01_m3_f3f_u2_2_2_008", "f1_91_04_01_m3_f3f_u2_2_2_009", "f1_91_04_01_m3_f3f_u2_2_2_010", "f1_91_04_01_m3_f3f_u2_2_2_011", "f1_91_04_01_m3_f3f_u2_2_2_012", "f1_91_04_01_m3_f3f_u2_2_3_003", "f1_91_04_01_m3_f3f_u2_2_3_005", "f1_91_04_01_m3_f3f_u2_2_3_006", "f1_91_04_01_m3_f3f_u2_2_3_009", "f1_91_04_01_m3_f3f_u2_2_3_012", "f1_91_04_01_m3_f3f_u2_2_3_018", "f1_91_04_01_m3_f3g_u3_1_1_001", "f1_91_04_01_m3_f3g_u3_1_1_002", "f1_91_04_01_m3_f3g_u3_1_1_003", "f1_91_04_01_m3_f3g_u3_1_1_004", "f1_91_04_01_m3_f3g_u3_1_1_005", "f1_91_04_01_m3_f3g_u3_1_1_006", "f1_91_04_01_m3_f3g_u3_1_1_007", "f1_91_04_01_m3_f3g_u3_1_1_008", "f1_91_04_01_m3_f3g_u3_1_1_009", "f1_91_04_01_m3_f3g_u3_1_1_010", "f1_91_04_01_m3_f3g_u3_1_1_011", "f1_91_04_01_m3_f3g_u3_1_1_012", "f1_91_04_01_m3_f3g_u3_1_1_013", "f1_91_04_01_m3_f3g_u3_1_1_014", "f1_91_04_01_m3_f3g_u3_1_1_015", "f1_91_04_01_m3_f3g_u3_1_2_001", "f1_91_04_01_m3_f3g_u3_1_2_002", "f1_91_04_01_m3_f3g_u3_1_2_003", "f1_91_04_01_m3_f3g_u3_1_2_004", "f1_91_04_01_m3_f3g_u3_1_2_005", "f1_91_04_01_m3_f3g_u3_1_2_006", "f1_91_04_01_m3_f3g_u3_1_2_007", "f1_91_04_01_m3_f3g_u3_1_2_008", "f1_91_04_01_m3_f3g_u3_1_2_009", "f1_91_04_01_m3_f3g_u3_1_2_014", "f1_91_04_01_m3_f3g_u3_1_2_016", "f1_91_04_01_m3_f3g_u3_1_3_001", "f1_91_04_01_m3_f3g_u3_1_3_003", "f1_91_04_01_m3_f3g_u3_1_3_005", "f1_91_04_01_m3_f3g_u3_1_3_007", "f1_91_04_01_m3_f3h_u2_2_1_001", "f1_91_04_01_m3_f3h_u2_2_1_002", "f1_91_04_01_m3_f3h_u2_2_1_003", "f1_91_04_01_m3_f3h_u2_2_1_004", "f1_91_04_01_m3_f3h_u2_2_1_005", "f1_91_04_01_m3_f3h_u2_2_1_006", "f1_91_04_01_m3_f3h_u2_2_1_007", "f1_91_04_01_m3_f3h_u2_2_1_008", "f1_91_04_01_m3_f3h_u2_2_1_009", "f1_91_04_01_m3_f3h_u2_2_1_010", "f1_91_04_01_m3_f3h_u2_2_1_011", "f1_91_04_01_m3_f3h_u2_2_1_012", "f1_91_04_01_m3_f3h_u2_2_1_013", "f1_91_04_01_m3_f3h_u2_2_2_001", "f1_91_04_01_m3_f3h_u2_2_2_002", "f1_91_04_01_m3_f3h_u2_2_2_003", "f1_91_04_01_m3_f3h_u2_2_2_004", "f1_91_04_01_m3_f3h_u2_2_2_005", "f1_91_04_01_m3_f3h_u2_2_2_006", "f1_91_04_01_m3_f3h_u2_2_2_007", "f1_91_04_01_m3_f3h_u2_2_2_008", "f1_91_04_01_m3_f3h_u2_2_2_009", "f1_91_04_01_m3_f3h_u2_2_2_010", "f1_91_04_01_m3_f3h_u2_2_2_011", "f1_91_04_01_m3_f3h_u2_2_2_012", "f1_91_04_01_m3_f3h_u2_2_2_013", "f1_91_04_01_m3_f3h_u2_2_3_001", "f1_91_04_01_m3_f3h_u2_2_3_002", "f1_91_04_01_m3_f3h_u2_2_3_003", "f1_91_04_01_m3_f3h_u2_2_3_004", "f1_91_04_01_m3_f3h_u2_2_3_005", "f1_91_04_01_m3_f3h_u2_2_3_007", "f1_91_04_01_m3_f3h_u2_2_3_008", "f1_91_04_01_m3_f3h_u2_2_3_009", "f1_91_04_01_m3_f3h_u2_2_3_010", "f1_91_04_01_m3_f3h_u2_2_3_011", "f1_91_04_01_m3_f3h_u2_2_3_012", "f1_91_04_01_m3_f3i_u3_1_1_002", "f1_91_04_01_m3_f3i_u3_1_1_003", "f1_91_04_01_m3_f3i_u3_1_1_004", "f1_91_04_01_m3_f3i_u3_1_1_006", "f1_91_04_01_m3_f3i_u3_1_1_007", "f1_91_04_01_m3_f3i_u3_1_1_008", "f1_91_04_01_m3_f3i_u3_1_1_009", "f1_91_04_01_m3_f3i_u3_1_1_011", "f1_91_04_01_m3_f3i_u3_1_2_001", "f1_91_04_01_m3_f3i_u3_1_2_005", "f1_91_04_01_m3_f3i_u3_1_2_006", "f1_91_04_01_m3_f3i_u3_1_2_007", "f1_91_04_01_m3_f3i_u3_1_2_010", "f1_91_04_01_m3_f3i_u3_1_2_011", "f1_91_04_01_m3_f3i_u3_1_2_015", "f1_91_04_01_m3_f3j_u2_2_1_001", "f1_91_04_01_m3_f3j_u2_2_1_002", "f1_91_04_01_m3_f3j_u2_2_1_003", "f1_91_04_01_m3_f3j_u2_2_1_004", "f1_91_04_01_m3_f3j_u2_2_1_005", "f1_91_04_01_m3_f3j_u2_2_1_006", "f1_91_04_01_m3_f3j_u2_2_1_007", "f1_91_04_01_m3_f3j_u2_2_1_008", "f1_91_04_01_m3_f3j_u2_2_1_009", "f1_91_04_01_m3_f3j_u2_2_1_010", "f1_91_04_01_m3_f3j_u2_2_1_011", "f1_91_04_01_m3_f3j_u2_2_1_012", "f1_91_04_01_m3_f3j_u2_2_1_013", "f1_91_04_01_m3_f3j_u2_2_1_014", "f1_91_04_01_m3_f3j_u2_2_1_015", "f1_91_04_01_m3_f3j_u2_2_1_020", "f1_91_04_01_m3_f3j_u2_2_2_001", "f1_91_04_01_m3_f3j_u2_2_2_002", "f1_91_04_01_m3_f3j_u2_2_2_003", "f1_91_04_01_m3_f3j_u2_2_2_004", "f1_91_04_01_m3_f3j_u2_2_2_005", "f1_91_04_01_m3_f3j_u2_2_2_006", "f1_91_04_01_m3_f3j_u2_2_2_007", "f1_91_04_01_m3_f3j_u2_2_2_009", "f1_91_04_01_m3_f3j_u2_2_2_010", "f1_91_04_01_m3_f3j_u2_2_2_011", "f1_91_04_01_m3_f3j_u2_2_2_012", "f1_91_04_01_m3_f3j_u2_2_3_002"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m3_quadeq",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();

})(R,H);
})(REGISTER,H);

/* TASK_F9_ATTACH_BEGIN */
(()=>{const P="middle_code_15fb81cf8d2a55714560",A=window.TASK_CODE_PARTS&&window.TASK_CODE_PARTS[P];if(!A)throw Error('middle shared code not loaded: '+P);try{new Function('REGISTER',A.join(''))(REGISTER);}finally{delete window.TASK_CODE_PARTS[P];}})();
/* TASK_F9_ATTACH_END */
// ==BLOCK C2-start==
// dynamic class adapter
(function(REGISTER){
  const __source=(window.__FC2_HELPERS||Object.create(null))["e80de24801c756ff647018241c37e3cbc7e1732566a1f0cb53442ae5568430f6"];if(typeof __source!=="string")throw Error("shared helper missing");
  const __entries = {"fc2_786":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = randInt(1, 5), r2 = -randInt(1, 5);\n  const b = -(r1 + r2), c = r1 * r2;\n  const corr = `$${fmtPoly(1, b, c)}=0 [${r1}]$`;\n  const dists = [];\n  for (let k = 0; k < 15 && dists.length < 4; k++) {\n    const a1 = randInt(1, 3), p = randInt(-4, 4), q = randInt(-4, 4), v = randInt(-4, 4);\n    if (a1 * v * v + p * v + q !== 0) {\n      const s = `$${fmtPoly(a1, p, q)}=0 [${v}]$`;\n      if (s !== corr && !dists.includes(s)) dists.push(s);\n    }\n  }\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: \"다음 중 [ ] 안의 수가 주어진 이차방정식의 해인 것을 고르시오.\",\n    choices, answer,\n    solution: `$x=${r1}$을 $${fmtPoly(1, b, c)}=0$에 대입하면 $${r1*r1}${fmtSign(b*r1)}${fmtSign(c)}=0$이 성립한다.\\n따라서 정답은 ${answer}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_787":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = randInt(-3, -1), r2 = randInt(1, 2);\n  const b = -(r1 + r2), c = r1 * r2;\n  const ans = r1 + r2;\n  return {\n    stem: `$x$의 값이 $-3$, $-2$, $-1$, $0$, $1$, $2$일 때, 이차방정식 $${fmtPoly(1, b, c)}=0$의 해를 모두 더한 값을 구하시오.`,\n    choices: [], answer: String(ans),\n    solution: `$(${fmtLin(1, -r1)})(${fmtLin(1, -r2)})=0$이므로 $x=${r1}$ 또는 $x=${r2}$이다.\\n두 해의 합은 $${r1}+(${r2})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_788":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = randInt(1, 5);\n  const r2 = r1 + randInt(2, 5);\n  const b = -(r1 + r2), c = r1 * r2;\n  const corr = `$x=${r1}$ 또는 $x=${r2}$`;\n  const dists = [\n    `$x=${-r2}$ 또는 $x=${-r1}$`,\n    `$x=${-r1}$ 또는 $x=${r2}$`,\n    `$x=${-r2}$ 또는 $x=${r1}$`,\n    `$x=${r1+1}$ 또는 $x=${r2-1}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $${fmtPoly(1, b, c)}=0$의 해를 고르시오.`,\n    choices, answer,\n    solution: `$(${fmtLin(1, -r1)})(${fmtLin(1, -r2)})=0$이므로 $x=${r1}$ 또는 $x=${r2}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_789":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = pick([-2, -1, 1, 2]);\n  const a = randInt(-4, 5);\n  const k = randInt(2, 5);\n                                                     \n  const coef = k * r - 1;\n  if (coef === 0) {             }\n  const aVal = a === 0 ? 3 : a;\n  const c = r * r + coef * aVal;\n  const corr = `$${aVal}$`;\n  const dists = [`$${aVal-2}$`, `$${aVal-1}$`, `$${aVal+1}$`, `$${aVal+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  const eq = `x^{2}${fmtSign(k)}ax-a${fmtSign(-c)}=0`.replace(/\\+1ax/g,'+ax').replace(/-1ax/g,'-ax');\n  return {\n    stem: `이차방정식 $${eq}$의 한 근이 $x=${r}$일 때, 상수 $a$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$x=${r}$을 대입하면 $${r*r}${fmtSign(coef)}a${fmtSign(-c)}=0$이므로 $a=${aVal}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_790":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(3, 7);\n  const k = randInt(2, 5);\n  const b1 = -(2 * p - k), b2 = k;\n  const c2 = p * p - randInt(2, 8);\n  const mVal = p * p - c2;\n  const corr = `$${mVal}$`;\n  const dists = [`$${mVal-4}$`, `$${mVal-2}$`, `$${mVal+2}$`, `$${mVal+4}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $${fmtPoly(1, b1, 0)}+m=${fmtLin(b2, c2)}$이 중근을 갖도록 하는 양수 $m$의 값을 고르시오.`,\n    choices, answer,\n    solution: `정리하면 $${fmtPoly(1, -2*p, 0)}+m${fmtSign(-c2)}=0$이다.\\n중근을 가지려면 $m${fmtSign(-c2)}=${p*p}$이므로 $m=${mVal}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_791":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const w = pick([1, 2, 3, 4]);\n  const a = randInt(8, 16) + w;\n  const b = randInt(14, 24) + w;\n  const area = (b - w) * (a - w);\n  const corr = `$${w}\\\\,\\\\mathrm{m}$`;\n  const dists = [1,2,3,4,5,6].filter(v => v !== w).slice(0, 4).map(v => `$${v}\\\\,\\\\mathrm{m}$`);\n  const { choices, answer } = makeChoices(corr, dists);\n  const W = 240, H = Math.round(W * a / b);\n  const pw = Math.max(10, Math.round(W * w / b));\n  const vx = Math.round(W * 0.45), hy = Math.round(H * 0.45);\n  const fig = PT.svg(330, H + 56,\n    `<rect x=\"35\" y=\"16\" width=\"${W}\" height=\"${H}\" fill=\"#d9d9d9\" stroke=\"#111\" stroke-width=\"1.5\"/>` +\n    `<rect x=\"${35+vx}\" y=\"16\" width=\"${pw}\" height=\"${H}\" fill=\"white\" stroke=\"#111\"/>` +\n    `<rect x=\"35\" y=\"${16+hy}\" width=\"${W}\" height=\"${pw}\" fill=\"white\" stroke=\"#111\"/>` +\n    `<rect x=\"${35+vx}\" y=\"${16+hy}\" width=\"${pw}\" height=\"${pw}\" fill=\"white\" stroke=\"none\"/>` +\n    PT.text(35 + W/2, 16 + H + 18, `${b} m`, {fs:13}) +\n    PT.text(35 + W + 22, 16 + H/2, `${a} m`, {fs:13}) +\n    PT.text(35 + vx + pw/2, 16 + H - 14, `x m`, {fs:11, col:'#2563eb'}) +\n    PT.text(35 + 16, 16 + hy + pw/2, `x m`, {fs:11, col:'#2563eb'})\n  );\n  return {\n    stem: `다음 그림과 같이 가로의 길이가 $${b}\\\\,\\\\mathrm{m}$, 세로의 길이가 $${a}\\\\,\\\\mathrm{m}$인 직사각형 모양의 잔디밭에 폭이 일정한 길을 만들려고 한다. 길을 제외한 잔디밭의 넓이가 $${area}\\\\,\\\\mathrm{m}^{2}$가 되게 하려면 길의 폭을 몇 $\\\\mathrm{m}$로 해야 하는지 고르시오.`,\n    choices, answer,\n    solution: `길의 폭을 $x\\\\,\\\\mathrm{m}$라 하면 $(${b}-x)(${a}-x)=${area}$이다.\\n$x^{2}-${a+b}x+${a*b-area}=0$, $(x-${w})(x-${a+b-w})=0$이고 $0<x<${a}$이므로 $x=${w}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_792":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(2, 6), p = pick([-3, -2, -1, 1, 2, 3]), d = randInt(2, 5);\n  const rhs = k * d * d;\n  const r1 = -p - d, r2 = -p + d;\n  const corr = `$x=${r1}$ 또는 $x=${r2}$`;\n  const dists = [\n    `$x=${-r2}$ 또는 $x=${-r1}$`,\n    `$x=${p-d}$ 또는 $x=${p+d}$`,\n    `$x=${r1-1}$ 또는 $x=${r2+1}$`,\n    `$x=${-d}$ 또는 $x=${d}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $${k}(${fmtLin(1, p)})^{2}=${rhs}$을 푼 것을 고르시오.`,\n    choices, answer,\n    solution: `$(${fmtLin(1, p)})^{2}=${d*d}$이므로 $${fmtLin(1, p)}=\\\\pm ${d}$이다.\\n따라서 $x=${r1}$ 또는 $x=${r2}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_793":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = pick([-5, -4, -3, -2, 2, 3, 4, 5]);\n  const q = randInt(2, 12);\n  const c = p * p - q;\n  const b = 2 * p;\n  return {\n    stem: `이차방정식 $${fmtPoly(1, b, c)}=0$을 $(x+p)^{2}=q$의 꼴로 나타낼 때, 상수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`,\n    choices: [], answer: String(p + q),\n    solution: `$x^{2}${fmtSign(b)}x+${p*p}=${q}$이므로 $(${fmtLin(1, p)})^{2}=${q}$이다.\\n$p=${p}$, $q=${q}$이므로 $p+q=${p+q}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_794":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const A = pick([-4, -3, -2, 2, 3, 4]);\n  const B = pick([2, 3, 5, 6, 7]);\n  const b = -2 * A, c = A * A - 4 * B;\n  const corr = `$${frac(B, A)}$`;\n  const dists = [`$${frac(-B, A)}$`, `$${frac(A, B)}$`, `$${frac(B, A*2)}$`, `$${frac(-B, A*2)}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `유리수 $A$, $B$에 대하여 이차방정식 $${fmtPoly(1, b, c)}=0$의 해를 $x=A\\\\pm2\\\\sqrt{B}$라고 할 때, $\\\\dfrac{B}{A}$의 값을 고르시오.`,\n    choices, answer,\n    solution: `근의 공식에서 $x=${A}\\\\pm\\\\sqrt{${A*A-(c)}}=${A}\\\\pm2\\\\sqrt{${B}}$이다.\\n$A=${A}$, $B=${B}$이므로 $\\\\dfrac{B}{A}=${frac(B, A)}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_795":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = pick([3, 5, 7]);\n  const a = randInt(1, 3);\n  const c = randInt(2, 6);\n                                                                            \n  const b = a * a + p * c;\n  return {\n    stem: `이차방정식 $\\\\dfrac{1}{2}x^{2}-${frac(a, p)}x-${frac(c, 2*p)}=0$의 해가 $x=\\\\dfrac{a\\\\pm\\\\sqrt{b}}{${p}}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,\n    choices: [], answer: String(a + b),\n    solution: `양변에 $${2*p}$을 곱하면 $${p}x^{2}-${2*a}x-${c}=0$이다.\\n근의 공식에서 $x=\\\\dfrac{${a}\\\\pm\\\\sqrt{${b}}}{${p}}$이므로 $a=${a}$, $b=${b}$, $a+b=${a+b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_796":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = randInt(3, 6), r2 = -randInt(2, 5);\n  const p = -(r1 + r2), a = r1 * r2;\n  const coef2 = pick([2, 3]);\n  const c2 = -randInt(3, 9);\n                                                                            \n  const b = coef2 * r2 + Math.round(c2 / r2);\n  const c2Real = (b - coef2 * r2) * r2;\n  return {\n    stem: `상수 $a$, $b$에 대하여 이차방정식 $${fmtPoly(1, p, 0)}+a=0$의 한 근이 $${r1}$이고, 다른 한 근은 $${coef2}x^{2}-bx${fmtSign(c2Real)}=0$의 근일 때, $a-b$의 값을 구하시오.`,\n    choices: [], answer: String(a - b),\n    solution: `$x=${r1}$을 대입하면 $a=${a}$이고, 다른 한 근은 $x=${r2}$이다.\\n$x=${r2}$를 두 번째 식에 대입하면 $b=${b}$이므로 $a-b=${a-b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_797":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 5), b = randInt(1, 4);\n  const corr = `$(x+${a})(x-${b})=0$`;\n  const dists = [\n    `$\\\\dfrac{1}{x}+${a}=0$`,\n    `$x^{2}-${a}x=x^{2}+${b}$`,\n    `$${a+1}x+${b}=${a}x-1$`,\n    `$x^{3}+${a}x+1=0$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: \"다음 중 $x$에 대한 이차방정식인 것을 고르시오.\",\n    choices, answer,\n    solution: `우변을 이항하여 정리했을 때 $ax^{2}+bx+c=0\\\\,(a\\\\neq0)$ 꼴인 것은 ${corr}뿐이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_798":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = -randInt(1, 3), r2 = randInt(1, 3);\n  const b = -(r1 + r2), c = r1 * r2;\n  return {\n    stem: `$x$의 값이 $0$, $1$, $2$, $3$일 때, 이차방정식 $${fmtPoly(1, b, c)}=0$의 해를 구하시오.`,\n    choices: [], answer: String(r2),\n    solution: `$(${fmtLin(1, -r1)})(${fmtLin(1, -r2)})=0$이므로 $x=${r1}$ 또는 $x=${r2}$이다.\\n주어진 범위의 해는 $${r2}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_799":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = pick([2, 3]), k = pick([1, 3, 5]);\n  const r = randInt(2, 6);\n                                          \n  const b = -(a * r + k), c = k * r;\n  return {\n    stem: `이차방정식 $${fmtPoly(a, b, c)}=0$의 해 중에서 정수인 해를 구하시오.`,\n    choices: [], answer: String(r),\n    solution: `$(${a}x-${k})(x-${r})=0$이므로 $x=\\\\dfrac{${k}}{${a}}$ 또는 $x=${r}$이다.\\n정수인 해는 $${r}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_800":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = -randInt(1, 4), r2 = randInt(2, 6);\n  const c = r1 * r2;\n  const corr = `$x=${r2}$`;\n  const dists = [`$x=${-r2}$`, `$x=${r1}$`, `$x=${-r1}$`, `$x=${r2+1}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `상수 $a$에 대하여 이차방정식 $x^{2}-ax${fmtSign(c)}=0$의 한 근이 $x=${r1}$일 때, 다른 한 근을 고르시오.`,\n    choices, answer,\n    solution: `두 근의 곱이 $${c}$이고 한 근이 $${r1}$이므로 다른 한 근은 $x=${r2}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_801":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = randInt(1, 3), r2 = r1 + randInt(1, 3);\n  const k = randInt(2, 4);\n  const a = randInt(-10, -3);\n                                                       \n  const c = r2 * r2 + (r2 - k) * a;\n  const corr = `$${a}$`;\n  const dists = [`$${a-2}$`, `$${a-1}$`, `$${a+1}$`, `$${-a}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $${fmtPoly(1, -(r1+r2), r1*r2)}=0$의 두 근 중에서 큰 근이 이차방정식 $x^{2}+ax-${k}a${fmtSign(-c)}=0$의 근일 때, 상수 $a$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$(x-${r1})(x-${r2})=0$에서 큰 근은 $x=${r2}$이다.\\n$x=${r2}$를 대입하면 $${r2*r2}${fmtSign(r2-k)}a${fmtSign(-c)}=0$이므로 $a=${a}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_802":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(4, 8);\n  const k = randInt(2, 5);\n  const m = 2 * p - k;\n  const corr = `$${m}$`;\n  const dists = [`$${m-2}$`, `$${m-1}$`, `$${m+1}$`, `$${m+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}-(m+${k})x+${p*p}=0$이 중근을 갖도록 하는 양수 $m$의 값을 고르시오.`,\n    choices, answer,\n    solution: `중근을 가지려면 $m+${k}=${2*p}$이어야 하므로 양수 $m$의 값은 $${m}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_803":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = pick([2, 3]);\n  const p = pick([-3, -2, 2, 3]);\n  const q = randInt(3, 9);\n  const c = a * (p * p - q);\n  const b = 2 * a * p;\n  const corr = `$${p+q}$`;\n  const dists = [`$${p+q-2}$`, `$${p+q-1}$`, `$${p+q+1}$`, `$${p+q+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `상수 $p$, $q$에 대하여 이차방정식 $${fmtPoly(a, b, c)}=0$을 $(x+p)^{2}=q$의 꼴로 나타낼 때, $p+q$의 값을 고르시오.`,\n    choices, answer,\n    solution: `양변을 $${a}$로 나누어 정리하면 $(${fmtLin(1, p)})^{2}=${q}$이다.\\n$p=${p}$, $q=${q}$이므로 $p+q=${p+q}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_804":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const A = randInt(1, 3);\n  const c = pick([3, 5, 7]);\n  const B_num = 2 * A * A + c;                       \n                                                                                                \n                                                                                                        \n                                                                                                                   \n  const k = 2 * A * A + c;\n  const ans = A * k * k;\n  return {\n    stem: `다음은 이차방정식 $2x^{2}+${4*A}x-${c}=0$의 해를 완전제곱식을 이용하여 구한 것이다. $-${c}$을 우변으로 이항하면 $2x^{2}+${4*A}x=${c}$, 양변을 $2$로 나누면 $x^{2}+${2*A}x=\\\\dfrac{${c}}{2}$, $(x+A)^{2}=B$, 따라서 $x=-A\\\\pm\\\\dfrac{\\\\sqrt{C}}{2}$이다. $A$, $B$, $C$가 유리수일 때, $ABC$의 값을 구하시오.`,\n    choices: [], answer: String(ans),\n    solution: `$(x+${A})^{2}=\\\\dfrac{${k}}{2}$이므로 $A=${A}$, $B=\\\\dfrac{${k}}{2}$, $C=${2*k}$이다.\\n따라서 $ABC=${A}\\\\times\\\\dfrac{${k}}{2}\\\\times${2*k}=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_805":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = pick([2, 3, 4]);\n  const b = pick([-7, -5, 5, 7]);\n  const c = pick([1, -1, 2]);\n  const D = b * b - 4 * a * c;\n  const corr = `$x=\\\\dfrac{${-b}\\\\pm\\\\sqrt{${D}}}{${2*a}}$`;\n  const dists = [\n    `$x=\\\\dfrac{${b}\\\\pm\\\\sqrt{${D}}}{${2*a}}$`,\n    `$x=\\\\dfrac{${-b}\\\\pm\\\\sqrt{${D}}}{${a}}$`,\n    `$x=\\\\dfrac{${b}\\\\pm\\\\sqrt{${D}}}{${a}}$`,\n    `$x=\\\\dfrac{${-2*b}\\\\pm\\\\sqrt{${D}}}{${a}}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $${fmtPoly(a, b, c)}=0$을 풀면?`,\n    choices, answer,\n    solution: `근의 공식에 대입하면 $x=\\\\dfrac{${-b}\\\\pm\\\\sqrt{${b*b}${fmtSign(-4*a*c)}}}{${2*a}}=\\\\dfrac{${-b}\\\\pm\\\\sqrt{${D}}}{${2*a}}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_806":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = pick([3, 5, 7]);\n  const A = randInt(1, 3);\n  const c = randInt(1, 4);\n                                          \n  const B = A * A + p * c;\n  return {\n    stem: `이차방정식 $\\\\dfrac{1}{4}x^{2}-${frac(A, 2*p)}x-${frac(c, 4*p)}=0$의 해를 $x=\\\\dfrac{A\\\\pm\\\\sqrt{B}}{${p}}$라고 할 때, $A+B$의 값을 구하시오.`,\n    choices: [], answer: String(A + B),\n    solution: `양변에 $${4*p}$를 곱하면 $${p}x^{2}-${2*A}x-${c}=0$이다.\\n근의 공식에서 $x=\\\\dfrac{${A}\\\\pm\\\\sqrt{${B}}}{${p}}$이므로 $A+B=${A+B}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_807":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = pick([-4, -3, -2, 2, 3, 4]);\n  const corr = `$x^{2}${fmtSign(-r)}x=0$`;\n  const dists = [\n    `$x^{2}${fmtSign(-r+1)}x${fmtSign(r)}=0$`,\n    `$x^{2}${fmtSign(r)}x-1=0$`,\n    `$(x-2)^{2}=x$`,\n    `$2x^{2}${fmtSign(-r)}x=1$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음 이차방정식 중 $x=${r}$를 해로 가지는 것을 고르시오.`,\n    choices, answer,\n    solution: `$x=${r}$을 대입하면 ${corr}이 참이 된다.\\n따라서 정답은 ${answer}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_808":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = pick([-3, -2, 2, 3]);\n  const r2 = pick([-5, -4, 4, 5]);\n  const a = -(r1 + r2);\n  const c = r1 * r2;                          \n  const off = c - 3 * a;\n  const corr = `$a=${a}$, $x=${r2}$`;\n  const dists = [\n    `$a=${-a}$, $x=${r2}$`,\n    `$a=${a}$, $x=${-r2}$`,\n    `$a=${a-2}$, $x=${-r2}$`,\n    `$a=${-a}$, $x=${-r2}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}+ax+3a${fmtSign(off)}=0$의 한 근이 $${r1}$일 때, 상수 $a$의 값과 다른 한 근을 고르시오.`,\n    choices, answer,\n    solution: `$x=${r1}$을 대입하면 $a=${a}$이다.\\n$x^{2}${fmtSign(a)}x${fmtSign(c)}=0$에서 $(${fmtLin(1, -r1)})(${fmtLin(1, -r2)})=0$이므로 다른 한 근은 $x=${r2}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_809":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(1, 4);\n  const c = randInt(3, 9);\n                                                                 \n  const ans = 4 * p;\n  const corr = `$${ans}$`;\n  const dists = [`$${-ans}$`, `$${-2*p}$`, `$${2*p}$`, `$${ans+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $2(x-${p})^{2}=x^{2}+${c}$의 두 근을 $a$, $b$라고 할 때, $a+b$의 값을 고르시오.`,\n    choices, answer,\n    solution: `전개하여 정리하면 $x^{2}-${4*p}x${fmtSign(2*p*p-c)}=0$이다.\\n따라서 두 근의 합 $a+b=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_810":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(1, 4);\n                                                                                               \n                                                                                                                 \n                                                                                        \n                                                                                               \n  const k0 = -randInt(2, 5);\n  const a = 2 - k0, b = 1 - k0;\n  const m = -(a + k0) / 2;                     \n  const ans = k0 + m;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-2}$`, `$${ans-1}$`, `$${ans+1}$`, `$${ans+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `상수 $k$에 대하여 이차방정식 $x^{2}+(${a}+k)x+k${fmtSign(b)}=0$이 중근 $x=m$을 가질 때, $k+m$의 값을 고르시오.`,\n    choices, answer,\n    solution: `중근을 가지려면 $(${a}+k)^{2}=4(k${fmtSign(b)})$이므로 $(k${fmtSign(-k0)})^{2}=0$, $k=${k0}$이다.\\n이때 $(x${fmtSign(-m)})^{2}=0$에서 $m=${m}$이므로 $k+m=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_811":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = pick([3, 5, 7]);\n  const c = pick([1, 3, 5]);\n                                                                                       \n  const bNum = p * p + 2 * c;\n  const corr = `$e=\\\\dfrac{${p}\\\\pm\\\\sqrt{${bNum}}}{2}$`;\n  const dists = [\n    `$a=\\\\dfrac{${p*p}}{4}$`,\n    `$b=\\\\dfrac{${bNum}}{4}$`,\n    `$c=\\\\dfrac{${p}}{2}$`,\n    `$d=\\\\pm\\\\dfrac{\\\\sqrt{${bNum}}}{2}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음은 완전제곱식을 이용하여 이차방정식 $2x^{2}+${2*p}x-${c}=0$을 푸는 과정이다.\\n$x^{2}+${p}x=\\\\dfrac{${c}}{2}$, $x^{2}+${p}x+a=b$, $(x+c)^{2}=b$, $x+c=d$, $x=e$\\n다음 중 옳지 않은 것을 고르시오.`,\n    choices, answer,\n    solution: `$x+\\\\dfrac{${p}}{2}=\\\\pm\\\\dfrac{\\\\sqrt{${bNum}}}{2}$이므로 $e=\\\\dfrac{-${p}\\\\pm\\\\sqrt{${bNum}}}{2}$이다.\\n따라서 옳지 않은 것은 ${answer}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_812":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n                                                              \n                                                                                              \n  const k = randInt(1, 4);\n  const A = 9, B = 81 + 8 * k;\n  const ans = B - 10 * A;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-2}$`, `$${ans-1}$`, `$${ans+1}$`, `$${ans+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `유리수 $A$, $B$에 대하여 이차방정식 $2(x-1)+\\\\dfrac{x^{2}+${k}}{3}=(x+1)(x-2)$의 해를 $x=\\\\dfrac{A\\\\pm\\\\sqrt{B}}{4}$라고 할 때, $B-10A$의 값을 고르시오.`,\n    choices, answer,\n    solution: `양변에 $3$을 곱해 정리하면 $2x^{2}-9x-${k}=0$이다.\\n$x=\\\\dfrac{9\\\\pm\\\\sqrt{${B}}}{4}$이므로 $A=9$, $B=${B}$, $B-10A=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_814":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 6);\n                                                                                    \n                                                                           \n                                                                                                 \n                                                                                 \n                                                                                   \n                                                                                                      \n                                                              \n  const k = randInt(4, 9);\n                                                                         \n                                                                                                                                                 \n                                                                                    \n                                                                                                                          \n  const kVal = randInt(3, 8);\n  const wRoot = kVal - 1;\n  const diff = kVal + 1;\n  return {\n    stem: `이차방정식 $x^{2}+(k-1)x-k=0$의 일차항의 계수와 상수항을 바꾸어 풀었더니 한 근이 $${wRoot}$이었다. 처음 이차방정식의 두 근의 차를 구하시오. (단, $k$는 상수)`,\n    choices: [], answer: String(diff),\n    solution: `바꾼 방정식 $x^{2}-kx+(k-1)=0$에 $x=${wRoot}$을 대입하면 $k=${kVal}$이다.\\n처음 방정식 $x^{2}+${kVal-1}x-${kVal}=0$에서 $(x-1)(x+${kVal})=0$이므로 두 근의 차는 $1-(-${kVal})=${diff}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_815":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = -randInt(2, 4), r2 = randInt(2, 5);\n  const lead = 2;\n  const a = 1 - lead * (r1 + r2);\n  const c1 = lead * r1 * r2;\n  const p = -randInt(3, 6);\n  const b = -(r2 * r2 + p * r2);\n  return {\n    stem: `상수 $a$, $b$에 대하여 이차방정식 $${lead}x^{2}-(a-1)x${fmtSign(c1)}=0$의 한 근이 $${r1}$이고, 다른 한 근은 $x^{2}${fmtSign(p)}x+b=0$의 근일 때, $ab$의 값을 구하시오.`,\n    choices: [], answer: String(a * b),\n    solution: `$x=${r1}$을 대입하면 $a=${a}$이고 다른 한 근은 $x=${r2}$이다.\\n$x=${r2}$를 두 번째 식에 대입하면 $b=${b}$이므로 $ab=${a*b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_816":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 5), b = randInt(2, 6);\n  const q1 = `ㄱ. $x^{2}=x+${a}$`;\n  const q2 = `ㄴ. $x^{2}-${b}x+${a}=x^{2}+${b}x$`;\n  const q3 = `ㄷ. $x(${a}x-${b})=x$`;\n  const q4 = `ㄹ. $(x+${a})^{2}=(x+${a})(x-${a})$`;\n  const corr = \"ㄱ, ㄷ\";\n  const dists = [\"ㄱ, ㄴ\", \"ㄴ, ㄷ\", \"ㄴ, ㄹ\", \"ㄷ, ㄹ\"];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음 <보기> 중에서 이차방정식인 것을 모두 짝지은 것을 고르시오.\\n<보기>\\n${q1}  ${q2}\\n${q3}  ${q4}`,\n    choices, answer,\n    solution: `ㄴ, ㄹ은 $x^{2}$ 항이 소거되므로 일차방정식이다.\\n따라서 이차방정식인 것은 ㄱ, ㄷ이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_817":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 5), s = -randInt(1, 4);\n  const corr = `$(${fmtLin(1, -s)})(${fmtLin(1, -r)})=0 [${r}]$`;\n  const dists = [\n    `$x^{2}-${r}x=0 [-${r}]$`,\n    `$x^{2}+${r+2}x+${r+1}=0 [1]$`,\n    `$-2x^{2}+5x+${r}=0 [2]$`,\n    `$3x^{2}-2x+${r+1}=0 [-1]$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: \"다음 중 [ ] 안의 수가 주어진 이차방정식의 해인 것을 고르시오.\",\n    choices, answer,\n    solution: `$x=${r}$을 대입하면 ${corr}이 성립한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_818":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = -2;\n  const p = randInt(2, 5);\n  const k = randInt(p + 2, p + 7);\n  const c = (k - p) * r * r + k * r;\n  return {\n    stem: `이차방정식 $(k-${p})x^{2}+kx${fmtSign(-c)}=0$의 한 해가 $x=${r}$일 때, $k$의 값을 구하시오.`,\n    choices: [], answer: String(k),\n    solution: `$x=${r}$을 대입하면 $4(k-${p})-2k${fmtSign(-c)}=0$이므로 $2k=${2*k}$, $k=${k}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_819":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const c = randInt(2, 5);\n  const d = c + randInt(1, 3);\n  const corr = `$${c}$`;\n  const dists = [`$-${c}$`, `$-${d}$`, `$${d}$`, `$1$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `두 이차방정식 $${fmtPoly(1, d-c, -c*d)}=0$, $x^{2}-${c*c}=0$을 동시에 만족하는 $x$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$(x+${d})(x-${c})=0$과 $(x+${c})(x-${c})=0$의 공통인 해는 $x=${c}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_820":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = pick([2, 3]), p = pick([3, 5]), q = randInt(2, 4);\n  const b = a * q + p, c = p * q;\n  const corr = `$x=-${q}$ 또는 $x=-\\\\dfrac{${p}}{${a}}$`;\n  const dists = [\n    `$x=${q}$ 또는 $x=\\\\dfrac{${p}}{${a}}$`,\n    `$x=${q}$ 또는 $x=-\\\\dfrac{${p}}{${a}}$`,\n    `$x=-${p}$ 또는 $x=-\\\\dfrac{${q}}{${a}}$`,\n    `$x=${p}$ 또는 $x=\\\\dfrac{${q}}{${a}}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $${fmtPoly(a, b, c)}=0$의 해를 고르시오.`,\n    choices, answer,\n    solution: `$(${a}x+${p})(x+${q})=0$이므로 $x=-${q}$ 또는 $x=-\\\\dfrac{${p}}{${a}}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_821":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), q = randInt(1, 4);\n  const corr = \"㉡, ㉢, ㉣\";\n  const dists = [\"㉠, ㉣\", \"㉡, ㉢\", \"㉡, ㉣\", \"㉠, ㉡, ㉢\"];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음 <보기> 중에서 해가 중근인 이차방정식을 모두 짝지은 것을 고르시오.\\n<보기>\\n㉠ $${p}x^{2}-x=x$  ㉡ $x^{2}+${2*q+1}x+\\\\dfrac{${(2*q+1)**2}}{4}=0$\\n㉢ $(x-1)(x-3)=2-2x$  ㉣ $x(x-${2*p})+${p*p-2}=-2$`,\n    choices, answer,\n    solution: `㉡ $(x+\\\\dfrac{${2*q+1}}{2})^{2}=0$, ㉢ $(x-1)^{2}=0$, ㉣ $(x-${p})^{2}=0$이므로 중근을 갖는 것은 ㉡, ㉢, ㉣이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_822":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(3, 6);\n  const a = randInt(6, 12);\n  const c = p * p - 2 * a;\n  const corr = `$${a}$`;\n  const dists = [`$${a-2}$`, `$${a-1}$`, `$${a+1}$`, `$${a+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}-${2*p}x+2a${fmtSign(c)}=0$이 중근을 가질 때, 상수 $a$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$2a${fmtSign(c)}=${p*p}$이어야 하므로 $2a=${2*a}$, $a=${a}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_823":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(1, 4);\n  const c = randInt(3, 9);\n  const A = k * k, B = c + k * k;\n  return {\n    stem: `다음은 완전제곱식을 이용하여 이차방정식을 푸는 과정이다. $A$, $B$가 유리수일 때, $A+B$의 값을 구하시오.\\n$x^{2}+${2*k}x-${c}=0$에서 $x^{2}+${2*k}x=${c}$, $x^{2}+${2*k}x+A=${c}+A$, $(x+${k})^{2}=B$`,\n    choices: [], answer: String(A + B),\n    solution: `양변에 $A=${A}$를 더하면 $(x+${k})^{2}=${B}$이므로 $B=${B}$, $A+B=${A+B}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_824":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const A = pick([3, 5, 7]);\n  const c = randInt(1, 5);\n  const B = A * A - 4 * c;\n  return {\n    stem: `이차방정식 $x^{2}-${A}x+${c}=0$의 근이 $x=\\\\dfrac{A\\\\pm\\\\sqrt{B}}{2}$이다. 유리수 $A$, $B$에 대하여 $A+B$의 값을 구하시오.`,\n    choices: [], answer: String(A + B),\n    solution: `근의 공식에서 $x=\\\\dfrac{${A}\\\\pm\\\\sqrt{${B}}}{2}$이므로 $A=${A}$, $B=${B}$, $A+B=${A+B}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_825":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const b = pick([3, 5, 7]);\n  const c = randInt(1, 5);\n  const A = -b, B = b * b + 8 * c;\n  return {\n    stem: `이차방정식 $2x^{2}+${b}x-${c}=0$의 근이 $x=\\\\dfrac{A\\\\pm\\\\sqrt{B}}{4}$이다. 유리수 $A$, $B$에 대하여 $A+B$의 값을 구하시오.`,\n    choices: [], answer: String(A + B),\n    solution: `근의 공식에서 $x=\\\\dfrac{${A}\\\\pm\\\\sqrt{${B}}}{4}$이므로 $A+B=${A+B}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_826":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(1, 3);\n                                                                   \n  const corr = `$x=-\\\\dfrac{2}{3}$ 또는 $x=1$`;\n  const dists = [\n    `$x=-2$ 또는 $x=\\\\dfrac{1}{3}$`,\n    `$x=-1$ 또는 $x=\\\\dfrac{2}{3}$`,\n    `$x=-\\\\dfrac{2}{3}$ 또는 $x=\\\\dfrac{1}{3}$`,\n    `$x=-\\\\dfrac{1}{3}$ 또는 $x=1$`\n  ];\n                                                                    \n                                                                                                \n                                                                              \n                                                                       \n                                                                                       \n                                                                           \n                                                                                   \n  const c1 = randInt(2, 5);\n                                                                 \n                                                                                                   \n                                                                                                         \n                                                                                                              \n                                                                                          \n                                                              \n  const opts = [\n    {rhs: `(x+1)(x+2)+4`, r1: `-\\\\dfrac{2}{3}`, r2: `1`, f: `(3x+2)(x-1)=0`},\n    {rhs: `(x+2)(x+3)`, r1: `-\\\\dfrac{1}{3}`, r2: `2`, f: `(3x+1)(x-2)=0`},\n    {rhs: `(x+1)(x+4)+2`, r1: `-1`, r2: `\\\\dfrac{2}{3}`, f: `(x+1)(3x-2)=0`}\n  ];\n  const o = pick(opts);\n  const cStr = `$x=${o.r1}$ 또는 $x=${o.r2}$`;\n  const dList = [`$x=-2$ 또는 $x=\\\\dfrac{1}{3}$`, `$x=-\\\\dfrac{2}{3}$ 또는 $x=\\\\dfrac{1}{3}$`, `$x=-\\\\dfrac{1}{3}$ 또는 $x=1$`, `$x=-1$ 또는 $x=2$`].filter(s => s !== cStr);\n  const res = makeChoices(cStr, dList);\n  return {\n    stem: `이차방정식 $\\\\dfrac{x^{2}+x}{2}+1=\\\\dfrac{${o.rhs}}{5}$의 해를 고르시오.`,\n    choices: res.choices, answer: res.answer,\n    solution: `양변에 $10$을 곱해 정리하면 $${o.f}$이므로 ${cStr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_827":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const w = pick([1, 2, 3, 4]);\n  const a = randInt(10, 16) + w, b = randInt(16, 24) + w;\n  const area = (a - w) * (b - w);\n  const corr = `$${w}\\\\,\\\\mathrm{m}$`;\n  const dists = [1,2,3,4,5,6].filter(v => v !== w).slice(0, 4).map(v => `$${v}\\\\,\\\\mathrm{m}$`);\n  const { choices, answer } = makeChoices(corr, dists);\n  const W = 220, H = Math.round(W * a / b);\n  const pw = Math.max(10, Math.round(W * w / b));\n  const fig = PT.svg(310, H + 56,\n    `<rect x=\"35\" y=\"16\" width=\"${W}\" height=\"${H}\" fill=\"#ccc\" stroke=\"#111\" stroke-width=\"1.5\"/>` +\n    `<rect x=\"${35+Math.round(W*0.6)}\" y=\"16\" width=\"${pw}\" height=\"${H}\" fill=\"white\"/>` +\n    `<rect x=\"35\" y=\"${16+Math.round(H*0.42)}\" width=\"${W}\" height=\"${pw}\" fill=\"white\"/>` +\n    `<rect x=\"35\" y=\"16\" width=\"${W}\" height=\"${H}\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.5\"/>` +\n    PT.text(35 + W/2, 16 + H + 18, `${b} m`, {fs:13}) +\n    PT.text(35 + W + 22, 16 + H/2, `${a} m`, {fs:13})\n  );\n  return {\n    stem: `다음 그림과 같이 가로의 길이가 $${b}\\\\,\\\\mathrm{m}$이고, 세로의 길이가 $${a}\\\\,\\\\mathrm{m}$인 직사각형 모양의 잔디밭에 폭이 일정한 산책로를 만들려고 한다. 잔디밭의 넓이가 $${area}\\\\,\\\\mathrm{m}^{2}$가 되도록 하려면 산책로의 폭은 얼마로 해야 하는지 고르시오.`,\n    choices, answer,\n    solution: `산책로의 폭을 $x\\\\,\\\\mathrm{m}$라 하면 $(${b}-x)(${a}-x)=${area}$이다.\\n$x^{2}-${a+b}x+${a*b-area}=0$, $(x-${w})(x-${a+b-w})=0$이고 $0<x<${a}$이므로 $x=${w}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_828":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 5);\n  const corr = `$(${a}x+1)^{2}=${a}x^{2}$`;\n  const dists = [\n    `$x^{2}+${a}=x^{2}$`,\n    `$x(x^{2}-${a})=4x^{2}-x$`,\n    `$5(2x-1)=7+${a}x$`,\n    `$x^{2}+x=(x-2)(x+5)$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: \"다음 중 $x$에 대한 이차방정식을 고르시오.\",\n    choices, answer,\n    solution: `${corr}을 정리하면 $${a*a-a}x^{2}+${2*a}x+1=0$이므로 $x$에 대한 이차방정식이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_829":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = pick([-3, -2, 2, 3]);\n  const a = pick([2, 3]);\n  const corr = `$${a}x^{2}=${a*r*r} [${r}]$`;\n  const dists = [\n    `$2x^{2}+3x-1=0 [-1]$`,\n    `$x^{2}-5x+6=0 [4]$`,\n    `$x^{2}+6x+9=0 [3]$`,\n    `$4x^{2}-11x-3=0 [-3]$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: \"다음 중 [ ] 안의 수가 주어진 이차방정식의 해인 것을 고르시오.\",\n    choices, answer,\n    solution: `$x=${r}$을 대입하면 $${a}\\\\times(${r})^{2}=${a*r*r}$이 성립한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_830":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 4);\n  const a = randInt(-6, -2);\n                                                \n  const c = (r - 3) * a - r * r;\n                                       \n  const rVal = pick([2, 4]);\n  const cVal = (rVal - 3) * a - rVal * rVal;\n  const corr = `$${a}$`;\n  const dists = [`$${a-2}$`, `$${a-1}$`, `$${a+1}$`, `$${a+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}-ax+3a${fmtSign(-cVal)}=0$의 한 해가 $x=${rVal}$일 때, $a$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$x=${rVal}$을 대입하면 $${rVal*rVal}${fmtSign(3-rVal)}a${fmtSign(-cVal)}=0$이므로 $a=${a}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_831":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = randInt(3, 5);\n                                                                                                                               \n                                                                                  \n  const k = randInt(2, 4);\n  const r = k + 1;\n  const a = -r * r;\n  const other = k * r;\n  const corr = `$x=${other}$`;\n  const dists = [`$x=${-other}$`, `$x=${-r}$`, `$x=${other-2}$`, `$x=${other+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}+ax-${k}a=0$의 한 근이 $x=${r}$일 때, 다른 한 근을 고르시오.`,\n    choices, answer,\n    solution: `$x=${r}$을 대입하면 $a=${a}$이고, 방정식 $x^{2}${a}x+${k*r*r}=0$에서 $(x-${r})(x-${other})=0$이므로 다른 한 근은 $x=${other}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_832":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(2, 6);\n  const p = randInt(2, 6);\n                                                               \n  return {\n    stem: `이차방정식 $x^{2}+(a-${k})x+${p*p}=0$이 중근을 갖도록 하는 모든 $a$의 값의 합을 구하시오.`,\n    choices: [], answer: String(2 * k),\n    solution: `$a-${k}=\\\\pm${2*p}$이므로 $a=${k+2*p}$ 또는 $a=${k-2*p}$이다.\\n모든 $a$의 값의 합은 $${2*k}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_833":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5);\n                                                     \n  const q = pick([3, 5, 7, 10, 11]);\n                            \n  const b = -2 * p, c = p * p - q;\n  const corr = `$0$`;\n  const dists = [`$-${2*p*q}$`, `$-${p*q}$`, `$${p*q}$`, `$${2*p*q}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $${fmtPoly(1, b, c)}=0$을 $(x+a)^{2}=b$의 꼴로 고쳐서 구한 해가 $x=c\\\\pm\\\\sqrt{d}$일 때, 유리수 $a$, $b$, $c$, $d$에 대하여 $ab+cd$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$(x-${p})^{2}=${q}$에서 $a=-${p}$, $b=${q}$이고 $x=${p}\\\\pm\\\\sqrt{${q}}$이므로 $c=${p}$, $d=${q}$이다.\\n$ab+cd=${-p*q}+${p*q}=0$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_834":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const B = randInt(2, 5);\n  const c = randInt(1, B * B - 1);\n  const A = B * B, C = B * B - c;\n  return {\n    stem: `다음은 완전제곱식을 이용하여 이차방정식 $x^{2}+${2*B}x+${c}=0$의 해를 구하는 과정이다.\\n$x^{2}+${2*B}x=-${c}$, $x^{2}+${2*B}x+A=-${c}+A$, $(x+B)^{2}=C$, $x+B=\\\\pm\\\\sqrt{C}$\\n이때 $A+B+C$의 값을 구하시오.`,\n    choices: [], answer: String(A + B + C),\n    solution: `$A=${A}$, $B=${B}$, $C=${A}-${c}=${C}$이므로 $A+B+C=${A+B+C}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_835":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5);\n  const q = pick([3, 5, 6, 7, 10]);\n  const k = p * p - q;\n  const corr = `$${k}$`;\n  const dists = [`$${k-2}$`, `$${k-1}$`, `$${k+1}$`, `$${k+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}-${2*p}x+k=0$을 완전제곱식을 이용하여 풀었더니 해가 $x=${p}\\\\pm\\\\sqrt{${q}}$이었다. 이때 상수 $k$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$(x-${p})^{2}=${q}$에서 $${fmtPoly(1, -2*p, k)}=0$이므로 $k=${k}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_836":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5);\n  const halfA = randInt(1, 3);\n  const a = 2 * halfA;\n  const r1 = p - halfA, b = p + halfA;\n  return {\n    stem: `양수 $a$에 대하여 $4(x-${p})^{2}=a^{2}$의 해가 $x=${r1}$ 또는 $x=b$일 때, $a+b$의 값을 구하시오.`,\n    choices: [], answer: String(a + b),\n    solution: `$x-${p}=\\\\pm\\\\dfrac{a}{2}$에서 $${r1}=${p}-\\\\dfrac{a}{2}$이므로 $a=${a}$이고 $b=${p}+\\\\dfrac{${a}}{2}=${b}$이다.\\n따라서 $a+b=${a+b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_837":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const A = pick([3, 5, 7]);\n  const c = randInt(1, 5);\n                                                      \n  const B = A * A + 4 * c;\n  return {\n    stem: `이차방정식 $4x^{2}-${2*A}x-${c}=0$의 해가 $x=\\\\dfrac{A\\\\pm\\\\sqrt{B}}{4}$이다. 유리수 $A$, $B$에 대하여 $A+B$의 값을 구하시오.`,\n    choices: [], answer: String(A + B),\n    solution: `근의 공식에서 $x=\\\\dfrac{${A}\\\\pm\\\\sqrt{${B}}}{4}$이므로 $A+B=${A+B}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_838":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const b = pick([3, 5, 7]);\n  const a = randInt(1, 5);\n  const rad = b * b - 8 * a;                 \n  const aVal = rad > 0 ? a : 1;\n  const radVal = b * b - 8 * aVal;\n  return {\n    stem: `이차방정식 $2x^{2}-${b}x+a=0$의 해가 $x=\\\\dfrac{b\\\\pm\\\\sqrt{${radVal}}}{4}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,\n    choices: [], answer: String(aVal + b),\n    solution: `근의 공식에서 $x=\\\\dfrac{${b}\\\\pm\\\\sqrt{${b*b}-8a}}{4}$이므로 $b=${b}$, $${b*b}-8a=${radVal}$에서 $a=${aVal}$이다.\\n$a+b=${aVal+b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_839":"return (function() {\n  const k = 2 + Math.floor(Math.random() * 3);\n  const c = 1 + Math.floor(Math.random() * 5);\n  const p = Math.ceil(2 * Math.sqrt(k * c)) + Math.floor(Math.random() * 3);\n  const d = 1 + Math.floor(Math.random() * 5);\n  const answer = 2 * (-c) + d;\n\n  return {\n    stem: `이차방정식 $${k}x^{2}-${p}x+${c}=0$의 한 해가 $a$일 때, $${2 * k}a^{2}-${2 * p}a+${d}$의 값을 구하시오.`,\n    choices: [],\n    answer: String(answer),\n    solution: `판별식 $${p}^{2}-4\\\\cdot${k}\\\\cdot${c}\\\\geq0$이므로 실수인 해가 존재한다. $${k}a^{2}-${p}a=-${c}$이므로 $${2 * k}a^{2}-${2 * p}a+${d}=2(-${c})+${d}=${answer}$이다.`\n  };\n})();","fc2_840":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const d = randInt(5, 18);\n  const sum = d * d + (d + 1) ** 2 + (d + 2) ** 2;\n  return {\n    stem: `가족과 함께 $1$월에 $2$박 $3$일 동안 여행을 가기로 하였다. $3$일간의 날짜를 제곱하여 모두 더하였더니 $${sum}$일 때, 출발 날짜는 $1$월 며칠인지 구하시오.`,\n    choices: [], answer: String(d),\n    solution: `출발 날짜를 $x$일이라 하면 $x^{2}+(x+1)^{2}+(x+2)^{2}=${sum}$이다.\\n정리하면 $x^{2}+2x-${d*(d+2)}=0$, $(x+${d+2})(x-${d})=0$이므로 $x=${d}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_841":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(2, 4);\n  const a = randInt(-5, -2), b = randInt(-4, 4);\n                                                           \n  const p = randInt(-3, 3), q = p - 2 * k * a, r = -2 * k * b;\n  return {\n    stem: `등식 $${fmtPoly(k, p, 0)}=${fmtPoly(-k, q, r)}$을 $x^{2}+ax+b=0$의 꼴로 나타낼 때, $a+b$의 값을 구하시오.`,\n    choices: [], answer: String(a + b),\n    solution: `모두 좌변으로 이항하고 $${2*k}$로 나누면 $${fmtPoly(1, a, b)}=0$이다.\\n$a=${a}$, $b=${b}$이므로 $a+b=${a+b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_842":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), q = randInt(1, 4);\n  const corr = `$1$`;\n  const dists = [`$-1$`, `$0$`, `$2$`, `$3$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `$(x-${p})(x+${q})=ax^{2}-2x+1$이 $x$에 대한 이차방정식이 되도록 할 때, 다음 중 $a$의 값이 될 수 없는 것을 고르시오.`,\n    choices, answer,\n    solution: `좌변의 $x^{2}$의 계수는 $1$이므로 이차방정식이 되려면 $a\\\\neq1$이어야 한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_843":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(2, 7);\n  const corr = `$-${k}$`;\n  const dists = [`$-${k+2}$`, `$-${k-1}$`, `$${k-1}$`, `$${k}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}+${k}x-1=0$의 한 해를 $a$라고 할 때, $a-\\\\dfrac{1}{a}$의 값을 고르시오. (단, $a\\\\neq0$)`,\n    choices, answer,\n    solution: `$a^{2}+${k}a-1=0$의 양변을 $a$로 나누면 $a+${k}-\\\\dfrac{1}{a}=0$이므로 $a-\\\\dfrac{1}{a}=-${k}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_844":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = -randInt(1, 3), r2 = randInt(2, 5);\n                                                             \n  const a = -2 * (r1 + r2) - 4;\n  const b = 2 * a - 2 * r1 * r2;\n  const corr = `$${a+b}$`;\n  const dists = [`$${a+b-3}$`, `$${a+b+3}$`, `$${a-b}$`, `$${-a-b}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $(x+2)(2x+a)=b$의 해가 $x=${r1}$ 또는 $x=${r2}$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$2(x${fmtSign(-r1)})(x${fmtSign(-r2)})=2x^{2}${fmtSign(-2*(r1+r2))}x${fmtSign(2*r1*r2)}$이므로 $a=${a}$, $b=${b}$, $a+b=${a+b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_845":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = -randInt(1, 3), r2 = randInt(2, 5);\n                                                                                  \n                                                                                           \n                                                                                               \n  const k = pick([2, 3]);\n  const r1v = k === 2 ? -2 : -3;                                                                        \n  const r1f = -2;\n  const r2f = randInt(2, 6);\n  return {\n    stem: `이차방정식 $${fmtPoly(1, -(r1f+r2f), r1f*r2f)}=0$의 두 해 중에서 작은 해가 이차방정식 $x^{2}-ax+2a=0$의 한 해라고 할 때, $a$의 값을 구하시오.`,\n    choices: [], answer: \"-1\",\n    solution: `작은 해는 $x=-2$이므로 $x^{2}-ax+2a=0$에 대입하면 $4+4a=0$, $a=-1$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_846":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(3, 8);\n  const k = randInt(1, 4);\n                                                                                                       \n                                              \n  const corr = `$${k}$`;\n  const dists = [`$-${k}$`, `$-1$`, `$${k+1}$`, `$${k+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}+${p}x=mx+${p}m$이 중근을 가질 때, 이차방정식 $mx^{2}-${k}mx+3=0$의 두 근의 합을 고르시오.`,\n    choices, answer,\n    solution: `$x^{2}+(${p}-m)x-${p}m=0$이 중근을 가지므로 $(${p}+m)^{2}=0$, $m=-${p}$이다.\\n$-${p}x^{2}+${k*p}x+3=0$의 두 근의 합은 $${k}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_847":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = -randInt(2, 4);\n  const b = randInt(3, 6);                  \n                                                  \n                                                                                 \n  const k = randInt(2, 4);\n  const c = -(a * a - (k + 1) * a);\n  return {\n    stem: `직선 $x-${k}y=a$가 제$3$사분면 위의 점 $(a^{2}-${c},\\\\, a)$를 지날 때, $a$의 값을 구하시오.`,\n    choices: [], answer: String(a),\n    solution: `점을 대입하면 $a^{2}-${k+1}a-${c}=0$, $(a${fmtSign(-a)})(a${fmtSign(-(k+1-a))})=0$이다.\\n제$3$사분면 위의 점이므로 $a<0$에서 $a=${a}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_848":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const A = randInt(2, 6), B = pick([7, 11, 13, 15, 17]);\n  const ans = B - A;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-2}$`, `$${ans-1}$`, `$${ans+1}$`, `$${ans+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `유리수 $A$, $B$에 대하여 이차방정식 $(x-A)^{2}=${B}$의 해가 $x=${A}\\\\pm\\\\sqrt{B}$일 때, $B-A$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$x=A\\\\pm\\\\sqrt{${B}}$이므로 $A=${A}$, $B=${B}$, $B-A=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_849":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = pick([2, 3, 4]), p = randInt(2, 6), halfDiff = randInt(2, 5);\n  const a = k * halfDiff * halfDiff;\n  return {\n    stem: `이차방정식 $${k}(x-${p})^{2}=a$의 두 해의 차가 $${2*halfDiff}$가 되기 위한 양수 $a$의 값을 구하시오.`,\n    choices: [], answer: String(a),\n    solution: `$x=${p}\\\\pm\\\\sqrt{\\\\dfrac{a}{${k}}}$에서 두 해의 차가 $2\\\\sqrt{\\\\dfrac{a}{${k}}}=${2*halfDiff}$이므로 $a=${a}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_850":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const c = randInt(2, 5);\n                                                                        \n                                                                                                         \n  const p = pick([2, 3]);\n  const sum = 2 * p + 1;\n  const corr = `$${sum}$`;\n  const dists = [`$-${sum}$`, `$-${p}$`, `$${p}$`, `$${sum-2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `$x$에 대한 이차방정식 $(${p}x-k)^{2}+(x-3)(x+k)=-x(k+${c})$의 한 근이 $x=1$일 때, 모든 상수 $k$의 값의 합을 고르시오.`,\n    choices, answer,\n    solution: `$x=1$을 대입해 정리하면 $k^{2}-${sum}k+${p*p-2+c}=0$이다.\\n따라서 모든 $k$의 값의 합은 $${sum}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_851":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const A = randInt(2, 5);\n  const p = randInt(2, 4);\n                                                     \n  const B = p * p + A;\n  const ans = A + B;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-3}$`, `$${ans-2}$`, `$${ans-1}$`, `$${ans+1}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `정수 $A$, $B$에 대하여 이차방정식 $Ax^{2}-${2*p}x-1=0$의 해가 $x=\\\\dfrac{${p}\\\\pm\\\\sqrt{B}}{${A}}$일 때, $A+B$의 값을 고르시오.`,\n    choices, answer,\n    solution: `근의 공식에서 $x=\\\\dfrac{${p}\\\\pm\\\\sqrt{${p*p}+A}}{A}$이므로 $A=${A}$, $B=${B}$, $A+B=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_852":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 4), r1 = r + 1, r2 = -randInt(2, 4);\n                                                \n  return {\n    stem: `두 이차방정식 $\\\\dfrac{1}{6}x^{2}${fmtSign(-(r+r1))=== '+0' ? '' : (-(r+r1)===0?'':`+${frac(-(r+r1),6)}x`).replace(/\\+-/g,'-')}+${frac(r*r1,6)}=0$, $0.1x^{2}${fmtSign(-(r+r2))==='0'?'':`${(-(r+r2)*0.1)>=0?'+':''}${(-(r+r2)*0.1).toFixed(1)}x`}${((r*r2)*0.1)>=0?'+':''}${(r*r2*0.1).toFixed(1)}=0$의 공통인 해를 구하시오.`,\n    choices: [], answer: String(r),\n    solution: `두 식을 정리하면 $(x-${r})(x-${r1})=0$과 $(x-${r})(x${fmtSign(-r2)})=0$이므로 공통인 해는 $${r}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_853":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 5);\n  const corr = \"ㄱ, ㄷ, ㄹ\";\n  const dists = [\"ㄱ, ㄴ\", \"ㄴ, ㄹ\", \"ㄱ, ㄴ, ㄷ\", \"ㄴ, ㄷ, ㄹ\"];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음 <보기>에서 이차방정식인 것을 모두 고른 것을 고르시오.\\n<보기>\\nㄱ. $x^{2}-${a}x+2=0$  ㄴ. $2x-1=${a}$\\nㄷ. $-${a}x+4=x^{2}$  ㄹ. $3x(x-1)=2x^{2}+${a}$`,\n    choices, answer,\n    solution: `ㄴ은 일차방정식이고 ㄱ, ㄷ, ㄹ은 정리하면 $x^{2}$의 계수가 $0$이 아니므로 이차방정식이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_854":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = -randInt(1, 2), r2 = pick([-2, -1, 1, 2].filter(v => v !== r1));\n  const b = -(r1 + r2), c = r1 * r2;\n  return {\n    stem: `$x$의 값이 $-2$, $-1$, $0$, $1$, $2$일 때, 이차방정식 $${fmtPoly(1, b, c)}=0$의 모든 해의 합을 구하시오.`,\n    choices: [], answer: String(r1 + r2),\n    solution: `$(${fmtLin(1, -r1)})(${fmtLin(1, -r2)})=0$이므로 두 해는 $${r1}$, $${r2}$이고 합은 $${r1+r2}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_855":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 4), b = randInt(2, 5);\n  const a = -(r * r + b * r);\n  return {\n    stem: `이차방정식 $x^{2}+${b}x+a=0$의 한 근이 $x=${r}$일 때, 상수 $a$의 값을 구하시오.`,\n    choices: [], answer: String(a),\n    solution: `$x=${r}$을 대입하면 $${r*r}+${b*r}+a=0$이므로 $a=${a}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_856":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(2, 5);\n  const corr = `$${k}$`;\n  const dists = [`$-${k}$`, `$0$`, `$1$`, `$${k+1}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `$ax^{2}+2x-1=${k}(x-1)^{2}$이 $x$에 관한 이차방정식이 되도록 할 때, 상수 $a$의 값이 될 수 없는 것을 고르시오.`,\n    choices, answer,\n    solution: `우변의 $x^{2}$의 계수가 $${k}$이므로 $a\\\\neq ${k}$이어야 한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_857":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = pick([2, 3, 4]), r = randInt(2, 4);\n                                               \n  const b = a * r - 1, c = -r;\n  const corr = `$x=-${r}$ 또는 $x=\\\\dfrac{1}{${a}}$`;\n  const dists = [\n    `$x=-${r}$ 또는 $x=${a}$`,\n    `$x=\\\\dfrac{1}{${a}}$ 또는 $x=${r}$`,\n    `$x=\\\\dfrac{2}{${a}}$ 또는 $x=${r}$`,\n    `$x=-\\\\dfrac{1}{${a}}$ 또는 $x=${r}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $${fmtPoly(a, b, c)}=0$의 해를 고르시오.`,\n    choices, answer,\n    solution: `$(${a}x-1)(x+${r})=0$이므로 $x=-${r}$ 또는 $x=\\\\dfrac{1}{${a}}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_858":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = randInt(3, 6), r2 = randInt(1, r1 - 1);\n  const a = -(r1 + r2);\n  const c = r1 * r2;                        \n  const off = -2 * a - c;\n  const corr = `$x=${r2}$`;\n  const dists = [`$x=-${r1}$`, `$x=-${r2}$`, `$x=${r2+2}$`, `$x=${r1+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `상수 $a$에 대하여 이차방정식 $x^{2}+ax-2a${fmtSign(-off)}=0$의 한 근이 $x=${r1}$일 때, 다른 한 근을 고르시오.`,\n    choices, answer,\n    solution: `$x=${r1}$을 대입하면 $a=${a}$이고 $x^{2}${a}x+${c}=0$에서 $(x-${r1})(x-${r2})=0$이므로 다른 한 근은 $x=${r2}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_859":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(3, 6);\n  const m = p + 1;\n  const corr = `$${m}$`;\n  const dists = [`$${m-4}$`, `$${m-3}$`, `$${m-2}$`, `$${m-1}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}+2(m-1)x+${p*p}=0$이 중근을 갖도록 하는 양수 $m$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$(m-1)^{2}=${p*p}$이므로 양수 $m=${m}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_860":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = pick([2, 3]);\n  const r = randInt(2, 5);\n  const a = -2 * k * r, b = k * r * r;\n  const ans = a + b;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-8}$`, `$${ans-4}$`, `$${ans+4}$`, `$${ans+8}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `상수 $a$, $b$에 대하여 이차방정식 $${k}x^{2}+ax+b=0$의 중근이 $x=${r}$일 때, $a+b$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$${k}(x-${r})^{2}=${k}x^{2}${a}x+${b}=0$이므로 $a=${a}$, $b=${b}$, $a+b=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_861":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 5), r1 = -randInt(1, 3), r2 = r + randInt(2, 4);\n  const a = 3;\n  return {\n    stem: `두 이차방정식 $${fmtPoly(a, -a*(r+r1), a*r*r1)}=0$, $${fmtPoly(1, -(r+r2), r*r2)}=0$을 동시에 만족시키는 $x$의 값을 구하시오.`,\n    choices: [], answer: String(r),\n    solution: `두 식을 인수분해하면 $${a}(x-${r})(x${fmtSign(-r1)})=0$과 $(x-${r})(x-${r2})=0$이므로 공통인 해는 $${r}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_862":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const b = randInt(2, 5);\n  const c = pick([3, 5, 7, 11]);\n  const ga = b * b, na = b * b, da = b, ra = b * b + c;\n  const ans = ga + na + da + ra;\n  const fig = PT.svg(360, 195,\n    `<rect x=\"10\" y=\"8\" width=\"340\" height=\"178\" fill=\"white\" stroke=\"#222\" stroke-width=\"1.3\"/>` +\n    PT.text(180, 36, `x² + ${2*b}x = ${c}`, {fs:15}) +\n    PT.text(180, 74, `x² + ${2*b}x + (가) = ${c} + (나)`, {fs:15}) +\n    PT.text(180, 112, `(x + (다))² = (라)`, {fs:15}) +\n    PT.text(180, 150, `x = -(다) ± √(라)`, {fs:15})\n  );\n  return {\n    stem: `다음은 완전제곱식을 이용하여 이차방정식 $x^{2}+${2*b}x-${c}=0$을 푸는 과정이다. (가)~(라)에 알맞은 수의 합을 구하시오.`,\n    choices: [], answer: String(ans),\n    solution: `(가)$=${ga}$, (나)$=${na}$, (다)$=${da}$, (라)$=${ra}$이므로 합은 $${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_863":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), q = randInt(3, 12);\n  const c = q - p * p;\n  return {\n    stem: `상수 $a$, $b$에 대하여 이차방정식 $x^{2}-${2*p}x=${c}$을 $(x+a)^{2}=b$의 꼴로 나타낼 때, $a+b$의 값을 구하시오.`,\n    choices: [], answer: String(-p + q),\n    solution: `$(x-${p})^{2}=${q}$이므로 $a=-${p}$, $b=${q}$, $a+b=${-p+q}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_864":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), q = pick([2, 3, 5, 7]);\n  const a = -2 * p, b = p * p - q;\n  const ans = a + b;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-2}$`, `$${ans+2}$`, `$${ans+4}$`, `$${-ans}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `상수 $a$, $b$에 대하여 이차방정식 $x^{2}+ax+b=0$을 제곱근을 이용하여 풀었더니 해가 $x=${p}\\\\pm\\\\sqrt{${q}}$이었다. 이때 $a+b$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$(x-${p})^{2}=${q}$에서 $x^{2}${a}x${fmtSign(b)}=0$이므로 $a+b=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_865":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = pick([2, 3]), p = -randInt(2, 4), q = pick([3, 5, 7]);\n  const ans = p - q;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-2}$`, `$${ans+2}$`, `$${-ans}$`, `$${p+q}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `유리수 $p$, $q$에 대하여 이차방정식 $${k}(x${fmtSign(-p)})^{2}-${k*q}=0$의 해가 $x=p\\\\pm\\\\sqrt{q}$일 때, $p-q$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$x=${p}\\\\pm\\\\sqrt{${q}}$이므로 $p=${p}$, $q=${q}$, $p-q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_866":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = pick([2, 3]), b = pick([5, 7]), c = -pick([1, 2]);\n  const D = b * b - 4 * a * c;\n  const corr = `$x=\\\\dfrac{-${b}\\\\pm\\\\sqrt{${D}}}{${2*a}}$`;\n  const dists = [\n    `$x=\\\\dfrac{${b}\\\\pm\\\\sqrt{${D}}}{${2*a}}$`,\n    `$x=\\\\dfrac{${b}\\\\pm\\\\sqrt{${b*b+4*a*c}}}{${2*a}}$`,\n    `$x=\\\\dfrac{-${b}\\\\pm\\\\sqrt{${b*b+4*a*c}}}{${2*a}}$`,\n    `$x=\\\\dfrac{-${b}\\\\pm\\\\sqrt{${D}}}{${a}}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $${a}x^{2}+${b}x${c}=0$의 해를 고르시오.`,\n    choices, answer,\n    solution: `근의 공식에서 $x=\\\\dfrac{-${b}\\\\pm\\\\sqrt{${D}}}{${2*a}}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_867":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const A = -randInt(2, 4);\n  const c = randInt(1, 3);\n                                                                         \n  const B = 4 + 8 + c;\n  return {\n    stem: `유리수 $A$, $B$에 대하여 이차방정식 $(x+2)(x-4)=-6x+${c}$의 해가 $x=A\\\\pm\\\\sqrt{B}$일 때, $A+B$의 값을 구하시오.`,\n    choices: [], answer: String(-2 + B),\n    solution: `정리하면 $x^{2}+4x-${8+c}=0$이고 $x=-2\\\\pm\\\\sqrt{${B}}$이므로 $A+B=${-2+B}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_868":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 5);\n  const corr = `$(x+${a})^{2}=x^{2}$`;\n  const dists = [\n    `$x(x-${a})=0$`,\n    `$x^{2}+3x=3x+${a}$`,\n    `$x^{2}=${a}(x+6)$`,\n    `$2x^{2}-x-${a}=0$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: \"다음 중 이차방정식이 아닌 것을 고르시오.\",\n    choices, answer,\n    solution: `${corr}을 정리하면 $${2*a}x+${a*a}=0$으로 일차방정식이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_869":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 4), b = randInt(1, 3), c = randInt(2, 6);\n                                                   \n  const p = a - 1, q = -a * b, r = -c;\n  return {\n    stem: `이차방정식 $${a}x(x-${b})=x^{2}+${c}$를 $px^{2}+qx+r=0$의 꼴로 나타낼 때, 상수 $p$, $q$, $r$에 대하여 $p+q+r$의 값을 구하시오.`,\n    choices: [], answer: String(p + q + r),\n    solution: `정리하면 $${fmtPoly(p, q, r)}=0$이므로 $p+q+r=${p+q+r}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_870":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 5);\n  const corr = `$2x^{2}-${2*r+1}x+${r}=0 [${r}]$`;\n  const dists = [\n    `$x^{2}-6x=0 [-6]$`,\n    `$x^{2}-5x-14=0 [-7]$`,\n    `$x^{2}-x-20=0 [4]$`,\n    `$x^{2}+7x+6=0 [-2]$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: \"다음 중 [ ] 안의 수가 주어진 이차방정식의 해인 것을 고르시오.\",\n    choices, answer,\n    solution: `$x=${r}$을 대입하면 ${corr}이 참이 된다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_871":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = pick([2, 3, 4]), b = k + 2;\n  const corr = `$${b}$`;\n  const dists = [`$${b-3}$`, `$${b-2}$`, `$${b-1}$`, `$${b+1}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `$(a-2)x^{2}-3=(${k}x+1)(x-3)$이 $x$에 대한 이차방정식이 되도록 하는 상수 $a$의 값이 될 수 없는 것을 고르시오.`,\n    choices, answer,\n    solution: `우변의 $x^{2}$ 계수가 $${k}$이므로 $a-2\\\\neq ${k}$, 즉 $a\\\\neq ${b}$이어야 한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_872":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n                                                                                                           \n  const r1 = -randInt(1, 3), r2 = randInt(4, 10);\n                                                                                  \n                                                                     \n  const a = (r1 + r2) - 2, b = -(r1 * r2 + 4);\n  return {\n    stem: `이차방정식 $2(x+1)(x-2)=${fmtPoly(1, a, b)}$의 두 근 중 큰 근을 구하시오.`,\n    choices: [], answer: String(r2),\n    solution: `정리하면 $${fmtPoly(1, -(r1+r2), r1*r2)}=0$, $(${fmtLin(1,-r1)})(${fmtLin(1,-r2)})=0$이므로 큰 근은 $${r2}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_873":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const lead = pick([2, 3]), r1 = randInt(2, 4), num = pick([1, 3, 5]);\n                                                                      \n  const b = -(lead * r1 + num), c = num * r1;\n  const corr = `$x=${frac(num, lead)}$`;\n  const dists = [\n    `$x=-${frac(num, lead)}$`,\n    `$x=-1$`,\n    `$x=1$`,\n    `$x=${r1+1}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `상수 $a$에 대하여 이차방정식 $(a-1)x^{2}${b}x+${c}=0$의 한 근이 $x=${r1}$일 때, 다른 한 근을 고르시오.`,\n    choices, answer,\n    solution: `$x=${r1}$을 대입하면 $a-1=${lead}$이므로 $(${lead}x-${num})(x-${r1})=0$에서 다른 한 근은 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_874":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), q = randInt(3, 6);\n  const corr = \"ㄱ, ㄴ, ㅁ\";\n  const dists = [\"ㄱ, ㄴ\", \"ㄱ, ㄷ\", \"ㄴ, ㅁ\", \"ㄷ, ㄹ, ㅁ\"];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음 <보기>의 이차방정식 중에서 중근을 가지는 것을 모두 고른 것을 고르시오.\\n<보기>\\nㄱ. $x^{2}-${2*p}x+${p*p}=0$  ㄴ. $x^{2}-${2*q}x+${q*q}=0$\\nㄷ. $x^{2}-5x+6=0$  ㄹ. $x^{2}+x+2=0$  ㅁ. $9x^{2}+12x+4=0$`,\n    choices, answer,\n    solution: `ㄱ $(x-${p})^{2}=0$, ㄴ $(x-${q})^{2}=0$, ㅁ $(3x+2)^{2}=0$이 중근을 갖는다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_875":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(4, 9);\n  const k = 2 * p;\n  const corr = `$${k}$`;\n  const dists = [`$${k-2}$`, `$${k+2}$`, `$${k+4}$`, `$${k+6}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}+kx+${p*p}=0$이 중근을 갖도록 하는 양수 $k$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$\\\\left(\\\\dfrac{k}{2}\\\\right)^{2}=${p*p}$이므로 양수 $k=${k}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_876":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = pick([-4, -3, -2, 2, 3, 4]);\n  const a = -2 * r, b = r * r;\n  const corr = `$${frac(a, b)}$`;\n  const dists = [`$${frac(-a, b)}$`, `$1$`, `$${frac(b, a)}$`, `$2$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `상수 $a$, $b$에 대하여 이차방정식 $x^{2}+ax+b=0$의 중근이 $x=${r}$일 때, $\\\\dfrac{a}{b}$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$(${fmtLin(1, -r)})^{2}=${fmtPoly(1, a, b)}=0$이므로 $a=${a}$, $b=${b}$, $\\\\dfrac{a}{b}=${frac(a, b)}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_877":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 5), b = randInt(5, 15);\n  const c = b - a * a;\n  return {\n    stem: `이차방정식 $${fmtPoly(1, 2*a, -c)}=0$을 $(x+a)^{2}=b$의 꼴로 나타낼 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,\n    choices: [], answer: String(a + b),\n    solution: `$(x+${a})^{2}=${b}$이므로 $a=${a}$, $b=${b}$, $a+b=${a+b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_878":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 6), q = pick([2, 3, 5, 7, 11]);\n  const c = p * p - q;\n                              \n  const k = randInt(2, 5);\n  return {\n    stem: `이차방정식 $x^{2}-${2*p-k}x${fmtSign(c)}=${k}x$의 해가 $x=p\\\\pm\\\\sqrt{q}$일 때, 유리수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`,\n    choices: [], answer: String(p + q),\n    solution: `정리하면 $x^{2}-${2*p}x${fmtSign(c)}=0$, $x=${p}\\\\pm\\\\sqrt{${q}}$이므로 $p+q=${p+q}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_879":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = -randInt(2, 5), q = pick([2, 3, 5, 6, 7]);\n  const a = -2 * p, b = p * p - q;\n  const ans = a + b;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-4}$`, `$${ans-2}$`, `$${ans+2}$`, `$${ans+4}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `상수 $a$, $b$에 대하여 이차방정식 $x^{2}+ax+b=0$을 제곱근을 이용하여 풀었더니 해가 $x=${p}\\\\pm\\\\sqrt{${q}}$이었다. 이때 $a+b$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$(x${fmtSign(-p)})^{2}=${q}$에서 $x^{2}+${a}x${fmtSign(b)}=0$이므로 $a+b=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_880":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const b = pick([3, 5, 7]);\n  const c = -pick([1, 2, 3]);\n  const A = -b, B = b * b - 8 * c;\n  const ans = A + B;\n  const corr = `$${ans}$`;\n  const dists = [`$${-ans}$`, `$${B-A}$`, `$${ans-5}$`, `$${ans+5}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `유리수 $A$, $B$에 대하여 이차방정식 $2x^{2}+${b}x${c}=0$의 해가 $x=\\\\dfrac{A\\\\pm\\\\sqrt{B}}{4}$일 때, $A+B$의 값을 고르시오.`,\n    choices, answer,\n    solution: `근의 공식에서 $x=\\\\dfrac{${A}\\\\pm\\\\sqrt{${B}}}{4}$이므로 $A+B=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_881":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = randInt(1, 3), r2 = r1 + randInt(1, 3);\n  const b = -(r1 + r2), c = r1 * r2;\n  const corr = `$x=${r1}$ 또는 $x=${r2}$`;\n  const dists = [\n    `$x=-${r1}$ 또는 $x=${r2}$`,\n    `$x=-${r1}$ 또는 $x=-${r2}$`,\n    `$x=\\\\dfrac{${r1+r2}\\\\pm\\\\sqrt{17}}{2}$`,\n    `$x=\\\\dfrac{-${r1+r2}\\\\pm\\\\sqrt{17}}{2}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $0.1x^{2}${b*0.1>=0?'+':''}${(b*0.1).toFixed(1)}x=-${frac(c, 10)}$의 해를 고르시오.`,\n    choices, answer,\n    solution: `양변에 $10$을 곱하면 $x^{2}${fmtSign(b)}x+${c}=0$, $(x-${r1})(x-${r2})=0$이므로 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_882":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const A = pick([9, 11, 13, 15]);\n  const c = randInt(5, 12);\n                                     \n                                                                                                      \n  const b2 = A - 8, c2 = 7 - c;\n  const B = A * A - 4 * c;\n  return {\n    stem: `유리수 $A$, $B$에 대하여 이차방정식 $7(x-1)^{2}+6x=${fmtPoly(6, b2, c2)}$의 해가 $x=\\\\dfrac{A\\\\pm\\\\sqrt{B}}{2}$일 때, $A+B$의 값을 구하시오.`,\n    choices: [], answer: String(A + B),\n    solution: `좌변을 전개해 정리하면 $x^{2}-${A}x+${c}=0$이다.\\n$x=\\\\dfrac{${A}\\\\pm\\\\sqrt{${B}}}{2}$이므로 $A+B=${A+B}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_883":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(15, 48);\n  const prod = p * (p + 1);\n  return {\n    stem: `책을 펼쳤을 때, 양쪽 면의 두 쪽수의 곱이 $${prod}$이다. 이때 두 쪽수의 합을 구하시오.`,\n    choices: [], answer: String(2 * p + 1),\n    solution: `두 쪽수를 $x$, $x+1$이라 하면 $x(x+1)=${prod}$이다.\\n$(x+${p+1})(x-${p})=0$에서 $x=${p}$이므로 합은 $${2*p+1}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_884":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(2, 6);\n  const m = randInt(3, 7);\n                                                            \n  const ans = m - 2 * k;\n  return {\n    stem: `어떤 수 $x$에 $${k}$을 더하여 제곱해야 할 것을 잘못하여 $x$에 $${k}$을 더하여 $${m}$배를 하였더니 그 결과가 같았다. 이때 $x$의 값이 될 수 있는 모든 수의 합을 구하시오.`,\n    choices: [], answer: String(ans),\n    solution: `$(x+${k})^{2}=${m}(x+${k})$에서 $(x+${k})(${fmtLin(1, k-m)})=0$이므로 $x=-${k}$ 또는 $x=${m-k}$이다.\\n합은 $${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_885":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 5);\n  const corr = \"ㄱ, ㄷ\";\n  const dists = [\"ㄱ, ㄴ\", \"ㄴ, ㄹ\", \"ㄱ, ㄷ, ㅁ\", \"ㄷ, ㄹ, ㅁ\"];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음 <보기>에서 이차방정식인 것을 모두 고른 것을 고르시오.\\n<보기>\\nㄱ. $x^{2}-${a}x=${a}x-1$  ㄴ. $3x^{2}=3x(x-${a})$\\nㄷ. $(x+1)(x+${a})=x+${a}$  ㄹ. $3x(x^{2}-1)=0$  ㅁ. $3x^{2}+1=3x^{3}$`,\n    choices, answer,\n    solution: `ㄴ은 일차방정식, ㄹ·ㅁ은 삼차방정식이므로 이차방정식은 ㄱ, ㄷ이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_886":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 5);\n  const corr = \"ㄱ\";\n  const dists = [\"ㄴ\", \"ㄱ, ㄷ\", \"ㄴ, ㄹ\", \"ㄱ, ㄷ, ㄹ\"];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음 <보기>에서 [ ] 안의 수가 주어진 이차방정식의 해인 것을 모두 고른 것을 고르시오.\\n<보기>\\nㄱ. $(x-1)(x+${r})=0 [1]$  ㄴ. $x^{2}+5x+6=0 [2]$\\nㄷ. $(x-3)^{2}-2=0 [4]$  ㄹ. $x^{2}-3x-28=0 [-7]$`,\n    choices, answer,\n    solution: `각각 대입하면 참이 되는 것은 ㄱ뿐이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_887":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 4);\n  const c = pick([5, 7, 11]);\n                                         \n  const corr = `$${frac(c - r*r, r)}$`;\n  const dists = [`$-2$`, `$${frac(r*r - c, r)}$`, `$${frac(c + r*r, r)}$`, `$1$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `$x$에 관한 이차방정식 $x^{2}+ax-${c}=0$의 한 근이 $x=${r}$일 때, 상수 $a$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$x=${r}$을 대입하면 $${r*r}+${r}a-${c}=0$이므로 $a=${frac(c-r*r, r)}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_888":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(2, 5);\n                                                                          \n  const prod = 2 * k * k;\n  const corr = `$${prod}$`;\n  const dists = [`$-${prod}$`, `$-${k*k}$`, `$${k*k}$`, `$${3*k*k}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $2(x+${k})^{2}=x(x+${k})$의 두 근을 $a$, $b$라고 할 때, $ab$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$(x+${k})\\\\{2(x+${k})-x\\\\}=0$, $(x+${k})(x+${2*k})=0$이므로 두 근은 $-${k}$, $-${2*k}$이고 $ab=${prod}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_889":"return (function() {\n  const r = Math.floor(Math.random() * 5) + 1;\n  const k = 4 - r;\n  const m = 3 * r + 1;\n  const other = (m - 1) / 3;\n  const sign = n => n >= 0 ? `+${n}` : `${n}`;\n\n  return {\n    stem: `상수 $a$에 대하여 이차방정식 $ax^{2}-(a${sign(-k)})x+a-${m}=0$의 한 근이 $x=-3$일 때, 다른 한 근을 구하시오.`,\n    choices: [],\n    answer: String(other),\n    solution: `$x=-3$을 대입하면 $13a=13$이므로 $a=1$이다. 이때 방정식은 $x^{2}${sign(3-other)}x${sign(-3*other)}=0$, 즉 $(x+3)(x-${other})=0$이다. 따라서 다른 한 근은 $${other}$이다.`\n  };\n})();","fc2_890":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 6);\n  const k = randInt(1, 5);\n  const c = p * p + k;\n  return {\n    stem: `이차방정식 $x^{2}+${2*p}x+${c}-k=0$이 중근을 가질 때, 상수 $k$의 값을 구하시오.`,\n    choices: [], answer: String(k),\n    solution: `$${c}-k=${p*p}$이어야 하므로 $k=${k}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_891":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 6), d = randInt(2, 5);\n  const hyp2 = a * a + (a + d) * (a + d);\n  const deg = Math.atan2(a, a + d) * 180 / Math.PI;\n  const fig = PT.drawRightTri({\n    deg,\n    aLabel: 'B', bLabel: 'A', cLabel: 'C',\n    acLabel: `a+${d}`, bcLabel: 'a', abLabel: `√${hyp2}`,\n    w: 250, h: 190\n  });\n  return {\n    stem: `다음 그림과 같이 $\\\\angle C=90^{\\\\circ}$인 직각삼각형 $ABC$에서 $\\\\overline{AB}=\\\\sqrt{${hyp2}}$, $\\\\overline{BC}=a+${d}$, $\\\\overline{CA}=a$일 때, $a$의 값을 구하시오.`,\n    choices: [], answer: String(a),\n    solution: `$a^{2}+(a+${d})^{2}=${hyp2}$에서 $a^{2}+${d}a-${a*(a+d)}=0$, $(a+${a+d})(a-${a})=0$이다.\\n$a>0$이므로 $a=${a}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_892":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 6);\n  const corr = `$x=-${r}$`;\n  const dists = [`$x=${r}$`, `$x=1$`, `$x=\\\\dfrac{1}{${r}}$`, `$x=-1$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음 <보기>의 이차방정식의 공통인 해를 고르시오.\\n<보기>\\n㉠ $x^{2}-${r*r}=0$  ㉡ $x^{2}+${2*r}x+${r*r}=0$\\n㉢ $(${r}x-1)(x+${r})=0$  ㉣ $x^{2}+${r-2}x-${2*r}=0$`,\n    choices, answer,\n    solution: `네 이차방정식 모두 $(x+${r})$을 인수로 가지므로 공통인 해는 $x=-${r}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_893":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = pick([2, 3]), A = randInt(2, 5), B = pick([3, 5, 7]);\n  const ans = A + B;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-2}$`, `$${ans-1}$`, `$${ans+1}$`, `$${ans+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `유리수 $A$, $B$에 대하여 이차방정식 $${k}(x-${A})^{2}=${k*B}$의 해가 $x=A\\\\pm\\\\sqrt{B}$일 때, $A+B$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$(x-${A})^{2}=${B}$이므로 $x=${A}\\\\pm\\\\sqrt{${B}}$, $A+B=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_894":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), q = pick([2, 3, 5, 7]);\n  const a = -2 * p, b = p * p - q;\n  const ans = a + b;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-4}$`, `$${ans-1}$`, `$${ans+2}$`, `$${-ans}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}+ax+b=0$을 제곱근을 이용하여 풀었더니 해가 $x=${p}\\\\pm\\\\sqrt{${q}}$이었다. 상수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$(x-${p})^{2}=${q}$에서 $x^{2}${a}x${fmtSign(b)}=0$이므로 $a+b=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_895":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), q = pick([5, 6, 7, 10]);\n                                                                                       \n  const T = p + 2;\n                                          \n  const b1 = randInt(2, 5), b2 = 2 * T - b1;\n  return {\n    stem: `이차방정식 $(x-${p})^{2}=${q}$의 해 중 일차부등식 $x+${b1}>3x-${b2}$를 만족시키는 해가 $x=p-\\\\sqrt{q}$일 때, 유리수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`,\n    choices: [], answer: String(p + q),\n    solution: `$x=${p}\\\\pm\\\\sqrt{${q}}$이고 부등식의 해는 $x<${T}$이므로 $x=${p}-\\\\sqrt{${q}}$, $p+q=${p+q}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_896":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const b = pick([3, 5, 7]), c = -pick([1, 2]);\n  const A = -b, B = b * b - 12 * c;\n  const ans = B - A;\n  const corr = `$${ans}$`;\n  const dists = [`$${B+A}$`, `$${ans-5}$`, `$${ans-2}$`, `$${ans+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `유리수 $A$, $B$에 대하여 이차방정식 $3x^{2}+${b}x${c}=0$의 근이 $x=\\\\dfrac{A\\\\pm\\\\sqrt{B}}{6}$일 때, $B-A$의 값을 고르시오.`,\n    choices, answer,\n    solution: `근의 공식에서 $x=\\\\dfrac{${A}\\\\pm\\\\sqrt{${B}}}{6}$이므로 $B-A=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_897":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const m = -randInt(2, 5);\n  const n = -1;\n  const rad = 1 - 8 * m;\n  const ans = n - m;\n  const corr = `$${ans}$`;\n  const dists = [`$${-ans}$`, `$${ans-2}$`, `$${ans+2}$`, `$${ans+4}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `상수 $m$에 대하여 이차방정식 $2x^{2}+x+m=0$의 해가 $x=\\\\dfrac{n\\\\pm\\\\sqrt{${rad}}}{4}$일 때, $n-m$의 값을 고르시오.`,\n    choices, answer,\n    solution: `근의 공식에서 $x=\\\\dfrac{-1\\\\pm\\\\sqrt{1-8m}}{4}$이므로 $n=-1$, $1-8m=${rad}$에서 $m=${m}$, $n-m=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_898":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5);\n  const corr = `$x^{2}-${2*p}x+${p*p}=0 [-${p}]$`;\n  const dists = [\n    `$x^{2}-${p}x=0 [0]$`,\n    `$x(x-5)-24=0 [8]$`,\n    `$x(x+1)-42=0 [-7]$`,\n    `$2x^{2}+x-6=0 [-2]$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: \"다음 중 [ ] 안의 수가 주어진 이차방정식의 해가 아닌 것을 고르시오.\",\n    choices, answer,\n    solution: `$x=-${p}$을 대입하면 $(-${p}-${p})^{2}\\\\neq 0$이므로 해가 아니다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_899":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = -randInt(2, 4), r2 = -randInt(1, 2);\n  const r1v = r1 === r2 ? r1 - 1 : r1;\n  return {\n    stem: `$x$의 값이 $-4$ 이상 $1$ 이하의 정수일 때, 이차방정식 $${fmtPoly(1, -(r1v+r2), r1v*r2)}=0$의 모든 해의 합을 구하시오.`,\n    choices: [], answer: String(r1v + r2),\n    solution: `$(x${fmtSign(-r1v)})(x${fmtSign(-r2)})=0$에서 두 해는 $${r1v}$, $${r2}$이므로 합은 $${r1v+r2}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_900":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 5);\n  const corr = `$(x-${r-2})^{2}=${4}$`;\n  const dists = [\n    `$(x-${r-2})(x+${r})=0$`,\n    `$x^{2}+3x-${r}=0$`,\n    `$2x^{2}-x-${r*3}=0$`,\n    `$3x^{2}-x-6=0$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음 이차방정식 중 $x=${r}$가 해인 것을 고르시오.`,\n    choices, answer,\n    solution: `$x=${r}$을 대입하면 $(${r}-${r-2})^{2}=4$가 성립한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_901":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = -randInt(2, 4), r2 = randInt(2, 5);\n  const a = -(r1 + r2), c = r1 * r2;\n  return {\n    stem: `이차방정식 $x^{2}+ax${c}=0$의 한 근이 $${r1}$일 때, 상수 $a$의 값을 구하시오.`,\n    choices: [], answer: String(a),\n    solution: `$x=${r1}$을 대입하면 $${r1*r1}${r1}a${c}=0$이므로 $a=${a}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_902":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(2, 7);\n  const corr = `$${k}$`;\n  const dists = [`$-${k}$`, `$-1$`, `$1$`, `$\\\\dfrac{1}{${k}}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}-${k}x-1=0$의 한 근을 $a$라 할 때, $a-\\\\dfrac{1}{a}$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$a^{2}-${k}a-1=0$의 양변을 $a$로 나누면 $a-\\\\dfrac{1}{a}=${k}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_903":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(4, 11);\n  return {\n    stem: `이차방정식 $x(x+1)=${r*(r+1)}$의 두 해 중 양수인 해를 구하시오.`,\n    choices: [], answer: String(r),\n    solution: `$x^{2}+x-${r*(r+1)}=0$, $(x+${r+1})(x-${r})=0$이므로 양수인 해는 $${r}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_904":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(3, 7);\n  const corr = \"ㄷ, ㄹ\";\n  const dists = [\"ㄱ, ㄴ\", \"ㄱ, ㄷ\", \"ㄴ, ㄷ\", \"ㄴ, ㄹ\"];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음 <보기>에서 중근을 갖는 이차방정식을 모두 찾아 짝 지은 것을 고르시오.\\n<보기>\\nㄱ. $x^{2}-2x=0$  ㄴ. $x^{2}=${p*p}$\\nㄷ. $3(x+2)^{2}=0$  ㄹ. $${p*p}-${2*p}x=-x^{2}$`,\n    choices, answer,\n    solution: `ㄷ $(x+2)^{2}=0$, ㄹ $(x-${p})^{2}=0$이 중근을 갖는다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_905":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(2, 4), p = randInt(1, 4), d = randInt(2, 5);\n  const r1 = p - d, r2 = p + d;\n  const corr = `$x=${r1}$ 또는 $x=${r2}$`;\n  const dists = [\n    `$x=${-r2}$ 또는 $x=${-r1}$`,\n    `$x=-${d}$ 또는 $x=${d}$`,\n    `$x=${r1}$ 또는 $x=${d}$`,\n    `$x=${p}$ 또는 $x=${r2}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $${k}(x-${p})^{2}=${k*d*d}$의 해를 고르시오.`,\n    choices, answer,\n    solution: `$(x-${p})^{2}=${d*d}$에서 $x-${p}=\\\\pm${d}$이므로 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_906":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = -randInt(2, 5), b = randInt(5, 14);\n  const c = a * a - b;\n  return {\n    stem: `이차방정식 $${fmtPoly(1, 2*a, c)}=0$을 $(x+a)^{2}=b$의 꼴로 나타낼 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,\n    choices: [], answer: String(a + b),\n    solution: `$(x${a})^{2}=${b}$이므로 $a=${a}$, $b=${b}$, $a+b=${a+b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_907":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = -randInt(2, 4);\n  const a = randInt(-3, 5);\n  const c = -(2 * r * r + a * r);\n  return {\n    stem: `이차방정식 $x^{2}+${-2*r}x+${r*r}=0$의 근이 이차방정식 $2x^{2}+ax${fmtSign(c)}=0$의 한 근일 때, 상수 $a$의 값을 구하시오.`,\n    choices: [], answer: String(a),\n    solution: `중근 $x=${r}$을 대입하면 $${2*r*r}${r}a${fmtSign(c)}=0$이므로 $a=${a}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_908":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), c = -randInt(1, 5);\n  const a = -2 * p, b = p * p - c;\n  const ans = a + b;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-4}$`, `$${ans-2}$`, `$${ans+2}$`, `$${-ans}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `$a$, $b$는 유리수이다. 이차방정식 $x^{2}+ax${c}=0$의 두 근이 $x=${p}\\\\pm\\\\sqrt{b}$일 때, $a+b$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$(x-${p})^{2}=b$에서 $x^{2}${a}x+${p*p}-b=0$이므로 $a=${a}$, $b=${b}$, $a+b=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_909":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = pick([3, 5, 7]), a = randInt(1, 3), c = randInt(1, 4);\n                                                       \n  const b = a * a + p * c;\n  return {\n    stem: `이차방정식 $${frac(p, 4)}x^{2}-${frac(a, 2)}x-${(c*0.25).toFixed(2)}=0$의 해가 $x=\\\\dfrac{a\\\\pm\\\\sqrt{b}}{${p}}$일 때, 유리수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,\n    choices: [], answer: String(a + b),\n    solution: `양변에 $4$를 곱하면 $${p}x^{2}-${2*a}x-${c}=0$이고 $x=\\\\dfrac{${a}\\\\pm\\\\sqrt{${b}}}{${p}}$이므로 $a+b=${a+b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_910":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 5);\n  const corr = `$2x(x-${a})=3+2x^{2}$`;\n  const dists = [\n    `$(x-${a})^{2}=7$`,\n    `$(x^{2}-${a})^{2}=x^{4}+2$`,\n    `$x^{2}-${a}x=3$`,\n    `$x^{3}-x^{2}=x^{3}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: \"다음 중 이차방정식이 아닌 것을 고르시오.\",\n    choices, answer,\n    solution: `${corr}을 정리하면 $-${2*a}x-3=0$으로 일차방정식이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_911":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = pick([2, 3]), r2 = randInt(1, 3);\n                                                         \n  const b = a - r2, c = -r2;\n  const corr = `$${fmtPoly(a, b, c)}=0 [-1]$`;\n  const dists = [\n    `$x^{2}-3x-4=0 [1]$`,\n    `$2x^{2}-3x+1=0 [3]$`,\n    `$2x^{2}+3x+5=0 [-1]$`,\n    `$5x^{2}-3x-8=0 [2]$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: \"다음 중 [ ] 안의 수가 이차방정식의 해가 되는 것을 고르시오.\",\n    choices, answer,\n    solution: `$x=-1$을 대입하면 $${a}${fmtSign(-b)}${fmtSign(c)}=0$이 성립한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_912":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(2, 7);\n  const corr = `$a\\\\neq${k}$`;\n  const dists = [`$a=${k}$`, `$a>${k}$`, `$a<${k}$`, `$a\\\\neq-${k}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `방정식 $${k}x^{2}-5x=ax^{2}+4x-1$이 $x$에 대한 이차방정식이기 위한 상수 $a$의 조건을 고르시오.`,\n    choices, answer,\n    solution: `$(${k}-a)x^{2}-9x+1=0$이 이차방정식이려면 $${k}-a\\\\neq 0$, 즉 $a\\\\neq ${k}$이어야 한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_913":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = pick([2, 3]), p = randInt(3, 7), c = pick([3, 5, 7]);\n  const corr = `$-${frac(c, a)}$`;\n  const dists = [`$-${c}$`, `$${frac(c, a)}$`, `$${a}$`, `$${c}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $${a}x^{2}-${2*a*p}x+${c}=0$의 한 근이 $x=k$일 때, $k^{2}-${2*p}k$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$${a}k^{2}-${2*a*p}k=-${c}$의 양변을 $${a}$로 나누면 $k^{2}-${2*p}k=-${frac(c, a)}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_914":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = randInt(1, 2), r2 = r1 + randInt(2, 4);\n                                                                                                           \n  const b2 = (r1 + r2) - 6, c2 = -(1 + r1 * r2);\n  const corr = `$x=${r1}$ 또는 $x=${r2}$`;\n  const dists = [\n    `$x=-${r2}$ 또는 $x=-${r1}$`,\n    `$x=-${r1}$ 또는 $x=${r2}$`,\n    `$x=${r1}$ 또는 $x=${r2+1}$`,\n    `$x=${r1+1}$ 또는 $x=${r2+2}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $3x^{2}-6x-1=${fmtPoly(2, b2, c2)}$의 해를 고르시오.`,\n    choices, answer,\n    solution: `정리하면 $${fmtPoly(1, -(r1+r2), r1*r2)}=0$, $(x-${r1})(x-${r2})=0$이므로 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_915":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = -randInt(2, 5);\n                                                                                  \n  const corr = `$x=${r}$`;\n  const dists = [`$x=-\\\\dfrac{1}{2}$`, `$x=-\\\\dfrac{1}{3}$`, `$x=${-r}$`, `$x=\\\\dfrac{1}{2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `두 이차방정식 $${fmtPoly(2, -(2*r+1), r)}=0$, $${fmtPoly(3, -(3*r+1), r)}=0$의 공통인 해를 고르시오.`,\n    choices, answer,\n    solution: `$(2x-1)(x${fmtSign(-r)})=0$과 $(3x-1)(x${fmtSign(-r)})=0$의 공통인 해는 $x=${r}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_916":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = -randInt(2, 4), r2 = randInt(1, 3);\n  const a = -2 * (r1 + r2), b = 2 * r1 * r2;\n  const prod = a * b;\n  const corr = `$${prod}$`;\n  const dists = [`$${prod-6}$`, `$${prod+6}$`, `$${-prod}$`, `$${a+b}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $2x^{2}+ax+b=0$의 두 근이 $${r1}$, $${r2}$일 때, 상수 $a$, $b$에 대하여 $ab$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$2(x${fmtSign(-r1)})(x${fmtSign(-r2)})=2x^{2}${fmtSign(a)}x${fmtSign(b)}=0$이므로 $a=${a}$, $b=${b}$, $ab=${prod}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_917":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5);\n  const a = 4 * p;\n  return {\n    stem: `이차방정식 $x^{2}-\\\\dfrac{a}{2}x+${p*p}=0$이 중근을 갖기 위한 양수 $a$의 값을 구하시오.`,\n    choices: [], answer: String(a),\n    solution: `$\\\\dfrac{a}{2}=${2*p}$이어야 하므로 $a=${a}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_918":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), c = randInt(2, 5);\n                                                                        \n  const a = p * p + c, k = -p;\n  return {\n    stem: `이차방정식 $x^{2}+${2*p}x+a-${c}=0$이 중근 $x=k$를 가질 때, $a+k$의 값을 구하시오.`,\n    choices: [], answer: String(a + k),\n    solution: `$a-${c}=${p*p}$에서 $a=${a}$이고 중근은 $k=-${p}$이므로 $a+k=${a+k}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_920":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = randInt(1, 2), r2 = randInt(3, 5);\n                                                                 \n  const a = randInt(1, 3);\n  const c = r2 * r2 + r2 * (-3 * a) ? 0 : 0;                                               \n                                                                                   \n  const aVal = randInt(2, 4);\n  const k = 3 * aVal * r2 - r2 * r2;\n  const corr = `$${aVal}$`;\n  const dists = [`$-${aVal}$`, `$${aVal-1}$`, `$${aVal+1}$`, `$${aVal+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $(x-5)^{2}=${fmtLin(r1+r2-10, 25-r1*r2)}$의 두 근 중 큰 근이 이차방정식 $x^{2}-3ax${fmtSign(k)}=0$의 근일 때, 상수 $a$의 값을 고르시오.`,\n    choices, answer,\n    solution: `큰 근은 $x=${r2}$이고 이를 대입하면 $${r2*r2}-${3*r2}a${fmtSign(k)}=0$이므로 $a=${aVal}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_921":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const b = pick([3, 5, 7]);\n  const k = -randInt(1, 5);\n  const D = b * b - 8 * k;\n  return {\n    stem: `이차방정식 $2x^{2}+${b}x+k=0$의 근이 $x=\\\\dfrac{-${b}\\\\pm\\\\sqrt{${D}}}{4}$일 때, 상수 $k$의 값을 구하시오.`,\n    choices: [], answer: String(k),\n    solution: `$${b*b}-8k=${D}$이므로 $k=${k}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_922":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(1, 3);\n                                                                                   \n                                                                                                  \n                                                           \n  const c = 4 * k * k - 5;\n  return {\n    stem: `이차방정식 $4x^{2}-${4*k}x${c>=0?'+':''}${frac(c, 4)}=0$의 두 해 중 큰 해를 $a$라 할 때, $4a-\\\\sqrt{5}$의 값을 구하시오.`,\n    choices: [], answer: String(2 * k),\n    solution: `양변에 $4$를 곱하면 $(4x-${2*k})^{2}=5$이므로 $a=\\\\dfrac{${2*k}+\\\\sqrt{5}}{4}$, $4a-\\\\sqrt{5}=${2*k}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_923":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = pick([2, 3, 4]);\n  const r1 = k + 1, r2 = 1 - k;\n  const corr = `$a\\\\neq${r1}$이고 $a\\\\neq${r2}$`;\n  const dists = [\n    `$a\\\\neq${r1}$이고 $a\\\\neq${-r2}$`,\n    `$a\\\\neq${-r1}$이고 $a\\\\neq${r2}$`,\n    `$a\\\\neq${-r1}$이고 $a\\\\neq${-r2}$`,\n    `$a\\\\neq 1$이고 $a\\\\neq${r2}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `$(x-1)(${k*k}x+2)=(a-1)^{2}x^{2}+x$가 $x$에 관한 이차방정식이 되도록 하는 $a$의 값의 조건을 고르시오.`,\n    choices, answer,\n    solution: `$(a-1)^{2}\\\\neq ${k*k}$이어야 하므로 $a-1\\\\neq \\\\pm${k}$, 즉 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_924":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(1, 3), q = randInt(2, 4);\n                                                     \n                                                  \n  const qv = (p + 1) + 2 * randInt(0, 1);                                       \n  const a = (5 * (p - qv) + 3) / 2;\n  const b = -(5 * p * qv) / 2;                                              \n  const p2 = 2, q2 = 3;                                                \n  const qf = pick([3, 5]);\n  const af = (5 * (2 - qf) + 3) / 2;\n  const bf = -5 * qf;\n  return {\n    stem: `이차방정식 $5(x+2)(x-${qf})=3x(x-1)$을 $x^{2}+ax+b=0$의 꼴로 나타낼 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,\n    choices: [], answer: String(af + bf),\n    solution: `전개하여 정리하고 $2$로 나누면 $x^{2}${fmtSign(af)}x${fmtSign(bf)}=0$이므로 $a+b=${af+bf}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_925":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(2, 5), c = randInt(2, 6);\n                                                                      \n  return {\n    stem: `이차방정식 $3(x+${k})^{2}=2(x^{2}-${c})$의 두 해의 합을 구하시오.`,\n    choices: [], answer: String(-6 * k),\n    solution: `정리하면 $x^{2}+${6*k}x+${3*k*k+2*c}=0$이므로 두 해의 합은 $-${6*k}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_926":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(1, 3);\n                                                                                             \n                                                                                               \n                                                                                                                                                     \n                                                                                                                                            \n                                                                                 \n  const c = pick([2, 3]);\n  const other = -(c + 1) / (c - 1);\n  const corr = `$x=${other}$`;\n  const dists = [`$x=-1$`, `$x=2$`, `$x=3$`, `$x=-4$`].filter(s => s !== corr);\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `$k$는 상수이다. $x$에 관한 이차방정식 $(x-k)^{2}+${c}(x+k)=${c}x(kx+1)$의 한 근이 $1$일 때, 다른 한 근을 고르시오.`,\n    choices, answer,\n    solution: `$x=1$을 대입하면 $(1-k)^{2}=0$에서 $k=1$이다.\\n$k=1$을 대입해 정리하면 $(x-1)(x${fmtSign(-other)})=0$이므로 다른 한 근은 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_927":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(3, 7);\n                                                                            \n  const k = randInt(4, 10);\n  const c = p * p - 2 * k;\n  const corr = `$${k}$`;\n  const dists = [`$${k-2}$`, `$${k-1}$`, `$${k+2}$`, `$${k+4}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $4x^{2}-${4*p}x${fmtSign(c)}+2k=0$이 중근을 가질 때, 상수 $k$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$${c}+2k=${p*p}$이어야 하므로 $k=${k}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_928":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(3, 9);\n  const a = -2 * r, b = r * r;\n  return {\n    stem: `이차방정식 $x^{2}+ax+b=0$이 중근 $x=${r}$을 가질 때, $b-a$의 값을 구하시오.`,\n    choices: [], answer: String(b - a),\n    solution: `$(x-${r})^{2}=x^{2}${a}x+${b}=0$이므로 $a=${a}$, $b=${b}$, $b-a=${b-a}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_929":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5);\n  const c = pick([3, 5, 7]);\n                                                   \n  const qNum = 2 * p * p + c;\n  const corr = `$${frac(2*p - qNum, 2)}$`;\n  const dists = [\n    `$${frac(2*p + qNum, 2)}$`,\n    `$${frac(-2*p - qNum, 2)}$`,\n    `$${frac(2*p - qNum + 4, 2)}$`,\n    `$${frac(2*p - qNum - 4, 2)}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $2x^{2}+${4*p}x-${c}=0$을 $(x+p)^{2}=q$의 꼴로 고칠 때, 상수 $p$, $q$에 대하여 $p-q$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$(x+${p})^{2}=\\\\dfrac{${qNum}}{2}$이므로 $p=${p}$, $q=\\\\dfrac{${qNum}}{2}$, $p-q=${frac(2*p-qNum, 2)}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_930":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(3, 9);\n  return {\n    stem: `이차방정식 $x^{2}-${k}x+1=0$의 한 근을 $p$라 할 때, $p+\\\\dfrac{1}{p}$의 값을 구하시오.`,\n    choices: [], answer: String(k),\n    solution: `$p^{2}-${k}p+1=0$의 양변을 $p$로 나누면 $p+\\\\dfrac{1}{p}=${k}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_931":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(3, 7);\n  const k = -a * a;\n  const ans = a + k;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans+5}$`, `$${-ans}$`, `$${a-k}$`, `$${a}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}+${2*a}x-k=0$을 $(x+a)^{2}=0$의 꼴로 나타낼 때, $a+k$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$a=${a}$, $-k=${a*a}$에서 $k=${k}$이므로 $a+k=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_932":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = randInt(2, 4), r2 = -randInt(2, 5);\n  const a = -(r1 + r2), c1 = r1 * r2;\n  const lead = pick([2, 3]);\n  const p = randInt(5, 15);\n  const b = -(lead * r2 * r2 + p * r2);\n  return {\n    stem: `이차방정식 $x^{2}+ax${fmtSign(c1)}=0$의 한 근이 $${r1}$이고, 다른 한 근이 이차방정식 $${lead}x^{2}+${p}x+b=0$의 한 근일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,\n    choices: [], answer: String(a + b),\n    solution: `$x=${r1}$을 대입하면 $a=${a}$이고 다른 한 근은 $x=${r2}$이다.\\n$x=${r2}$를 두 번째 식에 대입하면 $b=${b}$이므로 $a+b=${a+b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_933":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const m1 = -randInt(2, 4), m2 = randInt(2, 5);\n                                                                                                    \n  const m2v = 1 - m1, c = -m1 * m2v;\n  const corr = `$${m1}$`;\n  const dists = [`$-1$`, `$1$`, `$${m2v}$`, `$${m2v-1}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `$x$에 관한 일차함수 $y=(1-m)x+${c}$의 그래프가 점 $(m,\\\\, 0)$을 지나고 제$4$사분면을 지나지 않을 때, 상수 $m$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$(m, 0)$을 대입하면 $m^{2}-m-${c}=0$에서 $m=${m1}$ 또는 $m=${m2v}$이다.\\n제$4$사분면을 지나지 않으려면 $1-m\\\\ge 0$이므로 $m=${m1}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_934":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const c = pick([2, 4, 7]);\n                                                      \n  const b = 25 + 12 * c;\n  const ans = -50 + b;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-10}$`, `$${ans-5}$`, `$${ans+5}$`, `$${ans+10}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `$a$, $b$는 유리수이다. 이차방정식 $0.3x^{2}+\\\\dfrac{1}{2}x-${(0.1*c).toFixed(1)}=0$의 근이 $x=\\\\dfrac{a\\\\pm\\\\sqrt{b}}{6}$일 때, $10a+b$의 값을 고르시오.`,\n    choices, answer,\n    solution: `양변에 $10$을 곱하면 $3x^{2}+5x-${c}=0$이고 $x=\\\\dfrac{-5\\\\pm\\\\sqrt{${b}}}{6}$이므로 $10a+b=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_935":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = -2, r2 = 5;\n                                                           \n  const k = randInt(1, 2);\n                                               \n  const opts = [\n    {lhs: `\\\\dfrac{x(x-3)}{5}`, rhs: `\\\\dfrac{(x+1)(x-4)}{3}`, a: -2, b: 5},\n    {lhs: `\\\\dfrac{x(x-1)}{4}`, rhs: `\\\\dfrac{(x+2)(x-3)}{2}`, a: -3, b: 4}\n  ];\n  const o = pick(opts);\n  const corr = `$x=${o.a}$ 또는 $x=${o.b}$`;\n  const dists = [\n    `$x=${-o.b}$ 또는 $x=${-o.a}$`,\n    `$x=1$ 또는 $x=${o.b}$`,\n    `$x=${o.a}$ 또는 $x=${o.b-1}$`,\n    `$x=\\\\dfrac{1}{2}$ 또는 $x=-4$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $${o.lhs}=${o.rhs}$의 해를 고르시오.`,\n    choices, answer,\n    solution: `분모를 없애고 정리하면 $(x${fmtSign(-o.a)})(x-${o.b})=0$이므로 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_936":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const x = randInt(8, 16);\n  const sumSq = x * x + (x + 7) * (x + 7);\n  const month = pick([3, 5, 9, 10]);\n  const startDow = randInt(0, 6);\n  let cells = '';\n  const dows = ['일','월','화','수','목','금','토'];\n  for (let c = 0; c < 7; c++) {\n    const col = c === 0 ? '#dc2626' : c === 6 ? '#2563eb' : '#111';\n    cells += `<rect x=\"${14+c*48}\" y=\"44\" width=\"48\" height=\"22\" fill=\"#f1f5f9\" stroke=\"#94a3b8\"/>`;\n    cells += PT.text(38+c*48, 55, dows[c], {fs:12, col});\n  }\n  const days = month === 9 ? 30 : 31;\n  for (let d = 1; d <= days; d++) {\n    const idx = startDow + d - 1;\n    const r = Math.floor(idx / 7), c = idx % 7;\n    const col = c === 0 ? '#dc2626' : c === 6 ? '#2563eb' : '#111';\n    cells += `<rect x=\"${14+c*48}\" y=\"${66+r*26}\" width=\"48\" height=\"26\" fill=\"white\" stroke=\"#cbd5e1\"/>`;\n    cells += PT.text(38+c*48, 79+r*26, String(d), {fs:12, col});\n  }\n  const rows = Math.ceil((startDow + days) / 7);\n  const fig = PT.svg(364, 80 + rows * 26, PT.text(182, 22, `${month}월`, {fs:16}) + cells);\n  return {\n    stem: `다음 그림은 어느 해 $${month}$월의 달력이다. 위아래로 이웃하는 두 수의 제곱의 합이 $${sumSq}$일 때, 이 두 수의 합을 구하시오.`,\n    choices: [], answer: String(2 * x + 7),\n    solution: `위의 수를 $x$라 하면 $x^{2}+(x+7)^{2}=${sumSq}$, $(x+${x+7})(x-${x})=0$이므로 $x=${x}$이다.\\n두 수는 $${x}$, $${x+7}$이므로 합은 $${2*x+7}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_937":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 5);\n  const corr = `$(x+${a})(x-${a})=x^{2}+x$`;\n  const dists = [\n    `$${a}x^{2}=0$`,\n    `$x(x+${a})=0$`,\n    `$x^{2}=2x+${a}$`,\n    `$2x^{2}+${a}x-1=0$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: \"다음 중 이차방정식이 아닌 것을 고르시오.\",\n    choices, answer,\n    solution: `${corr}을 정리하면 $-x-${a*a}=0$으로 일차방정식이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_938":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = -randInt(1, 2), r2 = randInt(2, 3);\n  return {\n    stem: `$x$의 값이 $-3$, $-2$, $-1$, $0$, $1$, $2$, $3$일 때, 이차방정식 $${fmtPoly(1, -(r1+r2), r1*r2)}=0$의 해를 모두 구하여 그 합을 구하시오.`,\n    choices: [], answer: String(r1 + r2),\n    solution: `$(x${fmtSign(-r1)})(x-${r2})=0$에서 두 해는 $${r1}$, $${r2}$이므로 합은 $${r1+r2}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_939":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = randInt(2, 4), r2 = -randInt(3, 6);\n  const a = -(r1 + r2), c = r1 * r2;\n  return {\n    stem: `이차방정식 $x^{2}+ax${c}=0$의 한 근이 $${r1}$일 때, 수 $a$의 값을 구하시오.`,\n    choices: [], answer: String(a),\n    solution: `$x=${r1}$을 대입하면 $${r1*r1}+${r1}a${c}=0$이므로 $a=${a}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_940":"return (function() {\n  const randInt = (min, max) =>\n    Math.floor(Math.random() * (max - min + 1)) + min;\n\n  const a = randInt(1, 3);\n  const b = randInt(2, 5);\n  const correct = `$(x+${a})(x-${b})=0$`;\n  const choices = [\n    correct,\n    `$(x+${a})^2=0$`,\n    `$(x-${b})^2=0$`,\n    `$x(x-${b})=0$`,\n    `$(x+${a})(x-${b + 1})=0$`\n  ];\n\n  for (let i = choices.length - 1; i > 0; i--) {\n    const j = randInt(0, i);\n    [choices[i], choices[j]] = [choices[j], choices[i]];\n  }\n\n  const answer = \"①②③④⑤\"[choices.indexOf(correct)];\n\n  return {\n    stem: `다음 중 $x=${b}$와 $x=${-a}$를 두 근으로 하는 이차방정식을 고르시오.`,\n    choices,\n    answer,\n    solution: `두 근이 $${-a}$와 $${b}$이므로 이차방정식은 $(x+${a})(x-${b})=0$이다.`\n  };\n})();","fc2_941":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = -randInt(3, 6), r2 = randInt(2, 4);\n  const b = -(a + r2), c = a * r2;\n                             \n  const ans = -3 * c + 5;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-4}$`, `$${ans-2}$`, `$${ans+2}$`, `$${ans+4}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $${fmtPoly(1, b, c)}=0$의 음수인 해가 $x=a$일 때, $${fmtPoly(3, 3*b, 5, \"a\")}$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$${fmtPoly(1, b, 0, \"a\")}=${-c}$이므로 $${fmtPoly(3, 3*b, 5, \"a\")}=3(${-c})+5=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_942":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), q = randInt(3, 6);\n  const corr = \"ㄴ, ㄹ\";\n  const dists = [\"ㄱ, ㄴ\", \"ㄱ, ㄷ\", \"ㄴ, ㄷ\", \"ㄷ, ㄹ\"];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음 이차방정식 중에서 중근을 갖는 것으로만 짝 지은 것을 고르시오.\\nㄱ. $x^{2}+${2*p}x=0$  ㄴ. $(x-${p})^{2}=0$\\nㄷ. $x^{2}-${q*q}=0$  ㄹ. $x^{2}-${2*q}x+${q*q}=0$`,\n    choices, answer,\n    solution: `ㄴ $(x-${p})^{2}=0$, ㄹ $(x-${q})^{2}=0$이 중근을 갖는다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_943":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 6);\n  const c = 1 - 2 * a;\n  const corr = `$${a}$`;\n  const dists = [`$${a-2}$`, `$${a-1}$`, `$${a+1}$`, `$${a+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $4x^{2}-4x+2a${fmtSign(c)}=0$이 중근을 가질 때, 상수 $a$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$2a${fmtSign(c)}=1$이어야 하므로 $a=${a}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_944":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = pick([2, 3]), A = randInt(2, 5), B = pick([3, 5, 7]);\n  return {\n    stem: `이차방정식 $${k}(x-${A})^{2}=${k*B}$의 해가 $x=A\\\\pm\\\\sqrt{B}$일 때, $A+B$의 값을 구하시오. (단, $A$, $B$는 유리수)`,\n    choices: [], answer: String(A + B),\n    solution: `$x=${A}\\\\pm\\\\sqrt{${B}}$이므로 $A+B=${A+B}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_945":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = -randInt(2, 5), q = randInt(3, 12);\n  const c = 2 * (p * p - q);\n  return {\n    stem: `이차방정식 $2x^{2}${4*p}x${fmtSign(c)}=0$을 $(x+p)^{2}=q$의 꼴로 변형할 때, 두 수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`,\n    choices: [], answer: String(p + q),\n    solution: `양변을 $2$로 나누어 정리하면 $(x${p})^{2}=${q}$이므로 $p+q=${p+q}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_946":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = -randInt(2, 4), r2 = randInt(2, 5);\n  const a = -(r1 + r2), b = r1 * r2;\n  return {\n    stem: `이차방정식 $x^{2}+ax+b=0$의 해가 $x=${r1}$ 또는 $x=${r2}$일 때, 두 수 $a$, $b$에 대하여 $ab$의 값을 구하시오.`,\n    choices: [], answer: String(a * b),\n    solution: `$(x${fmtSign(-r1)})(x-${r2})=x^{2}${fmtSign(a)}x${fmtSign(b)}=0$이므로 $ab=${a*b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_947":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const A = randInt(4, 7), c = randInt(1, 5);\n  const B = A * A - 3 * c;\n  const ans = A + B;\n  const corr = `$${ans}$`;\n  const dists = [`$-${ans}$`, `$${B-A}$`, `$${ans-2}$`, `$${ans+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $3x^{2}-${2*A}x+${c}=0$의 해가 $x=\\\\dfrac{A\\\\pm\\\\sqrt{B}}{3}$일 때, $A+B$의 값을 고르시오. (단, $A$, $B$는 유리수)`,\n    choices, answer,\n    solution: `근의 공식에서 $x=\\\\dfrac{${A}\\\\pm\\\\sqrt{${B}}}{3}$이므로 $A+B=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_948":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), rad = pick([3, 5, 6, 7]);\n  const c = p * p - rad;\n  const corr = `$2\\\\sqrt{${rad}}$`;\n  const dists = [`$-${2*p}$`, `$-2\\\\sqrt{${rad}}$`, `$\\\\sqrt{${rad}}$`, `$${2*p}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}-${2*p}x${fmtSign(c)}=0$의 해가 $x=p$ 또는 $x=q$일 때, $p-q$의 값을 고르시오. (단, $p>q$)`,\n    choices, answer,\n    solution: `$x=${p}\\\\pm\\\\sqrt{${rad}}$이므로 $p-q=2\\\\sqrt{${rad}}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_949":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const b = pick([3, 5, 7]);\n  const corr = `$x^{2}+${b}x-1=0 \\\\left[\\\\dfrac{${b}\\\\pm\\\\sqrt{${b*b+4}}}{2}\\\\right]$`;\n  const dists = [\n    `$(x+2)^{2}=3 [-2\\\\pm\\\\sqrt{3}]$`,\n    `$2x^{2}=6x-1 \\\\left[\\\\dfrac{3\\\\pm\\\\sqrt{7}}{2}\\\\right]$`,\n    `$3x^{2}+4x-2=0 \\\\left[\\\\dfrac{-2\\\\pm\\\\sqrt{10}}{3}\\\\right]$`,\n    `$\\\\dfrac{1}{3}x^{2}+\\\\dfrac{4}{3}x-1=0 [-2\\\\pm\\\\sqrt{7}]$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: \"다음 중 [ ] 안의 수가 주어진 이차방정식의 해가 아닌 것을 고르시오.\",\n    choices, answer,\n    solution: `$x^{2}+${b}x-1=0$의 해는 $x=\\\\dfrac{-${b}\\\\pm\\\\sqrt{${b*b+4}}}{2}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_950":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const x = randInt(8, 18);\n  const prod = x * (x + 7);\n  const startDow = randInt(0, 6);\n  const dows = ['일','월','화','수','목','금','토'];\n  let cells = '';\n  for (let c = 0; c < 7; c++) {\n    const col = c === 0 ? '#dc2626' : c === 6 ? '#2563eb' : '#111';\n    cells += `<rect x=\"${12+c*44}\" y=\"40\" width=\"44\" height=\"24\" fill=\"#f1f5f9\" stroke=\"#94a3b8\"/>`;\n    cells += PT.text(34+c*44, 52, dows[c], {fs:12, col});\n  }\n  for (let d = 1; d <= 28; d++) {\n    const idx = startDow + d - 1;\n    const r = Math.floor(idx / 7), c = idx % 7;\n    const col = c === 0 ? '#dc2626' : c === 6 ? '#2563eb' : '#111';\n    cells += `<rect x=\"${12+c*44}\" y=\"${64+r*26}\" width=\"44\" height=\"26\" fill=\"white\" stroke=\"#cbd5e1\"/>`;\n    cells += PT.text(34+c*44, 77+r*26, String(d), {fs:12, col});\n  }\n  const rows = Math.ceil((startDow + 28) / 7);\n  const fig = PT.svg(332, 76 + rows * 26, PT.text(166, 20, `2월`, {fs:15}) + cells);\n  return {\n    stem: `다음 그림은 어느 해의 $2$월 달력이다. 어느 요일에 있는 수와 그 다음 주 같은 요일에 있는 수의 곱이 $${prod}$이다. 이때 처음 수를 구하시오.`,\n    choices: [], answer: String(x),\n    solution: `처음 수를 $x$라 하면 $x(x+7)=${prod}$, $(x+${x+7})(x-${x})=0$이므로 $x=${x}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_951":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(2, 6);\n  const corr = `$a\\\\ne ${k}$`;\n  const dists = [`$a\\\\ne -${k}$`, `$a\\\\ne -1$`, `$a\\\\ne 0$`, `$a\\\\ne 1$`].filter(s => s !== corr);\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `등식 $${k}x(x-1)=ax^{2}+5$가 $x$에 대한 이차방정식이 되기 위한 상수 $a$의 조건을 고르시오.`,\n    choices, answer,\n    solution: `$(${k}-a)x^{2}-${k}x-5=0$이 이차방정식이 되려면 $a\\\\neq ${k}$이어야 한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_952":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 5);\n  const corr = `$\\\\dfrac{3}{2}(x-${r})^{2}=0$`;\n  const dists = [\n    `$x(x-${r})=3$`,\n    `$(x+${r})^{2}=0$`,\n    `$x^{2}-3x=4$`,\n    `$(x+${r})(x+1)=0$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음 이차방정식 중에서 $x=${r}$를 해로 갖는 것을 고르시오.`,\n    choices, answer,\n    solution: `$x=${r}$을 대입하면 ${corr}이 참이 된다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_953":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 6);\n  const r = 2;\n                                                                       \n  const c = 2 * a - 4;\n  return {\n    stem: `$x$에 대한 이차방정식 $x^{2}-3ax+4a${fmtSign(c)}=0$의 한 근이 $2$일 때, 상수 $a$의 값을 구하시오.`,\n    choices: [], answer: String(a),\n    solution: `$x=2$를 대입하면 $4-2a${fmtSign(c)}=0$이므로 $a=${a}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_954":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r2 = randInt(4, 9), r1 = -(r2 + randInt(1, 3));\n  return {\n    stem: `인수분해를 이용하여 이차방정식 $${fmtPoly(1, -(r1+r2), r1*r2)}=0$을 풀었을 때, 두 근 중 큰 근을 구하시오.`,\n    choices: [], answer: String(r2),\n    solution: `$(x${fmtSign(-r1)})(x-${r2})=0$이므로 큰 근은 $${r2}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_955":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 4);\n                                                                                       \n                                                                                            \n  const r1 = -1, r2 = p * p;\n  const b = r2 - 1;\n  const corr = `$x=${r1}$ 또는 $x=${r2}$`;\n  const dists = [\n    `$x=1$ 또는 $x=${r2}$`,\n    `$x=1$ 또는 $x=-${r2}$`,\n    `$x=${r1}$ 또는 $x=-${r2}$`,\n    `$x=2$ 또는 $x=${r2-1}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $(x+${p})(x-${p})=${b}x$를 풀었을 때의 해를 고르시오.`,\n    choices, answer,\n    solution: `$x^{2}-${b}x-${p*p}=0$, $(x+1)(x-${r2})=0$이므로 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_956":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5);\n  const corr = \"ㄴ, ㅁ\";\n  const dists = [\"ㄱ, ㄴ\", \"ㄴ, ㄷ\", \"ㄷ, ㄹ\", \"ㄹ, ㅁ\"];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음 이차방정식 중에서 중근을 갖는 것으로만 짝 지은 것을 고르시오.\\nㄱ. $x^{2}=9$  ㄴ. $3(x+${p})^{2}=0$  ㄷ. $x^{2}+4x+3=0$\\nㄹ. $8-2x^{2}=(x+2)^{2}$  ㅁ. $(x+1)(x-3)=6x-19$`,\n    choices, answer,\n    solution: `ㄴ $(x+${p})^{2}=0$, ㅁ $(x-4)^{2}=0$이 중근을 갖는다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_957":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 5);\n  const c = r * r + randInt(2, 6);\n  const k = c - r * r;\n  const p = -r;\n  const ans = k + p;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans+1}$`, `$${ans+2}$`, `$${ans+3}$`, `$${ans+4}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}+${2*r}x+${c}-k=0$이 중근 $x=p$를 가질 때, $k+p$의 값을 고르시오. (단, $k$는 상수)`,\n    choices, answer,\n    solution: `$${c}-k=${r*r}$에서 $k=${k}$이고 $p=-${r}$이므로 $k+p=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_958":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 4), q = randInt(4, 8);\n  const A = 2 * p * p;\n  const minB = -2 * q;\n  return {\n    stem: `두 이차방정식 $2x^{2}-${4*p}x+A=0$, $x^{2}+Bx+${q*q}=0$이 모두 중근을 가질 때, $A+B$의 최솟값을 구하시오. (단, $A$, $B$는 수이다.)`,\n    choices: [], answer: String(A + minB),\n    solution: `$A=${A}$, $B=\\\\pm${2*q}$이므로 $A+B$의 최솟값은 $${A}+(${minB})=${A+minB}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_959":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = pick([3, 5, 7]), c = randInt(1, 4);\n  const qNum = a * a + 4 * c;\n  const corr = `$p=-\\\\dfrac{${a}}{2}$, $q=\\\\dfrac{${qNum}}{4}$`;\n  const dists = [\n    `$p=\\\\dfrac{${a}}{2}$, $q=-\\\\dfrac{${qNum}}{4}$`,\n    `$p=-\\\\dfrac{${a}}{2}$, $q=\\\\dfrac{${a*a-4*c}}{4}$`,\n    `$p=\\\\dfrac{${a}}{2}$, $q=\\\\dfrac{${qNum}}{4}$`,\n    `$p=-${a}$, $q=\\\\dfrac{${qNum}}{4}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}-${a}x-${c}=0$을 $(x+p)^{2}=q$의 꼴로 나타낼 때, 두 수 $p$와 $q$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$\\\\left(x-\\\\dfrac{${a}}{2}\\\\right)^{2}=\\\\dfrac{${qNum}}{4}$이므로 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_960":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const B = randInt(2, 5), c = randInt(5, 13);\n  const A = B * B, C = c + A;\n  return {\n    stem: `다음은 완전제곱식을 이용하여 이차방정식 $x^{2}-${2*B}x-${c}=0$을 푸는 과정이다.\\n$x^{2}-${2*B}x=${c} \\\\rightarrow x^{2}-${2*B}x+A=${c}+A \\\\rightarrow (x-B)^{2}=C \\\\rightarrow x=B\\\\pm\\\\sqrt{C}$\\n세 수 $A$, $B$, $C$에 대하여 $A+B+C$의 값을 구하시오.`,\n    choices: [], answer: String(A + B + C),\n    solution: `$A=${A}$, $B=${B}$, $C=${C}$이므로 $A+B+C=${A+B+C}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_961":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = -randInt(2, 5), r2 = -randInt(1, 3);\n  const r2v = r1 === r2 ? r2 - 1 : r2;\n  const a = -(r1 + r2v), b = r1 * r2v;\n  return {\n    stem: `이차방정식 $x^{2}+ax+b=0$의 두 근이 $${r1}$, $${r2v}$일 때, $a+b$의 값을 구하시오. (단, $a$, $b$는 상수)`,\n    choices: [], answer: String(a + b),\n    solution: `$(x${fmtSign(-r1)})(x${fmtSign(-r2v)})=x^{2}+${a}x+${b}=0$이므로 $a+b=${a+b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_962":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const b = pick([3, 5, 7]), p = randInt(2, 6);\n  const rad = b * b + 4 * p;\n  const q = 2;\n  const ans = p + q;\n  const corr = `$${ans}$`;\n  const dists = [`$-${ans}$`, `$${p-q}$`, `$${p}$`, `$${ans+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}-${b}x-p=0$의 해가 $x=\\\\dfrac{${b}\\\\pm\\\\sqrt{${rad}}}{q}$일 때, $p+q$의 값을 고르시오. (단, $p$, $q$는 유리수)`,\n    choices, answer,\n    solution: `$q=2$, $${b*b}+4p=${rad}$에서 $p=${p}$이므로 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_963":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(2, 4);\n  const rad = k * k + 6;                                          \n                                                                                                            \n  const R = 2 + 4 * k;\n  const [cf, rd] = simplifySqrt(R);\n  const corr = `$${fmtSqrt(cf, rd)}$`;\n  const dists = [`$\\\\sqrt{${R-4}}$`, `$\\\\sqrt{${R+4}}$`, `$2\\\\sqrt{3}$`, `$4$`].filter(s => s !== corr);\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x-\\\\dfrac{x^{2}+2}{4}=-${k}$의 두 근 중 큰 근을 $x=p$라 할 때, $p-2$의 값을 고르시오.`,\n    choices, answer,\n    solution: `양변에 $4$를 곱해 정리하면 $x^{2}-4x${fmtSign(2-4*k)}=0$이다.\\n$p=2+${corr.slice(1,-1)}$이므로 $p-2=${corr.slice(1,-1)}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_964":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = -randInt(1, 3);\n  const b = randInt(1, 3), c = r * r + b * r;\n  const corr = `$x^{2}+${b}x=${b*0+r*r+b*r} [${r}]$`.replace(`=${r*r+b*r}`, `=${r*r} ${fmtSign(b*r)}`);            \n                                 \n  const rhs = r * r + 2 - r;\n  const corr2 = `$x^{2}+2=x+${rhs} [${r}]$`;\n  const dists = [\n    `$x^{2}=4 [0]$`,\n    `$x(x-2)=0 [-2]$`,\n    `$(x+2)^{2}=9 [2]$`,\n    `$x^{2}-2x-8=0 [2]$`\n  ];\n  const { choices, answer } = makeChoices(corr2, dists);\n  return {\n    stem: \"다음 이차방정식 중에서 [ ] 안의 수가 그 방정식의 해인 것을 고르시오.\",\n    choices, answer,\n    solution: `$x=${r}$을 대입하면 ${corr2}이 성립한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_965":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(2, 5);\n                                                                                                     \n  const corr = `$x=-\\\\dfrac{${k}}{${k+1}}$`;\n  const dists = [\n    `$x=\\\\dfrac{${k}}{${k+1}}$`,\n    `$x=-2$`,\n    `$x=1$`,\n    `$x=2$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `$a$가 상수일 때, 이차방정식 $x^{2}+ax+${k}a=0$의 한 근이 $x=1$이다. 다른 한 근을 고르시오.`,\n    choices, answer,\n    solution: `$x=1$을 대입하면 $a=-\\\\dfrac{1}{${k+1}}$이고 두 근의 곱이 $${k}a$이므로 다른 한 근은 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_966":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = pick([2, 3]), q = pick([5, 7]);\n  const corr = `$(${p}x-1)(${q}x+1)=0$`;\n  const dists = [\n    `$(${p}x+1)(${q*2}x-2)=0$`,\n    `$(${p*2}x+2)(${q}x-1)=0$`,\n    `$\\\\left(x+\\\\dfrac{1}{${p}}\\\\right)\\\\left(x-\\\\dfrac{1}{${q}}\\\\right)=0$`,\n    `$\\\\left(\\\\dfrac{1}{${p}}+x\\\\right)(${q*2}x-2)=0$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: \"다음 이차방정식 중 나머지 넷과 해가 다른 하나를 고르시오.\",\n    choices, answer,\n    solution: `나머지는 모두 $x=-\\\\dfrac{1}{${p}}$ 또는 $x=\\\\dfrac{1}{${q}}$을 해로 갖지만 ${corr}은 부호가 반대이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_967":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 4), p = randInt(2, 5);\n  const a = -(r * r + p * r);\n  const b = randInt(-3, 3);\n  const c = -(2 * r * r - b * r);\n  return {\n    stem: `$a$, $b$가 수일 때, $x=${r}$이 두 이차방정식 $x^{2}+${p}x+a=0$과 $2x^{2}-bx${fmtSign(c)}=0$의 근이다. $a+b$의 값을 구하시오.`,\n    choices: [], answer: String(a + b),\n    solution: `$x=${r}$을 각각 대입하면 $a=${a}$, $b=${b}$이므로 $a+b=${a+b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_968":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = pick([2, 3]), b = pick([4, 5, 7]);\n  const p = 2 * a * b;\n  const prod = -2 * b * b;                                      \n  return {\n    stem: `이차방정식 $${a*a}x^{2}+px+${b*b}=0$이 중근 $x=m$을 가질 때, 양수 $p$에 대하여 $pm$의 값을 구하시오.`,\n    choices: [], answer: String(prod),\n    solution: `$(${a}x+${b})^{2}=0$에서 $p=${p}$, $m=-\\\\dfrac{${b}}{${a}}$이므로 $pm=${prod}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_969":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const A = randInt(3, 7), B = pick([11, 13, 15, 17]);\n  const ans = B - A;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-2}$`, `$${ans-1}$`, `$${ans+1}$`, `$${ans+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `$A$, $B$가 유리수일 때, 이차방정식 $(x-A)^{2}=${B}$의 해가 $x=${A}\\\\pm\\\\sqrt{B}$이다. $B-A$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$A=${A}$, $B=${B}$이므로 $B-A=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_970":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), c = pick([3, 5, 7]);\n  const corr = \"ㄷ, ㄴ, ㄹ, ㄱ\";\n  const dists = [\"ㄴ, ㄷ, ㄹ, ㄱ\", \"ㄷ, ㄹ, ㄴ, ㄱ\", \"ㄷ, ㄴ, ㄱ, ㄹ\", \"ㄴ, ㄹ, ㄷ, ㄱ\"];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `완전제곱식을 이용하여 이차방정식 $x^{2}-${2*p}x-${c}=0$을 풀려고 한다. 풀이 과정의 순서에 맞도록 <보기>의 기호를 차례로 나열한 것을 고르시오.\\n<보기>\\nㄱ. $x-${p}=\\\\pm\\\\sqrt{${p*p+c}}$  ㄴ. $x^{2}-${2*p}x+${p*p}=${c}+${p*p}$\\nㄷ. $x^{2}-${2*p}x=${c}$  ㄹ. $(x-${p})^{2}=${p*p+c}$`,\n    choices, answer,\n    solution: `상수항 이항(ㄷ) $\\\\rightarrow$ 양변에 $${p*p}$ 더하기(ㄴ) $\\\\rightarrow$ 완전제곱식(ㄹ) $\\\\rightarrow$ 제곱근(ㄱ) 순서이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_971":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 5), b = randInt(3, 11);\n  const c = 2 * (a * a - b);\n  return {\n    stem: `이차방정식 $2x^{2}-${4*a}x${fmtSign(c)}=0$을 $(x-a)^{2}=b$의 꼴로 나타낼 때, $a+b$의 값을 구하시오.`,\n    choices: [], answer: String(a + b),\n    solution: `양변을 $2$로 나누어 정리하면 $(x-${a})^{2}=${b}$이므로 $a+b=${a+b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_972":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = -randInt(2, 4), r2 = randInt(2, 5);\n  const a = -(r1 + r2), b = r1 * r2;\n  return {\n    stem: `$a$, $b$가 수일 때, 이차방정식 $x^{2}+ax+b=0$의 해가 $x=${r1}$ 또는 $x=${r2}$이다. $ab$의 값을 구하시오.`,\n    choices: [], answer: String(a * b),\n    solution: `$a=${a}$, $b=${b}$이므로 $ab=${a*b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_973":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const s = randInt(2, 5);\n                                                                                           \n  const sv = pick([2, 3]);\n  const a = sv + 6 / sv;\n  const corr = `$${a}$`;\n  const dists = [`$-${a}$`, `$-2$`, `$2$`, `$${a-1}$`].filter(x => x !== corr);\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $3x^{2}-${3*sv}x+1=0$의 두 근의 합이 이차방정식 $x^{2}-ax+6=0$의 한 근일 때, 수 $a$의 값을 고르시오.`,\n    choices, answer,\n    solution: `두 근의 합은 $${sv}$이고 $x=${sv}$를 $x^{2}-ax+6=0$에 대입하면 $a=${a}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_974":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 5), c = randInt(1, 4);\n                                                                                \n  const b = a * a - (2 - c);\n  return {\n    stem: `$a$, $b$가 유리수일 때, 이차방정식 $\\\\dfrac{x^{2}+2}{3}=${frac(2*a, 3)}x+${frac(c, 3)}$의 해가 $x=a\\\\pm\\\\sqrt{b}$이다. $a+b$의 값을 구하시오.`,\n    choices: [], answer: String(a + b),\n    solution: `양변에 $3$을 곱해 정리하면 $x^{2}-${2*a}x${fmtSign(2-c)}=0$, $x=${a}\\\\pm\\\\sqrt{${b}}$이므로 $a+b=${a+b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_975":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(2, 5);\n                                                  \n  const sum = 3 * k;\n  const corr = `$${sum}$`;\n  const dists = [`$-${sum}$`, `$-${k}$`, `$${2*k}$`, `$${sum+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `정수 $x$에서 $${k}$를 빼서 제곱한 값과 $x$에 $${k}$를 더하여 $${k}$배한 값이 같을 때, 모든 $x$의 값들의 합을 고르시오.`,\n    choices, answer,\n    solution: `$(x-${k})^{2}=${k}(x+${k})$에서 $x^{2}-${sum}x=0$이므로 모든 $x$의 값의 합은 $${sum}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_976":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const w = pick([2, 3, 4]);\n  const a = randInt(14, 22) + w, b = randInt(24, 34) + w;\n  const area = (a - w) * (b - w);\n  const corr = `$${w}\\\\,\\\\mathrm{m}$`;\n  const dists = [1,2,3,4,5,6].filter(v => v !== w).slice(0, 4).map(v => `$${v}\\\\,\\\\mathrm{m}$`);\n  const { choices, answer } = makeChoices(corr, dists);\n  const W = 240, H = Math.round(W * a / b);\n  const pw = Math.max(10, Math.round(W * w / b));\n  const fig = PT.svg(320, H + 56,\n    `<rect x=\"35\" y=\"16\" width=\"${W}\" height=\"${H}\" fill=\"#e8b9a0\" stroke=\"#111\" stroke-width=\"1.2\"/>` +\n    `<rect x=\"${35+Math.round(W*0.62)}\" y=\"16\" width=\"${pw}\" height=\"${H}\" fill=\"white\"/>` +\n    `<rect x=\"35\" y=\"${16+Math.round(H*0.45)}\" width=\"${W}\" height=\"${pw}\" fill=\"white\"/>` +\n    `<rect x=\"35\" y=\"16\" width=\"${W}\" height=\"${H}\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.2\"/>` +\n    PT.text(35 + W/2, 16 + H + 18, `${b} m`, {fs:13}) +\n    PT.text(35 + W + 22, 16 + H/2, `${a} m`, {fs:13})\n  );\n  return {\n    stem: `다음 그림과 같이 가로의 길이가 $${b}\\\\,\\\\mathrm{m}$, 세로의 길이가 $${a}\\\\,\\\\mathrm{m}$인 직사각형 모양의 잔디밭에 폭이 일정한 길을 만들려고 한다. 길을 제외한 잔디밭의 넓이가 $${area}\\\\,\\\\mathrm{m}^{2}$가 되도록 하려면 길의 폭을 몇 $\\\\mathrm{m}$로 해야 하는지 고르시오.`,\n    choices, answer,\n    solution: `$(${b}-x)(${a}-x)=${area}$에서 $(x-${w})(x-${a+b-w})=0$이므로 $x=${w}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_977":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 4), a = randInt(2, 5), b = randInt(-4, 4);\n  const c1 = -(a * r * r - 2 * r);\n  const c2 = -(2 * r * r - 7 * r + b);\n  return {\n    stem: `$x=${r}$이 이차방정식 $ax^{2}-2x${fmtSign(c1)}=0$의 한 해이면서 이차방정식 $2x^{2}-7x+b=0$의 한 해일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,\n    choices: [], answer: String(a + (-(2 * r * r - 7 * r))),\n    solution: `$x=${r}$을 각각 대입하면 $a=${a}$, $b=${-(2*r*r-7*r)}$이므로 $a+b=${a-(2*r*r-7*r)}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_978":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(3, 8);\n  const ans = k * k - 2;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-4}$`, `$${ans-2}$`, `$${ans+2}$`, `$${ans+4}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}-${k}x+1=0$의 한 해를 $x=a$라 할 때, $a^{2}+\\\\dfrac{1}{a^{2}}$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$a+\\\\dfrac{1}{a}=${k}$이므로 $a^{2}+\\\\dfrac{1}{a^{2}}=${k}^{2}-2=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_979":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 4), b = -(a + 1);\n                                                            \n  const corr = `$x=1$ 또는 $x=\\\\dfrac{1}{${a}}$`;\n  const dists = [\n    `$x=-1$ 또는 $x=-\\\\dfrac{1}{${a}}$`,\n    `$x=1$ 또는 $x=${a}$`,\n    `$x=-1$ 또는 $x=${a}$`,\n    `$x=\\\\dfrac{1}{${a}}$ 또는 $x=${a}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x(x+1)=${a*(a+1)}$의 두 근이 $x=a$ 또는 $x=b$이고 $a>b$일 때, 이차방정식 $ax^{2}+bx+1=0$의 해를 고르시오. (단, $a$, $b$는 상수이다.)`,\n    choices, answer,\n    solution: `$a=${a}$, $b=-${a+1}$이므로 $${a}x^{2}-${a+1}x+1=0$, $(${a}x-1)(x-1)=0$에서 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_980":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = -randInt(4, 7), r2 = randInt(2, 5);\n  const b1 = -(r1 + r2);\n                                                \n  const r1v = -6, r2v = randInt(2, 5);\n  const a = -(r1v * r2v) / 3;\n  const b = -(2 * r2v * r2v - 3 * r2v);\n  return {\n    stem: `이차방정식 $x^{2}${fmtSign(-(r1v+r2v))}x-3a=0$의 한 근이 $x=${r1v}$이고, 다른 한 근은 이차방정식 $2x^{2}-3x+b=0$의 근이다. 이때 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,\n    choices: [], answer: String(a + b),\n    solution: `$a=${a}$, 다른 한 근 $x=${r2v}$를 대입하면 $b=${b}$이므로 $a+b=${a+b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_981":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const b = randInt(3, 7);\n  const a = b * b;\n  const ans = a - 3 * b;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-5}$`, `$${ans+5}$`, `$${ans+10}$`, `$${a+b}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}-${2*b}x+a=0$의 중근이 $x=b$일 때, $a-3b$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$a=${a}$, $b=${b}$이므로 $a-3b=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_982":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5);\n  const k = randInt(p * p + 2, p * p + 12);\n  const prod = p * p - k;\n  const corr = `$${k}$`;\n  const dists = [`$${k-4}$`, `$${k-2}$`, `$${k+2}$`, `$${k+4}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `$k>0$이고 이차방정식 $(x-${p})^{2}=k$의 두 근의 곱이 $${prod}$일 때, 상수 $k$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$(${p}+\\\\sqrt{k})(${p}-\\\\sqrt{k})=${p*p}-k=${prod}$이므로 $k=${k}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_984":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const b = pick([5, 7]);\n  const A = randInt(1, 3);\n  const rad = b * b - 12 * A;\n  const B = -b;\n  const ans = A + B;\n  const corr = `$${ans}$`;\n  const dists = [`$${-ans}$`, `$${A-B}$`, `$${ans-2}$`, `$${ans+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `$A$, $B$가 유리수이고 이차방정식 $3x^{2}+${b}x+A=0$의 해가 $x=\\\\dfrac{B\\\\pm\\\\sqrt{${rad}}}{6}$일 때, $A+B$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$B=-${b}$, $${b*b}-12A=${rad}$에서 $A=${A}$이므로 $A+B=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_985":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = pick([2, 4, 5, 7]);\n  const c = randInt(1, 3);\n                                                                         \n  const av = pick([4, 5, 7, 8]);\n  const b = av * av - 9;\n  return {\n    stem: `이차방정식 $0.6x^{2}-${frac(2*av, 15)}x+\\\\dfrac{1}{15}=0$의 해가 $x=\\\\dfrac{a\\\\pm\\\\sqrt{b}}{9}$일 때, 유리수 $a$, $b$에 대하여 $ab$의 값을 구하시오.`,\n    choices: [], answer: String(av * b),\n    solution: `양변에 $15$를 곱하면 $9x^{2}-${2*av}x+1=0$이고 $x=\\\\dfrac{${av}\\\\pm\\\\sqrt{${b}}}{9}$이므로 $ab=${av*b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_986":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = -randInt(2, 4), r2 = randInt(2, 5);\n  const a = -2 * (r1 + r2), b = 2 * r1 * r2;\n  return {\n    stem: `이차방정식 $2x^{2}+ax+b=0$의 두 근이 $${r1}$, $${r2}$일 때, 상수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`,\n    choices: [], answer: String(a - b),\n    solution: `$2(x${fmtSign(-r1)})(x-${r2})=2x^{2}${fmtSign(a)}x${fmtSign(b)}=0$이므로 $a-b=${a-b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_987":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const n = randInt(4, 9);\n  const k = randInt(2, 4);\n  const diff = n * n - k * n;\n  const corr = `$${n}$`;\n  const dists = [`$${n-3}$`, `$${n-2}$`, `$${n-1}$`, `$${n+1}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `어떤 자연수를 제곱해야 할 것을 잘못하여 $${k}$배 하였더니 제곱한 것보다 $${diff}$만큼 작았다. 어떤 자연수를 고르시오.`,\n    choices, answer,\n    solution: `$x^{2}-${k}x-${diff}=0$, $(x-${n})(x+${n-k})=0$이므로 $x=${n}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_988":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), q = randInt(3, 6);\n  const c1 = randInt(2, 6), c2 = randInt(2, 6);\n  const ans = 2 * c1 - c2;\n  return {\n    stem: `이차방정식 $x^{2}+${p}x-${c1}=0$의 한 근이 $x=a$이고, 이차방정식 $3x^{2}-${q}x-${c2}=0$의 한 근이 $x=b$일 때, $2a^{2}+${2*p}a-3b^{2}+${q}b$의 값을 구하시오.`,\n    choices: [], answer: String(ans),\n    solution: `$a^{2}+${p}a=${c1}$, $3b^{2}-${q}b=${c2}$이므로 구하는 값은 $2(${c1})-${c2}=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_989":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = randInt(2, 4), b = -randInt(1, 3);\n  const c = 2 * r1 * b;\n  const a = -2 * (r1 + b);\n  const ans = a - 2 * b;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-4}$`, `$${ans+4}$`, `$${ans+6}$`, `$${-ans}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `$a$, $b$가 상수이고 이차방정식 $2x^{2}+ax${c}=0$의 두 근이 $x=${r1}$ 또는 $x=b$일 때, $a-2b$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$a=${a}$, $b=${b}$이므로 $a-2b=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_990":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 5), r1 = r - 1;\n  return {\n    stem: `두 이차방정식 $${fmtPoly(1, -(r+r1), r*r1)}=0$, $${fmtPoly(2, -(2*r-3), -3*r)}=0$의 공통인 근을 구하시오.`,\n    choices: [], answer: String(r),\n    solution: `$(x-${r})(x-${r1})=0$과 $(2x+3)(x-${r})=0$의 공통인 근은 $${r}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_991":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(3, 6), q = randInt(1, 4);\n                                                                \n  const qv = (p % 2 === q % 2) ? q : q + 1;\n  const h = (p - qv) / 2;\n  const a = -(p * qv + h * h);\n  return {\n    stem: `이차방정식 $(x-${p})(x+${qv})=a$가 중근을 가질 때, 상수 $a$의 값을 구하시오.`,\n    choices: [], answer: String(a),\n    solution: `$x^{2}${fmtSign(-(p-qv))}x${fmtSign(-p*qv)}-a=0$이 중근을 가지려면 $-${p*qv}-a=${h*h}$이므로 $a=${a}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_992":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), rhs = randInt(3, 7);\n  const a = -p, b = p * p / 3 - rhs;                                            \n  const pv = pick([3, 6]);\n  const av = -pv, bv = (pv * pv) / 3 - rhs;\n  const ans = av + bv;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans+2}$`, `$${ans+4}$`, `$${-ans}$`, `$${pv+bv}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `$a$, $b$가 상수이고 이차방정식 $\\\\dfrac{1}{3}x^{2}-${2*pv/3}x+b=0$을 $\\\\dfrac{1}{3}(x+a)^{2}=${rhs}$의 꼴로 나타낼 때, $a+b$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$a=-${pv}$, $${pv*pv/3}-b=${rhs}$에서 $b=${bv}$이므로 $a+b=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_993":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 4), p = pick([5, 7]);\n  const b = p * p - 4 * a;\n  return {\n    stem: `이차방정식 $ax^{2}-${p}x+1=0$의 해가 $x=\\\\dfrac{${p}\\\\pm\\\\sqrt{b}}{${2*a}}$일 때, 유리수 $a$, $b$에 대하여 $b-a$의 값을 구하시오.`,\n    choices: [], answer: String(b - a),\n    solution: `$2a=${2*a}$에서 $a=${a}$, $b=${p*p}-4a=${b}$이므로 $b-a=${b-a}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_994":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const s = randInt(3, 7), c = randInt(2, 4);\n  const corr = `$${s}$`;\n  const dists = [`$${s-2}$`, `$${s-1}$`, `$\\\\dfrac{${s}}{2}$`, `$${s+1}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $0.2x^{2}+${(0.2*c).toFixed(1)}=${(0.2*s).toFixed(1)}x$의 두 근의 합을 고르시오.`,\n    choices, answer,\n    solution: `양변에 $5$를 곱하면 $x^{2}-${s}x+${c}=0$이므로 두 근의 합은 $${s}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_995":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n                                                                                       \n  const k = pick([1, 3]);\n                                                           \n  const num = -2 - 5 * k;\n  const corr = `$${frac(num, 10)}$`;\n  const dists = [`$-\\\\dfrac{3}{5}$`, `$-\\\\dfrac{1}{2}$`, `$-\\\\dfrac{2}{5}$`, `$-1$`].filter(s => s !== corr);\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $\\\\dfrac{1}{2}(2x+${k})^{2}-0.3(2x+${k})=0.2$의 음수인 해를 고르시오.`,\n    choices, answer,\n    solution: `$2x+${k}=t$로 놓으면 $5t^{2}-3t-2=0$에서 $t=-\\\\dfrac{2}{5}$ 또는 $t=1$이므로 음수인 해는 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_996":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5);\n  const lim = p * p + 1;\n  const corr = `$${lim+1}$`;\n  const dists = [`$${lim-3}$`, `$${lim-2}$`, `$${lim-1}$`, `$${lim}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}-${2*p}x+k-1=0$의 해가 없을 때, 다음 중에서 상수 $k$의 값이 될 수 있는 것을 고르시오.`,\n    choices, answer,\n    solution: `$(x-${p})^{2}=${lim}-k$에서 해가 없으려면 $k>${lim}$이어야 하므로 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_997":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = pick([3, 4]), q = pick([2, 5]);\n  const lead = p * q;\n                                                          \n  const a = p - q, b = -1;\n  return {\n    stem: `$${lead}x^{2}+ax+b=0$의 두 근이 $\\\\dfrac{1}{${p}}$, $-\\\\dfrac{1}{${q}}$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,\n    choices: [], answer: String(a + b),\n    solution: `$${lead}\\\\left(x-\\\\dfrac{1}{${p}}\\\\right)\\\\left(x+\\\\dfrac{1}{${q}}\\\\right)=${lead}x^{2}${fmtSign(a)}x-1=0$이므로 $a+b=${a+b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_998":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 4);\n                                                                     \n  const corr = `$x=2$`;\n  const dists = [`$x=-1$`, `$x=1$`, `$x=5$`, `$x=7$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `$x$에 대한 이차방정식 $(a-1)x^{2}-(a^{2}+1)x+3(a+1)=0$의 한 근이 $x=3$일 때, 다른 한 근을 고르시오.`,\n    choices, answer,\n    solution: `$x=3$을 대입하면 $(a-1)(a-3)=0$이고 $a\\\\neq 1$이므로 $a=3$이다.\\n$2x^{2}-10x+12=0$에서 다른 한 근은 $x=2$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_999":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = -randInt(4, 7), r2 = -randInt(1, 3);\n  const a = -(r1 + r2), c1 = r1 * r2;\n  const b = -(4 * r2 * r2 + 7 * r2);\n  return {\n    stem: `이차방정식 $x^{2}+ax+${c1}=0$의 한 근이 $x=${r1}$이고 다른 한 근이 이차방정식 $4x^{2}+7x+b=0$의 근일 때, 상수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`,\n    choices: [], answer: String(a - b),\n    solution: `$a=${a}$이고 다른 한 근 $x=${r2}$를 대입하면 $b=${b}$이므로 $a-b=${a-b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1000":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const m = randInt(2, 6), p = randInt(3, 6);\n  const ans = 2 * m;\n  const corr = `$${ans}$`;\n  const dists = [`$-${ans}$`, `$-${m}$`, `$${m}$`, `$${ans+4}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}+(k-${m})x+${p*p}=0$이 중근을 가질 때, 모든 상수 $k$의 값의 합을 고르시오.`,\n    choices, answer,\n    solution: `$k-${m}=\\\\pm${2*p}$이므로 모든 $k$의 값의 합은 $${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1001":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = -randInt(2, 4), r2 = randInt(1, 3);\n  const diff = r2 - r1;\n                                                                       \n  return {\n    stem: `이차방정식 $\\\\dfrac{(x+1)^{2}}{2}-x=\\\\dfrac{(x+1)(x-2)}{4}+\\\\dfrac{3}{2}$의 두 근의 차를 구하시오.`,\n    choices: [], answer: \"3\",\n    solution: `양변에 $4$를 곱해 정리하면 $x^{2}+x-2=0$, $(x+2)(x-1)=0$이므로 두 근의 차는 $3$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1002":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = randInt(2, 6), r2 = r1 + randInt(2, 4);\n  const s = r1 + r2, m = r1 * r2, d = r2 - r1;\n  return {\n    stem: `이차방정식 $x^{2}-${s}x+m=0$의 두 근의 차가 $${d}$일 때, 상수 $m$의 값을 구하시오.`,\n    choices: [], answer: String(m),\n    solution: `두 근을 $\\\\alpha$, $\\\\alpha+${d}$라 하면 $2\\\\alpha+${d}=${s}$에서 두 근은 $${r1}$, $${r2}$이므로 $m=${m}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1003":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const W = randInt(6, 10), H = randInt(4, W - 1);\n  const x2 = pick([2, 3, 4, 5]);                          \n  const area = (2 * W + x2) * (2 * H + x2) / 4 * 4 - W * H;                                           \n  const realArea = x2 * (W + H) + x2 * x2;\n  const corr = `$${frac(x2, 2)}\\\\,\\\\mathrm{m}$`;\n  const dists = [1, 2, 3, 4, 5].filter(v => v !== x2).slice(0, 4).map(v => `$${frac(v, 2)}\\\\,\\\\mathrm{m}$`);\n  const { choices, answer } = makeChoices(corr, dists);\n  const fig = PT.svg(330, 210,\n    `<rect x=\"55\" y=\"25\" width=\"220\" height=\"150\" fill=\"#bfe3f2\" stroke=\"#111\" stroke-width=\"1.5\"/>` +\n    `<rect x=\"85\" y=\"55\" width=\"160\" height=\"90\" fill=\"white\" stroke=\"#111\" stroke-width=\"1.5\"/>` +\n    PT.text(165, 100, `무대`, {fs:14}) +\n    PT.text(165, 134, `${W} m`, {fs:12}) + PT.text(104, 100, `${H} m`, {fs:12}) +\n    PT.text(70, 100, `x m`, {fs:11, col:'#2563eb'})\n  );\n  return {\n    stem: `다음 그림과 같이 가로와 세로의 길이가 각각 $${W}\\\\,\\\\mathrm{m}$, $${H}\\\\,\\\\mathrm{m}$인 직사각형 모양의 무대가 있다. 이 무대의 둘레에 색칠한 부분과 같이 폭이 $x\\\\,\\\\mathrm{m}$로 일정하고 넓이가 $${realArea}\\\\,\\\\mathrm{m}^{2}$인 통로를 만들려고 한다. 통로의 폭을 몇 $\\\\mathrm{m}$로 해야 하는지 고르시오.`,\n    choices, answer,\n    solution: `$(${W}+2x)(${H}+2x)-${W*H}=${realArea}$에서 $4x^{2}+${2*(W+H)}x-${realArea}=0$이므로 양수 $x=${frac(x2, 2)}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1004":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 5);\n  const corr = \"ㄱ, ㄷ\";\n  const dists = [\"ㄱ, ㄴ\", \"ㄱ, ㅁ\", \"ㄱ, ㄷ, ㅁ\", \"ㄴ, ㄷ, ㅁ\"];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `$x$에 대한 이차방정식을 <보기>에서 모두 고른 것을 고르시오.\\n<보기>\\nㄱ. $5x^{2}-${a}x+2=(2x-1)^{2}$  ㄴ. $(x+2)(2x-1)=2x^{2}-5$\\nㄷ. $x^{3}-4x=x^{2}(x+${a})$  ㄹ. $(3x-1)(x+5)$  ㅁ. $2x^{2}+x-3=2x(x+1)$`,\n    choices, answer,\n    solution: `ㄴ·ㅁ은 $x^{2}$ 항이 소거되고 ㄹ은 방정식이 아니므로 이차방정식은 ㄱ, ㄷ이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1005":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = pick([2, 3]), r = randInt(2, 4);\n  const b = -(a * r + 1), c = r;\n  const corr = `$${fmtPoly(a, b, c)}=0 \\\\left[\\\\dfrac{1}{${a}}\\\\right]$`;\n  const dists = [\n    `$x^{2}+4x=0 [4]$`,\n    `$x^{2}=16 [\\\\sqrt{2}]$`,\n    `$(x+3)(x-2)=5 [-1]$`,\n    `$(x-2)^{2}+x-4=0 [-3]$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: \"다음에서 [ ] 안의 수가 주어진 이차방정식의 해인 것을 고르시오.\",\n    choices, answer,\n    solution: `$(${a}x-1)(x-${r})=0$이므로 $x=\\\\dfrac{1}{${a}}$은 해가 된다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1006":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 4), a = -randInt(3, 8), b = -randInt(4, 10);\n  const c1 = -(2 * r * r + a * r), c2 = -(r * r + 3 * r + b);\n  return {\n    stem: `$x=${r}$이 두 이차방정식 $2x^{2}+ax${fmtSign(c1)}=0$과 $x^{2}+3x+b=0$의 해일 때, 상수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`,\n    choices: [], answer: String(a - (-r * r - 3 * r)),\n    solution: `$x=${r}$을 각각 대입하면 $a=${a}$, $b=${-(r*r+3*r)}$이므로 $a-b=${a-(-(r*r+3*r))}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1007":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), q = randInt(2, 5);\n  const corr = \"ㄴ, ㄷ, ㄹ\";\n  const dists = [\"ㄱ, ㄴ\", \"ㄴ, ㄷ\", \"ㄱ, ㄷ, ㄹ\", \"ㄱ, ㄴ, ㄷ, ㄹ\"];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `등식 $(a-${p})(b+${q})=0$을 만족시키는 $a$, $b$의 순서쌍 $(a,\\\\, b)$를 <보기>에서 모두 고른 것을 고르시오.\\n<보기>\\nㄱ. $(-${p},\\\\, ${q})$  ㄴ. $(${p},\\\\, -1)$  ㄷ. $(0,\\\\, -${q})$  ㄹ. $(${p},\\\\, -${q})$`,\n    choices, answer,\n    solution: `$a=${p}$ 또는 $b=-${q}$를 만족하는 것은 ㄴ, ㄷ, ㄹ이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1008":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a1 = randInt(1, 3), a2 = a1 + randInt(2, 4);\n  const s = a1 + a2, p = a1 * a2;\n                                          \n  return {\n    stem: `$x$에 대한 이차방정식 $x^{2}+a^{2}x-${s}a+${p-1}=0$의 한 근이 $1$이 되도록 하는 모든 상수 $a$의 값의 합을 구하시오.`,\n    choices: [], answer: String(s),\n    solution: `$x=1$을 대입하면 $a^{2}-${s}a+${p}=0$이므로 모든 $a$의 값의 합은 $${s}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1009":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 4), a = randInt(2, 4);\n                                                   \n                                                        \n  const corr = `$2$`;\n  const dists = [`$\\\\dfrac{1}{2}$`, `$1$`, `$\\\\dfrac{3}{2}$`, `$\\\\dfrac{5}{2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $2x^{2}-3ax-2a+4=0$의 두 근이 $x=3$ 또는 $x=b$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$x=3$을 대입하면 $a=2$이고 $2x^{2}-6x=0$에서 $b=0$이므로 $a+b=2$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1010":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = pick([2, 3]), r1 = randInt(2, 4), r2 = randInt(2, 4);\n                                                                   \n  const corr = `$\\\\dfrac{1}{${p}}$`;\n  const dists = [`$-\\\\dfrac{5}{${2*p}}$`, `$-\\\\dfrac{1}{${p}}$`, `$1$`, `$${r1}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `두 이차방정식 $${fmtPoly(p, -(p*r1+1), r1)}=0$, $${fmtPoly(2*p*p, 5*p-2*p, -5)}=0$을 모두 참이 되게 하는 $x$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$(${p}x-1)(x-${r1})=0$과 $(${p}x-1)(${2*p}x+5)=0$의 공통인 해는 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1011":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(3, 6), q = pick([3, 5, 7]);\n  const a = p * p, b = q * q;\n                                             \n  const ans = a + b + p - q;\n  return {\n    stem: `$a$, $b$는 상수이다. 이차방정식 $x^{2}-${2*p}x+a=0$이 중근 $x=p$를 갖고, 이차방정식 $4x^{2}+${4*q}x+b=0$이 중근 $x=q$를 가질 때, $a+b+p+2q$의 값을 구하시오.`,\n    choices: [], answer: String(ans),\n    solution: `$a=${a}$, $p=${p}$, $b=${b}$, $q=-\\\\dfrac{${q}}{2}$이므로 $a+b+p+2q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1013":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const q = randInt(2, 5), c = randInt(1, q * q - 1);\n  const p = q * q, r = p - c;\n  const ans = p + q + r;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-2}$`, `$${ans-1}$`, `$${ans+1}$`, `$${ans+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음은 완전제곱식을 이용하여 이차방정식 $x^{2}-${2*q}x+${c}=0$을 푸는 과정이다. 유리수 $p$, $q$, $r$에 대하여 $p+q+r$의 값을 고르시오.\\n$x^{2}-${2*q}x+p=-${c}+p$, $(x-q)^{2}=r$, $x=q\\\\pm\\\\sqrt{r}$`,\n    choices, answer,\n    solution: `$p=${p}$, $q=${q}$, $r=${r}$이므로 $p+q+r=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1014":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = pick([2, 4, 5]), c = pick([1, 2]);\n  const b = a * a + 9 * c;\n  return {\n    stem: `이차방정식 $9x^{2}-${6*a}x-${c}=0$의 해가 $x=\\\\dfrac{a\\\\pm\\\\sqrt{b}}{3}$일 때, 유리수 $a$, $b$에 대하여 $ab$의 값을 구하시오.`,\n    choices: [], answer: String(a * b),\n    solution: `$x=\\\\dfrac{${a}\\\\pm\\\\sqrt{${b}}}{3}$이므로 $ab=${a*b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1015":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = pick([2, 4, 6]), b = -randInt(2, 5);\n  const p = -a / 2, q = p * p - b;\n  const rx = 1 - (a + b), rc = -(12 + a * b);\n  return {\n    stem: `이차방정식 $(x+4)(x-3)=${fmtLin(rx, rc)}$의 두 근을 $a$, $b(a>b)$라고 하자. 이차방정식 $x^{2}+ax+b=0$의 해가 $x=p\\\\pm\\\\sqrt{q}$일 때, 유리수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`,\n    choices: [], answer: String(p + q),\n    solution: `$a=${a}$, $b=${b}$이므로 $x^{2}+${a}x${b}=0$에서 $x=${p}\\\\pm\\\\sqrt{${q}}$, $p+q=${p+q}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1016":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const c = randInt(2, 5);\n  const q = 1 + 4 * c;                                               \n  const ans = -1 + q;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-2}$`, `$${ans-1}$`, `$${ans+1}$`, `$${ans+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $\\\\dfrac{x^{2}-1}{3}-\\\\dfrac{2-x}{2}=\\\\dfrac{${fmtLin(1, 2*c-8)}}{6}$의 근이 $x=\\\\dfrac{p\\\\pm\\\\sqrt{q}}{2}$일 때, 유리수 $p$, $q$에 대하여 $p+q$의 값을 고르시오.`,\n    choices, answer,\n    solution: `양변에 $6$을 곱해 정리하면 $x^{2}+x-${c}=0$이고 $x=\\\\dfrac{-1\\\\pm\\\\sqrt{${q}}}{2}$이므로 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1017":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const B = randInt(3, 8);\n  const A = -B * B;\n  return {\n    stem: `$A$, $B$는 상수이다. 이차방정식 $x(x-${2*B})=A$가 중근 $x=B$를 가질 때, $\\\\dfrac{A}{B}$의 값을 구하시오.`,\n    choices: [], answer: String(-B),\n    solution: `$A=-${B*B}$, $B=${B}$이므로 $\\\\dfrac{A}{B}=-${B}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1018":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = -randInt(2, 4), r2 = randInt(2, 5);\n  const a = -2 * (r1 + r2), b = 2 * r1 * r2;\n  return {\n    stem: `이차방정식 $2x^{2}+ax+b=0$의 두 근이 $${r1}$, $${r2}$일 때, 상수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`,\n    choices: [], answer: String(a - b),\n    solution: `$a=${a}$, $b=${b}$이므로 $a-b=${a-b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1019":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(4, 8);\n  const corr = `$${k}$`;\n  const dists = [`$-2$`, `$2$`, `$4$`, `$8$`].filter(s => s !== corr);\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음 중 $(2x+3)(x-2)=(a-${k-2})x^{2}-x$가 $x$에 대한 이차방정식이 되도록 하는 상수 $a$의 값이 아닌 것을 고르시오.`,\n    choices, answer,\n    solution: `$a-${k-2}=2$이면 이차항이 소거되므로 $a=${k}$는 될 수 없다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1020":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = -randInt(2, 4), r2 = -randInt(4, 6);\n  const corr = `$${fmtPoly(1, -(r+r2), r*r2)}=0$`;\n  const dists = [\n    `$x^{2}-x-2=0$`,\n    `$x^{2}-4x+4=0$`,\n    `$(x+8)^{2}=49$`,\n    `$(x+3)(x-2)=4$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음 중 $x=${r}$가 해인 이차방정식을 고르시오.`,\n    choices, answer,\n    solution: `$(x${fmtSign(-r)})(x${fmtSign(-r2)})=0$이므로 $x=${r}$이 해이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1021":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = pick([2, 3]), q = pick([5, 7]);\n  const corr = `$(2+${2*q}x)(2-${2*p}x)=0$`;\n  const dists = [\n    `$(${p}x+1)(${q}x-1)=0$`,\n    `$(1+${p}x)(1-${q}x)=0$`,\n    `$\\\\left(x+\\\\dfrac{1}{${p}}\\\\right)\\\\left(x-\\\\dfrac{1}{${q}}\\\\right)=0$`,\n    `$\\\\left(\\\\dfrac{1}{${p}}+x\\\\right)\\\\left(\\\\dfrac{1}{${q}}-x\\\\right)=0$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: \"다음 중 나머지 넷과 해가 다른 이차방정식을 고르시오.\",\n    choices, answer,\n    solution: `나머지는 $x=-\\\\dfrac{1}{${p}}$ 또는 $x=\\\\dfrac{1}{${q}}$이지만 ${corr}은 해가 다르다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1022":"return (function() {\n  const k = Math.floor(Math.random() * 3) + 1;\n  const s = 1 + 3 * k;\n  const p = (5 * s - 2) / 3;\n  const q = -2 * s;\n  const c1 = 2 * p - 4;\n  const c2 = 4 * s - 12;\n  const answer = String(-s);\n\n  return {\n    stem: `두 이차방정식 $x^{2}-px+${c1}=0$, $3x^{2}+qx+${c2}=0$이 모두 $x=2$를 해로 가질 때, 이차방정식 $5x^{2}+3px+q=0$의 두 근 중 작은 근을 구하시오.`,\n    choices: [],\n    answer,\n    solution: `첫 번째 방정식에 $x=2$를 대입하면 $4-2p+${c1}=0$이므로 $p=${p}$이다. 두 번째 방정식에 대입하면 $12+2q+${c2}=0$이므로 $q=${q}$이다. 따라서 $5x^{2}+${3 * p}x-(${2 * s})=0$이고, 이를 인수분해하면 $(5x-2)(x+${s})=0$이다. 두 근 중 작은 근은 $${answer}$이다.`\n  };\n})();","fc2_1023":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r2 = randInt(5, 9);\n                                                                                                     \n                                                                                      \n                                                                                                    \n  const r2v = pick([5, 7, 9]);\n  const a = (r2v + 5) / 2;\n  const c = 3 * r2v - 4 * a;\n  return {\n    stem: `상수 $a$에 대하여 이차방정식 $x^{2}-(2a-2)x+4a${fmtSign(c)}=0$의 한 근이 $x=3$일 때, 다른 한 근을 구하시오.`,\n    choices: [], answer: String(r2v),\n    solution: `$x=3$을 대입하면 $a=${a}$이고 $(x-3)(x-${r2v})=0$이므로 다른 한 근은 $${r2v}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1025":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(3, 6), a = randInt(3, 8);\n  const c = p * p - 3 * a;\n  const b = -p;\n  return {\n    stem: `$a$, $b$는 상수이다. 이차방정식 $x^{2}+${2*p}x+3a${fmtSign(c)}=0$이 중근 $x=b$를 가질 때, $a-b$의 값을 구하시오.`,\n    choices: [], answer: String(a - b),\n    solution: `$3a${fmtSign(c)}=${p*p}$에서 $a=${a}$, $b=-${p}$이므로 $a-b=${a-b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1026":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(3, 6), q = pick([3, 5, 6, 7]);\n  const prod = p * p - q;\n  const corr = `$${prod}$`;\n  const dists = [`$-${p*p+q}$`, `$-${prod}$`, `$${q}$`, `$${p*p+q}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $(x+${p})^{2}-${q}=0$의 두 근의 곱을 고르시오.`,\n    choices, answer,\n    solution: `$x^{2}+${2*p}x+${prod}=0$이므로 두 근의 곱은 $${prod}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1027":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const s = randInt(2, 5), k = randInt(2, 5);\n  const a = k * s - s * s;                                           \n                                                     \n  const sv = pick([2, 3]);\n  const av = 4 * sv - sv * sv;\n  const corr = `$${av}$`;\n  const dists = [`$-${av+3}$`, `$-${av}$`, `$${av+1}$`, `$${av+3}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}-${sv}x-1=0$의 두 근의 합이 이차방정식 $x^{2}-4x+a=0$의 근일 때, 상수 $a$의 값을 고르시오.`,\n    choices, answer,\n    solution: `두 근의 합은 $${sv}$이고 $x=${sv}$를 대입하면 $a=${av}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1028":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = pick([3, 4]), q = pick([3, 5]);\n  const lead = p * q;\n                                                        \n  const a = p - q, b = -1;\n  return {\n    stem: `이차방정식 $${lead}x^{2}+ax+b=0$의 두 근이 $\\\\dfrac{1}{${p}}$, $-\\\\dfrac{1}{${q}}$일 때, 상수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`,\n    choices: [], answer: String(a - b),\n    solution: `$a=${a}$, $b=-1$이므로 $a-b=${a-b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1029":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const x = randInt(8, 15), d = randInt(2, 5);\n  const wrong = x * (x - d), right = x * (x + d);\n  return {\n    stem: `어떤 자연수에 그 수보다 $${d}$만큼 큰 수를 곱해야 하는데 잘못하여 $${d}$만큼 작은 수를 곱하였더니 $${wrong}$이 되었다. 처음에 구하려고 했던 두 수의 곱을 구하시오.`,\n    choices: [], answer: String(right),\n    solution: `$x(x-${d})=${wrong}$에서 $x=${x}$이므로 처음 구하려던 곱은 $${x}\\\\times${x+d}=${right}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1030":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(4, 7);\n  const sq = k * k - 2;\n  const corr = `$2\\\\alpha^{2}-${2*k}\\\\alpha+3=4$`;\n  const dists = [\n    `$\\\\alpha^{2}-${k}\\\\alpha+1=0$`,\n    `$5+${k}\\\\alpha-\\\\alpha^{2}=6$`,\n    `$\\\\alpha+\\\\dfrac{1}{\\\\alpha}=${k}$`,\n    `$\\\\alpha^{2}+\\\\dfrac{1}{\\\\alpha^{2}}=${sq}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}-${k}x+1=0$의 한 근을 $x=\\\\alpha$라 할 때, 다음 중 옳지 않은 것을 고르시오.`,\n    choices, answer,\n    solution: `$\\\\alpha^{2}-${k}\\\\alpha=-1$이므로 $2\\\\alpha^{2}-${2*k}\\\\alpha+3=1\\\\neq 4$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1031":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 4), b = randInt(3, 7);\n                                                                                                       \n                                                              \n  const k = a * b + 1;\n  return {\n    stem: `상수 $a$에 대하여 이차방정식 $x^{2}-${2+b}x+${a}a${fmtSign(2*b-a*a)}=0$의 해가 $x=2$ 또는 $x=b$일 때, 이차방정식 $ax^{2}-${k}x+b=0$의 두 근 중 큰 근을 구하시오.`,\n    choices: [], answer: String(b),\n    solution: `$a=${a}$, $b=${b}$이므로 $(${a}x-1)(x-${b})=0$에서 큰 근은 $${b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1032":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), k = randInt(p * p + 2, p * p + 12);\n  const prod = p * p - k;\n  return {\n    stem: `이차방정식 $(x+${p})^{2}=k$의 두 근의 곱이 $${prod}$일 때, 양수 $k$의 값을 구하시오.`,\n    choices: [], answer: String(k),\n    solution: `$(-${p}+\\\\sqrt{k})(-${p}-\\\\sqrt{k})=${p*p}-k=${prod}$이므로 $k=${k}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1033":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = pick([3, 5, 7]), a = randInt(1, 3);\n  const rad = p * p - 4 * a;\n                        \n  return {\n    stem: `이차방정식 $x^{2}-${p}x+a=0$의 근이 $x=b\\\\pm\\\\dfrac{\\\\sqrt{${rad}}}{2}$일 때, 유리수 $a$, $b$에 대하여 $a+2b$의 값을 구하시오.`,\n    choices: [], answer: String(a + p),\n    solution: `$b=\\\\dfrac{${p}}{2}$, $${p*p}-4a=${rad}$에서 $a=${a}$이므로 $a+2b=${a+p}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1034":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 5);\n  const corr = \"ㄱ, ㄴ\";\n  const dists = [\"ㄱ\", \"ㄱ, ㄷ\", \"ㄴ, ㄹ\", \"ㄱ, ㄴ, ㄷ\"];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음 <보기> 중 이차방정식인 것을 모두 고른 것을 고르시오.\\n<보기>\\nㄱ. $x^{2}-${a}x+2=0$  ㄴ. $3x^{2}-2x=4x^{2}+x-2$\\nㄷ. $x(${a}x-2)=${a}x^{2}+5$  ㄹ. $\\\\dfrac{2}{x^{2}}-x+3=0$`,\n    choices, answer,\n    solution: `ㄷ은 $x^{2}$ 항이 소거되고 ㄹ은 분모에 미지수가 있으므로 이차방정식은 ㄱ, ㄴ이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1035":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 5);\n  const corr = `$x^{2}-2x=${r*r+2}$`;\n  const dists = [\n    `$2x^{2}-${2*r+1}x+${r}=0$`,\n    `$x^{2}-${r*r}=0$`,\n    `$(x-${r})(x+5)=0$`,\n    `$3(x-${r})(x+2)=0$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음 이차방정식 중에서 $x=${r}$을 해로 갖지 않는 것을 고르시오.`,\n    choices, answer,\n    solution: `$x=${r}$을 대입하면 ${corr}은 성립하지 않는다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1036":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(3, 8);\n                                                                     \n  const c = 2 * a - 9;\n  const corr = `$${a}$`;\n  const dists = [`$${a-2}$`, `$${a-1}$`, `$${a+1}$`, `$${a+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}+ax+a${fmtSign(c)}=0$의 한 근이 $x=-3$일 때, 상수 $a$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$x=-3$을 대입하면 $9-2a${fmtSign(c)}=0$이므로 $a=${a}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1037":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = pick([3, 5]), r = randInt(2, 5);\n  const b = -(2 * r + p), c = p * r;\n  const corr = `$x=\\\\dfrac{${p}}{2}$ 또는 $x=${r}$`;\n  const dists = [\n    `$x=1$ 또는 $x=${r}$`,\n    `$x=-\\\\dfrac{${p}}{2}$ 또는 $x=${r}$`,\n    `$x=-${r}$ 또는 $x=\\\\dfrac{${p}}{2}$`,\n    `$x=-${r}$ 또는 $x=-\\\\dfrac{${p}}{2}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $2x^{2}${b}x+${c}=0$의 해를 고르시오.`,\n    choices, answer,\n    solution: `$(2x-${p})(x-${r})=0$이므로 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1038":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 6);\n  const corr = `$x^{2}+${2*p}x+${p*p}=0$`;\n  const dists = [\n    `$x^{2}-4x-5=0$`,\n    `$(x-${p})^{2}=9$`,\n    `$x^{2}-${p*p}=0$`,\n    `$x^{2}+6x+5=0$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: \"다음 중 중근을 갖는 이차방정식을 고르시오.\",\n    choices, answer,\n    solution: `$(x+${p})^{2}=0$이므로 중근을 갖는 것은 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1039":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(3, 6), a = randInt(3, 7);\n  const c = p * p - 3 * a;\n  const corr = `$${a}$`;\n  const dists = [`$${a-2}$`, `$${a-1}$`, `$${a+1}$`, `$${a+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}-${2*p}x+3a${fmtSign(c)}=0$이 중근을 가질 때, 상수 $a$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$3a${fmtSign(c)}=${p*p}$이므로 $a=${a}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1040":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(5, 9);\n  const r2 = r - 6;                                   \n                                                \n  return {\n    stem: `두 이차방정식 $${fmtPoly(3, 4-3*r, -4*r)}=0$, $(x-${r-3})^{2}=9$의 공통인 해를 구하시오.`,\n    choices: [], answer: String(r),\n    solution: `$(3x+4)(x-${r})=0$과 $(x-${r})(x${fmtSign(-r2)})=0$의 공통인 해는 $${r}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1041":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = 3, r2 = -randInt(4, 7);\n  const b = -(r1 + r2), c = r1 * r2;                   \n  const k = randInt(2, 5);\n                              \n  return {\n    stem: `이차방정식 $x^{2}+${b}x+3(a+${k})=0$이 $x=3$을 근으로 가질 때, 상수 $a$에 대하여 이 이차방정식의 다른 한 근을 구하시오.`,\n    choices: [], answer: String(r2),\n    solution: `$x=3$을 대입하면 $3(a+${k})=${c}$이고 $(x-3)(x${fmtSign(-r2)})=0$이므로 다른 한 근은 $${r2}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1042":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), q = randInt(3, 9);\n  const c = 2 * (p * p - q);\n  return {\n    stem: `이차방정식 $2x^{2}-${4*p}x${fmtSign(c)}=0$을 완전제곱식을 이용하여 $(x-p)^{2}=q$의 꼴로 나타낼 때, 상수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`,\n    choices: [], answer: String(p + q),\n    solution: `$(x-${p})^{2}=${q}$이므로 $p+q=${p+q}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1043":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), rad = pick([3, 5, 7, 11, 13]);\n  const c = p * p - rad;\n  const corr = `$x=${p}\\\\pm\\\\sqrt{${rad}}$`;\n  const dists = [\n    `$x=-${p}\\\\pm\\\\sqrt{${rad}}$`,\n    `$x=\\\\dfrac{-${2*p}\\\\pm\\\\sqrt{${rad}}}{2}$`,\n    `$x=\\\\dfrac{${2*p}\\\\pm\\\\sqrt{${rad}}}{2}$`,\n    `$x=${p-1}\\\\pm\\\\sqrt{${rad}}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}-${2*p}x${fmtSign(c)}=0$의 해를 고르시오.`,\n    choices, answer,\n    solution: `근의 공식에서 $x=${p}\\\\pm\\\\sqrt{${rad}}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1044":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const A = pick([5, 7, 8]);\n  const B = A * A - 12;\n  const ans = A + B;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-4}$`, `$${ans-2}$`, `$${ans+2}$`, `$${ans+4}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `유리수 $A$, $B$에 대하여 이차방정식 $\\\\dfrac{1}{4}x^{2}-${frac(A, 6)}x+\\\\dfrac{1}{3}=0$의 근이 $x=\\\\dfrac{A\\\\pm\\\\sqrt{B}}{3}$일 때, $A+B$의 값을 고르시오.`,\n    choices, answer,\n    solution: `양변에 $12$를 곱하면 $3x^{2}-${2*A}x+4=0$이고 $x=\\\\dfrac{${A}\\\\pm\\\\sqrt{${B}}}{3}$이므로 $A+B=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1045":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), rad = pick([3, 5, 7, 11]);\n  const c = p * p - rad;\n                                \n  const corr = `$x=${p}\\\\pm\\\\sqrt{${rad}}$`;\n  const dists = [\n    `$x=-${p}\\\\pm\\\\sqrt{${rad}}$`,\n    `$x=${p}\\\\pm\\\\sqrt{${rad+4}}$`,\n    `$x=${2*p}\\\\pm\\\\sqrt{${rad}}$`,\n    `$x=\\\\dfrac{${p}\\\\pm\\\\sqrt{${rad}}}{2}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $\\\\dfrac{1}{4}x^{2}-${frac(p, 2)}x${c>=0?'+':''}${frac(c, 4)}=0$의 해를 고르시오.`,\n    choices, answer,\n    solution: `양변에 $4$를 곱하면 $x^{2}-${2*p}x${fmtSign(c)}=0$이므로 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1046":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const b = pick([3, 5, 7]), m = randInt(1, 3);\n  const rad = b * b - 4 * m;\n  const corr = `$${m}$`;\n  const dists = [`$-${m}$`, `$-1$`, `$${m+2}$`, `$${m+4}$`].filter(s => s !== corr);\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}-${b}x+m=0$의 해가 $x=\\\\dfrac{${b}\\\\pm\\\\sqrt{${rad}}}{2}$일 때, 상수 $m$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$${b*b}-4m=${rad}$이므로 $m=${m}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1047":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 5);\n  const corr = `$(${a}x-1)^{2}=${a}x^{2}$`;\n  const dists = [\n    `$x^{2}+${a}=x^{2}+x$`,\n    `$x(x^{2}-1)=${a}x^{2}+x$`,\n    `$5(2x-1)=3+${a}x$`,\n    `$x^{2}+2x=(x-1)(x+5)$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: \"다음 중 이차방정식인 것을 고르시오.\",\n    choices, answer,\n    solution: `${corr}은 $x^{2}$의 계수가 $${a*a-a}\\\\neq 0$이므로 이차방정식이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1048":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 6);\n  const corr = \"ㄴ\";\n  const dists = [\"ㄱ\", \"ㄷ\", \"ㄱ, ㄴ\", \"ㄴ, ㄹ\"];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음 <보기>의 이차방정식 중 $x=${r}$이 해인 것을 모두 고른 것을 고르시오.\\n<보기>\\nㄱ. $x^{2}=${r}$  ㄴ. $x^{2}-${r}x=0$  ㄷ. $x^{2}-4x+1=0$  ㄹ. $x^{2}-${r+2}x=0$`,\n    choices, answer,\n    solution: `$x=${r}$을 대입하면 참이 되는 것은 ㄴ뿐이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1049":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = -randInt(3, 5), r2 = randInt(2, 4);\n  const a = -(r1 + r2), c = r1 * r2;\n  const off = -2 * a - c;\n  return {\n    stem: `이차방정식 $x^{2}+ax-2a${fmtSign(-off)}=0$이 $x=${r1}$을 근으로 가질 때, 상수 $a$의 값과 다른 한 근의 합을 구하시오.`,\n    choices: [], answer: String(a + r2),\n    solution: `$a=${a}$이고 다른 한 근은 $x=${r2}$이므로 합은 $${a+r2}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1050":"return (function() {\n  const p = Math.floor(Math.random() * 4) + 2;\n  const r = 2 * p;\n  const c = p * p - r;\n  const pair = (a, b) => `$x=${a}$ 또는 $x=${b}$`;\n\n  const correct = pair(1, r);\n  const choices = [\n    correct,\n    pair(-r, -1),\n    pair(-2, 2),\n    pair(1, r - 1),\n    pair(-1, r)\n  ];\n\n  for (let i = choices.length - 1; i > 0; i--) {\n    const j = Math.floor(Math.random() * (i + 1));\n    [choices[i], choices[j]] = [choices[j], choices[i]];\n  }\n\n  return {\n    stem: `이차방정식 $(x-${p})^{2}=${c === 0 ? \"x\" : `x+${c}`}$의 해를 고르시오.`,\n    choices,\n    answer: [\"①\", \"②\", \"③\", \"④\", \"⑤\"][choices.indexOf(correct)],\n    solution: `정리하면 $(x-1)(x-${r})=0$이므로 ${correct}이다.`\n  };\n})();","fc2_1051":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 4);\n  const corr = \"ㄴ, ㄷ\";\n  const dists = [\"ㄱ, ㄴ\", \"ㄷ, ㄹ\", \"ㄱ, ㄹ\", \"ㄴ, ㄷ, ㄹ\"];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음 <보기>에서 중근을 갖는 이차방정식을 모두 고른 것을 고르시오.\\n<보기>\\nㄱ. $x^{2}-8x+15=0$  ㄴ. $${p}x^{2}+${2*p}x+${p}=0$\\nㄷ. $9x^{2}+6x+1=0$  ㄹ. $x^{2}+x-20=0$`,\n    choices, answer,\n    solution: `ㄴ $${p}(x+1)^{2}=0$, ㄷ $(3x+1)^{2}=0$이 중근을 갖는다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1052":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(3, 6), k = randInt(1, 3);\n  const a = p * p + k;\n  const corr = `$${a}$`;\n  const dists = [`$${a-3}$`, `$${a-2}$`, `$${a-1}$`, `$${a+1}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}-${2*p-2}x+a=2x+${k}$이 중근을 가질 때, 상수 $a$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$x^{2}-${2*p}x+a-${k}=0$이 중근을 가지려면 $a-${k}=${p*p}$이므로 $a=${a}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1053":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const A = -randInt(2, 5), r2 = randInt(2, 6);\n  const corr = `$${A}$`;\n  const dists = [`$${A-2}$`, `$${A+1}$`, `$${-A}$`, `$${r2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `두 이차방정식 $${fmtPoly(1, -(A+r2), A*r2)}=0$, $${fmtPoly(3, -6*A, 3*A*A)}=0$의 공통인 해가 $x=A$일 때, $A$의 값을 고르시오.`,\n    choices, answer,\n    solution: `두 번째 식이 $3(x${fmtSign(-A)})^{2}=0$이므로 공통인 해 $A=${A}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1054":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 5), b = randInt(3, 9);\n  const c = a * a - b;\n  const ans = a + b;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-2}$`, `$${ans-1}$`, `$${ans+1}$`, `$${ans+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}+${2*a}x${fmtSign(c)}=0$을 $(x+a)^{2}=b$의 꼴로 나타낼 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$(x+${a})^{2}=${b}$이므로 $a=${a}$, $b=${b}$, $a+b=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1055":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), q = pick([3, 5, 6, 7]);\n  const c = p * p - q;\n  const corr = `$x=${p}\\\\pm\\\\sqrt{${q}}$`;\n  const dists = [\n    `$x=-${p}\\\\pm\\\\sqrt{${q}}$`,\n    `$x=${p}\\\\pm\\\\sqrt{${q+2}}$`,\n    `$x=${2*p}\\\\pm\\\\sqrt{${q}}$`,\n    `$x=-${p}\\\\pm\\\\sqrt{${q+2}}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}-${2*p}x${fmtSign(c)}=0$을 완전제곱식을 이용하여 푼 해를 고르시오.`,\n    choices, answer,\n    solution: `$(x-${p})^{2}=${q}$이므로 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1056":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const A = randInt(2, 5);\n  const c = pick([3, 5, 7]);\n                                                                                                \n                                                                                                                       \n                                                                              \n  const Av = pick([2, 4, 6]);\n  const B = Av * Av - 2 * c;\n                                                                          \n                                                                                                     \n  const ans = Av + B;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-4}$`, `$${ans-2}$`, `$${ans+2}$`, `$${ans+4}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `유리수 $A$, $B$에 대하여 이차방정식 $2x^{2}-${2*Av}x+${c}=0$의 근이 $x=\\\\dfrac{A\\\\pm\\\\sqrt{B}}{2}$일 때, $A+B$의 값을 고르시오.`,\n    choices, answer,\n    solution: `근의 공식에서 $x=\\\\dfrac{${Av}\\\\pm\\\\sqrt{${B}}}{2}$이므로 $A+B=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1057":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), c = randInt(1, 3);\n  const rad = p * p - c;\n                                                                                                             \n  const ce = 2 * c;\n  const rade = p * p - ce;\n  const corr = `$x=${p}\\\\pm\\\\sqrt{${rade}}$`;\n  const dists = [\n    `$x=\\\\dfrac{${2*p}\\\\pm\\\\sqrt{${rade}}}{2}$`,\n    `$x=\\\\dfrac{-${2*p}\\\\pm\\\\sqrt{${rade}}}{2}$`,\n    `$x=-${p}\\\\pm\\\\sqrt{${rade}}$`,\n    `$x=${2*p}\\\\pm\\\\sqrt{${rade}}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $0.3(x^{2}-2x)=0.6(${fmtLin(p-1, -c)})$의 해를 고르시오.`,\n    choices, answer,\n    solution: `양변을 $0.3$으로 나누어 정리하면 $x^{2}-${2*p}x+${ce}=0$이므로 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1058":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const b = pick([3, 5, 7]), c = randInt(2, 5);\n                                                       \n  const D = b * b + 12 * c;\n  const corr = `$x=\\\\dfrac{${b}\\\\pm\\\\sqrt{${D}}}{6}$`;\n  const dists = [\n    `$x=\\\\dfrac{-${b}\\\\pm\\\\sqrt{${D}}}{6}$`,\n    `$x=\\\\dfrac{${b}\\\\pm\\\\sqrt{${b*b+4*c}}}{6}$`,\n    `$x=\\\\dfrac{${b}\\\\pm\\\\sqrt{${D}}}{3}$`,\n    `$x=\\\\dfrac{-${b}\\\\pm\\\\sqrt{${b*b+4*c}}}{6}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $\\\\dfrac{1}{4}x^{2}-${frac(b, 12)}x-${frac(c, 12)}=0$의 해를 고르시오.`,\n    choices, answer,\n    solution: `양변에 $12$를 곱하면 $3x^{2}-${b}x-${c}=0$이므로 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1059":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const b = pick([3, 5, 7]), k = randInt(4, 9), c = randInt(2, 5);\n  const D = b * b - 4 * (c - k);\n  return {\n    stem: `이차방정식 $x^{2}+${b}x+${c}=k$의 해가 $x=\\\\dfrac{-${b}\\\\pm\\\\sqrt{${D}}}{2}$일 때, 상수 $k$의 값을 구하시오.`,\n    choices: [], answer: String(k),\n    solution: `$${b*b}-4(${c}-k)=${D}$이므로 $k=${k}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1060":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 5);\n  const corr = `$3x^{2}+2x=(3x+1)(x-${a})$`;\n  const dists = [\n    `$x^{2}+${a}x-5=0$`,\n    `$3x^{2}=${a}$`,\n    `$x^{2}=2x^{2}-${a}$`,\n    `$3x^{2}=${a}-2x$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: \"다음 중 이차방정식이 아닌 것을 고르시오.\",\n    choices, answer,\n    solution: `${corr}은 양변의 $3x^{2}$이 소거되어 일차방정식이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1061":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = pick([2, 3]), r = randInt(2, 5);\n  const corr = `$${a}x^{2}-${a*r+1}x+${r}=0 \\\\left[\\\\dfrac{1}{${a}}\\\\right]$`;\n  const dists = [\n    `$x^{2}-4x=0 [-4]$`,\n    `$x^{2}=9 [\\\\sqrt{3}]$`,\n    `$x^{2}-3x+4=0 [1]$`,\n    `$3x^{2}-x-4=0 \\\\left[\\\\dfrac{1}{3}\\\\right]$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: \"다음 중에서 [ ] 안의 수가 주어진 이차방정식의 해가 되는 것을 고르시오.\",\n    choices, answer,\n    solution: `$(${a}x-1)(x-${r})=0$이므로 $x=\\\\dfrac{1}{${a}}$이 해이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1062":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = pick([3, 5, 7]), b = randInt(2, 6);\n                                                                      \n  const c1 = (1 + a) / 2;\n                                                                \n  const c2 = 4 + 2 * b;\n  return {\n    stem: `상수 $a$, $b$에 대하여 이차방정식 $2x^{2}+ax-${c1}=0$의 한 근이 $x=\\\\dfrac{1}{2}$이고, 이차방정식 $x^{2}-bx-${c2}=0$의 한 근이 $x=-2$일 때, $a+b$의 값을 구하시오.`,\n    choices: [], answer: String(a + b),\n    solution: `$a=${a}$, $b=${b}$이므로 $a+b=${a+b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1063":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 5);\n                                                                                           \n  const num = 2 * r - 1;\n  const corr = `$${frac(num, 2)}$`;\n  const dists = [`$-${r}$`, `$-${frac(num, 2)}$`, `$-\\\\dfrac{1}{2}$`, `$${r}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $2x^{2}+${2*r+1}x+${r}=0$의 두 근이 $x=m$ 또는 $x=n$이고 $m>n$일 때, $m-n$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$m=-\\\\dfrac{1}{2}$, $n=-${r}$이므로 $m-n=${frac(num, 2)}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1064":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = randInt(2, 5), r2 = -randInt(3, 6);\n  const a = -2 * (r1 + r2), b = 2 * r1 * r2;\n  return {\n    stem: `$x=${r1}$ 또는 $x=${r2}$를 근으로 가지는 이차방정식 $2x^{2}+ax+b=0$에 대하여 상수 $a$, $b$의 합 $a+b$의 값을 구하시오.`,\n    choices: [], answer: String(a + b),\n    solution: `$2(x-${r1})(x${fmtSign(-r2)})=2x^{2}${fmtSign(a)}x${fmtSign(b)}=0$이므로 $a+b=${a+b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1065":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 5), a = -randInt(1, 4);\n  const c = r * r - 3 * a;\n  return {\n    stem: `이차방정식 $x^{2}-${2*r}x+3a+${c}=0$이 중근을 가질 때, 상수 $a$의 값과 중근의 합을 구하시오.`,\n    choices: [], answer: String(a + r),\n    solution: `$3a+${c}=${r*r}$에서 $a=${a}$, 중근 $x=${r}$이므로 합은 $${a+r}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1066":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = -randInt(2, 4), a = randInt(1, 5), b = -randInt(1, 4);\n  const p = 7, c1 = -(2 * r * r + p * r + a);\n  const c2 = -(r * r - b * r);\n  return {\n    stem: `두 이차방정식 $2x^{2}+${p}x${fmtSign(c1)}+a=0$, $x^{2}+bx${fmtSign(c2)}=0$의 공통인 해가 $x=${r}$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`,\n    choices: [], answer: String(a + b),\n    solution: `$x=${r}$을 각각 대입하면 $a=${a}$, $b=${b}$이므로 $a+b=${a+b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1067":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(1, 4), q = randInt(2, 7);\n  const c = 4 * (p * p - q);\n  return {\n    stem: `이차방정식 $4x^{2}-${8*p}x${fmtSign(c)}=0$을 $(x-p)^{2}=q$의 꼴로 나타낼 때, 상수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`,\n    choices: [], answer: String(p + q),\n    solution: `양변을 $4$로 나누어 정리하면 $(x-${p})^{2}=${q}$이므로 $p+q=${p+q}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1068":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(3, 6), q = pick([2, 3, 5, 7]);\n  const c = p * p - 4 * q;\n  const ans = p + q;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-4}$`, `$${ans-2}$`, `$${ans+2}$`, `$${ans+4}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}-${2*p}x${fmtSign(c)}=0$의 해가 $x=p\\\\pm2\\\\sqrt{q}$일 때, 유리수 $p$, $q$에 대하여 $p+q$의 값을 고르시오.`,\n    choices, answer,\n    solution: `근의 공식에서 $x=${p}\\\\pm2\\\\sqrt{${q}}$이므로 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1069":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const b = pick([3, 5, 7]), c = randInt(2, 5);\n  const A = b * b + 8 * c;\n  const corr = `$${A}$`;\n  const dists = [`$${b*b-8*c}$`, `$${b*b}$`, `$${A-8}$`, `$${A-4}$`].filter(s => s !== corr);\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $2x^{2}-${b}x-${c}=0$의 근이 $x=\\\\dfrac{${b}\\\\pm\\\\sqrt{A}}{4}$일 때, 정수 $A$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$A=${b*b}-4\\\\times 2\\\\times(-${c})=${A}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1070":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const c = pick([2, 3, 5]);\n                                                   \n  const rad = 1 + 3 * c;\n  const corr = `$x=\\\\dfrac{1\\\\pm\\\\sqrt{${rad}}}{3}$`;\n  const dists = [\n    `$x=\\\\dfrac{-1\\\\pm\\\\sqrt{${rad}}}{3}$`,\n    `$x=\\\\dfrac{-1\\\\pm\\\\sqrt{${rad+9}}}{6}$`,\n    `$x=\\\\dfrac{1\\\\pm\\\\sqrt{${rad+9}}}{6}$`,\n    `$x=\\\\dfrac{1\\\\pm\\\\sqrt{${rad}}}{6}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $0.2x^{2}-\\\\dfrac{2}{15}x-${frac(c, 15)}=0$의 해를 고르시오.`,\n    choices, answer,\n    solution: `양변에 $15$를 곱하면 $3x^{2}-2x-${c}=0$이므로 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1071":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = -randInt(2, 4), r2 = -randInt(4, 6);\n  const corr = `$${fmtPoly(1, -(r+r2), r*r2)}=0$`;\n  const dists = [\n    `$x^{2}-x-6=0$`,\n    `$(x+3)(x-5)=4$`,\n    `$(x+3)(2x-1)-3=0$`,\n    `$(x+4)^{2}=4$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음 이차방정식 중에서 $x=${r}$을 해로 갖는 것을 고르시오.`,\n    choices, answer,\n    solution: `$(x${fmtSign(-r)})(x${fmtSign(-r2)})=0$이므로 $x=${r}$이 해이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1072":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(3, 7), c1 = randInt(1, 5), q = randInt(2, 5), c2 = randInt(2, 7);\n  return {\n    stem: `이차방정식 $x^{2}-${p}x+${c1}=0$의 한 근이 $a$이고, 이차방정식 $x^{2}-${q}x-${c2}=0$의 한 근이 $b$일 때, $a^{2}-${p}a+b^{2}-${q}b$의 값을 구하시오.`,\n    choices: [], answer: String(-c1 + c2),\n    solution: `$a^{2}-${p}a=-${c1}$, $b^{2}-${q}b=${c2}$이므로 합은 $${-c1+c2}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1073":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const m = randInt(3, 6), n = -randInt(3, 6);\n  const c = m * n ? (4 - m * n) : 16;\n                                                                                    \n  const rx = m + n, rc = 4 - m * n;\n  const ans = 2 * m + n;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-2}$`, `$${ans+2}$`, `$${ans+4}$`, `$${ans+6}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $(x+2)(x-2)=${fmtLin(rx, rc)}$의 두 근 중 큰 근을 $m$, 작은 근을 $n$이라고 할 때, $2m+n$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$(x-${m})(x${fmtSign(-n)})=0$에서 $m=${m}$, $n=${n}$이므로 $2m+n=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1074":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 5), r1 = r + 3;\n  return {\n    stem: `다음 두 이차방정식 $${fmtPoly(1, -(r+r1), r*r1)}=0$, $${fmtPoly(3, -(3*r-2), -2*r)}=0$의 공통인 해를 구하시오.`,\n    choices: [], answer: String(r),\n    solution: `$(x-${r})(x-${r1})=0$과 $(3x+2)(x-${r})=0$의 공통인 해는 $${r}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1075":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(3, 6), a = randInt(4, 10);\n  const c = p * p - 3 * a;\n  const b = -p;\n  return {\n    stem: `이차방정식 $x^{2}+${2*p}x+3a=${-c}$이 $x=b$를 중근으로 가질 때, 상수 $a$, $b$에 대하여 $a-b$의 값을 구하시오.`,\n    choices: [], answer: String(a - b),\n    solution: `$a=${a}$, $b=-${p}$이므로 $a-b=${a-b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1076":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), k = pick([3, 5, 7]);\n  const q = 3 * k;\n  const ans = p + q;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-3}$`, `$${ans-2}$`, `$${ans-1}$`, `$${ans+1}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `유리수 $p$, $q$에 대하여 이차방정식 $3(x-p)^{2}=q$의 해가 $x=${p}\\\\pm\\\\sqrt{${k}}$일 때, $p+q$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$p=${p}$, $\\\\dfrac{q}{3}=${k}$에서 $q=${q}$이므로 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1077":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), q = randInt(5, 11);\n                                              \n  const rhs = q - 4;\n  const ans = p + q;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-3}$`, `$${ans-2}$`, `$${ans-1}$`, `$${ans+1}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `상수 $p$, $q$에 대하여 이차방정식 $(x-${p-2})(x-${p+2})=${rhs}$를 $(x-p)^{2}=q$의 꼴로 나타낼 때, $p+q$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$(x-${p})^{2}=${q}$이므로 $p=${p}$, $q=${q}$, $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1078":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = 1, r2 = randInt(3, 7);\n  const b = -(r1 + r2), c = r1 * r2;\n  return {\n    stem: `이차방정식 $\\\\dfrac{1}{5}x^{2}${b*0.2>=0?'+':''}${(b*0.2).toFixed(1)}x+${frac(c, 5)}=0$의 두 근의 차를 구하시오.`,\n    choices: [], answer: String(r2 - r1),\n    solution: `양변에 $5$를 곱하면 $x^{2}${fmtSign(b)}x+${c}=0$, $(x-1)(x-${r2})=0$이므로 두 근의 차는 $${r2-r1}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1079":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(3, 6);\n  const corr = `$${a}$`;\n  const dists = [`$1$`, `$2$`, `$${a+1}$`, `$${a+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `등식 $(ax+2)(x-1)=${a}x^{2}+3$이 $x$에 대한 이차방정식이 되도록 할 때, 다음 중 상수 $a$의 값이 될 수 없는 것을 고르시오.`,\n    choices, answer,\n    solution: `좌변의 $x^{2}$ 계수는 $a$, 우변은 $${a}$이므로 $a\\\\neq ${a}$이어야 한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1080":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(3, 6), c = randInt(2, 5);\n  const a = p * p + c;\n  const corr = `$${a}$`;\n  const dists = [`$${a-4}$`, `$${a-2}$`, `$${a+2}$`, `$${a+4}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}-${2*p}x+a-${c}=0$이 중근을 가질 때, 상수 $a$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$a-${c}=${p*p}$이므로 $a=${a}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1081":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(2, 4), p = randInt(2, 5), q = pick([3, 5, 7]);\n  const corr = `$x=${p}\\\\pm\\\\sqrt{${q}}$`;\n  const dists = [\n    `$x=\\\\pm\\\\sqrt{${q}}$`,\n    `$x=${p}\\\\pm\\\\sqrt{${q+2}}$`,\n    `$x=-${p}\\\\pm\\\\sqrt{${q}}$`,\n    `$x=-${p}\\\\pm\\\\sqrt{${q+2}}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $${k}(x-${p})^{2}=${k*q}$의 해를 고르시오.`,\n    choices, answer,\n    solution: `$(x-${p})^{2}=${q}$이므로 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1082":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), q = pick([5, 6, 7, 10]);\n  const a = q - p * p;\n  const corr = `$${a}$`;\n  const dists = [`$-${a}$`, `$${a-2}$`, `$${a+2}$`, `$${a+4}$`].filter(s => s !== corr);\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}+${2*p}x-a=0$을 완전제곱식을 이용하여 풀었더니 해가 $x=-${p}\\\\pm\\\\sqrt{${q}}$이었다. 이때 상수 $a$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$(x+${p})^{2}=a+${p*p}=${q}$이므로 $a=${a}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1083":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const b = randInt(2, 4), c = b * b + randInt(1, 5);\n  const corr = `$x^{2}-${b}x+${c}=0$`;\n  const dists = [\n    `$2x^{2}-x=0$`,\n    `$x(x-4)=5$`,\n    `$x^{2}-8x+16=0$`,\n    `$3x^{2}+2x-1=0$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: \"다음 이차방정식 중 근이 없는 것을 고르시오.\",\n    choices, answer,\n    solution: `${corr}은 판별식 $(-${b})^{2}-4\\\\times 1\\\\times ${c}<0$이므로 근이 없다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1084":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = randInt(2, 5), r2 = -randInt(1, 3);\n  const a = -2 * (r1 + r2), b = 2 * r1 * r2;\n  return {\n    stem: `이차방정식 $2x^{2}+ax+b=0$의 두 근이 $${r1}$과 $${r2}$일 때, 상수 $a$, $b$에 대하여 $ab$의 값을 구하시오.`,\n    choices: [], answer: String(a * b),\n    solution: `$a=${a}$, $b=${b}$이므로 $ab=${a*b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1085":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(16, 28);\n  const prod = p * (p + 1), sum = 2 * p + 1;\n  const corr = `$${sum}$`;\n  const dists = [`$${sum-4}$`, `$${sum-2}$`, `$${sum+2}$`, `$${sum+4}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `책을 펼쳤더니 두 면의 쪽수의 곱이 $${prod}$이었다. 이때 두 면의 쪽수의 합을 고르시오.`,\n    choices, answer,\n    solution: `$x(x+1)=${prod}$에서 $x=${p}$이므로 두 쪽수의 합은 $${sum}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1086":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(2, 4);\n  const corr = `$(${a}x-3)^{2}=${a*a}x^{2}+7$`;\n  const dists = [\n    `$x^{2}-${a}x=3$`,\n    `$(x+2)(x-${a})=3x$`,\n    `$x^{2}+${a}x-4=0$`,\n    `$5x^{2}=20$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: \"다음 등식 중에서 $x$에 대한 이차방정식이 아닌 것을 고르시오.\",\n    choices, answer,\n    solution: `${corr}은 양변의 $${a*a}x^{2}$이 소거되어 일차방정식이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1087":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = pick([-2, -1, 1, 2]);\n  const b = -(2 * r + 3), c = 3 * r;\n  const corr = `$x=${r}$`;\n  const dists = [-2, -1, 0, 1, 2].filter(v => v !== r).map(v => `$x=${v}$`);\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `$-2$, $-1$, $0$, $1$, $2$ 중에서 이차방정식 $${fmtPoly(2, b, c)}=0$의 해를 고르시오.`,\n    choices, answer,\n    solution: `$(2x-3)(${fmtLin(1, -r)})=0$이므로 주어진 수 중 해는 $x=${r}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1088":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(3, 6), c1 = randInt(3, 8), q = randInt(4, 8), c2 = randInt(3, 8);\n  const ans = c1 + 2 * c2;\n  const corr = `$${ans}$`;\n  const dists = [`$${ans-4}$`, `$${ans-2}$`, `$${ans+2}$`, `$${ans+4}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `$m$은 이차방정식 $x^{2}-${p}x-${c1}=0$의 한 근이고, $n$은 이차방정식 $x^{2}-${q}x-${c2}=0$의 한 근일 때, $m^{2}-${p}m+2n^{2}-${2*q}n$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$m^{2}-${p}m=${c1}$, $n^{2}-${q}n=${c2}$이므로 구하는 값은 $${c1}+2(${c2})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1089":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = -randInt(1, 3), r2 = randInt(4, 7);\n                                                                                     \n                                                                       \n  const a = (r1 + r2) - 5, b = -(3 + r1 * r2);\n  const corr = `$x=${r1}$ 또는 $x=${r2}$`;\n  const dists = [\n    `$x=${r1-1}$ 또는 $x=${r2-1}$`,\n    `$x=${r1}$ 또는 $x=${r2-1}$`,\n    `$x=${-r1}$ 또는 $x=${r2}$`,\n    `$x=${r1-1}$ 또는 $x=${r2}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $(2x+1)(x-3)=${fmtPoly(1, a, b)}$의 해를 고르시오.`,\n    choices, answer,\n    solution: `정리하면 $(${fmtLin(1,-r1)})(${fmtLin(1,-r2)})=0$이므로 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1090":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = randInt(2, 5), r2 = randInt(1, 3);\n  const c = 2 * r1 * r2;\n  return {\n    stem: `이차방정식 $2x^{2}+ax+${c}=0$의 한 근이 $${r1}$일 때, 다른 한 근을 구하시오. (단, $a$는 상수)`,\n    choices: [], answer: String(r2),\n    solution: `두 근의 곱이 $\\\\dfrac{${c}}{2}=${r1*r2}$이고 한 근이 $${r1}$이므로 다른 한 근은 $${r2}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1091":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 4);\n                                                                     \n                                                              \n                                                                                           \n  const corr = `$k=-2$ 또는 $k=5$`;\n  const dists = [\n    `$k=-5$ 또는 $k=2$`,\n    `$k=-2$ 또는 $k=-5$`,\n    `$k=2$ 또는 $k=5$`,\n    `$k=-3$ 또는 $k=4$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $3x^{2}-13x+12=0$의 두 근 중 큰 근이 이차방정식 $x^{2}+kx-(k^{2}-1)=0$의 한 근일 때, 상수 $k$의 값을 고르시오.`,\n    choices, answer,\n    solution: `큰 근은 $x=3$이므로 대입하면 $k^{2}-3k-10=0$, ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1092":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(3, 7);\n  const corr = `$${r}$`;\n  const dists = [`$-2$`, `$-\\\\dfrac{1}{2}$`, `$\\\\dfrac{1}{2}$`, `$2$`].filter(s => s !== corr);\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `다음 두 이차방정식을 동시에 만족시키는 $x$의 값을 고르시오.\\n$${fmtPoly(1, -(r-2), -2*r)}=0$, $${fmtPoly(2, -(2*r+1), r)}=0$`,\n    choices, answer,\n    solution: `$(x+2)(x-${r})=0$과 $(2x-1)(x-${r})=0$의 공통인 해는 $${r}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1093":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = -randInt(2, 4);\n  const a = randInt(1, 3);\n                                                                                  \n  const k = randInt(1, 3);\n  const c = 4 * k - 4 * a;                                                                                      \n                                                            \n  const av = randInt(1, 4), bv = -2;\n  return {\n    stem: `이차방정식 $x^{2}+4(x-a)+${4*av+4}=0$이 $x=b$를 중근으로 가질 때, 상수 $a$, $b$에 대하여 $ab$의 값을 구하시오.`,\n    choices: [], answer: String(av * bv),\n    solution: `$-4a+${4*av+4}=4$에서 $a=${av}$이고 $(x+2)^{2}=0$에서 $b=-2$이므로 $ab=${av*bv}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1094":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), d = randInt(3, 7);\n                                                   \n  return {\n    stem: `이차방정식 $4(x-${p})^{2}=a$의 두 근의 차가 $${d}$일 때, 상수 $a$의 값을 구하시오. (단, $a>0$)`,\n    choices: [], answer: String(d * d),\n    solution: `$2\\\\sqrt{\\\\dfrac{a}{4}}=\\\\sqrt{a}=${d}$이므로 $a=${d*d}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1095":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const rhs = pick([7, 11, 13]);\n                                                                                  \n  const a = `-\\\\dfrac{3}{2}`;\n  const b = (9 - rhs) / 2;\n  const ans = frac(-3 + 2 * b, 2);\n  const corr = `$${ans}$`;\n  const dists = [`$-3$`, `$-2$`, `$-\\\\dfrac{1}{2}$`, `$1$`].filter(s => s !== corr);\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $2x^{2}-6x+b=0$을 $(x+a)^{2}=\\\\dfrac{${rhs}}{4}$로 나타낼 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$a=-\\\\dfrac{3}{2}$, $\\\\dfrac{9}{4}-\\\\dfrac{b}{2}=\\\\dfrac{${rhs}}{4}$에서 $b=${b}$이므로 $a+b=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1096":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), q = pick([3, 5, 7]);\n  const k = p * p - q;\n  const corr = `$${k}$`;\n  const dists = [`$${k-4}$`, `$${k-2}$`, `$${k+2}$`, `$${k+4}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}-${2*p}x+k=0$의 한 근이 $${p}+\\\\sqrt{${q}}$일 때, 상수 $k$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$(x-${p})^{2}=${q}$에서 $k=${p*p}-${q}=${k}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1097":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(1, 3), c = randInt(2, 4);\n  const rad = p * p + c;\n  const corr = `$x=${p}\\\\pm\\\\sqrt{${rad}}$`;\n  const dists = [\n    `$x=${p}\\\\pm\\\\sqrt{${rad-1}}$`,\n    `$x=${p+1}\\\\pm\\\\sqrt{${rad}}$`,\n    `$x=-${p}\\\\pm\\\\sqrt{${rad}}$`,\n    `$x=${p}\\\\pm\\\\sqrt{${rad+2}}$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $\\\\dfrac{1}{4}x^{2}-${frac(p, 2)}x=${frac(c, 4)}$의 해를 고르시오.`,\n    choices, answer,\n    solution: `양변에 $4$를 곱하면 $x^{2}-${2*p}x-${c}=0$이므로 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1098":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r1 = -randInt(3, 5), r2 = -randInt(2, 4);\n  const b = r1 * r2;             \n  const y1 = randInt(1, 3), y2 = randInt(2, 4);\n  const a = -(y1 + y2);             \n  return {\n    stem: `지호와 수민이가 이차방정식 $x^{2}+ax+b=0$을 푸는데 지호는 $x$의 계수를 잘못 보고 풀어 두 근을 $${r1}$, $${r2}$로 구했고 수민이는 상수항을 잘못 보고 풀어 두 근을 $${y1}$, $${y2}$로 구했다. 이때 $b-a$의 값을 구하시오.`,\n    choices: [], answer: String(b - a),\n    solution: `$b=${b}$, $a=${a}$이므로 $b-a=${b-a}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1099":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const x = randInt(8, 13), d = randInt(3, 6);\n  const diff = x * x - 4 * (x + d);\n  const sum = 2 * x + d;\n  const corr = `$${sum}$`;\n  const dists = [`$${sum-4}$`, `$${sum-2}$`, `$${sum+2}$`, `$${sum+4}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `어떤 두 양수의 차는 $${d}$이고, 작은 수의 제곱은 큰 수의 $4$배보다 $${diff}$만큼 크다고 한다. 이때 두 수의 합을 고르시오.`,\n    choices, answer,\n    solution: `작은 수를 $x$라 하면 $x^{2}=4(x+${d})${fmtSign(diff)}$에서 $x=${x}$이므로 두 수의 합은 $${sum}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1100":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const n = randInt(8, 15);\n  const games = (n * (n - 1)) / 2;\n  const corr = `$${n}$팀`;\n  const dists = [`$${n-3}$팀`, `$${n-2}$팀`, `$${n-1}$팀`, `$${n+1}$팀`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `리그전은 경기에 참가한 모든 팀이 서로 한 번씩 경기를 치르는 진행 방법이다. 축구 경기를 리그전으로 치렀더니 총 $${games}$경기가 치러졌다. 이때 참가한 팀은 모두 몇 팀인지 고르시오.`,\n    choices, answer,\n    solution: `$\\\\dfrac{x(x-1)}{2}=${games}$에서 $x(x-1)=${2*games}$이므로 $x=${n}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1101":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const t = randInt(1, 3), t2 = t + randInt(2, 4);\n  const v = 5 * (t + t2);\n  const h0 = 50 + randInt(1, 3) * 10;\n  const target = h0 + 5 * t * t2;\n  const corr = `$${t}$초`;\n  const dists = [`$${t+1}$초`, `$${t+2}$초`, `$${t+3}$초`, `$${t+4}$초`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `지면으로부터 $${h0}\\\\,\\\\mathrm{m}$ 높이의 건물 옥상에서 초속 $${v}\\\\,\\\\mathrm{m}$로 쏘아 올린 폭죽의 $x$초 후 높이는 $${h0}+${v}x-5x^{2}\\\\,\\\\mathrm{m}$이다. 이 폭죽이 처음으로 지면으로부터 높이가 $${target}\\\\,\\\\mathrm{m}$인 지점에서 터지도록 하려면 쏘아 올린 지 몇 초 후에 터지도록 해야 하는지 고르시오.`,\n    choices, answer,\n    solution: `$${h0}+${v}x-5x^{2}=${target}$에서 $(x-${t})(x-${t2})=0$이므로 처음으로 도달하는 시간은 $${t}$초 후이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1102":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(2, 5);\n                                                                                  \n  const b = randInt(2, 5);\n  return {\n    stem: `다음 이차방정식을 $ax^{2}+bx-10=0$ 꼴로 나타낼 때, $a+b$의 값을 구하시오.\\n$(x-${k})(x+${k})=2x^{2}+${b}x-${k*k+10}$`,\n    choices: [], answer: String(1 + b),\n    solution: `정리하면 $x^{2}+${b}x-10=0$이므로 $a=1$, $b=${b}$, $a+b=${1+b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1103":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(2, 5);\n  const corr = `$${k}$`;\n  const dists = [`$-2$`, `$-1$`, `$0$`, `$${k+1}$`].filter(s => s !== corr);\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `$ax^{2}+6=(${k}x+1)(x-2)$가 $x$에 대한 이차방정식일 때, $a$의 값이 될 수 없는 것을 고르시오.`,\n    choices, answer,\n    solution: `우변의 $x^{2}$ 계수가 $${k}$이므로 $a\\\\neq ${k}$이어야 한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1104":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 5);\n  const corr = `$3x^{2}-${3*r+1}x+${r}=0 [${r}]$`;\n  const dists = [\n    `$x^{2}-4x=0 [1]$`,\n    `$x^{2}=9 [\\\\sqrt{2}]$`,\n    `$x^{2}+1=0 [0]$`,\n    `$2x^{2}-7x+3=0 [2]$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: \"다음 중 [ ] 안의 수가 주어진 이차방정식의 해가 되는 것을 고르시오.\",\n    choices, answer,\n    solution: `$(3x-1)(x-${r})=0$이므로 $x=${r}$이 해이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1105":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const r = randInt(2, 4), a = randInt(1, 4), b = randInt(1, 3);\n  const c1 = -(r * r + a * r), c2 = -(b * r * r - 5 * r);\n  return {\n    stem: `두 이차방정식 $x^{2}+ax${fmtSign(c1)}=0$, $bx^{2}-5x${fmtSign(c2)}=0$의 공통인 근이 $x=${r}$일 때, $a+b$의 값을 구하시오.`,\n    choices: [], answer: String(a + b),\n    solution: `$x=${r}$을 각각 대입하면 $a=${a}$, $b=${b}$이므로 $a+b=${a+b}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1106":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = pick([4, 5]);\n                                                                                                 \n                                                                                                                                                                   \n  return {\n    stem: `이차방정식 $(a-3)x^{2}+a^{2}x+9=0$의 한 근이 $-1$일 때, 다른 한 근을 $r$라 하자. $5r$의 값을 구하시오. (단, $a$는 상수)`,\n    choices: [], answer: \"9\",\n    solution: `$x=-1$을 대입하면 $(a-3)(a+2)=0$이고 $a\\\\neq 3$이므로 $a=-2$이다.\\n$-5x^{2}+4x+9=0$에서 $r=\\\\dfrac{9}{5}$이므로 $5r=9$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1107":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 5), k = pick([2, 3]);\n  const m = k * p * p;\n  const corr = `$${m}$`;\n  const dists = [`$${m-4}$`, `$${m-2}$`, `$${m+2}$`, `$${m+4}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $${k}x^{2}-${2*k*p}x+m=0$이 중근을 가질 때, 상수 $m$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$${k}(x-${p})^{2}=0$이 되어야 하므로 $m=${m}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1108":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const p = randInt(2, 6), d = randInt(3, 8);\n  const sum = 2 * p;\n  const corr = `$${sum}$`;\n  const dists = [`$-${sum}$`, `$-${d}$`, `$0$`, `$${sum+2}$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $(x-${p})^{2}=${d*d}$의 두 근을 $a$, $b$라 할 때, $a+b$의 값을 고르시오.`,\n    choices, answer,\n    solution: `$x=${p}\\\\pm${d}$이므로 두 근의 합 $a+b=${sum}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1109":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const q = randInt(3, 8);\n                                                                                                                                      \n  const qv = pick([6, 9]);\n  const pv = (qv * qv - 24) / 3;\n  return {\n    stem: `이차방정식 $3x^{2}-${2*qv}x+p=0$의 근이 $x=\\\\dfrac{q\\\\pm2\\\\sqrt{6}}{3}$일 때, 유리수 $p$, $q$에 대하여 $q-p$의 값을 구하시오.`,\n    choices: [], answer: String(qv - pv),\n    solution: `$q=${qv}$, $${qv*qv}-3p=24$에서 $p=${pv}$이므로 $q-p=${qv-pv}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1110":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const a = randInt(3, 6), b = -(a - 1);                                                                               \n  const av = 3, bv = -4;\n  const corr = `$x=-4$ 또는 $x=1$`;\n  const dists = [\n    `$x=-3$ 또는 $x=2$`,\n    `$x=-2$ 또는 $x=3$`,\n    `$x=-1$ 또는 $x=4$`,\n    `$x=-5$ 또는 $x=2$`\n  ];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $(x-2)(x+1)=-2x+10$의 두 근을 $a$, $b$라 할 때, $a>b$이다. 이차방정식 $x^{2}+ax+b=0$의 해를 고르시오.`,\n    choices, answer,\n    solution: `$a=3$, $b=-4$이므로 $x^{2}+3x-4=0$, $(x+4)(x-1)=0$에서 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1111":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const c = pick([1, 2, 3]);\n                                                                                                                \n  const q = 25 + 160 * c;\n  return {\n    stem: `이차방정식 $0.4x^{2}+\\\\dfrac{1}{2}x-${c}=0$의 근이 $x=\\\\dfrac{p\\\\pm\\\\sqrt{q}}{8}$일 때, 정수 $p$, $q$에 대하여 $p+q$의 값을 구하시오.`,\n    choices: [], answer: String(-5 + q),\n    solution: `양변에 $10$을 곱하면 $4x^{2}+5x-${10*c}=0$, $x=\\\\dfrac{-5\\\\pm\\\\sqrt{${q}}}{8}$이므로 $p+q=${-5+q}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1112":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n                                                           \n  const corr = `$\\\\dfrac{1}{2}$`;\n  const dists = [`$1$`, `$2$`, `$3$`, `$4$`];\n  const { choices, answer } = makeChoices(corr, dists);\n  return {\n    stem: `이차방정식 $x^{2}+(2k-3)x+k^{2}=0$이 서로 다른 두 실근을 가질 때, 다음 중 상수 $k$의 값으로 가능한 것을 고르시오.`,\n    choices, answer,\n    solution: `$(2k-3)^{2}-4k^{2}=-12k+9>0$에서 $k<\\\\dfrac{3}{4}$이므로 가능한 것은 ${corr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1113":"return (function() {\n  const _l_res = (function() {\n  const fmtPoly = (a, b, c, v='x') => {\n  let s = '';\n  if (a !== 0) s += (a === 1 ? '' : a === -1 ? '-' : a) + v + '^{2}';\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + v;\n  if (c !== 0) s += (c > 0 ? (s ? '+' : '') : '-') + Math.abs(c);\n  return s || '0';\n};\nconst fmtLin = (a, b, v='x') => {\n  let s = a === 0 ? '' : (a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`);\n  if (b !== 0) s += (b > 0 ? (s ? '+' : '') : '-') + Math.abs(b);\n  return s || '0';\n};\nconst fmtSign = (n) => n >= 0 ? `+${n}` : `${n}`;\nconst sortNums = (arr) => arr.slice().sort((a, b) => a - b);\n  const k = randInt(3, 7);\n                                                                                           \n  const ans = k * k + 2;\n  return {\n    stem: `이차방정식 $x^{2}+${k+4}x-5=4x-4$의 한 근을 $x=a$라고 할 때, $a^{2}+\\\\dfrac{1}{a^{2}}$의 값을 구하시오.`,\n    choices: [], answer: String(ans),\n    solution: `정리하면 $x^{2}+${k}x-1=0$에서 $a-\\\\dfrac{1}{a}=-${k}$이므로 $a^{2}+\\\\dfrac{1}{a^{2}}=${k}^{2}+2=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();"};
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
  const __SH = {"fc2_786":2929239656,"fc2_787":2766137394,"fc2_788":4290088870,"fc2_789":4154584462,"fc2_790":3312639638,"fc2_791":3806357769,"fc2_792":3344659829,"fc2_793":1912747761,"fc2_794":4126672196,"fc2_795":1932027476,"fc2_796":4053133306,"fc2_797":3744488993,"fc2_798":1338996900,"fc2_799":2726731928,"fc2_800":3779406990,"fc2_801":4031061840,"fc2_802":2837592685,"fc2_803":3920958984,"fc2_804":539530345,"fc2_805":261678838,"fc2_806":310677579,"fc2_807":3477256681,"fc2_808":420303013,"fc2_809":1603312593,"fc2_810":2257969106,"fc2_811":3888508586,"fc2_812":950969290,"fc2_814":4252713848,"fc2_815":4041713361,"fc2_816":1439475599,"fc2_817":1303063618,"fc2_818":2799154593,"fc2_819":3419236050,"fc2_820":1920585344,"fc2_821":2545343887,"fc2_822":2659289802,"fc2_823":4228072254,"fc2_824":3385095494,"fc2_825":756562947,"fc2_826":752960074,"fc2_827":602909210,"fc2_828":966665357,"fc2_829":3927990882,"fc2_830":1766358658,"fc2_831":3766900168,"fc2_832":2023337955,"fc2_833":317173277,"fc2_834":3804930072,"fc2_835":1613488332,"fc2_836":1679926296,"fc2_837":3120992910,"fc2_838":620514309,"fc2_839":484120731,"fc2_840":2650063519,"fc2_841":4224703896,"fc2_842":3611089930,"fc2_843":3434018270,"fc2_844":4086015950,"fc2_845":3459996652,"fc2_846":3979830142,"fc2_847":2382880951,"fc2_848":1306654381,"fc2_849":792213502,"fc2_850":3641410304,"fc2_851":1401877281,"fc2_852":3354329214,"fc2_853":2903500833,"fc2_854":3784565493,"fc2_855":277179316,"fc2_856":291897666,"fc2_857":838580340,"fc2_858":3247821049,"fc2_859":422499522,"fc2_860":4173200928,"fc2_861":140744567,"fc2_862":1708789427,"fc2_863":2503164452,"fc2_864":2452868145,"fc2_865":1644419097,"fc2_866":3519632897,"fc2_867":2516987153,"fc2_868":667738858,"fc2_869":2781308970,"fc2_870":1033248666,"fc2_871":2084636668,"fc2_872":2456736060,"fc2_873":21193276,"fc2_874":1100252577,"fc2_875":4004541600,"fc2_876":1515058647,"fc2_877":3374129978,"fc2_878":3659984267,"fc2_879":1928358061,"fc2_880":3462874874,"fc2_881":3807354846,"fc2_882":3031160822,"fc2_883":270055739,"fc2_884":3206794393,"fc2_885":2099578631,"fc2_886":1584613088,"fc2_887":1222963785,"fc2_888":1711300664,"fc2_889":3127812334,"fc2_890":3697169819,"fc2_891":3427556445,"fc2_892":812233474,"fc2_893":298342591,"fc2_894":809042820,"fc2_895":11504671,"fc2_896":1140726917,"fc2_897":347631241,"fc2_898":4097269081,"fc2_899":2156791223,"fc2_900":1418364096,"fc2_901":2457835351,"fc2_902":1672968467,"fc2_903":2101820106,"fc2_904":2409792597,"fc2_905":1769240673,"fc2_906":3844151240,"fc2_907":1744015628,"fc2_908":1798637369,"fc2_909":1290537049,"fc2_910":1370218244,"fc2_911":876582047,"fc2_912":3631047894,"fc2_913":2730222237,"fc2_914":69605442,"fc2_915":2451506784,"fc2_916":4029816683,"fc2_917":1703319455,"fc2_918":1615233066,"fc2_920":3146330300,"fc2_921":920062024,"fc2_922":740544354,"fc2_923":1496645165,"fc2_924":893968919,"fc2_925":988164626,"fc2_926":4236878412,"fc2_927":2969939499,"fc2_928":2509529618,"fc2_929":3541512511,"fc2_930":2661135557,"fc2_931":3236164266,"fc2_932":4216439637,"fc2_933":2509645891,"fc2_934":3618851138,"fc2_935":3917048216,"fc2_936":4217265264,"fc2_937":769235032,"fc2_938":560018022,"fc2_939":2489223396,"fc2_940":3552096925,"fc2_941":2151134037,"fc2_942":479247911,"fc2_943":3169455345,"fc2_944":343042426,"fc2_945":67702897,"fc2_946":2445363287,"fc2_947":2857722518,"fc2_948":2994498269,"fc2_949":3003044718,"fc2_950":130634297,"fc2_951":4132796471,"fc2_952":89513733,"fc2_953":2235530099,"fc2_954":3847787655,"fc2_955":2438335623,"fc2_956":3327123225,"fc2_957":3404347194,"fc2_958":1340921768,"fc2_959":1304922251,"fc2_960":1732672770,"fc2_961":3287315038,"fc2_962":2075435499,"fc2_963":1720490739,"fc2_964":1868237210,"fc2_965":3954194024,"fc2_966":833114727,"fc2_967":516679217,"fc2_968":4293441212,"fc2_969":3557721446,"fc2_970":3090089791,"fc2_971":4210729001,"fc2_972":413944485,"fc2_973":3520871231,"fc2_974":2723215065,"fc2_975":1765860222,"fc2_976":3345061323,"fc2_977":4075718275,"fc2_978":2788947093,"fc2_979":2153122496,"fc2_980":1558096739,"fc2_981":812062029,"fc2_982":188767180,"fc2_984":2559175994,"fc2_985":821002740,"fc2_986":1051099808,"fc2_987":3673653387,"fc2_988":1432249182,"fc2_989":1893458871,"fc2_990":1364370259,"fc2_991":1382141299,"fc2_992":1776288896,"fc2_993":1798374005,"fc2_994":4047490059,"fc2_995":2586346243,"fc2_996":2003055981,"fc2_997":481984543,"fc2_998":1025921872,"fc2_999":262298783,"fc2_1000":3540349333,"fc2_1001":3795006743,"fc2_1002":914812076,"fc2_1003":2957512155,"fc2_1004":3788591893,"fc2_1005":1558445512,"fc2_1006":2022736094,"fc2_1007":2924006183,"fc2_1008":1638121268,"fc2_1009":2576131930,"fc2_1010":674717844,"fc2_1011":4240512371,"fc2_1013":3232452674,"fc2_1014":2146360728,"fc2_1015":4243814658,"fc2_1016":2716999888,"fc2_1017":2403846347,"fc2_1018":3946405441,"fc2_1019":4060908260,"fc2_1020":1955073977,"fc2_1021":3556771231,"fc2_1022":949757614,"fc2_1023":3415018727,"fc2_1025":1415578041,"fc2_1026":366107329,"fc2_1027":1435971872,"fc2_1028":3266700941,"fc2_1029":1193602354,"fc2_1030":4152007474,"fc2_1031":1377338241,"fc2_1032":3765944207,"fc2_1033":1690258352,"fc2_1034":1008242144,"fc2_1035":1450839390,"fc2_1036":3927353993,"fc2_1037":728882323,"fc2_1038":3119247499,"fc2_1039":63848715,"fc2_1040":917801007,"fc2_1041":2077531024,"fc2_1042":2127673255,"fc2_1043":1144343054,"fc2_1044":2776662001,"fc2_1045":3159724398,"fc2_1046":141941955,"fc2_1047":2219763532,"fc2_1048":1895908078,"fc2_1049":3038213219,"fc2_1050":1036142459,"fc2_1051":934731167,"fc2_1052":3451113828,"fc2_1053":2803207835,"fc2_1054":3926786963,"fc2_1055":118737166,"fc2_1056":2110812562,"fc2_1057":2833570645,"fc2_1058":1818278260,"fc2_1059":1445282947,"fc2_1060":3558585530,"fc2_1061":2677061459,"fc2_1062":198347395,"fc2_1063":3510332168,"fc2_1064":4011074998,"fc2_1065":429998263,"fc2_1066":1910506935,"fc2_1067":3987640050,"fc2_1068":1324453392,"fc2_1069":4217665618,"fc2_1070":4271300873,"fc2_1071":3284233682,"fc2_1072":2018868269,"fc2_1073":4269960980,"fc2_1074":2737997121,"fc2_1075":1821403714,"fc2_1076":1948444075,"fc2_1077":3610180356,"fc2_1078":3091013643,"fc2_1079":3427431373,"fc2_1080":679860938,"fc2_1081":792545497,"fc2_1082":2967812327,"fc2_1083":3342231365,"fc2_1084":2210505442,"fc2_1085":1287941175,"fc2_1086":940359464,"fc2_1087":461078808,"fc2_1088":1931820570,"fc2_1089":1473038761,"fc2_1090":1725530545,"fc2_1091":3864820788,"fc2_1092":1901803147,"fc2_1093":1086863060,"fc2_1094":257779065,"fc2_1095":148399920,"fc2_1096":1982165212,"fc2_1097":1437602556,"fc2_1098":798325222,"fc2_1099":4053565856,"fc2_1100":3950570775,"fc2_1101":685924083,"fc2_1102":2461218082,"fc2_1103":1487511796,"fc2_1104":2714595329,"fc2_1105":3580990092,"fc2_1106":2492004134,"fc2_1107":3666294481,"fc2_1108":39126067,"fc2_1109":2379430340,"fc2_1110":2033882769,"fc2_1111":1425051235,"fc2_1112":3461368675,"fc2_1113":997226494};
  REGISTER({unit:"m3_quadeq", types:__ids.map(id=>({id})), make(id,seed){ const key=String(id); if(!__fns[key]) throw Error('unknown class type '+key); const __callSeed=((Math.imul(seed>>>0,0x9e3779b1)^(__SH[key]>>>0))>>>0); __M.random=__rng(__callSeed); if(__H&&typeof __H.setSeed==='function')__H.setSeed(__callSeed); const raw=__fns[key](__PT,__H,__G,seed); if(!raw) throw Error('empty class output '+key); const make=()=>{const c0=raw.c??raw.choices??null,c=Array.isArray(c0)&&c0.length?c0.map(String):null;let a=raw.a??raw.answer;if(c){const s=String(a??'').trim(),ix='①②③④⑤'.indexOf(s);if(ix>=0)a=ix+1;else if(Number.isInteger(Number(a))&&Number(a)>=1&&Number(a)<=c.length)a=Number(a);else{const j=c.findIndex(x=>x.trim()===s);a=j>=0?j+1:a;}}else a=String(a??'');const f=raw.figure??raw.figure_svg??raw.svg??null;return {question:String(raw.q??raw.stem??raw.question??''),choices:c,answer:a,solution:String(raw.e??raw.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(f):f)};}; const g=__H&&typeof __H.guard==='function'?__H.guard({make:()=>make()}):null; return g?g.make(key,seed):make(); }});
}) (REGISTER);

// ==BLOCK C2-end==
