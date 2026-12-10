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


/*F1_LINKED*/;(function(R0,H){const keep=new Set(["f1_91_05_03_m3_f3a_u3_1_1_012", "f1_91_05_03_m3_f3a_u3_1_1_016", "f1_91_05_03_m3_f3a_u3_1_1_018", "f1_91_05_03_m3_f3a_u3_1_2_018", "f1_91_05_04_m3_f3g_u4_1_3_012"]);const R=g=>{g.types=g.types.filter(t=>keep.has(t.id));if(g.types.length)R0(g)};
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
"f1_91_05_03_m3_f3a_u3_1_1_012":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3a_u3_1_1_013":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3a_u3_1_1_015":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3a_u3_1_1_016":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3a_u3_1_1_017":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3a_u3_1_1_018":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,
    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`
  ]);
  return {
    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3a_u3_1_1_019":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3a_u3_1_2_013":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3a_u3_1_2_014":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3a_u3_1_2_015":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3a_u3_1_2_016":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3a_u3_1_2_017":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3a_u3_1_2_018":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = a + b + c;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림은 이차함수 $y=ax^{2}+bx+c$의 그래프이다. 꼭짓점의 좌표가 $(${p}, ${q})$이고 $(0, ${c})$를 지날 때, $a+b+c$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${a}(x-(${p}))^{2}+(${q})$을 전개하면 $a=${a}, b=${b}, c=${c}$이므로 $a+b+c=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3a_u3_1_2_019":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3a_u3_1_2_020":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3a_u3_1_3_013":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3a_u3_1_3_014":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3a_u3_1_3_015":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3a_u3_1_3_016":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3a_u3_1_3_017":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3a_u3_1_3_018":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,
    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`
  ]);
  return {
    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3a_u3_1_3_019":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3a_u3_1_3_020":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3b_u3_1_1_016":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3b_u3_1_1_019":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = a + b + c;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림은 이차함수 $y=ax^{2}+bx+c$의 그래프이다. 꼭짓점의 좌표가 $(${p}, ${q})$이고 $(0, ${c})$를 지날 때, $a+b+c$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${a}(x-(${p}))^{2}+(${q})$을 전개하면 $a=${a}, b=${b}, c=${c}$이므로 $a+b+c=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3b_u3_1_2_012":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,
    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`
  ]);
  return {
    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3b_u3_1_2_015":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3b_u3_1_2_016":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3b_u3_1_2_017":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3b_u3_1_2_020":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3b_u3_1_3_001":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3b_u3_1_3_011":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3b_u3_1_3_012":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3b_u3_1_3_013":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,
    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`
  ]);
  return {
    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3b_u3_1_3_014":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3b_u3_1_3_015":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3c_u4_1_1_014":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3c_u4_1_1_015":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3c_u4_1_1_016":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3c_u4_1_1_017":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3c_u4_1_1_018":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3c_u4_1_1_019":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3c_u4_1_2_015":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3c_u4_1_2_016":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3c_u4_1_2_017":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3c_u4_1_2_018":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3c_u4_1_3_014":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3c_u4_1_3_016":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = a + b + c;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림은 이차함수 $y=ax^{2}+bx+c$의 그래프이다. 꼭짓점의 좌표가 $(${p}, ${q})$이고 $(0, ${c})$를 지날 때, $a+b+c$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${a}(x-(${p}))^{2}+(${q})$을 전개하면 $a=${a}, b=${b}, c=${c}$이므로 $a+b+c=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3d_u3_1_1_012":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3d_u3_1_1_018":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3d_u3_1_1_019":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3d_u3_1_2_002":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3d_u3_1_2_015":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3d_u3_1_2_016":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,
    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`
  ]);
  return {
    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3d_u3_1_2_017":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3d_u3_1_2_018":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3d_u3_1_2_019":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3d_u3_1_2_020":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,
    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`
  ]);
  return {
    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3d_u3_1_3_013":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3d_u3_1_3_015":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3d_u3_1_3_017":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3d_u3_1_3_018":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,
    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`
  ]);
  return {
    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3e_u3_1_1_014":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3e_u3_1_1_015":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3e_u3_1_1_016":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,
    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`
  ]);
  return {
    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3e_u3_1_1_017":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3e_u3_1_1_018":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3e_u3_1_1_019":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3e_u3_1_1_020":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = a + b + c;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림은 이차함수 $y=ax^{2}+bx+c$의 그래프이다. 꼭짓점의 좌표가 $(${p}, ${q})$이고 $(0, ${c})$를 지날 때, $a+b+c$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${a}(x-(${p}))^{2}+(${q})$을 전개하면 $a=${a}, b=${b}, c=${c}$이므로 $a+b+c=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3e_u3_1_2_013":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3e_u3_1_2_014":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3e_u3_1_2_015":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3e_u3_1_2_016":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3e_u3_1_2_017":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3e_u3_1_2_018":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3e_u3_1_2_020":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3e_u3_1_3_012":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,
    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`
  ]);
  return {
    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3e_u3_1_3_013":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3e_u3_1_3_016":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3e_u3_1_3_017":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,
    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`
  ]);
  return {
    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3f_u3_1_1_013":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3f_u3_1_1_015":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3f_u3_1_1_018":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3f_u3_1_2_010":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3f_u3_1_2_016":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3f_u3_1_3_004":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3g_u4_1_1_010":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3g_u4_1_1_011":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3g_u4_1_1_012":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3g_u4_1_1_014":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3g_u4_1_1_015":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3g_u4_1_1_016":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3g_u4_1_2_010":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3g_u4_1_2_011":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3g_u4_1_2_012":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3g_u4_1_2_014":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3g_u4_1_2_016":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,
    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`
  ]);
  return {
    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3g_u4_1_2_017":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3g_u4_1_3_017":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3g_u4_1_3_018":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,
    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`
  ]);
  return {
    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3h_u3_1_1_013":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3h_u3_1_1_014":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3h_u3_1_1_015":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3h_u3_1_2_003":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,
    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`
  ]);
  return {
    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3h_u3_1_2_018":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3h_u3_1_2_019":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3h_u3_1_3_002":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3h_u3_1_3_013":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3h_u3_1_3_014":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3h_u3_1_3_015":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3h_u3_1_3_016":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3h_u3_1_3_018":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3i_u4_1_1_005":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3i_u4_1_1_014":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3i_u4_1_1_015":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3i_u4_1_1_016":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3i_u4_1_2_016":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3i_u4_1_2_019":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3i_u4_1_3_013":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3i_u4_1_3_014":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,
    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`
  ]);
  return {
    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3i_u4_1_3_018":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const ans = a + b + c;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림은 이차함수 $y=ax^{2}+bx+c$의 그래프이다. 꼭짓점의 좌표가 $(${p}, ${q})$이고 $(0, ${c})$를 지날 때, $a+b+c$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$y=${a}(x-(${p}))^{2}+(${q})$을 전개하면 $a=${a}, b=${b}, c=${c}$이므로 $a+b+c=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3j_u3_1_1_011":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3j_u3_1_1_016":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3j_u3_1_1_017":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3j_u3_1_1_018":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3j_u3_1_2_014":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,
    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`
  ]);
  return {
    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3j_u3_1_2_015":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,
    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`
  ]);
  return {
    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3j_u3_1_2_016":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3j_u3_1_3_011":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b > 0 ? `+${b}x` : `${b}x`;
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3j_u3_1_3_014":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,
    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`
  ]);
  return {
    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3j_u3_1_3_015":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,
    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`
  ]);
  return {
    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_03_m3_f3j_u3_1_3_016":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-3, -2, -1, 1, 2, 3]);
  const b = -2 * a * p;
  const c = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);
  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,
    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,
    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`
  ]);
  return {
    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_91_05_03_m3_f3a_u3_1_1_012": 4, "f1_91_05_03_m3_f3a_u3_1_1_013": 3, "f1_91_05_03_m3_f3a_u3_1_1_015": 3, "f1_91_05_03_m3_f3a_u3_1_1_016": 3, "f1_91_05_03_m3_f3a_u3_1_1_017": 4, "f1_91_05_03_m3_f3a_u3_1_1_018": 3, "f1_91_05_03_m3_f3a_u3_1_1_019": 4, "f1_91_05_03_m3_f3a_u3_1_2_013": 3, "f1_91_05_03_m3_f3a_u3_1_2_014": 3, "f1_91_05_03_m3_f3a_u3_1_2_015": 3, "f1_91_05_03_m3_f3a_u3_1_2_016": 3, "f1_91_05_03_m3_f3a_u3_1_2_017": 4, "f1_91_05_03_m3_f3a_u3_1_2_018": 4, "f1_91_05_03_m3_f3a_u3_1_2_019": 4, "f1_91_05_03_m3_f3a_u3_1_2_020": 2, "f1_91_05_03_m3_f3a_u3_1_3_013": 3, "f1_91_05_03_m3_f3a_u3_1_3_014": 3, "f1_91_05_03_m3_f3a_u3_1_3_015": 4, "f1_91_05_03_m3_f3a_u3_1_3_016": 3, "f1_91_05_03_m3_f3a_u3_1_3_017": 4, "f1_91_05_03_m3_f3a_u3_1_3_018": 4, "f1_91_05_03_m3_f3a_u3_1_3_019": 4, "f1_91_05_03_m3_f3a_u3_1_3_020": 3, "f1_91_05_03_m3_f3b_u3_1_1_016": 4, "f1_91_05_03_m3_f3b_u3_1_1_019": 4, "f1_91_05_03_m3_f3b_u3_1_2_012": 3, "f1_91_05_03_m3_f3b_u3_1_2_015": 4, "f1_91_05_03_m3_f3b_u3_1_2_016": 4, "f1_91_05_03_m3_f3b_u3_1_2_017": 4, "f1_91_05_03_m3_f3b_u3_1_2_020": 4, "f1_91_05_03_m3_f3b_u3_1_3_001": 2, "f1_91_05_03_m3_f3b_u3_1_3_011": 3, "f1_91_05_03_m3_f3b_u3_1_3_012": 4, "f1_91_05_03_m3_f3b_u3_1_3_013": 4, "f1_91_05_03_m3_f3b_u3_1_3_014": 3, "f1_91_05_03_m3_f3b_u3_1_3_015": 4, "f1_91_05_03_m3_f3c_u4_1_1_014": 3, "f1_91_05_03_m3_f3c_u4_1_1_015": 4, "f1_91_05_03_m3_f3c_u4_1_1_016": 4, "f1_91_05_03_m3_f3c_u4_1_1_017": 3, "f1_91_05_03_m3_f3c_u4_1_1_018": 4, "f1_91_05_03_m3_f3c_u4_1_1_019": 4, "f1_91_05_03_m3_f3c_u4_1_2_015": 4, "f1_91_05_03_m3_f3c_u4_1_2_016": 4, "f1_91_05_03_m3_f3c_u4_1_2_017": 4, "f1_91_05_03_m3_f3c_u4_1_2_018": 4, "f1_91_05_03_m3_f3c_u4_1_3_014": 4, "f1_91_05_03_m3_f3c_u4_1_3_016": 4, "f1_91_05_03_m3_f3d_u3_1_1_012": 3, "f1_91_05_03_m3_f3d_u3_1_1_018": 4, "f1_91_05_03_m3_f3d_u3_1_1_019": 4, "f1_91_05_03_m3_f3d_u3_1_2_002": 2, "f1_91_05_03_m3_f3d_u3_1_2_015": 3, "f1_91_05_03_m3_f3d_u3_1_2_016": 4, "f1_91_05_03_m3_f3d_u3_1_2_017": 4, "f1_91_05_03_m3_f3d_u3_1_2_018": 4, "f1_91_05_03_m3_f3d_u3_1_2_019": 4, "f1_91_05_03_m3_f3d_u3_1_2_020": 4, "f1_91_05_03_m3_f3d_u3_1_3_013": 4, "f1_91_05_03_m3_f3d_u3_1_3_015": 4, "f1_91_05_03_m3_f3d_u3_1_3_017": 4, "f1_91_05_03_m3_f3d_u3_1_3_018": 4, "f1_91_05_03_m3_f3e_u3_1_1_014": 3, "f1_91_05_03_m3_f3e_u3_1_1_015": 4, "f1_91_05_03_m3_f3e_u3_1_1_016": 3, "f1_91_05_03_m3_f3e_u3_1_1_017": 3, "f1_91_05_03_m3_f3e_u3_1_1_018": 4, "f1_91_05_03_m3_f3e_u3_1_1_019": 4, "f1_91_05_03_m3_f3e_u3_1_1_020": 4, "f1_91_05_03_m3_f3e_u3_1_2_013": 3, "f1_91_05_03_m3_f3e_u3_1_2_014": 4, "f1_91_05_03_m3_f3e_u3_1_2_015": 4, "f1_91_05_03_m3_f3e_u3_1_2_016": 3, "f1_91_05_03_m3_f3e_u3_1_2_017": 4, "f1_91_05_03_m3_f3e_u3_1_2_018": 3, "f1_91_05_03_m3_f3e_u3_1_2_020": 4, "f1_91_05_03_m3_f3e_u3_1_3_012": 3, "f1_91_05_03_m3_f3e_u3_1_3_013": 3, "f1_91_05_03_m3_f3e_u3_1_3_016": 4, "f1_91_05_03_m3_f3e_u3_1_3_017": 4, "f1_91_05_03_m3_f3f_u3_1_1_013": 4, "f1_91_05_03_m3_f3f_u3_1_1_015": 4, "f1_91_05_03_m3_f3f_u3_1_1_018": 4, "f1_91_05_03_m3_f3f_u3_1_2_010": 3, "f1_91_05_03_m3_f3f_u3_1_2_016": 4, "f1_91_05_03_m3_f3f_u3_1_3_004": 3, "f1_91_05_03_m3_f3g_u4_1_1_010": 3, "f1_91_05_03_m3_f3g_u4_1_1_011": 3, "f1_91_05_03_m3_f3g_u4_1_1_012": 4, "f1_91_05_03_m3_f3g_u4_1_1_014": 3, "f1_91_05_03_m3_f3g_u4_1_1_015": 3, "f1_91_05_03_m3_f3g_u4_1_1_016": 4, "f1_91_05_03_m3_f3g_u4_1_2_010": 3, "f1_91_05_03_m3_f3g_u4_1_2_011": 3, "f1_91_05_03_m3_f3g_u4_1_2_012": 4, "f1_91_05_03_m3_f3g_u4_1_2_014": 4, "f1_91_05_03_m3_f3g_u4_1_2_016": 4, "f1_91_05_03_m3_f3g_u4_1_2_017": 4, "f1_91_05_03_m3_f3g_u4_1_3_017": 4, "f1_91_05_03_m3_f3g_u4_1_3_018": 4, "f1_91_05_03_m3_f3h_u3_1_1_013": 4, "f1_91_05_03_m3_f3h_u3_1_1_014": 4, "f1_91_05_03_m3_f3h_u3_1_1_015": 4, "f1_91_05_03_m3_f3h_u3_1_2_003": 3, "f1_91_05_03_m3_f3h_u3_1_2_018": 4, "f1_91_05_03_m3_f3h_u3_1_2_019": 4, "f1_91_05_03_m3_f3h_u3_1_3_002": 3, "f1_91_05_03_m3_f3h_u3_1_3_013": 3, "f1_91_05_03_m3_f3h_u3_1_3_014": 4, "f1_91_05_03_m3_f3h_u3_1_3_015": 4, "f1_91_05_03_m3_f3h_u3_1_3_016": 4, "f1_91_05_03_m3_f3h_u3_1_3_018": 4, "f1_91_05_03_m3_f3i_u4_1_1_005": 3, "f1_91_05_03_m3_f3i_u4_1_1_014": 3, "f1_91_05_03_m3_f3i_u4_1_1_015": 4, "f1_91_05_03_m3_f3i_u4_1_1_016": 4, "f1_91_05_03_m3_f3i_u4_1_2_016": 4, "f1_91_05_03_m3_f3i_u4_1_2_019": 4, "f1_91_05_03_m3_f3i_u4_1_3_013": 3, "f1_91_05_03_m3_f3i_u4_1_3_014": 4, "f1_91_05_03_m3_f3i_u4_1_3_018": 4, "f1_91_05_03_m3_f3j_u3_1_1_011": 3, "f1_91_05_03_m3_f3j_u3_1_1_016": 4, "f1_91_05_03_m3_f3j_u3_1_1_017": 4, "f1_91_05_03_m3_f3j_u3_1_1_018": 4, "f1_91_05_03_m3_f3j_u3_1_2_014": 4, "f1_91_05_03_m3_f3j_u3_1_2_015": 4, "f1_91_05_03_m3_f3j_u3_1_2_016": 4, "f1_91_05_03_m3_f3j_u3_1_3_011": 4, "f1_91_05_03_m3_f3j_u3_1_3_014": 3, "f1_91_05_03_m3_f3j_u3_1_3_015": 4, "f1_91_05_03_m3_f3j_u3_1_3_016": 4};
const __F1_NAMES={"f1_91_05_03_m3_f3a_u3_1_1_012": "추가 변형 f1_91_05_03_m3_f3a_u3_1_1_012", "f1_91_05_03_m3_f3a_u3_1_1_013": "추가 변형 f1_91_05_03_m3_f3a_u3_1_1_013", "f1_91_05_03_m3_f3a_u3_1_1_015": "추가 변형 f1_91_05_03_m3_f3a_u3_1_1_015", "f1_91_05_03_m3_f3a_u3_1_1_016": "추가 변형 f1_91_05_03_m3_f3a_u3_1_1_016", "f1_91_05_03_m3_f3a_u3_1_1_017": "추가 변형 f1_91_05_03_m3_f3a_u3_1_1_017", "f1_91_05_03_m3_f3a_u3_1_1_018": "추가 변형 f1_91_05_03_m3_f3a_u3_1_1_018", "f1_91_05_03_m3_f3a_u3_1_1_019": "추가 변형 f1_91_05_03_m3_f3a_u3_1_1_019", "f1_91_05_03_m3_f3a_u3_1_2_013": "추가 변형 f1_91_05_03_m3_f3a_u3_1_2_013", "f1_91_05_03_m3_f3a_u3_1_2_014": "추가 변형 f1_91_05_03_m3_f3a_u3_1_2_014", "f1_91_05_03_m3_f3a_u3_1_2_015": "추가 변형 f1_91_05_03_m3_f3a_u3_1_2_015", "f1_91_05_03_m3_f3a_u3_1_2_016": "추가 변형 f1_91_05_03_m3_f3a_u3_1_2_016", "f1_91_05_03_m3_f3a_u3_1_2_017": "추가 변형 f1_91_05_03_m3_f3a_u3_1_2_017", "f1_91_05_03_m3_f3a_u3_1_2_018": "추가 변형 f1_91_05_03_m3_f3a_u3_1_2_018", "f1_91_05_03_m3_f3a_u3_1_2_019": "추가 변형 f1_91_05_03_m3_f3a_u3_1_2_019", "f1_91_05_03_m3_f3a_u3_1_2_020": "추가 변형 f1_91_05_03_m3_f3a_u3_1_2_020", "f1_91_05_03_m3_f3a_u3_1_3_013": "추가 변형 f1_91_05_03_m3_f3a_u3_1_3_013", "f1_91_05_03_m3_f3a_u3_1_3_014": "추가 변형 f1_91_05_03_m3_f3a_u3_1_3_014", "f1_91_05_03_m3_f3a_u3_1_3_015": "추가 변형 f1_91_05_03_m3_f3a_u3_1_3_015", "f1_91_05_03_m3_f3a_u3_1_3_016": "추가 변형 f1_91_05_03_m3_f3a_u3_1_3_016", "f1_91_05_03_m3_f3a_u3_1_3_017": "추가 변형 f1_91_05_03_m3_f3a_u3_1_3_017", "f1_91_05_03_m3_f3a_u3_1_3_018": "추가 변형 f1_91_05_03_m3_f3a_u3_1_3_018", "f1_91_05_03_m3_f3a_u3_1_3_019": "추가 변형 f1_91_05_03_m3_f3a_u3_1_3_019", "f1_91_05_03_m3_f3a_u3_1_3_020": "추가 변형 f1_91_05_03_m3_f3a_u3_1_3_020", "f1_91_05_03_m3_f3b_u3_1_1_016": "추가 변형 f1_91_05_03_m3_f3b_u3_1_1_016", "f1_91_05_03_m3_f3b_u3_1_1_019": "추가 변형 f1_91_05_03_m3_f3b_u3_1_1_019", "f1_91_05_03_m3_f3b_u3_1_2_012": "추가 변형 f1_91_05_03_m3_f3b_u3_1_2_012", "f1_91_05_03_m3_f3b_u3_1_2_015": "추가 변형 f1_91_05_03_m3_f3b_u3_1_2_015", "f1_91_05_03_m3_f3b_u3_1_2_016": "추가 변형 f1_91_05_03_m3_f3b_u3_1_2_016", "f1_91_05_03_m3_f3b_u3_1_2_017": "추가 변형 f1_91_05_03_m3_f3b_u3_1_2_017", "f1_91_05_03_m3_f3b_u3_1_2_020": "추가 변형 f1_91_05_03_m3_f3b_u3_1_2_020", "f1_91_05_03_m3_f3b_u3_1_3_001": "추가 변형 f1_91_05_03_m3_f3b_u3_1_3_001", "f1_91_05_03_m3_f3b_u3_1_3_011": "추가 변형 f1_91_05_03_m3_f3b_u3_1_3_011", "f1_91_05_03_m3_f3b_u3_1_3_012": "추가 변형 f1_91_05_03_m3_f3b_u3_1_3_012", "f1_91_05_03_m3_f3b_u3_1_3_013": "추가 변형 f1_91_05_03_m3_f3b_u3_1_3_013", "f1_91_05_03_m3_f3b_u3_1_3_014": "추가 변형 f1_91_05_03_m3_f3b_u3_1_3_014", "f1_91_05_03_m3_f3b_u3_1_3_015": "추가 변형 f1_91_05_03_m3_f3b_u3_1_3_015", "f1_91_05_03_m3_f3c_u4_1_1_014": "추가 변형 f1_91_05_03_m3_f3c_u4_1_1_014", "f1_91_05_03_m3_f3c_u4_1_1_015": "추가 변형 f1_91_05_03_m3_f3c_u4_1_1_015", "f1_91_05_03_m3_f3c_u4_1_1_016": "추가 변형 f1_91_05_03_m3_f3c_u4_1_1_016", "f1_91_05_03_m3_f3c_u4_1_1_017": "추가 변형 f1_91_05_03_m3_f3c_u4_1_1_017", "f1_91_05_03_m3_f3c_u4_1_1_018": "추가 변형 f1_91_05_03_m3_f3c_u4_1_1_018", "f1_91_05_03_m3_f3c_u4_1_1_019": "추가 변형 f1_91_05_03_m3_f3c_u4_1_1_019", "f1_91_05_03_m3_f3c_u4_1_2_015": "추가 변형 f1_91_05_03_m3_f3c_u4_1_2_015", "f1_91_05_03_m3_f3c_u4_1_2_016": "추가 변형 f1_91_05_03_m3_f3c_u4_1_2_016", "f1_91_05_03_m3_f3c_u4_1_2_017": "추가 변형 f1_91_05_03_m3_f3c_u4_1_2_017", "f1_91_05_03_m3_f3c_u4_1_2_018": "추가 변형 f1_91_05_03_m3_f3c_u4_1_2_018", "f1_91_05_03_m3_f3c_u4_1_3_014": "추가 변형 f1_91_05_03_m3_f3c_u4_1_3_014", "f1_91_05_03_m3_f3c_u4_1_3_016": "추가 변형 f1_91_05_03_m3_f3c_u4_1_3_016", "f1_91_05_03_m3_f3d_u3_1_1_012": "추가 변형 f1_91_05_03_m3_f3d_u3_1_1_012", "f1_91_05_03_m3_f3d_u3_1_1_018": "추가 변형 f1_91_05_03_m3_f3d_u3_1_1_018", "f1_91_05_03_m3_f3d_u3_1_1_019": "추가 변형 f1_91_05_03_m3_f3d_u3_1_1_019", "f1_91_05_03_m3_f3d_u3_1_2_002": "추가 변형 f1_91_05_03_m3_f3d_u3_1_2_002", "f1_91_05_03_m3_f3d_u3_1_2_015": "추가 변형 f1_91_05_03_m3_f3d_u3_1_2_015", "f1_91_05_03_m3_f3d_u3_1_2_016": "추가 변형 f1_91_05_03_m3_f3d_u3_1_2_016", "f1_91_05_03_m3_f3d_u3_1_2_017": "추가 변형 f1_91_05_03_m3_f3d_u3_1_2_017", "f1_91_05_03_m3_f3d_u3_1_2_018": "추가 변형 f1_91_05_03_m3_f3d_u3_1_2_018", "f1_91_05_03_m3_f3d_u3_1_2_019": "추가 변형 f1_91_05_03_m3_f3d_u3_1_2_019", "f1_91_05_03_m3_f3d_u3_1_2_020": "추가 변형 f1_91_05_03_m3_f3d_u3_1_2_020", "f1_91_05_03_m3_f3d_u3_1_3_013": "추가 변형 f1_91_05_03_m3_f3d_u3_1_3_013", "f1_91_05_03_m3_f3d_u3_1_3_015": "추가 변형 f1_91_05_03_m3_f3d_u3_1_3_015", "f1_91_05_03_m3_f3d_u3_1_3_017": "추가 변형 f1_91_05_03_m3_f3d_u3_1_3_017", "f1_91_05_03_m3_f3d_u3_1_3_018": "추가 변형 f1_91_05_03_m3_f3d_u3_1_3_018", "f1_91_05_03_m3_f3e_u3_1_1_014": "추가 변형 f1_91_05_03_m3_f3e_u3_1_1_014", "f1_91_05_03_m3_f3e_u3_1_1_015": "추가 변형 f1_91_05_03_m3_f3e_u3_1_1_015", "f1_91_05_03_m3_f3e_u3_1_1_016": "추가 변형 f1_91_05_03_m3_f3e_u3_1_1_016", "f1_91_05_03_m3_f3e_u3_1_1_017": "추가 변형 f1_91_05_03_m3_f3e_u3_1_1_017", "f1_91_05_03_m3_f3e_u3_1_1_018": "추가 변형 f1_91_05_03_m3_f3e_u3_1_1_018", "f1_91_05_03_m3_f3e_u3_1_1_019": "추가 변형 f1_91_05_03_m3_f3e_u3_1_1_019", "f1_91_05_03_m3_f3e_u3_1_1_020": "추가 변형 f1_91_05_03_m3_f3e_u3_1_1_020", "f1_91_05_03_m3_f3e_u3_1_2_013": "추가 변형 f1_91_05_03_m3_f3e_u3_1_2_013", "f1_91_05_03_m3_f3e_u3_1_2_014": "추가 변형 f1_91_05_03_m3_f3e_u3_1_2_014", "f1_91_05_03_m3_f3e_u3_1_2_015": "추가 변형 f1_91_05_03_m3_f3e_u3_1_2_015", "f1_91_05_03_m3_f3e_u3_1_2_016": "추가 변형 f1_91_05_03_m3_f3e_u3_1_2_016", "f1_91_05_03_m3_f3e_u3_1_2_017": "추가 변형 f1_91_05_03_m3_f3e_u3_1_2_017", "f1_91_05_03_m3_f3e_u3_1_2_018": "추가 변형 f1_91_05_03_m3_f3e_u3_1_2_018", "f1_91_05_03_m3_f3e_u3_1_2_020": "추가 변형 f1_91_05_03_m3_f3e_u3_1_2_020", "f1_91_05_03_m3_f3e_u3_1_3_012": "추가 변형 f1_91_05_03_m3_f3e_u3_1_3_012", "f1_91_05_03_m3_f3e_u3_1_3_013": "추가 변형 f1_91_05_03_m3_f3e_u3_1_3_013", "f1_91_05_03_m3_f3e_u3_1_3_016": "추가 변형 f1_91_05_03_m3_f3e_u3_1_3_016", "f1_91_05_03_m3_f3e_u3_1_3_017": "추가 변형 f1_91_05_03_m3_f3e_u3_1_3_017", "f1_91_05_03_m3_f3f_u3_1_1_013": "추가 변형 f1_91_05_03_m3_f3f_u3_1_1_013", "f1_91_05_03_m3_f3f_u3_1_1_015": "추가 변형 f1_91_05_03_m3_f3f_u3_1_1_015", "f1_91_05_03_m3_f3f_u3_1_1_018": "추가 변형 f1_91_05_03_m3_f3f_u3_1_1_018", "f1_91_05_03_m3_f3f_u3_1_2_010": "추가 변형 f1_91_05_03_m3_f3f_u3_1_2_010", "f1_91_05_03_m3_f3f_u3_1_2_016": "추가 변형 f1_91_05_03_m3_f3f_u3_1_2_016", "f1_91_05_03_m3_f3f_u3_1_3_004": "추가 변형 f1_91_05_03_m3_f3f_u3_1_3_004", "f1_91_05_03_m3_f3g_u4_1_1_010": "추가 변형 f1_91_05_03_m3_f3g_u4_1_1_010", "f1_91_05_03_m3_f3g_u4_1_1_011": "추가 변형 f1_91_05_03_m3_f3g_u4_1_1_011", "f1_91_05_03_m3_f3g_u4_1_1_012": "추가 변형 f1_91_05_03_m3_f3g_u4_1_1_012", "f1_91_05_03_m3_f3g_u4_1_1_014": "추가 변형 f1_91_05_03_m3_f3g_u4_1_1_014", "f1_91_05_03_m3_f3g_u4_1_1_015": "추가 변형 f1_91_05_03_m3_f3g_u4_1_1_015", "f1_91_05_03_m3_f3g_u4_1_1_016": "추가 변형 f1_91_05_03_m3_f3g_u4_1_1_016", "f1_91_05_03_m3_f3g_u4_1_2_010": "추가 변형 f1_91_05_03_m3_f3g_u4_1_2_010", "f1_91_05_03_m3_f3g_u4_1_2_011": "추가 변형 f1_91_05_03_m3_f3g_u4_1_2_011", "f1_91_05_03_m3_f3g_u4_1_2_012": "추가 변형 f1_91_05_03_m3_f3g_u4_1_2_012", "f1_91_05_03_m3_f3g_u4_1_2_014": "추가 변형 f1_91_05_03_m3_f3g_u4_1_2_014", "f1_91_05_03_m3_f3g_u4_1_2_016": "추가 변형 f1_91_05_03_m3_f3g_u4_1_2_016", "f1_91_05_03_m3_f3g_u4_1_2_017": "추가 변형 f1_91_05_03_m3_f3g_u4_1_2_017", "f1_91_05_03_m3_f3g_u4_1_3_017": "추가 변형 f1_91_05_03_m3_f3g_u4_1_3_017", "f1_91_05_03_m3_f3g_u4_1_3_018": "추가 변형 f1_91_05_03_m3_f3g_u4_1_3_018", "f1_91_05_03_m3_f3h_u3_1_1_013": "추가 변형 f1_91_05_03_m3_f3h_u3_1_1_013", "f1_91_05_03_m3_f3h_u3_1_1_014": "추가 변형 f1_91_05_03_m3_f3h_u3_1_1_014", "f1_91_05_03_m3_f3h_u3_1_1_015": "추가 변형 f1_91_05_03_m3_f3h_u3_1_1_015", "f1_91_05_03_m3_f3h_u3_1_2_003": "추가 변형 f1_91_05_03_m3_f3h_u3_1_2_003", "f1_91_05_03_m3_f3h_u3_1_2_018": "추가 변형 f1_91_05_03_m3_f3h_u3_1_2_018", "f1_91_05_03_m3_f3h_u3_1_2_019": "추가 변형 f1_91_05_03_m3_f3h_u3_1_2_019", "f1_91_05_03_m3_f3h_u3_1_3_002": "추가 변형 f1_91_05_03_m3_f3h_u3_1_3_002", "f1_91_05_03_m3_f3h_u3_1_3_013": "추가 변형 f1_91_05_03_m3_f3h_u3_1_3_013", "f1_91_05_03_m3_f3h_u3_1_3_014": "추가 변형 f1_91_05_03_m3_f3h_u3_1_3_014", "f1_91_05_03_m3_f3h_u3_1_3_015": "추가 변형 f1_91_05_03_m3_f3h_u3_1_3_015", "f1_91_05_03_m3_f3h_u3_1_3_016": "추가 변형 f1_91_05_03_m3_f3h_u3_1_3_016", "f1_91_05_03_m3_f3h_u3_1_3_018": "추가 변형 f1_91_05_03_m3_f3h_u3_1_3_018", "f1_91_05_03_m3_f3i_u4_1_1_005": "추가 변형 f1_91_05_03_m3_f3i_u4_1_1_005", "f1_91_05_03_m3_f3i_u4_1_1_014": "추가 변형 f1_91_05_03_m3_f3i_u4_1_1_014", "f1_91_05_03_m3_f3i_u4_1_1_015": "추가 변형 f1_91_05_03_m3_f3i_u4_1_1_015", "f1_91_05_03_m3_f3i_u4_1_1_016": "추가 변형 f1_91_05_03_m3_f3i_u4_1_1_016", "f1_91_05_03_m3_f3i_u4_1_2_016": "추가 변형 f1_91_05_03_m3_f3i_u4_1_2_016", "f1_91_05_03_m3_f3i_u4_1_2_019": "추가 변형 f1_91_05_03_m3_f3i_u4_1_2_019", "f1_91_05_03_m3_f3i_u4_1_3_013": "추가 변형 f1_91_05_03_m3_f3i_u4_1_3_013", "f1_91_05_03_m3_f3i_u4_1_3_014": "추가 변형 f1_91_05_03_m3_f3i_u4_1_3_014", "f1_91_05_03_m3_f3i_u4_1_3_018": "추가 변형 f1_91_05_03_m3_f3i_u4_1_3_018", "f1_91_05_03_m3_f3j_u3_1_1_011": "추가 변형 f1_91_05_03_m3_f3j_u3_1_1_011", "f1_91_05_03_m3_f3j_u3_1_1_016": "추가 변형 f1_91_05_03_m3_f3j_u3_1_1_016", "f1_91_05_03_m3_f3j_u3_1_1_017": "추가 변형 f1_91_05_03_m3_f3j_u3_1_1_017", "f1_91_05_03_m3_f3j_u3_1_1_018": "추가 변형 f1_91_05_03_m3_f3j_u3_1_1_018", "f1_91_05_03_m3_f3j_u3_1_2_014": "추가 변형 f1_91_05_03_m3_f3j_u3_1_2_014", "f1_91_05_03_m3_f3j_u3_1_2_015": "추가 변형 f1_91_05_03_m3_f3j_u3_1_2_015", "f1_91_05_03_m3_f3j_u3_1_2_016": "추가 변형 f1_91_05_03_m3_f3j_u3_1_2_016", "f1_91_05_03_m3_f3j_u3_1_3_011": "추가 변형 f1_91_05_03_m3_f3j_u3_1_3_011", "f1_91_05_03_m3_f3j_u3_1_3_014": "추가 변형 f1_91_05_03_m3_f3j_u3_1_3_014", "f1_91_05_03_m3_f3j_u3_1_3_015": "추가 변형 f1_91_05_03_m3_f3j_u3_1_3_015", "f1_91_05_03_m3_f3j_u3_1_3_016": "추가 변형 f1_91_05_03_m3_f3j_u3_1_3_016"};
const __F1_IDS=["f1_91_05_03_m3_f3a_u3_1_1_012", "f1_91_05_03_m3_f3a_u3_1_1_013", "f1_91_05_03_m3_f3a_u3_1_1_015", "f1_91_05_03_m3_f3a_u3_1_1_016", "f1_91_05_03_m3_f3a_u3_1_1_017", "f1_91_05_03_m3_f3a_u3_1_1_018", "f1_91_05_03_m3_f3a_u3_1_1_019", "f1_91_05_03_m3_f3a_u3_1_2_013", "f1_91_05_03_m3_f3a_u3_1_2_014", "f1_91_05_03_m3_f3a_u3_1_2_015", "f1_91_05_03_m3_f3a_u3_1_2_016", "f1_91_05_03_m3_f3a_u3_1_2_017", "f1_91_05_03_m3_f3a_u3_1_2_018", "f1_91_05_03_m3_f3a_u3_1_2_019", "f1_91_05_03_m3_f3a_u3_1_2_020", "f1_91_05_03_m3_f3a_u3_1_3_013", "f1_91_05_03_m3_f3a_u3_1_3_014", "f1_91_05_03_m3_f3a_u3_1_3_015", "f1_91_05_03_m3_f3a_u3_1_3_016", "f1_91_05_03_m3_f3a_u3_1_3_017", "f1_91_05_03_m3_f3a_u3_1_3_018", "f1_91_05_03_m3_f3a_u3_1_3_019", "f1_91_05_03_m3_f3a_u3_1_3_020", "f1_91_05_03_m3_f3b_u3_1_1_016", "f1_91_05_03_m3_f3b_u3_1_1_019", "f1_91_05_03_m3_f3b_u3_1_2_012", "f1_91_05_03_m3_f3b_u3_1_2_015", "f1_91_05_03_m3_f3b_u3_1_2_016", "f1_91_05_03_m3_f3b_u3_1_2_017", "f1_91_05_03_m3_f3b_u3_1_2_020", "f1_91_05_03_m3_f3b_u3_1_3_001", "f1_91_05_03_m3_f3b_u3_1_3_011", "f1_91_05_03_m3_f3b_u3_1_3_012", "f1_91_05_03_m3_f3b_u3_1_3_013", "f1_91_05_03_m3_f3b_u3_1_3_014", "f1_91_05_03_m3_f3b_u3_1_3_015", "f1_91_05_03_m3_f3c_u4_1_1_014", "f1_91_05_03_m3_f3c_u4_1_1_015", "f1_91_05_03_m3_f3c_u4_1_1_016", "f1_91_05_03_m3_f3c_u4_1_1_017", "f1_91_05_03_m3_f3c_u4_1_1_018", "f1_91_05_03_m3_f3c_u4_1_1_019", "f1_91_05_03_m3_f3c_u4_1_2_015", "f1_91_05_03_m3_f3c_u4_1_2_016", "f1_91_05_03_m3_f3c_u4_1_2_017", "f1_91_05_03_m3_f3c_u4_1_2_018", "f1_91_05_03_m3_f3c_u4_1_3_014", "f1_91_05_03_m3_f3c_u4_1_3_016", "f1_91_05_03_m3_f3d_u3_1_1_012", "f1_91_05_03_m3_f3d_u3_1_1_018", "f1_91_05_03_m3_f3d_u3_1_1_019", "f1_91_05_03_m3_f3d_u3_1_2_002", "f1_91_05_03_m3_f3d_u3_1_2_015", "f1_91_05_03_m3_f3d_u3_1_2_016", "f1_91_05_03_m3_f3d_u3_1_2_017", "f1_91_05_03_m3_f3d_u3_1_2_018", "f1_91_05_03_m3_f3d_u3_1_2_019", "f1_91_05_03_m3_f3d_u3_1_2_020", "f1_91_05_03_m3_f3d_u3_1_3_013", "f1_91_05_03_m3_f3d_u3_1_3_015", "f1_91_05_03_m3_f3d_u3_1_3_017", "f1_91_05_03_m3_f3d_u3_1_3_018", "f1_91_05_03_m3_f3e_u3_1_1_014", "f1_91_05_03_m3_f3e_u3_1_1_015", "f1_91_05_03_m3_f3e_u3_1_1_016", "f1_91_05_03_m3_f3e_u3_1_1_017", "f1_91_05_03_m3_f3e_u3_1_1_018", "f1_91_05_03_m3_f3e_u3_1_1_019", "f1_91_05_03_m3_f3e_u3_1_1_020", "f1_91_05_03_m3_f3e_u3_1_2_013", "f1_91_05_03_m3_f3e_u3_1_2_014", "f1_91_05_03_m3_f3e_u3_1_2_015", "f1_91_05_03_m3_f3e_u3_1_2_016", "f1_91_05_03_m3_f3e_u3_1_2_017", "f1_91_05_03_m3_f3e_u3_1_2_018", "f1_91_05_03_m3_f3e_u3_1_2_020", "f1_91_05_03_m3_f3e_u3_1_3_012", "f1_91_05_03_m3_f3e_u3_1_3_013", "f1_91_05_03_m3_f3e_u3_1_3_016", "f1_91_05_03_m3_f3e_u3_1_3_017", "f1_91_05_03_m3_f3f_u3_1_1_013", "f1_91_05_03_m3_f3f_u3_1_1_015", "f1_91_05_03_m3_f3f_u3_1_1_018", "f1_91_05_03_m3_f3f_u3_1_2_010", "f1_91_05_03_m3_f3f_u3_1_2_016", "f1_91_05_03_m3_f3f_u3_1_3_004", "f1_91_05_03_m3_f3g_u4_1_1_010", "f1_91_05_03_m3_f3g_u4_1_1_011", "f1_91_05_03_m3_f3g_u4_1_1_012", "f1_91_05_03_m3_f3g_u4_1_1_014", "f1_91_05_03_m3_f3g_u4_1_1_015", "f1_91_05_03_m3_f3g_u4_1_1_016", "f1_91_05_03_m3_f3g_u4_1_2_010", "f1_91_05_03_m3_f3g_u4_1_2_011", "f1_91_05_03_m3_f3g_u4_1_2_012", "f1_91_05_03_m3_f3g_u4_1_2_014", "f1_91_05_03_m3_f3g_u4_1_2_016", "f1_91_05_03_m3_f3g_u4_1_2_017", "f1_91_05_03_m3_f3g_u4_1_3_017", "f1_91_05_03_m3_f3g_u4_1_3_018", "f1_91_05_03_m3_f3h_u3_1_1_013", "f1_91_05_03_m3_f3h_u3_1_1_014", "f1_91_05_03_m3_f3h_u3_1_1_015", "f1_91_05_03_m3_f3h_u3_1_2_003", "f1_91_05_03_m3_f3h_u3_1_2_018", "f1_91_05_03_m3_f3h_u3_1_2_019", "f1_91_05_03_m3_f3h_u3_1_3_002", "f1_91_05_03_m3_f3h_u3_1_3_013", "f1_91_05_03_m3_f3h_u3_1_3_014", "f1_91_05_03_m3_f3h_u3_1_3_015", "f1_91_05_03_m3_f3h_u3_1_3_016", "f1_91_05_03_m3_f3h_u3_1_3_018", "f1_91_05_03_m3_f3i_u4_1_1_005", "f1_91_05_03_m3_f3i_u4_1_1_014", "f1_91_05_03_m3_f3i_u4_1_1_015", "f1_91_05_03_m3_f3i_u4_1_1_016", "f1_91_05_03_m3_f3i_u4_1_2_016", "f1_91_05_03_m3_f3i_u4_1_2_019", "f1_91_05_03_m3_f3i_u4_1_3_013", "f1_91_05_03_m3_f3i_u4_1_3_014", "f1_91_05_03_m3_f3i_u4_1_3_018", "f1_91_05_03_m3_f3j_u3_1_1_011", "f1_91_05_03_m3_f3j_u3_1_1_016", "f1_91_05_03_m3_f3j_u3_1_1_017", "f1_91_05_03_m3_f3j_u3_1_1_018", "f1_91_05_03_m3_f3j_u3_1_2_014", "f1_91_05_03_m3_f3j_u3_1_2_015", "f1_91_05_03_m3_f3j_u3_1_2_016", "f1_91_05_03_m3_f3j_u3_1_3_011", "f1_91_05_03_m3_f3j_u3_1_3_014", "f1_91_05_03_m3_f3j_u3_1_3_015", "f1_91_05_03_m3_f3j_u3_1_3_016"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m3_quadfunc2",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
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
"f1_91_05_04_m3_f3g_u4_1_3_012":function() {
  const _l_res = (function() {
  const aDen = pick([2, 3, 4]);
  const m = randInt(1, 3);
  const hv = aDen * m;
  const bCoef = 2 * m;
  const cShift = randInt(2, 7);
  const constTerm = -m * m * aDen + cShift; // (1/aDen)*(x-hv)^2 + p + constTerm
  const minP = -constTerm + 1; // p + constTerm > 0 => p > -constTerm => min integer p = -constTerm + 1
  const stem = `이차함수 $y=\\dfrac{1}{${aDen}}x^{2}-${bCoef}x+p$의 그래프를 $y$축의 방향으로 $${cShift}$만큼 평행이동하였더니 $x$축과 만나지 않았다. 이때 정수 $p$의 최솟값을 구하시오.`;
  const cStr = constTerm === 0 ? '' : (constTerm > 0 ? `+${constTerm}` : `${constTerm}`);
  const solution = `평행이동한 그래프의 식은 $y=\\dfrac{1}{${aDen}}x^{2}-${bCoef}x+p+${cShift}=\\dfrac{1}{${aDen}}(x-${hv})^{2}+p${cStr}$이다.\n아래로 볼록하므로 $x$축과 만나지 않으려면 꼭짓점의 $y$좌표가 양수이어야 하므로 $p${cStr}>0$, 즉 $p>${-constTerm}$이다.\n따라서 정수 $p$의 최솟값은 $${minP}$이다.`;
  return { stem, choices: [], answer: String(minP), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_91_05_04_m3_f3g_u4_1_3_012": 4};
const __F1_NAMES={"f1_91_05_04_m3_f3g_u4_1_3_012": "추가 변형 f1_91_05_04_m3_f3g_u4_1_3_012"};
const __F1_IDS=["f1_91_05_04_m3_f3g_u4_1_3_012"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m3_quadfunc2",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();

})(R,H);
})(REGISTER,H);
