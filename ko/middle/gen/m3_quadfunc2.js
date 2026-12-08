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

  function vForm(a, p, q) {
    const aStr = a === 1 ? '' : a === -1 ? '-' : String(a);
    const xStr = p === 0 ? 'x^{2}' : `(x${H.sign(-p)})^{2}`;
    const qStr = q === 0 ? '' : H.sign(q);
    return `y=${aStr}${xStr}${qStr}`;
  }

  ;

  ;


  ;


  ;


  T.push({
    id: 'm3quadfunc2a103',
    gen(R) {
      const mode = R.int(0, 1);
      const p = R.nz(-6, 6);
      const a = R.pick([-3, -2, -1, 1, 2, 3]);
      const q = R.nz(-8, 8);
      const d1 = R.pick([-2, -1, 1, 2]);
      const d2 = R.pick([-4, -3, 3, 4]);
      const x1 = p + d1, y1 = a * d1 * d1 + q;
      const x2 = p + d2, y2 = a * d2 * d2 + q;

      if (mode === 0) {
        const correct = `$${vForm(a, p, q)}$`;
        const wrongs = [
          `$${vForm(a, -p, q)}$`,
          `$${vForm(-a, p, q)}$`,
          `$${vForm(a, p, -q)}$`,
          `$${vForm(-a, -p, q)}$`,
          `$${vForm(a + (a > 0 ? 1 : -1), p, q)}$`,
          `$${vForm(a, -p, -q)}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        const question = `축의 방정식이 $x=${p}$이고 두 점 $(${x1}, ${y1})$, ${H.m(`(${x2}, ${y2})`, '을를')} 지나는 포물선을 그래프로 하는 이차함수의 식을 $y=a(x-p)^{2}+q$ 꼴로 나타낸 것을 고르세요.`;
        const solution = `축의 방정식이 $x=${p}$이므로 이차함수의 식을 $${vForm('a', p, q)}$로 놓는다. 두 점 $(${x1}, ${y1})$, ${H.m(`(${x2}, ${y2})`, '을를')} 대입하면\n$${y1}=${d1 * d1}a+q$\n$${y2}=${d2 * d2}a+q$\n이고 두 식을 연립하여 풀면 $a=${a}$, $q=${q}$이므로 구하는 식은 ${correct}이다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution };
      } else {
        const ans = a + p + q;
        const question = `축의 방정식이 $x=${p}$이고 두 점 $(${x1}, ${y1})$, ${H.m(`(${x2}, ${y2})`, '을를')} 지나는 포물선을 그래프로 하는 이차함수의 식이 $y=a(x-p)^{2}+q$일 때, 상수 $a$, $p$, $q$에 대하여 $a+p+q$의 값을 구하세요.`;
        const solution = `축의 방정식이 $x=${p}$이므로 $p=${p}$이고 식을 $${vForm('a', p, 'q')}$로 놓는다. 두 점 $(${x1}, ${y1})$, ${H.m(`(${x2}, ${y2})`, '을를')} 대입하면 $${y1}=${d1 * d1}a+q$, $${y2}=${d2 * d2}a+q$이므로 연립하여 풀면 $a=${a}$, $q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`;
        return { question, answer: ans, solution };
      }
    }
  });


  ;


  ;


  ;


  ;


  ;

  return {
    unit: 'm3_quadfunc2',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m3quadfunc2a103"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  function vForm(a, p, q) {
    const aStr = a === 1 ? '' : a === -1 ? '-' : String(a);
    const xPart = p === 0 ? 'x^{2}' : '\\left(' + H.poly([[1, 'x'], [-p, '']]) + '\\right)^{2}';
    const qStr = q === 0 ? '' : H.sign(q);
    return aStr + xPart + qStr;
  }

  T.push({
    id: 'm3quadfunc2a5201',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {
        const a = R.nz(-5, 5);
        const p = R.nz(-6, 6);
        const q = R.int(-15, 15);
        const eq = 'y=' + vForm(a, p, q);
        const mm = a < 0 ? '최댓값' : '최솟값';
        const question = `이차함수 ${H.m(eq, '은는')} $x=p$일 때 ${mm} $q$를 갖습니다. $p+q$의 값을 구하세요.`;
        const ans = p + q;
        const solution = `주어진 이차함수의 꼭짓점의 좌표가 $\\left(${p}, ${q}\\right)$이므로 $x=${p}$일 때 ${mm} ${H.m(q, '을를')} 갖는다. 따라서 $p=${p}$, $q=${q}$이므로 $p+q=${ans}$이다.`;
        return { question, answer: ans, solution };
      } else if (mode === 2) {
        const a = R.nz(-4, 4);
        const p = R.nz(-5, 5);
        const q = R.int(-12, 12);
        const b = -2 * a * p;
        const c = a * p * p + q;
        const eq = 'y=' + H.poly([[a, 'x^{2}'], [b, 'x'], [c, '']]);
        const vEq = 'y=' + vForm(a, p, q);
        const mm = a < 0 ? '최댓값' : '최솟값';
        const askBoth = R.int(0, 1) === 1;
        if (!askBoth) {
          const question = `이차함수 ${H.m(eq, '의')} ${mm}을 구하세요.`;
          const solution = `${H.m(eq, '을를')} 변형하면 $${vEq}$이므로 $x=${p}$일 때 ${mm}은 $${q}$이다.`;
          return { question, answer: q, solution };
        } else {
          const question = `이차함수 ${H.m(eq, '은는')} $x=p$일 때 ${mm} $q$를 갖습니다. $p+q$의 값을 구하세요.`;
          const ans = p + q;
          const solution = `${H.m(eq, '을를')} 변형하면 $${vEq}$이므로 $p=${p}$, $q=${q}$이다. 따라서 $p+q=${ans}$이다.`;
          return { question, answer: ans, solution };
        }
      } else {
        const a1 = R.int(-4, -1);
        const p1 = R.nz(-4, 4);
        const M = R.int(-10, 25);
        const eq1 = 'y=' + H.poly([[a1, 'x^{2}'], [-2 * a1 * p1, 'x'], [a1 * p1 * p1 + M, '']]);
        const vEq1 = 'y=' + vForm(a1, p1, M);

        const a2 = R.int(1, 4);
        const p2 = R.nz(-4, 4);
        const m = R.int(-15, 15);
        const eq2 = 'y=' + H.poly([[a2, 'x^{2}'], [-2 * a2 * p2, 'x'], [a2 * p2 * p2 + m, '']]);
        const vEq2 = 'y=' + vForm(a2, p2, m);

        const ans = M + m;
        const question = `이차함수 ${H.m(eq1, '의')} 최댓값을 $M$, 이차함수 ${H.m(eq2, '의')} 최솟값을 $m$이라 할 때, $M+m$의 값을 구하세요.`;
        const solution = `$${eq1}$을 변형하면 $${vEq1}$이므로 최댓값은 $M=${M}$이고, $${eq2}$을 변형하면 $${vEq2}$이므로 최솟값은 $m=${m}$이다. 따라서 $M+m=${ans}$이다.`;
        return { question, answer: ans, solution };
      }
    }
  });

  ;

  ;

  ;

  T.push({
    id: 'm3quadfunc2a5205',
    gen(R) {
      const style = R.int(1, 3);
      if (style === 1) {
        const useFrac = R.int(0, 1) === 1;
        if (useFrac) {
          const s = R.pick([-1, 1]);
          const p = R.pick([-5, -3, -1, 1, 3, 5]);
          const b = -s * p;
          const aVal = R.int(-10, 10);
          const qNum = 2 * aVal - s * p * p;
          const qTex = H.frac(qNum, 2);
          // y = (s/2)x^2 + bx + a  (꼭짓점 x=p, 최대·최소 = a - s p^2/2)
          const eq = 'y=' + (s < 0 ? '-' : '') + '\\frac{1}{2}x^{2}' + (b > 0 ? '+' : '-') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'x+a';
          const mm = s < 0 ? '최댓값' : '최솟값';
          const question = `이차함수 ${H.m(eq, '의')} ${mm}이 ${H.m(qTex, '일')} 때, 상수 $a$의 값을 구하세요.`;
          const solution = `주어진 식을 변형하면 꼭짓점의 $x$좌표는 $${p}$이고 ${mm}은 $a${H.sign(H.frac(-s * p * p, 2))}=${qTex}$이다. 따라서 $a=${aVal}$이다.`;
          return { question, answer: aVal, solution };
        } else {
          const aCoeff = R.pick([-3, -2, -1, 1, 2, 3]);
          const p = R.nz(-5, 5);
          const b = -2 * aCoeff * p;
          const d = R.int(-5, 5);
          const aVal = R.int(-10, 15);
          const cTotal = aVal + d;
          const q = cTotal - aCoeff * p * p;
          const constPart = d === 0 ? '+a' : '+a' + H.sign(d);
          const eq = 'y=' + H.poly([[aCoeff, 'x^{2}'], [b, 'x']]) + constPart;
          const mm = aCoeff < 0 ? '최댓값' : '최솟값';
          const question = `이차함수 ${H.m(eq, '의')} ${mm}이 ${H.m(q, '일')} 때, 상수 $a$의 값을 구하세요.`;
          const solution = `주어진 식을 변형하면 $x=${p}$일 때 ${mm}은 $a${H.sign(d - aCoeff * p * p)}=${q}$이다. 따라서 $a=${aVal}$이다.`;
          return { question, answer: aVal, solution };
        }
      } else if (style === 2) {
        const aCoeff = R.pick([-2, -1, 1, 2]);
        const p = R.nz(-5, 5);
        const bCoeff = -2 * aCoeff * p;
        const bVal = R.int(-12, 15);
        const q = bVal - aCoeff * p * p;
        const eq = 'y=' + H.poly([[aCoeff, 'x^{2}'], [bCoeff, 'x']]) + '+b';
        const mm = aCoeff < 0 ? '최댓값' : '최솟값';
        const question = `이차함수 ${H.m(eq, '의')} ${mm}이 ${H.m(q, '일')} 때, 상수 $b$의 값을 구하세요.`;
        const solution = `주어진 식을 변형하면 $x=${p}$일 때 ${mm}은 $b${H.sign(-aCoeff * p * p)}=${q}$이다. 따라서 $b=${bVal}$이다.`;
        return { question, answer: bVal, solution };
      } else {
        const aCoeff = R.pick([-1, 1]);
        const p = R.nz(-5, 5);
        const bCoeff = -2 * aCoeff * p;
        const mCoeff = R.pick([2, 3]);
        const d = R.nz(-6, 6);
        const aVal = R.int(-8, 10);
        const q = mCoeff * aVal + d - aCoeff * p * p;
        const eq = 'y=' + H.poly([[aCoeff, 'x^{2}'], [bCoeff, 'x'], [mCoeff, 'a'], [d, '']]);
        const mm = aCoeff < 0 ? '최댓값' : '최솟값';
        const question = `이차함수 ${H.m(eq, '의')} ${mm}이 ${H.m(q, '일')} 때, 상수 $a$의 값을 구하세요.`;
        const solution = `주어진 식을 변형하면 $x=${p}$일 때 ${mm}은 $${mCoeff}a${H.sign(d - aCoeff * p * p)}=${q}$이다. 따라서 $a=${aVal}$이다.`;
        return { question, answer: aVal, solution };
      }
    }
  });

  ;

  ;

  ;

  return {
    unit: 'm3_quadfunc2',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m3quadfunc2a5201","m3quadfunc2a5205"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  const SC_NUM = [
    ['두 자연수', '수', '개'], ['두 정수', '수', '개'], ['두 실수', '수', ''], ['두 양수', '수', ''],
    ['두 과일 상자의 무게', '무게', 'kg'], ['두 쌀자루의 무게', '무게', 'kg'], ['두 수하물의 무게', '무게', 'kg'], ['두 아령의 무게', '무게', 'kg'],
    ['두 리본의 길이', '길이', 'cm'], ['두 철사의 길이', '길이', 'cm'], ['두 나무 막대의 길이', '길이', 'cm'], ['두 끈의 길이', '길이', 'cm'],
    ['두 산책로의 길이', '길이', 'm'], ['두 다리의 길이', '길이', 'm'], ['두 터널의 길이', '길이', 'm'], ['두 울타리의 길이', '길이', 'm'],
    ['두 물통의들이', '양', 'L'], ['두 수조의 물의 양', '양', 'L'], ['두 병의 주스 양', '양', 'mL'], ['두 컵의 우유 양', '양', 'mL'],
    ['두 형제의 나이', '나이', '살'], ['두 자매의 나이', '나이', '살'], ['두 친구의 나이', '나이', '살'], ['두 사촌의 나이', '나이', '살'],
    ['두 선수의 득점', '점수', '점'], ['두 팀의 점수', '점수', '점'], ['두 과목의 점수', '점수', '점'], ['두 게임의 점수', '점수', '점'],
    ['두 학급의 학생 수', '학생 수', '명'], ['두 동아리의 부원 수', '부원 수', '명'], ['두 버스의 승객 수', '승객 수', '명'], ['두 모둠의 인원수', '인원수', '명'],
    ['두 책의 쪽수', '쪽수', '쪽'], ['두 공책의 장수', '장수', '장'], ['두 상자의 사과 수', '사과 수', '개'], ['두 바구니의 귤 수', '귤 수', '개']
  ];

  const SC_SHAPE = [
    ['직사각형', '둘레'], ['직사각형 모양의 화단', '둘레'], ['직사각형 모양의 텃밭', '둘레'], ['직사각형 모양의 액자', '둘레'],
    ['직사각형 모양의 색종이', '둘레'], ['직사각형 모양의 탁자', '둘레'], ['직사각형 모양의 게시판', '둘레'], ['직사각형 모양의 창문', '둘레'],
    ['직사각형 모양의 돗자리', '둘레'], ['직사각형 모양의 타일', '둘레'], ['직사각형 모양의 공원', '둘레'], ['직사각형 모양의 잔디밭', '둘레'],
    ['직사각형 모양의 수영장', '둘레'], ['직사각형 모양의 주차장', '둘레'], ['직사각형 모양의 운동장', '둘레'], ['직사각형 모양의 카드', '둘레'],
    ['직사각형 모양의 간판', '둘레'], ['직사각형 모양의 거울', '둘레'], ['직사각형 모양의 매트', '둘레'], ['직사각형 모양의 쟁반', '둘레'],
    ['삼각형', '합'], ['삼각형 모양의 깃발', '합'], ['삼각형 모양의 표지판', '합'], ['삼각형 모양의 화단', '합'],
    ['삼각형 모양의 색종이', '합'], ['삼각형 모양의 타일', '합'], ['삼각형 모양의 돛', '합'], ['삼각형 모양의 잔디밭', '합'],
    ['삼각형 모양의 지붕', '합'], ['삼각형 모양의 손수건', '합'], ['삼각형 모양의 조각보', '합'], ['삼각형 모양의 공원', '합']
  ];

  const SC_PROJ = [
    ['지면', '공', '쏘아 올린'], ['지면', '물체', '쏘아 올린'], ['지면', '야구공', '던져 올린'], ['지면', '축구공', '차 올린'],
    ['지면', '테니스공', '쳐 올린'], ['지면', '골프공', '쳐 올린'], ['지면', '농구공', '던져 올린'], ['지면', '배구공', '쳐 올린'],
    ['지면', '신호탄', '쏘아 올린'], ['지면', '모형 로켓', '발사한'], ['지면', '물로켓', '발사한'], ['지면', '폭죽', '쏘아 올린'],
    ['지면', '화살', '쏘아 올린'], ['지면', '돌멩이', '던져 올린'], ['지면', '셔틀콕', '쳐 올린'], ['지면', '탁구공', '쳐 올린'],
    ['건물 옥상', '공', '던져 올린'], ['건물 옥상', '물체', '쏘아 올린'], ['타워 위', '공', '쏘아 올린'], ['전망대', '물체', '던져 올린'],
    ['절벽 위', '돌', '던져 올린'], ['다리 위', '공', '던져 올린'], ['언덕 위', '모형 로켓', '발사한'], ['옥상 테라스', '야구공', '던져 올린'],
    ['발사대', '모형 로켓', '쏘아 올린'], ['발사대', '물로켓', '쏘아 올린'], ['성벽 위', '화살', '쏘아 올린'], ['다이빙대', '공', '던져 올린'],
    ['관측소 옥상', '신호탄', '쏘아 올린'], ['체육관 바닥', '배구공', '토스한'], ['운동장', '축구공', '차 올린'], ['잔디밭', '골프공', '쳐 올린']
  ];


  ;


  ;


  ;


  T.push({
    id: 'm3quadfunc2b10504',
    gen(R) {
      const sc = R.pick(SC_NUM);
      const scene = sc[0];
      const isDiff = R.int(0, 1) === 1;
      const k = R.int(5, 40);
      let correct, wrongs, question, solution;

      if (isDiff) {
        const subType = R.int(0, 1);
        if (subType === 0) {
          correct = `$y=x^{2}+${k}x$`;
          wrongs = [
            `$y=x^{2}-${k}x$`,
            `$y=-x^{2}+${k}x$`,
            `$y=-x^{2}-${k}x$`,
            `$y=x^{2}+${2 * k}x$`,
            `$y=2x^{2}+${k}x$`
          ];
          question = `차가 $${k}$인 ${scene}${H.josa(scene, '이가')} 있습니다. 작은 ${sc[1]}${H.josa(sc[1], '을를')} $x$, 두 ${sc[1]}의 곱을 $y$라 할 때, $y$를 $x$에 대한 식으로 바르게 나타낸 것을 고르세요.`;
          solution = `작은 ${sc[1]}${H.josa(sc[1], '이가')} $x$이므로 큰 ${sc[1]}${H.josa(sc[1], '은는')} $x+${k}$이다. 두 ${sc[1]}의 곱이 $y$이므로 $y=x(x+${k})=x^{2}+${k}x$이다.`;
        } else {
          correct = `$y=x^{2}-${k}x$`;
          wrongs = [
            `$y=x^{2}+${k}x$`,
            `$y=-x^{2}+${k}x$`,
            `$y=-x^{2}-${k}x$`,
            `$y=x^{2}-${2 * k}x$`,
            `$y=2x^{2}-${k}x$`
          ];
          question = `차가 $${k}$인 ${scene}${H.josa(scene, '이가')} 있습니다. 큰 ${sc[1]}${H.josa(sc[1], '을를')} $x$, 두 ${sc[1]}의 곱을 $y$라 할 때, $y$를 $x$에 대한 식으로 바르게 나타낸 것을 고르세요.`;
          solution = `큰 ${sc[1]}${H.josa(sc[1], '이가')} $x$이므로 작은 ${sc[1]}${H.josa(sc[1], '은는')} $x-${k}$이다. 두 ${sc[1]}의 곱이 $y$이므로 $y=x(x-${k})=x^{2}-${k}x$이다.`;
        }
      } else {
        correct = `$y=-x^{2}+${k}x$`;
        wrongs = [
          `$y=x^{2}-${k}x$`,
          `$y=x^{2}+${k}x$`,
          `$y=-x^{2}-${k}x$`,
          `$y=-x^{2}+${2 * k}x$`,
          `$y=-2x^{2}+${k}x$`
        ];
        question = `합이 $${k}$인 ${scene}${H.josa(scene, '이가')} 있습니다. 한 ${sc[1]}${H.josa(sc[1], '을를')} $x$, 두 ${sc[1]}의 곱을 $y$라 할 때, $y$를 $x$에 대한 식으로 바르게 나타낸 것을 고르세요.`;
        solution = `한 ${sc[1]}${H.josa(sc[1], '이가')} $x$이므로 다른 ${sc[1]}${H.josa(sc[1], '은는')} $${k}-x$이다. 두 ${sc[1]}의 곱이 $y$이므로 $y=x(${k}-x)=-x^{2}+${k}x$이다.`;
      }
      const ch = H.choices(R, correct, wrongs);
      return { question, choices: ch.choices, answer: ch.answer, solution, scene };
    }
  });


  T.push({
    id: 'm3quadfunc2b10505',
    gen(R) {
      const sc = R.pick(SC_SHAPE);
      const scene = sc[0];
      const isRect = sc[1] === '둘레';
      let question, solution, correct, wrongs, figure;

      if (isRect) {
        const P = R.int(16, 80);
        const dim = R.pick(['가로', '세로']);
        const other = dim === '가로' ? '세로' : '가로';
        const halfCoef = H.frac(P, 2);
        correct = `$y=-x^{2}+${halfCoef}x$`;
        wrongs = [
          `$y=-x^{2}+${P}x$`,
          `$y=x^{2}-${halfCoef}x$`,
          `$y=x^{2}-${P}x$`,
          `$y=-2x^{2}+${P}x$`,
          `$y=-x^{2}+${H.frac(P, 4)}x$`
        ];
        const isTall = R.int(0, 1) === 1;
        const x1 = isTall ? 105 : 80, x2 = isTall ? 195 : 220;
        const y1 = isTall ? 45 : 65, y2 = isTall ? 175 : 155;
        figure = {
          tool: 'drawPolygon',
          input: {
            vertices: [
              { name: 'A', x: x1, y: y1 },
              { name: 'B', x: x1, y: y2 },
              { name: 'C', x: x2, y: y2 },
              { name: 'D', x: x2, y: y1 }
            ],
            angles: [
              { vertex: 'A', from: 'B', to: 'D', type: 'right', radius: 10 },
              { vertex: 'B', from: 'C', to: 'A', type: 'right', radius: 10 },
              { vertex: 'C', from: 'D', to: 'B', type: 'right', radius: 10 },
              { vertex: 'D', from: 'A', to: 'C', type: 'right', radius: 10 }
            ],
            shade: 'gray',
            labels: []
          }
        };
        question = `다음 그림과 같이 둘레의 길이가 $${P}$ cm인 ${scene}${H.josa(scene, '이가')} 있습니다. ${dim}의 길이를 $x$ cm, 넓이를 $y$ $\\text{cm}^{2}$라 할 때, $y$를 $x$에 대한 식으로 바르게 나타낸 것을 고르세요.`.replace('\\text{cm}^{2}', 'cm$^{2}$');
        solution = `${dim}의 길이가 $x$ cm이므로 ${other}의 길이는 $(${halfCoef}-x)$ cm이다. 따라서 넓이 $y$는 $y=x(${halfCoef}-x)=-x^{2}+${halfCoef}x$이다.`;
      } else {
        const S = R.int(9, 50);
        const dim = R.pick(['밑변의 길이', '높이']);
        const other = dim === '밑변의 길이' ? '높이' : '밑변의 길이';
        const halfS = H.frac(S, 2);
        correct = `$y=-\\frac{1}{2}x^{2}+${halfS}x$`;
        wrongs = [
          `$y=-\\frac{1}{2}x^{2}+${S}x$`,
          `$y=-x^{2}+${S}x$`,
          `$y=-x^{2}+${halfS}x$`,
          `$y=\\frac{1}{2}x^{2}-${halfS}x$`,
          `$y=x^{2}-${S}x$`
        ];
        const ax = R.int(115, 165);
        figure = {
          tool: 'drawTriangle',
          input: {
            vertices: [
              { name: 'A', x: ax, y: 50 },
              { name: 'B', x: 80, y: 165 },
              { name: 'C', x: 220, y: 165 }
            ],
            shade: 'gray',
            labels: []
          }
        };
        question = `다음 그림과 같이 밑변의 길이와 높이의 합이 $${S}$ cm인 ${scene}${H.josa(scene, '이가')} 있습니다. ${dim}를 $x$ cm, 넓이를 $y$ cm$^{2}$라 할 때, $y$를 $x$에 대한 식으로 바르게 나타낸 것을 고르세요.`;
        solution = `${dim}가 $x$ cm이므로 ${other}는 $(${S}-x)$ cm이다. 따라서 넓이 $y$는 $y=\\frac{1}{2}x(${S}-x)=-\\frac{1}{2}x^{2}+${halfS}x$이다.`;
      }
      const ch = H.choices(R, correct, wrongs);
      return { question, figure, choices: ch.choices, answer: ch.answer, solution, scene };
    }
  });


  ;


  ;


  T.push({
    id: 'm3quadfunc2b10508',
    gen(R) {
      const sc = R.pick(SC_PROJ);
      const scene = `${sc[0]}에서 ${sc[2]} ${sc[1]}`;
      const isElevated = R.int(0, 1) === 1;

      if (!isElevated) {
        const tHit = R.int(3, 15);
        const v0 = 5 * tHit;
        const eqStr = R.int(0, 1) === 0 ? `${v0}x-5x^{2}` : `-5x^{2}+${v0}x`;
        const question = `지면으로부터 초속 $${v0}$ m로 똑바로 위로 ${sc[2]} ${sc[1]}의 $x$초 후의 높이를 $y$ m라 하면 $x$, $y$ 사이에는 $y=${eqStr}$의 관계가 성립합니다. 이 ${sc[1]}${H.josa(sc[1], '이가')} 지면에 떨어지는 것은 ${sc[2]} 지 몇 초 후인지 구하세요.`;
        const solution = `지면에 떨어질 때의 높이는 $y=0$이므로 $${eqStr}=0$, $-5x(x-${tHit})=0$이다. $x>0$이므로 $x=${tHit}$, 즉 $${tHit}$초 후이다.`;
        return { question, answer: tHit, solution, scene };
      } else {
        const r1 = R.int(4, 12);
        const r2 = R.int(1, r1 - 1);

        const b = 5 * (r1 - r2);
        const h0 = 5 * r1 * r2;
        const eqStr = H.poly([[-5, 'x^{2}'], [b, 'x'], [h0, '']]);
        const fac1 = H.poly([[1, 'x'], [-r1, '']]);
        const fac2 = H.poly([[1, 'x'], [r2, '']]);
        const question = `지면으로부터 $${h0}$ m 높이에서 똑바로 위로 ${sc[2]} ${sc[1]}의 $x$초 후의 지면으로부터의 높이를 $y$ m라 하면 $y=${eqStr}$인 관계가 성립합니다. 이 ${sc[1]}${H.josa(sc[1], '을를')} 쏘아 올리고 나서 지면에 떨어질 때까지 걸린 시간은 몇 초인지 구하세요.`;
        const solution = `지면에 떨어질 때의 높이는 $y=0$이므로 $${eqStr}=0$, $-5(${fac1})(${fac2})=0$이다. $x>0$이므로 $x=${r1}$, 즉 걸린 시간은 $${r1}$초이다.`;
        return { question, answer: r1, solution, scene };
      }
    }
  });

  return {
    unit: 'm3_quadfunc2',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m3quadfunc2b10504","m3quadfunc2b10508"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

